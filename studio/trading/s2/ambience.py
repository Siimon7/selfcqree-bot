"""Season 2: location sound (room tone) under the voice + music, from [amb:KIND] tags in lines.txt.
  python3 s2/ambience.py EPDIR IN.mp4 OUT.mp4
Tags carry forward line to line (like moods): [amb:warehouse] [amb:kitchen] [amb:street] [amb:hall] [amb:screen] [amb:none]
Kinds: warehouse = low room rumble + light hum + distant forklift beeps; kitchen = rain on the window + wall clock tick + fridge hum;
street = heavier rain + traffic swells; hall = quiet building tone + muffled TV; screen = computer fan + rare mouse clicks.
Segments crossfade over 0.6 s. Levels sit well under the voice."""
import json, os, re, subprocess, sys, wave
import numpy as np
from scipy.signal import butter, sosfilt

EP, SRC, DST = sys.argv[1:4]
SR = 48000
rng = np.random.default_rng(19)
tl = json.load(open(os.path.join(EP, "timeline.json")))
rows = [r.strip() for r in open(os.path.join(EP, "lines.txt"), encoding="utf-8") if r.strip()]
kinds, cur = [], "none"
for r in rows:
    m = re.search(r"\[amb:(\w+)\]", r)
    if m: cur = m.group(1)
    kinds.append(cur)
total = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", SRC], capture_output=True, text=True).stdout)
n = int(total * SR) + SR
t = np.arange(n) / SR

def filt(x, kind, f):
    return sosfilt(butter(2, f, btype=kind, fs=SR, output="sos"), x)
def brown(n):
    b = np.cumsum(rng.standard_normal(n)); b -= filt(b, "low", 0.5); return b / (np.abs(b).max() + 1e-9)
def norm(x): return x / (np.sqrt(np.mean(x ** 2)) + 1e-9)
def clicks(times, f=2200, dec=0.004, n=n):
    out = np.zeros(n); L = int(0.03 * SR); env = np.exp(-np.arange(L) / (dec * SR)); tone = np.sin(2 * np.pi * f * np.arange(L) / SR) * env
    for s in times:
        i = int(s * SR)
        if i + L < n: out[i:i + L] += tone
    return out
def rain(heavy=1.0):
    w = rng.standard_normal(n); hiss = norm(filt(filt(w, "high", 500), "low", 7000)) * 0.6
    drops = np.zeros(n); idx = rng.integers(0, n - 400, int(total * 60 * heavy));
    for i in idx: drops[i:i + 200] += rng.standard_normal(200) * np.exp(-np.arange(200) / 40) * rng.uniform(0.2, 1)
    return hiss * heavy + norm(filt(drops, "high", 1500)) * 0.35
BED = {}
def bed(kind):
    if kind in BED: return BED[kind]
    if kind == "warehouse":
        x = norm(filt(brown(n), "low", 320)) * 0.05 + np.sin(2 * np.pi * 120 * t) * 0.006
        beep = np.zeros(n)
        for s in np.arange(1.3, total, 3.4):
            for d in (0, 0.3):
                i, L = int((s + d) * SR), int(0.12 * SR)
                if i + L < n: beep[i:i + L] += np.sin(2 * np.pi * 1050 * np.arange(L) / SR) * np.hanning(L)
        beep = beep + np.roll(beep, int(0.12 * SR)) * 0.4 + np.roll(beep, int(0.26 * SR)) * 0.2
        x += beep * 0.012
    elif kind == "kitchen":
        x = rain(0.7) * 0.022 + clicks(np.arange(0.5, total, 1.0), 2600, 0.003) * 0.03 + np.sin(2 * np.pi * 50 * t) * 0.004
    elif kind == "street":
        swell = 0.5 + 0.5 * np.sin(2 * np.pi * t / 7.0) ** 2
        x = rain(1.4) * 0.03 + norm(filt(brown(n), "low", 140)) * 0.035 * swell
    elif kind == "hall":
        tv = norm(filt(filt(rng.standard_normal(n), "high", 300), "low", 1200)) * (0.5 + 0.5 * np.sin(2 * np.pi * 4.2 * t + np.sin(t * 1.3) * 3)) ** 2
        x = norm(filt(brown(n), "low", 200)) * 0.025 + tv * 0.006
    elif kind == "screen":
        x = norm(filt(rng.standard_normal(n), "low", 900)) * 0.012 + clicks(rng.uniform(1, total, int(total / 6)), 3000, 0.002) * 0.02
    else:
        x = np.zeros(n)
    BED[kind] = x.astype(np.float32); return BED[kind]

shots = [s for s in tl["shots"] if not s.get("end")]
end_t = [s["t"] for s in tl["shots"] if s.get("end")][0]
out = np.zeros(n, np.float32)
segs = []  # merge runs of the same kind
for s, k in zip(shots, kinds):
    if segs and segs[-1][2] == k: segs[-1][1] = s["t"] + s["dur"]
    else: segs.append([s["t"], s["t"] + s["dur"], k])
segs[-1][1] = end_t + 0.5  # fade under the end card
X = int(0.6 * SR)
for a, b, k in segs:
    if k == "none": continue
    i0, i1 = max(0, int(a * SR) - X // 2), min(n, int(b * SR) + X // 2)
    env = np.ones(i1 - i0, np.float32); r = min(X, (i1 - i0) // 2)
    env[:r] = np.linspace(0, 1, r); env[-r:] = np.linspace(1, 0, r)
    out[i0:i1] += bed(k)[i0:i1] * env
out = np.clip(out, -1, 1)
tmp = os.path.join(os.path.dirname(os.path.abspath(DST)), "_amb.wav")
with wave.open(tmp, "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype(np.int16).tobytes())
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", SRC, "-i", tmp, "-filter_complex", "[0:a][1:a]amix=inputs=2:normalize=0:duration=first[a]",
                "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", DST], check=True)
os.remove(tmp)
print("ambience:", " | ".join(f"{a:.1f}-{b:.1f}s {k}" for a, b, k in segs))
