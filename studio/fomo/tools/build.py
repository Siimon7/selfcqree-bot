"""Build the page of one Freddy episode:  python3 tools/build.py EPDIR VOICE.wav OUTDIR
Needs EPDIR/{scene.js, words.json, voice.json} (tools/voice.py). Installs three.js + font into ~/.cache/fomo on first use.
Fills __CAPS__ (1-3 word captions), __ENV__ (mouth), __WORDS__ ([word, time, line]) and __END__ in scene.js."""
import json, os, re, shutil, subprocess, sys
import numpy as np, soundfile as sf
ep, voice, out = sys.argv[1:4]
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); C = os.path.expanduser("~/.cache/fomo")
if not os.path.exists(C + "/node_modules/three"):
    os.makedirs(C, exist_ok=True); subprocess.run(["npm", "i", "--silent", "--prefix", C, "three@0.169.0", "@fontsource/montserrat@5"], check=True)
shutil.rmtree(out, ignore_errors=True); os.makedirs(out + "/vendor/three"); os.makedirs(out + "/fonts")
shutil.copy(C + "/node_modules/three/build/three.module.js", out + "/vendor/three/"); shutil.copytree(C + "/node_modules/three/examples/jsm", out + "/vendor/three/addons")
shutil.copy(C + "/node_modules/@fontsource/montserrat/files/montserrat-latin-800-normal.woff2", out + "/fonts/")
W = json.load(open(ep + "/words.json")); D = json.load(open(ep + "/voice.json"))["duration"] + .05
n = lambda s: re.sub(r"[^a-z']", "", s.lower()); WEAK = set("a an the to of on at in and or your you're he's it's like so that's".split())
def split(w):
    N = len(w); best = {0: (0, [])}
    for e in range(1, N + 1):
        for b in range(max(0, e - 4), e):
            if b not in best: continue
            k = len(" ".join(w[b:e]))
            if k > 17 and e - b > 1: continue
            cost = best[b][0] + (k - 12) ** 2 / 20 + (9 if n(w[e - 1]) in WEAK and e < N else 0) + (8 if k < 4 and N > 1 else 0)
            if e not in best or cost < best[e][0]: best[e] = (cost, best[b][1] + [(b, e)])
    return best[N][1]
caps = []; a = 0; T = [w for w, _, _ in W]; t = [v for _, v, _ in W]
while a < len(T):
    b = a
    while T[b][-1] not in ".,?!": b += 1
    b += 1
    for u, v in split(T[a:b]): caps.append([re.sub(r"[.,]$", "", " ".join(T[a + u:a + v])).upper(), round(max(0, t[a + u] - .04), 2)])
    a = b
for i, c in enumerate(caps): c.append(caps[i + 1][1] if i + 1 < len(caps) else round(D, 2))
x, sr = sf.read(voice); H = sr // 30; e = np.array([np.sqrt((x[i:i + H] ** 2).mean()) for i in range(0, len(x), H)])
env = [round(float(min(1, v)), 2) for v in np.repeat((e / np.percentile(e, 95))[::2], 2)[1:]]
s = open(ep + "/scene.js").read()
for k, v in (("__CAPS__", json.dumps(caps)), ("__ENV__", json.dumps(env)), ("__WORDS__", json.dumps(W)), ("__END__", f"{D:.3f}")): s = s.replace(k, v)
open(out + "/index.html", "w").write((open(root + "/pilot/kit_head.html").read() + "\n" + s).replace("__SPEC__", "{}").replace("__DURATION__", f"{D:.3f}"))
print(f"{D:.2f} s, {len(caps)} captions -> {out}")
