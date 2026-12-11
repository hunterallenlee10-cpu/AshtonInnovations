// CJ's photos (Dec 2026 batch), processed by scripts/process-media.mjs into
// public/media/ as AVIF + WebP. Sizes come from the generated manifest; alt
// text and captions are written by hand and only state what the photo shows.
//
// kind:
//   project  finished Ashton work         caption: "Ashton project / ..."
//   sample   a sample board, not a floor  caption: "Sample board / ..."
//   wip      unfinished, still wet        caption: "Work in progress / ..."

import manifest from "./media-manifest.json";

export type MediaKind = "project" | "sample" | "wip";

export type MediaId =
  | "epoxy-flake-garage-floor-gloss"
  | "epoxy-flake-garage-floor-utility-sink"
  | "epoxy-flake-floor-closeup"
  | "epoxy-flake-garage-floor-square"
  | "epoxy-tan-flake-garage-floor"
  | "epoxy-tan-flake-garage-floor-corner"
  | "epoxy-tan-flake-floor-gloss"
  | "epoxy-sample-board-blue-gold-metallic"
  | "epoxy-sample-board-green-copper-metallic"
  | "epoxy-sample-board-white-marble"
  | "epoxy-sample-board-white-marble-wet-pour";

export type Media = {
  id: MediaId;
  kind: MediaKind;
  caption: string;
  alt: string;
  width: number;
  height: number;
  widths: number[];
};

const TEXT: Record<MediaId, { kind: MediaKind; caption: string; alt: string }> = {
  "epoxy-flake-garage-floor-gloss": {
    kind: "project",
    caption: "Flake epoxy garage floor",
    alt: "Finished gray, black and white flake epoxy floor in a white block-walled garage, the windows and closed garage door reflected in its gloss.",
  },
  "epoxy-flake-garage-floor-utility-sink": {
    kind: "project",
    caption: "Flake epoxy garage floor",
    alt: "Flake epoxy floor running the length of a white-walled garage toward a utility sink and a brown door.",
  },
  "epoxy-flake-floor-closeup": {
    kind: "project",
    caption: "The flake, up close",
    alt: "Close-up of gray, black and white flake chips sealed under a clear glossy topcoat.",
  },
  "epoxy-flake-garage-floor-square": {
    kind: "project",
    caption: "Flake epoxy garage floor",
    alt: "Finished flake epoxy garage floor with a glossy reflection.",
  },
  "epoxy-tan-flake-garage-floor": {
    kind: "project",
    caption: "Tan flake epoxy garage floor",
    alt: "Finished tan, brown and black flake epoxy floor in a white-walled garage, seen toward the closed garage door, with daylight reflected in its gloss.",
  },
  "epoxy-tan-flake-garage-floor-corner": {
    kind: "project",
    caption: "Flake carried up the curb",
    alt: "Tan flake epoxy floor running to the corner of a garage, the same flake coating carried up the low curb along the wall.",
  },
  "epoxy-tan-flake-floor-gloss": {
    kind: "project",
    caption: "The gloss, in daylight",
    alt: "Tan flake epoxy floor with window light reflected as a bright glossy patch on the clear topcoat.",
  },
  "epoxy-sample-board-blue-gold-metallic": {
    kind: "sample",
    caption: "Metallic, blue and gold with foil",
    alt: "Sample board poured in deep blue and black metallic epoxy with gold veins and iridescent foil inlays.",
  },
  "epoxy-sample-board-green-copper-metallic": {
    kind: "sample",
    caption: "Metallic, green with copper",
    alt: "Sample board in green metallic epoxy with copper glitter veins.",
  },
  "epoxy-sample-board-white-marble": {
    kind: "sample",
    caption: "Stone look, white marble",
    alt: "Cured sample board in white epoxy with soft gray marble veining.",
  },
  "epoxy-sample-board-white-marble-wet-pour": {
    kind: "wip",
    caption: "Marble pour, still wet",
    alt: "White and gray marble epoxy freshly poured over a sample board on a workbench, still wet.",
  },
};

type Entry = { width: number; height: number; widths: number[] };
const images = manifest.images as Record<string, Entry>;

export function mediaById(id: MediaId): Media {
  const m = images[id];
  if (!m) throw new Error(`media "${id}" missing: run node scripts/process-media.mjs`);
  return { id, ...TEXT[id], width: m.width, height: m.height, widths: m.widths };
}

export const mediaSrc = (id: string, w: number, ext: "avif" | "webp") => `/media/${id}-${w}.${ext}`;
