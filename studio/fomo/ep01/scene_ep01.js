// ##################################################################################################
// #  SCENE   FOMO FREDDY ep. 1 "One More Trade"                                                      #
// ##################################################################################################
const stage = makeStage({ sky: '#cfe6ff', glow: .7 }), { scene, camera } = stage;
makeRoom(scene, { back: -14, wall: '#eaf0fb', ceiling: '#eef1f7', floor: '#cfa877', lamps: 2 });
PROPS.poster(scene, -8.4, 6.5, -13.85, 0, (g, w, h) => { g.fillStyle = '#ffc928'; g.fillRect(0, 0, w, h); chalk(g, 'TO THE', w / 2, h * .28, 34, '#221b1d'); chalk(g, 'MOON', w / 2, h * .58, 46, '#221b1d'); });
PROPS.poster(scene, 3.0, 7.6, -13.85, 0, (g, w, h) => { g.fillStyle = '#22c08b'; g.fillRect(0, 0, w, h); chalk(g, 'BUY', w / 2, h * .3, 44, '#ffffff'); chalk(g, 'HIGH', w / 2, h * .62, 44, '#ffffff'); }, 2.0, 2.6);
PROPS.shelf(scene, -8.2, -12.6, 0, 3.4); PROPS.clock(scene, -3.6, 9.6, -13.9, 3, 47);
const CAPS_DATA = __CAPS__;
const END = 41.0;
// ---- the wall monitor and the laptop share one live screen
PROPS.bigDesk(scene, 0, -9);
const mon = group(scene, 0, 2.9, -9.7);
add(mon, block(9.6, 5.8, .5, { r: .25 }), '#22262e', 0, 4.1, 0); add(mon, block(.9, 1.2, .5, { r: .1 }), '#2a2e36', 0, .6, 0); add(mon, block(3.2, .2, 1.6, { r: .08 }), '#2a2e36', 0, .1, 0);
const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 600;
const chartTex = new THREE.CanvasTexture(cv); chartTex.colorSpace = THREE.SRGBColorSpace;
const screenMat = new THREE.MeshBasicMaterial({ map: chartTex, color: new THREE.Color(1.3, 1.3, 1.3) });
const scr = new THREE.Mesh(new THREE.PlaneGeometry(9.0, 5.2), screenMat); scr.position.set(0, 4.1, .27); mon.add(scr);
PROPS.desk(scene, -2.8, -4.2, 0, { paper: false, pencil: null });
const lap = group(scene, -2.8, 2.36, -4.0);
add(lap, block(2.7, .14, 1.9, { r: .05 }), '#3a3f4c', 0, .07, 0);
const lid = group(lap, 0, .14, -.9); add(lid, block(2.7, 1.8, .1, { r: .05 }), '#3a3f4c', 0, .9, 0);
const lapScr = new THREE.Mesh(new THREE.PlaneGeometry(2.45, 1.5), screenMat); lapScr.position.set(0, .92, .06); lid.add(lapScr);
// ---- the BUY button: it grows with the position size
const BTN = [2.2, -4.4];
const btn = group(scene, BTN[0], 0, BTN[1]);
add(btn, tube(.42, 2.5, { top: .32 }), '#8f9bab', 0, 1.25, 0); add(btn, tube(.75, .3), '#2a2e36', 0, 2.62, 0);
const cap = group(btn, 0, 2.78, 0); const dome = add(cap, ball(.62), '#ff2a2a', 0, 0, 0); dome.scale.set(1, .55, 1);
const capS = (t) => track(t, [[0, 1], [10.9, 1], [11.15, 1.75], [11.4, 1.6], [14.9, 1.6], [15.15, 2.6], [15.4, 2.4], [30.4, 2.4], [30.7, 4.4], [31.0, 4.0], [38.85, 4.0], [39.1, 1]]);
const capTop = (t) => 2.78 + .62 * .55 * capS(t);
// ---- door (back wall, right)
const door = group(scene, 6.6, 0, -13.9); add(door, block(4.0, 7.8, .3, { r: .05 }), '#ffffff', 0, 3.9, 0);
const leaf = group(door, -1.6, 0, .2); add(leaf, block(3.2, 7.2, .22, { r: .05 }), '#b8713f', 1.6, 3.6, 0); add(leaf, ball(.16), '#ffd667', 2.8, 3.5, .2);
const doorOpen = (t) => Math.max(smooth(4.55, 4.8, t) * (1 - smooth(6.4, 6.8, t)), smooth(24.45, 24.7, t) * (1 - smooth(25.9, 26.3, t)));
// ---- props in hands
const card = group(null); add(card, block(1.1, .7, .06, { r: .06 }), plastic('#ffffff', { map: paint(220, 140, (g, w, h) => { const s = g.createLinearGradient(0, 0, w, h); s.addColorStop(0, '#ffe27a'); s.addColorStop(1, '#d9a21b'); g.fillStyle = s; g.fillRect(0, 0, w, h); g.fillStyle = '#c98a1a'; g.fillRect(20, 50, 44, 32); chalk(g, 'LARRY', w / 2 + 30, 112, 22, '#5a3a08'); }) }));
const stopSign = group(scene); stopSign.scale.setScalar(1.6); add(stopSign, tube(.7, .1, { seg: 8 }), plastic('#ffffff', { map: paint(128, 128, (g, w, h) => { g.fillStyle = '#e8262f'; g.fillRect(0, 0, w, h); chalk(g, 'STOP', w / 2, h * .62, 34, '#ffffff'); }) }), 0, 0, 0, 90, 0, 22.5);
const bradSign = group(null); add(bradSign, tube(.07, 5.4), '#c98d4c', 0, 2.7, 0); add(bradSign, block(2.3, 1.4, .08, { r: .04 }), '#ffffff', 0, 5.8, 0);
{ const m = new THREE.Mesh(new THREE.PlaneGeometry(2.15, 1.25), new THREE.MeshStandardMaterial({ roughness: .8, map: paint(256, 150, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); chalk(g, '$0', w / 2, 70, 54, '#221b1d'); chalk(g, '3 YEARS', w / 2, 128, 28, '#221b1d'); }) })); m.position.set(0, 5.8, .05); bradSign.add(m); }
// ---- the gang
const FRED = { shirt: '#22c08b', hoodie: true, string: '#ffffff', pants: '#3a3f55', shoes: '#ffffff', sole: '#22c08b', hair: ['spiky', '#3a2416'], hat: ['cap', '#ffc928'], badge: ['bolt', '#ffc928'], face: { brow: '#3a2416' } };
const fred = makeKid(FRED); scene.add(fred.root);
const ricky = makeKid({ shirt: '#e84a5f', pants: '#2c2c3a', hat: ['band', '#ffffff'], hair: ['short', '#2a1a14'], skin: '#a56b46', face: { brow: '#1f1715' } }); scene.add(ricky.root);
const larry = makeKid({ shirt: '#8d55ff', collar: '#ffffff', pants: '#2b2440', hair: ['swoop', '#1a1414'], badge: ['star', '#ffd400'], skin: '#e0a878', shoes: '#1a1a1a', sole: '#ffd400' }); scene.add(larry.root); larry.elbowR.add(card); card.position.set(0, -1.15, .35); card.rotation.x = 180 * D;
const brad = makeKid({ shirt: '#9aa3b8', stripe: '#ffffff', pants: '#59507a', glasses: '#2a2a33', hair: ['bob', '#c9a56a'] }); scene.add(brad.root); scene.add(bradSign); bradSign.position.set(-5.0, 0, -9.9); bradSign.rotation.y = -33 * D;
const pete = makeKid({ shirt: '#ff9e2c', pants: '#2b4a8f', hair: ['curly', '#7a4a28'], face: { freckles: true } }); scene.add(pete.root);
const BRAD = [-6.4, -9.8]; PROPS.chair(scene, BRAD[0], BRAD[1], 20, '#2f7be0');
const puffs = makePuffs(scene, [[BTN[0], 2.9, BTN[1], 10.3, .5, 8], [BTN[0], 3.4, BTN[1], 16.0, .8, 10], [BTN[0], 4.3, BTN[1], 32.0, 1.6, 16], [BTN[0], 2.9, BTN[1], 39.6, .5, 8], [6.0, 2.5, -12.6, 4.75, .9, 10], [0, 7, -9.2, 34.5, 1.8, 18]]);
// ---- money
const T_L2 = 11.8, T_L3 = 19.8, T_UP0 = 33.2, T_UP1 = 34.5;
const pnl = (t) => t < T_L2 ? -50 : t < T_L3 ? -150 : t < T_UP0 ? -550 : t < T_UP1 ? lerp(-550, 0, smooth(T_UP0, T_UP1, t)) : t < 40.3 ? 0 : -50;
const price = (u) => .64 + .02 * Math.sin(u * 3.1) + .012 * Math.sin(u * 8.3) - .07 * smooth(.2, 1.2, u) - .11 * smooth(T_L2 - .3, T_L2, u) - .22 * smooth(T_L3 - .3, T_L3, u) + .4 * smooth(T_UP0, T_UP1, u) - .07 * smooth(39.8, 40.3, u);
function drawChart(t) {
  const g = cv.getContext('2d'), w = cv.width, h = cv.height;
  g.fillStyle = '#0b0e16'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,.07)'; g.lineWidth = 2;
  for (let i = 1; i < 6; i++) { g.beginPath(); g.moveTo(0, i * h / 6); g.lineTo(w, i * h / 6); g.stroke(); }
  g.font = '800 32px Montserrat, sans-serif'; g.fillStyle = '#9aa3b8'; g.fillText("FREDDY'S ACCOUNT", 30, 48);
  const X = (u) => 30 + u / END * (w - 60), Y = (p) => h - 60 - p * (h - 160);
  g.lineWidth = 8; g.lineJoin = 'round'; let pu = 0;
  for (let u = .05; u <= Math.min(t, END); u += .05) { g.strokeStyle = price(u) >= price(pu) - .0004 ? '#36f08a' : '#ff3b4f'; g.beginPath(); g.moveTo(X(pu), Y(price(pu))); g.lineTo(X(u), Y(price(u))); g.stroke(); pu = u; }
  const v = Math.round(pnl(t)), txt = (v < 0 ? '-$' : v > 0 ? '+$' : '$') + Math.abs(v).toLocaleString('en-US') + (v === 0 ? '.00' : ''), col = v < 0 ? '#ff3b4f' : '#36f08a';
  g.font = '800 120px Montserrat, sans-serif'; const tw = g.measureText(txt).width; g.fillStyle = 'rgba(11,14,22,.75)'; g.fillRect(w / 2 - tw / 2 - 30, 70, tw + 60, 150);
  g.fillStyle = col; g.fillText(txt, w / 2 - tw / 2, 190);
  chartTex.needsUpdate = true;
}
// ---- shots: [start, from cam pos, from look, to cam pos, to look]
const SHOTS = [
  [0, [-.4, 5.3, 2.8], [-.6, 4.8, -7], [-.4, 5.0, 1.8], [-.6, 4.7, -7]],
  [2.3, [-.2, 4.9, -1.2], [-.6, 4.5, -5.6], [-.2, 4.9, -1.7], [-.6, 4.5, -5.6]],
  [4.5, [-3.0, 6.5, 3.5], [3.5, 4.2, -9], [-2.5, 6.3, 2.8], [3.6, 4.2, -9]],
  [6.8, [2.6, 5.0, -2.2], [3.8, 4.5, -6.8], [2.8, 4.9, -2.7], [3.8, 4.5, -6.8]],
  [9.0, [3.4, 5.0, -.6], [.9, 4.1, -5.0], [3.2, 5.0, -1.1], [.9, 4.1, -5.0]],
  [10.8, [3.9, 3.8, -1.0], [2.2, 3.2, -4.4], [4.4, 3.9, -.2], [2.2, 3.4, -4.4]],
  [11.6, [0, 4.6, .6], [-.3, 5.4, -8], [0, 4.8, -.4], [-.3, 5.4, -8]],
  [13.0, [2.9, 4.9, -3.0], [3.8, 4.5, -6.8], [3.0, 4.9, -3.5], [3.8, 4.5, -6.8]],
  [14.7, [-1.6, 5.6, 4.0], [1.2, 3.6, -4.8], [-1.2, 5.2, 3.2], [1.2, 3.6, -4.8]],
  [16.3, [-1.0, 5.0, .4], [1.0, 4.4, -5.0], [-.8, 5.0, -.3], [1.0, 4.4, -5.0]],
  [19.6, [0, 5.7, -2.4], [0, 6.8, -9.7], [0, 5.9, -3.2], [0, 6.9, -9.7]],
  [21.3, [-6.2, 5.6, -.2], [-4.4, 5.5, -6.6], [-5.9, 5.6, -1.0], [-4.4, 5.6, -6.6]],
  [23.5, [6.2, 5.4, -4.6], [6.0, 4.0, -11], [6.3, 5.4, -5.4], [6.4, 4.0, -12.5]],
  [26.1, [-8.4, 5.4, -3.4], [-6.4, 4.6, -9.8], [-8.3, 5.2, -4.1], [-6.4, 4.6, -9.8]],
  [30.2, [-.6, 6.2, 5.2], [1.2, 4.2, -4.8], [.4, 6.8, 4.2], [1.6, 4.8, -4.8]],
  [33.1, [0, 5.7, -2.4], [0, 6.8, -9.7], [0, 5.8, -3.0], [0, 6.9, -9.7]],
  [34.4, [0, 6.6, 5.8], [0, 4.6, -6.5], [0, 6.2, 4.8], [0, 4.6, -6.5]],
  [36.0, [-.5, 4.3, -1.1], [-2.8, 3.1, -4.6], [-.8, 4.1, -1.6], [-2.8, 3.1, -4.6]],
  [37.7, [-.8, 4.4, -1.4], [-2.8, 3.5, -5.2], [-.9, 4.4, -1.7], [-2.8, 3.6, -5.4]],
  [38.9, [3.4, 5.0, -.6], [.9, 4.1, -5.0], [3.1, 5.0, -1.2], [.9, 4.1, -5.0]],
];
const camAt = (t) => { let k = 0; SHOTS.forEach((s, i) => { if (t >= s[0]) k = i; }); const s = SHOTS[k], t1 = SHOTS[k + 1] ? SHOTS[k + 1][0] : END, u = smooth(s[0], t1, t);
  return [s[1].map((v, i) => lerp(v, s[3][i], u)), s[2].map((v, i) => lerp(v, s[4][i], u))]; };
// ---- captions
const bradTag = caption('$0 · 3 YEARS', { t0: 26.7, t1: 30.2, x: 0, y: 0, size: 70, tilt: -6, hit: 1.6 });
const CAPS = CAPS_DATA.map(([s, a, b]) => caption(s, { t0: Math.max(0, a), t1: b, y: 1190, size: s.length > 12 ? 92 : s.length > 8 ? 112 : s.length > 5 ? 138 : 168, hit: 1.5 }));
// ---- Freddy's performance
const F0 = [-.6, -5.6], SP = [.9, -5.0], LAP = [-2.8, -6.2];
function slam(t, tHit, s = 1) {   // anticipation -> slam -> settle; returns a pose at the button
  const up = { armR: [176, 14, 6], armL: [20, 20, 30], lean: -6, face: 'go' }, down = { armR: [62 - 18 * (s - 1), 4, 0], armL: [30, 30, 30], lean: 26, sq: .92, face: 'go' };
  return mix(mix(POSES.stand(t), up, smooth(tHit - .6, tHit - .2, t)), down, smooth(tHit - .2, tHit, t));
}
function fredPose(t) {
  const at = (p, o) => ({ ...o, x: p[0], z: p[1] });
  if (t < 4.5) return at(F0, { ...POSES.stand(t), face: t < 2.3 ? 'worry' : 'awkward', ...(t > 2.3 ? POSES.shrug() : {}) });
  if (t < 9.0) return at(F0, { ...POSES.stand(t), yaw: 32, face: t < 6.8 ? 'shock' : 'worry', head: [0, 18, 0] });
  if (t < 10.9) return at(SP, { ...(t > 10.5 ? POSES.cheer(t) : slam(t, 10.3)), yaw: 35, face: t > 10.5 ? 'happy' : 'go' });
  if (t < 14.8) return at(SP, { ...(t > T_L2 ? POSES.stand(t) : POSES.cheer(t)), yaw: 20, face: t > T_L2 ? 'shock' : 'happy', head: t > T_L2 ? [-14, -20, 0] : [0, 0, 0] });
  if (t < 16.3) return at(SP, { ...(t > 16.1 ? POSES.cheer(t) : slam(t, 16.0, 1.6)), yaw: 35 });
  if (t < 19.6) { const k = smooth(17.6, 18.1, t); return at(SP, { ...mix(POSES.point(t), { armR: [150, 30, 20], armL: [20, 10, 20], lean: -8 }, k), yaw: 5, face: 'grin' }); }
  if (t < 21.3) return at(SP, { ...POSES.panic(t), yaw: 10 });
  if (t < 30.2) return at(SP, { ...POSES.stand(t), yaw: t < 23.5 ? -40 : t < 26.1 ? 50 : -60, face: t < 23.5 ? 'grin' : t < 26.1 ? 'worry' : 'sideeye' });
  if (t < 31.2) { const k = smooth(30.5, 31.2, t); return { ...POSES.run(t * 23), x: lerp(-1.0, .9, k), z: lerp(-6.4, -5.4, k), yaw: 40, face: 'go' }; }
  if (t < 32.0) { const k = (t - 31.2) / .8; return { ...POSES.leap(k), x: lerp(.9, BTN[0], k), z: lerp(-5.4, BTN[1], k), y: lerp(0, capTop(t), k) + 3.2 * 4 * k * (1 - k) - 2, yaw: 30 }; }
  if (t < 36.0) { const y = capTop(t) - .05 * wobble(t - 32, 12, 4); return { ...(t < 32.5 ? POSES.land() : POSES.cheer(t)), x: BTN[0], z: BTN[1], y, yaw: 10, face: t < 32.5 ? 'wince' : 'happy' }; }
  if (t < 37.7) { const k = smooth(36.3, 36.9, t); return at(LAP, { ...mix(POSES.stand(t), { armL: [80, 4, 30], armR: [80, 4, 30], lean: 22 }, k * (1 - smooth(37.0, 37.4, t))), face: t > 36.9 ? 'happy' : 'smile' }); }
  if (t < 38.9) return at(LAP, { ...POSES.stand(t), face: 'sideeye', head: [0, -10, 6] });
  return at(SP, { ...(t > 39.8 ? POSES.stand(t) : slam(t, 39.6)), yaw: 35, face: t > 39.8 ? 'grin' : 'go' });
}
const R0 = [3.9, -6.8], L0 = [-4.4, -6.6], P0 = [5.7, -9.0];
function rickyPose(t) {
  if (t < 4.75) return { x: 6.6, z: -13.4, face: 'yell' };
  if (t < 6.4) { const k = smooth(4.75, 6.4, t); return { ...POSES.run(t * 22), x: lerp(6.6, R0[0], k), z: lerp(-13.2, R0[1], k), yaw: -150 + 150 * smooth(5.2, 5.8, t) - 30, face: 'go' }; }
  const talk = (t > 6.8 && t < 9.0) || (t > 13.0 && t < 14.7) || t > 39.4;
  if (talk) return { ...(t > 13 && t < 14.7 ? POSES.point(t, 1) : POSES.yell(t, 1)), x: R0[0], z: R0[1], yaw: -25 };
  if (t > T_UP1 && t < 36) return { ...POSES.cheer(t, 1), x: R0[0], z: R0[1], yaw: -30 };
  return { ...POSES.stand(t, 1), x: R0[0], z: R0[1], yaw: -50, face: t > T_L3 && t < 21.3 ? 'grin' : 'smile' };
}
function larryPose(t) {
  if (t < 21.3) return { x: -14, z: -6, face: 'smile' };
  if (t < 22.2) { const k = smooth(21.3, 22.2, t); return { ...POSES.run(t * 22), x: lerp(-11, L0[0], k), z: L0[1], yaw: 80, face: 'grin' }; }
  if (t < 30.2) return { ...POSES.stand(t, 2), armR: [165 + 6 * Math.sin(t * 6), 12, 8], x: L0[0], z: L0[1], yaw: t < 26 ? -20 : 25, face: t < 26 ? 'grin' : 'smile' };
  if (t > T_UP1 && t < 36) return { ...POSES.cheer(t, 2), x: L0[0], z: L0[1], yaw: 30 };
  return { ...POSES.stand(t, 2), x: L0[0], z: L0[1], yaw: 30 };
}
function petePose(t) {
  if (t < 24.3) return { ...(t > T_L2 && t < 13 || t > T_L3 ? POSES.panic(t, 3) : POSES.stand(t, 3)), x: P0[0], z: P0[1], yaw: -30, face: t > T_L2 ? 'scared' : 'worry' };
  const k = smooth(24.5, 25.9, t); return { ...POSES.run(t * 25), x: lerp(P0[0], 6.6, k), z: lerp(P0[1], -13.6, k), yaw: 180 - 20, face: 'scared', head: [0, 0, 0] };
}
function bradPose(t) {
  const sign = t > 26.1 && t < 30.2;
  return { ...POSES.sit(t, 4), ...(sign ? { armR: [150, 8, 30] } : {}), x: BRAD[0], z: BRAD[1], y: 0, yaw: 20, face: t > T_UP1 && t < 36 ? 'happy' : 'smile' };
}
function renderAt(t) {
  drawChart(t);
  pose(fred, fredPose(t)); pose(ricky, rickyPose(t)); pose(larry, larryPose(t)); pose(pete, petePose(t)); pose(brad, bradPose(t));
  ricky.root.visible = t > 4.7; larry.root.visible = t > 21.25; pete.root.visible = t < 25.95; card.visible = t > 22.2; bradSign.visible = false;
  leaf.rotation.y = -100 * D * doorOpen(t);
  lid.rotation.x = lerp(-14, 88, smooth(36.4, 36.9, t) * (1 - smooth(37.75, 37.95, t))) * D + (t > 37.95 ? -8 * wobble(t - 37.95, 14, 4) * D : 0);
  const s = capS(t), hit = [10.3, 16.0, 32.0, 39.6].reduce((a, h) => a + Math.max(0, wobble(t - h, 18, 5)), 0);
  cap.scale.set(s, s * (1 - .4 * hit), s);
  // the STOP sign gets thrown away
  { const k = clamp((t - 18.1) / 1.1); stopSign.visible = t > 16.3 && t < 19.3;
    const hand = [SP[0] + .9, 5.6, SP[1] + .4]; stopSign.position.set(hand[0] + 6 * k, hand[1] + 3 * k - 9 * k * k, hand[2] + 2 * k); stopSign.rotation.set(0, 0, -t * 9 * (k > 0 ? 1 : 0)); if (k === 0) stopSign.visible = t > 17.6 && t < 19.3; }
  puffs(t);
  const [p, l] = camAt(t), sh = [10.3, 16.0, 39.6].reduce((a, h) => a + .1 * wobble(t - h, 46, 7), 0) + .28 * wobble(t - 32.0, 40, 6) + .14 * wobble(t - T_L2, 50, 7) + .2 * wobble(t - T_L3, 50, 6) + .08 * wobble(t - 4.75, 50, 8);
  camera.position.set(p[0] + sh * .5, p[1] + sh, p[2]); camera.lookAt(l[0] + sh * .3, l[1] + sh * .4, l[2]); camera.rotateZ((-1.2 * Math.sin(t * 1.4) + 8 * sh) * D); camera.updateMatrixWorld();
  screenMat.color.setScalar(1.3 + .8 * Math.max(0, wobble(t - T_UP1, 10, 5)));
  stage.render();
  CAPS.forEach((f) => f(t));
  { const [bx, by] = onScreen(camera, BRAD[0], 7.4, BRAD[1]); bradTag(t, clamp(bx, 260, 820), clamp(by, 380, 900)); }
}
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
</script>
</div>
</body></html>
