"""Beat + effects for a Freddy episode. In EPDIR/sound.py:
  import sys; sys.path.insert(0, 'tools'); from sound import *
  S = Sound(EPDIR, VOICE.wav); at = S.at        # at(line, word) = when that word is spoken
  S.groove([(0, at(1, "that's")), ...])          # the beat plays only in these spans: leave it OUT on punchlines
  S.fx(S.punch, at(2, 'boom'), .9); S.write(OUT.wav)
Effects: kick snare hat boom pop punch bell crash ding sad honk creak stomp knock squeak heart sizzle laugh  + whoosh(d) tone(f, d, dec, harmonics) sweep(f0, f1, d) noise(d, dec, lo, hi)"""
import json
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
SR = 48000
T = lambda d: np.arange(int(d * SR)) / SR
def bp(x, lo, hi): return sosfilt(butter(2, [lo, hi], btype="band", fs=SR, output="sos"), x)
def tone(f, d, dec, h=(1,)): k = T(d); return sum(a * np.sin(2 * np.pi * f * (i + 1) * k) for i, a in enumerate(h)) * np.exp(-k / dec) * np.minimum(1, k / .003)
def sweep(a, b, d, dec=None): k = T(d); f = a * (b / a) ** (k / d); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-k / (dec or d)) * np.minimum(1, k / .004)
R = np.random.default_rng(4)
def noise(d, dec, lo, hi): return bp(R.standard_normal(int(d * SR)), lo, hi) * np.exp(-T(d) / dec)
def whoosh(d=.3): return bp(R.standard_normal(int(d * SR)), 500, 3500) * np.sin(np.pi * T(d) / d) ** 2 * .8
def mix(*p):
    n = max(int(o * SR) + len(x) for o, x in p); y = np.zeros(n)
    for o, x in p: i = int(o * SR); y[i:i + len(x)] += x
    return y
class Sound:
    kick = sweep(150, 45, .28, .12); snare = noise(.16, .05, 900, 7000) * .7 + tone(190, .16, .04) * .5; hat = noise(.05, .015, 6000, 14000) * .6
    boom = sweep(95, 30, 1.1, .4) + noise(1.1, .25, 40, 500) * 1.5; pop = sweep(300, 900, .09, .05)
    punch = mix((0, noise(.09, .025, 1200, 9000) * 1.3), (.004, sweep(210, 48, .3, .1) * 1.3), (.01, noise(.25, .07, 120, 900) * 1.2))
    bell = tone(1320, 1.1, .4, (1, .6, .4, .3)) * .5; ding = tone(1568, .7, .25) + tone(2093, .7, .25); crash = mix((0, noise(.9, .22, 200, 5000) * 1.2), (0, boom), (.12, noise(.3, .08, 400, 3000)), (.27, noise(.3, .06, 500, 4000) * .7))
    sad = mix((0, tone(392, .3, .2, (1, .5, .3))), (.24, tone(370, .3, .2, (1, .5, .3))), (.48, tone(349, .9, .5, (1, .5, .3))))
    honk = mix((0, bp(np.sign(np.sin(2 * np.pi * 330 * T(.22))), 250, 3000) * np.minimum(1, T(.22) / .01)))
    creak = bp(np.sign(np.sin(2 * np.pi * np.cumsum(70 + 60 * np.sin(2 * np.pi * 3 * T(.6)))/SR)), 500, 3500) * np.sin(np.pi * T(.6) / .6) * .5
    stomp = mix((0, sweep(80, 32, .4, .16) * 1.2), (0, noise(.2, .05, 60, 400) * 1.2)); knock = mix((0, tone(210, .14, .03, (1, .7, .4))), (0, noise(.05, .012, 500, 3000) * .6))
    squeak = sweep(700, 1300, .12, .1) * .5; heart = mix(*[(i * .09, tone(f, .5, .2, (1, .3))) for i, f in enumerate([523, 659, 784, 1047, 1319])])
    sizzle = bp(R.standard_normal(int(2.2 * SR)), 3500, 11000) * (.6 + .4 * np.sin(2 * np.pi * 7 * T(2.2)) ** 2) * np.minimum(1, (2.2 - T(2.2)) / .4)
    laugh = mix(*[(i * .17, bp(2 * ((T(.13) * (118 - 4 * i)) % 1) - 1, 250, 1600) * np.sin(np.pi * T(.13) / .13)) for i in range(9)])
    whoosh = staticmethod(whoosh); tone = staticmethod(tone); sweep = staticmethod(sweep); noise = staticmethod(noise)
    def __init__(s, ep, voice):
        s.W = json.load(open(ep + "/words.json")); s.D = json.load(open(ep + "/voice.json"))["duration"] + .05
        s.v, _ = sf.read(voice); s.n = int(s.D * SR); s.mus = np.zeros(s.n); s.eff = np.zeros(s.n)
    def at(s, line, word, d=0.): return next(t for w, t, l in s.W if l == line and w.lower().startswith(word)) + d
    def put(s, b, x, t, g=1.):
        i = int(max(0, t) * SR)
        if i < s.n: j = min(s.n, i + len(x)); b[i:j] += g * x[: j - i]
    def fx(s, x, t, g=.6): s.put(s.eff, x, t, g)
    def groove(s, spans, bpm=126):
        b = 60 / bpm; bl = [110, 110, 130.8, 98]; ch = [(220, 261.6, 329.6), (220, 261.6, 329.6), (196, 261.6, 329.6), (196, 246.9, 293.7)]
        for a, z in spans:
            k = 0; t = a
            while t < z - .02:
                if k % 8 in (0, 4, 5): s.put(s.mus, s.kick, t, .55)
                if k % 4 == 2:
                    s.put(s.mus, s.snare, t, .3)
                    for c in ch[(k // 8) % 4]: s.put(s.mus, tone(c, .12, .05, (1, .3)), t, .07)
                s.put(s.mus, s.hat, t, .16)
                if k % 8 in (0, 3, 6): s.put(s.mus, tone(bl[(k // 8) % 4] / 2, .24, .13, (1, .5, .25)), t, .34)
                k += 1; t += b / 2
    def write(s, out):
        m = min(s.n, len(s.v)); env = np.convolve(np.abs(s.v), np.ones(4800) / 4800, "same"); duck = np.ones(s.n); duck[:m] = 1 - .5 * np.clip(env[:m] / .06, 0, 1)
        rest = s.mus * .42 * duck + s.eff * .6 * (.55 + .45 * duck); y = rest.copy(); y[:m] += s.v[:m] * 1.05; y = np.tanh(y * 1.05) * .93
        sf.write(out, y, SR); db = lambda x: 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9); print(f"voice {db(s.v):.1f} dB, music+effects {db(rest):.1f} dB (keep it 7-14 dB under the voice), peak {np.abs(y).max():.2f}")
