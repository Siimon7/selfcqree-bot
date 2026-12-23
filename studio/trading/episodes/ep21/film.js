// NOBODY BELIEVED ME - EP 21 "Ray's Offer" (9:16). One shot per voiceover line, in order.
(function () {
  const N = globalThis.NBM;
  const { G, Shots, clamp, lerp, RED, GRN, GOLD, CREAM, INK, FLOOR, P, kitchen, table, warehouse, forklift, mug, notebook,
    stamp, label, quote, dim, black, C, shake, run, bigText, rules, chat, desk, parkingLot, blackCar, microsGrid, cardMath, callScreen } = N;
  const SEQ = [];
  const add = (draw, o = {}) => SEQ.push({ draw, in: o.in || 'cut', cam: o.cam || C([1.0, 1.05]) });
  const DIP = (d = 0.4) => ({ type: 'dip', dur: d, color: '#000' });

  // parking lot: Ray (middle) by the black car, Leo (left) with notebook, Okafor (right, by the dock door) optional
  const lot = (ctx, t, o = {}) => {
    parkingLot(ctx, t); blackCar(ctx, 720, 1130, 1.0);
    if (o.oka) P(ctx, 'okafor', 900, FLOOR + 150, { s: 1.45, mood: o.oMood || 'stern', face: -1, look: -0.4 });
    if (o.ray !== false) P(ctx, 'rival', 470, FLOOR + 170, { s: 1.8, mood: o.rMood || 'smirk', gesture: o.rGesture, face: -1, look: -0.5 });
    if (o.leo !== false) { P(ctx, 'leoWork', 170, FLOOR + 170, { s: 1.8, mood: o.lMood || 'neutral', look: 0.5, sweat: o.sweat || 0, gesture: o.lGesture });
      if (!o.lGesture) { G.rrect(ctx, 220, 1010, 90, 120, 6, { fill: '#F4EEE2', lw: 5, seed: 3010 }); for (let q = 0; q < 4; q++) G.line(ctx, [[235, 1040 + q * 22], [295, 1040 + q * 22]], { color: 'rgba(80,120,200,0.6)', lw: 3, seed: 3011 + q }); } }
  };
  // break room: Okafor (right) and Leo (left)
  const brk = (ctx, t, oMood, leoMood, o = {}) => {
    warehouse(ctx, t); dim(ctx, 0.3); forklift(ctx, 880, FLOOR + 40, 0.8, -1);
    if (o.oka !== false) P(ctx, 'okafor', 700, FLOOR + 170, { s: 1.9, mood: oMood, face: -1, gesture: o.oGesture, look: o.oLook ?? 0 });
    P(ctx, 'leoWork', 290, FLOOR + 170, { s: 1.9, mood: leoMood, gesture: o.lGesture });
    if (o.mug !== false) mug(ctx, 560, FLOOR + 10, 1.0, t);
  };
  // kitchen: Mom (right), Leo (left), cardboard on the table
  const home = (ctx, t, leoMood, momMood, o = {}) => {
    kitchen(ctx, t, { clock: o.clock || '9:10', warm: true });
    P(ctx, 'mom', 720, 1130, { s: 1.5, pose: 'sit', mood: momMood, face: -1, look: -0.5, gesture: o.mGesture });
    P(ctx, 'leoWork', 330, 1130, { s: 1.5, pose: 'sit', mood: leoMood, look: 0.4, gesture: o.lGesture });
    table(ctx);
    G.rrect(ctx, 440, 1010, 200, 70, 4, { fill: '#C49A68', lw: 5, seed: 3140 }); G.text(ctx, 'x30?', 540, 1046, { size: 34, align: 'center', baseline: 'middle', fam: 'Permanent Marker', weight: 400, color: '#1B1B26' });
  };
  // cardboard math rows (break room)
  const ROWS = [
    ['1. SIZE: x10 = every mistake x10', '#1B1B26'],
    ['   slipped stop: $11 -> $330', '#B0283A', 44],
    ['2. ROOM: risk = room / 20', '#1B1B26'],
    ['   $600 x 20 = $12,000 room?', '#B0283A', 44],
    ['3. EXPERIENCE: ~180 trades, 1 payout', '#1B1B26', 42],
    ['4. WHOSE RULES?', '#1B1B26'],
    ['   mine: written. Ray\'s: his head', '#1E5A32', 42],
  ];
  const card = (ctx, t, show, write, o = {}) => cardMath(ctx, t, ROWS, { title: 'TEN TIMES?', show, write, gap: 100, ...o });
  const DESK = { big: 'FRIDAY', bigCol: CREAM, sub: 'NIGHT', glow: 'rgba(120,140,255,0.25)' };

  // 0 cold open: ten times my size
  add((ctx, t, s) => { black(ctx, '#0E1118'); bigText(ctx, 'TEN TIMES', t, s.t0 + 0.05, 600, { color: CREAM, size: 120, stroke: true }); bigText(ctx, 'MY SIZE', t, s.t0 + 0.5, 760, { color: RED, size: 140, stroke: true });
    if (s.dt > 1.7) label(ctx, 'STARTING MONDAY', t, s.t0 + 1.7, GOLD, 1000); if (s.dt > 3.0) label(ctx, 'THE OFFER', t, s.t0 + 3.0, CREAM, 400); }, { cam: Shots.combine(C([1.0, 1.1]), shake(12, 0.5, 3)) });
  // 1 I'm Leo
  add((ctx, t, s) => { warehouse(ctx, t); dim(ctx, 0.25); P(ctx, 'leoWork', 540, FLOOR + 170, { s: 2.0, mood: 'neutral' }); label(ctx, 'LEO · 22 · NIGHT SHIFT', t, s.t0 + 0.05, GOLD);
    if (s.dt > 2.7) label(ctx, 'FUNDED · TRYING NOT TO BLOW IT', t, s.t0 + 2.7, CREAM, 400); }, { in: 'whip', cam: C([1.0, 1.08, 0, 40]) });
  // 2 Ray Delaney, Okafor's old rival, leaned on his black car
  add((ctx, t, s) => { lot(ctx, t, { rMood: 'smirk' }); label(ctx, 'RAY DELANEY', t, s.t0 + 0.2, GOLD); if (s.dt > 2.3) label(ctx, "OKAFOR'S OLD PIT RIVAL", t, s.t0 + 2.3, CREAM, 400); }, { in: DIP(0.3), cam: C([1.0, 1.08, 40, 40]) });
  // 3 I trade three micros, $60 a stop
  add((ctx, t, s) => { microsGrid(ctx, t, 3, clamp(s.dt / 0.8), { title: 'ME: 3 MICROS', col: GRN, foot: '$60 / STOP', footCol: GRN }); }, { in: 'flash' });
  // 4 my fund: $100,000 account, thirty micros
  add((ctx, t, s) => { microsGrid(ctx, t, 30, clamp((s.dt - 0.6) / 2.6), { title: "RAY'S FUND", sub: '$100,000 ACCOUNT · 30 MICROS', col: GOLD }); }, { in: 'whip', cam: C([1.0, 1.06]) });
  // 5 six hundred a stop, hands cold
  add((ctx, t, s) => { if (s.dt < 2.1) { microsGrid(ctx, t, 30, 1, { title: "RAY'S FUND", sub: '$100,000 ACCOUNT · 30 MICROS', col: GOLD }); stamp(ctx, '$600 / STOP', t, s.t0 + 0.1, { fill: RED, y: 1200, size: 76 }); }
    else { lot(ctx, t, { lMood: 'shock', sweat: 1 }); label(ctx, 'HANDS: COLD', t, s.t0 + 2.1, '#9AA3B8'); } }, { cam: Shots.combine(C([1.0, 1.08]), shake(6, 0.1, 2)) });
  // 6 I asked questions
  add((ctx, t, s) => { lot(ctx, t, { lMood: 'stern' }); label(ctx, 'ASK QUESTIONS', t, s.t0 + 0.3, GOLD); }, { in: DIP(0.3), cam: C([1.04, 1.12, -120, 40]) });
  // 7 whose money? investors'
  add((ctx, t, s) => { const a = s.dt < 1.3; lot(ctx, t, { lMood: 'neutral', rGesture: a ? null : 'shrug' }); quote(ctx, a ? '"Whose money is it?"' : '"My investors\'."', t, s.t0 + (a ? 0.05 : 1.3), a ? 'LEO' : 'RAY'); }, { cam: C([1.04, 1.1, -80, 40]) });
  // 8 max loss? "don't lose and you won't need one"
  add((ctx, t, s) => { const a = s.dt < 1.6; lot(ctx, t, { rMood: a ? 'smirk' : 'laugh' }); quote(ctx, a ? '"What\'s the max loss?"' : '"Don\'t lose. You won\'t need one."', t, s.t0 + (a ? 0.05 : 1.6), a ? 'LEO' : 'RAY');
    if (s.dt > 3.3) stamp(ctx, 'NO MAX LOSS?', t, s.t0 + 3.3, { fill: RED, y: 1250, size: 56 }); }, { cam: C([1.02, 1.1, 40, 40]) });
  // 9 if I lose it? "we'd work something out"
  add((ctx, t, s) => { const a = s.dt < 1.5; lot(ctx, t, { rGesture: a ? null : 'shrug', lMood: a ? 'neutral' : 'sad' }); quote(ctx, a ? '"And if I lose it?"' : '"We\'d work something out."', t, s.t0 + (a ? 0.05 : 1.5), a ? 'LEO' : 'RAY'); }, { in: 'whip', cam: C([1.04, 1.12, 60, 40]) });
  // 10 work something out = Okafor's nine years
  add((ctx, t, s) => { black(ctx, '#140F10'); bigText(ctx, '"WORK SOMETHING OUT"', t, s.t0 + 0.05, 620, { color: GOLD, size: 66, stroke: true });
    if (s.dt > 2.0) { label(ctx, 'OKAFOR · 1998', t, s.t0 + 2.0, '#9AA3B8', 400); bigText(ctx, 'MONTH ' + Math.min(108, 1 + Math.floor((s.dt - 2.0) / 2.6 * 107)) + ' / 108', t, s.t0 + 2.1, 800, { color: RED, size: 84, stroke: true }); }
    if (s.dt > 3.8) bigText(ctx, '9 YEARS OF PAYMENTS', t, s.t0 + 3.8, 960, { color: CREAM, size: 54 }); }, { in: 'flash', cam: C([1.0, 1.08]) });
  // 11 where are the rules? in writing?
  add((ctx, t, s) => { lot(ctx, t, { lMood: 'stern', lGesture: 'point' }); quote(ctx, '"The rules? In writing?"', t, s.t0 + 0.1, 'LEO'); }, { in: DIP(0.3), cam: C([1.04, 1.12, -160, 40]) });
  // 12 paperwork's Monday, answer today
  add((ctx, t, s) => { lot(ctx, t, { rGesture: 'point' }); quote(ctx, '"Paperwork\'s Monday."', t, s.t0 + 0.05, 'RAY'); if (s.dt > 1.2) stamp(ctx, 'ANSWER TODAY', t, s.t0 + 1.2, { fill: RED, y: 1250, size: 62 }); }, { cam: Shots.combine(C([1.04, 1.1, 60, 40]), shake(5, 1.2, 2)) });
  // 13 Okafor by the door, not a word
  add((ctx, t, s) => { lot(ctx, t, { oka: true, oMood: 'stern' }); if (s.dt > 2.6) { dim(ctx, 0.25); label(ctx, 'NOT A WORD', t, s.t0 + 2.6, '#9AA3B8'); } }, { in: DIP(0.4), cam: C([1.0, 1.1, 200, 20]) });
  // 14 answer tonight; Ray taps watch: midnight
  add((ctx, t, s) => { lot(ctx, t, { rGesture: s.dt > 1.6 ? 'pointUp' : null, rMood: 'smirk' }); if (s.dt < 1.6) quote(ctx, '"I\'ll answer tonight."', t, s.t0 + 0.05, 'LEO');
    else { quote(ctx, '"Midnight, kid."', t, s.t0 + 1.6, 'RAY'); stamp(ctx, 'DEADLINE 12:00', t, s.t0 + 3.0, { fill: '#2D4A6E', y: 1250, size: 54 }); } }, { cam: C([1.02, 1.1, 40, 40]) });
  // 15 on break: math on cardboard
  add((ctx, t, s) => { card(ctx, t, 0, 1); label(ctx, 'BREAK · 2:10 AM', t, s.t0 + 0.05, GOLD, 1180); }, { in: DIP(0.5), cam: C([1.0, 1.05]) });
  // 16 first: size
  add((ctx, t, s) => { card(ctx, t, 1, clamp(s.dt / 2.2)); }, { cam: C([1.0, 1.06, 0, 60]) });
  // 17 slipped stop $11 -> $330
  add((ctx, t, s) => { card(ctx, t, 2, clamp((s.dt - 2.6) / 1.4)); if (s.dt < 2.6) label(ctx, 'MY WORST SLIP: -$31 ON A $20 STOP', t, s.t0 + 0.2, CREAM, 1180); }, { cam: C([1.04, 1.1, 0, 60]) });
  // 18 second: room = room / 20
  add((ctx, t, s) => { card(ctx, t, 3, clamp(s.dt / 2.8)); }, { cam: C([1.0, 1.06, 0, 0]) });
  // 19 $600 x 20 = $12,000 of room; Ray never said
  add((ctx, t, s) => { card(ctx, t, 4, clamp(s.dt / 1.8)); if (s.dt > 3.0) stamp(ctx, 'RAY: ???', t, s.t0 + 3.0, { fill: RED, y: 1160, size: 60 }); }, { cam: C([1.02, 1.08, 0, 40]) });
  // 20 third: experience
  add((ctx, t, s) => { card(ctx, t, 5, clamp(s.dt / 3.0)); }, { cam: C([1.0, 1.06, 0, -40]) });
  // 21 Okafor's $2M afternoon came the morning after his best month
  add((ctx, t, s) => { black(ctx, '#140F10'); bigText(ctx, '-$2,000,000', t, s.t0 + 0.05, 640, { color: RED, size: 120, stroke: true });
    if (s.dt > 1.8) bigText(ctx, 'THE MORNING AFTER', t, s.t0 + 1.8, 810, { color: CREAM, size: 64 }); if (s.dt > 3.2) bigText(ctx, 'HIS BEST MONTH', t, s.t0 + 3.2, 910, { color: GOLD, size: 74, stroke: true }); }, { in: 'flash', cam: C([1.0, 1.08]) });
  // 22 fourth: whose rules
  add((ctx, t, s) => { card(ctx, t, s.dt < 2.4 ? 6 : 7, s.dt < 2.4 ? clamp(s.dt / 1.4) : clamp((s.dt - 2.4) / 2.0)); }, { in: DIP(0.3), cam: C([1.0, 1.06, 0, -60]) });
  // 23 Ray's rules lived in his head
  add((ctx, t, s) => { card(ctx, t, 7, 1, { circle: clamp(s.dt / 1.0), circleRow: 6, circleX: 120, circleW: 320 }); if (s.dt > 2.1) stamp(ctx, 'CAN CHANGE ANY TIME', t, s.t0 + 2.1, { fill: RED, y: 1250, size: 48 }); }, { cam: C([1.04, 1.1, 0, -80]) });
  // 24 yes or no?
  add((ctx, t, s) => { brk(ctx, t, 'neutral', 'sad', { lGesture: s.dt > 1.9 ? 'shrug' : null }); quote(ctx, s.dt < 1.9 ? '"Just tell me."' : '"Yes or no?"', t, s.t0 + (s.dt < 1.9 ? 0.4 : 1.9), 'LEO'); }, { in: DIP(0.4), cam: C([1.0, 1.08, -80, 40]) });
  // 25 your notebook, your decision
  add((ctx, t, s) => { brk(ctx, t, 'stern', 'neutral', { oGesture: s.dt > 1.4 ? 'point' : null }); if (s.dt > 1.4) quote(ctx, s.dt < 2.8 ? '"Your notebook."' : '"Your decision."', t, s.t0 + (s.dt < 2.8 ? 1.4 : 2.8), 'OKAFOR'); }, { cam: C([1.04, 1.14, 160, 20]) });
  // 26 back on the forklift: the whole lecture
  add((ctx, t, s) => { warehouse(ctx, t); dim(ctx, 0.3); const fx = lerp(760, 960, clamp(s.dt / 3.5)); forklift(ctx, fx, FLOOR + 40, 0.9, 1);
    P(ctx, 'leoWork', 290, FLOOR + 170, { s: 1.9, mood: 'shock', look: 0.6 }); mug(ctx, 560, FLOOR + 10, 1.0, t); if (s.dt > 2.2) label(ctx, 'THE WHOLE LECTURE', t, s.t0 + 2.2, GOLD); }, { in: 'whip', cam: C([1.0, 1.06, 60, 40]) });
  // 27 Mom: what's thirty?
  add((ctx, t, s) => { home(ctx, t, 'tired', 'neutral'); if (s.dt > 2.6) quote(ctx, '"What\'s thirty?"', t, s.t0 + 2.6, 'MOM'); else label(ctx, 'HOME', t, s.t0 + 0.05, GOLD); }, { in: DIP(0.5), cam: C([1.0, 1.06, 40, 40]) });
  // 28 ten times more what?
  add((ctx, t, s) => { home(ctx, t, 'neutral', 'stern'); quote(ctx, s.dt < 2.7 ? '"Ten times more money."' : '"Ten times more what?"', t, s.t0 + (s.dt < 2.7 ? 1.2 : 2.7), 'MOM'); }, { cam: C([1.04, 1.12, 160, 0]) });
  // 29 ten times more everything, including being wrong
  add((ctx, t, s) => { home(ctx, t, 'sad', 'neutral'); quote(ctx, s.dt < 2.1 ? '"Everything."' : '"Including being wrong."', t, s.t0 + (s.dt < 2.1 ? 0.05 : 2.1), 'LEO'); }, { cam: C([1.04, 1.12, -160, 0]) });
  // 30 what does the notebook say?
  add((ctx, t, s) => { home(ctx, t, 'neutral', 'happy'); quote(ctx, '"What does the notebook say?"', t, s.t0 + 0.6, 'MOM'); }, { cam: C([1.02, 1.1, 120, 0]) });
  // 31 every page: small, slow, written down
  add((ctx, t, s) => { black(ctx, '#2A2118'); notebook(ctx, 500, 800, 1.3, 'EVERY PAGE');
    const W3 = [['SMALL.', 3.3], ['SLOW.', 4.5], ['WRITTEN DOWN.', 5.8]]; W3.forEach(([w, at], i) => { if (s.dt > at) G.text(ctx, w, 500, 640 + i * 170, { size: 96, align: 'center', baseline: 'middle', fam: 'Permanent Marker', weight: 400, color: '#1E3A8A', maxW: 700 }); });
    if (s.dt < 3.3) G.text(ctx, '3 micros · stop · max 2 · grade A', 500, 700, { size: 44, align: 'center', baseline: 'middle', fam: 'Permanent Marker', weight: 400, color: '#5A5A70', maxW: 700 }); }, { in: 'fade', cam: C([1.0, 1.08]) });
  // 32 a fast offer = slow down
  add((ctx, t, s) => { black(ctx, '#0E1118'); bigText(ctx, 'A FAST OFFER', t, s.t0 + 0.05, 620, { color: GOLD, size: 104, stroke: true }); if (s.dt > 1.0) bigText(ctx, "ISN'T A REASON TO HURRY", t, s.t0 + 1.0, 760, { color: '#9AA3B8', size: 50 });
    if (s.dt > 2.3) stamp(ctx, 'SLOW DOWN', t, s.t0 + 2.3, { fill: '#2E7D4F', y: 960, size: 86 }); }, { in: 'flash', cam: C([1.0, 1.06]) });
  // 33 real fund money: contracts, regulators, rules on paper; not a handshake
  add((ctx, t, s) => { rules(ctx, t, { title: 'REAL FUND MONEY', lines: ['CONTRACTS', 'REGULATORS', 'RULES ON PAPER', '', 'A HANDSHAKE BY A CAR'], show: s.dt < 1.1 ? 1 : s.dt < 2.0 ? 2 : s.dt < 4.0 ? 3 : 5, write: 1,
    cross: 4, crossK: clamp((s.dt - 4.6) / 0.6) }); }, { in: DIP(0.4), cam: C([1.0, 1.06, 0, 40]) });
  // 34 if it's real, it waits; if not, I saved myself
  add((ctx, t, s) => { black(ctx, '#0E1118'); bigText(ctx, 'REAL?', t, s.t0 + 0.3, 560, { color: GRN, size: 96, stroke: true }); if (s.dt > 1.4) bigText(ctx, 'IT WILL STILL BE THERE', t, s.t0 + 1.4, 680, { color: CREAM, size: 52 });
    if (s.dt > 3.2) bigText(ctx, 'NOT REAL?', t, s.t0 + 3.2, 860, { color: RED, size: 96, stroke: true }); if (s.dt > 4.2) bigText(ctx, 'I JUST SAVED MYSELF', t, s.t0 + 4.2, 980, { color: CREAM, size: 52 }); }, { cam: C([1.0, 1.06]) });
  // 35 11:58, texted Ray two words
  add((ctx, t, s) => { desk(ctx, t, 'stern', 'phone', DESK, '11:58'); label(ctx, '11:58 PM', t, s.t0 + 0.05, GOLD); if (s.dt > 1.5) label(ctx, 'TWO WORDS', t, s.t0 + 1.5, CREAM, 400); }, { in: DIP(0.5), cam: C([1.0, 1.08, -60, 40]) });
  // 36 not yet
  add((ctx, t, s) => { chat(ctx, t, 'RAY DELANEY', [{ from: 'them', text: 'Midnight, kid.' }, { from: 'me', text: 'Not yet.' }], s.dt < 0.25 ? 1 : 2); }, { in: 'flash', cam: C([1.0, 1.04]) });
  // 37 ten seconds later, phone rang
  add((ctx, t, s) => { callScreen(ctx, t, { name: 'RAY DELANEY', ring: true, time: '11:58 PM' }); if (s.dt > 0.1) stamp(ctx, 'RING', t, s.t0 + 1.2, { fill: RED, y: 1330, size: 60 }); }, { cam: Shots.combine(C([1.0, 1.06]), shake(8, 1.2, 4)) });
  // 38 "not no? interesting. what are you trading Monday?"
  add((ctx, t, s) => { desk(ctx, t, 'neutral', 'phone', DESK, '11:59'); quote(ctx, s.dt < 1.9 ? '"Not no? Interesting."' : '"What are you trading Monday?"', t, s.t0 + (s.dt < 1.9 ? 0.05 : 1.9), 'RAY · ON THE PHONE'); }, { cam: C([1.02, 1.1, -100, 40]) });
  // 39 my model, three micros
  add((ctx, t, s) => { desk(ctx, t, 'stern', 'phone', DESK, '11:59'); quote(ctx, '"My model. Three micros."', t, s.t0 + 0.4, 'LEO'); }, { cam: C([1.04, 1.12, -160, 40]) });
  // 40 he laughed: you want fund money someday?
  add((ctx, t, s) => { desk(ctx, t, 'shock', 'phone', DESK, '11:59'); quote(ctx, s.dt < 1.6 ? '"Fine."' : '"You want fund money someday?"', t, s.t0 + (s.dt < 1.6 ? 0.9 : 1.6), 'RAY · ON THE PHONE'); }, { in: 'whip', cam: C([1.04, 1.12, -100, 40]) });
  // 41 hook: then show me your opening range, kid
  add((ctx, t, s) => { black(ctx, '#0E1118'); bigText(ctx, 'SHOW ME YOUR', t, s.t0 + 0.05, 560, { color: CREAM, size: 84, stroke: true }); bigText(ctx, 'OPENING RANGE', t, s.t0 + 0.4, 700, { color: GOLD, size: 104, stroke: true });
    if (s.dt > 0.9) stamp(ctx, 'KID.', t, s.t0 + 0.9, { fill: RED, y: 900, size: 90 }); if (s.dt > 1.2) label(ctx, 'MONDAY · 9:30', t, s.t0 + 1.2, '#9AA3B8', 1080); }, { in: 'flash', cam: Shots.combine(C([1.0, 1.12]), shake(10, 0.5, 4)) });

  run(SEQ, 21, { next: "What is an opening range, and why does Ray want Leo's?" });
})();
