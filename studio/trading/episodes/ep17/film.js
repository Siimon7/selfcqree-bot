// NOBODY BELIEVED ME - EP 17 "First Payout" (9:16). One shot per voiceover line, in order.
(function () {
  const N = globalThis.NBM;
  const { G, Shots, clamp, lerp, RED, GRN, GOLD, CREAM, INK, FLOOR, P, kitchen, table, warehouse, forklift, chat, hall, mug, jar,
    stamp, label, quote, dim, black, C, shake, run, bigText, rules, stopsBar,
    accountPanel, trailChart, orderEntry, payoutPanel, groceryBag, bankPhone, fridge } = N;
  const SEQ = [];
  const add = (draw, o = {}) => SEQ.push({ draw, in: o.in || 'cut', cam: o.cam || C([1.0, 1.05]) });

  const PJ = { baseline: 'middle', fam: 'Permanent Marker', weight: 400 };
  const journal = (ctx, rows, o = {}) => {
    black(ctx, '#2A2118'); N.notebook(ctx, 520, 750, 0.95, o.title || 'JOURNAL');
    rows.forEach(([l, r, c, lc], i) => { const yy = (o.top || 600) - 60 + i * (o.gap || 100); G.text(ctx, l, 260, yy, { ...PJ, size: o.size || 46, color: lc || INK, maxW: r ? 400 : 560 }); if (r) G.text(ctx, r, 790, yy, { ...PJ, size: o.size || 46, align: 'right', color: c }); });
  };
  // warehouse two-shot: someone (right) and Leo (left)
  const shop = (ctx, t, who, rMood, leoMood, o = {}) => {
    warehouse(ctx, t); dim(ctx, 0.2);
    if (o.lift) forklift(ctx, 860, FLOOR + 40, 0.8, -1);
    P(ctx, who, 700, FLOOR + 170, { s: 1.9, mood: rMood, face: -1, gesture: o.rGesture });
    P(ctx, 'leoWork', 290, FLOOR + 170, { s: 1.9, mood: leoMood, gesture: o.leoGesture });
  };
  // kitchen: Mom sitting right, Leo (work shirt) standing left, two grocery bags on the table
  const home = (ctx, t, leoMood, momMood, o = {}) => {
    kitchen(ctx, t, { clock: o.clock || '7:40', day: true, warm: true });
    if (o.mom !== false) P(ctx, 'mom', 720, 1130, { s: 1.5, pose: 'sit', mood: momMood, face: -1, look: o.momLook ?? -0.4 });
    P(ctx, 'leoWork', 260, FLOOR + 120, { s: 1.5, mood: leoMood, look: 0.4, gesture: o.gesture });
    table(ctx);
    if (o.bags !== false) { groceryBag(ctx, 440, 1075, 0.55, { items: ['bread', 'leaf'] }); groceryBag(ctx, 560, 1075, 0.55, { items: ['bottle', 'egg'], rot: 0.04 }); }
    if (o.mugs) { mug(ctx, 640, 1060, 0.8, t); mug(ctx, 360, 1060, 0.8, t); }
  };
  const PAY = { bal: 50900, have: 6, need: 5 };
  const WK = (lab, bal) => ({ lab, bal });
  const WKS = [WK('START', 50000), WK('W1', 49700), WK('W2', 50200), WK('W3', 50600), WK('W4', 50900)];
  const WKP = [...WKS, WK('PAYOUT', 50450)];
  const TC = { title: 'MAX LOSS AFTER A PAYOUT', balLab: true, floorLab: false, lo: 47700, hi: 51300, ticks: [48000, 50000, 50900] };

  // 0 cold open: the green button and an empty amount box
  add((ctx, t, s) => { payoutPanel(ctx, t, { ...PAY, on: true, amount: s.dt > 2.6 ? '$ ___' : undefined }); }, { cam: Shots.combine(C([1.0, 1.1, 0, 80]), shake(10, 0.1, 3)) });
  // 1 take it all
  add((ctx, t, s) => { payoutPanel(ctx, t, { ...PAY, on: true, amount: s.dt > 1.4 ? '$900' : '$ ___' }); if (s.dt > 1.8) stamp(ctx, 'TAKE IT ALL?', t, s.t0 + 1.8, { fill: RED, y: 1180, size: 60 }); }, { in: 'whip' });
  // 2 half the profit
  add((ctx, t, s) => { black(ctx, '#121019'); bigText(ctx, 'PROFIT $900', t, s.t0 + 0.4, 480, { color: CREAM, size: 76 }); if (s.dt > 1.6) bigText(ctx, 'MAX: HALF', t, s.t0 + 1.6, 660, { color: GOLD, size: 76, stroke: true }); if (s.dt > 3.6) bigText(ctx, '$450', t, s.t0 + 3.6, 880, { color: GRN, size: 150, stroke: true }); label(ctx, 'MY FIRM · PER PAYOUT', t, s.t0 + 0.1, '#9AA3B8'); }, { in: 'flash' });
  // 3 every firm differs
  add((ctx, t, s) => { black(ctx, '#0E1118'); bigText(ctx, 'EVERY FIRM', t, s.t0 + 0.05, 620, { color: CREAM, size: 80 }); bigText(ctx, 'DIFFERENT', t, s.t0 + 0.4, 760, { color: GOLD, size: 80, stroke: true }); if (s.dt > 1.3) bigText(ctx, 'READ YOURS', t, s.t0 + 1.3, 960, { color: RED, size: 70, stroke: true }); }, { cam: C([1.0, 1.06]) });
  // 4 the line that mattered
  add((ctx, t, s) => { accountPanel(ctx, t, { bal: 50900, floor: 48900, show: { bal: true, floor: true }, title: 'FUNDED ACCOUNT' }); if (s.dt > 1.2) label(ctx, 'THE LINE THAT MATTERS', t, s.t0 + 1.2, RED, 1180); }, { in: 'whip', cam: C([1.0, 1.08, 0, 60]) });
  // 5 balance drops, line doesn't
  add((ctx, t, s) => { const b = lerp(50900, 50450, clamp((s.dt - 0.6) / 1.4)); accountPanel(ctx, t, { bal: b, floor: 48900, show: { bal: true, floor: true }, title: 'FUNDED ACCOUNT' }); if (s.dt > 2.3) stamp(ctx, "LINE DOESN'T MOVE", t, s.t0 + 2.3, { fill: RED, y: 1210, size: 56 }); }, { cam: C([1.0, 1.05, 0, 40]) });
  // 6 the journal
  add((ctx, t, s) => { journal(ctx, [['BALANCE', '$50,900', '#1E7A44'], ['LOSS LINE', '$48,900', '#B0283A'], ['ROOM', '$2,000', INK]].slice(0, 1 + Math.floor(s.dt / 1.7)), { title: 'BEFORE PAYOUT', size: 48, top: 620, gap: 140 }); }, { in: 'flash' });
  // 7 twenty stops
  add((ctx, t, s) => { stopsBar(ctx, t, 20, clamp(s.dt / 1.6), { title: 'ROOM $2,000', sub: '5 MICROS = $100 / STOP', col: '#2E7D4F' }); }, { in: 'fade' });
  // 8 take 450 out: the chart
  add((ctx, t, s) => { trailChart(ctx, t, s.dt < 1.2 ? WKS : WKP, 1, { ...TC, room: s.dt > 2.0 }); }, { in: 'whip', cam: C([1.0, 1.06, -40, 0]) });
  // 9 fifteen stops
  add((ctx, t, s) => { stopsBar(ctx, t, 15, clamp(s.dt / 1.4), { title: 'ROOM $1,550', sub: 'SAME $100 / STOP' }); if (s.dt > 2.6) label(ctx, 'NOT 20', t, s.t0 + 2.6, RED, 250); }, { in: 'flash', cam: Shots.combine(C([1.0, 1.06]), shake(9, 0.4, 3)) });
  // 10 not free money
  add((ctx, t, s) => { black(ctx, '#121019'); bigText(ctx, 'A PAYOUT ISN\'T', t, s.t0 + 0.05, 560, { color: CREAM, size: 66 }); bigText(ctx, 'FREE MONEY', t, s.t0 + 0.5, 690, { color: GOLD, size: 86, stroke: true }); if (s.dt > 1.8) bigText(ctx, 'IT\'S MY CUSHION', t, s.t0 + 1.8, 900, { color: RED, size: 66, stroke: true }); }, { cam: C([1.0, 1.06]) });
  // 11 break, asking Okafor
  add((ctx, t, s) => { shop(ctx, t, 'okafor', 'neutral', 'neutral', { lift: true, leoGesture: 'shrug' }); quote(ctx, '"How much would you take?"', t, s.t0 + 0.9, 'LEO'); }, { in: { type: 'dip', dur: 0.4, color: '#000' }, cam: C([1.0, 1.06, 0, 40]) });
  // 12 what is the money for
  add((ctx, t, s) => { shop(ctx, t, 'okafor', 'neutral', 'neutral', { rGesture: 'think' }); quote(ctx, '"What is the money for?"', t, s.t0 + 0.05, 'OKAFOR'); }, { cam: C([1.04, 1.1, 120, 40]) });
  // 13 the fridge
  add((ctx, t, s) => { fridge(ctx, t); if (s.dt > 1.8) label(ctx, 'MUSTARD + ONE LEMON', t, s.t0 + 1.8, GOLD, 200); }, { in: 'whip', cam: C([1.0, 1.08, 0, 40]) });
  // 14 what is the room for
  add((ctx, t, s) => { const a = s.dt < 2.0; shop(ctx, t, 'okafor', 'neutral', a ? 'neutral' : 'happy', { rGesture: a ? 'pointUp' : null }); quote(ctx, a ? '"And what is the room for?"' : '"Keeping the account alive."', t, s.t0 + (a ? 0.05 : 2.0), a ? 'OKAFOR' : 'LEO'); }, { in: { type: 'dip', dur: 0.3, color: '#000' }, cam: C([1.0, 1.06, 0, 40]) });
  // 15 which one this week
  add((ctx, t, s) => { shop(ctx, t, 'okafor', 'smirk', 'neutral', { rGesture: 'think' }); quote(ctx, '"Which one, this week?"', t, s.t0 + 0.05, 'OKAFOR'); }, { cam: C([1.04, 1.1, 120, 40]) });
  // 16 both; size for the room you'll have
  add((ctx, t, s) => { const a = s.dt < 1.0; shop(ctx, t, 'okafor', a ? 'neutral' : 'happy', a ? 'tired' : 'neutral', { rGesture: a ? null : 'pointUp' }); quote(ctx, a ? '"Both."' : '"Size for the room you\'ll have."', t, s.t0 + (a ? 0.05 : 1.0), a ? 'LEO' : 'OKAFOR'); }, { cam: C([1.0, 1.06, 0, 40]) });
  // 17 rule eleven math
  add((ctx, t, s) => { journal(ctx, [['RULE 11', 'ROOM ÷ 20', INK], ['$1,550 ÷ 20', '= $77', '#B0283A'], ['MAX RISK / STOP', '$77', '#1E7A44']].slice(0, 1 + Math.floor(s.dt / 1.5)), { title: 'AFTER PAYOUT', size: 46, top: 620, gap: 140 }); }, { in: 'flash' });
  // 18 three micros
  add((ctx, t, s) => { orderEntry(ctx, t, { qty: s.dt < 0.8 ? '5' : s.dt < 1.2 ? '' : '3', cursor: s.dt < 1.2, math: s.dt >= 1.2, room: 1550 }); if (s.dt > 3.4) stamp(ctx, 'SMALLER. AGAIN.', t, s.t0 + 3.4, { fill: '#2D4A6E', y: 1170, size: 56 }); }, { in: 'whip' });
  // 19 Marco laughs
  add((ctx, t, s) => { chat(ctx, t, 'MARCO', [{ from: 'them', text: 'u got PAID' }, { from: 'them', text: 'and u go SMALLER??' }, { from: 'them', text: 'backwards bro' }], 1 + Math.floor(s.dt / 1.2)); }, { in: 'whip' });
  // 20 one more question
  add((ctx, t, s) => { shop(ctx, t, 'okafor', 'smirk', 'neutral', { rGesture: 'pointUp', lift: true }); quote(ctx, '"Who else wants a piece?"', t, s.t0 + 1.6, 'OKAFOR'); }, { in: { type: 'dip', dur: 0.4, color: '#000' }, cam: C([1.0, 1.06, 0, 40]) });
  // 21 taxes
  add((ctx, t, s) => { black(ctx, '#121019'); bigText(ctx, 'TAXES', t, s.t0 + 0.05, 560, { color: GOLD, size: 140, stroke: true }); if (s.dt > 1.2) bigText(ctx, 'PAYOUT = INCOME', t, s.t0 + 1.2, 760, { color: CREAM, size: 66 }); if (s.dt > 1.2) label(ctx, 'WHERE I LIVE', t, s.t0 + 1.2, '#9AA3B8', 900); }, { in: 'flash', cam: Shots.combine(C([1.0, 1.06]), shake(8, 0.1, 2)) });
  // 22 ask someone who knows
  add((ctx, t, s) => { black(ctx, '#0E1118'); bigText(ctx, 'ASK SOMEONE', t, s.t0 + 0.05, 560, { color: CREAM, size: 72 }); bigText(ctx, 'WHO KNOWS', t, s.t0 + 0.3, 680, { color: CREAM, size: 72 }); bigText(ctx, 'YOUR LOCAL RULES', t, s.t0 + 0.8, 840, { color: GOLD, size: 64, stroke: true }); }, { cam: C([1.0, 1.05]) });
  // 23 the tax jar
  add((ctx, t, s) => { kitchen(ctx, t, { clock: '2:15' }); table(ctx); jar(ctx, t, 540, 1062, 1.2, clamp(s.dt / 3.0) * 0.35, { label: s.dt > 2.2 ? 'TAX' : 'CHALLENGE' }); if (s.dt > 2.2) label(ctx, 'NEW LABEL', t, s.t0 + 2.2, GOLD); }, { in: 'fade', cam: C([1.0, 1.08, 0, 80]) });
  // 24 Friday: request payout
  add((ctx, t, s) => { payoutPanel(ctx, t, { ...PAY, on: true, amount: '$450' }); label(ctx, 'FRIDAY', t, s.t0 + 0.05, GOLD, 1180); if (s.dt > 2.0) stamp(ctx, 'REQUESTED', t, s.t0 + 2.0, { fill: '#2E7D4F', y: 840, size: 70 }); }, { in: 'whip', cam: C([1.0, 1.08, 0, 80]) });
  // 25 processing
  add((ctx, t, s) => { payoutPanel(ctx, t, { ...PAY, amount: '$450' }); const d = '.'.repeat(1 + Math.floor(s.dt * 2) % 3); label(ctx, 'PROCESSING' + d, t, s.t0 + 0.6, '#9AA3B8', 1180); }, { in: { type: 'dip', dur: 0.4, color: '#000' } });
  // 26 checking the bank like a chart
  add((ctx, t, s) => { bankPhone(ctx, t, { bal: 312.4 }); }, { in: 'whip', cam: Shots.combine(C([1.0, 1.04]), shake(5, 0.2, 3)) });
  // 27 Tuesday: deposit
  add((ctx, t, s) => { bankPhone(ctx, t, { bal: s.dt < 1.6 ? 312.4 : 717.4, dep: s.dt > 1.4 ? 405 : undefined, k: clamp((s.dt - 1.4) / 0.6) }); label(ctx, 'TUESDAY · 6:00 AM', t, s.t0 + 0.05, GOLD, 1000); if (s.dt > 3.6) label(ctx, 'AFTER THE FIRM\'S SPLIT', t, s.t0 + 3.6, CREAM, 1110); }, { in: { type: 'dip', dur: 0.4, color: '#000' }, cam: C([1.0, 1.06, 0, 40]) });
  // 28 less than a week of night shifts
  add((ctx, t, s) => { black(ctx, '#121019'); bigText(ctx, '$405', t, s.t0 + 0.05, 560, { color: GRN, size: 160, stroke: true }); bigText(ctx, '< 1 WEEK OF', t, s.t0 + 0.6, 760, { color: CREAM, size: 60 }); bigText(ctx, 'NIGHT SHIFTS', t, s.t0 + 0.8, 860, { color: CREAM, size: 60 }); if (s.dt > 2.2) label(ctx, 'FELT LIKE A MILLION', t, s.t0 + 2.2, GOLD, 1040); }, { cam: C([1.0, 1.08]) });
  // 29 the store, still in my work shirt
  add((ctx, t, s) => { ctx.fillStyle = '#20283A'; ctx.fillRect(-300, -300, 1680, 2520);
    G.rrect(ctx, 80, 380, 920, 860, 10, { fill: '#2E3A4E', lw: 6, seed: 2790 }); G.rrect(ctx, 140, 300, 800, 140, 14, { fill: '#2E7D4F', lw: 6, seed: 2791 }); G.text(ctx, 'GROCERY', 540, 372, { size: 72, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: CREAM });
    G.rrect(ctx, 160, 520, 340, 420, 6, { fill: '#F2E2A8', lw: 6, seed: 2792 }); G.rrect(ctx, 580, 520, 340, 420, 6, { fill: '#F2E2A8', lw: 6, seed: 2793 });
    G.rrect(ctx, -40, 1220, 1160, 800, 0, { fill: '#2A2E38', lw: 5, seed: 2794 });
    P(ctx, 'leoWork', 540, FLOOR + 170, { s: 1.9, mood: 'tired', look: -0.2 }); label(ctx, '7:05 AM', t, s.t0 + 0.1, GOLD); }, { in: 'fade', cam: C([1.0, 1.06, 0, 40]) });
  // 30 the list
  add((ctx, t, s) => { black(ctx, '#1A140E'); const L = ['EGGS', 'RICE', 'CHICKEN', 'COFFEE', 'THE GOOD OLIVE OIL'], m = 1 + Math.min(4, Math.floor(s.dt / 0.9));
    groceryBag(ctx, 540, 1330, 1.3, { items: ['bread', 'leaf', 'bottle', 'egg'].slice(0, m) });
    L.slice(0, m).forEach((x, i) => G.text(ctx, x, 540, 300 + i * 92, { size: i === 4 ? 54 : 62, align: 'center', baseline: 'middle', fam: 'Permanent Marker', weight: 400, color: i === 4 ? GOLD : CREAM })); }, { in: 'whip', cam: C([1.0, 1.05]) });
  // 31 two bags on the table, no words
  add((ctx, t, s) => { home(ctx, t, 'neutral', 'neutral', { mom: false }); if (s.dt > 1.0) label(ctx, 'TWO BAGS', t, s.t0 + 1.0, GOLD); }, { in: { type: 'dip', dur: 0.4, color: '#000' }, cam: C([1.0, 1.06, 40, 60]) });
  // 32 Mom looks at the bags, then at me
  add((ctx, t, s) => { home(ctx, t, 'neutral', s.dt < 1.2 ? 'shock' : 'neutral', { momLook: s.dt < 1.2 ? 0.3 : -0.6 }); }, { cam: C([1.02, 1.08, 60, 60]) });
  // 33 no questions about money
  add((ctx, t, s) => { home(ctx, t, 'neutral', 'neutral'); if (s.dt > 0.5) label(ctx, 'WHERE FROM? · IS IT SAFE?', t, s.t0 + 0.5, '#9AA3B8'); if (s.dt > 1.8) stamp(ctx, 'NOT ASKED', t, s.t0 + 1.8, { fill: '#2D4A6E', y: 400, size: 60 }); }, { cam: C([1.0, 1.05, 0, 40]) });
  // 34 how was your day
  add((ctx, t, s) => { home(ctx, t, 'neutral', 'happy'); quote(ctx, '"How was your day?"', t, s.t0 + 0.6, 'MOM'); }, { in: { type: 'dip', dur: 0.3, color: '#000' }, cam: C([1.02, 1.08, 60, 60]) });
  // 35 nobody had asked
  add((ctx, t, s) => { home(ctx, t, 'sad', 'happy'); dim(ctx, 0.25, '40,20,10'); }, { cam: C([1.1, 1.2, -220, 40]) });
  // 36 so I told her
  add((ctx, t, s) => { home(ctx, t, 'happy', 'happy', { gesture: 'point' }); const L = ['PAYOUT RULE', 'THE LINE', 'TAX JAR']; L.slice(0, 1 + Math.min(2, Math.floor((s.dt - 1.2) / 0.9))).forEach((x, i) => { if (s.dt > 1.2) label(ctx, x, t, s.t0 + 1.2 + i * 0.9, GOLD, 300 + i * 90); }); }, { cam: C([1.0, 1.06, 0, 40]) });
  // 37 the kettle
  add((ctx, t, s) => { home(ctx, t, 'happy', 'happy', { mugs: true, clock: '7:55' }); if (s.dt > 0.9) label(ctx, 'SHE PUT THE KETTLE ON', t, s.t0 + 0.9, CREAM); }, { in: 'fade', cam: C([1.0, 1.05, 0, 60]) });
  // 38 weekend, rule fourteen in writing
  add((ctx, t, s) => { rules(ctx, t, { lines: ['14. SIZE ONLY ON WEEKENDS', '   in writing', '   $1,550 ÷ 20 = $77', '   MONDAY: 3 MICROS ($60)'], show: 1 + Math.min(3, Math.floor(s.dt / 1.2)), write: clamp((s.dt % 1.2) / 0.8) }); label(ctx, 'WEEKEND', t, s.t0 + 0.05, GOLD, 200); }, { in: 'flash' });
  // 39 still here
  add((ctx, t, s) => { trailChart(ctx, t, WKP, 1, { ...TC, title: 'FUNDED · STILL ALIVE', room: true }); if (s.dt > 1.8) stamp(ctx, 'STILL HERE', t, s.t0 + 1.8, { fill: '#2E7D4F', y: 1150, size: 64 }); }, { in: 'fade', cam: C([1.0, 1.06, -30, 0]) });
  // 40 Sunday 11pm, a knock: Marco with his card
  add((ctx, t, s) => { const on = clamp((s.dt - 0.4) / 0.8); hall(ctx, t, on); if (s.dt > 1.6) { P(ctx, 'marco', 540, 1220, { s: 1.6, mood: 'happy', gesture: 'pointUp' }); G.rrect(ctx, 640, 640, 110, 72, 8, { fill: GOLD, lw: 5, seed: 2795 }); G.rrect(ctx, 640, 660, 110, 14, 0, { fill: INK, lw: 0, seed: 2796 }); }
    label(ctx, 'SUNDAY · 11 PM', t, s.t0 + 0.05, GOLD); if (s.dt > 0.3 && s.dt < 1.6) bigText(ctx, 'KNOCK KNOCK', t, s.t0 + 0.3, 800, { color: CREAM, size: 70 }); }, { in: { type: 'dip', dur: 0.5, color: '#000' }, cam: Shots.combine(C([1.0, 1.06, 0, 40]), shake(6, 0.4, 2)) });
  // 41 hook: which challenge do I buy?
  add((ctx, t, s) => { hall(ctx, t, 1); P(ctx, 'marco', 540, 1220, { s: 1.6, mood: 'laugh', gesture: 'pointUp' }); G.rrect(ctx, 640, 640, 110, 72, 8, { fill: GOLD, lw: 5, seed: 2795 }); G.rrect(ctx, 640, 660, 110, 14, 0, { fill: INK, lw: 0, seed: 2796 });
    quote(ctx, '"Which one do I buy? Tonight."', t, s.t0 + 0.05, 'MARCO'); if (s.dt > 3.6) stamp(ctx, "IT WASN'T A CHALLENGE", t, s.t0 + 3.6, { fill: RED, y: 1150, size: 54 }); }, { in: 'flash', cam: Shots.combine(C([1.0, 1.12, 0, 40]), shake(12, 3.6, 4)) });

  run(SEQ, 17);
})();
