"""python3 ep08/sound.py VOICE.wav OUT.wav   (run in studio/fomo)"""
import sys; sys.path.insert(0, "tools")
from sound import *
S = Sound("ep08", sys.argv[1]); at = S.at; nth = lambda l, w, k: [t for x, t, q in S.W if q == l and x.lower().strip(".,?!") == w][k]
S.groove([(0, at(0, "fucking")), (at(2, "so"), at(2, "eggs")), (at(4, "now"), at(4, "standing")), (at(5, "leverage"), at(5, "card")), (at(6, "so"), at(6, "safe")), (at(7, "paperhands"), at(7, "count")), (at(8, "larry"), at(8, "people")),
          (nth(10, "it's", 1), at(10, "fucking")), (at(11, "that's"), at(11, "one")), (at(12, "breakeven"), nth(12, "one", 0)), (nth(12, "he", 1), nth(12, "one", 1)), (at(13, "you"), at(13, "pillow")), (at(14, "she"), nth(14, "she", 2)), (at(15, "you"), at(15, "baskets"))])
engine = lambda d, a=55, b=75: bp(np.sign(np.sin(2 * np.pi * np.cumsum(np.linspace(a, b, int(d * SR)) * (1 + .04 * np.sin(2 * np.pi * 23 * T(d)))) / SR)), 50, 700) * np.minimum(1, T(d) / .08) * np.minimum(1, (d - T(d)) / .12)
bigHorn = lambda d: sum(bp(np.sign(np.sin(2 * np.pi * f * T(d))), 150, 1800) for f in (185, 233, 277)) * .4 * np.minimum(1, T(d) / .03) * np.minimum(1, (d - T(d)) / .08)
cash = mix((0, S.tone(1760, .5, .18, (1, .6, .3))), (.07, S.tone(2349, .6, .22, (1, .6, .3))), (0, S.noise(.05, .02, 2000, 8000)))
choir = lambda d, g=1: sum(S.tone(f, d, d, (1, .4, .2)) for f in (523, 659, 784, 1047)) * .22 * g * np.minimum(1, T(d) / .1) * np.minimum(1, (d - T(d)) / .2)
def cluck(f=520, d=.11): return bp(np.sign(np.sin(2 * np.pi * np.cumsum(np.linspace(f, f * 1.5, int(d * SR))) / SR)), 500, 3500) * np.sin(np.pi * T(d) / d)
bawk = mix((0, cluck(480, .08)), (.13, cluck(500, .08)), (.26, cluck(560, .34) * 1.2))
splat = mix((0, S.noise(.5, .12, 150, 2500) * 1.4), (.02, S.boom), (.05, S.sweep(500, 90, .3, .1)), (.16, S.noise(.35, .1, 300, 1800)), (.3, S.noise(.3, .08, 300, 1500) * .7))
crack = mix(*[(o, S.noise(.035, .008, 2500, 12000) * g) for o, g in ((0, 1), (.07, .7), (.11, .9), (.2, .6), (.26, 1), (.34, 1.2))])
rotor = lambda d: S.noise(d, d * 4, 60, 900) * (np.sin(2 * np.pi * 13 * T(d)) * .5 + .5) ** 3 * np.minimum(1, T(d) / .1) * np.minimum(1, (d - T(d)) / .15) * 2
rattle = lambda t, n, g=.16: [S.fx(S.knock, t + i * .09 + .03 * (i % 3), g) for i in range(n)]
# 0-3
S.fx(S.squeak, at(0, "told"), .15); S.fx(whoosh(.25), at(0, "don't"), .5); S.fx(S.knock, at(0, "basket") - .02, .4); S.fx(whoosh(.3), nth(0, "so", 0), .5); rattle(nth(0, "so", 0) + .1, 13, .2); S.fx(S.boom, at(0, "fucking"), .4); S.fx(S.knock, at(0, "baskets"), .5)
S.fx(S.sad, at(1, "you've"), .16); S.fx(S.ding, at(1, "egg"), .25)
S.fx(S.creak, at(2, "buy") - .1, .2); S.fx(S.bell, at(2, "more"), .2); S.fx(cash, at(2, "eggs"), .3); S.fx(S.ding, at(3, "investor") + .1, .25)
# 4
for i in range(4): S.fx(S.pop, at(4, "every") + i * .2, .3)
S.fx(S.stomp, at(4, "name"), .35); S.fx(mix((0, S.sweep(300, 900, .22, .3) * .4), (.2, S.knock), (.23, S.tone(2600, .2, .05))), at(4, "seatbelt") - .2, .7)
S.fx(S.creak, nth(4, "you", 0) + .1, .3); S.fx(S.squeak, at(4, "fridge"), .25); S.fx(S.creak, nth(4, "you", 1) + .1, .3); rattle(at(4, "door"), 4, .25)
S.fx(bp(S.sweep(90, 140, .6, .6) * (1 + np.sin(2 * np.pi * 28 * T(.6))), 60, 900), at(4, "standing"), .45)
# 5-6
S.fx(S.heart, at(5, "leverage"), .14); S.fx(S.crash, nth(5, "he", 0) + .18, .28); S.fx(bigHorn(.4), nth(5, "truck", 1), .22); S.fx(cash, at(5, "card"), .32); S.fx(S.knock, nth(5, "he", 1), .5); S.fx(S.squeak, at(5, "drive"), .3); S.fx(engine(.5), at(5, "drive"), .12)
for i in range(8): S.fx(S.pop, at(6, "so") + .05 + i * .14, .25)
S.fx(engine(.9), at(6, "go"), .22); S.fx(bigHorn(.25), at(6, "truck"), .2); S.fx(whoosh(.2), at(6, "that's"), .5); S.fx(choir(.9), at(6, "diversification"), .4); S.fx(S.ding, at(6, "safe"), .28)
# 7-8
S.fx(engine(4.3, 62, 70), at(7, "paperhands"), .12); rattle(at(7, "paperhands") + .1, 8, .12); S.fx(S.squeak, at(7, "guys"), .2); S.fx(S.boom, at(7, "fucking"), .3); rattle(at(7, "baskets"), 4, .2)
S.fx(S.sweep(70, 150, .7, 1.2), at(8, "there's"), .4); S.fx(S.bell, at(8, "bump"), .3); S.fx(engine(1.7, 75, 150), at(8, "larry"), .22); S.fx(bigHorn(.45), at(8, "people"), .22)
# 9
S.fx(S.boom, at(9, "fuck"), .7); S.fx(whoosh(.35), at(9, "pete's") - .1, .8); S.fx(S.noise(.35, .12, 1500, 8000), at(9, "pete's") + .05, .35)
S.fx(S.crash, nth(9, "the", 1) + .02, .9); S.fx(S.stomp, nth(9, "the", 1) + .02, .9); S.fx(whoosh(.7), nth(9, "truck", 0), .7); S.fx(S.sweep(300, 1400, .7, .9), nth(9, "eggs", 0), .16)
for i in range(7): S.fx(S.pop, nth(9, "eggs", 0) + i * .08, .22)
S.fx(choir(1.95, 1.2), at(9, "for"), .5); S.fx(cash, at(9, "hundred"), .25); S.fx(S.sweep(1500, 220, .45, .6), at(9, "percent") + .03, .22)
# 10
S.fx(splat, at(10, "then") + .06, 1.3)
for i in range(6): S.fx(S.noise(.15, .04, 200, 2500), at(10, "then") + .2 + i * .09, .4)
S.fx(S.sizzle[: int(1.5 * SR)], at(10, "omelette"), .3); S.fx(S.boom, at(10, "four"), .35); S.fx(S.honk, at(10, "lanes"), .12); S.fx(S.honk, at(10, "wide"), .1); S.fx(rotor(.85), at(10, "there's"), .8)
for i in range(3): S.fx(S.knock, at(10, "people") + i * .2, .3)
S.fx(mix((0, S.knock), (.03, S.tone(1900, .4, .15))), at(10, "toast") - .1, .5); S.fx(S.boom, at(10, "fucking"), .3)
# 11-12
S.fx(whoosh(.2), at(11, "that's"), .5); S.fx(S.bell, at(11, "problem"), .22); rattle(at(11, "hundred"), 6, .25); S.fx(S.boom, at(11, "fucking"), .45); S.fx(S.creak, at(11, "truck"), .3)
for i in range(4): S.fx(S.knock, at(12, "breakeven") + i * .17, .3)
S.fx(S.noise(.3, .3, 3000, 9000) * (np.sin(2 * np.pi * 9 * T(.3)) > 0), at(12, "many"), .12); S.fx(S.ding, nth(12, "one", 0), .25); S.fx(S.sad, nth(12, "one", 1) + .05, .2); S.fx(S.tone(220, .6, .2, (1, .4)), at(12, "zero"), .4); S.fx(S.boom, at(12, "zero"), .3)
# 13-16
S.fx(S.heart, at(13, "home"), .15); S.fx(S.pop, at(13, "pillow"), .35); S.fx(crack, at(13, "cracks") - .08, .8); S.fx(S.noise(.2, .05, 1500, 9000), at(13, "it's"), .4); S.fx(bawk, at(13, "chicken") - .05, .32)
S.fx(S.creak, at(14, "looks"), .25); S.fx(S.boom, at(14, "you"), .3); S.fx(cluck(420, .25), nth(14, "she", 1) + .1, .22); S.fx(S.pop, nth(14, "she", 1) + .32, .9); S.fx(cluck(440, .25), nth(14, "she", 2) + .1, .22); S.fx(S.pop, nth(14, "she", 2) + .32, .9); S.fx(S.ding, at(14, "one"), .2)
S.fx(S.squeak, at(15, "need"), .2); rattle(at(15, "baskets"), 4, .2); S.fx(S.stomp, at(16, "fucking"), .6); S.fx(S.ding, at(16, "fucking") + .12, .3); S.fx(bawk, at(16, "investor") + .05, .25)
S.eff *= .8
S.write(sys.argv[2])
