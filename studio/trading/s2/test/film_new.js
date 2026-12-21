// Season 2 look (lib.js + s2/lib2.js) for the before/after test: same four lines, same voice.
(function () {
  const N = globalThis.NBM, M = globalThis.NBM2;
  const { FLOOR, GOLD, RED, clamp, ease, lerp } = N;
  const { breakRoom, frame, moveCam, chip } = M;
  const SEQ = [], add = (draw, cam, o = {}) => SEQ.push({ draw, cam, parallax: true, in: o.in || 'cut' });
  const Y = FLOOR + 170;
  const leo = (o = {}) => ({ who: 'leoWork', x: 290, y: Y, s: 1.9, look: 0.5, ...o });
  const oka = (o = {}) => ({ who: 'okafor', x: 720, y: Y, s: 1.9, face: -1, look: -0.4, ...o });
  const phoneLight = { x: 360, y: 930, r: 260, color: [110, 160, 255], a: 0.75 };

  // 0 wide: the break, Leo shows the phone (cool phone light on his face), slow push in
  add((ctx, t, s) => { breakRoom(ctx, t, s, { who: [leo({ gesture: 'phone', look: 0.2, lookY: 0.4 }), oka({ mood: 'neutral', lookY: 0.3 })], lights: [phoneLight] }); chip(ctx, 'BREAK · 3:10 AM', t, s.t0 + 0.2); },
    moveCam(frame(540, 960, 1.0), frame(520, 980, 1.1)), { in: 'fade' });
  // 1 medium two-shot: Okafor asks (lip-sync), Leo answers "Once."
  add((ctx, t, s) => { const a = s.dt < 2.95;
    breakRoom(ctx, t, s, { who: [leo({ talk: !a, listen: a }), oka({ talk: a, listen: !a, gesture: a ? 'think' : null, since: a ? undefined : s.t0 + 2.95 })], farBlur: 6 }); },
    moveCam(frame(520, 880, 1.32), frame(560, 860, 1.4)));
  // 2 close-up on Okafor over Leo's blurred shoulder; rack focus to Leo on "Nothing."
  add((ctx, t, s) => { const k = ease.inOutCubic(clamp((s.dt - 2.2) / 0.35));
    breakRoom(ctx, t, s, { who: [oka({ talk: s.dt < 2.25, listen: s.dt >= 2.25, depth: 1, mood: 'neutral', look: -0.6 }), leo({ x: 150, y: Y + 330, s: 2.7, talk: s.dt > 2.3, mood: k > 0.5 ? 'tired' : 'neutral', look: 0.9, depth: 1.18 })],
      blurChars: { okafor: lerp(0.01, 7, k), leoWork: lerp(9, 0.01, k) }, farBlur: 9, fg: false, crate: false, mug: false }); },
    (st) => { const k = ease.inOutCubic(clamp((st.dt - 2.2) / 0.35)), a = frame(700, 760, 2.05), b = frame(230, 600, 1.6), h = { x: Math.sin(st.t * 0.7) * 3, y: Math.cos(st.t * 0.6) * 3 };
      return { x: lerp(a.x, b.x, k) + h.x, y: lerp(a.y, b.y, k) + h.y, zoom: lerp(a.zoom, b.zoom, k) }; }, { in: 'cut' });
  // 3 two-shot push: Okafor counts on his fingers
  add((ctx, t, s) => { breakRoom(ctx, t, s, { who: [leo({ mood: 'neutral', look: 0.6, listen: true }), oka({ talk: s.dt < 1.35, gesture: s.dt > 1.3 ? 'pointUp' : 'think', since: s.dt > 1.3 ? s.t0 + 1.3 : undefined })] }); chip(ctx, 'LUCK OR SKILL?', t, s.t0 + 1.4, { color: RED }); },
    moveCam(frame(520, 930, 1.12), frame(600, 880, 1.3)));

  M.run2(SEQ);
})();
