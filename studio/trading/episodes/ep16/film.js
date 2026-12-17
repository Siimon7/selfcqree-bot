// NOBODY BELIEVED ME - EP 16 "Funded Isn't Rich" (9:16). One shot per voiceover line, in order.
(function () {
  const N = globalThis.NBM;
  const { G, Shots, clamp, lerp, RED, GRN, GOLD, CREAM, INK, FLOOR, P, kitchen, table, laptop, warehouse, forklift, chat, phone, lambo, card,
    stamp, label, quote, dim, black, C, shake, run, bigText, sweepScreen, SW_WIN, SW_FAIL, rules, stopsBar,
    accountPanel, trailChart, weekBars, envelope, letter, orderEntry, payoutPanel } = N;
  const SEQ = [];
  N.CAST.daveNP = { ...N.CAST.dave, print: undefined };
  const add = (draw, o = {}) => SEQ.push({ draw, in: o.in || 'cut', cam: o.cam || C([1.0, 1.05]) });

  const PJ = { baseline: 'middle', fam: 'Permanent Marker', weight: 400 };
  const journal = (ctx, rows, o = {}) => {
    black(ctx, '#2A2118'); N.notebook(ctx, 520, 820, 1.05, o.title || 'JOURNAL');
    rows.forEach(([l, r, c, lc], i) => { const yy = (o.top || 600) + i * (o.gap || 110); G.text(ctx, l, 260, yy, { ...PJ, size: o.size || 46, color: lc || INK, maxW: r ? 400 : 560 }); if (r) G.text(ctx, r, 790, yy, { ...PJ, size: o.size || 46, align: 'right', color: c }); });
  };
  // Leo at the laptop at home
  const desk = (ctx, t, mood, lap = {}, o = {}) => {
    kitchen(ctx, t, { clock: o.clock || '9:28', day: !o.night });
    if (o.mom) P(ctx, 'mom', 150, FLOOR + 120, { s: 1.5, mood: o.mom, look: 0.5 });
    P(ctx, 'leo', 380, 1130, { s: 1.5, pose: 'sit', mood, look: o.look ?? 0.6, lookY: 0.3, sweat: o.sweat || 0, gesture: o.gesture });
    table(ctx); laptop(ctx, t, 760, 1060, { glow: 'rgba(90,140,255,0.22)', ...lap });
  };
  // warehouse two-shot: someone (right) and Leo (left)
  const shop = (ctx, t, who, rMood, leoMood, o = {}) => {
    warehouse(ctx, t); dim(ctx, 0.2);
    if (o.lift) forklift(ctx, 860, FLOOR + 40, 0.8, -1);
    P(ctx, who, 700, FLOOR + 170, { s: 1.9, mood: rMood, face: -1, gesture: o.rGesture });
    P(ctx, 'leoWork', 290, FLOOR + 170, { s: 1.9, mood: leoMood, gesture: o.leoGesture });
  };
  const home = (ctx, t, leoMood, momMood, o = {}) => {
    kitchen(ctx, t, { clock: o.clock || '4:05', day: !o.night, warm: true });
    P(ctx, 'mom', 700, 1130, { s: 1.5, pose: 'sit', mood: momMood, face: -1, look: -0.4 });
    P(ctx, 'leo', 300, FLOOR + 120, { s: 1.5, mood: leoMood, look: 0.4, gesture: o.gesture });
    table(ctx, !!o.plates);
  };
  const WK = (lab, bal) => ({ lab, bal });
  const WKS = [WK('START', 50000), WK('W1', 49700), WK('W2', 50200), WK('W3', 50600)];
  const WKS4 = [...WKS, WK('W4', 50900)];
  const LET = 'Envelope #2';
  // funded-email on a phone
  const email = (ctx, t, k) => {
    black(ctx, '#10131C');
    phone(ctx, 540, 800, 1.35, (c) => {
      c.fillStyle = '#F4EEE2'; c.fillRect(-205, -430, 410, 860); c.fillStyle = '#DCD4C4'; c.fillRect(-205, -430, 410, 90);
      G.text(c, 'INBOX', 0, -370, { size: 30, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: INK });
      G.text(c, 'Subject:', -175, -280, { size: 24, baseline: 'middle', fam: 'Inter', weight: 700, color: '#7A6A6A' });
      G.text(c, 'Your funded account', -175, -235, { size: 30, baseline: 'middle', fam: 'Inter', weight: 700, color: INK, maxW: 360 });
      G.text(c, 'is ready.', -175, -195, { size: 30, baseline: 'middle', fam: 'Inter', weight: 700, color: INK });
      for (let j = 0; j < 7; j++) G.line(c, [[-175, -120 + j * 44], [lerp(40, 170, (j * 37 % 10) / 10), -120 + j * 44]], { color: 'rgba(40,30,30,0.25)', lw: 8, seed: 2700 + j });
      if (k > 0) G.text(c, 'FUNDED', 0, 290, { size: 70, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#2E7D4F' });
    });
  };
  // a video on Dave's phone
  const video = (ctx, t, s) => {
    black(ctx, '#10131C');
    phone(ctx, 540, 800, 1.35, (c) => {
      c.fillStyle = '#1A1020'; c.fillRect(-205, -430, 410, 860);
      lambo(c, 0, 160, 0.7);
      G.text(c, 'MAX SIZE', 0, -260, { size: 62, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: GOLD, stroke: INK, strokeW: 8 });
      G.text(c, 'EVERY DAY', 0, -180, { size: 50, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: CREAM, stroke: INK, strokeW: 8 });
      G.text(c, '"FUNDED LIFE"', 0, 300, { size: 34, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#FF7AD9' });
      const p = (t * 0.3) % 1; c.fillStyle = '#5A5A70'; c.fillRect(-180, 390, 360, 8); c.fillStyle = RED; c.fillRect(-180, 390, 360 * p, 8);
    });
  };

  // 0 cold open: screen vs bank
  add((ctx, t, s) => { black(ctx); bigText(ctx, '$50,000', t, s.t0 + 0.05, 520, { color: GRN, size: 150, stroke: true }); bigText(ctx, 'ON MY SCREEN', t, s.t0 + 0.5, 660, { color: CREAM, size: 56 }); if (s.dt > 2.4) { bigText(ctx, '$312', t, s.t0 + 2.4, 900, { color: RED, size: 150, stroke: true }); bigText(ctx, 'IN MY BANK', t, s.t0 + 2.7, 1040, { color: CREAM, size: 56 }); } }, { cam: Shots.combine(C([1.0, 1.1]), shake(10, 0.1, 3)) });
  // 1 the email, Marco
  add((ctx, t, s) => { if (s.dt < 2.4) email(ctx, t, s.dt > 0.8 ? 1 : 0); else chat(ctx, t, 'MARCO', [{ from: 'them', text: 'FUNDED??' }, { from: 'them', text: 'so ur rich now' }, { from: 'them', text: 'lambo when' }], 1 + Math.floor((s.dt - 2.4) / 0.5)); }, { in: 'whip' });
  // 2 not mine
  add((ctx, t, s) => { black(ctx, '#121019'); bigText(ctx, "THE ACCOUNT:", t, s.t0 + 0.6, 520, { color: CREAM, size: 64 }); bigText(ctx, 'NOT MINE', t, s.t0 + 1.0, 640, { color: RED, size: 90, stroke: true }); if (s.dt > 2.0) { bigText(ctx, 'THE MONEY:', t, s.t0 + 2.0, 820, { color: CREAM, size: 64 }); bigText(ctx, 'NOT MINE', t, s.t0 + 2.4, 940, { color: RED, size: 90, stroke: true }); } }, { in: 'flash' });
  // 3 their rules
  add((ctx, t, s) => { accountPanel(ctx, t, { bal: 50000, floor: 48000, show: { bal: true, floor: true }, title: 'FUNDED ACCOUNT' }); label(ctx, 'THEIR ACCOUNT · THEIR RULES', t, s.t0 + 0.2, GOLD); if (s.dt > 2.0) stamp(ctx, 'PART OF THE PROFIT', t, s.t0 + 2.0, { fill: '#2D4A6E', y: 1180, size: 50 }); }, { in: 'fade' });
  // 4 same max loss, trailing
  add((ctx, t, s) => { accountPanel(ctx, t, { bal: 50000, floor: 48000, show: { bal: true, floor: true }, title: 'FUNDED ACCOUNT' }); if (s.dt > 0.8) stamp(ctx, 'MAX LOSS $2,000', t, s.t0 + 0.8, { fill: RED, y: 1180, size: 56 }); if (s.dt > 1.8) label(ctx, 'STILL TRAILING', t, s.t0 + 1.8, CREAM); }, { cam: C([1.0, 1.06, 0, 40]) });
  // 5 scaling plan: stairs
  add((ctx, t, s) => { black(ctx, '#0E1118'); bigText(ctx, 'SCALING PLAN', t, s.t0 + 0.05, 380, { color: GOLD, size: 76, stroke: true });
    const n = Math.min(4, 1 + Math.floor(s.dt / 0.8));
    for (let i = 0; i < n; i++) { const x = 150 + i * 190, h = 140 + i * 130; G.rrect(ctx, x, 1060 - h, 170, h, 10, { fill: ['#2D4A6E', '#2E6A54', '#2E7D4F', '#3FA86A'][i], lw: 5, seed: 2710 + i }); G.text(ctx, ['A FEW', 'MORE', 'MORE', 'MAX'][i], x + 85, 1060 - h + 50, { size: 30, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: CREAM }); }
    G.text(ctx, 'CONTRACTS ALLOWED', 490, 1120, { size: 34, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#9AA3B8' });
    G.text(ctx, 'PROFIT FIRST →', 490, 500, { size: 40, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: GRN }); }, { in: 'whip' });
  // 6 payouts after winning days
  add((ctx, t, s) => { payoutPanel(ctx, t, { bal: 50000, have: 0, need: 5 }); if (s.dt > 2.6) label(ctx, 'EVERY FIRM WRITES IT DIFFERENTLY', t, s.t0 + 2.6, '#9AA3B8', 1180); }, { in: 'fade', cam: C([1.0, 1.05, 0, -40]) });
  // 7 same as always
  add((ctx, t, s) => { rules(ctx, t, { lines: ['11. 5 MICROS = $100 / STOP', '2. MAX 2 TRADES A DAY', '8. ONE MODEL'], show: 1 + Math.min(2, Math.floor(s.dt / 1.4)), write: clamp((s.dt % 1.4) / 0.8) }); }, { in: 'flash' });
  // 8 funded week one
  add((ctx, t, s) => { weekBars(ctx, t, [-100, -100, 100, 0, -200], clamp(0.2 + s.dt / 2.5), { title: 'FUNDED · WEEK 1', max: 250, total: true }); if (s.dt > 3.2) stamp(ctx, 'ALL GRADE A', t, s.t0 + 3.2, { fill: '#2D4A6E', y: 1180, size: 56 }); }, { in: 'whip' });
  // 9 day one again
  add((ctx, t, s) => { desk(ctx, t, 'tired', { big: 'DAY 1', bigCol: GOLD, sub: 'AGAIN' }, { clock: '11:10' }); label(ctx, 'NOT AN ENDING', t, s.t0 + 0.3, CREAM); }, { in: { type: 'dip', dur: 0.4, color: '#000' }, cam: C([1.0, 1.08, 60, 40]) });
  // 10 weeks two and three, new high
  add((ctx, t, s) => { trailChart(ctx, t, WKS, clamp(0.5 + s.dt / 3), { title: 'WEEKLY CLOSES', balLab: true, lo: 47700, hi: 51000, ticks: [48000, 50000, 50600] }); if (s.dt > 3.4) stamp(ctx, 'NEW HIGH', t, s.t0 + 3.4, { fill: '#2E7D4F', y: 1150, size: 64 }); }, { in: 'fade', cam: C([1.0, 1.06, -30, 0]) });
  // 11 Dave's video
  add((ctx, t, s) => { video(ctx, t, s); if (s.dt > 0.4) label(ctx, "DAVE'S PHONE", t, s.t0 + 0.4, GOLD); }, { in: 'whip', cam: C([1.0, 1.08]) });
  // 12 Dave: go big
  add((ctx, t, s) => { shop(ctx, t, 'daveNP', 'laugh', 'neutral', { rGesture: 'pointUp' }); quote(ctx, s.dt < 2.0 ? '"That\'s what funded is for."' : '"Go big or why bother?"', t, s.t0 + 0.05, 'DAVE'); }, { cam: C([1.04, 1.1, 120, 40]) });
  // 13 that night
  add((ctx, t, s) => { desk(ctx, t, 'smirk', { big: '?', bigCol: GOLD }, { clock: '2:10', night: true, look: 0.5 }); label(ctx, 'THAT NIGHT', t, s.t0 + 0.2, CREAM); }, { in: { type: 'dip', dur: 0.4, color: '#000' }, cam: C([1.0, 1.08, 60, 40]) });
  // 14 the math
  add((ctx, t, s) => { journal(ctx, [['20 MICROS x 10 PTS', '', ''], ['x $2 =', '$400 / STOP', '#B0283A'], ['2R WINNER', '+$800', '#1E7A44']].slice(0, 1 + Math.floor(s.dt / 1.1)), { title: 'THE MATH', size: 48, top: 620, gap: 130 }); }, { in: 'flash' });
  // 15 rent in my head
  add((ctx, t, s) => { home(ctx, t, 'happy', 'neutral', { night: true, clock: '2:20' }); dim(ctx, 0.35, '30,20,60'); bigText(ctx, "MOM'S RENT", t, s.t0 + 0.4, 520, { color: GOLD, size: 70, stroke: true }); bigText(ctx, 'PAID x 12', t, s.t0 + 1.0, 640, { color: GRN, size: 70, stroke: true }); label(ctx, 'IN MY HEAD', t, s.t0 + 0.1, '#C9C2D6'); }, { in: 'fade', cam: C([1.0, 1.06, 0, 40]) });
  // 16 Monday 9:28, typing twenty
  add((ctx, t, s) => { const qty = s.dt < 1.6 ? '' : s.dt < 2.2 ? '2' : '20'; orderEntry(ctx, t, { qty, cursor: true, math: false }); label(ctx, 'MONDAY 9:28', t, s.t0 + 0.1, GOLD, 1180); }, { in: 'whip', cam: C([1.0, 1.08, 0, 60]) });
  // 17 rule eleven vs my hand
  add((ctx, t, s) => { if (s.dt < 1.8) rules(ctx, t, { lines: ['11. 5 MICROS = $100 / STOP'], circle: clamp(s.dt / 1.0), circleRow: 0 }); else { orderEntry(ctx, t, { qty: '20', cursor: true, math: false }); stamp(ctx, 'MY HAND: 20', t, s.t0 + 1.9, { fill: RED, y: 1180, size: 60 }); } }, { in: 'flash' });
  // 18 five stops
  add((ctx, t, s) => { stopsBar(ctx, t, 5, clamp(s.dt / 2.4), { title: 'ROOM $2,000', sub: '20 MICROS = $400 / STOP' }); }, { in: 'fade', cam: Shots.combine(C([1.0, 1.06]), shake(8, 2.5, 3)) });
  // 19 first four accounts
  add((ctx, t, s) => { black(ctx, '#121019'); bigText(ctx, '5 STOPS', t, s.t0 + 0.05, 340, { color: RED, size: 90, stroke: true }); [[290, 560], [690, 560], [290, 880], [690, 880]].forEach(([x, y], i) => card(ctx, x, y, i + 1, ['DAY 3', 'DAY 5', 'DAY 8', 'DAY 11'][i], true, t, s.t0 + 0.8 + i * 0.5)); }, { in: 'flash', cam: C([1.0, 1.06]) });
  // 20 just this once
  add((ctx, t, s) => { desk(ctx, t, 'tired', { big: '20', bigCol: RED, sub: 'QTY' }, { sweat: 0.5, gesture: 'point' }); quote(ctx, '"Just this once."', t, s.t0 + 0.6, 'LEO'); }, { cam: Shots.combine(C([1.0, 1.1, 80, 40]), shake(5, 0.8, 2)) });
  // 21 out loud, Mom behind me
  add((ctx, t, s) => { desk(ctx, t, s.dt < 1.4 ? 'tired' : 'shock', { big: '20', bigCol: RED, sub: 'QTY' }, { mom: 'neutral', look: s.dt < 1.4 ? 0.6 : -0.6 }); if (s.dt > 1.4) label(ctx, 'MOM', t, s.t0 + 1.4, GOLD); }, { in: { type: 'dip', dur: 0.3, color: '#000' }, cam: C([1.0, 1.06, -60, 40]) });
  // 22 envelope number two
  add((ctx, t, s) => { desk(ctx, t, 'shock', { big: '20', bigCol: RED, sub: 'QTY' }, { mom: 'neutral', look: 0.4 }); envelope(ctx, 560, 1000, 0.3, { name: 'LEO · #2', rot: 0.08, glow: 0.5 }); if (s.dt > 1.8) stamp(ctx, 'NUMBER TWO', t, s.t0 + 1.8, { fill: '#B0782A', y: 480, size: 64 }); }, { cam: C([1.0, 1.06, -40, 40]) });
  // 23 Mom: Okafor's instruction
  add((ctx, t, s) => { home(ctx, t, 'neutral', 'neutral', { clock: '9:29' }); quote(ctx, '"The day he says: just this once."', t, s.t0 + 0.05, 'MOM · OKAFOR TOLD ME'); }, { cam: C([1.0, 1.06, 0, 40]) });
  // 24-26 the letter
  add((ctx, t, s) => { letter(ctx, t, ['Leo,', '"Just this once"', 'is what I said', ['in 1998.', '#B0283A']], clamp(s.dt / 3.0), { title: LET, size: 56, gap: 140, top: -330 }); }, { in: 'flash', cam: C([1.0, 1.04, 0, 30]) });
  add((ctx, t, s) => { letter(ctx, t, ["Size doesn't make", 'you more right.', 'It shows you faster', ["when you're wrong.", '#B0283A']], clamp(s.dt / 3.4), { title: LET, size: 56, gap: 140, top: -330 }); }, { cam: C([1.0, 1.04, 0, 30]) });
  add((ctx, t, s) => { letter(ctx, t, ['Count your stops.', 'Fewer than 20?', 'Not a trade.', ['A bet.', '#B0283A']], clamp(s.dt / 3.0), { title: LET, sign: '- O.', size: 56, gap: 140, top: -330 }); }, { cam: Shots.combine(C([1.04, 1.1, 0, 30]), shake(5, 3.0, 2)) });
  // 27 delete twenty, type five
  add((ctx, t, s) => { const qty = s.dt < 0.6 ? '20' : s.dt < 1.0 ? '2' : s.dt < 1.4 ? '' : '5'; orderEntry(ctx, t, { qty, cursor: s.dt < 1.4, math: s.dt >= 1.4 }); }, { in: 'whip' });
  // 28 9:40 sweep and reclaim
  add((ctx, t, s) => { const k = lerp(0.55, 1, clamp(s.dt / 3.2)); sweepScreen(ctx, t, { m: SW_WIN, k, step: 3, title: '9:40 · 5 MICROS', titleCol: GOLD, pnl: k >= 1 ? 200 : undefined }); if (s.dt > 3.4) stamp(ctx, '+$200', t, s.t0 + 3.4, { fill: '#2E7D4F', y: 470, size: 80 }); }, { in: 'flash' });
  // 29 with twenty
  add((ctx, t, s) => { black(ctx, '#0E1118'); bigText(ctx, '5 MICROS: +$200', t, s.t0 + 0.05, 560, { color: GRN, size: 70, stroke: true }); bigText(ctx, '20 MICROS: +$800', t, s.t0 + 0.9, 720, { color: GOLD, size: 70, stroke: true }); }, { cam: C([1.0, 1.06]) });
  // 30 Tuesday stopped
  add((ctx, t, s) => { const k = lerp(0.5, 1, clamp(s.dt / 2.4)); sweepScreen(ctx, t, { m: SW_FAIL, k, step: 3, title: 'TUESDAY', titleCol: GOLD, pnl: k >= 1 ? -100 : undefined }); if (s.dt > 2.6) stamp(ctx, 'WITH 20: -$400', t, s.t0 + 2.6, { fill: RED, y: 470, size: 60 }); }, { in: { type: 'dip', dur: 0.3, color: '#000' } });
  // 31 Okafor laughs at break
  add((ctx, t, s) => { shop(ctx, t, 'okafor', 'laugh', 'happy', { lift: true }); envelope(ctx, 400, 1020, 0.22, { rot: 0.1, name: 'LEO · #2' }); quote(ctx, '"I wrote it in pencil first."', t, s.t0 + 0.9, 'OKAFOR'); }, { in: { type: 'dip', dur: 0.5, color: '#000' }, cam: C([1.0, 1.06, 0, 40]) });
  // 32 when can you size up
  add((ctx, t, s) => { const ok = s.dt < 1.7; shop(ctx, t, 'okafor', ok ? 'neutral' : 'happy', 'neutral', { rGesture: ok ? 'pointUp' : null }); quote(ctx, ok ? '"When can you size up?"' : '"Not today. Weekend. On paper."', t, s.t0 + 0.05, ok ? 'OKAFOR' : 'LEO'); }, { cam: C([1.04, 1.1, 0, 40]) });
  // 33 rule fourteen
  add((ctx, t, s) => { rules(ctx, t, { lines: ['14. SIZE CHANGES ONLY', '   on weekends', '   in writing', '   from the room (room ÷ 20)', '   never during the session'], show: 1 + Math.min(4, Math.floor(s.dt / 0.9)), write: clamp((s.dt % 0.9) / 0.6) }); }, { in: 'flash' });
  // 34 week four
  add((ctx, t, s) => { trailChart(ctx, t, WKS4, clamp(0.7 + s.dt / 3), { title: 'WEEKLY CLOSES', balLab: true, lo: 47700, hi: 51300, ticks: [48000, 50000, 50900] }); if (s.dt > 2.0) stamp(ctx, '+$300', t, s.t0 + 2.0, { fill: '#2E7D4F', y: 1150, size: 64 }); }, { in: 'fade', cam: C([1.0, 1.06, -30, 0]) });
  // 35 Mom: what did the letter say
  add((ctx, t, s) => { const ph = s.dt < 2.0 ? 0 : s.dt < 3.0 ? 1 : 2; home(ctx, t, ph === 2 ? 'laugh' : 'neutral', ph === 2 ? 'happy' : 'neutral', { plates: true });
    quote(ctx, ['"What did the letter say?"', '"Math."', '"Your father hated math."'][ph], t, s.t0 + [0.05, 2.0, 3.0][ph], ['MOM', 'LEO', 'MOM'][ph]); }, { in: { type: 'dip', dur: 0.5, color: '#000' }, cam: C([1.0, 1.06, 0, 40]) });
  // 36 the payout rule: six winning days
  add((ctx, t, s) => { payoutPanel(ctx, t, { bal: 50900, have: 6, need: 5, k: clamp((s.dt - 0.8) / 2.4) }); }, { in: 'whip' });
  // 37 the button turns green
  add((ctx, t, s) => { payoutPanel(ctx, t, { bal: 50900, have: 6, need: 5, on: s.dt > 0.9 }); if (s.dt > 1.2) label(ctx, 'FOR THE FIRST TIME', t, s.t0 + 1.2, GRN, 1180); }, { cam: Shots.combine(C([1.0, 1.1, 0, 120]), shake(8, 0.9, 3)) });
  // 38 hook: how much, and the room
  add((ctx, t, s) => { payoutPanel(ctx, t, { bal: 50900, have: 6, need: 5, on: true }); if (s.dt > 0.6) stamp(ctx, 'HOW MUCH?', t, s.t0 + 0.6, { fill: RED, y: 840, size: 64 }); if (s.dt > 2.4) label(ctx, 'AND MY ROOM?', t, s.t0 + 2.4, GOLD, 1180); }, { in: 'flash', cam: Shots.combine(C([1.0, 1.12, 0, 60]), shake(12, 2.4, 4)) });

  run(SEQ, 16);
})();
