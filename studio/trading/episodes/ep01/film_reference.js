// NOBODY BELIEVED ME - EP 1 "Four Accounts in Eleven Days" (9:16). One shot per voiceover line, in order; pure function of t.
(function () {
  const U = globalThis.U, G = globalThis.G, Ch = globalThis.Ch, Subs = globalThis.Subs, Shots = globalThis.Shots, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { clamp, lerp, ease } = U;
  const W = G.W, H = G.H, SAFE = G.SAFE;
  const INK = '#15121C', RED = '#FF4D5E', GRN = '#3FD98A', GOLD = '#F2B84B', CREAM = '#F4EEE2';
  const FLOOR = 1240, CAPY = 1430, UIY = SAFE.y + 40;

  const CAST = {
    leo: { outfit: 'hoodie', shirt: '#3C4A5E', bottoms: 'pants', shorts: '#2B2F3A', skin: '#E2B48E', hair: '#3A2A20', hairStyle: 'curly', shoes: '#22242C', build: 'slim' },
    leoWork: { outfit: 'tee', shirt: '#E0832F', bottoms: 'pants', shorts: '#2B2F3A', skin: '#E2B48E', hair: '#3A2A20', hairStyle: 'curly', shoes: '#22242C', build: 'slim', print: 'CREW' },
    mom: { outfit: 'dress', shirt: '#6F5A7E', skin: '#E2B48E', hair: '#7A6A60', hairStyle: 'bun', shoes: '#3A2A22' },
    marco: { outfit: 'shirt', shirt: '#B23A48', collar: '#F4EEE2', bottoms: 'pants', shorts: '#2B2F3A', skin: '#D59B72', hair: '#1C1715', hairStyle: 'quiff', facialHair: 'stubble' },
    dave: { outfit: 'tee', shirt: '#E0832F', bottoms: 'pants', shorts: '#3F3A34', skin: '#F0C9A5', hair: '#C9A56A', hairStyle: 'buzz', facialHair: 'beard', build: 'broad', print: 'CREW' },
    okafor: { outfit: 'tee', shirt: '#4E5A4A', bottoms: 'pants', shorts: '#2F2B28', skin: '#6E4A33', hair: '#D8D4CC', hairStyle: 'buzz', facialHair: 'beard', build: 'broad', glasses: 'square' },
    guru: { outfit: 'shirt', shirt: '#F4EEE2', collar: '#F4EEE2', bottoms: 'pants', shorts: '#C9B48A', skin: '#E9C2A0', hair: '#E2C07A', hairStyle: 'quiff', glasses: 'sun' },
    okaforYoung: { outfit: 'suit', robe: '#5A4A3A', trim: '#E8DCC0', shirt: '#F4EEE2', skin: '#6E4A33', hair: '#1C1715', hairStyle: 'short' },
  };
  globalThis.CAST = CAST;
  const MOOD = {
    neutral: { eyes: 'normal', brows: 'neutral', mouth: 'flat' }, happy: { eyes: 'happy', brows: 'up', mouth: 'smile' },
    laugh: { eyes: 'happy', brows: 'up', mouth: 'grin' }, shock: { eyes: 'wide', brows: 'up', mouth: 'o' },
    sad: { eyes: 'normal', brows: 'worried', mouth: 'wavy' }, angry: { eyes: 'normal', brows: 'determined', mouth: 'flat' },
    smirk: { eyes: 'normal', brows: 'neutral', mouth: 'smirk' }, tired: { eyes: 'worried', brows: 'worried', mouth: 'flat' },
    stern: { eyes: 'normal', brows: 'determined', mouth: 'flat' },
  };
  function P(ctx, who, x, y, o = {}) {
    const mood = MOOD[o.mood || 'neutral'];
    Ch.person(ctx, { x, y, s: o.s || 1, sx: o.face || 1, pose: o.pose || 'stand', style: CAST[who], ...mood, gesture: o.gesture || null, look: o.look ?? 0, lookY: o.lookY ?? 0, sweat: o.sweat || 0, crossArms: !!o.cross, seed: 4000 + who.length * 31 });
  }

  // ---------------- charts ----------------
  function series(seed, n, drift = 0, vol = 0.12, start = 0.5) {
    const r = U.mulberry32(seed); let p = start; const out = [];
    for (let i = 0; i < n; i++) { const d0 = typeof drift === 'function' ? drift(i / n) : drift; const o = p; p = clamp(p + (r() - 0.5) * vol + d0, 0.04, 0.96); out.push({ o, c: p, h: Math.min(0.99, Math.max(o, p) + r() * vol * 0.4), l: Math.max(0.01, Math.min(o, p) - r() * vol * 0.4) }); }
    return out;
  }
  function candles(ctx, data, x, y, w, h, upto = 1) {
    const n = data.length, cw = w / n, k = Math.max(1, Math.floor(n * clamp(upto)));
    for (let i = 0; i < k; i++) {
      const d = data[i], cx = x + i * cw + cw / 2, col = d.c >= d.o ? GRN : RED;
      ctx.strokeStyle = col; ctx.lineWidth = Math.max(1.5, cw * 0.12); ctx.beginPath(); ctx.moveTo(cx, y + h * (1 - d.h)); ctx.lineTo(cx, y + h * (1 - d.l)); ctx.stroke();
      const a = y + h * (1 - Math.max(d.o, d.c)), b = y + h * (1 - Math.min(d.o, d.c)); ctx.fillStyle = col; ctx.fillRect(cx - cw * 0.33, a, cw * 0.66, Math.max(3, b - a));
    }
  }
  function line(ctx, data, x, y, w, h, f, col, lw = 3, upto = 1) {
    const n = data.length, cw = w / n, k = Math.floor(n * clamp(upto)); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath();
    for (let i = 0; i < k; i++) { const px = x + i * cw + cw / 2, py = y + h * (1 - f(i)); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
    ctx.stroke();
  }
  const sma = (data, i, n) => { let s = 0, c = 0; for (let j = Math.max(0, i - n + 1); j <= i; j++) { s += data[j].c; c++; } return s / c; };
  function screen(ctx, t, o) {
    const x = 60, y = 240, w = 960, h = 980;
    ctx.save();
    G.rrect(ctx, x - 20, y - 20, w + 40, h + 40, 26, { fill: '#2A2F3C', lw: 7, seed: 900 });
    ctx.fillStyle = '#0B0E16'; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = '#141925'; ctx.fillRect(x, y, w, 70);
    G.text(ctx, o.sym || 'NQ · 1m', x + 24, y + 38, { size: 30, baseline: 'middle', fam: 'Bungee', weight: 400, color: '#9AA3B8' });
    if (o.title) G.text(ctx, o.title, x + w - 24, y + 38, { size: 28, align: 'right', baseline: 'middle', fam: 'Bungee', weight: 400, color: o.titleCol || GOLD });
    ctx.strokeStyle = 'rgba(255,255,255,0.05)'; ctx.lineWidth = 1;
    for (let gy = 1; gy < 10; gy++) { ctx.beginPath(); ctx.moveTo(x, y + 70 + gy * 95); ctx.lineTo(x + w, y + 70 + gy * 95); ctx.stroke(); }
    const ph = o.rsi || o.xmas ? 500 : 760, py = y + 100, data = o.data, upto = o.upto ?? 1;
    if (o.xmas) {
      const bb = (i, k) => sma(data, i, 12) + k * 0.12;
      line(ctx, data, x + 20, py, w - 40, ph, (i) => bb(i, 1), '#7F8CFF', 3, upto); line(ctx, data, x + 20, py, w - 40, ph, (i) => bb(i, -1), '#7F8CFF', 3, upto);
      line(ctx, data, x + 20, py, w - 40, ph, (i) => sma(data, i, 6), '#FFD04A', 4, upto); line(ctx, data, x + 20, py, w - 40, ph, (i) => sma(data, i, 20), '#FF7AD9', 4, upto);
      line(ctx, data, x + 20, py, w - 40, ph, (i) => sma(data, i, 3) + 0.05, '#4AD6FF', 3, upto);
    }
    candles(ctx, data, x + 20, py, w - 40, ph, upto);
    if (o.ict) {
      const k = o.ict;
      const boxes = [[0.25, 0.55, 0.45, 0.62, 'rgba(63,217,138,', 'ORDER BLOCK'], [0.48, 0.35, 0.62, 0.42, 'rgba(127,140,255,', 'FVG'], [0.66, 0.6, 0.8, 0.66, 'rgba(255,77,94,', 'FVG'], [0.8, 0.16, 0.98, 0.22, 'rgba(242,184,75,', 'LIQUIDITY']];
      boxes.forEach(([a, b, c, d, col, lab], j) => { if (k * 4 < j + 0.5) return; const bx = x + 20 + a * (w - 40), by = py + b * ph, bw = (c - a) * (w - 40), bh = (d - b) * ph; ctx.fillStyle = col + '0.25)'; ctx.fillRect(bx, by, bw, bh); ctx.strokeStyle = col + '0.9)'; ctx.lineWidth = 2; ctx.strokeRect(bx, by, bw, bh); G.text(ctx, lab, bx + 8, by - 14, { size: 24, fam: 'Bungee', weight: 400, color: '#E8E6F0' }); });
    }
    if (o.rsi || o.xmas) {
      const ry = py + ph + 40, rh = o.xmas ? 110 : 280;
      ctx.fillStyle = '#10141E'; ctx.fillRect(x, ry - 10, w, rh + 20);
      G.text(ctx, 'RSI (14)', x + 24, ry + 18, { size: 24, fam: 'Bungee', weight: 400, color: '#9AA3B8' });
      for (const [lv, c] of [[0.7, RED], [0.3, GRN]]) { ctx.setLineDash([8, 8]); ctx.strokeStyle = c; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, ry + rh * (1 - lv)); ctx.lineTo(x + w, ry + rh * (1 - lv)); ctx.stroke(); ctx.setLineDash([]); G.text(ctx, String(Math.round(lv * 100)), x + w - 50, ry + rh * (1 - lv) - 12, { size: 22, fam: 'Bungee', weight: 400, color: c }); }
      line(ctx, data, x + 20, ry, w - 40, rh, (i) => clamp(0.5 + (data[i].c - sma(data, i, 8)) * 3.2 + (o.rsiBias || 0) * (i / data.length), 0.04, 0.96), '#C9A8FF', 4, upto);
      if (o.xmas) for (let k = 0; k < 2; k++) { const yy = ry + rh + 25 + k * 120; ctx.fillStyle = '#10141E'; ctx.fillRect(x, yy, w, 105); G.text(ctx, k ? 'STOCH' : 'MACD', x + 24, yy + 24, { size: 22, fam: 'Bungee', weight: 400, color: '#9AA3B8' }); for (let i = 0; i < data.length; i++) { const v = Math.sin(i * 0.4 + k * 2) * 40; ctx.fillStyle = v > 0 ? GRN : RED; ctx.fillRect(x + 20 + i * (w - 40) / data.length, yy + 55 - Math.max(0, v), (w - 40) / data.length * 0.6, Math.abs(v)); } }
    }
    if (o.pnl !== undefined) {
      G.rrect(ctx, x + w - 420, y + h - 170, 400, 150, 18, { fill: '#141925', lw: 4, stroke: o.pnl >= 0 ? GRN : RED, seed: 901 });
      G.text(ctx, 'P&L TODAY', x + w - 220, y + h - 130, { size: 24, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#9AA3B8' });
      const v = o.pnl; G.text(ctx, (v >= 0 ? '+$' : '-$') + Math.abs(Math.round(v)).toLocaleString('en-US'), x + w - 220, y + h - 72, { size: 64, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: v >= 0 ? GRN : RED });
    }
    ctx.restore();
  }

  // ---------------- places ----------------
  function kitchen(ctx, t, o = {}) {
    ctx.fillStyle = '#1B2130'; ctx.fillRect(-300, -300, W + 600, H + 600);
    for (let x = -40; x < W + 40; x += 90) G.rrect(ctx, x, 120, 88, 1080, 2, { fill: x % 180 ? '#202838' : '#1D2534', lw: 2.5, seed: 100 + x, amp: 0.5 });
    G.rrect(ctx, 600, 300, 360, 440, 10, { fill: o.day ? '#6E8FB0' : '#0E1424', lw: 7, seed: 10 });
    const r = U.mulberry32(3);
    for (let i = 0; i < 60; i++) { const x = 610 + r() * 340, y0 = 310 + ((r() * 430 + t * 600 * (0.7 + r() * 0.6)) % 420); ctx.strokeStyle = 'rgba(150,180,230,0.45)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x - 4, y0 + 22); ctx.stroke(); }
    for (let k = 0; k < 9; k++) G.rrect(ctx, 620 + (k % 3) * 110, 560 + Math.floor(k / 3) * 50, 40, 26, 2, { fill: k % 4 ? '#F2C25B' : '#24304A', lw: 0, seed: 20 + k });
    G.line(ctx, [[780, 302], [780, 738]], { lw: 7, seed: 11 }); G.line(ctx, [[602, 520], [958, 520]], { lw: 7, seed: 12 });
    G.rrect(ctx, 40, 360, 260, 840, 18, { fill: '#2C3446', lw: 6, seed: 30 }); G.line(ctx, [[60, 640], [280, 640]], { lw: 5, seed: 31 }); G.rrect(ctx, 250, 420, 14, 120, 6, { fill: '#556078', lw: 3, seed: 32 });
    G.ellipse(ctx, 160, 250, 70, 70, { fill: '#E9E2D0', lw: 6, seed: 40 });
    G.text(ctx, o.clock || '3:47', 160, 256, { size: 44, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: INK });
    if (o.warm) { ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(540, 200, 50, 540, 300, 900); g.addColorStop(0, 'rgba(255,200,120,0.4)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  }
  function table(ctx, plates = false) {
    G.rrect(ctx, -40, 1060, W + 80, 60, 8, { fill: '#5A4232', lw: 6, seed: 50, hatch: { color: 'rgba(0,0,0,0.25)', gap: 10, angle: 0.1 } });
    G.rrect(ctx, -40, 1116, W + 80, H, 0, { fill: '#3E2E24', lw: 5, seed: 51 });
    if (plates) for (const px of [330, 720]) { G.ellipse(ctx, px, 1060, 120, 26, { fill: '#E9E2D0', lw: 5, seed: 52 + px }); G.ellipse(ctx, px, 1052, 70, 14, { fill: '#B5703C', lw: 0, seed: 53 + px }); }
  }
  function laptop(ctx, t, x, y, o = {}) {
    ctx.save(); ctx.translate(x, y);
    G.poly(ctx, [[-260, 0], [200, 0], [230, -18], [-230, -18]], { fill: '#3A3F4C', lw: 5, seed: 70, step: 30 });
    G.rrect(ctx, -250, -330, 450, 312, 14, { fill: '#0B0E16', lw: 6, seed: 71 });
    if (o.data) candles(ctx, o.data, -230, -300, 410, 170, o.upto ?? 1);
    if (o.big) G.text(ctx, o.big, -25, -60, { size: 52, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: o.bigCol || RED });
    if (o.sub) G.text(ctx, o.sub, -25, -104, { size: 28, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#9AA3B8' });
    ctx.restore();
    ctx.save(); ctx.globalCompositeOperation = 'screen';
    const g = ctx.createRadialGradient(x - 40, y - 180, 40, x - 100, y - 160, 700); g.addColorStop(0, o.glow || 'rgba(255,70,90,0.32)'); g.addColorStop(0.5, 'rgba(90,120,255,0.1)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
  }
  function hall(ctx, t, on) {
    ctx.fillStyle = '#12161F'; ctx.fillRect(-300, -300, W + 600, H + 600);
    G.rrect(ctx, 330, 280, 420, 940, 10, { fill: '#232A38', lw: 7, seed: 200 });
    G.ellipse(ctx, 700, 760, 18, 18, { fill: '#8A7A5A', lw: 4, seed: 201 });
    const k = clamp(on);
    if (k > 0) { ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = `rgba(255,205,120,${0.9 * k})`; ctx.fillRect(334, 1205, 412, 14); const g = ctx.createRadialGradient(540, 1225, 10, 540, 1225, 520); g.addColorStop(0, `rgba(255,190,110,${0.55 * k})`); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 900, W, 700); ctx.restore(); }
    G.rrect(ctx, -40, 1220, W + 80, H, 0, { fill: '#1A1E28', lw: 5, seed: 202 });
  }
  function warehouse(ctx, t) {
    ctx.fillStyle = '#1E1C1A'; ctx.fillRect(-300, -300, W + 600, H + 600);
    for (let k = 0; k < 2; k++) { const x = k ? 640 : -40; for (let lv = 0; lv < 4; lv++) { const y = 380 + lv * 220; G.rrect(ctx, x, y + 180, 480, 20, 3, { fill: '#2F6FB0', lw: 4, seed: 310 + lv + k * 9 }); for (let b = 0; b < 4; b++) G.rrect(ctx, x + 20 + b * 112, y + 70 + ((b + lv) % 2) * 30, 96, 110 - ((b + lv) % 2) * 30, 4, { fill: (b + lv + k) % 3 ? '#B98A5E' : '#A57A50', lw: 4, seed: 320 + lv * 7 + b + k * 50, hatch: { color: 'rgba(60,35,10,0.18)', gap: 12 } }); } G.rrect(ctx, x, 360, 22, 900, 3, { fill: '#E0832F', lw: 4, seed: 330 + k }); G.rrect(ctx, x + 458, 360, 22, 900, 3, { fill: '#E0832F', lw: 4, seed: 331 + k }); }
    for (let k = 0; k < 3; k++) { const x = 80 + k * 360; G.ellipse(ctx, x + 90, 200, 70, 18, { fill: '#F2D27A', lw: 4, seed: 300 + k }); ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(x + 90, 210, 10, x + 90, 600, 600); g.addColorStop(0, 'rgba(255,210,120,0.28)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(x - 300, 200, 780, 1100); ctx.restore(); }
    G.rrect(ctx, -40, 1230, W + 80, H, 0, { fill: '#3A3734', lw: 5, seed: 340 });
    G.line(ctx, [[0, 1330], [W, 1330]], { color: '#E0B82F', lw: 8, seed: 341 });
  }
  function forklift(ctx, x, y = FLOOR, s = 1, face = 1) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s * face, s);
    G.rrect(ctx, -170, -230, 260, 170, 14, { fill: '#E0B82F', lw: 6, seed: 360 });
    G.rrect(ctx, -140, -380, 150, 160, 8, { fill: 'rgba(160,200,230,0.25)', lw: 6, seed: 361 });
    G.rrect(ctx, 100, -460, 20, 420, 4, { fill: '#555', lw: 5, seed: 362 }); G.rrect(ctx, 100, -40, 150, 16, 3, { fill: '#555', lw: 4, seed: 363 });
    for (const wx of [-120, 40]) G.ellipse(ctx, wx, -30, 42, 42, { fill: '#2A2622', lw: 5, seed: 364 + wx });
    ctx.restore();
  }
  function street(ctx, t) {
    ctx.fillStyle = '#121626'; ctx.fillRect(-300, -300, W + 600, H + 600);
    for (let k = 0; k < 4; k++) G.rrect(ctx, -20 + k * 290, 260 - (k % 2) * 80, 270, 1000, 6, { fill: '#1C2236', lw: 4, seed: 400 + k });
    for (let i = 0; i < 24; i++) G.rrect(ctx, 20 + (i % 8) * 130, 340 + Math.floor(i / 8) * 160, 50, 70, 3, { fill: (i * 7) % 5 ? '#F2C25B' : '#2A3250', lw: 0, seed: 410 + i });
    G.rrect(ctx, 60, 760, 520, 110, 12, { fill: '#B23A48', lw: 5, seed: 430 }); G.text(ctx, 'BAR', 320, 820, { size: 60, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#FFE3A0' });
    G.rrect(ctx, -40, 1230, W + 80, H, 0, { fill: '#1A1E2C', lw: 5, seed: 440 });
  }
  function phone(ctx, x, y, s, draw) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    G.rrect(ctx, -230, -460, 460, 920, 56, { fill: '#15171D', lw: 7, seed: 500 });
    ctx.save(); ctx.beginPath(); ctx.roundRect(-205, -430, 410, 860, 40); ctx.clip(); draw(ctx); ctx.restore();
    G.rrect(ctx, -60, -446, 120, 18, 9, { fill: '#000', lw: 0, seed: 501 });
    ctx.restore();
  }
  function lambo(ctx, x, y, s = 1) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    G.poly(ctx, [[-260, 0], [-250, -60], [-120, -110], [60, -120], [200, -70], [270, -40], [270, 0]], { fill: '#F2B84B', lw: 6, seed: 510, step: 22 });
    G.poly(ctx, [[-90, -100], [40, -108], [130, -72], [-60, -68]], { fill: '#2A3550', lw: 4, seed: 511, step: 14 });
    for (const wx of [-160, 170]) { G.ellipse(ctx, wx, 0, 48, 48, { fill: '#1A1A1E', lw: 5, seed: 512 + wx }); G.ellipse(ctx, wx, 0, 22, 22, { fill: '#9A9AA0', lw: 3, seed: 513 + wx }); }
    ctx.restore();
  }
  function book(ctx, x, y, s = 1, rot = 0) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    G.rrect(ctx, -170, -240, 340, 480, 10, { fill: '#2D4A6E', lw: 7, seed: 520, hatch: { color: 'rgba(0,0,0,0.25)', gap: 6, angle: 0.4 } });
    G.rrect(ctx, -170, -240, 30, 480, 4, { fill: '#223A58', lw: 4, seed: 521 });
    G.text(ctx, 'TRADING', 15, -110, { size: 44, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#F0E6CC' });
    G.text(ctx, 'IN THE', 15, -60, { size: 32, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#F0E6CC' });
    G.text(ctx, 'ZONE', 15, -10, { size: 56, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#F2B84B' });
    for (let k = 0; k < 6; k++) G.line(ctx, [[-120 + k * 50, 160], [-100 + k * 50, 200]], { color: 'rgba(240,230,200,0.35)', lw: 4, seed: 522 + k });
    ctx.restore();
  }
  function notebook(ctx, x, y, s) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    G.rrect(ctx, -300, -400, 600, 800, 12, { fill: '#F4EEE2', lw: 7, seed: 530 });
    for (let k = 0; k < 13; k++) G.line(ctx, [[-260, -270 + k * 52], [260, -270 + k * 52]], { color: 'rgba(80,120,200,0.35)', lw: 2, seed: 531 + k });
    G.line(ctx, [[-200, -380], [-200, 380]], { color: 'rgba(220,60,60,0.5)', lw: 3, seed: 545 });
    G.text(ctx, 'DAY 1 / 30', 0, -320, { size: 52, align: 'center', baseline: 'middle', fam: 'Permanent Marker', weight: 400, color: INK });
    ctx.restore();
  }
  function newspaper(ctx, t, k) {
    ctx.fillStyle = '#14110E'; ctx.fillRect(-300, -300, W + 600, H + 600);
    ctx.save(); ctx.translate(520, 780); ctx.rotate(-0.04);
    G.rrect(ctx, -440, -560, 880, 1120, 6, { fill: '#E6D9B8', lw: 6, seed: 600, hatch: { color: 'rgba(120,90,40,0.12)', gap: 7, angle: 0.2 } });
    G.text(ctx, 'THE CHICAGO LEDGER', 0, -490, { size: 48, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#2A2218' });
    G.line(ctx, [[-400, -450], [400, -450]], { color: '#2A2218', lw: 5, seed: 601 });
    G.text(ctx, 'MARCH 1998', 0, -425, { size: 22, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#5A4A34' });
    G.rrect(ctx, -380, -390, 760, 520, 4, { fill: '#B8A888', lw: 5, seed: 602 });
    ctx.save(); ctx.beginPath(); ctx.rect(-380, -390, 760, 520); ctx.clip();
    for (let i = 0; i < 7; i++) Ch.person(ctx, { x: -330 + i * 110, y: 130, s: 0.62, pose: 'stand', style: { ...CAST.okaforYoung, skin: ['#E9C2A0', '#C98A62', '#F0C9A5'][i % 3], hair: '#3A2A20', robe: ['#6A5A48', '#4A4A58', '#7A6A50'][i % 3] }, eyes: 'normal', brows: 'up', mouth: 'open', gesture: i % 2 ? 'pointUp' : 'cheer', seed: 610 + i });
    Ch.person(ctx, { x: 0, y: 260, s: 0.9, pose: 'stand', style: CAST.okaforYoung, eyes: 'happy', brows: 'up', mouth: 'grin', gesture: 'thumbsUp', seed: 620 });
    ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(190,160,110,0.55)'; ctx.fillRect(-380, -390, 760, 520); ctx.restore();
    if (k > 0) {
      ctx.save(); ctx.globalAlpha = clamp(k * 2);
      G.text(ctx, 'FLOOR TRADER LOSES', 0, 210, { size: 58, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#2A2218' });
      G.text(ctx, '$2 MILLION', 0, 295, { size: 92, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#8A1E1E' });
      G.text(ctx, 'IN ONE AFTERNOON', 0, 375, { size: 58, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#2A2218' });
      ctx.restore();
    } else for (let k2 = 0; k2 < 6; k2++) G.line(ctx, [[-400, 200 + k2 * 30], [lerp(-100, 400, (k2 * 37) % 10 / 10), 200 + k2 * 30]], { color: 'rgba(42,34,24,0.4)', lw: 6, seed: 640 + k2 });
    for (let k2 = 0; k2 < 4; k2++) G.line(ctx, [[-400, 450 + k2 * 26], [400, 450 + k2 * 26]], { color: 'rgba(42,34,24,0.4)', lw: 5, seed: 630 + k2 });
    ctx.restore();
  }

  // ---------------- overlays ----------------
  function stamp(ctx, text, t, t0, { color = RED, y = UIY + 160, size = 120, rot = -0.06, fill = null, x = W / 2 - 50 } = {}) {
    if (t < t0) return;
    const k = ease.outBack(clamp((t - t0) / 0.18), 2.6);
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
    if (fill) { const w = text.length * size * 0.72 + 80; G.tornPaper(ctx, -w / 2, -size * 0.75, w, size * 1.5, { fill, seed: 700 + text.length, shadow: true }); }
    G.text(ctx, text, 0, 6, { size, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: fill ? CREAM : color, stroke: INK, strokeW: 14 });
    ctx.restore();
  }
  function label(ctx, text, t, t0, color = GOLD, y = UIY + 20) {
    if (t < t0) return;
    const k = ease.outBack(clamp((t - t0) / 0.25), 1.8);
    ctx.save(); ctx.translate(W / 2 - 50, y); ctx.scale(k, k);
    const w = Math.max(360, text.length * 30 + 80);
    G.tornPaper(ctx, -w / 2, -46, w, 92, { fill: '#15121C', seed: 710, shadow: true });
    G.text(ctx, text, 0, 4, { size: 42, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color });
    ctx.restore();
  }
  function counter(ctx, t, t0, lab, from, to, d = 1.4, color = RED) {
    const v = Math.round(lerp(from, to, ease.outCubic(clamp((t - t0) / d))));
    ctx.save(); ctx.translate(W / 2 - 50, UIY + 60);
    G.rrect(ctx, -280, -70, 560, 140, 24, { fill: '#15121C', lw: 6, seed: 720 });
    G.text(ctx, lab, 0, -32, { size: 28, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#9AA3B8' });
    G.text(ctx, '$' + v.toLocaleString('en-US'), 0, 26, { size: 64, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color });
    ctx.restore();
  }
  function card(ctx, x, y, n, days, failed, t, t0) {
    const k = ease.outBack(clamp((t - t0) / 0.3), 1.6); if (k <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate((n % 2 ? 1 : -1) * 0.05);
    G.rrect(ctx, -200, -130, 400, 260, 20, { fill: '#1C2230', lw: 6, seed: 730 + n });
    G.text(ctx, 'ACCOUNT #' + n, 0, -80, { size: 34, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#C9C2D6' });
    G.text(ctx, '$50,000', 0, -26, { size: 52, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#F4EEE2' });
    G.text(ctx, days, 0, 34, { size: 30, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#9AA3B8' });
    if (failed && t > t0 + 0.4) { ctx.save(); ctx.rotate(-0.18); G.rrect(ctx, -170, 50, 340, 70, 8, { fill: 'rgba(0,0,0,0)', lw: 7, stroke: RED, seed: 735 + n }); G.text(ctx, 'FAILED', 0, 87, { size: 46, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: RED }); ctx.restore(); }
    ctx.restore();
  }
  function quote(ctx, text, t, t0, who = '') {
    const k = clamp((t - t0) / 0.3); if (k <= 0) return;
    ctx.save(); ctx.globalAlpha = k; ctx.translate(W / 2 - 50, UIY + 110 + (1 - k) * 20);
    G.rrect(ctx, -410, -90, 820, 180, 30, { fill: '#F4EEE2', lw: 6, seed: 740 });
    G.poly(ctx, [[-60, 88], [20, 88], [-80, 160]], { fill: '#F4EEE2', lw: 0, seed: 741, step: 10 });
    G.text(ctx, text, 0, -8, { size: 50, align: 'center', baseline: 'middle', fam: 'Permanent Marker', weight: 400, color: INK, maxW: 760 });
    if (who) G.text(ctx, who, 0, 56, { size: 26, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#7A6A6A' });
    ctx.restore();
  }
  function dim(ctx, a, col = '6,6,14') { if (a > 0) { ctx.fillStyle = `rgba(${col},${a})`; ctx.fillRect(-300, -300, W + 600, H + 600); } }
  const black = (ctx, c = '#0E1118') => { ctx.fillStyle = c; ctx.fillRect(-300, -300, W + 600, H + 600); };

  // ---------------- data (seeded) ----------------
  const D_FAIL = series(9, 40, (u) => (u > 0.55 ? -0.04 : 0.004), 0.12, 0.5);
  const D_RSI = series(21, 46, () => -0.018, 0.1, 0.9);
  const D_XMAS = series(33, 50, 0, 0.12, 0.5);
  const D_ICT = series(44, 48, (u) => Math.sin(u * 9) * 0.02, 0.14, 0.5);
  const D_DAY1 = series(55, 40, 0.012, 0.09, 0.3);
  const D_DAY2 = series(66, 44, () => -0.012, 0.13, 0.75);

  // ---------------- the shots, one per line, in order ----------------
  const C = (k) => (s) => ({ zoom: lerp(k[0], k[1], ease.inOutQuad(s.u)), x: k[2] || 0, y: k[3] || 0 });
  const SEQ = [];
  const add = (draw, o = {}) => SEQ.push({ draw, in: o.in || 'cut', cam: o.cam || C([1.0, 1.05]) });
  const desk = (ctx, t, mood, gesture, lap, clock) => { kitchen(ctx, t, { clock }); P(ctx, 'leo', 380, 1130, { s: 1.5, pose: 'sit', mood, gesture, look: 0.6, lookY: 0.3 }); table(ctx); laptop(ctx, t, 760, 1060, lap); };
  const shake = (amp, i, dt, n = 4) => (s) => Shots.shake(amp, s.t0 + dt, n)(s);

  // 0-4 cold open
  add((ctx, t) => { kitchen(ctx, t); table(ctx); laptop(ctx, t, 760, 1060, { data: D_FAIL }); }, { cam: C([2.2, 1.9, -360, -620]) });
  add((ctx, t, s) => { desk(ctx, t, 'sad', null, { data: D_FAIL, sub: 'ACCOUNT #4', big: '-$1,000' }); stamp(ctx, 'FAILED', t, s.t0 + 0.5, { fill: RED, y: 470 }); });
  add((ctx, t, s) => { screen(ctx, t, { data: D_FAIL, upto: lerp(0.5, 1, clamp(s.dt / 2)), title: 'ACCOUNT #4', titleCol: RED, pnl: lerp(-300, -1000, ease.inQuad(clamp(s.dt / 2.2))) }); }, { cam: C([1.0, 1.08]) });
  add((ctx, t, s) => { hall(ctx, t, (s.dt - 0.8) / 0.4); }, { in: 'fade' });
  add((ctx, t) => { kitchen(ctx, t); P(ctx, 'leo', 420, 1130, { s: 1.7, pose: 'sit', mood: 'tired', look: -0.8 }); table(ctx); laptop(ctx, t, 860, 1060, { data: D_FAIL }); }, { cam: C([1.25, 1.35, -120, 150]) });
  // 5-10 who he is
  add((ctx, t, s) => { kitchen(ctx, t); P(ctx, 'leo', 540, 1130, { s: 1.6, pose: 'sit', mood: 'neutral' }); table(ctx); label(ctx, 'LEO, 22', t, s.t0 + 0.4, CREAM); }, { in: 'fade', cam: C([1.1, 1.18, 0, 100]) });
  add((ctx, t, s) => { warehouse(ctx, t); const lift = Math.sin(clamp(s.dt / 1.6) * Math.PI); P(ctx, 'leoWork', 420, FLOOR, { s: 1.4, mood: 'tired', gesture: 'cheer' }); G.rrect(ctx, 320, 430 - lift * 40, 200, 160, 6, { fill: '#B98A5E', lw: 5, seed: 800, hatch: { color: 'rgba(60,35,10,0.2)', gap: 12 } }); label(ctx, '$14 / HOUR', t, s.t0 + 2.4, GOLD); });
  add((ctx, t) => { kitchen(ctx, t, { clock: '2:10' }); P(ctx, 'leo', 540, 1130, { s: 1.5, pose: 'sit', mood: 'neutral', gesture: 'phone', lookY: 0.6 }); table(ctx); }, { in: { type: 'dip', dur: 0.6, color: '#000' }, cam: C([1.2, 1.4, 0, 180]) });
  add((ctx, t, s) => { black(ctx, '#0A0B10'); phone(ctx, 490, 820, 1.25, (c) => { c.fillStyle = '#86B6E0'; c.fillRect(-210, -440, 420, 880); c.fillStyle = '#C9B48A'; c.fillRect(-210, 140, 420, 300); lambo(c, 10, 240, 0.72); P(c, 'guru', -80, 170, { s: 0.75, mood: 'laugh', gesture: 'thumbsUp' }); if (s.dt > 2.6) { const k = ease.outBack(clamp((s.dt - 2.6) / 0.3), 2); c.save(); c.translate(0, -260); c.scale(k, k); G.rrect(c, -180, -60, 360, 120, 16, { fill: '#0B0E16', lw: 5, seed: 810 }); G.text(c, '+$10,000', 0, 4, { size: 56, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: GRN }); c.restore(); } }); });
  add((ctx, t) => { black(ctx, '#0A0B10'); phone(ctx, 490, 820, 1.25, (c) => { c.fillStyle = '#86B6E0'; c.fillRect(-210, -440, 420, 880); c.fillStyle = '#C9B48A'; c.fillRect(-210, 140, 420, 300); lambo(c, 60, 260, 0.6); P(c, 'guru', -40, 330, { s: 1.0, mood: 'smirk', gesture: 'point' }); G.text(c, 'ANYONE CAN', 0, -330, { size: 44, align: 'center', fam: 'Bungee', weight: 400, color: '#FFF', stroke: INK, strokeW: 8 }); G.text(c, 'DO IT!', 0, -270, { size: 52, align: 'center', fam: 'Bungee', weight: 400, color: GOLD, stroke: INK, strokeW: 8 }); }); }, { cam: C([1.0, 1.1, 0, -50]) });
  add((ctx, t) => { kitchen(ctx, t, { clock: '2:15' }); P(ctx, 'leo', 540, 1130, { s: 1.7, pose: 'sit', mood: 'happy', gesture: 'phone', lookY: 0.5 }); table(ctx); ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(540, 760, 20, 540, 760, 500); g.addColorStop(0, 'rgba(120,180,255,0.35)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }, { cam: C([1.35, 1.5, 0, 250]) });
  // 11-19 the wrong studies
  add((ctx, t, s) => { desk(ctx, t, 'neutral', 'typing', { data: D_XMAS, glow: 'rgba(90,160,255,0.3)' }, '4:20'); label(ctx, 'EVERY NIGHT', t, s.t0 + 0.4, CREAM); }, { in: 'fade' });
  add((ctx, t, s) => { screen(ctx, t, { data: D_RSI, upto: 0.55, rsi: true, title: 'RSI STRATEGY', titleCol: '#C9A8FF' }); stamp(ctx, 'BUY < 30', t, s.t0 + 1.4, { color: GRN, y: 520, size: 80, rot: 0 }); stamp(ctx, 'SELL > 70', t, s.t0 + 2.8, { color: RED, y: 620, size: 80, rot: 0 }); });
  add((ctx, t, s) => { screen(ctx, t, { data: D_RSI, upto: lerp(0.55, 0.8, clamp(s.dt / 2)), rsi: true, rsiBias: -0.4, title: 'BOUGHT @ RSI 28', titleCol: GRN, pnl: lerp(0, -180, clamp(s.dt / 2)) }); });
  add((ctx, t, s) => { screen(ctx, t, { data: D_RSI, upto: lerp(0.8, 1, clamp(s.dt / 2.5)), rsi: true, rsiBias: -0.6, title: 'RSI 12 ...', titleCol: RED, pnl: lerp(-180, -640, clamp(s.dt / 2.5)) }); }, { cam: C([1.0, 1.1, 0, 200]) });
  add((ctx, t, s) => { screen(ctx, t, { data: D_XMAS, xmas: true, title: '+5 INDICATORS', titleCol: GOLD }); ['MACD', 'BOLLINGER', 'STOCHASTIC', 'MA 9', 'MA 21'].forEach((w, i) => stamp(ctx, w, t, s.t0 + 0.6 + i * 0.6, { color: ['#FF7AD9', '#7F8CFF', '#4AD6FF', '#FFD04A', '#FF7AD9'][i], y: 380 + i * 80, size: 48, rot: 0, x: 300 + (i % 2) * 360 })); });
  add((ctx, t, s) => { screen(ctx, t, { data: D_XMAS, xmas: true, title: '???', titleCol: RED }); stamp(ctx, 'CHRISTMAS TREE', t, s.t0 + 0.8, { fill: '#2E8B57', y: 640, size: 70 }); }, { cam: C([1.0, 1.15]) });
  add((ctx, t, s) => { screen(ctx, t, { data: D_ICT, ict: clamp((s.dt - 0.5) / 4), title: 'ICT CONCEPTS', titleCol: '#7F8CFF' }); });
  add((ctx, t, s) => { desk(ctx, t, 'happy', 'think', { data: D_ICT, glow: 'rgba(127,140,255,0.32)' }, '5:02'); ['FVG', 'OB', 'BSL', 'MSS'].forEach((w, i) => { if (s.dt > 0.3 + i * 0.4) G.text(ctx, w, 160 + i * 190, 520 - (i % 2) * 70, { size: 54, fam: 'Bungee', weight: 400, color: '#C9B8F0', stroke: INK, strokeW: 8 }); }); });
  add((ctx, t, s) => { screen(ctx, t, { data: D_ICT, ict: 1, title: 'STOPPED OUT', titleCol: RED, pnl: -340 }); ['FAKE-OUT', 'MANIPULATION', 'STOP HUNT'].forEach((w, i) => stamp(ctx, w, t, s.t0 + 1.4 + i * 0.7, { color: GOLD, y: 520 + i * 120, size: 64, rot: (i - 1) * 0.06 })); });
  // 20-34 the challenges
  add((ctx, t, s) => { black(ctx); card(ctx, 490, 760, 1, 'PROP CHALLENGE', false, t, s.t0 + 0.3); stamp(ctx, 'PURCHASED', t, s.t0 + 2.4, { color: GRN, y: 1060, size: 80, rot: 0.04 }); }, { in: 'fade', cam: C([1.0, 1.1]) });
  add((ctx, t, s) => { black(ctx); counter(ctx, t, s.t0 + 0.2, 'MY PAYCHECK', 1120, 970, 1.2, CREAM); card(ctx, 490, 900, 1, 'PROP CHALLENGE', false, t, s.t0 - 1); });
  add((ctx, t, s) => { screen(ctx, t, { data: D_DAY1, upto: lerp(0.3, 1, clamp(s.dt / 2.4)), title: 'DAY 1', titleCol: GRN, pnl: lerp(0, 800, ease.outCubic(clamp(s.dt / 2.4))) }); });
  add((ctx, t, s) => { desk(ctx, t, 'laugh', 'cheer', { data: D_DAY1, big: '+$800', bigCol: GRN, glow: 'rgba(63,217,138,0.3)' }, '11:30'); stamp(ctx, 'GENIUS?', t, s.t0 + 1.2, { color: GOLD, y: 420, size: 100 }); });
  add((ctx, t) => { screen(ctx, t, { data: D_DAY2, upto: 0.3, title: 'DAY 2', titleCol: '#9AA3B8', pnl: -200 }); }, { in: 'whip' });
  add((ctx, t) => { desk(ctx, t, 'angry', 'typing', { data: D_DAY2, upto: 0.3, big: '-$200' }, '9:41'); }, { cam: C([1.2, 1.35, -100, 120]) });
  add((ctx, t, s) => { screen(ctx, t, { data: D_DAY2, upto: lerp(0.3, 0.55, clamp(s.dt / 2)), title: 'SIZE x2', titleCol: GOLD, pnl: lerp(-200, -620, clamp(s.dt / 2)) }); });
  add((ctx, t, s) => { screen(ctx, t, { data: D_DAY2, upto: lerp(0.55, 0.75, clamp(s.dt / 1.2)), title: 'SIZE x3', titleCol: RED, pnl: lerp(-620, -1100, clamp(s.dt / 1.4)) }); }, { cam: Shots.combine(C([1.05, 1.15]), shake(10, 0, 0.4, 6)) });
  add((ctx, t, s) => { screen(ctx, t, { data: D_DAY2, upto: lerp(0.75, 1, clamp(s.dt / 1.5)), title: 'DAILY LIMIT', titleCol: RED, pnl: lerp(-1100, -1250, clamp(s.dt / 1.5)) }); stamp(ctx, 'DAILY LOSS LIMIT HIT', t, s.t0 + 1.6, { fill: RED, y: 700, size: 58 }); }, { cam: Shots.combine(C([1.0, 1.04]), shake(16, 0, 1.6, 4)) });
  add((ctx, t, s) => { black(ctx); card(ctx, 490, 760, 1, 'LASTED: 2 DAYS', true, t, s.t0); }, { in: 'flash' });
  add((ctx, t) => { desk(ctx, t, 'stern', 'typing', { sub: 'BUY NEW', big: 'ACCOUNT #2', bigCol: GOLD, glow: 'rgba(242,184,75,0.3)' }, '11:58'); }, { cam: C([1.1, 1.2, 0, 100]) });
  add((ctx, t, s) => { black(ctx); card(ctx, 490, 520, 1, 'LASTED: 2 DAYS', true, t, s.t0 - 2); card(ctx, 490, 860, 2, 'LASTED: 4 DAYS', true, t, s.t0 + 0.3); });
  add((ctx, t, s) => { black(ctx); card(ctx, 470, 470, 1, 'LASTED: 2 DAYS', true, t, s.t0 - 2); card(ctx, 510, 760, 2, 'LASTED: 4 DAYS', true, t, s.t0 - 2); card(ctx, 470, 1050, 3, 'LASTED: 2 DAYS', true, t, s.t0 + 0.2); }, { cam: C([1.0, 0.92]) });
  add((ctx, t) => { desk(ctx, t, 'sad', 'facepalm', { data: D_FAIL, sub: 'ACCOUNT #4', big: '-$1,000' }); }, { cam: C([1.1, 1.25, 0, 100]) });
  add((ctx, t, s) => { black(ctx); for (let k = 1; k <= 4; k++) card(ctx, 280 + ((k - 1) % 2) * 420, 820 + Math.floor((k - 1) / 2) * 300, k, '', true, t, s.t0 - 2); counter(ctx, t, s.t0 + 0.2, 'TOTAL SPENT', 0, 1200, 1.6, RED); stamp(ctx, '= 2 MONTHS RENT', t, s.t0 + 2.4, { color: GOLD, y: 530, size: 60, rot: 0 }); });
  // 35-39 nobody believed
  add((ctx, t, s) => { street(ctx, t); P(ctx, 'marco', 360, FLOOR, { s: 1.4, mood: 'laugh', gesture: 'point' }); P(ctx, 'leo', 760, FLOOR, { s: 1.35, face: -1, mood: 'sad' }); quote(ctx, '"Casino with charts, bro."', t, s.t0 + 1.6, 'MARCO'); }, { in: 'fade' });
  add((ctx, t, s) => { warehouse(ctx, t); P(ctx, 'dave', 340, FLOOR, { s: 1.45, mood: 'stern', gesture: 'shrug' }); P(ctx, 'leoWork', 760, FLOOR, { s: 1.35, face: -1, mood: 'sad' }); quote(ctx, '"Lost his house."', t, s.t0 + 2.4, 'DAVE'); });
  add((ctx, t) => { kitchen(ctx, t, { clock: '7:30', warm: true }); P(ctx, 'mom', 300, 1130, { s: 1.5, pose: 'sit', mood: 'sad', look: 1 }); P(ctx, 'leo', 760, 1130, { s: 1.5, pose: 'sit', face: -1, mood: 'tired', lookY: 0.6 }); table(ctx, true); }, { in: 'fade' });
  add((ctx, t) => { black(ctx, '#0C0E14'); P(ctx, 'marco', 200, 1180, { s: 1.0, mood: 'smirk' }); P(ctx, 'dave', 420, 1180, { s: 1.0, mood: 'stern', cross: true }); P(ctx, 'mom', 640, 1180, { s: 1.0, mood: 'sad' }); P(ctx, 'leo', 880, 1180, { s: 0.85, mood: 'sad', face: -1 }); }, { cam: C([1.0, 1.08]) });
  add((ctx, t) => { kitchen(ctx, t, { clock: '4:59' }); P(ctx, 'leo', 540, 1130, { s: 1.9, pose: 'sit', mood: 'tired', lookY: 0.6 }); table(ctx); dim(ctx, 0.25); }, { cam: C([1.3, 1.45, 0, 260]) });
  // 40-59 the mentor
  const breakBox = (ctx) => G.rrect(ctx, 380, 1000, 300, 240, 6, { fill: '#B98A5E', lw: 5, seed: 850 });
  add((ctx, t) => { warehouse(ctx, t); breakBox(ctx); P(ctx, 'leoWork', 530, 1010, { s: 1.4, pose: 'sit', mood: 'neutral', gesture: 'phone', lookY: 0.6 }); }, { in: { type: 'dip', dur: 0.6, color: '#000' } });
  add((ctx, t, s) => { warehouse(ctx, t); breakBox(ctx); const turn = s.dt > 1.4; P(ctx, 'leoWork', 530, 1010, { s: 1.4, pose: 'sit', mood: turn ? 'shock' : 'neutral', gesture: 'phone', lookY: turn ? 0 : 0.6, look: turn ? 1 : 0 }); P(ctx, 'okafor', 940, FLOOR, { s: 1.5, face: -1, mood: 'stern' }); quote(ctx, '"Don\'t."', t, s.t0 + 1.5, ''); }, { cam: C([1.1, 1.18, 120, 100]) });
  add((ctx, t, s) => { warehouse(ctx, t); forklift(ctx, 840, FLOOR, 1.1, -1); P(ctx, 'okafor', 400, FLOOR, { s: 1.6, mood: 'stern' }); label(ctx, 'OKAFOR, 60', t, s.t0 + 1.0, CREAM); });
  add((ctx, t, s) => { black(ctx, '#0A0B10'); phone(ctx, 520, 820, 1.3, (c) => { c.fillStyle = '#0B0E16'; c.fillRect(-210, -440, 420, 880); candles(c, D_XMAS, -190, -300, 380, 380); line(c, D_XMAS, -190, -300, 380, 380, (i) => sma(D_XMAS, i, 12) + 0.12, '#7F8CFF', 2); line(c, D_XMAS, -190, -300, 380, 380, (i) => sma(D_XMAS, i, 5), '#FFD04A', 3); line(c, D_XMAS, -190, -300, 380, 380, (i) => sma(D_XMAS, i, 20), '#FF7AD9', 3); for (let k = 0; k < 4; k++) { c.fillStyle = ['#C9A8FF', '#4AD6FF', '#3FD98A', '#FF4D5E'][k]; c.fillRect(-190, 120 + k * 70, 380, 50); } }); stamp(ctx, '12 INDICATORS', t, s.t0 + 1.5, { color: GOLD, y: 300, size: 70, rot: 0 }); });
  add((ctx, t) => { warehouse(ctx, t); P(ctx, 'okafor', 540, FLOOR + 200, { s: 2.3, mood: 'stern' }); }, { cam: C([1.0, 1.1, 0, 80]) });
  add((ctx, t, s) => { warehouse(ctx, t); P(ctx, 'leoWork', 320, FLOOR, { s: 1.4, mood: 'happy', gesture: 'point' }); P(ctx, 'okafor', 780, FLOOR, { s: 1.5, face: -1, mood: 'neutral', cross: true }); ['RSI', 'OB', 'FVG'].forEach((w, i) => { if (s.dt > 0.6 + i * 0.6) G.text(ctx, w, 200 + i * 170, 560 - i * 50, { size: 58, fam: 'Bungee', weight: 400, color: '#C9B8F0', stroke: INK, strokeW: 8 }); }); });
  add((ctx, t, s) => { warehouse(ctx, t); P(ctx, 'okafor', 540, FLOOR + 120, { s: 2.0, mood: s.dt > 0.6 ? 'laugh' : 'smirk' }); });
  add((ctx, t, s) => { warehouse(ctx, t); P(ctx, 'okafor', 380, FLOOR, { s: 1.6, mood: 'neutral', gesture: 'point' }); for (let k = 0; k < 3; k++) { const kk = clamp((s.dt - 1.6 - k * 0.3) / 0.3); if (kk <= 0) continue; ctx.save(); ctx.translate(760 + k * 30, 640 + k * 100); ctx.rotate(0.15 - k * 0.12); ctx.scale(kk, kk); G.rrect(ctx, -140, -60, 280, 120, 10, { fill: '#F2C25B', lw: 5, seed: 860 + k }); G.text(ctx, ['RSI', 'ICT', 'MACD'][k], 0, 4, { size: 44, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: INK }); ctx.restore(); } label(ctx, 'LOTTERY TICKETS', t, s.t0 + 2.4, GOLD); });
  const leoClose = (ctx, t, s, q, ans, at, mood = 'sad') => { warehouse(ctx, t); P(ctx, 'leoWork', 540, FLOOR + 160, { s: 2.0, mood: s.dt > at ? mood : 'neutral', sweat: s.dt > at ? 0.6 : 0 }); quote(ctx, q, t, s.t0 + 0.1, 'OKAFOR'); stamp(ctx, ans, t, s.t0 + at, { color: RED, y: 650, size: ans.length < 4 ? 150 : 90 }); };
  add((ctx, t, s) => leoClose(ctx, t, s, 'Where\'s your STOP LOSS?', 'NONE', 1.6));
  add((ctx, t, s) => leoClose(ctx, t, s, 'MAX LOSS for the day?', 'NONE', 1.7));
  add((ctx, t, s) => leoClose(ctx, t, s, 'Trades on DAY 2?', '14', 2.6));
  add((ctx, t, s) => { warehouse(ctx, t); P(ctx, 'okafor', 540, FLOOR + 160, { s: 2.1, mood: 'stern' }); quote(ctx, '"You handed it over."', t, s.t0 + 2.2, 'OKAFOR'); }, { cam: C([1.0, 1.08, 0, 60]) });
  add((ctx, t, s) => { warehouse(ctx, t); G.rrect(ctx, 260, 980, 560, 260, 6, { fill: '#B98A5E', lw: 5, seed: 870 }); const k = ease.outBounce(clamp((s.dt - 0.6) / 0.5)); book(ctx, 540, lerp(300, 860, k), 0.8, -0.2 + k * 0.1); }, { in: { type: 'dip', dur: 0.6, color: '#000' } });
  add((ctx, t, s) => { black(ctx, '#E9DFC8'); for (let k = 0; k < 16; k++) { G.line(ctx, [[120, 320 + k * 60], [960, 320 + k * 60]], { color: 'rgba(40,40,40,0.35)', lw: 6, seed: 880 + k }); if (k % 3 !== 1 && s.dt > k * 0.12) G.line(ctx, [[140, 336 + k * 60], [lerp(140, 900 - (k % 4) * 90, clamp((s.dt - k * 0.12) / 0.3)), 336 + k * 60]], { color: '#2D4A9E', lw: 4, seed: 890 + k }); } }, { cam: C([1.0, 1.1]) });
  add((ctx, t, s) => { warehouse(ctx, t); P(ctx, 'okafor', 380, FLOOR, { s: 1.6, mood: 'neutral', gesture: 'pointUp' }); quote(ctx, 'Be SMALL when you\'re wrong.', t, s.t0 + 2.6, 'RULE #1'); });
  add((ctx, t) => { warehouse(ctx, t); P(ctx, 'okafor', 330, FLOOR, { s: 1.5, mood: 'neutral' }); P(ctx, 'leoWork', 760, FLOOR, { s: 1.4, face: -1, mood: 'neutral' }); });
  add((ctx, t, s) => { black(ctx, '#1E1C1A'); notebook(ctx, 520, 860, 1.05); ['30 DAYS', 'NO REAL MONEY', 'ONE STRATEGY', 'EVERY TRADE'].forEach((w, i) => { if (s.dt > 0.4 + i * 1.0) G.text(ctx, '- ' + w, 270, 700 + i * 90, { size: 46, fam: 'Permanent Marker', weight: 400, color: INK }); }); }, { cam: C([1.0, 1.06]) });
  add((ctx, t) => { warehouse(ctx, t); P(ctx, 'okafor', 540, FLOOR + 160, { s: 2.1, mood: 'stern', gesture: 'point' }); }, { cam: C([1.1, 1.2, 0, 120]) });
  add((ctx, t) => { warehouse(ctx, t); P(ctx, 'leoWork', 540, FLOOR + 160, { s: 2.0, mood: 'neutral', look: 1 }); });
  add((ctx, t, s) => { warehouse(ctx, t); const k = clamp(s.dt / 2.2); forklift(ctx, lerp(560, 1360, ease.inQuad(k)), FLOOR, 1.2, 1); P(ctx, 'leoWork', 200, FLOOR, { s: 1.3, mood: 'neutral', look: 1 }); });
  // 60-65 the cliffhanger
  add((ctx, t) => { desk(ctx, t, 'neutral', 'typing', { sub: 'SEARCH', big: 'OKAFOR', bigCol: CREAM, glow: 'rgba(200,200,255,0.3)' }, '1:12'); }, { in: { type: 'dip', dur: 0.8, color: '#000' } });
  add((ctx, t, s) => { black(ctx, '#0B0E16'); G.rrect(ctx, 80, 300, 900, 90, 45, { fill: '#1C2230', lw: 5, seed: 900 }); const q = 'michael okafor chicago 1998'; G.text(ctx, q.slice(0, Math.floor(s.dt * 14)), 130, 348, { size: 40, baseline: 'middle', fam: 'Inter', weight: 600, color: CREAM }); if (s.dt > 2.2) for (let k = 0; k < 3; k++) { G.rrect(ctx, 80, 460 + k * 200, 900, 170, 14, { fill: '#141925', lw: 4, seed: 901 + k }); G.text(ctx, ['Chicago Ledger archive · 1998', 'Pit traders of the 90s', 'Mercantile floor stories'][k], 120, 520 + k * 200, { size: 36, fam: 'Inter', weight: 700, color: '#8AB4FF' }); } });
  add((ctx, t) => { newspaper(ctx, t, 0); }, { in: 'fade', cam: C([1.6, 1.3, 0, -150]) });
  add((ctx, t) => { newspaper(ctx, t, 0); }, { cam: C([1.1, 1.0, 0, 120]) });
  add((ctx, t, s) => { newspaper(ctx, t, (s.dt - 0.2) / 0.4); }, { in: 'flash', cam: Shots.combine(C([1.0, 1.06, 0, 160]), shake(14, 0, 0.2, 4)) });
  add((ctx, t) => { kitchen(ctx, t, { clock: '1:40' }); P(ctx, 'leo', 380, 1130, { s: 1.5, pose: 'sit', mood: 'neutral', look: -0.6 }); table(ctx); book(ctx, 760, 990, 0.32, -0.1); notebook(ctx, 600, 1050, 0.22); dim(ctx, 0.15); }, { in: 'fade', cam: C([1.0, 1.08, 0, 80]) });

  const SH = S.SHOTS.filter((x) => !x.end).map((x) => ({ ...SEQ[x.i], at: x.t }));
  SH.push({ at: S.END, in: 'fade', cam: null, draw: (ctx, t, s) => {
    black(ctx);
    const k = ease.outBack(clamp(s.dt / 0.4), 2);
    ctx.save(); ctx.translate(490, 520); ctx.scale(k, k);
    G.text(ctx, 'NOBODY', 0, -80, { size: 120, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: CREAM, stroke: INK, strokeW: 12 });
    G.text(ctx, 'BELIEVED ME', 0, 50, { size: 96, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: RED, stroke: INK, strokeW: 12 });
    ctx.restore();
    if (s.dt > 0.6) { G.text(ctx, 'EPISODE 1 · FOLLOW FOR EP. 2', 490, 720, { size: 40, align: 'center', fam: 'Bungee', weight: 400, color: GOLD }); G.rrect(ctx, 150, 880, 680, 330, 28, { fill: '#15121C', lw: 6, stroke: GOLD, seed: 990 }); G.text(ctx, 'WANT TO TRY A CHALLENGE?', 490, 935, { size: 34, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: CREAM }); G.text(ctx, 'TOPSTEP CODE', 490, 995, { size: 36, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#9AA3B8' }); G.text(ctx, 'SIIMKE', 490, 1075, { size: 104, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: GOLD, stroke: INK, strokeW: 10 }); G.text(ctx, '50% off your first account · referral code', 490, 1160, { size: 28, align: 'center', baseline: 'middle', fam: 'Inter', weight: 600, color: '#C9C2D6' }); G.text(ctx, 'Fictional story. Not financial advice.', 490, 1460, { size: 34, align: 'center', fam: 'Inter', weight: 600, color: '#9AA3B8' }); G.text(ctx, 'Trading involves substantial risk of loss.', 490, 1505, { size: 34, align: 'center', fam: 'Inter', weight: 600, color: '#9AA3B8' }); }
  } });
  if (SEQ.length !== 66) console.warn('shot count mismatch', SEQ.length);

  const film = Shots.film(SH);
  const subs = S.SUBS.map((l) => ({ ...l }));
  Studio.film({
    post: { vignette: 0.45, grain: 0.06, paper: 0.25 },
    fadeOut: 0.6,
    draw(ctx, t) { G.t = t; film(ctx, t); if (t < S.END) Subs.draw(ctx, t, subs, { style: 'pop', size: 60, y: CAPY, maxW: 860, highlight: GOLD }); },
  });
})();
