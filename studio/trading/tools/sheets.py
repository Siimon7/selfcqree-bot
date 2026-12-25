"""Contact sheets big enough to read: python3 tools/sheets.py STILLS_DIR OUT_DIR   (8 frames a sheet, 480 px wide each, time on top)"""
import glob, os, sys
from PIL import Image, ImageDraw
src, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
fs = sorted(glob.glob(os.path.join(src, "t_*.png")))
for p in range(0, len(fs), 8):
    sh = Image.new("RGB", (480 * 4, 853 * 2))
    for i, f in enumerate(fs[p:p + 8]):
        im = Image.open(f).convert("RGB").resize((480, 853)); ImageDraw.Draw(im).text((8, 6), os.path.basename(f)[2:-4] + " s", fill="yellow")
        sh.paste(im, (i % 4 * 480, i // 4 * 853))
    sh.save(os.path.join(out, f"sheet{p // 8:02d}.png"))
print(len(fs), "stills ->", out)
