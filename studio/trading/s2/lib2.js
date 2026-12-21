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
    const mouth = o.talk ? { open: clamp(op * 1.15), wide: 0.45 + 0.35 * Math.sin(t * 11 + h), talking: op > 0.05 } : mood.mouth;
    const headRot = (o.headRot || 0) + U.noise1(t * 0.45, h + 3) * 0.06 * en + op * Math.sin(t * 6.1 + h) * 0.035;
    const look = (o.look ?? 0) + U.noise1(t * 0.25, h + 9) * 0.18 * en;
    const lookY = (o.lookY ?? 0) + U.noise1(t * 0.22, h + 13) * 0.08 * en;
    contactShadow(ctx, x, y, (o.s || 1) * 1.0, o.pose === 'sit');
    Ch.person(ctx, { x, y: y - breath * 1.2 * (o.s || 1), s: o.s || 1, sx: o.face || 1, sy: 1 + breath * 0.006 * en, rot: U.noise1(t * 0.3, h) * 0.01 * en,
      pose: o.pose || 'stand', style: CAST[who], ...mood, mouth, blink: o.mood === 'sleep' ? 0 : blinkAt(who, t), headRot, look, lookY,
      gesture: o.gesture || null, sweat: o.sweat || 0, crossArms: !!o.cross, shadow: false, seed: 4000 + who.length * 31 });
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
  const run2 = (SEQ, { post = { vignette: 0.5, grain: 0.07, paper: 0.12, bloom: 0.16 } } = {}) => {
    const S = SC(), shots = S.SHOTS.filter((x) => !x.end);
    const SH = shots.map((x, k) => ({ ...(SEQ[k] || SEQ[SEQ.length - 1]), at: x.t }));
    const film = Shots.film(SH);
    globalThis.Studio.film({ post, fadeOut: 0.5, draw(ctx, t) { G.t = t; film(ctx, t); globalThis.Subs.draw(ctx, t, S.SUBS, { style: 'pop', size: 60, y: N.CAPY, maxW: 860, highlight: GOLD }); } });
  };

  globalThis.NBM2 = { talkAt, blinkAt, P2, contactShadow, layer, lightPass, glow, beam, grade, frame, moveCam, camAt, shelfRow, forklift2, breakRoom, chip, run2, LAMPS };
})();
