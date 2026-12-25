// NOBODY BELIEVED ME - EP 23 "Crash Day" (9:16). One shot per voiceover line, in order.
(function () {
  const N = globalThis.NBM;
  const { G, Shots, clamp, RED, GRN, GOLD, CREAM, INK, FLOOR, P, kitchen, table, warehouse, forklift, mug,
    stamp, label, quote, dim, black, C, shake, run, bigText, rules, chat, desk, callScreen, street, phone,
    orScreen, OR_CRASH, econCalendar, cardMath, accountPanel, laptopClosed, spreadLadder, slipScreen, tvSet, sweepScreen, SW_FAIL } = N;
  const SEQ = [];
  const add = (draw, o = {}) => SEQ.push({ draw, in: o.in || 'cut', cam: o.cam || C([1.0, 1.05]) });
  const DIP = (d = 0.4) => ({ type: 'dip', dur: d, color: '#000' });
  const RED_DIM = (ctx) => dim(ctx, 0.18, '60,0,0');

  // break room: Okafor (right) and Leo (left)
  const brk = (ctx, t, oMood, leoMood, o = {}) => {
    warehouse(ctx, t); dim(ctx, 0.3); forklift(ctx, 880, FLOOR + 40, 0.8, -1);
    P(ctx, 'okafor', 700, FLOOR + 170, { s: 1.9, mood: oMood, face: -1, gesture: o.oGesture, look: o.oLook ?? 0 });
    P(ctx, 'leoWork', 290, FLOOR + 170, { s: 1.9, mood: leoMood, gesture: o.lGesture, look: o.lLook ?? 0 });
    mug(ctx, 560, FLOOR + 10, 1.0, t);
  };
  const crash = (ctx, t, k, title, o = {}) => orScreen(ctx, t, { m: OR_CRASH, k, title, ...o });
  const LIVE = { big: 'LIVE', bigCol: RED, sub: 'CRASH DAY', glow: 'rgba(255,77,94,0.25)' };
  const R0 = [{ from: 'them', text: "How'd you do, kid?" }];

  // 0 cold open: 9:31, the first minute fell more than a whole normal day
  add((ctx, t, s) => { crash(ctx, t, clamp(0.022 + s.dt / 4.6 * 0.08), '9:31', { span: 16 }); RED_DIM(ctx);
    stamp(ctx, '9:31', t, s.t0 + 0.05, { fill: RED, y: 470, size: 110 }); if (s.dt > 2.0) label(ctx, '1 MINUTE > A WHOLE NORMAL DAY', t, s.t0 + 2.0, CREAM, 1150); },
    { cam: Shots.combine(C([1.0, 1.12]), shake(14, 0.1, 6)) });
  // 1 I'm Leo
  add((ctx, t, s) => { warehouse(ctx, t); dim(ctx, 0.25); P(ctx, 'leoWork', 540, FLOOR + 170, { s: 2.0, mood: 'neutral' }); label(ctx, 'LEO · 22 · NIGHT SHIFT', t, s.t0 + 0.05, GOLD);
    if (s.dt > 1.9) label(ctx, 'FUNDED · 15 RULES', t, s.t0 + 1.9, CREAM, 400); if (s.dt > 4.0) label(ctx, 'AFTER BLOWING 4 ACCOUNTS', t, s.t0 + 4.0, RED, 470); }, { in: 'whip', cam: C([1.0, 1.08, 0, 40]) });
  // 2 9:25, calendar checked, no red news
  add((ctx, t, s) => { econCalendar(ctx, t, [{ time: '8:30', ev: 'NOTHING BIG', imp: 'low' }, { time: '10:00', ev: 'NOTHING BIG', imp: 'low' }, { time: '14:00', ev: 'NOTHING BIG', imp: 'low' }], clamp((s.dt - 0.3) / 1.6), { title: 'MONDAY · 9:25' });
    if (s.dt > 3.0) stamp(ctx, 'NO RED NEWS', t, s.t0 + 3.0, { fill: '#2E7D4F', y: 1080, size: 62 }); }, { in: DIP(0.3), cam: C([1.0, 1.05]) });
  // 3 slept, ate, head here: yes; three micros, $60 a stop
  add((ctx, t, s) => { if (s.dt < 3.1) rules(ctx, t, { title: 'RULE 13 · CHECKLIST', lines: ['SLEPT?      YES', 'ATE?        YES', 'HEAD HERE?  YES'], show: s.dt < 0.9 ? 1 : s.dt < 1.8 ? 2 : 3, write: 1 });
    else N.microsGrid(ctx, t, 3, 1, { title: '3 MICROS', sub: '10-PT STOP', col: GRN, foot: '$60 A STOP', footCol: GRN }); }, { cam: C([1.0, 1.05, 0, 20]) });
  // 4 then a headline hit; nobody agreed which one
  add((ctx, t, s) => { black(ctx, '#0E1118'); bigText(ctx, 'HEADLINE?', t, s.t0 + 0.05, 620, { color: RED, size: 110, stroke: true });
    if (s.dt > 1.4) bigText(ctx, 'NOBODY AGREED WHICH', t, s.t0 + 1.4, 800, { color: CREAM, size: 56, stroke: true }); }, { in: 'flash', cam: Shots.combine(C([1.0, 1.1]), shake(10, 0.05, 3)) });
  // 5 my screen looked broken; it jumped
  add((ctx, t, s) => { crash(ctx, t, clamp(0.05 + s.dt / 3.4 * 0.12), '9:32', { span: 16 }); if (s.dt > 2.2) stamp(ctx, 'IT JUMPED', t, s.t0 + 2.2, { fill: RED, y: 1140, size: 72 }); },
    { in: 'whip', cam: Shots.combine(C([1.0, 1.08]), shake(9, 2.2, 4)) });
  // 6 the spread: gap between best buy and best sell, usually one tick
  add((ctx, t, s) => { spreadLadder(ctx, t, { ticks: 1, title: 'A NORMAL MORNING' }); if (s.dt > 0.6) label(ctx, 'BEST SELL  vs  BEST BUY', t, s.t0 + 0.6, GOLD, 1100); }, { in: DIP(0.3), cam: C([1.0, 1.05]) });
  // 7 that morning, twelve ticks
  add((ctx, t, s) => { spreadLadder(ctx, t, { ticks: 1 + Math.round(11 * clamp((s.dt - 0.3) / 1.0)), thin: 0.3, title: 'THAT MORNING' }); }, { cam: Shots.combine(C([1.0, 1.08]), shake(8, 1.2, 3)) });
  // 8 fewer orders waiting, price skipped levels
  add((ctx, t, s) => { spreadLadder(ctx, t, { ticks: 12, thin: clamp(0.3 + s.dt / 2.0 * 0.7), title: 'FEWER ORDERS WAITING' }); if (s.dt > 1.8) stamp(ctx, 'EMPTY LEVELS', t, s.t0 + 1.8, { fill: RED, y: 800, size: 64 }); }, { cam: C([1.04, 1.1]) });
  // 9 a touched stop becomes a market order: the next price there is
  add((ctx, t, s) => { black(ctx, '#0E1118'); bigText(ctx, 'STOP TOUCHED', t, s.t0 + 0.05, 560, { color: CREAM, size: 76, stroke: true });
    if (s.dt > 0.9) bigText(ctx, '= MARKET ORDER', t, s.t0 + 0.9, 700, { color: GOLD, size: 76, stroke: true });
    if (s.dt > 2.0) stamp(ctx, 'NEXT PRICE THERE IS', t, s.t0 + 2.0, { fill: RED, y: 920, size: 58 }); }, { in: 'flash', cam: C([1.0, 1.06]) });
  // 10 rule thirteen again: head here? no
  add((ctx, t, s) => { desk(ctx, t, s.dt > 1.8 ? 'tired' : 'shock', null, LIVE, '9:36'); if (s.dt < 1.8) label(ctx, 'RULE 13 · AGAIN', t, s.t0 + 0.1, GOLD); else quote(ctx, '"Head here? No."', t, s.t0 + 1.8, 'LEO'); }, { in: DIP(0.3), cam: C([1.0, 1.1, -60, 40]) });
  // 11 one no means one micro, $20 a stop
  add((ctx, t, s) => { N.microsGrid(ctx, t, 1, 1, { cols: 1, title: '1 NO = 1 MICRO', col: GOLD, foot: '$20 A STOP', footCol: GOLD }); }, { in: 'whip', cam: C([1.0, 1.06]) });
  // 12 my model: sweep & close back above; every low broke, nothing closed back
  add((ctx, t, s) => { if (s.dt < 2.6) sweepScreen(ctx, t, { m: SW_FAIL, k: 0.8, step: 3, title: 'MY MODEL' });
    else { crash(ctx, t, clamp(0.2 + (s.dt - 2.6) / 4.0 * 0.4), '9:30 - 10:00', { span: 30 });
      if (s.dt > 3.4) stamp(ctx, 'EVERY LOW BROKE', t, s.t0 + 3.4, { fill: RED, y: 470, size: 62 }); if (s.dt > 5.0) label(ctx, 'NOTHING CLOSED BACK', t, s.t0 + 5.0, CREAM, 1150); }
    if (s.dt < 2.6) label(ctx, 'SWEEP + CLOSE BACK ABOVE', t, s.t0 + 0.2, GOLD, 1150); }, { cam: C([1.0, 1.06, 0, 20]) });
  // 13 10:08 a sweep under the low, a close back above
  add((ctx, t, s) => { slipScreen(ctx, t, { k: clamp(0.42 + s.dt / 3.4 * 0.14), sweep: true, title: '10:08' }); }, { in: 'flash', cam: C([1.0, 1.08, 40, 40]) });
  // 14 steps out loud; one micro; stop 10 under; bracket; hands off
  add((ctx, t, s) => { slipScreen(ctx, t, { k: 0.57, sweep: true, trade: s.dt > 1.6, title: 'BRACKET' }); if (s.dt > 3.8) stamp(ctx, 'HANDS OFF', t, s.t0 + 3.8, { fill: '#2E7D4F', y: 1140, size: 66 }); }, { cam: C([1.02, 1.08, 40, 20]) });
  // 15 price came back down; not to my stop; through it
  add((ctx, t, s) => { slipScreen(ctx, t, { k: clamp(0.57 + s.dt / 2.6 * 0.06), trade: true, fill: s.dt > 2.6 ? 1 : 0, title: '10:11' }); if (s.dt > 2.6) stamp(ctx, 'THROUGH IT', t, s.t0 + 2.6, { fill: RED, y: 470, size: 72 }); },
    { cam: Shots.combine(C([1.0, 1.1, 60, 60]), shake(12, 2.6, 4)) });
  // 16 filled sixteen points away; -32, not -20
  add((ctx, t, s) => { if (s.dt < 2.0) slipScreen(ctx, t, { k: 0.66, trade: true, fill: 1, title: 'FILLED' });
    else { black(ctx, '#0E1118'); bigText(ctx, '16 PTS x $2', t, s.t0 + 2.0, 580, { color: CREAM, size: 90, stroke: true }); bigText(ctx, '= -$32', t, s.t0 + 2.6, 740, { color: RED, size: 140, stroke: true });
      if (s.dt > 3.4) label(ctx, 'NOT -$20', t, s.t0 + 3.4, GOLD, 920); } }, { cam: C([1.0, 1.06]) });
  // 17 slippage: calm days a tick or two, that day six points
  add((ctx, t, s) => { slipScreen(ctx, t, { k: 0.7, trade: true, fill: 2, title: 'SLIPPAGE' }); if (s.dt < 2.6) label(ctx, 'CALM DAY: 1-2 TICKS', t, s.t0 + 0.6, GRN, 1150); else label(ctx, 'THAT DAY: 6 POINTS', t, s.t0 + 2.6, RED, 1150); }, { in: 'whip', cam: C([1.04, 1.12, 80, 60]) });
  // 18 rule four: stood up, walked ten minutes
  add((ctx, t, s) => { street(ctx, t); dim(ctx, 0.2); P(ctx, 'leo', 380 + s.dt * 40, FLOOR + 170, { s: 1.9, mood: 'tired', look: 0.4 }); label(ctx, 'RULE 4 · WALK 10 MIN', t, s.t0 + 0.1, GOLD); }, { in: DIP(0.4), cam: C([1.0, 1.06, 0, 40]) });
  // 19 rule two allowed one more; my head didn't; closed the laptop
  add((ctx, t, s) => { kitchen(ctx, t, { clock: '10:31' }); P(ctx, 'leo', 380, 1130, { s: 1.5, pose: 'sit', mood: 'neutral', look: 0.6, lookY: 0.3 }); table(ctx);
    if (s.dt < 3.2) N.laptop(ctx, t, 760, 1060, LIVE); else laptopClosed(ctx, 760, 1060);
    if (s.dt < 1.8) label(ctx, 'RULE 2: 1 TRADE LEFT', t, s.t0 + 0.1, GOLD); else label(ctx, 'MY HEAD: USED IT', t, s.t0 + 1.8, CREAM); if (s.dt > 3.3) stamp(ctx, 'DONE.', t, s.t0 + 3.3, { fill: '#2D4A6E', y: 600, size: 80 }); }, { cam: C([1.0, 1.08, -40, 40]) });
  // 20 at lunch Marco called: paper stop -200
  add((ctx, t, s) => { if (s.dt < 1.8) callScreen(ctx, t, { name: 'MARCO', sub: 'MY BEST FRIEND', ring: true, time: '12:04' });
    else { street(ctx, t); dim(ctx, 0.25); P(ctx, 'marco', 540, FLOOR + 170, { s: 1.9, mood: 'neutral', gesture: 'phone' }); label(ctx, 'MARCO · PAPER · STOP: -$200', t, s.t0 + 1.8, GRN); } }, { in: DIP(0.4), cam: C([1.0, 1.06]) });
  // 21 the math for my day four trade: same entry, no stop
  add((ctx, t, s) => { street(ctx, t); dim(ctx, 0.25); P(ctx, 'marco', 540, FLOOR + 170, { s: 1.9, mood: 'shock', gesture: 'phone' }); quote(ctx, '"Same entry. No stop."', t, s.t0 + 0.4, 'MARCO'); }, { cam: C([1.04, 1.14, 0, 60]) });
  // 22 -9,000 by noon; savings 2,000
  add((ctx, t, s) => { black(ctx, '#0E1118'); bigText(ctx, '450 PTS x $20', t, s.t0 + 0.05, 560, { color: CREAM, size: 80, stroke: true }); bigText(ctx, '= -$9,000', t, s.t0 + 0.8, 720, { color: RED, size: 120, stroke: true });
    if (s.dt > 2.6) label(ctx, 'HIS SAVINGS: $2,000', t, s.t0 + 2.6, GOLD, 900); }, { in: 'flash', cam: Shots.combine(C([1.0, 1.08]), shake(10, 0.8, 3)) });
  // 23 the stop is the only reason I'm still here
  add((ctx, t, s) => { street(ctx, t); dim(ctx, 0.25); P(ctx, 'marco', 540, FLOOR + 170, { s: 1.9, mood: 'sad', gesture: 'phone' }); quote(ctx, '"Only reason I\'m still here."', t, s.t0 + 0.9, 'MARCO'); }, { cam: C([1.04, 1.12, 0, 60]) });
  // 24 that night Ray texted
  add((ctx, t, s) => { chat(ctx, t, 'RAY DELANEY', R0, 1); label(ctx, 'MONDAY NIGHT', t, s.t0 + 0.05, GOLD); }, { in: DIP(0.4), cam: C([1.0, 1.04]) });
  // 25 one trade, -32
  add((ctx, t, s) => { chat(ctx, t, 'RAY DELANEY', [...R0, { from: 'me', text: 'One trade. -$32.' }], 2); }, { cam: C([1.0, 1.04]) });
  // 26 a long silence; we got hit; hard; don't ask
  add((ctx, t, s) => { const done = s.dt > 2.0; chat(ctx, t, 'RAY DELANEY', [...R0, { from: 'me', text: 'One trade. -$32.' }, { from: 'them', text: done ? "We got hit. Hard. Don't ask." : '. . .' }], 3); }, { cam: C([1.0, 1.07]) });
  // 27 Tuesday on break, Okafor read my page
  add((ctx, t, s) => { brk(ctx, t, 'neutral', 'tired'); label(ctx, 'TUESDAY · OKAFOR, THE OLD FORKLIFT DRIVER', t, s.t0 + 0.05, GOLD); }, { in: DIP(0.4), cam: C([1.0, 1.08, -40, 40]) });
  // 28 with Ray's thirty micros, what was that stop?
  add((ctx, t, s) => { brk(ctx, t, 'stern', 'neutral', { oGesture: 'point' }); quote(ctx, '"With Ray\'s 30 micros?"', t, s.t0 + 0.2, 'OKAFOR'); }, { cam: C([1.04, 1.14, 160, 20]) });
  // 29 16 x $2 x 30 = $960, one click
  add((ctx, t, s) => { cardMath(ctx, t, [['16 PTS x $2 x 30'], ['= $960', '#B0283A', 80], ['ONE CLICK.']], { title: "RAY'S SIZE", show: s.dt < 1.8 ? 1 : s.dt < 4.6 ? 2 : 3, write: 1 }); }, { in: 'whip', cam: C([1.0, 1.06, 0, 20]) });
  // 30 long at 9:30? 300 points, $18,000, one minute
  add((ctx, t, s) => { cardMath(ctx, t, [['16 PTS x $2 x 30'], ['= $960', '#B0283A', 80], ['LONG AT 9:30?'], ['300 PTS x $2 x 30'], ['= $18,000', '#B0283A', 80]], { title: "RAY'S SIZE", show: s.dt < 1.2 ? 3 : s.dt < 2.6 ? 4 : 5, write: 1 });
    if (s.dt > 4.0) stamp(ctx, 'ONE MINUTE', t, s.t0 + 4.0, { fill: RED, y: 1150, size: 64 }); }, { cam: C([1.02, 1.08, 0, 60]) });
  // 31 days like this test how big you are
  add((ctx, t, s) => { black(ctx, '#0E1118'); bigText(ctx, 'NOT HOW GOOD', t, s.t0 + 0.05, 600, { color: CREAM, size: 84, stroke: true });
    if (s.dt > 2.0) bigText(ctx, 'HOW BIG', t, s.t0 + 2.0, 760, { color: GOLD, size: 130, stroke: true }); }, { in: DIP(0.3), cam: C([1.0, 1.1]) });
  // 32 Tuesday, still wild: 3 micros, one slipped stop, -72
  add((ctx, t, s) => { crash(ctx, t, clamp(0.3 + s.dt / 6.8 * 0.6), 'TUESDAY'); if (s.dt > 1.6) label(ctx, '3 MICROS · STOP 10 → FILLED 12', t, s.t0 + 1.6, CREAM, 1150);
    if (s.dt > 4.4) stamp(ctx, '-$72', t, s.t0 + 4.4, { fill: RED, y: 480, size: 100 }); }, { in: 'whip', cam: Shots.combine(C([1.0, 1.06]), shake(6, 0.2, 3)) });
  // 33 a full stop no longer fit my daily limit: rule ten, done
  add((ctx, t, s) => { black(ctx, '#0E1118'); bigText(ctx, 'LIMIT $120 - $72', t, s.t0 + 0.05, 560, { color: CREAM, size: 76, stroke: true }); bigText(ctx, '= $48 < $60 STOP', t, s.t0 + 1.0, 700, { color: RED, size: 76, stroke: true });
    if (s.dt > 2.8) stamp(ctx, 'RULE 10 · DONE', t, s.t0 + 2.8, { fill: '#2D4A6E', y: 920, size: 70 }); }, { cam: C([1.0, 1.06]) });
  // 34 Wednesday the same: -66, done
  add((ctx, t, s) => { desk(ctx, t, 'tired', null, { big: '-$66', bigCol: RED, sub: 'WEDNESDAY', glow: 'rgba(255,77,94,0.25)' }, '10:02'); label(ctx, 'WEDNESDAY', t, s.t0 + 0.05, GOLD);
    if (s.dt > 3.0) stamp(ctx, 'DONE.', t, s.t0 + 3.0, { fill: '#2D4A6E', y: 600, size: 80 }); }, { in: DIP(0.3), cam: C([1.0, 1.06, -40, 40]) });
  // 35 Mom saw the news: are you okay? I'm small.
  add((ctx, t, s) => { kitchen(ctx, t, { clock: '7:40', warm: true }); tvSet(ctx, t, 300, 430, 0.8, 'MARKETS IN FREEFALL');
    P(ctx, 'mom', 700, 1130, { s: 1.5, pose: 'stand', mood: 'sad', face: -1, look: -0.5 }); P(ctx, 'leo', 330, 1130, { s: 1.5, pose: 'sit', mood: s.dt > 3.2 ? 'smirk' : 'tired', look: 0.4 }); table(ctx);
    if (s.dt < 3.2) quote(ctx, '"Are you okay?"', t, s.t0 + 1.2, 'MOM'); else quote(ctx, '"I\'m small."', t, s.t0 + 3.2, 'LEO'); }, { in: DIP(0.5), cam: C([1.0, 1.08, 40, 40]) });
  // 36 Wednesday night: room $1,530
  add((ctx, t, s) => { accountPanel(ctx, t, { title: 'FUNDED · WEDNESDAY NIGHT', start: 50000, floor: 48900, bal: 50430, show: { floor: true, bal: s.dt > 0.6 } });
    if (s.dt > 1.8) G.text(ctx, 'ROOM  $1,530', 490, 1060, { size: 54, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: RED, stroke: INK, strokeW: 8 }); }, { in: DIP(0.4), cam: C([1.0, 1.06]) });
  // 37 closest to the line since funded; every trade grade A
  add((ctx, t, s) => { accountPanel(ctx, t, { title: 'FUNDED · WEDNESDAY NIGHT', start: 50000, floor: 48900, bal: 50430, show: { floor: true, bal: true } });
    G.text(ctx, 'ROOM  $1,530', 490, 1060, { size: 54, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: RED, stroke: INK, strokeW: 8 });
    label(ctx, 'CLOSEST SINCE FUNDED', t, s.t0 + 0.1, GOLD); if (s.dt > 2.4) stamp(ctx, 'ALL GRADE A', t, s.t0 + 2.4, { fill: '#2E7D4F', y: 1170, size: 64 }); }, { cam: C([1.04, 1.12, 0, 80]) });
  // 38 hook: and the market still wasn't calm
  add((ctx, t, s) => { crash(ctx, t, clamp(0.5 + s.dt / 3.0 * 0.5), 'THURSDAY?'); RED_DIM(ctx); stamp(ctx, 'STILL NOT CALM', t, s.t0 + 0.3, { fill: RED, y: 600, size: 76 }); },
    { in: 'flash', cam: Shots.combine(C([1.0, 1.18]), shake(12, 0.3, 6)) });

  run(SEQ, 23, { next: 'All grade A. So why is the line getting closer?' });
})();
