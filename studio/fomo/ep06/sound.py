"""python3 ep06/sound.py VOICE.wav OUT.wav   (run in studio/fomo)"""
import sys; sys.path.insert(0, "tools")
from sound import *
S = Sound("ep06", sys.argv[1]); at = S.at; nth = lambda l, w, k: [t for x, t, q in S.W if q == l and x.lower().strip(".,?!") == w][k]
S.groove([(0, at(0, "fucking")), (at(1, "you"), nth(1, "say", 0)), (at(2, "so"), at(2, "investor")), (at(4, "now"), at(4, "broke")), (nth(4, "so", 0), at(4, "one")), (at(5, "revenge"), at(5, "punch")), (at(6, "leverage"), at(6, "they're")),
          (at(7, "by"), nth(7, "it's", 0)), (at(7, "you're"), at(7, "fucking")), (nth(8, "so", 0), at(8, "that's")), (at(8, "everybody's"), at(8, "and")), (at(11, "everybody"), at(11, "zero")), (nth(11, "pete's", 0), at(11, "he's")),
          (at(13, "so"), at(13, "smash")), (at(14, "holding"), nth(14, "say", 0))])
# the machine: a washing machine drum that turns into a siren
hum = lambda d: S.noise(d, d * 3, 80, 900) * (.55 + .45 * np.sin(2 * np.pi * 9 * T(d)) ** 2)
warp = lambda d=.6, a=200, b=1600: S.sweep(a, b, d, d * 2) * (.5 + .5 * np.sin(2 * np.pi * 17 * T(d)))
zap = mix((0, S.sweep(1800, 220, .28, .14) * .7), (.02, S.pop * .8), (.03, S.noise(.2, .07, 800, 6000) * .5))
boing = S.sweep(180, 620, .4, .2) * (.6 + .4 * np.sin(2 * np.pi * 26 * T(.4)))
hey = lambda d, g=1: sum(bp(np.sign(np.sin(2 * np.pi * np.cumsum(f * (1 + .05 * np.sin(2 * np.pi * v * T(d)))) / SR)), 400, 2400) for f, v in ((190, 5), (233, 6), (262, 4), (311, 7), (349, 5))) * .06 * g * np.sin(np.pi * T(d) / d) ** .4
clicks = lambda t, n, gap=.07, g=.16: [S.fx(S.knock, t + i * gap, g) for i in range(n)]
S.fx(hum(1.1), 0, .4); S.fx(S.ding, at(0, "time"), .2); S.fx(warp(.5), at(0, "machine"), .16); clicks(at(0, "used"), 7); S.fx(S.sweep(300, 1300, .6, 1), at(0, "at"), .18); S.fx(S.boom, at(0, "top"), .6); S.fx(S.sad, at(0, "top") + .1, .14)
S.fx(hum(.7), at(1, "go"), .4); S.fx(warp(.6), at(1, "back"), .22); S.fx(zap, at(1, "to"), .7); S.fx(S.stomp, at(1, "to") + .25, .5); S.fx(S.squeak, nth(1, "say", 1), .2); S.fx(S.boom, at(1, "fuck"), .3); S.fx(S.sad, at(1, "shit") + .05, .14)
clicks(at(2, "both"), 5, .08); S.fx(S.bell, at(2, "buy"), .35); S.fx(S.ding, at(3, "investor") + .1, .2)
S.fx(S.sad, at(4, "broke") - .1, .14); S.fx(warp(.9, 200, 2200), nth(4, "so", 0), .24); S.fx(whoosh(.8), nth(4, "so", 0), .45); S.fx(zap, nth(4, "now", 1), .6); S.fx(zap, at(4, "then"), .6); S.fx(zap, at(4, "eight"), .4); S.fx(S.pop, at(4, "eight") + .1, .5)
for i in range(4): S.fx(S.noise(.09, .04, 700, 3500), at(4, "brought") + i * .17, .35)
S.fx(S.ding, at(4, "sandwich"), .22)
S.fx(S.bell, at(5, "revenge"), .3); S.fx(S.bell, at(5, "revenge") + .18, .25); S.fx(whoosh(.2), at(5, "punch") - .12, .5); S.fx(S.punch, at(5, "punch") + .06, .8); S.fx(S.creak, at(5, "punch") + .2, .25)
S.fx(boing, at(5, "punches") - .02, .6); S.fx(S.punch, at(5, "punches") + .1, 1.0); S.fx(whoosh(.5), at(5, "punches") + .15, .5); S.fx(S.crash, at(5, "punches") + .6, .35)
S.fx(S.heart, at(6, "leverage"), .12); S.fx(S.ding, at(6, "money"), .2); S.fx(S.bell, at(6, "yesterday's"), .22); S.fx(S.heart, at(6, "very"), .16)
S.fx(hey(1.5), at(7, "by"), .35); S.fx(hey(1.0), at(7, "screaming"), .45); clicks(at(7, "one"), 8, .06); S.fx(S.sweep(260, 1200, 1.1, 2), at(7, "price"), .16); S.fx(hey(.9, 1.2), nth(7, "of", 1), .45); S.fx(S.heart, nth(7, "of", 1), .14); S.fx(S.squeak, nth(7, "it's", 0), .2)
S.fx(hey(1.0, 1.2), at(7, "you're"), .4); S.fx(S.stomp, at(7, "market"), .5)
clicks(nth(8, "so", 0), 10, .06, .2); S.fx(S.sweep(400, 1900, 1.0, 2), nth(8, "so", 1), .16); S.fx(S.bell, at(8, "crowded"), .35); S.fx(S.stomp, at(8, "crowded"), .4); S.fx(hey(.8), at(8, "everybody's"), .4)
S.fx(S.noise(1.6, 2.5, 300, 1100) * np.sin(np.pi * T(1.6) / 1.6), at(8, "and"), .4)
for i in range(4): S.fx(S.knock, at(8, "and") + .1 + i * .42, .1)
S.fx(hey(.8), at(9, "paperhands"), .16); S.fx(S.creak, at(9, "stairs"), .3); S.fx(S.squeak, at(9, "guys") - .05, .2); S.fx(whoosh(.35), at(9, "who"), .3)
for i in range(3): S.fx(S.tone(1100, .12, .03), at(10, "nobody") + i * .28, .12)
S.fx(S.boom, at(11, "fuck"), .7); S.fx(hey(1.2, 1.4), at(11, "everybody"), .5); S.fx(S.sweep(1400, 90, .8, 1.4), at(11, "drops") - .1, .28); S.fx(S.crash, at(11, "zero"), .8); S.fx(S.noise(1.0, .5, 1500, 8000), at(11, "one"), .3); S.fx(hey(.8, 1.2), at(11, "fucking"), .35)
S.fx(hum(.6), nth(11, "pete's", 0), .4); S.fx(warp(.5), nth(11, "pete's", 0) + .1, .24)
roar = bp(np.sign(np.sin(2 * np.pi * np.cumsum(75 + 40 * np.sin(np.pi * T(.8) / .8)) / SR)), 80, 1200) * np.sin(np.pi * T(.8) / .8) ** .5
S.fx(roar, at(11, "he's"), .3); S.fx(S.sweep(1900, 300, 1.0, 2), at(11, "he's"), .1); S.fx(S.stomp, at(11, "dinosaurs"), .4)
S.fx(S.tone(110, 1.4, .8, (1, .5)), at(12, "six"), .2); S.fx(S.sad, at(12, "no") + .02, .2); S.fx(hey(.5), at(12, "oh"), .3)
S.fx(warp(1.0, 2200, 200), at(13, "so"), .24); S.fx(whoosh(.9), at(13, "so"), .5); S.fx(hum(.7), at(13, "before"), .3)
for i in range(3): t = at(13, "smash") + .02 + i * .34; S.fx(S.crash, t, .7); S.fx(S.tone(620 - i * 90, .3, .09, (1, .7, .6, .4)), t, .3)
S.fx(S.sizzle[: int(1.2 * SR)], at(13, "it's"), .2); S.fx(boing, at(13, "over"), .2); S.fx(S.heart, at(13, "free"), .25)
S.fx(S.creak, at(14, "turn"), .3); S.fx(S.boom, at(14, "there's"), .35); S.fx(S.squeak, at(14, "pajamas"), .3); S.fx(S.squeak, at(14, "pajamas") + .2, .25); S.fx(S.tone(2300, .4, .15, (1, .5)), at(14, "screwdriver"), .16)
S.fx(S.sizzle[: int(.7 * SR)], nth(14, "say", 1), .14); S.fx(S.ding, at(14, "machine"), .3)
S.fx(hum(.6), at(15, "fucking"), .5); S.fx(S.stomp, at(15, "fucking") + .1, .7); S.fx(S.ding, at(15, "fucking") + .15, .3)
S.eff *= .8
S.write(sys.argv[2])
