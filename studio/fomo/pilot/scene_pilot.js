// ##################################################################################################
// #  SCENE   FOMO FREDDY, pilot: "Everyone is buying"                                                #
// ##################################################################################################
const stage = makeStage({ sky: '#cfe6ff', glow: .7 }), { scene, camera } = stage;
makeRoom(scene, { back: -14, wall: '#eaf0fb', ceiling: '#eef1f7', floor: '#cfa877', lamps: 2 });
PROPS.poster(scene, -8.4, 6.5, -13.85, 0, (g, w, h) => { g.fillStyle = '#ffc928'; g.fillRect(0, 0, w, h); chalk(g, 'TO THE', w / 2, h * .28, 34, '#221b1d'); chalk(g, 'MOON', w / 2, h * .58, 46, '#221b1d'); });
PROPS.poster(scene, 8.4, 6.5, -13.85, 0, (g, w, h) => { g.fillStyle = '#22c08b'; g.fillRect(0, 0, w, h); chalk(g, 'BUY', w / 2, h * .3, 44, '#ffffff'); chalk(g, 'HIGH', w / 2, h * .62, 44, '#ffffff'); });
PROPS.shelf(scene, -8.2, -12.6, 0, 3.4); PROPS.cup(scene, 2.6, 2.9, -8.4);
// ---- the trading desk and the big monitor
PROPS.bigDesk(scene, 0, -9);
const mon = group(scene, 0, 2.9, -9.7);
add(mon, block(9.6, 5.8, .5, { r: .25 }), '#22262e', 0, 4.1, 0); add(mon, block(.9, 1.2, .5, { r: .1 }), '#2a2e36', 0, .6, 0); add(mon, block(3.2, .2, 1.6, { r: .08 }), '#2a2e36', 0, .1, 0);
const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 600;
const chartTex = new THREE.CanvasTexture(cv); chartTex.colorSpace = THREE.SRGBColorSpace;
const screenMat = new THREE.MeshBasicMaterial({ map: chartTex, color: new THREE.Color(1.3, 1.3, 1.3) });
const scr = new THREE.Mesh(new THREE.PlaneGeometry(9.0, 5.2), screenMat); scr.position.set(0, 4.1, .27); mon.add(scr);
// ---- the BUY button on a stand
const btn = group(scene, 1.9, 0, -3.6);
add(btn, tube(.42, 2.5, { top: .32 }), '#8f9bab', 0, 1.25, 0); add(btn, tube(.75, .3), '#2a2e36', 0, 2.62, 0);
const cap = group(btn, 0, 2.78, 0); add(cap, ball(.62), '#ff2a2a', 0, 0, 0).scale.set(1, .55, 1);
// ---- the gang
const FRED = { shirt: '#22c08b', hoodie: true, string: '#ffffff', pants: '#3a3f55', shoes: '#ffffff', sole: '#22c08b', hair: ['spiky', '#3a2416'], hat: ['cap', '#ffc928'], badge: ['bolt', '#ffc928'], face: { brow: '#3a2416' } };
const fred = makeKid(FRED); scene.add(fred.root);
const larry = makeKid({ shirt: '#8d55ff', collar: '#ffffff', pants: '#2b2440', hair: ['swoop', '#1a1414'], badge: ['star', '#ffd400'], skin: '#e0a878', shoes: '#1a1a1a', sole: '#ffd400' }); scene.add(larry.root);
const ricky = makeKid({ shirt: '#e84a5f', pants: '#2c2c3a', hat: ['band', '#ffffff'], hair: ['short', '#2a1a14'], skin: '#a56b46', face: { brow: '#1f1715' } }); scene.add(ricky.root);
const brad = makeKid({ shirt: '#9aa3b8', stripe: '#ffffff', pants: '#59507a', glasses: '#2a2a33', hair: ['bob', '#c9a56a'] }); scene.add(brad.root);
const pete = makeKid({ shirt: '#ff9e2c', pants: '#2b4a8f', hair: ['curly', '#7a4a28'], face: { freckles: true } }); scene.add(pete.root);
const pieces = makePieces(FRED); scene.add(pieces.root); setFace(pieces.kid, 'dizzy');
const T_SLAM = 4.62, T_TICK = 8.3, T_POP = 9.55, T_MOON = 10.6, END = 12.4;
const puffs = makePuffs(scene, [[0, 2.4, -5, T_POP - .02, 1.3, 14], [1.9, 2.9, -3.6, T_SLAM, .5, 8]]);
// ---- price: FOMO ramp, buy at the exact top, one tick down, liquidated, then (of course) the moon
const price = (u) => u < 5 ? .1 + .78 * (u / 5) ** 2.4 + .012 * Math.sin(u * 9) : u < T_TICK ? .88 + .006 * Math.sin(u * 7) : u < T_MOON ? .865 + .004 * Math.sin(u * 9) : .865 + .55 * ((u - T_MOON) / 1.8) ** 1.5;
function drawChart(t) {
  const g = cv.getContext('2d'), w = cv.width, h = cv.height;
  g.fillStyle = '#0b0e16'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,.07)'; g.lineWidth = 2;
  for (let i = 1; i < 6; i++) { g.beginPath(); g.moveTo(0, i * h / 6); g.lineTo(w, i * h / 6); g.stroke(); }
  g.font = '800 34px Montserrat, sans-serif'; g.fillStyle = '#9aa3b8'; g.fillText("FREDDY'S ACCOUNT", 30, 50);
  const X = (u) => 30 + u / END * (w - 60), Y = (p) => h - 40 - p * (h - 130);
  g.lineWidth = 9; g.lineJoin = 'round'; let pu = 0;
  for (let u = .05; u <= Math.min(t, END); u += .04) { g.strokeStyle = price(u) >= price(pu) - .0005 ? '#36f08a' : '#ff3b4f'; g.beginPath(); g.moveTo(X(pu), Y(price(pu))); g.lineTo(X(u), Y(price(u))); g.stroke(); pu = u; }
  if (t >= T_SLAM) { g.fillStyle = '#ffd400'; g.beginPath(); g.arc(X(5), Y(price(5)), 16, 0, TAU); g.fill(); g.font = '800 40px Montserrat, sans-serif'; g.fillText('BUY 50x', X(5) - 90, Y(price(5)) - 34); }
  const box = (txt, col) => { g.font = '800 44px Montserrat, sans-serif'; const tw = g.measureText(txt).width; g.fillStyle = 'rgba(20,24,36,.92)'; g.fillRect(w - tw - 70, h - 110, tw + 44, 74); g.strokeStyle = col; g.lineWidth = 4; g.strokeRect(w - tw - 70, h - 110, tw + 44, 74); g.fillStyle = col; g.fillText(txt, w - tw - 48, h - 56); };
  if (t >= T_POP) { if (Math.floor(t * 4) % 2 === 0 || t > T_MOON) box('LIQUIDATED', '#ff3b4f'); }
  else if (t >= T_TICK) box('-$4,950', '#ff3b4f');
  else if (t >= T_SLAM) box('+$0.00', '#36f08a');
  if (t >= T_TICK && t < T_POP) { g.font = '800 40px Montserrat, sans-serif'; g.fillStyle = '#ff3b4f'; g.fillText('-1 tick', X(T_TICK) - 40, Y(price(T_TICK)) + 70); }
  chartTex.needsUpdate = true;
}
// ---- shots: a new picture every ~1.5-2.5 s (cut on every line)
const SHOTS = [
  [0, (t) => [[0, 5.6, 5.0 - .4 * t], [0, 4.4, -7]], 'front'],
  [1.3, (t) => [[-1.2 + .2 * (t - 1.3), 4.9, 2.2 - .35 * (t - 1.3)], [-3.2, 4.2, -5.8]], 'front'],
  [4.1, (t) => [[3.4, 3.8, .2 - .3 * (t - 4.1)], [1.0, 3.2, -4.0]], 'front'],
  [5.6, (t) => [[1.4, 6.2, -.4 - .5 * (t - 5.6)], [0, 5.6, -9.7]], 'screen'],
  [7.7, (t) => [[0, 6.4, -4.3 - .15 * (t - 7.7)], [0, 6.6, -9.7]], 'screen'],
  [9.3, (t) => [[.6, 4.8, 4.2 - .3 * (t - 9.3)], [0, 3.4, -5]], 'front'],
  [10.5, (t) => [[0, 6.6, 9.0 - .4 * (t - 10.5)], [0, 4.4, -7]], 'front'],
];
const shotAt = (t) => { let k = 0; SHOTS.forEach((s, i) => { if (t >= s[0]) k = i; }); return SHOTS[k]; };
// ---- captions: 1-2 words, big, middle of the screen, on the narrator's words
const CAPS = [['EVERYONE', .1, .6], ['IS BUYING', .6, 1.4], ['LEVERAGE LARRY', 1.4, 2.2], ['SAYS', 2.2, 2.9], ['50X', 2.9, 4.2], ['SO YOU BUY', 4.2, 5.7], ['AT THE', 5.7, 6.0], ['EXACT TOP', 6.0, 7.9], ['IT DROPS', 7.9, 8.3], ['ONE TICK', 8.3, 9.4], ['LIQUIDATED', 9.4, 10.7], ['CLASSIC', 10.7, 11.2], ['FREDDY', 11.2, 99]]
  .map(([s, a, b]) => caption(s, { t0: a, t1: b, y: 1180, size: s.length > 10 ? 104 : s.length > 6 ? 132 : 168, hit: 1.5 }));
const oof = caption('oof', { t0: T_POP + .1, t1: T_POP + 1.3, x: 0, y: 0, size: 90, tilt: -8, hit: 1.7 });
const stand = (K, x, z, yaw, t, s, face, extra = {}) => pose(K, { ...POSES.stand(t, s), x, z, yaw, face, ...extra });
function renderAt(t) {
  drawChart(t);
  const [, camF, side] = shotAt(t), watching = side === 'screen';
  const yawW = watching ? 180 : 0;
  // Freddy
  if (t < 4.1) stand(fred, 0, -5, 0, t, 0, t < .7 ? 'shock' : 'grin', { head: [0, t < 1.3 ? -20 : 0, 0] });
  else if (t < 5.6) { const k = smooth(4.1, 4.5, t), hit = t >= T_SLAM;
    const up = { ...POSES.stand(t), armR: [176, 14, 6], armL: [20, 20, 30], lean: -6, face: 'go' }, down = { armR: [62, 4, 0], armL: [30, 30, 30], lean: 26, sq: .92, face: 'go' };
    pose(fred, { ...mix(mix(POSES.stand(t), up, k), down, smooth(4.5, T_SLAM, t)), ...(t > 4.9 ? POSES.cheer(t) : {}), x: .5, z: -4.4, yaw: 34, face: t > 4.9 ? 'happy' : 'go' }); }
  else if (t < T_TICK) pose(fred, { ...POSES.cheer(t), x: 0, z: -5, yaw: 180 });
  else if (t < 9.3) pose(fred, { ...(t < 8.6 ? POSES.stand(t) : POSES.panic(t)), x: 0, z: -5, yaw: 180, face: t < 8.6 ? 'worry' : 'scared' });
  else pose(fred, { ...POSES.flail(t), x: 0, z: -5, y: 0, air: false, yaw: 0, face: 'scared' });
  fred.root.visible = t < T_POP;
  popPieces(pieces, t - T_POP, [0, 0, -5], 0);
  const pk = t - T_POP;
  // the button squashes when slammed
  btn.visible = t < 5.6;
  cap.scale.y = 1 - .45 * Math.max(0, wobble(t - T_SLAM, 18, 5)) - (t >= T_SLAM && t < T_SLAM + .12 ? .3 : 0);
  // friends: hype, watch, shock, then cheer for the moon
  const fr = (K, x, z, s, i) => {
    if (watching) return pose(K, { ...(t < T_TICK ? POSES.cheer(t, s) : POSES.stand(t, s)), x, z, yaw: 180, face: t < T_TICK ? 'happy' : 'shock' });
    if (t >= T_MOON) return pose(K, { ...(i === 2 ? POSES.shrug() : i === 1 ? POSES.yell(t, s) : POSES.cheer(t, s)), x, z, yaw: -x * 3, face: i === 2 ? 'awkward' : 'happy' });
    if (t >= 9.3) return pose(K, { ...POSES.stand(t, s), x, z, yaw: -x * 4, face: 'shock' });
    if (K === larry && t >= 1.3 && t < 4.1) return pose(K, { ...POSES.point(t, s), x, z, yaw: 18, face: t < 2.9 ? 'grin' : 'yell2' });
    return pose(K, { ...(i % 2 ? POSES.yell(t, s) : POSES.point(t, s)), x, z, yaw: -x * 4, face: 'yell' });
  };
  fr(larry, -3.3, -5.8, 1.1, 0); fr(ricky, 3.3, -5.8, 2.3, 1); fr(brad, -5.8, -7.2, 3.1, 2); fr(pete, 5.8, -7.2, 4.4, 3);
  if (t >= 9.3 && t < T_MOON) pete.root.position.x = 5.8 + 3 * smooth(9.4, 10.4, t);  // Paperhands Pete is already leaving
  puffs(t);
  // camera with hits
  const [p, l] = camF(t), sh = .14 * wobble(t - T_SLAM, 46, 7) + .2 * wobble(t - T_TICK, 50, 6) + .16 * wobble(t - T_POP, 40, 7);
  camera.position.set(p[0] + sh * .5, p[1] + sh, p[2]); camera.lookAt(l[0] + sh * .3, l[1] + sh * .4, l[2]); camera.rotateZ((-1.2 * Math.sin(t * 1.4) + 8 * sh) * D); camera.updateMatrixWorld();
  screenMat.color.setScalar(1.3 + .9 * Math.max(0, wobble(t - T_SLAM, 10, 6)));
  stage.render();
  CAPS.forEach((f) => f(t));
  const [ox, oy] = onScreen(camera, .2, track(pk, [[.08, 5.0], [.36, 7.2], [.62, 6.2], [.96, 2.7], [1.12, 3.0], [1.3, 2.85]]), -5); oof(t, clamp(ox, 200, 880), clamp(oy, 420, 1000));
}
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
</script>
</div>
</body></html>
