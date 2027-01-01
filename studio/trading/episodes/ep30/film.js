// NOBODY BELIEVED ME - EP 30 FINALE "Somebody Believed Me" (9:16). One shot per voiceover line, in order.
(function () {
  const N = globalThis.NBM;
  const { G, Shots, clamp, lerp, ease, RED, GRN, GOLD, CREAM, INK, FLOOR, P, kitchen, table, warehouse, forklift, mug, hall, street, phone, candles,
    stamp, label, quote, dim, black, C, shake, run, bigText, desk, notebook, ledger, weekBars, chat, pitBadge, D_FAIL, SW_WIN } = N;
  const SEQ = [];
  const add = (draw, o = {}) => SEQ.push({ draw, in: o.in || 'cut', cam: o.cam || C([1.0, 1.05]) });
  const DIP = (d = 0.4) => ({ type: 'dip', dur: d, color: '#000' });
  const PJ = { baseline: 'middle', fam: 'Permanent Marker', weight: 400 };
  const ORANGE = '#E0832F', GREEN = '#2E7D4F', BLUE = '#2D4A6E';

  // break room: Leo left, the new kid (green hoodie) right
  const brk = (ctx, t, lMood, kMood, o = {}) => {
    warehouse(ctx, t); dim(ctx, o.day ? 0.12 : 0.28); forklift(ctx, 940, FLOOR + 40, 0.8, -1);
    P(ctx, 'newKid', o.kX ?? 740, FLOOR + 170, { s: 1.8, mood: kMood, face: -1, gesture: o.kG, look: o.kLook ?? -0.5, lookY: o.kLookY ?? 0 });
    P(ctx, 'leoWork', 260, FLOOR + 170, { s: 1.85, mood: lMood, gesture: o.lG, look: 0.5 });
    if (o.pad) notebook(ctx, o.padX ?? 500, 1010, 0.2, o.pad);
    else if (o.mug !== false) mug(ctx, 500, FLOOR + 10, 1.0, t);
  };
  // our kitchen: Leo sitting left, Mom right
  const kit = (ctx, t, lMood, mMood, o = {}) => {
    kitchen(ctx, t, { clock: o.clock || '7:20', warm: true, day: o.day });
    P(ctx, 'mom', 760, 1180, { s: 1.4, mood: mMood, face: -1, look: -0.5, gesture: o.momG });
    P(ctx, 'leo', 280, 1130, { s: 1.5, pose: 'sit', mood: lMood, look: 0.5, gesture: o.lG });
    table(ctx); mug(ctx, 520, 1060, 0.6, t);
  };
  // Leo alone at the kitchen table (phone or notebook)
  const alone = (ctx, t, mood, o = {}) => {
    kitchen(ctx, t, { clock: o.clock || '9:00', day: o.day, warm: true });
    P(ctx, 'leo', 380, 1130, { s: 1.5, pose: 'sit', mood, gesture: o.g, look: 0.5, lookY: o.lookY ?? 0.3 }); table(ctx);
    if (o.pad) notebook(ctx, 660, 1010, 0.22, o.pad);
    if (o.badge) pitBadge(ctx, t, 830, 1020, 0.18, { rot: 0.2 });
  };
  // Okafor at home, on the phone, in his doorway
  const okHome = (ctx, t, mood, o = {}) => {
    hall(ctx, t, 0.8); P(ctx, 'okafor', 540, FLOOR + 160, { s: 1.9, mood, gesture: 'phone', look: o.look ?? 0.2 });
  };
  // the whole table: Leo, Okafor sitting; Mom, Marco standing
  const table4 = (ctx, t, o = {}) => {
    kitchen(ctx, t, { clock: '7:40', warm: true });
    P(ctx, 'marco', 120, 1180, { s: 1.25, mood: o.mc || 'laugh', look: 0.5 });
    P(ctx, 'mom', 880, 1180, { s: 1.3, mood: o.mom || 'happy', face: -1, look: -0.6 });
    P(ctx, 'okafor', 640, 1130, { s: 1.45, pose: 'sit', mood: o.ok || 'happy', face: -1, look: -0.5 });
    P(ctx, 'leo', 340, 1130, { s: 1.45, pose: 'sit', mood: o.leo || 'happy', look: 0.6 });
    table(ctx, true); pitBadge(ctx, t, 500, 1050, 0.16, { rot: 0.15 });
  };
  const q2 = (ctx, t, s, at, a, b, whoA, whoB) => quote(ctx, s.dt < at ? a : b, t, s.dt < at ? s.t0 + 0.1 : s.t0 + at, s.dt < at ? whoA : (whoB || whoA));
  const page = (ctx, t, title, rows, show, o = {}) => {
    black(ctx, '#2A2118'); notebook(ctx, 520, 790, 0.95, title);
    rows.slice(0, show).forEach(([l, c], i) => G.text(ctx, l, 270, (o.y0 || 600) + i * (o.gap || 120), { ...PJ, size: o.size || 58, color: c || INK, maxW: 540 }));
  };
  const LEDGER = [['6 CHALLENGES', -900, 'fees · four blown in eleven days'], ['1 PAYOUT', 405, 'after the firm\'s split'], ['MY OWN ACCOUNT', 310, 'months of 1-3 micros, after fees']];
  const QUESTION = [['WHAT WOULD YOU TELL'], ['A KID WITH FOUR'], ['BLOWN ACCOUNTS?', '#B0283A']];
  const redPhone = (ctx, t, k) => { black(ctx, '#10131C'); phone(ctx, 540, 800, 1.35, (c) => { c.fillStyle = '#0B0E16'; c.fillRect(-205, -430, 410, 860);
    candles(c, D_FAIL, -190, -330, 380, 420, clamp(k));
    ['RSI', 'MACD', 'BANDS', 'STOCH', '+6 MORE'].forEach((w, i) => G.text(c, w, -170 + (i % 3) * 130, 160 + Math.floor(i / 3) * 60, { size: 24, baseline: 'middle', fam: 'Bungee', weight: 400, color: i < 4 ? '#FF6A5A' : '#9AA3B8' }));
    G.text(c, 'ACCOUNT FAILED', 0, -380, { size: 30, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: RED }); }); };

  // 0 cold open: "I blew four accounts in eleven days."
  add((ctx, t, s) => { brk(ctx, t, 'shock', 'sad', { kLook: -0.3 }); bigText(ctx, '"FOUR ACCOUNTS IN ELEVEN DAYS."', t, s.t0, 440, { color: GOLD, size: 54, stroke: true });
    if (s.dt > 2.9) label(ctx, 'A NEW KID · TO MY FACE', t, s.t0 + 2.9, CREAM, 1180); }, { cam: Shots.combine(C([1.0, 1.06, 0, 40]), shake(8, 0.1, 3)) });
  // 1 I'm Leo; that used to be my sentence; four prop accounts; nobody believed me
  add((ctx, t, s) => { warehouse(ctx, t); dim(ctx, 0.2); P(ctx, 'leoWork', 540, FLOOR + 170, { s: 2.0, mood: s.dt < 2.6 ? 'smirk' : 'sad' }); label(ctx, 'LEO', t, s.t0 + 0.05, GOLD);
    if (s.dt > 1.0 && s.dt < 2.6) label(ctx, 'MY SENTENCE, ONCE', t, s.t0 + 1.0, CREAM, 400);
    if (s.dt > 2.6) stamp(ctx, s.dt < 4.2 ? '4 ACCOUNTS BLOWN' : 'NOBODY BELIEVED ME', t, s.dt < 4.2 ? s.t0 + 2.6 : s.t0 + 4.2, { fill: RED, y: 1150, size: 56 }); },
    { in: 'whip', cam: C([1.0, 1.08, 0, 40]) });
  // 2 months after Okafor retired; first, where I am now
  add((ctx, t, s) => { alone(ctx, t, 'neutral', { day: true, clock: '8:10', pad: 'SUNDAY', badge: true }); label(ctx, s.dt < 2.2 ? 'MONTHS AFTER OKAFOR RETIRED' : 'WHERE I AM NOW', t, s.dt < 2.2 ? s.t0 + 0.05 : s.t0 + 2.2, s.dt < 2.2 ? CREAM : GOLD); },
    { in: DIP(0.5), cam: C([1.0, 1.08, 60, 40]) });
  // 3 shift lead; day shift; the job pays the rent
  add((ctx, t, s) => { warehouse(ctx, t); dim(ctx, 0.08); P(ctx, 'dave', 760, FLOOR + 120, { s: 1.5, mood: 'smirk', face: -1, look: -0.5 });
    P(ctx, 'leoWork', 320, FLOOR + 170, { s: 1.85, mood: 'happy', gesture: s.dt > 1.0 ? 'pointUp' : null, look: 0.5 }); label(ctx, 'SHIFT LEAD · DAYS', t, s.t0 + 0.05, GOLD);
    if (s.dt > 2.2) stamp(ctx, 'THE JOB PAYS THE RENT', t, s.t0 + 2.2, { fill: BLUE, y: 1180, size: 54 }); }, { in: 'whip', cam: C([1.0, 1.07, 0, 40]) });
  // 4 I still trade: 1-3 micros, one hour before work
  add((ctx, t, s) => { desk(ctx, t, 'neutral', null, { data: SW_WIN.d, upto: clamp(0.4 + s.dt / 3.4 * 0.6), sub: '1-3 MICROS', glow: 'rgba(120,150,255,0.22)' }, '9:31');
    if (s.dt > 2.3) label(ctx, 'ONE HOUR · BEFORE WORK', t, s.t0 + 2.3, GOLD); }, { in: DIP(0.3), cam: C([1.0, 1.08, -40, 40]) });
  // 5 a new challenge, with money I can lose and still sleep
  add((ctx, t, s) => { desk(ctx, t, 'smirk', null, { big: 'CHALLENGE #6', bigCol: GOLD, sub: 'RISK CAPITAL ONLY', glow: 'rgba(242,184,75,0.25)' }, '9:05');
    if (s.dt > 0.9) label(ctx, 'MONEY I CAN LOSE · AND STILL SLEEP', t, s.t0 + 0.9, CREAM); }, { cam: C([1.02, 1.1, -40, 40]) });
  // 6 progress is slow: green, red, mostly just a row
  add((ctx, t, s) => { weekBars(ctx, t, [120, -80, 40, -60, 60], clamp(s.dt / 3.6), { title: 'FIVE WEEKS', days: ['WK 1', 'WK 2', 'WK 3', 'WK 4', 'WK 5'] });
    if (s.dt > 3.8) stamp(ctx, 'JUST A ROW', t, s.t0 + 3.8, { fill: BLUE, y: 1180, size: 66 }); }, { in: 'whip', cam: C([1.0, 1.05, 0, 20]) });
  // 7 Sunday: the whole ledger; every dollar, not the screenshot
  add((ctx, t, s) => { alone(ctx, t, 'think', { clock: '10:40', pad: 'LEDGER', lookY: 0.5 }); label(ctx, 'SUNDAY · EVERY DOLLAR', t, s.t0 + 0.05, GOLD);
    if (s.dt > 3.4) stamp(ctx, 'NOT THE SCREENSHOT', t, s.t0 + 3.4, { fill: RED, y: 1180, size: 56 }); }, { in: DIP(0.4), cam: C([1.0, 1.1, 80, 40]) });
  // 8 six challenges, one payout, months of small trades
  add((ctx, t, s) => { ledger(ctx, t, LEDGER, s.dt < 1.4 ? 0.34 : s.dt < 2.6 ? 0.67 : 1); }, { in: 'whip', cam: C([1.0, 1.05, 0, 40]) });
  // 9 total: still a little down; not rich; but still here
  add((ctx, t, s) => { ledger(ctx, t, LEDGER, 1, { total: true }); if (s.dt > 3.6) stamp(ctx, 'STILL HERE', t, s.t0 + 3.6, { fill: GREEN, y: 1120, size: 70 }); },
    { cam: Shots.combine(C([1.0, 1.08, 0, 60]), shake(5, 3.6, 2)) });
  // 10 Mom doesn't ask if I'm rich; she asks how my day was; she listens
  add((ctx, t, s) => { kit(ctx, t, s.dt < 1.0 ? 'neutral' : 'happy', 'happy', { clock: '6:40' }); if (s.dt < 1.0) label(ctx, 'MOM', t, s.t0 + 0.05, GOLD);
    if (s.dt > 1.0) quote(ctx, '"How was your day?"', t, s.t0 + 1.0, 'MOM'); if (s.dt > 2.9) label(ctx, 'AND SHE LISTENS', t, s.t0 + 2.9, CREAM, 1180); }, { in: DIP(0.5), cam: C([1.0, 1.08, 0, 40]) });
  // 11 Marco paid off his card; still on paper every morning
  add((ctx, t, s) => { street(ctx, t); P(ctx, 'marco', 480, FLOOR, { s: 1.6, mood: 'laugh', gesture: s.dt < 1.6 ? 'cheer' : null, look: 0.3 }); if (s.dt > 1.6) notebook(ctx, 690, 1000, 0.2, 'DAY 92');
    label(ctx, 'MARCO · MY BEST FRIEND', t, s.t0 + 0.05, GOLD); if (s.dt > 0.9 && s.dt < 1.7) stamp(ctx, 'CARD: PAID OFF', t, s.t0 + 0.9, { fill: GREEN, y: 1180, size: 60 });
    if (s.dt > 1.7) label(ctx, 'STILL ON PAPER', t, s.t0 + 1.7, CREAM, 1180); }, { in: 'whip', cam: C([1.0, 1.08, 0, 40]) });
  // 12 Dave filled his first notebook: page one, for my brother
  add((ctx, t, s) => { warehouse(ctx, t); dim(ctx, 0.15); P(ctx, 'dave', 360, FLOOR + 160, { s: 1.75, mood: s.dt < 2.8 ? 'neutral' : 'sad', look: 0.5 });
    notebook(ctx, 720, 930, 0.42, s.dt < 1.5 ? 'DAY 30 / 30' : 'FOR MY BROTHER'); label(ctx, 'DAVE · FROM WORK', t, s.t0 + 0.05, ORANGE); }, { in: 'whip', cam: C([1.0, 1.07, 60, 40]) });
  // 13 Okafor calls every Sunday; never about money
  add((ctx, t, s) => { alone(ctx, t, 'happy', { day: true, clock: '10:00', g: 'phone', badge: true }); label(ctx, 'EVERY SUNDAY · OKAFOR', t, s.t0 + 0.05, GOLD);
    if (s.dt > 2.6) stamp(ctx, 'NEVER ABOUT MONEY', t, s.t0 + 2.6, { fill: BLUE, y: 1260, size: 56 }); }, { in: DIP(0.4), cam: C([1.0, 1.08, 60, 40]) });
  // 14 he asks: what did the journal say?
  add((ctx, t, s) => { okHome(ctx, t, 'smirk', { t0: s.t0 }); quote(ctx, '"What did the journal say?"', t, s.t0 + 0.3, 'OKAFOR · RETIRED · ON THE PHONE'); }, { in: 'whip', cam: C([1.04, 1.12, 0, 40]) });
  // 15 one night in the break room: the kid in the green hoodie
  add((ctx, t, s) => { warehouse(ctx, t); dim(ctx, 0.3); P(ctx, 'leoWork', 260, FLOOR + 170, { s: 1.85, mood: 'neutral', look: 0.6 }); mug(ctx, 500, FLOOR + 10, 1.0, t);
    const w = ease.outCubic(clamp((s.dt - 0.6) / 1.6)); P(ctx, 'newKid', lerp(1200, 740, w), FLOOR + 170, { s: 1.8, mood: 'sad', face: -1, look: -0.5, pose: w < 1 ? 'walk' : 'stand' });
    label(ctx, 'ONE NIGHT · THE BREAK ROOM', t, s.t0 + 0.05, GOLD); }, { in: 'flash', cam: C([1.0, 1.08, 0, 40]) });
  // 16 twenty; night shift; a phone full of red
  add((ctx, t, s) => { brk(ctx, t, 'think', 'sad', { kG: s.dt > 1.7 ? 'phone' : null, kLookY: s.dt > 1.7 ? 0.4 : 0 }); label(ctx, '20 · NIGHT SHIFT', t, s.t0 + 0.05, CREAM);
    if (s.dt > 2.0) stamp(ctx, 'A PHONE FULL OF RED', t, s.t0 + 2.0, { fill: RED, y: 1180, size: 56 }); }, { cam: C([1.04, 1.12, 140, 40]) });
  // 17 ten indicators, RSI, no stops
  add((ctx, t, s) => { redPhone(ctx, t, s.dt / 1.8); if (s.dt > 2.1) stamp(ctx, 'NO STOPS', t, s.t0 + 2.1, { fill: RED, y: 1195, size: 76 }); }, { in: 'whip', cam: C([1.0, 1.06, 0, 20]) });
  // 18 my friends say I'm an idiot; nobody believes me
  add((ctx, t, s) => { brk(ctx, t, s.dt < 2.4 ? 'neutral' : 'shock', 'sad', { kG: s.dt < 2.4 ? 'shrug' : null });
    q2(ctx, t, s, 2.4, '"My friends say I\'m an idiot."', '"Nobody believes me."', 'THE KID'); }, { in: DIP(0.3), cam: C([1.04, 1.12, 140, 40]) });
  // 19 I wanted to give him all nineteen rules
  add((ctx, t, s) => { brk(ctx, t, 'think', 'sad', { pad: 'MY RULES', padX: 470 }); label(ctx, 'ALL 19 RULES?', t, s.t0 + 0.4, GOLD);
    if (s.dt > 2.0) stamp(ctx, 'EVERY ANSWER I HAD', t, s.t0 + 2.0, { fill: BLUE, y: 1180, size: 56 }); }, { cam: C([1.04, 1.12, -100, 40]) });
  // 20 then I heard Okafor: answers he'll forget, questions he has to live with
  add((ctx, t, s) => { warehouse(ctx, t); dim(ctx, 0.3, '60,40,10'); forklift(ctx, 920, FLOOR + 40, 0.8, -1);
    P(ctx, 'okafor', 730, FLOOR + 170, { s: 1.85, mood: 'smirk', face: -1, gesture: 'pointUp', look: -0.4 }); P(ctx, 'leoWork', 270, FLOOR + 170, { s: 1.85, mood: 'think', look: 0.5 });
    if (s.dt < 1.8) label(ctx, 'OKAFOR · IN MY HEAD', t, s.t0 + 0.05, GOLD);
    if (s.dt > 1.8) q2(ctx, t, s, 3.6, '"Answers he\'ll forget."', '"Questions he has to live with."', 'OKAFOR'); }, { in: 'flash', cam: C([1.02, 1.1, 60, 40]) });
  // 21 so I took out the spare notebook; I always carry one
  add((ctx, t, s) => { brk(ctx, t, 'happy', 'shock', { pad: 'DAY 1 / 30', padX: lerp(360, 500, ease.outCubic(clamp(s.dt / 1.0))), lG: 'point' }); label(ctx, 'THE SPARE NOTEBOOK', t, s.t0 + 0.3, GOLD); },
    { in: DIP(0.3), cam: C([1.02, 1.1, 0, 40]) });
  // 22 on the cover: write the truth, even when it's ugly
  add((ctx, t, s) => { page(ctx, t, 'DAY 1 / 30', [['WRITE THE TRUTH,'], ['EVEN WHEN', '#B0283A'], ['IT\'S UGLY.', '#B0283A']], s.dt < 1.7 ? 0 : s.dt < 2.8 ? 1 : 3, { y0: 640, size: 52 }); },
    { in: 'whip', cam: C([1.0, 1.06, 0, 20]) });
  // 23 then I asked him one question
  add((ctx, t, s) => { brk(ctx, t, 'stern', 'neutral', { pad: 'DAY 1 / 30', lG: 'pointUp' }); label(ctx, 'ONE QUESTION', t, s.t0 + 0.3, GOLD); }, { in: DIP(0.3), cam: C([1.04, 1.12, -100, 40]) });
  // 24 where was your stop?
  add((ctx, t, s) => { brk(ctx, t, 'stern', 'shock', { pad: 'DAY 1 / 30' }); bigText(ctx, '"WHERE WAS YOUR STOP?"', t, s.t0 + 0.1, 440, { color: GOLD, size: 58, stroke: true }); },
    { cam: Shots.combine(C([1.06, 1.16, 0, 40]), shake(5, 0.3, 2)) });
  // 25 he stared at his phone; he didn't have one; not on any of them
  add((ctx, t, s) => { brk(ctx, t, 'neutral', s.dt < 1.6 ? 'think' : 'sad', { pad: 'DAY 1 / 30', kG: 'phone', kLookY: 0.4 });
    if (s.dt > 1.6) stamp(ctx, s.dt < 2.8 ? 'NO STOP' : 'NOT ON ANY OF THEM', t, s.dt < 2.8 ? s.t0 + 1.6 : s.t0 + 2.8, { fill: RED, y: 1180, size: 58 }); }, { cam: C([1.04, 1.14, 160, 40]) });
  // 26 that's exactly where I started
  add((ctx, t, s) => { brk(ctx, t, 'smirk', 'sad', { pad: 'DAY 1 / 30' }); label(ctx, 'WHERE I STARTED', t, s.t0 + 0.2, CREAM); }, { cam: C([1.04, 1.12, -100, 40]) });
  // 27 that night I called Okafor; I finally had his answer
  add((ctx, t, s) => { alone(ctx, t, s.dt < 1.8 ? 'neutral' : 'happy', { clock: '11:20', g: 'phone', badge: true }); label(ctx, 'THAT NIGHT · I CALLED OKAFOR', t, s.t0 + 0.05, GOLD);
    if (s.dt > 2.0) stamp(ctx, 'I HAD HIS ANSWER', t, s.t0 + 2.0, { fill: GREEN, y: 1260, size: 56 }); }, { in: DIP(0.5), cam: C([1.0, 1.08, 60, 40]) });
  // 28 his question: what do you tell a kid with four blown accounts?
  add((ctx, t, s) => { page(ctx, t, 'HIS QUESTION', QUESTION, s.dt < 0.9 ? 1 : s.dt < 1.5 ? 2 : 3, { y0: 620, size: 40 }); pitBadge(ctx, t, 780, 1180, 0.32, { rot: 0.15 }); },
    { in: 'whip', cam: C([1.0, 1.06, 0, 20]) });
  // 29 nothing; ask him where his stop was; then hand him a notebook
  add((ctx, t, s) => { alone(ctx, t, 'stern', { clock: '11:21', g: 'phone', badge: true, pad: 'DAY 1 / 30' });
    q2(ctx, t, s, 0.9, '"Nothing."', '"Ask where his stop was. Then hand him a notebook."', 'LEO'); }, { in: DIP(0.3), cam: C([1.04, 1.12, 60, 40]) });
  // 30 Okafor was quiet; then he laughed; now it's your promise, kid
  add((ctx, t, s) => { okHome(ctx, t, s.dt < 2.2 ? 'neutral' : 'laugh', { t0: s.t0 }); if (s.dt < 4.7) label(ctx, 'OKAFOR · ON THE PHONE', t, s.t0 + 0.05, GOLD); if (s.dt < 2.2) label(ctx, 'QUIET', t, s.t0 + 0.4, CREAM, 1180);
    else if (s.dt < 4.7) label(ctx, 'HE LAUGHED', t, s.t0 + 2.2, CREAM, 1180);
    else { quote(ctx, '"Now it\'s your promise, kid."', t, s.t0 + 4.7, 'OKAFOR'); stamp(ctx, 'YOUR PROMISE', t, s.t0 + 5.2, { fill: GREEN, y: 1200, size: 62 }); } },
    { in: 'whip', cam: C([1.02, 1.14, 0, 40]) });
  // 31 Monday 9:30; one micro; the badge by my laptop; stop in before the click
  add((ctx, t, s) => { desk(ctx, t, 'neutral', null, { data: SW_WIN.d, upto: 0.55, sub: 'MONDAY · 1 MICRO', glow: 'rgba(120,150,255,0.22)' }, '9:30');
    if (s.dt > 3.1) pitBadge(ctx, t, 560, 1040, 0.16, { rot: 0.2 }); if (s.dt > 4.8) stamp(ctx, 'STOP IN FIRST', t, s.t0 + 4.8, { fill: BLUE, y: 520, size: 60 }); },
    { in: DIP(0.5), cam: C([1.0, 1.1, -40, 40]) });
  // 32 stop hit; minus twenty; stand up, walk away ten minutes
  add((ctx, t, s) => { if (s.dt < 2.7) { desk(ctx, t, 'tired', null, { big: '-$20', bigCol: RED, sub: 'STOP HIT', glow: 'rgba(255,77,94,0.3)' }, '9:41'); pitBadge(ctx, t, 560, 1040, 0.16, { rot: 0.2 }); }
    else { street(ctx, t); P(ctx, 'leo', lerp(260, 700, clamp((s.dt - 2.7) / 1.6)), FLOOR, { s: 1.4, mood: 'neutral', pose: 'walk' }); label(ctx, 'RULE 4 · WALK AWAY 10 MIN', t, s.t0 + 2.7, CREAM); } },
    { cam: C([1.0, 1.08, -40, 40]) });
  // 33 just a row; not rich; not a genius; still here
  add((ctx, t, s) => { street(ctx, t); P(ctx, 'leo', 540, FLOOR, { s: 1.6, mood: s.dt < 4.8 ? 'smirk' : 'happy', look: 0.2, gesture: s.dt < 4.8 ? 'shrug' : null });
    label(ctx, s.dt < 1.4 ? 'JUST A ROW' : s.dt < 2.7 ? 'NOT RICH' : 'NOT A GENIUS', t, s.dt < 1.4 ? s.t0 + 0.1 : s.dt < 2.7 ? s.t0 + 1.4 : s.t0 + 2.7, CREAM);
    if (s.dt > 4.8) stamp(ctx, 'STILL HERE', t, s.t0 + 4.8, { fill: GREEN, y: 1180, size: 72 }); }, { cam: C([1.0, 1.1, 0, 40]) });
  // 34 Friday the kid sent me a photo: day one, nine trades, all nine written down
  add((ctx, t, s) => { chat(ctx, t, 'THE KID', [{ from: 'them', text: 'DAY 1 / 30' }, { from: 'them', text: '9 trades. 9 stops. 9 written down.' }, { from: 'them', text: 'ugly day. all true.' }], s.dt < 2.1 ? 1 : s.dt < 4.6 ? 2 : 3);
    label(ctx, 'FRIDAY', t, s.t0 + 0.05, GOLD, 250); }, { in: DIP(0.4), cam: C([1.0, 1.06, 0, 20]) });
  // 35 ugly; honest; a start
  add((ctx, t, s) => { brk(ctx, t, 'happy', s.dt < 2.2 ? 'neutral' : 'happy', { day: true, pad: 'DAY 1 / 30', padX: 620 });
    stamp(ctx, s.dt < 1.0 ? 'UGLY' : s.dt < 2.2 ? 'HONEST' : 'A START', t, s.dt < 1.0 ? s.t0 + 0.1 : s.dt < 2.2 ? s.t0 + 1.0 : s.t0 + 2.2, { fill: s.dt < 1.0 ? RED : s.dt < 2.2 ? BLUE : GREEN, y: 1180, size: 74 }); },
    { in: DIP(0.3), cam: C([1.0, 1.08, 0, 40]) });
  // 36 I used to think I needed the whole world to believe me
  add((ctx, t, s) => { table4(ctx, t); if (s.dt > 1.0) label(ctx, 'THE WHOLE WORLD?', t, s.t0 + 1.0, GOLD); }, { in: DIP(0.6), cam: C([1.0, 1.06, 0, 40]) });
  // 37 nobody believed me; then one person did
  add((ctx, t, s) => { table4(ctx, t, { ok: 'happy', leo: 'happy' }); bigText(ctx, 'NOBODY BELIEVED ME.', t, s.t0 + 0.05, 400, { color: CREAM, size: 56, stroke: true });
    if (s.dt > 1.9) bigText(ctx, 'THEN ONE PERSON DID.', t, s.t0 + 1.9, 500, { color: GOLD, size: 56, stroke: true }); }, { cam: C([1.0, 1.04, 0, 20]) });
  // 38 that was enough
  add((ctx, t, s) => { brk(ctx, t, 'happy', 'happy', { day: true, pad: 'DAY 1 / 30', padX: 620 }); pitBadge(ctx, t, 330, 1010, 0.16, { rot: -0.1 });
    bigText(ctx, 'THAT WAS ENOUGH.', t, s.t0 + 0.1, 440, { color: GOLD, size: 66, stroke: true }); }, { in: 'fade', cam: C([1.0, 1.08, 0, 40]) });

  run(SEQ, 30);
})();
