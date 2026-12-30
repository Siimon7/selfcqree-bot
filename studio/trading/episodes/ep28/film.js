// NOBODY BELIEVED ME - EP 28 "Marco's Day 30" (9:16). One shot per voiceover line, in order.
(function () {
  const N = globalThis.NBM;
  const { G, Shots, clamp, lerp, ease, RED, GRN, GOLD, CREAM, INK, FLOOR, P, kitchen, table, warehouse, forklift, mug, sink,
    stamp, label, quote, dim, black, C, shake, run, bigText, rules, notebook, desk, twoCols, weekBars, creditCard,
    NS_LOSE, noStopScreen, tallyPage, docLetter } = N;
  const SEQ = [];
  const add = (draw, o = {}) => SEQ.push({ draw, in: o.in || 'cut', cam: o.cam || C([1.0, 1.05]) });
  const DIP = (d = 0.4) => ({ type: 'dip', dur: d, color: '#000' });
  const PJ = { baseline: 'middle', fam: 'Permanent Marker', weight: 400 };
  const ORANGE = '#E0832F';

  // small notebook lying on the table
  const padOnTable = (ctx, x = 545, txt = 'DAY 30/30') => { G.rrect(ctx, x - 100, 1000, 200, 60, 6, { fill: '#F4EEE2', lw: 5, seed: 3601 }); G.text(ctx, txt, x, 1031, { ...PJ, size: 26, align: 'center', color: INK }); };
  // our kitchen, Monday 7 a.m.: Leo (left, sitting), Marco (right, sitting), Mom standing behind at the sink
  const kit = (ctx, t, lMood, mMood, o = {}) => {
    kitchen(ctx, t, { clock: '7:02', day: true, warm: true });
    if (o.mom) P(ctx, 'mom', 540, 1180, { s: 1.15, mood: o.mom, look: o.momLook ?? 0.3, gesture: o.momG });
    P(ctx, 'leo', 270, 1130, { s: 1.5, pose: 'sit', mood: lMood, look: o.leoLook ?? 0.5, lookY: o.leoLookY ?? 0, gesture: o.lG });
    P(ctx, 'marco', 790, 1130, { s: 1.5, pose: 'sit', mood: mMood, face: -1, look: o.mLook ?? -0.5, lookY: o.mLookY ?? 0, gesture: o.mG });
    table(ctx); if (o.pad !== false) padOnTable(ctx, o.padX ?? 545); if (o.mug !== false) mug(ctx, 700, 1060, 0.7, t);
    if (o.card) creditCard(ctx, 520, 1180, 0.8, { name: 'MARCO' });
  };
  // the warehouse break: Leo left, Okafor right (gloves, mug), optional Dave in the middle
  const brk = (ctx, t, lMood, oMood, o = {}) => {
    warehouse(ctx, t); dim(ctx, 0.2); forklift(ctx, 900, FLOOR + 40, 0.8, -1);
    P(ctx, 'okafor', o.dave ? 870 : 720, FLOOR + 170, { s: o.dave ? 1.6 : 1.85, mood: oMood, face: -1, gesture: o.oG, look: o.okLook ?? -0.4 });
    if (o.dave) P(ctx, 'dave', o.daveX ?? 545, FLOOR + 170, { s: 1.6, mood: o.dave, gesture: o.dG, look: o.daveLook ?? -0.7, lookY: o.daveLookY ?? 0 });
    P(ctx, 'leoWork', o.dave ? 220 : 270, FLOOR + 170, { s: o.dave ? 1.6 : 1.85, mood: lMood, gesture: o.lG, look: 0.5 });
    if (!o.dave && !o.letter) mug(ctx, 540, FLOOR + 10, 1.0, t);
    if (o.letter) docLetter(ctx, 500, 1000, 0.5, { lines: ['DIAGNOSIS: HEART', 'NO MORE HEAVY WORK', 'RETIRE.'] });
  };
  const q2 = (ctx, t, s, at, a, b, who) => quote(ctx, s.dt < at ? a : b, t, s.dt < at ? s.t0 + 0.1 : s.t0 + at, who);
  const journal = (ctx, t, title, rows, show) => {
    black(ctx, '#2A2118'); notebook(ctx, 520, 790, 0.95, title);
    rows.slice(0, show).forEach(([l, c], i) => G.text(ctx, l, 270, 600 + i * 120, { ...PJ, size: 58, color: c || INK, maxW: 540 }));
  };
  const TALLY = [['DAYS 1-10', 23], ['DAYS 11-20', 6, '#C9771F'], ['DAYS 21-30', 1, '#1E7A44']];
  const WEEK = [40, -20, 0, 40, -20];

  // 0 cold open: "Don't be mad." at midnight
  add((ctx, t, s) => { kitchen(ctx, t, { clock: '12:03' }); dim(ctx, 0.25); P(ctx, 'leo', 540, 1400, { s: 1.5, mood: s.dt > 2.3 ? 'tired' : 'shock', gesture: 'phone' });
    bigText(ctx, '"DON\'T BE MAD."', t, s.t0, 460, { color: GOLD, size: 92, stroke: true }); if (s.dt > 0.9) label(ctx, 'MARCO · 12:03 A.M.', t, s.t0 + 0.9, CREAM, 1230); },
    { cam: Shots.combine(C([1.0, 1.06, 0, 40]), shake(8, 0.1, 3)) });
  // 1 I'm Leo; blew 4 accounts before I learned to write everything down
  add((ctx, t, s) => { warehouse(ctx, t); dim(ctx, 0.25); P(ctx, 'leoWork', 540, FLOOR + 170, { s: 2.0, mood: 'neutral' }); label(ctx, 'LEO · 22 · SHIFT LEAD', t, s.t0 + 0.05, GOLD);
    if (s.dt > 1.6) stamp(ctx, '4 ACCOUNTS BLOWN', t, s.t0 + 1.6, { fill: RED, y: 1150, size: 58 }); }, { in: 'whip', cam: C([1.0, 1.08, 0, 40]) });
  // 2 thirty days ago: a notebook instead of a challenge
  add((ctx, t, s) => { kitchen(ctx, t, { clock: '11:10' }); P(ctx, 'leo', 280, 1240, { s: 1.5, mood: 'smirk', look: 0.6, gesture: 'point' }); P(ctx, 'marco', 790, 1240, { s: 1.5, mood: 'shock', face: -1, look: -0.5 });
    notebook(ctx, 535, 960, 0.24, 'DAY 1 / 30'); label(ctx, s.dt < 1.0 ? '30 DAYS AGO' : 'MARCO · MY BEST FRIEND', t, s.dt < 1.0 ? s.t0 + 0.05 : s.t0 + 1.0, s.dt < 1.0 ? CREAM : GOLD);
    if (s.dt > 2.6) stamp(ctx, 'NOTEBOOK > CHALLENGE', t, s.t0 + 2.6, { fill: '#2E7D4F', y: 1150, size: 54 }); }, { in: DIP(0.4), cam: C([1.0, 1.06, 0, 40]) });
  // 3 Monday 7 a.m., he was at our kitchen table before my shift
  add((ctx, t, s) => { kit(ctx, t, 'neutral', 'sad', { pad: false, mug: false }); label(ctx, 'MONDAY · 7:00 A.M.', t, s.t0 + 0.05, GOLD); }, { in: DIP(0.5), cam: C([1.0, 1.06, 0, 40]) });
  // 4 Mom poured him coffee; he didn't touch it
  add((ctx, t, s) => { kit(ctx, t, 'neutral', 'sad', { pad: false, mom: 'happy', momLook: 0.6, momG: s.dt < 1.6 ? 'point' : null });
    if (s.dt > 1.9) label(ctx, 'UNTOUCHED', t, s.t0 + 1.9, CREAM, 1160); }, { cam: C([1.04, 1.12, 120, 40]) });
  // 5 he put the notebook down: day 30 of 30
  add((ctx, t, s) => { if (s.dt < 1.9) kit(ctx, t, 'neutral', 'stern', { mG: 'point' });
    else { black(ctx, '#2A2118'); notebook(ctx, 520, 800, 1.0, 'DAY 30 / 30'); G.text(ctx, 'MARCO', 520, 1050, { ...PJ, size: 70, align: 'center', color: '#1E3A8A' }); } },
    { cam: C([1.0, 1.08, 0, 40]) });
  // 6 I was sure he'd already bought the challenge
  add((ctx, t, s) => { kit(ctx, t, 'think', 'neutral'); if (s.dt > 0.8) stamp(ctx, 'BOUGHT IT?', t, s.t0 + 0.8, { fill: RED, y: 520, size: 74 }); }, { in: 'whip', cam: C([1.04, 1.12, -100, 40]) });
  // 7 Marco: read it first, then I'll tell you
  add((ctx, t, s) => { kit(ctx, t, 'neutral', 'stern', { mG: 'pointUp' }); q2(ctx, t, s, 1.9, '"Read it first."', '"Then I\'ll tell you."', 'MARCO'); }, { cam: C([1.04, 1.12, 120, 40]) });
  // 8 day one: 9 trades, no stops, -$300
  add((ctx, t, s) => { journal(ctx, t, 'MARCO · DAY 1', [['9 TRADES'], ['NO STOPS', '#B0283A'], ['-$300 (PAPER)', '#B0283A']], s.dt < 2.5 ? 1 : s.dt < 5.4 ? 2 : 3); }, { in: DIP(0.3), cam: C([1.0, 1.05, 0, 20]) });
  // 9 day four: one trade, no stop, -$2,800
  add((ctx, t, s) => { noStopScreen(ctx, t, { m: NS_LOSE, k: clamp(0.25 + s.dt / 3.4), title: 'MARCO · DAY 4 · PAPER' }); }, { in: 'whip', cam: Shots.combine(C([1.0, 1.05]), shake(6, 3.2, 3)) });
  // 10 every ugly day written down, even the why
  add((ctx, t, s) => { kit(ctx, t, 'think', 'sad', { leoLook: 0.5, leoLookY: 0.4 }); if (s.dt < 3.1) label(ctx, 'EVERY UGLY DAY. WRITTEN.', t, s.t0 + 0.05, CREAM);
    else quote(ctx, '"Why: I wanted it to turn."', t, s.t0 + 3.1, 'MARCO · DAY 4'); }, { in: DIP(0.3), cam: C([1.0, 1.08, -60, 40]) });
  // 11 then I saw it: he'd counted something I never told him to count
  add((ctx, t, s) => { kit(ctx, t, s.dt > 1.3 ? 'shock' : 'think', 'smirk'); if (s.dt > 2.0) label(ctx, 'HE COUNTED SOMETHING', t, s.t0 + 2.0, GOLD); }, { cam: Shots.combine(C([1.04, 1.14, -100, 40]), shake(5, 1.4, 2)) });
  // 12 broken rules, every ten days
  add((ctx, t, s) => { kit(ctx, t, 'neutral', 'happy', { mG: 'point' }); stamp(ctx, 'BROKEN RULES', t, s.t0 + 0.05, { fill: RED, y: 470, size: 72 });
    if (s.dt > 1.6) label(ctx, 'COUNTED EVERY 10 DAYS', t, s.t0 + 1.6, CREAM, 620); }, { in: 'whip', cam: C([1.0, 1.08, 60, 40]) });
  // 13 days 1-10: twenty-three
  add((ctx, t, s) => { tallyPage(ctx, t, TALLY, { show: 1, k: clamp(s.dt / 0.9) }); }, { in: 'flash', cam: C([1.0, 1.04]) });
  // 14 days 11-20: six
  add((ctx, t, s) => { tallyPage(ctx, t, TALLY, { show: 2, k: clamp((s.dt - 0.6) / 1.4) }); }, { cam: C([1.02, 1.06]) });
  // 15 days 21-30: one
  add((ctx, t, s) => { if (s.dt < 1.4) tallyPage(ctx, t, TALLY, { show: 3, k: clamp((s.dt - 0.5) / 0.5) });
    else { kit(ctx, t, 'happy', 'smirk', { mG: 'thumbsUp' }); stamp(ctx, 'DAYS 21-30: ONE', t, s.t0 + 1.4, { fill: '#2E7D4F', y: 470, size: 64 }); } }, { cam: C([1.02, 1.08]) });
  // 16 and the money: 30 days on paper, -$140
  add((ctx, t, s) => { journal(ctx, t, '30 DAYS · PAPER', [['THE MONEY:']], 1); if (s.dt > 2.9) G.text(ctx, '-$140', 520, 840, { ...PJ, size: 150, align: 'center', color: '#B0283A' });
    if (s.dt > 3.2) stamp(ctx, 'ABOUT BREAK-EVEN', t, s.t0 + 3.2, { fill: '#2D4A6E', y: 1180, size: 58 }); }, { in: 'whip', cam: C([1.0, 1.05, 0, 20]) });
  // 17 Marco: so I'm basically break-even, that's good, right?
  add((ctx, t, s) => { kit(ctx, t, 'neutral', 'happy', { mG: 'shrug' }); q2(ctx, t, s, 2.8, '"So I\'m basically break-even."', '"That\'s good, right?"', 'MARCO'); }, { in: DIP(0.3), cam: C([1.04, 1.12, 120, 40]) });
  // 18 Okafor's kind of question: break-even where?
  add((ctx, t, s) => { kit(ctx, t, 'stern', 'neutral', { lG: 'pointUp' }); if (s.dt < 1.9) label(ctx, 'OKAFOR\'S KIND OF QUESTION', t, s.t0 + 0.05, GOLD);
    else quote(ctx, '"Break-even where?"', t, s.t0 + 1.9, 'LEO'); }, { cam: C([1.04, 1.12, -100, 40]) });
  // 19 on paper every fill is perfect; no slippage; no fear
  add((ctx, t, s) => { twoCols(ctx, t, { title: 'PAPER vs REAL MONEY', left: ['PAPER', ['PERFECT FILLS', 'NO SLIPPAGE', 'NO FEAR']], right: ['REAL', ['?', '?', '?']],
    show: s.dt < 1.9 ? 1 : s.dt < 2.9 ? 2 : 3 }); }, { in: 'whip', cam: C([1.0, 1.04]) });
  // 20 my first live week, my finger froze on a $20 trade
  add((ctx, t, s) => { desk(ctx, t, s.dt > 1.5 ? 'shock' : 'think', null, { big: '$20 RISK', bigCol: GOLD, sub: 'CLICK?', glow: 'rgba(242,184,75,0.25)' }, '9:31');
    label(ctx, 'MY FIRST LIVE WEEK', t, s.t0 + 0.05, GOLD); if (s.dt > 1.9) stamp(ctx, 'FROZE', t, s.t0 + 1.9, { fill: '#2D4A6E', y: 520, size: 80 }); },
    { in: DIP(0.3), cam: Shots.combine(C([1.0, 1.08, -40, 40]), shake(5, 1.9, 2)) });
  // 21 real money usually makes those numbers worse; not always; usually
  add((ctx, t, s) => { twoCols(ctx, t, { title: 'PAPER vs REAL MONEY', left: ['PAPER', ['PERFECT FILLS', 'NO SLIPPAGE', 'NO FEAR']], right: ['REAL', ['SLIPPAGE', 'HESITATION', 'FEAR']],
    show: s.dt < 0.6 ? 3 : s.dt < 1.0 ? 4 : s.dt < 1.4 ? 5 : 6 }); if (s.dt > 1.8) stamp(ctx, 'USUALLY WORSE', t, s.t0 + 1.8, { fill: RED, y: 1060, size: 64 });
    if (s.dt > 2.9) label(ctx, 'NOT ALWAYS. USUALLY.', t, s.t0 + 2.9, CREAM, 1190); }, { cam: C([1.02, 1.06]) });
  // 22 he nodded; then he said the thing he was scared to say
  add((ctx, t, s) => { kit(ctx, t, 'neutral', s.dt > 1.1 ? 'sad' : 'neutral', { mLookY: 0.3 }); if (s.dt > 1.2) label(ctx, 'THE THING HE WAS SCARED TO SAY', t, s.t0 + 1.2, CREAM); }, { in: DIP(0.4), cam: C([1.04, 1.12, 120, 40]) });
  // 23 I'm not buying a challenge. Not this year.
  add((ctx, t, s) => { kit(ctx, t, 'shock', 'stern'); q2(ctx, t, s, 1.7, '"I\'m not buying a challenge."', '"Not this year."', 'MARCO');
    if (s.dt > 1.9) stamp(ctx, 'NOT THIS YEAR', t, s.t0 + 1.9, { fill: '#2D4A6E', y: 1180, size: 66 }); }, { in: 'whip', cam: Shots.combine(C([1.06, 1.14, 140, 40]), shake(6, 0.6, 2)) });
  // 24 my rent is still on my credit card; that's not money I can lose
  add((ctx, t, s) => { kit(ctx, t, 'neutral', 'sad', { pad: false, card: true, mLookY: 0.3 }); q2(ctx, t, s, 2.1, '"My rent is still on my credit card."', '"That\'s not money I can lose."', 'MARCO'); }, { cam: C([1.02, 1.1, 60, 60]) });
  // 25 first I pay off the card; then I save money I can lose and still sleep
  add((ctx, t, s) => { rules(ctx, t, { title: 'MARCO\'S PLAN', lines: ['1. PAY OFF THE CARD', '2. SAVE MONEY I CAN LOSE', '   (and still sleep)'], show: s.dt < 2.0 ? 1 : 3, write: s.dt < 2.0 ? clamp(s.dt / 1.2) : clamp((s.dt - 2.0) / 1.8) }); },
    { in: 'whip', cam: C([1.0, 1.05, 0, 20]) });
  // 26 and I keep the notebook: paper, every morning
  add((ctx, t, s) => { kit(ctx, t, 'happy', 'smirk', { pad: false, mG: 'pointUp' }); notebook(ctx, 600, 1010, 0.2, 'DAY 31');
    if (s.dt > 1.4) label(ctx, 'PAPER · EVERY MORNING', t, s.t0 + 1.4, GOLD); }, { cam: C([1.02, 1.1, 100, 40]) });
  // 27 that was the "don't be mad": he thought I wanted him to buy it
  add((ctx, t, s) => { kit(ctx, t, 'happy', 'sad'); label(ctx, '"DON\'T BE MAD" = THIS', t, s.t0 + 0.4, GOLD); }, { in: DIP(0.3), cam: C([1.0, 1.08, 0, 40]) });
  // 28 Leo: that's the first trade you planned all month
  add((ctx, t, s) => { kit(ctx, t, 'smirk', 'shock', { lG: 'point' }); quote(ctx, '"That\'s the first trade you planned all month."', t, s.t0 + 0.3, 'LEO');
    if (s.dt > 2.2) stamp(ctx, 'PLANNED', t, s.t0 + 2.2, { fill: '#2E7D4F', y: 1180, size: 76 }); }, { cam: C([1.04, 1.12, -100, 40]) });
  // 29 he laughed; then he finally drank the coffee
  add((ctx, t, s) => { kit(ctx, t, 'laugh', 'laugh', { mom: 'happy', momLook: 0.6 }); if (s.dt > 1.2) label(ctx, 'FINALLY: THE COFFEE', t, s.t0 + 1.2, CREAM); }, { cam: C([1.0, 1.06, 0, 40]) });
  // 30 at break I told Okafor, the old forklift driver
  add((ctx, t, s) => { brk(ctx, t, 'happy', 'neutral'); label(ctx, s.dt < 0.8 ? 'BREAK' : 'OKAFOR · THE OLD FORKLIFT DRIVER', t, s.dt < 0.8 ? s.t0 + 0.05 : s.t0 + 0.8, GOLD); }, { in: DIP(0.5), cam: C([1.0, 1.06, 40, 40]) });
  // 31 Okafor: what did the notebook teach him that you couldn't?
  add((ctx, t, s) => { brk(ctx, t, 'think', 'stern', { oG: 'pointUp' }); quote(ctx, '"What did the notebook teach him that you couldn\'t?"', t, s.t0 + 0.4, 'OKAFOR'); }, { cam: C([1.04, 1.12, 120, 40]) });
  // 32 Leo: the first numbers that matter aren't dollars
  add((ctx, t, s) => { brk(ctx, t, 'neutral', 'neutral', { lG: 'pointUp' }); quote(ctx, '"The first numbers that matter aren\'t dollars."', t, s.t0 + 0.2, 'LEO'); }, { cam: C([1.04, 1.12, -100, 40]) });
  // 33 Okafor: then who's next?
  add((ctx, t, s) => { brk(ctx, t, 'think', 'smirk'); quote(ctx, '"Then who\'s next?"', t, s.t0 + 0.7, 'OKAFOR'); }, { cam: C([1.08, 1.16, 140, 40]) });
  // 34 right then Dave walked over; his brother lost his house trading
  add((ctx, t, s) => { const w = ease.inOutQuad(clamp(s.dt / 1.2)); brk(ctx, t, 'shock', 'neutral', { dave: 'sad', daveX: lerp(1150, 530, w) });
    if (s.dt > 1.3) label(ctx, 'DAVE', t, s.t0 + 1.3, ORANGE); if (s.dt > 2.3) stamp(ctx, 'BROTHER LOST HIS HOUSE', t, s.t0 + 2.3, { fill: '#2D4A6E', y: 1180, size: 52 }); }, { in: 'whip', cam: C([1.0, 1.06, 40, 40]) });
  // 35 he looked at the floor: you got one of those notebooks?
  add((ctx, t, s) => { brk(ctx, t, 'shock', 'smirk', { dave: 'sad', daveLookY: 0.5 }); if (s.dt > 1.2) quote(ctx, '"You got one of those notebooks?"', t, s.t0 + 1.2, 'DAVE'); }, { cam: C([1.06, 1.14, 40, 40]) });
  // 36 I had a spare; I always carry a spare now
  add((ctx, t, s) => { brk(ctx, t, 'happy', 'happy', { dave: s.dt > 0.8 ? 'happy' : 'sad', lG: 'point' }); notebook(ctx, lerp(330, 390, clamp(s.dt / 0.8)), 1010, 0.2, 'DAY 1 / 30');
    if (s.dt > 1.3) label(ctx, 'I ALWAYS CARRY A SPARE', t, s.t0 + 1.3, GOLD); }, { cam: C([1.02, 1.1, -40, 40]) });
  // 37 my week: 1 micro, $20 stop; +40; all grade A
  add((ctx, t, s) => { weekBars(ctx, t, WEEK, clamp(0.2 + s.dt / 3.2), { total: true, max: 40, base: 790, dayY: 1050, totalY: 1120, title: 'MY WEEK · 1 MICRO · $20 STOP' });
    if (s.dt > 4.8) label(ctx, 'ALL GRADE A', t, s.t0 + 4.8, CREAM, 1260); }, { in: DIP(0.4), cam: C([1.0, 1.05]) });
  // 38 Okafor took off his gloves, put a letter on the table: from his doctor
  add((ctx, t, s) => { brk(ctx, t, s.dt > 3.9 ? 'shock' : 'neutral', 'sad', { letter: s.dt > 2.2, okLook: 0.2 }); if (s.dt > 3.9) label(ctx, 'FROM HIS DOCTOR', t, s.t0 + 3.9, RED); },
    { in: DIP(0.5), cam: C([1.0, 1.1, 0, 60]) });
  // 39 hook: Friday is my last shift
  add((ctx, t, s) => { brk(ctx, t, 'shock', 'sad', { letter: true, okLook: -0.6 }); if (s.dt > 1.1) quote(ctx, '"Friday is my last shift."', t, s.t0 + 1.1, 'OKAFOR');
    if (s.dt > 2.3) stamp(ctx, 'LAST SHIFT: FRIDAY', t, s.t0 + 2.3, { fill: RED, y: 1250, size: 66 }); }, { in: 'flash', cam: Shots.combine(C([1.04, 1.18, 120, 60]), shake(8, 2.3, 4)) });

  run(SEQ, 28, { next: 'Why is Friday Okafor\'s last shift?' });
})();
