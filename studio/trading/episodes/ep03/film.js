// NOBODY BELIEVED ME - EP 3 "Day Six" (9:16). One shot per voiceover line, in order.
(function () {
  const N = globalThis.NBM;
  const { G, Shots, clamp, lerp, ease, W, RED, GRN, GOLD, CREAM, INK, FLOOR, P, screen, kitchen, table, laptop, warehouse, hall,
    notebook, stamp, label, quote, dim, black, C, shake, desk, run, rules, mug, series, D_XMAS, D_DAY1 } = N;
  const SEQ = [];
  const add = (draw, o = {}) => SEQ.push({ draw, in: o.in || 'cut', cam: o.cam || C([1.0, 1.05]) });

  // data: three paper trades on day six
  const T1 = series(301, 40, (u) => (u < 0.45 ? 0.01 : -0.03), 0.08, 0.5);
  const T2 = series(302, 40, (u) => (u < 0.45 ? -0.01 : 0.03), 0.08, 0.5);
  const T3 = series(303, 40, (u) => (u < 0.3 ? 0.012 : -0.035), 0.13, 0.55);
  const PLAIN = series(304, 44, (u) => (u < 0.5 ? 0.008 : -0.004), 0.08, 0.35);

  const pallet = (ctx) => G.rrect(ctx, 300, 1100, 480, 140, 6, { fill: '#B98A5E', lw: 5, seed: 3001, hatch: { color: 'rgba(60,35,10,0.2)', gap: 14 } });
  const okSit = (ctx, t, mood, o = {}) => { warehouse(ctx, t); pallet(ctx); P(ctx, 'okafor', 540, 1110, { s: 1.6, pose: 'sit', mood, ...o }); };
  const okClose = (ctx, t, mood, o = {}) => { warehouse(ctx, t); P(ctx, 'okafor', 540, FLOOR + 170, { s: 2.1, mood, ...o }); };
  const leoClose = (ctx, t, mood, o = {}) => { warehouse(ctx, t); P(ctx, 'leoWork', 540, FLOOR + 160, { s: 2.0, mood, ...o }); };
  const leoHome = (ctx, t, mood, o = {}) => { kitchen(ctx, t, { clock: o.clock || '9:52' }); P(ctx, 'leo', 540, FLOOR + 170, { s: 2.0, mood, ...o }); };
  const stopLine = (ctx, lv, txt = 'STOP') => { const sy = 340 + 760 * (1 - lv); ctx.setLineDash([16, 10]); ctx.strokeStyle = RED; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(80, sy); ctx.lineTo(1000, sy); ctx.stroke(); ctx.setLineDash([]); G.text(ctx, txt, 960, sy - 26, { size: 34, align: 'right', baseline: 'middle', fam: 'Bungee', weight: 400, color: RED }); };
  const pen = (ctx, x, y) => { ctx.save(); ctx.translate(x, y); ctx.rotate(0.6); G.rrect(ctx, -14, -220, 28, 200, 8, { fill: '#2D4A6E', lw: 5, seed: 3002 }); G.poly(ctx, [[-14, -20], [14, -20], [0, 16]], { fill: '#E9E2D0', lw: 4, seed: 3003, step: 8 }); ctx.restore(); };
  const PJ = { size: 46, baseline: 'middle', fam: 'Permanent Marker', weight: 400 };
  // journal page: rows [left, right, color]; last row can be partially written with wr
  const journal = (ctx, rows, o = {}) => {
    black(ctx, '#2A2118'); notebook(ctx, 520, 820, 1.05, o.title || 'PAPER JOURNAL');
    const wr = o.write ?? 1;
    rows.forEach(([l, r, c], i) => {
      const last = i === rows.length - 1, k = last ? clamp(wr) : 1; if (k <= 0) return;
      const yy = (o.top || 600) + i * (o.gap || 100), txt = l.slice(0, Math.ceil(l.length * k));
      G.text(ctx, txt, 260, yy, { ...PJ, size: o.size || 46, color: o.ghost && last ? 'rgba(40,40,60,0.35)' : INK, maxW: r ? 440 : 560 });
      if (r && k >= 1) G.text(ctx, r, 790, yy, { ...PJ, size: o.size || 46, align: 'right', color: o.ghost && last ? 'rgba(140,40,40,0.35)' : c });
    });
    if (o.pen) pen(ctx, o.pen[0], o.pen[1]);
  };
  const OLD = [['DAY 1', '-$40', RED], ['DAY 2', '+$60', GRN], ['DAY 3', '-$25', RED], ['DAY 4', '+$35', GRN], ['DAY 5', '-$10', RED]];
  const RULES4 = ['1. STOP LOSS ON EVERY TRADE', '2. MAX 2 TRADES A DAY', '3. MAX DAILY LOSS: $200', '4. AFTER ANY STOP-OUT:', '   stand up. walk away. 10 min.'];

  // 0-1 cold open
  add((ctx, t, s) => { black(ctx, '#07080C'); stamp(ctx, 'DAY 6', t, s.t0 + 0.1, { color: CREAM, y: 560, size: 170, rot: 0 }); stamp(ctx, '3 TRADES', t, s.t0 + 1.5, { color: RED, y: 780, size: 100 }); stamp(ctx, 'RULES SAID 2', t, s.t0 + 3.0, { fill: RED, y: 960, size: 64, rot: 0.04 }); }, { cam: Shots.combine(C([1.12, 1.0]), shake(12, 0.2, 3)) });
  add((ctx, t, s) => { desk(ctx, t, 'neutral', null, { data: D_DAY1, upto: 0.4, sub: 'PAPER · DAY 6', glow: 'rgba(90,140,255,0.22)' }, '9:28'); mug(ctx, 180, 1050, 0.9, t); label(ctx, 'COFFEE. CHART. CALM.', t, s.t0 + 0.8, CREAM); }, { in: 'fade' });
  // 2-5 two stops
  add((ctx, t, s) => { screen(ctx, t, { data: T1, upto: lerp(0.4, 0.8, clamp(s.dt / 3.5)), title: 'TRADE 1 · LONG', titleCol: GRN, pnl: s.dt > 3 ? -50 : lerp(0, -45, clamp((s.dt - 1) / 2)) }); stopLine(ctx, 0.42); if (s.dt > 3) stamp(ctx, 'STOPPED', t, s.t0 + 3, { color: RED, y: 520, size: 80 }); });
  add((ctx, t, s) => { desk(ctx, t, 'smirk', 'shrug', { data: T1, upto: 0.8, sub: 'TRADE 1', big: '-$50' }, '9:36'); label(ctx, "THAT'S WHAT STOPS ARE FOR", t, s.t0 + 0.4, GOLD); });
  add((ctx, t, s) => { screen(ctx, t, { data: T2, upto: lerp(0.4, 0.8, clamp(s.dt / 4.5)), title: 'TRADE 2 · SHORT', titleCol: RED, pnl: s.dt > 4.3 ? -100 : lerp(-50, -95, clamp((s.dt - 1.5) / 2.6)) }); stopLine(ctx, 0.6); if (s.dt > 4.3) stamp(ctx, 'STOPPED AGAIN', t, s.t0 + 4.3, { color: RED, y: 520, size: 70 }); }, { cam: C([1.0, 1.08, 0, 60]) });
  add((ctx, t, s) => { rules(ctx, t, { lines: RULES4.slice(0, 3), circle: clamp((s.dt - 1.6) / 0.6), circleRow: 1 }); stamp(ctx, 'LAPTOP CLOSED', t, s.t0 + 2.6, { fill: '#2D4A6E', y: 1120, size: 66 }); }, { in: 'fade', cam: C([1.05, 1.1, 0, -40]) });
  // 6-14 revenge
  add((ctx, t, s) => { desk(ctx, t, 'angry', 'typing', { data: T2, upto: 0.8, sub: 'TRADE 2', big: '-$50' }, '9:51'); dim(ctx, 0.25); }, { in: 'flash', cam: C([1.1, 1.35, 120, 120]) });
  add((ctx, t, s) => { leoHome(ctx, t, 'angry', { clock: '9:51' }); dim(ctx, 0.2, '60,0,10'); label(ctx, 'I WANTED IT BACK', t, s.t0 + 2.2, RED); }, { cam: C([1.0, 1.1, 0, 60]) });
  add((ctx, t, s) => { black(ctx); stamp(ctx, 'REVENGE TRADING', t, s.t0 + 0.2, { fill: RED, y: 560, size: 76 }); stamp(ctx, 'NOT A STRATEGY', t, s.t0 + 1.6, { color: CREAM, y: 740, size: 64, rot: 0.03 }); stamp(ctx, 'A FEELING WITH A BUY BUTTON', t, s.t0 + 3.0, { color: GOLD, y: 900, size: 42, rot: -0.02 }); });
  add((ctx, t, s) => { screen(ctx, t, { data: T3, upto: lerp(0.15, 0.3, clamp(s.dt / 3)), title: 'TRADE 3 · SIZE x2', titleCol: RED, pnl: -100 }); stamp(ctx, 'NO PLAN', t, s.t0 + 3.2, { color: GOLD, y: 520, size: 80 }); }, { in: 'whip', cam: shake(10, 0.3, 3) });
  add((ctx, t, s) => { screen(ctx, t, { data: T3, upto: lerp(0.3, 0.5, clamp(s.dt / 2.5)), title: 'TRADE 3 · SIZE x2', titleCol: RED, pnl: lerp(-100, -150, clamp(s.dt / 2.5)) }); label(ctx, "THE MARKET DOESN'T KNOW YOU LOST", t, s.t0 + 0.3, CREAM, 330); });
  add((ctx, t, s) => { screen(ctx, t, { data: T3, upto: lerp(0.5, 1, clamp(s.dt / 1.8)), title: '2 MINUTES', titleCol: RED, pnl: lerp(-150, -240, clamp(s.dt / 1.8)) }); stamp(ctx, '-$140', t, s.t0 + 1.9, { fill: RED, y: 560, size: 110 }); }, { cam: Shots.combine(C([1.0, 1.06]), shake(16, 1.9, 4)) });
  add((ctx, t, s) => { black(ctx); G.text(ctx, 'DAY 6 TOTAL', 490, 520, { size: 44, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#9AA3B8' }); stamp(ctx, '-$240', t, s.t0 + 0.6, { color: RED, y: 700, size: 170, rot: 0 }); }, { in: 'flash' });
  add((ctx, t, s) => { rules(ctx, t, { lines: RULES4.slice(0, 3), cross: 2, crossK: clamp((s.dt - 2.2) / 0.4) }); }, { cam: C([1.05, 1.12, 0, 0]) });
  add((ctx, t, s) => { rules(ctx, t, { lines: RULES4.slice(0, 3), cross: 1, crossK: clamp(s.dt / 0.3) }); ctx.save(); ctx.translate(520, 800); ctx.rotate(-0.02); G.line(ctx, [[-300, -136], [360, -86]], { color: RED, lw: 14, seed: 3010 }); G.line(ctx, [[-300, -76], [360, -126]], { color: RED, lw: 14, seed: 3011 }); ctx.restore(); dim(ctx, 0.45); stamp(ctx, '2 RULES BROKEN', t, s.t0 + 0.6, { fill: RED, y: 760, size: 80 }); }, { cam: C([1.1, 1.0]) });
  // 15-20 the journal
  add((ctx, t, s) => { kitchen(ctx, t, { clock: '10:04' }); P(ctx, 'leo', 380, 1130, { s: 1.5, pose: 'sit', mood: 'tired', look: 0.6, lookY: 0.6 }); table(ctx); notebook(ctx, 740, 1040, 0.24, 'JOURNAL'); label(ctx, 'FAKE MONEY', t, s.t0 + 0.3, CREAM); }, { in: { type: 'dip', dur: 0.5, color: '#000' } });
  add((ctx, t, s) => { journal(ctx, [...OLD, ['DAY 6', '', INK]], { pen: [700, 1220] }); }, { cam: C([1.0, 1.08, 0, 140]) });
  add((ctx, t, s) => { journal(ctx, [...OLD, ['DAY 6 (2 trades)', '-$100', RED]], { ghost: true, write: clamp(s.dt / 2.5), pen: [720, 1200] }); stamp(ctx, '?', t, s.t0 + 3.4, { color: GOLD, y: 400, size: 120, x: 880 }); }, { cam: C([1.08, 1.12, 0, 140]) });
  add((ctx, t, s) => { leoHome(ctx, t, 'stern', { clock: '10:05' }); stamp(ctx, 'I WOULD KNOW', t, s.t0 + 0.1, { color: CREAM, y: 520, size: 80 }); }, { cam: C([1.15, 1.2, 0, 80]) });
  add((ctx, t, s) => { journal(ctx, [...OLD, ['DAY 6 · 3 TRADES', '-$240', RED], ['BROKE RULE 2 + RULE 3', '', RED]], { write: clamp((s.dt - 2) / 2.5), pen: [760, 1220], size: 42, top: 580, gap: 88 }); }, { cam: C([1.0, 1.06, 0, 140]) });
  add((ctx, t, s) => { journal(ctx, [...OLD, ['DAY 6 · 3 TRADES', '-$240', RED], ['BROKE RULE 2 + RULE 3', '', RED], ['WHY: I WANTED IT BACK.', '', RED]], { write: clamp((s.dt - 1.2) / 1.6), size: 42, top: 580, gap: 88 }); }, { cam: C([1.06, 1.16, 0, 260]) });
  // 21-25 Okafor reads it
  add((ctx, t, s) => { warehouse(ctx, t); P(ctx, 'okafor', 420, FLOOR, { s: 1.5, mood: 'neutral', lookY: 0.3 }); notebook(ctx, lerp(820, 640, ease.outCubic(clamp(s.dt / 1.2))), 860, 0.28, 'JOURNAL'); P(ctx, 'leoWork', 860, FLOOR, { s: 1.35, face: -1, mood: 'tired' }); }, { in: { type: 'dip', dur: 0.5, color: '#000' } });
  add((ctx, t, s) => { okSit(ctx, t, s.dt > 1.3 ? 'happy' : 'neutral', { lookY: 0.5 }); notebook(ctx, 540, 930, 0.22, 'DAY 6'); }, { cam: C([1.05, 1.18, 0, 60]) });
  add((ctx, t, s) => { leoClose(ctx, t, 'sad', { gesture: 'shrug' }); quote(ctx, '"Why are you smiling? I lost."', t, s.t0 + 0.1, 'LEO'); });
  add((ctx, t, s) => { okClose(ctx, t, 'happy', { gesture: 'point' }); quote(ctx, 'Fake money. A TRUE thing.', t, s.t0 + 0.3, 'OKAFOR'); stamp(ctx, 'MOST DO THE OPPOSITE', t, s.t0 + 2.8, { color: GOLD, y: 1010, size: 52, rot: 0.02 }); }, { cam: C([1.0, 1.08, 0, 60]) });
  add((ctx, t, s) => { journal(ctx, [...OLD, ['DAY 6 · 3 TRADES', '-$240', RED]]); stamp(ctx, 'A LYING JOURNAL = NO JOURNAL', t, s.t0 + 0.4, { fill: '#2D4A6E', y: 380, size: 40 }); });
  // 26-29 twenty seconds
  add((ctx, t, s) => { okSit(ctx, t, 'neutral', { gesture: 'think' }); quote(ctx, '"Between trade 2 and 3?"', t, s.t0 + 0.6, 'OKAFOR'); }, { in: 'fade' });
  add((ctx, t, s) => { leoClose(ctx, t, 'neutral', { gesture: 'shrug' }); label(ctx, '~20 SECONDS', t, s.t0 + 0.6, GOLD); });
  add((ctx, t, s) => { black(ctx); const v = Math.max(0, 20 - Math.floor(s.dt * 6)); G.text(ctx, '0:' + String(v).padStart(2, '0'), 490, 640, { size: 200, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: v ? CREAM : RED }); stamp(ctx, 'ANGER NEEDS LESS', t, s.t0 + 2.6, { fill: RED, y: 900, size: 60 }); }, { cam: C([1.0, 1.1]) });
  add((ctx, t, s) => { okClose(ctx, t, 'stern', { gesture: 'point' }); quote(ctx, '"Get a pen. Rule four."', t, s.t0 + 0.2, 'OKAFOR'); });
  // 30-33 rule four
  add((ctx, t, s) => { rules(ctx, t, { lines: RULES4, show: s.dt < 1.4 ? 4 : 5, write: s.dt < 1.4 ? clamp(s.dt / 1.2) : clamp((s.dt - 1.4) / 2.2) }); }, { in: 'fade', cam: C([1.06, 1.12, 0, 60]) });
  add((ctx, t, s) => { okClose(ctx, t, 'neutral', { gesture: 'pointUp' }); quote(ctx, "Won't make you profitable.", t, s.t0 + 0.2, 'OKAFOR'); stamp(ctx, 'IT JUST STOPS THE ANGER CLICKING', t, s.t0 + 2.4, { color: GOLD, y: 1010, size: 40, rot: 0.02 }); });
  add((ctx, t, s) => { warehouse(ctx, t); P(ctx, 'okafor', 260, FLOOR, { s: 1.4, mood: 'neutral', lookY: 0.4 }); P(ctx, 'leoWork', 520, FLOOR, { s: 1.35, mood: 'neutral' }); P(ctx, 'dave', lerp(1160, 820, ease.outCubic(clamp(s.dt / 1.2))), FLOOR, { s: 1.45, face: -1, mood: 'laugh', pose: s.dt < 1.2 ? 'walk' : 'stand', gesture: s.dt > 1.2 ? 'point' : null }); quote(ctx, '"10 min break for a FAKE trade?"', t, s.t0 + 1.4, 'DAVE'); });
  add((ctx, t, s) => { okClose(ctx, t, 'smirk', { lookY: 0.5 }); quote(ctx, '"He has help."', t, s.t0 + 1.6, 'OKAFOR'); }, { cam: C([1.0, 1.08, 0, 60]) });
  // 34-38 days 7-12
  add((ctx, t, s) => { hall(ctx, t, 0.6); P(ctx, 'leo', lerp(300, 700, ease.inOutQuad(clamp(s.dt / 3))), 1220, { s: 1.4, pose: s.dt < 3 ? 'walk' : 'stand', mood: s.dt > 3.5 ? 'happy' : 'tired' }); label(ctx, 'DAY 7 · STOP HIT → WALK', t, s.t0 + 0.3, GOLD); }, { in: { type: 'dip', dur: 0.5, color: '#000' } });
  add((ctx, t, s) => { hall(ctx, t, 1); P(ctx, 'leo', 380 + Math.sin(s.dt * 1.6) * 120, 1220, { s: 1.4, pose: 'walk', face: Math.cos(s.dt * 1.6) > 0 ? 1 : -1, mood: 'neutral' }); P(ctx, 'mom', 860, 1220, { s: 1.3, face: -1, mood: 'tired', look: -0.6 }); label(ctx, '9:40 AM', t, s.t0 + 0.2, CREAM); });
  add((ctx, t, s) => { kitchen(ctx, t, { clock: '9:41', warm: true }); P(ctx, 'leo', 340, 1220, { s: 1.4, mood: 'smirk' }); P(ctx, 'mom', 760, 1220, { s: 1.3, face: -1, mood: s.dt > 3.4 ? 'smirk' : 'tired', look: -0.6 }); quote(ctx, '"Are you okay?"', t, s.t0 + 0.1, 'MOM'); if (s.dt > 1.6) quote(ctx, '"Rule four."', t, s.t0 + 1.6, 'LEO'); }, { cam: C([1.0, 1.08, 0, 60]) });
  add((ctx, t, s) => { journal(ctx, [['DAY 7', '-$50', RED], ['DAY 8', '+$45', GRN], ['DAY 9', '-$30', RED], ['DAY 10', '+$60', GRN], ['DAY 11', '-$25', RED], ['DAY 12', '+$40', GRN]].slice(0, 1 + Math.floor(s.dt / 0.8)), { title: 'DAYS 7-12' }); if (s.dt > 4.2) stamp(ctx, 'RULE 4 USED x4', t, s.t0 + 4.2, { color: GOLD, y: 400, size: 52, x: 620 }); });
  add((ctx, t, s) => { journal(ctx, [['12 DAYS TOTAL', '-$180', RED], ['RULES BROKEN', '', INK]], { title: 'SO FAR' }); stamp(ctx, 'SINCE DAY 6: 0', t, s.t0 + 2.2, { fill: '#2E7D4F', y: 840, size: 62 }); }, { cam: C([1.0, 1.08, 0, 60]) });
  // 39-43 the hook
  add((ctx, t, s) => { screen(ctx, t, { data: D_XMAS, xmas: true, title: '7 INDICATORS', titleCol: RED }); }, { in: 'fade', cam: C([1.0, 1.1]) });
  add((ctx, t, s) => { if (s.dt < 0.6) screen(ctx, t, { data: D_XMAS, xmas: true, title: '7 INDICATORS', titleCol: RED }); else screen(ctx, t, { data: D_XMAS, title: 'CLEAN', titleCol: CREAM }); stamp(ctx, 'DELETE', t, s.t0 + 0.4, { fill: RED, y: 560, size: 100 }); }, { cam: shake(10, 0.5, 3) });
  add((ctx, t, s) => { leoClose(ctx, t, 'shock'); quote(ctx, '"All of them?"', t, s.t0 + 0.05, 'LEO'); }, { cam: C([1.1, 1.2, 0, 60]) });
  add((ctx, t, s) => { okClose(ctx, t, 'stern', { gesture: 'pointUp' }); quote(ctx, 'Keep ONE line.', t, s.t0 + 0.1, 'OKAFOR'); stamp(ctx, 'THE ONE BIG MONEY WATCHES', t, s.t0 + 1.4, { color: GOLD, y: 1010, size: 42 }); });
  add((ctx, t, s) => {
    screen(ctx, t, { data: PLAIN, title: '?', titleCol: GOLD });
    const k = clamp(s.dt / 1.2); ctx.save(); ctx.strokeStyle = GOLD; ctx.lineWidth = 7; ctx.beginPath();
    for (let i = 0; i < 44 * k; i++) { const v = N.sma(PLAIN, i, 30), px = 80 + i * (920 / 44) + 10, py = 340 + 760 * (1 - v); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); ctx.restore();
    stamp(ctx, 'WHAT LINE?', t, s.t0 + 0.5, { fill: RED, y: 1120, size: 90 });
  }, { in: 'flash', cam: Shots.combine(C([1.0, 1.08]), shake(12, 0.5, 3)) });

  run(SEQ, 3);
})();
