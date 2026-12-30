"""python3 ep05/sound.py VOICE.wav OUT.wav   (run in studio/fomo)"""
import sys; sys.path.insert(0, "tools")
from sound import *
S = Sound("ep05", sys.argv[1]); at = S.at; nth = lambda l, w, k: [t for x, t, q in S.W if q == l and x.lower().strip(".,?!") == w][k]
S.groove([(0, at(0, "forty")), (at(1, "so"), at(2, "investor")), (at(3, "monday"), at(3, "wednesday")), (at(4, "leverage"), at(4, "on")), (at(5, "paperhands"), at(5, "leaves")), (at(6, "now"), at(6, "holding")),
          (at(6, "he's"), at(7, "you're")), (at(8, "that's"), at(9, "wait")), (at(9, "they"), at(9, "all")), (at(10, "they"), at(10, "you")), (at(11, "the"), at(11, "did")), (nth(11, "the", 3), at(11, "not")),
          (at(12, "brad's"), at(12, "what")), (at(13, "but"), at(13, "you")), (at(15, "and"), at(15, "throws"))])
plop = mix((0, S.sweep(420, 90, .16, .08)), (.02, S.noise(.18, .06, 150, 1400) * .9)); strain = S.creak
fart = bp(np.sign(np.sin(2 * np.pi * np.cumsum(82 + 26 * np.sin(2 * np.pi * 9 * T(.42)) - 60 * T(.42)) / SR)), 90, 900) * np.sin(np.pi * T(.42) / .42) ** .6
bark = mix((0, S.sweep(620, 260, .11, .07)), (0, S.noise(.1, .04, 500, 3000) * .6))
engine = lambda d: S.noise(d, d * 3, 120, 1400) * np.linspace(.3, 1, int(d * SR)) + .25 * S.sweep(160, 420, d, d * 2)
beans = lambda t, n=9: [S.fx(S.knock, t + i * .07, .14) for i in range(n)]
S.fx(strain, at(0, "dog"), .3); S.fx(fart, at(0, "shits"), .45); S.fx(plop, at(0, "lands") + .12, .8); S.fx(S.sweep(300, 1300, .7, 1), at(0, "goes"), .2); S.fx(S.ding, at(0, "forty"), .3); S.fx(bark, at(0, "percent"), .4)
beans(at(1, "feed")); S.fx(S.ding, at(2, "investor") + .1, .16)
S.fx(fart, nth(3, "shits", 0), .4); S.fx(plop, nth(3, "on", 0) + .24, .8); S.fx(engine(.8), nth(3, "up", 0) - .05, .4); S.fx(S.ding, at(3, "thirty"), .25)
S.fx(fart, nth(3, "shits", 1) - .1, .4); S.fx(plop, nth(3, "on", 1) + .22, .8); S.fx(S.ding, at(3, "fifty"), .3); S.fx(S.heart, nth(3, "up", 1), .16)
S.fx(strain, at(3, "wednesday"), .4); S.fx(strain, at(3, "constipated") - .1, .45); S.fx(S.tone(880, 1.5, 3), at(3, "whole"), .07); S.fx(S.sad, at(3, "flat") - .1, .16)
S.fx(S.noise(.3, .12, 1500, 9000), at(4, "larry"), .35); S.fx(S.ding, at(4, "larry"), .16); S.fx(S.bell, at(4, "credit"), .35)
for i in range(3): S.fx(S.noise(.08, .03, 1500, 7000), at(5, "sniff") + i * .09, .4)
for i in range(7): S.fx(S.knock, at(5, "sells") + i * .08, .16)
S.fx(S.stomp, at(5, "everything"), .4); S.fx(whoosh(.5), at(5, "leaves") + .2, .5); S.fx(S.stomp, at(5, "dog") + .1, .5); S.fx(S.creak, at(5, "door") + .1, .3)
S.fx(S.squeak, at(6, "holding"), .3); S.fx(S.sweep(300, 900, .6, 1), at(6, "breath") - .2, .14); S.fx(strain, at(6, "squats") - .1, .4); S.fx(S.boom, at(6, "buying"), .6); S.fx(S.bell, at(6, "buying"), .35); S.fx(S.bell, at(6, "buying") + .2, .3)
S.fx(S.stomp, at(7, "office"), .4); S.fx(S.pop, at(7, "tie"), .5)
for i in range(9): S.fx(S.knock, at(7, "he's") + i * .09, .14)
S.fx(S.stomp, at(7, "you're"), .4); S.fx(S.sad, nth(7, "secretary", 1), .14)
for i in range(3): S.fx(plop, at(8, "that's") + .1 + i * .28, .6)
S.fx(S.ding, at(8, "strategy"), .25)
S.fx(S.boom, at(9, "fuck"), .7); S.fx(S.crash, at(9, "kick"), .9); S.fx(S.stomp, at(9, "kick") + .26, .7); S.fx(bark, at(9, "dog"), .3)
for w in ("all", "four", "fucking", "legs"): S.fx(S.tone(2400, .12, .03, (1, .6, .4)), at(9, w), .3); S.fx(S.knock, at(9, w), .3)
S.fx(S.stomp, at(10, "insider"), .5); S.fx(S.noise(.35, .2, 3000, 9000), at(10, "that's"), .3)
S.fx(S.squeak, at(10, "house"), .2); S.fx(S.sad, at(10, "day") - .1, .12)
for i in range(7): S.fx(S.noise(.07, .04, 2500, 8000), at(10, "write") + i * .09, .3)
S.fx(S.knock, at(11, "judge"), .5); S.fx(S.knock, at(11, "judge") + .16, .5); S.fx(S.squeak, at(11, "tilts"), .4); S.fx(S.boom, at(11, "fucking"), .5)
for i in range(8): S.fx(S.noise(.1, .04, 800, 5000), at(11, "fucking") + i * .1, .35)
S.fx(S.stomp, at(11, "guilty") + .04, .8); S.fx(S.knock, at(11, "guilty") + .04, .7)
S.fx(S.sad, at(12, "zero"), .14); S.fx(S.stomp, at(12, "beans"), .5); S.fx(S.ding, at(12, "beans") + .05, .25)
S.fx(whoosh(.35), at(13, "done"), .45); S.fx(S.heart, at(13, "farm"), .18); S.fx(S.sweep(170, 120, .7, .6) + 0, at(13, "farm") + .1, .25); S.fx(S.pop, at(13, "you"), .6)
S.fx(S.sad, at(14, "dog"), .14); S.fx(S.stomp, at(14, "tips"), .35); S.fx(S.stomp, at(14, "money"), .5); S.fx(S.creak, at(14, "cat") - .2, .35)
S.fx(S.boom, nth(15, "looks", 1), .3); S.fx(mix((0, S.sweep(260, 90, .5, .4)), (0, S.noise(.9, .4, 200, 1800) * 1.2)), at(15, "throws"), .7); S.fx(plop, at(15, "up") + .05, .7); S.fx(plop, at(15, "whole"), .5); S.fx(S.sad, at(15, "portfolio"), .16)
beans(at(16, "fucking"), 6); S.fx(S.stomp, at(16, "fucking") + .1, .7); S.fx(S.ding, at(16, "fucking") + .15, .3)
S.write(sys.argv[2])
