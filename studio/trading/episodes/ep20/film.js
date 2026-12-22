// NOBODY BELIEVED ME - EP 20 "The Man in the Suit" (9:16). One shot per voiceover line, in order.
(function () {
  const N = globalThis.NBM;
  const { G, Shots, clamp, lerp, RED, GRN, GOLD, CREAM, INK, FLOOR, P, kitchen, table, warehouse, forklift, hall, mug, pit, avgDown,
    stamp, label, quote, dim, black, C, shake, run, bigText, rules, weekBars, sweepScreen, SW_WIN, parkingLot, blackCar, twoSides } = N;
  const SEQ = [];
  const add = (draw, o = {}) => SEQ.push({ draw, in: o.in || 'cut', cam: o.cam || C([1.0, 1.05]) });
  const DIP = (d = 0.4) => ({ type: 'dip', dur: d, color: '#000' });

  // break room: Okafor (right) and Leo (left)
  const brk = (ctx, t, oMood, leoMood, o = {}) => {
    warehouse(ctx, t); dim(ctx, o.night ? 0.35 : 0.2); forklift(ctx, 880, FLOOR + 40, 0.8, -1);
    P(ctx, 'okafor', 700, FLOOR + 170, { s: 1.9, mood: oMood, face: -1, gesture: o.oGesture, look: o.oLook ?? 0 });
    P(ctx, 'leoWork', 290, FLOOR + 170, { s: 1.9, mood: leoMood, gesture: o.lGesture });
    mug(ctx, 560, FLOOR + 10, 1.0, t);
  };
  // Ray (left) and Okafor (right) by the forklift
  const visit = (ctx, t, rMood, oMood, o = {}) => {
    warehouse(ctx, t); dim(ctx, 0.25); forklift(ctx, 860, FLOOR + 40, 0.8, -1);
    P(ctx, 'okafor', 720, FLOOR + 170, { s: 1.9, mood: oMood, face: -1, gesture: o.oGesture, sweat: o.sweat || 0 });
    P(ctx, 'rival', 300, FLOOR + 170, { s: 1.9, mood: rMood, gesture: o.rGesture, look: 0.5 });
    mug(ctx, 560, FLOOR + 10, 1.0, t);
  };
  // Leo (left), Ray (middle), Okafor (right)
  const trio = (ctx, t, rMood, oMood, lMood, o = {}) => {
    warehouse(ctx, t); dim(ctx, 0.25); forklift(ctx, 900, FLOOR + 40, 0.75, -1);
    P(ctx, 'leoWork', 190, FLOOR + 170, { s: 1.6, mood: lMood, look: 0.4 });
    P(ctx, 'okafor', 860, FLOOR + 170, { s: 1.6, mood: oMood, face: -1, look: -0.4 });
    P(ctx, 'rival', 520, FLOOR + 170, { s: 1.65, mood: rMood, gesture: o.rGesture, look: o.rLook ?? -0.5 });
  };
  // the parking lot with Ray's black car; o.ray, o.leo
  const lot = (ctx, t, o = {}) => {
    parkingLot(ctx, t); blackCar(ctx, 720, 1130, 1.0);
    if (o.ray) P(ctx, 'rival', 440, FLOOR + 170, { s: 1.8, mood: o.rMood || 'smirk', gesture: o.rGesture, face: o.leo ? -1 : 1, look: o.leo ? -0.5 : 0 });
    if (o.leo) { P(ctx, 'leoWork', 160, FLOOR + 170, { s: 1.8, mood: o.lMood || 'neutral', look: 0.5 });
      G.rrect(ctx, 210, 1010, 90, 120, 6, { fill: '#F4EEE2', lw: 5, seed: 3010 }); for (let q = 0; q < 4; q++) G.line(ctx, [[225, 1040 + q * 22], [285, 1040 + q * 22]], { color: 'rgba(80,120,200,0.6)', lw: 3, seed: 3011 + q }); }
  };
  // kitchen at night with Mom
  const home = (ctx, t, leoMood, momMood) => {
    kitchen(ctx, t, { clock: '7:50', day: true, warm: true });
    P(ctx, 'mom', 720, 1130, { s: 1.5, pose: 'sit', mood: momMood, face: -1, look: -0.5 });
    P(ctx, 'leoWork', 330, 1130, { s: 1.5, pose: 'sit', mood: leoMood, look: 0.4 });
    table(ctx); mug(ctx, 620, 1060, 0.8, t);
  };
  // 1998 pit: avgDown chart with Ray's sells mirrored on every buy
  const PTS = [0.78, 0.74, 0.7, 0.66, 0.6, 0.57, 0.5, 0.47, 0.42, 0.36, 0.33, 0.26, 0.22];
  const BUYS = [[0, 1], [4, 1], [8, 2], [11, 4]];
  const pitChart = (ctx, t, k, sells) => {
    avgDown(ctx, t, k);
    const n = PTS.length, upto = Math.max(2, Math.ceil(n * clamp(k)));
    BUYS.forEach(([i, sz], j) => { if (i >= upto || j >= sells) return; const xx = 100 + (i / (n - 1)) * 640, yy = 360 + 640 * (1 - PTS[i]);
      G.text(ctx, 'RAY SELLS ' + sz, xx + 10, yy + 56, { size: 28, align: 'left', baseline: 'middle', fam: 'Bungee', weight: 400, color: RED, stroke: INK, strokeW: 6 }); });
  };
  const CHECK = ['SLEPT? ATE? HEAD HERE?', 'STEP SAID OUT LOUD?', 'FULL STOP FITS THE LIMIT?', 'WHO IS ON THE OTHER SIDE?', '   ...and why are they there?'];
  const WEEK = [120, -60, 0, -60, -60];

  // 0 cold open: "you still owe me for '98"
  add((ctx, t, s) => { black(ctx, '#0E1118'); bigText(ctx, 'YOU STILL OWE ME', t, s.t0 + 0.05, 620, { color: CREAM, size: 92, stroke: true }); if (s.dt > 1.0) bigText(ctx, "FOR '98", t, s.t0 + 1.0, 790, { color: RED, size: 150, stroke: true });
    if (s.dt > 2.0) label(ctx, 'A MAN IN A SUIT', t, s.t0 + 2.0, GOLD, 1060); }, { cam: Shots.combine(C([1.0, 1.1]), shake(12, 0.4, 3)) });
  // 1 I'm Leo: night shift, notebook, prop account
  add((ctx, t, s) => { warehouse(ctx, t); dim(ctx, 0.25); P(ctx, 'leoWork', 540, FLOOR + 170, { s: 2.0, mood: 'neutral' }); label(ctx, 'LEO · 22 · NIGHT SHIFT', t, s.t0 + 0.05, GOLD);
    if (s.dt > 2.4) label(ctx, 'FUNDED · TRYING NOT TO BLOW IT', t, s.t0 + 2.4, CREAM, 400); }, { in: 'whip', cam: C([1.0, 1.08, 0, 40]) });
  // 2 Okafor puts the coffee down, hands shook
  add((ctx, t, s) => { visit(ctx, t, 'smirk', 'shock', { sweat: s.dt > 2.6 ? 1 : 0 }); label(ctx, 'OKAFOR · 60 · FORKLIFT', t, s.t0 + 0.05, GOLD); }, { cam: Shots.combine(C([1.08, 1.2, 160, -60]), shake(5, 2.6, 2)) });
  // 3 held out his hand: Ray Delaney; Okafor didn't take it
  add((ctx, t, s) => { visit(ctx, t, 'happy', 'stern', { rGesture: 'point' }); if (s.dt > 1.4) label(ctx, 'RAY DELANEY', t, s.t0 + 1.4, GOLD); if (s.dt > 2.8) stamp(ctx, 'NO HANDSHAKE', t, s.t0 + 2.8, { fill: RED, y: 470, size: 60 }); }, { in: DIP(0.3), cam: C([1.0, 1.06]) });
  // 4 did he tell you about the bond pit?
  add((ctx, t, s) => { trio(ctx, t, 'smirk', 'stern', 'neutral', { rLook: -0.6 }); quote(ctx, '"Did he tell you about the pit?"', t, s.t0 + 0.6, 'RAY'); }, { cam: C([1.0, 1.06, 0, 40]) });
  // 5 he lost two million; no stop; kept buying
  add((ctx, t, s) => { pit(ctx, t, { red: true, board: '-$2,000,000', boardCol: RED }); label(ctx, 'CHICAGO · 1998', t, s.t0 + 0.05, CREAM, 620);
    if (s.dt > 2.6) stamp(ctx, 'NO STOP', t, s.t0 + 2.6, { fill: RED, y: 780, size: 70 }); }, { in: 'flash', cam: C([1.0, 1.06]) });
  // 6 Ray smiled: do you know who sold to him?
  add((ctx, t, s) => { trio(ctx, t, 'smirk', 'stern', 'neutral', { rGesture: s.dt > 1.0 ? 'pointUp' : null }); quote(ctx, '"Who sold to him?"', t, s.t0 + 1.0, 'RAY'); }, { in: 'whip', cam: C([1.04, 1.14, 0, -40]) });
  // 7 nobody said anything
  add((ctx, t, s) => { trio(ctx, t, 'smirk', 'sad', 'shock'); dim(ctx, 0.35); }, { cam: C([1.06, 1.1]) });
  // 8 "Me. Every contract he bought, I sold."
  add((ctx, t, s) => { pitChart(ctx, t, lerp(0.2, 1, clamp(s.dt / 3.6)), 4); if (s.dt < 1.0) stamp(ctx, 'ME.', t, s.t0 + 0.05, { fill: RED, y: 1140, size: 90 }); }, { in: 'flash', cam: C([1.0, 1.05]) });
  // 9 sure it would turn vs sure it wouldn't
  add((ctx, t, s) => { twoSides(ctx, t, { title: '1998 · SAME TRADE', buyer: 'OKAFOR', seller: 'RAY', buyerWho: 'okaforYoung', sellerWho: 'rivalYoung', buySub: '"IT WILL TURN"', sellSub: '"IT WON\'T"',
    k: clamp(s.dt / 1.6), price: 'BONDS' }); }, { in: 'whip', cam: C([1.0, 1.05]) });
  // 10 one of us had to be wrong
  add((ctx, t, s) => { twoSides(ctx, t, { title: '1998 · SAME TRADE', buyer: 'OKAFOR', seller: 'RAY', buyerWho: 'okaforYoung', sellerWho: 'rivalYoung', buySub: 'WRONG', sellSub: 'RIGHT', price: 'BONDS', buyerMood: 'sad' });
    stamp(ctx, 'ONE OF US IS WRONG', t, s.t0 + 0.1, { fill: '#2D4A6E', y: 1120, size: 54 }); }, { cam: Shots.combine(C([1.0, 1.06]), shake(6, 1.9, 2)) });
  // 11 gold watch, black car
  add((ctx, t, s) => { lot(ctx, t, { ray: s.dt < 1.8 }); if (s.dt > 1.8) label(ctx, 'SEE YOU AROUND', t, s.t0 + 1.8, CREAM); }, { in: DIP(0.4), cam: C([1.0, 1.08, 40, 40]) });
  // 12 4 a.m.: when you buy, who sells it to you?
  add((ctx, t, s) => { brk(ctx, t, 'neutral', 'tired', { night: true, oLook: 0.3 }); label(ctx, '4:00 AM', t, s.t0 + 0.05, GOLD);
    if (s.dt > 2.2) quote(ctx, '"When you buy, who sells?"', t, s.t0 + 2.2, 'OKAFOR'); }, { in: DIP(0.5), cam: C([1.0, 1.06, 0, 40]) });
  // 13 the market isn't a person
  add((ctx, t, s) => { const a = s.dt < 1.7; brk(ctx, t, a ? 'neutral' : 'stern', 'neutral', { night: true, oGesture: a ? null : 'point' });
    quote(ctx, a ? '"The market."' : '"The market isn\'t a person."', t, s.t0 + (a ? 0.05 : 1.7), a ? 'LEO' : 'OKAFOR'); }, { cam: C([1.02, 1.08, 80, 40]) });
  // 14 one buyer, one seller, one price
  add((ctx, t, s) => { twoSides(ctx, t, { title: 'ONE TRADE', k: clamp(s.dt / 3.4), price: '21,450.25' }); }, { in: 'flash', cam: C([1.0, 1.05]) });
  // 15 every trade needs both
  add((ctx, t, s) => { twoSides(ctx, t, { title: 'ONE TRADE', price: '21,450.25' }); if (s.dt > 1.4) stamp(ctx, 'YOU BUY = SOMEONE SELLS', t, s.t0 + 1.4, { fill: '#2E7D4F', y: 1130, size: 48 }); }, { cam: C([1.0, 1.06, 0, 40]) });
  // 16 why would they sell to you? fingers
  add((ctx, t, s) => { brk(ctx, t, 'neutral', 'neutral', { night: true, oGesture: 'pointUp' }); if (s.dt > 0.3) label(ctx, 'WHY SELL TO YOU?', t, s.t0 + 0.3, GOLD); }, { in: DIP(0.3), cam: C([1.02, 1.1, 120, 40]) });
  // 17 knows more / hedging
  add((ctx, t, s) => { twoSides(ctx, t, { title: 'WHO SELLS TO YOU?', price: '21,450.25', reasons: s.dt < 1.8 ? 0.25 : 0.5 }); }, { in: 'whip' });
  // 18 getting out / stop got hit
  add((ctx, t, s) => { twoSides(ctx, t, { title: 'WHO SELLS TO YOU?', price: '21,450.25', reasons: s.dt < 1.7 ? 0.75 : 1 }); }, { cam: C([1.0, 1.05]) });
  // 19 never know which, always ask
  add((ctx, t, s) => { twoSides(ctx, t, { title: 'WHO SELLS TO YOU?', price: '21,450.25', reasons: 1 }); if (s.dt > 1.3) stamp(ctx, 'ALWAYS ASK', t, s.t0 + 1.3, { fill: RED, y: 470, size: 74 }); }, { cam: C([1.0, 1.06, 0, 40]) });
  // 20 a clearing house sits in the middle
  add((ctx, t, s) => { twoSides(ctx, t, { title: 'TODAY', price: '21,450.25', hideName: true, clearing: clamp(s.dt / 1.0) }); }, { in: 'flash' });
  // 21 but someone is there
  add((ctx, t, s) => { twoSides(ctx, t, { title: 'TODAY', price: '21,450.25', hideName: true, clearing: 1 }); if (s.dt > 1.4) stamp(ctx, 'EVERY TIME', t, s.t0 + 1.4, { fill: '#2D4A6E', y: 1200, size: 66 }); }, { cam: C([1.0, 1.08, 140, -40]) });
  // 22 what do you owe him?
  add((ctx, t, s) => { brk(ctx, t, 'sad', 'neutral', { night: true, lGesture: 'point' }); quote(ctx, '"What do you owe him?"', t, s.t0 + 1.2, 'LEO'); }, { in: DIP(0.4), cam: C([1.0, 1.06, -60, 40]) });
  // 23 owed my clearing firm more than I had
  add((ctx, t, s) => { black(ctx, '#140F10'); bigText(ctx, 'OWED MORE', t, s.t0 + 0.6, 640, { color: RED, size: 120, stroke: true }); if (s.dt > 1.6) bigText(ctx, 'THAN I HAD', t, s.t0 + 1.6, 800, { color: CREAM, size: 100 });
    label(ctx, 'AFTER THE AFTERNOON', t, s.t0 + 0.05, '#9AA3B8', 400); }, { in: 'flash', cam: C([1.0, 1.08]) });
  // 24 Ray lent me the difference
  add((ctx, t, s) => { black(ctx, '#140F10'); bigText(ctx, 'RAY LENT IT', t, s.t0 + 0.05, 640, { color: GOLD, size: 110, stroke: true });
    if (s.dt > 1.7) stamp(ctx, 'THE MAN WHO TOOK MY MONEY', t, s.t0 + 1.7, { fill: '#2D4A6E', y: 860, size: 44 }); if (s.dt > 2.8) stamp(ctx, 'PAID MY DEBT', t, s.t0 + 2.8, { fill: RED, y: 1020, size: 60, rot: 0.04 }); }, { cam: C([1.0, 1.06]) });
  // 25 paid him back nine years, from a forklift
  add((ctx, t, s) => { brk(ctx, t, 'sad', 'neutral', { night: true }); label(ctx, 'MONTH ' + Math.min(108, 1 + Math.floor(s.dt / 3.0 * 107)) + ' / 108', t, s.t0 + 0.05, GOLD);
    if (s.dt > 3.0) label(ctx, 'FROM A FORKLIFT', t, s.t0 + 3.0, CREAM, 400); }, { in: 'whip', cam: C([1.0, 1.08, 120, 40]) });
  // 26 why does he say you still owe him? no answer
  add((ctx, t, s) => { brk(ctx, t, 'sad', 'neutral', { night: true }); if (s.dt < 2.8) quote(ctx, '"So why do you still owe him?"', t, s.t0 + 0.05, 'LEO'); else { dim(ctx, 0.3); label(ctx, 'NO ANSWER', t, s.t0 + 2.8, '#9AA3B8'); } }, { cam: C([1.04, 1.14, 160, -20]) });
  // 27 at home: one question added to the checklist
  add((ctx, t, s) => { rules(ctx, t, { title: 'BEFORE EVERY CLICK', lines: CHECK, show: s.dt < 0.8 ? 3 : 4, write: clamp((s.dt - 0.8) / 1.0) }); }, { in: DIP(0.5) });
  // 28 who's on the other side? and why?
  add((ctx, t, s) => { rules(ctx, t, { title: 'BEFORE EVERY CLICK', lines: CHECK, show: 5, write: clamp(s.dt / 1.4), circle: clamp((s.dt - 0.2) / 0.8), circleRow: 3 }); }, { cam: C([1.0, 1.08, 0, 60]) });
  // 29 Monday: swept under the morning low
  add((ctx, t, s) => { sweepScreen(ctx, t, { m: SW_WIN, k: lerp(0.45, 0.65, clamp(s.dt / 2.2)), step: 2, lvLabel: 'MORNING LOW', title: 'MONDAY 9:41' }); }, { in: 'whip' });
  // 30 who's selling down here? stopped-out sellers
  add((ctx, t, s) => { sweepScreen(ctx, t, { m: SW_WIN, k: 0.65, step: 2, lvLabel: 'MORNING LOW', title: 'MONDAY 9:41', stops: clamp(s.dt / 1.6) }); if (s.dt > 1.6) label(ctx, 'SELLERS = STOPPED OUT', t, s.t0 + 1.6, GOLD, 300);
    if (s.dt > 3.1) stamp(ctx, 'MY MODEL', t, s.t0 + 3.1, { fill: '#2E7D4F', y: 1180, size: 64 }); }, { cam: C([1.0, 1.08, -60, 40]) });
  // 31 closed back above, click, +$120, grade A
  add((ctx, t, s) => { sweepScreen(ctx, t, { m: SW_WIN, k: lerp(0.66, 1, clamp((s.dt - 1.0) / 1.8)), step: 3, lvLabel: 'MORNING LOW', title: 'MONDAY 9:41', pnl: s.dt > 2.8 ? 120 : undefined });
    if (s.dt > 4.0) stamp(ctx, 'GRADE A', t, s.t0 + 4.0, { fill: '#2E7D4F', y: 470, size: 74 }); }, { in: 'flash' });
  // 32 rest of the week: three stops, one no-trade day
  add((ctx, t, s) => { weekBars(ctx, t, WEEK, clamp(0.2 + s.dt / 3.6), { title: 'MY WEEK · 3 MICROS', max: 120, base: 800, dayY: 1060, totalY: 1150 }); }, { in: DIP(0.4) });
  // 33 week -$60, all grade A, just a row
  add((ctx, t, s) => { weekBars(ctx, t, WEEK, 1, { title: 'MY WEEK · 3 MICROS', total: true, max: 120, base: 800, dayY: 1060, totalY: 1150 }); label(ctx, '$60 / STOP · ALL GRADE A', t, s.t0 + 1.8, '#9AA3B8', 430);
    if (s.dt > 4.4) stamp(ctx, 'JUST A ROW', t, s.t0 + 4.4, { fill: '#2D4A6E', y: 1260, size: 56 }); }, { cam: C([1.0, 1.05]) });
  // 34 Mom: who was the man?
  add((ctx, t, s) => { home(ctx, t, 'neutral', 'neutral'); quote(ctx, s.dt < 2.2 ? '"Who was the man?"' : '"Okafor\'s old life."', t, s.t0 + (s.dt < 2.2 ? 0.05 : 2.2), s.dt < 2.2 ? 'MOM' : 'LEO'); }, { in: 'fade', cam: C([1.0, 1.06, 40, 40]) });
  // 35 everybody has one
  add((ctx, t, s) => { home(ctx, t, 'neutral', 'happy'); quote(ctx, '"Everybody has one."', t, s.t0 + 0.3, 'MOM'); }, { cam: C([1.04, 1.12, 160, 0]) });
  // 36 Friday: the black car is back
  add((ctx, t, s) => { lot(ctx, t, {}); label(ctx, 'FRIDAY', t, s.t0 + 0.05, GOLD); if (s.dt > 1.2) label(ctx, 'THE BLACK CAR', t, s.t0 + 1.2, CREAM, 400); }, { in: DIP(0.5), cam: C([1.1, 1.0, 120, 40]) });
  // 37 Ray waiting by the door: not for Okafor, for me
  add((ctx, t, s) => { lot(ctx, t, { ray: true, leo: true, lMood: s.dt > 3.4 ? 'shock' : 'neutral' }); if (s.dt > 3.4) stamp(ctx, 'FOR ME', t, s.t0 + 3.4, { fill: RED, y: 470, size: 80 }); }, { cam: C([1.0, 1.08, -40, 40]) });
  // 38 pointed at my notebook
  add((ctx, t, s) => { lot(ctx, t, { ray: true, leo: true, rGesture: 'point' }); quote(ctx, '"You write it all down, kid?"', t, s.t0 + 0.6, 'RAY'); }, { in: 'whip', cam: C([1.06, 1.16, -120, 40]) });
  // 39 yes: every trade, every loss
  add((ctx, t, s) => { lot(ctx, t, { ray: true, leo: true, lMood: 'stern' }); quote(ctx, '"Every trade. Every loss."', t, s.t0 + 0.05, 'LEO'); }, { cam: C([1.04, 1.12, -200, 40]) });
  // 40 hook: "then I've got an offer for you"
  add((ctx, t, s) => { lot(ctx, t, { ray: true, leo: true, rMood: 'happy', lMood: 'shock' }); dim(ctx, 0.2); if (s.dt < 2.2) quote(ctx, '"Good."', t, s.t0 + 0.4, 'RAY');
    else stamp(ctx, 'AN OFFER?', t, s.t0 + 2.2, { fill: RED, y: 440, size: 96 }); }, { in: 'flash', cam: Shots.combine(C([1.0, 1.12]), shake(10, 2.2, 4)) });

  run(SEQ, 20, { next: "Ray's offer: what is it, and should Leo say yes?" });
})();
