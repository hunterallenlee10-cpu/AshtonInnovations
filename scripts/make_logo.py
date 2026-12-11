"""Cut Ashton's logo out of its blueprint background.

Input:  assets/logo-original.webp  (the 540x169 file CJ supplied, logo on a
        light blueprint plate)
Output: public/logo.webp           (transparent, 3x, with a thin white keyline
        so the black lettering reads on dark sections too)

The artwork itself is untouched: same letters, swooshes, knife and banner.
Run: python3 scripts/make_logo.py
"""
from PIL import Image, ImageFilter, ImageDraw
import numpy as np

SCALE = 3
src = Image.open("assets/logo-original.webp").convert("RGB")
W, H = src.width * SCALE, src.height * SCALE
big = src.resize((W, H), Image.LANCZOS)
a = np.asarray(big).astype(np.float32)
r, g, b = a[..., 0], a[..., 1], a[..., 2]
luma = a.mean(2)
ramp = lambda v, lo, hi: np.clip((v - lo) / (hi - lo), 0, 1)

# ink: the black lettering and outlines (the grey drop shadow is left behind)
ink = 1 - ramp(luma, 70, 150)
# red: swooshes and the banner
red = ramp(r - (g + b) / 2, 22, 60)
alpha = np.maximum(ink, red)
alpha[164 * SCALE :, :] = 0  # stray blueprint specks under the banner

# solid areas that hold light details: the banner, the knife blade and handle.
# Inside each box, every row is filled between its first and last opaque pixel.
solid = np.zeros((H, W), bool)
def span_fill(x0, y0, x1, y1):
    x0, y0, x1, y1 = [v * SCALE for v in (x0, y0, x1, y1)]
    box = alpha[y0:y1, x0:x1] > 0.5
    for i, row in enumerate(box):
        xs = np.flatnonzero(row)
        if xs.size:
            solid[y0 + i, x0 + xs[0] : x0 + xs[-1] + 1] = True
span_fill(24, 126, 492, 163)   # DRYWALL & PAINTING banner
span_fill(456, 30, 512, 56)    # knife handle
blade = Image.new("L", (W, H), 0)
ImageDraw.Draw(blade).polygon(
    [(p[0] * SCALE, p[1] * SCALE) for p in [(408, 17), (431, 19), (459, 36), (459, 51), (432, 62), (409, 67)]], fill=255
)
solid |= np.asarray(blade) > 0
alpha = np.maximum(alpha, solid.astype(np.float32))

# colour: un-mix the pale background out of the soft edges
bg = 235.0
al = np.clip(alpha, 0.02, 1)[..., None]
rgb = np.clip((a - (1 - al) * bg) / al, 0, 255)
rgb[solid] = a[solid]

art = Image.fromarray(np.dstack([rgb, alpha[..., None] * 255]).astype(np.uint8), "RGBA")

# white keyline behind the art
pad = 6 * SCALE
canvas = Image.new("RGBA", (W + 2 * pad, H + pad), (0, 0, 0, 0))  # top stays flush: the source is cropped there
mask = Image.new("L", canvas.size, 0)
mask.paste(art.getchannel("A"), (pad, 0))
key = mask.point(lambda v: 255 if v > 110 else 0).filter(ImageFilter.MaxFilter(4 * SCALE + 1)).filter(ImageFilter.GaussianBlur(1.2))
out = Image.new("RGBA", canvas.size, (255, 255, 255, 0))
out.putalpha(key)
out.alpha_composite(art, (pad, 0))
out.save("public/logo.webp", quality=92, method=6)
print(out.size)
