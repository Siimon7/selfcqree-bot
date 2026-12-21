"""Build timeline.json + score.js for one episode.

  python3 tools/make_score.py EPDIR        (EPDIR has lines.txt and vo/00.wav, vo/01.wav, ...)

lines.txt: one voice line per row, optional tags in front, e.g.
  [dark] Three forty-seven a.m.
  [hit:boom@0.5] [hold] Account number four. Eleven days.
Tags: mood (carries forward until changed): [lofi] [dark] [tense] [warm] [epic] [silence]
      [hold] = +0.5 s after the line; [hit:KIND@SEC] = sound at SEC into the shot (boom|thud|ting|heart|riser)
"""
import json, re, sys, wave, os
EP = sys.argv[1]
KEY = set("rsi macd ict vwap bollinger stochastic gambling failed don't quit tools lottery small wrong thirty notebook million okafor casino excuse liquidity funded payout passed stop risk journal discipline revenge".split())
NUM = set("one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen twenty thirty forty fifty sixty seventy hundred thousand million".split())
rows = [r.strip() for r in open(os.path.join(EP, "lines.txt"), encoding="utf-8") if r.strip()]
LEAD = 0.06  # a word pops in just before it is heard, so it never feels late
WT_P = os.path.join(EP, "vo", "words.json")
WT = json.load(open(WT_P)) if os.path.exists(WT_P) else None  # real word times (tools/wordtimes.py)
def energy_times(path, words, vol):
    """No transcript: spread the words over the parts of the clip where there is voice (pauses skipped)."""
    import numpy as np
    w = wave.open(path); sr = w.getframerate(); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    hop = max(1, sr // 100); rms = np.array([np.sqrt(np.mean(x[k:k + hop] ** 2)) for k in range(0, max(1, len(x) - hop), hop)])
    act = rms > max(0.01, np.percentile(rms, 90) * 0.12) if len(rms) else np.ones(1, bool)
    cum = np.concatenate([[0], np.cumsum(act)]) / max(1, act.sum())
    wts = [len(re.sub(r"[^A-Za-z0-9]", "", x_)) + 2 for x_ in words]; tot = sum(wts); acc = 0; out = []
    at = lambda f: float(np.searchsorted(cum, min(f, 1.0))) * hop / sr
    for wt in wts:
        a = at(acc / tot); acc += wt; out.append([a, max(a + 0.05, at(acc / tot))])
    return out
FUNC = set("a an the to of in on at for and or but he she it i we they my his her their our your is was be by with that this".split())
def chunks(ws, mx=7):
    """Short-form captions: split at punctuation into phrases, glue tiny phrases to a neighbour,
    then split long phrases into balanced halves that never end on a little word like 'the'."""
    cl, cur = [], []
    for w in ws:
        cur.append(w)
        if w["w"][-1] in ".,!?:;": cl.append(cur); cur = []
    if cur: cl.append(cur)
    k = 0
    while k < len(cl):  # a 1-2 word phrase joins the next one (the last one joins the previous)
        if len(cl[k]) <= 2 and len(cl) > 1:
            if k + 1 < len(cl): cl[k + 1] = cl[k] + cl[k + 1]; del cl[k]; continue
            if len(cl[k - 1]) + len(cl[k]) <= 9: cl[k - 1] += cl[k]; del cl[k]; continue
        k += 1
    out = []
    for c in cl:
        n = len(c)
        if n <= mx: out.append(c); continue
        parts = -(-n // mx); size = n / parts; a = 0
        for q in range(1, parts + 1):
            b = n if q == parts else round(q * size)
            while q < parts and b - 1 > a + 1 and re.sub(r"[^a-z']", "", c[b - 1]["w"].lower()) in FUNC: b -= 1
            out.append(c[a:b]); a = b
    return out

t, mood, shots, subs = 0.4, "lofi", [], []
for i, r in enumerate(rows):
    tags = re.findall(r"^\s*\[([^\]]+)\]", r)
    while True:
        m = re.match(r"\s*\[([^\]]+)\]\s*", r)
        if not m: break
        tag = m.group(1); r = r[m.end():]
        if tag in ("lofi", "dark", "tense", "warm", "epic", "silence"): mood = tag
    tagstr = " ".join(re.findall(r"\[([^\]]+)\]", rows[i]))
    hits = [{"kind": k, "at": float(a)} for k, a in re.findall(r"hit:(\w+)@([\d.]+)", tagstr)]
    w = wave.open(os.path.join(EP, "vo", f"{i:02d}.wav")); vol = w.getnframes() / w.getframerate()
    dur = max(1.5, vol + 0.35) + (0.5 if "hold" in tagstr.split() else 0)
    shots.append({"i": i, "t": round(t, 3), "dur": round(dur, 3), "cap": r, "vol": round(vol, 3), "vo": round(t + 0.2, 3), "mood": mood, "hits": hits})
    t0 = t + 0.2; words = r.split()
    rel = WT.get(f"{i:02d}") if WT else None
    if not rel or len(rel) != len(words): rel = energy_times(os.path.join(EP, "vo", f"{i:02d}.wav"), words, vol)
    ws = []
    for x, (a, b) in zip(words, rel):
        k = re.sub(r"[^a-z'-]", "", x.lower())
        ws.append({"w": x, "t": round(max(t0, t0 + a - LEAD), 3), "end": round(t0 + b, 3), "hl": k in KEY or k in NUM or "$" in x})
    nxt = t + dur + 0.2
    for g in chunks(ws):
        subs.append({"i": i, "t": g[0]["t"], "end": 0, "text": " ".join(w["w"] for w in g), "words": g})
    # each caption stays until the next one starts (the last one of a line: a beat after its last word)
    line_subs = [x for x in subs if x["i"] == i]
    for a_, b_ in zip(line_subs, line_subs[1:]): a_["end"] = round(b_["t"] - 0.08, 3)
    line_subs[-1]["end"] = round(min(line_subs[-1]["words"][-1]["end"] + 0.35, t0 + vol + 0.3), 3)
    t += dur
end = round(t, 3); total = round(t + 4.0, 3)
shots.append({"end": True, "t": end, "dur": 4.0})
json.dump({"total": total, "shots": shots}, open(os.path.join(EP, "timeline.json"), "w"))
js = f"""(function () {{
  const node = typeof require !== 'undefined';
  const U = node ? require('./engine/util') : globalThis.U;
  const MU = node ? require('./engine/music') : globalThis.MUSIC;
  const {{ m, makeClock }} = MU;
  const FPS = 30, FORMAT = '9:16';
  const [W, H] = U.formatSize(FORMAT);
  const SAFE = U.safeArea(W, H);
  const clock = makeClock({{ bpm: 84, offset: 0 }});
  const {{ T, BEAT }} = clock;
  const SHOTS = {json.dumps(shots)};
  const SUBS = {json.dumps(subs)};
  const DURATION = {total}, END = {end};
  const at = (i) => (SHOTS[i] ? SHOTS[i].t : END);
  const SCORE = {{ FPS, FORMAT, W, H, SAFE, DURATION, END, clock, T, BEAT, m, SHOTS, SUBS, at, ev: {{ end: END }}, markers: {{}}, subtitles: SUBS }};
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
}})();
"""
open(os.path.join(EP, "score.js"), "w").write(js)
print(f"{len(rows)} lines, {total:.1f} s" + ("  <-- OVER 3 MIN (must be <= 179 s): cut lines!" if total > 179 else ""))
