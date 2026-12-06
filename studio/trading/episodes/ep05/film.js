// NOBODY BELIEVED ME - EP 5 "The Coin Game" (9:16). One shot per voiceover line, in order.
(function () {
  const N = globalThis.NBM;
  const { G, Ch, Shots, clamp, lerp, ease, W, RED, GRN, GOLD, CREAM, INK, FLOOR, P, screen, kitchen, table, laptop, warehouse, newspaper,
    notebook, stamp, label, quote, dim, black, C, shake, run, rules, mug, phone, card, chat, vwapScreen, D_TREND, D_RANGE,
    coin, coinBoard, plBars, bigText } = N;
  const SEQ = [];
  const add = (draw, o = {}) => SEQ.push({ draw, in: o.in || 'cut', cam: o.cam || C([1.0, 1.05]) });

  const LEO = 'TTHTTHTHTH';   // 4 heads, 6 tails: +8 -6 = +2
  const DAVE = 'HHTHHHTHHT';  // 7 heads, 3 tails: +7 -9 = -2
  const GAME_A = { title: "LEO'S GAME", win: 2, loss: 1, seq: LEO };
  const GAME_B = { title: "DAVE'S GAME", win: 1, loss: 3, seq: DAVE };

  const okClose = (ctx, t, mood, o = {}) => { warehouse(ctx, t); P(ctx, 'okafor', 540, FLOOR + 170, { s: 2.1, mood, ...o }); };
  const leoClose = (ctx, t, mood, o = {}) => { warehouse(ctx, t); P(ctx, 'leoWork', 540, FLOOR + 160, { s: 2.0, mood, ...o }); };
  const daveClose = (ctx, t, mood, o = {}) => { warehouse(ctx, t); P(ctx, 'dave', 540, FLOOR + 170, { s: 2.0, mood, ...o }); };
  const pallet = (ctx) => G.rrect(ctx, 300, 1100, 480, 140, 6, { fill: '#B98A5E', lw: 5, seed: 5001, hatch: { color: 'rgba(60,35,10,0.2)', gap: 14 } });
  const okSit = (ctx, t, mood, o = {}) => { warehouse(ctx, t); pallet(ctx); P(ctx, 'okafor', 540, 1110, { s: 1.6, pose: 'sit', mood, ...o }); };
  const PJ = { size: 46, baseline: 'middle', fam: 'Permanent Marker', weight: 400 };
  const journal = (ctx, rows, o = {}) => {
    black(ctx, '#2A2118'); notebook(ctx, 520, 820, 1.05, o.title || 'PAPER JOURNAL');
    rows.forEach(([l, r, c], i) => { const yy = (o.top || 600) + i * (o.gap || 100); G.text(ctx, l, 260, yy, { ...PJ, size: o.size || 46, color: INK, maxW: r ? 400 : 560 }); if (r) G.text(ctx, r, 790, yy, { ...PJ, size: o.size || 46, align: 'right', color: c }); });
  };
  const RULES6 = ['1. STOP LOSS ON EVERY TRADE', '2. MAX 2 TRADES A DAY', '3. MAX DAILY LOSS: $200', '4. STOP-OUT = WALK 10 MIN', '5. 3 VWAP CROSSES = SIT OUT', '6. LOG EVERY TRADE IN R', '   (R = what I risk)', '   watch AVG R, not win rate'];
  const formula = (ctx, t, s, o = {}) => {
    black(ctx, '#0B0E16');
    G.text(ctx, 'EXPECTANCY', 490, 330, { size: 70, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: GOLD });
    G.text(ctx, '(per trade, on average)', 490, 410, { size: 36, align: 'center', baseline: 'middle', fam: 'Inter', weight: 600, color: '#9AA3B8' });
    const L = o.lines || [];
    L.forEach(([txt, col, at, size], i) => bigText(ctx, txt, t, s.t0 + at, 560 + i * 130, { size: size || 52, color: col }));
  };
  // 5 coins, all heads
  const fiveHeads = (ctx, t, s) => { black(ctx, '#121019'); for (let j = 0; j < 5; j++) { const land = s.t0 + 0.25 * j; if (t > land) coin(ctx, 130 + j * 185, 640, 72, 'H', t < land + 0.35 ? (t - land) * 18 : 0); } };

  // 0-3 cold open, the coin
  add((ctx, t, s) => { journal(ctx, [['WINNERS', '2', GRN], ['LOSERS', '3', RED], ['RESULT', '+$35', GRN]].slice(0, 1 + Math.floor(s.dt / 0.9)), { title: 'WEEK 3' }); }, { cam: Shots.combine(C([1.08, 1.0]), shake(12, 0.4, 3)) });
  add((ctx, t, s) => { okClose(ctx, t, 'stern', { gesture: 'pointUp' }); quote(ctx, 'Not how often you win.', t, s.t0 + 0.3, 'OKAFOR'); stamp(ctx, 'MOST IMPORTANT NUMBER?', t, s.t0 + 1.6, { color: GOLD, y: 1010, size: 44 }); }, { in: { type: 'dip', dur: 0.4, color: '#000' } });
  add((ctx, t, s) => { leoClose(ctx, t, 'smirk', { gesture: 'shrug' }); quote(ctx, '"Winning is the whole point."', t, s.t0 + 0.6, 'LEO'); });
  add((ctx, t, s) => { okSit(ctx, t, 'smirk', { gesture: 'pointUp' }); coin(ctx, 720, 640 - Math.sin(clamp(s.dt / 1.2) * Math.PI) * 140, 46, 'H', s.dt < 1.2 ? s.dt * 14 : 0); label(ctx, 'BREAK · 3:10 AM', t, s.t0 + 0.2, CREAM); }, { in: 'fade', cam: C([1.0, 1.1, 0, 60]) });
  // 4-8 Leo's game
  add((ctx, t, s) => { coinBoard(ctx, t, { ...GAME_A, n: 0 }); stamp(ctx, '10 FLIPS', t, s.t0 + 2.6, { fill: '#2D4A6E', y: 1120, size: 64 }); }, { in: 'flash' });
  add((ctx, t, s) => { coinBoard(ctx, t, { ...GAME_A, n: Math.min(4, Math.floor(s.dt / 0.8) + 1) }); }, { cam: C([1.0, 1.04]) });
  add((ctx, t, s) => { coinBoard(ctx, t, { ...GAME_A, n: Math.min(10, 4 + Math.floor(s.dt / 0.2)) }); stamp(ctx, '6 LOSSES', t, s.t0 + 1.0, { fill: RED, y: 1120, size: 70 }); });
  add((ctx, t, s) => { coinBoard(ctx, t, { ...GAME_A, sum: s.dt > 3.4 ? 2 : 1, sumAt: s.t0 + 3.4 }); }, { cam: Shots.combine(C([1.0, 1.05]), shake(8, 3.4, 3)) });
  add((ctx, t, s) => { leoClose(ctx, t, s.dt > 1.4 ? 'happy' : 'shock'); stamp(ctx, 'LOST 6 OF 10', t, s.t0 + 0.2, { color: RED, y: 480, size: 64 }); stamp(ctx, 'STILL +$2', t, s.t0 + 1.4, { fill: '#2E7D4F', y: 640, size: 80, rot: 0.04 }); }, { cam: C([1.05, 1.12, 0, 60]) });
  // 9-14 Dave's game
  add((ctx, t, s) => { warehouse(ctx, t); P(ctx, 'leoWork', 200, FLOOR, { s: 1.3, mood: 'neutral', look: 0.6 }); P(ctx, 'okafor', 540, FLOOR, { s: 1.4, mood: 'smirk', gesture: 'point', look: 0.8 }); P(ctx, 'dave', lerp(1100, 860, ease.outCubic(clamp(s.dt / 1.2))), FLOOR, { s: 1.45, mood: 'smirk', look: -0.6 }); }, { in: 'whip' });
  add((ctx, t, s) => { coinBoard(ctx, t, { ...GAME_B, n: 0 }); stamp(ctx, 'DIFFERENT GAME', t, s.t0 + 0.3, { fill: '#2D4A6E', y: 1120, size: 56 }); }, { in: 'flash' });
  add((ctx, t, s) => { daveClose(ctx, t, 'laugh', { gesture: 'cheer' }); stamp(ctx, '7 OF 10 WINS', t, s.t0 + 0.3, { fill: '#2E7D4F', y: 480, size: 70 }); }, { cam: C([1.05, 1.12, 0, 60]) });
  add((ctx, t, s) => { coinBoard(ctx, t, { ...GAME_B, sum: s.dt > 3.3 ? 2 : 1, sumAt: s.t0 + 3.3 }); }, { cam: Shots.combine(C([1.0, 1.05]), shake(10, 3.3, 3)) });
  add((ctx, t, s) => {
    black(ctx, '#0E1118');
    const col = (x, who, wr, res, c, at) => { if (t < s.t0 + at) return; G.text(ctx, who, x, 420, { size: 56, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: CREAM }); G.text(ctx, 'WON ' + wr, x, 560, { size: 46, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#9AA3B8' }); G.text(ctx, res, x, 720, { size: 110, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: c }); };
    col(260, 'DAVE', '70%', '-$2', RED, 0.1); col(730, 'LEO', '40%', '+$2', GRN, 1.0);
    G.line(ctx, [[495, 360], [495, 800]], { color: '#3A3648', lw: 4, seed: 5010 });
    stamp(ctx, 'WIN RATE LIES', t, s.t0 + 2.2, { fill: RED, y: 1000, size: 74 });
  }, { in: 'fade' });
  add((ctx, t, s) => { warehouse(ctx, t); P(ctx, 'dave', 260, FLOOR, { s: 1.45, mood: 'angry', gesture: 'point' }); P(ctx, 'okafor', 760, FLOOR, { s: 1.45, face: -1, mood: s.dt > 1.4 ? 'laugh' : 'neutral', look: -0.5 }); const k = clamp(s.dt / 1.1); if (k < 1) coin(ctx, lerp(340, 720, k), 700 - Math.sin(k * Math.PI) * 260, 34, 'T', s.dt * 20); if (s.dt > 1.4) stamp(ctx, 'HA!', t, s.t0 + 1.4, { color: GOLD, x: 840, y: 520, size: 90 }); });
  // 15-21 expectancy
  add((ctx, t, s) => { kitchen(ctx, t, { clock: '11:40' }); P(ctx, 'leo', 380, 1130, { s: 1.5, pose: 'sit', mood: 'neutral', look: 0.6, lookY: 0.3 }); table(ctx); laptop(ctx, t, 760, 1060, { big: 'EXPECTANCY', bigCol: GOLD, glow: 'rgba(242,184,75,0.22)' }); stamp(ctx, 'EXPECTANCY', t, s.t0 + 1.8, { fill: '#B07A1E', y: 480, size: 80 }); }, { in: { type: 'dip', dur: 0.5, color: '#000' } });
  add((ctx, t, s) => { formula(ctx, t, s, { lines: [['WHAT YOU MAKE OR LOSE', CREAM, 0.2], ['PER TRADE', GOLD, 1.0], ['ON AVERAGE', CREAM, 1.6], ['OVER MANY TRADES', GOLD, 2.4]] }); });
  add((ctx, t, s) => { formula(ctx, t, s, { lines: [['WIN %  x  AVG WIN', GRN, 0.2, 56], ['MINUS', '#9AA3B8', 1.4, 44], ['LOSS %  x  AVG LOSS', RED, 1.8, 56]] }); }, { cam: C([1.0, 1.06]) });
  add((ctx, t, s) => { plBars(ctx, [90, -50, -50, 90, -45], clamp(s.dt / 3.5), { title: 'MY VWAP WEEK', titleCol: GOLD, total: true, labels: true }); });
  add((ctx, t, s) => { formula(ctx, t, s, { lines: [['40%  x  $90  =  $36', GRN, 0.2], ['60%  x  $48  =  $29', RED, 2.2]] }); });
  add((ctx, t, s) => { formula(ctx, t, s, { lines: [['$36 - $29 = +$7', CREAM, 0.1, 60], ['+$7  x  5 TRADES', GOLD, 1.4], ['= +$35', GRN, 2.4, 80]] }); stamp(ctx, 'IT MATCHED', t, s.t0 + 3.4, { fill: '#2E7D4F', y: 1020, size: 70 }); }, { cam: Shots.combine(C([1.0, 1.06]), shake(8, 3.4, 3)) });
  add((ctx, t, s) => { black(ctx, '#0E1118'); for (let n = 1; n <= 4; n++) card(ctx, n % 2 ? 300 : 680, 520 + Math.floor((n - 1) / 2) * 340, n, ['DAY 1', 'DAY 3', 'DAY 7', 'DAY 11'][n - 1], true, t, s.t0 + (n - 1) * 0.3); }, { in: { type: 'dip', dur: 0.4, color: '#000' } });
  // 22-28 why the four accounts died, high win rates
  add((ctx, t, s) => { plBars(ctx, [20, 15, 25, 20, -180, 15, 20, 10, -150, 25], clamp(s.dt / 3), { title: 'MY FIRST ACCOUNTS', titleCol: RED, total: true }); label(ctx, 'SMALL WINS · HUGE LOSSES', t, s.t0 + 1.6, CREAM, 450); });
  add((ctx, t, s) => { black(ctx); stamp(ctx, 'HIGH WIN RATE', t, s.t0 + 0.1, { color: GRN, y: 500, size: 80 }); stamp(ctx, 'NEGATIVE EXPECTANCY', t, s.t0 + 1.1, { fill: RED, y: 700, size: 58, rot: 0.03 }); stamp(ctx, '= DAVE', t, s.t0 + 2.6, { color: GOLD, y: 900, size: 80 }); });
  add((ctx, t, s) => { black(ctx, '#10131C'); phone(ctx, 540, 800, 1.35, (c) => { c.fillStyle = '#1A1F2B'; c.fillRect(-205, -430, 410, 860); G.text(c, '@trading.king.99', 0, -370, { size: 26, align: 'center', baseline: 'middle', fam: 'Inter', weight: 700, color: '#9AA3B8' }); G.rrect(c, -180, -320, 360, 360, 20, { fill: '#2A1F3A', lw: 3, seed: 5020 }); G.text(c, '90%', 0, -170, { size: 110, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: GOLD }); G.text(c, 'WIN RATE', 0, -60, { size: 44, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: CREAM }); G.text(c, 'DM ME 🔥', 0, 120, { size: 40, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: RED }); }); }, { in: 'whip' });
  add((ctx, t, s) => { okClose(ctx, t, 'stern', { gesture: 'think' }); quote(ctx, 'And the other 10%?', t, s.t0 + 0.6, 'OKAFOR'); stamp(ctx, 'WHAT DID IT COST?', t, s.t0 + 1.6, { color: GOLD, y: 1010, size: 52 }); });
  add((ctx, t, s) => { plBars(ctx, [10, 10, 10, 10, 10, 10, 10, 10, 10, -150], clamp(s.dt / 2.4), { title: '9 SMALL WINS · 1 BIG LOSS', titleCol: CREAM, total: true, totalY: 1100 }); }, { cam: Shots.combine(C([1.0, 1.05]), shake(12, 2.4, 3)) });
  add((ctx, t, s) => { newspaper(ctx, t, 1); stamp(ctx, 'AVERAGING DOWN', t, s.t0 + 0.4, { fill: RED, y: 300, size: 60 }); }, { in: 'fade', cam: C([1.0, 1.08]) });
  add((ctx, t, s) => { kitchen(ctx, t, { clock: '12:05' }); P(ctx, 'leo', 380, 1130, { s: 1.5, pose: 'sit', mood: 'laugh', gesture: 'cheer', look: 0.6 }); table(ctx); laptop(ctx, t, 760, 1060, { big: '+$7/TRADE', bigCol: GRN, glow: 'rgba(63,217,138,0.22)' }); stamp(ctx, 'SIZE UP!', t, s.t0 + 2.0, { fill: '#2E7D4F', y: 480, size: 90 }); }, { in: { type: 'dip', dur: 0.4, color: '#000' } });
  // 29-35 sample size, rule six
  add((ctx, t, s) => { okSit(ctx, t, 'neutral', { lookY: 0.5, gesture: 'point' }); notebook(ctx, 540, 930, 0.22, 'WEEK 3'); quote(ctx, 'How many trades is this?', t, s.t0 + 1.0, 'OKAFOR'); }, { in: 'whip' });
  add((ctx, t, s) => { black(ctx); stamp(ctx, '5', t, s.t0, { color: CREAM, y: 760, size: 260, rot: 0 }); });
  add((ctx, t, s) => { fiveHeads(ctx, t, s); G.text(ctx, '5 HEADS IN A ROW', 490, 400, { size: 52, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: CREAM }); stamp(ctx, 'PROVES NOTHING', t, s.t0 + 2.4, { fill: RED, y: 980, size: 72 }); }, { in: 'flash' });
  add((ctx, t, s) => { black(ctx, '#0E1118'); G.text(ctx, 'SAMPLE SIZE', 490, 340, { size: 60, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: GOLD }); const m = Math.floor(100 * clamp(s.dt / 2.4)); for (let i = 0; i < 100; i++) { const x = 175 + (i % 10) * 70, y = 470 + Math.floor(i / 10) * 70; G.ellipse(ctx, x, y, 22, 22, { fill: i < m ? (i % 5 === 1 || i % 7 === 3 ? RED : i % 3 ? GRN : RED) : 'rgba(255,255,255,0.05)', lw: 2, seed: 5100 + i }); if (i < 5) G.ellipse(ctx, x, y, 30, 30, { fill: 'rgba(0,0,0,0)', stroke: GOLD, lw: 4, seed: 5200 + i }); } label(ctx, 'SAME RULES · MANY TRADES', t, s.t0 + 1.6, CREAM, 1170); });
  add((ctx, t, s) => { vwapScreen(ctx, t, { data: s.dt < 0.7 ? D_TREND : D_RANGE, upto: 1, title: s.dt < 0.7 ? 'LAST MONTH' : 'THIS MONTH', titleCol: s.dt < 0.7 ? GRN : RED }); stamp(ctx, 'MARKETS CHANGE', t, s.t0 + 0.7, { fill: '#2D4A6E', y: 1180, size: 56 }); }, { cam: shake(10, 0.7, 3) });
  add((ctx, t, s) => { rules(ctx, t, { lines: RULES6, show: s.dt < 1.6 ? 6 : 7, write: s.dt < 1.6 ? clamp(s.dt / 1.4) : clamp((s.dt - 1.6) / 1) }); }, { in: 'fade', cam: C([1.04, 1.12, 0, 120]) });
  add((ctx, t, s) => { rules(ctx, t, { lines: RULES6, show: 8, write: clamp(s.dt / 1.3) }); }, { cam: C([1.06, 1.12, 0, 100]) });
  // 36-39 days 20-23
  add((ctx, t, s) => { journal(ctx, [['DAY 20 · TREND', '+2R', GRN], ['DAY 21', 'NO TRADE', '#5A5A70'], ['DAY 22 · TREND', '-1R', RED], ['DAY 23', '-1R', RED]].slice(0, 1 + Math.floor(s.dt / 0.6)), { title: 'DAYS 20-23', size: 42 }); }, { in: { type: 'dip', dur: 0.4, color: '#000' } });
  add((ctx, t, s) => { journal(ctx, [['WINS', '1 x 2R', GRN], ['LOSSES', '2 x 1R', RED], ['', '', INK], ['TOTAL', '0R', INK]].slice(0, 1 + Math.floor(s.dt / 0.9)), { title: 'DAYS 20-23' }); if (s.dt > 3.2) stamp(ctx, 'ZERO', t, s.t0 + 3.2, { color: CREAM, y: 1200, size: 90 }); });
  add((ctx, t, s) => { kitchen(ctx, t, { clock: '1:20' }); P(ctx, 'leo', 380, 1130, { s: 1.5, pose: 'sit', mood: 'neutral', look: 0.6, lookY: 0.3 }); table(ctx); mug(ctx, 760, 1050, 0.9, t); stamp(ctx, 'USED TO QUIT HERE', t, s.t0 + 0.3, { color: RED, y: 480, size: 52 }); stamp(ctx, 'JUST DATA', t, s.t0 + 2.2, { fill: '#2D4A6E', y: 640, size: 70, rot: 0.04 }); });
  add((ctx, t, s) => { journal(ctx, [['OVERALL', '-$145', RED], ['PAPER DAYS LEFT', '7', INK]].slice(0, 1 + Math.floor(s.dt / 1.2)), { title: 'DAY 23 / 30' }); });
  // 40-43 the hook
  add((ctx, t, s) => { chat(ctx, t, 'MARCO', [{ from: 'them', text: '100 bucks says\nyou quit this month' }]); }, { in: 'whip' });
  add((ctx, t, s) => { chat(ctx, t, 'MARCO', [{ from: 'them', text: '100 bucks says\nyou quit this month' }]); dim(ctx, 0.5); label(ctx, 'NO REPLY', t, s.t0, CREAM, 1100); });
  add((ctx, t, s) => { kitchen(ctx, t, { clock: '7:12', day: true }); table(ctx); mug(ctx, 260, 1050, 0.8, t); ctx.save(); ctx.translate(640, 1000); ctx.scale(1, 0.45); notebook(ctx, 0, 0, 0.42, 'PAPER JOURNAL'); ctx.restore(); label(ctx, 'OPEN', t, s.t0 + 2.6, CREAM); }, { in: { type: 'dip', dur: 0.5, color: '#000' }, cam: C([1.0, 1.1, 0, 80]) });
  add((ctx, t, s) => { journal(ctx, [['DAY 6', '-$240', RED], ['why: I wanted it back', '', INK]], { title: 'PAPER JOURNAL', top: 640 }); dim(ctx, 0.35); stamp(ctx, 'WHO?', t, s.t0 + 1.7, { fill: RED, y: 1150, size: 120 }); }, { in: 'flash', cam: Shots.combine(C([1.0, 1.12]), shake(12, 1.7, 3)) });

  run(SEQ, 5);
})();
