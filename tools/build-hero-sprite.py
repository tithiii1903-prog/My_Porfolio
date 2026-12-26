#!/usr/bin/env python3
"""
Turn a character video into the hero sprite sheets (horizontal strips of 25 frames, real alpha channel).

  python3 tools/build-hero-sprite.py path/to/character-animation.mp4

Needs: ffmpeg, Pillow, numpy, opencv-python. Output: public/assets/hero/sprite-XX.webp
Edit CROP / FRAME_W / FRAME_H to match your video; the studio backdrop is removed by flood-filling the near-white
region connected to the frame border (so white eyes/teeth inside the character stay opaque).
"""
import glob, os, subprocess, sys, tempfile
import cv2, numpy as np
from PIL import Image

CROP = "640:720:320:0"      # w:h:x:y — the area around the character (ffmpeg crop syntax)
FRAME_W, FRAME_H, PER = 640, 720, 25   # PER = frames per strip (25*640 = 16000px < 16383px WebP limit)
WHITE_THRESHOLD = 226       # min(R,G,B) above this counts as backdrop

src = sys.argv[1]
out = os.path.join(os.path.dirname(__file__), "..", "public", "assets", "hero")
os.makedirs(out, exist_ok=True)
tmp = tempfile.mkdtemp()
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", src, "-vf", f"crop={CROP}", "-q:v", "2", f"{tmp}/f%03d.png"], check=True)
files = sorted(glob.glob(f"{tmp}/f*.png"))

def alpha(rgb):
    cand = (rgb.min(2) >= WHITE_THRESHOLD).astype(np.uint8)
    _, lab = cv2.connectedComponents(cand, connectivity=4)
    border = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    fg = cv2.erode(1 - np.isin(lab, list(border)).astype(np.uint8), np.ones((2, 2), np.uint8))
    a = cv2.GaussianBlur(fg.astype(np.float32), (0, 0), 0.9)
    return np.clip((a - 0.15) / 0.7, 0, 1)

for c in range(0, len(files), PER):
    chunk = files[c:c + PER]
    sheet = np.zeros((FRAME_H, FRAME_W * len(chunk), 4), np.uint8)
    for i, f in enumerate(chunk):
        rgb = np.clip(cv2.cvtColor(cv2.imread(f), cv2.COLOR_BGR2RGB).astype(np.float32) * (255 / 252.0), 0, 255)
        sheet[:, i * FRAME_W:(i + 1) * FRAME_W, :3] = rgb.astype(np.uint8)
        sheet[:, i * FRAME_W:(i + 1) * FRAME_W, 3] = (alpha(rgb) * 255).astype(np.uint8)
    Image.fromarray(sheet, "RGBA").save(f"{out}/sprite-{c // PER:02d}.webp", "WEBP", quality=76, alpha_quality=90, method=5)
print(len(files), "frames →", -(-len(files) // PER), "strips")
