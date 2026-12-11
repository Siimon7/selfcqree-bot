// NOBODY BELIEVED ME - EP 10 "The Day He Stopped" (9:16). One shot per voiceover line, in order.
(function () {
  const N = globalThis.NBM;
  const { G, Shots, clamp, lerp, RED, GRN, GOLD, CREAM, INK, FLOOR, P, kitchen, warehouse, notebook, table, laptop, forklift,
    stamp, label, quote, dim, black, C, shake, run, rules, bigText, sweepScreen, SW_WIN, SW_FAIL, VY,
    sticky, chat, contracts, mug, jar, laptopClosed, blanket } = N;
  const SEQ = [];
  const add = (draw, o = {}) => SEQ.push({ draw, in: o.in || 'cut', cam: o.cam || C([1.0, 1.05]) });

  const PJ = { baseline: 'middle', fam: 'Permanent Marker', weight: 400 };
  const BG = { size: 34, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400 };
  const journal = (ctx, rows, o = {}) => {
    black(ctx, '#2A2118'); notebook(ctx, 520, 820, 1.05, o.title || 'LIVE JOURNAL');
    rows.forEach(([l, r, c, lc], i) => { const yy = (o.top || 600) + i * (o.gap || 110); G.text(ctx, l, 260, yy, { ...PJ, size: o.size || 46, color: lc || INK, maxW: r ? 400 : 560 }); if (r) G.text(ctx, r, 790, yy, { ...PJ, size: o.size || 46, align: 'right', color: c }); });
  };
  // Leo at the laptop at home (morning, after the night shift)
  const desk = (ctx, t, mood, lap = {}, o = {}) => {
    kitchen(ctx, t, { clock: o.clock || '9:45', day: true });
    P(ctx, 'leo', 380, 1130, { s: 1.5, pose: 'sit', mood, look: 0.6, lookY: 0.3, sweat: o.sweat || 0, gesture: o.gesture });
    table(ctx); if (o.mug) mug(ctx, 160, 1060, 0.7, t); laptop(ctx, t, 760, 1060, { glow: 'rgba(90,140,255,0.22)', ...lap });
  };
  // Okafor on the phone at his place (dark room, lamp)
  const okPhone = (ctx, t, mood, o = {}) => {
    black(ctx, '#1A1622');
    ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(780, 380, 30, 780, 420, 700); g.addColorStop(0, 'rgba(255,190,110,0.35)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, 1920); ctx.restore();
    G.rrect(ctx, 600, 300, 300, 380, 8, { fill: '#2A3048', lw: 6, seed: 2001 });
    G.rrect(ctx, -40, 1230, 1160, 700, 0, { fill: '#2C2420', lw: 5, seed: 2002 });
    P(ctx, 'okafor', 460, FLOOR + 170, { s: 2.0, mood, gesture: o.gesture || 'phone' });
  };
  const leoPhone = (ctx, t, mood) => desk(ctx, t, mood, { big: 'BUY', bigCol: GRN, sub: '10:05' }, { gesture: 'phone', clock: '10:06' });

  // custom early entry on SW_FAIL: long at the sweep candle close (no reclaim), stop under its low; fill shows slippage
  const M = SW_FAIL, X = (i) => 80 + i * (920 / M.d.length) + 920 / M.d.length / 2;
  const E_IN = M.d[M.sweepI].c, E_STOP = M.d[M.sweepI].l - 0.01, E_FILL = E_STOP - 0.55 * (E_IN - E_STOP);
  const hline = (ctx, v, col, txt, x0 = X(M.sweepI)) => { ctx.setLineDash([16, 10]); ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x0, VY(v)); ctx.lineTo(1000, VY(v)); ctx.stroke(); ctx.setLineDash([]); G.text(ctx, txt, 990, VY(v) - 24, { ...BG, size: 30, align: 'right', color: col, stroke: INK, strokeW: 6 }); };
  const early = (ctx, t, k, o = {}) => {
    sweepScreen(ctx, t, { m: M, k, step: 2, lvLabel: 'MORNING LOW', title: o.title || 'MONDAY 9:31', titleCol: o.titleCol, pnl: o.pnl });
    hline(ctx, E_STOP, RED, 'STOP -$20');
    G.ellipse(ctx, X(M.sweepI), VY(E_IN), 18, 18, { fill: GRN, lw: 4, seed: 2010 });
    if (o.fill) hline(ctx, E_FILL, '#FF9A3C', 'FILL -$31', X(M.sweepI) + 60);
  };
  // budget bars: room left vs risk of one trade
  const bars = (ctx, t, k, o = {}) => {
    black(ctx, '#0E1118');
    G.text(ctx, 'DAILY LIMIT $50', 490, 330, { ...BG, size: 48, color: CREAM });
    const bar = (y, val, col, txt) => { G.rrect(ctx, 140, y, 700, 120, 14, { fill: '#1C2230', lw: 5, seed: 2020 + y }); const w = 700 * (val / 50) * clamp(k); if (w > 4) G.rrect(ctx, 140, y, w, 120, 14, { fill: col, lw: 5, seed: 2030 + y }); G.text(ctx, txt, 490, y + 170, { ...BG, size: 40, color: col }); };
    bar(520, 19, GRN, 'ROOM LEFT: $19'); bar(820, 20, RED, 'ONE STOP: $20');
    if (o.gap) { ctx.strokeStyle = GOLD; ctx.lineWidth = 6; const xa = 140 + 700 * 19 / 50, xb = 140 + 700 * 20 / 50; ctx.beginPath(); ctx.moveTo(xa, 480); ctx.lineTo(xa, 960); ctx.moveTo(xb, 480); ctx.lineTo(xb, 960); ctx.stroke(); }
  };
  const RULES10 = ['1. STOP LOSS ON EVERY TRADE', '2. MAX 2 TRADES A DAY', '3. MAX DAILY LOSS ($50 LIVE)', '4. STOP-OUT = WALK 10 MIN', '5. 3 VWAP CROSSES = SIT OUT', '6. LOG EVERY TRADE IN R', '7. GRADE RULES, NOT MONEY', '8. NO STEP, NO TRADE', '9. ACCEPT THE LOSS FIRST', '10. STOP DOESN\'T FIT = DONE'];

  // 0 cold open
  add((ctx, t, s) => { desk(ctx, t, 'tired', { big: '-$31', bigCol: RED, sub: 'MNQ · LIVE' }, { sweat: 0.6 }); stamp(ctx, 'MONDAY 9:45', t, s.t0 + 0.1, { fill: RED, y: 400, size: 70 }); if (s.dt > 4.2) stamp(ctx, 'RULE 2: 1 TRADE LEFT', t, s.t0 + 4.2, { color: GOLD, y: 560, size: 54 }); }, { cam: Shots.combine(C([1.0, 1.14, -100, 80]), shake(10, 0.1, 3)) });
  // 1-2 rewind: late trucks, no sleep
  add((ctx, t, s) => { warehouse(ctx, t); forklift(ctx, 760, FLOOR + 40, 0.9, -1); P(ctx, 'leoWork', 330, FLOOR + 170, { s: 1.9, mood: 'tired' }); label(ctx, 'REWIND · 7:00 AM', t, s.t0 + 0.1, CREAM); if (s.dt > 1.8) stamp(ctx, 'SHIFT +2 HOURS', t, s.t0 + 1.8, { fill: RED, y: 470, size: 60 }); }, { in: { type: 'dip', dur: 0.4, color: '#000' }, cam: C([1.0, 1.08, 0, 60]) });
  add((ctx, t, s) => { desk(ctx, t, 'tired', { data: N.D_DAY1, upto: 0.1, sub: 'MNQ · 1m' }, { clock: '8:00', mug: true }); stamp(ctx, 'NO SLEEP', t, s.t0 + 1.2, { fill: '#2D4A6E', y: 420, size: 70 }); });
  // 3-7 the early click and the slippage
  add((ctx, t, s) => { sweepScreen(ctx, t, { m: M, k: lerp(0.45, 0.57, clamp(s.dt / 2)), step: 2, lvLabel: 'MORNING LOW', title: 'MONDAY 9:31' }); }, { in: 'whip' });
  add((ctx, t, s) => { sweepScreen(ctx, t, { m: M, k: 0.57, step: 2, lvLabel: 'MORNING LOW', title: 'MONDAY 9:31' }); stamp(ctx, 'STEP 1 ✓', t, s.t0 + 0.1, { color: GRN, x: 260, y: 470, size: 48 }); if (s.dt > 0.9) stamp(ctx, 'STEP 2 ✓', t, s.t0 + 0.9, { color: GRN, x: 720, y: 470, size: 48 }); if (s.dt > 1.8) stamp(ctx, 'STEP 3 ?', t, s.t0 + 1.8, { fill: RED, y: 1180, size: 66 }); }, { cam: C([1.0, 1.08, 0, -40]) });
  add((ctx, t, s) => { early(ctx, t, 0.57); stamp(ctx, 'NO CLOSE ABOVE', t, s.t0 + 0.2, { color: GOLD, y: 470, size: 56 }); if (s.dt > 1.9) stamp(ctx, 'CLICKED ANYWAY', t, s.t0 + 1.9, { fill: RED, y: 1180, size: 62 }); }, { in: 'flash' });
  add((ctx, t, s) => { early(ctx, t, lerp(0.57, (M.hitI + 1) / M.d.length, clamp(s.dt / 2.2))); }, { cam: Shots.combine(C([1.0, 1.06]), shake(10, 2.2, 3)) });
  add((ctx, t, s) => { early(ctx, t, (M.hitI + 1) / M.d.length, { fill: s.dt > 1.4, pnl: s.dt > 1.4 ? -31 : -20 }); if (s.dt > 1.5) stamp(ctx, '-$31', t, s.t0 + 1.5, { fill: RED, y: 470, size: 90 }); }, { cam: C([1.0, 1.1, 0, -80]) });
  add((ctx, t, s) => { black(ctx); bigText(ctx, 'SLIPPAGE', t, s.t0 + 0.05, 440, { color: '#FF9A3C', size: 90, stroke: true }); bigText(ctx, 'STOP PRICE TOUCHED', t, s.t0 + 1.0, 640, { color: CREAM, size: 56 }); bigText(ctx, '↓', t, s.t0 + 1.6, 760, { color: GOLD, size: 70 }); bigText(ctx, 'MARKET ORDER', t, s.t0 + 2.0, 880, { color: RED, size: 66 }); }, { in: 'whip' });
  add((ctx, t, s) => { early(ctx, t, (M.hitI + 1) / M.d.length, { fill: true, title: 'FAST MARKET', titleCol: RED }); stamp(ctx, 'NEXT PRICE = YOUR FILL', t, s.t0 + 0.6, { fill: '#2D4A6E', y: 470, size: 52 }); }, { cam: C([1.04, 1.12, 0, -120]) });
  // 10-16 the arithmetic and the temptation
  add((ctx, t, s) => { desk(ctx, t, 'tired', { big: '-$31', bigCol: RED }, { clock: '9:45', mug: true }); dim(ctx, 0.2); stamp(ctx, 'GRADE F', t, s.t0 + 2.6, { fill: RED, y: 470, size: 100 }); }, { in: { type: 'dip', dur: 0.4, color: '#000' } });
  add((ctx, t, s) => { journal(ctx, [['LIVE RULES', '', INK, '#2D4A6E'], ['TRADES', '1 / 2', '#1E7A44'], ['DAILY LOSS', '-$31 / -$50', RED]].slice(0, 1 + Math.floor(s.dt / 1.3)), { title: 'MONDAY', top: 620, gap: 130 }); }, { in: 'fade' });
  add((ctx, t, s) => { black(ctx); bigText(ctx, '$50', t, s.t0 + 0.05, 460, { color: CREAM, size: 90 }); bigText(ctx, '− $31', t, s.t0 + 0.8, 600, { color: RED, size: 90 }); bigText(ctx, '= $19 ROOM', t, s.t0 + 1.8, 780, { color: GRN, size: 90, stroke: true }); }, { in: 'whip' });
  add((ctx, t, s) => { bars(ctx, t, clamp(s.dt / 2)); }, { in: 'fade' });
  add((ctx, t, s) => { bars(ctx, t, 1, { gap: true }); stamp(ctx, '$1 SHORT', t, s.t0 + 1.6, { fill: RED, y: 1080, size: 80 }); }, { cam: Shots.combine(C([1.0, 1.08]), shake(6, 1.6, 3)) });
  add((ctx, t, s) => { sweepScreen(ctx, t, { m: SW_WIN, k: lerp(0.5, 0.68, clamp(s.dt / 2.6)), step: 3, lvLabel: 'MORNING LOW', title: '10:05' }); if (s.dt > 2.6) stamp(ctx, 'ALL 3 STEPS', t, s.t0 + 2.6, { fill: '#2E7D4F', y: 470, size: 70 }); }, { in: 'flash' });
  add((ctx, t, s) => { const m = SW_WIN; const u = clamp((s.dt - 1.4) / 1.4); const st = lerp(m.stop, m.entry - 0.9 * (m.entry - m.stop), u); sweepScreen(ctx, t, { m, k: 0.68, step: 2, lvLabel: 'MORNING LOW', title: '10:05' }); const ex = 80 + m.entryI * (920 / m.d.length) + 920 / m.d.length / 2; ctx.setLineDash([16, 10]); ctx.strokeStyle = RED; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(ex, VY(st)); ctx.lineTo(1000, VY(st)); ctx.stroke(); ctx.setLineDash([]); G.text(ctx, u < 1 ? 'STOP $20' : 'STOP $18', 990, VY(st) - 26, { ...BG, size: 30, align: 'right', color: RED, stroke: INK, strokeW: 6 }); if (s.dt > 0.3) stamp(ctx, 'MOVE IT CLOSER?', t, s.t0 + 0.3, { color: GOLD, y: 470, size: 56 }); if (s.dt > 3.6) stamp(ctx, 'IT FITS!', t, s.t0 + 3.6, { fill: RED, y: 640, size: 80 }); }, { cam: C([1.0, 1.1, 0, -60]) });
  // 17-22 the phone call
  add((ctx, t, s) => { leoPhone(ctx, t, 'tired'); label(ctx, 'CALLING OKAFOR…', t, s.t0 + 0.1, CREAM); }, { in: { type: 'dip', dur: 0.4, color: '#000' } });
  add((ctx, t, s) => { okPhone(ctx, t, 'neutral'); quote(ctx, 'Where does your stop belong?', t, s.t0, 'OKAFOR'); }, { cam: C([1.0, 1.08, 0, 60]) });
  add((ctx, t, s) => { leoPhone(ctx, t, 'neutral'); quote(ctx, '"Under the low. $20."', t, s.t0, 'LEO'); });
  add((ctx, t, s) => { okPhone(ctx, t, 'stern'); quote(ctx, 'Where do you WANT it?', t, s.t0, 'OKAFOR'); }, { cam: C([1.04, 1.1, 0, 60]) });
  add((ctx, t, s) => { leoPhone(ctx, t, 'sad'); quote(ctx, '"Where it fits my money."', t, s.t0, 'LEO'); });
  add((ctx, t, s) => { okPhone(ctx, t, 'smirk'); quote(ctx, 'Does the market care?', t, s.t0, 'OKAFOR'); }, { cam: C([1.0, 1.06, 0, 40]) });
  // 23-27 the lesson
  add((ctx, t, s) => { sweepScreen(ctx, t, { m: SW_WIN, k: 0.68, step: 3, lvLabel: 'MORNING LOW', title: 'WHERE DOES A STOP GO?' }); stamp(ctx, 'WHERE THE IDEA IS WRONG', t, s.t0 + 0.2, { fill: '#2E7D4F', y: 470, size: 46 }); if (s.dt > 2.4) stamp(ctx, 'NOT WHERE MONEY RUNS OUT', t, s.t0 + 2.4, { fill: RED, y: 1140, size: 44 }); }, { in: 'fade' });
  add((ctx, t, s) => { black(ctx); bigText(ctx, 'TOO MUCH RISK?', t, s.t0 + 0.05, 520, { color: RED, size: 72 }); bigText(ctx, 'NOT A SMALLER STOP', t, s.t0 + 0.9, 680, { color: '#9AA3B8', size: 56 }); bigText(ctx, '→ FEWER CONTRACTS', t, s.t0 + 1.7, 840, { color: GRN, size: 64 }); }, { in: 'whip' });
  add((ctx, t, s) => { contracts(ctx, t, { title: 'I ONLY TRADE ONE MICRO', risk: true }); if (s.dt > 1.4) stamp(ctx, 'NOTHING SMALLER', t, s.t0 + 1.4, { fill: RED, y: 1200, size: 66 }); });
  add((ctx, t, s) => { black(ctx); bigText(ctx, 'THE ONLY HONEST TRADE:', t, s.t0 + 0.05, 600, { color: CREAM, size: 56 }); bigText(ctx, 'NO TRADE', t, s.t0 + 1.6, 780, { color: GOLD, size: 110, stroke: true }); }, { in: 'whip' });
  add((ctx, t, s) => { okPhone(ctx, t, 'stern'); quote(ctx, s.dt < 1.4 ? 'Who takes this trade?' : 'You, or the -$31?', t, s.t0, 'OKAFOR'); }, { cam: C([1.0, 1.06, 0, 40]) });
  // 28-31 closing the laptop
  add((ctx, t, s) => { desk(ctx, t, 'sad', { big: 'BUY', bigCol: GRN, sub: '10:06' }, { clock: '10:06' }); dim(ctx, 0.3); }, { in: { type: 'dip', dur: 0.4, color: '#000' }, cam: C([1.05, 1.2, -100, 100]) });
  add((ctx, t, s) => { kitchen(ctx, t, { clock: '10:07', day: true }); P(ctx, 'leo', 380, 1130, { s: 1.5, pose: 'sit', mood: 'neutral', look: 0.6, lookY: 0.3 }); table(ctx); if (s.dt < 0.4) laptop(ctx, t, 760, 1060, { big: 'BUY', bigCol: GRN, glow: 'rgba(90,140,255,0.22)' }); else laptopClosed(ctx, 760, 1060); if (s.dt > 0.5) stamp(ctx, 'CLOSED', t, s.t0 + 0.5, { fill: INK, color: CREAM, y: 470, size: 90 }); }, { in: 'flash', cam: Shots.combine(C([1.0, 1.06]), shake(8, 0.4, 3)) });
  add((ctx, t, s) => { black(ctx, '#121019'); bigText(ctx, 'FOR THE FIRST TIME', t, s.t0 + 0.05, 520, { color: '#9AA3B8', size: 54 }); bigText(ctx, 'I STOPPED', t, s.t0 + 0.9, 680, { color: GRN, size: 100, stroke: true }); bigText(ctx, 'BEFORE THE MARKET', t, s.t0 + 1.9, 860, { color: CREAM, size: 58 }); bigText(ctx, 'STOPPED ME', t, s.t0 + 2.4, 960, { color: RED, size: 58 }); }, { in: 'fade' });
  add((ctx, t, s) => { kitchen(ctx, t, { clock: '3:00', day: true, warm: true }); P(ctx, 'mom', 800, FLOOR + 170, { s: 1.8, mood: 'sad', look: -0.5 }); P(ctx, 'leo', 380, 1130, { s: 1.5, pose: 'sit', mood: 'sleep' }); blanket(ctx, 380, 880, 330, 240); table(ctx); laptopClosed(ctx, 640, 1060); if (s.dt > 1.6) label(ctx, 'ZZZ…', t, s.t0 + 1.6, CREAM, 380); }, { in: { type: 'dip', dur: 0.5, color: '#000' }, cam: C([1.0, 1.06, 0, 40]) });
  // 32-35 not looking, rule ten, journal
  add((ctx, t, s) => { kitchen(ctx, t, { clock: '3:10', day: true }); table(ctx); laptopClosed(ctx, 540, 1060); sticky(ctx, 540, 820, 'DON\'T\nLOOK', { s: 1.0, rot: -0.05, k: clamp(s.dt / 0.4) }); label(ctx, 'THE SETUP? NEVER CHECKED.', t, s.t0 + 0.2, GOLD); });
  add((ctx, t, s) => { warehouse(ctx, t); dim(ctx, 0.15); P(ctx, 'okafor', 480, FLOOR + 170, { s: 2.0, mood: 'smirk', gesture: 'pointUp' }); quote(ctx, 'Your rules already graded it.', t, s.t0 + 0.2, 'OKAFOR · THAT NIGHT'); }, { in: 'whip' });
  add((ctx, t, s) => { rules(ctx, t, { lines: RULES10, show: 10, gap: 70, write: clamp((s.dt - 0.3) / 2.6) }); }, { in: 'fade', cam: C([1.0, 1.02]) });
  add((ctx, t, s) => { journal(ctx, [['TRADE 1', '-$31', RED], ['STOPPING', '', INK]].slice(0, 1 + Math.floor(s.dt / 1.6)), { title: 'MONDAY' }); stamp(ctx, 'F', t, s.t0 + 0.9, { color: RED, x: 860, y: 600, size: 130, rot: -0.12 }); if (s.dt > 2.6) stamp(ctx, 'A', t, s.t0 + 2.6, { color: '#1E7A44', x: 760, y: 740, size: 200, rot: -0.12 }); });
  // 36-39 the weeks after
  add((ctx, t, s) => { journal(ctx, [['WEEK 1', '+$12', '#1E7A44'], ['WEEK 2 (MON -$31)', '-$9', RED], ['WEEK 3', '+$41', '#1E7A44'], ['WEEK 4', '+$52', '#1E7A44']].slice(0, 1 + Math.floor(s.dt / 1.1)), { title: 'LIVE · AFTER FEES', size: 42 }); }, { in: 'fade' });
  add((ctx, t, s) => { journal(ctx, [['WEEK 1', '+$12', '#1E7A44'], ['WEEK 2 (MON -$31)', '-$9', RED], ['WEEK 3', '+$41', '#1E7A44'], ['WEEK 4', '+$52', '#1E7A44'], ['4 WEEKS', '+$96', '#1E7A44', '#2D4A6E']], { title: 'LIVE · AFTER FEES', size: 42 }); if (s.dt > 2.6) stamp(ctx, 'NOT LIFE CHANGING', t, s.t0 + 2.6, { fill: '#2D4A6E', y: 1110, size: 52 }); }, { cam: C([1.0, 1.04]) });
  add((ctx, t, s) => { black(ctx); bigText(ctx, 'BROKEN RULES', t, s.t0 + 0.05, 600, { color: '#9AA3B8', size: 64 }); bigText(ctx, 'SINCE THAT MONDAY', t, s.t0 + 0.3, 700, { color: '#9AA3B8', size: 44 }); bigText(ctx, '0', t, s.t0 + 0.8, 900, { color: GRN, size: 200, stroke: true }); }, { in: 'whip' });
  add((ctx, t, s) => { warehouse(ctx, t); dim(ctx, 0.1); P(ctx, 'dave', 330, FLOOR + 170, { s: 1.9, mood: s.dt > 3 ? 'neutral' : 'smirk' }); P(ctx, 'leoWork', 760, FLOOR + 170, { s: 1.9, mood: 'neutral', face: -1 }); if (s.dt < 2.3) quote(ctx, '"Still doing the computer thing?"', t, s.t0, 'DAVE'); else quote(ctx, '"Yes."', t, s.t0 + 2.3, 'LEO'); }, { in: { type: 'dip', dur: 0.4, color: '#000' } });
  // 40-42 the jar and the hook
  add((ctx, t, s) => { kitchen(ctx, t, { clock: '7:40', warm: true }); table(ctx); jar(ctx, t, 540, 1060, 1.3, lerp(0.15, 0.6, clamp(s.dt / 3.5)), { label: 'CHALLENGE' }); label(ctx, 'EVERY PAYDAY', t, s.t0 + 0.2, GOLD); }, { in: 'fade', cam: C([1.0, 1.08, 0, 60]) });
  add((ctx, t, s) => { kitchen(ctx, t, { clock: '7:40', warm: true }); table(ctx); jar(ctx, t, 540, 1060, 1.3, 1, { label: 'CHALLENGE' }); stamp(ctx, 'FRIDAY: FULL', t, s.t0 + 0.4, { fill: '#2E7D4F', y: 420, size: 70 }); }, { cam: C([1.02, 1.12, 0, 80]) });
  add((ctx, t, s) => { if (s.dt < 2.4) chat(ctx, t, 'MOM', [{ from: 'them', text: 'the car died.\nsorry honey' }, { from: 'them', text: 'mechanic called\nwith the price…' }], 1 + Math.floor(s.dt / 1.0)); else { kitchen(ctx, t, { clock: '8:02' }); table(ctx); jar(ctx, t, 540, 1060, 1.3, 1, { label: 'CHALLENGE' }); dim(ctx, 0.25); stamp(ctx, 'REPAIR = THE JAR', t, s.t0 + 2.5, { fill: RED, y: 420, size: 66 }); if (s.dt > 3.6) stamp(ctx, 'CHALLENGE OR CAR?', t, s.t0 + 3.6, { color: GOLD, y: 580, size: 64 }); } }, { in: 'flash', cam: Shots.combine(C([1.0, 1.1]), shake(10, 2.5, 3)) });

  run(SEQ, 10);
})();
