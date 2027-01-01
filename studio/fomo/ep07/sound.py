"""python3 ep07/sound.py VOICE.wav OUT.wav   (run in studio/fomo)"""
import sys; sys.path.insert(0, "tools")
from sound import *
S = Sound("ep07", sys.argv[1]); at = S.at; nth = lambda l, w, k: [t for x, t, q in S.W if q == l and x.lower().strip(".,?!") == w][k]
S.groove([(0, at(0, "and")), (at(1, "it"), at(1, "that's")), (at(2, "the"), nth(2, "the", 1)), (at(3, "so"), at(3, "course")), (at(5, "you"), at(5, "picture")), (at(6, "revenge"), at(6, "it")), (at(6, "so"), at(6, "win")), (at(7, "your"), at(7, "in")),
          (at(8, "everybody's"), at(8, "fucking")), (at(9, "there's"), at(9, "your")), (at(9, "financial"), nth(9, "she", 1)), (at(10, "breakeven"), at(10, "he's")), (at(11, "nobody"), at(11, "the")), (at(11, "electrician's"), nth(11, "the", 2)),
          (at(12, "he"), at(12, "billionaire")), (at(14, "you"), at(14, "there's"))])
engine = lambda d, a=70, b=150: bp(np.sign(np.sin(2 * np.pi * np.cumsum(np.linspace(a, b, int(d * SR)) * (1 + .03 * np.sin(2 * np.pi * 31 * T(d)))) / SR)), 60, 900) * np.minimum(1, T(d) / .05) * np.minimum(1, (d - T(d)) / .15)
chirp = mix(*[(i * .085, S.sweep(1900 + 250 * (i % 2), 3100, .07, .05) * .7) for i in range(5)])            # the dolphin
shutter = mix((0, S.noise(.04, .01, 2500, 9000)), (.06, S.noise(.05, .015, 1500, 7000)))
cash = mix((0, S.tone(1760, .5, .18, (1, .6, .3))), (.07, S.tone(2349, .6, .22, (1, .6, .3))), (0, S.noise(.05, .02, 2000, 8000)))
wash = lambda d: S.noise(d, d * 3, 700, 6000) * (.55 + .45 * np.sin(2 * np.pi * 5 * T(d)) ** 2) * np.minimum(1, (d - T(d)) / .2)
choir = lambda d, g=1: sum(S.tone(f, d, d, (1, .4, .2)) for f in (523, 659, 784, 1047)) * .22 * g * np.minimum(1, T(d) / .1) * np.minimum(1, (d - T(d)) / .2)
drill = lambda d: bp(np.sign(np.sin(2 * np.pi * np.cumsum(620 + 60 * np.sin(2 * np.pi * 6 * T(d))) / SR)), 900, 6000) * np.minimum(1, T(d) / .04) * np.minimum(1, (d - T(d)) / .08)
snip = lambda t, n: [S.fx(S.noise(.05, .014, 3000, 11000), t + i * .15, .25) for i in range(n)]
# 0-2
S.fx(engine(.8, 90, 50), 0, .28); S.fx(S.honk, .55, .14); S.fx(whoosh(.3), at(0, "two"), .3); S.fx(cash, at(0, "thousand"), .3); S.fx(S.creak, at(0, "for"), .2); S.fx(choir(1.1), at(0, "secret") - .05, .4); S.fx(S.noise(.12, .05, 1500, 7000), at(0, "and"), .35)
for i in range(4): S.fx(S.knock, at(0, "fucking") + i * .16, .35)
S.fx(S.sad, at(0, "page"), .18)
S.fx(whoosh(.2), at(1, "it"), .3); S.fx(S.knock, at(1, "sell"), .25); S.fx(S.knock, at(1, "course"), .35); S.fx(whoosh(.2), at(1, "that's"), .6); S.fx(chirp, at(1, "dolphin"), .5)
S.fx(S.heart, at(2, "leverage"), .14); S.fx(S.stomp, nth(2, "the", 1) + .25, .8); S.fx(S.squeak, nth(2, "the", 1) + .32, .25); S.fx(cash, at(2, "card"), .3)
# 3-5
S.fx(S.pop, at(3, "sell"), .5); S.fx(S.ding, at(3, "course"), .18); S.fx(S.ding, at(4, "investor") + .1, .22)
S.fx(S.tone(2600, .3, .1, (1, .5)), at(5, "rent"), .2); S.fx(cash, at(5, "hundred"), .28); S.fx(shutter, at(5, "picture"), .9); S.fx(S.sweep(2400, 900, .3, .2), at(5, "picture"), .1)
for i in range(5): S.fx(S.pop, at(5, "used") + i * .31, .16)
S.fx(wash(1.9), at(5, "you're"), .3); S.fx(S.boom, at(5, "fucking"), .35); S.fx(S.honk, at(5, "fucking") + .5, .16)
# 6 Ricky
S.fx(S.punch, at(6, "buys") + .06, .8); S.fx(S.bell, at(6, "buys") + .12, .35); S.fx(S.sizzle[: int(.7 * SR)], at(6, "it"), .25); S.fx(S.sad, at(6, "work"), .14)
S.fx(whoosh(.2), nth(6, "it", 1) - .2, .5); S.fx(S.punch, nth(6, "it", 1) - .02, 1.0); S.fx(S.crash, nth(6, "it", 1), .3); S.fx(cash, nth(6, "it", 1) + .12, .3); S.fx(S.noise(.1, .05, 1500, 7000), at(6, "win"), .35); S.fx(S.ding, at(6, "first"), .2)
# 7 barber, dentist
snip(at(7, "your"), 5); S.fx(S.squeak, at(7, "buys"), .2); S.fx(S.pop, at(7, "now"), .4); S.fx(S.bell, at(7, "course"), .25); snip(at(7, "now") + .3, 4); S.fx(S.ding, at(7, "dentist") + .2, .25)
S.fx(drill(.8), at(7, "he's"), .1); S.fx(whoosh(.3), at(7, "in"), .5); S.fx(S.tone(140, .7, .3, (1, .5, .3)), at(7, "mouth"), .35); S.fx(S.boom, at(7, "fucking"), .3)
# 8 shovels
S.fx(S.stomp, at(8, "that's") + .12, .6); S.fx(S.bell, at(8, "selling"), .25); S.fx(S.noise(1.5, 2.5, 300, 1100) * np.sin(np.pi * T(1.5) / 1.5), at(8, "nobody's"), .45); S.fx(S.tone(3000, .4, .12), at(8, "gold"), .1)
for i in range(6): S.fx(S.tone(820 + 90 * (i % 3), .25, .07, (1, .6, .4)), at(8, "everybody's") + i * .24, .2)
S.fx(S.boom, at(8, "fucking"), .3)
# 9 grandma
S.fx(S.honk, at(9, "line"), .14); S.fx(S.boom, at(9, "grandma's"), .3); S.fx(S.squeak, at(9, "grandma's") + .1, .2); S.fx(S.ding, at(9, "financial"), .25); S.fx(S.heart, at(9, "sweetheart"), .2)
S.fx(whoosh(.2), nth(9, "she", 1) + .3, .7); S.fx(S.punch, nth(9, "she", 1) + .46, 1.0); S.fx(S.bell, nth(9, "she", 1) + .5, .2)
# 10 Brad
S.fx(S.noise(.1, .05, 1500, 7000), at(10, "buys"), .35); S.fx(cash, at(10, "sells"), .25); S.fx(S.tone(220, .4, .15, (1, .4)), at(10, "zero"), .3); S.fx(S.pop, at(10, "you"), .6); S.fx(mix(*[(i * .09, bp(np.sign(np.sin(2 * np.pi * (440 if i % 2 else 392) * T(.08))), 300, 2600)) for i in range(3)]), at(10, "thrilled"), .14)
# 11 nobody works
S.fx(S.boom, at(11, "fuck"), .7)
for i in range(4): S.fx(shutter, at(11, "nobody") + .1 + i * .26, .4)
S.fx(S.noise(.3, .2, 2000, 9000) * (np.sin(2 * np.pi * 23 * T(.3)) > 0), at(11, "lights"), .2); S.fx(S.knock, at(11, "lights") + .26, .8); S.fx(S.sweep(300, 40, .7, .5), at(11, "lights") + .28, .5)
S.fx(S.noise(1.3, 2, 300, 1600) * np.sin(np.pi * T(1.3) / 1.3), at(11, "electrician's"), .35); S.fx(chirp, at(11, "electrician's") + .45, .45); S.fx(S.noise(.5, .15, 600, 5000), at(11, "yacht") + .25, .5)
for i in range(4): S.fx(S.tone(990, .12, .08), nth(11, "the", 2) + .1 + i * .5, .14)
# 12-13 the man with the job
S.fx(S.boom, at(12, "one"), .45); S.fx(S.creak, at(12, "left"), .15); S.fx(S.tone(2600, .3, .1, (1, .5)), at(12, "rents"), .22); S.fx(cash, at(12, "out"), .25); S.fx(choir(1.4, 1.1), at(12, "he's"), .4); S.fx(S.crash, at(12, "billionaire"), .25); S.fx(cash, at(12, "billionaire"), .4)
S.fx(S.squeak, at(13, "sir"), .15); S.fx(S.creak, nth(13, "looks", 0), .22); S.fx(S.creak, nth(13, "looks", 1), .22); S.fx(S.sweep(60, 120, .9, 1.5), at(13, "leans"), .35); S.fx(S.boom, at(13, "two"), .3); S.fx(cash, at(13, "dollars") + .2, .35)
# 14-15
S.fx(whoosh(.25), at(14, "you"), .5); S.fx(S.noise(.1, .05, 1500, 7000), at(14, "get"), .35); S.fx(S.boom, at(14, "fucking"), .4); S.fx(chirp, at(14, "dolphin"), .6); S.fx(S.stomp, at(15, "fucking"), .6); S.fx(S.ding, at(15, "fucking") + .15, .3); S.fx(engine(.6, 60, 150), at(15, "fucking"), .25)
S.eff *= .8
S.write(sys.argv[2])
