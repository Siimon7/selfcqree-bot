// NOBODY BELIEVED ME - EP 25 "Rebuild" (9:16). One shot per voiceover line, in order.
(function () {
  const N = globalThis.NBM;
  const { Shots, clamp, lerp, RED, GRN, GOLD, CREAM, FLOOR, P, kitchen, table, warehouse, forklift, mug, notebook,
    stamp, label, quote, dim, black, C, shake, run, bigText, rules, desk, street, laptopClosed,
    sweepScreen, SW_WIN, SW_FAIL, D_STOPRUN, D_RANGE, vwapScreen, microsGrid, maScreen, MA_DOWN, MA_LAG, MA_FLAT, twoCols } = N;
  const SEQ = [];
  const add = (draw, o = {}) => SEQ.push({ draw, in: o.in || 'cut', cam: o.cam || C([1.0, 1.05]) });
  const DIP = (d = 0.4) => ({ type: 'dip', dur: d, color: '#000' });

  // break room: Okafor (right) and Leo (left)
  const brk = (ctx, t, oMood, leoMood, o = {}) => {
    warehouse(ctx, t); dim(ctx, 0.3); forklift(ctx, 880, FLOOR + 40, 0.8, -1);
    P(ctx, 'okafor', 700, FLOOR + 170, { s: 1.9, mood: oMood, face: -1, gesture: o.oGesture, look: o.oLook ?? 0 });
    P(ctx, 'leoWork', 290, FLOOR + 170, { s: 1.9, mood: leoMood, gesture: o.lGesture, look: o.lLook ?? 0 });
    if (o.book) notebook(ctx, 560, FLOOR - 40, 0.28, 'JOURNAL'); else mug(ctx, 560, FLOOR + 10, 1.0, t);
  };
  // kitchen: Mom standing (right), Leo sitting (left), the new notebook on the table
  const home = (ctx, t, mMood, lMood, o = {}) => {
    kitchen(ctx, t, { clock: o.clock || '7:10', warm: true });
    P(ctx, 'mom', 700, 1130, { s: 1.5, pose: 'stand', mood: mMood, face: -1, look: -0.5, gesture: o.mGesture });
    P(ctx, 'leo', 330, 1130, { s: 1.5, pose: 'sit', mood: lMood, look: 0.4 }); table(ctx); notebook(ctx, 540, 1040, 0.3, 'REBUILD');
  };
  // warehouse office: Leo (left), the manager (right)
  const office = (ctx, t, mMood, lMood, o = {}) => {
    warehouse(ctx, t); dim(ctx, 0.4, '20,16,10');
    P(ctx, 'manager', 710, FLOOR + 170, { s: 1.9, mood: mMood, face: -1, gesture: o.mGesture });
    P(ctx, 'leoWork', 300, FLOOR + 170, { s: 1.9, mood: lMood, look: 0.2 });
  };
  const LONGS = ['LONG   -$66', 'LONG   -$62', 'LONG   -$60', 'LONG   -$66', 'LONG   -$64', 'LONG   -$42', 'LONG   -$40', '...', 'LONG   -$30'];
  const MINE = ['MY SIZE', 'MY STOPS', 'WHICH TRADES'], NOTMINE = ['THE CRASH', 'SLIPPAGE', 'THE DIRECTION'];

  // 0 cold open: 27 of 31 losers, same thing in common
  add((ctx, t, s) => { kitchen(ctx, t, { clock: '2:40' }); dim(ctx, 0.35); P(ctx, 'leo', 380, 1130, { s: 1.5, pose: 'sit', mood: 'shock', look: 0.6, lookY: 0.4 }); table(ctx); notebook(ctx, 740, 1040, 0.3, 'JOURNAL');
    bigText(ctx, '27 OF 31', t, s.t0, 420, { color: RED, size: 140, stroke: true }); if (s.dt > 1.3) label(ctx, 'LOSERS · ONE THING IN COMMON', t, s.t0 + 1.3, CREAM, 590); },
    { cam: Shots.combine(C([1.0, 1.08, -40, 40]), shake(10, 0.1, 4)) });
  // 1 I'm Leo; lost a funded account without breaking a rule
  add((ctx, t, s) => { warehouse(ctx, t); dim(ctx, 0.25); P(ctx, 'leoWork', 540, FLOOR + 170, { s: 2.0, mood: 'tired' }); label(ctx, 'LEO · 22 · NIGHT SHIFT', t, s.t0 + 0.05, GOLD);
    if (s.dt > 1.8) label(ctx, 'A NOTEBOOK OF RULES', t, s.t0 + 1.8, CREAM, 400); if (s.dt > 3.5) label(ctx, 'LOST A FUNDED ACCOUNT · 0 RULES BROKEN', t, s.t0 + 3.5, RED, 500); }, { in: 'whip', cam: C([1.0, 1.08, 0, 40]) });
  // 2 all 27 were longs
  add((ctx, t, s) => { rules(ctx, t, { title: 'MY LOSERS', lines: LONGS, show: Math.min(LONGS.length, 2 + Math.floor(s.dt / 0.16)), write: 1, gap: 88 });
    if (s.dt > 0.9) stamp(ctx, '27 LONGS', t, s.t0 + 0.9, { fill: RED, y: 1262, size: 64 }); }, { in: DIP(0.3), cam: C([1.0, 1.06, 0, 30]) });
  // 3 the market had been falling for six weeks
  add((ctx, t, s) => { maScreen(ctx, t, { m: MA_DOWN, k: clamp(0.35 + s.dt / 1.7 * 0.65), mak: 0, title: 'SIX WEEKS' }); if (s.dt > 1.0) stamp(ctx, 'FALLING', t, s.t0 + 1.0, { fill: RED, y: 470, size: 70 }); }, { in: 'whip', cam: C([1.0, 1.06]) });
  // 4 my model buys a sweep under a low, close back above, stop under
  add((ctx, t, s) => { desk(ctx, t, 'neutral', 'think', { data: D_STOPRUN, sub: 'MY MODEL', glow: 'rgba(63,217,138,0.22)' }, '9:31');
    label(ctx, 'SWEEP UNDER A LOW', t, s.t0 + 0.2, GOLD); if (s.dt > 2.0) label(ctx, 'CLOSE BACK ABOVE', t, s.t0 + 2.0, GRN, 400); if (s.dt > 3.2) label(ctx, 'STOP UNDER', t, s.t0 + 3.2, RED, 500); }, { in: DIP(0.3), cam: C([1.0, 1.08, -40, 40]) });
  // 5 in a falling market lows don't get swept, they break
  add((ctx, t, s) => { sweepScreen(ctx, t, { m: SW_FAIL, k: clamp(0.4 + s.dt / 3.8 * 0.6), step: 3, title: 'FALLING MARKET' }); if (s.dt > 3.7) stamp(ctx, 'THEY BREAK', t, s.t0 + 3.7, { fill: RED, y: 470, size: 72 }); }, { in: 'whip', cam: Shots.combine(C([1.0, 1.08]), shake(8, 3.7, 3)) });
  // 6 Okafor split a page into two columns
  add((ctx, t, s) => { brk(ctx, t, 'neutral', 'tired', { book: true, oLook: -0.3 }); label(ctx, 'OKAFOR · THE OLD FORKLIFT DRIVER', t, s.t0 + 0.05, GOLD); if (s.dt > 2.1) label(ctx, 'ONE PAGE · TWO COLUMNS', t, s.t0 + 2.1, CREAM, 400); }, { in: DIP(0.4), cam: C([1.0, 1.08, -40, 40]) });
  // 7 what was yours? what wasn't?
  add((ctx, t, s) => { brk(ctx, t, 'stern', 'neutral', { book: true, oGesture: 'point' }); quote(ctx, s.dt < 2.1 ? '"What was yours?"' : '"What wasn\'t?"', t, s.dt < 2.1 ? s.t0 + 0.1 : s.t0 + 2.1, 'OKAFOR'); }, { cam: C([1.04, 1.12, 160, 30]) });
  // 8 mine: size, stops, which trades
  add((ctx, t, s) => { twoCols(ctx, t, { left: ['MINE', MINE], right: ['NOT MINE', NOTMINE], show: s.dt < 0.8 ? 0 : s.dt < 1.8 ? 1 : s.dt < 2.6 ? 2 : 3 }); }, { in: 'whip', cam: C([1.0, 1.05, 0, 20]) });
  // 9 not mine: crash, slippage, direction
  add((ctx, t, s) => { twoCols(ctx, t, { left: ['MINE', MINE], right: ['NOT MINE', NOTMINE], show: s.dt < 1.1 ? 3 : s.dt < 2.1 ? 4 : s.dt < 3.4 ? 5 : 6 }); }, { cam: C([1.05, 1.1, 0, 20]) });
  // 10 he tapped the second column; nobody chooses the direction
  add((ctx, t, s) => { if (s.dt < 1.8) twoCols(ctx, t, { left: ['MINE', MINE], right: ['NOT MINE', NOTMINE], show: 6, tap: clamp(s.dt / 0.8), tapY: 0 });
    else { brk(ctx, t, 'stern', 'neutral', { oGesture: 'pointUp' }); quote(ctx, '"Nobody chooses the direction."', t, s.t0 + 1.8, 'OKAFOR'); } }, { cam: C([1.02, 1.08, 0, 20]) });
  // 11 did you choose to buy into it?
  add((ctx, t, s) => { brk(ctx, t, 'stern', 'sad', { oGesture: 'think' }); quote(ctx, '"Did you choose to buy into it?"', t, s.t0 + 0.6, 'OKAFOR'); }, { cam: C([1.08, 1.18, 160, 30]) });
  // 12 I had, twenty-seven times
  add((ctx, t, s) => { desk(ctx, t, 'sad', null, { big: '27x', bigCol: RED, sub: 'LONG INTO A FALL', glow: 'rgba(255,77,94,0.3)' }, '3:05'); label(ctx, 'I HAD.', t, s.t0 + 0.05, CREAM); }, { in: DIP(0.3), cam: C([1.0, 1.1, -40, 40]) });
  // 13 he opened a chart and added one line: a moving average
  add((ctx, t, s) => { if (s.dt < 1.0) { brk(ctx, t, 'neutral', 'neutral', { oGesture: 'point' }); label(ctx, 'ONE LINE', t, s.t0 + 0.05, GOLD); }
    else { maScreen(ctx, t, { m: MA_DOWN, k: 1, mak: clamp((s.dt - 1.2) / 1.8), title: 'ONE LINE' }); if (s.dt > 2.5) label(ctx, 'A MOVING AVERAGE', t, s.t0 + 2.5, '#7FB2FF', 1180); } }, { cam: C([1.0, 1.05]) });
  // 14 the average close of the last 20 days; the oldest drops off
  add((ctx, t, s) => { maScreen(ctx, t, { m: MA_DOWN, k: 1, title: '20 DAYS' }); if (s.dt < 3.0) label(ctx, 'AVERAGE OF THE LAST 20 CLOSES', t, s.t0 + 0.4, '#7FB2FF', 1180); else label(ctx, 'NEW DAY IN · OLDEST OUT', t, s.t0 + 3.0, CREAM, 1180); }, { cam: C([1.0, 1.06, 0, 20]) });
  // 15 it predicts nothing; it shows which way the recent past leaned
  add((ctx, t, s) => { brk(ctx, t, 'neutral', 'neutral', { oGesture: 'shrug' }); label(ctx, 'PREDICTS: NOTHING', t, s.t0 + 0.1, RED); if (s.dt > 1.4) label(ctx, 'SHOWS: WHICH WAY IT LEANED', t, s.t0 + 1.4, CREAM, 400); }, { in: DIP(0.3), cam: C([1.0, 1.08, 0, 30]) });
  // 16 price under a falling average: the recent past leans down
  add((ctx, t, s) => { maScreen(ctx, t, { m: MA_DOWN, k: 1, shade: clamp(s.dt / 1.4), title: 'UNDER THE LINE' }); label(ctx, 'PRICE UNDER A FALLING AVG', t, s.t0 + 0.1, GOLD, 1180); if (s.dt > 2.8) stamp(ctx, 'LEANS DOWN', t, s.t0 + 2.8, { fill: RED, y: 470, size: 70 }); }, { in: 'whip', cam: C([1.0, 1.06]) });
  // 17 mine had been under it for six weeks; I never looked
  add((ctx, t, s) => { maScreen(ctx, t, { m: MA_DOWN, k: 1, shade: 1, longs: clamp(s.dt / 1.6), fail: s.dt > 2.0, title: 'MY LONGS' }); if (s.dt > 2.6) stamp(ctx, 'I NEVER LOOKED', t, s.t0 + 2.6, { fill: '#2D4A6E', y: 1180, size: 60 }); }, { cam: C([1.02, 1.08, 0, 20]) });
  // 18 is it a signal? or the weather?
  add((ctx, t, s) => { brk(ctx, t, 'stern', 'neutral', { oGesture: 'think' }); quote(ctx, s.dt < 2.0 ? '"Is it a signal?"' : '"Or is it the weather?"', t, s.dt < 2.0 ? s.t0 + 0.4 : s.t0 + 2.0, 'OKAFOR'); }, { in: DIP(0.3), cam: C([1.04, 1.14, 160, 30]) });
  // 19 do you buy on a cross? or ask: am I swimming against it?
  add((ctx, t, s) => { brk(ctx, t, 'stern', s.dt > 1.2 ? 'think' : 'neutral', { oGesture: 'point', lGesture: s.dt > 1.2 ? 'think' : null });
    quote(ctx, s.dt < 1.1 ? '"Do you buy on a cross?"' : '"Or ask: am I swimming against it?"', t, s.dt < 1.1 ? s.t0 + 0.05 : s.t0 + 1.1, 'OKAFOR'); }, { cam: C([1.02, 1.1, 0, 30]) });
  // 20 then he showed me where it fails
  add((ctx, t, s) => { brk(ctx, t, 'neutral', 'neutral', { oGesture: 'pointUp' }); label(ctx, 'WHERE IT FAILS', t, s.t0 + 0.05, RED); }, { in: 'whip', cam: C([1.0, 1.06, 0, 30]) });
  // 21 it's late: made of old prices, it turns after the market turned
  add((ctx, t, s) => { maScreen(ctx, t, { m: MA_LAG, k: clamp(0.55 + s.dt / 3.0 * 0.45), lag: clamp((s.dt - 2.6) / 1.4), title: 'IT\'S LATE' }); label(ctx, 'MADE OF OLD PRICES', t, s.t0 + 1.2, '#7FB2FF', 1180); }, { in: DIP(0.3), cam: C([1.0, 1.06]) });
  // 22 sideways: flat line, price crosses it again and again, tells you nothing
  add((ctx, t, s) => { maScreen(ctx, t, { m: MA_FLAT, k: clamp(0.45 + s.dt / 4.8 * 0.55), cross: true, title: 'SIDEWAYS' }); if (s.dt > 5.9) stamp(ctx, 'TELLS YOU NOTHING', t, s.t0 + 5.9, { fill: '#2D4A6E', y: 1180, size: 56 }); }, { in: 'whip', cam: C([1.0, 1.06]) });
  // 23 rule sixteen: before the open, check the daily chart
  add((ctx, t, s) => { desk(ctx, t, 'neutral', 'pointUp', { big: 'RULE 16', bigCol: GOLD, sub: 'BEFORE THE OPEN', glow: 'rgba(242,184,75,0.25)' }, '9:05'); if (s.dt > 2.0) label(ctx, 'CHECK THE DAILY CHART', t, s.t0 + 2.0, GOLD); }, { in: DIP(0.4), cam: C([1.0, 1.08, -40, 40]) });
  // 24 under a falling 20-day average: no longs; flat: careful
  add((ctx, t, s) => { rules(ctx, t, { title: 'RULE 16', lines: ['DAILY CHART, BEFORE THE OPEN', 'UNDER A FALLING', '   20-DAY AVERAGE:', 'NO LONGS.', 'FLAT LINE: BE CAREFUL', '   (chop = rule 5)'], show: s.dt < 0.9 ? 2 : s.dt < 2.7 ? 3 : s.dt < 4.3 ? 4 : 6, write: 1 }); }, { in: 'whip', cam: C([1.0, 1.05, 0, 20]) });
  // 25 shorts? new tool: paper first, rule fifteen
  add((ctx, t, s) => { desk(ctx, t, 'smirk', 'shrug', { big: 'SHORTS?', bigCol: CREAM, sub: 'NEW TOOL', glow: 'rgba(120,150,255,0.25)' }, '9:12'); if (s.dt > 1.9) label(ctx, 'RULE 15: PAPER FIRST', t, s.t0 + 1.9, GOLD); }, { in: DIP(0.3), cam: C([1.0, 1.08, -40, 40]) });
  // 26 Marco: so you'll trade less? probably
  add((ctx, t, s) => { street(ctx, t); dim(ctx, 0.25); P(ctx, 'marco', 540, FLOOR + 170, { s: 1.9, mood: 'smirk', gesture: 'phone' }); if (s.dt < 1.8) label(ctx, 'MARCO · MY BEST FRIEND', t, s.t0 + 0.05, GRN);
    else if (s.dt < 3.8) quote(ctx, '"So you\'ll trade less?"', t, s.t0 + 1.8, 'MARCO'); else label(ctx, 'ME: PROBABLY.', t, s.t0 + 3.8, CREAM); }, { in: DIP(0.4), cam: C([1.0, 1.08, 0, 40]) });
  // 27 most boring superpower ever
  add((ctx, t, s) => { street(ctx, t); dim(ctx, 0.25); P(ctx, 'marco', 540, FLOOR + 170, { s: 1.9, mood: 'laugh', gesture: 'shrug' }); quote(ctx, '"Most boring superpower ever."', t, s.t0 + 0.5, 'MARCO'); }, { cam: C([1.06, 1.14, 0, 60]) });
  // 28 the funded account was gone, the challenge fee too
  add((ctx, t, s) => { kitchen(ctx, t, { clock: '11:40' }); P(ctx, 'leo', 380, 1130, { s: 1.5, pose: 'sit', mood: 'tired', look: 0.5 }); table(ctx); laptopClosed(ctx, 760, 1060);
    label(ctx, 'THEN THE MONEY', t, s.t0 + 0.05, GOLD); if (s.dt > 1.4) label(ctx, 'FUNDED ACCOUNT: GONE', t, s.t0 + 1.4, RED, 400); if (s.dt > 3.5) label(ctx, 'CHALLENGE FEE: GONE', t, s.t0 + 3.5, RED, 500); }, { in: DIP(0.5), cam: C([1.0, 1.06, -40, 40]) });
  // 29 a small account of my own: money I can lose and still sleep
  add((ctx, t, s) => { desk(ctx, t, 'neutral', null, { big: 'MY OWN', bigCol: GRN, sub: 'SMALL ACCOUNT', glow: 'rgba(63,217,138,0.25)' }, '11:52'); if (s.dt > 2.1) label(ctx, 'MONEY I CAN LOSE · AND STILL SLEEP', t, s.t0 + 2.1, CREAM); }, { cam: C([1.0, 1.08, -40, 40]) });
  // 30 one micro, $20 stop, again
  add((ctx, t, s) => { microsGrid(ctx, t, 1, 1, { cols: 1, title: '1 MICRO', col: GOLD, foot: '$20 STOP', footCol: GOLD }); if (s.dt > 2.8) stamp(ctx, 'AGAIN.', t, s.t0 + 2.8, { fill: '#2D4A6E', y: 560, size: 70 }); }, { in: 'whip', cam: C([1.0, 1.06]) });
  // 31 Mom saw the new notebook: rebuild
  add((ctx, t, s) => { home(ctx, t, 'neutral', 'neutral'); if (s.dt < 1.7) label(ctx, 'MOM', t, s.t0 + 0.05, GOLD); else label(ctx, 'THE COVER: REBUILD', t, s.t0 + 1.7, CREAM); }, { in: DIP(0.5), cam: C([1.0, 1.06, 40, 40]) });
  // 32 from zero? from what I know
  add((ctx, t, s) => { const leo = s.dt > 2.3; home(ctx, t, leo ? 'happy' : 'sad', leo ? 'smirk' : 'neutral');
    quote(ctx, leo ? '"From what I know."' : '"From zero?"', t, leo ? s.t0 + 2.3 : s.t0 + 1.0, leo ? 'LEO' : 'MOM'); }, { cam: C([1.06, 1.12, 0, 40]) });
  // 33 first week: Monday under a falling average, no longs
  add((ctx, t, s) => { desk(ctx, t, 'neutral', null, { big: 'NO LONGS', bigCol: RED, sub: 'MONDAY · UNDER AVG', glow: 'rgba(255,77,94,0.25)' }, '9:31'); label(ctx, 'FIRST WEEK · 1 MICRO', t, s.t0 + 0.05, GOLD); if (s.dt > 2.8) label(ctx, '0 TRADES', t, s.t0 + 2.8, CREAM, 400); }, { in: DIP(0.4), cam: C([1.0, 1.08, -40, 40]) });
  // 34 Wednesday: flat line, chop across VWAP, rule five, nothing
  add((ctx, t, s) => { vwapScreen(ctx, t, { data: D_RANGE, upto: clamp(0.4 + s.dt / 4.0 * 0.6), cross: true, crossMax: 3, title: 'WEDNESDAY' }); if (s.dt > 4.2) stamp(ctx, 'RULE 5 · NOTHING', t, s.t0 + 4.2, { fill: '#2D4A6E', y: 470, size: 60 }); }, { in: 'whip', cam: C([1.0, 1.06]) });
  // 35 Thursday: back above the average; a sweep, a close back above; +$40
  add((ctx, t, s) => { desk(ctx, t, s.dt > 4.5 ? 'happy' : 'neutral', null, { data: SW_WIN.d, upto: clamp(0.5 + s.dt / 4.5 * 0.5), sub: 'THURSDAY', glow: 'rgba(63,217,138,0.25)' }, '9:44');
    label(ctx, 'BACK ABOVE THE AVERAGE', t, s.t0 + 0.1, GRN); if (s.dt > 2.6) label(ctx, 'SWEEP · CLOSE BACK ABOVE', t, s.t0 + 2.6, CREAM, 400); if (s.dt > 4.5) stamp(ctx, '+$40', t, s.t0 + 4.5, { fill: '#2E7D4F', x: 740, y: 860, size: 72 }); }, { in: DIP(0.3), cam: C([1.0, 1.08, -40, 40]) });
  // 36 Friday a stop -$20; week +$20 before fees; not a comeback, a start
  add((ctx, t, s) => { const wk = s.dt > 3.4; desk(ctx, t, wk ? 'smirk' : 'tired', null, { big: wk ? '+$20' : '-$20', bigCol: wk ? GRN : RED, sub: wk ? 'WEEK · BEFORE FEES' : 'FRIDAY · STOP', glow: wk ? 'rgba(63,217,138,0.25)' : 'rgba(255,77,94,0.25)' }, wk ? '4:10' : '9:52');
    if (s.dt > 6.0) label(ctx, 'NOT A COMEBACK. A START.', t, s.t0 + 6.0, GOLD); }, { cam: C([1.0, 1.08, -40, 40]) });
  // 37 Friday night the warehouse manager called me into his office
  add((ctx, t, s) => { office(ctx, t, 'neutral', 'neutral', { mGesture: 'point' }); label(ctx, 'FRIDAY NIGHT · THE MANAGER', t, s.t0 + 0.05, GOLD); }, { in: DIP(0.5), cam: C([1.0, 1.08, 0, 40]) });
  // 38 shift lead, days, more money
  add((ctx, t, s) => { office(ctx, t, 'happy', s.dt > 1.6 ? 'shock' : 'neutral', { mGesture: 'thumbsUp' }); quote(ctx, s.dt < 1.6 ? '"Shift lead."' : '"Days. More money."', t, s.dt < 1.6 ? s.t0 + 0.4 : s.t0 + 1.6, 'MANAGER'); }, { cam: C([1.04, 1.14, 160, 30]) });
  // 39 hook: an hour later Ray called: quit that job, kid
  add((ctx, t, s) => { street(ctx, t); dim(ctx, 0.35); P(ctx, 'leo', 540, FLOOR + 170, { s: 1.9, mood: s.dt > 2.5 ? 'shock' : 'neutral', gesture: 'phone' });
    if (s.dt < 2.4) label(ctx, 'AN HOUR LATER · RAY, THE FUND GUY', t, s.t0 + 0.05, GOLD); else quote(ctx, '"Quit that job, kid."', t, s.t0 + 2.4, 'RAY');
    if (s.dt > 3.1) stamp(ctx, 'TWO OFFERS', t, s.t0 + 3.1, { fill: RED, y: 1160, size: 72 }); }, { in: 'flash', cam: Shots.combine(C([1.02, 1.14, 0, 60]), shake(8, 3.1, 4)) });

  run(SEQ, 25, { next: 'Shift lead, or quit and trade full time?' });
})();
