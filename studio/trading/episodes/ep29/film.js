// NOBODY BELIEVED ME - EP 29 "Okafor's Last Lesson" (9:16). One shot per voiceover line, in order.
(function () {
  const N = globalThis.NBM;
  const { G, Shots, clamp, lerp, ease, RED, GOLD, CREAM, INK, FLOOR, P, kitchen, table, warehouse, forklift, mug, hall, pit,
    stamp, label, quote, dim, black, C, shake, run, bigText, rules, notebook, docLetter, soupPot, pitBadge } = N;
  const SEQ = [];
  const add = (draw, o = {}) => SEQ.push({ draw, in: o.in || 'cut', cam: o.cam || C([1.0, 1.05]) });
  const DIP = (d = 0.4) => ({ type: 'dip', dur: d, color: '#000' });
  const PJ = { baseline: 'middle', fam: 'Permanent Marker', weight: 400 };
  const ORANGE = '#E0832F', GREEN = '#2E7D4F', BLUE = '#2D4A6E';

  // break room: Leo left, Okafor right (mug or the doctor's letter between them)
  const brk = (ctx, t, lMood, oMood, o = {}) => {
    warehouse(ctx, t); dim(ctx, 0.2); forklift(ctx, 920, FLOOR + 40, 0.8, -1);
    P(ctx, 'okafor', 730, FLOOR + 170, { s: 1.85, mood: oMood, face: -1, gesture: o.oG, look: o.okLook ?? -0.4, lookY: o.okLookY ?? 0 });
    P(ctx, 'leoWork', 270, FLOOR + 170, { s: 1.85, mood: lMood, gesture: o.lG, look: 0.5, lookY: o.leoLookY ?? 0 });
    if (o.letter) docLetter(ctx, 500, 1010, 0.42, { lines: ['NO MORE HEAVY WORK', 'RETIRE.'] });
    else if (o.pad) notebook(ctx, 500, 1010, 0.2, o.pad);
    else if (o.mug !== false) mug(ctx, 520, FLOOR + 10, 1.0, t);
  };
  // the dock door on his last day: crew in the back, Okafor by his forklift, Leo front left
  const dock = (ctx, t, s, o = {}) => {
    warehouse(ctx, t); dim(ctx, 0.15);
    const clap = o.clap ? (Math.floor(t * 4) % 2 ? 'cheer' : 'pointUp') : null;
    P(ctx, 'manager', 440, FLOOR + 40, { s: 1.1, mood: o.clap ? 'happy' : 'neutral', look: 0.5, gesture: o.clap && o.mgr ? clap : null });
    P(ctx, 'dave', 590, FLOOR + 40, { s: 1.1, mood: o.clap ? 'laugh' : 'neutral', look: 0.4, gesture: clap });
    forklift(ctx, 1010, FLOOR + 60, 0.9, -1);
    P(ctx, 'okafor', o.okX ?? 870, FLOOR + 170, { s: 1.7, mood: o.ok || 'neutral', face: -1, gesture: o.oG, look: o.okLook ?? -0.5 });
    P(ctx, 'leoWork', 190, FLOOR + 170, { s: 1.75, mood: o.leo || 'neutral', gesture: o.lG, look: 0.5 });
  };
  // our kitchen at night: Leo sitting left, Mom right
  const kit = (ctx, t, lMood, mMood, o = {}) => {
    kitchen(ctx, t, { clock: o.clock || '10:14', warm: true });
    P(ctx, 'mom', 760, 1180, { s: 1.4, mood: mMood, face: -1, look: -0.5, gesture: o.momG });
    P(ctx, 'leo', 280, 1130, { s: 1.5, pose: 'sit', mood: lMood, look: 0.5, gesture: o.lG });
    table(ctx); mug(ctx, 520, 1060, 0.6, t);
  };
  // dinner: Okafor at our table (middle), Leo left, Mom standing right, soup on the table
  const dinner = (ctx, t, lMood, oMood, mMood, o = {}) => {
    kitchen(ctx, t, { clock: '7:40', warm: true });
    P(ctx, 'mom', 860, 1180, { s: 1.3, mood: mMood, face: -1, look: o.momLook ?? -0.6, gesture: o.momG });
    P(ctx, 'okafor', 560, 1130, { s: 1.45, pose: 'sit', mood: oMood, face: o.okFace ?? -1, look: o.okLook ?? -0.5, gesture: o.oG });
    P(ctx, 'leo', 200, 1130, { s: 1.45, pose: 'sit', mood: lMood, look: 0.6, gesture: o.lG });
    table(ctx, true); soupPot(ctx, t, 900, 1065, 0.55);
  };
  const flashPit = (ctx, t, mood, o = {}) => {
    pit(ctx, t, { red: true, board: o.board, boardCol: o.boardCol || RED });
    P(ctx, 'okaforYoung', 540, 1330, { s: 1.4, mood, gesture: o.g, sweat: o.sweat || 0 });
    dim(ctx, 0.25, '60,40,10');
  };
  const q2 = (ctx, t, s, at, a, b, whoA, whoB) => quote(ctx, s.dt < at ? a : b, t, s.dt < at ? s.t0 + 0.1 : s.t0 + at, s.dt < at ? whoA : (whoB || whoA));
  const page = (ctx, t, title, rows, show, o = {}) => {
    black(ctx, '#2A2118'); notebook(ctx, 520, 790, 0.95, title);
    rows.slice(0, show).forEach(([l, c], i) => G.text(ctx, l, 270, (o.y0 || 600) + i * (o.gap || 120), { ...PJ, size: o.size || 58, color: c || INK, maxW: 540 }));
  };
  const QUESTION = [['WHAT WOULD YOU TELL'], ['A KID WITH FOUR'], ['BLOWN ACCOUNTS?', '#B0283A']];

  // 0 cold open: "Friday is my last shift."
  add((ctx, t, s) => { brk(ctx, t, 'shock', 'neutral', { letter: true, okLook: -0.3 }); bigText(ctx, '"FRIDAY IS MY LAST SHIFT."', t, s.t0, 440, { color: GOLD, size: 62, stroke: true });
    if (s.dt > 1.9) label(ctx, 'LIKE A WEATHER REPORT', t, s.t0 + 1.9, CREAM, 1180); }, { cam: Shots.combine(C([1.0, 1.06, 0, 40]), shake(8, 0.1, 3)) });
  // 1 I'm Leo; four accounts; Okafor, the old forklift driver, taught me why
  add((ctx, t, s) => { if (s.dt < 2.9) { warehouse(ctx, t); dim(ctx, 0.25); P(ctx, 'leoWork', 540, FLOOR + 170, { s: 2.0, mood: 'neutral' }); label(ctx, 'LEO · 22', t, s.t0 + 0.05, GOLD);
      if (s.dt > 1.3) stamp(ctx, '4 ACCOUNTS BLOWN', t, s.t0 + 1.3, { fill: RED, y: 1150, size: 58 }); }
    else { brk(ctx, t, 'neutral', 'neutral', { okLook: 0.2 }); label(ctx, 'OKAFOR · THE OLD FORKLIFT DRIVER', t, s.t0 + 2.9, GOLD); } }, { in: 'whip', cam: C([1.0, 1.08, 0, 40]) });
  // 2 the letter from his heart doctor: no more heavy work, retire
  add((ctx, t, s) => { black(ctx, '#2A2118'); docLetter(ctx, 520, 800, 1.35, { lines: s.dt < 1.9 ? [] : s.dt < 3.2 ? ['NO MORE HEAVY WORK.'] : ['NO MORE HEAVY WORK.', 'RETIRE.'] });
    if (s.dt > 3.3) stamp(ctx, 'RETIRE', t, s.t0 + 3.3, { fill: RED, y: 1260, size: 80 }); }, { in: DIP(0.3), cam: C([1.0, 1.06, 0, 20]) });
  // 3 I asked: are you okay? He asked: are your stops okay?
  add((ctx, t, s) => { brk(ctx, t, s.dt < 2.3 ? 'sad' : 'shock', s.dt < 2.3 ? 'neutral' : 'smirk', { letter: true, oG: s.dt > 2.3 ? 'pointUp' : null });
    q2(ctx, t, s, 2.3, '"Are you okay?"', '"Are your stops okay?"', 'LEO', 'OKAFOR'); }, { in: DIP(0.3), cam: C([1.04, 1.12, 0, 40]) });
  // 4 that was Okafor: a question for every question
  add((ctx, t, s) => { brk(ctx, t, 'smirk', 'smirk', { letter: true }); if (s.dt > 1.1) label(ctx, 'A QUESTION FOR EVERY QUESTION', t, s.t0 + 1.1, GOLD); }, { cam: C([1.02, 1.1, 100, 40]) });
  // 5 months of chest pain on the forklift; he kept driving
  add((ctx, t, s) => { warehouse(ctx, t); dim(ctx, 0.35); const fx = lerp(980, 640, clamp(s.dt / 3));
    P(ctx, 'okafor', fx - 40, FLOOR - 50, { s: 1.1, mood: 'tired', face: -1, sweat: 0.7 }); forklift(ctx, fx, FLOOR + 40, 0.9, -1);
    label(ctx, 'MONTHS OF CHEST PAIN', t, s.t0 + 0.05, RED); if (s.dt > 1.9) stamp(ctx, 'KEPT DRIVING', t, s.t0 + 1.9, { fill: BLUE, y: 1150, size: 62 }); }, { in: DIP(0.4), cam: C([1.0, 1.06, 0, 40]) });
  // 6 no stop, like ninety-eight
  add((ctx, t, s) => { flashPit(ctx, t, 'shock', { board: '1998', sweat: 0.6 }); stamp(ctx, 'NO STOP', t, s.t0 + 0.05, { fill: RED, y: 650, size: 90 });
    if (s.dt > 0.8) label(ctx, 'LIKE 1998', t, s.t0 + 0.8, GOLD, 1200); }, { in: 'flash', cam: Shots.combine(C([1.0, 1.08]), shake(6, 0.1, 3)) });
  // 7 this time the doctor put the stop in for me
  add((ctx, t, s) => { brk(ctx, t, 'think', 'neutral', { letter: true, okLook: -0.5 }); quote(ctx, '"This time the doctor put the stop in for me."', t, s.t0 + 0.5, 'OKAFOR'); }, { in: DIP(0.3), cam: C([1.04, 1.12, 120, 40]) });
  // 8 when price hits your stop, what do you do? get out, don't move it
  add((ctx, t, s) => { brk(ctx, t, 'neutral', 'stern', { letter: true, oG: 'pointUp' }); q2(ctx, t, s, 2.1, '"Price hits your stop. What do you do?"', '"You get out. You don\'t move it."', 'OKAFOR');
    if (s.dt > 2.9) stamp(ctx, 'DON\'T MOVE IT', t, s.t0 + 2.9, { fill: RED, y: 1180, size: 62 }); }, { cam: C([1.04, 1.12, 120, 40]) });
  // 9 a stop isn't the end, kid; it's how you stay in the game
  add((ctx, t, s) => { brk(ctx, t, 'sad', 'happy', { letter: true }); q2(ctx, t, s, 1.4, '"A stop isn\'t the end, kid."', '"It\'s how you stay in the game."', 'OKAFOR');
    if (s.dt > 1.9) stamp(ctx, 'STAY IN THE GAME', t, s.t0 + 1.9, { fill: GREEN, y: 1180, size: 58 }); }, { cam: C([1.02, 1.08, 0, 40]) });
  // 10 all week I tried to write down everything he knew
  add((ctx, t, s) => { kitchen(ctx, t, { clock: '1:20' }); P(ctx, 'leo', 380, 1130, { s: 1.5, pose: 'sit', mood: 'think', look: 0.5, lookY: 0.5 }); table(ctx);
    notebook(ctx, 640, 1010, 0.22, 'OKAFOR'); label(ctx, 'ALL WEEK: EVERYTHING HE KNEW', t, s.t0 + 0.05, GOLD); }, { in: DIP(0.4), cam: C([1.0, 1.08, 0, 40]) });
  // 11 eighteen rules; I wanted a nineteenth, a secret one
  add((ctx, t, s) => { rules(ctx, t, { title: 'MY RULES', lines: ['1. STOP ON EVERY TRADE', '   ...', '17. THE JOB PAYS THE RENT', '18. WHO IS THIS TRADE FOR?', '19. ???'],
    show: s.dt < 1.0 ? 4 : 5, write: s.dt < 1.0 ? 1 : clamp((s.dt - 1.0) / 0.6) }); if (s.dt > 2.2) stamp(ctx, 'A SECRET ONE?', t, s.t0 + 2.2, { fill: BLUE, y: 1260, size: 62 }); },
    { in: 'whip', cam: C([1.0, 1.05, 0, 20]) });
  // 12 he laughed: there's no secret rule
  add((ctx, t, s) => { brk(ctx, t, 'shock', 'laugh', { pad: 'RULES' }); if (s.dt > 0.9) quote(ctx, '"There\'s no secret rule."', t, s.t0 + 0.9, 'OKAFOR'); }, { in: DIP(0.3), cam: C([1.04, 1.12, 120, 40]) });
  // 13 who checks your journal when I'm gone?
  add((ctx, t, s) => { brk(ctx, t, 'think', 'stern', { pad: 'RULES', oG: 'point' }); quote(ctx, '"Who checks your journal when I\'m gone?"', t, s.t0 + 0.05, 'OKAFOR'); }, { cam: C([1.06, 1.14, 120, 40]) });
  // 14 I said: nobody. He waited. Then: me.
  add((ctx, t, s) => { brk(ctx, t, s.dt < 1.6 ? 'sad' : s.dt < 2.5 ? 'think' : 'neutral', 'neutral', { pad: 'RULES', lG: s.dt > 2.5 ? 'pointUp' : null });
    if (s.dt < 1.6) quote(ctx, '"Nobody."', t, s.t0 + 0.1, 'LEO'); else if (s.dt < 2.5) label(ctx, 'HE WAITED.', t, s.t0 + 1.6, CREAM); else { quote(ctx, '"...Me."', t, s.t0 + 2.5, 'LEO'); stamp(ctx, 'ME', t, s.t0 + 2.8, { fill: GREEN, y: 1180, size: 90 }); } },
    { cam: C([1.04, 1.12, -100, 40]) });
  // 15 his last lesson: not a pattern, a day
  add((ctx, t, s) => { brk(ctx, t, 'neutral', 'happy', { pad: 'RULES', oG: 'pointUp' }); label(ctx, 'HIS LAST LESSON', t, s.t0 + 0.3, GOLD);
    if (s.dt > 2.5) stamp(ctx, s.dt < 3.6 ? 'NOT A PATTERN' : 'A DAY', t, s.dt < 3.6 ? s.t0 + 2.5 : s.t0 + 3.6, { fill: s.dt < 3.6 ? RED : GREEN, y: 1180, size: 74 }); }, { in: DIP(0.4), cam: C([1.02, 1.1, 60, 40]) });
  // 16 every Sunday read your own week: every trade, the grade, the why, the feeling
  add((ctx, t, s) => { page(ctx, t, 'SUNDAY', [['READ MY WEEK'], ['EVERY TRADE'], ['THE GRADE', '#1E3A8A'], ['THE WHY', '#1E3A8A'], ['THE FEELING', '#1E3A8A']],
    s.dt < 1.2 ? 1 : s.dt < 3.4 ? 2 : s.dt < 4.0 ? 3 : s.dt < 4.5 ? 4 : 5); }, { in: 'whip', cam: C([1.0, 1.05, 0, 20]) });
  // 17 find one thing; change that, and nothing else
  add((ctx, t, s) => { brk(ctx, t, 'think', 'stern', { pad: 'SUNDAY', oG: 'pointUp' }); if (s.dt < 1.9) label(ctx, 'FIND ONE THING', t, s.t0 + 0.2, GOLD);
    else stamp(ctx, 'CHANGE ONLY THAT', t, s.t0 + 1.9, { fill: BLUE, y: 520, size: 66 }); }, { in: DIP(0.3), cam: C([1.04, 1.12, 0, 40]) });
  // 18 rule nineteen: Sundays I read my own journal; that's my mentor now
  add((ctx, t, s) => { rules(ctx, t, { title: 'RULE 19', lines: ['19. SUNDAYS: I READ MY', '    OWN JOURNAL.', '    ONE LESSON. ONE CHANGE.'], show: s.dt < 1.4 ? 1 : 3, write: s.dt < 1.4 ? clamp(s.dt / 1.2) : clamp((s.dt - 1.4) / 1.8) });
    if (s.dt > 4.5) stamp(ctx, 'MY MENTOR NOW', t, s.t0 + 4.5, { fill: GREEN, y: 1150, size: 66 }); }, { in: 'whip', cam: C([1.0, 1.05, 0, 20]) });
  // 19 Thursday I told Mom he was retiring
  add((ctx, t, s) => { kit(ctx, t, 'sad', 'neutral'); label(ctx, s.dt < 1.2 ? 'THURSDAY NIGHT' : 'I TOLD MOM', t, s.dt < 1.2 ? s.t0 + 0.05 : s.t0 + 1.2, s.dt < 1.2 ? CREAM : GOLD); }, { in: DIP(0.5), cam: C([1.0, 1.06, 0, 40]) });
  // 20 she was quiet; then: invite him. Friday. Dinner here.
  add((ctx, t, s) => { kit(ctx, t, s.dt > 3.0 ? 'shock' : 'neutral', s.dt < 1.8 ? 'sad' : 'stern', { momG: s.dt > 3.0 ? 'point' : null });
    if (s.dt < 1.8) label(ctx, 'QUIET', t, s.t0 + 0.4, CREAM); else q2(ctx, t, s, 4.0, '"Invite him."', '"Friday. Dinner here."', 'MOM'); }, { cam: C([1.04, 1.12, 120, 40]) });
  // 21 he's just a guy from work / he's the reason you come home calm
  add((ctx, t, s) => { kit(ctx, t, s.dt < 3.6 ? 'neutral' : 'sad', s.dt < 3.6 ? 'neutral' : 'happy', { lG: s.dt < 3.6 ? 'shrug' : null });
    q2(ctx, t, s, 3.6, '"He\'s just a guy from work."', '"He\'s the reason you come home calm."', 'LEO', 'MOM'); }, { cam: C([1.02, 1.1, 0, 40]) });
  // 22 Friday, his last shift; the whole crew at the dock door
  add((ctx, t, s) => { dock(ctx, t, s); label(ctx, 'FRIDAY · HIS LAST SHIFT', t, s.t0 + 0.05, GOLD); }, { in: DIP(0.6), cam: C([1.0, 1.06, 0, 40]) });
  // 23 Dave clapped first; even the manager
  add((ctx, t, s) => { dock(ctx, t, s, { clap: true, mgr: s.dt > 2.0, ok: 'happy', leo: 'happy' }); label(ctx, s.dt < 2.0 ? 'DAVE CLAPPED FIRST' : 'EVEN THE MANAGER', t, s.dt < 2.0 ? s.t0 + 0.4 : s.t0 + 2.0, s.dt < 2.0 ? ORANGE : CREAM); }, { cam: C([1.04, 1.1, 0, -20]) });
  // 24 he parked the forklift and turned the key; slowly; like closing a position
  add((ctx, t, s) => { dock(ctx, t, s, { okX: 880, ok: 'neutral', okLook: 0.4, oG: s.dt < 2.4 ? 'point' : null, leo: 'sad' }); label(ctx, 'KEY: OFF', t, s.t0 + 1.6, CREAM);
    if (s.dt > 3.4) stamp(ctx, 'POSITION CLOSED', t, s.t0 + 3.4, { fill: BLUE, y: 1180, size: 64 }); }, { cam: C([1.04, 1.14, 160, 40]) });
  // 25 then he gave me an old plastic badge
  add((ctx, t, s) => { dock(ctx, t, s, { ok: 'happy', leo: 'shock', okX: 640 }); const k = ease.inOutQuad(clamp(s.dt / 1.2)); pitBadge(ctx, t, lerp(620, 420, k), 980, 0.3); },
    { in: DIP(0.3), cam: C([1.04, 1.12, -20, 40]) });
  // 26 his badge from the Chicago trading floor: O, K, A
  add((ctx, t, s) => { flashPit(ctx, t, 'happy', { board: 'CHICAGO · 1998', boardCol: GOLD }); dim(ctx, 0.35); pitBadge(ctx, t, 520, 860, 1.05, { glow: clamp(s.dt / 1.5) });
    if (s.dt > 2.3) stamp(ctx, 'O · K · A', t, s.t0 + 2.3, { fill: RED, y: 1180, size: 72 }); }, { in: 'flash', cam: C([1.0, 1.08, 0, 0]) });
  // 27 I wore this on my worst day; keep it for yours
  add((ctx, t, s) => { dock(ctx, t, s, { ok: 'sad', leo: 'sad', okX: 640, oG: s.dt > 1.8 ? 'point' : null }); pitBadge(ctx, t, 420, 980, 0.3);
    q2(ctx, t, s, 1.8, '"I wore this on my worst day."', '"Keep it for yours."', 'OKAFOR'); }, { in: DIP(0.3), cam: C([1.04, 1.12, 100, 40]) });
  // 28 one last question: what would you tell a kid with four blown accounts?
  add((ctx, t, s) => { dock(ctx, t, s, { ok: 'stern', leo: 'think', okX: 640, oG: 'pointUp' }); pitBadge(ctx, t, 420, 980, 0.3);
    if (s.dt < 1.6) label(ctx, 'ONE LAST QUESTION', t, s.t0 + 0.05, GOLD); else quote(ctx, '"What would you tell a kid with four blown accounts?"', t, s.t0 + 1.6, 'OKAFOR'); },
    { cam: Shots.combine(C([1.06, 1.16, 100, 40]), shake(4, 1.6, 2)) });
  // 29 I had nothing; don't answer now, answer when he shows up
  add((ctx, t, s) => { dock(ctx, t, s, { ok: 'smirk', leo: s.dt < 1.5 ? 'shock' : 'think', okX: 640 }); pitBadge(ctx, t, 420, 980, 0.3);
    if (s.dt < 1.5) label(ctx, 'I HAD NOTHING', t, s.t0 + 0.2, CREAM); else q2(ctx, t, s, 2.9, '"Don\'t answer now."', '"Answer when he shows up."', 'OKAFOR'); }, { cam: C([1.04, 1.12, -100, 40]) });
  // 30 that night he came to dinner; Mom made her soup; he ate two bowls
  add((ctx, t, s) => { dinner(ctx, t, 'happy', 'happy', 'happy', { momG: s.dt > 2.4 && s.dt < 3.6 ? 'point' : null });
    label(ctx, s.dt < 2.4 ? 'FIRST TIME IN OUR KITCHEN' : s.dt < 4.0 ? 'MOM\'S SOUP' : 'TWO BOWLS', t, s.dt < 2.4 ? s.t0 + 0.05 : s.dt < 4.0 ? s.t0 + 2.4 : s.t0 + 4.0, GOLD); },
    { in: DIP(0.6), cam: C([1.0, 1.06, 0, 40]) });
  // 31 Mom asked what I never dared to: why did you help my son?
  add((ctx, t, s) => { dinner(ctx, t, s.dt > 2.6 ? 'shock' : 'neutral', 'neutral', 'stern', { okFace: 1, okLook: 0.5 }); if (s.dt < 2.6) label(ctx, 'WHAT I NEVER DARED TO ASK', t, s.t0 + 0.2, CREAM);
    else quote(ctx, '"Why did you help my son?"', t, s.t0 + 2.6, 'MOM'); }, { cam: C([1.02, 1.08, 40, 40]) });
  // 32 he looked at me: I owed someone a promise
  add((ctx, t, s) => { dinner(ctx, t, 'neutral', 'sad', 'neutral', { okLook: -0.6 }); if (s.dt > 1.6) quote(ctx, '"I owed someone a promise."', t, s.t0 + 1.6, 'OKAFOR'); }, { cam: C([1.06, 1.14, 40, 40]) });
  // 33 and on day six, he wrote down the truth
  add((ctx, t, s) => { dinner(ctx, t, 'shock', 'happy', 'neutral', { oG: 'point', okLook: -0.6 }); quote(ctx, '"And on day six, he wrote down the truth."', t, s.t0 + 0.05, 'OKAFOR');
    if (s.dt > 1.8) stamp(ctx, 'DAY 6: THE TRUTH', t, s.t0 + 1.8, { fill: GREEN, y: 1200, size: 56 }); }, { cam: C([1.04, 1.12, 0, 40]) });
  // 34 Mom smiled: not almost, really
  add((ctx, t, s) => { dinner(ctx, t, 'happy', 'happy', 'laugh'); if (s.dt > 1.4) label(ctx, s.dt < 2.5 ? 'NOT ALMOST.' : 'REALLY.', t, s.dt < 2.5 ? s.t0 + 1.4 : s.t0 + 2.5, GOLD); },
    { cam: C([1.1, 1.22, 300, 0]) });
  // 35 at the door: you don't need me anymore; you need your Sundays
  add((ctx, t, s) => { hall(ctx, t, 0.8); P(ctx, 'okafor', 650, FLOOR + 160, { s: 1.8, mood: 'happy', face: -1, look: -0.5, gesture: s.dt > 3.0 ? 'pointUp' : null });
    P(ctx, 'leo', 290, FLOOR + 160, { s: 1.75, mood: s.dt < 3.0 ? 'sad' : 'neutral', look: 0.5 });
    q2(ctx, t, s, 3.0, '"You don\'t need me anymore."', '"You need your Sundays."', 'OKAFOR'); }, { in: DIP(0.5), cam: C([1.0, 1.08, 0, 40]) });
  // 36 Sunday I opened the journal alone; the badge on the table
  add((ctx, t, s) => { kitchen(ctx, t, { clock: '9:00', day: true, warm: true }); P(ctx, 'leo', 380, 1130, { s: 1.5, pose: 'sit', mood: 'neutral', look: 0.5, lookY: 0.5 }); table(ctx);
    notebook(ctx, 660, 1010, 0.22, 'SUNDAY'); if (s.dt > 2.8) pitBadge(ctx, t, 830, 1020, 0.18, { rot: 0.2 }); label(ctx, 'SUNDAY · ALONE', t, s.t0 + 0.05, GOLD); },
    { in: DIP(0.6), cam: C([1.0, 1.1, 80, 40]) });
  // 37 his question on a fresh page
  add((ctx, t, s) => { page(ctx, t, 'HIS QUESTION', QUESTION, 3, { y0: 620, size: 40 }); pitBadge(ctx, t, 780, 1180, 0.32, { rot: 0.15 }); }, { in: DIP(0.3), cam: C([1.0, 1.06, 0, 20]) });
  // 38 hook: I didn't know yet; months later, he walked into my break room
  add((ctx, t, s) => { warehouse(ctx, t); dim(ctx, s.dt < 1.8 ? 0.3 : 0.2); P(ctx, 'leoWork', 290, FLOOR + 170, { s: 1.85, mood: s.dt < 3.0 ? 'think' : 'shock', look: 0.6 });
    if (s.dt < 1.8) label(ctx, 'NO ANSWER. NOT YET.', t, s.t0 + 0.05, CREAM);
    else { label(ctx, 'MONTHS LATER', t, s.t0 + 1.8, GOLD); const w = ease.outCubic(clamp((s.dt - 2.6) / 1.2)); P(ctx, 'newKid', lerp(1200, 760, w), FLOOR + 170, { s: 1.8, mood: 'sad', face: -1, look: -0.5, pose: w < 1 ? 'walk' : 'stand' }); }
    if (s.dt > 3.3) stamp(ctx, 'WHO IS HE?', t, s.t0 + 3.3, { fill: RED, y: 1180, size: 72 }); }, { in: 'flash', cam: Shots.combine(C([1.0, 1.1, 0, 40]), shake(6, 3.3, 3)) });

  run(SEQ, 29, { next: 'Months later: who walked into the break room?' });
})();
