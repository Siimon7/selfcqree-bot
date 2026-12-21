(function () {
  const node = typeof require !== 'undefined';
  const U = node ? require('./engine/util') : globalThis.U;
  const MU = node ? require('./engine/music') : globalThis.MUSIC;
  const { m, makeClock } = MU;
  const FPS = 30, FORMAT = '9:16';
  const [W, H] = U.formatSize(FORMAT);
  const SAFE = U.safeArea(W, H);
  const clock = makeClock({ bpm: 84, offset: 0 });
  const { T, BEAT } = clock;
  const SHOTS = [{"i": 0, "t": 0.4, "dur": 4.618, "cap": "Sunday, eleven p.m. Marco at my door, holding his credit card.", "vol": 4.268, "vo": 0.6, "mood": "tense", "hits": []}, {"end": true, "t": 5.018, "dur": 4.0}];
  const SUBS = [{"i": 0, "t": 0.6, "end": 4.868, "text": "Sunday, eleven p.m. Marco at my door, holding his credit card.", "words": [{"w": "Sunday,", "t": 0.6, "end": 1.167, "hl": false}, {"w": "eleven", "t": 1.167, "end": 1.587, "hl": true}, {"w": "p.m.", "t": 1.587, "end": 1.957, "hl": false}, {"w": "Marco", "t": 1.957, "end": 2.327, "hl": false}, {"w": "at", "t": 2.327, "end": 2.549, "hl": false}, {"w": "my", "t": 2.549, "end": 2.771, "hl": false}, {"w": "door,", "t": 2.771, "end": 3.239, "hl": false}, {"w": "holding", "t": 3.239, "end": 3.708, "hl": false}, {"w": "his", "t": 3.708, "end": 3.98, "hl": false}, {"w": "credit", "t": 3.98, "end": 4.399, "hl": false}, {"w": "card.", "t": 4.399, "end": 4.868, "hl": false}]}];
  const DURATION = 5.618, END = 5.018;
  const at = (i) => (SHOTS[i] ? SHOTS[i].t : END);
  const SCORE = { FPS, FORMAT, W, H, SAFE, DURATION, END, clock, T, BEAT, m, SHOTS, SUBS, at, ev: { end: END }, markers: {}, subtitles: SUBS };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();

// S2 MOUTH
(function () { const S = typeof module !== 'undefined' ? module.exports : globalThis.SCORE; S.MOUTH = { fps: 30, open: [0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.13, 0.27, 0.33, 0.43, 0.68, 0.78, 0.67, 0.65, 0.81, 0.96, 0.96, 0.77, 0.47, 0.27, 0.15, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.12, 0.45, 0.8, 0.97, 0.93, 0.68, 0.45, 0.4, 0.33, 0.18, 0.17, 0.36, 0.5, 0.45, 0.35, 0.3, 0.26, 0.17, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.18, 0.43, 0.61, 0.51, 0.23, 0.13, 0.4, 0.8, 0.96, 0.86, 0.58, 0.28, 0.25, 0.36, 0.35, 0.24, 0.23, 0.32, 0.32, 0.22, 0.12, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.36, 0.8, 0.86, 0.6, 0.47, 0.44, 0.4, 0.35, 0.29, 0.23, 0.16, 0.2, 0.33, 0.34, 0.24, 0.15, 0.0, 0.0, 0.18, 0.28, 0.24, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0] }; })();
