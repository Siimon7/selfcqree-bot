// NOBODY BELIEVED ME - EP 18 "Marco Wants In" (9:16). One shot per voiceover line, in order.
(function () {
  const N = globalThis.NBM;
  const { G, Shots, clamp, RED, GRN, GOLD, CREAM, INK, FLOOR, P, kitchen, table, laptop, warehouse, forklift, chat, hall, mug,
    stamp, label, quote, dim, black, C, shake, run, bigText, rules, card, notebook, sticky, plBars, weekBars,
    groceryBag, creditCard, ledger } = N;
  const SEQ = [];
  const add = (draw, o = {}) => SEQ.push({ draw, in: o.in || 'cut', cam: o.cam || C([1.0, 1.05]) });
  const DIP = (d = 0.4) => ({ type: 'dip', dur: d, color: '#000' });

  const PJ = { baseline: 'middle', fam: 'Permanent Marker', weight: 400 };
  const journal = (ctx, rows, o = {}) => {
    black(ctx, '#2A2118'); notebook(ctx, 520, 750, 0.95, o.title || 'JOURNAL');
    rows.forEach(([l, r, c, lc], i) => { const yy = (o.top || 600) - 60 + i * (o.gap || 100); G.text(ctx, l, 260, yy, { ...PJ, size: o.size || 46, color: lc || INK, maxW: r ? 400 : 560 }); if (r) G.text(ctx, r, 790, yy, { ...PJ, size: o.size || 46, align: 'right', color: c }); });
  };
  // kitchen at night: Leo sitting left at the table, Marco standing right
  const den = (ctx, t, leoMood, marcoMood, o = {}) => {
    kitchen(ctx, t, { clock: o.clock || '11:04' });
    P(ctx, 'marco', o.lap ? 900 : 790, FLOOR + 120, { s: 1.5, mood: marcoMood, face: -1, gesture: o.mGesture, look: -0.3 });
    P(ctx, 'leo', o.lap ? 190 : 300, 1130, { s: 1.5, pose: 'sit', mood: leoMood, gesture: o.lGesture, look: 0.5 });
    table(ctx);
    if (o.lap) laptop(ctx, t, 565, 1060, o.lap);
    if (o.card) creditCard(ctx, 820, 1030, 0.45, { rot: 0.1 });
    if (o.book) { G.rrect(ctx, 470, 1000, 170, 60, 6, { fill: '#F4EEE2', lw: 5, seed: 2850 }); G.text(ctx, 'DAY 1/30', 555, 1031, { ...PJ, size: 26, align: 'center', color: INK }); }
  };
  // warehouse break: Okafor (right, light duty, coffee) and Leo (left)
  const brk = (ctx, t, oMood, leoMood, o = {}) => {
    warehouse(ctx, t); dim(ctx, 0.2); forklift(ctx, 880, FLOOR + 40, 0.8, -1);
    P(ctx, 'okafor', 700, FLOOR + 170, { s: 1.9, mood: oMood, face: -1, gesture: o.oGesture });
    P(ctx, 'leoWork', 290, FLOOR + 170, { s: 1.9, mood: leoMood, gesture: o.lGesture });
    mug(ctx, 560, FLOOR + 10, 1.0, t);
  };
  // Leo + Mom at the kitchen table, his phone glowing
  const home = (ctx, t, leoMood, momMood) => {
    kitchen(ctx, t, { clock: '8:10', day: true, warm: true });
    P(ctx, 'mom', 720, 1130, { s: 1.5, pose: 'sit', mood: momMood, face: -1, look: -0.5 });
    P(ctx, 'leoWork', 330, 1130, { s: 1.5, pose: 'sit', mood: leoMood, look: 0.4, gesture: 'phone' });
    table(ctx); mug(ctx, 620, 1060, 0.8, t);
  };
  const MRULES = ['1. STOP ON EVERY TRADE', '   (before the click)', '2. MAX 2 TRADES A DAY', '3. MAX DAILY LOSS', '   (hit it = done)'];
  const LEDGER = [['5 CHALLENGES', -750, 'four blown + the one I passed'], ['1 PAYOUT', 405, 'after the firm\'s split']];
  const M9 = [-60, 20, -50, -40, 30, -70, -40, 10, -100];

  // 0 cold open: Sunday 11 pm, Marco at the door with a credit card
  add((ctx, t, s) => { hall(ctx, t, 1); P(ctx, 'marco', 540, 1220, { s: 1.6, mood: 'happy', gesture: 'pointUp' }); creditCard(ctx, 700, 640, 0.42, { rot: 0.15 });
    label(ctx, 'SUNDAY · 11 PM', t, s.t0 + 0.05, GOLD); }, { cam: Shots.combine(C([1.0, 1.1, 0, 40]), shake(10, 0.4, 3)) });
  // 1 which challenge? tonight
  add((ctx, t, s) => { hall(ctx, t, 1); P(ctx, 'marco', 540, 1220, { s: 1.6, mood: 'laugh', gesture: 'point' }); creditCard(ctx, 700, 640, 0.42, { rot: 0.15 });
    quote(ctx, '"The big one. Tonight."', t, s.t0 + 0.05, 'MARCO'); }, { in: 'whip', cam: C([1.04, 1.12, 0, 60]) });
  // 2 he'd seen the groceries, heard about the payout
  add((ctx, t, s) => { kitchen(ctx, t, { clock: '11:02' }); table(ctx); groceryBag(ctx, 440, 1075, 0.55, { items: ['bread', 'leaf'] }); groceryBag(ctx, 580, 1075, 0.55, { items: ['bottle', 'egg'], rot: 0.04 });
    if (s.dt > 1.0) label(ctx, 'PAYOUT: $405', t, s.t0 + 1.0, GRN); }, { in: 'fade', cam: C([1.0, 1.08, 0, 80]) });
  // 3 he hadn't seen the rest
  add((ctx, t, s) => { black(ctx, '#0A0A10'); bigText(ctx, 'THE REST', t, s.t0 + 0.1, 760, { color: RED, size: 120, stroke: true }); }, { in: 'flash', cam: C([1.0, 1.1]) });
  // 4 I asked questions, like Okafor
  add((ctx, t, s) => { den(ctx, t, 'neutral', 'happy', { card: true, lGesture: 'think' }); if (s.dt > 0.9) label(ctx, "OKAFOR'S QUESTIONS", t, s.t0 + 0.9, GOLD, 300); }, { in: DIP(), cam: C([1.0, 1.06, 0, 40]) });
  // 5 what's your stop?
  add((ctx, t, s) => { const a = s.dt < 1.3; den(ctx, t, 'neutral', a ? 'neutral' : 'laugh', { card: true, mGesture: a ? null : 'shrug' });
    quote(ctx, a ? '"What\'s your stop?"' : '"I\'ll know when I see it."', t, s.t0 + (a ? 0.05 : 1.3), a ? 'LEO' : 'MARCO'); }, { cam: C([1.02, 1.08, 60, 40]) });
  // 6 max loss for the day?
  add((ctx, t, s) => { const a = s.dt < 1.4; den(ctx, t, a ? 'neutral' : 'tired', a ? 'neutral' : 'smirk', { card: true, mGesture: a ? null : 'pointUp' });
    quote(ctx, a ? '"Max loss for the day?"' : '"Whatever it takes."', t, s.t0 + (a ? 0.05 : 1.4), a ? 'LEO' : 'MARCO'); }, { cam: C([1.0, 1.06, 0, 40]) });
  // 7 that was me: eleven days, four accounts
  add((ctx, t, s) => { black(ctx, '#121019'); [[300, 560], [700, 560], [300, 880], [700, 880]].forEach(([x, y], i) => card(ctx, x, y, i + 1, 'DAY ' + [2, 5, 8, 11][i], true, t, s.t0 + 0.2 + i * 0.35));
    if (s.dt > 1.8) label(ctx, 'THAT WAS ME', t, s.t0 + 1.8, RED, 1160); }, { in: 'whip', cam: Shots.combine(C([1.0, 1.05]), shake(8, 1.6, 2)) });
  // 8 whose money is on that card? rent's on it too
  add((ctx, t, s) => { black(ctx, '#14111A'); creditCard(ctx, 520, 720, 1.6, { rot: -0.06 });
    if (s.dt > 2.0) bigText(ctx, '"MINE. KIND OF."', t, s.t0 + 2.0, 1030, { color: CREAM, size: 56 }); if (s.dt > 4.2) stamp(ctx, "RENT'S ON IT TOO", t, s.t0 + 4.2, { fill: RED, y: 1180, size: 56 });
    label(ctx, 'WHOSE MONEY?', t, s.t0 + 0.05, GOLD, 300); }, { in: 'flash', cam: C([1.0, 1.08, 0, 40]) });
  // 9 a credit card isn't risk capital
  add((ctx, t, s) => { black(ctx, '#0E1118'); bigText(ctx, 'CREDIT CARD', t, s.t0 + 0.05, 560, { color: CREAM, size: 80 }); bigText(ctx, '≠ RISK CAPITAL', t, s.t0 + 0.6, 690, { color: RED, size: 76, stroke: true });
    if (s.dt > 2.4) bigText(ctx, 'BORROWED + INTEREST', t, s.t0 + 2.4, 880, { color: GOLD, size: 58, stroke: true }); }, { cam: C([1.0, 1.06]) });
  // 10 risk capital: lose it and still sleep
  add((ctx, t, s) => { black(ctx, '#0E1118'); bigText(ctx, 'RISK CAPITAL =', t, s.t0 + 0.05, 560, { color: CREAM, size: 70 }); bigText(ctx, 'MONEY YOU CAN LOSE', t, s.t0 + 0.6, 690, { color: GOLD, size: 64, stroke: true });
    if (s.dt > 1.8) bigText(ctx, 'AND STILL SLEEP', t, s.t0 + 1.8, 860, { color: GRN, size: 70, stroke: true }); }, { in: 'fade', cam: C([1.0, 1.05]) });
  // 11 I opened the laptop: the whole ledger, not the screenshot
  add((ctx, t, s) => { den(ctx, t, 'neutral', 'neutral', { lap: { big: 'LEDGER', bigCol: GOLD, sub: 'NOT THE SCREENSHOT', glow: 'rgba(255,200,90,0.25)' }, lGesture: 'point' }); }, { in: DIP(), cam: C([1.0, 1.08, 60, 60]) });
  // 12 five challenges: about $750
  add((ctx, t, s) => { ledger(ctx, t, LEDGER, 0.5); }, { in: 'whip', cam: C([1.0, 1.05, 0, 40]) });
  // 13 one payout: $405
  add((ctx, t, s) => { ledger(ctx, t, LEDGER, 1); }, { cam: C([1.0, 1.05, 0, 40]) });
  // 14 still down $345
  add((ctx, t, s) => { ledger(ctx, t, LEDGER, 1, { total: true }); if (s.dt > 1.3) stamp(ctx, 'STILL DOWN', t, s.t0 + 1.3, { fill: RED, y: 1020, size: 64 }); }, { cam: Shots.combine(C([1.0, 1.08, 0, 60]), shake(9, 1.3, 3)) });
  // 15 but you're funded, you're winning
  add((ctx, t, s) => { den(ctx, t, 'neutral', 'shock', { mGesture: 'point', lap: { big: '-$345', sub: 'TOTAL' } }); quote(ctx, '"You\'re funded. Winning."', t, s.t0 + 0.4, 'MARCO'); }, { in: DIP(0.3), cam: C([1.0, 1.06, 0, 40]) });
  // 16 I'm alive. that's different
  add((ctx, t, s) => { den(ctx, t, 'smirk', 'neutral', { lap: { big: '-$345', sub: 'TOTAL' } }); quote(ctx, '"I\'m alive. That\'s different."', t, s.t0 + 0.05, 'LEO'); }, { cam: C([1.0, 1.06, 0, 40]) });
  // 17 seen: one deposit; not seen: four blown accounts
  add((ctx, t, s) => { black(ctx, '#121019'); label(ctx, 'WHAT HE SAW', t, s.t0 + 0.05, '#9AA3B8', 420); bigText(ctx, '1 DEPOSIT', t, s.t0 + 0.2, 520, { color: GRN, size: 90, stroke: true });
    if (s.dt > 1.4) { label(ctx, "WHAT HE DIDN'T", t, s.t0 + 1.4, '#9AA3B8', 760); bigText(ctx, '4 BLOWN ACCOUNTS', t, s.t0 + 1.5, 870, { color: RED, size: 70, stroke: true }); } }, { in: 'flash', cam: C([1.0, 1.06]) });
  // 18 nobody posts those: the feed
  add((ctx, t, s) => { chat(ctx, t, 'FEED', [{ from: 'them', text: '+$4,000 TODAY' }, { from: 'them', text: 'FUNDED x3' }, { from: 'them', text: '+$12K MONTH' }], 1 + Math.floor(s.dt / 0.7));
    if (s.dt > 2.3) stamp(ctx, 'WHERE ARE THE LOSSES?', t, s.t0 + 2.3, { fill: '#2D4A6E', y: 1120, size: 50 }); }, { in: 'whip', cam: C([1.0, 1.05]) });
  // 19 I gave him a notebook: day one of thirty
  add((ctx, t, s) => { black(ctx, '#2A2118'); notebook(ctx, 520, 760, 0.95, 'MARCO · DAY 1 / 30'); if (s.dt > 1.4) label(ctx, 'WHAT OKAFOR GAVE ME', t, s.t0 + 1.4, GOLD, 300); }, { in: DIP(0.5), cam: C([1.0, 1.08, 0, 40]) });
  // 20 thirty days on paper
  add((ctx, t, s) => { journal(ctx, [['30 DAYS', 'PAPER', '#1E3A8A'], ['EVERY TRADE', 'WRITTEN', '#1E7A44']].slice(0, 1 + Math.floor(s.dt / 1.3)), { title: 'MARCO · DAY 1 / 30', size: 48, top: 640, gap: 150 }); }, { cam: C([1.0, 1.05]) });
  // 21 paper? not real money
  add((ctx, t, s) => { den(ctx, t, 'neutral', 'smirk', { book: true, mGesture: 'shrug' }); quote(ctx, '"Paper? That\'s not real money."', t, s.t0 + 0.05, 'MARCO'); }, { in: DIP(0.3), cam: C([1.02, 1.08, 60, 40]) });
  // 22 exactly: cheap to be wrong
  add((ctx, t, s) => { den(ctx, t, 'happy', 'neutral', { book: true, lGesture: 'pointUp' }); quote(ctx, '"Exactly. Cheap to be wrong."', t, s.t0 + 0.05, 'LEO'); }, { cam: C([1.04, 1.1, -100, 40]) });
  // 23 three rules on the first page
  add((ctx, t, s) => { rules(ctx, t, { lines: MRULES, show: 0 }); label(ctx, 'FOR MARCO', t, s.t0 + 0.2, GOLD, 220); }, { in: 'flash' });
  // 24 one: a stop on every trade
  add((ctx, t, s) => { rules(ctx, t, { lines: MRULES, show: 1 + Math.min(1, Math.floor(s.dt / 1.4)), write: clamp((s.dt % 1.4) / 0.9) }); }, { cam: C([1.0, 1.04]) });
  // 25 two: max two trades
  add((ctx, t, s) => { rules(ctx, t, { lines: MRULES, show: 3, write: clamp(s.dt / 0.9) }); }, { cam: C([1.0, 1.04]) });
  // 26 three: max daily loss
  add((ctx, t, s) => { rules(ctx, t, { lines: MRULES, show: 4 + Math.min(1, Math.floor(s.dt / 1.4)), write: clamp((s.dt % 1.4) / 0.9) }); }, { cam: C([1.0, 1.04]) });
  // 27 the cover: write the truth
  add((ctx, t, s) => { black(ctx, '#2A2118'); notebook(ctx, 520, 760, 0.95, 'MARCO · DAY 1 / 30'); sticky(ctx, 520, 820, 'WRITE THE TRUTH.\neven when\nit\'s ugly', { k: clamp((s.dt - 0.5) / 0.4), s: 1.4, size: 34, rot: -0.04 }); }, { in: 'whip', cam: C([1.0, 1.08, 0, 60]) });
  // 28 signed like a contract: you sound like the old guy
  add((ctx, t, s) => { den(ctx, t, s.dt < 2.0 ? 'neutral' : 'smirk', s.dt < 2.0 ? 'stern' : 'laugh', { book: true, mGesture: s.dt < 2.0 ? 'point' : 'pointUp' });
    if (s.dt < 2.0) label(ctx, 'SIGNED', t, s.t0 + 0.6, GOLD, 300); else quote(ctx, '"You sound like the old guy."', t, s.t0 + 2.0, 'MARCO'); }, { cam: C([1.0, 1.06, 40, 40]) });
  // 29 Monday break: Okafor, light duty, coffee he shouldn't have
  add((ctx, t, s) => { brk(ctx, t, 'smirk', 'neutral'); label(ctx, 'MONDAY · LIGHT DUTY', t, s.t0 + 0.1, GOLD); if (s.dt > 2.6) label(ctx, 'COFFEE: NOT ALLOWED', t, s.t0 + 2.6, RED, 1090); }, { in: DIP(0.5), cam: C([1.0, 1.06, 0, 40]) });
  // 30 answers or questions?
  add((ctx, t, s) => { brk(ctx, t, 'neutral', 'neutral', { oGesture: 'think' }); quote(ctx, '"Answers, or questions?"', t, s.t0 + 0.4, 'OKAFOR'); }, { cam: C([1.04, 1.1, 120, 40]) });
  // 31 questions: answers he'll forget, questions he lives with
  add((ctx, t, s) => { const a = s.dt < 1.6; brk(ctx, t, a ? 'neutral' : 'happy', a ? 'neutral' : 'happy', { oGesture: a ? null : 'pointUp' });
    quote(ctx, a ? '"Questions."' : '"Questions he has to live with."', t, s.t0 + (a ? 0.05 : 1.6), a ? 'LEO' : 'OKAFOR'); }, { cam: C([1.0, 1.06, 0, 40]) });
  // 32 day one: Marco texts a photo of his journal
  add((ctx, t, s) => { chat(ctx, t, 'MARCO', [{ from: 'them', text: 'day 1 done' }, { from: 'them', img: true }], 1 + Math.floor(s.dt / 0.9)); label(ctx, 'DAY 1', t, s.t0 + 0.05, GOLD, 220); }, { in: 'whip', cam: Shots.combine(C([1.0, 1.04]), shake(5, 0.1, 2)) });
  // 33 nine trades, no stops, -$300 on paper
  add((ctx, t, s) => { journal(ctx, [['TRADES', '9', '#B0283A'], ['STOPS', 'NONE', '#B0283A'], ['P&L', '-$300', '#B0283A']].slice(0, 1 + Math.floor(s.dt / 1.1)), { title: 'MARCO · DAY 1', size: 50, top: 640, gap: 150 }); if (s.dt > 3.4) label(ctx, 'ON PAPER', t, s.t0 + 3.4, GOLD, 240); }, { in: 'flash' });
  // 34 but he wrote the truth, all nine
  add((ctx, t, s) => { plBars(ctx, M9, clamp(s.dt / 1.2), { title: 'ALL 9, WRITTEN DOWN', labels: true, total: true, h: 220 }); if (s.dt > 1.4) stamp(ctx, 'HONEST', t, s.t0 + 1.4, { fill: '#2E7D4F', y: 450, size: 60 }); }, { cam: C([1.0, 1.05]) });
  // 35 more than I did on my first day
  add((ctx, t, s) => { black(ctx, '#121019'); bigText(ctx, 'MY FIRST DAY:', t, s.t0 + 0.05, 600, { color: CREAM, size: 66 }); bigText(ctx, 'NO JOURNAL', t, s.t0 + 0.5, 740, { color: RED, size: 86, stroke: true }); }, { in: 'fade', cam: C([1.0, 1.06]) });
  // 36 day two: four trades, rule two broken, every stop written
  add((ctx, t, s) => { journal(ctx, [['TRADES', '4', '#B0283A'], ['RULE 2', 'BROKEN', '#B0283A'], ['STOPS', '4 / 4', '#1E7A44']].slice(0, 1 + Math.floor(s.dt / 1.4)), { title: 'MARCO · DAY 2', size: 50, top: 640, gap: 150 }); }, { in: 'whip' });
  // 37 Mom reads over my shoulder: he's you, six months ago
  add((ctx, t, s) => { home(ctx, t, 'neutral', s.dt < 2.0 ? 'neutral' : 'happy'); if (s.dt > 2.0) quote(ctx, '"He\'s you, six months ago."', t, s.t0 + 2.0, 'MOM'); }, { in: DIP(0.4), cam: C([1.0, 1.06, 40, 40]) });
  // 38 my own week: 3 micros, +$120
  add((ctx, t, s) => { weekBars(ctx, t, [-60, 120, 0, 120, -60], clamp(s.dt / 2.6), { title: 'MY WEEK · 3 MICROS', total: true, max: 120, base: 800, dayY: 1060, totalY: 1150 }); label(ctx, '$60 / STOP · ALL GRADE A', t, s.t0 + 0.2, '#9AA3B8', 430); if (s.dt > 5.4) label(ctx, 'BORING. GOOD.', t, s.t0 + 5.4, GRN, 230); }, { in: 'flash' });
  // 39 day three: Marco texts again
  add((ctx, t, s) => { chat(ctx, t, 'MARCO', [{ from: 'them', text: 'bro.' }], 1); label(ctx, 'DAY 3', t, s.t0 + 0.05, GOLD, 220); }, { in: DIP(0.4), cam: Shots.combine(C([1.0, 1.06]), shake(10, 0.8, 4)) });
  // 40 hook: +$1,900, one trade, no stop
  add((ctx, t, s) => { chat(ctx, t, 'MARCO', [{ from: 'them', text: 'bro.' }, { from: 'them', text: '+$1,900' }, { from: 'them', text: 'ONE trade' }, { from: 'them', text: 'im a natural' }], 2 + Math.floor(s.dt / 0.9));
    if (s.dt > 3.4) stamp(ctx, 'NO STOP WRITTEN', t, s.t0 + 3.4, { fill: RED, y: 1140, size: 58 }); }, { in: 'flash', cam: Shots.combine(C([1.0, 1.12, 0, 40]), shake(12, 3.4, 4)) });

  run(SEQ, 18);
})();
