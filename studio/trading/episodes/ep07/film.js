// NOBODY BELIEVED ME - EP 7 "ICT, Plainly" (9:16). One shot per voiceover line, in order.
(function () {
  const N = globalThis.NBM;
  const { G, Shots, clamp, lerp, ease, RED, GRN, GOLD, CREAM, INK, FLOOR, P, kitchen, warehouse, notebook, street,
    stamp, label, quote, dim, black, C, shake, run, rules, desk, screen, D_ICT, card, plBars, bigText, stopRun,
    sweepScreen, SW_WIN, SW_FAIL, wordWall } = N;
  const SEQ = [];
  const add = (draw, o = {}) => SEQ.push({ draw, in: o.in || 'cut', cam: o.cam || C([1.0, 1.05]) });

  const PJ = { baseline: 'middle', fam: 'Permanent Marker', weight: 400 };
  const journal = (ctx, rows, o = {}) => {
    black(ctx, '#2A2118'); notebook(ctx, 520, 820, 1.05, o.title || 'PAPER JOURNAL');
    rows.forEach(([l, r, c, lc], i) => { const yy = (o.top || 600) + i * (o.gap || 100); G.text(ctx, l, 260, yy, { ...PJ, size: o.size || 46, color: lc || INK, maxW: r ? 400 : 560 }); if (r) G.text(ctx, r, 790, yy, { ...PJ, size: o.size || 46, align: 'right', color: c }); });
  };
  const okClose = (ctx, t, mood, o = {}) => { warehouse(ctx, t); P(ctx, 'okafor', 540, FLOOR + 170, { s: 2.1, mood, ...o }); };
  const leoClose = (ctx, t, mood, o = {}) => { warehouse(ctx, t); P(ctx, 'leoWork', 540, FLOOR + 160, { s: 2.0, mood, ...o }); };
  const both = (ctx, t, lm, om, o = {}) => { warehouse(ctx, t); P(ctx, 'leoWork', 300, FLOOR, { s: 1.4, mood: lm, look: 0.7, ...(o.leo || {}) }); P(ctx, 'okafor', 780, FLOOR, { s: 1.45, face: -1, mood: om, look: -0.6, ...(o.ok || {}) }); };
  const JARGON = ['ORDER BLOCK', 'FAIR VALUE GAP', 'BREAKER', 'MITIGATION', 'KILL ZONE', 'OTE', 'BOS / CHOCH', 'LIQUIDITY'];
  const RULES8 = ['1. STOP LOSS ON EVERY TRADE', '2. MAX 2 TRADES A DAY', '3. MAX DAILY LOSS: $200', '4. STOP-OUT = WALK 10 MIN', '5. 3 VWAP CROSSES = SIT OUT', '6. LOG EVERY TRADE IN R', '7. GRADE RULES, NOT MONEY', '8. ONE MODEL. NO STEP, NO TRADE'];
  const STEPS = (ctx, t, s, n) => {
    black(ctx, '#2A2118'); notebook(ctx, 520, 820, 1.05, 'ONE MODEL');
    const L = [['1. MARK AN OBVIOUS LOW', "(yesterday's / clean morning low)"], ['2. PRICE BREAKS UNDER IT', '(the stops get taken)'], ['3. CANDLE CLOSES BACK ABOVE', 'buy · stop under new low · 2R']];
    for (let i = 0; i < n; i++) { const yy = 560 + i * 200, wr = i === n - 1 ? clamp(s.dt / 1.2) : 1; const a = L[i][0]; G.text(ctx, a.slice(0, Math.ceil(a.length * wr)), 240, yy, { ...PJ, size: 44, color: INK, maxW: 600 }); if (wr >= 1) G.text(ctx, L[i][1], 260, yy + 66, { ...PJ, size: 32, color: '#5A4A3A', maxW: 580 }); }
  };

  // 0-2 cold open: the stop run
  add((ctx, t, s) => { stopRun(ctx, t, 1); stamp(ctx, '-$50', t, s.t0 + 3.4, { fill: RED, y: 1180, size: 90 }); }, { cam: Shots.combine(C([1.1, 1.0]), shake(12, 0.4, 3)) });
  add((ctx, t, s) => { leoClose(ctx, t, 'sad', { sweat: 0.4 }); dim(ctx, 0.25); stamp(ctx, 'PERSONAL?', t, s.t0 + 0.8, { color: GOLD, y: 1050, size: 70 }); }, { in: { type: 'dip', dur: 0.4, color: '#000' } });
  add((ctx, t, s) => { sweepScreen(ctx, t, { m: SW_WIN, k: 0.45, step: s.dt > 0.8 ? 1 : 0, title: 'BREAK · 3:10 AM' }); label(ctx, 'OKAFOR DRAWS ONE LINE', t, s.t0 + 0.2, CREAM); }, { in: 'whip', cam: C([1.0, 1.06]) });
  // 3-7 where are the stops
  add((ctx, t, s) => { okClose(ctx, t, 'stern', { gesture: 'point' }); quote(ctx, 'Where was your stop?', t, s.t0, 'OKAFOR'); });
  add((ctx, t, s) => { leoClose(ctx, t, 'smirk'); quote(ctx, '"Just under the low."', t, s.t0, 'LEO'); stamp(ctx, 'LIKE EVERY VIDEO', t, s.t0 + 1.2, { fill: '#2D4A6E', y: 460, size: 54 }); });
  add((ctx, t, s) => { okClose(ctx, t, 'stern', { gesture: 'think' }); quote(ctx, "And everybody else's?", t, s.t0, 'OKAFOR'); }, { cam: C([1.05, 1.12, 0, 60]) });
  add((ctx, t, s) => { sweepScreen(ctx, t, { m: SW_WIN, k: 0.45, step: 1, stops: clamp(s.dt / 2.2) }); stamp(ctx, 'SAME PLACE', t, s.t0 + 0.2, { fill: RED, y: 470, size: 70 }); }, { cam: C([1.0, 1.1, 0, -40]) });
  add((ctx, t, s) => { sweepScreen(ctx, t, { m: SW_WIN, k: 0.45, step: 1, stops: 1, lvLabel: 'LIQUIDITY' }); stamp(ctx, 'LIQUIDITY', t, s.t0 + 1.6, { color: GOLD, y: 470, size: 90 }); }, { cam: Shots.combine(C([1.0, 1.06]), shake(8, 1.6, 2)) });
  // 8-13 what liquidity is
  add((ctx, t, s) => { black(ctx, '#0E1118'); bigText(ctx, 'MY STOP (LONG)', t, s.t0 + 0.1, 480, { color: CREAM }); bigText(ctx, '= A SELL ORDER', t, s.t0 + 0.8, 620, { color: RED }); bigText(ctx, 'PRICE TOUCHES IT', t, s.t0 + 2.3, 840, { color: CREAM, size: 50 }); bigText(ctx, '= MARKET SELL', t, s.t0 + 3.2, 980, { color: RED, size: 60 }); });
  add((ctx, t, s) => { black(ctx, '#0E1118'); bigText(ctx, 'BIG BUYER', t, s.t0 + 0.1, 480, { color: GRN }); bigText(ctx, 'NEEDS SELLERS', t, s.t0 + 1.4, 640, { color: CREAM }); bigText(ctx, 'LOTS. AT ONCE.', t, s.t0 + 2.4, 800, { color: GOLD, size: 54 }); });
  add((ctx, t, s) => { sweepScreen(ctx, t, { m: SW_WIN, k: 0.45, step: 1, stops: 1 }); stamp(ctx, 'RIGHT THERE', t, s.t0 + 0.2, { fill: '#2E7D4F', y: 470, size: 70 }); }, { cam: C([1.06, 1.14, 0, -80]) });
  add((ctx, t, s) => { leoClose(ctx, t, 'shock'); dim(ctx, 0.3); stamp(ctx, 'STOP HUNT?', t, s.t0 + 0.3, { color: RED, y: 900, size: 80 }); if (s.dt > 2.4) stamp(ctx, "CAN'T PROVE IT", t, s.t0 + 2.4, { fill: '#2D4A6E', y: 1080, size: 58 }); });
  add((ctx, t, s) => { both(ctx, t, 'neutral', 'stern', { ok: { gesture: 'point' } }); quote(ctx, 'Orders sit there. Price goes looking.', t, s.t0 + 0.8, 'OKAFOR'); }, { cam: C([1.0, 1.06]) });
  add((ctx, t, s) => { screen(ctx, t, { data: D_ICT, upto: 1, ict: clamp(s.dt / 2.5), title: 'ACCOUNT 1-4', titleCol: RED }); }, { in: { type: 'dip', dur: 0.4, color: '#000' } });
  // 14-17 jargon
  add((ctx, t, s) => { wordWall(ctx, t, JARGON, 0); stamp(ctx, '40 WORDS', t, s.t0 + 0.2, { fill: RED, y: 300, size: 70 }); if (s.dt > 2.2) stamp(ctx, '0 RULES', t, s.t0 + 2.2, { color: GOLD, y: 1020, size: 80 }); }, { in: 'flash' });
  add((ctx, t, s) => { screen(ctx, t, { data: D_ICT, upto: 1, ict: 1, title: 'AFTER THE FACT', titleCol: GOLD }); if (s.dt > 1.8) stamp(ctx, 'ALWAYS RIGHT...', t, s.t0 + 1.8, { fill: '#2D4A6E', y: 1180, size: 56 }); });
  add((ctx, t, s) => { okSitless(ctx, t); quote(ctx, 'How many did you write rules for?', t, s.t0, 'OKAFOR'); }, { cam: C([1.04, 1.1, 0, 60]) });
  add((ctx, t, s) => { leoClose(ctx, t, 'sad'); stamp(ctx, '0', t, s.t0 + 0.05, { color: RED, y: 1000, size: 200 }); }, { cam: shake(10, 0.05, 2) });
  function okSitless(ctx, t) { okClose(ctx, t, 'neutral', { gesture: 'think' }); }
  // 18-26 one model
  add((ctx, t, s) => { wordWall(ctx, t, JARGON, clamp(s.dt / 2.4), 7); stamp(ctx, 'ONE IDEA', t, s.t0 + 2.6, { color: GOLD, y: 1000, size: 70 }); }, { in: 'whip' });
  add((ctx, t, s) => { STEPS(ctx, t, s, 1); }, { in: 'fade', cam: C([1.0, 1.06, 0, 80]) });
  add((ctx, t, s) => { STEPS(ctx, t, s, 2); }, { cam: C([1.02, 1.08, 0, 80]) });
  add((ctx, t, s) => { STEPS(ctx, t, s, 3); }, { cam: C([1.04, 1.1, 0, 80]) });
  add((ctx, t, s) => { sweepScreen(ctx, t, { m: SW_WIN, k: lerp(0.5, 1, clamp(s.dt / 4)), step: 3, title: 'SWEEP & RECLAIM' }); }, { in: { type: 'dip', dur: 0.4, color: '#000' } });
  add((ctx, t, s) => { okClose(ctx, t, 'stern', { gesture: 'point' }); quote(ctx, 'Always true?', t, s.t0, 'OKAFOR'); stamp(ctx, 'NO.', t, s.t0 + 1.6, { fill: RED, y: 1060, size: 120 }); });
  add((ctx, t, s) => { sweepScreen(ctx, t, { m: SW_FAIL, k: lerp(0.5, 1, clamp(s.dt / 3)), step: 2, title: 'NOT A SWEEP' }); if (s.dt > 2.2) stamp(ctx, 'A TREND', t, s.t0 + 2.2, { fill: RED, y: 470, size: 80 }); }, { cam: Shots.combine(C([1.0, 1.05]), shake(10, 2.2, 3)) });
  add((ctx, t, s) => { N.vwapScreen(ctx, t, { data: N.D_RANGE, upto: 1, cross: true, title: 'CHOP DAY', titleCol: RED }); stamp(ctx, 'RULE 5: SIT OUT', t, s.t0 + 2.6, { fill: '#2D4A6E', y: 1180, size: 58 }); });
  add((ctx, t, s) => { rules(ctx, t, { lines: RULES8, show: 8, write: clamp(s.dt / 1.6) }); }, { in: 'fade', cam: C([1.04, 1.12, 0, 120]) });
  // 27-35 day 29
  add((ctx, t, s) => { sweepScreen(ctx, t, { m: SW_FAIL, k: lerp(0.3, 0.6, clamp(s.dt / 4.5)), step: 3, lvLabel: "YESTERDAY'S LOW", title: 'DAY 29 · TRADE 1' }); if (s.dt > 3.0) stamp(ctx, 'WEAK', t, s.t0 + 3.0, { color: GOLD, y: 470, size: 70 }); }, { in: { type: 'dip', dur: 0.4, color: '#000' } });
  add((ctx, t, s) => { sweepScreen(ctx, t, { m: SW_FAIL, k: lerp(0.6, 1, clamp(s.dt / 2)), step: 3, lvLabel: "YESTERDAY'S LOW", title: 'DAY 29 · TRADE 1', pnl: s.dt > 1.4 ? -50 : undefined }); if (s.dt > 2.6) stamp(ctx, 'REAL BREAKDOWN', t, s.t0 + 2.6, { fill: RED, y: 470, size: 60 }); }, { cam: Shots.combine(C([1.0, 1.05]), shake(12, 1.4, 3)) });
  add((ctx, t, s) => { journal(ctx, [['DAY 29 · TRADE 1', '-$50', RED], ['followed every step', '', INK]], { top: 640 }); stamp(ctx, 'A', t, s.t0 + 0.6, { color: GRN, x: 760, y: 1100, size: 220, rot: -0.12 }); }, { cam: shake(10, 0.6, 2) });
  add((ctx, t, s) => { street(ctx, t); P(ctx, 'leo', lerp(260, 820, clamp(s.dt / 3.6)), FLOOR, { s: 1.4, mood: 'tired' }); label(ctx, 'RULE 4 · 10 MIN', t, s.t0 + 0.3, CREAM); }, { in: 'fade' });
  add((ctx, t, s) => { sweepScreen(ctx, t, { m: SW_WIN, k: lerp(0.3, 0.66, clamp(s.dt / 4.5)), step: 2, lvLabel: 'MORNING LOW', title: 'DAY 29 · TRADE 2' }); if (s.dt > 3.6) stamp(ctx, 'RECLAIMED', t, s.t0 + 3.6, { fill: '#2E7D4F', y: 470, size: 66 }); }, { in: 'whip' });
  add((ctx, t, s) => { sweepScreen(ctx, t, { m: SW_WIN, k: 0.68, step: 3, lvLabel: 'MORNING LOW', title: 'DAY 29 · TRADE 2' }); label(ctx, 'STEP 3', t, s.t0 + 0.1, GOLD, 470); }, { cam: C([1.0, 1.08, 0, -40]) });
  add((ctx, t, s) => { sweepScreen(ctx, t, { m: SW_WIN, k: lerp(0.68, 1, clamp(s.dt / 2)), step: 3, lvLabel: 'MORNING LOW', title: '+11 MIN', pnl: s.dt > 1.6 ? 100 : undefined }); }, { cam: Shots.combine(C([1.0, 1.05]), shake(10, 1.6, 3)) });
  add((ctx, t, s) => { plBars(ctx, [-50, 100], clamp(s.dt / 1.2), { title: 'DAY 29 · BOTH A', titleCol: GRN, labels: true, total: true }); });
  add((ctx, t, s) => { journal(ctx, [['OVERALL', '-$25', RED], ['PAPER DAYS LEFT', '1', INK]].slice(0, 1 + Math.floor(s.dt / 1.3)), { title: 'DAY 29 / 30' }); });
  // 36-41 the test
  add((ctx, t, s) => { wordWall(ctx, t, JARGON, 1, 7); dim(ctx, clamp(s.dt / 3) * 0.7); bigText(ctx, 'CALM.', t, s.t0 + 3.2, 820, { color: CREAM, size: 90 }); }, { in: 'fade' });
  add((ctx, t, s) => { warehouse(ctx, t); P(ctx, 'okafor', 540, 1110, { s: 1.6, pose: 'sit', mood: 'neutral', lookY: 0.5 }); notebook(ctx, 600, 960, 0.22, 'DAY 29'); label(ctx, '3:40 AM', t, s.t0 + 0.2, CREAM); }, { in: { type: 'dip', dur: 0.5, color: '#000' }, cam: C([1.0, 1.1, 0, 60]) });
  add((ctx, t, s) => { okClose(ctx, t, 'stern'); quote(ctx, 'Tomorrow is day thirty.', t, s.t0 + 0.6, 'OKAFOR'); }, { cam: C([1.04, 1.12, 0, 60]) });
  add((ctx, t, s) => { leoClose(ctx, t, 'shock'); quote(ctx, '"Real money?"', t, s.t0, 'LEO'); });
  add((ctx, t, s) => { okClose(ctx, t, 'stern', { gesture: 'pointUp' }); dim(ctx, 0.3); quote(ctx, 'First you pass my test.', t, s.t0 + 0.4, 'OKAFOR'); if (s.dt > 2.2) stamp(ctx, 'NOT ABOUT MONEY', t, s.t0 + 2.2, { fill: '#2D4A6E', y: 1060, size: 60 }); }, { cam: C([1.04, 1.14, 0, 80]) });
  add((ctx, t, s) => { black(ctx, '#0E1118'); notebook(ctx, 540, 820, 0.8, 'DAY 30 / 30'); dim(ctx, 0.4); stamp(ctx, "OKAFOR'S", t, s.t0 + 0.3, { color: CREAM, y: 560, size: 80 }); stamp(ctx, 'TEST?', t, s.t0 + 1.1, { fill: RED, y: 760, size: 120 }); }, { in: 'flash', cam: Shots.combine(C([1.0, 1.12]), shake(12, 1.1, 3)) });

  run(SEQ, 7);
})();
