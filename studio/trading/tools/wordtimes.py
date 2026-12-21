"""Real per-word subtitle timing from the Speko transcript (word_timestamps) of one voice blob.
  python3 tools/wordtimes.py TRANSCRIPT.json BLOB.wav CUT_MS,CUT_MS,... EPDIR OFFSET [TEMPO]
Use the SAME blob, cuts, offset and tempo as tools/cutvo.py. Writes/updates EPDIR/vo/words.json:
  {"NN": [[start_s, end_s], ...]}  one pair per word of line NN (as written in lines.txt, tags removed),
  in seconds from the start of vo/NN.wav (after cutvo's silence trim and tempo).
tools/make_score.py uses it for the subtitles; without it make_score falls back to an energy-based estimate."""
import difflib, json, os, re, subprocess, sys, wave
import numpy as np

tr_path, blob, cuts, ep, off = sys.argv[1], sys.argv[2], [int(c) for c in sys.argv[3].split(",") if c], sys.argv[4], int(sys.argv[5])
tempo = float(sys.argv[6]) if len(sys.argv) > 6 else 1.05
tr = json.load(open(tr_path))
W = tr["words"]
rows = [re.sub(r"^(\s*\[[^\]]+\]\s*)+", "", r.strip()) for r in open(os.path.join(ep, "lines.txt"), encoding="utf-8") if r.strip()]
subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", blob, "-ar", "44100", "-ac", "1", "/tmp/wt_full.wav"], check=True)
w = wave.open("/tmp/wt_full.wav"); sr = w.getframerate(); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768; w.close()
thr = 10 ** (-45 / 20)
bounds = [0] + cuts + [int(len(x) / sr * 1000)]
norm = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())
NUMW = {"0": "zero", "1": "one", "2": "two", "3": "three", "4": "four", "5": "five", "6": "six", "7": "seven", "8": "eight", "9": "nine"}
def spread(wts, s0, s1, act):
    """split [s0, s1] (seconds) between words by letters, counting only frames with voice (10 ms frames)"""
    tot = sum(wts)
    if act is None or s1 - s0 < 0.05:
        acc = 0; o = []
        for wt in wts: o.append([s0 + (s1 - s0) * acc / tot, s0 + (s1 - s0) * (acc + wt) / tot]); acc += wt
        return o
    f0, f1 = int(s0 * 100), max(int(s0 * 100) + 1, int(s1 * 100)); seg = act[f0:f1]
    if not seg.any(): seg = np.ones(f1 - f0, bool)
    cum = np.concatenate([[0], np.cumsum(seg)]) / seg.sum()
    at = lambda f: s0 + float(np.searchsorted(cum, min(f, 1.0))) / 100
    acc = 0; o = []
    for wt in wts: a = at(acc / tot); acc += wt; o.append([a, max(a + 0.05, at(acc / tot))])
    return o
out_p = os.path.join(ep, "vo", "words.json")
out = json.load(open(out_p)) if os.path.exists(out_p) else {}
for k in range(len(bounds) - 1):
    li = off + k
    if li >= len(rows): break
    a_ms, b_ms = bounds[k], bounds[k + 1]
    seg = x[int(a_ms * sr / 1000): int(b_ms * sr / 1000)]
    nz = np.nonzero(np.abs(seg) > thr)[0]
    lead_ms = (nz[0] / sr * 1000) if len(nz) else 0
    tw = [ww for ww in W if a_ms - 30 <= ww["start_ms"] < b_ms]
    rel = lambda ms: max(0.0, (ms - a_ms - lead_ms) / tempo / 1000)
    text = rows[li].split()
    lw = os.path.join(ep, "vo", f"{li:02d}.wav")
    line_act = None
    if os.path.exists(lw):
        q = wave.open(lw); qsr = q.getframerate(); qx = np.frombuffer(q.readframes(q.getnframes()), np.int16).astype(np.float32) / 32768; hop = qsr // 100
        r_ = np.array([np.sqrt(np.mean(qx[m:m + hop] ** 2)) for m in range(0, max(1, len(qx) - hop), hop)])
        line_act = r_ > max(0.01, np.percentile(r_, 90) * 0.12)
    tn = [norm(t) for t in text]; wn = [norm(ww["text"]) for ww in tw]
    sm = difflib.SequenceMatcher(None, tn, wn, autojunk=False)
    times = [None] * len(text)
    for op, i1, i2, j1, j2 in sm.get_opcodes():
        if op == "equal":
            for d in range(i2 - i1): times[i1 + d] = [rel(tw[j1 + d]["start_ms"]), rel(tw[j1 + d]["end_ms"])]
        elif op == "replace" and j2 > j1:  # e.g. "ninety. one hundred forty" <-> "90 140": spread over the VOICED audio of the span
            s0, s1 = rel(tw[j1]["start_ms"]), rel(tw[j2 - 1]["end_ms"])
            for i, ab in zip(range(i1, i2), spread([len(tn[i]) + 1 for i in range(i1, i2)], s0, s1, line_act)): times[i] = ab
    # fill words the transcript missed between known neighbours
    for i in range(len(text)):
        if times[i] is None:
            p = next((times[j][1] for j in range(i - 1, -1, -1) if times[j]), 0.0)
            nx = next((times[j][0] for j in range(i + 1, len(text)) if times[j]), p + 0.3)
            run = [j for j in range(i, len(text)) if times[j] is None]
            run = run[: next((q for q, j in enumerate(run) if j != i + q), len(run))]
            for q, j in enumerate(run): times[j] = [p + (nx - p) * q / len(run), p + (nx - p) * (q + 1) / len(run)]
    out[f"{li:02d}"] = [[round(a, 3), round(b, 3)] for a, b in times]
    print(li, " ".join(f"{t}@{a:.2f}" for t, (a, _) in zip(text, times)))
json.dump(out, open(out_p, "w"))
