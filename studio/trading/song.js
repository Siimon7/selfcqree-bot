// Generic soundtrack for NOBODY BELIEVED ME: built from each shot's mood and hits in score.js, plus the narration.
const path = require('path');
const { SR, Bus, reverb } = require('./engine/audio/dsp');
const I = require('./engine/audio/instruments');
const MIX = require('./engine/audio/mix');
const Genre = require('./engine/audio/genres');
const MU = require('./engine/music');
const sc = require('./score');
const { DURATION, SHOTS, END, clock, m } = sc;
const { BAR } = clock;
const N = Math.ceil(DURATION * SR);
const bus = () => new Bus(N);
const drums = bus(), bass = bus(), pad = bus(), keys = bus(), lead = bus(), fx = bus(), verb = bus(), voice = bus();
const B = { drums, bass, pad, keys };
const bar = (s) => Math.floor(s / BAR);
const PROG = { lofi: ['Am', 'F', 'C', 'G'], warm: ['F', 'C', 'Am', 'G'], epic: ['Am', 'F', 'C', 'G'], dark: ['Am', 'Dm', 'Am', 'E'], tense: ['Am', 'Dm', 'Am', 'E'], silence: ['Am'] };
const table = { Am: { notes: ['E4', 'A4', 'C5'], bass: 'A1' }, F: { notes: ['F4', 'A4', 'C5'], bass: 'F1' }, C: { notes: ['E4', 'G4', 'C5'], bass: 'C2' }, G: { notes: ['D4', 'G4', 'B4'], bass: 'G1' }, Dm: { notes: ['D4', 'F4', 'A4'], bass: 'D2' }, E: { notes: ['E4', 'G#4', 'B4'], bass: 'E2' } };
// sections = runs of the same mood
const shots = SHOTS.filter((s) => !s.end);
const secs = [];
for (const s of shots) { const last = secs[secs.length - 1]; if (last && last.mood === s.mood) last.t1 = s.t + s.dur; else secs.push({ mood: s.mood, t0: s.t, t1: s.t + s.dur }); }
const rows = []; let b0 = 0;
for (const s of secs) { const a = bar(s.t0), z = Math.max(a + 1, bar(s.t1)); for (let b = Math.max(a, b0), k = 0; b < z; b++, k++) rows.push([b, 0, 4, PROG[s.mood][k % PROG[s.mood].length]]); b0 = Math.max(b0, z); }
for (let b = b0; b < bar(DURATION) + 2; b++) rows.push([b, 0, 4, 'Am']);
const { chordAt } = MU.makeChords(clock, table, rows);
const darkPad = (t0, t1, g, cut) => { for (let b = bar(t0); b < Math.max(bar(t0) + 1, bar(t1)); b++) { const c = chordAt(clock.T(b)); for (const nn of c.notes) { const x = I.padNote(nn - 12, BAR * 1.05, { cutoff: cut, attack: 0.6, release: 0.8 }); pad.addStereo(x.L, x.R, clock.T(b), g); } bass.addMono(I.bass(c.bass, BAR * 0.98, { bright: 0.1, sub: 1 }), clock.T(b), 0.3); } };
const hook = [['E5', 0], ['C5', 2], ['D5', 3], ['E5', 4], ['G5', 6], ['E5', 7]];
const playHook = (b, g) => { for (const [n, s] of hook) { const t = clock.T(b, s / 2); lead.addMono(I.musicBox(m(n), { decay: 1.4 }), t, g); verb.addMono(I.musicBox(m(n), { decay: 1.4 }), t, g * 0.6); } };
for (const s of secs) {
  const a = bar(s.t0), z = Math.max(a + 1, bar(s.t1));
  if (s.mood === 'lofi') Genre.play('lofi', { clock, from: a, to: z, chordAt, buses: B, gain: 0.75 });
  if (s.mood === 'warm') { Genre.play('lofi', { clock, from: a, to: z, chordAt, buses: B, gain: 0.55, drums: false }); for (let b = a; b < z; b += 2) playHook(b, 0.09); }
  if (s.mood === 'epic') Genre.play('orchestral', { clock, from: a, to: z, chordAt, buses: B, gain: 0.8 });
  if (s.mood === 'dark') darkPad(s.t0, s.t1, 0.07, 700);
  if (s.mood === 'tense') { darkPad(s.t0, s.t1, 0.08, 900); for (let t = s.t0 + 0.4; t < s.t1; t += 0.75) fx.addMono(I.heartbeat(), t, 0.4); }
}
for (const s of shots) for (const h of s.hits || []) {
  const t = s.t + h.at;
  if (h.kind === 'boom') { fx.addMono(I.subBoom(1.4, 90, 30), t, 0.8); fx.addMono(I.thud(60, 0.4), t, 0.6); drums.addMono(I.crash(4), t, 0.3); }
  if (h.kind === 'thud') fx.addMono(I.thud(80, 0.3), t, 0.5);
  if (h.kind === 'ting') fx.addMono(I.ting(m('E6')), t, 0.2);
  if (h.kind === 'heart') fx.addMono(I.heartbeat(), t, 0.5);
  if (h.kind === 'riser') fx.addMono(I.noiseSweep(1.5, 300, 4000, { q: 1.2, pink: true, shape: (x) => x * x }), Math.max(0, t - 1.5), 0.15);
}
playHook(bar(END) + 1, 0.13);
for (const s of shots) {
  const v = MIX.loadAudio(path.join(__dirname, 'vo', String(s.i).padStart(2, '0') + '.wav'), { at: s.vo, length: DURATION });
  for (let i = 0; i < N; i++) { voice.L[i] += v.L[i]; voice.R[i] += v.R[i]; }
}
const room = reverb(verb, { room: 0.75, damp: 0.4 });
MIX.duck([drums, bass, pad, keys, lead], voice, { depth: 0.5 });
const mix = MIX.mixdown({ drums, bass, pad, keys, lead, fx, voice, verb: room }, { drums: 0.7, bass: 0.65, pad: 0.9, keys: 0.75, lead: 1.0, fx: 0.9, voice: 2.6, verb: 0.3 }, {});
MIX.highpass(mix, 30); MIX.fadeOut(mix, DURATION - 0.8, DURATION);
const res = MIX.master(mix, 0.8, undefined, { lufs: -14 });
MIX.writeWav(path.join(__dirname, 'out', 'music.wav'), mix);
console.log(`out/music.wav ${DURATION.toFixed(1)}s ${res.lufs.toFixed(1)} LUFS`);
