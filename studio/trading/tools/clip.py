"""Cut a 25-50 s Instagram clip (the episode's strongest self-contained moment) from a finished episode.
  python3 tools/clip.py EPDIR FIRST_SHOT LAST_SHOT IN.mp4 OUT.mp4 [EP_LABEL]
FIRST_SHOT..LAST_SHOT are line indices (0-based, as in lines.txt / timeline.json). The clip gets a small series banner
at the top and, for its last 3 s, a "FULL EPISODE ON MY PROFILE" card, so new viewers know where the rest is.
EP_LABEL e.g. "EP. 20" or "S2 · EP. 3"."""
import json, os, subprocess, sys
from PIL import Image, ImageDraw, ImageFont

ep_dir, a, b, src, dst = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4], sys.argv[5]
label = sys.argv[6] if len(sys.argv) > 6 else ""
tl = json.load(open(os.path.join(ep_dir, "timeline.json")))
shots = [s for s in tl["shots"] if not s.get("end")]
t0, t1 = max(0.0, shots[a]["t"] - 0.05), shots[b]["t"] + shots[b]["dur"]
d = t1 - t0
if not 20 <= d <= 59:
    sys.exit(f"clip is {d:.1f} s: pick shots that give 25-50 s")
here = os.path.dirname(os.path.abspath(__file__))
fp = os.path.join(here, "..", "engine", "fonts", "Bungee-Regular.ttf")
W, H = 1080, 1920
F = lambda n: ImageFont.truetype(fp, n)
# banner (whole clip)
ban = Image.new("RGBA", (W, H), (0, 0, 0, 0)); g = ImageDraw.Draw(ban)
txt = "NOBODY BELIEVED ME" + (f" · {label}" if label else "")
w = g.textlength(txt, font=F(34)); x0 = 490 - w / 2 - 30
g.rounded_rectangle([x0, 160, x0 + w + 60, 230], radius=20, fill=(14, 12, 20, 200), outline=(242, 184, 75, 255), width=3)
g.text((490 - w / 2, 175), txt, font=F(34), fill=(244, 238, 226))
ban.save("/tmp/clip_banner.png")
# end card (last 3 s)
end = Image.new("RGBA", (W, H), (8, 7, 12, 225)); e = ImageDraw.Draw(end)
for text, size, y, col in [("FULL EPISODE", 92, 700, (244, 238, 226)), ("ON MY PROFILE", 92, 810, (242, 184, 75)), ("New episode every day", 40, 960, (200, 194, 214))]:
    tw = e.textlength(text, font=F(size)); e.text((490 - tw / 2, y), text, font=F(size), fill=col, stroke_width=6, stroke_fill=(21, 18, 28))
for text, y in [("Fictional story. Not financial advice.", 1440), ("Trading involves substantial risk of loss.", 1485)]:
    tw = e.textlength(text, font=F(28)); e.text((490 - tw / 2, y), text, font=F(28), fill=(154, 163, 184))
end.save("/tmp/clip_end.png")
fs = d - 3.0
subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{t0:.3f}", "-t", f"{d:.3f}", "-i", src, "-i", "/tmp/clip_banner.png", "-loop", "1", "-t", f"{d:.3f}", "-i", "/tmp/clip_end.png",
                "-filter_complex", f"[0:v][1:v]overlay=0:0[v1];[2:v]format=rgba,fade=t=in:st={fs:.3f}:d=0.35:alpha=1[e];[v1][e]overlay=0:0:enable='gte(t,{fs:.3f})':shortest=1[v];"
                f"[0:a]afade=t=in:d=0.25,afade=t=out:st={d - 0.6:.3f}:d=0.6[a]",
                "-map", "[v]", "-map", "[a]", "-c:v", "libx264", "-preset", "veryfast", "-crf", "21", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", dst], check=True)
print(f"{dst}  {d:.1f} s  (lines {a}-{b}, {t0:.1f}-{t1:.1f} s of the episode)")
