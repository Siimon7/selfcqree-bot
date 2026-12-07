// NOBODY BELIEVED ME - EP 6 "Marco's Bet" (9:16). One shot per voiceover line, in order.
(function () {
  const N = globalThis.NBM;
  const { G, Shots, clamp, lerp, ease, RED, GRN, GOLD, CREAM, INK, FLOOR, P, kitchen, table, warehouse, notebook,
    stamp, label, quote, dim, black, C, shake, run, rules, mug, card, vwapScreen, D_RANGE, plBars, bigText, screen, D_TREND,
    vending, sink, grid4, stopRun } = N;
  const SEQ = [];
  const add = (draw, o = {}) => SEQ.push({ draw, in: o.in || 'cut', cam: o.cam || C([1.0, 1.05]) });

  const MOMINK = '#8A2E6A';
  const PJ = { baseline: 'middle', fam: 'Permanent Marker', weight: 400 };
  const journal = (ctx, rows, o = {}) => {
    black(ctx, '#2A2118'); notebook(ctx, 520, 820, 1.05, o.title || 'PAPER JOURNAL');
    rows.forEach(([l, r, c, lc], i) => { const yy = (o.top || 600) + i * (o.gap || 100); G.text(ctx, l, 260, yy, { ...PJ, size: o.size || 46, color: lc || INK, maxW: r ? 400 : 560 }); if (r) G.text(ctx, r, 790, yy, { ...PJ, size: o.size || 46, align: 'right', color: c }); });
  };
  const okClose = (ctx, t, mood, o = {}) => { warehouse(ctx, t); P(ctx, 'okafor', 540, FLOOR + 170, { s: 2.1, mood, ...o }); };
  const leoClose = (ctx, t, mood, o = {}) => { warehouse(ctx, t); P(ctx, 'leoWork', 540, FLOOR + 160, { s: 2.0, mood, ...o }); };
  const pallet = (ctx) => G.rrect(ctx, 300, 1100, 480, 140, 6, { fill: '#B98A5E', lw: 5, seed: 6001, hatch: { color: 'rgba(60,35,10,0.2)', gap: 14 } });
  const okSit = (ctx, t, mood, o = {}) => { warehouse(ctx, t); pallet(ctx); P(ctx, 'okafor', 540, 1110, { s: 1.6, pose: 'sit', mood, ...o }); };
  const momSink = (ctx, t, mood, o = {}) => { kitchen(ctx, t, { clock: '7:40', day: true }); P(ctx, 'leo', 260, 1220, { s: 1.35, mood: o.leo || 'neutral', look: 0.6 }); P(ctx, 'mom', 760, 1220, { s: 1.3, face: o.face ?? 1, mood, look: o.look ?? 0.5, lookY: -0.2 }); sink(ctx, t, 760); };
  const DAY6 = [['DAY 6', '-$240', RED], ['why: I wanted it back', '', INK]];
  const RULES7 = ['1. STOP LOSS ON EVERY TRADE', '2. MAX 2 TRADES A DAY', '3. MAX DAILY LOSS: $200', '4. STOP-OUT = WALK 10 MIN', '5. 3 VWAP CROSSES = SIT OUT', '6. LOG EVERY TRADE IN R', '7. GRADE RULES, NOT MONEY', '   A = all rules kept · F = broke one'];
  const GRADES = [['DAY 24 · +$110', 'F', RED], ['DAY 25 · -$50', 'A', GRN], ['DAY 27 · +$60', 'A', GRN]];

  // 0-7 Mom read the journal
  add((ctx, t, s) => { journal(ctx, DAY6, { top: 640 }); stamp(ctx, 'OPEN', t, s.t0 + 0.4, { fill: RED, y: 1150, size: 90 }); }, { cam: Shots.combine(C([1.1, 1.0]), shake(12, 0.4, 3)) });
  add((ctx, t, s) => { journal(ctx, DAY6, { top: 640 }); dim(ctx, 0.45); label(ctx, 'THE WORST DAY I EVER WROTE DOWN', t, s.t0 + 0.3, CREAM, 1150); }, { cam: C([1.0, 1.1, 0, 60]) });
  add((ctx, t, s) => { momSink(ctx, t, 'tired', { face: 1, look: 0.8 }); label(ctx, '7:40 AM', t, s.t0 + 0.2, CREAM); }, { in: { type: 'dip', dur: 0.4, color: '#000' } });
  add((ctx, t, s) => { momSink(ctx, t, 'sad', { face: -1, look: -0.6 }); quote(ctx, '"You lost $240?"', t, s.t0 + 0.1, 'MOM'); });
  add((ctx, t, s) => { momSink(ctx, t, 'sad', { face: -1, look: -0.6, leo: 'smirk' }); quote(ctx, '"Paper money. It\'s practice."', t, s.t0 + 0.1, 'LEO'); });
  add((ctx, t, s) => { kitchen(ctx, t, { clock: '7:41', day: true }); P(ctx, 'mom', 540, FLOOR + 280, { s: 2.0, face: -1, mood: 'tired', look: -0.3 }); }, { cam: C([1.0, 1.08, 0, 60]) });
  add((ctx, t, s) => { kitchen(ctx, t, { clock: '7:41', day: true }); P(ctx, 'mom', 540, FLOOR + 280, { s: 2.0, face: -1, mood: 'sad', look: -0.3 }); dim(ctx, 0.35); quote(ctx, '"Your father never..."', t, s.t0 + 0.2, 'MOM'); stamp(ctx, 'WROTE DOWN A LOSS', t, s.t0 + 1.0, { fill: '#2D4A6E', y: 1080, size: 56 }); }, { cam: C([1.0, 1.06]) });
  add((ctx, t, s) => { kitchen(ctx, t, { clock: '7:58', day: true }); P(ctx, 'leo', 380, 1130, { s: 1.5, pose: 'sit', mood: 'sad', look: 0.4, lookY: 0.4 }); table(ctx); mug(ctx, 720, 1050, 0.9, 0); notebook(ctx, 560, 1040, 0.22, 'JOURNAL'); }, { in: 'fade' });
  // 8-12 the bet
  add((ctx, t, s) => { warehouse(ctx, t); P(ctx, 'leoWork', 300, FLOOR, { s: 1.4, mood: 'neutral', look: 0.7 }); P(ctx, 'marco', lerp(1100, 740, ease.outCubic(clamp(s.dt / 1.2))), FLOOR, { s: 1.45, face: -1, mood: 'smirk', gesture: 'pointUp', look: -0.6 }); label(ctx, 'NEXT NIGHT', t, s.t0 + 0.2, CREAM); }, { in: 'whip' });
  add((ctx, t, s) => { warehouse(ctx, t); vending(ctx, t, 540, FLOOR + 40, 1.0, { bill: s.dt / 0.8, label: s.dt > 1.6 ? '30 DAYS. QUIT = MINE' : '' }); }, { cam: C([1.0, 1.1, 0, -40]) });
  add((ctx, t, s) => { warehouse(ctx, t); P(ctx, 'dave', 330, FLOOR, { s: 1.45, mood: 'laugh', gesture: 'thumbsUp' }); P(ctx, 'marco', 760, FLOOR, { s: 1.45, face: -1, mood: 'laugh', look: -0.6 }); stamp(ctx, '+$20 ON MARCO', t, s.t0 + 0.4, { fill: RED, y: 460, size: 64 }); });
  add((ctx, t, s) => { leoClose(ctx, t, 'angry'); stamp(ctx, 'TRADE WELL', t, s.t0 + 0.2, { color: '#9AA3B8', y: 920, size: 64 }); if (s.dt > 1.6) stamp(ctx, 'WIN', t, s.t0 + 1.6, { fill: RED, y: 1080, size: 100, rot: 0.04 }); }, { in: 'flash' });
  add((ctx, t, s) => { black(ctx, '#121019'); stamp(ctx, 'WIN THE BET', t, s.t0 + 0.1, { color: GOLD, y: 420, size: 74 }); stamp(ctx, 'SHOW MOM', t, s.t0 + 1.1, { color: CREAM, y: 600, size: 74, rot: 0.04 }); stamp(ctx, 'SHOW DAVE', t, s.t0 + 1.7, { color: CREAM, y: 780, size: 74 }); stamp(ctx, 'SHOW EVERYBODY', t, s.t0 + 2.3, { fill: RED, y: 980, size: 70, rot: 0.03 }); }, { cam: C([1.0, 1.08]) });
  // 13-17 the bad trade that worked
  add((ctx, t, s) => { vwapScreen(ctx, t, { data: D_RANGE, upto: 0.6 + 0.4 * clamp(s.dt / 4), title: 'DAY 24', titleCol: GOLD }); stamp(ctx, 'NOT A SETUP', t, s.t0 + 2.2, { fill: '#2D4A6E', y: 1180, size: 60 }); }, { in: { type: 'dip', dur: 0.4, color: '#000' } });
  add((ctx, t, s) => { vwapScreen(ctx, t, { data: D_RANGE, upto: 1, title: 'DAY 24', titleCol: GOLD, entry: { i: 12, side: 'long' } }); stamp(ctx, 'FAR FROM VWAP', t, s.t0 + 0.3, { color: CREAM, y: 1180, size: 52 }); stamp(ctx, 'NO PLAN', t, s.t0 + 1.6, { fill: RED, y: 480, size: 64, rot: 0.03 }); });
  add((ctx, t, s) => { screen(ctx, t, { data: D_TREND, upto: 1, title: 'DAY 24', titleCol: GOLD, pnl: lerp(0, 110, ease.outCubic(clamp(s.dt / 1.5))) }); }, { cam: Shots.combine(C([1.0, 1.06]), shake(10, 1.5, 3)) });
  add((ctx, t, s) => { journal(ctx, [['DAY 24', '+$110', GRN], [s.dt < 1.2 ? 'great tra' : 'great trade', '', '#1E3A8A']], { top: 640 }); if (s.dt > 1.5) stamp(ctx, 'ALMOST', t, s.t0 + 1.5, { color: RED, y: 1150, size: 80 }); });
  add((ctx, t, s) => { okSit(ctx, t, 'neutral', { lookY: 0.5 }); notebook(ctx, 600, 960, 0.22, 'DAY 24'); label(ctx, 'BREAK · 3:10 AM', t, s.t0 + 0.2, CREAM); }, { in: 'fade', cam: C([1.0, 1.1, 0, 60]) });
  // 18-20 who was it for
  add((ctx, t, s) => { okClose(ctx, t, 'stern', { gesture: 'point' }); quote(ctx, 'Who was that trade for?', t, s.t0 + 0.1, 'OKAFOR'); });
  add((ctx, t, s) => { leoClose(ctx, t, 'shock'); quote(ctx, '"Me?"', t, s.t0, 'LEO'); });
  add((ctx, t, s) => { okClose(ctx, t, 'stern', { gesture: 'think' }); quote(ctx, 'Was it?', t, s.t0, 'OKAFOR'); }, { cam: C([1.05, 1.12, 0, 60]) });
  // 21-28 process vs result
  add((ctx, t, s) => { grid4(ctx, t, 0); }, { in: 'whip', cam: C([1.0, 1.04]) });
  add((ctx, t, s) => { grid4(ctx, t, 1); }, { cam: C([1.0, 1.04]) });
  add((ctx, t, s) => { grid4(ctx, t, 2); });
  add((ctx, t, s) => { grid4(ctx, t, 3); });
  add((ctx, t, s) => { grid4(ctx, t, 4, { hi: 3, hiK: clamp((s.dt - 0.3) / 0.8) }); }, { cam: Shots.combine(C([1.0, 1.08, 0, -60]), shake(10, 0.3, 3)) });
  add((ctx, t, s) => { grid4(ctx, t, 4, { hi: 3 }); dim(ctx, 0.4); stamp(ctx, 'PAID TO BREAK RULES', t, s.t0 + 0.6, { fill: RED, y: 700, size: 60 }); });
  add((ctx, t, s) => { black(ctx, '#0E1118'); bigText(ctx, 'BREAK A RULE', t, s.t0 + 0.1, 460, { color: CREAM }); bigText(ctx, 'GET PAID', t, s.t0 + 0.8, 620, { color: GRN }); bigText(ctx, 'DO IT AGAIN', t, s.t0 + 1.5, 780, { color: RED }); bigText(ctx, '...BIGGER', t, s.t0 + 2.0, 940, { color: RED, size: 50 }); });
  add((ctx, t, s) => { black(ctx, '#0E1118'); for (let n = 1; n <= 4; n++) card(ctx, n % 2 ? 300 : 680, 520 + Math.floor((n - 1) / 2) * 340, n, ['DAY 1', 'DAY 3', 'DAY 7', 'DAY 11'][n - 1], true, t, s.t0 + (n - 1) * 0.3); if (s.dt > 2.6) stamp(ctx, 'THE LUCKY DAYS', t, s.t0 + 2.6, { fill: '#B07A1E', y: 1250, size: 58 }); }, { in: { type: 'dip', dur: 0.4, color: '#000' } });
  // 29-34 rule seven, grades
  add((ctx, t, s) => { rules(ctx, t, { lines: RULES7, show: 7, write: clamp(s.dt / 1.6) }); }, { in: 'fade', cam: C([1.04, 1.12, 0, 120]) });
  add((ctx, t, s) => { rules(ctx, t, { lines: RULES7, show: 8, write: clamp(s.dt / 1.6) }); }, { cam: C([1.06, 1.12, 0, 120]) });
  add((ctx, t, s) => { journal(ctx, [['DAY 24', '+$110', GRN], ['broke rule: no setup', '', INK]], { top: 640 }); stamp(ctx, 'F', t, s.t0 + 1.8, { color: RED, x: 760, y: 1100, size: 220, rot: -0.12 }); }, { cam: Shots.combine(C([1.0, 1.06]), shake(12, 1.8, 3)) });
  add((ctx, t, s) => { journal(ctx, [['DAY 25 · STOP', '-$50 A', RED], ['DAY 26', 'NO TRADE', '#5A5A70'], ['DAY 27 · VWAP', '+$60 A', GRN]].slice(0, 1 + Math.floor(s.dt / 1.2)), { title: 'DAYS 25-27', size: 42 }); }, { in: { type: 'dip', dur: 0.4, color: '#000' } });
  add((ctx, t, s) => { plBars(ctx, [-50, 60], clamp(s.dt / 1.2), { title: 'BOTH GRADE A', titleCol: GRN, labels: true, total: true }); });
  add((ctx, t, s) => { journal(ctx, [['OVERALL', '-$25', RED], ['PAPER DAYS LEFT', '3', INK]].slice(0, 1 + Math.floor(s.dt / 1.3)), { title: 'DAY 27 / 30' }); });
  // 35-38 Mom's line
  add((ctx, t, s) => { kitchen(ctx, t, { clock: '7:15', day: true }); table(ctx); ctx.save(); ctx.translate(560, 1000); ctx.scale(1, 0.45); notebook(ctx, 0, 0, 0.42, 'PAPER JOURNAL'); ctx.restore(); label(ctx, 'OPEN AGAIN', t, s.t0 + 1.4, CREAM); }, { in: { type: 'dip', dur: 0.5, color: '#000' }, cam: C([1.0, 1.1, 0, 80]) });
  add((ctx, t, s) => { journal(ctx, GRADES, { title: 'MY GRADES', top: 560, size: 42 }); if (s.dt > 1.6) label(ctx, "MOM'S HANDWRITING", t, s.t0 + 1.6, CREAM, 1180); }, { cam: C([1.0, 1.06, 0, 60]) });
  add((ctx, t, s) => { journal(ctx, [...GRADES, ['', '', INK], [s.dt < 1 ? 'Grade A days.' : 'Grade A days. Keep going.', '', INK, MOMINK]], { title: 'MY GRADES', top: 560, size: 42 }); }, { cam: C([1.04, 1.14, 0, 140]) });
  add((ctx, t, s) => { warehouse(ctx, t); vending(ctx, t, 540, FLOOR + 40, 1.0, { bill: 1, label: '30 DAYS. QUIT = MINE' }); label(ctx, 'STILL THERE', t, s.t0 + 1.4, GOLD, 300); }, { in: 'fade', cam: C([1.0, 1.06, 0, -40]) });
  // 39-43 the hook
  add((ctx, t, s) => { stopRun(ctx, t, lerp(0.42, 0.56, clamp(s.dt / 4)), { title: 'DAY 28' }); stamp(ctx, 'CLEAN A SETUP', t, s.t0 + 0.4, { fill: '#2E7D4F', y: 1150, size: 58 }); }, { in: { type: 'dip', dur: 0.4, color: '#000' } });
  add((ctx, t, s) => { stopRun(ctx, t, lerp(0.56, 1, clamp(s.dt / 3.6))); if (s.dt > 1.1) stamp(ctx, 'BY ONE TICK', t, s.t0 + 1.1, { fill: RED, y: 1150, size: 62 }); }, { cam: Shots.combine(C([1.0, 1.05]), shake(12, 1.0, 3)) });
  add((ctx, t, s) => { leoClose(ctx, t, 'shock', { sweat: 0.6 }); dim(ctx, 0.3); stamp(ctx, 'SOMEBODY KNEW?', t, s.t0 + 0.6, { color: GOLD, y: 1050, size: 70 }); });
  add((ctx, t, s) => { stopRun(ctx, t, 1, { crowd: s.dt / 2 }); if (s.dt > 2.4) quote(ctx, 'Everybody puts it there.', t, s.t0 + 2.4, 'OKAFOR'); }, { cam: C([1.0, 1.08, 0, 60]) });
  add((ctx, t, s) => { stopRun(ctx, t, 1, { crowd: 1 }); dim(ctx, 0.5); stamp(ctx, "WHO'S ON THE", t, s.t0 + 0.3, { color: CREAM, y: 560, size: 70 }); stamp(ctx, 'OTHER SIDE?', t, s.t0 + 1.2, { fill: RED, y: 740, size: 100 }); }, { in: 'flash', cam: Shots.combine(C([1.0, 1.12]), shake(12, 1.2, 3)) });

  run(SEQ, 6);
})();
