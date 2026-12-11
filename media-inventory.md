# CJ media inventory: "CJ's flicks" (Dec 4 batch)

Source: `_incoming/cjs-flicks/` (read-only originals, gitignored, never committed).
It holds 34 iPhone photos (4284 × 4284 JPEG, all carrying GPS EXIF) and 2 videos.
Processed output goes to `public/media/` through `scripts/process-media.mjs`.
That script strips all metadata, including GPS.

Quality scale: **A** means sharp, clean and usable large. **B** means usable once cropped or as a supporting image. **C** means a weak frame, clutter or a privacy problem.

## 1. Inventory

### Group A: white marble pour on a home workbench (wet, work in progress)
| File | What it shows | Quality | Best use |
|---|---|---|---|
| IMG_7333 | Glossy white/gray marble pour on a board raised on cups, drips on plastic, cluttered bench | B | skip (near-dupe of 7339) |
| IMG_7334 | Same, slightly different angle | B | skip (near-dupe) |
| IMG_7335 | Same | B | skip (near-dupe) |
| IMG_7336 | Same | B | skip (near-dupe) |
| IMG_7337 | Top-down, frame rotated 90° | C | skip (rotated, dupe) |
| IMG_7338 | Top-down, photographer's legs in frame | C | skip (legs, dupe) |
| **IMG_7339** | Top-down, cleanest veining. The bench and shoes sit at the edges and crop out | B | **Pick:** sample-bench tile, captioned **Work in progress / still wet** |

### Group B: blue, gold and white abstract board with black pour (wet)
| File | What it shows | Quality | Best use |
|---|---|---|---|
| IMG_7340 | Top-down, sideways, cluttered | C | skip (cluttered WIP, weaker than group F) |
| IMG_7341 | Same, other people's legs in frame | C | skip (people) |

### Group C: finished white marble boards leaning upright (next morning)
| File | What it shows | Quality | Best use |
|---|---|---|---|
| IMG_7349 | Close-up of the cured white marble board, neighbor boards at the edges | A | skip (near-dupe) |
| IMG_7350 | Same | A | skip (near-dupe) |
| **IMG_7351** | Same. The sharpest, with the veining that reads best | A | **Pick:** sample board, white marble |

### Group D: green/teal metallic board with copper veins (class workspace)
| File | What it shows | Quality | Best use |
|---|---|---|---|
| IMG_7361 | Board at a shared studio with identifiable people behind it | C | skip (people) |
| IMG_7362 | Same | C | skip (people) |
| IMG_7365 | Close top-down of the board, sponge and roller beside it | A | skip (near-dupe of 7366) |
| **IMG_7366** | Same, tighter, with the best copper veining | A | **Pick:** sample board, green metallic |

### Group E: gray/white marble board (class workspace)
| File | What it shows | Quality | Best use |
|---|---|---|---|
| IMG_7363 | Board with a person's arm in frame | C | skip (arm) |
| IMG_7364 | Same, slightly cleaner | B | skip (group C covers marble better) |

### Group F: deep blue, black and gold metallic board with iridescent foil inlays
| File | What it shows | Quality | Best use |
|---|---|---|---|
| IMG_7386 | Wide shot, a man in frame | C | skip (person) |
| IMG_7387 | Angled close-up, shallow focus | B | skip (7392 is clearer) |
| IMG_7388 | Angled close-up, strong color | A | alternate for 7392 |
| IMG_7389 | Wide shot with another business's neon sign and mural, several people | C | skip (people, third-party signage, implies a venue) |
| IMG_7390 | Same | C | skip (same reasons) |
| IMG_7391 | Same | C | skip (same reasons) |
| **IMG_7392** | Top-down, the clearest full view of the board | A | **Pick:** sample board, blue/gold metallic |

### Group G: finished flake epoxy garage floor (gray, black and white chip). The real job.
| File | What it shows | Quality | Best use |
|---|---|---|---|
| IMG_7668 | Straight on toward the utility sink and a brown door, evenly lit | A | skip (near-dupe of 7670) |
| IMG_7669 | Same | A | skip (near-dupe) |
| **IMG_7670** | Same, the most level frame | A | **Pick:** project grid, "toward the utility sink" |
| IMG_7671 | Looking out the open door: street, pickup, brick wall, "No Parking" sign | B | skip (location context) |
| IMG_7672 | Same, with the strongest gloss reflection | B | skip (shows the street and a vehicle; would identify the location) |
| IMG_7673 | Wide angle, closed door, windows show a red building and cars | A | skip (near-dupe of 7674) |
| **IMG_7674** | Same, with visible gloss and depth | A | **Pick:** project grid hero tile, Services thumbnail, OG image. Crops keep the window views small or out of frame |
| IMG_7675 | Closed door, flake texture prominent | A | skip (near-dupe of 7676) |
| **IMG_7676** | Same, the sharpest flake | A | **Pick:** project grid flake close-up crop |

### Group H: second finished flake garage floor (tan, brown and black chip). Sent by the owner as 2000px exports, after the first batch.
| File | What it shows | Quality | Best use |
|---|---|---|---|
| **tan-flake-garage-1** | Portrait, whole floor toward the closed garage door, gloss patch at left. Plastic sheet in the foreground | A | **Pick:** project grid, wide view. Crop stops above the plastic |
| **tan-flake-garage-2** | Landscape, same view, window at left edge | A | **Pick:** project grid, crop of the gloss reflection only (768px wide, so it is the softest of the three) |
| **tan-flake-garage-3** | Landscape, same view, most level | A | **Pick:** project grid, crop of the right corner where the flake runs up the curb |

The three are near-duplicates of one view, so each is cropped to a different part of the floor. Sharper originals would let the gloss crop go larger.

### Videos
| File | What it shows | Length / audio | Best use |
|---|---|---|---|
| IMG_7679.mov | **Not reviewed.** About 38 MB; the Drive connector refuses files over 10 MB | unknown | Pipeline ready: drop it in `_incoming/cjs-flicks/` and re-run |
| IMG_7680.mov | **Not reviewed** (same reason) | unknown | Same |

The script extracts 4 review frames per video to `_incoming/_frames/` and prints the duration and whether an audio track exists. The audio is stripped from the output either way.

## 2. Site map: image slots

| Page / section | Slot | Current content | Status |
|---|---|---|---|
| `/`, CeilingHero | 241-frame scroll sequence plus the end photo | Scanned Ashton ceiling prints plus a labeled render | Real. **Keep.** The new batch is all epoxy and would not honestly fit a ceiling hero |
| `/`, StatementStrip | none | text | n/a |
| `/`, CeilingCollection | ceiling prints | Real scanned Ashton photos (`/work`) | Real, keep |
| `/`, Process | SVG wall cross-section | drawing | n/a (drywall process) |
| `/`, EpoxyFloors → LookDown | video | AI render, labeled "Illustrative render" | Render. Replace only if a CJ video fits (blocked) |
| `/`, EpoxyFloors → Pour | WebGL shader / CSS fallback | AI textures, labeled | Render. Keep, it's an interactive finish preview |
| `/`, EpoxyFloors → FinishTabs swatches | 28 px swatch per finish | AI textures matching the pour render | Keep. Each swatch previews the render it switches to |
| `/`, EpoxyFloors → **"Ashton epoxy projects"** | 3 × 4:5 prints | **Empty placeholders** ("Owner's photo goes here") | **Fill with real photos** |
| `/`, EpoxyFloors (new) | sample boards strip | none | **Add:** 4 square prints, captioned as sample boards |
| `/`, Services → Epoxy row | thumbnail | 3 AI texture swatches + "Illustrative render" | **Replace** with the real garage floor |
| `/`, Audience, SelectedRooms | photos | Real Ashton prints | Real, keep |
| `/`, Proof | review cards | placeholder text | not a photo slot |
| `/`, ServiceArea, FinalCta, Footer | none / map | n/a | n/a |
| `/contact` | none | form | n/a |
| OG / Twitter (`/` and `/contact`) | 1200 × 630 | Composite of two AI renders | **Replace** with a crop of the real floor |
| About / owner / workspace | none on the site | n/a | No owner or workspace photos in this batch. Nothing to add |
| JSON-LD / sitemap | none on the site (noindex concept demo) | n/a | Leave unchanged, per brief |

## 3. Placement plan

**Honesty rules.** The garage floor is captioned as a finished floor, with `{{CONFIRM}}` on whether it is Ashton's job and where it is. The boards are captioned **"Sample board"**, never "floor" or "project". The wet pour is captioned **"Work in progress"**. No locations or client names appear anywhere.

1. **Hero.** No change. The ceiling hero is the brand's lead story and none of these photos are ceilings. So no 2400 w hero export, and the existing hero LCP stays as it is.
2. **Epoxy section, "Ashton epoxy projects"** (replaces the 3 empty slots, 4:5 prints with the existing `.print` treatment):
   1. IMG_7674: the wide garage view with the gloss reflection
   2. IMG_7670: the view toward the utility sink
   3. IMG_7676: a close crop of the flake broadcast
   The header note changes from "Real floors … go here before launch" to `{{CONFIRM}}`: is this Ashton's job, and can it be named or located?
3. **Epoxy section, new "Sample boards" strip** (4 square prints, strongest first). These back up the metallic and marble finishes the pour render shows:
   1. IMG_7392: blue/gold metallic with foil inlays
   2. IMG_7366: green metallic with copper veins
   3. IMG_7351: cured white marble
   4. IMG_7339: white marble pour, **work in progress, still wet**
   With `{{CONFIRM}}`: who poured these boards, and was it at a training class?
4. **Services → Epoxy Floor Coatings.** The 3 AI swatches become a square crop of IMG_7674 with the real-project caption. Renders and real work don't mix, so the whole thumbnail changes.
5. **OG / Twitter.** A 1200 × 630 crop of IMG_7674 with the existing brand mark and headline layered on the left, used for `/` and `/contact`. The alt text describes the real floor.
6. **About (owner, workspace, process).** The site has no About section and the batch has no owner photo. Nothing added. The class-studio shots are skipped for people and third-party signage.
7. **Videos.** They couldn't be fetched (see above). `scripts/process-media.mjs` already handles them: trim (best 6–15 s, set per clip in the manifest), H.264 MP4 + VP9 WebM, ≤1920 w, 30 fps, no audio, under 5 MB, plus poster JPG/WebP. Proposed slot: a muted "watch the process" loop above the sample boards, with a poster, a still image under reduced motion, and no autoplay on Save-Data or 2G. It will only show once a clip is processed and its caption is confirmed.

## 4. Done

### Photos: file → where it went
All outputs are in `public/media/` as `<name>-<width>.avif|webp`, with every bit of EXIF/GPS stripped (checked: the originals carry 16 GPS fields, the outputs carry none).

| Source | Output name | Where |
|---|---|---|
| IMG_7674 | `epoxy-flake-garage-floor-gloss` (4:5) | Epoxy section, "Ashton epoxy projects" #1 |
| IMG_7670 | `epoxy-flake-garage-floor-utility-sink` (4:5) | Epoxy section, projects #2 |
| IMG_7676 | `epoxy-flake-floor-closeup` (4:5 crop of the floor) | Epoxy section, projects #3 |
| IMG_7674 | `epoxy-flake-garage-floor-square` (1:1) | Services, "Epoxy Floor Coatings" thumbnail (replaced 3 AI swatches) |
| IMG_7392 | `epoxy-sample-board-blue-gold-metallic` | Epoxy section, "Sample boards" #1 |
| IMG_7366 | `epoxy-sample-board-green-copper-metallic` | Sample boards #2 |
| IMG_7351 | `epoxy-sample-board-white-marble` | Sample boards #3 (backs up the "granite, quartz and other stone" line) |
| IMG_7339 | `epoxy-sample-board-white-marble-wet-pour` | Sample boards #4, captioned **Work in progress** |
| IMG_7676 | `public/og-image.jpg` (1200 × 630, brand layered on by `scripts/og/render.mjs`) | OG + Twitter image for `/` and `/contact` (replaced `og-image.png`, a composite of AI renders) |

Sizes: AVIF is at or under 200 KB at 1600w for every photo, and the 960w AVIFs (what most screens pull) are 22–80 KB. The WebP **fallback** at 1600w is over budget for the five flake/metallic shots (245–479 KB). Squeezing them under means denoising, which visibly smears the flake chips. Only browsers without AVIF ever get those files.

Removed or replaced: the empty "Owner's photo goes here" slots and their `.epx-slot` CSS; the AI swatch trio on the Services epoxy row (the `swatches` visual type is gone); `public/og-image.png`; and the OG template's AI-render inputs (`scripts/og/kf3.webp`, `e3.jpg`). The AI textures in `public/textures/` stay because the pour render, the CSS fallback and the finish tabs still use them (all labeled "Illustrative render").

### Videos
Not processed. IMG_7679.mov and IMG_7680.mov (about 38 MB each) can't be fetched through the Drive connector, which has a 10 MB limit. To finish them:
1. Put both files in `_incoming/cjs-flicks/`.
2. Run `node scripts/process-media.mjs --only=epoxy-process-clip-1 --only=epoxy-process-clip-2`. It prints the length, resolution and whether there's an audio track (audio is always stripped). It saves 4 review frames per clip to `_incoming/_frames/`.
3. Pick the best 6–15 s and set `trim: { start, duration }` for each clip in the `VIDEOS` list in the script, then re-run. Output: MP4 (H.264, CRF 26, veryfast) + WebM (VP9), ≤1920 w, 30 fps, no audio, under 5 MB, plus poster JPG/WebP.
4. `epoxy-process-clip-1` then appears automatically above the sample boards (`ProcessClip`): muted loop, poster, a still image under reduced motion, and no autoplay on Save-Data or 2G. Its caption is a `{{CONFIRM}}` until CJ says what the clip shows.

### Skipped (27 files)
- **Near-duplicates** (the best of each group was kept): 7333–7336, 7349, 7350, 7365, 7668, 7669, 7673, 7675.
- **Rotated, or legs/arms in frame:** 7337, 7338, 7341, 7363.
- **Other people or another business's signage** (privacy; would imply a venue): 7361, 7362, 7386, 7389, 7390, 7391.
- **Location context** (street, vehicle, "No Parking" sign out the open door): 7671, 7672.
- **Weaker than the pick:** 7340 (cluttered wet pour), 7364 (marble covered by group C), 7387, and 7388 (kept as the alternate for 7392).

## 5. CJ's notes (Dec 2026): what changed

| CJ's note | Done |
|---|---|
| Can we update photos as we get more? | **Yes.** Drop the originals in `_incoming/cjs-flicks/`, add a line to `IMAGES` in `scripts/process-media.mjs` (file, crop, aspect), add its alt and caption in `src/data/media.ts`, then run `node scripts/process-media.mjs --only=<name>` |
| Epoxy: a section on colors (metallic, base, flake) plus custom colors | New **Colors** block in the epoxy section: Metallic / Flake / Base colors / Custom colors |
| 30+ years in drywall & painting: confirmed | Statement strip now reads **30+ years in drywall & painting**, with no `{{CONFIRM}}` |
| "Where it goes" is correct; add kitchen and bathroom countertops | Confirm token removed; **Kitchen countertops** and **Bathroom countertops** added. "Epoxy Countertop" added to the contact form's project types |
| Textured finishes: list the different finishes | Copy says "Knock-down and the other textured finishes we offer", with a visible `{{CONFIRM}}` asking for the full list (CJ didn't name them) |
| Mention exterior painting (foundations, columns, handrails, etc.) | Service is now **Interior & Exterior Painting**, with the real "Painting Exterior Trim and Columns" photo |
| More centered on metallic and flake | Finish tabs reordered to Metallic, Flake, Base color. Epoxy intro and Services copy lead with metallic and flake. Finish `{{CONFIRM}}`s removed |
| Expand service area: all of Virginia, down to Kilmarnock, up to Alexandria | "Where we work" leads with that line. The map is relabeled **Home base** (Fredericksburg / Stafford / Spotsylvania), since Alexandria and Kilmarnock would be off its scale. Footer, contact page and meta descriptions updated too |
| Blueprint to finish: point-up after prime, final point-up after toilets, cabinets, showers, light fixtures and flooring | Process steps are now Hang → Tape & mud → Texture/Sand → Prime → **Point-up** → Paint → **Final point-up**, and the wall drawing has both point-up steps |
| We don't frame, we only hang | Framing removed as a step. The drawing labels it **Framing (by others)**, and the hero's first phase reads "Framing by others" |
| Contact: builder/business should give a company name | When **Builder** or **Business** is picked, the form shows a required **Builder / company name** (or **Business name**) field |
| Epoxy can look like granite or quartz | Colors block: "epoxy can be poured to look like granite, quartz and other stone", next to the white-marble sample board |
| We don't do carpentry; we paint it | "Trim, Wainscoting & Finish Carpentry" service removed. Trim, chair rail and wainscoting folded into Painting. "Six trades" → "Five trades" |
| Decorative ceilings: maybe newer photos | **Waiting on photos.** None in this batch. Drop them in `_incoming/` and they can go through the same pipeline |
| Take off "15+ years in decorative drywall" | Removed |

## 6. `{{CONFIRM}}` items to ask CJ

1. **The garage floor:** is it an Ashton job? Can we name the town or client? (A `{{CONFIRM}}` sits on the "Ashton epoxy projects" header.)
2. **The sample boards:** who poured them, and where? (Some were shot at a shared studio with other people. Was it a training class?)
3. **Textured finishes:** the full list of finishes Ashton offers, so they can be named.
4. **Process order:** is paint between the point-up and the final point-up right, as the site now shows it?
5. **The videos:** what each clip shows (caption), and the best 6–15 s of each, once the files are in `_incoming/`.
6. Already on the site from before: "We'll call you within one business day" in the form's thank-you message.

## 7. QA

- `npm run build`: passes with no errors and no warnings from this code. The only warning is Next's own notice that **Next 16.4.2 has a published security advisory** (a framework upgrade, outside this change).
- `eslint src`: clean. Typecheck: clean.
- Lighthouse (production build, local), performance / accessibility / best practices / SEO:

| Page | Mobile | Desktop |
|---|---|---|
| `/` | 92–95 / 100 / 100 / 63 | 99–100 / 100 / 100 / 63 |
| `/contact` | 95 / 100 / 100 / 63 | 100 / 100 / 100 / 63 |

  SEO 63 comes only from `is-crawlable`: the site is deliberately `noindex` while it's a concept, and every other SEO audit passes. Home mobile performance was **91–93 on the base commit too** (3 runs each). The LCP element is the nav wordmark, and 86% of LCP is render delay from the hero's animation scripts. None of the new photos is above the fold (all lazy, served as AVIF), so reaching 95+ on mobile is a separate job on the hero.
- An accessibility fix came along: the epoxy section's small headings were `h4` under a headline that's hidden until its animation runs, which skipped a level. They're now `h3`.
- Screenshots of every changed section at 1440 and 390 wide, normal and reduced motion. No console errors, no horizontal overflow, and AVIF is what the browser picks.
