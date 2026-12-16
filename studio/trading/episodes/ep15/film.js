// NOBODY BELIEVED ME - EP 15 "Passed" (9:16). One shot per voiceover line, in order.
(function () {
  const N = globalThis.NBM;
  const { G, Shots, clamp, lerp, ease, RED, GRN, GOLD, CREAM, INK, FLOOR, P, kitchen, table, laptop, warehouse, forklift, chat,
    stamp, label, quote, dim, black, C, shake, run, bigText, sweepScreen, SW_WIN, rules, vending, laptopClosed,
    accountPanel, trailChart, weekBars, envelope, letter } = N;
  const SEQ = [];
  const add = (draw, o = {}) => SEQ.push({ draw, in: o.in || 'cut', cam: o.cam || C([1.0, 1.05]) });

  const PJ = { baseline: 'middle', fam: 'Permanent Marker', weight: 400 };
  const journal = (ctx, rows, o = {}) => {
    black(ctx, '#2A2118'); N.notebook(ctx, 520, 820, 1.05, o.title || 'JOURNAL');
    rows.forEach(([l, r, c, lc], i) => { const yy = (o.top || 600) + i * (o.gap || 110); G.text(ctx, l, 260, yy, { ...PJ, size: o.size || 46, color: lc || INK, maxW: r ? 400 : 560 }); if (r) G.text(ctx, r, 790, yy, { ...PJ, size: o.size || 46, align: 'right', color: c }); });
  };
  // Leo at the laptop at home (after the night shift)
  const desk = (ctx, t, mood, lap = {}, o = {}) => {
    kitchen(ctx, t, { clock: o.clock || '9:30', day: true });
    P(ctx, 'leo', 380, 1130, { s: 1.5, pose: 'sit', mood, look: o.look ?? 0.6, lookY: 0.3, sweat: o.sweat || 0, gesture: o.gesture });
    table(ctx); if (o.closed) laptopClosed(ctx, 760, 1060); else laptop(ctx, t, 760, 1060, { glow: 'rgba(90,140,255,0.22)', ...lap });
  };
  // warehouse two-shot: Okafor (right) and Leo (left)
  const shop = (ctx, t, okMood, leoMood, o = {}) => {
    warehouse(ctx, t); dim(ctx, 0.2);
    if (o.lift) forklift(ctx, 860, FLOOR + 40, 0.8, -1);
    P(ctx, 'okafor', 700, FLOOR + 170, { s: 1.9, mood: okMood, face: -1, gesture: o.okGesture });
    P(ctx, 'leoWork', 290, FLOOR + 170, { s: 1.9, mood: leoMood, gesture: o.leoGesture });
  };
  const okQ = (txt, mood = 'neutral', o = {}) => (ctx, t, s) => { shop(ctx, t, mood, o.leo || 'neutral', o); quote(ctx, typeof txt === 'function' ? txt(s) : txt, t, s.t0 + (o.qd || 0.1), 'OKAFOR'); };
  const home = (ctx, t, leoMood, momMood, o = {}) => {
    kitchen(ctx, t, { clock: o.clock || '3:40', day: !o.night, warm: true });
    P(ctx, 'mom', 700, 1130, { s: 1.5, pose: 'sit', mood: momMood, face: -1, look: -0.4 });
    P(ctx, 'leo', 300, FLOOR + 120, { s: 1.5, mood: leoMood, look: 0.4, gesture: o.gesture });
    table(ctx, !!o.plates);
  };
  const WK = (lab, bal, floor = 48600) => ({ lab, bal, floor });
  const WKS_A = [WK('W2', 50000), WK('W3', 49400), WK('W4', 49600), WK('W5', 49800), WK('W6', 49880), WK('W7', 50000)];
  const WKS_B = [WK('W7', 50000), WK('W8', 50240), WK('W9', 50060), WK('W10', 50420), WK('W11', 50720, 48720)];
  const W12 = [600, -300, 800, 400, 500];
  const LET1 = ['Leo,', 'If you are reading this,', 'you passed. Good.', ['Now forget it.', '#B0283A']];
  const LET2 = ['The market doesn\'t', 'know you passed.', 'Tomorrow: same trader.', 'Same rules.'];

  // 0 cold open: the number
  add((ctx, t, s) => { black(ctx); bigText(ctx, '$53,000', t, s.t0 + 0.05, 640, { color: GRN, size: 150, stroke: true }); if (s.dt > 1.6) bigText(ctx, 'FOR FOUR MONTHS', t, s.t0 + 1.6, 820, { color: CREAM, size: 60, stroke: true }); }, { cam: Shots.combine(C([1.0, 1.1]), shake(10, 0.1, 3)) });
  // 1 still below the start
  add((ctx, t, s) => { accountPanel(ctx, t, { bal: 49880, floor: 48600, show: { target: true, bal: true, floor: true, readout: true } }); if (s.dt > 2.2) stamp(ctx, '-$120 FROM START', t, s.t0 + 2.2, { fill: RED, y: 640, size: 50 }); }, { in: 'whip' });
  // 2 the sealed envelope in the drawer
  add((ctx, t, s) => { kitchen(ctx, t, { clock: '3:12' }); table(ctx); envelope(ctx, 520, 1000, 0.42, { glow: 0.4 }); label(ctx, 'IN MY DRAWER · SEALED', t, s.t0 + 0.4, GOLD); }, { in: { type: 'dip', dur: 0.4, color: '#000' }, cam: C([1.0, 1.1, 0, 80]) });
  // 3 rule thirteen checklist
  add((ctx, t, s) => { journal(ctx, [['EVERY MORNING:', '', ''], ['SLEPT?', '✓', '#2E7D4F'], ['ATE?', '✓', '#2E7D4F'], ['HEAD HERE?', '✓', '#2E7D4F']].slice(0, 1 + Math.floor(s.dt / 1.0)), { title: 'RULE 13', size: 50, top: 580, gap: 120 }); }, { in: 'flash' });
  // 4 the same rules
  add((ctx, t, s) => { rules(ctx, t, { lines: ['8. ONE MODEL', '2. MAX 2 TRADES A DAY', '1. STOP ON EVERY TRADE'], show: 1 + Math.min(2, Math.floor(s.dt / 1.4)), write: clamp((s.dt % 1.4) / 0.8) }); }, { in: 'fade' });
  // 5 back to zero
  add((ctx, t, s) => { trailChart(ctx, t, WKS_A, clamp(0.5 + s.dt / 3), { title: 'WEEKLY CLOSES', balLab: true, floorLab: false, lo: 48300, hi: 50500, ticks: [48600, 49000, 50000] }); if (s.dt > 3.0) stamp(ctx, 'BACK TO ZERO', t, s.t0 + 3.0, { fill: '#2D4A6E', y: 1100, size: 60 }); }, { cam: C([1.0, 1.06, -30, 0]) });
  // 6 Marco
  add((ctx, t, s) => { chat(ctx, t, 'MARCO', [{ from: 'them', text: 'congrats' }, { from: 'them', text: 'you made $0' }, { from: 'them', clown: true }], 1 + Math.floor(s.dt / 0.8)); }, { in: 'whip' });
  // 7 zero with rules
  add((ctx, t, s) => { black(ctx, '#121019'); bigText(ctx, '$0 WITH RULES', t, s.t0 + 0.05, 560, { color: GRN, size: 72, stroke: true }); bigText(ctx, 'IS NOT', t, s.t0 + 1.0, 700, { color: CREAM, size: 60 }); bigText(ctx, '$0 WITHOUT', t, s.t0 + 1.6, 840, { color: RED, size: 72, stroke: true }); });
  // 8 rule eleven: three micros
  add((ctx, t, s) => { journal(ctx, [['ROOM', '$1,400', INK], ['÷ 20', '$70', INK], ['3 MICROS x 10 PTS', '', ''], ['x $2 =', '$60 / STOP', '#B0283A']].slice(0, 1 + Math.floor(s.dt / 1.2)), { title: 'RULE 11', size: 46, top: 600, gap: 120 }); }, { in: 'flash' });
  // 9 weeks eight and nine
  add((ctx, t, s) => { weekBars(ctx, t, [240, -180], s.dt < 1.6 ? 0.5 : 1, { title: '3 MICROS', max: 300, days: ['WEEK 8', 'WEEK 9'] }); }, { in: 'fade' });
  // 10 just a row
  add((ctx, t, s) => { journal(ctx, [['WEEK 8', '+$240', '#1E7A44'], ['WEEK 9', '-$180', '#B0283A'], ['RULES BROKEN', '0', '#1E3A8A']], { title: 'JOURNAL', size: 50, top: 620, gap: 130 }); if (s.dt > 1.6) stamp(ctx, 'JUST A ROW', t, s.t0 + 1.6, { fill: '#2D4A6E', y: 1080, size: 64 }); });
  // 11 new high
  add((ctx, t, s) => { trailChart(ctx, t, WKS_B, clamp(0.4 + s.dt / 2.5), { title: 'WEEKLY CLOSES', balLab: true, floorLab: false, lo: 48300, hi: 51000, ticks: [48600, 50000, 50600] }); if (s.dt > 2.6) stamp(ctx, 'NEW HIGH', t, s.t0 + 2.6, { fill: '#2E7D4F', y: 1100, size: 64 }); }, { in: 'whip', cam: C([1.0, 1.06, -30, 0]) });
  // 12 the line follows, five micros
  add((ctx, t, s) => { accountPanel(ctx, t, { bal: 50720, floor: 48720, show: { target: true, bal: true, floor: true, readout: true } }); if (s.dt > 2.6) stamp(ctx, '5 MICROS · $100 / STOP', t, s.t0 + 2.6, { fill: '#2D4A6E', y: 640, size: 46 }); }, { in: 'fade' });
  // 13 Okafor back at work
  add((ctx, t, s) => { shop(ctx, t, 'happy', 'happy', { lift: true }); label(ctx, 'BACK AT WORK · LIGHT DUTY', t, s.t0 + 0.3, GOLD); }, { in: { type: 'dip', dur: 0.4, color: '#000' }, cam: C([1.0, 1.06, 0, 40]) });
  // 14-16 how far
  add(okQ('"How far are you?"', 'neutral'), { cam: C([1.04, 1.1, 120, 40]) });
  add((ctx, t, s) => { shop(ctx, t, 'neutral', 'neutral'); quote(ctx, '"$2,280."', t, s.t0 + 0.05, 'LEO'); }, { cam: C([1.04, 1.1, -120, 40]) });
  add(okQ((s) => (s.dt < 1.6 ? '"In dollars, that\'s a wish."' : '"How many trades?"'), 'stern', { okGesture: 'pointUp' }), { cam: C([1.0, 1.08, 120, 40]) });
  // 17 the math
  add((ctx, t, s) => { black(ctx, '#0E1118'); bigText(ctx, '$2,280 ÷ $200', t, s.t0 + 0.05, 480, { color: CREAM, size: 76, stroke: true }); bigText(ctx, '≈ 12 WINNERS', t, s.t0 + 1.4, 640, { color: GRN, size: 84, stroke: true }); bigText(ctx, '+ EVERY LOSER', t, s.t0 + 2.6, 800, { color: RED, size: 70, stroke: true }); bigText(ctx, 'IN BETWEEN', t, s.t0 + 2.9, 900, { color: RED, size: 56 }); }, { in: 'whip' });
  // 18-19 consistency
  add((ctx, t, s) => { black(ctx, '#14110E'); bigText(ctx, 'THE FINE PRINT', t, s.t0 + 0.05, 500, { color: '#9AA3B8', size: 60 }); if (s.dt > 1.5) stamp(ctx, 'CONSISTENCY', t, s.t0 + 1.5, { fill: '#B0782A', y: 720, size: 80 }); }, { in: 'flash' });
  add((ctx, t, s) => { black(ctx, '#0E1118'); bigText(ctx, 'BEST DAY', t, s.t0 + 0.05, 440, { color: GOLD, size: 76, stroke: true }); bigText(ctx, 'MAX HALF OF', t, s.t0 + 0.8, 580, { color: CREAM, size: 66, stroke: true }); bigText(ctx, 'TOTAL PROFIT', t, s.t0 + 1.1, 680, { color: CREAM, size: 66, stroke: true }); if (s.dt > 2.9) bigText(ctx, 'ONE LUCKY DAY CAN\'T PASS YOU', t, s.t0 + 2.9, 860, { color: RED, size: 44 }); if (s.dt > 2.9) label(ctx, 'MY CHALLENGE · EVERY FIRM DIFFERS', t, s.t0 + 2.9, '#9AA3B8', 1040); });
  // 20 slow was the shortcut
  add((ctx, t, s) => { black(ctx, '#121019'); bigText(ctx, 'SLOW', t, s.t0 + 0.05, 600, { color: GRN, size: 130, stroke: true }); bigText(ctx, 'WAS THE SHORTCUT', t, s.t0 + 0.7, 780, { color: CREAM, size: 64, stroke: true }); }, { in: 'whip', cam: C([1.0, 1.1]) });
  // 21 weeks twelve to sixteen
  add((ctx, t, s) => { weekBars(ctx, t, W12, clamp(0.2 + Math.floor(s.dt / 1.3) * 0.2), { title: '5 MICROS', max: 900, days: ['W12', 'W13', 'W14', 'W15', 'W16'] }); if (s.dt > 6.6) G.text(ctx, '5 WEEKS +$2,000', 490, 1090, { baseline: 'middle', fam: 'Bungee', weight: 400, size: 60, align: 'center', color: GRN, stroke: INK, strokeW: 8 }); }, { in: 'fade' });
  // 22 no hero days
  add((ctx, t, s) => { black(ctx, '#0E1118'); bigText(ctx, 'BEST DAY: $400', t, s.t0 + 0.05, 560, { color: GOLD, size: 80, stroke: true }); if (s.dt > 1.8) stamp(ctx, 'NO HERO DAYS', t, s.t0 + 1.8, { fill: '#2D4A6E', y: 760, size: 70 }); });
  // 23 week seventeen: $280 left
  add((ctx, t, s) => { accountPanel(ctx, t, { bal: 52720, floor: 50720, show: { target: true, bal: true, floor: true, readout: true }, title: 'CHALLENGE #5 · WEEK 17' }); }, { in: 'whip', cam: C([1.0, 1.08, 0, -60]) });
  // 24 Tuesday sweep and reclaim
  add((ctx, t, s) => { const k = lerp(0.55, 1, clamp(s.dt / 2.6)); sweepScreen(ctx, t, { m: SW_WIN, k, step: 3, title: 'TUESDAY', titleCol: GOLD, pnl: k >= 1 ? 200 : undefined }); if (s.dt > 2.9) stamp(ctx, '$80 LEFT', t, s.t0 + 2.9, { fill: '#2D4A6E', y: 470, size: 70 }); }, { in: 'flash' });
  // 25 the itch for a third trade
  add((ctx, t, s) => { desk(ctx, t, 'tired', { big: '$80', bigCol: GOLD, sub: 'LEFT' }, { clock: '10:40', sweat: 0.5, gesture: 'point' }); if (s.dt > 0.8) stamp(ctx, 'TRADE 3?', t, s.t0 + 0.8, { fill: RED, y: 470, size: 70 }); }, { cam: Shots.combine(C([1.0, 1.1, 80, 40]), shake(6, 0.8, 2)) });
  // 26 rule two, laptop closed
  add((ctx, t, s) => { if (s.dt < 2.2) rules(ctx, t, { lines: ['2. MAX 2 TRADES A DAY'], circle: clamp(s.dt / 1.0), circleRow: 0 }); else { desk(ctx, t, 'neutral', {}, { clock: '11:30', closed: true }); stamp(ctx, 'CLOSED', t, s.t0 + 2.4, { fill: '#2D4A6E', y: 480, size: 70 }); } }, { in: 'fade' });
  // 27 Wednesday, hands off
  add((ctx, t, s) => { const k = lerp(0.5, 0.78, clamp(s.dt / 3.5)); sweepScreen(ctx, t, { m: SW_WIN, k, step: 3, title: 'WEDNESDAY', titleCol: GOLD }); if (s.dt > 2.6) stamp(ctx, 'HANDS OFF', t, s.t0 + 2.6, { color: CREAM, y: 470, size: 60 }); }, { in: { type: 'dip', dur: 0.3, color: '#000' } });
  // 28 target
  add((ctx, t, s) => { sweepScreen(ctx, t, { m: SW_WIN, k: lerp(0.78, 1, clamp(s.dt / 0.8)), step: 3, title: 'TARGET', titleCol: GRN, pnl: s.dt > 0.8 ? 200 : undefined }); if (s.dt > 1.0) stamp(ctx, '$53,120', t, s.t0 + 1.0, { fill: '#2E7D4F', y: 470, size: 80 }); }, { cam: Shots.combine(C([1.0, 1.06]), shake(8, 0.9, 3)) });
  // 29 passed
  add((ctx, t, s) => { accountPanel(ctx, t, { bal: 53120, floor: 51120, show: { target: true, bal: true }, title: 'CHALLENGE #5 · PRACTICE' }); stamp(ctx, 'PASSED', t, s.t0 + 0.2, { fill: '#2E7D4F', y: 720, size: 120 }); }, { in: 'flash', cam: C([1.0, 1.1]) });
  // 30 no party, sleep
  add((ctx, t, s) => { kitchen(ctx, t, { clock: '10:05', day: true }); P(ctx, 'leo', 380, 1130, { s: 1.5, pose: 'sit', mood: s.dt < 2.0 ? 'neutral' : 'sleep', look: 0.6, lookY: 0.3 }); table(ctx); laptopClosed(ctx, 760, 1060); label(ctx, 'NO PARTY', t, s.t0 + 0.2, CREAM); }, { in: { type: 'dip', dur: 0.5, color: '#000' }, cam: C([1.0, 1.08, 40, 40]) });
  // 31-34 Mom
  add((ctx, t, s) => { home(ctx, t, 'happy', 'neutral'); quote(ctx, '"I passed."', t, s.t0 + 1.8, 'LEO'); }, { in: { type: 'dip', dur: 0.5, color: '#000' }, cam: C([1.0, 1.06, 0, 40]) });
  add((ctx, t, s) => { home(ctx, t, 'neutral', 'sad'); quote(ctx, '"Does that mean money?"', t, s.t0 + 0.05, 'MOM'); }, { cam: C([1.04, 1.1, 120, 40]) });
  add((ctx, t, s) => { black(ctx, '#0E1118'); bigText(ctx, 'NOT YET', t, s.t0 + 0.05, 460, { color: GOLD, size: 100, stroke: true }); bigText(ctx, 'PASSED IS NOT PAYOUT', t, s.t0 + 0.9, 620, { color: CREAM, size: 64, stroke: true }); bigText(ctx, 'FUNDED ACCOUNT', t, s.t0 + 1.6, 800, { color: '#9AA3B8', size: 58 }); bigText(ctx, 'NEW RULES · STRICTER', t, s.t0 + 2.4, 900, { color: RED, size: 58, stroke: true }); }, { in: 'whip' });
  add((ctx, t, s) => { home(ctx, t, 'happy', 'happy', { plates: true }); quote(ctx, s.dt < 0.9 ? '*nods*' : '"Then eat first."', t, s.t0 + 0.05, 'MOM'); }, { cam: C([1.0, 1.06, 0, 40]) });
  // 35 the envelope at work
  add((ctx, t, s) => { shop(ctx, t, s.dt < 1.6 ? 'neutral' : 'happy', 'neutral'); envelope(ctx, 400, 1020, 0.22, { rot: 0.1 }); label(ctx, 'NIGHT SHIFT', t, s.t0 + 0.1, CREAM); if (s.dt > 1.8) stamp(ctx, '*NOD*', t, s.t0 + 1.8, { color: GOLD, y: 520, x: 700, size: 50 }); }, { in: { type: 'dip', dur: 0.5, color: '#000' }, cam: C([1.0, 1.06, 0, 40]) });
  // 36 break room
  add((ctx, t, s) => { warehouse(ctx, t); dim(ctx, 0.45); vending(ctx, t, 820, FLOOR, 0.8); envelope(ctx, 440, 860, 0.9, { glow: 0.7, rot: 0.02 }); label(ctx, 'BREAK ROOM', t, s.t0 + 0.05, GOLD); }, { in: 'flash', cam: C([1.0, 1.1]) });
  // 37-40 the letter
  add((ctx, t, s) => { letter(ctx, t, LET1, clamp(s.dt / 4.2), { title: 'Friday', size: 56, gap: 140, top: -330 }); }, { in: 'fade', cam: C([1.0, 1.04, 0, 30]) });
  add((ctx, t, s) => { letter(ctx, t, LET2, clamp(s.dt / 3.8), { title: 'Friday', size: 56, gap: 140, top: -330 }); }, { cam: C([1.0, 1.04, 0, 30]) });
  add((ctx, t, s) => { letter(ctx, t, [['My $2,000,000', '#B0283A'], ['afternoon came', '#B0283A'], ['the morning after', '#B0283A'], ['my best month.', '#B0283A']], clamp(s.dt / 3.0), { title: 'Friday', size: 56, gap: 140, top: -330 }); }, { cam: Shots.combine(C([1.04, 1.1, 0, 30]), shake(6, 2.8, 2)) });
  add((ctx, t, s) => { letter(ctx, t, ['P.S.', 'There is a', 'second envelope.', ['Your mother has it.', '#B0283A']], clamp(s.dt / 2.8), { title: 'Friday', sign: '- O.', size: 56, gap: 140, top: -330 }); }, { in: 'flash', cam: C([1.0, 1.08, 0, 30]) });
  // 41 hook: Mom and the second envelope
  add((ctx, t, s) => { kitchen(ctx, t, { clock: '4:10' }); P(ctx, 'mom', 640, 1130, { s: 1.5, pose: 'sit', mood: 'neutral', face: -1, look: -0.2 }); table(ctx); envelope(ctx, 380, 1010, 0.3, { name: 'LEO · #2', rot: -0.08 }); dim(ctx, 0.25); if (s.dt > 1.4) stamp(ctx, 'ENVELOPE #2?', t, s.t0 + 1.4, { fill: RED, y: 500, size: 70 }); }, { in: 'flash', cam: Shots.combine(C([1.0, 1.14, -60, 60]), shake(12, 1.4, 4)) });

  run(SEQ, 15);
})();
