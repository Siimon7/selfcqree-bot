// NOBODY BELIEVED ME - EP 13 "News Day" (9:16). One shot per voiceover line, in order.
(function () {
  const N = globalThis.NBM;
  const { G, Shots, clamp, lerp, ease, RED, GRN, GOLD, CREAM, INK, FLOOR, P, kitchen, table, laptop, warehouse, notebook, forklift, street, phone, screen,
    stamp, label, quote, dim, black, C, shake, run, bigText, chat, coin, mug, sticky, vwapScreen, VX, VY, D_RANGE,
    accountPanel, trailChart, parkingLot, weekBars, econCalendar, newsPrint, D_CPI, CPI_I } = N;
  const SEQ = [];
  const add = (draw, o = {}) => SEQ.push({ draw, in: o.in || 'cut', cam: o.cam || C([1.0, 1.05]) });

  const PJ = { baseline: 'middle', fam: 'Permanent Marker', weight: 400 };
  const BG = { baseline: 'middle', fam: 'Bungee', weight: 400 };
  const journal = (ctx, rows, o = {}) => {
    black(ctx, '#2A2118'); notebook(ctx, 520, 820, 1.05, o.title || 'JOURNAL');
    rows.forEach(([l, r, c, lc], i) => { const yy = (o.top || 600) + i * (o.gap || 110); G.text(ctx, l, 260, yy, { ...PJ, size: o.size || 46, color: lc || INK, maxW: r ? 400 : 560 }); if (r) G.text(ctx, r, 790, yy, { ...PJ, size: o.size || 46, align: 'right', color: c }); });
  };
  const okWork = (ctx, t, mood, o = {}) => { warehouse(ctx, t); dim(ctx, 0.1); forklift(ctx, 860, FLOOR + 40, 0.8, -1); P(ctx, 'okafor', 480, FLOOR + 170, { s: 2.0, mood, gesture: o.gesture }); };
  const leoWork = (ctx, t, mood, o = {}) => { warehouse(ctx, t); dim(ctx, 0.1); P(ctx, 'leoWork', 500, FLOOR + 170, { s: 2.0, mood, gesture: o.gesture }); };
  // Leo at the laptop at home (after the night shift)
  const desk = (ctx, t, mood, lap = {}, o = {}) => {
    kitchen(ctx, t, { clock: o.clock || '8:29', day: !o.night });
    P(ctx, 'leo', 380, 1130, { s: 1.5, pose: 'sit', mood, look: 0.6, lookY: 0.3, sweat: o.sweat || 0, gesture: o.gesture });
    table(ctx); if (o.mug) mug(ctx, 160, 1060, 0.7, t); laptop(ctx, t, 760, 1060, { glow: 'rgba(90,140,255,0.22)', ...lap });
  };
  // the 8:30 marker on the NQ screen
  const relLine = (ctx) => { const x = VX(D_CPI, CPI_I) - 920 / D_CPI.length / 2; ctx.save(); ctx.setLineDash([10, 10]); ctx.strokeStyle = '#9AA3B8'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, 330); ctx.lineTo(x, 1110); ctx.stroke(); ctx.restore(); G.text(ctx, '8:30', x - 14, 370, { ...BG, size: 30, align: 'right', color: CREAM, stroke: INK, strokeW: 6 }); };
  const hl = (ctx, v, col, txt, x0) => { ctx.save(); ctx.setLineDash([16, 10]); ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x0, VY(v)); ctx.lineTo(1000, VY(v)); ctx.stroke(); ctx.restore(); G.text(ctx, txt, 990, VY(v) - 24, { ...BG, size: 30, align: 'right', color: col, stroke: INK, strokeW: 6 }); };
  const flip = (ctx, t, x, y, r) => coin(ctx, x, y, r, Math.floor(t * 6) % 2 ? 'H' : 'T', t * 14);
  const vid = (ctx, handle, big, sub) => { black(ctx, '#10131C'); phone(ctx, 540, 800, 1.35, (c) => { c.fillStyle = '#1A1F2B'; c.fillRect(-205, -430, 410, 860); G.text(c, handle, 0, -370, { size: 26, align: 'center', baseline: 'middle', fam: 'Inter', weight: 700, color: '#9AA3B8' }); G.rrect(c, -180, -320, 360, 400, 20, { fill: '#2A1F3A', lw: 3, seed: 5320 }); G.text(c, big, 0, -170, { ...BG, size: 80, align: 'center', color: GRN }); G.text(c, sub, 0, -60, { ...BG, size: 34, align: 'center', color: CREAM, maxW: 330 }); G.text(c, 'CPI DAY', 0, 160, { ...BG, size: 50, align: 'center', color: RED }); }); };
  const CAL_DAY = [{ time: '8:30', ev: 'CPI', sub: 'CONSUMER PRICE INDEX', imp: 'high' }, { time: '8:30', ev: 'JOBLESS CLAIMS', imp: 'med' }, { time: '9:30', ev: 'MARKET OPEN', imp: 'low' }];
  const CAL_RED = [{ time: '8:30', ev: 'CPI', sub: 'INFLATION · MONTHLY', imp: 'high' }, { time: '8:30', ev: 'JOBS REPORT', sub: 'USUALLY FIRST FRIDAY', imp: 'high' }, { time: '2:00 PM', ev: 'FED RATE DECISION', sub: 'FOMC · 8 TIMES A YEAR', imp: 'high' }];
  const WKS = [{ lab: 'START', bal: 50000 }, { lab: 'W1', bal: 50400, floor: 48600 }, { lab: 'W2', bal: 50000, floor: 48600 }, { lab: 'W3', bal: 49400, floor: 48600 }, { lab: 'W4', bal: 49600, floor: 48600 }, { lab: 'W5', bal: 49800, floor: 48600 }];
  const WK5 = [80, 0, 80, -40, 80];
  const STOP_V = D_CPI[CPI_I - 1].c - 0.045, FILL_V = STOP_V - 0.1;

  // 0 cold open: 8:29, sixty seconds
  add((ctx, t, s) => { screen(ctx, t, { data: D_CPI, upto: 0.29, title: '8:29 AM ET', titleCol: RED }); relLine(ctx); const sec = Math.max(1, 60 - Math.floor(s.dt * 4)); G.text(ctx, '0:' + String(sec).padStart(2, '0'), 490, 820, { ...BG, size: 160, align: 'center', color: GOLD, stroke: INK, strokeW: 12 }); if (s.dt > 2.2) stamp(ctx, 'ONE NUMBER', t, s.t0 + 2.2, { fill: RED, y: 1000, size: 64 }); }, { cam: Shots.combine(C([1.0, 1.1, 0, -30]), shake(10, 0.4, 3)) });
  // 1-4 what CPI is, and why the surprise matters
  add((ctx, t, s) => { desk(ctx, t, 'tired', { big: 'CPI = ?', bigCol: GOLD, sub: 'SEARCH' }, { clock: '11:40', night: true }); label(ctx, 'THE NIGHT BEFORE', t, s.t0 + 0.1, CREAM); }, { in: { type: 'dip', dur: 0.4, color: '#000' }, cam: C([1.0, 1.08, 80, 40]) });
  add((ctx, t, s) => { black(ctx); bigText(ctx, 'CONSUMER PRICE INDEX', t, s.t0 + 0.05, 460, { color: CREAM, size: 58, stroke: true }); bigText(ctx, '= INFLATION', t, s.t0 + 1.1, 600, { color: RED, size: 80, stroke: true }); bigText(ctx, 'MONTHLY', t, s.t0 + 2.1, 760, { color: '#9AA3B8', size: 56 }); bigText(ctx, '8:30 AM EASTERN', t, s.t0 + 2.8, 860, { color: GOLD, size: 64, stroke: true }); }, { in: 'whip' });
  add((ctx, t, s) => { newsPrint(ctx, t, { showAct: false }); if (s.dt > 1.5) stamp(ctx, 'PRICED IN', t, s.t0 + 1.5, { fill: '#2D4A6E', y: 800, size: 64 }); });
  add((ctx, t, s) => { black(ctx, '#121019'); bigText(ctx, 'NUMBER = GUESS', t, s.t0 + 0.05, 480, { color: '#9AA3B8', size: 64 }); bigText(ctx, 'SMALL MOVE', t, s.t0 + 0.3, 590, { color: '#9AA3B8', size: 54 }); bigText(ctx, 'SURPRISE', t, s.t0 + 1.4, 780, { color: RED, size: 100, stroke: true }); bigText(ctx, 'BIG MOVE', t, s.t0 + 1.8, 910, { color: RED, size: 72, stroke: true }); }, { in: 'whip', cam: C([1.0, 1.1]) });
  // 5-6 the video and the plan
  add((ctx, t, s) => { vid(ctx, '@cpi.money.machine', '+$3,000', 'IN 2 MINUTES'); }, { in: 'flash', cam: C([1.0, 1.08]) });
  add((ctx, t, s) => { desk(ctx, t, 'happy', { big: 'BRACKET', bigCol: GOLD, sub: '8:29' }, { clock: '8:10', mug: true }); sticky(ctx, 820, 520, 'RIDE THE\nEXPLOSION', { k: clamp((s.dt - 1.2) / 0.3), size: 40 }); label(ctx, 'THE PLAN', t, s.t0 + 0.1, GOLD); });
  // 7-14 Okafor in the break room
  add((ctx, t, s) => { warehouse(ctx, t); dim(ctx, 0.1); P(ctx, 'leoWork', 300, FLOOR + 170, { s: 1.9, mood: 'happy', gesture: 'phone' }); P(ctx, 'okafor', 760, FLOOR + 170, { s: 1.9, mood: 'neutral', face: -1 }); label(ctx, 'BREAK ROOM', t, s.t0 + 0.2, GOLD); }, { in: { type: 'dip', dur: 0.4, color: '#000' } });
  add((ctx, t, s) => { okWork(ctx, t, 'stern'); quote(ctx, s.dt < 1.4 ? '10 point stop.' : 'Where does it fill?', t, s.t0, 'OKAFOR'); }, { cam: C([1.0, 1.08, 0, 60]) });
  add((ctx, t, s) => { leoWork(ctx, t, 'sad'); quote(ctx, '"I didn\'t know."', t, s.t0, 'LEO'); });
  add((ctx, t, s) => { okWork(ctx, t, 'stern', { gesture: 'pointUp' }); quote(ctx, s.dt < 1.5 ? 'Your daily limit: $80.' : 'What if the fill costs $100?', t, s.t0, 'OKAFOR'); }, { cam: C([1.0, 1.06, 0, 40]) });
  add((ctx, t, s) => { journal(ctx, [['FULL STOP MUST', '', ''], ['FIT THE LIMIT', '', ''], ['NOT SURE?', 'NO TRADE', RED]].slice(0, 1 + Math.floor(s.dt / 0.8)), { title: 'RULE 10', size: 46 }); }, { in: 'flash' });
  add((ctx, t, s) => { black(ctx); bigText(ctx, 'SOME FIRMS:', t, s.t0 + 0.05, 460, { color: '#9AA3B8', size: 56 }); bigText(ctx, 'NO TRADING AROUND NEWS', t, s.t0 + 0.4, 570, { color: CREAM, size: 54, stroke: true }); bigText(ctx, 'MINE: ALLOWED', t, s.t0 + 1.9, 740, { color: GOLD, size: 70, stroke: true }); if (s.dt > 2.3) label(ctx, 'READ YOUR RULES', t, s.t0 + 2.3, CREAM, 980); }, { in: 'whip' });
  add((ctx, t, s) => { okWork(ctx, t, 'smirk'); quote(ctx, "Allowed isn't smart.", t, s.t0 + 0.6, 'OKAFOR'); }, { cam: C([1.0, 1.06, 0, 40]) });
  add((ctx, t, s) => { desk(ctx, t, 'stern', { data: D_CPI, upto: 0.29, sub: '8:29' }, { clock: '8:29', mug: true }); if (s.dt > 1.6) stamp(ctx, 'HANDS OFF', t, s.t0 + 1.6, { fill: '#2D4A6E', y: 440, size: 80 }); }, { in: { type: 'dip', dur: 0.5, color: '#000' }, cam: C([1.0, 1.1, 60, 40]) });
  // 15-21 8:30: the print and the whipsaw
  add((ctx, t, s) => { newsPrint(ctx, t, { showAct: s.dt > 3.9, verdict: s.dt > 3.9 ? 'HOTTER THAN EXPECTED' : '' }); label(ctx, '8:30:00', t, s.t0 + 0.05, RED, 230); }, { in: 'flash', cam: Shots.combine(C([1.0, 1.06]), shake(12, 3.9, 4)) });
  add((ctx, t, s) => { screen(ctx, t, { data: D_CPI, upto: lerp(0.3, 0.39, clamp((s.dt - 0.6) / 2.4)), title: '8:31', titleCol: RED }); relLine(ctx); if (s.dt > 3.0) stamp(ctx, '-150 PTS', t, s.t0 + 3.0, { fill: RED, y: 1060, size: 80 }); }, { in: 'whip', cam: Shots.combine(C([1.0, 1.08]), shake(10, 1.0, 4)) });
  add((ctx, t, s) => { desk(ctx, t, 'shock', { data: D_CPI, upto: 0.39, sub: '8:31' }, { clock: '8:31', sweat: 0.7 }); stamp(ctx, 'SHORT IT! NOW!', t, s.t0 + 0.4, { fill: RED, y: 440, size: 70 }); }, { cam: Shots.combine(C([1.0, 1.12, 60, 40]), shake(10, 0.4, 3)) });
  add((ctx, t, s) => { screen(ctx, t, { data: D_CPI, upto: lerp(0.39, 0.64, clamp(s.dt / 2.4)), title: '8:39', titleCol: GRN }); relLine(ctx); if (s.dt > 2.2) stamp(ctx, '+200 PTS', t, s.t0 + 2.2, { fill: '#2E7D4F', y: 1060, size: 80 }); }, { in: 'flash', cam: Shots.combine(C([1.0, 1.08]), shake(10, 0.5, 4)) });
  add((ctx, t, s) => { black(ctx, '#121019'); bigText(ctx, 'LONG → STOPPED', t, s.t0 + 0.05, 430, { color: RED, size: 64, stroke: true }); bigText(ctx, 'SHORT → PAID', t, s.t0 + 1.2, 540, { color: GRN, size: 64, stroke: true }); if (s.dt > 2.2) { flip(ctx, t, 490, 820, 120); bigText(ctx, 'A COIN FLIP', t, s.t0 + 2.4, 1040, { color: GOLD, size: 72, stroke: true }); } }, { in: 'whip' });
  add((ctx, t, s) => { screen(ctx, t, { data: D_CPI, upto: 0.37, title: 'FAST MARKET', titleCol: RED }); relLine(ctx); const x0 = VX(D_CPI, CPI_I - 1); hl(ctx, STOP_V, RED, 'STOP', x0); if (s.dt > 2.0) hl(ctx, FILL_V, '#FF9A5E', 'YOUR FILL', x0); label(ctx, 'SPREADS GO WIDE', t, s.t0 + 0.3, GOLD, 1060); if (s.dt > 2.0) stamp(ctx, 'STOP = MARKET ORDER', t, s.t0 + 2.0, { fill: RED, y: 470, size: 46 }); }, { in: 'fade', cam: C([1.0, 1.06, -40, 0]) });
  add((ctx, t, s) => { black(ctx); bigText(ctx, '10 PT STOP → 20 PT FILL', t, s.t0 + 0.05, 440, { color: CREAM, size: 54, stroke: true }); bigText(ctx, '20 × $2 × 2 MICROS', t, s.t0 + 1.9, 600, { color: '#9AA3B8', size: 56 }); bigText(ctx, '= -$80', t, s.t0 + 2.9, 760, { color: RED, size: 110, stroke: true }); bigText(ctx, 'DAILY LIMIT. 8:31 AM.', t, s.t0 + 3.9, 940, { color: GOLD, size: 60, stroke: true }); }, { in: 'whip' });
  // 22-26 the open, sitting out, the text
  add((ctx, t, s) => { vwapScreen(ctx, t, { data: D_RANGE, upto: lerp(0.25, 0.8, clamp(s.dt / 3.6)), title: '9:30 OPEN', titleCol: CREAM, cross: s.dt > 2.6, crossMax: 3 }); }, { in: { type: 'dip', dur: 0.4, color: '#000' } });
  add((ctx, t, s) => { vwapScreen(ctx, t, { data: D_RANGE, upto: 0.8, title: 'RANGE DAY', titleCol: GOLD, cross: true, crossMax: 3 }); dim(ctx, 0.35); stamp(ctx, 'RULE 5: SIT OUT', t, s.t0 + 0.1, { fill: '#2D4A6E', y: 760, size: 64 }); }, { in: 'flash' });
  add((ctx, t, s) => { accountPanel(ctx, t, { bal: 49600, floor: 48600, show: { target: true, bal: true, floor: true, readout: true } }); stamp(ctx, '0 TRADES · $0', t, s.t0 + 0.3, { fill: INK, color: CREAM, y: 690, size: 56 }); }, { in: 'fade' });
  add((ctx, t, s) => { chat(ctx, t, 'OKAFOR', [{ from: 'me', text: 'did nothing today' }]); }, { in: 'whip' });
  add((ctx, t, s) => { chat(ctx, t, 'OKAFOR', [{ from: 'me', text: 'did nothing today' }, { from: 'them', text: 'no trade is also\na position' }], s.dt < 1.0 ? 1 : 2); });
  // 27-31 the calendar and rule twelve
  add((ctx, t, s) => { econCalendar(ctx, t, CAL_DAY, clamp(s.dt / 2.0), { sub: 'CHECK IT EVERY MORNING', hi: s.dt > 2.2 ? 0 : -1 }); }, { in: 'fade' });
  add((ctx, t, s) => { econCalendar(ctx, t, CAL_RED, clamp(0.34 + s.dt / 3.0), { title: 'THE RED ONES', sub: 'TIMES IN EASTERN' }); });
  add((ctx, t, s) => { black(ctx, '#121019'); bigText(ctx, 'NOT A SETUP', t, s.t0 + 0.05, 440, { color: '#9AA3B8', size: 70 }); flip(ctx, t, 490, 720, 130); bigText(ctx, 'COIN FLIP + WIDE SPREAD', t, s.t0 + 1.7, 960, { color: RED, size: 54, stroke: true }); }, { in: 'whip' });
  add((ctx, t, s) => { journal(ctx, [['RED NEWS ON THE', '', ''], ['CALENDAR:', '', '', RED], ['NO OPEN TRADE INTO IT', '', '']].slice(0, 1 + Math.floor(s.dt / 0.9)), { title: 'RULE 12', size: 44 }); }, { in: 'flash' });
  add((ctx, t, s) => { journal(ctx, [['RED NEWS ON THE', '', ''], ['CALENDAR:', '', '', RED], ['NO OPEN TRADE INTO IT', '', ''], ['NO NEW TRADE UNTIL', '', ''], ['+15 MINUTES AFTER', '', '', '#1E7A44']].slice(0, 3 + Math.floor(s.dt / 0.7) + 1), { title: 'RULE 12', size: 44, top: 560, gap: 100 }); });
  // 32-34 the screenshot
  add((ctx, t, s) => { chat(ctx, t, 'MARCO', [{ from: 'them', text: 'this guy made\n$4,000 on CPI' }, { from: 'them', text: 'you sat there?? 😂' }], s.dt < 1.6 ? 1 : 2); }, { in: 'whip' });
  add((ctx, t, s) => { chat(ctx, t, 'MARCO', [{ from: 'them', text: 'this guy made\n$4,000 on CPI' }, { from: 'them', text: 'you sat there?? 😂' }, { from: 'me', text: 'where are the videos\nof the ones who lost?' }], 3); });
  add((ctx, t, s) => { okWork(ctx, t, 'smirk', { gesture: 'pointUp' }); quote(ctx, s.dt < 2.0 ? 'A video shows one day.' : 'Your journal shows all.', t, s.t0 + 0.4, 'OKAFOR'); }, { in: { type: 'dip', dur: 0.4, color: '#000' }, cam: C([1.0, 1.06, 0, 40]) });
  // 35-37 week five
  add((ctx, t, s) => { weekBars(ctx, t, WK5, clamp(0.2 + Math.floor(s.dt / 1.1) * 0.2), { title: 'WEEK 5 · 2 MICROS', max: 100, total: true }); if (s.dt > 1.2) G.text(ctx, 'CPI', 80 + 1.5 * 164, 700, { ...BG, size: 30, align: 'center', color: RED }); }, { in: 'fade' });
  add((ctx, t, s) => { trailChart(ctx, t, WKS, 1, { title: 'WEEKLY CLOSES', room: s.dt > 1.8, balLab: true, floorLab: false }); }, { cam: C([1.0, 1.06, -30, 0]) });
  add((ctx, t, s) => { accountPanel(ctx, t, { bal: 49800, floor: 48600, show: { target: true, bal: true, floor: true, readout: true } }); if (s.dt > 1.0) stamp(ctx, 'STILL ALIVE', t, s.t0 + 1.0, { fill: '#2E7D4F', y: 690, size: 64 }); });
  // 38-39 dinner, Okafor's line
  add((ctx, t, s) => { kitchen(ctx, t, { clock: '6:30', warm: true }); P(ctx, 'mom', 760, 1130, { s: 1.5, pose: 'sit', mood: s.dt > 1.6 ? 'happy' : 'neutral', face: -1 }); P(ctx, 'leo', 320, 1130, { s: 1.5, pose: 'sit', mood: 'happy', gesture: s.dt > 1.4 ? 'pointUp' : null }); table(ctx, true); quote(ctx, '"What is CPI?"', t, s.t0 + 0.1, 'MOM'); }, { in: { type: 'dip', dur: 0.5, color: '#000' }, cam: C([1.0, 1.06, 0, 40]) });
  add((ctx, t, s) => { okWork(ctx, t, 'happy'); quote(ctx, s.dt < 1.9 ? 'Boring is what money' : 'looks like when it stays.', t, s.t0 + 0.4, 'OKAFOR'); }, { cam: C([1.0, 1.08, 0, 50]) });
  // 40-42 the hook: Okafor is gone
  add((ctx, t, s) => { warehouse(ctx, t); dim(ctx, 0.25); forklift(ctx, 560, FLOOR + 40, 1.0, -1); label(ctx, 'MONDAY', t, s.t0 + 0.1, CREAM); if (s.dt > 2.4) stamp(ctx, 'NOBODY ON IT', t, s.t0 + 2.4, { fill: RED, y: 560, size: 64 }); }, { in: { type: 'dip', dur: 0.6, color: '#000' }, cam: C([1.0, 1.12, 0, 40]) });
  add((ctx, t, s) => { warehouse(ctx, t); dim(ctx, 0.55); forklift(ctx, 760, FLOOR + 40, 0.8, -1); P(ctx, 'leoWork', 320, FLOOR + 170, { s: 1.5, mood: 'sad' }); bigText(ctx, '11 YEARS', t, s.t0 + 0.05, 360, { color: CREAM, size: 80, stroke: true }); bigText(ctx, '0 MISSED SHIFTS', t, s.t0 + 0.9, 480, { color: GOLD, size: 64, stroke: true }); });
  add((ctx, t, s) => { parkingLot(ctx, t); P(ctx, 'leoWork', 420, FLOOR + 170, { s: 2.0, mood: 'tired', gesture: 'phone' }); label(ctx, 'CALLING OKAFOR (' + Math.min(4, 1 + Math.floor(s.dt / 0.5)) + ')', t, s.t0 + 0.05, CREAM); if (s.dt > 1.7) stamp(ctx, 'WHERE WAS OKAFOR?', t, s.t0 + 1.7, { fill: RED, y: 1110, size: 58 }); }, { in: 'flash', cam: Shots.combine(C([1.0, 1.1, 0, 60]), shake(12, 1.7, 4)) });

  run(SEQ, 13);
})();
