// NOBODY BELIEVED ME - EP 11 "Challenge Number Five" (9:16). One shot per voiceover line, in order.
(function () {
  const N = globalThis.NBM;
  const { G, Shots, clamp, lerp, RED, GRN, GOLD, CREAM, INK, FLOOR, P, kitchen, warehouse, notebook, table, laptop, forklift, street,
    stamp, label, quote, dim, black, C, shake, run, bigText, card, counter, chat, sweepScreen, SW_WIN, vwapScreen, D_RANGE,
    plBars, jar, laptopClosed, mug, bus, accountPanel, stopsBar } = N;
  const SEQ = [];
  const add = (draw, o = {}) => SEQ.push({ draw, in: o.in || 'cut', cam: o.cam || C([1.0, 1.05]) });

  const PJ = { baseline: 'middle', fam: 'Permanent Marker', weight: 400 };
  const journal = (ctx, rows, o = {}) => {
    black(ctx, '#2A2118'); notebook(ctx, 520, 820, 1.05, o.title || 'JOURNAL');
    rows.forEach(([l, r, c, lc], i) => { const yy = (o.top || 600) + i * (o.gap || 110); G.text(ctx, l, 260, yy, { ...PJ, size: o.size || 46, color: lc || INK, maxW: r ? 400 : 560 }); if (r) G.text(ctx, r, 790, yy, { ...PJ, size: o.size || 46, align: 'right', color: c }); });
  };
  // kitchen at night with the jar on the table; Leo sits left, Mom optional on the right
  const jarScene = (ctx, t, o = {}) => {
    kitchen(ctx, t, { clock: o.clock || '9:40', warm: o.warm });
    if (o.leo !== false) P(ctx, 'leo', 300, 1130, { s: 1.5, pose: 'sit', mood: o.mood || 'neutral', look: 0.6, lookY: 0.2 });
    if (o.mom) P(ctx, 'mom', o.momX || 820, FLOOR + 170, { s: 1.8, mood: o.mom, look: -0.5 });
    table(ctx); jar(ctx, t, o.jx ?? 560, 1060, 1.2, o.fill ?? 1, { label: o.lab || 'CHALLENGE' });
  };
  const okWork = (ctx, t, mood, o = {}) => { warehouse(ctx, t); dim(ctx, 0.1); forklift(ctx, 860, FLOOR + 40, 0.8, -1); P(ctx, 'okafor', 480, FLOOR + 170, { s: 2.0, mood, gesture: o.gesture }); };
  const leoWork = (ctx, t, mood) => { warehouse(ctx, t); dim(ctx, 0.1); P(ctx, 'leoWork', 500, FLOOR + 170, { s: 2.0, mood }); };
  const WEEK = [200, 0, 200, 200, -200];

  // 0 cold open: one jar, two choices
  add((ctx, t, s) => { jarScene(ctx, t, { mood: 'tired', lab: '?' }); stamp(ctx, "MOM'S CAR", t, s.t0 + 1.7, { fill: '#2D4A6E', y: 420, size: 64, rot: -0.06 }); if (s.dt > 2.9) stamp(ctx, 'OR', t, s.t0 + 2.9, { color: GOLD, y: 540, size: 56 }); if (s.dt > 3.4) stamp(ctx, 'CHALLENGE #5', t, s.t0 + 3.4, { fill: RED, y: 660, size: 64, rot: 0.04 }); }, { cam: Shots.combine(C([1.0, 1.12, 0, 60]), shake(10, 0.1, 3)) });
  // 1-2 the jar and the repair
  add((ctx, t, s) => { jarScene(ctx, t, { leo: false, fill: 1 }); counter(ctx, t, s.t0 + 0.1, 'IN THE JAR', 0, 160, 1.4, GRN); if (s.dt > 1.8) label(ctx, '5 PAYDAYS', t, s.t0 + 1.8, GOLD, 470); }, { in: { type: 'dip', dur: 0.4, color: '#000' }, cam: C([1.0, 1.08, 0, 80]) });
  add((ctx, t, s) => { if (s.dt < 1.4) chat(ctx, t, 'MOM', [{ from: 'them', text: 'mechanic says\n$160' }], 1); else { jarScene(ctx, t, { leo: false }); dim(ctx, 0.2); stamp(ctx, 'REPAIR $160 = JAR $160', t, s.t0 + 1.5, { fill: RED, y: 440, size: 46 }); } }, { in: 'flash' });
  // 3-4 Mom says take the challenge, she takes the bus
  add((ctx, t, s) => { jarScene(ctx, t, { mood: 'sad', mom: 'neutral', momX: 820, jx: 600 }); quote(ctx, s.dt < 2.4 ? '"It\'s your money. Buy it."' : '"I\'ll take the bus."', t, s.t0, 'MOM'); }, { cam: C([1.0, 1.06, 60, 40]) });
  add((ctx, t, s) => { street(ctx, t); bus(ctx, lerp(-600, 380, clamp(s.dt / 2.2)), FLOOR + 20, 1.0, 1); P(ctx, 'mom', 880, FLOOR + 170, { s: 1.7, mood: 'tired' }); label(ctx, 'HER BUS: 1H 40 MIN', t, s.t0 + 0.2, CREAM); if (s.dt > 2.0) stamp(ctx, 'EACH WAY', t, s.t0 + 2.0, { fill: RED, y: 470, size: 60 }); }, { in: 'whip' });
  // 5-9 Okafor's question: risk capital
  add((ctx, t, s) => { warehouse(ctx, t); dim(ctx, 0.1); P(ctx, 'leoWork', 300, FLOOR + 170, { s: 1.9, mood: 'tired' }); P(ctx, 'okafor', 760, FLOOR + 170, { s: 1.9, mood: 'neutral', face: -1 }); label(ctx, 'NO ADVICE. A QUESTION.', t, s.t0 + 0.6, GOLD); }, { in: { type: 'dip', dur: 0.4, color: '#000' } });
  add((ctx, t, s) => { okWork(ctx, t, 'stern'); quote(ctx, 'Lose it. Does your life change?', t, s.t0, 'OKAFOR'); }, { cam: C([1.0, 1.08, 0, 60]) });
  add((ctx, t, s) => { leoWork(ctx, t, 'sad'); quote(ctx, s.dt < 1.2 ? '"Mine? No."' : '"Hers? Yes."', t, s.t0, 'LEO'); });
  add((ctx, t, s) => { black(ctx); bigText(ctx, 'TRADING MONEY =', t, s.t0 + 0.05, 500, { color: GOLD, size: 66 }); bigText(ctx, 'MONEY YOU CAN LOSE', t, s.t0 + 1.6, 680, { color: CREAM, size: 62 }); bigText(ctx, 'AND STILL SLEEP', t, s.t0 + 2.8, 820, { color: GRN, size: 70, stroke: true }); }, { in: 'whip' });
  add((ctx, t, s) => { black(ctx, '#121019'); ['RENT', 'FOOD', 'HER CAR'].forEach((w, i) => { if (s.dt > 0.1 + i * 0.6) bigText(ctx, w, t, s.t0 + 0.1 + i * 0.6, 460 + i * 130, { color: '#9AA3B8', size: 72 }); }); if (s.dt > 2.3) stamp(ctx, 'NOT RISK CAPITAL', t, s.t0 + 2.3, { fill: RED, y: 920, size: 58 }); if (s.dt > 3.6) bigText(ctx, "THAT'S LIFE", t, s.t0 + 3.6, 1100, { color: GOLD, size: 70, stroke: true }); }, { in: 'fade' });
  // 10-12 giving the jar to Mom
  add((ctx, t, s) => { jarScene(ctx, t, { mood: 'neutral', mom: 'sad', jx: lerp(420, 700, clamp(s.dt / 1.2)), lab: 'CHALLENGE' }); }, { in: { type: 'dip', dur: 0.4, color: '#000' }, cam: C([1.0, 1.08, 40, 60]) });
  add((ctx, t, s) => { jarScene(ctx, t, { mood: 'neutral', mom: 'smirk', jx: 560, lab: 'CAR' }); quote(ctx, '"Your dad would\'ve bought it."', t, s.t0 + 0.9, 'MOM'); }, { cam: C([1.02, 1.08, 0, 40]) });
  add((ctx, t, s) => { kitchen(ctx, t, { clock: '9:52', warm: true }); P(ctx, 'leo', 420, 1130, { s: 1.5, pose: 'sit', mood: 'happy', look: 0.4, lookY: -0.3 }); P(ctx, 'mom', 620, FLOOR + 170, { s: 1.8, mood: 'happy', look: -0.6 }); table(ctx); jar(ctx, t, 860, 1060, 1.0, 1, { label: 'CAR' }); if (s.dt > 1.6) label(ctx, 'LIKE WHEN I WAS TEN', t, s.t0 + 1.6, CREAM); }, { in: 'fade', cam: C([1.0, 1.1, 0, 60]) });
  // 13-15 saving again, trading small
  add((ctx, t, s) => { const pd = Math.min(5, Math.floor(s.dt / 0.7)); jarScene(ctx, t, { leo: false, fill: pd / 5 * 0.5, lab: 'CHALLENGE' }); stamp(ctx, pd ? 'PAYDAY ' + pd + ' / 5' : '$0. AGAIN.', t, s.t0 + pd * 0.7, { fill: pd ? '#2E7D4F' : RED, y: 440, size: 60 }); }, { in: 'whip', cam: C([1.0, 1.06, 0, 80]) });
  add((ctx, t, s) => { const w = Math.floor(s.dt / 1.0) % 3, v = [40, -20, 40][w]; kitchen(ctx, t, { clock: '9:3' + (w + 2), day: true }); P(ctx, 'leo', 380, 1130, { s: 1.5, pose: 'sit', mood: 'neutral', look: 0.6, lookY: 0.3 }); table(ctx); laptop(ctx, t, 760, 1060, { big: (v > 0 ? '+$' : '-$') + Math.abs(v), bigCol: v > 0 ? GRN : RED, sub: '1 MICRO', glow: 'rgba(90,140,255,0.22)' }); label(ctx, 'SMALL AND BORING', t, s.t0 + 0.2, '#9AA3B8'); });
  add((ctx, t, s) => { jarScene(ctx, t, { leo: false, fill: lerp(0.5, 1, clamp(s.dt / 1.4)) }); if (s.dt > 1.5) stamp(ctx, 'FULL. AGAIN.', t, s.t0 + 1.5, { fill: '#2E7D4F', y: 440, size: 70 }); }, { cam: C([1.0, 1.1, 0, 80]) });
  // 16-18 challenge five: read the rules
  add((ctx, t, s) => { journal(ctx, [['PRACTICE ACCOUNT', '$50K', INK], ['PROFIT TARGET', '+$3,000', '#1E7A44'], ['MAX LOSS', '-$2,000', RED], ['READ: ALL OF THEM', '', '#2D4A6E']].slice(0, 1 + Math.floor(s.dt / 0.9)), { title: 'CHALLENGE #5 RULES', size: 42 }); }, { in: 'flash' });
  add((ctx, t, s) => { accountPanel(ctx, t, { show: { target: s.dt > 1.8, bal: true } }); if (s.dt > 1.8) stamp(ctx, '+$3,000', t, s.t0 + 1.8, { color: GRN, y: 680, size: 70 }); }, { in: 'fade' });
  add((ctx, t, s) => { accountPanel(ctx, t, { show: { target: true, bal: true, floor: true } }); if (s.dt > 1.9) stamp(ctx, 'TOUCH IT = GONE', t, s.t0 + 1.9, { fill: RED, y: 690, size: 56 }); }, { cam: Shots.combine(C([1.0, 1.06]), shake(6, 1.9, 3)) });
  // 19-21 why the first four accounts never had a chance
  add((ctx, t, s) => { black(ctx); for (let n = 1; n <= 4; n++) card(ctx, n % 2 ? 300 : 700, n < 3 ? 520 : 860, n, ['DAY 1-3', 'DAY 4-6', 'DAY 7-9', 'DAY 10-11'][n - 1], false, t, s.t0 + 0.1 + n * 0.2); if (s.dt > 1.8) stamp(ctx, 'RISK $500 / TRADE', t, s.t0 + 1.8, { fill: RED, y: 1150, size: 56 }); }, { in: { type: 'dip', dur: 0.4, color: '#000' } });
  add((ctx, t, s) => { stopsBar(ctx, t, 4, clamp(s.dt / 1.6), { sub: '÷ $500 PER STOP' }); }, { in: 'whip' });
  add((ctx, t, s) => { black(ctx); for (let n = 1; n <= 4; n++) card(ctx, n % 2 ? 300 : 700, n < 3 ? 520 : 860, n, ['DAY 1-3', 'DAY 4-6', 'DAY 7-9', 'DAY 10-11'][n - 1], true, t, s.t0 - 1); if (s.dt > 1.4) stamp(ctx, 'NEVER HAD A CHANCE', t, s.t0 + 1.4, { fill: INK, color: CREAM, y: 1150, size: 52 }); }, { cam: Shots.combine(C([1.0, 1.06]), shake(10, 0.4, 3)) });
  // 22-27 the new math
  add((ctx, t, s) => { okWork(ctx, t, 'smirk', { gesture: 'pointUp' }); label(ctx, 'FLIP THE MATH', t, s.t0 + 0.2, GOLD); }, { in: 'fade' });
  add((ctx, t, s) => { okWork(ctx, t, 'stern'); quote(ctx, 'How many stops till you\'re dead?', t, s.t0, 'OKAFOR'); }, { cam: C([1.0, 1.03]) });
  add((ctx, t, s) => { black(ctx); bigText(ctx, 'NEW RISK', t, s.t0 + 0.05, 440, { color: GOLD, size: 64 }); bigText(ctx, '$100 / TRADE', t, s.t0 + 0.8, 580, { color: CREAM, size: 84, stroke: true }); bigText(ctx, '5 MICROS × 10 PTS × $2', t, s.t0 + 1.9, 760, { color: '#9AA3B8', size: 54 }); bigText(ctx, '= $100', t, s.t0 + 2.9, 880, { color: RED, size: 64 }); }, { in: 'whip' });
  add((ctx, t, s) => { stopsBar(ctx, t, 20, clamp(s.dt / 1.8), { sub: '÷ $100 PER STOP', col: '#E0832F' }); }, { in: 'fade' });
  add((ctx, t, s) => { journal(ctx, [['RISK PER TRADE', '$100', RED], ['MAX TRADES', '2 / DAY', INK], ['DAILY LOSS LIMIT', '-$200', RED], ['SAME RULES 1-10', '', '#2D4A6E']].slice(0, 1 + Math.floor(s.dt / 1.0)), { title: 'MY CHALLENGE RULES', size: 42 }); });
  add((ctx, t, s) => { accountPanel(ctx, t, { show: { target: true, bal: true, floor: true } }); if (s.dt > 1.6) stamp(ctx, 'TARGET = 30 STOPS', t, s.t0 + 1.6, { fill: '#2E7D4F', y: 690, size: 54 }); }, { cam: C([1.0, 1.06, 0, -60]) });
  add((ctx, t, s) => { black(ctx, '#121019'); bigText(ctx, 'NOT DAYS', t, s.t0 + 0.05, 520, { color: '#5A5A70', size: 80 }); if (s.dt > 0.5) { ctx.strokeStyle = RED; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(250, 525); ctx.lineTo(730, 515); ctx.stroke(); } bigText(ctx, 'WEEKS', t, s.t0 + 1.1, 700, { color: CREAM, size: 96, stroke: true }); bigText(ctx, 'MAYBE MONTHS', t, s.t0 + 2.1, 860, { color: GOLD, size: 64 }); }, { in: 'whip' });
  // 29-30 Marco laughs, Okafor answers
  add((ctx, t, s) => { street(ctx, t); P(ctx, 'marco', 360, FLOOR + 170, { s: 1.9, mood: 'laugh' }); P(ctx, 'leo', 760, FLOOR + 170, { s: 1.9, mood: 'neutral', face: -1 }); quote(ctx, '"You\'ll be 40 when you pass."', t, s.t0 + 0.8, 'MARCO'); }, { in: { type: 'dip', dur: 0.4, color: '#000' } });
  add((ctx, t, s) => { okWork(ctx, t, 'smirk'); quote(ctx, s.dt < 1.4 ? 'Good.' : '40 with one beats 22 without.', t, s.t0, 'OKAFOR'); }, { cam: C([1.0, 1.06, 0, 40]) });
  // 31-36 week one
  add((ctx, t, s) => { sweepScreen(ctx, t, { m: SW_WIN, k: lerp(0.4, (SW_WIN.entryI + 3) / SW_WIN.d.length, clamp(s.dt / 3.2)), step: 3, lvLabel: 'MORNING LOW', title: 'MONDAY · 5 MICROS' }); if (s.dt > 3.3) stamp(ctx, 'BRACKET · HANDS OFF', t, s.t0 + 3.3, { fill: '#2D4A6E', y: 470, size: 48 }); }, { in: 'flash' });
  add((ctx, t, s) => { sweepScreen(ctx, t, { m: SW_WIN, k: (SW_WIN.hitI + 1) / SW_WIN.d.length, step: 3, lvLabel: 'MORNING LOW', title: 'MONDAY · 5 MICROS', pnl: 200 }); stamp(ctx, '+$200', t, s.t0 + 0.3, { color: GRN, y: 470, size: 100 }); }, { cam: C([1.0, 1.08, 0, -60]) });
  add((ctx, t, s) => { vwapScreen(ctx, t, { data: D_RANGE, upto: clamp(0.3 + s.dt / 3), title: 'TUESDAY', cross: true, crossMax: 3 }); if (s.dt > 2.4) stamp(ctx, 'RULE 5: NO TRADE', t, s.t0 + 2.4, { fill: '#2D4A6E', y: 470, size: 56 }); }, { in: 'whip' });
  add((ctx, t, s) => { plBars(ctx, WEEK.slice(0, 4), clamp(0.5 + s.dt / 3.5), { title: 'WEEK 1', labels: true }); ['MON', 'TUE', 'WED', 'THU'].forEach((d, i) => G.text(ctx, d, 80 + i * 205 + 102, 1180, { size: 32, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#9AA3B8' })); }, { in: 'fade' });
  add((ctx, t, s) => { if (s.dt < 3.2) { plBars(ctx, WEEK, 1, { title: 'WEEK 1', labels: true }); ['MON', 'TUE', 'WED', 'THU', 'FRI'].forEach((d, i) => G.text(ctx, d, 80 + i * 164 + 82, 1180, { size: 30, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#9AA3B8' })); stamp(ctx, 'DAILY LIMIT', t, s.t0 + 1.6, { fill: RED, y: 1060, size: 56 }); } else { kitchen(ctx, t, { clock: '10:20', day: true }); P(ctx, 'leo', 380, 1130, { s: 1.5, pose: 'sit', mood: 'neutral', look: 0.6, lookY: 0.3 }); table(ctx); laptopClosed(ctx, 700, 1060); stamp(ctx, 'CLOSED', t, s.t0 + 3.3, { fill: INK, color: CREAM, y: 470, size: 80 }); } }, { cam: Shots.combine(C([1.0, 1.05]), shake(6, 1.6, 3)) });
  add((ctx, t, s) => { plBars(ctx, WEEK, 1, { title: 'WEEK 1', labels: true, total: true, totalY: 1120 }); if (s.dt > 1.9) stamp(ctx, 'BETTER THAN NORMAL', t, s.t0 + 1.9, { fill: '#2D4A6E', y: 470, size: 50 }); }, { cam: C([1.0, 1.04]) });
  add((ctx, t, s) => { journal(ctx, [['MON  +$200', 'A', '#1E7A44'], ['TUE  NO TRADE', 'A', '#1E7A44'], ['WED  +$200', 'A', '#1E7A44'], ['THU  +$200', 'A', '#1E7A44'], ['FRI  -$200', 'A', '#1E7A44']].slice(0, 1 + Math.floor(s.dt / 0.6)), { title: 'WEEK 1', size: 44, gap: 100 }); });
  // 38 Mom asks
  add((ctx, t, s) => { kitchen(ctx, t, { clock: '7:10', warm: true }); P(ctx, 'leo', 320, 1130, { s: 1.5, pose: 'sit', mood: 'shock', look: 0.6 }); P(ctx, 'mom', 760, 1130, { s: 1.5, pose: 'sit', mood: 'happy', look: -0.6, face: -1 }); table(ctx, true); quote(ctx, '"How\'s the challenge?"', t, s.t0 + 0.6, 'MOM'); if (s.dt > 2.4) label(ctx, 'FIRST TIME EVER', t, s.t0 + 2.4, GOLD, 520); }, { in: { type: 'dip', dur: 0.5, color: '#000' }, cam: C([1.0, 1.06, 0, 40]) });
  // 39-41 the account page and the hook
  add((ctx, t, s) => { accountPanel(ctx, t, { bal: lerp(50000, 50400, clamp(s.dt / 1.6)), show: { target: true, bal: true } }); }, { in: 'fade' });
  add((ctx, t, s) => { accountPanel(ctx, t, { bal: 50400, floor: 48000, show: { target: true, bal: true, floor: true } }); if (s.dt > 1.4) stamp(ctx, '$2,400 AWAY?', t, s.t0 + 1.4, { color: GOLD, y: 690, size: 70 }); }, { cam: C([1.0, 1.06, 0, -40]) });
  add((ctx, t, s) => { const f = lerp(48000, 48600, clamp((s.dt - 0.3) / 1.0)); accountPanel(ctx, t, { bal: 50400, floor: f, floorGhost: s.dt > 0.3 ? 48000 : undefined, show: { target: true, bal: true, floor: true, readout: s.dt > 1.3 }, q: true }); if (s.dt > 3.6) stamp(ctx, 'HOW?', t, s.t0 + 3.6, { fill: RED, y: 470, size: 110 }); }, { in: 'flash', cam: Shots.combine(C([1.0, 1.1, 0, -40]), shake(10, 1.3, 3)) });

  run(SEQ, 11);
})();
