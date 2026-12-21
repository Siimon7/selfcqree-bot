"""Season 2: add a lip-sync envelope (SCORE.MOUTH) to an episode's score.js.
  python3 s2/mouth.py EPDIR [TAIL_SECONDS]
Reads timeline.json + vo/NN.wav (each line starts at shot.vo) and appends
SCORE.MOUTH = {fps, open: [0..1 per frame]}  (loudness, smoothed, with syllable-rate wobble kept).
TAIL_SECONDS (optional) shortens the film's end (DURATION = END + TAIL) for test clips without an end card."""
import json, os, sys, wave
import numpy as np

EP = sys.argv[1]
tail = float(sys.argv[2]) if len(sys.argv) > 2 else None
FPS = 30
tl = json.load(open(os.path.join(EP, "timeline.json")))
total = tl["total"]
env = np.zeros(int(total * FPS) + 2)
for s in tl["shots"]:
    if s.get("end"):
        continue
    w = wave.open(os.path.join(EP, "vo", f"{s['i']:02d}.wav"))
    sr = w.getframerate()
    x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    hop = sr // FPS
    rms = np.array([np.sqrt(np.mean(x[k:k + hop] ** 2)) for k in range(0, len(x) - hop, hop)])
    if not len(rms):
        continue
    rms = rms / (np.percentile(rms, 95) + 1e-6)
    start = int(round(s["vo"] * FPS))
    seg = np.clip(rms, 0, 1)
    env[start:start + len(seg)] = np.maximum(env[start:start + len(seg)], seg[: max(0, len(env) - start)])
# light smoothing (keeps syllables) + gate
sm = np.convolve(env, [0.25, 0.5, 0.25], mode="same")
sm = np.where(sm < 0.12, 0, sm)
p = os.path.join(EP, "score.js")
js = open(p).read()
if tail is not None:
    end = [s["t"] for s in tl["shots"] if s.get("end")][0]
    js = js.replace(f"const DURATION = {total}", f"const DURATION = {round(end + tail, 3)}")
js = js.split("\n// S2 MOUTH")[0]
js += "\n// S2 MOUTH\n(function () { const S = typeof module !== 'undefined' ? module.exports : globalThis.SCORE; S.MOUTH = { fps: %d, open: %s }; })();\n" % (FPS, json.dumps([round(float(v), 2) for v in sm]))
open(p, "w").write(js)
print("mouth frames", len(sm), "talking", int((sm > 0).sum()))
