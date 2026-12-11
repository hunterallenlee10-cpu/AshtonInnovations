#!/usr/bin/env node
// Process CJ's originals into web-ready media.
//
//   node scripts/process-media.mjs            # everything
//   node scripts/process-media.mjs --only=slug  # one item (repeatable)
//
// Reads  _incoming/cjs-flicks/  (read-only originals, gitignored: never written to)
// Writes public/media/          (AVIF + WebP at 480/960/1600[/2400], MP4 + WebM + posters)
//        scripts/og/og-photo.jpg (1200x630 OG base; node scripts/og/render.mjs -> public/og-image.jpg)
//        src/data/media-manifest.json (intrinsic sizes + available widths for the site)
//
// Safe to re-run: every output is regenerated from the originals. ALL metadata
// (EXIF, GPS, XMP, ICC beyond sRGB) is dropped: sharp writes none unless asked,
// and ffmpeg runs with -map_metadata -1. The script re-reads each output and
// fails if any EXIF/GPS survived.

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const SRC = path.join(ROOT, "_incoming/cjs-flicks");
const OUT = path.join(ROOT, "public/media");
const FRAMES = path.join(ROOT, "_incoming/_frames"); // video review frames (gitignored)
const MANIFEST = path.join(ROOT, "src/data/media-manifest.json");

const WIDTHS = [480, 960, 1600];
const HERO_WIDTHS = [...WIDTHS, 2400];
const BUDGET_1600 = 200 * 1024; // target bytes for the 1600w file of each format
const VIDEO_BUDGET = 5 * 1024 * 1024;

/*
  crop: fractions of the (auto-oriented) original { x, y, w, h }.
  aspect: output ratio [w, h]; the crop box is fitted to it around its centre.
  hero: also export 2400w (only for an LCP hero; none in this batch).
*/
const IMAGES = [
  // Finished flake epoxy garage floor (group G)
  { slug: "epoxy-flake-garage-floor-gloss", file: "IMG_7674.jpeg", aspect: [4, 5], crop: { x: 0.02, y: 0.05, w: 0.76, h: 0.95 } },
  { slug: "epoxy-flake-garage-floor-utility-sink", file: "IMG_7670.jpeg", aspect: [4, 5], crop: { x: 0.1, y: 0.0, w: 0.8, h: 1.0 } },
  { slug: "epoxy-flake-floor-closeup", file: "IMG_7676.jpeg", aspect: [4, 5], crop: { x: 0.24, y: 0.6, w: 0.32, h: 0.4 } },
  { slug: "epoxy-flake-garage-floor-square", file: "IMG_7674.jpeg", aspect: [1, 1], crop: { x: 0.04, y: 0.2, w: 0.76, h: 0.76 } },
  // Second flake job, tan/brown chip (group H, sent as 2000px exports). Crops stop above the plastic sheet in the foreground.
  { slug: "epoxy-tan-flake-garage-floor", file: "tan-flake-garage-1.jpg", aspect: [4, 5], crop: { x: 0.08, y: 0.0, w: 0.832, h: 0.78 } },
  { slug: "epoxy-tan-flake-garage-floor-corner", file: "tan-flake-garage-3.jpg", aspect: [4, 5], crop: { x: 0.34, y: 0.0, w: 0.48, h: 0.8 } },
  { slug: "epoxy-tan-flake-floor-gloss", file: "tan-flake-garage-2.jpg", aspect: [4, 5], crop: { x: 0.04, y: 0.22, w: 0.384, h: 0.64 } },
  // Sample boards (groups A, C, D, F)
  { slug: "epoxy-sample-board-blue-gold-metallic", file: "IMG_7392.jpeg", aspect: [1, 1], crop: { x: 0.15, y: 0.31, w: 0.6, h: 0.6 } },
  { slug: "epoxy-sample-board-green-copper-metallic", file: "IMG_7366.jpeg", aspect: [1, 1], crop: { x: 0.13, y: 0.2, w: 0.6, h: 0.6 } },
  { slug: "epoxy-sample-board-white-marble", file: "IMG_7351.jpeg", aspect: [1, 1], crop: { x: 0.12, y: 0.15, w: 0.7, h: 0.7 } },
  { slug: "epoxy-sample-board-white-marble-wet-pour", file: "IMG_7339.jpeg", aspect: [1, 1], crop: { x: 0.3, y: 0.17, w: 0.5, h: 0.5 } },
];

// Open Graph: 1200x630 base photo (scripts/og/render.mjs layers the brand on top).
const OG = { file: "IMG_7676.jpeg", crop: { x: 0.0, y: 0.26, w: 1.0, h: 0.525 } };

/*
  Videos. trim: { start, duration } in seconds: pick the best 6-15 s after
  looking at the review frames in _incoming/_frames/. Until set, the first 12 s
  are used and a warning is printed.
*/
const VIDEOS = [
  { slug: "epoxy-process-clip-1", file: "IMG_7679.mov", trim: null },
  { slug: "epoxy-process-clip-2", file: "IMG_7680.mov", trim: null },
];

// ---------------------------------------------------------------------------

const only = process.argv.filter((a) => a.startsWith("--only=")).map((a) => a.slice(7));
const want = (slug) => only.length === 0 || only.includes(slug);
const kb = (n) => `${(n / 1024).toFixed(0)} KB`;

fs.mkdirSync(OUT, { recursive: true });
if (!fs.existsSync(SRC)) {
  console.error(`Missing ${path.relative(ROOT, SRC)}: put CJ's originals there first.`);
  process.exit(1);
}

const manifest = fs.existsSync(MANIFEST)
  ? JSON.parse(fs.readFileSync(MANIFEST, "utf8"))
  : { images: {}, videos: {} };
manifest.images ??= {};
manifest.videos ??= {};

async function assertClean(file) {
  const m = await sharp(file).metadata();
  if (m.exif || m.xmp || m.iptc) throw new Error(`metadata survived in ${file}`);
}

// Fit the requested crop box to the output aspect, keep it centred, clamp to the image.
function cropBox(meta, crop, aspect) {
  const W = meta.width;
  const H = meta.height;
  let w = crop.w * W;
  let h = crop.h * H;
  const cx = (crop.x + crop.w / 2) * W;
  const cy = (crop.y + crop.h / 2) * H;
  if (aspect) {
    const r = aspect[0] / aspect[1];
    if (w / h > r) w = h * r;
    else h = w / r;
  }
  w = Math.min(w, W);
  h = Math.min(h, H);
  const left = Math.round(Math.min(Math.max(cx - w / 2, 0), W - w));
  const top = Math.round(Math.min(Math.max(cy - h / 2, 0), H - h));
  return { left, top, width: Math.round(w), height: Math.round(h) };
}

// Encode at descending quality until the 1600w file fits the budget. AVIF is
// what nearly every browser gets; WebP is the fallback and has a quality floor
// (q55): flake floors are high-entropy, and denoising to force them under the
// budget visibly smears the chips, so an over-budget WebP is reported instead.
const over = [];
// The largest width picks the quality; smaller widths reuse it (pass fixedQ).
async function encode(pipeline, fmt, file, width, fixedQ) {
  const ladder = fixedQ ? [fixedQ] : fmt === "avif" ? [55, 50, 46, 42, 38, 34, 30] : [80, 74, 68, 62, 55];
  let buf;
  let used;
  for (const q of ladder) {
    used = q;
    const p = pipeline.clone();
    buf = fmt === "avif" ? await p.avif({ quality: q, effort: 4 }).toBuffer() : await p.webp({ quality: q, effort: 5 }).toBuffer();
    if (width < 1600 || buf.length <= BUDGET_1600) break;
  }
  if (width >= 1600 && buf.length > BUDGET_1600) over.push(`${path.basename(file)} ${kb(buf.length)}`);
  fs.writeFileSync(file, buf);
  await assertClean(file);
  return { bytes: buf.length, q: used };
}

async function processImage(item) {
  const srcFile = path.join(SRC, item.file);
  if (!fs.existsSync(srcFile)) {
    console.warn(`  skip ${item.slug}: ${item.file} not found`);
    return;
  }
  // .rotate() with no args applies EXIF orientation, then the EXIF is discarded.
  const oriented = await sharp(srcFile).rotate().toBuffer({ resolveWithObject: true });
  const box = cropBox(oriented.info, item.crop, item.aspect);
  const base = sharp(oriented.data).extract(box);
  const ladder = item.hero ? HERO_WIDTHS : WIDTHS;
  const widths = ladder.filter((w) => w <= box.width);
  if (widths.length === 0) widths.push(box.width);
  // A crop that lands well between two ladder steps keeps its full width as the top size.
  else if (widths.length < ladder.length && box.width >= widths.at(-1) * 1.25) widths.push(box.width);
  const sizes = [];
  let qa;
  let qw;
  for (const w of [...widths].reverse()) {
    const p = base.clone().resize({ width: w, withoutEnlargement: true });
    const avif = await encode(p, "avif", path.join(OUT, `${item.slug}-${w}.avif`), w, qa);
    const webp = await encode(p, "webp", path.join(OUT, `${item.slug}-${w}.webp`), w, qw);
    qa ??= avif.q;
    qw ??= webp.q;
    sizes.unshift(`${w}w avif ${kb(avif.bytes)} (q${avif.q}) / webp ${kb(webp.bytes)} (q${webp.q})`);
  }
  const maxW = widths.at(-1);
  const maxH = Math.round((maxW * box.height) / box.width);
  manifest.images[item.slug] = { source: item.file, width: maxW, height: maxH, widths };
  console.log(`  ${item.slug}  (${box.width}x${box.height} crop)\n    ${sizes.join("\n    ")}`);
}

async function processOg() {
  const srcFile = path.join(SRC, OG.file);
  if (!fs.existsSync(srcFile)) return;
  const oriented = await sharp(srcFile).rotate().toBuffer({ resolveWithObject: true });
  const box = cropBox(oriented.info, OG.crop, [1200, 630]);
  const out = path.join(ROOT, "scripts/og/og-photo.jpg");
  await sharp(oriented.data).extract(box).resize(1200, 630).jpeg({ quality: 82, mozjpeg: true }).toFile(out);
  await assertClean(out);
  console.log(`  og base photo -> scripts/og/og-photo.jpg (run scripts/og/render.mjs to compose)`);
}

// ---------------------------------------------------------------------------
// Video

const sh = (cmd, args) => execFileSync(cmd, args, { stdio: ["ignore", "pipe", "pipe"] }).toString();

function probe(file) {
  const j = JSON.parse(sh("ffprobe", ["-v", "error", "-show_streams", "-show_format", "-of", "json", file]));
  const v = j.streams.find((s) => s.codec_type === "video");
  return {
    duration: Number(j.format.duration),
    hasAudio: j.streams.some((s) => s.codec_type === "audio"),
    width: v?.width,
    height: v?.height,
  };
}

function encodeVideo(src, out, codec, start, dur, crf) {
  const vf = "scale='min(1920,iw)':-2:flags=lanczos,fps=30,format=yuv420p";
  const common = ["-y", "-v", "error", "-ss", String(start), "-t", String(dur), "-i", src, "-map", "0:v:0", "-an", "-map_metadata", "-1", "-map_chapters", "-1", "-vf", vf];
  if (codec === "mp4") {
    sh("ffmpeg", [...common, "-c:v", "libx264", "-preset", "veryfast", "-crf", String(crf), "-profile:v", "high", "-movflags", "+faststart", out]);
  } else {
    sh("ffmpeg", [...common, "-c:v", "libvpx-vp9", "-crf", String(crf + 8), "-b:v", "0", "-deadline", "good", "-cpu-used", "4", "-row-mt", "1", out]);
  }
  return fs.statSync(out).size;
}

async function processVideo(item) {
  const src = path.join(SRC, item.file);
  if (!fs.existsSync(src)) {
    console.warn(`  skip ${item.slug}: ${item.file} not in _incoming/cjs-flicks/ yet`);
    return;
  }
  const info = probe(src);
  console.log(`  ${item.file}: ${info.duration.toFixed(1)} s, ${info.width}x${info.height}, audio track: ${info.hasAudio ? "yes (stripped)" : "no"}`);

  // review frames at 10/35/60/85 %
  fs.mkdirSync(FRAMES, { recursive: true });
  [0.1, 0.35, 0.6, 0.85].forEach((f, i) => {
    sh("ffmpeg", ["-y", "-v", "error", "-ss", String(info.duration * f), "-i", src, "-frames:v", "1", "-vf", "scale=960:-2", path.join(FRAMES, `${item.slug}-${i + 1}.jpg`)]);
  });

  let { start, duration } = item.trim ?? {};
  if (start == null) {
    start = 0;
    duration = Math.min(12, info.duration);
    console.warn(`    no trim set: using 0-${duration.toFixed(1)} s. Review _incoming/_frames/ and set trim in the manifest.`);
  }
  duration = Math.max(Math.min(duration, 15, info.duration - start), Math.min(6, info.duration));

  const mp4 = path.join(OUT, `${item.slug}.mp4`);
  const webm = path.join(OUT, `${item.slug}.webm`);
  let crf = 26;
  let size = encodeVideo(src, mp4, "mp4", start, duration, crf);
  while (size > VIDEO_BUDGET && crf < 36) size = encodeVideo(src, mp4, "mp4", start, duration, (crf += 2));
  let wcrf = crf;
  let wsize = encodeVideo(src, webm, "webm", start, duration, wcrf);
  while (wsize > VIDEO_BUDGET && wcrf < 40) wsize = encodeVideo(src, webm, "webm", start, duration, (wcrf += 2));

  // poster = first frame of the trimmed clip (what shows before play / under reduced motion)
  const posterJpg = path.join(OUT, `${item.slug}-poster.jpg`);
  sh("ffmpeg", ["-y", "-v", "error", "-ss", String(start), "-i", src, "-frames:v", "1", "-map_metadata", "-1", "-vf", "scale='min(1920,iw)':-2", "-q:v", "4", posterJpg]);
  const pbuf = await sharp(posterJpg).jpeg({ quality: 78, mozjpeg: true }).toBuffer();
  fs.writeFileSync(posterJpg, pbuf);
  await sharp(pbuf).webp({ quality: 74 }).toFile(path.join(OUT, `${item.slug}-poster.webp`));
  const pm = await sharp(pbuf).metadata();

  manifest.videos[item.slug] = { source: item.file, width: pm.width, height: pm.height, duration: Number(duration.toFixed(2)) };
  console.log(`    mp4 ${kb(size)} (crf ${crf}), webm ${kb(wsize)}, ${duration.toFixed(1)} s, poster ${pm.width}x${pm.height}`);
}

// ---------------------------------------------------------------------------

console.log("Images");
for (const item of IMAGES) if (want(item.slug)) await processImage(item);
if (want("og")) await processOg();
console.log("Videos");
for (const item of VIDEOS) if (want(item.slug)) await processVideo(item);

fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
if (over.length) console.warn(`Over the ${kb(BUDGET_1600)} budget at 1600w (quality floor reached):\n  ${over.join("\n  ")}`);
console.log(`Manifest -> ${path.relative(ROOT, MANIFEST)}`);
