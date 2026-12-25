"""python3 ep03/sound.py VOICE.wav OUT.wav   (run in studio/fomo)"""
import sys; sys.path.insert(0, "tools")
from sound import *
S = Sound("ep03", sys.argv[1]); at = S.at; nth = lambda l, w, k: [t for x, t, q in S.W if q == l and x.lower().startswith(w)][k]
S.groove([(0, at(0, "punch") + .1), (at(0, "every"), at(1, "his")), (at(2, "first"), at(2, "down")), (at(3, "then"), at(4, "he")), (at(5, "so"), at(6, "investor")), (at(7, "no"), at(8, "down")), (at(9, "you"), at(10, "he's")),
          (at(14, "he"), at(15, "he")), (at(16, "so"), at(16, "steve")), (at(17, "he"), at(18, "they")), (at(21, "steve's"), at(22, "same")), (at(23, "but"), at(24, "fucking"))])
S.fx(S.whoosh(.25), at(0, "punch"), .5); S.fx(S.punch, at(0, "face") - .02, 1.1); S.fx(S.sad, at(0, "lose"), .16)
S.fx(S.bell, at(1, "that's"), .5); S.fx(S.ding, at(1, "steve") + .05, .16)
S.fx(S.sweep(500, 160, .4), at(2, "down"), .22); S.fx(S.boom, at(2, "boom"), .8); S.fx(S.whoosh(.2), at(2, "punches") - .1, .5); S.fx(S.punch, at(2, "punches", .1), 1.2); S.fx(S.whoosh(.5), at(2, "punches", .2), .6); S.fx(S.stomp, at(2, "fucking", .18), .7)
S.fx(S.heart, at(3, "goes"), .1)
for q in ("lock", "steve", "garage"): S.fx(S.knock, at(5, q) + .05, .5)
S.fx(S.creak, at(5, "steve"), .3); S.fx(S.ding, at(6, "investor") + .1, .16)
for l in (7, 8, 9): S.fx(S.sweep(500, 160, .4), at(l, "down"), .2); S.fx(S.stomp, at(l, "down"), .25 + .15 * (l - 7))
for i in range(4): S.fx(S.stomp, at(10, "he's") + i * .24, .22); S.fx(S.squeak, at(10, "he's") + .1 + i * .24, .2)
for i in range(3): S.fx(S.knock, at(11, "your") + .02 + i * .16, .7)
S.fx(S.boom, at(11, "own"), .7); S.fx(S.pop, at(7, "revenge"), .4); S.fx(S.ding, at(8, "credit"), .14); S.fx(S.noise(.35, .09, 2500, 11000), at(11, "jumps"), .9); S.fx(S.sweep(900, 300, .7, .6), at(11, "jumps") + .1, .14); S.fx(S.sad, at(14, "breakeven") + .1, .12); S.fx(S.stomp, at(12, "their") + .12, .8); S.fx(S.stomp, at(12, "their") + .6, .8); S.fx(S.creak, at(12, "takes"), .5); S.fx(S.crash, at(12, "fucking", .08), .8); S.fx(S.boom, at(13, "margin"), .9)
for i in range(13): S.fx(S.stomp, at(14, "he") + i * .27, .36)
S.fx(S.whoosh(.3), nth(14, "he", 2) + .15, .5); S.fx(S.pop, nth(14, "he", 2) + .36, .5)
S.fx(S.laugh, at(15, "laughs"), .5); S.fx(S.laugh, at(15, "really") + .2, .4); S.fx(S.laugh, at(15, "time") - .1, .5)
for i in range(6): S.fx(S.knock, at(16, "so") + .08 + i * .17, .16)
for q in ("cracks", "knuckles"): [S.fx(S.noise(.04, .008, 1500, 8000), at(17, q) + i * .05, .8) for i in range(4)]
S.fx(S.stomp, at(17, "right"), .4); S.fx(S.heart, at(18, "they"), .24); S.fx(S.noise(.12, .03, 2000, 9000), at(19, "they"), .6)
S.fx(S.whoosh(.2), at(20, "boom") - .08, .7); S.fx(S.punch, at(20, "boom", .08), 1.3); S.fx(S.boom, at(20, "boom", .08), .9)
S.fx(S.sizzle, at(21, "steve's"), .12); S.fx(S.sizzle, at(22, "tomorrow"), .08)
for i in range(4): S.fx(S.squeak, at(23, "but") + .2 + i * .28, .2)
S.fx(S.ding, at(24, "fucking") + .2, .18)
S.write(sys.argv[2])
