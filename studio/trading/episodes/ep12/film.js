// NOBODY BELIEVED ME - EP 12 "The Line That Follows" (9:16). One shot per voiceover line, in order.
(function () {
  const N = globalThis.NBM;
  const { G, Shots, clamp, lerp, RED, GRN, GOLD, CREAM, INK, FLOOR, P, warehouse, notebook, forklift, street, screen, series,
    stamp, label, quote, dim, black, C, shake, run, bigText, sweepScreen, SW_FAIL,
    accountPanel, stopsBar, trailChart, parkingLot, weekBars } = N;
  const SEQ = [];
  const add = (draw, o = {}) => SEQ.push({ draw, in: o.in || 'cut', cam: o.cam || C([1.0, 1.05]) });

  const PJ = { baseline: 'middle', fam: 'Permanent Marker', weight: 400 };
  const journal = (ctx, rows, o = {}) => {
    black(ctx, '#2A2118'); notebook(ctx, 520, 820, 1.05, o.title || 'JOURNAL');
    rows.forEach(([l, r, c, lc], i) => { const yy = (o.top || 600) + i * (o.gap || 110); G.text(ctx, l, 260, yy, { ...PJ, size: o.size || 46, color: lc || INK, maxW: r ? 400 : 560 }); if (r) G.text(ctx, r, 790, yy, { ...PJ, size: o.size || 46, align: 'right', color: c }); });
  };
  const okWork = (ctx, t, mood, o = {}) => { warehouse(ctx, t); dim(ctx, 0.1); forklift(ctx, 860, FLOOR + 40, 0.8, -1); P(ctx, 'okafor', 480, FLOOR + 170, { s: 2.0, mood, gesture: o.gesture }); };
  const leoWork = (ctx, t, mood, o = {}) => { warehouse(ctx, t); dim(ctx, 0.1); P(ctx, 'leoWork', 500, FLOOR + 170, { s: 2.0, mood, gesture: o.gesture }); };
  const leoLot = (ctx, t, mood) => { parkingLot(ctx, t); P(ctx, 'leoWork', 420, FLOOR + 170, { s: 2.0, mood, gesture: 'phone' }); };
  const okPhone = (ctx, t, mood, o = {}) => {
    black(ctx, '#1A1622');
    ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(780, 380, 30, 780, 420, 700); g.addColorStop(0, 'rgba(255,190,110,0.35)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, 1920); ctx.restore();
    G.rrect(ctx, 600, 300, 300, 380, 8, { fill: '#2A3048', lw: 6, seed: 2001 });
    G.rrect(ctx, -40, 1230, 1160, 700, 0, { fill: '#2C2420', lw: 5, seed: 2002 });
    P(ctx, 'okafor', 460, FLOOR + 170, { s: 2.0, mood, gesture: o.gesture || 'phone' });
  };
  const ST = { y: 405, size: 44 };
  // week 1 closes and the weekly closes after it
  const WK1 = [{ lab: 'START', bal: 50000 }, { lab: 'MON', bal: 50200 }, { lab: 'TUE', bal: 50200 }, { lab: 'WED', bal: 50400 }, { lab: 'THU', bal: 50600 }, { lab: 'FRI', bal: 50400 }];
  const WKS = [{ lab: 'START', bal: 50000 }, { lab: 'WEEK 1', bal: 50400, floor: 48600 }, { lab: 'WEEK 2', bal: 50000, floor: 48600 }, { lab: 'WEEK 3', bal: 49400, floor: 48600 }, { lab: 'WEEK 4', bal: 49600, floor: 48600 }];
  const LOCK = [{ lab: 'START', bal: 50000 }, { lab: '', bal: 50800 }, { lab: '', bal: 51600 }, { lab: '', bal: 52000 }, { lab: '', bal: 52500 }];
  const WK2 = [-100, -200, 0, -200, 100], WK3 = [-200, -100, -200, -100], WK4 = [80, 80, -40, 0, 80];
  const D_OPEN = series(1201, 40, (u) => (u < 0.7 ? 0.012 : -0.03), 0.07, 0.3);
  const D_JUMP = series(1212, 40, (u) => (u > 0.55 && u < 0.62 ? 0.11 : 0), 0.04, 0.3);

  // 0 cold open: up $400 and closer to failing
  add((ctx, t, s) => { accountPanel(ctx, t, { bal: 50400, floor: 48600, show: { target: true, bal: true, floor: true, readout: true } }); if (s.dt < 1.9) stamp(ctx, '+$400', t, s.t0 + 0.4, { color: GRN, y: 690, size: 90 }); else stamp(ctx, 'CLOSER TO FAILING?', t, s.t0 + 1.9, { fill: RED, y: 690, size: 50 }); }, { cam: Shots.combine(C([1.0, 1.1, 0, -40]), shake(10, 0.4, 3)) });
  // 1-3 the number that moved, the word he skipped
  add((ctx, t, s) => { accountPanel(ctx, t, { bal: 50000, floor: 48000, show: { target: true, bal: true, floor: true } }); if (s.dt > 1.0) stamp(ctx, 'FIXED. RIGHT?', t, s.t0 + 1.0, { fill: '#2D4A6E', y: 690, size: 56 }); }, { in: { type: 'dip', dur: 0.4, color: '#000' } });
  add((ctx, t, s) => { const f = lerp(48000, 48600, clamp((s.dt - 0.2) / 1.0)); accountPanel(ctx, t, { bal: 50400, floor: f, floorGhost: 48000, show: { target: true, bal: true, floor: true } }); if (s.dt > 1.2) stamp(ctx, '$48,600', t, s.t0 + 1.2, { fill: RED, y: 690, size: 70 }); }, { in: 'flash', cam: Shots.combine(C([1.0, 1.06]), shake(8, 1.2, 3)) });
  add((ctx, t, s) => { journal(ctx, [['MAX LOSS', '-$2,000', RED], ['(TRAILING)', '', '', s.dt > 2.9 ? RED : '#8A8070']], { title: 'CHALLENGE #5 RULES', size: 44 }); if (s.dt > 2.9) { ctx.save(); ctx.strokeStyle = RED; ctx.lineWidth = 7; ctx.beginPath(); ctx.ellipse(400, 710, 200, 60, -0.04, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); stamp(ctx, 'TRAILING', t, s.t0 + 3.0, { fill: RED, y: 1000, size: 70 }); } }, { in: 'whip', cam: C([1.0, 1.08, 0, 40]) });
  // 4-9 how the line follows the best close
  add((ctx, t, s) => { trailChart(ctx, t, WK1, clamp(0.15 + s.dt / 3.8), { title: 'WEEK 1 · MAX LOSS LINE' }); }, { in: 'fade' });
  add((ctx, t, s) => { black(ctx, '#121019'); bigText(ctx, 'UP.', t, s.t0 + 0.05, 600, { color: GRN, size: 120, stroke: true }); bigText(ctx, 'NEVER DOWN.', t, s.t0 + 0.45, 820, { color: RED, size: 96, stroke: true }); }, { in: 'whip', cam: C([1.0, 1.1]) });
  add((ctx, t, s) => { trailChart(ctx, t, WK1, 2 / 6, { title: 'MONDAY CLOSE', balLab: true }); if (s.dt > 2.6) stamp(ctx, 'LINE UP $200', t, s.t0 + 2.6, { ...ST, fill: RED }); });
  add((ctx, t, s) => { trailChart(ctx, t, WK1, 4 / 6, { title: 'WEDNESDAY CLOSE', balLab: true }); if (s.dt > 1.9) stamp(ctx, 'LINE UP AGAIN', t, s.t0 + 1.9, { ...ST, fill: RED }); });
  add((ctx, t, s) => { trailChart(ctx, t, WK1, 5 / 6, { title: 'THURSDAY CLOSE', balLab: true }); if (s.dt > 2.4) stamp(ctx, 'BEST DAY: $50,600', t, s.t0 + 2.4, { ...ST, fill: '#2E7D4F' }); });
  add((ctx, t, s) => { trailChart(ctx, t, WK1, 1, { title: 'FRIDAY CLOSE', balLab: true }); if (s.dt > 2.6) stamp(ctx, "THE LINE DIDN'T MOVE", t, s.t0 + 2.6, { ...ST, fill: RED, size: 42 }); }, { in: 'flash', cam: Shots.combine(C([1.0, 1.06]), shake(8, 2.6, 3)) });
  // 10-15 Okafor at lunch: where did the room go
  add((ctx, t, s) => { warehouse(ctx, t); dim(ctx, 0.1); P(ctx, 'leoWork', 300, FLOOR + 170, { s: 1.9, mood: 'tired' }); P(ctx, 'okafor', 760, FLOOR + 170, { s: 1.9, mood: 'neutral', face: -1 }); label(ctx, 'LUNCH BREAK', t, s.t0 + 0.2, GOLD); }, { in: { type: 'dip', dur: 0.4, color: '#000' } });
  add((ctx, t, s) => { okWork(ctx, t, 'stern'); quote(ctx, "Thursday's money. Where is it?", t, s.t0, 'OKAFOR'); }, { cam: C([1.0, 1.08, 0, 60]) });
  add((ctx, t, s) => { leoWork(ctx, t, 'sad'); quote(ctx, '"Gone. Friday took it."', t, s.t0, 'LEO'); });
  add((ctx, t, s) => { okWork(ctx, t, 'smirk', { gesture: 'pointUp' }); quote(ctx, 'Did the room come back?', t, s.t0, 'OKAFOR'); }, { cam: C([1.0, 1.06, 0, 40]) });
  add((ctx, t, s) => { black(ctx); bigText(ctx, 'ROOM =', t, s.t0 + 0.4, 440, { color: GOLD, size: 70 }); bigText(ctx, '$2,000', t, s.t0 + 0.9, 590, { color: CREAM, size: 92, stroke: true }); bigText(ctx, 'MINUS HOW FAR YOU ARE', t, s.t0 + 1.6, 740, { color: '#9AA3B8', size: 50 }); bigText(ctx, 'BELOW YOUR BEST DAY', t, s.t0 + 2.4, 830, { color: '#9AA3B8', size: 50 }); bigText(ctx, '$2,000 - $200 = $1,800', t, s.t0 + 3.2, 1010, { color: RED, size: 56, stroke: true }); }, { in: 'whip' });
  add((ctx, t, s) => { trailChart(ctx, t, WK1, 1, { title: 'WEEK 1', room: true, ghost: true }); if (s.dt > 1.8) stamp(ctx, 'GIVE IT BACK = ROOM GONE', t, s.t0 + 1.8, { ...ST, fill: RED, size: 38 }); }, { cam: C([1.0, 1.06, -40, 0]) });
  // 16-18 the fine print (it differs by firm)
  add((ctx, t, s) => { journal(ctx, [['MY CHALLENGE:', '', '', '#2D4A6E'], ['TRAILS THE', '', ''], ['END-OF-DAY BALANCE', '', '', '#1E7A44']].slice(0, 1 + Math.floor(s.dt / 0.7)), { title: 'THE FINE PRINT', size: 46 }); }, { in: 'fade' });
  add((ctx, t, s) => { screen(ctx, t, { data: D_OPEN, upto: clamp(0.35 + s.dt / 3.4), title: 'OPEN TRADE', pnl: s.dt < 1.6 ? lerp(0, 300, clamp(s.dt / 1.4)) : lerp(300, 60, clamp((s.dt - 1.6) / 1.0)) }); label(ctx, 'SOME FIRMS TRAIL LIVE', t, s.t0 + 0.1, GOLD, 470); if (s.dt > 1.4) stamp(ctx, 'OPEN PROFIT COUNTS', t, s.t0 + 1.4, { fill: RED, y: 620, size: 48 }); }, { in: 'whip' });
  add((ctx, t, s) => { trailChart(ctx, t, LOCK, clamp(0.2 + s.dt / 2.4), { title: 'IN MANY CHALLENGES', lock: 50000, lo: 47700, hi: 52900, ticks: [48000, 50000, 52000] }); if (s.dt > 2.2 && s.dt < 3.4) stamp(ctx, 'STOPS AT THE START', t, s.t0 + 2.2, { ...ST, fill: '#2D4A6E', size: 42 }); if (s.dt > 3.4) stamp(ctx, 'EVERY FIRM DIFFERS. READ YOURS', t, s.t0 + 3.4, { ...ST, fill: RED, size: 32 }); }, { in: 'fade' });
  // 19-22 week two: back to the start, less room
  add((ctx, t, s) => { weekBars(ctx, t, WK2, s.dt < 1.4 ? 0.2 : 0.4, { title: 'WEEK 2', max: 200 }); if (s.dt > 3.2) stamp(ctx, 'DAILY LIMIT', t, s.t0 + 3.2, { fill: RED, y: 470, size: 56 }); }, { in: { type: 'dip', dur: 0.4, color: '#000' } });
  add((ctx, t, s) => { weekBars(ctx, t, WK2, clamp(0.6 + Math.floor(s.dt / 1.4) * 0.2), { title: 'WEEK 2', max: 200, total: true }); });
  add((ctx, t, s) => { accountPanel(ctx, t, { bal: 50000, floor: 48600, show: { target: true, bal: true, floor: true } }); if (s.dt > 1.3) stamp(ctx, 'BACK TO START', t, s.t0 + 1.3, { fill: '#2D4A6E', y: 690, size: 60 }); }, { in: 'fade' });
  add((ctx, t, s) => { trailChart(ctx, t, WKS, 3 / 5, { title: 'WEEKLY CLOSES', room: true, roomCol: '#E0832F' }); if (s.dt > 2.0) stamp(ctx, 'NOT $2,000', t, s.t0 + 2.0, { ...ST, fill: RED }); }, { cam: C([1.0, 1.08, 0, 0]) });
  // 23-26 week three and the close call
  add((ctx, t, s) => { weekBars(ctx, t, WK3.slice(0, 3), clamp(0.34 + s.dt / 3.4), { title: 'WEEK 3', max: 200, days: ['MON', 'TUE', 'WED'] }); }, { in: 'whip' });
  add((ctx, t, s) => { journal(ctx, [['MON  -$200', 'A', '#1E7A44'], ['TUE  -$100', 'A', '#1E7A44'], ['WED  -$200', 'A', '#1E7A44']].slice(0, 1 + Math.floor(s.dt / 0.5)), { title: 'WEEK 3', size: 46 }); if (s.dt > 1.6) label(ctx, 'NO SETUPS THAT HELD', t, s.t0 + 1.6, '#9AA3B8', 1100); });
  add((ctx, t, s) => { sweepScreen(ctx, t, { m: SW_FAIL, k: clamp(0.35 + s.dt / 2.0), step: 3, lvLabel: 'MORNING LOW', title: 'THURSDAY · 5 MICROS', pnl: s.dt > 2.0 ? -100 : undefined }); if (s.dt > 2.2) stamp(ctx, '$49,400', t, s.t0 + 2.2, { fill: RED, y: 470, size: 70 }); }, { in: 'flash', cam: Shots.combine(C([1.0, 1.06]), shake(8, 2.2, 3)) });
  add((ctx, t, s) => { stopsBar(ctx, t, 8, clamp(s.dt / 1.4), { title: 'ROOM $800', sub: '÷ $100 PER STOP' }); if (s.dt > 2.4) stamp(ctx, '4 BAD DAYS = OVER', t, s.t0 + 2.4, { fill: INK, color: CREAM, y: 680, size: 46 }); }, { cam: Shots.combine(C([1.0, 1.06]), shake(6, 2.4, 3)) });
  // 27-31 the call from the parking lot
  add((ctx, t, s) => { parkingLot(ctx, t); P(ctx, 'leoWork', 420, FLOOR + 170, { s: 2.0, mood: 'tired', gesture: s.dt > 1.4 ? 'phone' : null }); if (s.dt < 1.4) label(ctx, 'NO SECOND TRADE', t, s.t0 + 0.2, CREAM); }, { in: { type: 'dip', dur: 0.6, color: '#000' }, cam: C([1.0, 1.08, 0, 60]) });
  add((ctx, t, s) => { okPhone(ctx, t, 'stern'); quote(ctx, 'Your room shrank. Did your size?', t, s.t0, 'OKAFOR'); }, { in: 'whip' });
  add((ctx, t, s) => { leoLot(ctx, t, 'sad'); quote(ctx, '"No. Still 5 micros. $100."', t, s.t0, 'LEO'); });
  add((ctx, t, s) => { okPhone(ctx, t, 'stern'); quote(ctx, s.dt < 1.6 ? "You're betting like it's $2,000." : 'You have $800.', t, s.t0, 'OKAFOR'); }, { cam: C([1.0, 1.08, 0, 40]) });
  add((ctx, t, s) => { black(ctx, '#121019'); bigText(ctx, 'NOT QUIT.', t, s.t0 + 0.05, 440, { color: '#9AA3B8', size: 64 }); bigText(ctx, 'SHRINK THE SIZE', t, s.t0 + 1.4, 640, { color: GRN, size: 80, stroke: true }); bigText(ctx, 'NEVER THE STOP', t, s.t0 + 2.6, 820, { color: RED, size: 80, stroke: true }); }, { in: 'whip' });
  // 32-34 the new math
  add((ctx, t, s) => { black(ctx); bigText(ctx, 'NEW SIZE', t, s.t0 + 0.05, 440, { color: GOLD, size: 64 }); bigText(ctx, '2 MICROS × 10 PTS × $2', t, s.t0 + 0.4, 600, { color: CREAM, size: 56 }); bigText(ctx, '= $40 A TRADE', t, s.t0 + 2.0, 740, { color: RED, size: 72, stroke: true }); bigText(ctx, 'DAILY LIMIT $80', t, s.t0 + 3.2, 900, { color: '#9AA3B8', size: 56 }); }, { in: 'fade' });
  add((ctx, t, s) => { stopsBar(ctx, t, 20, clamp(s.dt / 1.8), { title: 'ROOM $800', sub: '÷ $40 PER STOP', col: '#E0832F' }); if (s.dt > 2.9) stamp(ctx, 'AGAIN', t, s.t0 + 2.9, { fill: '#2E7D4F', y: 680, size: 56 }); });
  add((ctx, t, s) => { black(ctx, '#121019'); bigText(ctx, 'TO TARGET $3,600', t, s.t0 + 0.05, 480, { color: CREAM, size: 64 }); bigText(ctx, '÷ $80 PER WINNER', t, s.t0 + 0.9, 640, { color: '#9AA3B8', size: 56 }); bigText(ctx, '= 45 WINNERS', t, s.t0 + 1.9, 820, { color: GOLD, size: 84, stroke: true }); }, { in: 'whip' });
  // 35-36 Marco, Okafor
  add((ctx, t, s) => { street(ctx, t); P(ctx, 'marco', 360, FLOOR + 170, { s: 1.9, mood: 'laugh' }); P(ctx, 'leo', 760, FLOOR + 170, { s: 1.9, mood: 'neutral', face: -1 }); quote(ctx, '"So you\'re going backwards."', t, s.t0 + 0.6, 'MARCO'); }, { in: { type: 'dip', dur: 0.4, color: '#000' } });
  add((ctx, t, s) => { okWork(ctx, t, 'smirk'); quote(ctx, s.dt < 1.6 ? "Slow isn't failing." : 'Failing is failing.', t, s.t0 + 0.4, 'OKAFOR'); }, { cam: C([1.0, 1.06, 0, 40]) });
  // 37-38 rule eleven
  add((ctx, t, s) => { journal(ctx, [['MEASURE FROM THE', '', ''], ['MAX LOSS LINE,', '', '', RED], ['NOT FROM THE START', '', '']].slice(0, 1 + Math.floor((s.dt - 0.8) / 0.8 + 1)), { title: 'RULE 11', size: 46 }); }, { in: 'flash' });
  add((ctx, t, s) => { journal(ctx, [['ROOM $2,000', '5 MICROS', '#1E7A44'], ['ROOM $800', '2 MICROS', '#E0832F'], ['STOP', '10 PTS. ALWAYS', RED]].slice(0, 1 + Math.floor(s.dt / 0.9)), { title: 'RULE 11', size: 42 }); });
  // 39-40 week four: alive
  add((ctx, t, s) => { weekBars(ctx, t, WK4, clamp(0.2 + Math.floor(s.dt / 1.1) * 0.2), { title: 'WEEK 4 · 2 MICROS', max: 100, total: true }); }, { in: 'fade' });
  add((ctx, t, s) => { trailChart(ctx, t, WKS, 1, { title: 'WEEKLY CLOSES', room: s.dt > 2.4, balLab: true }); if (s.dt > 4.6) stamp(ctx, 'NOT SAFE. ALIVE.', t, s.t0 + 4.6, { ...ST, fill: '#2E7D4F', size: 44 }); }, { cam: C([1.0, 1.06, -30, 0]) });
  // 41-42 the hook: 8:30
  add((ctx, t, s) => { okWork(ctx, t, 'stern', { gesture: 'pointUp' }); quote(ctx, 'Tomorrow, 8:30. What happens?', t, s.t0 + 0.8, 'OKAFOR'); }, { in: { type: 'dip', dur: 0.4, color: '#000' } });
  add((ctx, t, s) => { screen(ctx, t, { data: D_JUMP, upto: clamp(0.45 + s.dt / 2.0), title: '8:30 AM', titleCol: RED }); if (s.dt > 1.4) stamp(ctx, 'ONE NUMBER', t, s.t0 + 1.4, { fill: '#2D4A6E', y: 470, size: 60 }); if (s.dt > 3.0) stamp(ctx, 'WHAT NUMBER?', t, s.t0 + 3.0, { fill: RED, y: 1120, size: 80 }); }, { in: 'flash', cam: Shots.combine(C([1.0, 1.1]), shake(12, 1.2, 4)) });

  run(SEQ, 12);
})();
