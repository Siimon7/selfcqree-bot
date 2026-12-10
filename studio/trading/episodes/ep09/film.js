// NOBODY BELIEVED ME - EP 9 "Micros" (9:16). One shot per voiceover line, in order.
(function () {
  const N = globalThis.NBM;
  const { G, Shots, clamp, lerp, RED, GRN, GOLD, CREAM, INK, FLOOR, P, kitchen, warehouse, notebook, table, laptop,
    stamp, label, quote, dim, black, C, shake, run, rules, screen, bigText, vwapScreen, sweepScreen, SW_WIN, SW_FAIL, D_RANGE, D_DAY1, D_DAY2, D_TREND,
    sticky, chat, vending, napkin, orderTicket } = N;
  const SEQ = [];
  const add = (draw, o = {}) => SEQ.push({ draw, in: o.in || 'cut', cam: o.cam || C([1.0, 1.05]) });

  const PJ = { baseline: 'middle', fam: 'Permanent Marker', weight: 400 };
  const journal = (ctx, rows, o = {}) => {
    black(ctx, '#2A2118'); notebook(ctx, 520, 820, 1.05, o.title || 'LIVE JOURNAL');
    rows.forEach(([l, r, c, lc], i) => { const yy = (o.top || 600) + i * (o.gap || 110); G.text(ctx, l, 260, yy, { ...PJ, size: o.size || 46, color: lc || INK, maxW: r ? 400 : 560 }); if (r) G.text(ctx, r, 790, yy, { ...PJ, size: o.size || 46, align: 'right', color: c }); });
  };
  // Leo at the laptop at home (morning, before sleeping after the night shift)
  const desk = (ctx, t, mood, lap = {}, o = {}) => {
    kitchen(ctx, t, { clock: o.clock || '9:31', day: true });
    P(ctx, 'leo', 380, 1130, { s: 1.5, pose: 'sit', mood, look: 0.6, lookY: 0.3, sweat: o.sweat || 0, gesture: o.gesture });
    table(ctx); laptop(ctx, t, 760, 1060, { glow: 'rgba(90,140,255,0.22)', ...lap });
  };
  // break room: vending machine + one person
  const breakroom = (ctx, t, who, mood, o = {}) => {
    warehouse(ctx, t); dim(ctx, 0.15); vending(ctx, t, 900, FLOOR, 0.8);
    P(ctx, who, 480, FLOOR + 170, { s: 2.0, mood, ...o });
    if (o.apple) G.ellipse(ctx, who === 'okafor' ? 640 : 620, 1060, 34, 32, { fill: '#C8323C', lw: 5, seed: 1960 });
  };
  const okB = (ctx, t, mood, o = {}) => breakroom(ctx, t, 'okafor', mood, o);
  const leoB = (ctx, t, mood, o = {}) => breakroom(ctx, t, 'leoWork', mood, o);
  const RULES9 = ['1. STOP LOSS ON EVERY TRADE', '2. MAX 2 TRADES A DAY', '3. MAX DAILY LOSS', '4. STOP-OUT = WALK 10 MIN', '5. 3 VWAP CROSSES = SIT OUT', '6. LOG EVERY TRADE IN R', '7. GRADE RULES, NOT MONEY', '8. NO STEP, NO TRADE', '9. ACCEPT THE LOSS FIRST'];

  // 0-3 cold open: the button
  add((ctx, t, s) => { desk(ctx, t, 'shock', { big: 'BUY', bigCol: GRN, sub: 'MNQ · LIVE' }, { sweat: clamp(s.dt / 3) }); stamp(ctx, 'MONDAY 9:31', t, s.t0 + 0.1, { fill: RED, y: 400, size: 70 }); if (s.dt > 3.6) label(ctx, '4 MINUTES', t, s.t0 + 3.6, GOLD, 560); }, { cam: Shots.combine(C([1.0, 1.15, -100, 80]), shake(10, 0.1, 3)) });
  add((ctx, t, s) => { screen(ctx, t, { data: D_DAY1, upto: 0.12, sym: 'MNQ · 1m', title: 'LIVE', titleCol: RED }); stamp(ctx, '1 MICRO', t, s.t0 + 0.2, { fill: '#2E7D4F', y: 470, size: 70 }); if (s.dt > 1.2) stamp(ctx, '$20 RISK', t, s.t0 + 1.2, { color: CREAM, y: 700, size: 80 }); if (s.dt > 2.6) stamp(ctx, 'REAL MONEY', t, s.t0 + 2.6, { fill: RED, y: 1000, size: 70 }); });
  add((ctx, t, s) => { black(ctx); bigText(ctx, 'ON PAPER:', t, s.t0 + 0.05, 560, { color: '#9AA3B8', size: 54 }); bigText(ctx, 'CLICK. CLICK. CLICK.', t, s.t0 + 0.5, 700, { color: CREAM, size: 64 }); bigText(ctx, 'FELT NOTHING', t, s.t0 + 1.2, 880, { color: GOLD, size: 72 }); }, { in: 'whip' });
  add((ctx, t, s) => { kitchen(ctx, t, { clock: '9:33', day: true }); P(ctx, 'leo', 540, FLOOR + 170, { s: 2.1, mood: 'shock', sweat: 1 }); const b = 1 + 0.08 * Math.max(0, Math.sin(t * 14)); ctx.save(); ctx.translate(490, 470); ctx.scale(b, b); G.text(ctx, 'BA-DUM', 0, 0, { size: 90, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: RED, stroke: INK, strokeW: 12 }); ctx.restore(); }, { cam: Shots.combine(C([1.04, 1.14, 0, 60]), shake(8, 0.2, 6)) });
  // 4-7 the setup he didn't take
  add((ctx, t, s) => { sweepScreen(ctx, t, { m: SW_WIN, k: lerp(0.5, 0.66, clamp(s.dt / 3.6)), step: 2, lvLabel: 'MORNING LOW', title: 'MONDAY 9:48' }); if (s.dt > 3.6) stamp(ctx, 'RECLAIMED', t, s.t0 + 3.6, { fill: '#2E7D4F', y: 470, size: 70 }); }, { in: 'whip' });
  add((ctx, t, s) => { sweepScreen(ctx, t, { m: SW_WIN, k: 0.66, step: 2, lvLabel: 'MORNING LOW', title: 'MONDAY 9:48' }); ['1', '2', '3'].forEach((n, j) => stamp(ctx, 'STEP ' + n, t, s.t0 + 0.1 + j * 0.45, { color: GOLD, x: 210 + j * 290, y: 470, size: 52, rot: -0.05 + j * 0.04 })); if (s.dt > 1.9) stamp(ctx, 'ALL THERE', t, s.t0 + 1.9, { fill: '#2D4A6E', y: 1180, size: 66 }); }, { cam: C([1.0, 1.08, 0, -40]) });
  add((ctx, t, s) => { desk(ctx, t, 'shock', { big: 'BUY', bigCol: GRN }, { sweat: 1, clock: '9:48' }); dim(ctx, 0.3); stamp(ctx, 'NO CLICK', t, s.t0 + 0.4, { fill: RED, y: 470, size: 100 }); }, { in: 'flash', cam: C([1.1, 1.2, -100, 100]) });
  add((ctx, t, s) => { sweepScreen(ctx, t, { m: SW_WIN, k: lerp(0.66, 1, clamp(s.dt / 2)), step: 2, lvLabel: 'MORNING LOW', title: 'WITHOUT ME', titleCol: RED }); if (s.dt > 2.0) stamp(ctx, '+$40', t, s.t0 + 2.0, { fill: '#2E7D4F', y: 470, size: 90 }); if (s.dt > 3.4) stamp(ctx, 'NOT MINE', t, s.t0 + 3.4, { color: RED, y: 1180, size: 70 }); }, { cam: Shots.combine(C([1.0, 1.05]), shake(10, 2.0, 3)) });
  // 8-13 Tuesday: panic exit, grabbed winner
  add((ctx, t, s) => { desk(ctx, t, 'angry', { big: s.dt > 3 ? 'CLICK' : 'BUY', bigCol: GRN, sub: 'MNQ · LIVE' }, { clock: '9:52' }); label(ctx, 'TUESDAY', t, s.t0 + 0.1, GOLD); if (s.dt > 3) stamp(ctx, 'IN!', t, s.t0 + 3, { color: GRN, y: 560, size: 100 }); }, { in: { type: 'dip', dur: 0.4, color: '#000' } });
  add((ctx, t, s) => { sweepScreen(ctx, t, { m: SW_WIN, k: 0.68, step: 3, lvLabel: 'MORNING LOW', title: 'TUESDAY', pnl: s.dt < 2.4 ? -4 : -6 }); stamp(ctx, '-$4', t, s.t0 + 1.4, { color: RED, x: 260, y: 470, size: 70 }); if (s.dt > 2.6) stamp(ctx, '-$6', t, s.t0 + 2.6, { color: RED, x: 640, y: 470, size: 90 }); }, { cam: Shots.combine(C([1.0, 1.1, 0, -60]), shake(6, 2.6, 3)) });
  add((ctx, t, s) => { desk(ctx, t, 'shock', { big: '-$8', bigCol: RED, sub: 'CLOSED' }, { sweat: 1, clock: '9:58' }); stamp(ctx, 'PANIC', t, s.t0 + 0.3, { fill: RED, y: 470, size: 100 }); }, { in: 'flash', cam: Shots.combine(C([1.05, 1.15, -60, 80]), shake(14, 0.3, 4)) });
  add((ctx, t, s) => { sweepScreen(ctx, t, { m: SW_WIN, k: lerp(0.7, 1, clamp(s.dt / 1.8)), step: 3, lvLabel: 'MORNING LOW', title: 'AFTER I CLOSED', titleCol: RED }); if (s.dt > 1.8) stamp(ctx, 'TARGET', t, s.t0 + 1.8, { fill: '#2E7D4F', y: 470, size: 80 }); }, { cam: C([1.0, 1.06]) });
  add((ctx, t, s) => { screen(ctx, t, { data: D_TREND, upto: s.dt < 2.6 ? 0.45 : lerp(0.45, 0.95, clamp((s.dt - 2.6) / 1.6)), sym: 'MNQ · 1m', title: 'TRADE 2', pnl: 6 }); stamp(ctx, 'GRABBED +$6', t, s.t0 + 1.2, { fill: '#2D4A6E', y: 470, size: 60 }); if (s.dt > 3.2) stamp(ctx, 'COULD BE +$40', t, s.t0 + 3.2, { color: GOLD, y: 640, size: 64 }); });
  add((ctx, t, s) => { black(ctx); bigText(ctx, 'PAPER: ROBOT', t, s.t0 + 0.1, 600, { color: '#9AA3B8', size: 70 }); bigText(ctx, 'REAL MONEY: RABBIT', t, s.t0 + 1.4, 780, { color: RED, size: 74, stroke: true }); }, { in: 'whip', cam: C([1.0, 1.06]) });
  // 14-20 break room
  add((ctx, t, s) => { okB(ctx, t, 'neutral', { apple: true, gesture: 'think' }); label(ctx, 'WEDNESDAY · BREAK ROOM', t, s.t0 + 0.2, CREAM); }, { in: { type: 'dip', dur: 0.4, color: '#000' }, cam: C([1.0, 1.06, 0, 60]) });
  add((ctx, t, s) => { okB(ctx, t, 'stern', { apple: true }); quote(ctx, 'What did paper cost you?', t, s.t0, 'OKAFOR'); }, { cam: C([1.04, 1.1, 0, 60]) });
  add((ctx, t, s) => { leoB(ctx, t, 'neutral'); quote(ctx, '"Nothing."', t, s.t0, 'LEO'); });
  add((ctx, t, s) => { okB(ctx, t, 'stern', { apple: true }); quote(ctx, 'And now?', t, s.t0, 'OKAFOR'); });
  add((ctx, t, s) => { leoB(ctx, t, 'smirk'); quote(ctx, '"$20. It\'s nothing."', t, s.t0, 'LEO'); stamp(ctx, '< 2 HOURS OF SHIFT', t, s.t0 + 0.8, { fill: '#2D4A6E', y: 1060, size: 46 }); });
  add((ctx, t, s) => { okB(ctx, t, 'neutral', { apple: true, gesture: 'point' }); quote(ctx, 'Why are your hands shaking?', t, s.t0, 'OKAFOR'); }, { cam: C([1.04, 1.14, 0, 80]) });
  add((ctx, t, s) => { napkin(ctx, t, clamp(s.dt / 1.3)); }, { in: 'fade' });
  // 21-26 loss aversion
  add((ctx, t, s) => { napkin(ctx, t, 1, { x2: s.dt > 2.0 }); }, { cam: C([1.0, 1.08, 0, 40]) });
  add((ctx, t, s) => { okB(ctx, t, 'neutral', { apple: true }); stamp(ctx, 'NOT BROKEN', t, s.t0 + 0.2, { fill: '#2E7D4F', y: 400, size: 66 }); if (s.dt > 1.6) stamp(ctx, 'NORMAL', t, s.t0 + 1.6, { color: CREAM, y: 560, size: 70 }); if (s.dt > 2.8) stamp(ctx, 'TRADES BADLY', t, s.t0 + 2.8, { fill: RED, y: 1060, size: 60 }); });
  add((ctx, t, s) => { black(ctx); bigText(ctx, 'HURTS?', t, s.t0 + 0.05, 520, { color: RED, size: 72 }); bigText(ctx, '→ YOU CUT IT', t, s.t0 + 0.6, 630, { color: CREAM, size: 56 }); bigText(ctx, 'FEELS GOOD?', t, s.t0 + 1.8, 820, { color: GRN, size: 72 }); bigText(ctx, '→ YOU GRAB IT', t, s.t0 + 2.4, 930, { color: CREAM, size: 56 }); }, { in: 'whip' });
  add((ctx, t, s) => { black(ctx, '#121019'); bigText(ctx, 'THE COIN GAME', t, s.t0 + 0.05, 420, { color: GOLD, size: 56 }); bigText(ctx, 'WIN BIG, LOSE SMALL', t, s.t0 + 0.4, 560, { color: '#9AA3B8', size: 54 }); if (s.dt > 2.6) { ctx.strokeStyle = RED; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(180, 566); ctx.lineTo(800, 552); ctx.stroke(); } bigText(ctx, 'FEAR: PANIC CUTS', t, s.t0 + 1.0, 760, { color: RED, size: 58 }); bigText(ctx, 'TINY WINS', t, s.t0 + 1.8, 870, { color: RED, size: 58 }); if (s.dt > 3.2) stamp(ctx, 'UPSIDE DOWN', t, s.t0 + 3.2, { fill: RED, y: 1080, size: 66, rot: 3.08 }); });
  add((ctx, t, s) => { leoB(ctx, t, 'sad'); quote(ctx, '"How do I stop feeling it?"', t, s.t0, 'LEO'); });
  add((ctx, t, s) => { okB(ctx, t, 'stern', { gesture: 'pointUp' }); quote(ctx, 'You don\'t. Decide first.', t, s.t0 + 0.1, 'OKAFOR'); }, { cam: C([1.04, 1.12, 0, 80]) });
  // 27-30 bracket order, rule nine
  add((ctx, t, s) => { orderTicket(ctx, t, clamp((s.dt - 0.6) / 2.4), { click: s.dt > 3.8 ? 1 : 0 }); }, { in: 'fade' });
  add((ctx, t, s) => { sweepScreen(ctx, t, { m: SW_WIN, k: 0.72, step: 3, lvLabel: 'MORNING LOW', title: 'ORDER WORKING' }); stamp(ctx, 'HANDS OFF', t, s.t0 + 1.6, { fill: '#2D4A6E', y: 470, size: 80 }); }, { cam: C([1.0, 1.06, 0, -40]) });
  add((ctx, t, s) => { okB(ctx, t, 'neutral', { gesture: 'think' }); quote(ctx, 'Spend the $20 before you click.', t, s.t0, 'OKAFOR'); });
  add((ctx, t, s) => { rules(ctx, t, { lines: RULES9, show: 9, gap: 76, write: clamp((s.dt - 0.3) / 2.2) }); if (s.dt > 2.8) stamp(ctx, 'BRACKET · HANDS OFF', t, s.t0 + 2.8, { fill: '#2D4A6E', y: 1180, size: 46 }); }, { in: 'fade', cam: C([1.0, 1.02]) });
  // 31-36 the rest of the week
  add((ctx, t, s) => { sweepScreen(ctx, t, { m: SW_FAIL, k: lerp(0.5, 0.68, clamp(s.dt / 3)), step: 3, lvLabel: 'MORNING LOW', title: 'WEDNESDAY' }); if (s.dt > 3.0) stamp(ctx, 'HANDS OFF', t, s.t0 + 3.0, { fill: '#2D4A6E', y: 470, size: 70 }); }, { in: 'whip' });
  add((ctx, t, s) => { sweepScreen(ctx, t, { m: SW_FAIL, k: lerp(0.68, 1, clamp(s.dt / 1.2)), step: 3, lvLabel: 'MORNING LOW', title: 'WEDNESDAY', pnl: s.dt > 1.2 ? -20 : undefined }); if (s.dt > 1.3) stamp(ctx, '-$20', t, s.t0 + 1.3, { fill: RED, y: 470, size: 90 }); }, { cam: Shots.combine(C([1.0, 1.05]), shake(12, 1.3, 3)) });
  add((ctx, t, s) => { journal(ctx, [['WED: STOPPED', '-$20', RED], ['PLAN FOLLOWED', 'YES', '#1E7A44']], { title: 'WEDNESDAY' }); stamp(ctx, 'A', t, s.t0 + 0.6, { color: '#1E7A44', x: 760, y: 1060, size: 240, rot: -0.12 }); });
  add((ctx, t, s) => { sweepScreen(ctx, t, { m: SW_WIN, k: lerp(0.5, 0.75, clamp(s.dt / 2.6)), step: 3, lvLabel: 'MORNING LOW', title: 'THURSDAY' }); if (s.dt > 2.2) stamp(ctx, 'HANDS OFF', t, s.t0 + 2.2, { fill: '#2D4A6E', y: 470, size: 70 }); }, { in: 'whip' });
  add((ctx, t, s) => { sweepScreen(ctx, t, { m: SW_WIN, k: lerp(0.75, 1, clamp(s.dt / 1.2)), step: 3, lvLabel: 'MORNING LOW', title: 'THURSDAY', pnl: s.dt > 1.2 ? 40 : undefined }); if (s.dt > 1.3) stamp(ctx, '+$40', t, s.t0 + 1.3, { fill: '#2E7D4F', y: 470, size: 90 }); if (s.dt > 2.6) stamp(ctx, 'FIRST REAL WIN', t, s.t0 + 2.6, { color: GOLD, y: 640, size: 60 }); }, { cam: Shots.combine(C([1.0, 1.05]), shake(8, 1.3, 3)) });
  add((ctx, t, s) => { vwapScreen(ctx, t, { data: D_RANGE, upto: 0.5, cross: true, crossMax: 3, title: 'FRIDAY', titleCol: RED }); stamp(ctx, 'RULE 5', t, s.t0 + 1.0, { fill: '#2D4A6E', y: 470, size: 70 }); if (s.dt > 2.2) stamp(ctx, 'SIT OUT', t, s.t0 + 2.2, { color: CREAM, y: 1180, size: 70 }); }, { in: 'whip' });
  // 37-40 the week in numbers
  add((ctx, t, s) => { journal(ctx, [['MON', '$0', INK], ['TUE', '-$2', RED], ['WED', '-$20', RED], ['THU', '+$40', '#1E7A44'], ['FRI', '$0', INK], ['WEEK', '+$18', '#1E7A44'], ['AFTER FEES', '~+$12', '#1E7A44']].slice(0, 1 + Math.floor(s.dt / 0.45)), { title: 'LIVE WEEK 1', gap: 86, size: 42, top: 560 }); }, { in: 'fade' });
  add((ctx, t, s) => { journal(ctx, [['GRADE A TRADES', '+$20', '#1E7A44'], ['GRADE F TRADES', '-$2', RED]].slice(0, 1 + Math.floor(s.dt / 1.8)), { title: 'BY GRADE' }); });
  add((ctx, t, s) => { chat(ctx, t, 'MARCO', [{ from: 'them', text: 'twelve bucks?' }, { from: 'them', text: 'i make that in tips\nbefore lunch' }, { from: 'them', clown: true }], 1 + Math.floor(s.dt / 1.0)); }, { in: 'whip' });
  add((ctx, t, s) => { okB(ctx, t, 'smirk'); quote(ctx, 'You can survive being wrong.', t, s.t0 + 1.2, 'OKAFOR'); if (s.dt < 1.2) label(ctx, '*NOD*', t, s.t0 + 0.1, CREAM); }, { cam: C([1.0, 1.08, 0, 60]) });
  // 41-42 hook
  add((ctx, t, s) => { screen(ctx, t, { data: D_DAY2, upto: lerp(0.1, 0.5, clamp(s.dt / 3)), sym: 'MNQ · 1m', title: 'NEXT MONDAY 9:45', titleCol: RED }); sticky(ctx, 800, 1000, 'P&L\n???', { s: 0.85, rot: -0.05 }); if (s.dt > 3) stamp(ctx, 'EVERYTHING WRONG', t, s.t0 + 3, { fill: RED, y: 470, size: 58 }); }, { in: 'flash', cam: Shots.combine(C([1.0, 1.08]), shake(10, 3, 3)) });
  add((ctx, t, s) => { desk(ctx, t, 'shock', { data: D_DAY2, upto: 0.5, sub: 'RULE 2', glow: 'rgba(255,70,90,0.3)' }, { sweat: 1, clock: '9:45' }); dim(ctx, 0.25); stamp(ctx, '1 TRADE LEFT', t, s.t0 + 0.8, { fill: RED, y: 470, size: 80 }); if (s.dt > 1.8) stamp(ctx, 'TAKE IT?', t, s.t0 + 1.8, { color: GOLD, y: 620, size: 90 }); }, { in: { type: 'dip', dur: 0.4, color: '#000' }, cam: Shots.combine(C([1.0, 1.2, -100, 100]), shake(10, 1.8, 3)) });

  run(SEQ, 9);
})();
