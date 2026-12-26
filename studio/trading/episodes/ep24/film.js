// NOBODY BELIEVED ME - EP 24 "Blown" (9:16). One shot per voiceover line, in order.
(function () {
  const N = globalThis.NBM;
  const { G, Shots, clamp, RED, GRN, GOLD, CREAM, INK, FLOOR, P, kitchen, table, warehouse, forklift, mug, notebook,
    stamp, label, quote, dim, black, C, shake, run, bigText, rules, chat, desk, street, laptopClosed,
    orScreen, OR_WIDE, sweepScreen, SW_WIN, slipScreen, weekBars, trailChart, microsGrid, closedPanel, kettle, groceryBag } = N;
  const SEQ = [];
  const add = (draw, o = {}) => SEQ.push({ draw, in: o.in || 'cut', cam: o.cam || C([1.0, 1.05]) });
  const DIP = (d = 0.4) => ({ type: 'dip', dur: d, color: '#000' });
  const GREY = { big: 'CLOSED', bigCol: '#9AA3B8', sub: 'ACCOUNT', glow: 'rgba(160,165,180,0.22)' };

  // break room: Okafor (right) and Leo (left)
  const brk = (ctx, t, oMood, leoMood, o = {}) => {
    warehouse(ctx, t); dim(ctx, 0.3); forklift(ctx, 880, FLOOR + 40, 0.8, -1);
    P(ctx, 'okafor', 700, FLOOR + 170, { s: 1.9, mood: oMood, face: -1, gesture: o.oGesture, look: o.oLook ?? 0 });
    P(ctx, 'leoWork', 290, FLOOR + 170, { s: 1.9, mood: leoMood, gesture: o.lGesture, look: o.lLook ?? 0 });
    if (o.book) notebook(ctx, 560, FLOOR - 40, 0.28, 'JOURNAL'); else mug(ctx, 560, FLOOR + 10, 1.0, t);
  };
  // kitchen with Mom standing (right) and Leo sitting (left)
  const home = (ctx, t, mMood, lMood, o = {}) => {
    kitchen(ctx, t, { clock: o.clock || '6:40', warm: true }); if (o.kettle) kettle(ctx, t, 820, 1050, 0.7, o.kettle);
    P(ctx, 'mom', 700, 1130, { s: 1.5, pose: o.mStand ? 'stand' : 'sit', mood: mMood, face: -1, look: -0.5, gesture: o.mGesture });
    P(ctx, 'leo', 330, 1130, { s: 1.5, pose: 'sit', mood: lMood, look: 0.4 }); table(ctx); laptopClosed(ctx, 560, 1060);
  };
  // the balance falling toward a max-loss line that never moves
  const FALL = [['CRASH', 50430], ['W1', 50302], ['W2', 50172], ['W3', 49800], ['W4', 49480], ['W5', 49250], ['W6', 49060], ['TUE', 48928]].map(([lab, bal]) => ({ lab, bal, floor: 48900 }));
  const LOSERS = ['THU   -$66   A', 'FRI   -$62   A', 'MON   -$60   A', 'TUE   -$66   A', 'THU   -$64   A', 'MON   -$42   A', 'WED   -$40   A', '...', 'TUE   -$30   A'];

  // 0 cold open: account closed, two dollars past the line
  add((ctx, t, s) => { closedPanel(ctx, t, { bal: 48898, floor: 48900 });
    stamp(ctx, 'ACCOUNT CLOSED', t, s.t0 + 0.05, { fill: RED, y: 980, size: 76 }); if (s.dt > 1.6) label(ctx, '$2 PAST THE LINE', t, s.t0 + 1.6, CREAM, 1180); },
    { cam: Shots.combine(C([1.0, 1.1]), shake(12, 0.05, 5)) });
  // 1 I'm Leo
  add((ctx, t, s) => { warehouse(ctx, t); dim(ctx, 0.25); P(ctx, 'leoWork', 540, FLOOR + 170, { s: 2.0, mood: 'tired' }); label(ctx, 'LEO · 22 · NIGHT SHIFT', t, s.t0 + 0.05, GOLD);
    if (s.dt > 1.5) label(ctx, 'A NOTEBOOK OF RULES', t, s.t0 + 1.5, CREAM, 400); if (s.dt > 3.4) label(ctx, 'FUNDED · TOOK HALF A YEAR', t, s.t0 + 3.4, GRN, 490); }, { in: 'whip', cam: C([1.0, 1.08, 0, 40]) });
  // 2 lost it without breaking a single rule
  add((ctx, t, s) => { desk(ctx, t, 'sad', null, GREY, '9:47'); dim(ctx, 0.15, '40,40,50');
    if (s.dt > 1.2) stamp(ctx, '0 RULES BROKEN', t, s.t0 + 1.2, { fill: '#2D4A6E', y: 430, size: 66 }); }, { in: DIP(0.4), cam: C([1.0, 1.1, -60, 40]) });
  // 3 after the crash, the market swung like a broken door
  add((ctx, t, s) => { orScreen(ctx, t, { m: OR_WIDE, k: clamp(0.2 + s.dt / 4.4 * 0.8), title: 'AFTER THE CRASH' });
    if (s.dt > 2.2) stamp(ctx, 'BROKEN DOOR', t, s.t0 + 2.2, { fill: RED, y: 1150, size: 66 }); }, { in: 'whip', cam: Shots.combine(C([1.0, 1.08]), shake(7, 2.2, 3)) });
  // 4 my model: sweep under a low, close back above, stop ten under
  add((ctx, t, s) => { sweepScreen(ctx, t, { m: SW_WIN, k: clamp(0.45 + s.dt / 5.7 * 0.3), step: s.dt < 1.2 ? 1 : s.dt < 2.6 ? 2 : 3, title: 'MY MODEL' });
    if (s.dt > 3.8) label(ctx, 'STOP 10 PTS UNDER', t, s.t0 + 3.8, RED, 1160); }, { in: DIP(0.3), cam: C([1.0, 1.06, 0, 20]) });
  // 5 days twice as wide; my stop sat inside the noise
  add((ctx, t, s) => { desk(ctx, t, 'tired', null, { data: OR_WIDE.d, sub: 'NQ', glow: 'rgba(255,77,94,0.25)' }, '9:52');
    if (s.dt < 1.9) label(ctx, 'DAYS: 2x WIDER', t, s.t0 + 0.1, GOLD); if (s.dt > 1.9) quote(ctx, '"My stop sat inside the noise."', t, s.t0 + 1.9, 'LEO'); }, { cam: C([1.0, 1.08, 60, 40]) });
  // 6 Thursday one stop slipped, done; Friday the same
  add((ctx, t, s) => { const fri = s.dt > 2.8; desk(ctx, t, fri ? 'sad' : 'tired', null, { big: fri ? '-$62' : '-$66', bigCol: RED, sub: fri ? 'FRIDAY' : 'THURSDAY', glow: 'rgba(255,77,94,0.25)' }, fri ? '9:58' : '9:41');
    label(ctx, fri ? 'FRIDAY · THE SAME' : 'THURSDAY · SLIPPED', t, fri ? s.t0 + 2.8 : s.t0 + 0.05, GOLD); if (s.dt > 1.9 && !fri) stamp(ctx, 'DONE.', t, s.t0 + 1.9, { fill: '#2D4A6E', y: 470, size: 80 });
    if (fri) stamp(ctx, 'DONE.', t, s.t0 + 3.3, { fill: '#2D4A6E', y: 470, size: 80 }); }, { in: DIP(0.3), cam: C([1.0, 1.06, -40, 40]) });
  // 7 weekend, rule fourteen: less room, less size
  add((ctx, t, s) => { rules(ctx, t, { title: 'RULE 14 · WEEKEND', lines: ['SIZE ONLY ON WEEKENDS', 'IN WRITING', 'LESS ROOM = LESS SIZE', '   (room ÷ 20 = my stop)'], show: s.dt < 1.0 ? 1 : s.dt < 2.0 ? 2 : s.dt < 3.2 ? 3 : 4, write: 1 }); }, { in: 'whip', cam: C([1.0, 1.05, 0, 20]) });
  // 8 next week: stop, stop, small winner, stop, stop
  add((ctx, t, s) => { weekBars(ctx, t, [-60, -66, 120, -64, -60], clamp(s.dt / 5.4), { title: 'NEXT WEEK', total: true, max: 130, base: 760, dayY: 1060, totalY: 1150 }); }, { in: DIP(0.3), cam: C([1.0, 1.05]) });
  // 9 I told myself: just a row
  add((ctx, t, s) => { kitchen(ctx, t, { clock: '11:20' }); P(ctx, 'leo', 380, 1130, { s: 1.5, pose: 'sit', mood: 'smirk', look: 0.3, gesture: 'shrug' }); table(ctx); laptopClosed(ctx, 760, 1060);
    quote(ctx, '"It\'s just a row."', t, s.t0 + 0.6, 'ME, TO MYSELF'); if (s.dt > 2.8) label(ctx, 'STREAKS HAPPEN', t, s.t0 + 2.8, CREAM, 1160); }, { in: DIP(0.4), cam: C([1.0, 1.08, -60, 40]) });
  // 10 on break Okafor read my page
  add((ctx, t, s) => { brk(ctx, t, 'neutral', 'tired', { book: true, oLook: -0.3 }); label(ctx, 'OKAFOR · THE OLD FORKLIFT DRIVER', t, s.t0 + 0.05, GOLD); }, { in: DIP(0.4), cam: C([1.0, 1.08, -40, 40]) });
  // 11 did you follow every rule? yes
  add((ctx, t, s) => { brk(ctx, t, 'neutral', 'neutral', { book: true });
    if (s.dt < 2.9) quote(ctx, '"Did you follow every rule?"', t, s.t0 + 0.6, 'OKAFOR'); else quote(ctx, '"Yes."', t, s.t0 + 2.9, 'LEO'); }, { cam: C([1.02, 1.1, 0, 30]) });
  // 12 how long is a row?
  add((ctx, t, s) => { brk(ctx, t, 'stern', 'neutral', { oGesture: 'think' }); quote(ctx, '"How long is a row?"', t, s.t0 + 0.3, 'OKAFOR'); }, { cam: C([1.08, 1.2, 160, 30]) });
  // 13 I had no answer; Monday I went back
  add((ctx, t, s) => { if (s.dt < 1.4) { brk(ctx, t, 'stern', 'tired', { lGesture: 'shrug' }); label(ctx, 'NO ANSWER', t, s.t0 + 0.1, CREAM); }
    else { desk(ctx, t, 'neutral', null, { big: '9:29', bigCol: CREAM, sub: 'MONDAY', glow: 'rgba(120,150,255,0.25)' }, '9:29'); label(ctx, 'MONDAY · BACK AGAIN', t, s.t0 + 1.4, GOLD); } }, { cam: C([1.0, 1.06, -40, 40]) });
  // 14 two micros, then one
  add((ctx, t, s) => { const one = s.dt > 1.1; microsGrid(ctx, t, one ? 1 : 2, 1, { cols: one ? 1 : 2, title: one ? '1 MICRO' : '2 MICROS', col: one ? GOLD : GRN, foot: one ? 'THE SMALLEST THERE IS' : '$40 A STOP', footCol: one ? GOLD : GRN }); }, { in: 'whip', cam: C([1.0, 1.06]) });
  // 15 the room shrank slower, but it shrank
  add((ctx, t, s) => { trailChart(ctx, t, FALL, clamp(0.3 + s.dt / 2.6 * 0.7), { title: 'THE LINE NEVER MOVED', start: 50000, lo: 48500, hi: 50700, ticks: [48900, 50000], floorLab: true }); }, { in: DIP(0.3), cam: C([1.0, 1.05]) });
  // 16 Marco texted: are you quitting? no
  add((ctx, t, s) => { street(ctx, t); dim(ctx, 0.25); P(ctx, 'marco', 540, FLOOR + 170, { s: 1.9, mood: 'sad', gesture: 'phone' }); if (s.dt < 1.2) label(ctx, 'MARCO · MY BEST FRIEND', t, s.t0 + 0.05, GRN);
    else if (s.dt < 3.0) quote(ctx, '"Are you quitting?"', t, s.t0 + 1.2, 'MARCO'); else label(ctx, 'ME: NO.', t, s.t0 + 3.0, CREAM); }, { in: DIP(0.4), cam: C([1.0, 1.08, 0, 40]) });
  // 17 good, not betting against you this time
  add((ctx, t, s) => { chat(ctx, t, 'MARCO', [{ from: 'them', text: 'Are you quitting?' }, { from: 'me', text: 'No.' }, { from: 'them', text: "Good. I'm not betting against you this time." }], s.dt > 0.3 ? 3 : 2); }, { cam: C([1.0, 1.05]) });
  // 18 six weeks after the crash; room $28
  add((ctx, t, s) => { desk(ctx, t, 'tired', null, { big: '$28', bigCol: RED, sub: 'ROOM', glow: 'rgba(255,77,94,0.3)' }, '9:30'); label(ctx, 'SIX WEEKS LATER · TUESDAY', t, s.t0 + 0.05, GOLD); }, { in: DIP(0.5), cam: C([1.0, 1.1, 40, 40]) });
  // 19 rule eleven: room ÷ 20 = $1.40
  add((ctx, t, s) => { black(ctx, '#0E1118'); bigText(ctx, 'RULE 11', t, s.t0 + 0.05, 460, { color: GOLD, size: 70, stroke: true }); bigText(ctx, '$28 ÷ 20', t, s.t0 + 1.4, 640, { color: CREAM, size: 100, stroke: true });
    if (s.dt > 3.4) bigText(ctx, '= $1.40', t, s.t0 + 3.4, 820, { color: RED, size: 130, stroke: true }); }, { in: 'whip', cam: C([1.0, 1.06]) });
  // 20 no contract that small; one micro was the floor; a full stop still fit
  add((ctx, t, s) => { desk(ctx, t, 'neutral', 'think', { big: '1 MICRO', bigCol: GOLD, sub: 'THE FLOOR', glow: 'rgba(242,184,75,0.25)' }, '9:38');
    label(ctx, 'NO $1.40 CONTRACT', t, s.t0 + 0.1, CREAM); if (s.dt > 3.8) label(ctx, '$20 STOP FITS IN $28', t, s.t0 + 3.8, GRN, 400); }, { cam: C([1.0, 1.08, -40, 40]) });
  // 21 9:44 sweep, close back above, steps out loud, bracket, hands off
  add((ctx, t, s) => { slipScreen(ctx, t, { k: clamp(0.42 + s.dt / 3.4 * 0.14), sweep: true, trade: s.dt > 3.9, title: '9:44' }); if (s.dt > 5.0) stamp(ctx, 'HANDS OFF', t, s.t0 + 5.0, { fill: '#2E7D4F', y: 1150, size: 66 }); }, { in: 'flash', cam: C([1.0, 1.08, 40, 40]) });
  // 22 price came back down, through my stop, filled five points worse
  add((ctx, t, s) => { slipScreen(ctx, t, { k: clamp(0.57 + s.dt / 2.0 * 0.06), trade: true, fill: s.dt > 1.9 ? 1 : 0, fillLab: 'FILLED -15 PTS', title: '9:46' }); if (s.dt > 1.9) stamp(ctx, 'THROUGH IT', t, s.t0 + 1.9, { fill: RED, y: 470, size: 72 }); },
    { cam: Shots.combine(C([1.0, 1.1, 60, 60]), shake(12, 1.9, 4)) });
  // 23 minus thirty; I had twenty-eight
  add((ctx, t, s) => { desk(ctx, t, 'shock', null, { big: '-$30', bigCol: RED, sub: 'ROOM WAS $28', glow: 'rgba(255,77,94,0.35)' }, '9:46'); }, { cam: Shots.combine(C([1.04, 1.14, 60, 40]), shake(8, 0.1, 3)) });
  // 24 the screen went grey
  add((ctx, t, s) => { desk(ctx, t, 'shock', null, GREY, '9:46'); dim(ctx, 0.3, '40,42,50'); }, { in: 'flash', cam: C([1.1, 1.16, 100, 40]) });
  // 25 no alarm; a grey box and an email
  add((ctx, t, s) => { closedPanel(ctx, t, { bal: 48898, floor: 48900, mail: clamp((s.dt - 1.6) / 2.2) }); if (s.dt < 1.6) label(ctx, 'NO ALARM', t, s.t0 + 0.05, CREAM, 1330); }, { in: DIP(0.3), cam: C([1.0, 1.05]) });
  // 26 sat there until my coffee was cold
  add((ctx, t, s) => { kitchen(ctx, t, { clock: '1:15', day: true }); P(ctx, 'leo', 380, 1130, { s: 1.5, pose: 'sit', mood: 'sad', look: 0.6, lookY: 0.3 }); table(ctx); N.laptop(ctx, t, 760, 1060, GREY); mug(ctx, 540, 1060, 0.7, 0); label(ctx, 'COFFEE: COLD', t, s.t0 + 0.2, CREAM); }, { in: DIP(0.5), cam: C([1.0, 1.06, -40, 40]) });
  // 27 half a year to get it, six weeks to lose it
  add((ctx, t, s) => { black(ctx, '#0E1118'); bigText(ctx, 'HALF A YEAR TO GET IT', t, s.t0 + 0.05, 600, { color: GRN, size: 64, stroke: true }); if (s.dt > 1.2) bigText(ctx, 'SIX WEEKS TO LOSE IT', t, s.t0 + 1.2, 760, { color: RED, size: 64, stroke: true }); }, { in: DIP(0.3), cam: C([1.0, 1.08]) });
  // 28 the payout came out of my cushion; I'd still buy Mom those groceries
  add((ctx, t, s) => { kitchen(ctx, t, { clock: '2:30', day: true }); P(ctx, 'leo', 380, 1130, { s: 1.5, pose: 'sit', mood: s.dt > 2.9 ? 'smirk' : 'tired', look: 0.5 }); table(ctx); groceryBag(ctx, 760, 1065, 0.7);
    if (s.dt < 2.9) label(ctx, 'PAYOUT = OUT OF MY CUSHION', t, s.t0 + 0.1, GOLD); if (s.dt > 2.9) quote(ctx, '"I\'d still buy Mom those groceries."', t, s.t0 + 2.9, 'LEO'); }, { cam: C([1.0, 1.08, -40, 40]) });
  // 29 the worst thought: maybe the rules were worthless
  add((ctx, t, s) => { kitchen(ctx, t, { clock: '4:10' }); dim(ctx, 0.35); P(ctx, 'leo', 380, 1130, { s: 1.5, pose: 'sit', mood: 'sad', look: 0.2, lookY: 0.5 }); table(ctx); notebook(ctx, 740, 1040, 0.3, 'MY RULES');
    if (s.dt < 1.2) label(ctx, 'THE WORST THOUGHT', t, s.t0 + 0.1, RED); if (s.dt > 1.2) quote(ctx, s.dt < 3.0 ? '"Maybe the rules were worthless."' : '"Maybe I got lucky once."', t, s.dt < 3.0 ? s.t0 + 1.2 : s.t0 + 3.0, 'LEO'); }, { in: DIP(0.4), cam: C([1.0, 1.12, -60, 60]) });
  // 30 that evening Mom found me at the table
  add((ctx, t, s) => { home(ctx, t, 'neutral', 'sad'); label(ctx, 'THAT EVENING · MOM', t, s.t0 + 0.05, GOLD); if (s.dt > 2.2) label(ctx, 'SHE DIDN\'T ASK ABOUT MONEY', t, s.t0 + 2.2, CREAM, 400); }, { in: DIP(0.5), cam: C([1.0, 1.06, 40, 40]) });
  // 31 did you break your rules?
  add((ctx, t, s) => { home(ctx, t, 'sad', 'sad'); quote(ctx, '"Did you break your rules?"', t, s.t0 + 0.3, 'MOM'); }, { cam: C([1.06, 1.16, 200, 40]) });
  // 32 I said: no
  add((ctx, t, s) => { home(ctx, t, 'sad', 'neutral'); quote(ctx, '"No."', t, s.t0 + 0.2, 'LEO'); }, { cam: C([1.14, 1.2, -180, 60]) });
  // 33 then you didn't lose yourself; you lost an account
  add((ctx, t, s) => { home(ctx, t, s.dt > 2.2 ? 'happy' : 'neutral', 'sad', { mGesture: s.dt > 2.2 ? 'point' : null });
    quote(ctx, s.dt < 2.2 ? '"Then you didn\'t lose yourself."' : '"You lost an account."', t, s.dt < 2.2 ? s.t0 + 0.4 : s.t0 + 2.2, 'MOM'); }, { cam: C([1.08, 1.16, 200, 40]) });
  // 34 she put the kettle on; same kettle as payout day
  add((ctx, t, s) => { home(ctx, t, 'happy', 'smirk', { kettle: clamp(s.dt / 1.5), clock: '7:05', mStand: true }); if (s.dt > 1.8) label(ctx, 'SAME KETTLE AS PAYOUT DAY', t, s.t0 + 1.8, GOLD, 1180); }, { cam: C([1.0, 1.06, 60, 40]) });
  // 35 at the dock next day, Okafor already knew; he didn't say sorry
  add((ctx, t, s) => { brk(ctx, t, 'sad', 'tired', { oLook: -0.2 }); label(ctx, 'NEXT DAY · OKAFOR KNEW', t, s.t0 + 0.6, GOLD); if (s.dt > 4.0) label(ctx, 'NO "SORRY"', t, s.t0 + 4.0, CREAM, 400); }, { in: DIP(0.5), cam: C([1.0, 1.08, -40, 40]) });
  // 36 the money was theirs, the rules were yours; do you still have them?
  add((ctx, t, s) => { brk(ctx, t, 'stern', 'neutral', { oGesture: s.dt > 2.6 ? 'point' : null });
    quote(ctx, s.dt < 2.6 ? '"The money was theirs."' : s.dt < 4.2 ? '"The rules were yours."' : '"Do you still have them?"', t, s.dt < 2.6 ? s.t0 + 0.9 : s.dt < 4.2 ? s.t0 + 2.6 : s.t0 + 4.2, 'OKAFOR'); }, { cam: C([1.04, 1.14, 160, 30]) });
  // 37 yes; then bring me the journal, every loser
  add((ctx, t, s) => { brk(ctx, t, s.dt > 1.2 ? 'stern' : 'neutral', 'neutral', { oGesture: s.dt > 1.2 ? 'pointUp' : null });
    if (s.dt < 1.2) quote(ctx, '"Yes."', t, s.t0 + 0.1, 'LEO'); else quote(ctx, s.dt < 4.6 ? '"Bring me the journal."' : '"Every loser."', t, s.dt < 4.6 ? s.t0 + 1.3 : s.t0 + 4.6, 'OKAFOR'); }, { cam: C([1.02, 1.1, 0, 30]) });
  // 38 that night I read them all: 31 losers since the crash
  add((ctx, t, s) => { kitchen(ctx, t, { clock: '2:12' }); P(ctx, 'leo', 380, 1130, { s: 1.5, pose: 'sit', mood: 'neutral', look: 0.6, lookY: 0.5 }); table(ctx); notebook(ctx, 740, 1040, 0.3, 'JOURNAL');
    if (s.dt > 0.8) label(ctx, '31 LOSERS SINCE THE CRASH', t, s.t0 + 0.8, RED); }, { in: DIP(0.5), cam: C([1.0, 1.08, -40, 40]) });
  // 39 almost every one had the same thing in common
  add((ctx, t, s) => { rules(ctx, t, { title: 'MY LOSERS', lines: LOSERS, show: Math.min(LOSERS.length, 2 + Math.floor(s.dt / 0.22)), write: 1, gap: 88 });
    if (s.dt > 1.4) stamp(ctx, 'SAME THING?', t, s.t0 + 1.4, { fill: RED, y: 1262, size: 54 }); }, { cam: C([1.0, 1.08, 0, 40]) });
  // 40 hook: it wasn't in my rules
  add((ctx, t, s) => { kitchen(ctx, t, { clock: '2:31' }); dim(ctx, 0.3); P(ctx, 'leo', 380, 1130, { s: 1.5, pose: 'sit', mood: 'shock', look: 0.6, lookY: 0.4 }); table(ctx); notebook(ctx, 740, 1040, 0.3, 'JOURNAL');
    stamp(ctx, 'NOT IN MY RULES', t, s.t0 + 0.4, { fill: RED, y: 330, size: 70 }); }, { in: 'flash', cam: Shots.combine(C([1.04, 1.14, -120, 60]), shake(10, 0.4, 5)) });

  run(SEQ, 24, { next: '31 losers. What did almost all of them share?' });
})();
