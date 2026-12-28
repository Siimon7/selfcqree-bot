// NOBODY BELIEVED ME - EP 26 "The Shift Lead" (9:16). One shot per voiceover line, in order.
(function () {
  const N = globalThis.NBM;
  const { Shots, clamp, RED, GRN, GOLD, CREAM, FLOOR, P, kitchen, warehouse, forklift, mug, notebook, sink, envelope,
    stamp, label, quote, dim, C, shake, run, bigText, rules, desk, street, parkingLot, blackCar, callScreen,
    microsGrid, weekBars, incomeLines, dayStrip } = N;
  const SEQ = [];
  const add = (draw, o = {}) => SEQ.push({ draw, in: o.in || 'cut', cam: o.cam || C([1.0, 1.05]) });
  const DIP = (d = 0.4) => ({ type: 'dip', dur: d, color: '#000' });
  const ORANGE = '#E0832F', BLUE = '#5A7FB8';

  // break room: Okafor (right) and Leo (left)
  const brk = (ctx, t, oMood, leoMood, o = {}) => {
    warehouse(ctx, t); dim(ctx, 0.3); forklift(ctx, 880, FLOOR + 40, 0.8, -1);
    P(ctx, 'okafor', 700, FLOOR + 170, { s: 1.9, mood: oMood, face: -1, gesture: o.oGesture, look: o.oLook ?? 0 });
    P(ctx, 'leoWork', 290, FLOOR + 170, { s: 1.9, mood: leoMood, gesture: o.lGesture, look: o.lLook ?? 0 });
    if (o.book) notebook(ctx, 560, FLOOR - 40, 0.28, 'JOURNAL'); else mug(ctx, 560, FLOOR + 10, 1.0, t);
  };
  // warehouse office: Leo (left), the manager (right)
  const office = (ctx, t, mMood, lMood, o = {}) => {
    warehouse(ctx, t); dim(ctx, 0.4, '20,16,10');
    P(ctx, 'manager', 710, FLOOR + 170, { s: 1.9, mood: mMood, face: -1, gesture: o.mGesture });
    P(ctx, 'leoWork', 300, FLOOR + 170, { s: 1.9, mood: lMood, look: 0.2, gesture: o.lGesture });
  };
  // Leo on the phone in the street at night
  const leoPhone = (ctx, t, mood) => { street(ctx, t); dim(ctx, 0.35); P(ctx, 'leo', 540, FLOOR + 170, { s: 1.9, mood, gesture: 'phone' }); };
  // Ray by his black car
  const ray = (ctx, t, mood, o = {}) => { parkingLot(ctx, t); blackCar(ctx, 720, 1130, 1.0);
    P(ctx, 'rival', o.leo ? 640 : 470, FLOOR + 170, { s: 1.8, mood, face: -1, look: -0.5, gesture: o.gesture });
    if (o.leo) P(ctx, 'leoWork', 260, FLOOR + 170, { s: 1.8, mood: o.leo, look: 0.4 }); };
  // kitchen: Leo (left) and Mom at the sink (right)
  const momSink = (ctx, t, mood, o = {}) => { kitchen(ctx, t, { clock: '7:40', day: true }); P(ctx, 'leo', 260, 1220, { s: 1.35, mood: o.leo || 'neutral', look: 0.6 });
    P(ctx, 'mom', 760, 1220, { s: 1.3, face: -1, mood, look: -0.6, lookY: -0.2 }); sink(ctx, t, 760); };
  const q2 = (ctx, t, s, at, a, b, who) => quote(ctx, s.dt < at ? a : b, t, s.dt < at ? s.t0 + 0.1 : s.t0 + at, who);
  const TIMES = ['9:31   SWEEP', '9:44   SWEEP', '10:05  SWEEP', '9:40   SWEEP', '10:12  SWEEP', '9:38   SWEEP', '10:21  SWEEP'];
  const NIGHTS = [[5, 6.5, 'SHIFT', ORANGE], [9.5, 10.5, 'TRADE', GRN], [11, 17, 'SLEEP', BLUE], [21, 23, 'SHIFT', ORANGE]];
  const DAYS = [[5, 7.5, 'SLEEP', BLUE], [9.5, 10.5, 'TRADE', GRN], [11, 19.5, 'SHIFT', ORANGE], [22, 23, 'SLEEP', BLUE]];

  // 0 cold open: two offers in one hour, a raise or quit
  add((ctx, t, s) => { leoPhone(ctx, t, s.dt > 3.0 ? 'shock' : 'neutral');
    bigText(ctx, 'TWO OFFERS', t, s.t0, 440, { color: GOLD, size: 110, stroke: true }); if (s.dt > 1.9) stamp(ctx, 'A RAISE', t, s.t0 + 1.9, { fill: '#2E7D4F', x: 300, y: 1130, size: 60, rot: -0.05 }); if (s.dt > 3.0) stamp(ctx, 'OR QUIT', t, s.t0 + 3.0, { fill: RED, x: 680, y: 1130, size: 60, rot: 0.05 }); },
    { cam: Shots.combine(C([1.0, 1.05]), shake(8, 3.0, 3)) });
  // 1 I'm Leo; lost a funded account; one tiny contract
  add((ctx, t, s) => { warehouse(ctx, t); dim(ctx, 0.25); P(ctx, 'leoWork', 540, FLOOR + 170, { s: 2.0, mood: 'tired' }); label(ctx, 'LEO · 22 · NIGHT SHIFT', t, s.t0 + 0.05, GOLD);
    if (s.dt > 2.8) label(ctx, 'LOST A FUNDED ACCOUNT', t, s.t0 + 2.8, RED, 400); if (s.dt > 5.3) stamp(ctx, 'NOW: 1 MICRO', t, s.t0 + 5.3, { fill: '#2D4A6E', y: 1150, size: 56 }); }, { in: 'whip', cam: C([1.0, 1.08, 0, 40]) });
  // 2 the manager offered shift lead, days, $5 more an hour
  add((ctx, t, s) => { office(ctx, t, 'happy', s.dt > 3.8 ? 'shock' : 'neutral', { mGesture: 'point' });
    q2(ctx, t, s, 2.9, '"Shift lead."', '"Days. Five dollars more an hour."', 'THE MANAGER'); if (s.dt > 4.2) stamp(ctx, '+$5 / HOUR', t, s.t0 + 4.2, { fill: '#2E7D4F', y: 1150, size: 64 }); }, { in: DIP(0.4), cam: C([1.02, 1.1, 120, 30]) });
  // 3 an hour later Ray called: quit that job, kid
  add((ctx, t, s) => { if (s.dt < 2.8) { callScreen(ctx, t, { name: 'RAY DELANEY', sub: 'THE FUND GUY', ring: true, time: '10:14 PM' }); label(ctx, 'AN HOUR LATER', t, s.t0 + 0.05, GOLD); }
    else { ray(ctx, t, 'smirk', { gesture: 'phone' }); quote(ctx, '"Quit that job, kid."', t, s.t0 + 2.8, 'RAY'); } }, { in: 'whip', cam: C([1.0, 1.06]) });
  // 4 real traders don't punch a clock
  add((ctx, t, s) => { ray(ctx, t, 'smirk', { gesture: 'phone' }); quote(ctx, '"Real traders don\'t punch a clock."', t, s.t0 + 0.05, 'RAY'); }, { cam: C([1.06, 1.14, -60, 40]) });
  // 5 is your fund hiring? no. all day for the screen
  add((ctx, t, s) => { leoPhone(ctx, t, s.dt > 1.4 ? 'think' : 'neutral');
    if (s.dt < 1.4) quote(ctx, '"Is your fund hiring?"', t, s.t0 + 0.05, 'LEO'); else quote(ctx, '"No. But you\'d have all day for the screen."', t, s.t0 + 1.4, 'RAY'); }, { in: 'whip', cam: C([1.04, 1.12, 0, 50]) });
  // 6 how did your fund do since the crash? don't ask
  add((ctx, t, s) => { ray(ctx, t, s.dt > 1.8 ? 'stern' : 'smirk', { gesture: 'phone' });
    if (s.dt < 1.8) label(ctx, 'ME: SINCE THE CRASH?', t, s.t0 + 0.05, CREAM); else quote(ctx, '"Don\'t ask."', t, s.t0 + 1.8, 'RAY'); }, { cam: C([1.08, 1.18, -60, 40]) });
  // 7 Saturday I asked Okafor, the old forklift driver
  add((ctx, t, s) => { brk(ctx, t, 'neutral', 'tired'); label(ctx, 'SATURDAY', t, s.t0 + 0.05, CREAM); if (s.dt > 0.9) label(ctx, 'OKAFOR · THE OLD FORKLIFT DRIVER', t, s.t0 + 0.9, GOLD, 400); }, { in: DIP(0.5), cam: C([1.0, 1.08, -40, 40]) });
  // 8 how many months has trading paid your bills?
  add((ctx, t, s) => { brk(ctx, t, 'stern', 'neutral', { oGesture: 'think' }); quote(ctx, '"How many months has trading paid your bills?"', t, s.t0 + 0.6, 'OKAFOR'); }, { cam: C([1.04, 1.14, 160, 30]) });
  // 9 zero; one payout in half a year
  add((ctx, t, s) => { brk(ctx, t, 'neutral', 'sad', { book: true }); stamp(ctx, 'ZERO MONTHS', t, s.t0 + 0.05, { fill: RED, y: 1140, size: 80 }); if (s.dt > 1.3) label(ctx, 'ONE PAYOUT · HALF A YEAR', t, s.t0 + 1.3, CREAM); },
    { cam: Shots.combine(C([1.0, 1.08, -80, 30]), shake(8, 0.05, 3)) });
  // 10 and your paycheck? every two weeks, same number
  add((ctx, t, s) => { brk(ctx, t, 'neutral', 'think', { oGesture: 'point' }); if (s.dt < 1.6) quote(ctx, '"And your paycheck?"', t, s.t0 + 0.05, 'OKAFOR');
    else label(ctx, 'EVERY 2 WEEKS · SAME NUMBER', t, s.t0 + 1.6, GRN); }, { cam: C([1.02, 1.1, 0, 30]) });
  // 11 two lines on cardboard: salary flat, boring, always there
  add((ctx, t, s) => { incomeLines(ctx, t, { k1: clamp((s.dt - 1.0) / 3.0), k2: 0 }); }, { in: 'whip', cam: C([1.0, 1.05, 0, 20]) });
  // 12 trading: up, down, nothing for weeks, some months below zero
  add((ctx, t, s) => { incomeLines(ctx, t, { k1: 1, k2: clamp(s.dt / 3.6), hiNeg: s.dt > 3.9 }); if (s.dt > 4.0) stamp(ctx, 'BELOW ZERO', t, s.t0 + 4.0, { fill: RED, x: 340, y: 1290, size: 56 }); }, { cam: C([1.02, 1.07, 0, 20]) });
  // 13 trading income is not a salary; you can't pay rent with an average
  add((ctx, t, s) => { brk(ctx, t, 'stern', 'neutral', { oGesture: 'pointUp' }); q2(ctx, t, s, 2.9, '"Trading income is not a salary."', '"You can\'t pay rent with an average."', 'OKAFOR'); }, { in: DIP(0.3), cam: C([1.04, 1.12, 160, 30]) });
  // 14 if the market has to pay your rent, how will you trade?
  add((ctx, t, s) => { brk(ctx, t, 'stern', s.dt > 3.0 ? 'sad' : 'neutral', { oGesture: 'think' }); quote(ctx, '"If the market has to pay your rent, how will you trade?"', t, s.t0 + 1.2, 'OKAFOR'); }, { cam: C([1.08, 1.18, 160, 30]) });
  // 15 like my first four accounts: bigger, faster, scared
  add((ctx, t, s) => { desk(ctx, t, s.dt > 3.4 ? 'shock' : 'sad', null, { big: '4 ACCOUNTS', bigCol: RED, sub: '11 DAYS', glow: 'rgba(255,77,94,0.32)' }, '3:12');
    if (s.dt > 2.2) label(ctx, 'BIGGER', t, s.t0 + 2.2, RED); if (s.dt > 2.8) label(ctx, 'FASTER', t, s.t0 + 2.8, RED, 400); if (s.dt > 3.5) label(ctx, 'SCARED', t, s.t0 + 3.5, RED, 500); },
    { in: DIP(0.3), cam: Shots.combine(C([1.0, 1.1, -40, 40]), shake(6, 2.2, 3)) });
  // 16 money you need is not risk capital; a job keeps it that way
  add((ctx, t, s) => { brk(ctx, t, 'neutral', 'neutral', { oGesture: 'point' }); if (s.dt < 1.9) quote(ctx, '"Money you need is not risk capital."', t, s.t0 + 0.05, 'OKAFOR');
    else quote(ctx, '"A job keeps it that way."', t, s.t0 + 1.9, 'OKAFOR'); }, { in: DIP(0.3), cam: C([1.02, 1.1, 100, 30]) });
  // 17 Ray isn't all wrong; more screen time helps
  add((ctx, t, s) => { brk(ctx, t, 'neutral', 'neutral', { lGesture: 'shrug', lLook: 0.5 }); quote(ctx, '"Ray isn\'t all wrong. More screen time helps."', t, s.t0 + 0.3, 'LEO'); }, { cam: C([1.04, 1.12, -140, 30]) });
  // 18 he nodded; how much screen time does your model need?
  add((ctx, t, s) => { brk(ctx, t, s.dt < 1.1 ? 'smirk' : 'stern', 'neutral', { oGesture: s.dt > 1.1 ? 'think' : null }); if (s.dt < 1.1) label(ctx, '*NOD*', t, s.t0 + 0.05, CREAM);
    else quote(ctx, '"How much screen time does your model need?"', t, s.t0 + 1.1, 'OKAFOR'); }, { cam: C([1.06, 1.14, 160, 30]) });
  // 19 the journal: almost every trade 9:30 to 10:30
  add((ctx, t, s) => { rules(ctx, t, { title: 'MY TRADES · TIME', lines: TIMES, show: Math.min(TIMES.length, 2 + Math.floor(s.dt / 0.3)), write: 1, gap: 92 });
    if (s.dt > 2.5) stamp(ctx, '9:30 - 10:30', t, s.t0 + 2.5, { fill: '#2E7D4F', y: 1262, size: 62 }); }, { in: 'whip', cam: C([1.0, 1.06, 0, 30]) });
  // 20 one hour
  add((ctx, t, s) => { dayStrip(ctx, t, [[9.5, 10.5, 'TRADE', GRN]], 1, { title: 'ONE HOUR', titleCol: GOLD, hi: 0, foot: '9:30 - 10:30' }); }, { cam: C([1.04, 1.1]) });
  // 21 when does the day shift start? eleven
  add((ctx, t, s) => { brk(ctx, t, 'neutral', s.dt > 1.35 ? 'happy' : 'neutral', { oGesture: 'think' }); q2(ctx, t, s, 1.35, '"When does the day shift start?"', '"Eleven."', s.dt < 1.35 ? 'OKAFOR' : 'LEO'); }, { in: DIP(0.3), cam: C([1.02, 1.08, 0, 30]) });
  // 22 then you're a full-time trader, for one hour a day
  add((ctx, t, s) => { brk(ctx, t, 'happy', 'smirk', { oGesture: 'pointUp' }); q2(ctx, t, s, 3.0, '"Then you\'re a full-time trader."', '"For one hour a day."', 'OKAFOR'); }, { cam: C([1.06, 1.14, 160, 30]) });
  // 23 rule thirteen asks: did I sleep?
  add((ctx, t, s) => { desk(ctx, t, 'tired', null, { big: 'SLEPT?', bigCol: GOLD, sub: 'RULE 13', glow: 'rgba(242,184,75,0.25)' }, '9:05'); label(ctx, 'THE CHECKLIST', t, s.t0 + 0.05, GOLD); }, { in: DIP(0.3), cam: C([1.0, 1.08, -40, 40]) });
  // 24 on nights, most of my no's were sleep
  add((ctx, t, s) => { dayStrip(ctx, t, NIGHTS, clamp(s.dt / 1.2), { title: 'ON NIGHTS', hi: 1, foot: 'MOST "NO"s: SLEEP', footCol: RED }); }, { in: 'whip', cam: C([1.0, 1.05]) });
  // 25 quit when the journal says so, for a long time; not when a man in a suit does
  add((ctx, t, s) => { brk(ctx, t, 'stern', 'neutral', { oGesture: 'point', book: true }); q2(ctx, t, s, 2.6, '"Quit when the journal says so. For a long time."', '"Not when a man in a suit does."', 'OKAFOR'); }, { in: DIP(0.3), cam: C([1.04, 1.12, 140, 30]) });
  // 26 Mom: your father quit a job once, for a sure thing
  add((ctx, t, s) => { momSink(ctx, t, 'sad'); if (s.dt < 1.0) label(ctx, 'MOM', t, s.t0 + 0.05, GOLD); else q2(ctx, t, s, 2.5, '"Your father quit a job once."', '"For a sure thing."', 'MOM'); }, { in: DIP(0.5), cam: C([1.0, 1.06, 40, 60]) });
  // 27 we ate rice for a year; take the job
  add((ctx, t, s) => { momSink(ctx, t, s.dt > 1.6 ? 'stern' : 'sad', { leo: s.dt > 1.6 ? 'neutral' : 'sad' }); q2(ctx, t, s, 1.6, '"We ate rice for a year."', '"Take the job."', 'MOM'); }, { cam: C([1.06, 1.14, 120, 60]) });
  // 28 Monday I said yes
  add((ctx, t, s) => { office(ctx, t, 'happy', 'smirk', { mGesture: 'thumbsUp' }); label(ctx, 'MONDAY', t, s.t0 + 0.05, CREAM); if (s.dt > 0.8) stamp(ctx, 'SHIFT LEAD', t, s.t0 + 0.8, { fill: '#2E7D4F', y: 1150, size: 72 }); }, { in: DIP(0.4), cam: C([1.0, 1.08, 0, 40]) });
  // 29 Dave: so now you're my boss?
  add((ctx, t, s) => { warehouse(ctx, t); dim(ctx, 0.1); P(ctx, 'leoWork', 320, FLOOR + 170, { s: 1.9, mood: s.dt > 2.8 ? 'smirk' : 'neutral', look: 0.6 }); P(ctx, 'dave', 760, FLOOR + 170, { s: 1.9, mood: 'smirk', look: -0.7, gesture: s.dt > 2.0 ? 'point' : null });
    if (s.dt < 2.0) label(ctx, 'DAVE · THE CYNIC FROM MY SHIFT', t, s.t0 + 0.05, ORANGE); else quote(ctx, '"So now you\'re my boss?"', t, s.t0 + 2.0, 'DAVE'); }, { in: 'whip', cam: C([1.0, 1.08, 0, 40]) });
  // 30 Marco: you're turning into my dad
  add((ctx, t, s) => { street(ctx, t); dim(ctx, 0.25); P(ctx, 'marco', 540, FLOOR + 170, { s: 1.9, mood: s.dt > 1.8 ? 'laugh' : 'smirk', gesture: s.dt > 1.8 ? 'shrug' : 'phone' });
    if (s.dt < 1.8) label(ctx, 'MARCO · MY BEST FRIEND', t, s.t0 + 0.05, GRN); else quote(ctx, '"You\'re turning into my dad."', t, s.t0 + 1.8, 'MARCO'); }, { in: DIP(0.3), cam: C([1.0, 1.08, 0, 40]) });
  // 31 first week of days: seven hours of sleep; checklist yes yes yes
  add((ctx, t, s) => { desk(ctx, t, s.dt > 3.2 ? 'happy' : 'neutral', null, { big: s.dt > 3.2 ? 'YES YES YES' : 'SLEPT: 7H', bigCol: GRN, sub: 'RULE 13', glow: 'rgba(63,217,138,0.25)' }, '9:10');
    label(ctx, 'FIRST WEEK OF DAYS', t, s.t0 + 0.4, GOLD); if (s.dt > 1.8) label(ctx, '7 HOURS OF SLEEP', t, s.t0 + 1.8, CREAM, 400); }, { in: DIP(0.4), cam: C([1.0, 1.08, -40, 40]) });
  // 32 one micro, $20 stop, 9:30 to 10:30
  add((ctx, t, s) => { microsGrid(ctx, t, 1, 1, { cols: 1, title: '1 MICRO', col: GOLD, foot: '$20 STOP', footCol: GOLD }); if (s.dt > 2.1) stamp(ctx, '9:30 - 10:30', t, s.t0 + 2.1, { fill: '#2D4A6E', y: 1180, size: 60 }); }, { in: 'whip', cam: C([1.0, 1.06]) });
  // 33 Monday +40; Tuesday under the falling average, no longs
  add((ctx, t, s) => { const tue = s.dt > 1.3; desk(ctx, t, tue ? 'neutral' : 'happy', null, { big: tue ? 'NO LONGS' : '+$40', bigCol: tue ? RED : GRN, sub: tue ? 'TUESDAY · UNDER AVG' : 'MONDAY', glow: tue ? 'rgba(255,77,94,0.25)' : 'rgba(63,217,138,0.25)' }, tue ? '9:33' : '9:52'); }, { in: DIP(0.3), cam: C([1.0, 1.08, -40, 40]) });
  // 34 Wed stop, Thu stop, Fri +40; week +40 before fees
  add((ctx, t, s) => { weekBars(ctx, t, [40, 0, -20, -20, 40], clamp(0.4 + s.dt / 3.8 * 0.6), { total: true, max: 40, base: 790, dayY: 1050, totalY: 1120 });
    label(ctx, 'FIRST WEEK OF DAYS', t, s.t0 + 0.05, GOLD); if (s.dt > 5.6) label(ctx, 'BEFORE FEES · ALL GRADE A', t, s.t0 + 5.6, CREAM, 380); }, { in: 'whip', cam: C([1.0, 1.05]) });
  // 35 Friday, the paycheck; same day as always; a little bigger
  add((ctx, t, s) => { warehouse(ctx, t); dim(ctx, 0.2); P(ctx, 'leoWork', 420, FLOOR + 170, { s: 2.0, mood: s.dt > 3.4 ? 'happy' : 'neutral', look: 0.6 }); envelope(ctx, 790, 1000, 0.7);
    label(ctx, 'FRIDAY · PAYCHECK', t, s.t0 + 0.05, GOLD); if (s.dt > 1.9) label(ctx, 'SAME DAY AS ALWAYS', t, s.t0 + 1.9, CREAM, 400); if (s.dt > 3.4) stamp(ctx, 'A LITTLE BIGGER', t, s.t0 + 3.4, { fill: '#2E7D4F', y: 1180, size: 56 }); }, { in: DIP(0.3), cam: C([1.0, 1.08, 0, 40]) });
  // 36 rule seventeen
  add((ctx, t, s) => { rules(ctx, t, { title: 'RULE 17', lines: ['THE JOB PAYS THE RENT.', '', 'TRADING MONEY STAYS', '   MONEY I CAN LOSE.'], show: s.dt < 2.6 ? 1 : 4, write: 1 }); }, { in: 'whip', cam: C([1.0, 1.05, 0, 20]) });
  // 37 Saturday, Ray's black car outside the warehouse
  add((ctx, t, s) => { ray(ctx, t, 'smirk'); label(ctx, 'SATURDAY', t, s.t0 + 0.05, CREAM); if (s.dt > 0.9) label(ctx, 'RAY · THE FUND GUY', t, s.t0 + 0.9, GOLD, 400); }, { in: DIP(0.5), cam: C([1.0, 1.08, 40, 40]) });
  // 38 you took the job; smarter than your teacher at your age
  add((ctx, t, s) => { ray(ctx, t, 'smirk', { leo: 'neutral' }); q2(ctx, t, s, 1.4, '"You took the job."', '"Smarter than your teacher at your age."', 'RAY'); }, { cam: C([1.04, 1.12, 60, 40]) });
  // 39 hook: ask him why he went big in '98; it wasn't the market
  add((ctx, t, s) => { ray(ctx, t, 'stern', { leo: s.dt > 1.5 ? 'shock' : 'neutral' }); q2(ctx, t, s, 1.5, '"Ask him why he went big in \'98."', '"It wasn\'t the market."', 'RAY');
    if (s.dt > 1.9) stamp(ctx, 'WHY?', t, s.t0 + 1.9, { fill: RED, y: 1150, size: 100 }); }, { in: 'flash', cam: Shots.combine(C([1.04, 1.16, 60, 60]), shake(8, 1.9, 4)) });

  run(SEQ, 26, { next: 'Why did Okafor really go big in 1998?' });
})();
