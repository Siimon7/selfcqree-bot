// NOBODY BELIEVED ME - EP 4 "One Line" (9:16). One shot per voiceover line, in order.
(function () {
  const N = globalThis.NBM;
  const { G, Shots, clamp, lerp, ease, W, RED, GRN, GOLD, CREAM, INK, FLOOR, P, screen, kitchen, table, laptop, warehouse,
    notebook, stamp, label, quote, dim, black, C, shake, run, rules, mug, series, pathData, vwapScreen, VX, VY, cardboard, chat, D_XMAS, D_TREND, D_RANGE } = N;
  const SEQ = [];
  const add = (draw, o = {}) => SEQ.push({ draw, in: o.in || 'cut', cam: o.cam || C([1.0, 1.05]) });

  // day 13: trend day, pullback to VWAP at i=19 → long, stop below line, target 2R. day 14: chop, 2 stops.
  const D13 = D_TREND;
  const D14 = pathData(404, 46, (u) => 0.5 + 0.1 * Math.sin(u * 19 + 1.2) + 0.03 * Math.sin(u * 43), 0.035);
  // two sessions for "starts fresh every morning"
  const D2DAY = pathData(405, 46, (u) => (u < 0.5 ? 0.35 + u * 0.7 : 0.55 - (u - 0.5) * 0.6) + 0.04 * Math.sin(u * 30), 0.03);
  const EI = 19, EC = D13[EI].c, ESTOP = EC - 0.06, ETGT = EC + 0.12;

  const okClose = (ctx, t, mood, o = {}) => { warehouse(ctx, t); P(ctx, 'okafor', 540, FLOOR + 170, { s: 2.1, mood, ...o }); };
  const leoClose = (ctx, t, mood, o = {}) => { warehouse(ctx, t); P(ctx, 'leoWork', 540, FLOOR + 160, { s: 2.0, mood, ...o }); };
  const pallet = (ctx) => G.rrect(ctx, 300, 1100, 480, 140, 6, { fill: '#B98A5E', lw: 5, seed: 4001, hatch: { color: 'rgba(60,35,10,0.2)', gap: 14 } });
  const okSit = (ctx, t, mood, o = {}) => { warehouse(ctx, t); pallet(ctx); P(ctx, 'okafor', 540, 1110, { s: 1.6, pose: 'sit', mood, ...o }); };
  const PJ = { size: 46, baseline: 'middle', fam: 'Permanent Marker', weight: 400 };
  const journal = (ctx, rows, o = {}) => {
    black(ctx, '#2A2118'); notebook(ctx, 520, 820, 1.05, o.title || 'PAPER JOURNAL');
    rows.forEach(([l, r, c], i) => { const yy = (o.top || 600) + i * (o.gap || 100); G.text(ctx, l, 260, yy, { ...PJ, size: o.size || 46, color: INK, maxW: r ? 400 : 560 }); if (r) G.text(ctx, r, 790, yy, { ...PJ, size: o.size || 46, align: 'right', color: c }); });
  };
  const RULES5 = ['1. STOP LOSS ON EVERY TRADE', '2. MAX 2 TRADES A DAY', '3. MAX DAILY LOSS: $200', '4. STOP-OUT = WALK 10 MIN', '5. PRICE CROSSED VWAP 3x?', '   range day. I sit out.'];
  const fundBar = (ctx, t, s) => {
    black(ctx, '#0E1118');
    const k = clamp(s.dt / 4);
    G.text(ctx, 'BIG FUND ORDER', 490, 420, { size: 56, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: CREAM });
    G.text(ctx, 'BUY 5,000 CONTRACTS', 490, 500, { size: 40, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: GOLD });
    G.rrect(ctx, 110, 640, 760, 90, 20, { fill: '#141925', lw: 5, seed: 4010 });
    ctx.fillStyle = GRN; ctx.fillRect(120, 650, 740 * k, 70);
    G.text(ctx, Math.round(k * 100) + '% FILLED', 490, 686, { size: 36, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: CREAM, stroke: INK, strokeW: 6 });
    const mins = Math.round(lerp(9 * 60 + 30, 16 * 60, k)), hh = Math.floor(mins / 60), mm = mins % 60;
    G.text(ctx, `${hh > 12 ? hh - 12 : hh}:${String(mm).padStart(2, '0')}`, 490, 880, { size: 120, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#9AA3B8' });
    for (let j = 0; j < 12 * k; j++) G.rrect(ctx, 130 + j * 62, 1000, 46, 30, 6, { fill: '#2F6FB0', lw: 3, seed: 4020 + j });
    G.text(ctx, 'SLICED INTO SMALL PIECES · ALL DAY', 490, 1090, { size: 30, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#9AA3B8' });
  };

  // 0-4 cold open: delete, one line, guess, VWAP
  add((ctx, t, s) => { if (s.dt < 1.1) screen(ctx, t, { data: D_XMAS, xmas: true, title: '7 INDICATORS', titleCol: RED }); else screen(ctx, t, { data: D_XMAS, title: 'CLEAN', titleCol: CREAM }); stamp(ctx, 'DELETED', t, s.t0 + 1.1, { fill: RED, y: 560, size: 100 }); stamp(ctx, 'ONE CLICK', t, s.t0 + 2.2, { color: CREAM, y: 760, size: 70, rot: 0.04 }); }, { cam: Shots.combine(C([1.12, 1.0]), shake(12, 1.1, 3)) });
  add((ctx, t, s) => { kitchen(ctx, t, { clock: '2:10' }); P(ctx, 'leo', 380, 1130, { s: 1.5, pose: 'sit', mood: 'tired', look: 0.6, lookY: 0.3 }); table(ctx); laptop(ctx, t, 760, 1060, { data: D13, upto: 0.5, sub: 'NO INDICATORS', glow: 'rgba(90,140,255,0.2)' }); label(ctx, 'NAKED CHART', t, s.t0 + 0.6, CREAM); }, { in: 'fade' });
  add((ctx, t, s) => { okClose(ctx, t, 'stern', { gesture: 'pointUp' }); quote(ctx, 'Keep ONE line.', t, s.t0 + 0.1, 'OKAFOR'); stamp(ctx, 'THE ONE BIG MONEY WATCHES', t, s.t0 + 1.8, { color: GOLD, y: 1010, size: 42 }); }, { in: { type: 'dip', dur: 0.4, color: '#000' } });
  add((ctx, t, s) => { leoClose(ctx, t, 'neutral', { gesture: 'shrug' }); quote(ctx, '"The 200 moving average?"', t, s.t0 + 0.4, 'LEO'); });
  add((ctx, t, s) => { okClose(ctx, t, 'smirk'); ['V', 'W', 'A', 'P'].forEach((c, j) => stamp(ctx, c, t, s.t0 + 0.6 + j * 0.22, { color: GOLD, x: 250 + j * 160, y: 560, size: 150, rot: (j % 2 ? 0.05 : -0.05) })); }, { cam: C([1.0, 1.08, 0, 60]) });
  // 5-11 what VWAP is
  add((ctx, t, s) => { vwapScreen(ctx, t, { data: D13, upto: 1, vupto: clamp(s.dt / 1.6), title: 'VWAP', titleCol: GOLD }); stamp(ctx, 'VOLUME-WEIGHTED', t, s.t0 + 0.2, { fill: '#2D4A6E', y: 470, size: 54 }); stamp(ctx, 'AVERAGE PRICE', t, s.t0 + 0.8, { color: GOLD, y: 590, size: 64, rot: 0.03 }); }, { in: 'flash', cam: C([1.0, 1.06]) });
  add((ctx, t, s) => { vwapScreen(ctx, t, { data: D13, upto: 1, vol: clamp(s.dt / 1.2), title: 'PRICE x VOLUME', titleCol: GOLD }); label(ctx, 'MORE CONTRACTS = MORE WEIGHT', t, s.t0 + 1.2, CREAM, 330); });
  add((ctx, t, s) => { vwapScreen(ctx, t, { data: D13, upto: 1, title: 'VWAP', titleCol: GOLD }); label(ctx, 'AVG PRICE PAID TODAY', t, s.t0 + 0.3, GOLD, 330); }, { cam: C([1.05, 1.15, 0, 40]) });
  add((ctx, t, s) => { vwapScreen(ctx, t, { data: D2DAY, upto: 1, vupto: clamp(0.5 + s.dt / 2.4), reset: 23, title: '2 SESSIONS', titleCol: CREAM }); if (s.dt > 1.2) stamp(ctx, 'RESETS EVERY MORNING', t, s.t0 + 1.2, { fill: '#2D4A6E', y: 1180, size: 48 }); });
  add(fundBar, { in: 'fade' });
  add((ctx, t, s) => { black(ctx, '#0E1118'); G.text(ctx, 'THE FUND TRADER\'S SCORE', 490, 420, { size: 44, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#9AA3B8' }); stamp(ctx, 'BOUGHT BELOW VWAP: GOOD', t, s.t0 + 2.2, { color: GRN, y: 620, size: 50, rot: -0.02 }); stamp(ctx, 'ABOVE VWAP: BAD FILL', t, s.t0 + 3.4, { color: RED, y: 800, size: 54, rot: 0.03 }); });
  add((ctx, t, s) => { black(ctx); stamp(ctx, 'NOT MAGIC', t, s.t0 + 0.2, { color: CREAM, y: 560, size: 100 }); stamp(ctx, 'A SCOREBOARD', t, s.t0 + 1.3, { fill: '#B07A1E', y: 760, size: 80, rot: 0.03 }); stamp(ctx, 'LOTS OF PEOPLE WATCH', t, s.t0 + 2.2, { color: GOLD, y: 940, size: 48 }); });
  // 12-14 cardboard lesson
  add((ctx, t, s) => { warehouse(ctx, t); G.rrect(ctx, 520, 760, 440, 470, 8, { fill: '#C49A68', lw: 7, seed: 4030, hatch: { color: 'rgba(90,55,20,0.14)', gap: 16, angle: 0.05 } }); G.line(ctx, [[560, 1000], [lerp(560, 920, clamp(s.dt / 2)), 1000 - 60 * Math.sin(clamp(s.dt / 2) * 3)]], { color: '#1B1B26', lw: 8, seed: 4031 }); P(ctx, 'okafor', 330, FLOOR, { s: 1.5, mood: 'neutral', gesture: 'point', look: 0.6 }); P(ctx, 'leoWork', 120, FLOOR, { s: 1.3, mood: 'neutral', look: 0.6 }); }, { in: { type: 'dip', dur: 0.5, color: '#000' } });
  add((ctx, t, s) => { cardboard(ctx, t, 'sides', clamp(s.dt / 1.2)); }, { cam: C([1.0, 1.06]) });
  add((ctx, t, s) => { okClose(ctx, t, 'neutral', { gesture: 'pointUp' }); quote(ctx, 'A read. Not a promise.', t, s.t0 + 0.4, 'OKAFOR'); });
  // 15-20 trend day vs range day
  add((ctx, t, s) => { cardboard(ctx, t, 'trend', clamp(s.dt / 3.5)); }, { in: 'fade', cam: C([1.0, 1.06]) });
  add((ctx, t, s) => { vwapScreen(ctx, t, { data: D13, upto: lerp(0.3, 1, clamp(s.dt / 3.5)), title: 'TREND DAY', titleCol: GRN }); for (const i of [19, 33]) if (s.dt > (i === 19 ? 1.4 : 3)) G.ellipse(ctx, VX(D13, i), VY(D13[i].l), 46, 46, { fill: 'rgba(0,0,0,0)', stroke: CREAM, lw: 6, seed: 4040 + i }); if (s.dt > 3.2) stamp(ctx, 'PULLBACK · HOLD · GO', t, s.t0 + 3.2, { fill: '#2E7D4F', y: 1180, size: 46 }); });
  add((ctx, t, s) => { vwapScreen(ctx, t, { data: D13, upto: 1, title: 'TREND DAY', titleCol: GRN }); stamp(ctx, 'LOOK HERE', t, s.t0 + 0.3, { color: GRN, x: VX(D13, 19), y: VY(D13[19].l) + 110, size: 44, rot: 0 }); stamp(ctx, 'NOT HERE', t, s.t0 + 1.6, { color: RED, x: 820, y: 400, size: 44, rot: 0 }); });
  add((ctx, t, s) => { cardboard(ctx, t, 'range', clamp(s.dt / 3.5)); }, { in: 'fade', cam: C([1.0, 1.06]) });
  add((ctx, t, s) => { vwapScreen(ctx, t, { data: D_RANGE, upto: 1, cross: true, crossMax: Math.floor(s.dt * 2), title: 'RANGE DAY', titleCol: RED }); stamp(ctx, 'MAGNET, NOT A WALL', t, s.t0 + 1.0, { fill: RED, y: 1180, size: 52 }); }, { cam: C([1.0, 1.05]) });
  add((ctx, t, s) => { okClose(ctx, t, 'neutral', { gesture: 'think' }); quote(ctx, '"First question every morning?"', t, s.t0 + 0.2, 'OKAFOR'); });
  // 21-23 the question
  add((ctx, t, s) => { leoClose(ctx, t, 'happy', { gesture: 'point' }); quote(ctx, '"Long or short?"', t, s.t0 + 0.05, 'LEO'); }, { cam: C([1.1, 1.18, 0, 60]) });
  add((ctx, t, s) => { okClose(ctx, t, 'stern', { gesture: 'point' }); quote(ctx, 'What KIND of day is this?', t, s.t0 + 0.6, 'OKAFOR'); stamp(ctx, 'TREND? OR RANGE?', t, s.t0 + 2.0, { color: GOLD, y: 1010, size: 52 }); }, { cam: shake(10, 0.4, 3) });
  // 23-27 day 13 + day 14
  add((ctx, t, s) => { vwapScreen(ctx, t, { data: D13, upto: lerp(0.15, (EI + 1) / 46, clamp(s.dt / 3.2)), title: 'PAPER · DAY 13', titleCol: CREAM }); label(ctx, 'RAN UP · BACK TO VWAP · HELD', t, s.t0 + 2.6, GOLD, 330); }, { in: { type: 'dip', dur: 0.4, color: '#000' } });
  add((ctx, t, s) => { vwapScreen(ctx, t, { data: D13, upto: (EI + 1) / 46, title: 'DAY 13 · LONG', titleCol: GRN, entry: { i: EI, stop: s.dt > 1 ? ESTOP : undefined, target: s.dt > 2.4 ? ETGT : undefined } }); }, { cam: C([1.0, 1.08, 0, 40]) });
  add((ctx, t, s) => { vwapScreen(ctx, t, { data: D13, upto: lerp((EI + 1) / 46, 0.66, clamp(s.dt / 1.6)), title: 'DAY 13', titleCol: GRN, entry: { i: EI, stop: ESTOP, target: ETGT }, pnl: s.dt > 1.6 ? 90 : lerp(0, 80, clamp(s.dt / 1.6)) }); stamp(ctx, '+$90', t, s.t0 + 1.7, { fill: '#2E7D4F', y: 520, size: 110 }); }, { cam: Shots.combine(C([1.0, 1.06]), shake(8, 1.7, 3)) });
  add((ctx, t, s) => { vwapScreen(ctx, t, { data: D14, upto: lerp(0.1, 0.55, clamp(s.dt / 4)), cross: true, title: 'PAPER · DAY 14', titleCol: RED }); if (s.dt > 3.6) stamp(ctx, '4 CROSSES BEFORE 10', t, s.t0 + 3.6, { fill: RED, y: 1180, size: 50 }); }, { in: 'whip' });
  add((ctx, t, s) => { vwapScreen(ctx, t, { data: D14, upto: 0.62, title: 'DAY 14 · 2 STOPS', titleCol: RED, pnl: s.dt > 1.2 ? -100 : -50 }); stamp(ctx, 'LAPTOP CLOSED', t, s.t0 + 2.6, { fill: '#2D4A6E', y: 520, size: 66 }); }, { cam: shake(10, 1.2, 3) });
  // 28-30 does it work? rule five
  add((ctx, t, s) => { leoClose(ctx, t, 'sad', { gesture: 'shrug' }); quote(ctx, '"Does VWAP even work?"', t, s.t0 + 0.8, 'LEO'); }, { in: { type: 'dip', dur: 0.4, color: '#000' } });
  add((ctx, t, s) => { okClose(ctx, t, 'smirk', { gesture: 'pointUp' }); quote(ctx, "It's a line.", t, s.t0 + 0.1, 'OKAFOR'); stamp(ctx, 'YOU STILL DO THE WORK', t, s.t0 + 2.4, { color: GOLD, y: 1010, size: 46 }); });
  add((ctx, t, s) => { rules(ctx, t, { lines: RULES5, show: s.dt < 2.2 ? 5 : 6, write: s.dt < 2.2 ? clamp(s.dt / 2) : clamp((s.dt - 2.2) / 1.6) }); }, { in: 'fade', cam: C([1.04, 1.12, 0, 120]) });
  // 31-35 days 15-19, mom, marco
  add((ctx, t, s) => { journal(ctx, [['DAY 15', 'NO TRADE', '#5A5A70'], ['DAY 16 · TREND', '+$90', GRN], ['DAY 17', 'NO TRADE', '#5A5A70'], ['DAY 18 · TREND', '-$45', RED], ['DAY 19', 'NO TRADE', '#5A5A70']].slice(0, 1 + Math.floor(s.dt / 0.7)), { title: 'DAYS 15-19', size: 42 }); });
  add((ctx, t, s) => { kitchen(ctx, t, { clock: '10:15', day: true }); P(ctx, 'leo', 340, 1220, { s: 1.4, mood: 'neutral' }); P(ctx, 'mom', 760, 1220, { s: 1.3, face: -1, mood: 'neutral', look: -0.6 }); quote(ctx, '"Not even on the computer?"', t, s.t0 + 0.5, 'MOM'); }, { in: { type: 'dip', dur: 0.4, color: '#000' } });
  add((ctx, t, s) => { kitchen(ctx, t, { clock: '10:15', day: true }); P(ctx, 'leo', 340, 1220, { s: 1.4, mood: 'smirk' }); P(ctx, 'mom', 760, 1220, { s: 1.3, face: -1, mood: s.dt > 1.2 ? 'shock' : 'neutral', look: -0.6 }); quote(ctx, '"Range day."', t, s.t0 + 0.1, 'LEO'); if (s.dt > 1.4) stamp(ctx, '?', t, s.t0 + 1.4, { color: GOLD, x: 930, y: 520, size: 120 }); }, { cam: C([1.0, 1.08, 0, 60]) });
  add((ctx, t, s) => { chat(ctx, t, 'MARCO', [{ from: 'them', text: 'still playing casino\nwith charts?' }]); }, { in: 'whip' });
  add((ctx, t, s) => { chat(ctx, t, 'MARCO', [{ from: 'them', text: 'still playing casino\nwith charts?' }, { from: 'me', img: true }, { from: 'them', clown: true }], s.dt < 1.2 ? 1 : s.dt < 2.4 ? 2 : 3); });
  // 36-41 green week, the hook
  add((ctx, t, s) => { journal(ctx, [['VWAP TRADES', '5', INK], ['RESULT', '+$35', GRN], ['', '', INK], ['OVERALL', '-$145', RED]].slice(0, 1 + Math.floor(s.dt / 1)), { title: 'WEEK 3' }); }, { in: 'fade' });
  add((ctx, t, s) => { kitchen(ctx, t, { clock: '11:02', warm: true }); P(ctx, 'leo', 380, 1130, { s: 1.5, pose: 'sit', mood: 'happy', look: 0.6, lookY: 0.4 }); table(ctx); mug(ctx, 760, 1050, 0.9, t); stamp(ctx, 'FIRST GREEN WEEK', t, s.t0 + 0.4, { fill: '#2E7D4F', y: 480, size: 64 }); stamp(ctx, 'SMALL. REAL.', t, s.t0 + 2.2, { color: CREAM, y: 640, size: 60, rot: 0.04 }); });
  add((ctx, t, s) => { okSit(ctx, t, 'neutral', { lookY: 0.5, gesture: 'point' }); notebook(ctx, 540, 930, 0.22, 'WEEK 3'); }, { in: { type: 'dip', dur: 0.4, color: '#000' }, cam: C([1.05, 1.18, 0, 60]) });
  add((ctx, t, s) => { journal(ctx, [['WINNERS', '2', GRN], ['LOSERS', '3', RED], ['RESULT', '+$35', GRN]].slice(0, 1 + Math.floor(s.dt / 0.8))); stamp(ctx, 'HOW?', t, s.t0 + 3.0, { fill: RED, y: 1120, size: 100 }); }, { cam: C([1.0, 1.08, 0, 60]) });
  add((ctx, t, s) => { leoClose(ctx, t, 'shock', { gesture: 'shrug' }); label(ctx, 'NO IDEA', t, s.t0 + 0.2, CREAM); }, { cam: C([1.1, 1.2, 0, 60]) });
  add((ctx, t, s) => {
    black(ctx, '#07080C');
    G.text(ctx, 'WIN RATE', 490, 440, { size: 50, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#9AA3B8' });
    G.text(ctx, '40%', 490, 620, { size: 200, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: CREAM });
    const k = clamp((s.dt - 2.2) / 0.4); if (k > 0) { G.line(ctx, [[240, 690], [lerp(240, 740, k), lerp(690, 550, k)]], { color: RED, lw: 16, seed: 4050 }); }
    stamp(ctx, 'NOT THE NUMBER', t, s.t0 + 2.4, { color: RED, y: 860, size: 64 });
    stamp(ctx, 'SO WHAT IS?', t, s.t0 + 3.6, { fill: RED, y: 1060, size: 84 });
  }, { in: 'flash', cam: Shots.combine(C([1.0, 1.08]), shake(12, 3.6, 3)) });

  run(SEQ, 4);
})();
