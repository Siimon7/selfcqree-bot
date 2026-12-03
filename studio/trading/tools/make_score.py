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
    wts = [len(re.sub(r"[^A-Za-z0-9]", "", x)) + 2.5 + (3 if x[-1] in ".,!?" else 0) for x in words]
    tot = sum(wts); acc = 0; ws = []
    for x, wt in zip(words, wts):
        a = t0 + vol * acc / tot; acc += wt; b = t0 + vol * acc / tot
        k = re.sub(r"[^a-z'-]", "", x.lower())
        ws.append({"w": x, "t": round(a, 3), "end": round(b, 3), "hl": k in KEY or k in NUM or "$" in x})
    subs.append({"i": i, "t": round(t0, 3), "end": round(t0 + vol, 3), "text": r, "words": ws})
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
