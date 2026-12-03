// NOBODY BELIEVED ME - EP 2 "The Two Million Dollar Afternoon" (9:16). One shot per voiceover line, in order.
(function () {
  const N = globalThis.NBM;
  const { G, Shots, clamp, lerp, ease, W, RED, GRN, GOLD, CREAM, INK, FLOOR, P, screen, kitchen, table, laptop, warehouse, forklift, street,
    notebook, newspaper, stamp, label, counter, quote, dim, black, C, shake, desk, run, pit, rules, avgDown, mug, cab, D_BOND, D_FAIL } = N;
  const SEQ = [];
  const add = (draw, o = {}) => SEQ.push({ draw, in: o.in || 'cut', cam: o.cam || C([1.0, 1.05]) });
  const pallet = (ctx) => G.rrect(ctx, 300, 1100, 480, 140, 6, { fill: '#B98A5E', lw: 5, seed: 2001, hatch: { color: 'rgba(60,35,10,0.2)', gap: 14 } });
  const okSit = (ctx, t, mood, o = {}) => { warehouse(ctx, t); pallet(ctx); P(ctx, 'okafor', 540, 1110, { s: 1.6, pose: 'sit', mood, ...o }); };
  const okClose = (ctx, t, mood, o = {}) => { warehouse(ctx, t); P(ctx, 'okafor', 540, FLOOR + 170, { s: 2.1, mood, ...o }); };
  const leoClose = (ctx, t, mood, o = {}) => { warehouse(ctx, t); P(ctx, 'leoWork', 540, FLOOR + 160, { s: 2.0, mood, ...o }); };
  const young = (ctx, mood, o = {}) => P(ctx, 'okaforYoung', 540, 1330, { s: 1.45, mood, ...o });
  const bond = (o) => (ctx, t, s) => screen(ctx, t, { sym: 'BOND FUTURES · 1998', data: D_BOND, ...(typeof o === 'function' ? o(s) : o) });

  // 0-2 cold open: the headline, the forklift
  add((ctx, t, s) => { newspaper(ctx, t, (s.dt - 0.2) / 0.3); }, { cam: Shots.combine(C([1.35, 1.15, 0, 180]), shake(14, 0.4, 4)) });
  add((ctx, t, s) => { warehouse(ctx, t); forklift(ctx, 700, FLOOR, 1.2, -1); G.rrect(ctx, 600, 905, 110, 70, 3, { fill: '#E6D9B8', lw: 4, seed: 2002 }); P(ctx, 'leoWork', lerp(560, 260, ease.inOutQuad(clamp(s.dt / 1.6))), FLOOR, { s: 1.35, mood: 'neutral', face: -1, pose: s.dt < 1.6 ? 'walk' : 'stand' }); }, { in: { type: 'dip', dur: 0.5, color: '#000' } });
  add((ctx, t, s) => { okSit(ctx, t, s.dt > 1.8 ? 'sad' : 'neutral', { lookY: 0.5 }); G.rrect(ctx, 470, 860, 150, 100, 3, { fill: '#E6D9B8', lw: 4, seed: 2003 }); }, { cam: C([1.05, 1.18, 0, 60]) });
  // 3-9 Chicago 1998
  add((ctx, t, s) => { pit(ctx, t, {}); young(ctx, 'happy', { gesture: 'pointUp' }); label(ctx, 'CHICAGO · MARCH 1998', t, s.t0 + 0.4, CREAM); }, { in: 'fade', cam: C([1.0, 1.08]) });
  add((ctx, t, s) => { pit(ctx, t, { watch: true }); young(ctx, 'laugh', { gesture: 'cheer' }); stamp(ctx, 'BEST YEAR', t, s.t0 + 0.6, { color: GOLD, y: 640, size: 90 }); });
  add(bond((s) => ({ upto: lerp(0.08, 0.16, clamp(s.dt / 2)), title: 'LONG · BIG', titleCol: GRN, pnl: lerp(0, 40000, clamp(s.dt / 2)) })));
  add(bond((s) => ({ upto: lerp(0.16, 0.32, clamp(s.dt / 2)), title: '10:00 AM', titleCol: RED, pnl: lerp(40000, -90000, clamp(s.dt / 2)) })), { cam: C([1.0, 1.1, 0, 120]) });
  add((ctx, t, s) => { okSit(ctx, t, 'neutral', { look: 0.6 }); P(ctx, 'leoWork', 900, FLOOR, { s: 1.35, face: -1, mood: 'neutral', gesture: 'shrug' }); quote(ctx, '"Where was your STOP?"', t, s.t0 + 0.2, 'LEO'); });
  add((ctx, t, s) => { okClose(ctx, t, 'smirk'); quote(ctx, '"Stops were for amateurs."', t, s.t0 + 0.8, 'OKAFOR, 1998'); }, { cam: C([1.0, 1.08, 0, 60]) });
  add((ctx, t, s) => { pit(ctx, t, {}); young(ctx, 'stern', { gesture: 'point' }); stamp(ctx, 'BUY MORE', t, s.t0 + 0.4, { color: GRN, y: 620, size: 100 }); stamp(ctx, 'BETTER AVERAGE?', t, s.t0 + 2.2, { color: GOLD, y: 760, size: 60, rot: 0.04 }); });
  // 10-12 averaging down explained
  add((ctx, t, s) => { avgDown(ctx, t, lerp(0.3, 0.95, clamp(s.dt / 3.6))); }, { in: 'fade', cam: C([1.0, 1.03]) });
  add((ctx, t, s) => { avgDown(ctx, t, 1, { note: s.dt > 0.8 ? 'SIZE x2 = EVERY TICK COSTS x2' : '' }); }, { cam: C([1.03, 1.1, 0, 120]) });
  add(bond((s) => ({ upto: lerp(0.32, 0.55, clamp(s.dt / 2.5)), title: '12:00 · BUY MORE', titleCol: RED, pnl: lerp(-90000, -400000, clamp(s.dt / 2.5)) })), { cam: Shots.combine(C([1.0, 1.06]), shake(8, 0.3, 3)) });
  // 13-17 the afternoon
  add((ctx, t, s) => { pit(ctx, t, { watch: true, red: true }); young(ctx, 'sad', { sweat: clamp(s.dt / 2) }); }, { cam: C([1.0, 1.2, 0, 200]) });
  add((ctx, t, s) => { pit(ctx, t, { watch: true, red: true, board: '2:00 PM', boardCol: RED }); young(ctx, 'shock', { sweat: 0.8 }); P(ctx, 'clerk', lerp(1180, 820, ease.outCubic(clamp(s.dt / 1.2))), 1330, { s: 1.3, face: -1, pose: 'run', mood: 'shock' }); stamp(ctx, 'MARGIN CALL', t, s.t0 + 2.0, { fill: RED, y: 620, size: 80 }); }, { in: 'whip' });
  add(bond((s) => ({ upto: lerp(0.55, 0.84, clamp(s.dt / 1.8)), title: 'LIQUIDATED', titleCol: RED, pnl: lerp(-400000, -980000, clamp(s.dt / 1.8)) })), { cam: Shots.combine(C([1.0, 1.05]), shake(14, 1.6, 4)) });
  add((ctx, t, s) => { black(ctx); counter(ctx, t, s.t0 + 0.1, 'ONE AFTERNOON', 0, 2000000, 1.4, RED); ['SAVINGS', 'HOUSE', 'MONEY HE DIDN\'T HAVE'].forEach((w, i) => stamp(ctx, w, t, s.t0 + 1.6 + i * 1.0, { color: i === 2 ? RED : CREAM, y: 640 + i * 130, size: i === 2 ? 56 : 70, rot: (i - 1) * 0.05 })); }, { in: 'flash', cam: shake(12, 0.2, 4) });
  add(bond((s) => ({ upto: lerp(0.84, 1, clamp((s.dt - 0.8) / 2)), title: 'NEXT WEEK', titleCol: GRN })), { in: 'fade', cam: C([1.0, 1.06]) });
  // 18-24 the lesson, why he cares
  add((ctx, t, s) => { okSit(ctx, t, s.dt < 1.2 ? 'laugh' : 'sad'); }, { cam: C([1.15, 1.25, 0, 40]) });
  add((ctx, t, s) => { okClose(ctx, t, 'stern', { gesture: 'pointUp' }); quote(ctx, 'Wrong about the SIZE.', t, s.t0 + 1.8, 'OKAFOR'); });
  add((ctx, t, s) => { black(ctx); stamp(ctx, 'RIGHT NEXT WEEK', t, s.t0 + 0.2, { color: GRN, y: 560, size: 76, rot: 0 }); stamp(ctx, 'GONE TODAY', t, s.t0 + 1.4, { fill: RED, y: 780, size: 96, rot: -0.04 }); }, { cam: C([1.0, 1.06]) });
  add((ctx, t, s) => { if (s.dt < 2.4) { street(ctx, t); cab(ctx, lerp(820, 560, clamp(s.dt / 2)), FLOOR - 10, 1.1); label(ctx, 'THEN A CAB', t, s.t0 + 0.9, GOLD); } else { warehouse(ctx, t); forklift(ctx, 560, FLOOR, 1.3, 1); label(ctx, 'THEN THIS', t, s.t0 + 2.5, GOLD); } }, { in: 'fade' });
  add((ctx, t, s) => { warehouse(ctx, t); P(ctx, 'okafor', 330, FLOOR, { s: 1.5, mood: 'neutral' }); P(ctx, 'leoWork', 760, FLOOR, { s: 1.4, face: -1, mood: 'neutral', gesture: 'shrug' }); quote(ctx, '"Why help me?"', t, s.t0 + 0.2, 'LEO'); });
  add((ctx, t, s) => { okClose(ctx, t, 'neutral', { gesture: 'point' }); quote(ctx, '"You have the look I had."', t, s.t0 + 1.0, 'OKAFOR'); }, { cam: C([1.0, 1.1, 0, 80]) });
  add((ctx, t, s) => { warehouse(ctx, t); P(ctx, 'okafor', 330, FLOOR, { s: 1.5, mood: 'stern', gesture: 'point' }); P(ctx, 'leoWork', 760, FLOOR, { s: 1.4, face: -1, mood: 'neutral' }); notebook(ctx, 560, 800, 0.2, ''); quote(ctx, 'Yours. Not mine.', t, s.t0 + 2.0, 'OKAFOR'); });
  // 25-33 the rules
  add((ctx, t, s) => { kitchen(ctx, t, { clock: '2:30' }); P(ctx, 'leo', 380, 1130, { s: 1.5, pose: 'sit', mood: 'neutral', gesture: 'think', look: 0.6, lookY: 0.6 }); table(ctx); notebook(ctx, 740, 1040, 0.24, 'RULES'); label(ctx, 'THAT NIGHT', t, s.t0 + 0.4, CREAM); }, { in: { type: 'dip', dur: 0.6, color: '#000' } });
  add((ctx, t, s) => { rules(ctx, t, { show: 2, write: clamp(s.dt / 1.2) }); }, { cam: C([1.08, 1.12, 0, -120]) });
  add((ctx, t, s) => {
    screen(ctx, t, { data: D_FAIL, upto: lerp(0.5, 0.75, clamp(s.dt / 4)), title: 'STOP = MY EXIT', titleCol: GOLD });
    const sy = 340 + 760 * (1 - 0.42); ctx.setLineDash([16, 10]); ctx.strokeStyle = RED; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(80, sy); ctx.lineTo(1000, sy); ctx.stroke(); ctx.setLineDash([]);
    G.text(ctx, 'STOP', 960, sy - 26, { size: 34, align: 'right', baseline: 'middle', fam: 'Bungee', weight: 400, color: RED });
    stamp(ctx, 'NOT A GUARANTEE', t, s.t0 + 2.6, { color: GOLD, y: 1000, size: 64, rot: 0 });
  });
  add((ctx, t, s) => { rules(ctx, t, { show: 3, write: clamp(s.dt / 1.0) }); }, { cam: C([1.08, 1.12, 0, -60]) });
  add((ctx, t, s) => { desk(ctx, t, 'angry', 'typing', { data: N.D_DAY2, sub: 'DAY 2 · TRADE', big: '#14', bigCol: RED }, '11:58'); stamp(ctx, 'ANGER', t, s.t0 + 2.6, { fill: RED, y: 480, size: 100 }); }, { in: 'flash' });
  add((ctx, t, s) => { rules(ctx, t, { show: s.dt < 1.6 ? 4 : 5, write: s.dt < 1.6 ? clamp(s.dt / 1.4) : clamp((s.dt - 1.6) / 1.2) }); }, { cam: C([1.08, 1.12, 0, 0]) });
  add((ctx, t, s) => { rules(ctx, t, { circle: clamp((s.dt - 0.6) / 0.6), circleRow: 3 }); label(ctx, 'PAPER ACCOUNT', t, s.t0 + 0.3, GOLD, 300); }, { cam: C([1.1, 1.18, 0, 60]) });
  add((ctx, t, s) => { kitchen(ctx, t, { clock: '3:05' }); P(ctx, 'mom', 760, 1200, { s: 1.3, mood: 'tired', face: -1, look: -0.6, lookY: 0.4 }); P(ctx, 'leo', 340, 1130, { s: 1.5, pose: 'sit', mood: 'neutral', look: 0.8 }); table(ctx); notebook(ctx, 560, 1040, 0.24, 'RULES'); }, { in: 'fade' });
  add((ctx, t) => { kitchen(ctx, t, { clock: '3:06', warm: true }); table(ctx); notebook(ctx, 440, 1000, 0.5, 'RULES'); mug(ctx, 800, 1060, 1.3, t); }, { cam: C([1.1, 1.2, 80, 260]) });
  // 34-37 rule four
  add((ctx, t) => { warehouse(ctx, t); P(ctx, 'okafor', 420, FLOOR, { s: 1.5, mood: 'neutral', lookY: 0.4 }); notebook(ctx, 620, 860, 0.28, 'RULES'); P(ctx, 'leoWork', 860, FLOOR, { s: 1.35, face: -1, mood: 'neutral' }); }, { in: { type: 'dip', dur: 0.5, color: '#000' } });
  add((ctx, t, s) => { okClose(ctx, t, 'neutral'); quote(ctx, '"Rule four?"', t, s.t0 + 0.05, 'OKAFOR'); });
  add((ctx, t, s) => { leoClose(ctx, t, 'neutral', { gesture: 'shrug' }); });
  add((ctx, t, s) => { okClose(ctx, t, 'stern', { gesture: 'point' }); quote(ctx, '"You will."', t, s.t0 + 0.1, 'OKAFOR'); }, { cam: C([1.0, 1.08, 0, 60]) });
  // 38-42 paper days + hook
  add((ctx, t, s) => { desk(ctx, t, 'tired', 'typing', { data: D_BOND, upto: 0.5, sub: 'PAPER · DAY 1', big: '-$40', glow: 'rgba(255,70,90,0.25)' }, '9:31'); label(ctx, 'FAKE MONEY. REAL FEELINGS.', t, s.t0 + 3.6, CREAM); }, { in: 'fade' });
  add((ctx, t, s) => { desk(ctx, t, s.dt > 2.2 ? 'smirk' : 'neutral', null, { data: N.D_DAY1, sub: 'PAPER · DAY 2', big: '+$60', bigCol: GRN, glow: 'rgba(63,217,138,0.25)' }, '9:58'); dim(ctx, clamp((s.dt - 2.4) / 0.4) * 0.5); });
  add((ctx, t, s) => { black(ctx, '#2A2118'); notebook(ctx, 520, 820, 1.05, 'PAPER JOURNAL'); [['DAY 1', '-$40', RED], ['DAY 2', '+$60', GRN], ['DAY 3', '-$25', RED], ['DAY 4', '+$35', GRN], ['DAY 5', '-$10', RED]].forEach(([d, v, c], i) => { if (s.dt > 0.2 + i * 0.5) { G.text(ctx, d, 290, 620 + i * 104, { size: 48, baseline: 'middle', fam: 'Permanent Marker', weight: 400, color: INK }); G.text(ctx, v, 760, 620 + i * 104, { size: 48, align: 'right', baseline: 'middle', fam: 'Permanent Marker', weight: 400, color: c }); } }); }, { cam: C([1.0, 1.05]) });
  add((ctx, t, s) => { black(ctx, '#07080C'); stamp(ctx, 'DAY 6', t, s.t0 + 0.6, { color: CREAM, y: 760, size: 180, rot: 0 }); }, { in: 'fade', cam: C([1.0, 1.15]) });
  add((ctx, t, s) => { rules(ctx, t, { cross: 2, crossK: clamp((s.dt - 1.6) / 0.4) }); stamp(ctx, 'BROKEN', t, s.t0 + 2.1, { fill: RED, y: 1060, size: 90 }); }, { in: 'flash', cam: Shots.combine(C([1.0, 1.08, 0, -60]), shake(16, 1.7, 4)) });

  run(SEQ, 2);
})();
