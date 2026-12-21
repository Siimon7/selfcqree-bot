"""Burn the title card into the first 1.8 s (so the IG grid cover is not black) and write the final file.
  python3 tools/cover.py EPNUM "EPISODE TITLE" IN.mp4 OUT.mp4"""
import sys, subprocess, os
from PIL import Image, ImageDraw, ImageFont
ep, title, src, dst = int(sys.argv[1]), sys.argv[2].upper(), sys.argv[3], sys.argv[4]
here = os.path.dirname(os.path.abspath(__file__))
fp = os.path.join(here, "..", "engine", "fonts", "Bungee-Regular.ttf")
W, H = 1080, 1920
img = Image.new("RGBA", (W, H), (14, 17, 24, 215)); d = ImageDraw.Draw(img)
words, lines, cur = title.split(), [], ""
for w in words:
    if len(cur + " " + w) > 16 and cur: lines.append(cur); cur = w
    else: cur = (cur + " " + w).strip()
if cur: lines.append(cur)
items = [("NOBODY", 120, 560, (244, 238, 226)), ("BELIEVED ME", 96, 700, (255, 77, 94)), (f"SEASON {os.environ['SEASON']} · EPISODE {ep}" if os.environ.get("SEASON") else f"EPISODE {ep}", 46, 860, (242, 184, 75))]
items += [(l, 46, 960 + 60 * k, (244, 238, 226)) for k, l in enumerate(lines)]
for txt, sz, y, c in items:
    f = ImageFont.truetype(fp, sz); w = d.textlength(txt, font=f)
    d.text(((W - w) / 2, y), txt, font=f, fill=c, stroke_width=6, stroke_fill=(21, 18, 28))
img.save("/tmp/nbm_cover.png")
os.makedirs(os.path.dirname(os.path.abspath(dst)), exist_ok=True)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", src, "-i", "/tmp/nbm_cover.png", "-filter_complex",
                "[1:v]format=rgba,fade=t=out:st=1.5:d=0.3:alpha=1[o];[0:v][o]overlay=0:0:enable='lt(t,1.8)'",
                "-c:v", "libx264", "-preset", "veryfast", "-crf", "23", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", dst], check=True)
d = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", dst], capture_output=True, text=True).stdout)
print(f"{dst}  {d:.1f} s  {os.path.getsize(dst) / 1e6:.0f} MB" + ("  <-- OVER 3 MIN, YouTube will refuse it" if d > 180 else ""))
