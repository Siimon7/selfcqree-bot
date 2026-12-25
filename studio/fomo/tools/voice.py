"""Tighten a Freddy voiceover and time every word on the RESULT (no local speech model needed).
  python3 tools/voice.py RAW.wav TRANSCRIPT.json EPDIR OUT.wav [MAXGAP 0.16] [TARGET_WPM 255]
TRANSCRIPT.json = Speko audio_transcribe with word_timestamps of the same RAW audio. Cuts pauses to MAXGAP, speeds up to TARGET_WPM
(at most 1.25x), and writes EPDIR/words.json: [[word as written in lines.txt, start_s, line_no], ...] + EPDIR/voice.json {duration, tempo}."""
import difflib, json, os, re, subprocess, sys
import numpy as np, soundfile as sf
raw, tr, ep, out = sys.argv[1:5]
gap = float(sys.argv[5]) if len(sys.argv) > 5 else .16
wpm = float(sys.argv[6]) if len(sys.argv) > 6 else 255
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", raw, "-ar", "48000", "-ac", "1", "/tmp/_raw.wav"], check=True)
x, sr = sf.read("/tmp/_raw.wav", dtype="float32"); H = sr // 100
r = np.array([np.sqrt((x[i:i + H] ** 2).mean()) for i in range(0, len(x) - H, H)])
act = r > max(.004, np.percentile(r, 95) * .045); G = int(gap * 100)
segs = []; i = 0
while i < len(act):
    if act[i]:
        j = i
        while j < len(act) and act[j]: j += 1
        segs.append([i, j]); i = j
    else: i += 1
parts = []; mp = []; pos = 0; prev = None; F = int(.005 * sr)   # mp: (source start frame, source end frame, output start s)
for a, b in segs:
    a0 = a if prev is None else max(prev, a - min(a - prev, G))
    s = x[a0 * H:b * H].copy(); s[:F] *= np.linspace(0, 1, F); s[-F:] *= np.linspace(1, 0, F)
    parts.append(s); mp.append((a0 / 100, b / 100, pos / sr)); pos += len(s); prev = b
tight = np.concatenate(parts); sf.write("/tmp/_t.wav", tight, sr)
lines = [l.split() for l in open(os.path.join(ep, "lines.txt"), encoding="utf-8") if l.strip()]
T = [(w, k) for k, l in enumerate(lines) for w in l]
tempo = min(1.25, max(1.0, wpm / (len(T) / (len(tight) / sr) * 60)))
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "/tmp/_t.wav", "-af", f"atempo={tempo:.4f},loudnorm=I=-15:TP=-1.5", "-ar", "48000", out], check=True)
def remap(t):
    for a, b, o in mp:
        if t < a: return o / tempo
        if t <= b: return (o + t - a) / tempo
    return len(tight) / sr / tempo
W = json.load(open(tr))["words"]
n = lambda s: re.sub(r"[^a-z0-9']", "", s.lower())
t = [None] * len(T); sm = difflib.SequenceMatcher(None, [n(w) for w, _ in T], [n(w["text"]) for w in W], autojunk=False); eq = 0
for op, a, b, c, d in sm.get_opcodes():
    if op == "equal":
        for k in range(b - a): t[a + k] = remap(W[c + k]["start_ms"] / 1000); eq += 1
    elif op == "replace":
        s0, s1 = remap(W[c]["start_ms"] / 1000), remap(W[d - 1]["end_ms"] / 1000); L = [len(w) + 1 for w, _ in T[a:b]]; q = 0
        for k, l in enumerate(L): t[a + k] = s0 + (s1 - s0) * q / sum(L); q += l
known = [(i, v) for i, v in enumerate(t) if v is not None]
t = np.maximum.accumulate(np.interp(range(len(T)), [i for i, _ in known], [v for _, v in known]))
dur = sf.info(out).duration
json.dump([[w, round(float(v), 3), k] for (w, k), v in zip(T, t)], open(os.path.join(ep, "words.json"), "w"))
json.dump({"duration": round(dur, 3), "tempo": round(tempo, 4)}, open(os.path.join(ep, "voice.json"), "w"))
print(f"{dur:.2f} s, tempo {tempo:.3f}, {len(T) / dur * 60:.0f} wpm, {eq}/{len(T)} words matched exactly")
for k in range(len(lines)): print(f"{[v for (w, q), v in zip(T, t) if q == k][0]:6.2f}", " ".join(lines[k]))
