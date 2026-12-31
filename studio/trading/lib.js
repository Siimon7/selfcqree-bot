// NOBODY BELIEVED ME: shared drawing library (cast, places, charts, overlays). Episodes use globalThis.NBM.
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
    clerk: { outfit: 'suit', robe: '#D8B23A', trim: '#2A2218', shirt: '#F4EEE2', skin: '#E9C2A0', hair: '#6A4A2A', hairStyle: 'short' },
    rival: { outfit: 'suit', robe: '#2E3440', trim: '#C9A84A', shirt: '#F4EEE2', skin: '#E9C2A0', hair: '#B8B8C0', hairStyle: 'short' },
    rivalYoung: { outfit: 'suit', robe: '#2E3440', trim: '#C9A84A', shirt: '#F4EEE2', skin: '#E9C2A0', hair: '#4A3A2A', hairStyle: 'short' },
    manager: { outfit: 'shirt', shirt: '#5A6E8A', collar: '#F4EEE2', bottoms: 'pants', shorts: '#2B2F3A', skin: '#C98E6A', hair: '#5A4A3A', hairStyle: 'short', glasses: 'square', build: 'broad' },
    newKid: { outfit: 'hoodie', shirt: '#5E6B3A', bottoms: 'pants', shorts: '#2B2F3A', skin: '#C98A62', hair: '#1C1715', hairStyle: 'short', shoes: '#22242C', build: 'slim' },
    okaforYoung: { outfit: 'suit', robe: '#5A4A3A', trim: '#E8DCC0', shirt: '#F4EEE2', skin: '#6E4A33', hair: '#1C1715', hairStyle: 'short' },
  };
  globalThis.CAST = CAST;
  const MOOD = {
    neutral: { eyes: 'normal', brows: 'neutral', mouth: 'flat' }, happy: { eyes: 'happy', brows: 'up', mouth: 'smile' },
    laugh: { eyes: 'happy', brows: 'up', mouth: 'grin' }, shock: { eyes: 'wide', brows: 'up', mouth: 'o' },
    sad: { eyes: 'normal', brows: 'worried', mouth: 'wavy' }, angry: { eyes: 'normal', brows: 'determined', mouth: 'flat' },
    smirk: { eyes: 'normal', brows: 'neutral', mouth: 'smirk' }, tired: { eyes: 'worried', brows: 'worried', mouth: 'flat' },
    stern: { eyes: 'normal', brows: 'determined', mouth: 'flat' }, sleep: { eyes: 'sleep', brows: 'neutral', mouth: 'sleep' },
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
      const v = o.pnl, ps = (v >= 0 ? '+$' : '-$') + Math.abs(Math.round(v)).toLocaleString('en-US'); G.text(ctx, ps, x + w - 220, y + h - 72, { size: Math.min(64, Math.floor(560 / ps.length)), align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: v >= 0 ? GRN : RED });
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
  function notebook(ctx, x, y, s, title = 'DAY 1 / 30') {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    G.rrect(ctx, -300, -400, 600, 800, 12, { fill: '#F4EEE2', lw: 7, seed: 530 });
    for (let k = 0; k < 13; k++) G.line(ctx, [[-260, -270 + k * 52], [260, -270 + k * 52]], { color: 'rgba(80,120,200,0.35)', lw: 2, seed: 531 + k });
    G.line(ctx, [[-200, -380], [-200, 380]], { color: 'rgba(220,60,60,0.5)', lw: 3, seed: 545 });
    G.text(ctx, title, 0, -320, { size: 52, align: 'center', baseline: 'middle', fam: 'Permanent Marker', weight: 400, color: INK });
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
  // x shift (local units) that keeps an overlay of half-width hw at x inside the frame after the camera pan/zoom.
  // Big offsets are whip/slide transitions, not framing: leave those alone.
  function keepIn(ctx, x, hw) {
    const m = ctx.getTransform(), k = ctx.canvas.width / W, a = (m.a * (x - hw) + m.e) / k, b = (m.a * (x + hw) + m.e) / k, pad = 14;
    const d = a < pad ? pad - a : b > W - pad ? W - pad - b : 0;
    return Math.abs(d) > 260 || b - a > W ? 0 : d * k / m.a;
  }
  function stamp(ctx, text, t, t0, { color = RED, y = UIY + 160, size = 120, rot = -0.06, fill = null, x = W / 2 - 50 } = {}) {
    if (t < t0) return;
    const k = ease.outBack(clamp((t - t0) / 0.18), 2.6);
    size = Math.min(size, Math.floor((2 * Math.min(x, W - x) - 100 - (fill ? 80 : 0)) / (text.length * 0.72))); // never wider than the frame
    x += keepIn(ctx, x, (text.length * size * 0.72 + (fill ? 80 : 0)) / 2);
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
    if (fill) { const w = text.length * size * 0.72 + 80; G.tornPaper(ctx, -w / 2, -size * 0.75, w, size * 1.5, { fill, seed: 700 + text.length, shadow: true }); }
    G.text(ctx, text, 0, 6, { size, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: fill ? CREAM : color, stroke: INK, strokeW: 14 });
    ctx.restore();
  }
  function label(ctx, text, t, t0, color = GOLD, y = UIY + 20) {
    if (t < t0) return;
    const k = ease.outBack(clamp((t - t0) / 0.25), 1.8);
    const w = Math.min(880, Math.max(360, text.length * 30 + 80)); // never wider than the frame; long text shrinks
    ctx.save(); ctx.translate(W / 2 - 50 + keepIn(ctx, W / 2 - 50, w / 2), y); ctx.scale(k, k);
    G.tornPaper(ctx, -w / 2, -46, w, 92, { fill: '#15121C', seed: 710, shadow: true });
    G.text(ctx, text, 0, 4, { size: 42, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color, maxW: w - 70 });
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
    ctx.save(); ctx.globalAlpha = k; ctx.translate(W / 2 - 50 + keepIn(ctx, W / 2 - 50, 410), UIY + 110 + (1 - k) * 20);
    G.rrect(ctx, -410, -90, 820, 180, 30, { fill: '#F4EEE2', lw: 6, seed: 740 });
    G.poly(ctx, [[-60, 88], [20, 88], [-80, 160]], { fill: '#F4EEE2', lw: 0, seed: 741, step: 10 });
    const qs = { align: 'center', baseline: 'middle', fam: 'Permanent Marker', weight: 400, color: INK, maxW: 760 };
    if (G.measure(ctx, text, 50, 'Permanent Marker', 400) <= 860) G.text(ctx, text, 0, -8, { ...qs, size: 50 });
    else wrapLines(ctx, text, 42, 740, 'Permanent Marker').slice(0, 3).forEach((ln, i, A) => G.text(ctx, ln, 0, (A.length > 2 ? -24 : -14) + (i - (A.length - 1) / 2) * (A.length > 2 ? 38 : 48), { ...qs, size: A.length > 2 ? 34 : 42 }));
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

  const C = (k) => (s) => ({ zoom: lerp(k[0], k[1], ease.inOutQuad(s.u)), x: k[2] || 0, y: k[3] || 0 });
  const shake = (amp, dt, n = 4) => (s) => Shots.shake(amp, s.t0 + dt, n)(s);
  const desk = (ctx, t, mood, gesture, lap, clock) => { kitchen(ctx, t, { clock }); P(ctx, 'leo', 380, 1130, { s: 1.5, pose: 'sit', mood, gesture, look: 0.6, lookY: 0.3 }); table(ctx); laptop(ctx, t, 760, 1060, lap); };
  // end card. nextQ (optional, since ep 20) = the cliffhanger question as a teaser for tomorrow's episode
  const wrapLines = (ctx, text, size, maxW, fam = 'Bungee') => { ctx.font = G.font(size, fam, 400); const out = []; let cur = '';
    for (const w of String(text).split(/\s+/)) { const tt = cur ? cur + ' ' + w : w; if (ctx.measureText(tt).width > maxW && cur) { out.push(cur); cur = w; } else cur = tt; } if (cur) out.push(cur); return out; };
  const endCard = (ep, next, nextQ, label) => (ctx, t, s) => {
    black(ctx);
    const k = ease.outBack(clamp(s.dt / 0.4), 2), top = nextQ ? 330 : 520;
    ctx.save(); ctx.translate(490, top); ctx.scale(k * (nextQ ? 0.72 : 1), k * (nextQ ? 0.72 : 1));
    G.text(ctx, 'NOBODY', 0, -80, { size: 120, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: CREAM, stroke: INK, strokeW: 12 });
    G.text(ctx, 'BELIEVED ME', 0, 50, { size: 96, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: RED, stroke: INK, strokeW: 12 });
    ctx.restore();
    if (nextQ && s.dt > 0.35) {
      const kk = ease.outCubic(clamp((s.dt - 0.35) / 0.4));
      ctx.save(); ctx.globalAlpha = kk;
      G.text(ctx, label || `NEXT · EP. ${next} · TOMORROW`, 490, 500, { size: 38, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: GOLD });
      const L = wrapLines(ctx, nextQ, 50, 800);
      L.slice(0, 3).forEach((ln, q) => G.text(ctx, ln, 490, 590 + q * 66, { size: 50, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: CREAM, stroke: INK, strokeW: 8 }));
      ctx.restore();
    }
    if (s.dt > 0.6) {
      if (!nextQ) G.text(ctx, ep >= 30 ? `EPISODE ${ep} · THE END` : `EPISODE ${ep} · FOLLOW FOR EP. ${next}`, 490, 720, { size: 40, align: 'center', fam: 'Bungee', weight: 400, color: GOLD });
      G.rrect(ctx, 150, 880, 680, 330, 28, { fill: '#15121C', lw: 6, stroke: GOLD, seed: 990 });
      G.text(ctx, 'WANT TO TRY A CHALLENGE?', 490, 935, { size: 34, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: CREAM });
      G.text(ctx, 'TOPSTEP CODE', 490, 995, { size: 36, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#9AA3B8' });
      G.text(ctx, 'SIIMKE', 490, 1075, { size: 104, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: GOLD, stroke: INK, strokeW: 10 });
      G.text(ctx, '50% off your first purchase · referral code', 490, 1160, { size: 28, align: 'center', baseline: 'middle', fam: 'Inter', weight: 600, color: '#C9C2D6' });
      G.text(ctx, 'Fictional story. Not financial advice.', 490, 1460, { size: 34, align: 'center', fam: 'Inter', weight: 600, color: '#9AA3B8' });
      G.text(ctx, 'Trading involves substantial risk of loss.', 490, 1505, { size: 34, align: 'center', fam: 'Inter', weight: 600, color: '#9AA3B8' });
    }
  };

  // ---------------- ep2+: trading pit, rules page, averaging-down diagram, props ----------------
  const JACKETS = ['#6A5A48', '#4A4A58', '#7A6A50', '#3E5A6E', '#8A4A3A', '#5A6A3A'];
  function pit(ctx, t, o = {}) {
    ctx.fillStyle = '#1A1712'; ctx.fillRect(-300, -300, W + 600, H + 600);
    G.rrect(ctx, 40, 220, 1000, 300, 10, { fill: '#0E120E', lw: 7, seed: 1100 });
    const r = U.mulberry32(1101);
    for (let row = 0; row < 3; row++) for (let c = 0; c < 4; c++) {
      const v = (110 + r() * 9).toFixed(2), up = r() > (o.red ? 0.8 : 0.4);
      G.text(ctx, ['US', 'TY', 'FV', 'ED'][c] + ' ' + v, 80 + c * 240, 280 + row * 80, { size: 30, baseline: 'middle', fam: 'Bungee', weight: 400, color: up ? '#7CFF8A' : '#FF6A5A' });
    }
    if (o.board) G.text(ctx, o.board, 540, 480, { size: 44, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: o.boardCol || GOLD });
    for (let k = 0; k < 3; k++) G.poly(ctx, [[-40, 1000 + k * 90], [W + 40, 1000 + k * 90], [W + 40, 1090 + k * 90], [-40, 1090 + k * 90]], { fill: ['#3A3026', '#33291F', '#2C231A'][k], lw: 5, seed: 1110 + k, step: 60 });
    G.rrect(ctx, -40, 1270, W + 80, H, 0, { fill: '#241D16', lw: 5, seed: 1115 });
    const n = o.crowd ?? 8;
    for (let i = 0; i < n; i++) {
      const x = 70 + i * (940 / Math.max(1, n - 1)), y = 990 + (i % 2) * 40, look = o.watch ? clamp((540 - x) / 300, -1, 1) : 0;
      Ch.person(ctx, { x, y, s: 0.7, pose: 'stand', style: { ...CAST.okaforYoung, skin: ['#E9C2A0', '#C98A62', '#F0C9A5', '#8A5A3A'][i % 4], hair: ['#3A2A20', '#1C1715', '#8A6A40'][i % 3], robe: JACKETS[i % 6] },
        eyes: o.watch ? 'wide' : 'normal', brows: 'up', mouth: o.watch ? 'o' : 'open', gesture: o.watch ? null : (i + Math.floor(t * 2)) % 3 ? 'pointUp' : 'cheer', look, seed: 1120 + i });
    }
  }
  function rules(ctx, t, o = {}) {
    black(ctx, '#2A2118');
    ctx.save(); ctx.translate(520, 800); ctx.rotate(-0.02);
    G.rrect(ctx, -440, -560, 880, 1120, 12, { fill: '#F4EEE2', lw: 7, seed: 1150 });
    for (let k = 0; k < 18; k++) G.line(ctx, [[-400, -420 + k * 56], [400, -420 + k * 56]], { color: 'rgba(80,120,200,0.3)', lw: 2, seed: 1151 + k });
    G.line(ctx, [[-320, -540], [-320, 540]], { color: 'rgba(220,60,60,0.45)', lw: 3, seed: 1170 });
    G.text(ctx, o.title || 'MY RULES', 0, -480, { size: 74, align: 'center', baseline: 'middle', fam: 'Permanent Marker', weight: 400, color: INK });
    const L = o.lines || ['1. STOP LOSS ON EVERY TRADE', '   (set BEFORE I click buy)', '2. MAX 2 TRADES A DAY', '3. MAX DAILY LOSS: $200', '   (then I stop. no "one more")'];
    const show = o.show ?? L.length, wr = o.write ?? 1, GAP = o.gap || 112;
    L.forEach((ln, i) => {
      if (i >= show) return;
      const part = i === show - 1 ? ln.slice(0, Math.ceil(ln.length * clamp(wr))) : ln;
      G.text(ctx, part, -290, -330 + i * GAP, { size: ln.startsWith(' ') ? 36 : 44, maxW: 640, baseline: 'middle', fam: 'Permanent Marker', weight: 400, color: ln.startsWith(' ') ? '#5A5A70' : '#1E3A8A' });
    });
    if (o.circle !== undefined) { const k = clamp(o.circle); if (k > 0) { ctx.strokeStyle = RED; ctx.lineWidth = 8; ctx.beginPath(); ctx.ellipse(250, -330 + o.circleRow * GAP, 120, 60, -0.1, -Math.PI / 2, -Math.PI / 2 + k * Math.PI * 2); ctx.stroke(); } }
    if (o.cross !== undefined && o.crossK > 0) { const yy = -330 + o.cross * GAP, k = clamp(o.crossK); G.line(ctx, [[-300, yy - 30], [lerp(-300, 360, k), yy + 20 * k]], { color: RED, lw: 14, seed: 1180 }); G.line(ctx, [[-300, yy + 30], [lerp(-300, 360, k), yy - 20 * k]], { color: RED, lw: 14, seed: 1181 }); }
    ctx.restore();
  }
  // averaging down: price falls, each buy is bigger, the average follows the price down
  const D_BOND = series(77, 50, (u) => (u < 0.15 ? 0.012 : u < 0.84 ? -0.014 : 0.07), 0.07, 0.62);
  function avgDown(ctx, t, k, o = {}) {
    const x = 60, y = 240, w = 960, h = 980, px = x + 40, py = y + 120, pw = 640, ph = 640;
    black(ctx, '#0B0E16');
    G.rrect(ctx, x - 20, y - 20, w + 40, h + 40, 26, { fill: '#0B0E16', lw: 7, seed: 1190 });
    G.text(ctx, 'AVERAGING DOWN', x + 30, y + 40, { size: 40, baseline: 'middle', fam: 'Bungee', weight: 400, color: GOLD });
    const pts = [0.78, 0.74, 0.7, 0.66, 0.6, 0.57, 0.5, 0.47, 0.42, 0.36, 0.33, 0.26, 0.22];
    const n = pts.length, upto = Math.max(2, Math.ceil(n * clamp(k)));
    ctx.strokeStyle = CREAM; ctx.lineWidth = 6; ctx.beginPath();
    for (let i = 0; i < upto; i++) { const xx = px + (i / (n - 1)) * pw, yy = py + ph * (1 - pts[i]); i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke();
    const buys = [[0, 1], [4, 1], [8, 2], [11, 4]]; let q = 0, cost = 0;
    buys.forEach(([i, sz], j) => {
      if (i >= upto) return; q += sz; cost += sz * pts[i];
      const xx = px + (i / (n - 1)) * pw, yy = py + ph * (1 - pts[i]);
      G.ellipse(ctx, xx, yy, 18, 18, { fill: GRN, lw: 4, seed: 1191 + j });
      G.text(ctx, 'BUY ' + sz, xx, yy - 46, { size: 30, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: GRN, stroke: INK, strokeW: 6 });
      const avg = cost / q, ay = py + ph * (1 - avg);
      ctx.setLineDash([14, 10]); ctx.strokeStyle = GOLD; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(xx, ay); ctx.lineTo(px + pw, ay); ctx.stroke(); ctx.setLineDash([]);
      if (j === buys.filter(([bi]) => bi < upto).length - 1) G.text(ctx, 'AVG', px + pw + 14, ay, { size: 28, baseline: 'middle', fam: 'Bungee', weight: 400, color: GOLD });
    });
    // position size bar
    const bx = x + w - 170, by = py + ph, maxQ = 11;
    G.text(ctx, 'SIZE', bx + 55, py - 20, { size: 30, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#9AA3B8' });
    G.rrect(ctx, bx, py, 110, ph, 10, { fill: '#141925', lw: 4, seed: 1199 });
    const bh = ph * q / maxQ; if (q) { ctx.fillStyle = RED; ctx.fillRect(bx + 8, by - bh, 94, bh); G.text(ctx, 'x' + q, bx + 55, by - bh - 30, { size: 40, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: RED }); }
    if (o.note) G.text(ctx, o.note, x + w / 2, y + h - 90, { size: 40, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: o.noteCol || RED, maxW: 900 });
  }
  function mug(ctx, x, y, s, t) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    G.rrect(ctx, -60, -110, 120, 120, 14, { fill: '#C9604A', lw: 6, seed: 1200 });
    ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(66, -52, 30, -1.2, 1.2); ctx.stroke();
    for (let k = 0; k < 3; k++) { ctx.strokeStyle = 'rgba(240,240,240,0.5)'; ctx.lineWidth = 5; ctx.beginPath(); for (let j = 0; j < 12; j++) { const yy = -130 - j * 12, xx = -30 + k * 30 + Math.sin(j * 0.7 + t * 3 + k) * 10; j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
    ctx.restore();
  }
  function cab(ctx, x, y, s = 1) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    G.poly(ctx, [[-280, 0], [-280, -90], [-170, -100], [-110, -190], [120, -190], [190, -100], [280, -90], [280, 0]], { fill: '#F2C23B', lw: 6, seed: 1210, step: 24 });
    G.poly(ctx, [[-95, -175], [105, -175], [160, -105], [-150, -105]], { fill: '#2A3550', lw: 4, seed: 1211, step: 14 });
    G.rrect(ctx, -50, -240, 100, 44, 6, { fill: '#F4EEE2', lw: 4, seed: 1212 }); G.text(ctx, 'TAXI', 0, -217, { size: 26, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: INK });
    for (const wx of [-170, 170]) { G.ellipse(ctx, wx, 0, 50, 50, { fill: '#1A1A1E', lw: 5, seed: 1213 + wx }); G.ellipse(ctx, wx, 0, 22, 22, { fill: '#9A9AA0', lw: 3, seed: 1214 + wx }); }
    ctx.restore();
  }
  // ---------------- ep4+: VWAP, shaped price paths, cardboard sketch, chat phone ----------------
  // candles that follow a shape f(u) in 0..1 (u = time of day), with seeded noise and volume (heavier at the open)
  function pathData(seed, n, f, noise = 0.025) {
    const r = U.mulberry32(seed); const out = []; let prev = f(0);
    for (let i = 0; i < n; i++) {
      const c = clamp(f((i + 1) / n) + (r() - 0.5) * noise, 0.03, 0.97), o = prev;
      out.push({ o, c, h: Math.min(0.99, Math.max(o, c) + r() * noise), l: Math.max(0.01, Math.min(o, c) - r() * noise), v: (0.6 + r()) * (i < n * 0.15 ? 2.2 : i > n * 0.85 ? 1.6 : 1) });
      prev = c;
    }
    return out;
  }
  // cumulative VWAP = sum(typical price * volume) / sum(volume); resets at index `reset` (a new session)
  function vwapOf(data, reset = -1) { let pv = 0, vv = 0; return data.map((d, i) => { if (i === reset) { pv = 0; vv = 0; } const tp = (d.h + d.l + d.c) / 3, v = d.v || 1; pv += tp * v; vv += v; return pv / vv; }); }
  const VX = (data, i) => 80 + i * (920 / data.length) + 920 / data.length / 2, VY = (v) => 340 + 760 * (1 - v);
  // screen + VWAP line. o: data, upto, vupto, vol (volume bars), reset, cross (mark crossings), entry {i, stop, target, side}
  function vwapScreen(ctx, t, o) {
    screen(ctx, t, o);
    const data = o.data, n = data.length, vw = vwapOf(data, o.reset ?? -1), k = Math.max(1, Math.floor(n * clamp(o.vupto ?? o.upto ?? 1)));
    if (o.vol) { const maxV = Math.max(...data.map((d) => d.v)); for (let i = 0; i < Math.floor(n * clamp(o.upto ?? 1)); i++) { const bh = 130 * data[i].v / maxV * clamp(o.vol); ctx.fillStyle = data[i].c >= data[i].o ? 'rgba(63,217,138,0.45)' : 'rgba(255,77,94,0.45)'; ctx.fillRect(VX(data, i) - 920 / n * 0.33, 1100 - bh, 920 / n * 0.66, bh); } G.text(ctx, 'VOLUME', 90, 1080, { size: 24, baseline: 'middle', fam: 'Bungee', weight: 400, color: '#9AA3B8' }); }
    if (o.reset > 0) { const rx = VX(data, o.reset) - 920 / n / 2; ctx.setLineDash([10, 10]); ctx.strokeStyle = '#9AA3B8'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(rx, 330); ctx.lineTo(rx, 1110); ctx.stroke(); ctx.setLineDash([]); G.text(ctx, 'NEW DAY', rx + 14, 370, { size: 30, baseline: 'middle', fam: 'Bungee', weight: 400, color: CREAM }); }
    if (o.vwap !== false) {
      ctx.save(); ctx.strokeStyle = GOLD; ctx.lineWidth = 8; ctx.lineJoin = 'round'; ctx.shadowColor = 'rgba(242,184,75,0.6)'; ctx.shadowBlur = 14; ctx.beginPath();
      for (let i = 0; i < k; i++) { if (i === o.reset) { ctx.stroke(); ctx.beginPath(); } i === 0 || i === o.reset ? ctx.moveTo(VX(data, i), VY(vw[i])) : ctx.lineTo(VX(data, i), VY(vw[i])); }
      ctx.stroke(); ctx.restore();
      G.text(ctx, 'VWAP', Math.min(930, VX(data, k - 1) + 12), VY(vw[k - 1]) + 34, { size: 30, baseline: 'middle', fam: 'Bungee', weight: 400, color: GOLD, stroke: INK, strokeW: 6 });
    }
    if (o.cross) { let c = 0, last = -9; for (let i = 1; i < k; i++) { const a = data[i - 1].c - vw[i - 1], b = data[i].c - vw[i]; if (a * b < 0 && i - last >= 3) { c++; last = i; if (c > (o.crossMax ?? 99)) break; G.ellipse(ctx, VX(data, i), VY(vw[i]), 30, 30, { fill: 'rgba(0,0,0,0)', stroke: CREAM, lw: 5, seed: 1300 + i }); G.text(ctx, String(c), VX(data, i), VY(vw[i]) - 56, { size: 36, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: CREAM, stroke: INK, strokeW: 6 }); } } }
    if (o.entry) {
      const e = o.entry, ex = VX(data, e.i), ey = VY(data[e.i].c);
      const hl = (lv, col, txt) => { const yy = VY(lv); ctx.setLineDash([16, 10]); ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(ex, yy); ctx.lineTo(1000, yy); ctx.stroke(); ctx.setLineDash([]); G.text(ctx, txt, 990, yy - 24, { size: 30, align: 'right', baseline: 'middle', fam: 'Bungee', weight: 400, color: col, stroke: INK, strokeW: 6 }); };
      if (e.stop !== undefined) hl(e.stop, RED, 'STOP');
      if (e.target !== undefined) hl(e.target, GRN, 'TARGET 2R');
      G.ellipse(ctx, ex, ey, 18, 18, { fill: e.side === 'short' ? RED : GRN, lw: 4, seed: 1310 });
      G.text(ctx, e.side === 'short' ? 'SHORT' : 'LONG', ex - 20, ey - 50, { size: 30, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: CREAM, stroke: INK, strokeW: 6 });
    }
    return vw;
  }
  const D_TREND = pathData(401, 46, (u) => 0.28 + 0.5 * u - 0.13 * Math.exp(-((u - 0.42) ** 2) / 0.004) - 0.08 * Math.exp(-((u - 0.72) ** 2) / 0.003), 0.03);
  const D_RANGE = pathData(402, 46, (u) => 0.5 + 0.11 * Math.sin(u * 15 + 0.6) + 0.03 * Math.sin(u * 37), 0.03);
  // a marker sketch on a cardboard box (kind: 'line' | 'sides' | 'trend' | 'range'), k = drawing progress
  function cardboard(ctx, t, kind, k = 1) {
    warehouse(ctx, t); dim(ctx, 0.25);
    ctx.save(); ctx.translate(540, 760); ctx.rotate(0.015);
    G.rrect(ctx, -460, -440, 920, 880, 8, { fill: '#C49A68', lw: 7, seed: 1320, hatch: { color: 'rgba(90,55,20,0.14)', gap: 16, angle: 0.05 } });
    G.rrect(ctx, -460, -440, 920, 70, 4, { fill: '#B48A58', lw: 5, seed: 1321 }); G.line(ctx, [[0, -440], [0, -370]], { lw: 5, seed: 1322 });
    const M = { lw: 9, color: '#1B1B26' }, n = 60, kk = clamp(k);
    const f = kind === 'trend' ? (u) => -40 - 320 * u + 110 * Math.exp(-((u - 0.45) ** 2) / 0.006) + 70 * Math.exp(-((u - 0.75) ** 2) / 0.004) : kind === 'range' ? (u) => 60 * Math.sin(u * 17) : (u) => -60 + Math.sin(u * 9) * 70 - u * 60;
    const vw = kind === 'trend' ? (u) => -10 - 230 * u * (0.6 + 0.4 * u) + 30 : (u) => 0;
    const pts = [], vp = []; for (let i = 0; i <= n * kk; i++) { const u = i / n; pts.push([-400 + u * 800, 120 + f(u)]); vp.push([-400 + u * 800, 120 + vw(u) * (kind === 'trend' ? 1 : 0) + (kind === 'trend' ? 0 : 0)]); }
    if (pts.length > 1) G.line(ctx, vp, { ...M, color: '#C0392B', lw: 10, seed: 1323 });
    if (pts.length > 1) G.line(ctx, pts, { ...M, seed: 1324 });
    G.text(ctx, 'VWAP', 330, 120 + vw(1) * (kind === 'trend' ? 1 : 0) + 48, { size: 40, align: 'center', baseline: 'middle', fam: 'Permanent Marker', weight: 400, color: '#C0392B' });
    if (kind === 'sides' && k > 0.3) { G.text(ctx, 'BUYERS WINNING', -250, -170, { size: 60, baseline: 'middle', fam: 'Permanent Marker', weight: 400, color: '#1E5A32' }); G.text(ctx, 'SELLERS WINNING', -250, 330, { size: 60, baseline: 'middle', fam: 'Permanent Marker', weight: 400, color: '#8A1E1E' }); }
    if (kind === 'trend' || kind === 'range') G.text(ctx, kind === 'trend' ? 'TREND DAY' : 'RANGE DAY', 0, -300, { size: 70, align: 'center', baseline: 'middle', fam: 'Permanent Marker', weight: 400, color: '#1B1B26' });
    ctx.restore();
  }
  // phone chat: msgs = [{from:'them'|'me', text, img?, clown?}]
  function chat(ctx, t, who, msgs, k = 99) {
    black(ctx, '#10131C');
    phone(ctx, 540, 800, 1.35, (c) => {
      c.fillStyle = '#1A1F2B'; c.fillRect(-205, -430, 410, 860); c.fillStyle = '#232A3A'; c.fillRect(-205, -430, 410, 90);
      G.text(c, who, 0, -370, { size: 30, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: CREAM });
      let y = -300;
      msgs.slice(0, k).forEach((m, j) => {
        const ls = []; // wrap to the bubble (explicit \n still works)
        (m.text || '').split('\n').forEach((para) => { let cur = ''; para.split(' ').forEach((w) => { const nx = cur ? cur + ' ' + w : w; if (cur && G.measure(c, nx, 26, 'Inter', 700) > 296) { ls.push(cur); cur = w; } else cur = nx; }); ls.push(cur); });
        const me = m.from === 'me', bw = 330, bh = m.img ? 200 : m.clown ? 120 : Math.max(110, ls.length * 34 + 46), bx = me ? 190 - bw : -190;
        G.rrect(c, bx, y, bw, bh, 22, { fill: me ? '#2F6FB0' : '#E9E2D0', lw: 3, seed: 1340 + j });
        if (m.text) { ls.forEach((ln, q) => G.text(c, ln, bx + bw / 2, y + bh / 2 + (q - (ls.length - 1) / 2) * 34, { size: 26, align: 'center', baseline: 'middle', fam: 'Inter', weight: 700, color: me ? CREAM : INK, maxW: 306 })); }
        if (m.img) { c.fillStyle = '#0B0E16'; c.fillRect(bx + 15, y + 15, bw - 30, bh - 30); const d = D_TREND, vw = vwapOf(d); c.strokeStyle = GOLD; c.lineWidth = 4; c.beginPath(); d.forEach((_, i) => { const xx = bx + 20 + i * (bw - 40) / d.length, yy = y + 20 + (bh - 40) * (1 - vw[i]); i ? c.lineTo(xx, yy) : c.moveTo(xx, yy); }); c.stroke(); }
        if (m.clown) { const cx = bx + bw / 2, cy = y + bh / 2; G.ellipse(c, cx, cy, 46, 46, { fill: '#F4EEE2', lw: 4, seed: 1350 }); G.ellipse(c, cx - 40, cy - 22, 20, 24, { fill: '#E0832F', lw: 3, seed: 1351 }); G.ellipse(c, cx + 40, cy - 22, 20, 24, { fill: '#E0832F', lw: 3, seed: 1352 }); G.ellipse(c, cx, cy + 4, 13, 13, { fill: RED, lw: 3, seed: 1353 }); G.ellipse(c, cx - 16, cy - 14, 5, 5, { fill: INK, lw: 0, seed: 1354 }); G.ellipse(c, cx + 16, cy - 14, 5, 5, { fill: INK, lw: 0, seed: 1355 }); c.strokeStyle = RED; c.lineWidth = 5; c.beginPath(); c.arc(cx, cy + 12, 22, 0.3, Math.PI - 0.3); c.stroke(); }
        y += bh + 30;
      });
    });
  }
  // ---------------- ep5+: coins, coin-game board, P&L bars, big centered text ----------------
  // a coin seen edge-on while flipping: spin (radians) squashes it, face 'H' | 'T'
  function coin(ctx, x, y, r, face = 'H', spin = 0) {
    const sx = Math.max(0.08, Math.abs(Math.cos(spin)));
    ctx.save(); ctx.translate(x, y); ctx.scale(sx, 1);
    G.ellipse(ctx, 0, 0, r, r, { fill: '#D9A93A', lw: 6, seed: 1400 + r });
    G.ellipse(ctx, 0, 0, r * 0.78, r * 0.78, { fill: '#E8C25A', lw: 3, seed: 1401 + r });
    if (sx > 0.3) G.text(ctx, face, 0, 4, { size: r * 0.95, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#7A5A14' });
    ctx.restore();
  }
  // coin game: o = {title, win, loss, seq: 'TTHT...', n (flips shown), sum (show totals), who}
  function coinBoard(ctx, t, o) {
    black(ctx, '#121019');
    G.text(ctx, o.title || 'THE COIN GAME', 490, 300, { size: 54, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: CREAM });
    G.text(ctx, `HEADS  +$${o.win}`, 490, 390, { size: 48, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: GRN });
    G.text(ctx, `TAILS  -$${o.loss}`, 490, 455, { size: 48, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: RED });
    const seq = o.seq || '', n = Math.min(seq.length, o.n ?? seq.length);
    for (let j = 0; j < 10; j++) {
      const x = 150 + (j % 5) * 170, y = 600 + Math.floor(j / 5) * 220;
      if (j >= n) { G.ellipse(ctx, x, y, 66, 66, { fill: 'rgba(255,255,255,0.04)', lw: 3, stroke: '#3A3648', seed: 1410 + j }); continue; }
      const h = seq[j] === 'H'; coin(ctx, x, y, 66, seq[j]);
      G.text(ctx, h ? `+${o.win}` : `-${o.loss}`, x, y + 100, { size: 40, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: h ? GRN : RED });
    }
    if (o.sum) {
      const H = [...seq].filter((c) => c === 'H').length, T = seq.length - H, tot = H * o.win - T * o.loss;
      G.text(ctx, `${H} x $${o.win} - ${T} x $${o.loss}`, 490, 1030, { size: 46, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#9AA3B8' });
      if (o.sum > 1) stamp(ctx, (tot >= 0 ? '+$' : '-$') + Math.abs(tot), t, o.sumAt ?? 0, { fill: tot >= 0 ? '#2E7D4F' : RED, y: 1160, size: 90 });
    }
  }
  // P&L per trade as bars (vals in $), k = reveal 0..1, optional total
  function plBars(ctx, vals, k = 1, o = {}) {
    black(ctx, '#0E1118');
    if (o.title) G.text(ctx, o.title, 490, 330, { size: 50, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: o.titleCol || CREAM });
    const base = o.base ?? 740, maxV = Math.max(...vals.map(Math.abs)), sc = (o.h ?? 280) / maxV, n = vals.length, bw = 820 / n;
    G.line(ctx, [[80, base], [900, base]], { color: '#5A5A70', lw: 4, seed: 1420 });
    const m = Math.ceil(n * clamp(k));
    for (let i = 0; i < m; i++) { const v = vals[i], hh = Math.abs(v) * sc; ctx.fillStyle = v >= 0 ? GRN : RED; ctx.fillRect(80 + i * bw + bw * 0.15, v >= 0 ? base - hh : base, bw * 0.7, hh); if (o.labels) G.text(ctx, (v >= 0 ? '+' : '') + v, 80 + i * bw + bw / 2, v >= 0 ? base - hh - 34 : base + hh + 34, { size: 38, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: v >= 0 ? GRN : RED }); }
    if (o.total && k >= 1) { const tot = vals.reduce((a, b) => a + b, 0); G.text(ctx, 'TOTAL ' + (tot >= 0 ? '+$' : '-$') + Math.abs(tot), 490, o.totalY ?? 1120, { size: 64, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: tot >= 0 ? GRN : RED, stroke: INK, strokeW: 8 }); }
  }
  // big centered text line that pops in at t0
  function bigText(ctx, text, t, t0, y, o = {}) {
    if (t < t0) return; const k = ease.outBack(clamp((t - t0) / 0.25), 1.8);
    ctx.save(); ctx.translate(490, y); ctx.scale(k, k);
    G.text(ctx, text, 0, 0, { size: o.size || 60, align: 'center', baseline: 'middle', fam: o.fam || 'Bungee', weight: 400, color: o.color || CREAM, maxW: 920, ...(o.stroke ? { stroke: INK, strokeW: 8 } : {}) });
    ctx.restore();
  }
  // ---------------- ep6+: vending machine, sink, process/outcome grid, stop run chart ----------------
  // warehouse vending machine; o.bill = 0..1 tape-on progress of a $100 bill, o.label = paper sign under it
  function vending(ctx, t, x = 540, y = FLOOR, s = 1, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    G.rrect(ctx, -230, -820, 460, 820, 16, { fill: '#B23A48', lw: 7, seed: 1500 });
    G.rrect(ctx, -195, -780, 270, 560, 8, { fill: '#1A2030', lw: 5, seed: 1501 });
    const r = U.mulberry32(1502);
    for (let row = 0; row < 5; row++) for (let c = 0; c < 3; c++) G.rrect(ctx, -180 + c * 86, -760 + row * 108, 68, 80, 6, { fill: ['#F2B84B', '#3FD98A', '#7F8CFF', '#FF7AD9', '#4AD6FF'][Math.floor(r() * 5)], lw: 3, seed: 1503 + row * 3 + c });
    G.rrect(ctx, 100, -740, 100, 220, 6, { fill: '#2A2F3C', lw: 4, seed: 1520 }); for (let k = 0; k < 9; k++) G.ellipse(ctx, 125 + (k % 3) * 25, -700 + Math.floor(k / 3) * 40, 9, 9, { fill: '#9AA3B8', lw: 2, seed: 1521 + k });
    G.rrect(ctx, -195, -180, 390, 90, 8, { fill: '#0E1118', lw: 5, seed: 1530 });
    const b = clamp(o.bill ?? 0);
    if (b > 0) {
      ctx.save(); ctx.translate(-60, -520 + (1 - b) * 40); ctx.rotate(-0.08); ctx.globalAlpha = b;
      G.rrect(ctx, -150, -70, 300, 140, 6, { fill: '#9FC48A', lw: 5, seed: 1540 });
      G.ellipse(ctx, 0, 0, 44, 52, { fill: '#7FA86C', lw: 3, seed: 1541 });
      G.text(ctx, '100', -105, -38, { size: 30, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#2E4A26' }); G.text(ctx, '100', 105, 40, { size: 30, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#2E4A26' });
      G.text(ctx, '$', 0, 4, { size: 54, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#2E4A26' });
      for (const [tx, ty] of [[-150, -70], [150, 70]]) { ctx.save(); ctx.translate(tx, ty); ctx.rotate(0.7); ctx.fillStyle = 'rgba(240,235,210,0.75)'; ctx.fillRect(-40, -14, 80, 28); ctx.restore(); }
      ctx.restore();
    }
    if (o.label) { ctx.save(); ctx.translate(-60, -360); ctx.rotate(0.04); G.rrect(ctx, -170, -50, 340, 100, 4, { fill: '#F4EEE2', lw: 4, seed: 1545 }); G.text(ctx, o.label, 0, 2, { size: 38, align: 'center', baseline: 'middle', fam: 'Permanent Marker', weight: 400, color: INK, maxW: 320 }); ctx.restore(); }
    ctx.restore();
  }
  // kitchen counter + sink (right side), drawn in front of a standing person
  function sink(ctx, t, x = 760) {
    G.rrect(ctx, x - 300, 1000, 640, 60, 6, { fill: '#8A8F9A', lw: 6, seed: 1550 });
    G.rrect(ctx, x - 300, 1056, 640, 400, 0, { fill: '#3A4152', lw: 5, seed: 1551 });
    G.rrect(ctx, x - 120, 1000, 240, 30, 6, { fill: '#5A606C', lw: 4, seed: 1552 });
    G.line(ctx, [[x + 40, 1000], [x + 40, 900], [x - 30, 900], [x - 30, 940]], { lw: 10, color: '#B8BCC6', seed: 1553 });
    for (let k = 0; k < 2; k++) G.rrect(ctx, x - 250 + k * 340, 1110, 200, 300, 6, { fill: '#343B4C', lw: 4, seed: 1554 + k });
  }
  // process vs outcome 2x2 drawn on cardboard. k = squares revealed (0..4), hi = highlighted square index
  const GRID4 = [['GOOD PROCESS', 'GOOD RESULT', 'EARNED', '#1E5A32'], ['GOOD PROCESS', 'BAD RESULT', 'COST OF BUSINESS', '#2D4A6E'], ['BAD PROCESS', 'BAD RESULT', 'LESSON', '#6A4A1E'], ['BAD PROCESS', 'GOOD RESULT', 'DANGER', '#8A1E1E']];
  function grid4(ctx, t, k = 4, o = {}) {
    warehouse(ctx, t); dim(ctx, 0.3);
    ctx.save(); ctx.translate(520, 790); ctx.rotate(-0.012);
    G.rrect(ctx, -470, -500, 940, 1000, 8, { fill: '#C49A68', lw: 7, seed: 1560, hatch: { color: 'rgba(90,55,20,0.14)', gap: 16, angle: 0.05 } });
    G.text(ctx, o.title || 'GRADE THE PROCESS', 0, -440, { size: 46, align: 'center', baseline: 'middle', fam: 'Permanent Marker', weight: 400, color: '#1B1B26' });
    const M = { lw: 8, color: '#1B1B26' };
    G.line(ctx, [[0, -380], [0, 460]], { ...M, seed: 1561 }); G.line(ctx, [[-430, 40], [430, 40]], { ...M, seed: 1562 });
    const pos = [[-215, -170], [215, -170], [-215, 250], [215, 250]];
    for (let i = 0; i < 4; i++) {
      if (i >= k) continue;
      const [px, py] = pos[i], [a, b, c, col] = GRID4[i], on = o.hi === i;
      if (on) { ctx.save(); ctx.strokeStyle = RED; ctx.lineWidth = 10; ctx.beginPath(); ctx.ellipse(px, py, 200, 180, -0.05, 0, Math.PI * 2 * clamp(o.hiK ?? 1)); ctx.stroke(); ctx.restore(); }
      G.text(ctx, a, px, py - 90, { size: 34, align: 'center', baseline: 'middle', fam: 'Permanent Marker', weight: 400, color: a.startsWith('GOOD') ? '#1E5A32' : '#8A1E1E' });
      G.text(ctx, b, px, py - 40, { size: 34, align: 'center', baseline: 'middle', fam: 'Permanent Marker', weight: 400, color: b.startsWith('GOOD') ? '#1E5A32' : '#8A1E1E' });
      G.text(ctx, c, px, py + 50, { size: c.length > 10 ? 36 : 52, align: 'center', baseline: 'middle', fam: 'Permanent Marker', weight: 400, color: col, maxW: 380 });
    }
    ctx.restore();
  }
  // stop run: a clean long, stop one tick under the low, a wick takes it, then price runs to target. k = 0..1 progress
  const KP = [[0, 0.62], [0.33, 0.3], [0.45, 0.43], [0.53, 0.36], [0.58, 0.34], [0.62, 0.38], [1, 0.88]];
  const kpf = (u) => { for (let j = 1; j < KP.length; j++) if (u <= KP[j][0]) { const [a, va] = KP[j - 1], [b, vb] = KP[j]; return lerp(va, vb, (u - a) / (b - a)); } return KP[KP.length - 1][1]; };
  const D_STOPRUN = pathData(601, 44, kpf, 0.014);
  const SR = (() => { const d = D_STOPRUN, entryI = 23, hitI = 25, swing = Math.min(...d.slice(10, entryI + 1).map((x) => x.l)), stop = swing - 0.01;
    for (let i = entryI + 1; i < d.length; i++) if (i !== hitI) d[i].l = Math.max(d[i].l, stop + 0.012);
    d[hitI].l = stop - 0.006; return { entryI, hitI, stop, target: d[entryI].c + 2 * (d[entryI].c - stop) }; })();
  function stopRun(ctx, t, k = 1, o = {}) {
    const data = D_STOPRUN, n = data.length, upto = clamp(k), shown = Math.max(1, Math.floor(n * upto));
    screen(ctx, t, { data, upto, title: o.title || 'DAY 28', titleCol: GOLD });
    const { entryI, stop, target } = SR;
    const X = (i) => 80 + i * (920 / n) + 920 / n / 2, Y = (v) => 340 + 760 * (1 - v);
    if (shown > entryI) {
      const hl = (lv, col, txt) => { ctx.setLineDash([16, 10]); ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(X(entryI), Y(lv)); ctx.lineTo(1000, Y(lv)); ctx.stroke(); ctx.setLineDash([]); G.text(ctx, txt, 990, Y(lv) - 24, { size: 30, align: 'right', baseline: 'middle', fam: 'Bungee', weight: 400, color: col, stroke: INK, strokeW: 6 }); };
      hl(stop, RED, 'MY STOP'); hl(target, GRN, 'TARGET 2R');
      G.ellipse(ctx, X(entryI), Y(data[entryI].c), 18, 18, { fill: GRN, lw: 4, seed: 1570 }); G.text(ctx, 'LONG', X(entryI) - 20, Y(data[entryI].c) - 50, { size: 30, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: CREAM, stroke: INK, strokeW: 6 });
    }
    const hit = shown > SR.hitI ? SR.hitI : -1;
    if (hit >= 0) { G.ellipse(ctx, X(hit), Y(stop), 34, 34, { fill: 'rgba(0,0,0,0)', stroke: RED, lw: 6, seed: 1571 }); G.text(ctx, 'STOPPED', X(hit) + 150, Y(stop) + 60, { size: 34, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: RED, stroke: INK, strokeW: 6 }); }
    if (o.crowd) { const kk = clamp(o.crowd); for (let j = 0; j < Math.floor(14 * kk); j++) { const xx = X(8) + j * 38, yy = Y(stop) + 24 + (j % 2) * 20; ctx.fillStyle = 'rgba(255,77,94,0.85)'; ctx.fillRect(xx, yy, 26, 12); } G.text(ctx, "EVERYONE'S STOPS", X(4), Y(stop) + 110, { size: 30, baseline: 'middle', fam: 'Bungee', weight: 400, color: GOLD, stroke: INK, strokeW: 6 }); }
  }

  // ---------------- ep7+: sweep & reclaim model ----------------
  // kind 'sweep': obvious low -> wick under it (stops taken) -> candle closes back above -> long, runs to 2R.
  // kind 'break': same start, weak reclaim -> long -> real breakdown, stop hit.
  const kp = (P) => (u) => { for (let j = 1; j < P.length; j++) if (u <= P[j][0]) { const [a, va] = P[j - 1], [b, vb] = P[j]; return lerp(va, vb, (u - a) / (b - a)); } return P[P.length - 1][1]; };
  function mkSweep(seed, kind) {
    const LV = 0.42, lowI = 11, sweepI = kind === 'sweep' ? 27 : 24, entryI = sweepI + 1;
    const P = kind === 'sweep' ? [[0, 0.66], [0.27, LV + 0.02], [0.4, 0.58], [0.58, 0.47], [0.62, LV - 0.02], [0.66, 0.47], [1, 0.86]]
      : [[0, 0.66], [0.27, LV + 0.02], [0.4, 0.57], [0.52, LV - 0.03], [0.56, LV + 0.02], [0.62, LV - 0.08], [1, 0.12]];
    const d = pathData(seed, 44, kp(P), 0.016);
    for (let i = 0; i < sweepI; i++) d[i].l = Math.max(d[i].l, LV + 0.006), d[i].c = Math.max(d[i].c, LV + 0.012), d[i].o = Math.max(d[i].o, LV + 0.012);
    for (let i = 1; i < d.length; i++) d[i].o = d[i - 1].c;
    d[lowI].l = LV;
    const sw = d[sweepI]; sw.o = d[sweepI - 1].c; sw.l = LV - (kind === 'sweep' ? 0.07 : 0.035); sw.c = Math.min(sw.o, LV - 0.01); sw.h = Math.max(sw.o, sw.c) + 0.005;
    const en = d[entryI]; en.o = sw.c; en.c = LV + (kind === 'sweep' ? 0.04 : 0.012); en.h = en.c + 0.006; en.l = Math.min(en.o, en.c) - 0.004;
    const stop = sw.l - 0.01, entry = en.c, target = entry + 2 * (entry - stop);
    let hitI = -1;
    for (let i = entryI + 1; i < d.length; i++) {
      d[i].o = d[i - 1].c;
      if (kind === 'sweep') { d[i].l = Math.max(d[i].l, stop + 0.015); d[i].c = Math.max(d[i].c, stop + 0.02); d[i].h = Math.max(d[i].h, d[i].o, d[i].c); if (hitI < 0 && d[i].h >= target) hitI = i; }
      else { d[i].h = Math.min(d[i].h, target - 0.03); d[i].c = Math.min(d[i].c, target - 0.04); d[i].l = Math.min(d[i].l, d[i].o, d[i].c); if (hitI < 0 && d[i].l <= stop) hitI = i; }
    }
    return { d, LV, lowI, sweepI, entryI, stop, entry, target, hitI, kind };
  }
  const SW_WIN = mkSweep(701, 'sweep'), SW_FAIL = mkSweep(702, 'break');
  // o: m (SW_WIN|SW_FAIL), k progress 0..1, step (0 none, 1 level, 2 + sweep mark, 3 + trade lines), title, pnl, stops (cluster 0..1)
  function sweepScreen(ctx, t, o) {
    const m = o.m || SW_WIN, data = m.d, n = data.length, k = clamp(o.k ?? 1), shown = Math.max(1, Math.floor(n * k)), step = o.step ?? 3;
    screen(ctx, t, { data, upto: k, title: o.title || '', titleCol: o.titleCol || GOLD, pnl: o.pnl });
    const X = (i) => 80 + i * (920 / n) + 920 / n / 2, Y = (v) => 340 + 760 * (1 - v);
    const tag = (txt, x, y, col, al = 'center') => G.text(ctx, txt, x, y, { size: 30, align: al, baseline: 'middle', fam: 'Bungee', weight: 400, color: col, stroke: INK, strokeW: 6 });
    if (step >= 1 && shown > m.lowI) {
      ctx.save(); ctx.strokeStyle = RED; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(X(m.lowI) - 20, Y(m.LV)); ctx.lineTo(1000, Y(m.LV)); ctx.stroke(); ctx.restore();
      tag(o.lvLabel || 'OBVIOUS LOW', X(m.lowI) - (m.kind === 'sweep' ? 10 : 170), Y(m.LV) + 44, RED, 'left');
    }
    if (o.stops) { const kk = clamp(o.stops); for (let j = 0; j < Math.floor(16 * kk); j++) { ctx.fillStyle = 'rgba(255,77,94,0.85)'; ctx.fillRect(X(m.lowI) + 10 + j * 34, Y(m.LV) + 80 + (j % 2) * 18, 24, 11); } tag('SELL STOPS', X(m.lowI) + 270, Y(m.LV) + 150, GOLD); }
    if (step >= 2 && shown > m.sweepI) { G.ellipse(ctx, X(m.sweepI), Y(data[m.sweepI].l), 40, 40, { fill: 'rgba(0,0,0,0)', stroke: GOLD, lw: 6, seed: 1701 }); tag(m.kind === 'sweep' ? 'SWEEP' : 'BREAK', X(m.sweepI) - (m.kind === 'sweep' ? 0 : 60), Y(data[m.sweepI].l) + 70, GOLD); }
    if (step >= 3 && shown > m.entryI) {
      const ex = X(m.entryI), hl = (lv, col, txt) => { ctx.setLineDash([16, 10]); ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(ex, Y(lv)); ctx.lineTo(1000, Y(lv)); ctx.stroke(); ctx.setLineDash([]); tag(txt, 990, Y(lv) - 24, col, 'right'); };
      hl(m.stop, RED, 'STOP'); hl(m.target, GRN, 'TARGET 2R');
      G.ellipse(ctx, ex, Y(m.entry), 18, 18, { fill: GRN, lw: 4, seed: 1702 }); tag('LONG', ex, Y(m.entry) - 52, CREAM);
      if (m.hitI >= 0 && shown > m.hitI) { const yy = m.kind === 'sweep' ? m.target : m.stop; G.ellipse(ctx, X(m.hitI), Y(yy), 34, 34, { fill: 'rgba(0,0,0,0)', stroke: m.kind === 'sweep' ? GRN : RED, lw: 6, seed: 1703 }); if (m.kind !== 'sweep') tag('STOPPED', Math.min(880, X(m.hitI) + 90), Y(yy) + 110, RED); }
    }
  }
  // a list of jargon words that get crossed out one by one (k = 0..1), with `keep` left standing
  function wordWall(ctx, t, words, k = 0, keep = -1) {
    black(ctx, '#121019');
    words.forEach((w, i) => { const col = i % 2, row = Math.floor(i / 2), x = col ? 760 : 320, y = 380 + row * 120;
      const out = i !== keep && i < Math.floor(words.length * clamp(k) + 0.001);
      G.text(ctx, w, x, y, { size: 44, align: 'center', baseline: 'middle', fam: 'Permanent Marker', weight: 400, color: i === keep ? GOLD : out ? '#5A5A70' : CREAM, maxW: 420 });
      if (out) { ctx.strokeStyle = RED; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x - 190, y + 6); ctx.lineTo(x + 190, y - 6); ctx.stroke(); } });
  }
  // ---------------- ep8+: sticky note, contract size compare, fakeout range day ----------------
  // yellow sticky note; text may contain '\n'; k = 0..1 pop-in (or peel-off when animated down)
  function sticky(ctx, x, y, text, o = {}) {
    const k = clamp(o.k ?? 1); if (k <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? 0.06); ctx.scale((o.s || 1) * k, (o.s || 1) * k); ctx.globalAlpha = Math.min(1, k * 1.5);
    G.rrect(ctx, -170, -120, 340, 240, 4, { fill: '#F7E26B', lw: 5, seed: 1800 });
    ctx.fillStyle = 'rgba(0,0,0,0.06)'; ctx.fillRect(-170, -120, 340, 40);
    const ls = text.split('\n'); ls.forEach((ln, q) => G.text(ctx, ln, 0, 10 + (q - (ls.length - 1) / 2) * 56, { size: o.size || 46, align: 'center', baseline: 'middle', fam: 'Permanent Marker', weight: 400, color: INK, maxW: 300 }));
    ctx.restore();
  }
  // full-size Nasdaq future vs micro: NQ $20/point, MNQ $2/point (1/10). o.risk shows a 10-point stop for both
  function contracts(ctx, t, o = {}) {
    black(ctx, '#0E1118');
    G.text(ctx, o.title || 'SAME CHART. DIFFERENT SIZE.', 490, 300, { size: 44, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: CREAM, maxW: 900 });
    const box = (x, w, h, name, sub, pp, risk, col, seed) => {
      G.rrect(ctx, x - w / 2, 1000 - h, w, h, 20, { fill: '#1C2230', lw: 6, stroke: col, seed });
      G.text(ctx, name, x, 1000 - h + 60, { size: 54, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: col });
      G.text(ctx, sub, x, 1000 - h + 115, { size: 24, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#9AA3B8', maxW: w - 30 });
      G.text(ctx, pp, x, 1000 - h / 2 + 40, { size: 42, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: CREAM, maxW: w - 30 });
      if (o.risk) G.text(ctx, risk, x, 1080, { size: 38, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: col, maxW: 420 });
    };
    box(290, 400, 560, 'NQ', 'E-MINI NASDAQ-100', '$20 / POINT', '10 PTS = $200', RED, 1810);
    if ((o.k ?? 1) > 0.5) box(740, 340, 330, 'MNQ', 'MICRO · 1/10 SIZE', '$2 / POINT', '10 PTS = $20', GRN, 1811);
  }
  // range day around VWAP with a fake breakout above the range high (~0.62) that falls back in
  const D_FAKEOUT = pathData(801, 46, kp([[0, 0.46], [0.08, 0.6], [0.16, 0.42], [0.25, 0.58], [0.33, 0.44], [0.42, 0.58], [0.5, 0.6], [0.55, 0.75], [0.62, 0.5], [0.72, 0.44], [0.85, 0.56], [1, 0.5]]), 0.022);
  const FAKE_HI = 0.62;


  // ---------------- ep9+: napkin (loss aversion), bracket order ticket ----------------
  // napkin on a table: a loss arrow about twice as long as an equal gain arrow. k = drawing progress 0..1
  function napkin(ctx, t, k = 1, o = {}) {
    black(ctx, '#3E2E24');
    G.rrect(ctx, -40, 200, W + 80, 1300, 0, { fill: '#5A4232', lw: 0, seed: 1900, hatch: { color: 'rgba(0,0,0,0.2)', gap: 12, angle: 0.08 } });
    ctx.save(); ctx.translate(520, 780); ctx.rotate(-0.03);
    G.rrect(ctx, -400, -420, 800, 840, 10, { fill: '#F4F1EA', lw: 6, seed: 1901 });
    for (let j = 0; j < 4; j++) G.line(ctx, [[-380 + j * 10, -400 + j * 6], [-380 + j * 10, 400 - j * 6]], { color: 'rgba(0,0,0,0.05)', lw: 3, seed: 1902 + j });
    G.text(ctx, o.title || 'HOW IT FEELS', 0, -340, { size: 52, align: 'center', baseline: 'middle', fam: 'Permanent Marker', weight: 400, color: INK });
    const M = { lw: 12 }, kk = clamp(k);
    const a1 = clamp(kk * 2), a2 = clamp(kk * 2 - 1);
    G.line(ctx, [[-180, 20], [-180, 20 - 160 * a1]], { ...M, color: '#1E7A44', seed: 1910 });
    if (a1 >= 1) { G.line(ctx, [[-220, -100], [-180, -150], [-140, -100]], { ...M, color: '#1E7A44', seed: 1911 }); G.text(ctx, 'WIN $20', -180, 80, { size: 44, align: 'center', baseline: 'middle', fam: 'Permanent Marker', weight: 400, color: '#1E7A44' }); }
    if (a2 > 0) G.line(ctx, [[180, -120], [180, -120 + 380 * a2]], { ...M, color: '#B0283A', seed: 1912 });
    if (a2 >= 1) { G.line(ctx, [[140, 210], [180, 260], [220, 210]], { ...M, color: '#B0283A', seed: 1913 }); G.text(ctx, 'LOSE $20', 180, -170, { size: 44, align: 'center', baseline: 'middle', fam: 'Permanent Marker', weight: 400, color: '#B0283A' }); }
    if (o.x2) G.text(ctx, 'FEELS ~2x', 0, 340, { size: 60, align: 'center', baseline: 'middle', fam: 'Permanent Marker', weight: 400, color: '#B0283A' });
    ctx.restore();
  }
  // bracket order ticket: entry + stop + target sent together (OCO). k = rows revealed 0..1, o.sent stamps it
  function orderTicket(ctx, t, k = 1, o = {}) {
    black(ctx, '#0E1118');
    G.rrect(ctx, 110, 300, 760, 880, 24, { fill: '#141925', lw: 6, stroke: '#3A4258', seed: 1920 });
    G.text(ctx, 'BRACKET ORDER', 490, 370, { size: 52, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: GOLD });
    G.text(ctx, 'MNQ · 1 MICRO', 490, 440, { size: 32, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#9AA3B8' });
    const rows = [['ENTRY', 'BUY 1', CREAM], ['STOP', '-10 PTS = -$20', RED], ['TARGET', '+20 PTS = +$40', GRN]];
    const n = Math.ceil(rows.length * clamp(k) - 0.001);
    rows.forEach(([a, b, col], i) => { if (i >= n) return; const y = 560 + i * 150; G.rrect(ctx, 150, y - 55, 680, 110, 14, { fill: '#1C2230', lw: 4, stroke: col, seed: 1921 + i }); G.text(ctx, a, 180, y, { size: 38, baseline: 'middle', fam: 'Bungee', weight: 400, color: col }); G.text(ctx, b, 800, y, { size: 36, align: 'right', baseline: 'middle', fam: 'Bungee', weight: 400, color: CREAM, maxW: 440 }); });
    if (n >= 3) { ctx.strokeStyle = '#9AA3B8'; ctx.lineWidth = 4; ctx.setLineDash([10, 8]); ctx.beginPath(); ctx.moveTo(140, 710); ctx.lineTo(120, 710); ctx.lineTo(120, 860); ctx.lineTo(140, 860); ctx.stroke(); ctx.setLineDash([]); G.text(ctx, 'ONE FILLS, THE OTHER CANCELS', 490, 990, { size: 28, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#9AA3B8', maxW: 700 }); }
    if (o.click !== undefined) { const kk = clamp(o.click); G.rrect(ctx, 290, 1060, 400, 90, 45, { fill: kk > 0.5 ? '#2E7D4F' : '#1E5A3A', lw: 5, seed: 1925 }); G.text(ctx, 'ONE CLICK', 490, 1106, { size: 40, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: CREAM }); }
  }

  // run an episode: SEQ = one {draw, in, cam} per voice line, in order
  // ---------------- ep10+: savings jar, closed laptop, blanket ----------------
  // glass jar with folded bills; fill 0..1, o.label text on the tape
  function jar(ctx, t, x, y, s = 1, fill = 0.5, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const f = clamp(fill), top = -300, h = 300;
    for (let k = 0; k < Math.floor(f * 14); k++) { const r = U.mulberry32(900 + k); const bx = -95 + r() * 110, by = -30 - k * (h - 60) / 14 - r() * 8;
      G.rrect(ctx, bx, by, 90, 34, 4, { fill: k % 3 ? '#7FB07A' : '#9CC48E', lw: 3, seed: 1900 + k }); }
    G.rrect(ctx, -130, top, 260, h, 34, { fill: 'rgba(200,225,240,0.16)', lw: 7, seed: 1950 });
    G.rrect(ctx, -110, top - 44, 220, 52, 10, { fill: '#8A6A3A', lw: 6, seed: 1951 });
    ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.fillRect(-100, top + 30, 18, h - 70);
    if (o.label) { G.rrect(ctx, -105, top + 80, 210, 70, 4, { fill: '#F4EEE2', lw: 4, seed: 1952 }); G.text(ctx, o.label, 0, top + 116, { size: 30, align: 'center', baseline: 'middle', fam: 'Permanent Marker', weight: 400, color: INK, maxW: 190 }); }
    ctx.restore();
  }
  // a closed laptop lying flat on the table
  function laptopClosed(ctx, x, y) {
    G.poly(ctx, [[x - 250, y], [x + 210, y], [x + 235, y - 26], [x - 225, y - 26]], { fill: '#3A3F4C', lw: 6, seed: 1960, step: 30 });
    G.line(ctx, [[x - 220, y - 12], [x + 200, y - 12]], { color: '#5A6070', lw: 3, seed: 1961 });
  }
  // a blanket draped over a seated/sleeping person (x,y = shoulders)
  function blanket(ctx, x, y, w = 360, h = 300) {
    G.poly(ctx, [[x - w / 2, y], [x + w / 2 - 20, y - 20], [x + w / 2 + 20, y + h], [x - w / 2 - 30, y + h]], { fill: '#8E5A6A', lw: 6, seed: 1970, step: 30,
      hatch: { color: 'rgba(255,255,255,0.14)', gap: 26, angle: 0.8 } });
  }
  // ---------------- ep11+: city bus, challenge account panel, stops-of-room bar ----------------
  // city bus seen from the side (x = center, y = road line), face = 1 | -1
  function bus(ctx, x, y = FLOOR, s = 1, face = 1) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s * face, s);
    G.rrect(ctx, -330, -330, 660, 290, 26, { fill: '#2F6FB0', lw: 7, seed: 2100 });
    G.rrect(ctx, -330, -120, 660, 40, 4, { fill: '#E0B82F', lw: 4, seed: 2101 });
    for (let k = 0; k < 5; k++) G.rrect(ctx, -300 + k * 115, -300, 95, 110, 8, { fill: 'rgba(170,210,240,0.55)', lw: 5, seed: 2102 + k });
    G.rrect(ctx, 250, -300, 60, 220, 6, { fill: '#1C2A40', lw: 5, seed: 2108 });
    G.text(ctx, '14', -240, -165, { size: 40, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: CREAM });
    for (const wx of [-200, 190]) { G.ellipse(ctx, wx, -36, 48, 48, { fill: '#2A2622', lw: 6, seed: 2110 + wx }); G.ellipse(ctx, wx, -36, 18, 18, { fill: '#8A8A8A', lw: 3, seed: 2111 + wx }); }
    ctx.restore();
  }
  // prop-challenge account page (generic, no brand). o: bal, start (50000), target (+3000), floor (max-loss level),
  // show: {target, floor, bal, readout}, floorGhost (dashed expected floor), title, q (question on the max-loss readout)
  function accountPanel(ctx, t, o = {}) {
    black(ctx, '#0E1118');
    const start = o.start ?? 50000, tgt = start + (o.target ?? 3000), floor = o.floor ?? start - 2000, bal = o.bal ?? start, sh = o.show || {};
    const fmt = (v) => '$' + Math.round(v).toLocaleString('en-US');
    G.rrect(ctx, 90, 250, 800, 880, 26, { fill: '#141925', lw: 6, stroke: '#3A4258', seed: 2120 });
    G.text(ctx, o.title || 'CHALLENGE #5 · PRACTICE', 490, 310, { size: 34, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#9AA3B8', maxW: 740 });
    G.text(ctx, 'BALANCE', 490, 375, { size: 28, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#9AA3B8' });
    G.text(ctx, fmt(bal), 490, 445, { size: 84, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: bal > start ? GRN : bal < start ? RED : CREAM, stroke: INK, strokeW: 8 });
    const lo = start - 2600, hi = tgt + 400, Y = (v) => 960 - (v - lo) / (hi - lo) * 420;
    const lvl = (v, col, txt, dash, below) => { const yy = Y(v), ty = below ? yy + 26 : yy - 26; ctx.save(); if (dash) ctx.setLineDash([16, 12]); ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(130, yy); ctx.lineTo(850, yy); ctx.stroke(); ctx.restore();
      G.text(ctx, txt, 140, ty, { size: 28, baseline: 'middle', fam: 'Bungee', weight: 400, color: col, stroke: INK, strokeW: 5 }); G.text(ctx, fmt(v), 840, ty, { size: 28, align: 'right', baseline: 'middle', fam: 'Bungee', weight: 400, color: col, stroke: INK, strokeW: 5 }); };
    lvl(start, '#5A6278', 'START', true);
    if (sh.target) lvl(tgt, GRN, 'PROFIT TARGET');
    if (o.floorGhost !== undefined) lvl(o.floorGhost, '#7A5A64', 'EXPECTED', true, true);
    if (sh.floor) lvl(floor, RED, 'MAX LOSS');
    if (sh.bal) { const yy = Y(bal); G.ellipse(ctx, 680, yy, 22, 22, { fill: GOLD, lw: 5, seed: 2121 }); G.text(ctx, 'YOU', 620, yy, { size: 30, align: 'right', baseline: 'middle', fam: 'Bungee', weight: 400, color: GOLD, stroke: INK, strokeW: 5 }); }
    if (sh.readout) {
      G.text(ctx, 'TO TARGET  ' + fmt(tgt - bal), 490, 1030, { size: 36, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: GRN });
      G.text(ctx, 'TO MAX LOSS  ' + fmt(bal - floor) + (o.q ? ' ?' : ''), 490, 1085, { size: 36, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: RED });
    }
  }
  // a max-loss budget cut into n stops of equal size; k = 0..1 reveal; o.title, o.sub, o.col
  function stopsBar(ctx, t, n, k = 1, o = {}) {
    black(ctx, '#0E1118');
    G.text(ctx, o.title || 'MAX LOSS $2,000', 490, 380, { size: 54, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: CREAM });
    if (o.sub) G.text(ctx, o.sub, 490, 460, { size: 38, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#9AA3B8', maxW: 880 });
    const x0 = 110, w = 760, y = 580, h = 200, sw = w / n, m = Math.ceil(n * clamp(k) - 0.001);
    G.rrect(ctx, x0 - 10, y - 10, w + 20, h + 20, 16, { fill: '#1C2230', lw: 5, seed: 2130 });
    for (let i = 0; i < m; i++) G.rrect(ctx, x0 + i * sw + 3, y, sw - 6, h, 6, { fill: o.col || RED, lw: 3, seed: 2131 + i });
    if (k >= 1) { G.text(ctx, String(n), 490, 960, { size: 190, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: o.col || RED, stroke: INK, strokeW: 10 }); G.text(ctx, 'STOPS', 490, 1100, { size: 64, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: CREAM }); }
  }
  // ---------------- ep12+: trailing drawdown chart, parking lot, week bars ----------------
  // closing balance per point (days = [{lab, bal}]) with the max-loss line trailing the best close: floor = best - dd
  // (o.lock: floor never goes above this value, e.g. the starting balance). k = points revealed 0..1.
  // o: title, start, dd, lo, hi, ghost (dashed fixed start-dd line), room (bracket on the last shown point), floorLab
  function trailChart(ctx, t, days, k = 1, o = {}) {
    black(ctx, '#0E1118');
    const start = o.start ?? 50000, dd = o.dd ?? 2000, lo = o.lo ?? start - dd - 300, hi = o.hi ?? start + 900;
    const fmt = (v) => '$' + Math.round(v).toLocaleString('en-US'), sh = (v) => (v / 1000).toFixed(1) + 'K';
    const BG = { baseline: 'middle', fam: 'Bungee', weight: 400 };
    G.rrect(ctx, 70, 250, 840, 740, 26, { fill: '#141925', lw: 6, stroke: '#3A4258', seed: 2200 });
    G.text(ctx, o.title || 'TRAILING DRAWDOWN', 490, 312, { ...BG, size: 38, align: 'center', color: GOLD, maxW: 780 });
    const n = days.length, x0 = 230, x1 = 840, y0 = 470, y1 = 880;
    const X = (i) => (n > 1 ? x0 + i * (x1 - x0) / (n - 1) : (x0 + x1) / 2), Y = (v) => y1 - (v - lo) / (hi - lo) * (y1 - y0);
    for (const v of o.ticks || [start - dd, start, start + 600]) { ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0 - 20, Y(v)); ctx.lineTo(x1 + 30, Y(v)); ctx.stroke(); G.text(ctx, sh(v), x0 - 34, Y(v), { ...BG, size: 24, align: 'right', color: '#6A7288' }); }
    let best = -Infinity; const fl = days.map((d) => { best = Math.max(best, d.bal); return d.floor ?? Math.min(o.lock ?? Infinity, best - dd); });
    const m = Math.max(1, Math.ceil(n * clamp(k) - 0.001));
    if (o.ghost) { ctx.save(); ctx.setLineDash([14, 10]); ctx.strokeStyle = '#7A5A64'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x0 - 20, Y(start - dd)); ctx.lineTo(x1 + 30, Y(start - dd)); ctx.stroke(); ctx.restore(); G.text(ctx, 'FIXED?', x1 + 20, Y(start - dd) + 30, { ...BG, size: 24, align: 'right', color: '#9A7A84' }); }
    ctx.save(); ctx.strokeStyle = RED; ctx.lineWidth = 8; ctx.lineJoin = 'round'; ctx.beginPath();
    for (let i = 0; i < m; i++) { const xa = X(i), xb = i < m - 1 ? X(i + 1) : Math.min(x1 + 30, X(i) + 40); i ? ctx.lineTo(xa, Y(fl[i])) : ctx.moveTo(xa - 20, Y(fl[i])); ctx.lineTo(xb, Y(fl[i])); }
    ctx.stroke(); ctx.restore();
    G.text(ctx, 'MAX LOSS', x0 - 10, Y(fl[0]) + 30, { ...BG, size: 24, color: RED, stroke: INK, strokeW: 5 });
    ctx.save(); ctx.strokeStyle = GOLD; ctx.lineWidth = 6; ctx.beginPath(); for (let i = 0; i < m; i++) i ? ctx.lineTo(X(i), Y(days[i].bal)) : ctx.moveTo(X(i), Y(days[i].bal)); ctx.stroke(); ctx.restore();
    for (let i = 0; i < m; i++) { G.ellipse(ctx, X(i), Y(days[i].bal), 15, 15, { fill: GOLD, lw: 4, seed: 2201 + i }); G.text(ctx, days[i].lab, X(i), y1 + 56, { ...BG, size: 24, align: 'center', color: '#9AA3B8' }); }
    const L = m - 1, bal = days[L].bal, f = fl[L];
    if (o.floorLab !== false) G.text(ctx, fmt(f), Math.min(X(L), x1 - 40), Y(f) - 28, { ...BG, size: 28, align: 'center', color: RED, stroke: INK, strokeW: 6 });
    if (o.balLab) G.text(ctx, fmt(bal), Math.min(X(L), x1 - 40), Y(bal) - 40, { ...BG, size: 28, align: 'center', color: GOLD, stroke: INK, strokeW: 6 });
    if (o.room) { const rx = X(L) - 46, ya = Y(bal) + 22, yb = Y(f) - 8; ctx.save(); ctx.strokeStyle = CREAM; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(rx, ya); ctx.lineTo(rx, yb); ctx.moveTo(rx - 14, ya + 16); ctx.lineTo(rx, ya); ctx.lineTo(rx + 14, ya + 16); ctx.moveTo(rx - 14, yb - 16); ctx.lineTo(rx, yb); ctx.lineTo(rx + 14, yb - 16); ctx.stroke(); ctx.restore();
      G.text(ctx, 'ROOM', rx - 22, (ya + yb) / 2 - 22, { ...BG, size: 30, align: 'right', color: CREAM, stroke: INK, strokeW: 6 }); G.text(ctx, fmt(bal - f), rx - 22, (ya + yb) / 2 + 22, { ...BG, size: 34, align: 'right', color: o.roomCol || CREAM, stroke: INK, strokeW: 6 }); }
  }
  // warehouse parking lot at night: wall with dock door, street light, an old car, parking lines
  function parkingLot(ctx, t) {
    ctx.fillStyle = '#0F1322'; ctx.fillRect(-300, -300, W + 600, H + 600);
    G.rrect(ctx, -40, 380, W + 80, 760, 0, { fill: '#2A2826', lw: 5, seed: 2210, hatch: { color: 'rgba(0,0,0,0.18)', gap: 40, angle: 0 } });
    G.rrect(ctx, 520, 600, 380, 540, 6, { fill: '#3A3A40', lw: 6, seed: 2211, hatch: { color: 'rgba(255,255,255,0.06)', gap: 34, angle: 0 } });
    G.text(ctx, 'DOCK 4', 710, 560, { size: 40, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#E0B82F' });
    G.rrect(ctx, 150, 300, 16, 840, 4, { fill: '#4A4A50', lw: 4, seed: 2212 }); G.rrect(ctx, 120, 290, 120, 30, 8, { fill: '#5A5A60', lw: 4, seed: 2213 });
    ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(200, 330, 10, 220, 800, 700); g.addColorStop(0, 'rgba(255,200,120,0.45)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(-100, 300, 900, 1100); ctx.restore();
    G.rrect(ctx, -40, 1140, W + 80, H, 0, { fill: '#1E1F24', lw: 5, seed: 2214 });
    for (let k = 0; k < 4; k++) G.line(ctx, [[60 + k * 300, 1160], [10 + k * 300, 1400]], { color: 'rgba(240,230,200,0.5)', lw: 6, seed: 2215 + k });
  }
  // a work week as bars with day names; vals in $, 0 = no trade. k = reveal 0..1, o.title, o.total
  function weekBars(ctx, t, vals, k = 1, o = {}) {
    black(ctx, '#0E1118');
    const days = o.days || ['MON', 'TUE', 'WED', 'THU', 'FRI'], n = vals.length, bw = 820 / n, base = o.base ?? 640, maxV = o.max || Math.max(...vals.map(Math.abs), 1), sc = 240 / maxV;
    const BG = { baseline: 'middle', fam: 'Bungee', weight: 400, align: 'center' };
    if (o.title) G.text(ctx, o.title, 490, 340, { ...BG, size: 50, color: CREAM });
    G.line(ctx, [[80, base], [900, base]], { color: '#5A5A70', lw: 4, seed: 2220 });
    const m = Math.ceil(n * clamp(k) - 0.001);
    for (let i = 0; i < m; i++) { const v = vals[i], hh = Math.abs(v) * sc, cx = 80 + i * bw + bw / 2;
      if (v) { ctx.fillStyle = v > 0 ? GRN : RED; ctx.fillRect(cx - bw * 0.35, v > 0 ? base - hh : base, bw * 0.7, hh); }
      G.text(ctx, v ? (v > 0 ? '+' : '-') + Math.abs(v) : 'NO TRADE', cx, v > 0 ? base - hh - 34 : v < 0 ? base + hh + 34 : base - 34, { ...BG, size: v ? 36 : 22, color: v > 0 ? GRN : v < 0 ? RED : '#9AA3B8' }); }
    days.slice(0, n).forEach((d, i) => G.text(ctx, d, 80 + i * bw + bw / 2, o.dayY ?? 1000, { ...BG, size: 30, color: i < m ? '#9AA3B8' : '#3A3F50' }));
    if (o.total && m >= n) { const tot = vals.reduce((a, b) => a + b, 0); G.text(ctx, 'WEEK ' + (tot >= 0 ? '+$' : '-$') + Math.abs(tot), 490, o.totalY ?? 1090, { ...BG, size: 60, color: tot >= 0 ? GRN : RED, stroke: INK, strokeW: 8 }); }
  }
  // ---------------- ep13+: news day (economic calendar, data print card, release whipsaw path) ----------------
  // economic calendar list. rows = [{time, ev, imp: 'high'|'med'|'low', sub}], k = rows revealed 0..1, o.title, o.hi (index to ring)
  function econCalendar(ctx, t, rows, k = 1, o = {}) {
    black(ctx, '#0E1118');
    const BG = { baseline: 'middle', fam: 'Bungee', weight: 400 };
    G.rrect(ctx, 70, 250, 840, 220 + rows.length * 150, 26, { fill: '#141925', lw: 6, stroke: '#3A4258', seed: 2300 });
    G.text(ctx, o.title || 'ECONOMIC CALENDAR', 490, 312, { ...BG, size: 38, align: 'center', color: GOLD, maxW: 780 });
    if (o.sub) G.text(ctx, o.sub, 490, 370, { ...BG, size: 26, align: 'center', color: '#9AA3B8', maxW: 780 });
    const m = Math.ceil(rows.length * clamp(k) - 0.001), IC = { high: RED, med: '#E0A23F', low: '#5A6278' };
    for (let i = 0; i < m; i++) { const r = rows[i], y = 470 + i * 150;
      G.rrect(ctx, 100, y - 60, 780, 120, 14, { fill: i === o.hi ? '#2A1A22' : '#1A2030', lw: 4, stroke: i === o.hi ? RED : '#2A3248', seed: 2301 + i });
      G.text(ctx, r.time, 130, y, { ...BG, size: 30, color: CREAM });
      G.text(ctx, r.ev, 330, r.sub ? y - 18 : y, { ...BG, size: 30, color: CREAM, maxW: 430 });
      if (r.sub) G.text(ctx, r.sub, 330, y + 26, { ...BG, size: 20, color: '#9AA3B8', maxW: 430 });
      for (let d = 0; d < 3; d++) G.ellipse(ctx, 790 + d * 30, y, 11, 11, { fill: d < ({ high: 3, med: 2, low: 1 })[r.imp] ? IC[r.imp] : '#2A3248', lw: 2, seed: 2310 + i * 3 + d }); }
  }
  // economic data release: forecast vs actual. o: title, exp, act, showAct (bool), verdict, verdictCol
  function newsPrint(ctx, t, o = {}) {
    black(ctx, '#0E1118');
    const BG = { baseline: 'middle', fam: 'Bungee', weight: 400, align: 'center' };
    G.rrect(ctx, 110, 300, 760, 700, 26, { fill: '#141925', lw: 6, stroke: '#3A4258', seed: 2320 });
    G.text(ctx, o.title || 'CPI · MONTH OVER MONTH', 490, 370, { ...BG, size: 34, color: '#9AA3B8', maxW: 700 });
    G.text(ctx, 'FORECAST', 300, 470, { ...BG, size: 30, color: '#9AA3B8' }); G.text(ctx, o.exp || '0.3%', 300, 580, { ...BG, size: 96, color: CREAM, stroke: INK, strokeW: 8 });
    G.text(ctx, 'ACTUAL', 680, 470, { ...BG, size: 30, color: '#9AA3B8' });
    G.text(ctx, o.showAct ? o.act || '0.4%' : '?', 680, 580, { ...BG, size: 96, color: o.showAct ? RED : '#5A6278', stroke: INK, strokeW: 8 });
    G.line(ctx, [[490, 450], [490, 640]], { color: '#3A4258', lw: 4, seed: 2321 });
    if (o.verdict) G.text(ctx, o.verdict, 490, 800, { ...BG, size: 54, color: o.verdictCol || RED, stroke: INK, strokeW: 8, maxW: 700 });
  }
  // a release whipsaw: flat into 8:30 (index ~13), one-minute flush, then a rip higher, then chop
  const D_CPI = (() => { const d = pathData(1301, 44, kp([[0, 0.56], [0.3, 0.57], [0.335, 0.3], [0.37, 0.2], [0.62, 0.84], [0.75, 0.72], [0.86, 0.8], [1, 0.74]]), 0.012); d[13].h = Math.max(d[13].h, 0.68); d[13].v = 6; d[14].v = 5; return d; })();
  const CPI_I = 13;
  // ---------------- ep14+: hospital room, heart monitor, envelope, soup pot ----------------
  CAST.okaforBed = { ...CAST.okafor, shirt: '#9CC3D8' };
  CAST.lead = { outfit: 'tee', shirt: '#2F6FB0', bottoms: 'pants', shorts: '#2B2F3A', skin: '#C98A62', hair: '#1C1715', hairStyle: 'short', shoes: '#22242C' };
  // ECG trace inside a box (x,y = top-left). bpm-ish speed, flat = no beats
  function ecg(ctx, t, x, y, w, h, o = {}) {
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    ctx.strokeStyle = o.col || GRN; ctx.lineWidth = o.lw || 5; ctx.shadowColor = o.col || GRN; ctx.shadowBlur = 10; ctx.beginPath();
    const per = o.per || 220, sp = o.speed || 260, mid = y + h * 0.6;
    for (let px = 0; px <= w; px += 4) { const ph = ((px + t * sp) % per) / per; let v = 0;
      if (!o.flat) { if (ph > 0.3 && ph < 0.34) v = -0.12; else if (ph > 0.4 && ph < 0.44) v = 0.15 - (ph - 0.4) * 2; else if (ph >= 0.44 && ph < 0.48) v = -0.9 + (ph - 0.44) * 20; else if (ph >= 0.48 && ph < 0.52) v = 0.35; else if (ph > 0.62 && ph < 0.72) v = -0.18 * Math.sin((ph - 0.62) / 0.1 * Math.PI); }
      const yy = mid + v * h * 0.45; px ? ctx.lineTo(x + px, yy) : ctx.moveTo(x + px, yy); }
    ctx.stroke(); ctx.restore();
  }
  // hospital room: pale wall, window with blinds, heart monitor on a stand, IV pole, bed (behind the patient).
  // Draw the patient (P(..., 'okaforBed', 640, 1100, {pose:'sit'})) and then bedFront(ctx).
  function hospital(ctx, t, o = {}) {
    ctx.fillStyle = '#2C3A44'; ctx.fillRect(-300, -300, W + 600, H + 600);
    G.rrect(ctx, -40, 160, W + 80, 1100, 0, { fill: '#3E5260', lw: 4, seed: 2400 });
    G.rrect(ctx, -40, 820, W + 80, 30, 0, { fill: '#5A7282', lw: 4, seed: 2401 });
    G.rrect(ctx, 80, 300, 330, 380, 8, { fill: o.night ? '#121A2E' : '#8FB2CC', lw: 7, seed: 2402 });
    for (let k = 0; k < 9; k++) G.line(ctx, [[86, 320 + k * 40], [404, 320 + k * 40]], { color: 'rgba(230,236,240,0.55)', lw: 5, seed: 2403 + k });
    // monitor
    G.rrect(ctx, 830, 520, 26, 700, 4, { fill: '#6A7684', lw: 4, seed: 2410 });
    G.rrect(ctx, 700, 330, 260, 210, 16, { fill: '#1A1E26', lw: 6, seed: 2411 });
    ctx.fillStyle = '#05080C'; ctx.fillRect(718, 350, 224, 140);
    ecg(ctx, t, 718, 350, 224, 140, { flat: o.flat });
    G.text(ctx, o.bpm || '72', 930, 512, { size: 26, align: 'right', baseline: 'middle', fam: 'Bungee', weight: 400, color: GRN });
    G.text(ctx, '♥', 740, 512, { size: 26, baseline: 'middle', fam: 'Inter', weight: 700, color: (t * 1.2) % 1 < 0.2 ? RED : '#5A2A30' });
    // IV pole
    G.rrect(ctx, 470, 300, 12, 920, 4, { fill: '#9AA3B0', lw: 3, seed: 2420 });
    G.rrect(ctx, 440, 330, 70, 110, 18, { fill: 'rgba(200,230,250,0.6)', lw: 4, seed: 2421 });
    // bed head + mattress + pillow (behind patient)
    G.rrect(ctx, 500, 780, 420, 360, 20, { fill: '#C8D2DA', lw: 6, seed: 2430 });
    G.ellipse(ctx, 680, 880, 150, 60, { fill: '#F2F4F6', lw: 5, seed: 2431 });
    G.rrect(ctx, -40, 1220, W + 80, H, 0, { fill: '#56646E', lw: 5, seed: 2432, hatch: { color: 'rgba(0,0,0,0.12)', gap: 60, angle: 0 } });
  }
  // the blanket/bed front, drawn over a patient sitting at about x 640, y 1100
  function bedFront(ctx, x = 680) {
    G.rrect(ctx, x - 260, 1040, 560, 120, 30, { fill: '#E8ECEF', lw: 6, seed: 2440 });
    G.rrect(ctx, x - 270, 1060, 580, 150, 20, { fill: '#7FA6C2', lw: 6, seed: 2441, hatch: { color: 'rgba(255,255,255,0.18)', gap: 22, angle: 0.6 } });
    G.rrect(ctx, x - 280, 1200, 600, 30, 6, { fill: '#9AA3B0', lw: 5, seed: 2442 });
    G.rrect(ctx, x - 270, 1226, 580, 110, 6, { fill: '#B8C2CA', lw: 5, seed: 2444 });
    for (const lx of [x - 250, x + 270]) G.rrect(ctx, lx, 1330, 20, 50, 4, { fill: '#9AA3B0', lw: 4, seed: 2443 + lx });
  }
  // sealed envelope with a name in handwriting; o.rot, o.glow
  function envelope(ctx, x, y, s = 1, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? -0.05); ctx.scale(s, s);
    if (o.glow) { ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(0, 0, 40, 0, 0, 520); g.addColorStop(0, `rgba(255,210,140,${0.35 * o.glow})`); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(-600, -600, 1200, 1200); ctx.restore(); }
    G.rrect(ctx, -300, -190, 600, 380, 10, { fill: '#EDE3CC', lw: 7, seed: 2450 });
    G.line(ctx, [[-296, -186], [0, 40], [296, -186]], { color: '#B8A884', lw: 6, seed: 2451 });
    G.ellipse(ctx, 0, 40, 46, 46, { fill: '#8A1E1E', lw: 4, seed: 2452 });
    G.text(ctx, 'O', 0, 42, { size: 44, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#D86A5A' });
    G.text(ctx, o.name || 'LEO', 0, 120, { size: 64, align: 'center', baseline: 'middle', fam: 'Permanent Marker', weight: 400, color: '#1E3A8A' });
    ctx.restore();
  }
  // a big soup pot (x,y = bottom center)
  function soupPot(ctx, t, x, y, s = 1) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    G.rrect(ctx, -110, -140, 220, 140, 26, { fill: '#3E8A5A', lw: 6, seed: 2460 });
    G.rrect(ctx, -125, -160, 250, 30, 10, { fill: '#2E6A44', lw: 5, seed: 2461 });
    for (const sx of [-1, 1]) G.rrect(ctx, sx * 128 - 18, -120, 36, 22, 8, { fill: '#2E6A44', lw: 4, seed: 2462 + sx });
    for (let k = 0; k < 3; k++) { ctx.strokeStyle = 'rgba(240,240,240,0.5)'; ctx.lineWidth = 5; ctx.beginPath(); for (let j = 0; j < 10; j++) { const yy = -175 - j * 12, xx = -40 + k * 40 + Math.sin(j * 0.7 + t * 3 + k) * 10; j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
    ctx.restore();
  }
  // ---------------- ep15+: handwritten letter ----------------
  // an unfolded handwritten letter. lines = [text | [text, color]], k = 0..1 writes the text in, o.title (top-right note), o.done = lines already fully shown
  function letter(ctx, t, lines, k = 1, o = {}) {
    black(ctx, o.bg || '#1A140E');
    ctx.save(); ctx.translate(500, 780); ctx.rotate(o.rot ?? -0.025);
    G.rrect(ctx, -400, -500, 800, 1000, 8, { fill: '#F1E8D2', lw: 7, seed: 2500 });
    G.line(ctx, [[-396, -10], [396, -10]], { color: 'rgba(120,100,60,0.25)', lw: 3, seed: 2501 });
    if (o.title) G.text(ctx, o.title, 360, -440, { size: 30, align: 'right', baseline: 'middle', fam: 'Permanent Marker', weight: 400, color: '#8A7A5A' });
    const L = lines.map((l) => (Array.isArray(l) ? l : [l, '#1E3A8A'])), done = o.done || 0, tot = L.slice(done).reduce((a, l) => a + l[0].length, 0);
    let left = Math.ceil(tot * clamp(k));
    L.forEach(([txt, col], i) => {
      const n = i < done ? txt.length : Math.max(0, Math.min(txt.length, left)); if (i >= done) left -= txt.length;
      if (n > 0) G.text(ctx, txt.slice(0, n), -340, (o.top ?? -360) + i * (o.gap || 100), { size: o.size || 54, baseline: 'middle', fam: 'Permanent Marker', weight: 400, color: col, maxW: 690 });
    });
    if (o.sign) G.text(ctx, o.sign, 340, 420, { size: 50, align: 'right', baseline: 'middle', fam: 'Permanent Marker', weight: 400, color: '#1E3A8A' });
    ctx.restore();
  }
  // ---------------- ep16+: order entry size box, funded payout panel ----------------
  // order entry: QTY box (o.qty string, o.cursor blinks), then risk per 10-pt stop on micros ($2/pt), room and stops of room.
  // o.room (default 2000), o.title
  function orderEntry(ctx, t, o = {}) {
    black(ctx, '#0E1118');
    const BG = { baseline: 'middle', fam: 'Bungee', weight: 400 }, room = o.room ?? 2000, qs = String(o.qty ?? ''), q = parseInt(qs, 10) || 0;
    G.rrect(ctx, 110, 280, 760, 900, 24, { fill: '#141925', lw: 6, stroke: '#3A4258', seed: 2600 });
    G.text(ctx, o.title || 'ORDER · MNQ MICRO', 490, 350, { ...BG, size: 40, align: 'center', color: GOLD, maxW: 700 });
    G.text(ctx, 'QTY', 170, 490, { ...BG, size: 44, color: '#9AA3B8' });
    G.rrect(ctx, 330, 420, 400, 140, 16, { fill: '#0B0E16', lw: 5, stroke: q >= 10 ? RED : '#5A6278', seed: 2601 });
    G.text(ctx, qs, 530, 494, { ...BG, size: 110, align: 'center', color: q >= 10 ? RED : CREAM, stroke: INK, strokeW: 8 });
    if (o.cursor && (t * 2) % 1 < 0.55) { const cx = 530 + qs.length * 40 + 12; ctx.fillStyle = CREAM; ctx.fillRect(cx, 448, 8, 90); }
    if (q > 0 && o.math !== false) {
      const risk = q * 20, n = Math.floor(room / risk), fmt = (v) => '$' + v.toLocaleString('en-US');
      const rows = [['RISK / STOP', fmt(risk), q >= 10 ? RED : CREAM], ['ROOM', fmt(room), CREAM], ['STOPS OF ROOM', String(n), n >= 20 ? GRN : RED]];
      rows.forEach(([a, b, col], i) => { const y = 680 + i * 130; G.rrect(ctx, 150, y - 50, 680, 100, 14, { fill: '#1C2230', lw: 4, stroke: i === 2 ? col : '#2A3248', seed: 2602 + i });
        G.text(ctx, a, 180, y, { ...BG, size: 34, color: '#9AA3B8' }); G.text(ctx, b, 800, y, { ...BG, size: 48, align: 'right', color: col }); });
    }
    G.text(ctx, '10-PT STOP · $2 / PT / MICRO', 490, 1110, { ...BG, size: 26, align: 'center', color: '#5A6278' });
  }
  // funded account payout page (generic, no brand). o: bal, have (winning days), need, k (0..1 days fill), on (button lit), amount (text)
  function payoutPanel(ctx, t, o = {}) {
    black(ctx, '#0E1118');
    const BG = { baseline: 'middle', fam: 'Bungee', weight: 400, align: 'center' }, have = o.have ?? 0, need = o.need ?? 5, fmt = (v) => '$' + Math.round(v).toLocaleString('en-US');
    G.rrect(ctx, 90, 250, 800, 900, 26, { fill: '#141925', lw: 6, stroke: '#3A4258', seed: 2620 });
    G.text(ctx, o.title || 'FUNDED ACCOUNT · PAYOUTS', 490, 310, { ...BG, size: 34, color: '#9AA3B8', maxW: 740 });
    G.text(ctx, 'BALANCE', 490, 375, { ...BG, size: 28, color: '#9AA3B8' });
    G.text(ctx, fmt(o.bal ?? 50000), 490, 445, { ...BG, size: 84, color: (o.bal ?? 50000) > 50000 ? GRN : CREAM, stroke: INK, strokeW: 8 });
    G.text(ctx, 'WINNING DAYS', 490, 560, { ...BG, size: 30, color: '#9AA3B8' });
    const tot = Math.max(have, need), m = Math.floor(have * clamp(o.k ?? 1) + 0.001);
    for (let i = 0; i < tot; i++) { const x = 490 + (i - (tot - 1) / 2) * 105; G.ellipse(ctx, x, 650, 40, 40, { fill: i < m ? '#2E7D4F' : '#1C2230', lw: 5, stroke: i < need ? '#5A6278' : GOLD, seed: 2621 + i }); if (i < m) G.text(ctx, '✓', x, 652, { ...BG, size: 40, color: CREAM }); }
    G.text(ctx, `${m} / ${need}`, 490, 740, { ...BG, size: 44, color: m >= need ? GRN : CREAM });
    if (o.amount) G.text(ctx, 'AMOUNT  ' + o.amount, 490, 840, { ...BG, size: 44, color: GOLD, stroke: INK, strokeW: 6 });
    const on = !!o.on;
    if (on) { ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(490, 970, 20, 490, 970, 420); g.addColorStop(0, `rgba(80,230,140,${0.35 + 0.15 * Math.sin(t * 6)})`); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 600, W, 800); ctx.restore(); }
    G.rrect(ctx, 190, 905, 600, 130, 65, { fill: on ? '#2E9D5F' : '#2A2F3C', lw: 6, seed: 2630 });
    G.text(ctx, 'REQUEST PAYOUT', 490, 972, { ...BG, size: 46, color: on ? CREAM : '#5A6278' });
  }
  // ---------------- ep17+: grocery bag, bank app on a phone, open fridge ----------------
  // paper grocery bag (x,y = bottom center) with items peeking out; o.items = ['bread','leaf','bottle','egg'] subset
  function groceryBag(ctx, x, y, s = 1, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.rot || 0);
    const it = o.items || ['bread', 'leaf', 'bottle'];
    if (it.includes('bottle')) { G.rrect(ctx, 40, -400, 54, 190, 14, { fill: '#5E7A2E', lw: 5, seed: 2700 }); G.rrect(ctx, 52, -440, 30, 50, 6, { fill: '#C9A23A', lw: 4, seed: 2701 }); G.rrect(ctx, 44, -340, 46, 60, 4, { fill: '#F1E8D2', lw: 3, seed: 2702 }); }
    if (it.includes('bread')) G.rrect(ctx, -110, -360, 90, 160, 40, { fill: '#D9A35E', lw: 5, seed: 2703, hatch: { color: 'rgba(120,70,20,0.3)', gap: 26, angle: 0.8 } });
    if (it.includes('leaf')) for (let k = 0; k < 3; k++) G.ellipse(ctx, -10 + k * 22, -330 - k * 18, 26, 60, { fill: '#5FAE5A', lw: 4, seed: 2704 + k });
    if (it.includes('egg')) G.rrect(ctx, -70, -290, 150, 60, 10, { fill: '#E9DCC0', lw: 4, seed: 2707 });
    G.poly(ctx, [[-170, 0], [170, 0], [150, -300], [-150, -300]], { fill: '#C49A6C', lw: 6, seed: 2710, step: 30 });
    G.poly(ctx, [[-150, -300], [150, -300], [140, -270], [-140, -270]], { fill: '#A87E52', lw: 4, seed: 2711, step: 30 });
    G.line(ctx, [[-60, -150], [60, -150]], { color: 'rgba(80,50,20,0.35)', lw: 4, seed: 2712 });
    ctx.restore();
  }
  // banking app on a phone. o: bal (number), dep (deposit amount shown as a notification), k (0..1 notification slide), title
  function bankPhone(ctx, t, o = {}) {
    black(ctx, '#10131C');
    const fmt = (v) => '$' + Number(v).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    phone(ctx, 540, 800, 1.35, (c) => {
      c.fillStyle = '#F4EEE2'; c.fillRect(-205, -430, 410, 860); c.fillStyle = '#2D4A6E'; c.fillRect(-205, -430, 410, 110);
      G.text(c, o.title || 'MY BANK', 0, -365, { size: 32, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: CREAM });
      G.text(c, 'CHECKING', 0, -250, { size: 26, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#7A6A6A' });
      G.text(c, fmt(o.bal ?? 0), 0, -180, { size: 64, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: INK, maxW: 380 });
      for (let j = 0; j < 4; j++) { const yy = -60 + j * 90; G.line(c, [[-175, yy], [lerp(10, 120, (j * 37 % 10) / 10), yy]], { color: 'rgba(40,30,30,0.22)', lw: 8, seed: 2720 + j }); G.line(c, [[110, yy], [175, yy]], { color: 'rgba(40,30,30,0.22)', lw: 8, seed: 2725 + j }); }
      if (o.dep !== undefined) { const kk = clamp(o.k ?? 1), yy = lerp(-560, -300, ease.outCubic ? ease.outCubic(kk) : kk);
        G.rrect(c, -190, yy - 70, 380, 150, 24, { fill: '#1E2A22', lw: 5, seed: 2730 });
        G.text(c, 'DEPOSIT', -160, yy - 25, { size: 24, baseline: 'middle', fam: 'Bungee', weight: 400, color: '#9AA3B8' });
        G.text(c, '+' + fmt(o.dep), -160, yy + 30, { size: 46, baseline: 'middle', fam: 'Bungee', weight: 400, color: GRN }); }
    });
  }
  // an open fridge, almost empty: mustard + one lemon (o.full = stocked shelves)
  function fridge(ctx, t, o = {}) {
    black(ctx, '#151A24');
    G.rrect(ctx, 200, 260, 640, 1060, 30, { fill: '#DDE3E8', lw: 7, seed: 2740 });
    G.rrect(ctx, 240, 300, 560, 980, 16, { fill: '#F4F8FA', lw: 5, seed: 2741 });
    ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(520, 340, 20, 520, 600, 700); g.addColorStop(0, 'rgba(255,250,220,0.5)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
    for (let k = 0; k < 3; k++) G.line(ctx, [[250, 560 + k * 250], [790, 560 + k * 250]], { color: '#AAB6C0', lw: 7, seed: 2742 + k });
    G.rrect(ctx, 330, 670, 60, 140, 10, { fill: '#E8C22A', lw: 5, seed: 2746 }); G.rrect(ctx, 342, 630, 36, 44, 6, { fill: '#C23A2A', lw: 4, seed: 2747 });
    G.ellipse(ctx, 620, 1030, 54, 42, { fill: '#F2E04A', lw: 5, seed: 2748 });
    if (o.full) { for (let k = 0; k < 4; k++) G.rrect(ctx, 440 + k * 80, 440, 60, 110, 8, { fill: ['#E9DCC0', '#B5703C', '#5FAE5A', '#F4EEE2'][k], lw: 4, seed: 2750 + k }); G.rrect(ctx, 450, 740, 200, 60, 10, { fill: '#E9DCC0', lw: 4, seed: 2755 }); G.rrect(ctx, 300, 960, 180, 60, 10, { fill: '#D9A35E', lw: 4, seed: 2756 }); }
  }
  // ---------------- ep18+: credit card, money ledger ----------------
  // a credit card (x,y = center), o.rot, o.name
  function creditCard(ctx, x, y, s = 1, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? -0.08); ctx.scale(s, s);
    G.rrect(ctx, -170, -105, 340, 210, 18, { fill: o.col || '#C9A23A', lw: 6, seed: 2800 });
    G.rrect(ctx, -170, -62, 340, 34, 0, { fill: INK, lw: 0, seed: 2801 });
    G.rrect(ctx, -130, 0, 64, 46, 8, { fill: '#E8D9A0', lw: 4, seed: 2802 });
    G.text(ctx, '**** 4417', 40, 70, { size: 28, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: INK });
    if (o.name) G.text(ctx, o.name, 60, 24, { size: 26, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: INK });
    ctx.restore();
  }
  // money ledger on paper: rows = [[label, amount(number), note?]], k = rows revealed 0..1, o.title, o.total (draws a sum line)
  function ledger(ctx, t, rows, k = 1, o = {}) {
    black(ctx, o.bg || '#16130F');
    ctx.save(); ctx.translate(500, 800); ctx.rotate(-0.015);
    G.rrect(ctx, -420, -520, 840, 1040, 10, { fill: '#F4EEE2', lw: 7, seed: 2810 });
    for (let q = 0; q < 16; q++) G.line(ctx, [[-380, -380 + q * 60], [380, -380 + q * 60]], { color: 'rgba(80,120,200,0.28)', lw: 2, seed: 2811 + q });
    const PM = { baseline: 'middle', fam: 'Permanent Marker', weight: 400 };
    G.text(ctx, o.title || 'THE WHOLE LEDGER', 0, -450, { ...PM, size: 62, align: 'center', color: INK });
    const m = Math.ceil(rows.length * clamp(k) - 0.001), gap = o.gap || 104;
    rows.slice(0, m).forEach(([l, v, note], i) => { const yy = -320 + i * gap;
      G.text(ctx, l, -370, yy, { ...PM, size: 44, color: INK, maxW: 470 });
      G.text(ctx, (v < 0 ? '-$' : '+$') + Math.abs(v).toLocaleString('en-US'), 370, yy, { ...PM, size: 48, align: 'right', color: v < 0 ? '#B0283A' : '#1E7A44' });
      if (note) G.text(ctx, note, -370, yy + 42, { ...PM, size: 28, color: '#6A6A80', maxW: 600 }); });
    if (o.total && m >= rows.length) { const tot = rows.reduce((a, r) => a + r[1], 0), yy = -320 + rows.length * gap;
      G.line(ctx, [[-380, yy - 40], [380, yy - 40]], { color: INK, lw: 6, seed: 2830 });
      G.text(ctx, 'TOTAL', -370, yy + 10, { ...PM, size: 54, color: INK });
      G.text(ctx, (tot < 0 ? '-$' : '+$') + Math.abs(tot).toLocaleString('en-US'), 370, yy + 10, { ...PM, size: 64, align: 'right', color: tot < 0 ? '#B0283A' : '#1E7A44' }); }
    ctx.restore();
  }

  // ---------------- ep19+: a long with NO stop (adverse excursion) ----------------
  // kind 'win': goes against by `dd` points, then runs `up` points his way. kind 'lose': keeps falling to -`dd` points.
  function mkNoStop(seed, kind, o = {}) {
    const E = kind === 'win' ? 0.55 : 0.74, PT = 0.004, entryI = 11, n = 44, dd = o.dd ?? (kind === 'win' ? 60 : 140), up = o.up ?? 95;
    const P = kind === 'win' ? [[0, E + 0.06], [0.25, E], [0.5, E - dd * PT], [0.6, E - dd * PT * 0.7], [1, E + up * PT]]
      : [[0, E + 0.06], [0.25, E], [0.42, E - 60 * PT], [0.5, E - 45 * PT], [0.66, E - 90 * PT], [0.74, E - 75 * PT], [1, E - dd * PT]];
    const d = pathData(seed, n, kp(P), 0.02);
    d[entryI].c = E; for (let i = 1; i < n; i++) d[i].o = d[i - 1].c;
    for (const x of d) { x.h = Math.max(x.h, x.o, x.c); x.l = Math.min(x.l, x.o, x.c); }
    let minI = entryI + 1; for (let i = entryI + 1; i < n; i++) if (d[i].l < d[minI].l) minI = i;
    const low = kind === 'win' ? E - dd * PT : E - dd * PT;
    if (kind === 'win') { for (let i = entryI + 1; i < n; i++) d[i].l = Math.max(d[i].l, low); d[minI].l = low; const last = d[n - 1]; last.c = E + up * PT; for (let i = entryI + 1; i < n; i++) d[i].h = Math.min(d[i].h, last.c); last.h = last.c; }
    else { for (let i = entryI + 1; i < n; i++) d[i].l = Math.max(d[i].l, low); const last = d[n - 1]; last.c = low; last.l = low; minI = n - 1; }
    return { d, E, PT, entryI, minI, low, kind, dd, up, n };
  }
  const NS_WIN = mkNoStop(1901, 'win'), NS_LOSE = mkNoStop(1902, 'lose');
  // o: m, k (progress 0..1), title, usd ($ per point), marks [pts...] drawn as levels once reached, ask (big '?' where a stop would be), band
  function noStopScreen(ctx, t, o) {
    const m = o.m || NS_WIN, data = m.d, n = m.n, k = clamp(o.k ?? 1), shown = Math.max(1, Math.floor(n * k)), usd = o.usd ?? 20;
    const cur = data[Math.min(n, shown) - 1].c, pnl = shown > m.entryI ? Math.round((cur - m.E) / m.PT) * usd : undefined;
    screen(ctx, t, { data, upto: k, title: o.title || '', titleCol: o.titleCol || GOLD, pnl: o.pnl === false ? undefined : typeof o.pnl === 'number' ? o.pnl : pnl });
    const X = (i) => 80 + i * (920 / n) + 920 / n / 2, Y = (v) => 340 + 760 * (1 - v);
    const tag = (txt, x, y, col, al = 'center', sz = 30) => G.text(ctx, txt, x, y, { size: sz, align: al, baseline: 'middle', fam: 'Bungee', weight: 400, color: col, stroke: INK, strokeW: 6 });
    if (shown <= m.entryI) return;
    const ex = X(m.entryI), ey = Y(m.E);
    ctx.setLineDash([16, 10]); ctx.strokeStyle = CREAM; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(1000, ey); ctx.stroke(); ctx.setLineDash([]);
    G.ellipse(ctx, ex, ey, 18, 18, { fill: GRN, lw: 4, seed: 1910 }); tag('LONG', ex, ey - 52, CREAM);
    tag(o.noStop === false ? '' : 'STOP: NONE', 990, ey - 26, RED, 'right');
    let lo = m.E; for (let i = m.entryI + 1; i < shown; i++) lo = Math.min(lo, data[i].l);
    if (o.band !== false && lo < m.E - 0.01) { ctx.fillStyle = 'rgba(255,77,94,0.16)'; ctx.fillRect(ex, ey, 1000 - ex, Y(lo) - ey); const pts = Math.round((m.E - lo) / m.PT); if (!o.marks) tag('-' + pts + ' PTS', 990, Y(lo) + 30, RED, 'right'); }
    if (o.marks) o.marks.forEach((p) => { const lv = m.E - p * m.PT; if (lo > lv + 0.002) return; ctx.strokeStyle = RED; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(ex, Y(lv)); ctx.lineTo(1000, Y(lv)); ctx.stroke(); tag('-' + p + ' = -$' + (p * usd).toLocaleString('en-US'), 990, Y(lv) + 30, RED, 'right', 28); });
    if (m.kind === 'win' && shown >= n) { const hy = Y(data[n - 1].c); ctx.fillStyle = 'rgba(63,217,138,0.16)'; ctx.fillRect(ex, hy, 1000 - ex, ey - hy); tag('+' + m.up + ' PTS', 990, hy - 30, GRN, 'right'); }
    if (o.ask) { const a = clamp(o.ask); ctx.save(); ctx.globalAlpha = a; tag('?', X(m.minI), Y(m.low) + 120, GOLD, 'center', 150); ctx.restore(); }
  }
  // ---------------- ep20+: black car, two sides of a trade ----------------
  // long black sedan (Ray's car); x,y = ground centre
  function blackCar(ctx, x, y, s = 1) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    G.poly(ctx, [[-300, 0], [-300, -80], [-190, -96], [-120, -170], [130, -170], [200, -96], [300, -84], [300, 0]], { fill: '#15171D', lw: 6, seed: 2950, step: 24 });
    G.poly(ctx, [[-105, -158], [115, -158], [170, -100], [-160, -100]], { fill: '#3A4660', lw: 4, seed: 2951, step: 14 });
    G.line(ctx, [[5, -158], [5, -100]], { lw: 5, seed: 2952 });
    G.line(ctx, [[-290, -60], [290, -60]], { color: 'rgba(200,210,230,0.35)', lw: 4, seed: 2953 });
    G.rrect(ctx, 262, -78, 34, 18, 4, { fill: '#F2E2A0', lw: 3, seed: 2954 });
    for (const wx of [-180, 180]) { G.ellipse(ctx, wx, 0, 50, 50, { fill: '#0C0C10', lw: 5, seed: 2955 + wx }); G.ellipse(ctx, wx, 0, 22, 22, { fill: '#C9C9D0', lw: 3, seed: 2956 + wx }); }
    ctx.restore();
  }
  // one trade, two sides: o.k (0..1 build-in), o.price, o.reasons (0..1 seller reasons revealed), o.clearing (0..1 clearing house in the middle),
  // o.hideName (seller name ???), o.title, o.buyer / o.seller labels, o.buySub / o.sellSub, o.buyerWho / o.sellerWho (CAST keys)
  function twoSides(ctx, t, o = {}) {
    black(ctx, o.bg || '#101421');
    const k = clamp(o.k ?? 1), BG = 'Bungee', PM = 'Permanent Marker';
    const tx = (txt, x, y, sz, col, f = BG, al = 'center') => G.text(ctx, txt, x, y, { size: sz, align: al, baseline: 'middle', fam: f, weight: 400, color: col, maxW: 420 });
    tx(o.title || 'ONE TRADE', 540, 270, 60, GOLD);
    const box = (x, col, head, sub, seed, a) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; G.rrect(ctx, x - 210, 400, 420, 380, 24, { fill: '#1A2030', lw: 7, stroke: col, seed }); tx(head, x, 365, 46, col); tx(sub, x, 745, 32, CREAM); ctx.restore(); };
    box(250, GRN, o.buyer || 'BUYER', o.buySub || 'CLICKS BUY', 2960, clamp(k * 3));
    box(830, RED, o.seller || 'SELLER', o.hideName ? 'NAME: ???' : (o.sellSub || 'SELLS'), 2961, clamp(k * 3 - 1));
    if (k > 0.05) P(ctx, o.buyerWho || 'leoWork', 250, 700, { s: 0.62, mood: o.buyerMood || 'neutral', look: 0.5 });
    if (k > 0.4) { if (o.hideName) { G.ellipse(ctx, 830, 590, 70, 90, { fill: '#2A3040', lw: 5, seed: 2962 }); tx('?', 830, 590, 90, '#9AA3B8'); } else P(ctx, o.sellerWho || 'rival', 830, 700, { s: 0.62, mood: 'smirk', face: -1, look: -0.5 }); }
    if (k > 0.7) { const a = clamp((k - 0.7) / 0.3); ctx.save(); ctx.globalAlpha = a;
      const cl = clamp(o.clearing ?? 0);
      if (cl > 0) { G.rrect(ctx, 400, 860, 280, 130, 16, { fill: '#2D4A6E', lw: 6, seed: 2963 }); tx('CLEARING', 540, 905, 34, CREAM); tx('HOUSE', 540, 950, 34, CREAM);
        G.line(ctx, [[250, 790], [400, 920]], { color: GRN, lw: 7, seed: 2964 }); G.line(ctx, [[830, 790], [680, 920]], { color: RED, lw: 7, seed: 2965 }); }
      else { G.line(ctx, [[460, 590], [620, 590]], { color: CREAM, lw: 8, seed: 2966 }); G.poly(ctx, [[600, 565], [640, 590], [600, 615]], { fill: CREAM, lw: 0, seed: 2967, step: 8 }); }
      G.rrect(ctx, 380, cl > 0 ? 1010 : 860, 320, 100, 50, { fill: '#F4EEE2', lw: 6, seed: 2968 });
      tx(o.price || 'ONE PRICE', 540, (cl > 0 ? 1010 : 860) + 52, 40, INK);
      ctx.restore(); }
    const R = o.reasonList || ['KNOWS MORE?', 'HEDGING?', 'GETTING OUT?', 'STOP GOT HIT?'], rk = clamp(o.reasons ?? 0);
    R.forEach((r, i) => { if (i >= Math.floor(R.length * rk + 0.001)) return; tx(r, 830, 1030 + i * 62, 40, i === o.hiReason ? GOLD : CREAM, PM); });
    if (rk > 0) tx('WHY SELL TO ME?', 300, 1060, 44, GOLD, PM);
  }

  // ---------------- ep21+: contract tiles, cardboard math, incoming call ----------------
  // n micro-contract tiles in a grid (k = 0..1 revealed). o: title, sub, col, cols, foot
  function microsGrid(ctx, t, n, k = 1, o = {}) {
    black(ctx, o.bg || '#0E1118');
    const BG = { align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400 };
    G.text(ctx, o.title || n + ' MICROS', 490, 320, { ...BG, size: 64, color: o.col || CREAM, maxW: 900 });
    if (o.sub) G.text(ctx, o.sub, 490, 400, { ...BG, size: 36, color: '#9AA3B8', maxW: 880 });
    const cols = o.cols || (n <= 3 ? 3 : 6), tw = n <= 3 ? 220 : 120, th = n <= 3 ? 280 : 120, gap = n <= 3 ? 40 : 16;
    const rows = Math.ceil(n / cols), x0 = 490 - (cols * tw + (cols - 1) * gap) / 2, y0 = n <= 3 ? 560 : 500, m = Math.ceil(n * clamp(k) - 0.001);
    for (let i = 0; i < m; i++) { const cx = x0 + (i % cols) * (tw + gap), cy = y0 + Math.floor(i / cols) * (th + gap);
      G.rrect(ctx, cx, cy, tw, th, 12, { fill: '#1C2230', lw: 5, stroke: o.col || GRN, seed: 3100 + i });
      G.text(ctx, 'MNQ', cx + tw / 2, cy + th / 2, { ...BG, size: n <= 3 ? 50 : 28, color: o.col || GRN }); }
    if (o.foot && k >= 1) G.text(ctx, o.foot, 490, y0 + rows * (th + gap) + 70, { ...BG, size: 58, color: o.footCol || CREAM, stroke: INK, strokeW: 8, maxW: 900 });
  }
  // cardboard sheet in the break room with marker rows: rows = [[text, color?, size?]], show = rows visible, write = 0..1 of the last row
  function cardMath(ctx, t, rows, o = {}) {
    warehouse(ctx, t); dim(ctx, 0.35);
    ctx.save(); ctx.translate(520, 780); ctx.rotate(-0.012);
    G.rrect(ctx, -460, -500, 920, 1000, 8, { fill: '#C49A68', lw: 7, seed: 3120, hatch: { color: 'rgba(90,55,20,0.14)', gap: 16, angle: 0.05 } });
    G.rrect(ctx, -460, -500, 920, 70, 4, { fill: '#B48A58', lw: 5, seed: 3121 });
    const PM = { baseline: 'middle', fam: 'Permanent Marker', weight: 400 };
    G.text(ctx, o.title || 'TEN TIMES?', 0, -380, { ...PM, size: 74, align: 'center', color: '#1B1B26' });
    const show = o.show ?? rows.length, wr = clamp(o.write ?? 1), gap = o.gap || 96;
    rows.forEach(([txt, col, sz], i) => { if (i >= show) return; const part = i === show - 1 ? txt.slice(0, Math.ceil(txt.length * wr)) : txt;
      G.text(ctx, part, -400, -260 + i * gap, { ...PM, size: sz || 50, color: col || '#1B1B26', maxW: 800 }); });
    if (o.circle !== undefined && o.circle > 0) { const yy = -260 + o.circleRow * gap; ctx.strokeStyle = '#B0283A'; ctx.lineWidth = 8; ctx.beginPath();
      ctx.ellipse(o.circleX ?? 0, yy, o.circleW || 420, 58, -0.04, -Math.PI / 2, -Math.PI / 2 + clamp(o.circle) * Math.PI * 2); ctx.stroke(); }
    ctx.restore();
  }
  // phone ringing with an incoming call; o.name, o.sub, o.ring (true = pulsing), o.time
  function callScreen(ctx, t, o = {}) {
    black(ctx, '#0B0E16');
    phone(ctx, 540, 800, 1.35, (c) => {
      const g = c.createLinearGradient(0, -430, 0, 430); g.addColorStop(0, '#1E2638'); g.addColorStop(1, '#0E1118'); c.fillStyle = g; c.fillRect(-205, -430, 410, 860);
      const BG = { align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400 };
      if (o.time) G.text(c, o.time, 0, -380, { ...BG, size: 26, color: '#9AA3B8' });
      const pulse = o.ring ? 1 + 0.08 * Math.sin(t * 14) : 1;
      G.ellipse(c, 0, -170, 80 * pulse, 80 * pulse, { fill: '#2E3440', lw: 5, seed: 3130 });
      G.text(c, (o.name || 'RAY').slice(0, 1), 0, -168, { ...BG, size: 80, color: GOLD });
      G.text(c, o.name || 'RAY DELANEY', 0, -40, { ...BG, size: 36, color: CREAM, maxW: 380 });
      G.text(c, o.sub || 'INCOMING CALL', 0, 10, { ...BG, size: 22, color: '#9AA3B8' });
      G.ellipse(c, -100, 300, 46, 46, { fill: '#C0392B', lw: 4, seed: 3131 }); G.ellipse(c, 100, 300, 46, 46, { fill: '#2E7D4F', lw: 4, seed: 3132 });
    });
  }

  // ---------------- ep22+: opening range (high/low of the first 15 minutes), cardboard box sketch, R journal ----------------
  // kind: 'trend' (break above, keeps going), 'fake' (pokes above, falls back inside and down), 'wide' (huge box, chop inside),
  // 'down' (breaks below, then chops back), 'crash' (first minute falls more than a normal day). nb = candles in the box (9:30-9:45).
  function mkOR(seed, kind) {
    const nb = 8, n = 46;
    const S = {
      trend: { lo: 0.40, hi: 0.52, P: [[0, 0.46], [0.17, 0.47], [0.24, 0.5], [0.3, 0.58], [0.38, 0.56], [0.5, 0.66], [0.58, 0.63], [0.75, 0.78], [1, 0.9]] },
      fake: { lo: 0.42, hi: 0.54, P: [[0, 0.48], [0.17, 0.49], [0.3, 0.52], [0.42, 0.61], [0.5, 0.53], [0.6, 0.46], [0.75, 0.38], [1, 0.3]] },
      wide: { lo: 0.22, hi: 0.76, P: [[0, 0.5], [0.06, 0.74], [0.12, 0.25], [0.17, 0.6], [0.3, 0.4], [0.45, 0.62], [0.6, 0.38], [0.8, 0.58], [1, 0.47]] },
      down: { lo: 0.46, hi: 0.58, P: [[0, 0.52], [0.17, 0.5], [0.28, 0.47], [0.36, 0.38], [0.45, 0.44], [0.55, 0.5], [0.7, 0.45], [0.85, 0.52], [1, 0.49]] },
      crash: { lo: 0.62, hi: 0.9, P: [[0, 0.88], [0.025, 0.62], [0.08, 0.5], [0.15, 0.4], [0.3, 0.3], [0.5, 0.2], [0.7, 0.14], [1, 0.08]] },
    }[kind];
    const d = pathData(seed, n, kp(S.P), kind === 'crash' ? 0.02 : 0.016);
    if (kind !== 'crash') {
      for (let i = 0; i < nb; i++) { const c = d[i]; for (const f of ['o', 'c', 'h', 'l']) c[f] = clamp(c[f], S.lo, S.hi); }
      d[2].h = S.hi; d[5].l = S.lo; if (kind === 'wide') { d[3].h = S.hi; d[6].l = S.lo; }
    } else { d[0].o = 0.9; d[0].h = 0.9; d[0].c = 0.64; d[0].l = 0.62; d[0].v = 9; }
    for (let i = 1; i < n; i++) { d[i].o = d[i - 1].c; d[i].h = Math.max(d[i].h, d[i].o, d[i].c); d[i].l = Math.min(d[i].l, d[i].o, d[i].c); }
    const mid = (S.lo + S.hi) / 2;
    let bi = -1; for (let i = nb; i < n; i++) { if (kind === 'down' ? d[i].c < S.lo - 0.01 : d[i].c > S.hi + 0.01) { bi = i; break; } }
    const side = kind === 'down' ? 'short' : 'long', entry = bi >= 0 ? d[bi].c : 0, stop = mid, risk = Math.abs(entry - stop);
    const target = side === 'long' ? entry + 2 * risk : entry - 2 * risk;
    let hitI = -1, hit = '';
    if (bi >= 0 && kind !== 'wide' && kind !== 'crash') for (let i = bi + 1; i < n; i++) {
      const tgt = side === 'long' ? d[i].h >= target : d[i].l <= target, st = side === 'long' ? d[i].l <= stop : d[i].h >= stop;
      if (st) { hitI = i; hit = 'stop'; break; } if (tgt) { hitI = i; hit = 'target'; break; } }
    const view = { trend: [0.3, 0.95], fake: [0.2, 0.78], wide: [0.15, 0.85], down: [0.3, 0.68], crash: [0, 1] }[kind];
    return { d, nb, lo: S.lo, hi: S.hi, mid, bi, side, entry, stop, target, hitI, hit, kind, view };
  }
  const OR_TREND = mkOR(2201, 'trend'), OR_FAKE = mkOR(2202, 'fake'), OR_WIDE = mkOR(2203, 'wide'), OR_DOWN = mkOR(2204, 'down'), OR_CRASH = mkOR(2205, 'crash'), OR_TREND2 = mkOR(2207, 'trend');
  // o: m, k (0..1 candles shown), box (0..1 box draw), lines (extend high/low), brk (mark breakout), trade (entry/stop/target), width ('80 PTS'), title, pnl, fakeTag
  function orScreen(ctx, t, o) {
    const m = o.m || OR_TREND, full = m.d.length, k = clamp(o.k ?? 1), shown = Math.max(1, Math.floor(full * k));
    // zoom: o.span = candles across the screen (default all), o.view = [vmin, vmax] price window (default per kind)
    const n = o.span || full, [v0, v1] = o.view || m.view, V = (v) => (v - v0) / (v1 - v0);
    const data = m.d.slice(0, n).map((c) => ({ o: clamp(V(c.o), 0.005, 0.995), c: clamp(V(c.c), 0.005, 0.995), h: clamp(V(c.h), 0.005, 0.995), l: clamp(V(c.l), 0.005, 0.995), v: c.v }));
    screen(ctx, t, { data, upto: Math.min(1, shown / n + 1e-6), title: o.title || '', titleCol: o.titleCol || GOLD, pnl: o.pnl, sym: o.sym });
    const X = (i) => 80 + i * (920 / n) + 920 / n / 2, Y = (v) => 340 + 760 * (1 - V(v));
    ctx.save(); ctx.beginPath(); ctx.rect(60, 310, 960, 910); ctx.clip();
    const tag = (txt, x, y, col, al = 'center', sz = 30) => G.text(ctx, txt, x, y, { size: sz, align: al, baseline: 'middle', fam: 'Bungee', weight: 400, color: col, stroke: INK, strokeW: 6 });
    const bk = clamp(o.box ?? 0);
    if (bk > 0 && m.kind !== 'crash') {
      const x0 = X(0) - 920 / n / 2, x1 = X(m.nb - 1) + 920 / n / 2, y0 = Y(m.hi), y1 = Y(m.lo);
      ctx.save(); ctx.globalAlpha = bk; ctx.fillStyle = 'rgba(242,184,75,0.16)'; ctx.fillRect(x0, y0, (x1 - x0), y1 - y0);
      ctx.strokeStyle = GOLD; ctx.lineWidth = 5; ctx.strokeRect(x0, y0, (x1 - x0) * Math.min(1, bk * 1.4), y1 - y0); ctx.restore();
      tag('9:30', x0 + 6, y1 + 40, '#9AA3B8', 'left', 26); tag('9:45', x1, y1 + 40, '#9AA3B8', 'center', 26);
      if (o.lines !== false && bk >= 1) { ctx.setLineDash([14, 10]); ctx.lineWidth = 4;
        for (const [lv, col, txt] of [[m.hi, GRN, 'HIGH'], [m.lo, RED, 'LOW']]) { ctx.strokeStyle = col; ctx.beginPath(); ctx.moveTo(x1, Y(lv)); ctx.lineTo(1000, Y(lv)); ctx.stroke(); tag(txt, 990, Y(lv) + (txt === 'HIGH' ? -26 : 30), col, 'right', 26); }
        ctx.setLineDash([]); }
      if (o.width) { tag(o.width, (x0 + x1) / 2 + 150, (y0 + y1) / 2, GOLD, 'left', 40); ctx.strokeStyle = GOLD; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x1 + 30, y0 + 6); ctx.lineTo(x1 + 30, y1 - 6); ctx.stroke(); }
    }
    if (o.brk && m.bi >= 0 && shown > m.bi) { G.ellipse(ctx, X(m.bi), Y(m.d[m.bi].c), 38, 38, { fill: 'rgba(0,0,0,0)', stroke: CREAM, lw: 6, seed: 2210 }); tag('BREAKOUT', X(m.bi), Y(m.d[m.bi].c) + (m.side === 'short' ? 70 : -70), CREAM); }
    if (o.trade && m.bi >= 0 && shown > m.bi) {
      const ex = X(m.bi), hl = (lv, col, txt) => { ctx.setLineDash([16, 10]); ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(ex, Y(lv)); ctx.lineTo(1000, Y(lv)); ctx.stroke(); ctx.setLineDash([]); tag(txt, 990, Y(lv) - 24, col, 'right'); };
      hl(m.stop, RED, 'STOP · MIDDLE'); hl(m.target, GRN, 'TARGET 2R');
      G.ellipse(ctx, ex, Y(m.entry), 18, 18, { fill: m.side === 'short' ? RED : GRN, lw: 4, seed: 2211 });
      if (m.hitI >= 0 && shown > m.hitI) { const yy = m.hit === 'target' ? m.target : m.stop; G.ellipse(ctx, X(m.hitI), Y(yy), 34, 34, { fill: 'rgba(0,0,0,0)', stroke: m.hit === 'target' ? GRN : RED, lw: 6, seed: 2212 });
        tag(m.hit === 'target' ? '+2R' : '-1R', Math.min(900, X(m.hitI) + 70), Y(yy) + (m.hit === 'target' ? -50 : 60), m.hit === 'target' ? GRN : RED, 'center', 40); }
    }
    if (o.fakeTag && shown > m.bi + 3 && m.bi >= 0) tag('BACK INSIDE', X(Math.min(n - 4, m.bi + 6)), Y(m.mid) + 90, RED, 'center', 34);
    ctx.restore();
  }
  // marker sketch of an opening-range box on cardboard. k = 0..1: squiggle, then box, then labels
  function orCard(ctx, t, k = 1, o = {}) {
    warehouse(ctx, t); dim(ctx, 0.3);
    ctx.save(); ctx.translate(540, 760); ctx.rotate(-0.015);
    G.rrect(ctx, -460, -440, 920, 880, 8, { fill: '#C49A68', lw: 7, seed: 2220, hatch: { color: 'rgba(90,55,20,0.14)', gap: 16, angle: 0.05 } });
    G.rrect(ctx, -460, -440, 920, 70, 4, { fill: '#B48A58', lw: 5, seed: 2221 });
    const PM = { baseline: 'middle', fam: 'Permanent Marker', weight: 400 }, kk = clamp(k);
    G.text(ctx, o.title || 'OPENING RANGE', 0, -300, { ...PM, size: 70, align: 'center', color: '#1B1B26' });
    const f = (u) => u < 0.3 ? 60 * Math.sin(u * 60) * (1 - u) : (o.fake ? (u < 0.5 ? -60 - (u - 0.3) * 400 : -140 + (u - 0.5) * 700) : -60 - (u - 0.3) * 380);
    const pts = []; const nn = 70; for (let i = 0; i <= nn * Math.min(1, kk * 2); i++) { const u = i / nn; pts.push([-400 + u * 800, 140 + f(u)]); }
    if (pts.length > 1) G.line(ctx, pts, { lw: 9, color: '#1B1B26', seed: 2222 });
    const bk = clamp((kk - 0.4) / 0.3);
    if (bk > 0) { G.rrect(ctx, -400, 70, 240 * bk, 140, 4, { fill: 'rgba(242,184,75,0.0)', stroke: '#B0283A', lw: 9, seed: 2223 }); }
    if (kk > 0.75) { G.text(ctx, 'HIGH', -150, 60, { ...PM, size: 40, color: '#1E5A32' }); G.text(ctx, 'LOW', -150, 230, { ...PM, size: 40, color: '#8A1E1E' }); G.text(ctx, '9:30-9:45', -400, 290, { ...PM, size: 40, color: '#1B1B26' }); }
    ctx.restore();
  }
  // notebook page with a week in R: rows = [[day, text, r|null]]; k = rows shown
  function rWeek(ctx, t, rows, k = 1, o = {}) {
    black(ctx, o.bg || '#16130F');
    ctx.save(); ctx.translate(500, 800); ctx.rotate(-0.015);
    G.rrect(ctx, -420, -520, 840, 1040, 10, { fill: '#F4EEE2', lw: 7, seed: 2230 });
    for (let q = 0; q < 16; q++) G.line(ctx, [[-380, -380 + q * 60], [380, -380 + q * 60]], { color: 'rgba(80,120,200,0.28)', lw: 2, seed: 2231 + q });
    const PM = { baseline: 'middle', fam: 'Permanent Marker', weight: 400 };
    G.text(ctx, o.title || 'OPENING RANGE · PAPER', 0, -450, { ...PM, size: 54, align: 'center', color: INK, maxW: 780 });
    const m = Math.ceil(rows.length * clamp(k) - 0.001), gap = 120;
    rows.slice(0, m).forEach(([d, txt, r], i) => { const yy = -310 + i * gap;
      G.text(ctx, d, -370, yy, { ...PM, size: 46, color: INK }); G.text(ctx, txt, -230, yy, { ...PM, size: 36, color: '#5A5A70', maxW: 420 });
      G.text(ctx, r === null ? '—' : (r > 0 ? '+' : '') + r + 'R', 370, yy, { ...PM, size: 52, align: 'right', color: r === null ? '#5A5A70' : r < 0 ? '#B0283A' : '#1E7A44' }); });
    if (o.total && m >= rows.length) { const tot = rows.reduce((a, r) => a + (r[2] || 0), 0), yy = -310 + rows.length * gap;
      G.line(ctx, [[-380, yy - 50], [380, yy - 50]], { color: INK, lw: 6, seed: 2250 });
      G.text(ctx, 'WEEK', -370, yy + 10, { ...PM, size: 54, color: INK }); G.text(ctx, (tot > 0 ? '+' : '') + tot + 'R', 370, yy + 10, { ...PM, size: 64, align: 'right', color: tot < 0 ? '#B0283A' : '#1E7A44' });
      if (o.note) G.text(ctx, o.note, 0, yy + 120, { ...PM, size: 44, align: 'center', color: '#1E3A8A', maxW: 760 }); }
    ctx.restore();
  }
  // ---------------- ep23+: order-book spread, slippage through a stop, TV set ----------------
  // order book around the price: asks (sell orders) above, bids (buy orders) below. o.ticks = spread in ticks (1..12),
  // o.thin (0..1: fewer orders waiting, empty levels), o.title, o.note
  function spreadLadder(ctx, t, o = {}) {
    black(ctx, '#0E1118');
    const BG = { baseline: 'middle', fam: 'Bungee', weight: 400 }, ticks = Math.max(1, Math.round(o.ticks ?? 1)), thin = clamp(o.thin ?? 0);
    G.text(ctx, o.title || 'ORDER BOOK · NQ', 490, 300, { ...BG, size: 40, align: 'center', color: GOLD, maxW: 860 });
    G.text(ctx, 'SELL ORDERS', 250, 370, { ...BG, size: 26, align: 'center', color: RED }); G.text(ctx, 'BUY ORDERS', 730, 370, { ...BG, size: 26, align: 'center', color: GRN });
    const rows = 16, rh = 44, y0 = 410, mid = rows / 2, gapRows = Math.min(ticks - 1, 10);
    for (let r = 0; r < rows; r++) {
      const y = y0 + r * rh, ask = r < mid, dist = ask ? mid - 1 - r : r - mid;
      const inGap = dist < Math.ceil(gapRows / 2), price = (ask ? '+' : '-') + ((dist + 1) * 0.25).toFixed(2);
      G.text(ctx, price, 490, y + rh / 2, { ...BG, size: 22, align: 'center', color: '#5A6278' });
      if (inGap) continue;
      const hsh = Math.abs(Math.sin(r * 12.9898 + 3.1)) , empty = thin > 0 && hsh < thin * 0.6; if (empty) continue;
      const size = Math.round((8 + 30 * hsh) * (1 - 0.8 * thin)), w = 14 + size * 9;
      ctx.fillStyle = ask ? 'rgba(255,77,94,0.55)' : 'rgba(63,217,138,0.55)';
      if (ask) ctx.fillRect(420 - w, y + 6, w, rh - 12); else ctx.fillRect(560, y + 6, w, rh - 12);
      G.text(ctx, String(size), ask ? 400 - w : 580 + w, y + rh / 2, { ...BG, size: 22, align: ask ? 'right' : 'left', color: CREAM });
    }
    const yA = y0 + (mid - Math.ceil(gapRows / 2)) * rh, yB = y0 + (mid + Math.ceil(gapRows / 2)) * rh;
    ctx.strokeStyle = GOLD; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(860, yA); ctx.lineTo(890, yA); ctx.lineTo(890, Math.max(yB, yA + 8)); ctx.lineTo(860, Math.max(yB, yA + 8)); ctx.stroke();
    G.text(ctx, 'SPREAD', 490, 1150, { ...BG, size: 34, align: 'center', color: '#9AA3B8' });
    G.text(ctx, ticks + (ticks === 1 ? ' TICK' : ' TICKS'), 490, 1220, { ...BG, size: 70, align: 'center', color: ticks > 2 ? RED : GRN, stroke: INK, strokeW: 8 });
    if (o.note) G.text(ctx, o.note, 490, 1100, { ...BG, size: 30, align: 'center', color: CREAM, maxW: 860 });
  }
  // a long after a sweep & reclaim in a falling market, then price gaps THROUGH the stop: stop -10 pts, fill -16.
  // o: k (candles 0..1), trade (entry/stop/target), fill (fill marker + slippage band), title
  const SLIP = (() => {
    const n = 46, PT = 0.011, d = pathData(2301, n, kp([[0, 0.95], [0.2, 0.8], [0.4, 0.58], [0.5, 0.48], [0.53, 0.4], [0.65, 0.18], [1, 0.04]]), 0.012);
    const E = 0.46, SL = E - 10 * PT, FILL = E - 16 * PT, TG = E + 20 * PT, ei = 25;
    d[24] = { o: d[23].c, h: d[23].c + 0.01, l: SL + 0.006, c: SL + 0.03, v: 5 };
    d[25] = { o: SL + 0.03, h: E + 0.012, l: SL + 0.02, c: E, v: 4 };
    d[26] = { o: E, h: E + 0.015, l: E - 0.02, c: E - 0.012, v: 3 };
    d[27] = { o: FILL + 0.006, h: FILL + 0.01, l: FILL - 0.08, c: FILL - 0.06, v: 9 };
    for (let i = 28; i < n; i++) { d[i].o = d[i - 1].c; d[i].c = Math.min(d[i].c, d[i].o + 0.02); d[i].h = Math.max(d[i].h, d[i].o, d[i].c); d[i].l = Math.min(d[i].l, d[i].o, d[i].c); }
    for (let i = 1; i < 24; i++) { d[i].o = d[i - 1].c; d[i].h = Math.max(d[i].h, d[i].o, d[i].c); d[i].l = Math.min(d[i].l, d[i].o, d[i].c); }
    return { d, n, E, SL, FILL, TG, ei, PT };
  })();
  function slipScreen(ctx, t, o = {}) {
    const m = SLIP, k = clamp(o.k ?? 1), shown = Math.max(1, Math.floor(m.n * k));
    screen(ctx, t, { data: m.d, upto: k, title: o.title || '', titleCol: o.titleCol || GOLD, pnl: o.pnl });
    const X = (i) => 80 + i * (920 / m.n) + 920 / m.n / 2, Y = (v) => 340 + 760 * (1 - v);
    const tag = (txt, x, y, col, al = 'center', sz = 30) => G.text(ctx, txt, x, y, { size: sz, align: al, baseline: 'middle', fam: 'Bungee', weight: 400, color: col, stroke: INK, strokeW: 6 });
    if (o.sweep && shown > 25) { G.ellipse(ctx, X(24), Y(m.d[24].l), 34, 34, { fill: 'rgba(0,0,0,0)', stroke: GOLD, lw: 6, seed: 2302 }); tag('SWEEP', X(24) - 10, Y(m.d[24].l) + 62, GOLD); tag('RECLAIM', X(25) + 10, Y(m.E) - 70, CREAM); }
    if (!o.trade || shown <= m.ei) return;
    const ex = X(m.ei), hl = (lv, col, txt, dy = -24) => { ctx.setLineDash([16, 10]); ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(ex, Y(lv)); ctx.lineTo(1000, Y(lv)); ctx.stroke(); ctx.setLineDash([]); tag(txt, 990, Y(lv) + dy, col, 'right'); };
    hl(m.TG, GRN, 'TARGET 2R'); hl(m.SL, RED, 'STOP -10 PTS');
    G.ellipse(ctx, ex, Y(m.E), 18, 18, { fill: GRN, lw: 4, seed: 2303 }); tag('LONG · 1 MICRO', ex, Y(m.E) - 120, CREAM, 'center', 26);
    if (o.fill && shown > 27) { const fy = Y(m.FILL);
      ctx.fillStyle = 'rgba(255,77,94,0.22)'; ctx.fillRect(X(27) - 30, Y(m.SL), 1000 - X(27) + 30, fy - Y(m.SL));
      ctx.strokeStyle = RED; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(X(27) - 30, fy); ctx.lineTo(1000, fy); ctx.stroke();
      G.ellipse(ctx, X(27), fy, 20, 20, { fill: RED, lw: 4, seed: 2304 }); tag(o.fillLab || 'FILLED -16 PTS', 990, fy + 34, RED, 'right');
      if (o.fill > 1) tag('SLIPPAGE: 6', 640, (Y(m.SL) + fy) / 2 + 110, GOLD, 'center', 40); }
  }
  // small TV on a stand with a red headline; x,y = centre of the screen
  function tvSet(ctx, t, x, y, s = 1, text = 'MARKETS FALL') {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    G.rrect(ctx, -170, -110, 340, 220, 14, { fill: '#1A1C24', lw: 6, seed: 2310 });
    ctx.fillStyle = '#2A0E14'; ctx.fillRect(-150, -92, 300, 184);
    ctx.fillStyle = '#B0283A'; ctx.fillRect(-150, 30, 300, 50);
    G.text(ctx, text, 0, 56, { size: 24, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: CREAM, maxW: 280 });
    const pts = []; for (let i = 0; i <= 20; i++) pts.push([-130 + i * 13, -70 + i * 4.5 + 10 * Math.sin(i * 1.7 + t * 2)]);
    G.line(ctx, pts, { color: RED, lw: 5, seed: 2311 });
    G.line(ctx, [[-40, 110], [-70, 160]], { lw: 6, seed: 2312 }); G.line(ctx, [[40, 110], [70, 160]], { lw: 6, seed: 2313 });
    ctx.restore();
  }

  // ---------------- ep24+: closed account panel, kettle ----------------
  // the account after the max-loss line is hit: everything greyed out. o: bal, floor, title, mail (0..1 types the firm's email), mailLines
  function closedPanel(ctx, t, o = {}) {
    black(ctx, '#121418');
    const BG = { baseline: 'middle', fam: 'Bungee', weight: 400, align: 'center' }, fmt = (v) => '$' + Math.round(v).toLocaleString('en-US');
    G.rrect(ctx, 90, 250, 800, o.mail !== undefined ? 560 : 820, 26, { fill: '#24272E', lw: 6, stroke: '#4A4E58', seed: 2410 });
    G.text(ctx, o.title || 'FUNDED ACCOUNT', 490, 312, { ...BG, size: 34, color: '#7A7F8C', maxW: 740 });
    G.text(ctx, 'BALANCE', 490, 380, { ...BG, size: 28, color: '#6A6F7C' });
    G.text(ctx, fmt(o.bal ?? 48898), 490, 450, { ...BG, size: 84, color: '#9A9EA8', stroke: INK, strokeW: 8 });
    G.text(ctx, 'MAX LOSS LINE  ' + fmt(o.floor ?? 48900), 490, 540, { ...BG, size: 32, color: '#8A5A62' });
    G.rrect(ctx, 170, 600, 640, 130, 14, { fill: '#33363E', lw: 5, stroke: '#5A5E68', seed: 2411 });
    G.text(ctx, 'ACCOUNT CLOSED', 490, 666, { ...BG, size: 56, color: CREAM });
    if (o.mail !== undefined) {
      const L = o.mailLines || ['We regret to inform you', 'that your account has', 'reached the maximum loss', 'limit and has been closed.'];
      G.rrect(ctx, 110, 860, 760, 400, 14, { fill: '#EDEBE6', lw: 6, seed: 2412 });
      G.text(ctx, 'INBOX · 9:46', 150, 905, { baseline: 'middle', fam: 'Bungee', weight: 400, size: 24, color: '#7A7F8C' });
      const tot = L.reduce((a, l) => a + l.length, 0); let left = Math.ceil(tot * clamp(o.mail));
      L.forEach((ln, i) => { const n = Math.max(0, Math.min(ln.length, left)); left -= ln.length; if (n) G.text(ctx, ln.slice(0, n), 150, 980 + i * 62, { baseline: 'middle', fam: 'Inter', weight: 700, size: 38, color: INK, maxW: 690 }); });
    } else G.text(ctx, o.foot || 'NO TRADING', 490, 820, { ...BG, size: 34, color: '#6A6F7C' });
  }
  // a stovetop kettle with steam (x, y = bottom centre)
  function kettle(ctx, t, x, y, s = 1, steam = 1) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    G.rrect(ctx, -110, -10, 220, 24, 6, { fill: '#2C2C32', lw: 5, seed: 2420 });
    G.ellipse(ctx, 0, -80, 100, 78, { fill: '#B8463A', lw: 6, seed: 2421 });
    G.poly(ctx, [[80, -100], [150, -150], [160, -136], [96, -70]], { fill: '#B8463A', lw: 5, seed: 2422, step: 12 });
    G.rrect(ctx, -20, -172, 40, 18, 6, { fill: '#2C2C32', lw: 4, seed: 2423 });
    ctx.strokeStyle = INK; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(0, -120, 70, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
    if (steam > 0) for (let k = 0; k < 3; k++) { const u = ((t * 0.6 + k / 3) % 1); ctx.strokeStyle = `rgba(230,230,240,${0.5 * (1 - u) * steam})`; ctx.lineWidth = 7; ctx.beginPath();
      for (let q = 0; q <= 8; q++) { const yy = -160 - u * 160 - q * 12, xx = 160 + Math.sin(q * 0.9 + t * 3 + k) * 10 + u * 20; q ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
    ctx.restore();
  }
  // run(SEQ, ep, { next: 'cliffhanger question for the end card' })  (the option is new; old films still work)
  // ---------------- ep25: moving average as context (daily chart), and a two-column page ----------------
  // kind 'down' = weeks of falling with bounces (price under a falling MA), 'lag' = fall then a turn up (MA turns late), 'flat' = sideways chop across the MA
  function mkMA(seed, kind) {
    const W0 = 20, n = 46;
    const P = {
      down: [[0, 0.62], [0.12, 0.7], [0.2, 0.74], [0.27, 0.69], [0.31, 0.72], [0.38, 0.6], [0.43, 0.64], [0.5, 0.52], [0.55, 0.56], [0.62, 0.45], [0.67, 0.49], [0.75, 0.37], [0.8, 0.41], [0.88, 0.3], [0.93, 0.33], [1, 0.24]],
      lag: [[0, 0.7], [0.3, 0.76], [0.38, 0.66], [0.45, 0.7], [0.55, 0.5], [0.6, 0.54], [0.68, 0.34], [0.72, 0.3], [0.76, 0.38], [0.8, 0.35], [0.86, 0.5], [0.9, 0.47], [1, 0.66]],
      flat: [[0, 0.5], [0.3, 0.52], [0.36, 0.64], [0.44, 0.4], [0.53, 0.66], [0.62, 0.38], [0.71, 0.65], [0.8, 0.39], [0.9, 0.63], [1, 0.47]],
    }[kind];
    const all = pathData(seed, W0 + n, kp(P), kind === 'flat' ? 0.03 : 0.034);
    for (let i = 1; i < all.length; i++) { all[i].o = all[i - 1].c; all[i].h = Math.max(all[i].h, all[i].o, all[i].c); all[i].l = Math.min(all[i].l, all[i].o, all[i].c); }
    const ma = all.map((_, i) => sma(all, i, 20));
    const d = all.slice(W0), m = ma.slice(W0);
    // long entries: small dips while under a falling MA (the sweeps that kept breaking)
    const longs = []; for (let i = 6; i < n - 2; i++) if (d[i].c < m[i] && m[i] < m[i - 3] && d[i].l < d[i - 1].l && d[i + 1].c > d[i].c && (!longs.length || i - longs[longs.length - 1] >= 4)) longs.push(i);
    let pLow = 0, mLow = 0; for (let i = 1; i < n; i++) { if (d[i].l < d[pLow].l) pLow = i; if (m[i] < m[mLow]) mLow = i; }
    return { d, m, n, kind, longs, pLow, mLow };
  }
  const MA_DOWN = mkMA(2501, 'down'), MA_LAG = mkMA(2502, 'lag'), MA_FLAT = mkMA(2503, 'flat');
  // o: m, k (0..1 candles), mak (0..1 MA line), title, sym, longs (0..1 show long markers), fail (turn them into X), shade (tint under-MA days), cross (count crossings), lag (mark the turns)
  function maScreen(ctx, t, o) {
    const m = o.m || MA_DOWN, n = m.n, k = clamp(o.k ?? 1), shown = Math.max(1, Math.floor(n * k));
    screen(ctx, t, { data: m.d, upto: shown / n + 1e-6, title: o.title || '', titleCol: o.titleCol || GOLD, sym: o.sym || 'NQ · DAILY' });
    const X = (i) => 80 + i * (920 / n) + 920 / n / 2, Y = (v) => 340 + 760 * (1 - v);
    const tag = (txt, x, y, col, al = 'center', sz = 30) => G.text(ctx, txt, x, y, { size: sz, align: al, baseline: 'middle', fam: 'Bungee', weight: 400, color: col, stroke: INK, strokeW: 6 });
    ctx.save(); ctx.beginPath(); ctx.rect(60, 310, 960, 910); ctx.clip();
    if (o.shade) { ctx.fillStyle = `rgba(255,77,94,${0.12 * clamp(o.shade)})`; for (let i = 0; i < shown; i++) if (m.d[i].c < m.m[i]) ctx.fillRect(X(i) - 920 / n / 2, 330, 920 / n + 1, 780); }
    const mk = Math.max(1, Math.floor(shown * clamp(o.mak ?? 1)));
    if (o.mak !== 0) { ctx.save(); ctx.strokeStyle = '#7FB2FF'; ctx.lineWidth = 8; ctx.lineJoin = 'round'; ctx.shadowColor = 'rgba(127,178,255,0.6)'; ctx.shadowBlur = 14; ctx.beginPath();
      for (let i = 0; i < mk; i++) i ? ctx.lineTo(X(i), Y(m.m[i])) : ctx.moveTo(X(i), Y(m.m[i])); ctx.stroke(); ctx.restore();
      tag('20-DAY AVG', o.lag ? 90 : Math.min(990, X(mk - 1) + 10), o.lag ? Y(m.m[0]) - 40 : Y(m.m[mk - 1]) + (o.cross ? 120 : -40), '#7FB2FF', o.lag ? 'left' : 'right', 28); }
    if (o.longs) { const L = m.longs.filter((i) => i < shown), c = Math.ceil(L.length * clamp(o.longs));
      L.slice(0, c).forEach((i, j) => { const x = X(i), y = Y(m.d[i].l) + 40;
        if (o.fail) { ctx.strokeStyle = RED; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x - 18, y - 18); ctx.lineTo(x + 18, y + 18); ctx.moveTo(x + 18, y - 18); ctx.lineTo(x - 18, y + 18); ctx.stroke(); }
        else G.ellipse(ctx, x, y, 16, 16, { fill: GRN, lw: 4, seed: 2520 + j });
        if (j === 0) tag(o.fail ? 'STOPPED' : 'LONG', x, y + 50, o.fail ? RED : GRN, 'center', 26); }); }
    if (o.cross) { let c = 0, last = -9; for (let i = 1; i < shown; i++) { const a = m.d[i - 1].c - m.m[i - 1], b = m.d[i].c - m.m[i]; if (a * b < 0 && i - last >= 3) { c++; last = i; if (c > 6) break;
      G.ellipse(ctx, X(i), Y(m.m[i]), 28, 28, { fill: 'rgba(0,0,0,0)', stroke: CREAM, lw: 5, seed: 2530 + i }); tag(String(c), X(i), Y(m.m[i]) - 54, CREAM, 'center', 34); } } }
    if (o.lag) { const a = clamp(o.lag);
      if (shown > m.pLow) { G.ellipse(ctx, X(m.pLow), Y(m.d[m.pLow].l) + 10, 34, 34, { fill: 'rgba(0,0,0,0)', stroke: GRN, lw: 6, seed: 2540 }); tag('PRICE TURNED', X(m.pLow), Y(m.d[m.pLow].l) + 76, GRN, 'center', 28); }
      if (a > 0.5 && shown > m.mLow) { G.ellipse(ctx, X(m.mLow), Y(m.m[m.mLow]), 34, 34, { fill: 'rgba(0,0,0,0)', stroke: '#7FB2FF', lw: 6, seed: 2541 }); tag('AVG TURNED', Math.min(900, X(m.mLow)), Y(m.m[m.mLow]) + 70, '#7FB2FF', 'center', 28); } }
    ctx.restore();
  }
  // a notebook page split in two columns. o: title, left [title, items], right [title, items], show (items shown per column, left first), tap (0..1 circle around the right column)
  function twoCols(ctx, t, o = {}) {
    black(ctx, '#2A2118');
    ctx.save(); ctx.translate(520, 800); ctx.rotate(-0.015);
    G.rrect(ctx, -440, -520, 880, 1040, 12, { fill: '#F4EEE2', lw: 7, seed: 2550 });
    for (let q = 0; q < 16; q++) G.line(ctx, [[-400, -380 + q * 60], [400, -380 + q * 60]], { color: 'rgba(80,120,200,0.28)', lw: 2, seed: 2551 + q });
    const PM = { baseline: 'middle', fam: 'Permanent Marker', weight: 400 };
    G.text(ctx, o.title || 'THE LOSERS', 0, -450, { ...PM, size: 60, align: 'center', color: INK });
    const dk = clamp(o.divide ?? 1); if (dk > 0) G.line(ctx, [[0, -380], [0, lerp(-380, 480, dk)]], { color: INK, lw: 6, seed: 2570 });
    const [lt, li] = o.left || ['MINE', []], [rt, ri] = o.right || ['NOT MINE', []], sh = o.show ?? 99;
    G.text(ctx, lt, -210, -340, { ...PM, size: 50, align: 'center', color: '#1E3A8A' }); G.text(ctx, rt, 210, -340, { ...PM, size: 50, align: 'center', color: '#B0283A' });
    li.slice(0, Math.min(li.length, sh)).forEach((s2, i) => G.text(ctx, s2, -210, -220 + i * 110, { ...PM, size: 42, align: 'center', color: INK, maxW: 380 }));
    ri.slice(0, Math.max(0, sh - li.length)).forEach((s2, i) => G.text(ctx, s2, 210, -220 + i * 110, { ...PM, size: 42, align: 'center', color: INK, maxW: 380 }));
    if (o.tap) { const k = clamp(o.tap); ctx.strokeStyle = RED; ctx.lineWidth = 8; ctx.beginPath(); ctx.ellipse(210, o.tapY ?? 0, 190, 70, -0.05, -Math.PI / 2, -Math.PI / 2 + k * Math.PI * 2); ctx.stroke(); }
    ctx.restore();
  }
  const run = (SEQ, ep, o = {}) => {
    const S = globalThis.SCORE;
    const shots = S.SHOTS.filter((x) => !x.end);
    if (SEQ.length !== shots.length) console.warn('shot count mismatch', SEQ.length, shots.length);
    const SH = shots.map((x, k) => ({ ...(SEQ[k] || SEQ[SEQ.length - 1]), at: x.t }));
    SH.push({ at: S.END, in: 'fade', cam: null, draw: endCard(ep, ep + 1, ep >= 30 ? null : o.next, o.label) });
    const film = Shots.film(SH);
    Studio.film({ post: { vignette: 0.45, grain: 0.06, paper: 0.25 }, fadeOut: 0.6,
      draw(ctx, t) { G.t = t; film(ctx, t); if (t < S.END) Subs.draw(ctx, t, S.SUBS, { style: 'pop', size: 60, y: CAPY, maxW: 860, highlight: GOLD }); } });
  };
  // ---------------- ep26+: salary vs trading income on cardboard, a day as a timeline ----------------
  // cardboard in the break room: a flat SALARY line and a jumpy TRADING line around zero (some months below).
  // o.k1 / o.k2 = reveal 0..1 of each line, o.avg (0..1: dashed average of the trading line), o.title, o.hiNeg (red-shade months below zero)
  function incomeLines(ctx, t, o = {}) {
    warehouse(ctx, t); dim(ctx, 0.35);
    ctx.save(); ctx.translate(520, 780); ctx.rotate(-0.012);
    G.rrect(ctx, -460, -500, 920, 1000, 8, { fill: '#C49A68', lw: 7, seed: 3400, hatch: { color: 'rgba(90,55,20,0.14)', gap: 16, angle: 0.05 } });
    G.rrect(ctx, -460, -500, 920, 70, 4, { fill: '#B48A58', lw: 5, seed: 3401 });
    const PM = { baseline: 'middle', fam: 'Permanent Marker', weight: 400 };
    G.text(ctx, o.title || 'PAYCHECK vs TRADING', 0, -380, { ...PM, size: 62, align: 'center', color: '#1B1B26', maxW: 840 });
    const x0 = -380, x1 = 380, yS = -170, yZ = 230, n = 12;
    const TR = [40, -60, 0, 120, -90, 10, 0, -40, 160, -120, 30, 60];
    G.line(ctx, [[x0, yZ], [x1, yZ]], { color: 'rgba(27,27,38,0.45)', lw: 4, seed: 3402 });
    G.text(ctx, '$0', x0 - 10, yZ, { ...PM, size: 34, align: 'right', color: '#3A3A48' });
    const k1 = clamp(o.k1 ?? 1), k2 = clamp(o.k2 ?? 1);
    if (k1 > 0) { G.line(ctx, [[x0, yS], [lerp(x0, x1, k1), yS]], { color: '#1E5A32', lw: 11, seed: 3403 });
      G.text(ctx, 'SALARY', x0, yS - 56, { ...PM, size: 46, color: '#1E5A32' }); }
    if (k2 > 0) { const m = Math.max(2, Math.ceil((n + 1) * k2)), pts = [];
      for (let i = 0; i < Math.min(n, m); i++) pts.push([lerp(x0, x1, i / (n - 1)), yZ - TR[i] * 1.4]);
      if (o.hiNeg) TR.forEach((v, i) => { if (v < 0 && i < pts.length) { ctx.fillStyle = 'rgba(176,40,58,0.22)'; ctx.fillRect(pts[i][0] - 26, yZ, 52, -v * 1.4); } });
      G.line(ctx, pts, { color: '#B0283A', lw: 10, seed: 3404 });
      G.text(ctx, 'TRADING', x1, yZ + 230, { ...PM, size: 46, align: 'right', color: '#B0283A' }); }
    const ak = clamp(o.avg ?? 0); if (ak > 0) { const av = TR.reduce((a, b) => a + b, 0) / n, ya = yZ - av * 1.4;
      ctx.setLineDash([22, 16]); G.line(ctx, [[x0, ya], [lerp(x0, x1, ak), ya]], { color: '#1E3A8A', lw: 7, seed: 3405 }); ctx.setLineDash([]);
      if (ak >= 1) G.text(ctx, 'AVERAGE', x1, ya - 44, { ...PM, size: 38, align: 'right', color: '#1E3A8A' }); }
    ctx.restore();
  }
  // a day as a timeline (5 a.m. to 11 p.m.): blocks = [[fromH, toH, text, color]], k = blocks revealed 0..1, o.title, o.hi (block index ringed)
  function dayStrip(ctx, t, blocks, k = 1, o = {}) {
    black(ctx, o.bg || '#0E1118');
    const BG = { baseline: 'middle', fam: 'Bungee', weight: 400, align: 'center' };
    G.text(ctx, o.title || 'MY DAY', 490, 330, { ...BG, size: 56, color: o.titleCol || CREAM, maxW: 880 });
    const h0 = 5, h1 = 23, X = (h) => 90 + (h - h0) / (h1 - h0) * 800, y = 620, hh = 200;
    G.rrect(ctx, 80, y - 10, 820, hh + 20, 16, { fill: '#161B27', lw: 5, stroke: '#2A3248', seed: 3420 });
    for (let h = 6; h <= 22; h += 4) { G.line(ctx, [[X(h), y + hh + 14], [X(h), y + hh + 34]], { color: '#5A6278', lw: 4, seed: 3421 + h });
      G.text(ctx, (h > 12 ? h - 12 : h) + (h >= 12 ? 'PM' : 'AM'), X(h), y + hh + 70, { ...BG, size: 26, color: '#9AA3B8' }); }
    const m = Math.ceil(blocks.length * clamp(k) - 0.001);
    blocks.slice(0, m).forEach(([a, b, txt, col], i) => { const xa = X(a), xb = X(b);
      G.rrect(ctx, xa, y, Math.max(24, xb - xa), hh, 10, { fill: col, lw: 5, seed: 3440 + i });
      const w = xb - xa; if (w > 120) G.text(ctx, txt, (xa + xb) / 2, y + hh / 2, { ...BG, size: 32, color: INK, maxW: w - 16 });
      else G.text(ctx, txt, (xa + xb) / 2, y - 60 - (i % 2) * 0, { ...BG, size: 30, color: col, maxW: 260 });
      if (i === o.hi) { ctx.strokeStyle = GOLD; ctx.lineWidth = 7; ctx.strokeRect(xa - 10, y - 12, Math.max(24, xb - xa) + 20, hh + 24); } });
    if (o.foot && m >= blocks.length) G.text(ctx, o.foot, 490, 1060, { ...BG, size: 50, color: o.footCol || GOLD, stroke: INK, strokeW: 8, maxW: 900 });
  }

  // ---------------- ep28+: tally marks per period, a plain doctor's letter ----------------
  // notebook page with one row per period: [label, count]; rows[i] revealed by o.show (rows) and o.k (marks of the last row 0..1)
  function tallyPage(ctx, t, rows, o = {}) {
    black(ctx, o.bg || '#2A2118');
    ctx.save(); ctx.translate(520, 800); ctx.rotate(-0.015);
    G.rrect(ctx, -440, -520, 880, 1040, 12, { fill: '#F4EEE2', lw: 7, seed: 3500 });
    for (let q = 0; q < 16; q++) G.line(ctx, [[-400, -380 + q * 60], [400, -380 + q * 60]], { color: 'rgba(80,120,200,0.28)', lw: 2, seed: 3501 + q });
    const PM = { baseline: 'middle', fam: 'Permanent Marker', weight: 400 };
    G.text(ctx, o.title || 'BROKEN RULES', 0, -450, { ...PM, size: 62, align: 'center', color: INK, maxW: 800 });
    const show = o.show ?? rows.length, gap = o.gap || 290;
    rows.slice(0, show).forEach(([lab, n, col], i) => { const y0 = -330 + i * gap;
      G.text(ctx, lab, -390, y0, { ...PM, size: 40, color: '#1E3A8A', maxW: 560 });
      const m = i === show - 1 ? Math.round(n * clamp(o.k ?? 1)) : n;
      for (let j = 0; j < m; j++) { const g = Math.floor(j / 5), r = j % 5, gx = -380 + (g % 6) * 120, gy = y0 + 50 + Math.floor(g / 6) * 100;
        if (r < 4) G.line(ctx, [[gx + r * 20, gy], [gx + r * 20 + 4, gy + 80]], { color: col || '#B0283A', lw: 6, seed: 3520 + i * 40 + j });
        else G.line(ctx, [[gx - 12, gy + 66], [gx + 76, gy + 12]], { color: col || '#B0283A', lw: 6, seed: 3520 + i * 40 + j }); }
      if (m >= n) G.text(ctx, String(n), 390, y0 + 90, { ...PM, size: 96, align: 'right', color: col || '#B0283A' }); });
    ctx.restore();
  }
  // a plain clinic letter lying on a table/surface (x, y = centre). o.lines = short handwritten-ish lines, o.head
  function docLetter(ctx, x, y, s = 1, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? 0.04); ctx.scale(s, s);
    G.rrect(ctx, -220, -290, 440, 580, 6, { fill: '#F7F5EE', lw: 6, seed: 3560 });
    G.rrect(ctx, -220, -290, 440, 80, 0, { fill: '#5E8FB8', lw: 0, seed: 3561 });
    G.text(ctx, o.head || 'CITY HEART CLINIC', 0, -250, { size: 30, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#F7F5EE', maxW: 400 });
    (o.lines || []).forEach((ln, i) => G.text(ctx, ln, -190, -150 + i * 66, { size: 34, baseline: 'middle', fam: 'Permanent Marker', weight: 400, color: '#1E3A8A', maxW: 380 }));
    for (let k = (o.lines || []).length; k < 7; k++) G.line(ctx, [[-190, -150 + k * 66], [150 - (k % 3) * 60, -150 + k * 66]], { color: 'rgba(40,40,60,0.35)', lw: 4, seed: 3562 + k });
    ctx.restore();
  }
  // ---------------- ep29+: an old trading-floor badge (laminated card on a clip, 3-letter trader acronym) ----------------
  // o.code (default 'OKA'), o.year, o.rot, o.glow (0..1 warm glow behind it)
  function pitBadge(ctx, t, x, y, s = 1, o = {}) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? -0.05); ctx.scale(s, s);
    if (o.glow) { ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(0, 0, 20, 0, 0, 420); g.addColorStop(0, `rgba(255,200,120,${0.45 * clamp(o.glow)})`); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(-500, -500, 1000, 1000); ctx.restore(); }
    G.rrect(ctx, -40, -300, 80, 60, 10, { fill: '#9AA3B8', lw: 5, seed: 3610 });
    G.rrect(ctx, -200, -250, 400, 500, 24, { fill: '#F2E9D6', lw: 7, seed: 3611 });
    G.rrect(ctx, -200, -250, 400, 90, 0, { fill: '#B23A48', lw: 0, seed: 3612 });
    G.text(ctx, 'TRADING FLOOR', 0, -205, { size: 30, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#F2E9D6', maxW: 360 });
    G.rrect(ctx, -150, -130, 120, 140, 8, { fill: '#5A4A3A', lw: 5, seed: 3613 });
    G.ellipse(ctx, -90, -80, 34, 38, { fill: '#6E4A33', lw: 4, seed: 3614 });
    G.rrect(ctx, -128, -36, 76, 46, 18, { fill: '#2E3440', lw: 4, seed: 3615 });
    G.text(ctx, o.code || 'OKA', 70, -60, { size: 92, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: INK });
    G.text(ctx, 'MEMBER', 70, 0, { size: 24, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#7A6A6A' });
    G.line(ctx, [[-160, 70], [160, 70]], { color: 'rgba(40,40,60,0.35)', lw: 4, seed: 3616 });
    G.text(ctx, o.year || '1998', 0, 130, { size: 56, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#2D4A6E' });
    G.line(ctx, [[-120, 200], [-40, 196], [30, 204], [120, 198]], { color: 'rgba(30,58,138,0.7)', lw: 5, seed: 3617 });
    ctx.restore();
  }
  globalThis.NBM = { U, G, Ch, Shots, Studio, clamp, lerp, ease, W, H, SAFE, INK, RED, GRN, GOLD, CREAM, FLOOR, CAPY, UIY, CAST, MOOD, P,
    series, candles, line, sma, screen, kitchen, table, laptop, hall, warehouse, forklift, street, phone, lambo, book, notebook, newspaper,
    stamp, label, counter, card, quote, dim, black, C, shake, desk, endCard, run,
    D_FAIL, D_RSI, D_XMAS, D_ICT, D_DAY1, D_DAY2,
    pit, rules, avgDown, mug, cab, D_BOND,
    pathData, vwapOf, vwapScreen, VX, VY, D_TREND, D_RANGE, cardboard, chat,
    coin, coinBoard, plBars, bigText,
    vending, sink, grid4, GRID4, stopRun, D_STOPRUN,
    mkSweep, sweepScreen, SW_WIN, SW_FAIL, wordWall,
    sticky, contracts, D_FAKEOUT, FAKE_HI,
    napkin, orderTicket, jar, laptopClosed, blanket,
    bus, accountPanel, stopsBar,
    trailChart, parkingLot, weekBars,
    econCalendar, newsPrint, D_CPI, CPI_I,
    ecg, hospital, bedFront, envelope, soupPot,
    letter, orderEntry, payoutPanel,
    groceryBag, bankPhone, fridge,
    creditCard, ledger, mkNoStop, NS_WIN, NS_LOSE, noStopScreen,
    blackCar, twoSides,
    microsGrid, cardMath, callScreen,
    mkOR, OR_TREND, OR_TREND2, OR_FAKE, OR_WIDE, OR_DOWN, OR_CRASH, orScreen, orCard, rWeek,
    spreadLadder, SLIP, slipScreen, tvSet,
    closedPanel, kettle,
    mkMA, MA_DOWN, MA_LAG, MA_FLAT, maScreen, twoCols, incomeLines, dayStrip,
    tallyPage, docLetter, pitBadge };
})();
