// ##################################################################################################
// #  SCENE   FOMO FREDDY ep. 2 "One Barrel"  (a new picture on every sentence)                       #
// ##################################################################################################
const CAPS_DATA = __CAPS__, ENV = __ENV__, END = __END__;
const stage = makeStage({ sky: '#7cc6ff', glow: .5, shadow: [-26, 26, 26, -30] }), { scene, camera } = stage;
const bath = group(scene), room = group(scene), yard = group(scene), SETS = { bath, room, yard };
const env = (t) => ENV[Math.max(0, Math.min(ENV.length - 1, Math.floor(t * 30)))] || 0;
const box = (p, w, h, d, c, x = 0, y = 0, z = 0, r = .08, rx = 0, ry = 0, rz = 0) => add(p, block(w, h, d, { r }), c, x, y, z, rx, ry, rz);
const sign = (p, w, h, x, y, z, draw, px = 512, glow = 0) => { const map = paint(px, Math.round(px * h / w), draw), m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), glow ? new THREE.MeshBasicMaterial({ map, color: new THREE.Color(glow, glow, glow) }) : new THREE.MeshStandardMaterial({ map, roughness: .7 })); m.position.set(x, y, z); p.add(m); return m; };
const type = (g, s, x, y, size, c, al = 'center') => { g.font = `800 ${size}px Montserrat, sans-serif`; g.textAlign = al; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(s, x, y); };
Object.assign(FACES, {
  talk1: { eyes: 'dot', brow: -8, lift: 6, mouth: 'yell' }, talk0: { eyes: 'dot', brow: -4, lift: 2, mouth: 'line' }, talk2: { eyes: 'dot', brow: -8, lift: 6, mouth: 'o' },
  dead1: { eyes: 'dot', brow: 0, lift: -22, mouth: 'yell' }, dead0: { eyes: 'dot', brow: 0, lift: -22, mouth: 'line' }, dead2: { eyes: 'dot', brow: 0, lift: -22, mouth: 'o' },
  mad1: { eyes: 'dot', brow: 22, lift: -14, mouth: 'yell' }, mad0: { eyes: 'dot', brow: 22, lift: -14, mouth: 'line' }, mad2: { eyes: 'dot', brow: 22, lift: -14, mouth: 'o' },
  smug: { eyes: 'dot', brow: -14, lift: 16, mouth: 'side' }, dread: { eyes: 'wide', brow: -20, lift: 26, mouth: 'line' }, strain: { eyes: 'shut', brow: 18, lift: 0, mouth: 'wavy' },
});
const say = (k, t) => { const e = env(t); return k + (e > .5 ? 1 : e > .18 ? 2 : 0); };   // lip-sync to the narrator's voice for quoted lines

// ------------------------------------------------------------ BATHROOM
makeRoom(bath, { w: 15, d: 24, h: 11, back: -6, wall: '#a9dfe0', ceiling: '#eef7f7', floor: '#e9f2f3', lamps: 1 });
const toilet = group(bath, 0, 0, -3.6);
add(toilet, tube(.72, 1.15, { top: .95, seg: 28 }), '#ffffff', 0, .6, .1); box(toilet, 2.0, .24, 2.0, '#ffffff', 0, 1.3, .15, .1); box(toilet, 2.3, 1.9, .8, '#ffffff', 0, 2.35, -1.25, .14); box(toilet, 2.45, .22, .95, '#f2f6f8', 0, 3.4, -1.25, .08); add(toilet, ball(.13), '#cfd6dd', .75, 2.9, -.82);
{ const r = group(bath, 2.6, 3.0, -5.7); add(r, tube(.42, .8, { seg: 24 }), '#ffffff', 0, 0, .3, 0, 0, 90); box(r, .78, 1.0, .05, '#ffffff', 0, -.6, .7, .02); }
PROPS.poster(bath, -3.7, 6.3, -5.85, 0, (g, w, h) => { g.fillStyle = '#ffc928'; g.fillRect(0, 0, w, h); type(g, 'BUY', w / 2, h * .32, 74, '#221b1d'); type(g, 'NOW', w / 2, h * .62, 74, '#221b1d'); });
box(bath, 4.4, .1, 3.0, '#ff8fb0', .2, .06, -1.0, .05);
const tub = group(bath, -4.5, 0, -2.6); box(tub, 4.2, 2.3, 6.2, '#ffffff', 0, 1.2, 0, .3); const tubOil = box(tub, 3.6, .12, 5.6, plastic('#0d0b10', { rough: .12 }), 0, 2.36, 0, .05);
const duck = group(tub, .3, 2.5, .6); add(duck, ball(.5), '#ffd21f').scale.set(1, .8, 1.25); add(duck, ball(.34), '#ffd21f', 0, .55, .4); box(duck, .3, .12, .3, '#ff8a1f', 0, .5, .75, .04);
for (const s of [-1, 1]) add(duck, ball(.06), INK, s * .15, .66, .68);

// ------------------------------------------------------------ LIVING ROOM with the fish
makeRoom(room, { w: 18, d: 24, h: 11, back: -7, wall: '#f7d9b0', ceiling: '#f6eede', floor: '#b98a5c', lamps: 1 });
PROPS.shelf(room, 5.6, -5.9, 0, 4.6); PROPS.window(room, -5.2, 6.2, -6.8);
box(room, 6.4, 2.4, 2.6, '#a8673a', 0, 1.2, -1.6, .1);
const TK = { x: 0, y: 2.4, z: -1.6, w: 5.2, h: 3.5, d: 2.2 };
const tank = group(room, TK.x, TK.y, TK.z);
const water = new THREE.Mesh(new THREE.BoxGeometry(TK.w - .1, TK.h - .5, TK.d - .1), new THREE.MeshStandardMaterial({ color: '#58c8ff', transparent: true, opacity: .2, roughness: .1, depthWrite: false })); water.position.y = (TK.h - .5) / 2; tank.add(water);
const tankOil = new THREE.Mesh(new THREE.BoxGeometry(TK.w - .08, 1, TK.d - .06), new THREE.MeshStandardMaterial({ color: '#0c0a10', roughness: .15 })); tank.add(tankOil);
for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) box(tank, .14, TK.h, .14, '#2b2f3a', a * TK.w / 2, TK.h / 2, b * TK.d / 2, .03);
for (const y of [0, TK.h]) for (const s of [-1, 1]) { box(tank, TK.w + .2, .16, .16, '#2b2f3a', 0, y, s * TK.d / 2, .03); box(tank, .16, .16, TK.d, '#2b2f3a', s * TK.w / 2, y, 0, .03); }
const fishFace = (mood) => once('fish' + mood, () => paint(256, 200, (g) => { g.clearRect(0, 0, 256, 200); for (const s of [-1, 1]) { const x = 128 + s * 58; g.fillStyle = '#fff'; g.beginPath(); g.ellipse(x, 74, 42, 44, 0, 0, TAU); g.fill(); g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(x, 84, 15, 0, TAU); g.fill();
  g.fillStyle = '#e8641c'; g.beginPath(); g.rect(x - 48, 22, 96, mood ? 52 : 40); g.fill(); g.lineWidth = 9; g.beginPath(); g.moveTo(x - 44, mood ? 74 : 62); g.lineTo(x + 44, mood ? 74 : 62); g.stroke(); } g.lineWidth = 11; g.lineCap = 'round'; g.beginPath(); g.moveTo(92, 162); g.quadraticCurveTo(128, 146, 164, 162); g.stroke(); }));
function makeFish(parent) { const g = group(parent); add(g, ball(.62), '#ff7a24').scale.set(.95, .95, 1.25); add(g, once('fin', () => shaded(new THREE.ConeGeometry(.5, .8, 4), .1)), '#ff9a3c', 0, .05, -1.05, 90).scale.set(.35, 1, 1); for (const s of [-1, 1]) box(g, .5, .08, .4, '#ff9a3c', s * .72, -.1, 0, .03, 0, 0, s * -20); box(g, .1, .45, .6, '#ff9a3c', 0, .68, -.1, .04);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1.15, .9), new THREE.MeshBasicMaterial({ map: fishFace(1), transparent: true, depthWrite: false })); m.position.set(0, .05, .8); m.renderOrder = 5; g.add(m); g.userData.face = m; return g; }
const fish = makeFish(tank);

// ------------------------------------------------------------ YARD: house, lawn, street
box(yard, 170, 1, 170, '#5fbf4f', 0, -.5, 0, .02).castShadow = false; box(yard, 170, .1, 9, '#4a4d57', 0, .02, 17, .02).castShadow = false; box(yard, 170, .24, 2.6, '#d9d6ce', 0, .06, 11, .05).castShadow = false;
for (let i = -9; i < 10; i++) box(yard, 3, .04, .3, '#ffffff', i * 7, .09, 17, .01).castShadow = false;
PROPS.house(yard, 0, -13); PROPS.house(yard, -21, -14, 0, '#8fc7e8', '#4a5a7a'); PROPS.house(yard, 21, -14, 0, '#f0a6a0', '#7a4a4a');
PROPS.house(yard, -14, 34, 180, '#b9dca0', '#5a6a4a'); PROPS.house(yard, 12, 34, 180, '#f4e3c0', '#7a5a3a');
for (const [x, z, s] of [[-12, -9, 1.1], [13, -10, 1.3], [-28, -6, 1.2], [28, -6, 1]]) PROPS.tree(yard, x, z, s);
for (const [x, y, z, s] of [[-18, 26, -50, 2.4], [16, 30, -56, 2.8], [2, 22, -60, 2]]) PROPS.cloud(yard, x, y, z, s);
const fence = group(yard); for (let i = 0; i < 13; i++) { box(fence, .9, 3.2, .16, '#ffffff', -9.6, 1.6, -7 + i * 1.15, .06, 0, 90); } for (const y of [1, 2.4]) box(fence, 15, .24, .16, '#ffffff', -9.75, y, 0, .04, 0, 90);
// ---- oil barrels (one instanced mesh)
const barrelGeo = once('barrel', () => { const p = [[0, 0], [.74, 0], [.8, .06], [.8, .62], [.86, .68], [.8, .74], [.8, 1.36], [.86, 1.42], [.8, 1.48], [.8, 2.08], [.74, 2.14], [.7, 2.06], [0, 2.06]]; return shaded(new THREE.LatheGeometry(p.map((q) => new THREE.Vector2(...q)), 18), .25); });
const barrelMat = new THREE.MeshStandardMaterial({ roughness: .42, vertexColors: true, map: paint(512, 256, (g, w, h) => { g.fillStyle = '#2457c5'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.fillRect(0, h * .38, w, h * .24); for (let i = 0; i < 3; i++) type(g, 'OIL', w * (i + .5) / 3, h * .5, 54, '#16120f'); }) });
const HOLE = (x, z) => Math.abs(x) < 3.4 && z > -5.2 && z < 9.5;
const pile = []; { const r = rng(11); for (let gx = -8; gx <= 13; gx += 1.76) for (let gz = -6.6; gz <= 9; gz += 1.76) { if (HOLE(gx, gz)) continue; const n = 1 + Math.floor(r() * 2.4) + (gz < -4 ? 1 : 0); for (let k = 0; k < n; k++) pile.push({ x: gx + (r() - .5) * .2, y: k * 2.14, z: gz + (r() - .5) * .2, a: r() * TAU, d: r() + k * .22, v: r() }); } }
const barrels = new THREE.InstancedMesh(barrelGeo, barrelMat, pile.length); barrels.castShadow = barrels.receiveShadow = true; barrels.frustumCulled = false; yard.add(barrels);
const _o = new THREE.Object3D(), oneBarrel = (p, x, y, z, s = 1, rx = 0, rz = 0) => { const m = new THREE.Mesh(barrelGeo, barrelMat); m.castShadow = m.receiveShadow = true; m.position.set(x, y, z); m.rotation.set(rx * D, -.5, rz * D); m.scale.setScalar(s); p.add(m); return m; };
function setPile(fn) { pile.forEach((b, i) => { const q = fn(b, i) || {}; _o.position.set(b.x + (q.x || 0), b.y + (q.y || 0), b.z + (q.z || 0)); _o.rotation.set(q.rx || 0, b.a, q.rz || 0); _o.scale.setScalar(q.s ?? 1); _o.updateMatrix(); barrels.setMatrixAt(i, _o.matrix); }); barrels.instanceMatrix.needsUpdate = true; }
const still = () => null;
const rain = (t0) => (b) => { const a = t0 + b.d * .95 - tNow; if (a <= 0) return { y: Math.max(0, wobble(-a, 16, 6) * .5), rz: .12 * wobble(-a, 15, 5) }; return { y: 30 * a * a + 26 * a, rz: a * 3 * (b.v - .5) * 2, rx: a * 2 }; };
let tNow = 0;
// ---- vehicles
function makeCar(parent, x, z, yaw, c) { const g = group(parent, x, 0, z); g.rotation.y = yaw * D; box(g, 4.2, 1.5, 8.6, c, 0, 1.35, 0, .3); box(g, 3.7, 1.5, 4.4, c, 0, 2.7, -.3, .35); for (const [w, h, d, a, b, e] of [[3.3, 1.05, .1, 0, 2.72, 1.92], [3.3, 1.05, .1, 0, 2.72, -2.52], [.1, 1.05, 3.6, 1.86, 2.72, -.3], [.1, 1.05, 3.6, -1.86, 2.72, -.3]]) box(g, w, h, d, '#26313f', a, b, e, .04);
  for (const a of [-1, 1]) for (const b of [-2.7, 2.7]) { add(g, tube(.85, .6, { seg: 20 }), '#1c1c22', a * 1.95, .85, b, 0, 0, 90); add(g, tube(.4, .64, { seg: 14 }), '#c9d0d8', a * 1.96, .85, b, 0, 0, 90); } for (const a of [-1, 1]) { add(g, ball(.3), '#fff6c8', a * 1.4, 1.5, 4.25); box(g, .6, .3, .1, '#ff3b2f', a * 1.4, 1.6, -4.3, .04); } return g; }
const myCar = makeCar(yard, 7.2, 2.2, 14, '#ff3b30');
const truck = group(yard, 6, 0, 17); truck.rotation.y = 90 * D; box(truck, 5.4, 6.6, 12, '#ffffff', 0, 5, -2, .15); box(truck, 5, 4.6, 4, '#ff7a1f', 0, 3.6, 6.4, .3); box(truck, 4.4, 1.7, .2, '#26313f', 0, 4.6, 8.4, .1); for (const a of [-1, 1]) for (const b of [-6, -2.5, 6]) add(truck, tube(1.15, .8, { seg: 20 }), '#1c1c22', a * 2.4, 1.1, b, 0, 0, 90);
for (const s of [-1, 1]) { const m = sign(truck, 9, 3, s * 2.74, 5.4, -2, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); type(g, 'NO RETURNS', w / 2, h / 2, 72, '#ff3b30'); }); m.rotation.y = s * 90 * D; }
const queue = ['#ff9e2c', '#22c08b', '#8d55ff', '#ffd21f', '#2f9be8', '#ff6f91', '#ffffff', '#e84a5f'].map((c, i) => makeCar(yard, 8 + i * 10, 15.4, -90, c));
function makeTank(parent) { const g = group(parent), c = '#6d7f45', k = '#4d5a30'; box(g, 6.4, 2.0, 10.5, c, 0, 2.2, 0, .3); for (const s of [-1, 1]) { box(g, 1.7, 2.1, 11.6, '#33372a', s * 3.5, 1.15, 0, .7); for (let i = -2; i <= 2; i++) add(g, tube(.72, 1.8, { seg: 18 }), '#59603f', s * 3.5, 1.0, i * 2.1, 0, 0, 90); }
  const tr = group(g, 0, 3.2, -.6); box(tr, 4.6, 1.9, 5.2, c, 0, .95, 0, .4); add(tr, tube(.95, .4, { seg: 18 }), k, .8, 2.05, -.6); const gun = group(tr, 0, 1.0, 2.4); add(gun, tube(.34, 6.4, { seg: 18 }), c, 0, 0, 3.2, 90); add(gun, tube(.52, 1.0, { seg: 18 }), k, 0, 0, 6.3, 90); add(gun, tube(.3, .1, { seg: 18 }), '#101010', 0, 0, 6.82, 90); const st = add(tr, badge('star'), '#ffffff', 2.36, .9, 0, 0, 90); st.scale.setScalar(1.5); g.userData = { tr, gun }; return g; }
const mbt = makeTank(yard);
const flagTex = () => once('usa', () => paint(570, 300, (g, w, h) => { for (let i = 0; i < 13; i++) { g.fillStyle = i % 2 ? '#ffffff' : '#d0203a'; g.fillRect(0, i * h / 13, w, h / 13 + 1); } g.fillStyle = '#1f3a93'; g.fillRect(0, 0, w * .4, h * 7 / 13); g.fillStyle = '#ffffff'; for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) { const x = w * .4 * (c + .5) / 6, y = h * 7 / 13 * (r + .5) / 5; g.beginPath(); for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5 - Math.PI / 2, q = k % 2 ? 3.6 : 9; g.lineTo(x + q * Math.cos(a), y + q * Math.sin(a)); } g.fill(); } }));
function makeFlag(parent, w) { const g = group(parent), geo = new THREE.PlaneGeometry(w, w * .53, 24, 8), base = geo.attributes.position.array.slice(), m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: flagTex(), side: THREE.DoubleSide, roughness: .8 })); m.castShadow = true; g.add(m); g.userData.wave = (t, k = 1) => { const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = base[i * 3]; p.setZ(i, Math.sin(x * 5 / w - t * 6) * w * .045 * k * (x / w + .5)); } p.needsUpdate = true; geo.computeVertexNormals(); }; return g; }
const bigFlag = makeFlag(yard, 26), smallFlag = makeFlag(yard, 3.4); const pole = add(smallFlag, tube(.06, 5, { seg: 8 }), '#c98d4c', -1.75, -1.6, 0);
// ---- gas station and pool
const gas = group(yard, 6.6, 0, 1.5); for (const s of [-1, 1]) add(gas, tube(.22, 9, { seg: 12 }), '#8f9bab', s * 2.6, 4.5, 0); box(gas, 8.4, 4.2, .5, '#ff3b30', 0, 10.4, 0, .25);
sign(gas, 7.8, 3.6, 0, 10.4, .28, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); type(g, "FREDDY'S", w / 2, h * .27, 84, '#ff3b30'); type(g, 'GAS*', w / 2, h * .6, 110, '#221b1d'); type(g, '*kind of legal', w / 2, h * .89, 30, '#7a7a86'); });
const pump = group(yard, -2.7, 0, 2.6); box(pump, 1.9, 4.2, 1.3, '#ff3b30', 0, 2.1, 0, .2); sign(pump, 1.4, 1, 0, 3.2, .67, (g, w, h) => { g.fillStyle = '#10131c'; g.fillRect(0, 0, w, h); type(g, '$$$', w / 2, h / 2, 190, '#36f08a'); }, 512, 1.2);
const pool = group(yard, 0, 0, 1.4); box(pool, 11, .9, 8.2, '#e9eef2', 0, .35, 0, .3); const poolW = box(pool, 9.6, .1, 6.8, plastic('#37b7f2', { rough: .15 }), 0, .8, 0, .04); const poolOil = box(pool, 9.6, .1, 6.8, plastic('#0d0b10', { rough: .12 }), 0, .84, 0, .04); for (const s of [-1, 1]) add(pool, tube(.1, 1.8, { seg: 10 }), '#c9d0d8', 3.6 + s * .5, 1.5, -4.0);
const ropes = group(pool); for (const a of [-1, 1]) for (const b of [-1, 1]) add(ropes, tube(.07, 40, { seg: 6 }), '#2b2f3a', a * 5, 20, b * 3.8); const pfloat = group(pool, -2, 1.1, 1); add(pfloat, once('ring', () => shaded(new THREE.TorusGeometry(1.0, .36, 14, 32), .1)), '#ff6f91', 0, 0, 0, 90);
// ---- cows
const cowMap = () => once('cowmap', () => paint(256, 256, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#26211f'; const r = rng(23); for (let i = 0; i < 9; i++) { const a = r() * w, b = r() * h; for (let j = 0; j < 5; j++) { g.beginPath(); g.ellipse(a + (r() - .5) * 40, b + (r() - .5) * 34, 12 + r() * 16, 10 + r() * 16, r() * 3, 0, TAU); g.fill(); } } }));
const cowFace = () => once('cowface', () => paint(256, 256, (g) => { g.clearRect(0, 0, 256, 256); for (const s of [-1, 1]) { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(128 + s * 62, 66, 30, 34, 0, 0, TAU); g.fill(); g.lineWidth = 7; g.strokeStyle = INK; g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(128 + s * 70, 70, 13, 0, TAU); g.fill(); } }));
function makeCow(parent, x, z, yaw, s = 1) { const g = group(parent, x, 0, z), hide = plastic('#ffffff', { map: cowMap() }); g.rotation.y = yaw * D; g.scale.setScalar(s); box(g, 2.7, 2.5, 4.6, hide, 0, 3.2, 0, .35); for (const a of [-1, 1]) for (const b of [-1, 1]) { box(g, .75, 2.2, .75, '#ffffff', a * .9, 1.1, b * 1.6, .12); box(g, .8, .5, .8, '#26211f', a * .9, .25, b * 1.6, .08); } box(g, 1.1, .5, 1.0, '#ff9fb2', 0, 1.9, -1.0, .2);
  const h = group(g, 0, 4.6, 2.6); box(h, 1.9, 1.8, 1.7, '#ffffff', 0, 0, .2, .3); box(h, 1.75, .95, .7, '#ff9fb2', 0, -.55, 1.1, .25); for (const a of [-1, 1]) { add(h, ball(.12), '#8a3b4c', a * .4, -.5, 1.48); box(h, .8, .4, .2, '#26211f', a * 1.25, .45, 0, .1, 0, 0, a * -14); add(h, once('horn', () => shaded(new THREE.ConeGeometry(.16, .6, 10), .1)), '#efe2c0', a * .6, 1.15, 0, 0, 0, a * -22); } const f = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.8), new THREE.MeshBasicMaterial({ map: cowFace(), transparent: true, depthWrite: false })); f.position.set(0, .05, 1.07); h.add(f); const jaw = box(h, 1.2, .25, .5, '#e88a9d', 0, -1.05, 1.0, .1); g.userData = { h, jaw }; return g; }
const cows = []; { const r = rng(5); for (let i = 0; i < 26; i++) { const row = Math.floor(i / 6), x = -8 + (i % 6) * 4.1 + (r() - .5) * 1.4, z = 5.5 - row * 4 + (r() - .5) * 1.2; if (Math.abs(x) < 2.6 && z > -2) continue; cows.push(makeCow(yard, x, z, (r() - .5) * 60)); } }
const star = makeCow(yard, 3.7, -2.4, -62, 1.0); cows.push(star);

// ------------------------------------------------------------ PEOPLE
const mk = (o, p = scene) => { const K = makeKid(o); p.add(K.root); return K; };
const fred = mk({ shirt: '#22c08b', hoodie: true, string: '#ffffff', pants: '#3a3f55', shoes: '#ffffff', sole: '#22c08b', hair: ['spiky', '#3a2416'], hat: ['cap', '#ffc928'], badge: ['bolt', '#ffc928'], face: { brow: '#3a2416' } });
const driver = mk({ shirt: '#ff7a1f', pants: '#5a4632', hat: ['cap', '#5a4632'], hair: ['curly', '#7a4a28'], face: { freckles: true, brow: '#5a3418' } });
const wife = mk({ shirt: '#ff5d9e', pants: '#ffffff', hair: ['long', '#7a2f1c'], face: { blush: true, brow: '#5a2414' } });
const brad = mk({ shirt: '#9aa3b8', stripe: '#ffffff', pants: '#59507a', glasses: '#2a2a33', hair: ['bob', '#c9a56a'] });
const ARMY = { shirt: '#6d7f45', pants: '#56633a', shoes: '#26211f', sole: '#111111', hat: ['cap', '#56633a'], hair: ['short', '#2a1a14'] };
const general = mk({ ...ARMY, badge: ['star', '#ffd400'], skin: '#e0a878', face: { brow: '#8a8a8a' } }); for (const s of [-1, 1]) { box(general.head, .52, .34, .08, '#0c0c12', s * .29, .1, .8, .06, 0, s * 14); for (let i = 0; i < 3; i++) box(general.trunk, .22, .3, .06, ['#ff3b30', '#ffd400', '#2f9be8'][i], .35 + i * .25, 1.55, .54, .02); }
const soldier = mk({ ...ARMY, skin: '#a56b46' }), soldier2 = mk({ ...ARMY, hair: ['short', '#c9a56a'] });
const PEOPLE = [fred, driver, wife, brad, general, soldier, soldier2];
// ---- things people hold
const hat = group(fred.head, 0, .52, 0); add(hat, tube(1.55, .14, { seg: 32 }), '#8a5a2b', 0, 0, 0).scale.set(1.15, 1, .95); add(hat, tube(1.0, 1.15, { top: .8, seg: 28 }), '#8a5a2b', 0, .6, 0); add(hat, tube(1.02, .26, { top: .99, seg: 28 }), '#ffd21f', 0, .2, 0);
const shades = group(fred.head); for (const s of [-1, 1]) box(shades, .56, .36, .1, '#0c0c12', s * .3, .1, .82, .06, 0, s * 14); box(shades, .2, .08, .1, '#0c0c12', 0, .16, .86, .02);
const phone = group(fred.elbowR, 0, -1.0, .45); box(phone, .75, .14, 1.3, '#14161f', 0, 0, 0, .06); const clip = group(driver.elbowR, 0, -1.15, .4); box(clip, 1.5, .1, 1.9, '#a8673a', 0, 0, 0, .05); box(clip, 1.25, .04, 1.6, '#ffffff', 0, -.08, 0, .02);
const carry = makeFish(soldier.trunk); carry.position.set(0, 1.35, 1.75); const bowl = new THREE.Mesh(new THREE.SphereGeometry(1.25, 28, 20), new THREE.MeshStandardMaterial({ color: '#9fe0ff', transparent: true, opacity: .28, roughness: .05, depthWrite: false })); bowl.position.copy(carry.position); soldier.trunk.add(bowl);
const held = oneBarrel(fred.trunk, 0, .7, 1.75);
// ---- a giant phone / a contract for the inserts
const insert = group(scene); box(insert, 5.0, 9.4, .4, '#14161f', 0, 0, 0, .35); const insTex = {}; const insMesh = new THREE.Mesh(new THREE.PlaneGeometry(4.5, 8.8), new THREE.MeshBasicMaterial()); insMesh.position.z = .21; insert.add(insMesh);
const screenTex = (k, draw) => insTex[k] = paint(450, 880, draw);
screenTex('up', (g, w, h) => { g.fillStyle = '#0b0e16'; g.fillRect(0, 0, w, h); type(g, 'TOTAL PROFIT', w / 2, 130, 40, '#9aa3b8'); type(g, '+$4.00', w / 2, 240, 118, '#36f08a'); g.strokeStyle = '#36f08a'; g.lineWidth = 12; g.lineJoin = 'round'; g.beginPath(); [[30, 640], [90, 630], [140, 690], [200, 670], [260, 760], [310, 780], [350, 770], [420, 420]].forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.stroke(); type(g, 'FREDDY  ·  INVESTOR', w / 2, 830, 30, '#9aa3b8'); });
screenTex('cow', (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); type(g, 'LIVE CATTLE', w / 2, 110, 48, '#221b1d'); type(g, '1 contract', w / 2, 175, 34, '#7a7a86'); g.fillStyle = '#ffe9ee'; g.fillRect(60, 240, w - 120, 300); g.fillStyle = '#ffffff'; g.beginPath(); g.roundRect(130, 300, 190, 190, 40); g.fill(); g.fillStyle = '#26211f'; g.beginPath(); g.ellipse(165, 340, 34, 28, .4, 0, TAU); g.fill(); g.fillStyle = '#ff9fb2'; g.beginPath(); g.roundRect(150, 420, 150, 80, 34); g.fill(); g.fillStyle = INK; for (const x of [190, 262]) { g.beginPath(); g.arc(x, 380, 13, 0, TAU); g.fill(); } g.fillStyle = '#22c08b'; g.beginPath(); g.roundRect(50, 640, w - 100, 150, 40); g.fill(); type(g, 'BUY', w / 2, 716, 90, '#ffffff'); });
const paper = group(scene); box(paper, 6.6, 8.6, .12, '#fffdf2', 0, 0, 0, .04); sign(paper, 6.3, 8.2, 0, 0, .08, (g, w, h) => { g.fillStyle = '#fffdf2'; g.fillRect(0, 0, w, h); type(g, 'FUTURES', w / 2, 90, 84, '#221b1d'); type(g, 'CONTRACT', w / 2, 170, 70, '#221b1d'); for (let i = 0; i < 6; i++) { g.fillStyle = '#c9c5b8'; g.fillRect(50, 455 + i * 24, w - 100 - (i % 3) * 60, 9); } type(g, '1,000', w / 2, 290, 150, '#ff3b30'); type(g, 'BARRELS', w / 2, 390, 84, '#ff3b30'); type(g, 'we WILL bring them', w / 2, 620, 32, '#7a7a86'); });
// ---- splashes of smoke / dust
const puffY = makePuffs(yard, [[0, .6, -3, 3.4, 2.2, 16], [6, .6, 3, 3.8, 2.4, 16], [-5, .6, 4, 4.2, 2.2, 16], [6.6, 1, 4, 26.5, 1.6, 14], [2, .6, -5, 32.5, 2.4, 16], [-5, .5, 5, 33.3, 2.2, 14], [0, 2, 2, 53.6, 2.4, 16]]);
const bits = makePapers(yard, [[-1.5, 7, 1, 47.25, 16, 1.2], [1.5, 7, 1, 47.35, 16, 1.2]], () => .05);
const poolPuff = makePuffs(yard, [[0, .6, 1.4, 40.35, 2.8, 20]]);

// ------------------------------------------------------------ SHOTS.  cam: [from, look, to, look]; act(t, k 0..1, s seconds into the shot)
const P = (K, o) => { K.root.visible = true; pose(K, o); };
const sit = (t, f, o = {}) => P(fred, { ...POSES.sit(t), armR: [58, -6, 62], armL: [40, 2, 40], head: [3, 6, 0], lean: 8, x: 0, z: -3.4, y: 0, face: f, ...o });
const SH = [];
const shot = (t0, set, cam, act) => SH.push({ t0, set, cam, act });
const pileOn = (f = still) => { barrels.visible = true; setPile(f); };
// 1 the whole joke
shot(0, 'bath', [[1.6, 4.6, 6.4], [0, 3.4, -4], [1.1, 4.4, 4.0], [0, 3.6, -4]], (t) => { phone.visible = true; sit(t, t < 1.0 ? 'smug' : t < 1.9 ? 'grin' : 'strain', { roll: t > 1.9 ? 2 * Math.sin(t * 40) : 0 }); });
shot(2.86, 'yard', [[-3.5, 13, 22], [0, 4.5, -4], [-2.5, 11, 18], [0, 4, -4]], (t) => { pileOn(rain(2.75)); P(fred, { ...POSES.stand(t), x: -2.4, z: -6.6, y: .3, face: 'shock' }); puffY(t); });
shot(4.45, 'yard', [[-.6, 4.8, 3.2], [-.3, 4.4, -3], [-.6, 4.8, 1.6], [-.3, 4.5, -3]], (t) => { pileOn(rain(2.75)); P(fred, { ...POSES.panic(t), x: -.3, z: -3, face: 'scared' }); puffY(t); });
shot(5.62, 'yard', [[1.2, 4.9, 1.0], [-.3, 4.5, -3], [1.0, 4.9, .4], [-.3, 4.5, -3]], (t) => { pileOn(); P(fred, { ...POSES.shrug(), x: -.3, z: -3, yaw: 10, face: 'sideeye' }); });
shot(6.5, 'yard', [[0, 6, 12.6], [0, 5.6, 0], [0, 6, 11.4], [0, 5.6, 0]], (t, k, s) => { pileOn(); paper.visible = true; const q = back(s / .22); paper.position.set(0, lerp(18, 6.0, q), 2.5); paper.rotation.z = (-5 + 6 * wobble(s - .2, 18, 5)) * D; P(fred, { ...POSES.stand(t), x: 0, z: -4, face: 'shock' }); });
// 2 the driver
const drv = (t, f, o = {}) => P(driver, { ...POSES.stand(t, 1), armR: [74, -8, 44], x: 1.7, z: .4, yaw: -38, face: f, ...o });
shot(8.18, 'yard', [[-3.0, 5.2, 7.2], [.4, 4.0, -.4], [-2.6, 5.2, 6.2], [.5, 4.0, -.4]], (t) => { pileOn(); truck.visible = clip.visible = true; drv(t, 'dead0'); P(fred, { ...POSES.stand(t), x: -1.3, z: -1.6, yaw: 42, face: 'worry' }); });
shot(9.38, 'yard', [[1.6, 5.0, 3.0], [-1.2, 4.5, -1.6], [1.4, 5.0, 2.5], [-1.2, 4.5, -1.6]], (t) => { pileOn(); P(fred, { ...POSES.stand(t), armL: [70, 24, 40], armR: [70, 24, 40], x: -1.3, z: -1.6, yaw: 26, face: say('talk', t), head: [0, 14 * Math.sin(t * 9), 0] }); });
shot(10.34, 'yard', [[-.6, 4.9, 4.2], [1.7, 4.5, .4], [-.2, 4.8, 3.4], [1.7, 4.5, .4]], (t) => { pileOn(); truck.visible = clip.visible = true; drv(t, t > 10.85 ? say('dead', t) : 'dead0', { yaw: -26 }); });
shot(12.08, 'yard', [[-.6, 5.2, 6.8], [2.0, 4.4, .6], [-.4, 5.2, 6.0], [2.1, 4.4, .6]], (t, k, s) => { pileOn(); clip.visible = true; drv(t, 'dead0', { yaw: -30, armR: [lerp(74, 104, back(s / .2)), -4, 6], lean: 0 }); });
// 3 lost things
shot(12.6, 'yard', [[3.0, 11.5, 13.5], [6.2, 2.4, 2.4], [3.6, 10.5, 12.5], [6.2, 2.4, 2.4]], (t) => { pileOn((b) => Math.abs(b.x - 7.2) < 2.7 && Math.abs(b.z - 2.6) < 5 ? (b.y < 1 && b.v > .55 ? { y: 3.4, rz: 1.5, rx: b.v } : { s: 0 }) : b.z > 7 || (b.x < 7 && b.z > 3) ? { s: b.y > 1 ? 0 : 1 } : null); myCar.visible = true; P(fred, { ...POSES.balance(t), x: 2.2, z: 3.4, yaw: -40, face: 'worry', armR: [128, 0, 70] }); });
shot(13.95, 'yard', [[-3.6, 7.6, 12], [-5.4, 4.0, 1.5], [-4.2, 7.0, 9.5], [-5.4, 4.4, 1.5]], (t, k, s) => { pileOn(); P(wife, { ...POSES.yell(t), x: -5.4, z: 1.6, y: 1.5 + .5 * back(s / .3), air: true, yaw: 12, face: s > .55 ? 'mad1' : 'yell2' }); P(fred, { ...POSES.stand(t), x: -1.5, z: 3.2, yaw: 60, face: 'sideeye' }); });
// 4 the pivot
shot(15.5, 'yard', [[-1.8, 2.2, 10], [2.4, 7, -3], [-.4, 3.2, 7], [2.4, 8, -3]], (t) => { pileOn(); P(fred, { ...POSES.stand(t), armL: [10, 34, 84], armR: [10, 34, 84], lean: -8, head: [-6, 10, 0], x: 4.0, z: -5.0, y: 6.42, yaw: -18, face: 'smug' }); });
shot(17.56, 'yard', [[1.6, 5.2, 3.6], [0, 4.4, -1], [1.3, 5.0, 3.0], [0, 4.4, -1]], (t) => { pileOn(); P(fred, { ...POSES.point(t), armR: [150, 6, 10 + 10 * Math.sin(t * 12)], x: 0, z: -1, yaw: 16, face: say('talk', t) }); });
shot(18.98, 'yard', [[.3, 4.75, 3.2], [0, 4.6, -1], [.15, 4.72, 1.35], [0, 4.62, -1]], (t, k, s) => { pileOn(); shades.visible = s > .12; P(fred, { ...POSES.stand(t), x: 0, z: -1, yaw: 4, face: 'grin', head: [-4, 0, 6] }); });
// 5 fill everything
shot(19.5, 'bath', [[-1.2, 6.0, 4.4], [-4.0, 2.6, -2.6], [-1.6, 5.6, 3.6], [-4.0, 2.6, -2.6]], (t) => { held.visible = true; tubOil.visible = true; duck.position.y = 2.5 + .12 * Math.sin(t * 6); duck.rotation.z = .14 * Math.sin(t * 5); P(fred, { ...POSES.stand(t), armL: [70, -4, 40], armR: [70, -4, 40], lean: 26, x: -1.2, z: -3.2, yaw: -80, face: 'happy' }); });
shot(20.45, 'yard', [[6, 10.5, 19], [-1.2, 2.2, 1], [5, 9.6, 17], [-1.2, 2.2, 1]], (t, k, s) => { pool.visible = true; poolOil.visible = true; const q = clamp(s / .8), a = Math.sin(Math.PI * q); P(fred, { ...POSES.cheer(t), air: true, armL: [172, 24, 10], armR: [172, 24, 10], legL: [76, 6, 90], legR: [76, 6, 90], x: lerp(-5.8, -1, q), z: 1, y: 1.4 + 3.6 * a, yaw: 60, face: 'happy' }); });
shot(21.25, 'room', [[3.4, 5.4, 6.4], [0, 4.0, -1.8], [2.6, 5.2, 5.6], [0, 4.0, -1.8]], (t, k, s) => { held.visible = true; oil(.4 + 1.2 * k); fishAt(t, 0); P(fred, { ...POSES.stand(t), armL: [110, -4, 30], armR: [110, -4, 30], lean: 14, x: -1.1, z: -4.4, yaw: 24, face: 'grin' }); });
shot(22.44, 'room', [[.9, 5.6, 3.8], [.7, 4.85, -1.6], [.8, 5.2, 1.7], [.75, 4.95, -1.6]], (t, k, s) => { oil(1.75); fishAt(t, 1); P(fred, { ...POSES.stand(t), lean: 16, x: -1.5, z: -4.2, yaw: 18, face: 'happy' }); });
const oil = (h) => { tankOil.scale.y = h; tankOil.position.y = h / 2 + .04; };
const fishAt = (t, close) => { fish.position.set(close ? .75 : .9, 2.42 + .05 * Math.sin(t * 4), .1); fish.rotation.y = (close ? 2 : -16) * D; fish.rotation.z = .05 * Math.sin(t * 3); };
// 6 neighbour, gas station
shot(23.96, 'yard', [[-5.4, 5.2, 5.6], [-10.6, 4.2, .4], [-5.9, 5.0, 4.4], [-10.6, 4.4, .4]], (t) => { fence.visible = true; P(brad, { ...POSES.stand(t), armR: [134, -26, 100], armL: [60, 30, 30], x: -11.0, z: .4, yaw: 48, head: [0, 10 * Math.sin(t * 5), 0], face: say('talk', t) }); });
shot(26.44, 'yard', [[-2.4, 3.2, 19], [3.6, 6.6, 0], [-1.8, 3.6, 17], [3.9, 6.6, 0]], (t, k, s) => { pileOn(); gas.visible = pump.visible = true; gas.scale.setScalar(Math.max(.01, back(s / .28))); shades.visible = true; P(fred, { ...POSES.cheer(t), x: -.4, z: 1.6, yaw: -10, face: 'happy' }); puffY(t); });
shot(27.74, 'yard', [[-4, 9, 25], [14, 1, 13], [2, 8, 25.5], [22, 1, 13]], (t) => { pileOn(); gas.visible = pump.visible = true; gas.scale.setScalar(1); queue.forEach((c, i) => { c.visible = true; c.position.y = .1 * Math.abs(Math.sin(t * 9 + i)); }); P(brad, { ...POSES.yell(t), x: 4, z: 10.6, yaw: 20, face: 'yell' }); });
shot(29.18, 'yard', [[2.0, 5.0, 5.2], [-.4, 4.4, .6], [1.6, 5.0, 4.6], [-.4, 4.5, .6]], (t, k, s) => { pileOn(); gas.visible = pump.visible = phone.visible = true; if (s > .42) phone.visible = false; P(fred, { ...POSES.stand(t), armR: s < .3 ? [166, 10, 60] : [40 + 60 * Math.exp(-(s - .3) * 5), 30, 0], x: -.4, z: .6, yaw: 14, face: s < .42 ? 'talk1' : 'grin' }); });
shot(29.9, 'yard', [[.9, 5.0, 4.4], [-.3, 5.0, .4], [.7, 5.0, 3.4], [-.3, 5.2, .4]], (t, k, s) => { pileOn(); gas.visible = pump.visible = shades.visible = hat.visible = true; hat.position.y = .52 + 6 * (1 - easeOut(s / .22)); P(fred, { ...POSES.stand(t), sq: 1 - .14 * wobble(s - .18, 20, 7), armL: [10, 30, 80], armR: [10, 30, 80], x: -.3, z: .4, face: 'smug' }); });
// 7 America
shot(30.45, 'yard', [[.2, 4.8, 3.0], [0, 4.65, -1], [.1, 4.75, 1.7], [0, 4.65, -1]], (t, k, s) => { pileOn(); hat.visible = true; hat.position.y = .52; P(fred, { ...POSES.stand(t), x: 0, z: -1, face: s < .22 ? 'smile' : 'dread', head: [0, s < .22 ? 0 : -6, 0] }); });
shot(31.5, 'yard', [[-3.4, 7.2, -9.5], [1.6, 3.4, 12], [-3.0, 7.0, -8.6], [1.6, 3.4, 12]], (t, k, s) => { pileOn((b) => b.z < -4 || (b.x > 3 && b.x < 6) ? { s: 0 } : null); P(fred, { ...POSES.stand(t), x: 0, z: -2.4, yaw: 180, face: 'dread', head: [0, 20, 0] }); mbt.visible = true; mbt.position.set(4.2, 0, 21 - 8 * k); mbt.rotation.y = 188 * D; });
shot(32.45, 'yard', [[-2.6, 2.0, 21], [0, 8, 0], [-1.6, 1.6, 17.5], [0, 7.2, 0]], (t, k, s) => { bigFlag.visible = true; bigFlag.position.set(0, 13, -7.6); bigFlag.userData.wave(t); mbt.visible = true; mbt.position.set(3.6, 0, 1 + 2 * k); mbt.rotation.y = -14 * D; mbt.userData.gun.rotation.x = -14 * D; P(general, { ...POSES.stand(t), armL: [8, 30, 84], armR: [8, 30, 84], x: -3.0, z: 6, yaw: -4, face: 'focus' }); for (const [K, x] of [[soldier, -5.6], [soldier2, -7.9]]) P(K, { ...POSES.stand(t), armR: [150, 30, 118], x, z: 4.6, face: 'focus' }); puffY(t); });
shot(33.1, 'yard', [[-5, 6.4, 16.5], [-.6, 3.6, 0], [-4.4, 6.0, 14.5], [-.8, 3.8, 0]], (t, k, s) => { mbt.visible = true; mbt.position.set(3.4, 0, -2 + 1.4 * easeOut(s)); mbt.rotation.y = -62 * D; mbt.userData.gun.rotation.x = 4 * D; mbt.userData.tr.rotation.y = lerp(30, -16, smooth(0, 1.1, s)) * D; hat.visible = true; P(fred, { ...POSES.cheer(t, 0), armL: [170, 20, 10], armR: [170, 20, 10], x: -4.4, z: 1.6, yaw: 80, face: 'scared' }); puffY(t); });
const gen = (t, f, o = {}) => P(general, { ...POSES.stand(t), armL: [8, 30, 84], armR: [8, 30, 84], x: 1.4, z: -.4, yaw: -26, face: f, ...o });
const tankBehind = () => { mbt.visible = true; mbt.position.set(5.4, 0, -8); mbt.rotation.y = -30 * D; mbt.userData.gun.rotation.x = -4 * D; mbt.userData.tr.rotation.y = 0; };
shot(34.54, 'yard', [[-1.4, 4.4, 3.6], [1.5, 4.8, -.6], [-1.1, 4.4, 3.0], [1.5, 4.8, -.6]], (t) => { tankBehind(); gen(t, t > 35.15 ? say('mad', t) : 'mad0'); });
shot(36.52, 'yard', [[1.9, 5.0, 3.4], [-1.3, 4.7, -1.2], [1.6, 5.0, 2.7], [-1.3, 4.7, -1.2]], (t) => { hat.visible = true; P(fred, { ...POSES.stand(t), armL: [62, 26, 46], armR: [62, 26, 46], x: -1.4, z: -1.2, yaw: 30, face: t > 36.85 ? say('talk', t) : 'worry' }); });
shot(37.72, 'yard', [[.1, 4.7, 4.4], [1.4, 4.7, -.4], [.6, 4.6, 3.1], [1.4, 4.65, -.4]], (t) => { tankBehind(); gen(t, t > 38.2 ? say('mad', t) : 'mad0', { yaw: -16, lean: 5 }); });
// 8 they take it all
shot(39.4, 'yard', [[-3.0, 4.2, 16], [0, 6, -4], [-3, 4.2, 17], [0, 9, -4]], (t, k, s) => { hat.visible = true; pileOn((b) => { const a = Math.max(0, s - b.d * .3); return { y: 34 * a * a, rz: a * 2 * (b.v - .5), rx: a * (b.v - .5) }; }); P(fred, { ...POSES.yell(t), x: 0, z: 1, yaw: 180, face: 'scared' }); });
shot(40.2, 'yard', [[-3.5, 5.4, 22], [-.6, 4, 1], [-3.5, 5.4, 22.5], [-.4, 8.5, 1]], (t, k, s) => { pool.visible = poolOil.visible = ropes.visible = pfloat.visible = true; pool.position.y = 13 * s * s + .1; pool.rotation.z = .1 * Math.sin(t * 7); P(fred, { ...POSES.stand(t), armL: [178, 6, 0], armR: [178, 6, 0], x: -5.6, z: 7.6, yaw: 20, face: 'shock' }); poolPuff(t); });
shot(41.0, 'yard', [[.2, 4.6, 12.4], [.2, 4.2, 1], [1.2, 4.6, 11.6], [1.8, 4.2, 1]], (t, k, s) => { hat.visible = true; carry.visible = bowl.visible = true; carry.rotation.y = -62 * D; carry.scale.setScalar(1.25); bowl.scale.setScalar(1.25); carry.rotation.z = .08 * Math.sin(t * 9); P(soldier, { ...POSES.run(t * 13), armL: [66, -6, 26], armR: [66, -6, 26], lean: 0, twist: 0, roll: 0, head: [0, 0, 0], x: lerp(-1.6, 1.8, k), z: 2.4, yaw: 68, face: 'focus' }); P(fred, { ...POSES.stand(t), armR: [94, 6, 4], x: -2.6, z: -2.4, yaw: 50, face: 'worry' }); });
shot(42.2, 'yard', [[0, 9.5, 21], [0, 3, -2], [0, 8.4, 18], [0, 3, -2]], (t, k, s) => { solo.visible = true; solo.position.set(1.8, 0, .6); smallFlag.visible = true; smallFlag.position.set(.55, 5.3, .9); smallFlag.userData.wave(t); P(fred, { ...POSES.stand(t), armR: [82, 4, 30], x: -1.0, z: .4, yaw: 0, face: 'worry' }); });
const solo = oneBarrel(yard, 1.8, 0, .6);
// 9 profit
shot(43.72, 'yard', [[-2.4, 5.2, 8], [.4, 3.6, .4], [-2.0, 5.2, 7.2], [.4, 3.6, .4]], (t, k, s) => { solo.visible = true; solo.position.set(lerp(-.2, .6, k), .2, 1.7); P(fred, { ...POSES.stand(t), armR: [76, -4, 10], armL: [70, 0, 20], x: -1.8, z: .6, yaw: 60, face: 'grin' }); P(brad, { ...POSES.stand(t), armR: [80, 0, 20], x: 2.8, z: .6, yaw: -56, face: 'awkward' }); });
shot(44.78, 'yard', [[1.5, 5.0, 3.6], [-.2, 4.3, -.6], [1.3, 4.9, 3.0], [-.2, 4.3, -.6]], (t) => { phone.visible = true; P(fred, { ...POSES.stand(t), armR: [84, -10, 60], head: [0, 8, 0], x: -.2, z: -.6, yaw: 10, face: t > 45.2 ? 'shock' : 'focus' }); });
const ins = (k, x, y, z, s, tilt = 4) => { insert.visible = true; insMesh.material.map = insTex[k]; insert.position.set(x, y, z); insert.rotation.set(0, -6 * D, tilt * D); insert.scale.setScalar(s); };
shot(45.5, 'yard', [[0, 6, 14.4], [0, 6, 0], [0, 6, 12.6], [0, 6.3, 0]], (t, k, s) => { ins('up', 0, 5.9, 0, back(s / .25) || .01); });
shot(47.15, 'yard', [[-1.0, 3.6, 8], [0, 4.6, -1], [-.6, 3.8, 6.4], [0, 4.8, -1]], (t) => { P(fred, { ...POSES.cheer(t), x: 0, z: -1, y: .9 * Math.abs(Math.sin(t * 8)), air: false, face: 'happy' }); bits(t); });
shot(48.15, 'yard', [[.3, 4.75, 3.0], [0, 4.6, -1], [.15, 4.72, 1.5], [0, 4.62, -1]], (t, k, s) => { shades.visible = s > .15; P(fred, { ...POSES.stand(t), x: 0, z: -1, yaw: 4, face: 'grin', head: [-6, 0, 6] }); bits(t); });
// 10 and again
shot(48.94, 'bath', [[1.6, 4.6, 6.4], [0, 3.4, -4], [1.2, 4.4, 4.6], [0, 3.6, -4]], (t, k, s) => { phone.visible = true; sit(t, 'happy', { y: .9 * (1 - easeOut(s / .25)) }); });
shot(50.8, 'bath', [[0, 5.0, 7.6], [0, 4.6, -3], [0, 5.0, 6.8], [0, 4.6, -3]], (t, k, s) => { ins('cow', 0, 4.8, -.4, (back(s / .25) || .01) * .72, -3 + (s > .75 ? 3 * wobble(s - .75, 26, 8) : 0)); });
shot(52.2, 'bath', [[.8, 4.8, 1.4], [0, 4.3, -3.4], [.7, 4.7, .8], [0, 4.3, -3.4]], (t) => { phone.visible = true; sit(t, 'smug', { head: [4, 8, 6], lean: 4 }); });
shot(52.8, 'bath', [[1.4, 4.7, 3.2], [0, 4.0, -3.4], [1.1, 4.7, 2.4], [0, 4.1, -3.4]], (t, k, s) => { phone.visible = true; sit(t, s < .25 ? 'smug' : 'dread', { head: [s < .25 ? 4 : -4, s < .25 ? 8 : 34, 0], lean: 2 }); });
shot(53.5, 'yard', [[-1.5, 11, 22], [0, 3.2, -3], [-1, 9.6, 18.5], [0, 3.2, -3]], (t, k, s) => { herd(t); P(fred, { ...POSES.stand(t), x: -2.4, z: -6.4, y: .3, face: 'dread' }); puffY(t); });
shot(55.45, 'yard', [[.2, 5.2, 7.2], [.7, 4.6, -1], [.3, 5.1, 5.6], [.6, 4.7, -1]], (t, k, s) => { herd(t); cows.forEach((c) => { if (c !== star && c.position.z > -3) c.visible = false; }); star.userData.h.rotation.set(.1 * Math.sin(t * 9), -.35, 0); P(fred, { ...POSES.stand(t), x: -.8, z: -1.2, yaw: 6, face: s > .3 ? 'grin' : 'dread', head: [0, 0, s > .3 ? 5 : 0] }); });
function herd(t) { cows.forEach((c, i) => { c.visible = true; c.userData.h.rotation.x = .16 * Math.sin(t * 3 + i * 1.7); c.userData.h.rotation.y = .3 * Math.sin(t * 1.3 + i); c.userData.jaw.position.x = .14 * Math.sin(t * 9 + i * 2); }); }

// ------------------------------------------------------------ captions: big, 1-3 words; the swearing is yellow
const CAPS = CAPS_DATA.map(([s, a, b]) => { const f = caption(s, { t0: a, t1: b, y: 1270, size: s.length > 14 ? 86 : s.length > 12 ? 96 : s.length > 9 ? 112 : s.length > 5 ? 136 : 164, hit: 1.35 }); if (/FUCK|SHIT|INVESTOR|AMERICA|BOOM/.test(s)) svg.lastChild.style.fill = '#ffd21f'; return f; });
const legal = caption('Fictional comedy. Not financial advice.', { t0: 52.8, y: 1462, size: 30, hit: 1 });
const HIDE = [phone, clip, held, hat, shades, carry, bowl, insert, paper, barrels, myCar, truck, ...queue, mbt, bigFlag, smallFlag, gas, pump, pool, ropes, pfloat, poolOil, solo, fence, ...cows];
const HITS = [[3.3, .3], [3.9, .3], [4.5, .25], [6.7, .25], [26.5, .3], [30.05, .14], [32.5, .45], [33.2, .25], [41.0, .05], [45.6, .14], [53.55, .3]];
function renderAt(t) {
  t = Math.min(t, END - .001); tNow = t;
  let i = 0; while (i < SH.length - 1 && t >= SH[i + 1].t0) i++;
  const S = SH[i], t1 = SH[i + 1] ? SH[i + 1].t0 : END, s = t - S.t0, k = clamp(s / (t1 - S.t0));
  for (const n in SETS) SETS[n].visible = n === S.set;
  HIDE.forEach((o) => { o.visible = false; }); PEOPLE.forEach((K) => { K.root.visible = false; }); puffY(-9); poolPuff(-9); bits(-9); hat.position.y = .52; pool.position.y = 0; pool.rotation.z = 0; insert.scale.setScalar(1);
  S.act(t, k, s);
  const e = easeOut(k), [p0, l0, p1, l1] = S.cam, p = p0.map((v, j) => lerp(v, p1[j], e)), l = l0.map((v, j) => lerp(v, l1[j], e));
  const sh = HITS.reduce((a, [h, g]) => a + g * wobble(t - h, 44, 6.5), 0);
  camera.position.set(p[0] + sh * .5 + .05 * Math.sin(t * 2.1), p[1] + sh + .05 * Math.sin(t * 1.7), p[2]); camera.lookAt(l[0] + sh * .3, l[1] + sh * .4, l[2]); camera.rotateZ((-1.4 * Math.sin(t * 1.4) + 7 * sh) * D); camera.updateMatrixWorld();
  stage.render(); CAPS.forEach((f) => f(t)); legal(t);
}
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
</script>
</div>
</body></html>
