(function () {
  const N = globalThis.NBM, M = globalThis.NBM2, SEQ = [];
  SEQ.push({ parallax: true, in: 'cut', cam: M.moveCam(M.frame(540, 960, 1.0), M.frame(540, 900, 1.15)),
    draw: (ctx, t, s) => { M.hall2(ctx, t, s, { who: [{ who: 'marco', x: 540, mood: 'happy', gesture: 'pointUp' }], extra: (c) => N.creditCard(c, 790, 560, 0.42, { rot: 0.15 }) }); M.chip(ctx, 'SUNDAY · 11 PM', t, s.t0 + 0.2); } });
  M.run2(SEQ);
})();
