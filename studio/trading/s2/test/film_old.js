// Season 1 look (lib.js only) for the before/after test: ep19 lines 12, 13, 14, 19.
(function () {
  const N = globalThis.NBM;
  const { G, Shots, RED, GOLD, FLOOR, P, warehouse, forklift, mug, dim, stamp, label, quote, C } = N;
  const SEQ = [], add = (draw, o = {}) => SEQ.push({ draw, in: o.in || 'cut', cam: o.cam || C([1.0, 1.05]) });
  const brk = (ctx, t, oMood, leoMood, o = {}) => {
    warehouse(ctx, t); dim(ctx, 0.2); forklift(ctx, 880, FLOOR + 40, 0.8, -1);
    P(ctx, 'okafor', 700, FLOOR + 170, { s: 1.9, mood: oMood, face: -1, gesture: o.oGesture });
    P(ctx, 'leoWork', 290, FLOOR + 170, { s: 1.9, mood: leoMood, gesture: o.lGesture });
    mug(ctx, 560, FLOOR + 10, 1.0, t);
  };
  add((ctx, t, s) => { brk(ctx, t, 'neutral', 'neutral', { lGesture: 'phone' }); label(ctx, 'BREAK', t, s.t0 + 0.05, GOLD); }, { cam: C([1.0, 1.06, 0, 40]) });
  add((ctx, t, s) => { const a = s.dt < 2.95; brk(ctx, t, 'neutral', 'neutral', { oGesture: a ? 'think' : null }); quote(ctx, a ? '"How many flips?"' : '"Once."', t, s.t0 + (a ? 0.05 : 2.95), a ? 'OKAFOR' : 'LEO'); }, { cam: C([1.02, 1.08, 80, 40]) });
  add((ctx, t, s) => { const a = s.dt < 2.3; brk(ctx, t, 'neutral', a ? 'neutral' : 'tired', { oGesture: a ? 'think' : 'shrug' });
    if (a) quote(ctx, '"What does one flip tell you?"', t, s.t0 + 0.05, 'OKAFOR'); else stamp(ctx, 'NOTHING', t, s.t0 + 2.3, { fill: RED, y: 420, size: 90 }); }, { cam: C([1.02, 1.08, 80, 40]) });
  add((ctx, t, s) => { brk(ctx, t, 'neutral', 'neutral', { oGesture: 'pointUp' }); if (s.dt > 1.2) label(ctx, 'LUCK OR SKILL? 3 QUESTIONS', t, s.t0 + 1.2, GOLD, 300); }, { cam: C([1.02, 1.1, 120, 40]) });
  const S = globalThis.SCORE, shots = S.SHOTS.filter((x) => !x.end), film = Shots.film(shots.map((x, k) => ({ ...SEQ[k], at: x.t })));
  globalThis.Studio.film({ post: { vignette: 0.45, grain: 0.06, paper: 0.25 }, fadeOut: 0.5, draw(ctx, t) { G.t = t; film(ctx, t); globalThis.Subs.draw(ctx, t, S.SUBS, { style: 'pop', size: 60, y: N.CAPY, maxW: 860, highlight: GOLD }); } });
})();
