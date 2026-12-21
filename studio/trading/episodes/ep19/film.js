// NOBODY BELIEVED ME - EP 19 "One Trade Proves Nothing" (9:16). One shot per voiceover line, in order.
(function () {
  const N = globalThis.NBM;
  const { G, Shots, clamp, RED, GRN, GOLD, CREAM, INK, FLOOR, P, kitchen, table, warehouse, forklift, chat, hall, mug,
    stamp, label, quote, dim, black, C, shake, run, bigText, rules, notebook, plBars, weekBars, coinBoard, grid4, ledger,
    NS_WIN, NS_LOSE, noStopScreen } = N;
  const SEQ = [];
  const add = (draw, o = {}) => SEQ.push({ draw, in: o.in || 'cut', cam: o.cam || C([1.0, 1.05]) });
  const DIP = (d = 0.4) => ({ type: 'dip', dur: d, color: '#000' });

  const PJ = { baseline: 'middle', fam: 'Permanent Marker', weight: 400 };
  const journal = (ctx, rows, o = {}) => {
    black(ctx, '#2A2118'); notebook(ctx, 520, 750, 0.95, o.title || 'JOURNAL');
    rows.forEach(([l, r, c, lc], i) => { const yy = (o.top || 600) - 60 + i * (o.gap || 100); G.text(ctx, l, 260, yy, { ...PJ, size: o.size || 46, color: lc || INK, maxW: r ? 400 : 560 }); if (r) G.text(ctx, r, 790, yy, { ...PJ, size: o.size || 46, align: 'right', color: c, maxW: 420 }); });
  };
  // warehouse break: Okafor (right, light duty, coffee) and Leo (left)
  const brk = (ctx, t, oMood, leoMood, o = {}) => {
    warehouse(ctx, t); dim(ctx, 0.2); forklift(ctx, 880, FLOOR + 40, 0.8, -1);
    P(ctx, 'okafor', 700, FLOOR + 170, { s: 1.9, mood: oMood, face: -1, gesture: o.oGesture });
    P(ctx, 'leoWork', 290, FLOOR + 170, { s: 1.9, mood: leoMood, gesture: o.lGesture });
    mug(ctx, 560, FLOOR + 10, 1.0, t);
  };
  // Marco's kitchen: Marco sitting right with the notebook, Leo standing left
  const marcoHome = (ctx, t, mMood, lMood, o = {}) => {
    kitchen(ctx, t, { clock: '7:40', day: true });
    P(ctx, 'leoWork', 260, FLOOR + 120, { s: 1.5, mood: lMood, gesture: o.lGesture, look: 0.4 });
    P(ctx, 'marco', 720, 1130, { s: 1.5, pose: 'sit', mood: mMood, face: -1, gesture: o.mGesture, look: -0.4 });
    table(ctx);
    G.rrect(ctx, 470, 1000, 190, 60, 6, { fill: '#F4EEE2', lw: 5, seed: 2950 }); G.text(ctx, 'DAY 4/30', 565, 1031, { ...PJ, size: 26, align: 'center', color: INK });
  };
  // Leo + Mom at the kitchen table
  const home = (ctx, t, leoMood, momMood) => {
    kitchen(ctx, t, { clock: '8:10', day: true, warm: true });
    P(ctx, 'mom', 720, 1130, { s: 1.5, pose: 'sit', mood: momMood, face: -1, look: -0.5 });
    P(ctx, 'leoWork', 330, 1130, { s: 1.5, pose: 'sit', mood: leoMood, look: 0.4 });
    table(ctx); mug(ctx, 620, 1060, 0.8, t);
  };
  // the stranger in the suit at Okafor's forklift
  const visit = (ctx, t, rMood, oMood, o = {}) => {
    warehouse(ctx, t); dim(ctx, 0.25); forklift(ctx, 860, FLOOR + 40, 0.8, -1);
    if (o.okafor) P(ctx, 'okafor', 720, FLOOR + 170, { s: 1.9, mood: oMood, face: -1, gesture: o.oGesture, sweat: o.sweat || 0 });
    P(ctx, 'rival', o.okafor ? 300 : 520, FLOOR + 170, { s: 1.9, mood: rMood, gesture: o.rGesture, look: o.okafor ? 0.5 : 0 });
    if (o.okafor) mug(ctx, 560, FLOOR + 10, 1.0, t);
  };
  const W3 = { m: NS_WIN, title: 'MARCO · DAY 3 · PAPER' }, L4 = { m: NS_LOSE, title: 'MARCO · DAY 4 · PAPER' };
  const at = (m, pts) => (m.entryI + 1) / m.n; // progress just after the entry
  const QS = ['1. STOP BEFORE THE CLICK?', '2. SAME TRADE, 100 TIMES?', '3. IF WRONG: WHAT COST?'];
  const MANY = [60, -30, -30, 60, -30, 0, 60, -30, -30, -30, 60, 60, -30, 0, -30, 60, -30, 60, -30, -30, 60, -30, 60, -30];

  // 0 cold open: +$1,900, one trade, "talent"
  add((ctx, t, s) => { black(ctx, '#0E1118'); bigText(ctx, '+$1,900', t, s.t0 + 0.05, 640, { color: GRN, size: 170, stroke: true }); if (s.dt > 1.4) bigText(ctx, 'ONE TRADE', t, s.t0 + 1.4, 820, { color: CREAM, size: 70 });
    if (s.dt > 3.0) stamp(ctx, 'TALENT?', t, s.t0 + 3.0, { fill: RED, y: 1040, size: 80 }); }, { cam: Shots.combine(C([1.0, 1.1]), shake(12, 0.4, 3)) });
  // 1 midnight text: I'm a natural, buying tomorrow
  add((ctx, t, s) => { chat(ctx, t, 'MARCO', [{ from: 'them', text: "i'm a natural bro" }, { from: 'them', text: 'buying the\nchallenge tomorrow' }], 1 + Math.floor(s.dt / 1.4)); label(ctx, 'MIDNIGHT', t, s.t0 + 0.05, GOLD, 220); }, { in: 'whip', cam: C([1.0, 1.05]) });
  // 2 send me the chart
  add((ctx, t, s) => { chat(ctx, t, 'MARCO', [{ from: 'them', text: "i'm a natural bro" }, { from: 'them', text: 'buying the\nchallenge tomorrow' }, { from: 'me', text: 'send me the chart' }], 3); }, { cam: C([1.04, 1.1, 0, 120]) });
  // 3 one full NQ contract on paper, $20 a point
  add((ctx, t, s) => { noStopScreen(ctx, t, { ...W3, k: at(NS_WIN) + 0.01, noStop: false, band: false }); if (s.dt > 0.6) label(ctx, '1 NQ = $20 / POINT', t, s.t0 + 0.6, GOLD, 980); }, { in: 'flash', cam: C([1.0, 1.05]) });
  // 4 no stop
  add((ctx, t, s) => { noStopScreen(ctx, t, { ...W3, k: at(NS_WIN) + 0.01, band: false }); if (s.dt > 0.5) stamp(ctx, 'NO STOP', t, s.t0 + 0.5, { fill: RED, y: 960, size: 80 }); }, { cam: Shots.combine(C([1.0, 1.06]), shake(8, 0.5, 2)) });
  // 5 price went against him, sixty points
  add((ctx, t, s) => { noStopScreen(ctx, t, { ...W3, k: clamp(at(NS_WIN) + (NS_WIN.minI + 1 - NS_WIN.entryI) / NS_WIN.n * clamp(s.dt / 2.2)) }); }, { cam: C([1.0, 1.06, 0, 60]) });
  // 6 minus $1,200 on paper, he sat there
  add((ctx, t, s) => { noStopScreen(ctx, t, { ...W3, k: (NS_WIN.minI + 1) / NS_WIN.n, pnl: -1200 }); if (s.dt > 1.6) stamp(ctx, 'HE JUST SAT THERE', t, s.t0 + 1.6, { fill: '#2D4A6E', y: 470, size: 54 }); }, { cam: C([1.02, 1.08]) });
  // 7 it turned and ran 95 points his way
  add((ctx, t, s) => { const a = (NS_WIN.minI + 1) / NS_WIN.n; noStopScreen(ctx, t, { ...W3, k: a + (1 - a) * clamp(s.dt / 2.6) }); }, { in: 'whip', cam: C([1.0, 1.05]) });
  // 8 +$1,900
  add((ctx, t, s) => { noStopScreen(ctx, t, { ...W3, k: 1 }); stamp(ctx, '+$1,900', t, s.t0 + 0.1, { fill: '#2E7D4F', y: 1000, size: 90 }); }, { cam: Shots.combine(C([1.0, 1.06]), shake(8, 0.1, 2)) });
  // 9 if it hadn't turned, where would you get out?
  add((ctx, t, s) => { chat(ctx, t, 'MARCO', [{ from: 'me', text: "if it hadn't turned,\nwhere would you\nget out?" }], 1); }, { in: DIP(0.3), cam: C([1.0, 1.05]) });
  // 10 long silence, then: I don't know
  add((ctx, t, s) => { const a = s.dt < 1.4; chat(ctx, t, 'MARCO', [{ from: 'me', text: "if it hadn't turned,\nwhere would you\nget out?" }, { from: 'them', text: a ? '. . .' : "i don't know" }], 2); }, { cam: C([1.04, 1.1, 0, 60]) });
  // 11 that was the whole trade: nobody knew
  add((ctx, t, s) => { noStopScreen(ctx, t, { ...W3, k: (NS_WIN.minI + 1) / NS_WIN.n, ask: clamp(s.dt / 0.5), pnl: false }); if (s.dt > 1.0) stamp(ctx, 'NOBODY KNEW', t, s.t0 + 1.0, { fill: RED, y: 470, size: 70 }); }, { in: 'flash', cam: C([1.0, 1.06]) });
  // 12 at break I showed Okafor the screenshot
  add((ctx, t, s) => { brk(ctx, t, 'neutral', 'neutral', { lGesture: 'phone' }); label(ctx, 'BREAK', t, s.t0 + 0.05, GOLD); }, { in: DIP(0.4), cam: C([1.0, 1.06, 0, 40]) });
  // 13 how many times did he flip the coin? once
  add((ctx, t, s) => { coinBoard(ctx, t, { title: "MARCO'S COIN", win: '1,900', loss: '???', seq: 'H', n: 1 }); if (s.dt > 2.0) stamp(ctx, 'FLIPS: 1', t, s.t0 + 2.0, { fill: '#2D4A6E', y: 1130, size: 70 }); }, { in: 'whip', cam: C([1.0, 1.05]) });
  // 14 what does one flip tell you? nothing
  add((ctx, t, s) => { const a = s.dt < 1.8; brk(ctx, t, 'neutral', a ? 'neutral' : 'tired', { oGesture: a ? 'think' : 'shrug' });
    if (a) quote(ctx, '"What does one flip tell you?"', t, s.t0 + 0.05, 'OKAFOR'); else stamp(ctx, 'NOTHING', t, s.t0 + 1.8, { fill: RED, y: 420, size: 90 }); }, { cam: C([1.02, 1.08, 80, 40]) });
  // 15 the grid again: bad process, good result
  add((ctx, t, s) => { grid4(ctx, t, 4, { hi: 3, hiK: clamp((s.dt - 0.8) / 0.8) }); }, { in: 'flash', cam: C([1.0, 1.06, 0, 40]) });
  // 16 worst trade: it pays you to learn the wrong thing
  add((ctx, t, s) => { grid4(ctx, t, 4, { hi: 3 }); dim(ctx, 0.35); quote(ctx, '"It teaches you the wrong thing."', t, s.t0 + 1.4, 'OKAFOR'); if (s.dt < 1.4) stamp(ctx, 'THE WORST TRADE', t, s.t0 + 0.1, { fill: RED, y: 520, size: 64 }); }, { cam: C([1.0, 1.05]) });
  // 17 one trade is mostly luck; skill shows over many trades, same rules
  add((ctx, t, s) => { if (s.dt < 2.0) { black(ctx, '#121019'); bigText(ctx, '1 TRADE', t, s.t0 + 0.05, 640, { color: CREAM, size: 110 }); bigText(ctx, '= MOSTLY LUCK', t, s.t0 + 0.5, 780, { color: GOLD, size: 70, stroke: true }); }
    else plBars(ctx, MANY, clamp((s.dt - 2.0) / 2.0), { title: 'MANY TRADES · SAME RULES', h: 200 }); }, { in: 'flash', cam: C([1.0, 1.05]) });
  // 18 Marco had no rules to repeat
  add((ctx, t, s) => { rules(ctx, t, { title: "MARCO'S RULES", lines: ['   (nothing written)'], show: 1 }); if (s.dt > 0.6) stamp(ctx, 'RULES: 0', t, s.t0 + 0.6, { fill: RED, y: 900, size: 90 }); }, { in: 'whip' });
  // 19 how do you tell? Okafor counted on his fingers
  add((ctx, t, s) => { brk(ctx, t, 'neutral', 'neutral', { oGesture: 'pointUp' }); if (s.dt > 1.2) label(ctx, 'LUCK OR SKILL? 3 QUESTIONS', t, s.t0 + 1.2, GOLD, 300); }, { in: DIP(0.3), cam: C([1.02, 1.1, 120, 40]) });
  // 20 stop before the click? same trade 100 times?
  add((ctx, t, s) => { rules(ctx, t, { title: 'LUCK OR SKILL?', lines: QS, show: 1 + Math.min(1, Math.floor(s.dt / 1.6)), write: clamp((s.dt % 1.6) / 0.9) }); }, { in: 'flash' });
  // 21 if wrong, what does it cost? can't say = a bet
  add((ctx, t, s) => { rules(ctx, t, { title: 'LUCK OR SKILL?', lines: QS, show: 3, write: clamp(s.dt / 1.2) }); if (s.dt > 3.0) stamp(ctx, "CAN'T SAY = A BET", t, s.t0 + 3.0, { fill: RED, y: 1180, size: 62 }); }, { cam: C([1.0, 1.05]) });
  // 22 texted Marco the questions: thumbs up and a cart
  add((ctx, t, s) => { chat(ctx, t, 'MARCO', [{ from: 'me', text: 'stop before click?\n100 times?\nwhat does it cost?' }, { from: 'them', text: 'ok ok' }, { from: 'them', text: 'CART: 1 CHALLENGE\n[ CHECKOUT ]' }], 1 + Math.floor(s.dt / 1.3)); }, { in: 'whip', cam: C([1.0, 1.05]) });
  // 23 day four: again, one contract, no stop
  add((ctx, t, s) => { noStopScreen(ctx, t, { ...L4, k: at(NS_LOSE) + 0.01, band: false }); label(ctx, 'DAY 4', t, s.t0 + 0.05, GOLD, 980); }, { in: DIP(0.4), cam: Shots.combine(C([1.0, 1.06]), shake(8, 0.1, 2)) });
  // 24 it went against him, he waited for it to turn
  add((ctx, t, s) => { noStopScreen(ctx, t, { ...L4, k: at(NS_LOSE) + 0.3 * clamp(s.dt / 2.6), marks: [60] }); if (s.dt > 2.2) label(ctx, 'WAITING FOR IT TO TURN', t, s.t0 + 2.2, GOLD, 300); }, { cam: C([1.0, 1.05]) });
  // 25 sixty, ninety, one hundred forty
  add((ctx, t, s) => { const a = at(NS_LOSE) + 0.3; noStopScreen(ctx, t, { ...L4, k: a + (1 - a) * clamp(s.dt / 2.6), marks: [60, 90, 140] }); }, { cam: Shots.combine(C([1.0, 1.08, 0, 80]), shake(6, 1.4, 3)) });
  // 26 -$2,800 on paper
  add((ctx, t, s) => { noStopScreen(ctx, t, { ...L4, k: 1, marks: [60, 90, 140] }); stamp(ctx, '-$2,800', t, s.t0 + 0.1, { fill: RED, y: 1000, size: 100 }); }, { in: 'flash', cam: Shots.combine(C([1.0, 1.06]), shake(14, 0.1, 4)) });
  // 27 day three plus day four: -$900
  add((ctx, t, s) => { ledger(ctx, t, [['DAY 3 · NO STOP', 1900], ['DAY 4 · NO STOP', -2800]], clamp(s.dt / 1.0), { title: 'MARCO · PAPER', total: true }); }, { in: 'whip', cam: C([1.0, 1.05, 0, 40]) });
  // 28 he didn't text; I drove over after my shift
  add((ctx, t, s) => { hall(ctx, t, 1); P(ctx, 'leoWork', 540, 1220, { s: 1.6, mood: 'neutral' }); label(ctx, 'AFTER MY SHIFT', t, s.t0 + 0.05, GOLD); if (s.dt > 1.4) label(ctx, 'NO TEXT FROM MARCO', t, s.t0 + 1.4, '#9AA3B8', 400); }, { in: DIP(0.5), cam: C([1.0, 1.08, 0, 40]) });
  // 29 kitchen table with the notebook, not the cart
  add((ctx, t, s) => { marcoHome(ctx, t, 'tired', 'neutral'); if (s.dt > 1.6) label(ctx, 'THE NOTEBOOK. NOT THE CART.', t, s.t0 + 1.6, GOLD, 300); }, { in: 'fade', cam: C([1.0, 1.06, 40, 40]) });
  // 30 real money: paying it off till summer
  add((ctx, t, s) => { marcoHome(ctx, t, 'sad', 'neutral', { mGesture: 'shrug' }); quote(ctx, '"Real money? Till summer."', t, s.t0 + 0.3, 'MARCO'); }, { cam: C([1.0, 1.06]) });
  // 31 that's why it was paper: cheap to find out
  add((ctx, t, s) => { marcoHome(ctx, t, 'neutral', 'smirk', { lGesture: 'pointUp' }); quote(ctx, '"That\'s why it was paper."', t, s.t0 + 0.05, 'LEO'); }, { cam: C([1.0, 1.06]) });
  // 32 he wrote it all down: why
  add((ctx, t, s) => { journal(ctx, [['DAY 4', '-$2,800', '#B0283A'], ['STOP', 'NONE', '#B0283A'], ['WHY:', ''], ['I wanted it to turn.', '', null, '#1E3A8A']].slice(0, 1 + Math.floor(s.dt / 0.9)), { title: 'MARCO · DAY 4', size: 48, top: 620, gap: 130 }); }, { in: 'flash' });
  // 33 new page: day five, a stop first
  add((ctx, t, s) => { journal(ctx, [['1. STOP:', 'WRITTEN', '#1E7A44'], ['   before anything else', '', null, '#5A5A70']].slice(0, 1 + Math.floor(s.dt / 1.4)), { title: 'MARCO · DAY 5', size: 48, top: 640, gap: 120 }); if (s.dt > 2.8) stamp(ctx, 'DAY 5', t, s.t0 + 2.8, { fill: '#2E7D4F', y: 1150, size: 70 }); }, { in: 'whip' });
  // 34 my own week: 3 micros, +$120, all grade A
  add((ctx, t, s) => { weekBars(ctx, t, [120, -60, 0, -60, 120], clamp(s.dt / 3.0), { title: 'MY WEEK · 3 MICROS', total: true, max: 120, base: 800, dayY: 1060, totalY: 1150 }); label(ctx, '$60 / STOP · ALL GRADE A', t, s.t0 + 0.2, '#9AA3B8', 430); }, { in: DIP(0.4) });
  // 35 Mom: good, better there
  add((ctx, t, s) => { home(ctx, t, 'neutral', s.dt < 3.6 ? 'neutral' : 'happy'); quote(ctx, s.dt < 3.6 ? '"How is Marco?"' : '"Good. Better there."', t, s.t0 + (s.dt < 3.6 ? 0.05 : 3.6), 'MOM'); }, { in: 'fade', cam: C([1.0, 1.06, 40, 40]) });
  // 36 Friday at break: a man in a suit by Okafor's forklift
  add((ctx, t, s) => { visit(ctx, t, 'neutral', 'neutral'); label(ctx, 'FRIDAY · BREAK', t, s.t0 + 0.05, GOLD); }, { in: DIP(0.5), cam: C([1.0, 1.08, 0, 40]) });
  // 37 grey hair, gold watch, never lifted a pallet
  add((ctx, t, s) => { visit(ctx, t, 'smirk', 'neutral'); if (s.dt > 0.3) label(ctx, 'GREY HAIR · GOLD WATCH', t, s.t0 + 0.3, GOLD, 300); if (s.dt > 2.2) label(ctx, 'NEVER LIFTED A PALLET', t, s.t0 + 2.2, '#9AA3B8', 380); }, { cam: C([1.1, 1.22, 0, -120]) });
  // 38 "Okafor. Thirty years. You still owe me for ninety-eight."
  add((ctx, t, s) => { visit(ctx, t, 'smirk', 'shock', { okafor: true, rGesture: 'point' }); quote(ctx, '"You still owe me for \'98."', t, s.t0 + 1.6, 'THE MAN IN THE SUIT'); }, { in: 'whip', cam: C([1.0, 1.08, 0, 40]) });
  // 39 hook: coffee down, hands shaking
  add((ctx, t, s) => { visit(ctx, t, 'smirk', 'shock', { okafor: true, sweat: 1 }); dim(ctx, 0.2); if (s.dt > 0.8) stamp(ctx, 'WHAT HAPPENED IN 1998?', t, s.t0 + 0.8, { fill: RED, y: 420, size: 54 }); }, { in: 'flash', cam: Shots.combine(C([1.0, 1.1]), shake(10, 0.5, 4)) });

  run(SEQ, 19);
})();
