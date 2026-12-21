"""Ustvari kratek Reel (1080x1920, 8 s zanka): velik hook + tweet kartica vidna takoj, nežna glasbena podlaga."""
from PIL import Image, ImageDraw, ImageFont
import os, random, subprocess, math

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W, H, FPS = 1080, 1920, 30
AVATAR_COLORS = [(255, 224, 204), (214, 236, 214), (255, 214, 226), (222, 214, 255), (210, 232, 250)]
BG_COLORS = [(248, 244, 255), (255, 246, 240), (243, 249, 255), (255, 243, 247), (246, 252, 246)]


def _font(name, size):
    return ImageFont.truetype(os.path.join(ROOT, "fonts", f"Poppins-{name}.ttf"), size)


def _wrap(draw, text, font, maxw):
    lines, cur = [], ""
    for word in text.split():
        t = (cur + " " + word).strip()
        if draw.textlength(t, font=font) <= maxw:
            cur = t
        else:
            lines.append(cur)
            cur = word
    if cur:
        lines.append(cur)
    return lines


def _ease(t):
    return 1 - (1 - min(max(t, 0), 1)) ** 3


HOOKS = [
    "be honest... is this you?",
    "nobody talks about this",
    "tell me i'm not the only one",
    "why is this so accurate",
    "read this twice",
    "this is so me",
    "overthinkers, this one's for you",
    "if you know, you know",
    "send this to your bestie",
    "the most relatable thing today",
    "this hit different",
    "say it louder for the back",
]
INK = (59, 47, 69)


def render_reel(text, out_path, seed=0):
    """8 s zanka: vse je vidno že na prvi sliki (velik hook zgoraj + tweet kartica),
    počasen zoom noter in nazaj ven, da se konec gladko nadaljuje v začetek."""
    rnd = random.Random(seed)
    bg = rnd.choice(BG_COLORS)
    avatar = rnd.choice(AVATAR_COLORS)
    hook = HOOKS[seed % len(HOOKS)]

    probe = ImageDraw.Draw(Image.new("RGB", (10, 10)))
    size = 62 if len(text) < 90 else 56 if len(text) < 140 else 50
    body = _font("Regular", size)
    lines = _wrap(probe, text, body, 860)
    line_h = int(size * 1.4)

    card_w = 980
    card_h = 140 + 50 + len(lines) * line_h + 90
    hook_f = _font("Bold", 74)
    hook_lines = _wrap(probe, hook, hook_f, 900)
    hook_h = len(hook_lines) * 96
    block_h = hook_h + 70 + card_h
    top = (H - block_h) // 2 - 40
    cx, cy = (W - card_w) // 2, top + hook_h + 70

    duration = 8.0
    frames = int(duration * FPS)

    # ena statična slika, vse vidno takoj
    base = Image.new("RGBA", (W, H), bg + (255,))
    d = ImageDraw.Draw(base)
    y = top
    for hl in hook_lines:
        d.text(((W - d.textlength(hl, font=hook_f)) // 2, y), hl, font=hook_f, fill=INK)
        y += 96
    d.rounded_rectangle([cx + 6, cy + 14, cx + card_w + 6, cy + card_h + 14], 40, fill=tuple(int(c * 0.93) for c in bg) + (255,))
    d.rounded_rectangle([cx, cy, cx + card_w - 1, cy + card_h - 1], 40, fill=(255, 255, 255, 255))
    d.ellipse([cx + 50, cy + 50, cx + 160, cy + 160], fill=avatar)
    d.text((cx + 185, cy + 58), "ig: selfcqree", font=_font("Bold", 42), fill=(20, 20, 20))
    d.text((cx + 185, cy + 110), "@selfcqree", font=_font("Regular", 34), fill=(110, 118, 125))
    y = cy + 190
    for line in lines:
        d.text((cx + 60, y), line, font=body, fill=(20, 20, 20))
        y += line_h
    ft = _font("Regular", 40)
    label = "follow @selfcqree for more"
    d.text(((W - d.textlength(label, font=ft)) // 2, cy + card_h + 70), label, font=ft, fill=(120, 112, 128))
    base = base.convert("RGB")

    ff = subprocess.Popen([
        "ffmpeg", "-y", "-loglevel", "error",
        "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
        "-f", "lavfi", "-t", f"{duration:.2f}", "-i",
        # nežna akordna podlaga (C - Am), lastna, brez avtorskih pravic; perioda 4 s -> zanka brez šiva
        "aevalsrc='0.05*(sin(2*PI*261.6*t)+sin(2*PI*329.6*t)+sin(2*PI*392*t))*(0.6+0.4*sin(2*PI*0.25*t))"
        "*if(lt(mod(t,4),2),1,0)+0.05*(sin(2*PI*220*t)+sin(2*PI*261.6*t)+sin(2*PI*329.6*t))"
        "*(0.6+0.4*sin(2*PI*0.25*t))*if(gte(mod(t,4),2),1,0)':s=44100",
        "-af", "lowpass=f=1800",
        "-c:v", "libx264", "-preset", "veryfast", "-pix_fmt", "yuv420p", "-crf", "20",
        "-c:a", "aac", "-b:a", "128k", "-shortest", "-movflags", "+faststart", out_path,
    ], stdin=subprocess.PIPE)

    for i in range(frames):
        t = i / frames
        z = 1 + 0.03 * (1 - math.cos(2 * math.pi * t)) / 2   # 1 -> 1.03 -> 1
        if z > 1.0005:
            zw, zh = int(W * z), int(H * z)
            fr = base.resize((zw, zh), Image.BILINEAR).crop(((zw - W) // 2, (zh - H) // 2, (zw - W) // 2 + W, (zh - H) // 2 + H))
        else:
            fr = base
        ff.stdin.write(fr.tobytes())

    ff.stdin.close()
    if ff.wait() != 0:
        raise RuntimeError("ffmpeg ni uspel")
    return out_path


if __name__ == "__main__":
    import sys
    render_reel(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else "test.mp4")
