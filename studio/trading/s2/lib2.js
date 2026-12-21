// NOBODY BELIEVED ME - Season 2 toolkit (globalThis.NBM2). Loads AFTER lib.js and builds on NBM.
// What's new vs season 1:
//  - living characters: blink, breathing, idle sway, head motion, eye drift, lip-sync from SCORE.MOUTH (P2)
//  - layered scenes with parallax + depth of field (blurred far / foreground layers): scene()
//  - light passes: ambient darkness + light pools (lightPass), volumetric beams with dust (beam), glows
//  - colour grade per mood (grade), contact shadows, ambient motion (flicker, beacon, steam)
//  - camera helpers that frame a point (frame) + gentle handheld drift
(function () {
  const N = globalThis.NBM;
  const { U, G, Ch, Shots, clamp, lerp, ease, W, H, INK, RED, GRN, GOLD, CREAM, FLOOR, CAST, MOOD } = N;
  const SC = () => globalThis.SCORE;

  // ---------------- lip-sync + living characters ----------------
  const wideAt = (t) => { const M = SC().MOUTH; if (!M || !M.wide) return 0.5; const i = Math.floor(t * M.fps); return M.wide[Math.max(0, Math.min(M.wide.length - 1, i))]; };
  // beats = stressed words (long / highlighted / before punctuation / first of a caption): head nods, brow lifts land on them
  let BEATS = null;
  const beats = () => { if (BEATS) return BEATS; BEATS = []; for (const sub of SC().SUBS || []) (sub.words || []).forEach((w, k) => { const pl = w.w.replace(/[^A-Za-z0-9$]/g, ''); if (w.hl || pl.length >= 6 || /[.!?,]$/.test(w.w) || k === 0) BEATS.push(w.t + 0.04); }); BEATS.sort((a, b) => a - b); return BEATS; };
  const beatAt = (t, delay = 0) => { const B = beats(); for (let i = B.length - 1; i >= 0; i--) { const d = t - (B[i] + delay); if (d >= 0) return d < 0.5 ? { imp: Math.exp(-d / 0.14) * Math.min(1, d / 0.05), i } : { imp: 0, i }; } return { imp: 0, i: -1 }; };
  const talkAt = (t) => { const M = SC().MOUTH; if (!M) return 0; const f = t * M.fps, i = Math.floor(f), u = f - i; return (M.open[i] || 0) * (1 - u) + (M.open[i + 1] || 0) * u; };
  const hashS = (s) => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
  function blinkAt(who, t) {
    const h = (hashS(who) % 997) / 997, period = 2.9 + h * 2.2, ph = (t + h * 11) % period;
    const b = ph < 0.14 ? Math.sin((ph / 0.14) * Math.PI) : 0;
    const ph2 = (t + h * 11 + 0.22) % (period * 3.1); // an occasional double blink
    return Math.max(b, ph2 < 0.12 ? Math.sin((ph2 / 0.12) * Math.PI) : 0);
  }
  // o: s, face, pose, mood, gesture, look, lookY, talk (true = lip-sync to the voiceover now), headRot, sweat, cross, energy (idle amount)
  function P2(ctx, who, x, y, o = {}, t = G.t) {
    const mood = MOOD[o.mood || 'neutral'], h = hashS(who) % 100, en = o.energy ?? 1;
    const breath = Math.sin((t * 2 * Math.PI) / (3.4 + h * 0.012) + h);
    const op = o.talk ? talkAt(t) : 0;
    const mouth = o.talk ? { open: clamp(op * 1.15), wide: wideAt(t), talking: op > 0.05 } : mood.mouth;
    // acting: the speaker nods/tilts on stressed words and lifts the brows; a listener nods a beat later, smaller
    const bt = o.talk ? beatAt(t) : o.listen ? beatAt(t, 0.22) : { imp: 0, i: 0 }, amp = o.talk ? 1 : 0.45, sgn = bt.i % 2 ? 1 : -1;
    const headY = (o.headY || 0) + bt.imp * 7 * amp;
    const headRot = (o.headRot || 0) + U.noise1(t * 0.45, h + 3) * 0.06 * en + bt.imp * 0.05 * sgn * amp + (o.listen ? 0.04 * (o.face || 1) * -1 : 0);
    const brows = o.talk && bt.imp > 0.45 && mood.brows === 'neutral' ? 'up' : mood.brows;
    // settle after a pose change (o.since = time the new pose/gesture started): squash, overshoot, blink
    const ds = o.since !== undefined ? t - o.since : 9, settle = ds >= 0 && ds < 0.45 ? 1 - 0.04 * Math.exp(-ds * 8) * Math.cos(ds * 24) : 1;
    const blink = o.mood === 'sleep' ? 0 : ds >= 0 && ds < 0.12 ? Math.sin((ds / 0.12) * Math.PI) : blinkAt(who, t);
    const look = (o.look ?? 0) + U.noise1(t * 0.25, h + 9) * 0.18 * en;
    const lookY = (o.lookY ?? 0) + U.noise1(t * 0.22, h + 13) * 0.08 * en;
    contactShadow(ctx, x, y, (o.s || 1) * 1.0, o.pose === 'sit');
    const hs = G.style.hatch; if (!o.hatch) G.style.hatch = false;
    Ch.person(ctx, { x, y: y - breath * 1.2 * (o.s || 1), s: o.s || 1, sx: o.face || 1, sy: (1 + breath * 0.006 * en) * settle, rot: U.noise1(t * 0.3, h) * 0.01 * en + (op > 0.05 ? 0.008 * (o.face || 1) : 0),
      pose: o.pose || 'stand', style: CAST[who], ...mood, brows, mouth, blink, headRot, headY, look, lookY,
      gesture: o.gesture || null, sweat: o.sweat || 0, crossArms: !!o.cross, shadow: false, walk: o.walk || 0, seed: 4000 + who.length * 31 });
    G.style.hatch = hs;
  }
  function contactShadow(ctx, x, y, s, sit) {
    ctx.save(); ctx.translate(x, y + 4); ctx.scale(1, 0.16);
    const r = (sit ? 150 : 135) * s, g = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
    g.addColorStop(0, 'rgba(8,6,12,0.55)'); g.addColorStop(0.6, 'rgba(8,6,12,0.25)'); g.addColorStop(1, 'rgba(8,6,12,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  }

  // ---------------- layers: parallax + depth of field ----------------
  // st.cam is the shot camera (shot must be added with parallax: true so the film doesn't apply it).
  const camAt = (cam, d) => { const c = cam || {}; return { x: (c.x || 0) * d, y: (c.y || 0) * d, zoom: 1 + ((c.zoom || 1) - 1) * d, rot: (c.rot || 0) * d }; };
  let SEQ_ID = 0;
  function layer(ctx, cam, { depth = 1, blur = 0, key }, draw) {
    const base = ctx.getTransform();
    if (!blur) { ctx.save(); Shots.cam(ctx, camAt(cam, depth)); draw(ctx); ctx.restore(); return; }
    const cv = G.scratch('L2' + (key || SEQ_ID++ % 6), ctx.canvas.width, ctx.canvas.height), x = cv.getContext('2d');
    x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, cv.width, cv.height); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.filter = 'none';
    x.setTransform(base); Shots.cam(x, camAt(cam, depth)); draw(x);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = `blur(${(blur * (G.scale || 1)).toFixed(1)}px)`; ctx.drawImage(cv, 0, 0); ctx.restore();
  }
  // ambient darkness + additive light pools, multiplied over everything drawn so far. lights in mid-layer coordinates.
  // L: [{x, y, r, color: [r,g,b], a, rx?, ry?}] ; ambient: [r,g,b] (what unlit areas are multiplied by)
  function lightPass(ctx, cam, ambient, L) {
    const base = ctx.getTransform(), cv = G.scratch('L2light', ctx.canvas.width, ctx.canvas.height), x = cv.getContext('2d');
    x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; x.filter = 'none';
    x.fillStyle = `rgb(${ambient.join(',')})`; x.fillRect(0, 0, cv.width, cv.height);
    x.setTransform(base); Shots.cam(x, camAt(cam, 1)); x.globalCompositeOperation = 'lighter';
    for (const l of L) {
      x.save(); x.translate(l.x, l.y); x.scale(1, (l.ry || l.r) / l.r);
      const g = x.createRadialGradient(0, 0, 0, 0, 0, l.r), [r, gg, b] = l.color, a = l.a ?? 1;
      g.addColorStop(0, `rgba(${r},${gg},${b},${a})`); g.addColorStop(0.45, `rgba(${r},${gg},${b},${a * 0.45})`); g.addColorStop(1, `rgba(${r},${gg},${b},0)`);
      x.fillStyle = g; x.beginPath(); x.arc(0, 0, l.r, 0, Math.PI * 2); x.fill(); x.restore();
    }
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(cv, 0, 0); ctx.restore();
  }
  // soft glow (screen) around a light source
  function glow(ctx, x, y, r, col, a = 0.5) {
    ctx.save(); ctx.globalCompositeOperation = 'screen'; const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(${col.join(',')},${a})`); g.addColorStop(1, `rgba(${col.join(',')},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore();
  }
  // volumetric beam from (x, y) down to floorY, w0 wide at the top, w1 at the bottom, with drifting dust
  function beam(ctx, t, x, y, floorY, w0, w1, col = [255, 214, 150], a = 0.16, seed = 1) {
    ctx.save(); ctx.globalCompositeOperation = 'screen';
    const g = ctx.createLinearGradient(0, y, 0, floorY); g.addColorStop(0, `rgba(${col.join(',')},${a})`); g.addColorStop(1, `rgba(${col.join(',')},0)`);
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - w0 / 2, y); ctx.lineTo(x + w0 / 2, y); ctx.lineTo(x + w1 / 2, floorY); ctx.lineTo(x - w1 / 2, floorY); ctx.closePath(); ctx.fill();
    const r = U.mulberry32(seed);
    for (let i = 0; i < 46; i++) {
      const u = r(), v0 = r(), sp = 0.012 + r() * 0.02, v = (v0 + t * sp) % 1, yy = y + v * (floorY - y), half = lerp(w0, w1, v) / 2;
      const xx = x + (u - 0.5) * 2 * half * 0.9 + Math.sin(t * (0.3 + r()) + i) * 12, tw = 0.35 + 0.65 * Math.abs(Math.sin(t * (0.8 + r() * 1.5) + i));
      ctx.fillStyle = `rgba(255,240,210,${0.5 * tw * (1 - v * 0.7)})`; ctx.beginPath(); ctx.arc(xx, yy, 1.6 + r() * 2.4, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }
  // colour grade over the whole frame: mood -> soft-light tint + lifted blacks
  const GRADES = { lofi: ['#FFA860', 0.28, '#120E22', 0.04], warm: ['#FFA860', 0.3, '#1A1020', 0.08], dark: ['#4A6AB0', 0.3, '#060814', 0.18], tense: ['#5A7AC0', 0.26, '#0A0610', 0.16], epic: ['#FFC070', 0.25, '#100810', 0.1], silence: ['#8090B0', 0.2, '#08080C', 0.14] };
  function grade(ctx, mood = 'lofi') {
    const [tint, ta, lift, la] = GRADES[mood] || GRADES.lofi;
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const w = ctx.canvas.width, h = ctx.canvas.height;
    ctx.globalCompositeOperation = 'soft-light'; ctx.globalAlpha = ta; ctx.fillStyle = tint; ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = la; ctx.fillStyle = lift; ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }
  // camera that frames point (px, py) at zoom z, plus handheld drift
  const frame = (px, py, z) => ({ x: px - W / 2, y: py - H / 2, zoom: z });
  const moveCam = (a, b, e = ease.inOutCubic, hand = 3) => (s) => {
    const u = e(s.u), hh = Shots.handheld(hand)(s);
    return { x: lerp(a.x, b.x, u) + hh.x, y: lerp(a.y, b.y, u) + hh.y, zoom: lerp(a.zoom, b.zoom, u), rot: hh.rot };
  };

  // ---------------- the warehouse break room, season 2 ----------------
  const LAMPS = [[-80, 150], [300, 120], [730, 120]];
  function shelfRow(ctx, x0, y0, s, seed, cols = 5) {
    ctx.save(); ctx.translate(x0, y0); ctx.scale(s, s);
    for (let k = 0; k < cols; k++) { const x = k * 500; for (let lv = 0; lv < 4; lv++) { const y = lv * 230;
      G.rrect(ctx, x, y + 190, 480, 22, 3, { fill: '#2C5E94', lw: 4, seed: seed + lv + k * 9 });
      for (let b = 0; b < 4; b++) { const tall = (b + lv + k) % 2; G.rrect(ctx, x + 18 + b * 114, y + 60 + tall * 34, 98, 128 - tall * 34, 4, { fill: (b + lv + k) % 3 ? '#B98A5E' : '#9E7450', lw: 4, seed: seed + 20 + lv * 7 + b + k * 50, hatch: { color: 'rgba(60,35,10,0.16)', gap: 12 } });
        if ((b * 3 + lv + k) % 4 === 0) G.rrect(ctx, x + 40 + b * 114, y + 110 + tall * 20, 50, 26, 2, { fill: '#F4EEE2', lw: 2, seed: seed + 90 + b }); } }
      G.rrect(ctx, x - 6, -40, 22, 980, 3, { fill: '#D9782A', lw: 4, seed: seed + 200 + k }); }
    ctx.restore();
  }
  function forklift2(ctx, t, x, y, s = 1, face = 1) {
    N.forklift(ctx, x, y, s, face);
    const bx = x + face * -60 * s, by = y - 400 * s, on = (Math.floor(t * 1.6) % 2) === 0, k = on ? 1 : 0.15;
    G.ellipse(ctx, bx, by, 16 * s, 12 * s, { fill: on ? '#FFB020' : '#8A5A10', lw: 3, seed: 2990 });
    glow(ctx, bx, by, 120 * s, [255, 170, 40], 0.55 * k);
  }
  // o: who = [{who, x, y?, s, face, mood, gesture, talk, look, ...}], blurChars: {name: blur}, fgBlur, farBlur, mood, mug: [x,y]
  function breakRoom(ctx, t, st, o = {}) {
    const cam = st.cam, flick = 0.82 + 0.18 * (U.noise1(t * 7, 91) > 0.55 ? 0.3 : 1);
    // far: back wall + distant shelves + far forklift, hazy and soft
    layer(ctx, cam, { depth: 0.55, blur: o.farBlur ?? 4, key: 'far' }, (c) => {
      c.fillStyle = '#17151A'; c.fillRect(-600, -600, W + 1200, H + 1200);
      const wall = c.createLinearGradient(0, 100, 0, 1300); wall.addColorStop(0, '#24212A'); wall.addColorStop(1, '#2E2A2C'); c.fillStyle = wall; c.fillRect(-600, 60, W + 1200, 1250);
      shelfRow(c, -420, 420, 0.62, 3100, 5);
      forklift2(c, t, 900, 1230, 0.55, -1);
      c.fillStyle = 'rgba(52,46,58,0.3)'; c.fillRect(-600, -600, W + 1200, H + 1200); // atmospheric haze
      for (const [lx, ly] of LAMPS) { G.rrect(c, lx - 80, ly - 8, 160, 20, 6, { fill: '#F6E0A8', lw: 3, seed: 3150 + lx }); }
    });
    // mid: floor, beams, people, props
    layer(ctx, cam, { depth: 1, key: 'mid' }, (c) => {
      const fl = c.createLinearGradient(0, 1200, 0, H + 200); fl.addColorStop(0, '#4A4541'); fl.addColorStop(1, '#2A2725'); c.fillStyle = fl; c.fillRect(-600, 1215, W + 1200, H);
      G.line(c, [[-600, 1218], [W + 600, 1218]], { color: '#1A1816', lw: 6, seed: 3200 });
      c.fillStyle = '#E0B82F'; c.beginPath(); c.moveTo(-600, 1560); c.lineTo(W + 600, 1560); c.lineTo(W + 600, 1585); c.lineTo(-600, 1585); c.fill(); // painted floor line
      for (let k = 0; k < 9; k++) { c.fillStyle = 'rgba(255,255,255,0.035)'; c.fillRect(-200 + k * 170, 1240 + (k % 3) * 60, 120, 6); } // floor scuffs
      if (o.crate !== false) { G.rrect(c, 460, 1330, 220, 140, 8, { fill: '#8E6A44', lw: 5, seed: 3210, hatch: { color: 'rgba(40,20,5,0.2)', gap: 14 } }); G.line(c, [[460, 1400], [680, 1400]], { color: '#5A4028', lw: 4, seed: 3211 }); }
      for (const [lx, ly] of LAMPS) beam(c, t, lx, ly + 10, 1480, 120, 560, [255, 214, 150], 0.2 * (lx === 730 ? flick : 1), 3300 + lx);
      for (const p of o.who || []) if (!(o.blurChars && o.blurChars[p.who])) P2(c, p.who, p.x, p.y ?? FLOOR + 170, p, t);
      if (o.mug !== false) N.mug(c, ...(o.mug || [575, 1335]), 0.85, t);
      if (o.extra) o.extra(c);
    });
    // light: dark ambient, warm pools under the lamps, cool bounce, phone glow
    const L = LAMPS.map(([lx, ly]) => ({ x: lx, y: 1020, r: 430, ry: 860, color: [255, 205, 150], a: 1.1 * (lx === 730 ? flick : 1) }));
    L.push({ x: 540, y: 1500, r: 900, ry: 300, color: [80, 95, 150], a: 0.28 });
    if (o.lights) L.push(...o.lights);
    lightPass(ctx, cam, o.ambient || [52, 48, 78], L);
    // lamp glows on top (screen, in mid camera)
    ctx.save(); Shots.cam(ctx, camAt(cam, 0.55)); for (const [lx, ly] of LAMPS) glow(ctx, lx, ly, 260, [255, 220, 160], 0.5 * (lx === 730 ? flick : 1)); ctx.restore();
    // out-of-focus characters (over-the-shoulder) + foreground framing
    if (o.blurChars) for (const p of o.who || []) if (o.blurChars[p.who]) layer(ctx, cam, { depth: p.depth ?? 1.15, blur: o.blurChars[p.who], key: 'oos' }, (c) => P2(c, p.who, p.x, p.y ?? FLOOR + 170, p, t));
    if (o.fg !== false) layer(ctx, cam, { depth: 1.45, blur: o.fgBlur ?? 9, key: 'fg' }, (c) => {
      G.rrect(c, -160, 200, 120, 1900, 6, { fill: '#C9692A', lw: 6, seed: 3400 }); // shelf post, left edge
      G.rrect(c, -120, 1620, 420, 300, 8, { fill: '#7A5A3A', lw: 6, seed: 3401, hatch: { color: 'rgba(30,15,5,0.25)', gap: 16 } }); // box, bottom left
      c.fillStyle = 'rgba(10,8,12,0.55)'; c.fillRect(-160, 200, 120, 1900);
    });
    grade(ctx, o.mood || 'lofi');
  }

  // ---------------- titles ----------------
  // lower-third chip that slides in
  function chip(ctx, text, t, t0, { y = 300, color = GOLD } = {}) {
    if (t < t0) return; const k = ease.outCubic(clamp((t - t0) / 0.45));
    ctx.save(); ctx.globalAlpha = k; ctx.translate(490 + (1 - k) * -60, y);
    ctx.font = G.font(40, 'Bungee', 400); const w = ctx.measureText(text).width + 70;
    ctx.fillStyle = 'rgba(12,10,16,0.82)'; ctx.beginPath(); ctx.roundRect(-w / 2, -40, w, 80, 14); ctx.fill();
    ctx.fillStyle = color; ctx.fillRect(-w / 2, -40, 8, 80);
    G.text(ctx, text, 4, 3, { size: 40, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: CREAM });
    ctx.restore();
  }

  // ================= ep S2: more places =================
  const rgba = (c, a) => `rgba(${c.join(',')},${a})`;
  // rain streaks over a rectangle (or the whole frame) + drops running down glass
  function rain(ctx, t, x0, y0, w, h, { n = 90, col = [170, 195, 235], a = 0.35, speed = 1400, len = 34, slant = -0.12, seed = 1, drops = 0 } = {}) {
    const r = U.mulberry32(seed); ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, w, h); ctx.clip(); ctx.lineCap = 'round';
    for (let i = 0; i < n; i++) { const sp = speed * (0.7 + r() * 0.6), x = x0 + r() * w, y = y0 + ((r() * h + t * sp) % h), l = len * (0.6 + r() * 0.8);
      ctx.strokeStyle = rgba(col, a * (0.4 + r() * 0.6)); ctx.lineWidth = 1.5 + r() * 1.5; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + l * slant, y + l); ctx.stroke(); }
    for (let i = 0; i < drops; i++) { const x = x0 + r() * w, sp = 30 + r() * 90, y = y0 + ((r() * h + t * sp) % h), rr = 3 + r() * 5;
      ctx.fillStyle = rgba(col, 0.35); ctx.beginPath(); ctx.ellipse(x, y, rr * 0.8, rr, 0, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = rgba(col, 0.18); ctx.lineWidth = rr * 0.6; ctx.beginPath(); ctx.moveTo(x, y - rr); ctx.lineTo(x + Math.sin(i) * 3, y - rr - 40 - r() * 60); ctx.stroke(); }
    ctx.restore();
  }
  // out-of-focus city lights (bokeh) inside a rectangle
  function bokeh(ctx, t, x0, y0, w, h, { n = 26, cols = [[255, 190, 110], [255, 140, 90], [120, 170, 255]], seed = 5, r0 = 10, r1 = 34 } = {}) {
    const r = U.mulberry32(seed); ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, w, h); ctx.clip(); ctx.globalCompositeOperation = 'screen';
    for (let i = 0; i < n; i++) { const x = x0 + r() * w, y = y0 + h * 0.35 + r() * h * 0.65, rr = r0 + r() * (r1 - r0), c = cols[Math.floor(r() * cols.length)], tw = 0.55 + 0.45 * Math.sin(t * (0.5 + r()) + i);
      const g = ctx.createRadialGradient(x, y, 0, x, y, rr); g.addColorStop(0, rgba(c, 0.55 * tw)); g.addColorStop(0.7, rgba(c, 0.3 * tw)); g.addColorStop(1, rgba(c, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, rr, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
  }
  // wall clock whose second hand moves; hh:mm from o.clock
  function wallClock(ctx, t, x, y, r, clock = '3:47') {
    G.ellipse(ctx, x, y, r, r, { fill: '#E9E2D0', lw: 6, seed: 3600 }); G.ellipse(ctx, x, y, r * 0.9, r * 0.9, { fill: 'rgba(0,0,0,0)', stroke: '#B8AE98', lw: 2, seed: 3601 });
    const [hh, mm] = clock.split(':').map(Number), sec = (t * 1) % 60, hand = (ang, len, lw, col) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.sin(ang) * len, y - Math.cos(ang) * len); ctx.stroke(); };
    for (let k = 0; k < 12; k++) { const a = (k / 12) * Math.PI * 2; ctx.fillStyle = INK; ctx.fillRect(x + Math.sin(a) * r * 0.78 - 2, y - Math.cos(a) * r * 0.78 - 2, 4, 4); }
    hand((((hh % 12) + mm / 60) / 12) * Math.PI * 2, r * 0.5, 7, INK); hand((mm / 60) * Math.PI * 2, r * 0.72, 5, INK); hand((Math.floor(sec) / 60) * Math.PI * 2, r * 0.8, 2.5, '#C0303A');
    G.ellipse(ctx, x, y, 6, 6, { fill: INK, lw: 0, seed: 3602 });
  }
  function pendant(ctx, x, y, on = 1) {
    G.line(ctx, [[x, -400], [x, y - 70]], { color: '#15121C', lw: 4, seed: 3610 });
    G.poly(ctx, [[x - 30, y - 72], [x + 30, y - 72], [x + 110, y], [x - 110, y]], { fill: '#2E3A3A', lw: 5, seed: 3611, step: 16 });
    G.ellipse(ctx, x, y + 2, 46, 14, { fill: on ? '#FFE6A8' : '#6A6050', lw: 3, seed: 3612 });
  }
  const HOMES = {
    leo: { wall: '#1E2536', wall2: '#1A2030', stripe: '#232B3E', cabinet: '#2C3446', table: ['#6A4E3A', '#3E2E24'], sky: ['#0A1020', '#1A2440'], lamp: [255, 200, 140], amb: [42, 44, 74], extra: null },
    marco: { wall: '#3A2228', wall2: '#33202A', stripe: '#3F262E', cabinet: '#4A2E34', table: ['#4E4A52', '#2E2C34'], sky: ['#120A1E', '#2A1638'], lamp: [255, 185, 130], amb: [52, 38, 66], extra: 'posters' },
  };
  // kitchen at night (or day): o = { home: 'leo'|'marco', who:[...], clock, day, lap: {laptop opts, x, y}, props(c), lights, mood, fg, rain }
  function kitchen2(ctx, t, st, o = {}) {
    const cam = st.cam, Hm = HOMES[o.home || 'leo'], day = !!o.day;
    layer(ctx, cam, { depth: 0.6, blur: o.farBlur ?? 4, key: 'kfar' }, (c) => {
      c.fillStyle = Hm.wall; c.fillRect(-600, -600, W + 1200, H + 1200);
      for (let x = -560; x < W + 560; x += 90) { c.fillStyle = (x / 90) % 2 ? Hm.stripe : Hm.wall2; c.fillRect(x, 80, 46, 1150); }
      // window: sky, city bokeh, rain on glass
      const sk = c.createLinearGradient(0, 300, 0, 740); sk.addColorStop(0, day ? '#8FB0D0' : Hm.sky[0]); sk.addColorStop(1, day ? '#C8D6E0' : Hm.sky[1]);
      c.fillStyle = sk; c.fillRect(600, 300, 360, 440);
      if (!day) { for (let k = 0; k < 6; k++) { c.fillStyle = '#0C1018'; c.fillRect(610 + k * 62, 520 - (k % 3) * 60, 52, 260); } bokeh(c, t, 600, 300, 360, 440, { seed: 3620, cols: o.home === 'marco' ? [[255, 80, 160], [80, 220, 255], [255, 190, 110]] : undefined }); }
      if (o.rain !== false) rain(c, t, 600, 300, 360, 440, { n: 50, a: day ? 0.25 : 0.4, seed: 3621, drops: 14 });
      G.rrect(c, 592, 292, 376, 456, 10, { fill: 'rgba(0,0,0,0)', stroke: '#14121A', lw: 12, seed: 3622 }); G.line(c, [[780, 298], [780, 742]], { lw: 8, seed: 3623 }); G.line(c, [[598, 520], [962, 520]], { lw: 8, seed: 3624 });
      G.rrect(c, 580, 740, 400, 26, 4, { fill: '#5A4A3E', lw: 4, seed: 3625 }); // sill
      if (Hm.extra === 'posters') { G.rrect(c, 60, 380, 230, 320, 4, { fill: '#2A6A8A', lw: 5, seed: 3626 }); G.text(c, 'LAMBO', 175, 440, { size: 40, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#F2B84B' }); N.lambo(c, 175, 620, 0.32);
        G.rrect(c, 320, 420, 180, 240, 4, { fill: '#8A2A3A', lw: 5, seed: 3627 }); G.text(c, 'HUSTLE', 410, 540, { size: 34, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: CREAM }); }
      else { G.rrect(c, 40, 360, 260, 840, 18, { fill: Hm.cabinet, lw: 6, seed: 3628 }); G.line(c, [[60, 640], [280, 640]], { lw: 5, seed: 3629 }); G.rrect(c, 250, 420, 14, 120, 6, { fill: '#556078', lw: 3, seed: 3630 }); }
      wallClock(c, t, o.home === 'marco' ? 880 : 170, o.home === 'marco' ? 200 : 250, 70, o.clock || '3:47');
      c.fillStyle = day ? 'rgba(220,220,230,0.06)' : 'rgba(20,24,40,0.25)'; c.fillRect(-600, -600, W + 1200, H + 1200);
    });
    layer(ctx, cam, { depth: 1, key: 'kmid' }, (c) => {
      pendant(c, 540, 620);
      for (const p of o.who || []) if (!(o.blurChars && o.blurChars[p.who])) P2(c, p.who, p.x, p.y ?? 1130, { pose: 'sit', s: 1.5, ...p }, t);
      // table: wood grain + edge highlight
      const tg = c.createLinearGradient(0, 1060, 0, 1120); tg.addColorStop(0, Hm.table[0]); tg.addColorStop(1, Hm.table[1]);
      G.rrect(c, -80, 1060, W + 160, 60, 8, { fill: Hm.table[0], lw: 6, seed: 3640 }); c.fillStyle = tg; c.fillRect(-76, 1064, W + 152, 52);
      for (let k = 0; k < 7; k++) G.line(c, [[-60 + k * 170, 1078 + (k % 3) * 9], [60 + k * 170, 1080 + (k % 3) * 9]], { color: 'rgba(0,0,0,0.18)', lw: 2.5, seed: 3641 + k });
      G.line(c, [[-80, 1062], [W + 80, 1062]], { color: 'rgba(255,225,170,0.35)', lw: 3, seed: 3650 });
      c.fillStyle = Hm.table[1]; c.fillRect(-80, 1118, W + 160, H);
      if (o.lap) N.laptop(c, t, o.lap.x ?? 760, o.lap.y ?? 1060, o.lap);
      if (o.mug) N.mug(c, ...o.mug, 0.8, t);
      if (o.props) o.props(c);
    });
    const L = [{ x: 540, y: 980, r: 720, ry: 560, color: Hm.lamp, a: 1.05 }, { x: 780, y: 520, r: 380, ry: 460, color: day ? [255, 250, 235] : [80, 110, 190], a: day ? 1 : 0.6 }];
    if (o.lap) L.push({ x: (o.lap.x ?? 760) - 40, y: (o.lap.y ?? 1060) - 220, r: 430, color: o.lap.lightCol || [110, 150, 255], a: 0.8 });
    if (o.lights) L.push(...o.lights);
    lightPass(ctx, cam, o.ambient || (day ? [150, 148, 165] : Hm.amb), L);
    ctx.save(); Shots.cam(ctx, camAt(cam, 1)); glow(ctx, 540, 625, 300, Hm.lamp, 0.55); ctx.restore();
    if (o.blurChars) for (const p of o.who || []) if (o.blurChars[p.who]) layer(ctx, cam, { depth: p.depth ?? 1.15, blur: o.blurChars[p.who], key: 'koos' }, (c) => P2(c, p.who, p.x, p.y ?? 1130, { pose: 'sit', s: 1.5, ...p }, t));
    if (o.fg !== false) layer(ctx, cam, { depth: 1.4, blur: o.fgBlur ?? 10, key: 'kfg' }, (c) => { // chair back, bottom right
      G.rrect(c, 820, 1380, 60, 700, 10, { fill: '#2A1E18', lw: 6, seed: 3660 }); G.rrect(c, 1080, 1380, 60, 700, 10, { fill: '#2A1E18', lw: 6, seed: 3661 }); G.rrect(c, 800, 1360, 360, 70, 12, { fill: '#3A2A20', lw: 6, seed: 3662 }); });
    grade(ctx, o.mood || 'lofi');
  }
  // night street, wet asphalt, street lamps, rain. o = { who:[{..., walk}], cab: x, mood }
  function street2(ctx, t, st, o = {}) {
    const cam = st.cam, LP = [[120, 420], [620, 400], [1080, 420]];
    layer(ctx, cam, { depth: 0.5, blur: o.farBlur ?? 5, key: 'sfar' }, (c) => {
      const sk = c.createLinearGradient(0, -400, 0, 1100); sk.addColorStop(0, '#05070F'); sk.addColorStop(1, '#1A2036'); c.fillStyle = sk; c.fillRect(-700, -700, W + 1400, H + 1400);
      const r = U.mulberry32(3700);
      for (let k = -2; k < 7; k++) { const bx = k * 210 - 60, bh = 500 + r() * 500; c.fillStyle = k % 2 ? '#10141F' : '#0D111B'; c.fillRect(bx, 1150 - bh, 190, bh + 100);
        for (let q = 0; q < 14; q++) if (r() > 0.45) { c.fillStyle = r() > 0.2 ? '#E8B35A' : '#6A8AC0'; c.globalAlpha = 0.5 + r() * 0.4; c.fillRect(bx + 20 + (q % 3) * 56, 1180 - bh + Math.floor(q / 3) * 90, 34, 46); c.globalAlpha = 1; } }
      bokeh(c, t, -300, 600, W + 600, 600, { n: 30, seed: 3701, r0: 14, r1: 40 });
    });
    layer(ctx, cam, { depth: 1, key: 'smid' }, (c) => {
      const rd = c.createLinearGradient(0, 1200, 0, H + 300); rd.addColorStop(0, '#1C2030'); rd.addColorStop(1, '#0C0E16'); c.fillStyle = rd; c.fillRect(-600, 1200, W + 1200, H);
      G.rrect(c, -600, 1190, W + 1200, 40, 0, { fill: '#3A3E4A', lw: 4, seed: 3710 }); // curb
      for (const [lx, ly] of LP) { G.rrect(c, lx - 8, ly, 16, 800, 4, { fill: '#2A2E38', lw: 4, seed: 3711 + lx }); G.rrect(c, lx - 44, ly - 20, 88, 30, 10, { fill: '#3A3E48', lw: 4, seed: 3712 + lx });
        // reflection streak on the wet road
        c.save(); c.globalCompositeOperation = 'screen'; const g = c.createLinearGradient(0, 1240, 0, 1900); g.addColorStop(0, 'rgba(255,170,90,0.35)'); g.addColorStop(1, 'rgba(255,170,90,0)'); c.fillStyle = g;
        c.beginPath(); for (let y = 1240; y < 1900; y += 12) { const ww = 14 + (y - 1240) * 0.05 + Math.sin(y * 0.08 + t * 3) * 6; c.rect(lx - ww, y, ww * 2, 7); } c.fill(); c.restore();
        beam(c, t, lx, ly + 12, 1230, 70, 520, [255, 180, 100], 0.16, 3720 + lx); }
      if (o.cab !== undefined) N.cab(c, o.cab, 1250, 1);
      for (const p of o.who || []) P2(c, p.who, p.x, p.y ?? 1260, { s: 1.5, ...p }, t);
      if (o.extra) o.extra(c);
    });
    lightPass(ctx, cam, o.ambient || [58, 62, 98], LP.map(([lx]) => ({ x: lx, y: 1000, r: 430, ry: 700, color: [255, 180, 110], a: 1.15 })).concat(o.lights || []));
    ctx.save(); Shots.cam(ctx, camAt(cam, 1)); for (const [lx, ly] of LP) glow(ctx, lx, ly, 130, [255, 190, 120], 0.55); ctx.restore();
    layer(ctx, cam, { depth: 1.3, key: 'srain' }, (c) => rain(c, t, -400, -400, W + 800, H + 800, { n: 160, a: 0.3, seed: 3730, speed: 1800, len: 46 }));
    grade(ctx, o.mood || 'dark');
  }
  // apartment hallway at night: a door, warm light under it, a flickering bulb. o = { who, doorLight, mood }
  function hall2(ctx, t, st, o = {}) {
    const cam = st.cam, fl = U.noise1(t * 6, 3800) > 0.62 ? 0.35 : 1;
    layer(ctx, cam, { depth: 0.85, blur: o.farBlur ?? 2, key: 'hfar' }, (c) => {
      c.fillStyle = '#1A1E28'; c.fillRect(-600, -600, W + 1200, H + 1200);
      c.fillStyle = '#2A2422'; c.fillRect(-600, 900, W + 1200, 330); G.line(c, [[-600, 900], [W + 600, 900]], { color: '#3A322C', lw: 8, seed: 3801 }); // wainscot
      for (let k = 0; k < 12; k++) G.rrect(c, -560 + k * 190, 940, 150, 250, 6, { fill: 'rgba(0,0,0,0)', stroke: 'rgba(0,0,0,0.3)', lw: 4, seed: 3802 + k });
      G.rrect(c, 330, 280, 420, 940, 10, { fill: '#3A2A22', lw: 8, seed: 3810 }); G.rrect(c, 370, 330, 340, 380, 6, { fill: 'rgba(0,0,0,0)', stroke: '#2A1E18', lw: 5, seed: 3811 }); G.rrect(c, 370, 760, 340, 400, 6, { fill: 'rgba(0,0,0,0)', stroke: '#2A1E18', lw: 5, seed: 3812 });
      G.ellipse(c, 700, 760, 18, 18, { fill: '#C9A84A', lw: 4, seed: 3813 }); G.text(c, o.number || '4B', 540, 300 + 40, { size: 36, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#C9A84A' });
      G.rrect(c, 380, 1210, 320, 30, 6, { fill: '#5A3A2A', lw: 4, seed: 3814 }); // mat
      G.line(c, [[540, -400], [540, 120]], { color: '#111', lw: 3, seed: 3815 }); G.ellipse(c, 540, 140, 22, 30, { fill: fl > 0.5 ? '#FFE9B0' : '#8A7A5A', lw: 3, seed: 3816 });
      c.fillStyle = '#141820'; c.fillRect(-600, 1225, W + 1200, H);
    });
    layer(ctx, cam, { depth: 1, key: 'hmid' }, (c) => { for (const p of o.who || []) P2(c, p.who, p.x, p.y ?? 1260, { s: 1.6, ...p }, t); if (o.extra) o.extra(c); });
    const dl = o.doorLight ?? 1, L = [{ x: 540, y: 520, r: 700, ry: 900, color: [255, 220, 160], a: 0.85 * fl }];
    if (dl > 0) L.push({ x: 540, y: 1240, r: 340, ry: 120, color: [255, 190, 110], a: 1.2 * dl });
    lightPass(ctx, cam, o.ambient || [58, 60, 90], L.concat(o.lights || []));
    ctx.save(); Shots.cam(ctx, camAt(cam, 0.85)); glow(ctx, 540, 140, 230, [255, 225, 160], 0.6 * fl); if (dl > 0) { ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = `rgba(255,200,120,${0.85 * dl})`; ctx.fillRect(334, 1216, 412, 10); } ctx.restore();
    grade(ctx, o.mood || 'dark');
  }
  // a monitor in a dark room showing ANY season-1 screen (content draws in season-1 screen coordinates:
  // the screen area x 40..1040, y 220..1240). Adds screen glow, glass glare, desk spill, keyboard. o = { mood, glowCol }
  function monitor(ctx, t, st, content, o = {}) {
    const cam = st.cam, gc = o.glowCol || [90, 140, 255];
    layer(ctx, cam, { depth: 0.5, blur: 8, key: 'mfar' }, (c) => { c.fillStyle = '#0A0C14'; c.fillRect(-700, -700, W + 1400, H + 1400); bokeh(c, t, -200, -200, W + 400, 900, { n: 10, seed: 3900, r0: 30, r1: 70, cols: [[255, 160, 90], [90, 130, 255]] }); });
    // desk, stand, keyboard, bezel (lit by the room), then the emissive screen on top
    ctx.save(); Shots.cam(ctx, camAt(cam, 1));
    const dk = ctx.createLinearGradient(0, 1390, 0, 1950); dk.addColorStop(0, '#3A322C'); dk.addColorStop(1, '#1A1512'); ctx.fillStyle = dk; ctx.fillRect(-600, 1390, W + 1200, H);
    G.rrect(ctx, 6, 186, 1068, 1088, 30, { fill: '#1C2028', lw: 7, seed: 3910 }); G.rrect(ctx, 470, 1272, 140, 120, 6, { fill: '#22262E', lw: 6, seed: 3911 }); G.rrect(ctx, 330, 1380, 420, 30, 10, { fill: '#2A2E36', lw: 6, seed: 3912 });
    G.rrect(ctx, 140, 1560, 800, 150, 14, { fill: '#1E2228', lw: 6, seed: 3913 });
    for (let rr = 0; rr < 3; rr++) for (let k = 0; k < 12; k++) G.rrect(ctx, 168 + k * 62, 1580 + rr * 42, 52, 34, 5, { fill: '#2C313A', lw: 3, seed: 3914 + rr * 12 + k });
    ctx.restore();
    lightPass(ctx, cam, o.ambient || [60, 64, 92], [{ x: 540, y: 1480, r: 720, ry: 330, color: gc, a: 0.9 }, { x: 540, y: 700, r: 900, ry: 900, color: [120, 130, 170], a: 0.6 }]);
    const base = ctx.getTransform(), cv = G.scratch('L2screen', ctx.canvas.width, ctx.canvas.height), x = cv.getContext('2d');
    x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, cv.width, cv.height); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.filter = 'none';
    x.setTransform(base); Shots.cam(x, camAt(cam, 1)); x.save(); x.beginPath(); x.roundRect(40, 220, 1000, 1020, 10); x.clip(); content(x); x.restore();
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(cv, 0, 0);
    ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = 0.5; ctx.filter = `blur(${(16 * (G.scale || 1)).toFixed(1)}px)`; ctx.drawImage(cv, 0, 0); ctx.restore();
    ctx.save(); Shots.cam(ctx, camAt(cam, 1)); ctx.globalCompositeOperation = 'screen';
    const gl = ctx.createLinearGradient(100, 220, 700, 1240); gl.addColorStop(0, 'rgba(255,255,255,0)'); gl.addColorStop(0.42, 'rgba(255,255,255,0)'); gl.addColorStop(0.5, 'rgba(255,255,255,0.07)'); gl.addColorStop(0.58, 'rgba(255,255,255,0)'); ctx.fillStyle = gl; ctx.fillRect(40, 220, 1000, 1020);
    ctx.restore();
    if (o.face) layer(ctx, cam, { depth: 1.3, blur: 8, key: 'mface' }, (c) => P2(c, 'leo', o.face.x ?? 900, o.face.y ?? 2150, { s: 2.6, face: -1, look: -0.8, mood: o.face.mood || 'neutral' }, t));
    grade(ctx, o.mood || 'dark');
  }
  // ---- end card (season 2) + runner ----
  const endCard2 = (season, ep, last) => (ctx, t, s) => {
    const { black } = N; black(ctx, '#0B0A10');
    const k = ease.outBack(clamp(s.dt / 0.4), 2);
    ctx.save(); ctx.translate(490, 520); ctx.scale(k, k);
    G.text(ctx, 'NOBODY', 0, -80, { size: 120, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: CREAM, stroke: INK, strokeW: 12 });
    G.text(ctx, 'BELIEVED ME', 0, 50, { size: 96, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: RED, stroke: INK, strokeW: 12 });
    ctx.restore();
    if (s.dt > 0.6) {
      G.text(ctx, last ? `SEASON ${season} · EPISODE ${ep} · THE END` : `SEASON ${season} · EP. ${ep} · FOLLOW FOR EP. ${ep + 1}`, 490, 720, { size: 36, align: 'center', fam: 'Bungee', weight: 400, color: GOLD });
      G.rrect(ctx, 150, 880, 680, 330, 28, { fill: '#15121C', lw: 6, stroke: GOLD, seed: 990 });
      G.text(ctx, 'WANT TO TRY A CHALLENGE?', 490, 935, { size: 34, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: CREAM });
      G.text(ctx, 'TOPSTEP CODE', 490, 995, { size: 36, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: '#9AA3B8' });
      G.text(ctx, 'SIIMKE', 490, 1075, { size: 104, align: 'center', baseline: 'middle', fam: 'Bungee', weight: 400, color: GOLD, stroke: INK, strokeW: 10 });
      G.text(ctx, 'discount on your first account · referral code', 490, 1160, { size: 28, align: 'center', baseline: 'middle', fam: 'Inter', weight: 600, color: '#C9C2D6' });
      G.text(ctx, 'Fictional story. Not financial advice.', 490, 1460, { size: 34, align: 'center', fam: 'Inter', weight: 600, color: '#9AA3B8' });
      G.text(ctx, 'Trading involves substantial risk of loss.', 490, 1505, { size: 34, align: 'center', fam: 'Inter', weight: 600, color: '#9AA3B8' });
    }
  };
  // run2(SEQ, { season, ep, last }) ; without ep: no end card (test clips)
  const run2 = (SEQ, { post = { vignette: 0.5, grain: 0.07, paper: 0.12, bloom: 0.16 }, season = 2, ep, last = false } = {}) => {
    const S = SC(), shots = S.SHOTS.filter((x) => !x.end);
    if (SEQ.length !== shots.length) console.warn('shot count mismatch', SEQ.length, shots.length);
    const SH = shots.map((x, k) => ({ ...(SEQ[k] || SEQ[SEQ.length - 1]), at: x.t }));
    if (ep) SH.push({ at: S.END, in: 'fade', cam: null, draw: endCard2(season, ep, last) });
    const film = Shots.film(SH);
    globalThis.Studio.film({ post, fadeOut: 0.5, draw(ctx, t) { G.t = t; film(ctx, t); globalThis.Subs.draw(ctx, t, S.SUBS, { style: 'pop', size: 60, y: N.CAPY, maxW: 860, highlight: GOLD }); } });
  };

  globalThis.NBM2 = { wideAt, beats, beatAt, talkAt, blinkAt, P2, contactShadow, layer, lightPass, glow, beam, grade, frame, moveCam, camAt, shelfRow, forklift2, breakRoom, chip, run2, LAMPS, rain, bokeh, wallClock, pendant, HOMES, kitchen2, street2, hall2, monitor, endCard2 };
})();
