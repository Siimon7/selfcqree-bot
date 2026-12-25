// FOMO FREDDY ep. 3 "Steve" (the stop loss). A new picture on every sentence; shot times come from the spoken words: at(line, word).
const CAPS_DATA = __CAPS__, ENV = __ENV__, WORDS = __WORDS__, END = __END__;
const at = (line, word, d = -.04) => { const w = WORDS.find((q) => q[2] === line && q[0].toLowerCase().startsWith(word)); if (!w) throw new Error(`no word ${word} in line ${line}`); return Math.max(0, w[1] + d); };
const stage = makeStage({ sky: '#7cc6ff', glow: .5, shadow: [-22, 22, 24, -26] }), { scene, camera } = stage;
const live = group(scene), gar = group(scene), yard = group(scene), SETS = { live, gar, yard };
const env = (t) => ENV[Math.max(0, Math.min(ENV.length - 1, Math.floor(t * 30)))] || 0;
const box = (p, w, h, d, c, x = 0, y = 0, z = 0, r = .08, rx = 0, ry = 0, rz = 0) => add(p, block(w, h, d, { r }), c, x, y, z, rx, ry, rz);
const sign = (p, w, h, x, y, z, draw, px = 512, glow = 0) => { const map = paint(px, Math.round(px * h / w), draw), m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), glow ? new THREE.MeshBasicMaterial({ map, color: new THREE.Color(glow, glow, glow) }) : new THREE.MeshStandardMaterial({ map, roughness: .7 })); m.position.set(x, y, z); p.add(m); return m; };
const type = (g, s, x, y, size, c, al = 'center') => { g.font = `800 ${size}px Montserrat, sans-serif`; g.textAlign = al; g.textBaseline = 'middle'; g.fillStyle = c; g.fillText(s, x, y); };
Object.assign(FACES, {
  talk1: { eyes: 'dot', brow: -8, lift: 6, mouth: 'yell' }, talk0: { eyes: 'dot', brow: -4, lift: 2, mouth: 'line' }, talk2: { eyes: 'dot', brow: -8, lift: 6, mouth: 'o' },
  dead1: { eyes: 'dot', brow: 0, lift: -22, mouth: 'yell' }, dead0: { eyes: 'dot', brow: 0, lift: -22, mouth: 'line' }, dead2: { eyes: 'dot', brow: 0, lift: -22, mouth: 'o' },
  mad1: { eyes: 'dot', brow: 22, lift: -14, mouth: 'yell' }, mad0: { eyes: 'dot', brow: 22, lift: -14, mouth: 'line' }, mad2: { eyes: 'dot', brow: 22, lift: -14, mouth: 'o' },
  smug: { eyes: 'dot', brow: -14, lift: 16, mouth: 'side' }, dread: { eyes: 'wide', brow: -20, lift: 26, mouth: 'line' },
});
const say = (k, t) => { const e = env(t); return k + (e > .5 ? 1 : e > .18 ? 2 : 0); };

// ------------------------------------------------------------ LIVING ROOM: wall TV with the P&L, desk, couch, front door (left), garage door (right)
makeRoom(live, { w: 19, d: 30, h: 14.5, back: -7, wall: '#bfe3d0', ceiling: '#f2f6ee', floor: '#c08e5e', lamps: 1 });
const furn = group(live);                                           // everything Margin Call takes
const desk = group(furn, 0, 0, 0); PROPS.bigDesk(desk, 0, 0); box(desk, 1.9, .1, .75, '#2b2f3a', 0, 2.97, .35, .04); box(desk, .5, .12, .7, '#ffffff', 1.4, 2.97, .35, .05);
const couch = group(furn, -6.6, 0, -4.3); box(couch, 4.6, 1.3, 2.6, '#8d55ff', 0, .95, 0, .3); box(couch, 4.6, 2.2, .8, '#8d55ff', 0, 2.2, -1.1, .3); for (const s of [-1, 1]) box(couch, .8, 1.9, 2.8, '#7a44e8', s * 2.2, 1.4, .1, .3);
const tvG = group(furn, 0, 7.7, -6.75); box(tvG, 6.3, 4.0, .3, '#14161f', 0, 0, 0, .15); const tvTex = {}, tvMesh = new THREE.Mesh(new THREE.PlaneGeometry(5.9, 3.6), new THREE.MeshBasicMaterial()); tvMesh.position.z = .17; tvG.add(tvMesh);
const chart = (k, big, col, pts) => tvTex[k] = paint(840, 512, (g, w, h) => { g.fillStyle = '#0b0e16'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,.08)'; g.lineWidth = 3; for (let i = 1; i < 6; i++) { g.beginPath(); g.moveTo(0, i * h / 6); g.lineTo(w, i * h / 6); g.stroke(); }
  g.strokeStyle = col; g.lineWidth = 15; g.lineJoin = g.lineCap = 'round'; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0] * w, p[1] * h) : g.moveTo(p[0] * w, p[1] * h)); g.stroke(); type(g, big, w / 2, h * .2, 138, col); });
const R1 = [[.03, .5], [.12, .44], [.2, .52], [.3, .46], [.4, .58]];
chart('zero', '$0', '#ffffff', [...R1.slice(0, 3), [.3, .48], [.36, .5]]); chart('m100', '-$100', '#ff4b4b', [...R1, [.47, .7], [.52, .66], [.58, .9]]);
chart('up', 'NOW IT GOES UP', '#36f08a', [...R1, [.47, .7], [.52, .66], [.58, .9], [.66, .7], [.72, .76], [.8, .5], [.86, .56], [.96, .36]]);
tvTex.up = paint(840, 512, (g, w, h) => { g.drawImage(tvTex.up.image, 0, 0); g.fillStyle = '#0b0e16'; g.fillRect(0, 20, w, 150); type(g, 'NOW IT GOES UP', w / 2, h * .2, 84, '#36f08a'); });
chart('m500', '-$500', '#ff4b4b', [[.03, .34], [.14, .42], [.22, .38], [.34, .56], [.44, .5], [.56, .68], [.68, .64], [.84, .86], [.96, .92]]);
chart('m2000', '-$2,000', '#ff2020', [[.03, .33], [.1, .38], [.18, .35], [.27, .5], [.33, .46], [.42, .66], [.5, .63], [.57, .82], [.64, .8], [.7, .97], [.8, .95], [.97, .99]]);
PROPS.window(furn, 8.9, 6.4, -1.5, -90); PROPS.poster(furn, -4.6, 7.9, -6.85, 0, (g, w, h) => { g.fillStyle = '#ffc928'; g.fillRect(0, 0, w, h); type(g, 'INVESTOR', w / 2, h * .3, 40, INK); type(g, 'OF THE', w / 2, h * .48, 30, INK); type(g, 'YEAR', w / 2, h * .68, 66, INK); }, 2.4, 3);
const plant = group(furn, 4.0, 0, -3.6); add(plant, tube(.55, 1.2, { top: .75 }), '#e0703a', 0, .6, 0); for (let i = 0; i < 7; i++) box(plant, .5, 2.6, .12, '#3fa046', Math.sin(i * .9) * .45, 2.3, Math.cos(i * .9) * .45, .06, 22 * Math.cos(i * .9), i * 51, -22 * Math.sin(i * .9));
const hole = sign(live, 3.4, 7.2, -6.0, 3.6, -6.9, (g, w, h) => { const s = g.createLinearGradient(0, 0, 0, h); s.addColorStop(0, '#8fd4ff'); s.addColorStop(.6, '#dff4ff'); s.addColorStop(.61, '#6cc75a'); s.addColorStop(1, '#4fae45'); g.fillStyle = s; g.fillRect(0, 0, w, h); }, 256, 1.1);
const mkDoor = (p, x, y, z) => { const g = group(p, x, y, z); box(g, 3.4, 7.2, .28, '#c0392b', 0, 0, 0, .06); for (const b of [-1.7, 1.7]) box(g, 2.4, 2.5, .1, '#a52f22', 0, b, .15, .05); add(g, ball(.18), '#ffd667', 1.25, -.1, .26); return g; };
const garDoor = group(live, 6.2, 3.6, -6.75); box(garDoor, 3.6, 7.2, .28, '#8f9bab', 0, 0, 0, .06); for (let i = -2; i <= 2; i++) box(garDoor, 3.2, .1, .1, '#76828f', 0, i * 1.3, .16, .03); sign(garDoor, 2.8, .9, 0, 2.6, .24, (g, w, h) => { g.fillStyle = '#ffc928'; g.fillRect(0, 0, w, h); type(g, 'GARAGE', w / 2, h / 2, 105, INK); });
const lock = group(garDoor, 0, -.2, .3); box(lock, 4.2, .4, .2, '#5a6270', 0, 0, 0, .06); box(lock, 1.1, 1.0, .5, '#ffc928', 0, -.5, .15, .12); add(lock, once('shk', () => shaded(new THREE.TorusGeometry(.36, .1, 10, 24, Math.PI), .1)), '#c9d0d8', 0, .02, .2);

// ------------------------------------------------------------ GARAGE
makeRoom(gar, { w: 15, d: 26, h: 10, back: -7, wall: '#a9b0ba', ceiling: '#d6dade', floor: '#8b9098', lamps: 1 });
PROPS.shelf(gar, -4.6, -5.8, 0, 4.4); for (let i = 0; i < 3; i++) add(gar, once('tyre', () => shaded(new THREE.TorusGeometry(.85, .36, 14, 30), .2)), '#1f2026', 4.9, .4 + i * .7, -4.8, 90);
PROPS.poster(gar, 2.0, 6.0, -6.85, 0, (g, w, h) => { g.fillStyle = '#ff3b30'; g.fillRect(0, 0, w, h); type(g, 'NO', w / 2, h * .28, 90, '#fff'); type(g, 'PAIN', w / 2, h * .52, 72, '#fff'); type(g, 'NO JOB', w / 2, h * .76, 54, '#fff'); }, 2.8, 3.5);
const bell = group(gar, 3.4, .75, -1.4); add(bell, tube(.1, 3.0), '#c9d0d8', 0, 0, 0, 0, 0, 90); for (const s of [-1, 1]) for (const q of [1.1, 1.4]) add(bell, tube(q > 1.2 ? .55 : .75, .24, { seg: 24 }), '#1f2026', s * q, 0, 0, 0, 0, 90);

// ------------------------------------------------------------ YARD: the front of the house (door is 6.8 high; Margin Call is not)
box(yard, 170, 1, 170, '#5fbf4f', 0, -.5, 0, .02).castShadow = false; const hs = group(yard, 3.6, 0, -9); PROPS.house(hs, 0, 0, 0, '#f4c95d'); hs.scale.setScalar(1.5); PROPS.house(yard, -22, -14, 0, '#8fc7e8', '#4a5a7a'); PROPS.tree(yard, -8, -8, 1.2); PROPS.tree(yard, 14, -7, 1.3);
for (const [x, y, z, s] of [[-12, 22, -50, 2.4], [16, 28, -56, 2.8]]) PROPS.cloud(yard, x, y, z, s);
const DX = 0, DZ = -2.5; box(yard, 4.6, 7.9, .3, '#fffaf0', DX, 3.95, DZ - .15, .05); const dark = box(yard, 3.6, 7.2, .1, '#2a1c18', DX, 3.6, DZ + .03, .02), yDoor = mkDoor(yard, DX, 3.6, DZ + .2), path = box(yard, 4.2, .12, 30, '#d9d6ce', DX, .03, 13, .05); path.castShadow = false;

// ------------------------------------------------------------ PEOPLE
const mk = (o, s = 1) => { const K = makeKid(o); K.root.scale.setScalar(s); scene.add(K.root); return K; };
const fred = mk({ shirt: '#22c08b', hoodie: true, string: '#ffffff', pants: '#3a3f55', shoes: '#ffffff', sole: '#22c08b', hair: ['spiky', '#3a2416'], hat: ['cap', '#ffc928'], badge: ['bolt', '#ffc928'], face: { brow: '#3a2416' } });
const steve = mk({ shirt: '#f4f4f4', pants: '#2f7be0', shoes: '#ffffff', sole: '#2f7be0', skin: '#f0bd97', hat: ['band', '#2f7be0'], hair: ['short', '#c4702a'], face: { brow: '#8a4a18' } }, 1.22);
// the gang (looks from ep. 1): Revenge Ricky, Leverage Larry, Breakeven Brad, Paperhands Pete
const ricky = mk({ shirt: '#e84a5f', pants: '#2c2c3a', hat: ['band', '#ffffff'], hair: ['short', '#2a1a14'], skin: '#a56b46', face: { brow: '#1f1715' } });
const larry = mk({ shirt: '#8d55ff', collar: '#ffffff', pants: '#2b2440', hair: ['swoop', '#1a1414'], badge: ['star', '#ffd400'], skin: '#e0a878', shoes: '#1a1a1a', sole: '#ffd400' });
const brad = mk({ shirt: '#9aa3b8', stripe: '#ffffff', pants: '#59507a', glasses: '#2a2a33', hair: ['bob', '#c9a56a'] });
const pete = mk({ shirt: '#ff9e2c', pants: '#2b4a8f', hair: ['curly', '#7a4a28'], face: { freckles: true, brow: '#5a3418' } });
const card = group(larry.elbowR, 0, -1.05, .55); card.rotation.x = 180 * D; box(card, 1.7, .08, 1.1, '#16161c', 0, 0, .35, .04); { const c = sign(card, 1.6, 1.0, 0, .06, .35, (g, w, h) => { g.fillStyle = '#16161c'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffd21f'; g.fillRect(w * .08, h * .3, w * .16, h * .22); type(g, 'BANK OF LARRY', w / 2, h * .15, 46, '#ffd21f'); type(g, 'LIMIT: NONE', w / 2, h * .78, 62, '#ffffff'); }); c.rotation.x = -90 * D; }
const zero = group(brad.trunk, 0, .95, .72); box(zero, 1.7, 1.1, .08, '#ffffff', 0, 0, 0, .04); sign(zero, 1.6, 1.0, 0, 0, .05, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); type(g, '$0', w / 2, h * .36, 190, INK); type(g, '3 YEARS', w / 2, h * .8, 74, INK); });
const margin = mk({ shirt: '#181a22', pants: '#181a22', shoes: '#0b0b0f', sole: '#0b0b0f', skin: '#e0a878', hair: ['short', '#26262e'], face: { brow: '#26262e' } }, 1.85);
const broker = mk({ shirt: '#5b6b86', pants: '#3c475c', shoes: '#26211f', sole: '#111111', glasses: '#1c1c22', hair: ['swoop', '#8a5a2b'], face: { brow: '#5a3a1c' } });
for (const [K, c] of [[margin, '#d0203a'], [broker, '#ffc928']]) { box(K.trunk, .8, 1.0, .06, '#ffffff', 0, 1.45, .5, .02); box(K.trunk, .26, 1.15, .08, c, 0, 1.3, .55, .03); }
const mkShades = (K) => { const g = group(K.head); for (const s of [-1, 1]) box(g, .56, .36, .1, '#0c0c12', s * .3, .1, .82, .06, 0, s * 14); box(g, .2, .08, .1, '#0c0c12', 0, .16, .86, .02); return g; };
const shades = mkShades(fred); mkShades(margin);
const tag = sign(margin.trunk, .92, .46, .5, 1.12, .6, (g, w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = '#d0203a'; g.fillRect(0, 0, w, h * .34); type(g, 'HELLO MY NAME IS', w / 2, h * .18, 40, '#fff'); type(g, 'MARGIN CALL', w / 2, h * .68, 66, INK); });
for (const s of ['elbowL', 'elbowR']) { add(steve[s], ball(.62), '#ff3b30', 0, -.86, .05).scale.set(1, .95, 1.12); add(steve[s], tube(.47, .3), '#ffffff', 0, -.36, 0); }
const apron = group(steve.trunk); box(apron, 1.5, 1.9, .06, '#ff8fb0', 0, .75, .54, .04); sign(apron, 1.3, .7, 0, 1.15, .58, (g, w, h) => { g.fillStyle = '#ff8fb0'; g.fillRect(0, 0, w, h); type(g, 'KISS THE', w / 2, h * .3, 82, '#ffffff'); type(g, 'STOP LOSS', w / 2, h * .7, 82, '#ffffff'); });
const bruise = new THREE.Mesh(new THREE.CylinderGeometry(HEAD.r + .003, HEAD.r + .003, .92, 30, 1, true, -62 * D, 124 * D), new THREE.MeshStandardMaterial({ transparent: true, depthWrite: false, roughness: .6, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1, map: paint(640, 360, (g) => { const q = g.createRadialGradient(434, 150, 18, 434, 150, 66); q.addColorStop(0, 'rgba(120,60,170,.95)'); q.addColorStop(.7, 'rgba(110,50,150,.8)'); q.addColorStop(1, 'rgba(110,50,150,0)'); g.fillStyle = q; g.fillRect(340, 70, 170, 160); }) })); bruise.position.y = -.03; bruise.renderOrder = -1; fred.head.add(bruise);
const starG = group(scene); for (let i = 0; i < 5; i++) { const m = add(starG, badge('star'), glowing('#ffd21f', 1.1), 1.35 * Math.cos(i * TAU / 5), 0, 1.35 * Math.sin(i * TAU / 5)); m.scale.setScalar(.8); }
const stars = (t, x, y, z) => { starG.visible = true; starG.position.set(x, y, z); starG.rotation.y = t * 7; };
// mug, pan, cash, trade door
const mkMug = (p, s = 1) => { const g = group(p); g.scale.setScalar(s); add(g, tube(.62, 1.35, { seg: 30 }), '#ffffff'); add(g, once('mh', () => shaded(new THREE.TorusGeometry(.38, .1, 10, 24), .1)), '#ffffff', .72, 0, 0); const m = new THREE.Mesh(new THREE.CylinderGeometry(.632, .632, 1.1, 30, 1, true, -75 * D, 150 * D), new THREE.MeshStandardMaterial({ roughness: .6, map: paint(640, 440, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); type(c, "IT'LL", w / 2, h * .2, 118, '#ff3b30'); type(c, 'COME', w / 2, h * .5, 118, '#ff3b30'); type(c, 'BACK', w / 2, h * .8, 118, '#ff3b30'); }) })); g.add(m); return g; };
const mug = mkMug(fred.trunk, .8), mugM = mkMug(margin.trunk, .62);
const pan = group(steve.elbowR, 0, -1.2, .1); pan.rotation.x = 90 * D; add(pan, tube(.95, .18, { seg: 28 }), '#26262e', 0, 0, 1.3); box(pan, .22, .14, 1.4, '#26262e', 0, .02, .3, .05); for (const s of [-1, 1]) { add(pan, tube(.36, .06, { seg: 20 }), '#ffffff', s * .36, .12, 1.3 + s * .1); add(pan, ball(.16), '#ffb020', s * .36, .16, 1.3 + s * .1).scale.y = .6; }
const cash = group(fred.elbowR, 0, -1.15, .3); for (let i = 0; i < 3; i++) box(cash, .55, .05, 1.1, '#59b84a', (i - 1) * .12, i * .06, 0, .02, 0, (i - 1) * 12);
const mDoor = mkDoor(scene, 0, 0, 0);
const heart = once('heartg', () => { const s = new THREE.Shape(); s.moveTo(0, -.5); s.bezierCurveTo(-.9, .1, -.5, .75, 0, .32); s.bezierCurveTo(.5, .75, .9, .1, 0, -.5); return shaded(new THREE.ExtrudeGeometry(s, { depth: .14, bevelEnabled: true, bevelSize: .04, bevelThickness: .04 }), .1); });
const hearts = group(live); for (let i = 0; i < 7; i++) add(hearts, heart, glowing('#ff4f8b', 1), 0, 0, 0);
// class photo: two graduation caps and a white frame in front of the camera
const gown = (K) => { const g = group(K.head, 0, .62, 0); add(g, tube(.72, .4), '#16161c'); box(g, 1.9, .1, 1.9, '#16161c', 0, .24, 0, .02, 0, 45); box(g, .06, .7, .06, '#ffd21f', .85, -.08, .3, .02); return g; };
const caps = [gown(steve), gown(margin)]; const frame = group(yard, 0, 0, 9.4); for (const [w, h, x, y] of [[7.6, .8, 0, 11.1], [7.6, 3.4, 0, 1.75], [.7, 11, -3.25, 6.4], [.7, 11, 3.25, 6.4]]) box(frame, w, h, .1, '#fffaf0', x, y, 0, .02);
sign(frame, 4.4, 1.0, 0, 2.55, .07, (g, w, h) => { g.fillStyle = '#fffaf0'; g.fillRect(0, 0, w, h); type(g, 'CLASS OF 2009', w / 2, h * .5, 66, INK); });

// ------------------------------------------------------------ SHOTS.  cam: [from, look, to, look]; act(t, k 0..1, s seconds into the shot)
const P = (K, o) => { K.root.visible = true; pose(K, o); };
const tv = (k) => { tvMesh.material.map = tvTex[k]; tvMesh.material.needsUpdate = true; };
const SH = [], HITS = []; const hit = (t, g = .3) => HITS.push([t, g]);
const shot = (t0, set, cam, act) => SH.push({ t0, set, cam, act });
const trade = (t, f, o = {}) => P(fred, { ...POSES.stand(t), armL: [58 + 5 * Math.sin(t * 19), -8, 38], armR: [58 - 5 * Math.sin(t * 19), -8, 38], x: 0, z: -2.0, face: f, ...o });   // behind the desk, TV above his head
const TVCAM = [[.5, 6.4, 5.2], [0, 6.1, -7], [.2, 6.4, 4.0], [0, 6.2, -7]];
const swing = (s, t0) => { const q = clamp((s - t0) / .1); return q < 1 && s < t0 ? { armR: [-46, 30, 70], twist: 34, lean: -6 } : { armR: [lerp(-46, 96, easeOut(q)), lerp(30, -16, q), lerp(70, 0, q)], twist: lerp(34, -36, easeOut(q)), lean: 14 }; };   // wind up, then BAM at t0 + .1
const flyOff = (s, x0, dir, z = -1) => ({ ...POSES.flail(s * 1.2), x: x0 + dir * 11 * s, y: .2 + 8 * s - 9 * s * s, z, roll: -dir * 40, face: 'dizzy' });

// 0 hired a guy to punch you
{ const a = 0, b = at(0, 'to'), c = at(0, 'every'), bam = at(0, 'face') - a;
  shot(a, 'live', [[.3, 5.2, 10], [.2, 3.9, -1], [.3, 5.2, 9.2], [.2, 3.9, -1]], (t) => { tv('zero'); desk.visible = false; cash.visible = true; P(fred, { ...POSES.stand(t), armR: [84, -14, 14], x: -1.7, z: -1, yaw: 58, face: 'grin' }); P(steve, { ...POSES.stand(t), armR: [60, 0, 60], x: 2.1, z: -1.3, yaw: -48, face: 'smile' }); });
  shot(b, 'live', [[-2.4, 5.0, 5.8], [-.1, 4.2, -1.2], [-2.8, 5.0, 5.0], [-.5, 4.2, -1.2]], (t, k, s) => { tv('zero'); desk.visible = false; const h = bam - b; P(steve, { ...POSES.stand(t), ...swing(s, h - .1), x: 1.9, z: -2.1, yaw: -66, face: s < h - .1 ? 'focus' : 'mad1' }); s < h ? P(fred, { ...POSES.stand(t), x: -1.3, z: -1, yaw: 40, face: 'smile' }) : P(fred, { ...POSES.stand(t), x: -1.3 - 5 * (s - h), z: -1, yaw: 20 - 200 * (s - h), roll: 26, head: [-16, -50, 24], armL: [60, 70, 20], armR: [60, 70, 20], face: 'wince' }); }); hit(bam, .5);
  const q = at(0, 'lose'); shot(c, 'live', [[-.3, 5.6, 7.8], [0, 4.5, -3], [-.1, 5.6, 6.8], [0, 4.5, -3]], (t, k, s) => { tv(t > q ? 'm100' : 'zero'); bruise.visible = true; trade(t, t > q ? 'dread' : 'focus'); P(steve, { ...POSES.stand(t), armR: t > q ? [150, 20, 60] : [10, 10, 10], x: 2.7, z: -2.4, yaw: -40, face: t > q ? 'mad0' : 'dead0' }); }); }
// 1 that's a stop loss, Steve
shot(at(1, "that's"), 'live', [[2.0, 1.9, 5.4], [0, 4.9, -1], [1.4, 1.9, 4.6], [0, 5.2, -1]], (t) => { tv('zero'); desk.visible = false; P(steve, { ...POSES.stand(t), armL: [70, -30, 96], armR: [66, -30, 100], x: 0, z: -1, yaw: 10, face: 'focus', head: [-6, 0, 0] }); });
shot(at(1, 'his'), 'live', [[.3, 5.7, 4.2], [0, 5.0, -1], [.1, 5.7, 3.3], [0, 5.0, -1]], (t) => { tv('zero'); desk.visible = false; P(steve, { ...POSES.stand(t), armR: [150, 34, 20 + 26 * Math.sin(t * 16)], x: 0, z: -1, face: 'smile', head: [0, 0, 8] }); });
// 2 first trade
{ const bam = at(2, 'boom', .08), fc = at(2, 'punches', .12);
  shot(at(2, 'first'), 'live', [[-1.4, 5.6, 7.8], [0, 4.5, -3], [-.8, 5.6, 6.8], [0, 4.5, -3]], (t) => { tv('zero'); trade(t, 'grin'); });
  shot(at(2, 'down'), 'live', TVCAM, (t) => tv('m100')); hit(at(2, 'down', .02), .2);
  shot(at(2, 'boom'), 'live', [[1.6, 5.0, 5.6], [2.2, 4.8, -3], [1.4, 5.0, 4.8], [2.2, 5.0, -3]], (t, k, s) => { tv('m100'); trade(t, 'dread', { head: [0, 60, 0] }); P(steve, { ...POSES.yell(t), x: 4.0 - .5 * easeOut(s / .2), z: -3.4, y: lerp(-2.4, .9, back(s / .2)), yaw: -30, air: true, face: 'mad1' }); }); hit(bam, .35);
  shot(at(2, 'steve'), 'live', [[-.6, 5.2, 7.6], [-.4, 5.0, -2], [-1.4, 5.2, 7.6], [-1.4, 5.2, -2]], (t, k, s) => { const h = fc - at(2, 'steve'); tv('m100'); const sl = s < h ? 0 : (s - h) * .62; P(steve, { ...POSES.stand(t), ...swing(s, h - .1), x: 2.0, z: -2, yaw: -76, face: 'mad1' }); s < h ? trade(t, 'scared', { yaw: 40 }) : P(fred, { ...flyOff(sl, -.2, -1, -1.6) }); if (s > h) stars(t, -.2 - 11 * sl, 6.6 + 8 * sl - 9 * sl * sl, -1.6); }); hit(fc, .6);
  shot(at(2, 'fucking'), 'live', [[-2.6, 4.2, 6.6], [-6.4, 2.4, -3.6], [-2.8, 4.2, 5.8], [-6.4, 2.4, -3.6]], (t, k, s) => { tv('m100'); bruise.visible = true; const y = Math.max(0, 1.6 - 9 * s); P(fred, { air: true, tilt: -78, legL: [70, 14, 30], legR: [86, 20, 50], armL: [120, 50, 10], armR: [100, 60, 20], x: -6.4, z: -3.0, y: .7 + y + .3 * wobble(s - .18, 20, 6), yaw: 8, face: 'dizzy' }); stars(t, -6.4, 5.0, -4.6); }); hit(at(2, 'fucking', .2), .3); }
// 3 the price goes back up without you
shot(at(3, 'then'), 'live', TVCAM, (t) => tv('up'));
shot(at(3, 'right'), 'live', [[-1.6, 1.5, 7.2], [.2, 5.4, -5], [-1.2, 1.5, 6.6], [.2, 5.6, -5]], (t) => { tv('up'); desk.visible = false; bruise.visible = true; P(fred, { ...POSES.sit(t), x: -.4, z: -.6, y: -1.5, yaw: 164, face: 'worry', head: [-24, 0, 0] }); stars(t, -.4, 4.4, -.6); });
// 4 what the fuck / I just work here
shot(at(4, 'you'), 'live', [[1.4, 5.0, 3.4], [-1.0, 4.6, -1], [1.0, 5.0, 2.6], [-1.0, 4.6, -1]], (t) => { tv('up'); desk.visible = false; bruise.visible = true; P(fred, { ...POSES.stand(t), armL: [66, 34, 50], armR: [66, 34, 50], x: -1.1, z: -1, yaw: 30, face: say('mad', t), head: [0, 0, 5 * Math.sin(t * 11)] }); });
shot(at(4, 'he'), 'live', [[-.9, 5.4, 3.4], [1.2, 5.5, -1], [-.5, 5.4, 2.8], [1.2, 5.5, -1]], (t) => { tv('up'); desk.visible = false; P(steve, { ...POSES.shrug(), x: 1.3, z: -1, yaw: -22, face: t > at(4, 'i') ? say('dead', t) : 'dead0' }); });
// 5 the pivot
shot(at(5, 'so'), 'live', [[.4, 4.9, 4.0], [0, 4.2, -1], [.2, 4.8, 3.0], [0, 4.2, -1]], (t) => { tv('zero'); desk.visible = false; bruise.visible = true; P(fred, { ...POSES.stand(t), armR: [128, -20, 104], armL: [50, -34, 92], x: 0, z: -1, yaw: 8, face: 'smug', head: [6, 0, 7] }); });
shot(at(5, 'lock'), 'live', [[4.6, 4.8, 3.6], [6.0, 4.0, -6], [4.8, 4.8, 2.8], [6.0, 4.0, -6]], (t, k, s) => { tv('zero'); bruise.visible = true; lock.visible = true; const b = .5 * Math.max(0, Math.sin(s * 26)) * .4; garDoor.position.z = -6.75 + b; garDoor.rotation.z = .02 * Math.sin(s * 40); P(fred, { ...POSES.stand(t), armL: [-30, 60, 10], armR: [-30, 60, 10], legL: [26, 8, 6], legR: [30, 8, 6], lean: -16, x: 6.0, z: -4.7 + b, yaw: 0, face: s < .3 ? 'wince' : 'grin' }); }); hit(at(5, 'steve'), .16); hit(at(5, 'garage'), .16);
shot(at(6, 'investor'), 'live', [[.3, 4.75, 3.4], [0, 4.3, -1], [.15, 4.72, 1.7], [0, 4.36, -1]], (t, k, s) => { tv('zero'); desk.visible = false; shades.visible = s > .1; P(fred, { ...POSES.stand(t), x: 0, z: -1, yaw: 4, face: 'grin', head: [-4, 0, 6] }); });
// 7 no Steve
shot(at(7, 'down'), 'live', TVCAM, () => tv('m100')); hit(at(7, 'down', .02), .15);
shot(at(7, 'no'), 'live', [[-.4, 5.4, 7.4], [.4, 4.5, -3], [.2, 5.4, 7.0], [1.0, 4.5, -3]], (t) => { tv('m100'); trade(t, t > at(7, 'steve') ? 'happy' : 'sideeye', { yaw: 20, head: [0, 40, 0] }); });
shot(at(7, 'you'), 'live', [[-.6, 5.0, 14.5], [0, 3.6, -1], [-.3, 5.0, 13.4], [0, 3.6, -1]], (t) => { tv('m100'); desk.visible = false; P(fred, { ...POSES.cheer(t), x: .3 * Math.sin(t * 7), z: 1.2, y: .8 * Math.abs(Math.sin(t * 8)), yaw: 20 * Math.sin(t * 7), face: 'happy' }); [[ricky, 2.9, -1.4], [larry, -2.9, -1.4], [pete, 1.75, -4.6], [brad, -1.75, -4.6]].forEach(([K, x, z], i) => P(K, K === brad ? { ...POSES.stand(t), x, z, yaw: 24, face: 'dead0' } : { ...POSES.cheer(t, i + 1), x, z, y: .5 * Math.abs(Math.sin(t * 8 + i)), yaw: -x * 6, face: 'happy' })); });
// Revenge Ricky
shot(at(7, 'revenge'), 'live', [[-1.6, 5.0, 4.6], [.7, 4.2, -1], [-1.2, 5.0, 3.8], [.9, 4.2, -1]], (t) => { tv('m100'); desk.visible = false; P(ricky, { ...POSES.point(t), armR: [96, -14, 6 + 8 * Math.sin(t * 13)], x: 1.3, z: -1.2, yaw: -34, face: t > at(7, 'double') ? say('mad', t) : 'grin' }); P(fred, { ...POSES.stand(t), x: -1.7, z: -2.2, yaw: 50, face: 'smug' }); });
shot(at(8, 'down'), 'live', TVCAM, () => tv('m500')); hit(at(8, 'down', .02), .25);
shot(at(8, "it'll"), 'live', [[.6, 4.9, 3.4], [0, 4.7, -2], [.3, 4.9, 2.6], [0, 4.7, -2]], (t) => { tv('m500'); trade(t, say('talk', t), { armR: [120, 10, 60 + 20 * Math.sin(t * 14)] }); });
// Leverage Larry
shot(at(8, 'leverage'), 'live', [[-1.7, 5.2, 6.2], [.2, 3.9, -1.2], [-1.3, 5.2, 5.4], [.4, 3.9, -1.2]], (t, k, s) => { tv('m500'); desk.visible = false; card.visible = true; P(larry, { ...POSES.stand(t), armR: [lerp(30, 72, back((s - .5) / .25)), -40, 14], armL: [10, 30, 80], x: 1.2, z: -1.4, yaw: -30, face: 'grin', head: [0, 0, 5 * Math.sin(t * 5)] }); P(fred, { ...POSES.stand(t), armL: [64, 6, 40], armR: [64, 6, 40], x: -2.0, z: -2.0, yaw: 52, face: s > .8 ? 'happy' : 'sideeye' }); });
shot(at(9, 'down'), 'live', TVCAM, () => tv('m2000')); hit(at(9, 'down', .02), .4);
const holdMug = (o = {}) => ({ armL: [66, -26, 34], armR: [66, -26, 34], ...o });
shot(at(9, 'you'), 'live', [[.5, 4.9, 5.4], [0, 3.2, -1], [.2, 4.5, 4.0], [0, 2.8, -1]], (t) => { tv('m2000'); desk.visible = false; mug.visible = true; P(fred, { ...POSES.stand(t), ...holdMug(), x: 0, z: -1, face: t > at(9, "it'll") ? 'smug' : 'awkward' }); });
// 10 push-ups
shot(at(10, 'you'), 'live', [[3.4, 4.9, .6], [5.6, 4.5, -5.6], [3.8, 4.9, -.2], [5.6, 4.5, -5.6]], (t) => { tv('m2000'); lock.visible = true; P(fred, { ...POSES.stand(t), armR: [150, 20, 70], armL: [120, -10, 40], lean: 4, x: 5.2, z: -5.5, yaw: 110, face: 'worry', head: [0, 50, -8] }); });
shot(at(10, "he's"), 'gar', [[2.6, 3.2, 6.6], [0, 1.9, -1], [2.0, 2.8, 5.4], [0, 1.9, -.6]], (t) => { const b = .5 + .5 * Math.sin(t * 13); P(steve, { air: true, tilt: 84, armL: [92, 24, 20 + 60 * (1 - b)], armR: [92, 24, 20 + 60 * (1 - b)], legL: [-4, 4, 4], legR: [-4, 4, 4], x: 0, z: -2.4, y: -1.35 + .75 * b, yaw: 0, face: b > .5 ? 'yell' : 'focus', head: [-62, 0, 0] }); });
// 11 the broker
shot(at(11, 'wait'), 'live', [[.2, 4.8, 3.4], [0, 4.25, -1], [.1, 4.75, 2.2], [0, 4.3, -1]], (t, k, s) => { tv('m2000'); desk.visible = false; P(fred, { ...POSES.stand(t), x: 0, z: -1, face: 'dread', head: [0, s > .3 ? -34 : 0, 0] }); });
shot(at(11, 'your'), 'yard', [[-1.6, 4.4, 7.6], [0, 4.0, -1], [-1.2, 4.4, 6.8], [0, 4.0, -1]], (t, k, s) => { P(broker, { ...POSES.stand(t), armR: [92 + 14 * Math.sin(t * 24), -4, 40], x: .5, z: -.4, yaw: 196, face: 'smile', head: [0, 0, 0] }); }); hit(at(11, "broker's", .05), .08); hit(at(11, 'at', .05), .08);
shot(at(11, "they've"), 'yard', [[-2.6, 1.2, 12.5], [.6, 5.6, 0], [-2.4, 1.0, 11.2], [.6, 6.4, 0]], (t, k, s) => { P(broker, { ...POSES.stand(t), armR: [60, 60, 10], x: -1.7, z: 1.4, yaw: 0, face: 'grin' }); P(margin, { ...POSES.stand(t), armL: [20, -26, 60], armR: [20, -26, 60], x: 1.6, z: .4, yaw: -6, face: 'dead0' }); }); hit(at(11, 'own'), .2);
// Paperhands Pete leaves through the window
shot(at(11, 'paperhands'), 'yard', [[10.6, 5.2, 10.5], [6.6, 3.9, -2], [10.2, 4.8, 10.5], [6.2, 3.6, 0]], (t, k, s) => { const q = Math.max(0, s - .42), x = 7.35 - .9 * q, z = -3.2 + 4.4 * q; puffW(t); P(pete, s < .42 ? { ...POSES.panic(t), x: 7.35, z: -3.4, y: .9, yaw: 6, face: 'scared' } : { ...POSES.flail(t), x, z, y: 1.3 + 4.6 * q - 4.4 * q * q, tilt: 30, yaw: -14, face: 'scared' }); }); hit(at(11, 'jumps'), .25);
// 12 he takes the door
{ const rip = at(12, 'fucking', .1), dz = DZ + 2.0;
  shot(at(12, 'their'), 'yard', [[-8.6, 5.4, 9.6], [-.2, 4.6, -1.4], [-8.2, 5.4, 8.8], [-.2, 4.6, -1.4]], (t, k, s) => { const b = Math.max(0, Math.sin(s * 13)); P(margin, { ...POSES.stand(t), lean: 10 * b, x: 0, z: dz + .7 - .5 * b, yaw: 180, face: 'dead0' }); P(broker, { ...POSES.stand(t), x: 2.6, z: 3.0, yaw: -70, face: 'awkward' }); }); for (const q of [.12, .6]) hit(at(12, 'their') + q, .18);
  shot(at(12, 'so'), 'yard', [[-4.2, 4.6, 11.5], [0, 5.4, -1], [-3.4, 4.6, 12.0], [.4, 6.2, -1]], (t, k, s) => { const on = t < rip; yDoor.visible = on; P(margin, on ? { ...POSES.stand(t), armL: [90, -8, 10], armR: [90, -8, 10], lean: 8, roll: 4 * Math.sin(t * 30), x: 0, z: dz + .6, yaw: 180, face: 'dead0' } : { ...POSES.stand(t), armL: [168, 10, 6], armR: [168, 10, 6], x: 0, z: 1.6, yaw: 16, face: 'mad0' }); if (!on) { mDoor.visible = true; mDoor.position.set(.2, 10.4 + .3 * wobble(t - rip, 18, 5), 1.7); mDoor.rotation.set(0, 0, 90 * D); } puffY(t); }); hit(rip, .6); }
// 13 Margin Call
shot(at(13, 'his'), 'live', [[-.8, 3.4, 7.6], [0, 6.0, -2], [-.5, 4.4, 5.6], [.2, 5.5, -2]], (t, k, s) => { tv('m2000'); desk.visible = false; P(margin, { ...POSES.stand(t), armL: [6, 26, 10], armR: [6, 26, 10], x: 0, z: -2, yaw: 0, face: 'dead0', head: [18, 0, 0] }); }); hit(at(13, 'margin', .05), .4);
// 14 he takes everything
const stomp = (t, o) => ({ ...POSES.run(t * 8), twist: 0, roll: 3 * Math.sin(t * 8), lean: 0, face: 'dead0', ...o });
shot(at(14, 'he'), 'live', [[-1.0, 5.0, 11.5], [0, 5.6, -2], [-.6, 5.0, 11], [.4, 5.6, -2]], (t, k, s) => { tv('m2000'); const x = lerp(-.8, 1.8, k); P(margin, stomp(t, { armL: [172, 8, 0], armR: [172, 8, 0], x, z: -2, yaw: 40 })); desk.position.set(x, 9.3 + .2 * Math.sin(t * 16), -2); desk.rotation.z = .1 * Math.sin(t * 8); mug.visible = true; P(fred, { ...POSES.stand(t), ...holdMug(), x: -3.0, z: .6, yaw: 60, face: 'worry' }); });
const couchUp = (t, x) => { couch.position.set(x, 8.7 + .15 * Math.sin(t * 16), -2); couch.rotation.z = -.05 * Math.sin(t * 8); zero.visible = true; P(brad, { ...POSES.sit(t), armR: [34, -10, 62], armL: [34, -10, 62], x, z: -1.9, y: 9.0 + .15 * Math.sin(t * 16), yaw: 0, face: 'dead0' }); };
shot(WORDS.filter((w) => w[2] === 14 && w[0] === 'He')[1][1] - .04, 'live', [[1.0, 6.6, 17.5], [0, 6.2, -2], [.6, 6.6, 16.6], [-.2, 6.2, -2]], (t, k, s) => { tv('m2000'); desk.visible = false; const x = lerp(1.0, -.4, k); P(margin, stomp(t, { armL: [172, 8, 0], armR: [172, 8, 0], x, z: -2, yaw: -30 })); couchUp(t, x); mug.visible = true; P(fred, { ...POSES.stand(t), ...holdMug(), x: 3.0, z: .8, yaw: -50, face: 'worry' }); });
shot(at(14, 'breakeven'), 'live', [[-1.2, 12.6, 6.0], [0, 11.3, -2], [-.7, 12.6, 5.0], [.1, 11.4, -2]], (t, k, s) => { tv('m2000'); desk.visible = false; const x = .3 * Math.sin(t * 3); P(margin, stomp(t, { armL: [172, 8, 0], armR: [172, 8, 0], x, z: -2, yaw: -10 })); couchUp(t, x); });
shot(WORDS.filter((w) => w[2] === 14 && w[0] === 'He')[2][1] - .04, 'live', [[1.2, 5.6, 10.4], [0, 4.5, -1], [.8, 5.6, 9.6], [0, 4.6, -1]], (t, k, s) => { tv('m2000'); furn.visible = false; const g = s > .36; mug.visible = !g; mugM.visible = g; mugM.position.set(.6, 1.2, 1.35); P(margin, { ...POSES.stand(t), armR: [g ? 78 : 62, -4, g ? 40 : 10], lean: g ? 4 : 18, x: 1.7, z: -2.4, yaw: -30, face: 'dead0' }); P(fred, { ...POSES.stand(t), ...holdMug(), x: -1.4, z: .2, yaw: 40, face: g ? 'shock' : 'sad' in FACES ? 'sad' : 'worry' }); });
// 15 he reads it, he laughs
shot(at(15, 'he'), 'live', [[.7, 7.4, 6.4], [0, 6.0, -2], [.5, 7.4, 5.8], [0, 6.0, -2]], (t) => { furn.visible = false; mugM.visible = true; mugM.position.set(0, 1.5, 1.3); P(margin, { ...POSES.stand(t), armR: [70, -24, 40], armL: [70, -24, 40], x: 0, z: -2, face: 'dead0', head: [16, 0, 0] }); });
{ const L = WORDS.filter((w) => w[2] === 15 && w[0] === 'He')[1][1] - .04, m2 = at(15, 'really'), ha = (t, o = {}) => ({ ...POSES.stand(t), armL: [40, 40, 90], armR: [84, -10, 40], lean: -10 + 8 * Math.sin(t * 22), head: [-22 + 10 * Math.sin(t * 22), 0, 5 * Math.sin(t * 9)], face: 'happy', ...o });
  shot(L, 'live', [[-.6, 7.4, 3.8], [0, 7.8, -2], [-.3, 7.4, 3.0], [0, 7.9, -2]], (t) => { furn.visible = false; mugM.visible = true; mugM.position.set(.9, 1.0, 1.35); P(margin, ha(t, { x: 0, z: -2 })); });
  shot(m2, 'live', [[-.4, 5.2, 11.5], [0, 5.0, -2], [-.2, 5.2, 10.4], [0, 5.0, -2]], (t) => { furn.visible = false; mugM.visible = true; mugM.position.set(.9, 1.0, 1.35); P(margin, ha(t, { x: 1.2, z: -2.6, yaw: -10 })); P(fred, { ...POSES.stand(t), x: -2.0, z: .2, yaw: 16, face: 'awkward' }); P(broker, { ...POSES.stand(t), armL: [84, -20, 76], x: 2.7, z: 1.2, yaw: -20, face: 'focus', head: [22, -10, 0] }); });
  shot(at(15, 'fucking'), 'live', [[-.3, 8.6, 1.8], [0, 7.8, -2], [-.2, 8.5, .9], [0, 7.9, -2]], (t) => { furn.visible = false; P(margin, ha(t, { x: 0, z: -2, head: [-14 + 8 * Math.sin(t * 22), 0, 9 * Math.sin(t * 9)] })); }); }
// 16 Steve, please
shot(at(16, 'so'), 'live', [[4.8, 4.6, 6.5], [1.5, 3.8, -3], [6.8, 4.6, 5.0], [5.6, 4.0, -4]], (t, k) => { furn.visible = false; lock.visible = true; P(fred, { ...POSES.run(t * 15), x: lerp(-1.5, 5.4, k), z: -3.6, yaw: 88, face: 'scared' }); });
shot(WORDS.filter((w) => w[2] === 16 && w[0] === 'You')[0][1] - .04, 'gar', [[2.8, 4.9, 6.4], [.1, 3.8, -1], [2.2, 4.9, 5.4], [.1, 4.0, -1]], (t) => { P(fred, { legL: [0, 4, 88], legR: [0, 4, 88], armL: [62, -22, 60 + 6 * Math.sin(t * 15)], armR: [62, -22, 60 + 6 * Math.sin(t * 15)], x: 1.3, z: .4, yaw: -58, face: say('talk', t), head: [-22, 0, 0] }); P(steve, { ...POSES.stand(t), armR: [70, 10, 100 + 30 * Math.sin(t * 9)], x: -1.6, z: -1.2, yaw: 40, face: 'dead0' }); });
// 17 Steve gets ready
shot(at(17, 'steve'), 'gar', [[.5, 5.3, 5.6], [0, 4.5, -1], [.2, 5.2, 4.4], [0, 4.6, -1]], (t, k, s) => { const q = Math.sin(s * 16); P(steve, { ...POSES.stand(t), armL: [52, -44, 64 + 8 * q], armR: [52, -44, 64 - 8 * q], x: 0, z: -1, face: 'mad0', head: [6, 0, 14 * Math.sin(s * 7)] }); }); hit(at(17, 'knuckles', .05), .12);
shot(at(17, 'he'), 'live', [[0, 6.4, 11.4], [0, 5.8, -2], [0, 6.4, 9.8], [0, 6.0, -2]], (t, k) => { furn.visible = false; P(margin, { ...POSES.stand(t), armL: [16, 24, 30], armR: [16, 24, 30], x: 1.9, z: -2, yaw: -82, face: 'mad0', head: [22, 0, 0] }); P(steve, { ...POSES.stand(t), ...(k < .75 ? POSES.run(t * 9) : {}), lean: 0, twist: 0, armL: [8, 20, 40], armR: [8, 20, 40], x: lerp(-4.8, -1.0, clamp(k / .75)), z: -2, yaw: 84, face: 'mad0', head: [-22, 0, 0] }); });
// 18 they hug
shot(at(18, 'they'), 'live', [[-.3, 6.2, 11.8], [.2, 5.0, -2], [-.2, 6.2, 10.8], [.2, 5.1, -2]], (t, k, s) => { furn.visible = false; hearts.visible = true; hearts.children.forEach((h, i) => { h.position.set(-3.6 + i * 1.2 + .2 * Math.sin(t * 4 + i), 6.6 + ((i * .73 + s * 3) % 3.4), -3.4); h.scale.setScalar(.9); }); const w = 6 * Math.sin(t * 9); P(margin, { ...POSES.stand(t), armL: [84, -20, 30], armR: [44, -6, 58], lean: 8, side: w * .5, x: 1.9, z: -2, yaw: -62, face: 'happy', head: [10, 34, 0] }); P(steve, { ...POSES.stand(t), air: true, armL: [84, 4, 10], armR: [100, -10, 30], legL: [14 * Math.sin(t * 12), 4, 40], legR: [-14 * Math.sin(t * 12), 4, 40], side: w, x: -.75, z: -1.3, y: 1.7, yaw: 58, face: 'happy', head: [-6, -40, 0] }); });
// 19 high school
shot(at(19, 'they'), 'yard', [[0, 6.4, 19.6], [0, 6.0, 0], [0, 6.4, 18.8], [0, 6.0, 0]], (t) => { frame.visible = true; caps.forEach((c) => c.visible = true); const b = Math.sin(t * 5); P(margin, { ...POSES.stand(0), armR: [30, 30, 60], armL: [30, 56, 0], x: 1.15, z: 1.2, yaw: -8, face: 'grin', head: [0, 0, -5 + b] }); P(steve, { ...POSES.stand(0), armL: [150, 40, 14], armR: [40, 50, 0], x: -1.7, z: 2.4, y: 1.0, yaw: 10, face: 'happy', head: [0, 0, 7 + b] }); }); hit(at(19, 'they', .03), .12);
// 20 boom: Margin AND Steve
shot(at(20, 'boom'), 'live', [[0, 5.0, 4.4], [0, 4.6, -2], [0, 5.0, 4.0], [0, 4.6, -2]], (t, k, s) => { furn.visible = false; const q = easeOut(s / .14); P(steve, { ...POSES.stand(t), armR: [lerp(20, 94, q), -14, lerp(80, 0, q)], armL: [30, 20, 80], lean: 16 * q, twist: -20 * q, x: -1.5, z: lerp(-3.6, -1.1, q), yaw: 6, face: 'mad1' }); P(margin, { ...POSES.stand(t), armL: [100, 30, 0], x: 1.6, z: -5, yaw: -10, face: 'happy' }); }); hit(at(20, 'boom', .1), .7);
// 21 you wake up
const down = (t, f, o = {}) => P(fred, { air: true, tilt: -90, x: 0, z: 1, y: -1.45, yaw: 0, legL: [4, 14, 6], legR: [6, 16, 10], armL: [20, 60, 10], armR: [30, 66, 10], face: f, ...o });
shot(at(21, 'you'), 'live', [[.2, 9.0, 2.6], [0, .4, .9], [.1, 7.6, 2.2], [0, .4, .5]], (t, k, s) => { furn.visible = false; bruise.visible = true; down(t, s < .25 ? 'dizzy' : 'dread'); stars(t, 0, 1.4, -1.7); });
shot(at(21, "everything's"), 'live', [[0, 5.2, 11], [0, 2.7, -1], [0, 5.6, 12.4], [0, 2.7, -1]], (t) => { furn.visible = false; hole.visible = true; garDoor.visible = false; bruise.visible = true; P(fred, { ...POSES.sit(t), x: 0, z: -1, y: -1.5, yaw: 0, face: 'shock', head: [0, 40 * Math.sin(t * 7), 0] }); });
const cook = (t, f, o = {}) => { apron.visible = pan.visible = true; P(steve, { ...POSES.stand(t), armR: [54 + 4 * Math.sin(t * 10), -16, 34], armL: [6, 14, 20], x: 0, z: -1.6, yaw: 6, face: f, ...o }); };
shot(at(21, "steve's"), 'live', [[-1.6, 8.0, 7.4], [.4, 3.9, -.6], [-1.2, 7.8, 6.4], [.4, 3.9, -.6]], (t) => { furn.visible = false; cook(t, 'smile'); });
// 22-23 same time tomorrow
shot(at(22, 'he'), 'live', [[-.7, 5.6, 4.0], [0, 5.0, -1.6], [-.4, 5.6, 3.2], [0, 5.0, -1.6]], (t) => { furn.visible = false; cook(t, t > at(22, 'same') ? say('talk', t) : 'smile', { head: [6, 0, 6] }); });
shot(at(23, 'you'), 'live', [[1.0, 2.9, 4.2], [0, 2.5, -1], [.7, 2.9, 3.4], [0, 2.5, -1]], (t) => { furn.visible = false; bruise.visible = true; P(fred, { ...POSES.sit(t), x: 0, z: -1, y: -1.5, yaw: 8, face: t > at(23, 'yeah') ? say('talk', t) : 'sideeye' }); });
shot(at(23, 'but'), 'live', [[-3.4, 4.4, 10.6], [.4, 2.5, -2], [-3.0, 4.4, 9.8], [.5, 2.5, -2]], (t, k, s) => { furn.visible = false; bruise.visible = true; P(fred, { ...POSES.sit(t), armR: [96, 10, 4 + 22 * Math.sin(t * 12)], x: -1.4, z: 0, y: -1.5, yaw: 40, face: say('talk', t) }); const q = Math.min(1, Math.floor(s / .28 + .3) * .3); cook(t, 'dead0', { x: lerp(1.5, 2.6, q), z: lerp(-1.2, -5.2, q), y: .25 * Math.abs(Math.sin(s * 11.2)), yaw: -30 }); });
// 24 the last line
shot(at(24, 'fucking'), 'live', [[.3, 3.25, 3.6], [0, 2.75, -1], [.12, 3.2, 1.9], [0, 2.78, -1]], (t, k, s) => { furn.visible = false; shades.visible = s > .18; P(fred, { ...POSES.sit(t), x: 0, z: -1, y: -1.5, yaw: 4, face: 'grin', head: [-4, 0, 6] }); });

const puffW = makePuffs(yard, [[7.35, 4.6, -2.6, at(11, 'jumps', -.05), 1.6, 14]]);
const puffY = makePuffs(yard, [[0, .5, -1.5, at(12, 'fucking', .1), 1.5, 12], [-1.5, 6, -2, at(12, 'fucking', .1), 1.0, 8]]);
// ------------------------------------------------------------ captions: big, 1-3 words; the swearing is yellow
const CAPS = CAPS_DATA.map(([s, a, b]) => { const f = caption(s, { t0: a, t1: b, y: 1270, size: s.length > 14 ? 84 : s.length > 13 ? 86 : s.length > 12 ? 92 : s.length > 9 ? 110 : s.length > 8 ? 122 : s.length > 5 ? 134 : 164, hit: 1.35 }); if (/FUCK|INVESTOR|BOOM|MARGIN|STOP LOSS|HUG|RICKY|LARRY|PETE$|BRAD/.test(s)) svg.lastChild.style.fill = '#ffd21f'; return f; });
const legal = caption('Fictional comedy. Not financial advice.', { t0: at(23, 'you'), y: 1462, size: 30, hit: 1 });
const HIDE = [shades, bruise, starG, mug, mugM, pan, cash, apron, mDoor, hearts, frame, ...caps, lock, hole, card, zero];
const PEOPLE = [fred, steve, margin, broker, ricky, larry, brad, pete];
function renderAt(t) {
  t = Math.min(t, END - .001);
  let i = 0; while (i < SH.length - 1 && t >= SH[i + 1].t0) i++;
  const S = SH[i], t1 = SH[i + 1] ? SH[i + 1].t0 : END, s = t - S.t0, k = clamp(s / (t1 - S.t0));
  for (const n in SETS) SETS[n].visible = n === S.set;
  HIDE.forEach((o) => { o.visible = false; }); PEOPLE.forEach((K) => { K.root.visible = false; });
  furn.visible = desk.visible = couch.visible = yDoor.visible = garDoor.visible = true; desk.position.set(0, 0, 0); desk.rotation.z = 0; couch.position.set(-6.6, 0, -4.3); couch.rotation.z = 0; garDoor.position.z = -6.75; garDoor.rotation.z = 0; mug.position.set(0, .95, 1.35); mugM.rotation.y = 0; puffY(-9); puffW(-9);
  S.act(t, k, s);
  const e = easeOut(k), [p0, l0, p1, l1] = S.cam, p = p0.map((v, j) => lerp(v, p1[j], e)), l = l0.map((v, j) => lerp(v, l1[j], e));
  const sh = HITS.reduce((a, [h, g]) => a + g * wobble(t - h, 44, 6.5), 0);
  camera.position.set(p[0] + sh * .5 + .05 * Math.sin(t * 2.1), p[1] + sh + .05 * Math.sin(t * 1.7), p[2]); camera.lookAt(l[0] + sh * .3, l[1] + sh * .4, l[2]); camera.rotateZ((-1.4 * Math.sin(t * 1.4) + 7 * sh) * D); camera.updateMatrixWorld();
  stage.render(); CAPS.forEach((f) => f(t)); legal(t);
}
window.SHOT_TIMES = SH.map((s) => s.t0);
window.addEventListener('hf-seek', (e) => renderAt(e.detail.time));
renderAt(window.__hfThreeTime || 0);
</script>
</div>
</body></html>
