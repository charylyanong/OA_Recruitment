"""Generate on-brand organic background art for the OA candidate profile template.

Writes bg_cover.png, bg_content.png and bg_closing.png into ../assets.
Run from anywhere:  python3 make_bg.py
"""
import os
from PIL import Image, ImageDraw

ASSETS = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets")

TEAL = (2, 185, 159)
TEAL_DK = (2, 156, 134)
GOLD = (245, 185, 71)
MINT = (235, 244, 243)
WHITE = (255, 255, 255)

SS = 3  # supersample
W, H = 1600, 900


def canvas(bg):
    img = Image.new("RGB", (W * SS, H * SS), bg)
    return img, ImageDraw.Draw(img)


def circle(d, cx, cy, r, fill):
    d.ellipse([(cx - r) * SS, (cy - r) * SS, (cx + r) * SS, (cy + r) * SS], fill=fill)


def arc(d, cx, cy, r, a0, a1, color, width):
    d.arc([(cx - r) * SS, (cy - r) * SS, (cx + r) * SS, (cy + r) * SS],
          a0, a1, fill=color, width=int(width * SS))


def save(img, name):
    path = os.path.join(ASSETS, name)
    img.resize((W, H), Image.LANCZOS).save(path)
    print("saved", path)


# ---------- COVER (teal) ----------
img, d = canvas(TEAL)
# soft mint organic cluster bleeding off bottom-right corner
circle(d, 1560, 880, 380, MINT)
circle(d, 1360, 1000, 300, MINT)
circle(d, 1660, 640, 210, MINT)
# single elegant gold sweep arcing through the upper-right toward the blob
arc(d, 1660, 880, 820, 182, 274, GOLD, 12)
save(img, "bg_cover.png")

# ---------- CONTENT (white) ----------
img, d = canvas(WHITE)
# compact teal cluster hugging the top-right corner (stays clear of text zones)
circle(d, 1600, 0, 232, TEAL)
circle(d, 1360, -40, 150, TEAL)
# thin gold curve echoing the corner
arc(d, 1470, 40, 250, 150, 250, GOLD, 8)
# very subtle mint touch bottom-left for balance
circle(d, -90, 985, 240, MINT)
save(img, "bg_content.png")

# ---------- CLOSING (teal) ----------
img, d = canvas(TEAL)
circle(d, 90, 90, 300, TEAL_DK)
circle(d, -40, -40, 200, TEAL_DK)
circle(d, 1560, 840, 340, MINT)
circle(d, 1660, 620, 180, MINT)
arc(d, 1400, 820, 540, 150, 260, GOLD, 12)
arc(d, 260, 180, 460, 300, 380, GOLD, 10)
save(img, "bg_closing.png")

print("done")
