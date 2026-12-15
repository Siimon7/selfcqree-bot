// NOBODY BELIEVED ME - EP 14 "Okafor Doesn't Show Up" (9:16). One shot per voiceover line, in order.
(function () {
  const N = globalThis.NBM;
  const { G, Shots, clamp, lerp, ease, RED, GRN, GOLD, CREAM, INK, FLOOR, P, kitchen, table, laptop, warehouse, forklift, street, phone, hall,
    stamp, label, quote, dim, black, C, shake, run, bigText, sticky, sweepScreen, SW_FAIL, rules, bus,
    accountPanel, trailChart, weekBars, ecg, hospital, bedFront, envelope, soupPot } = N;
  const SEQ = [];
  const add = (draw, o = {}) => SEQ.push({ draw, in: o.in || 'cut', cam: o.cam || C([1.0, 1.05]) });

  const PJ = { baseline: 'middle', fam: 'Permanent Marker', weight: 400 };
  const journal = (ctx, rows, o = {}) => {
    black(ctx, '#2A2118'); N.notebook(ctx, 520, 820, 1.05, o.title || 'JOURNAL');
    rows.forEach(([l, r, c, lc], i) => { const yy = (o.top || 600) + i * (o.gap || 110); G.text(ctx, l, 260, yy, { ...PJ, size: o.size || 46, color: lc || INK, maxW: r ? 400 : 560 }); if (r) G.text(ctx, r, 790, yy, { ...PJ, size: o.size || 46, align: 'right', color: c }); });
  };
  // Leo at the laptop at home (after the night shift)
  const desk = (ctx, t, mood, lap = {}, o = {}) => {
    kitchen(ctx, t, { clock: o.clock || '7:02', day: true });
    P(ctx, 'leo', 380, 1130, { s: 1.5, pose: 'sit', mood, look: o.look ?? 0.6, lookY: 0.3, sweat: o.sweat || 0, gesture: o.gesture });
    table(ctx); laptop(ctx, t, 760, 1060, { glow: 'rgba(90,140,255,0.22)', ...lap });
  };
  // hospital: Okafor in bed (right), optional Leo standing/sitting (left), optional Mom
  const room = (ctx, t, okMood, o = {}) => {
    hospital(ctx, t, { bpm: o.bpm });
    P(ctx, 'okaforBed', 660, 1110, { s: 1.45, pose: 'sit', mood: okMood, face: -1, gesture: o.okGesture, look: o.okLook ?? -0.3 });
    bedFront(ctx, 680);
    if (o.leo) P(ctx, 'leo', o.leoX ?? 230, o.leoSit ? 1180 : FLOOR + 120, { s: 1.5, pose: o.leoSit ? 'sit' : 'stand', mood: o.leo, gesture: o.leoGesture, look: 0.4 });
    if (o.mom) { P(ctx, 'mom', 200, FLOOR + 120, { s: 1.5, mood: o.mom, look: 0.4 }); }
  };
  const okQ = (txt, mood = 'neutral', o = {}) => (ctx, t, s) => { room(ctx, t, mood, o); quote(ctx, typeof txt === 'function' ? txt(s) : txt, t, s.t0 + (o.qd || 0.1), 'OKAFOR'); };
  const leoQ = (txt, mood = 'sad') => (ctx, t, s) => { room(ctx, t, 'neutral', { leo: mood, leoX: 300 }); quote(ctx, txt, t, s.t0 + 0.05, 'LEO'); };
  const RULES = ['1. STOP ON EVERY TRADE', '4. AFTER A STOP: WALK', '   AWAY 10 MINUTES', '10. FULL STOP DOESN\'T', '   FIT? DONE FOR THE DAY'];
  const WK6 = [-40, 0, 80, 80, -40];
  const WKS = [{ lab: 'W2', bal: 50000, floor: 48600 }, { lab: 'W3', bal: 49400, floor: 48600 }, { lab: 'W4', bal: 49600, floor: 48600 }, { lab: 'W5', bal: 49800, floor: 48600 }, { lab: 'W6', bal: 49880, floor: 48600 }];

  // 0 cold open: four calls, the parked forklift
  add((ctx, t, s) => { warehouse(ctx, t); dim(ctx, 0.3); forklift(ctx, 620, FLOOR + 40, 1.0, -1); P(ctx, 'leoWork', 240, FLOOR + 170, { s: 1.6, mood: 'tired', gesture: 'phone' }); label(ctx, 'CALL ' + Math.min(4, 1 + Math.floor(s.dt / 0.7)) + ' · NO ANSWER', t, s.t0 + 0.05, CREAM); if (s.dt > 3.0) stamp(ctx, 'PARKED ALL NIGHT', t, s.t0 + 3.0, { fill: RED, y: 520, size: 56 }); }, { cam: Shots.combine(C([1.0, 1.1, 0, 30]), shake(10, 0.3, 3)) });
  // 1 eleven years
  add((ctx, t, s) => { black(ctx); bigText(ctx, '11 YEARS', t, s.t0 + 0.05, 600, { color: CREAM, size: 120, stroke: true }); bigText(ctx, '0 MISSED SHIFTS', t, s.t0 + 1.0, 780, { color: GOLD, size: 70, stroke: true }); }, { in: 'whip' });
  // 2 the shift lead
  add((ctx, t, s) => { warehouse(ctx, t); dim(ctx, 0.15); P(ctx, 'lead', 700, FLOOR + 170, { s: 1.9, mood: 'sad', face: -1 }); P(ctx, 'leoWork', 290, FLOOR + 170, { s: 1.9, mood: s.dt > 2.2 ? 'shock' : 'neutral' }); quote(ctx, s.dt < 2.4 ? '"Okafor? Ambulance."' : '"Saturday night."', t, s.t0 + 0.6, 'SHIFT LEAD · 4:00 AM'); });
  // 3 his heart
  add((ctx, t, s) => { black(ctx, '#05080C'); ecg(ctx, t, 60, 620, 900, 360, { lw: 8, speed: 320 }); bigText(ctx, 'HIS HEART.', t, s.t0 + 0.3, 460, { color: RED, size: 100, stroke: true }); if (s.dt > 1.6) bigText(ctx, "THAT'S ALL ANYBODY KNEW", t, s.t0 + 1.6, 1120, { color: '#9AA3B8', size: 44 }); }, { in: { type: 'dip', dur: 0.4, color: '#000' }, cam: C([1.0, 1.08]) });
  // 4-6 home, the laptop, the phone
  add((ctx, t, s) => { desk(ctx, t, 'tired', { big: '9:30', bigCol: GOLD, sub: 'MARKET OPENS' }, { clock: '7:02' }); label(ctx, 'HOME · 7:02 AM', t, s.t0 + 0.1, CREAM); }, { in: { type: 'dip', dur: 0.4, color: '#000' }, cam: C([1.0, 1.08, 60, 40]) });
  add((ctx, t, s) => { desk(ctx, t, 'tired', { data: SW_FAIL.d, upto: 0.4, sub: 'NQ' }, { clock: '7:15' }); if (s.dt > 1.3) stamp(ctx, 'NO SLEEP', t, s.t0 + 1.3, { fill: '#2D4A6E', y: 440, size: 72 }); });
  add((ctx, t, s) => { desk(ctx, t, 'sad', { data: SW_FAIL.d, upto: 0.5, sub: '9:41' }, { clock: '9:41', gesture: 'phone', look: 0 }); label(ctx, '9:41 · NO MESSAGES', t, s.t0 + 0.1, CREAM); }, { cam: C([1.0, 1.1, 80, 40]) });
  // 7-9 the impulsive click and the stop-out
  add((ctx, t, s) => { const k = lerp(0.45, (SW_FAIL.sweepI + 1) / 44, clamp(s.dt / 1.6)); sweepScreen(ctx, t, { m: SW_FAIL, k, step: 2, title: '9:41', titleCol: RED }); if (s.dt > 1.7) stamp(ctx, 'CLICK. NO CLOSE ABOVE.', t, s.t0 + 1.7, { fill: RED, y: 470, size: 46 }); }, { in: 'whip', cam: Shots.combine(C([1.0, 1.06]), shake(8, 1.7, 3)) });
  add((ctx, t, s) => { desk(ctx, t, 'stern', { data: SW_FAIL.d, upto: 0.6, sub: 'LONG' }, { clock: '9:42', sweat: 0.4 }); sticky(ctx, 820, 470, 'SAY THE\nSTEP', { k: clamp(s.dt / 0.3), size: 44 }); if (s.dt > 0.8) { ctx.save(); ctx.strokeStyle = RED; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(660, 380); ctx.lineTo(980, 560); ctx.stroke(); ctx.restore(); } if (s.dt > 1.6) stamp(ctx, 'VWAP?', t, s.t0 + 1.6, { color: GOLD, y: 720, x: 300, size: 70 }); });
  add((ctx, t, s) => { sweepScreen(ctx, t, { m: SW_FAIL, k: 1, step: 3, title: 'STOPPED', titleCol: RED, pnl: -40 }); if (s.dt > 1.4) stamp(ctx, 'GRADE F', t, s.t0 + 1.4, { fill: RED, y: 470, size: 80 }); }, { in: 'flash', cam: Shots.combine(C([1.0, 1.06]), shake(12, 0.5, 4)) });
  // 10 the realisation
  add((ctx, t, s) => { black(ctx, '#121019'); bigText(ctx, 'NOT TRADING THE CHART', t, s.t0 + 0.05, 520, { color: '#9AA3B8', size: 54 }); bigText(ctx, 'TRADING SO I', t, s.t0 + 1.4, 700, { color: RED, size: 72, stroke: true }); bigText(ctx, "WOULDN'T THINK", t, s.t0 + 1.8, 820, { color: RED, size: 72, stroke: true }); }, { in: 'whip', cam: C([1.0, 1.1]) });
  // 11 the bus
  add((ctx, t, s) => { street(ctx, t); bus(ctx, lerp(1300, 520, ease.outCubic(clamp(s.dt / 1.6))), FLOOR, 1.0, -1); label(ctx, 'TO THE HOSPITAL', t, s.t0 + 0.4, GOLD); }, { in: { type: 'dip', dur: 0.4, color: '#000' } });
  // 12-14 hospital
  add((ctx, t, s) => { room(ctx, t, s.dt < 1.0 ? 'sleep' : 'tired'); label(ctx, 'ROOM 412', t, s.t0 + 0.1, CREAM); if (s.dt > 2.4) stamp(ctx, 'SMALL HEART ATTACK', t, s.t0 + 2.4, { fill: '#2D4A6E', y: 600, size: 50 }); }, { in: { type: 'dip', dur: 0.6, color: '#000' }, cam: C([1.0, 1.08, 120, 60]) });
  add((ctx, t, s) => { black(ctx, '#0E1118'); bigText(ctx, 'STENT', t, s.t0 + 0.05, 440, { color: GOLD, size: 100, stroke: true }); bigText(ctx, 'A TINY MESH TUBE', t, s.t0 + 0.6, 580, { color: CREAM, size: 50 }); bigText(ctx, 'HOLDS THE ARTERY OPEN', t, s.t0 + 1.2, 660, { color: CREAM, size: 50 }); bigText(ctx, 'HOME: A FEW DAYS', t, s.t0 + 2.2, 860, { color: GRN, size: 58, stroke: true }); bigText(ctx, 'FORKLIFT: WEEKS', t, s.t0 + 3.2, 970, { color: RED, size: 58, stroke: true }); }, { in: 'whip' });
  add(okQ((s) => (s.dt < 1.6 ? '"Eleven years."' : '"You ruined my record."'), 'smirk', { leo: 'sad' }), { cam: C([1.0, 1.06, 0, 40]) });
  // 15-20 the questions
  add(leoQ('"-$40. Grade F."'));
  add(okQ('"Did you sleep?"', 'stern'), { cam: C([1.05, 1.1, 120, 40]) });
  add(leoQ('"No."', 'tired'));
  add(okQ('"Were you calm?"', 'stern'), { cam: C([1.08, 1.12, 120, 40]) });
  add(leoQ('"No."', 'sad'));
  add(okQ('"Then who sent you to the screen?"', 'stern', { okGesture: 'pointUp' }), { cam: C([1.0, 1.08, 120, 40]) });
  // 21-24 rule thirteen
  add((ctx, t, s) => { black(ctx, '#121019'); bigText(ctx, 'PILOTS CHECK', t, s.t0 + 0.05, 440, { color: CREAM, size: 70, stroke: true }); bigText(ctx, 'THE PLANE', t, s.t0 + 0.4, 540, { color: CREAM, size: 70, stroke: true }); bigText(ctx, 'WHO CHECKS', t, s.t0 + 2.4, 760, { color: GOLD, size: 84, stroke: true }); bigText(ctx, 'THE PILOT?', t, s.t0 + 2.8, 880, { color: GOLD, size: 84, stroke: true }); }, { in: 'whip' });
  add((ctx, t, s) => { black(ctx, '#0E1118'); bigText(ctx, 'TIRED + WORRIED', t, s.t0 + 0.05, 460, { color: '#9AA3B8', size: 64 }); bigText(ctx, 'DECIDES FASTER', t, s.t0 + 1.2, 640, { color: RED, size: 70, stroke: true }); bigText(ctx, 'CHECKS LESS', t, s.t0 + 2.0, 760, { color: RED, size: 70, stroke: true }); if (s.dt > 3.0) label(ctx, 'NOT A STRATEGY · A GUARD RAIL', t, s.t0 + 3.0, CREAM, 980); });
  add((ctx, t, s) => { journal(ctx, [['BEFORE THE OPEN:', '', ''], ['SLEPT?', '☐', INK], ['ATE?', '☐', INK], ['HEAD HERE?', '☐', INK]].slice(0, 1 + Math.floor(s.dt / 1.2)), { title: 'RULE 13', size: 50, top: 580, gap: 120 }); }, { in: 'flash' });
  add((ctx, t, s) => { journal(ctx, [['1 NO', '1 MICRO', '#B0782A'], ['2 NO', 'NO TRADE', RED], ['NO ARGUING.', '', '', '#1E3A8A']].slice(0, 1 + Math.floor(s.dt / 1.3)), { title: 'RULE 13', size: 54, top: 600, gap: 140 }); });
  // 25-31 role reversal: Leo reads to him
  add((ctx, t, s) => { room(ctx, t, 'happy', { leo: 'neutral', leoSit: true, leoX: 220 }); N.notebook(ctx, 300, 1010, 0.28, ''); label(ctx, 'READ TO ME', t, s.t0 + 0.4, GOLD); }, { in: { type: 'dip', dur: 0.4, color: '#000' }, cam: C([1.0, 1.06, 0, 40]) });
  add((ctx, t, s) => { rules(ctx, t, { lines: RULES, show: 1, write: clamp(s.dt / 1.5) }); }, { in: 'fade' });
  add((ctx, t, s) => { rules(ctx, t, { lines: RULES, show: 3, write: clamp(s.dt / 1.0) }); });
  add((ctx, t, s) => { rules(ctx, t, { lines: RULES, show: 5, write: clamp(s.dt / 1.0) }); });
  add(okQ('"Who wrote these?"', 'sleep', { leo: 'neutral', leoSit: true, leoX: 220, qd: 1.0 }), { in: 'fade', cam: C([1.0, 1.1, 120, 40]) });
  add((ctx, t, s) => { room(ctx, t, 'sleep', { leo: 'happy', leoSit: true, leoX: 220 }); quote(ctx, '"You did."', t, s.t0 + 0.05, 'LEO'); });
  add(okQ((s) => (s.dt < 2.0 ? '"I only asked the questions."' : '"You wrote the answers."'), 'happy', { leo: 'happy', leoSit: true, leoX: 220, qd: 0.6 }), { cam: C([1.0, 1.08, 60, 40]) });
  // 32-33 Mom and the soup
  add((ctx, t, s) => { room(ctx, t, 'happy', { mom: 'happy' }); soupPot(ctx, t, 330, 1120, 0.9); label(ctx, 'NEXT DAY', t, s.t0 + 0.1, CREAM); }, { in: { type: 'dip', dur: 0.5, color: '#000' }, cam: C([1.0, 1.06, 0, 40]) });
  add((ctx, t, s) => { room(ctx, t, s.dt < 1.6 ? 'happy' : 'smirk', { mom: 'laugh', okGesture: s.dt < 1.6 ? 'wave' : null }); soupPot(ctx, t, 330, 1120, 0.9); if (s.dt > 1.6) quote(ctx, '"Sit back down!"', t, s.t0 + 1.6, 'NURSE'); }, { cam: Shots.combine(C([1.0, 1.06]), shake(6, 0.4, 2)) });
  // 34-37 week six
  add((ctx, t, s) => { weekBars(ctx, t, WK6, s.dt < 2.4 ? 0.2 : 0.4, { title: 'WEEK 6 · 2 MICROS', max: 100 }); G.text(ctx, 'F', 80 + 0.5 * 164, 860, { baseline: 'middle', fam: 'Bungee', weight: 400, size: 44, align: 'center', color: RED }); if (s.dt > 2.4) G.text(ctx, 'CHECKLIST', 80 + 1.5 * 164, 560, { baseline: 'middle', fam: 'Bungee', weight: 400, size: 24, align: 'center', color: GOLD }); }, { in: 'fade' });
  add((ctx, t, s) => { weekBars(ctx, t, WK6, clamp(0.6 + Math.floor(s.dt / 1.1) * 0.2), { title: 'WEEK 6 · 2 MICROS', max: 100, total: true }); });
  add((ctx, t, s) => { trailChart(ctx, t, WKS, 1, { title: 'WEEKLY CLOSES', room: s.dt > 2.6, balLab: true, floorLab: false, lo: 48300, hi: 50300, ticks: [48600, 49000, 50000] }); }, { cam: C([1.0, 1.06, -30, 0]) });
  add((ctx, t, s) => { accountPanel(ctx, t, { bal: 49880, floor: 48600, show: { target: true, bal: true, floor: true, readout: true } }); if (s.dt > 1.5) stamp(ctx, 'GRADE A SINCE MONDAY', t, s.t0 + 1.5, { fill: '#2E7D4F', y: 640, size: 52 }); }, { in: 'fade' });
  // 38-41 the envelope
  add((ctx, t, s) => { hall(ctx, t, 0.6); P(ctx, 'okafor', 690, FLOOR + 160, { s: 1.8, mood: 'neutral', face: -1, gesture: s.dt > 2.2 ? 'point' : null }); P(ctx, 'leo', 290, FLOOR + 160, { s: 1.8, mood: s.dt > 2.2 ? 'shock' : 'happy' }); label(ctx, 'FRIDAY · GOING HOME', t, s.t0 + 0.1, CREAM); if (s.dt > 2.4) envelope(ctx, 500, 900, 0.32 * ease.outBack(clamp((s.dt - 2.4) / 0.3), 1.6)); }, { in: { type: 'dip', dur: 0.5, color: '#000' }, cam: C([1.0, 1.08, 0, 40]) });
  add((ctx, t, s) => { black(ctx, '#14110E'); envelope(ctx, 490, 820, 1.25, { glow: 0.6 }); label(ctx, 'SEALED', t, s.t0 + 0.4, GOLD); }, { in: 'flash', cam: C([1.0, 1.12]) });
  add((ctx, t, s) => { black(ctx, '#14110E'); envelope(ctx, 490, 900, 1.1, { glow: 0.4 }); quote(ctx, s.dt < 1.6 ? '"Open it the day you pass."' : '"Not one day before."', t, s.t0 + 0.05, 'OKAFOR'); }, { cam: C([1.0, 1.08, 0, 30]) });
  add((ctx, t, s) => { black(ctx, '#0A0806'); envelope(ctx, 490, 820, 1.2, { glow: 0.9, rot: 0.04 }); dim(ctx, 0.2); if (s.dt > 1.2) stamp(ctx, "WHAT'S INSIDE?", t, s.t0 + 1.2, { fill: RED, y: 1150, size: 70 }); }, { in: 'flash', cam: Shots.combine(C([1.0, 1.14]), shake(12, 1.2, 4)) });

  run(SEQ, 14);
})();
