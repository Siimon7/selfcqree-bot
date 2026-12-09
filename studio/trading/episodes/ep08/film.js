// NOBODY BELIEVED ME - EP 8 "Day 30" (9:16). One shot per voiceover line, in order.
(function () {
  const N = globalThis.NBM;
  const { G, Shots, clamp, lerp, RED, GRN, GOLD, CREAM, INK, FLOOR, P, kitchen, warehouse, notebook, street, table, laptop, mug, sink,
    stamp, label, quote, dim, black, C, shake, run, rules, screen, bigText, vwapScreen, sweepScreen, SW_WIN, D_RANGE, D_DAY1, VY,
    sticky, contracts, D_FAKEOUT, FAKE_HI } = N;
  const SEQ = [];
  const add = (draw, o = {}) => SEQ.push({ draw, in: o.in || 'cut', cam: o.cam || C([1.0, 1.05]) });

  const PJ = { baseline: 'middle', fam: 'Permanent Marker', weight: 400 };
  const journal = (ctx, rows, o = {}) => {
    black(ctx, '#2A2118'); notebook(ctx, 520, 820, 1.05, o.title || 'PAPER JOURNAL');
    rows.forEach(([l, r, c, lc], i) => { const yy = (o.top || 600) + i * (o.gap || 110); G.text(ctx, l, 260, yy, { ...PJ, size: o.size || 46, color: lc || INK, maxW: r ? 400 : 560 }); if (r) G.text(ctx, r, 790, yy, { ...PJ, size: o.size || 46, align: 'right', color: c }); });
  };
  const KCLK = (c) => ({ clock: c, day: true });
  const okK = (ctx, t, mood, o = {}) => { kitchen(ctx, t, KCLK(o.clock || '10:20')); P(ctx, 'okafor', 540, FLOOR + 170, { s: 2.1, mood, ...o }); };
  const leoK = (ctx, t, mood, o = {}) => { kitchen(ctx, t, KCLK(o.clock || '10:20')); P(ctx, 'leo', 540, FLOOR + 170, { s: 2.1, mood, ...o }); };
  // Leo at the laptop, Okafor sitting at the other end of the table with tea
  const trio = (ctx, t, lm, om, lap = {}, clock = '9:25') => {
    kitchen(ctx, t, KCLK(clock));
    P(ctx, 'okafor', 900, 1130, { s: 1.45, pose: 'sit', face: -1, mood: om, look: -0.5, lookY: 0.2 });
    P(ctx, 'leo', 250, 1130, { s: 1.5, pose: 'sit', mood: lm, look: 0.6, lookY: 0.3 });
    table(ctx); laptop(ctx, t, 520, 1060, { glow: 'rgba(90,140,255,0.22)', ...lap }); mug(ctx, 760, 1050, 0.8, t);
  };
  const hiLine = (ctx) => { const y = VY(FAKE_HI); ctx.setLineDash([14, 10]); ctx.strokeStyle = CREAM; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(80, y); ctx.lineTo(1000, y); ctx.stroke(); ctx.setLineDash([]); G.text(ctx, 'RANGE HIGH', 990, y - 26, { size: 28, align: 'right', baseline: 'middle', fam: 'Bungee', weight: 400, color: CREAM, stroke: INK, strokeW: 6 }); };
  const day30 = (ctx, t, upto, o = {}) => { vwapScreen(ctx, t, { data: D_FAKEOUT, upto, title: o.title || 'DAY 30 · PAPER', titleCol: o.titleCol || GOLD, cross: o.cross, crossMax: 3, pnl: (o.noteK ?? 1) < 0.5 ? 0 : undefined }); if (o.hi) hiLine(ctx); if (o.note !== false) sticky(ctx, 800, 1000, 'NO P&L\nTODAY', { k: o.noteK ?? 1, rot: o.noteRot ?? 0.06, s: 0.85 }); };
  const RULES8 = ['1. STOP LOSS ON EVERY TRADE', '2. MAX 2 TRADES A DAY', '3. MAX DAILY LOSS: $200', '4. STOP-OUT = WALK 10 MIN', '5. 3 VWAP CROSSES = SIT OUT', '6. LOG EVERY TRADE IN R', '7. GRADE RULES, NOT MONEY', '8. ONE MODEL. NO STEP, NO TRADE'];

  // 0-4 the test begins
  add((ctx, t, s) => { day30(ctx, t, 0.04, { noteK: clamp((s.dt - 1.2) / 0.3) }); stamp(ctx, 'DAY 30', t, s.t0 + 0.1, { fill: RED, y: 470, size: 90 }); }, { cam: Shots.combine(C([1.1, 1.0]), shake(12, 1.2, 3)) });
  add((ctx, t, s) => { okK(ctx, t, 'stern', { gesture: 'pointUp', clock: '9:20' }); quote(ctx, 'You only see your rules.', t, s.t0 + 0.6, 'OKAFOR'); }, { cam: C([1.04, 1.1, 0, 60]) });
  add((ctx, t, s) => { street(ctx, t); const x = lerp(160, 620, clamp(s.dt / 3)); P(ctx, 'leoWork', x, FLOOR, { s: 1.35, pose: 'walk', mood: 'neutral', look: 0.5 }); P(ctx, 'okafor', x + 230, FLOOR, { s: 1.4, pose: 'walk', mood: 'neutral' }); label(ctx, '7:10 AM · FIRST TIME', t, s.t0 + 0.2, CREAM); }, { in: { type: 'dip', dur: 0.4, color: '#000' } });
  add((ctx, t, s) => { kitchen(ctx, t, KCLK('7:40')); P(ctx, 'okafor', 280, 1220, { s: 1.4, mood: s.dt > 2.8 ? 'smirk' : 'neutral', look: 0.6 }); P(ctx, 'mom', 760, 1220, { s: 1.3, face: -1, mood: s.dt > 2.8 ? 'smirk' : 'tired', look: -0.6 }); sink(ctx, t, 760); mug(ctx, 560, 990, 0.7, t); if (s.dt > 3.0) label(ctx, '*NOD*', t, s.t0 + 3.0, CREAM); }, { in: 'fade', cam: C([1.0, 1.06, 0, 60]) });
  add((ctx, t, s) => { trio(ctx, t, 'neutral', 'stern', { big: 'DAY 30', bigCol: GOLD }); label(ctx, 'SAY THE STEP. OUT LOUD.', t, s.t0 + 0.4, GOLD); });
  // 5-12 range day, fake breakout
  add((ctx, t, s) => { day30(ctx, t, lerp(0.04, 0.12, clamp(s.dt / 3)), { title: '9:30 · THE OPEN' }); }, { in: 'whip' });
  add((ctx, t, s) => { day30(ctx, t, lerp(0.12, 0.26, clamp(s.dt / 1.8)), { title: '9:30 · THE OPEN' }); }, { cam: C([1.0, 1.06, 0, -40]) });
  add((ctx, t, s) => { day30(ctx, t, 0.3, { cross: true, title: '40 MINUTES' }); stamp(ctx, '3 CROSSES', t, s.t0 + 0.6, { fill: RED, y: 470, size: 80 }); }, { cam: shake(8, 0.6, 2) });
  add((ctx, t, s) => { rules(ctx, t, { lines: RULES8, show: 8, circle: clamp(s.dt / 1.0), circleRow: 4 }); }, { in: 'fade', cam: C([1.04, 1.1, 0, 60]) });
  add((ctx, t, s) => { day30(ctx, t, lerp(0.46, 0.56, clamp(s.dt / 3)), { hi: true, title: '10:15' }); if (s.dt > 3.8) stamp(ctx, 'BUY!!!', t, s.t0 + 3.8, { color: GOLD, y: 470, size: 110 }); }, { in: 'whip', cam: Shots.combine(C([1.0, 1.12, 0, -60]), shake(14, 3.8, 4)) });
  add((ctx, t, s) => { okK(ctx, t, 'stern', { gesture: 'think', clock: '10:15' }); quote(ctx, 'Which step is that?', t, s.t0, 'OKAFOR'); });
  add((ctx, t, s) => { leoK(ctx, t, 'sad', { clock: '10:15' }); quote(ctx, '"None."', t, s.t0, 'LEO'); stamp(ctx, 'NOT MY MODEL', t, s.t0 + 0.7, { fill: '#2D4A6E', y: 1060, size: 60 }); });
  add((ctx, t, s) => { day30(ctx, t, lerp(0.56, 0.66, clamp(s.dt / 1.6)), { hi: true, title: '10:17' }); if (s.dt > 1.4) stamp(ctx, 'FAKEOUT', t, s.t0 + 1.4, { fill: RED, y: 470, size: 90 }); }, { cam: Shots.combine(C([1.0, 1.05]), shake(12, 1.4, 3)) });
  // 13-16 nothing
  add((ctx, t, s) => { kitchen(ctx, t, KCLK(s.dt < 1.8 ? '11:00' : '11:30')); P(ctx, 'leo', 380, 1130, { s: 1.5, pose: 'sit', mood: 'tired', look: 0.6, lookY: 0.3 }); table(ctx); laptop(ctx, t, 760, 1060, { data: D_FAKEOUT, upto: 0.75, sub: 'NO SETUP' }); stamp(ctx, 'NOTHING', t, s.t0 + 0.8, { color: CREAM, y: 480, size: 80 }); if (s.dt > 2.6) stamp(ctx, 'NOTHING', t, s.t0 + 2.6, { color: '#9AA3B8', y: 620, size: 70, rot: 0.05 }); }, { in: { type: 'dip', dur: 0.4, color: '#000' } });
  add((ctx, t, s) => { day30(ctx, t, 0.76, { title: 'REFRESH' }); if (Math.floor(s.dt * 3) % 2) dim(ctx, 0.25); label(ctx, 'F5 · F5 · F5', t, s.t0 + 0.2, GOLD, 470); }, { cam: C([1.02, 1.08]) });
  add((ctx, t, s) => { kitchen(ctx, t, KCLK('11:40')); P(ctx, 'okafor', 540, 1130, { s: 1.6, pose: 'sit', mood: 'neutral', lookY: 0.5 }); table(ctx); mug(ctx, 330, 1050, 0.9, t); G.rrect(ctx, 520, 960, 300, 110, 4, { fill: '#E6D9B8', lw: 5, seed: 1820 }); for (let k = 0; k < 4; k++) G.line(ctx, [[540, 985 + k * 22], [800, 985 + k * 22]], { color: 'rgba(42,34,24,0.4)', lw: 4, seed: 1821 + k }); label(ctx, 'NEVER LOOKED', t, s.t0 + 2.4, CREAM); }, { in: 'fade', cam: C([1.0, 1.08, 0, 60]) });
  // 16-21 the setup on the wrong day
  add((ctx, t, s) => { sweepScreen(ctx, t, { m: SW_WIN, k: lerp(0.52, 0.66, clamp(s.dt / 3.4)), step: 2, lvLabel: 'MORNING LOW', title: '12:05' }); if (s.dt > 3.0) stamp(ctx, 'RECLAIMED', t, s.t0 + 3.0, { fill: '#2E7D4F', y: 470, size: 70 }); }, { in: 'whip' });
  add((ctx, t, s) => { sweepScreen(ctx, t, { m: SW_WIN, k: 0.66, step: 2, lvLabel: 'MORNING LOW', title: '12:05' }); ['1', '2', '3'].forEach((n, j) => stamp(ctx, 'STEP ' + n, t, s.t0 + 0.2 + j * 0.6, { color: GOLD, x: 210 + j * 290, y: 470, size: 52, rot: -0.05 + j * 0.04 })); if (s.dt > 2.6) stamp(ctx, 'CLICK?', t, s.t0 + 2.6, { fill: RED, y: 1180, size: 80 }); }, { cam: C([1.0, 1.08, 0, -40]) });
  add((ctx, t, s) => { leoK(ctx, t, 'angry', { clock: '12:05', gesture: 'point' }); quote(ctx, '"But it\'s my model."', t, s.t0, 'LEO'); });
  add((ctx, t, s) => { okK(ctx, t, 'stern', { clock: '12:05' }); quote(ctx, 'On which kind of day?', t, s.t0, 'OKAFOR'); }, { cam: C([1.04, 1.12, 0, 60]) });
  add((ctx, t, s) => { sweepScreen(ctx, t, { m: SW_WIN, k: lerp(0.66, 1, clamp(s.dt / 1.6)), step: 2, lvLabel: 'MORNING LOW', title: 'WITHOUT ME', titleCol: RED }); if (s.dt > 1.6) stamp(ctx, '+$100', t, s.t0 + 1.6, { fill: '#2E7D4F', y: 470, size: 90 }); if (s.dt > 3.0) stamp(ctx, 'NOT MINE', t, s.t0 + 3.0, { color: RED, y: 1180, size: 70 }); }, { cam: Shots.combine(C([1.0, 1.05]), shake(10, 1.6, 3)) });
  add((ctx, t, s) => { trio(ctx, t, 'angry', 'neutral', { big: '+$100?', bigCol: GRN }, '12:20'); dim(ctx, 0.2); }, { in: 'flash', cam: Shots.combine(C([1.1, 1.3, -120, 120]), shake(14, 0.1, 4)) });
  // 22-26 the test
  add((ctx, t, s) => { okK(ctx, t, 'neutral', { clock: '12:21', gesture: 'think' }); quote(ctx, 'Was it a good trade?', t, s.t0, 'OKAFOR'); });
  add((ctx, t, s) => { vwapScreen(ctx, t, { data: D_RANGE, upto: 1, cross: true, title: 'CHOP DAY', titleCol: RED }); stamp(ctx, 'SWEEPS BOTH SIDES', t, s.t0 + 1.0, { fill: '#2D4A6E', y: 470, size: 54 }); if (s.dt > 3.0) stamp(ctx, '1 WINNER = PROOF?', t, s.t0 + 3.0, { color: GOLD, y: 1180, size: 56 }); }, { in: { type: 'dip', dur: 0.4, color: '#000' } });
  add((ctx, t, s) => { day30(ctx, t, 1, { noteK: 1 - clamp((s.dt - 0.5) / 0.8), noteRot: 0.06 + clamp((s.dt - 0.5) / 0.8) * 0.8, title: 'TRADES: 0' }); if (s.dt > 1.5) stamp(ctx, '0 TRADES · $0', t, s.t0 + 1.5, { fill: '#2D4A6E', y: 470, size: 66 }); }, { cam: C([1.0, 1.08, 60, -100]) });
  add((ctx, t, s) => { okK(ctx, t, 'happy', { clock: '12:22' }); quote(ctx, 'That was the test.', t, s.t0, 'OKAFOR'); }, { cam: C([1.04, 1.12, 0, 60]) });
  add((ctx, t, s) => { black(ctx); bigText(ctx, 'A WHOLE DAY', t, s.t0 + 0.1, 560, { color: CREAM }); bigText(ctx, 'WITH NOTHING.', t, s.t0 + 0.6, 680, { color: CREAM }); bigText(ctx, 'NOTHING INVENTED.', t, s.t0 + 1.7, 880, { color: GOLD, size: 66 }); });
  // 27-33 thirty days in numbers
  add((ctx, t, s) => { kitchen(ctx, t, KCLK('12:30')); P(ctx, 'okafor', 540, 1130, { s: 1.6, pose: 'sit', mood: 'neutral', lookY: 0.5 }); table(ctx); notebook(ctx, 560, 990, 0.24, 'PAGE 1'); }, { in: 'fade', cam: C([1.0, 1.1, 0, 60]) });
  add((ctx, t, s) => { journal(ctx, [['PAPER DAYS', '30', INK], ['OVERALL', '-$25', RED]].slice(0, 1 + Math.floor(s.dt / 1.6)), { title: '30 / 30' }); });
  add((ctx, t, s) => { journal(ctx, [['GRADE A TRADES', '+$105', '#1E7A44'], ['GRADE F TRADES', '-$130', RED]].slice(0, 1 + Math.floor(s.dt / 2.2)), { title: 'BY GRADE' }); });
  add((ctx, t, s) => { journal(ctx, [['DAY 6', '-$240', RED], ['REVENGE, 2x SIZE', '', '#5A4A3A']], { title: 'DAY 6' }); stamp(ctx, 'F', t, s.t0 + 0.6, { color: RED, x: 760, y: 1080, size: 240, rot: -0.12 }); }, { cam: shake(12, 0.6, 2) });
  add((ctx, t, s) => { okK(ctx, t, 'neutral', { clock: '12:31', gesture: 'think' }); quote(ctx, 'Is -$25 a failure?', t, s.t0, 'OKAFOR'); });
  add((ctx, t, s) => { leoK(ctx, t, 'neutral', { clock: '12:31' }); stamp(ctx, 'A MEASUREMENT', t, s.t0 + 0.3, { fill: '#2D4A6E', y: 470, size: 66 }); if (s.dt > 1.4) stamp(ctx, 'RULES = ~BREAK EVEN', t, s.t0 + 1.4, { color: CREAM, y: 1060, size: 52 }); if (s.dt > 3.3) stamp(ctx, 'STILL LEARNING', t, s.t0 + 3.3, { color: GOLD, y: 1190, size: 52, rot: 0.04 }); });
  add((ctx, t, s) => { okK(ctx, t, 'stern', { clock: '12:32', gesture: 'pointUp' }); quote(ctx, 'Be small. With real money.', t, s.t0 + 0.2, 'OKAFOR'); }, { cam: C([1.04, 1.14, 0, 80]) });
  // 34-38 micro
  add((ctx, t, s) => { black(ctx); bigText(ctx, 'NOT THE CHALLENGE.', t, s.t0 + 0.1, 560, { color: '#9AA3B8', size: 54 }); bigText(ctx, 'NOT YET.', t, s.t0 + 1.0, 680, { color: RED }); bigText(ctx, '1 MICRO', t, s.t0 + 1.9, 880, { color: GRN, size: 110, stroke: true }); }, { in: 'whip' });
  add((ctx, t, s) => { contracts(ctx, t, { k: clamp(s.dt / 2.6) }); }, { in: 'fade' });
  add((ctx, t, s) => { contracts(ctx, t, { risk: true, title: s.dt > 2.6 ? ' ' : 'STOP 10 POINTS AWAY' }); if (s.dt > 2.6) stamp(ctx, 'MONEY I CAN LOSE', t, s.t0 + 2.6, { fill: '#2D4A6E', y: 330, size: 50 }); }, { cam: C([1.0, 1.06, 0, -40]) });
  add((ctx, t, s) => { kitchen(ctx, t, KCLK('12:35')); P(ctx, 'leo', 260, 1220, { s: 1.35, mood: 'neutral', look: 0.6 }); P(ctx, 'mom', 760, 1220, { s: 1.3, face: -1, mood: 'neutral', look: -0.6, lookY: -0.2 }); sink(ctx, t, 760); label(ctx, 'THE WHOLE TIME', t, s.t0 + 0.4, CREAM); }, { in: { type: 'dip', dur: 0.4, color: '#000' } });
  add((ctx, t, s) => { kitchen(ctx, t, { ...KCLK('12:35'), warm: true }); P(ctx, 'mom', 540, FLOOR + 280, { s: 2.0, face: -1, mood: 'smirk', look: -0.3 }); quote(ctx, '"Then go small."', t, s.t0 + 1.0, 'MOM'); }, { cam: C([1.0, 1.08, 0, 60]) });
  // 39-41 hook
  add((ctx, t, s) => { screen(ctx, t, { data: D_DAY1, upto: 0.08, sym: 'MNQ · 1m', title: 'MONDAY 9:31', titleCol: GOLD }); stamp(ctx, '1 MICRO', t, s.t0 + 1.2, { fill: '#2E7D4F', y: 470, size: 80 }); if (s.dt > 2.6) stamp(ctx, '$20 RISK', t, s.t0 + 2.6, { color: CREAM, y: 1150, size: 80 }); }, { in: 'flash', cam: C([1.0, 1.06]) });
  add((ctx, t, s) => { warehouse(ctx, t); P(ctx, 'leoWork', 540, FLOOR + 160, { s: 2.0, mood: 'neutral' }); label(ctx, '$14 / HOUR', t, s.t0 + 0.1, GOLD); }, { cam: C([1.0, 1.06, 0, 60]) });
  add((ctx, t, s) => { kitchen(ctx, t, KCLK('9:31')); P(ctx, 'leo', 380, 1130, { s: 1.5, pose: 'sit', mood: 'shock', look: 0.6, lookY: 0.3, sweat: clamp(s.dt / 2) }); table(ctx); laptop(ctx, t, 760, 1060, { data: D_DAY1, upto: 0.1, sub: 'MNQ · LIVE', glow: 'rgba(255,70,90,0.3)' }); dim(ctx, 0.25); stamp(ctx, 'CLICK?', t, s.t0 + 1.8, { fill: RED, y: 520, size: 120 }); }, { in: { type: 'dip', dur: 0.4, color: '#000' }, cam: Shots.combine(C([1.0, 1.2, -100, 100]), shake(10, 1.8, 3)) });

  run(SEQ, 8);
})();
