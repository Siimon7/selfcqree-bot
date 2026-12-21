// Season 2 look test #2: street, Marco's kitchen, the monitor, Leo's kitchen. Voice lines reused from ep18/ep19.
(function () {
  const N = globalThis.NBM, M = globalThis.NBM2, Ch = N.Ch;
  const { clamp, ease, lerp, GOLD, RED } = N;
  const { street2, kitchen2, monitor, frame, moveCam, chip, P2 } = M;
  const SEQ = [], add = (draw, cam, o = {}) => SEQ.push({ draw, cam, parallax: true, in: o.in || 'cut' });
  const PJ = { baseline: 'middle', fam: 'Permanent Marker', weight: 400 };

  // 0 night street in the rain: Leo walks home from the shift, camera tracks him
  add((ctx, t, s) => { const w = Ch.walk(t, { x0: 120, speed: 150, t0: s.t0 }); street2(ctx, t, s, { who: [{ who: 'leoWork', x: w.x, pose: 'walk', walk: w.walk, s: 1.5, look: 0.2 }] }); chip(ctx, 'AFTER MY SHIFT', t, s.t0 + 0.3); },
    (st) => { const x = 120 + 150 * st.dt; return { x: lerp(-60, x - 540, 0.55), y: -10, zoom: 1.15 }; }, { in: 'fade' });
  // 1 Marco's kitchen: notebook, not the cart
  add((ctx, t, s) => { kitchen2(ctx, t, s, { home: 'marco', clock: '7:40', who: [{ who: 'leoWork', x: 250, y: 1360, pose: 'stand', look: 0.4 }, { who: 'marco', x: 720, mood: 'tired', face: -1, look: -0.5, lookY: 0.5 }],
      props: (c) => { N.G.rrect(c, 470, 1000, 190, 60, 6, { fill: '#F4EEE2', lw: 5, seed: 2950 }); N.G.text(c, 'DAY 4/30', 565, 1031, { ...PJ, size: 26, align: 'center', color: N.INK }); } });
    chip(ctx, 'THE NOTEBOOK. NOT THE CART.', t, s.t0 + 1.4); },
    moveCam(frame(540, 960, 1.0), frame(600, 900, 1.15)));
  // 2-3 the monitor: price against him, then the turn
  const W3 = { m: N.NS_WIN, title: 'MARCO · DAY 3 · PAPER' };
  add((ctx, t, s) => { monitor(ctx, t, s, (c) => N.noStopScreen(c, t, { ...W3, k: clamp(0.27 + 0.33 * clamp(s.dt / 2.6)) }), { glowCol: [255, 90, 100] }); },
    moveCam(frame(540, 960, 0.92), frame(560, 930, 0.98)), { in: 'fade' });
  add((ctx, t, s) => { monitor(ctx, t, s, (c) => N.noStopScreen(c, t, { ...W3, k: clamp(0.6 + 0.4 * clamp(s.dt / 2.8)) }), { glowCol: s.dt > 1.6 ? [80, 230, 150] : [255, 90, 100] }); },
    moveCam(frame(560, 930, 0.98), frame(580, 910, 1.02)));
  // 4 Leo's kitchen at night: Mom reads over his shoulder, then says it (lip-sync), camera drifts to her
  add((ctx, t, s) => { const a = s.dt > 2.75;
    kitchen2(ctx, t, s, { clock: '11:20', mood: 'warm', mug: [620, 1060], who: [{ who: 'mom', x: 720, face: -1, look: -0.6, lookY: a ? 0 : 0.5, talk: a, mood: a ? 'happy' : 'neutral', since: a ? s.t0 + 2.75 : undefined }, { who: 'leoWork', x: 330, look: 0.4, lookY: 0.4, gesture: 'phone', listen: a }],
      lights: [{ x: 380, y: 900, r: 260, color: [110, 160, 255], a: 0.7 }] }); },
    moveCam(frame(540, 900, 1.12), frame(680, 820, 1.55)), { in: 'fade' });

  M.run2(SEQ);
})();
