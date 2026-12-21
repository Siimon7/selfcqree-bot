"""Burn a small series banner into the first 2.6 s (top of the frame, the hook stays visible) and write the final file.
  python3 tools/cover.py EPNUM "EPISODE TITLE" IN.mp4 OUT.mp4"""
import sys, subprocess, os
from PIL import Image, ImageDraw, ImageFont
ep, title, src, dst = int(sys.argv[1]), sys.argv[2].upper(), sys.argv[3], sys.argv[4]
here = os.path.dirname(os.path.abspath(__file__))
fp = os.path.join(here, "..", "engine", "fonts", "Bungee-Regular.ttf")
W, H = 1080, 1920
# Since 2026-12-21: no full-screen title card any more (it hid the cold-open hook in the first second, and the
# first seconds decide if a new viewer stays). A compact series banner sits at the top for 2.6 s instead.
img = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(img)
season = os.environ.get("SEASON")
tag = (f"S{season} · EP. {ep}" if season else f"EP. {ep}") + (f" · {title}" if title else "")
f1, f2 = ImageFont.truetype(fp, 46), ImageFont.truetype(fp, 30)
while d.textlength(tag, font=f2) > 860 and len(tag) > 10: tag = tag[:-2].rstrip() if not tag.endswith("…") else tag[:-3].rstrip() + "…"
w1 = d.textlength("NOBODY BELIEVED ME", font=f1); w2 = d.textlength(tag, font=f2); bw = max(w1, w2) + 80
x0 = (980 - bw) / 2  # centred on the safe column (x 490), like the subtitles
d.rounded_rectangle([x0, 150, x0 + bw, 300], radius=26, fill=(14, 12, 20, 215), outline=(242, 184, 75, 255), width=4)
d.text((490 - w1 / 2, 168), "NOBODY", font=f1, fill=(244, 238, 226), stroke_width=4, stroke_fill=(21, 18, 28))
d.text((490 - w1 / 2 + d.textlength("NOBODY ", font=f1), 168), "BELIEVED ME", font=f1, fill=(255, 77, 94), stroke_width=4, stroke_fill=(21, 18, 28))
d.text((490 - w2 / 2, 240), tag, font=f2, fill=(242, 184, 75))
img.save("/tmp/nbm_cover.png")
os.makedirs(os.path.dirname(os.path.abspath(dst)), exist_ok=True)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", src, "-i", "/tmp/nbm_cover.png", "-filter_complex",
                "[1:v]format=rgba,fade=t=out:st=2.3:d=0.3:alpha=1[o];[0:v][o]overlay=0:0:enable='lt(t,2.6)'",
                "-c:v", "libx264", "-preset", "veryfast", "-crf", "23", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", dst], check=True)
d = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", dst], capture_output=True, text=True).stdout)
print(f"{dst}  {d:.1f} s  {os.path.getsize(dst) / 1e6:.0f} MB" + ("  <-- OVER 3 MIN, YouTube will refuse it" if d > 180 else ""))
