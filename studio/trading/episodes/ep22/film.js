// NOBODY BELIEVED ME - EP 22 "The Opening Range" (9:16). One shot per voiceover line, in order.
(function () {
  const N = globalThis.NBM;
  const { G, Shots, clamp, lerp, RED, GRN, GOLD, CREAM, INK, FLOOR, P, kitchen, table, laptop, warehouse, forklift, mug,
    stamp, label, quote, dim, black, C, shake, run, bigText, rules, chat, desk, parkingLot, blackCar, microsGrid, callScreen,
    orScreen, orCard, rWeek, OR_TREND, OR_TREND2, OR_FAKE, OR_WIDE, OR_DOWN, OR_CRASH, sweepScreen, SW_WIN, notebook } = N;
  const SEQ = [];
  const add = (draw, o = {}) => SEQ.push({ draw, in: o.in || 'cut', cam: o.cam || C([1.0, 1.05]) });
  const DIP = (d = 0.4) => ({ type: 'dip', dur: d, color: '#000' });

  // break room: Okafor (right) and Leo (left)
  const brk = (ctx, t, oMood, leoMood, o = {}) => {
    warehouse(ctx, t); dim(ctx, 0.3); forklift(ctx, 880, FLOOR + 40, 0.8, -1);
    P(ctx, 'okafor', 700, FLOOR + 170, { s: 1.9, mood: oMood, face: -1, gesture: o.oGesture, look: o.oLook ?? 0 });
    P(ctx, 'leoWork', 290, FLOOR + 170, { s: 1.9, mood: leoMood, gesture: o.lGesture, look: o.lLook ?? 0 });
    mug(ctx, 560, FLOOR + 10, 1.0, t);
  };
  const DESK = { big: 'PAPER', bigCol: GOLD, sub: 'OPENING RANGE', glow: 'rgba(242,184,75,0.22)' };
  const WEEK = [['MON', 'trend day, break up', 2], ['TUE', 'fakeout, back inside', -1], ['WED', 'box 90 pts: too big', null], ['THU', 'break down, chop', -1], ['FRI', 'clean break, trend', 2]];
  const home = (ctx, t, leoMood, momMood, o = {}) => {
    kitchen(ctx, t, { clock: o.clock || '10:40', warm: true });
    P(ctx, 'mom', 720, 1130, { s: 1.5, pose: 'stand', mood: momMood, face: -1, look: -0.5 });
    P(ctx, 'leo', 330, 1130, { s: 1.5, pose: 'sit', mood: leoMood, look: o.lLook ?? 0.4 });
    table(ctx);
    G.rrect(ctx, 400, 1000, 200, 90, 4, { fill: '#F4EEE2', lw: 5, seed: 3220 }); for (let q = 0; q < 3; q++) G.line(ctx, [[420, 1025 + q * 22], [580, 1025 + q * 22]], { color: 'rgba(80,120,200,0.6)', lw: 3, seed: 3221 + q });
  };

  // 0 cold open: show me your opening range, kid
  add((ctx, t, s) => { black(ctx, '#0E1118'); bigText(ctx, 'SHOW ME YOUR', t, s.t0 + 0.05, 600, { color: CREAM, size: 76, stroke: true }); bigText(ctx, 'OPENING RANGE', t, s.t0 + 0.4, 730, { color: GOLD, size: 86, stroke: true });
    if (s.dt > 2.2) stamp(ctx, 'NO IDEA.', t, s.t0 + 2.2, { fill: RED, y: 960, size: 84 }); }, { cam: Shots.combine(C([1.0, 1.1]), shake(12, 0.4, 3)) });
  // 1 I'm Leo
  add((ctx, t, s) => { warehouse(ctx, t); dim(ctx, 0.25); P(ctx, 'leoWork', 540, FLOOR + 170, { s: 2.0, mood: 'neutral' }); label(ctx, 'LEO · 22 · NIGHT SHIFT', t, s.t0 + 0.05, GOLD);
    if (s.dt > 2.7) label(ctx, 'FUNDED · TRYING NOT TO BLOW IT', t, s.t0 + 2.7, CREAM, 400); }, { in: 'whip', cam: C([1.0, 1.08, 0, 40]) });
  // 2 Ray offered ten times my size; not yet
  add((ctx, t, s) => { if (s.dt < 4.6) { parkingLot(ctx, t); blackCar(ctx, 720, 1130, 1.0); P(ctx, 'rival', 470, FLOOR + 170, { s: 1.8, mood: 'smirk', face: -1, look: -0.5 });
      label(ctx, 'RAY DELANEY', t, s.t0 + 0.1, GOLD); if (s.dt > 2.4) label(ctx, '10x MY SIZE', t, s.t0 + 2.4, CREAM, 400); }
    else { microsGrid(ctx, t, 3, 1, { title: 'ME: 3 MICROS', col: GRN, foot: 'NOT YET.', footCol: GRN }); } }, { in: DIP(0.3), cam: C([1.0, 1.08, 40, 40]) });
  // 3 on break: what's an opening range?
  add((ctx, t, s) => { brk(ctx, t, 'neutral', 'neutral', { lGesture: s.dt > 2.8 ? 'shrug' : null }); if (s.dt <= 2.8) label(ctx, 'OKAFOR · THE OLD FORKLIFT DRIVER', t, s.t0 + 0.6, GOLD);
    if (s.dt > 2.8) quote(ctx, '"What\'s an opening range?"', t, s.t0 + 2.8, 'LEO'); }, { in: DIP(0.4), cam: C([1.0, 1.08, -40, 40]) });
  // 4 what happens at nine thirty?
  add((ctx, t, s) => { brk(ctx, t, 'stern', 'neutral', { oGesture: 'pointUp' }); quote(ctx, '"What happens at 9:30?"', t, s.t0 + 0.1, 'OKAFOR'); }, { cam: C([1.04, 1.14, 160, 20]) });
  // 5 the market opens: everybody clicks at once
  add((ctx, t, s) => { orScreen(ctx, t, { span: 18, view: [0.34, 0.62], m: OR_TREND, k: clamp(s.dt / 4.0) * 0.18, title: '9:30 · THE OPEN' }); if (s.dt > 1.6) stamp(ctx, 'EVERYBODY CLICKS', t, s.t0 + 1.6, { fill: RED, y: 1140, size: 60 }); },
    { in: 'flash', cam: Shots.combine(C([1.0, 1.08]), shake(7, 1.6, 3)) });
  // 6 the loudest minutes; he drew a box on cardboard
  add((ctx, t, s) => { orCard(ctx, t, clamp((s.dt - 0.4) / 3.2)); if (s.dt < 2.4) label(ctx, 'THE LOUDEST MINUTES', t, s.t0 + 0.1, GOLD, 300); }, { in: DIP(0.3), cam: C([1.0, 1.06, 0, 40]) });
  // 7 high and low of the first minutes; many use fifteen
  add((ctx, t, s) => { orScreen(ctx, t, { span: 18, view: [0.34, 0.62], m: OR_TREND, k: 8 / 46, box: clamp((s.dt - 0.3) / 1.2), lines: false, title: 'OPENING RANGE' }); if (s.dt > 4.0) stamp(ctx, '15 MINUTES', t, s.t0 + 4.0, { fill: '#2D4A6E', y: 1140, size: 64 }); }, { in: 'flash', cam: C([1.0, 1.06, -60, 0]) });
  // 8 9:30 to 9:45: mark top, bottom, wait
  add((ctx, t, s) => { orScreen(ctx, t, { span: 18, view: [0.34, 0.62], m: OR_TREND, k: 9 / 46, box: 1, lines: s.dt > 1.3, title: '9:30 - 9:45' }); if (s.dt > 4.0) stamp(ctx, 'WAIT.', t, s.t0 + 4.0, { fill: '#2E7D4F', y: 1140, size: 70 }); }, { cam: C([1.04, 1.1, -40, 0]) });
  // 9 above the top some buy, below the bottom some sell
  add((ctx, t, s) => { orScreen(ctx, t, { span: 18, view: [0.34, 0.62], m: OR_TREND, k: 9 / 46, box: 1, title: 'BREAKOUT?' }); const BG = { align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, stroke: INK, strokeW: 8 };
    if (s.dt > 0.8) G.text(ctx, 'ABOVE = SOME BUY', 600, 560, { ...BG, size: 46, color: GRN }); if (s.dt > 3.5) G.text(ctx, 'BELOW = SOME SELL', 600, 1060, { ...BG, size: 46, color: RED }); }, { cam: C([1.0, 1.06]) });
  // 10 the open was the argument; the breakout shows who won. for now
  add((ctx, t, s) => { orScreen(ctx, t, { span: 18, view: [0.34, 0.62], m: OR_TREND, k: clamp(0.2 + s.dt / 3.6 * 0.12), box: 1, brk: true, title: 'WHO WON?' }); if (s.dt > 3.6) stamp(ctx, 'FOR NOW.', t, s.t0 + 3.6, { fill: '#2D4A6E', y: 1140, size: 62 }); }, { in: 'whip', cam: C([1.0, 1.08, 40, 0]) });
  // 11 where's your stop?
  add((ctx, t, s) => { brk(ctx, t, 'stern', 'neutral', { oGesture: 'point' }); quote(ctx, '"Where\'s your stop?"', t, s.t0 + 0.4, 'OKAFOR'); }, { in: DIP(0.3), cam: C([1.04, 1.14, 160, 20]) });
  // 12 other side of the box, or the middle
  add((ctx, t, s) => { orScreen(ctx, t, { m: OR_TREND, k: 0.3, box: 1, brk: true, trade: s.dt > 1.9, title: 'STOP?' }); if (s.dt < 1.9) label(ctx, 'OTHER SIDE OF THE BOX', t, s.t0 + 0.1, CREAM, 1140); else label(ctx, 'OR THE MIDDLE', t, s.t0 + 1.9, GOLD, 1140); }, { cam: C([1.02, 1.08, 0, 20]) });
  // 13 how big is the box?
  add((ctx, t, s) => { brk(ctx, t, 'stern', 'shock', { oGesture: s.dt > 1.8 ? 'point' : null }); if (s.dt > 1.8) quote(ctx, '"How big is the box?"', t, s.t0 + 1.8, 'OKAFOR'); else label(ctx, 'THE QUESTION THAT MATTERED', t, s.t0 + 0.3, GOLD); }, { in: DIP(0.3), cam: C([1.02, 1.12, 120, 20]) });
  // 14 some days twenty points, some days eighty
  add((ctx, t, s) => { const w = s.dt > 1.4; orScreen(ctx, t, { m: w ? OR_WIDE : OR_TREND, k: 9 / 46, box: 1, width: w ? '80 PTS' : '20 PTS', title: w ? 'ANOTHER DAY' : 'ONE DAY' }); }, { in: 'flash', cam: C([1.0, 1.06]) });
  // 15 80 points x 3 micros = $480; my stop is $60
  add((ctx, t, s) => { black(ctx, '#0E1118'); bigText(ctx, '80 PTS x $2 x 3', t, s.t0 + 0.05, 560, { color: CREAM, size: 80, stroke: true });
    if (s.dt > 1.6) bigText(ctx, '= $480', t, s.t0 + 1.6, 720, { color: RED, size: 130, stroke: true }); if (s.dt > 3.3) stamp(ctx, 'MY STOP: $60', t, s.t0 + 3.3, { fill: '#2E7D4F', y: 960, size: 72 }); }, { in: 'whip', cam: C([1.0, 1.08]) });
  // 16 the box decides your size, or tells you to sit out
  add((ctx, t, s) => { black(ctx, '#0E1118'); bigText(ctx, 'THE BOX DECIDES', t, s.t0 + 0.05, 620, { color: GOLD, size: 84, stroke: true }); bigText(ctx, 'YOUR SIZE', t, s.t0 + 0.5, 760, { color: CREAM, size: 84, stroke: true });
    if (s.dt > 1.6) stamp(ctx, 'OR: SIT OUT', t, s.t0 + 1.6, { fill: '#2D4A6E', y: 960, size: 80 }); }, { cam: C([1.0, 1.06]) });
  // 17 where does it work? trend days
  add((ctx, t, s) => { orScreen(ctx, t, { m: OR_TREND, k: clamp(0.3 + s.dt / 3.8 * 0.7), box: 1, brk: true, title: 'TREND DAY' }); if (s.dt > 1.3) stamp(ctx, 'KEEPS GOING', t, s.t0 + 2.6, { fill: '#2E7D4F', y: 1140, size: 60 }); }, { in: DIP(0.3), cam: C([1.0, 1.06, 0, 20]) });
  // 18 where does it fail? rule five
  add((ctx, t, s) => { if (s.dt < 1.5) { brk(ctx, t, 'stern', 'neutral', { oGesture: 'point' }); quote(ctx, '"Where does it fail?"', t, s.t0 + 0.05, 'OKAFOR'); }
    else rules(ctx, t, { title: 'MY RULES', lines: ['5. VWAP CROSSED 3x', '   = RANGE DAY, SIT OUT'], show: 2, write: 1, circle: clamp((s.dt - 1.7) / 0.8), circleRow: 0 }); }, { cam: C([1.02, 1.1, 60, 20]) });
  // 19 range days: pokes above, pulls people in, falls back inside
  add((ctx, t, s) => { orScreen(ctx, t, { m: OR_FAKE, k: clamp(0.25 + s.dt / 4.9 * 0.35), box: 1, brk: s.dt > 1.8, title: 'RANGE DAY', fakeTag: s.dt > 4.3 }); }, { in: 'flash', cam: C([1.0, 1.06, 20, 0]) });
  // 20 a fakeout: their stops become fuel
  add((ctx, t, s) => { orScreen(ctx, t, { m: OR_FAKE, k: clamp(0.6 + s.dt / 2.9 * 0.4), box: 1, brk: true, title: 'FAKEOUT' }); stamp(ctx, 'FAKEOUT', t, s.t0 + 0.05, { fill: RED, y: 470, size: 80 });
    if (s.dt > 1.4) label(ctx, 'THEIR STOPS = FUEL', t, s.t0 + 1.4, GOLD, 1140); }, { cam: Shots.combine(C([1.0, 1.08]), shake(8, 0.1, 3)) });
  // 21 my sweep model, upside down; raised eyebrows
  add((ctx, t, s) => { if (s.dt < 3.4) { sweepScreen(ctx, t, { m: SW_WIN, k: 0.7, step: 2, title: 'MY MODEL' }); label(ctx, 'UPSIDE DOWN?', t, s.t0 + 1.4, GOLD, 1140); }
    else brk(ctx, t, 'smirk', 'happy'); }, { in: 'whip', cam: C([1.0, 1.06]) });
  // 22 I wanted to trade it, Ray was watching
  add((ctx, t, s) => { desk(ctx, t, 'angry', null, { big: 'LIVE', bigCol: RED, sub: 'OPENING RANGE?', glow: 'rgba(255,77,94,0.25)' }, '9:44'); label(ctx, 'MONDAY · 9:44', t, s.t0 + 0.05, GOLD);
    if (s.dt > 1.8) label(ctx, 'RAY IS WATCHING', t, s.t0 + 1.8, CREAM, 400); }, { in: DIP(0.4), cam: C([1.0, 1.08, -60, 40]) });
  // 23 how many times have you traded it?
  add((ctx, t, s) => { brk(ctx, t, 'stern', 'neutral', { oGesture: 'point' }); quote(ctx, '"How many times have you traded it?"', t, s.t0 + 0.3, 'OKAFOR'); }, { in: DIP(0.3), cam: C([1.04, 1.14, 160, 20]) });
  // 24 zero
  add((ctx, t, s) => { black(ctx, '#0E1118'); bigText(ctx, '0', t, s.t0 + 0.02, 760, { color: RED, size: 300, stroke: true }); }, { in: 'flash', cam: Shots.combine(C([1.0, 1.1]), shake(10, 0.05, 3)) });
  // 25 rule fifteen: any new tool goes on paper first
  add((ctx, t, s) => { rules(ctx, t, { title: 'MY RULES', lines: ['15. ANY NEW TOOL:', '    PAPER FIRST.', '    real money only after', '    the paper says something'], show: s.dt < 1.0 ? 1 : s.dt < 2.0 ? 2 : 4, write: 1 }); }, { in: DIP(0.4), cam: C([1.0, 1.06, 0, 40]) });
  // 26 live: my model, 3 micros; opening range on paper
  add((ctx, t, s) => { desk(ctx, t, 'neutral', null, DESK, '9:30'); label(ctx, 'LIVE: MY MODEL · 3 MICROS · $60', t, s.t0 + 0.6, GRN); if (s.dt > 3.7) label(ctx, 'PAPER: OPENING RANGE', t, s.t0 + 3.7, GOLD, 400); }, { in: DIP(0.3), cam: C([1.0, 1.06, -40, 40]) });
  // 27 Monday trend day: +2R
  add((ctx, t, s) => { orScreen(ctx, t, { m: OR_TREND, k: clamp(0.25 + s.dt / 3.5 * 0.75), box: 1, brk: true, trade: true, title: 'PAPER · MONDAY' }); }, { in: 'whip', cam: C([1.0, 1.05]) });
  // 28 Tuesday fakeout: -1R
  add((ctx, t, s) => { orScreen(ctx, t, { m: OR_FAKE, k: clamp(0.3 + s.dt / 3.5 * 0.4), box: 1, brk: true, trade: true, title: 'PAPER · TUESDAY' }); }, { in: 'whip', cam: C([1.0, 1.05]) });
  // 29 Wednesday: box 90 pts wide, no trade
  add((ctx, t, s) => { orScreen(ctx, t, { m: OR_WIDE, k: clamp(0.2 + s.dt / 3.5 * 0.5), box: 1, width: '90 PTS', title: 'PAPER · WEDNESDAY' }); if (s.dt > 2.9) stamp(ctx, 'NO TRADE', t, s.t0 + 2.9, { fill: '#2D4A6E', y: 1140, size: 66 }); }, { in: 'whip', cam: C([1.0, 1.05]) });
  // 30 Thursday: break below, chop, stopped -1R
  add((ctx, t, s) => { orScreen(ctx, t, { m: OR_DOWN, k: clamp(0.25 + s.dt / 3.6 * 0.75), box: 1, brk: true, trade: true, title: 'PAPER · THURSDAY' }); }, { in: 'whip', cam: C([1.0, 1.05]) });
  // 31 Friday: clean break and trend, +2R
  add((ctx, t, s) => { orScreen(ctx, t, { m: OR_TREND2, k: clamp(0.25 + s.dt / 3.8 * 0.75), box: 1, brk: true, trade: true, title: 'PAPER · FRIDAY' }); }, { in: 'whip', cam: C([1.0, 1.05]) });
  // 32 five days, four trades, +2R; proves nothing
  add((ctx, t, s) => { rWeek(ctx, t, WEEK, 1, { total: true, note: s.dt > 3.6 ? '4 trades. proves nothing.' : '' }); }, { in: DIP(0.3), cam: C([1.0, 1.06, 0, 20]) });
  // 33 Friday night: photo of the page to Ray
  add((ctx, t, s) => { chat(ctx, t, 'RAY DELANEY', [{ from: 'me', text: '[photo] paper week' }], 1); label(ctx, 'FRIDAY NIGHT', t, s.t0 + 0.05, GOLD); }, { in: DIP(0.4), cam: C([1.0, 1.04]) });
  // 34 that's it? plus two R?
  add((ctx, t, s) => { chat(ctx, t, 'RAY DELANEY', [{ from: 'me', text: '[photo] paper week' }, { from: 'them', text: "That's it? +2R?" }], 2); }, { cam: C([1.0, 1.04]) });
  // 35 four trades isn't a result, it's a start
  add((ctx, t, s) => { chat(ctx, t, 'RAY DELANEY', [{ from: 'me', text: '[photo] paper week' }, { from: 'them', text: "That's it? +2R?" }, { from: 'me', text: "4 trades isn't a result." }, { from: 'me', text: "It's a start." }], s.dt < 2.2 ? 3 : 4); }, { cam: C([1.0, 1.04]) });
  // 36 three dots; huh. keep them coming
  add((ctx, t, s) => { const B = [{ from: 'them', text: "That's it? +2R?" }, { from: 'me', text: "4 trades isn't a result." }, { from: 'me', text: "It's a start." }];
    chat(ctx, t, 'RAY DELANEY', [...B, { from: 'them', text: s.dt < 1.7 ? '. . .' : "Huh. Keep 'em coming." }], 4); }, { cam: C([1.0, 1.06]) });
  // 37 Mom reads over my shoulder: is that good?
  add((ctx, t, s) => { home(ctx, t, 'neutral', 'neutral'); if (s.dt > 1.6) quote(ctx, '"Is that good?"', t, s.t0 + 1.6, 'MOM'); else label(ctx, 'HOME', t, s.t0 + 0.05, GOLD); }, { in: DIP(0.5), cam: C([1.0, 1.08, 40, 40]) });
  // 38 it's honest / that's better
  add((ctx, t, s) => { const a = s.dt < 2.5; home(ctx, t, a ? 'neutral' : 'happy', a ? 'neutral' : 'happy', { lLook: 0.6 }); quote(ctx, a ? '"It\'s honest."' : '"That\'s better."', t, s.t0 + (a ? 0.9 : 2.5), a ? 'LEO' : 'MOM'); }, { cam: C([1.04, 1.12, 80, 0]) });
  // 39 then came Monday
  add((ctx, t, s) => { black(ctx, '#0E1118'); bigText(ctx, 'MONDAY', t, s.t0 + 0.05, 760, { color: CREAM, size: 140, stroke: true }); }, { in: DIP(0.5), cam: C([1.0, 1.12]) });
  // 40 9:31: the first minute fell more than a whole normal day
  add((ctx, t, s) => { orScreen(ctx, t, { span: 16, m: OR_CRASH, k: s.dt < 1.9 ? 0.022 : clamp(0.022 + (s.dt - 1.9) / 2.3 * 0.12), title: '9:31' }); if (s.dt > 1.9) stamp(ctx, '1 MINUTE > 1 WHOLE DAY', t, s.t0 + 1.9, { fill: RED, y: 1140, size: 52 }); },
    { in: 'flash', cam: Shots.combine(C([1.0, 1.1]), shake(12, 1.9, 5)) });
  // 41 hook: and it wasn't stopping
  add((ctx, t, s) => { orScreen(ctx, t, { span: 16, m: OR_CRASH, k: clamp(0.15 + s.dt / 2.5 * 0.2), title: '9:3' + Math.min(9, 1 + Math.floor(s.dt * 3)) }); dim(ctx, 0.2, '60,0,0');
    stamp(ctx, "IT WASN'T STOPPING", t, s.t0 + 0.3, { fill: RED, y: 600, size: 66 }); }, { cam: Shots.combine(C([1.0, 1.18]), shake(14, 0.3, 6)) });

  run(SEQ, 22, { next: 'The market crashes at the open. What does Leo do?' });
})();
