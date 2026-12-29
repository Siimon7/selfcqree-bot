// NOBODY BELIEVED ME - EP 27 "What Really Happened in '98" (9:16). One shot per voiceover line, in order.
(function () {
  const N = globalThis.NBM;
  const { Shots, G, clamp, lerp, ease, RED, GRN, GOLD, CREAM, FLOOR, P, kitchen, warehouse, forklift, notebook, sink, kettle,
    stamp, label, quote, dim, C, shake, run, bigText, rules, desk, pit, avgDown, twoSides, parkingLot, blackCar, chat, weekBars } = N;
  const SEQ = [];
  const add = (draw, o = {}) => SEQ.push({ draw, in: o.in || 'cut', cam: o.cam || C([1.0, 1.05]) });
  const DIP = (d = 0.4) => ({ type: 'dip', dur: d, color: '#000' });
  const ORANGE = '#E0832F', SIT_Y = FLOOR + 20, SIT_TOP = FLOOR - 50;

  // a wooden pallet (Okafor sits on it in the parking lot)
  const pallet = (ctx, x, top) => { // a stack of pallets in front of whoever sits on it (top = seat height)
    for (let k = 0; top + k * 34 < FLOOR + 262; k++) { const y = top + k * 34; G.rrect(ctx, x - 150, y, 300, 22, 3, { fill: k % 2 ? '#8A6640' : '#9A7448', lw: 5, seed: 3401 + k });
      for (const dx of [-140, -12, 116]) G.rrect(ctx, x + dx, y + 20, 24, 14, 2, { fill: '#6A4A2A', lw: 3, seed: 3410 + k * 3 + dx }); }
  };
  // parking lot by dock 4: Leo (left), Okafor (middle, standing or on the pallet), Ray (right, by the car)
  const lot = (ctx, t, o = {}) => {
    parkingLot(ctx, t); blackCar(ctx, 760, 1130, 0.95);
    P(ctx, 'rival', o.rayX ?? 870, FLOOR + 170, { s: 1.5, mood: o.ray || 'smirk', face: -1, look: o.rayLook ?? -0.5, gesture: o.rayG });
    if (o.leo !== false) P(ctx, 'leoWork', 190, FLOOR + 170, { s: 1.5, mood: o.leo || 'neutral', look: o.leoLook ?? 0.6, gesture: o.leoG });
    if (o.sit) { P(ctx, 'okafor', 530, SIT_Y, { s: 1.5, pose: 'sit', mood: o.ok || 'sad', face: -1, look: o.okLook ?? 0.3, lookY: o.okLookY ?? 0.2, gesture: o.okG }); pallet(ctx, 530, SIT_TOP); }
    else P(ctx, 'okafor', o.okX ?? 530, FLOOR + 170, { s: 1.5, mood: o.ok || 'neutral', face: o.okFace ?? 1, look: o.okLook ?? 0.4, gesture: o.okG });
    if (o.book) notebook(ctx, 190, FLOOR - 40, 0.2, 'REBUILD');
  };
  // flashback: the bond pit, young Okafor (left) and young Ray (right)
  const flash = (ctx, t, okMood, rayMood, o = {}) => {
    pit(ctx, t, { red: o.red, watch: o.watch, board: o.board, boardCol: o.boardCol });
    P(ctx, 'okaforYoung', 320, 1330, { s: 1.35, mood: okMood, gesture: o.okG, sweat: o.sweat || 0, look: 0.5 });
    P(ctx, 'rivalYoung', 770, 1330, { s: 1.35, mood: rayMood, face: -1, gesture: o.rayG, look: -0.5 });
    dim(ctx, 0.22, '60,40,10');
  };
  // break room / floor: Okafor working the forklift, Leo watching
  const brk = (ctx, t, s, oMood, lMood, drive = 0) => {
    warehouse(ctx, t); dim(ctx, 0.2);
    const fx = lerp(760, 940, clamp(drive));
    P(ctx, 'okafor', fx - 40, FLOOR - 50, { s: 1.0, mood: oMood, face: -1, look: 0.4 });
    forklift(ctx, fx, FLOOR + 40, 0.85, -1);
    P(ctx, 'leoWork', 300, FLOOR + 170, { s: 1.9, mood: lMood, look: 0.7 });
  };
  // kitchen at night: Leo (left), Mom (right)
  const momK = (ctx, t, mood, lMood) => { kitchen(ctx, t, { clock: '9:40', warm: true }); P(ctx, 'leo', 260, 1220, { s: 1.35, mood: lMood, look: 0.6 });
    P(ctx, 'mom', 760, 1220, { s: 1.3, face: -1, mood, look: -0.6 }); sink(ctx, t, 760); kettle(ctx, t, 600, 1040, 0.8, 1); };
  const q2 = (ctx, t, s, at, a, b, who, who2) => quote(ctx, s.dt < at ? a : b, t, s.dt < at ? s.t0 + 0.1 : s.t0 + at, s.dt < at ? who : (who2 || who));
  const WEEK = [40, -20, -20, 0, -20];

  // 0 cold open: "It wasn't the market." about '98
  add((ctx, t, s) => { lot(ctx, t, { leo: 'shock', ok: 'stern', ray: 'stern', leoLook: 0.8 }); bigText(ctx, '"IT WASN\'T THE MARKET."', t, s.t0, 450, { color: GOLD, size: 76, stroke: true }); if (s.dt > 1.0) label(ctx, 'RAY · ABOUT 1998', t, s.t0 + 1.0, CREAM, 560);
    if (s.dt > 1.6) stamp(ctx, '-$2,000,000', t, s.t0 + 1.6, { fill: RED, y: 1150, size: 80 }); }, { cam: Shots.combine(C([1.0, 1.05, 0, 40]), shake(8, 1.6, 3)) });
  // 1 I'm Leo, shift lead; my teacher lost two million in one afternoon
  add((ctx, t, s) => { warehouse(ctx, t); dim(ctx, 0.25); P(ctx, 'leoWork', 540, FLOOR + 170, { s: 2.0, mood: 'neutral' }); label(ctx, 'LEO · 22 · SHIFT LEAD', t, s.t0 + 0.05, GOLD);
    if (s.dt > 2.3) stamp(ctx, 'TEACHER: -$2,000,000', t, s.t0 + 2.3, { fill: RED, y: 1150, size: 50 }); }, { in: 'whip', cam: C([1.0, 1.08, 0, 40]) });
  // 2 Monday I asked Okafor, the old forklift driver: why did you go big?
  add((ctx, t, s) => { brk(ctx, t, s, 'neutral', 'think'); if (s.dt < 1.3) label(ctx, 'OKAFOR · THE OLD FORKLIFT DRIVER', t, s.t0 + 0.05, GOLD);
    else quote(ctx, '"Why did you go big?"', t, s.t0 + 2.6, 'LEO'); }, { in: DIP(0.4), cam: C([1.0, 1.08, 40, 40]) });
  // 3 he kept driving; no answer, not even a question
  add((ctx, t, s) => { brk(ctx, t, s, 'stern', 'sad', s.dt / 2.8); if (s.dt > 0.9) stamp(ctx, 'NO ANSWER', t, s.t0 + 0.9, { fill: '#2D4A6E', y: 1150, size: 64 });
    if (s.dt > 2.1) label(ctx, 'NOT EVEN A QUESTION', t, s.t0 + 2.1, CREAM); }, { cam: C([1.02, 1.1, 60, 40]) });
  // 4 Tuesday, the black car was back; Ray, his old rival from the pit
  add((ctx, t, s) => { parkingLot(ctx, t); blackCar(ctx, 760, 1130, 0.95); P(ctx, 'rival', 560, FLOOR + 170, { s: 1.75, mood: 'smirk', face: -1, look: -0.4 });
    label(ctx, 'TUESDAY', t, s.t0 + 0.05, CREAM); if (s.dt > 2.3) label(ctx, 'RAY · HIS OLD RIVAL FROM THE PIT', t, s.t0 + 2.3, GOLD, 400); }, { in: DIP(0.5), cam: C([1.0, 1.08, 40, 40]) });
  // 5 this time Okafor walked out to it; I followed
  add((ctx, t, s) => { const w = ease.inOutQuad(clamp(s.dt / 2.0)); lot(ctx, t, { okX: lerp(120, 530, w), ok: 'stern', leo: s.dt > 2.4 ? 'neutral' : false, ray: 'smirk' });
    if (s.dt > 2.4) label(ctx, 'I FOLLOWED', t, s.t0 + 2.4, CREAM); }, { cam: C([1.0, 1.06, 0, 40]) });
  // 6 Ray: tell him. Or I will.
  add((ctx, t, s) => { lot(ctx, t, { ok: 'sad', ray: 'stern', leo: 'shock' }); q2(ctx, t, s, 1.8, '"Tell him."', '"Or I will."', 'RAY'); }, { cam: C([1.06, 1.14, 120, 40]) });
  // 7 Okafor sat down on a pallet: March '98, my best month ever
  add((ctx, t, s) => { if (s.dt < 2.5) lot(ctx, t, { sit: true, ok: 'sad', ray: 'neutral', leo: 'neutral' });
    else { flash(ctx, t, 'laugh', 'stern', { okG: 'cheer' }); label(ctx, 'CHICAGO · MARCH 1998', t, s.t0 + 2.5, CREAM, 620); if (s.dt > 3.9) stamp(ctx, 'BEST MONTH EVER', t, s.t0 + 3.9, { fill: '#2E7D4F', y: 1150, size: 60 }); } },
    { in: DIP(0.4), cam: C([1.0, 1.08, 0, 40]) });
  // 8 every day in the bond pit: me against Ray, who was up more
  add((ctx, t, s) => { flash(ctx, t, 'smirk', 'smirk', { okG: 'pointUp', rayG: 'pointUp' }); stamp(ctx, 'OKAFOR VS RAY', t, s.t0 + 1.2, { color: GOLD, y: 640, size: 70 });
    if (s.dt > 3.0) label(ctx, 'WHO WAS UP MORE?', t, s.t0 + 3.0, CREAM, 780); }, { in: 'flash', cam: C([1.0, 1.08, 0, 60]) });
  // 9 that morning Ray shouted: lucky month, Okafor
  add((ctx, t, s) => { flash(ctx, t, s.dt > 2.8 ? 'angry' : 'neutral', 'laugh', { rayG: s.dt > 2.6 ? 'point' : null, watch: true });
    if (s.dt > 2.6) quote(ctx, '"Lucky month, Okafor!"', t, s.t0 + 2.6, 'RAY · 1998'); }, { cam: Shots.combine(C([1.04, 1.14, 120, 60]), shake(6, 2.7, 3)) });
  // 10 then bonds started falling; Ray was selling
  add((ctx, t, s) => { flash(ctx, t, 'stern', 'stern', { red: true, rayG: s.dt > 1.9 ? 'point' : null }); label(ctx, 'BONDS FALLING', t, s.t0 + 0.05, RED, 620);
    if (s.dt > 1.9) stamp(ctx, 'RAY: SELL', t, s.t0 + 1.9, { fill: RED, x: 720, y: 760, size: 60, rot: 0.05 }); }, { in: 'whip', cam: C([1.0, 1.08, 0, 60]) });
  // 11 I bought; not because of a plan, because he was selling
  add((ctx, t, s) => { flash(ctx, t, 'angry', 'smirk', { red: true, okG: 'pointUp' }); stamp(ctx, 'BUY', t, s.t0 + 0.1, { fill: '#2E7D4F', x: 330, y: 760, size: 70, rot: -0.05 });
    if (s.dt > 0.8) label(ctx, 'PLAN: NONE', t, s.t0 + 0.8, RED, 640); }, { cam: C([1.04, 1.12, -100, 60]) });
  // 12 every time he sold, I bought more (averaging down)
  add((ctx, t, s) => { avgDown(ctx, t, clamp(0.3 + s.dt / 1.6), { note: 'EVERY SELL OF HIS = A BUY OF MINE' }); }, { in: 'flash', cam: C([1.0, 1.05]) });
  // 13 I wasn't trading bonds; I was trading Ray
  add((ctx, t, s) => { twoSides(ctx, t, { title: '1998 · SAME TRADE', buyer: 'OKAFOR', seller: 'RAY', buyerWho: 'okaforYoung', sellerWho: 'rivalYoung', buySub: 'TO BEAT RAY', sellSub: 'SELLS', price: 'BONDS', buyerMood: 'angry' });
    if (s.dt > 1.7) stamp(ctx, 'TRADING RAY', t, s.t0 + 1.7, { fill: RED, y: 1220, size: 76 }); }, { in: 'whip', cam: Shots.combine(C([1.0, 1.06, 0, 30]), shake(8, 1.7, 3)) });
  // 14 my size wasn't for the market, it was for my pride
  add((ctx, t, s) => { lot(ctx, t, { sit: true, ok: 'sad', ray: 'neutral', leo: 'sad' }); q2(ctx, t, s, 1.8, '"My size wasn\'t for the market."', '"It was for my pride."', 'OKAFOR'); }, { in: DIP(0.4), cam: C([1.04, 1.12, 40, 40]) });
  // 15 Ray: I was trading you too. I just had a stop.
  add((ctx, t, s) => { lot(ctx, t, { sit: true, ok: 'sad', ray: 'neutral', leo: 'neutral', rayLook: -0.7 }); q2(ctx, t, s, 2.9, '"I was trading you too."', '"I just had a stop."', 'RAY'); }, { cam: C([1.06, 1.14, 160, 40]) });
  // 16 I knew that feeling: last month I almost traded a new tool live, because Ray was watching
  add((ctx, t, s) => { desk(ctx, t, s.dt > 3.5 ? 'sad' : 'think', null, { big: 'LIVE?', bigCol: GOLD, sub: 'NEW TOOL', glow: 'rgba(242,184,75,0.25)' }, '9:29');
    label(ctx, 'LAST MONTH', t, s.t0 + 0.05, GOLD); if (s.dt > 3.5) stamp(ctx, 'RAY WAS WATCHING', t, s.t0 + 3.5, { fill: RED, y: 470, size: 54 }); }, { in: DIP(0.3), cam: C([1.0, 1.08, -40, 40]) });
  // 17 Okafor looked at me: who is your trade for?
  add((ctx, t, s) => { lot(ctx, t, { sit: true, ok: 'stern', okLook: -0.7, okLookY: 0, ray: 'neutral', leo: 'neutral' }); quote(ctx, '"Who is your trade for?"', t, s.t0 + 1.4, 'OKAFOR'); }, { in: DIP(0.3), cam: C([1.04, 1.12, -60, 40]) });
  // 18 the market? or a person?
  add((ctx, t, s) => { lot(ctx, t, { sit: true, ok: 'stern', okLook: -0.7, okLookY: 0, ray: 'smirk', leo: 'think' }); q2(ctx, t, s, 0.7, '"The market?"', '"Or a person?"', 'OKAFOR'); }, { cam: C([1.08, 1.16, -60, 40]) });
  // 19 you can't put a stop on pride
  add((ctx, t, s) => { lot(ctx, t, { sit: true, ok: 'stern', okLook: -0.7, okLookY: 0, ray: 'neutral', leo: 'neutral', okG: 'pointUp' }); quote(ctx, '"You can\'t put a stop on pride."', t, s.t0 + 0.9, 'OKAFOR'); }, { cam: C([1.04, 1.12, 40, 40]) });
  // 20 a trade against a person ends when you win, or when you're broke
  add((ctx, t, s) => { lot(ctx, t, { sit: true, ok: 'sad', okLook: -0.7, okLookY: 0, ray: 'sad', leo: 'neutral' }); q2(ctx, t, s, 2.6, '"A trade against a person ends when you win."', '"Or when you\'re broke."', 'OKAFOR');
    if (s.dt > 3.2) stamp(ctx, 'BROKE', t, s.t0 + 3.2, { fill: RED, y: 1150, size: 80 }); }, { cam: Shots.combine(C([1.06, 1.14, 40, 40]), shake(6, 3.2, 3)) });
  // 21 that night I wrote rule eighteen
  add((ctx, t, s) => { desk(ctx, t, 'think', 'typing', { big: 'RULE 18', bigCol: GOLD, sub: 'THAT NIGHT', glow: 'rgba(242,184,75,0.25)' }, '11:52'); }, { in: DIP(0.5), cam: C([1.0, 1.08, -40, 40]) });
  // 22 rule 18: who is this trade for? a person = no trade
  add((ctx, t, s) => { rules(ctx, t, { title: 'RULE 18', lines: ['BEFORE EVERY CLICK:', 'WHO IS THIS TRADE FOR?', '', 'A PERSON = NO TRADE.'], show: s.dt < 2.8 ? 2 : 4, write: 1 }); }, { in: 'whip', cam: C([1.0, 1.05, 0, 20]) });
  // 23 then Ray said: now tell him about the money
  add((ctx, t, s) => { lot(ctx, t, { sit: true, ok: 'sad', ray: 'stern', leo: 'neutral' }); quote(ctx, '"Now tell him about the money."', t, s.t0 + 0.7, 'RAY'); }, { in: DIP(0.4), cam: C([1.04, 1.12, 120, 40]) });
  // 24 Okafor: after the margin call Ray lent me what I owed; I paid it back for nine years
  add((ctx, t, s) => { lot(ctx, t, { sit: true, ok: 'sad', ray: 'neutral', leo: 'neutral' }); q2(ctx, t, s, 3.3, '"After the margin call, Ray lent me what I owed."', '"I paid it back for nine years."', 'OKAFOR');
    if (s.dt > 4.2) stamp(ctx, '9 YEARS', t, s.t0 + 4.2, { fill: '#2D4A6E', y: 1150, size: 72 }); }, { cam: C([1.02, 1.1, 40, 40]) });
  // 25 Ray: I never needed the money
  add((ctx, t, s) => { lot(ctx, t, { sit: true, ok: 'shock', okLook: 0.7, ray: 'neutral', leo: 'shock' }); quote(ctx, '"I never needed the money."', t, s.t0 + 0.6, 'RAY'); }, { in: 'whip', cam: C([1.06, 1.14, 160, 40]) });
  // 26 I lent it for a promise
  add((ctx, t, s) => { lot(ctx, t, { sit: true, ok: 'sad', okLook: 0.7, ray: 'neutral', leo: 'neutral' }); quote(ctx, '"I lent it for a promise."', t, s.t0 + 0.05, 'RAY'); }, { cam: C([1.1, 1.18, 160, 40]) });
  // 27 I asked: what promise?
  add((ctx, t, s) => { lot(ctx, t, { sit: true, ok: 'sad', ray: 'neutral', leo: 'think', leoG: 'shrug' }); quote(ctx, '"What promise?"', t, s.t0 + 0.6, 'LEO'); }, { cam: C([1.06, 1.14, -120, 40]) });
  // 28 Okafor: teach one kid not to do what I did
  add((ctx, t, s) => { lot(ctx, t, { sit: true, ok: 'sad', okLook: -0.7, okLookY: 0, ray: 'neutral', leo: 'neutral' }); quote(ctx, '"Teach one kid not to do what I did."', t, s.t0 + 0.9, 'OKAFOR');
    if (s.dt > 2.6) stamp(ctx, 'THE PROMISE', t, s.t0 + 2.6, { fill: GOLD, y: 1150, size: 70 }); }, { in: DIP(0.6), cam: C([1.04, 1.12, 0, 40]) });
  // 29 Ray: thirty years; I came to see if he kept it
  add((ctx, t, s) => { lot(ctx, t, { sit: true, ok: 'neutral', okLook: 0.7, ray: 'neutral', leo: 'neutral' }); q2(ctx, t, s, 1.6, '"Thirty years."', '"I came to see if he kept it."', 'RAY'); }, { cam: C([1.06, 1.14, 160, 40]) });
  // 30 then Ray looked at me, at the notebook in my hand
  add((ctx, t, s) => { lot(ctx, t, { sit: true, ok: 'neutral', okLook: -0.6, ray: 'smirk', rayLook: -0.9, leo: 'shock', book: true }); if (s.dt > 1.2) label(ctx, 'THE NOTEBOOK', t, s.t0 + 1.2, GOLD); },
    { cam: C([1.04, 1.16, -140, 60]) });
  // 31 and I understood: I was the payment
  add((ctx, t, s) => { warehouse(ctx, t); dim(ctx, 0.5); P(ctx, 'leoWork', 540, FLOOR + 170, { s: 2.1, mood: s.dt > 1.4 ? 'shock' : 'think' }); notebook(ctx, 540, FLOOR - 70, 0.26, 'REBUILD');
    if (s.dt > 1.5) stamp(ctx, 'I WAS THE PAYMENT', t, s.t0 + 1.5, { fill: GOLD, y: 470, size: 60 }); }, { in: 'flash', cam: Shots.combine(C([1.04, 1.16, 0, 40]), shake(8, 1.5, 3)) });
  // 32 Ray held out his hand; this time Okafor took it
  add((ctx, t, s) => { const tk = s.dt > 1.6; lot(ctx, t, { okX: 580, ok: tk ? 'happy' : 'neutral', okLook: 0.5, okG: tk ? 'point' : null, rayX: 780, ray: 'happy', rayG: 'point', leo: tk ? 'happy' : 'neutral' });
    if (tk) label(ctx, 'THIS TIME, HE TOOK IT', t, s.t0 + 1.6, GRN); }, { in: DIP(0.3), cam: C([1.02, 1.12, 120, 40]) });
  // 33 Debt's paid, old man.
  add((ctx, t, s) => { lot(ctx, t, { okX: 580, ok: 'happy', okLook: 0.5, okG: 'point', rayX: 780, ray: 'smirk', rayG: 'point', leo: 'happy' }); quote(ctx, '"Debt\'s paid, old man."', t, s.t0 + 0.05, 'RAY'); }, { cam: C([1.1, 1.18, 160, 40]) });
  // 34 Mom: so you're a promise. Then don't break it.
  add((ctx, t, s) => { momK(ctx, t, s.dt > 3.2 ? 'stern' : 'happy', 'neutral'); if (s.dt < 1.0) label(ctx, 'AT HOME', t, s.t0 + 0.05, GOLD);
    else q2(ctx, t, s, 3.2, '"So you\'re a promise."', '"Then don\'t break it."', 'MOM'); }, { in: DIP(0.5), cam: C([1.0, 1.06, 40, 60]) });
  // 35 my week: 1 micro, $20 stop; +40, a stop, a stop
  add((ctx, t, s) => { const d = s.dt < 3.1 ? 0 : s.dt < 4.4 ? 1 : 2;
    desk(ctx, t, d ? 'neutral' : 'think', null, { big: s.dt < 3.1 ? '1 MICRO' : ['+$40', '-$20', '-$20'][d], bigCol: s.dt < 3.1 ? GOLD : d ? RED : GRN, sub: s.dt < 3.1 ? '$20 STOP' : ['MONDAY', 'TUESDAY', 'WEDNESDAY'][d], glow: d ? 'rgba(255,77,94,0.25)' : 'rgba(63,217,138,0.25)' }, '9:41');
    label(ctx, 'MY WEEK', t, s.t0 + 0.05, GOLD); }, { in: DIP(0.4), cam: C([1.0, 1.08, -40, 40]) });
  // 36 Thursday Dave: beat that. Who's that trade for? Dave. No trade.
  add((ctx, t, s) => { warehouse(ctx, t); dim(ctx, 0.1); P(ctx, 'leoWork', 320, FLOOR + 170, { s: 1.9, mood: s.dt > 4.6 ? 'smirk' : 'think', look: 0.6 }); P(ctx, 'dave', 760, FLOOR + 170, { s: 1.9, mood: 'smirk', look: -0.7, gesture: 'phone' });
    if (s.dt < 2.5) label(ctx, 'THURSDAY · DAVE', t, s.t0 + 0.05, ORANGE); else if (s.dt < 3.2) label(ctx, 'DAVE: "BEAT THAT."', t, s.t0 + 2.5, ORANGE);
    else label(ctx, 'WHO\'S THAT TRADE FOR?', t, s.t0 + 3.2, CREAM); if (s.dt > 4.6) stamp(ctx, 'DAVE = NO TRADE', t, s.t0 + 4.6, { fill: '#2D4A6E', y: 1150, size: 60 }); }, { in: 'whip', cam: C([1.0, 1.08, 0, 40]) });
  // 37 Friday a stop; week -20; all grade A; just a row
  add((ctx, t, s) => { weekBars(ctx, t, WEEK, clamp(0.6 + s.dt / 2.0 * 0.4), { total: true, max: 40, base: 790, dayY: 1050, totalY: 1120 });
    label(ctx, 'MY WEEK', t, s.t0 + 0.05, GOLD); if (s.dt > 3.5) label(ctx, 'ALL GRADE A · JUST A ROW', t, s.t0 + 3.5, CREAM, 380); }, { in: 'whip', cam: C([1.0, 1.05]) });
  // 38 Sunday night Marco texted a photo: day 30 of 30
  add((ctx, t, s) => { chat(ctx, t, 'MARCO', [{ from: 'them', text: '[photo] DAY 30 / 30' }], 1); label(ctx, 'SUNDAY NIGHT', t, s.t0 + 0.05, GOLD); }, { in: DIP(0.4), cam: C([1.0, 1.04]) });
  // 39 hook: tomorrow I tell you what I decided. Don't be mad.
  add((ctx, t, s) => { kitchen(ctx, t, { clock: '11:48' }); dim(ctx, 0.2); P(ctx, 'leo', 540, 1240, { s: 1.6, mood: s.dt > 2.9 ? 'shock' : 'think', gesture: 'phone' });
    q2(ctx, t, s, 2.9, '"Tomorrow I tell you what I decided."', '"Don\'t be mad."', 'MARCO'); if (s.dt > 3.0) stamp(ctx, 'DECIDED WHAT?', t, s.t0 + 3.0, { fill: RED, y: 1150, size: 76 }); },
    { in: 'flash', cam: Shots.combine(C([1.04, 1.16, 0, 60]), shake(8, 3.0, 4)) });

  run(SEQ, 27, { next: 'What did Marco decide after 30 days?' });
})();
