# NOBODY BELIEVED ME: series bible and daily production runbook

A daily animated series (9:16) posted to Instagram @redinkepisodes by the bot in this repo.
**YouTube is OFF (Simon, 2026-12-30): Buffer's free plan no longer publishes to YouTube, so scripts/series.py skips it** (turn it back on only if Simon asks: repo variable SERIES_YOUTUBE=1). The owner (Simon) asked for: a realistic, constantly interesting story about a
day trader nobody believed in, what he tried and learned (RSI, VWAP, ICT, indicators, risk, psychology,
books, a mentor), new episode every day, every episode UNDER 3 MINUTES, everything correct and legal.

## Hard rules (never break)
1. **Length: the final MP4 must be <= 179 s** including the 4 s end card (YouTube Shorts refuses > 3:00).
   About 36-42 voice lines, 380-420 words (HARD maximum 420: Ep 23 had 448 and was too dense). `make_score.py` and `cover.py` warn if it is over: cut lines.
2. **Fiction, honest about risk.** Leo is a fictional character. No promises of profit, payouts or being
   funded; no "anyone can do it"; no fake screenshots presented as real. Losses, failed challenges and
   slow progress are normal in the story. Wins are modest and earned with risk management.
   The end card always says "Fictional story. Not financial advice. Trading involves substantial risk of loss."
3. **No prop-firm brand inside the story.** The story says "a prop firm" / "the challenge". The only brand
   mention is the end card + caption: "TOPSTEP CODE SIIMKE · 50% off your first purchase · referral code"
   (lib.js `endCard` already draws it). Caption must say it's a referral code and that he may get a reward.
   **Simon (2026-12-23): SIIMKE gives 50% off the first purchase, the offer is ongoing.** Use "50% off your first purchase" in the
   caption and end card until Simon says it ended (then go back to the standard referral discount, 15% per topstep.com/trader-referral-discount-code-disclaimer).
4. Strategies are explained correctly and neutrally (what the tool is, where it helps, where it fails).
   Never claim a strategy "works" or has a win rate as fact; Leo's numbers are his paper/journal results.
   Real books may be named (Trading in the Zone, Market Wizards, Reminiscences of a Stock Operator,
   The Disciplined Trader) but never quoted at length. Do not mock real people; "ICT" as a set of concepts is fine.
5. Every episode ends on a hook (an open question) so people come back. Exception: Ep 30 (season finale) ends with a conclusion.

## Cast (lib.js CAST)
- **Leo** (22): narrator, warehouse night shift ($14/h), lives with his mom, curly hair, blue hoodie at home,
  orange CREW tee at work. Failed 4 accounts in 11 days (Ep 1). Honest, self-ironic.
- **Okafor** (60): forklift driver, quiet, white beard, glasses. Ex Chicago floor trader who lost $2 million
  in one afternoon in 1998. Teaches with questions, not lectures. Has his own secret (see arc).
- **Mom**: tired, worried, says little. Her trust is the emotional payoff of the series.
- **Marco**: Leo's best friend, mocks trading ("casino with charts"), later wants in.
- **Dave**: coworker, cynical (his brother lost his house).
- Places in lib.js: kitchen at night (rain, clock), warehouse, street/bar, hall, phone, trading `screen`,
  notebook, book, newspaper. Add new places/props to lib.js when an episode needs them (keep them reusable).

## Arc (update EPISODES.md after each episode; follow this unless a better twist fits)
1. Four Accounts in Eleven Days (done)
2. The Two Million Dollar Afternoon: Okafor's 1998 story (no stop, averaging down, pride). Why he cares. Leo writes his first rules: 1 stop always, max 2 trades/day, max daily loss.
3. Paper Days: 30-day paper journal; boredom; on day 6 he breaks a rule (revenge trade) and writes it down honestly. Okafor respects the honesty.
4. VWAP: what VWAP is (volume-weighted average price, the "fair price" of the day), trend days vs range days, pullbacks to VWAP, where it fails (chop).
5. Expectancy: win rate vs risk:reward; 40% wins can be profitable, 70% wins can lose; coin-flip demo on screen.
6. Marco's Bet: Marco bets $100 Leo quits within a month; Mom finds the notebook.
7. ICT, Plainly: liquidity = where stop orders sit; one simple model instead of 40 terms; why jargon made him lose before.
8. Day 30: paper results (modest, positive in R, many losing days). Okafor: "Now real money. Smallest size."
9. Micros: first live trades with micro contracts; fear and hesitation change everything.
10. The Day He Stopped: a terrible morning, he hits his own daily loss limit and STOPS for the first time. Small victory.
11. Challenge Number Five: bought with saved money, not rent. Rules: risk small, max 2 trades.
12. Trailing Drawdown: how drawdown rules really work; a close call.
13. News Day: CPI release, he sits out; "no trade is also a position".
14. Okafor Doesn't Show Up: Okafor misses work; Leo finds out why (health); role reversal, Leo reads to him from the notebook.
15. Passed: after weeks, not days. Quiet, not a party.
16. Funded Isn't Rich: rules, consistency, temptation to size up; he almost does.
17. First Payout: modest (around a week of warehouse pay); groceries for mom; she finally asks about his day.
18. Marco Wants In: Leo makes him start with a notebook, not a challenge.
19. One Trade Proves Nothing: Marco's +$1,900 no-stop paper trade, then -$2,800; luck vs skill, sample size (done).

### Season 1 finale arc (Ep 20-30). The season ENDS with Ep 30.
Simon's decision (2026-12-21): finish the story properly with a real conclusion, then start something new.
Keep the facts from EPISODES.md consistent (Leo funded, 3 micros $60/stop, max-loss line, rules 1-14, Marco on paper).
20. The Man in the Suit: Ray Delaney (fictional), Okafor's old pit rival, now runs a small fund. What "you owe me for '98" means: on the $2M afternoon Ray took the other side of Okafor's trades, and later lent him money for the margin call; Okafor paid it back for years. Lesson: every trade has someone on the other side (who sells when you buy, and why). Hook: Ray notices Leo's notebook.
21. Ray's Offer: Ray offers to let Leo trade fund money "ten times your size, today". Lesson: size vs room vs experience; whose risk, whose rules; a fast offer is a question to slow down. Okafor stays silent, lets Leo decide. Leo says "not yet". Hook: Ray: "Then show me your opening range, kid."
22. The Opening Range: tool episode. Opening range = high/low of the first N minutes (e.g. 15); breakout above/below, where it helps (trend days), where it fails (fakeouts, range days; ties to rule 5). Leo tests it on paper only (new tool = paper first, his own rule fifteen). Neutral, no win-rate claims.
23. Crash Day: a fictional fast sell-off (no real date/event named as fact). Spreads widen, fills slip, screens full of panic. Leo's checklist + daily limit keep him small; one stop, then done. Marco's paper account shows him what "no stop" would mean on a day like this. Ray's fund gets hit hard. Hook: two days later Leo's own account is closer to the line than ever.
24. Blown: Leo loses the funded account. Not a blow-up from breaking rules: a run of grade-A losers plus the trailing line after the payout (honest: good process can still fail; that's the job). Grief, quiet. Mom: "Did you break your rules?" "No." "Then you didn't lose yourself."
25. Rebuild: back to the journal. Separate what he controlled from what he didn't. Tool: moving averages done right (a trend filter / context, not a signal; lag; where they fail). Back to 1 micro on his own small account, slow.
26. The Shift Lead: the warehouse offers Leo shift lead (more pay, days). Ray says quit and trade. Okafor: trading income is not a salary; keep the job until the journal says otherwise for a long time. Leo takes the promotion and keeps trading small.
27. What Really Happened in '98: Ray tells the part Okafor never told: why Okafor went big that afternoon (pride, trying to beat Ray). Okafor and Ray make peace; the real debt was a promise Okafor made Ray: "teach someone not to do what I did." Leo realizes he's the payment.
28. Marco's Day 30: Marco finishes his 30 paper days: honest journal, about break-even, many broken rules early, almost none late. He decides himself to wait for risk capital before any challenge. Dave asks Leo for a notebook.
29. Okafor's Last Lesson: Okafor retires (heart, doctor's orders). Last break-room talk; he gives Leo his old pit badge and one last question instead of an answer. Mom invites Okafor to dinner.
30. FINALE "Somebody Believed Me": months later. Leo: shift lead, still trading 1-3 micros, a new challenge bought with risk capital, progress slow and real; the honest full ledger shown (not rich, still here). Mom, Marco, Dave, Okafor, each with one closing beat. In the break room a new kid with "four accounts in eleven days" asks Leo for help; Leo hands him a notebook and asks a question. Last line closes the series ("Nobody believed me. Then one person did. That was enough."). The end card says "THE END" (no open hook needed in Ep 30; it is the conclusion).

### After Ep 30
**Simon (2026-12-31): the series ENDS with Ep 30; only FOMO FREDDY ("Investor" and his funny investments, `../fomo/`) goes on.** Bring it to a calm, complete end: Ep 29 and Ep 30 as planned,
no new threads, no teaser for a new season. Do NOT make Ep 31 and do not start season 2. After Ep 30 (and its clip) is scheduled, turn off the scheduled task
"Nobody Believed Me – dnevna epizoda" and tell Simon (in Slovenian) that the series is finished.
Ep 30 end card: "THE END" instead of "END OF SEASON 1"; caption line: "The end. Thank you for watching."

## Story style (what makes it addictive)
- Cold open in the first 2 seconds: a number, a shock, a question (e.g. "-$2,000,000." / "Day six. I broke rule two."),
  shown as BIG on-screen text from frame 1 (no title card covers it any more; tools/cover.py only adds a small top banner).
- **Every episode must work for someone who never saw the series** (most Instagram viewers are new): within the first ~8 s,
  one short line says who Leo is or what's at stake (vary it: "I blew four prop accounts in eleven days. A sixty-year-old
  forklift driver is teaching me why." / "I'm Leo. Night shift, a notebook, and one rule I keep breaking."). Name people with a role
  the first time ("Okafor, the old forklift driver", "Marco, my best friend").
- One clear lesson per episode, shown on screen (chart, notebook, numbers), never a lecture.
- Every 10-15 s something changes: a stamp, a counter, a chart moving, a cut to another place.
- **People first (Simon, 2026-12-25):** a character (Leo, Okafor, Mom, Marco...) is on screen at least every ~10 s; never more than
  2 chart/number/text-only shots in a row (Ep 23 had a minute of dark charts: do not repeat). Put the chart on Leo's laptop, or cut to a face reacting.
- **Few numbers:** at most 3 numbers the viewer must remember per episode; the rest stays on screen or is cut.
- **Living charts:** price moves in jerks: bounces, pauses, wicks, candles of different sizes. Never a smooth diagonal line, also in a crash
  (the old OR_CRASH and SLIP data are too smooth: give new data real bounces).
- Dialogue lines are short; Okafor speaks in questions; Leo narrates in first person, past tense.
- End with an open question / reveal that the next episode answers. The last line is the cliffhanger, the last shot holds it
  (stamp/zoom), and the end card repeats it as a teaser: `run(SEQ, N, { next: "<the question, max ~60 characters>" })`
  (draws "NEXT · EP. N+1 · TOMORROW" + the question above the referral box).

## Daily production runbook (for the scheduled Claude run)
Work in a clone of this repo (`studio/trading`). N = next episode number = last row of EPISODES.md + 1. If N > 30, STOP: season 1 is finished (see "After Ep 30"); make nothing and report to Simon.
1. **Write** `episodes/epNN/lines.txt`: 36-42 lines, max 420 words (count them before the voice step), English, with mood tags at the start of a line where
   the mood changes: `[dark] [lofi] [tense] [warm] [epic] [silence]`, optional `[hold]` and
   `[hit:boom@0.5]` (boom|thud|ting|heart|riser, seconds into the shot). Tags are not spoken.
   Also choose a title (3-5 words).
2. **Voice (Speko).** `audio_synthesize` with body: voice "Charon", model "gemini-3.8-flash-lite-tts",
   intent {language:"en-US"}, constraints {allowedProviders:{tts:["google-tts"]}}, instructions:
   "A young man in his early twenties telling his own true story late at night: honest, intimate, a little
   tired and self-ironic, never theatrical. Brisk conversational pace like a viral storytime video, short
   pauses only at ellipses and between paragraphs. When quoting other people, shift the tone slightly."
   Send the lines WITHOUT tags, separated by blank lines, in 2 calls of ~22 lines (the result saves a wav
   under /tmp/claude-tool-results/...). Then `audio_transcribe` the returned URL with word_timestamps,
   compute one cut per line boundary (midpoint between last word of a line and first word of the next) and run
   `python3 tools/cutvo.py BLOB.wav CUTS episodes/epNN/vo OFFSET 1.05` (OFFSET 0 for call 1, 22 for call 2).
   Check: number of wavs == number of lines.
   **Subtitle sync (since 2026-12-21):** right after each cutvo call, run `python3 tools/wordtimes.py TRANSCRIPT.json BLOB.wav CUTS episodes/epNN OFFSET 1.05`
   with the SAME blob, cuts and offset (TRANSCRIPT.json = the saved audio_transcribe result with word timestamps). It writes
   `episodes/epNN/vo/words.json`; make_score then pops every subtitle word when it is actually spoken and splits captions into
   short phrases (2-7 words). Without it, make_score falls back to an audio-energy estimate (OK, less exact).
3. **Picture.** Write `episodes/epNN/film.js` like `episodes/ep01/film_reference.js` but using `globalThis.NBM`
   (see lib.js): one `add(draw, {in, cam})` per line IN ORDER, then `run(SEQ, N, { next: "<cliffhanger question>" })`. Reuse places/charts/overlays;
   add new reusable helpers to lib.js if needed. Faces/text must stay inside the safe area (y 220-1500).
4. **Check stills:** `bash tools/build.sh N stills` takes 2 frames of EVERY shot and writes readable sheets to /tmp/nbm-epNN/out/sheets/.
   - Fix every `TEXT OFF FRAME` line it prints for a label, stamp, quote or number (half-cut background text such as "CREW" or a chart header is OK).
   - Then LOOK at EVERY sheet at full size, not a smaller collage. The tool can't see overlaps: check for a bubble/label/stamp covering a face, a prop
     or other text (Ep 23: bubble over the TV, label over "SPREAD"), and count people (see "People first"). Fix and repeat until clean; never
     render with a known flaw. `label`, `stamp`, `quote` and `chat` now shrink/wrap long text by themselves, so quote the real words.
5. **Render:** `TITLE="<title>" bash tools/build.sh N` (about 20 min; run it in the background and poll).
   It writes `series/trading/epNN.mp4` (with title card) and prints the length: must be <= 179 s.
6. **Queue + post:** append to `series/queue.json`:
   `{"file":"series/trading/epNN.mp4","title":"NOBODY BELIEVED ME Ep. N – <Title>","hook":..., "question":...,
   "caption":CAPTION,"description":CAPTION}` where CAPTION =
   "<hook>\n\nNOBODY BELIEVED ME – Episode N\n<question> 👇\nFollow for Episode N+1.\n<send line>\n\nWant to try a challenge yourself? My Topstep referral code SIIMKE gives 50% off your first purchase (current offer; terms can change, check at checkout). I may receive a reward if you use it.\n\nFictional story. Not financial advice. Trading involves substantial risk of loss.\n.\n.\n#daytrading #tradingpsychology #futures #storytime #animation"
   Ep 30 only: in CAPTION replace "<question> 👇\nFollow for Episode N+1." with "The end. Thank you for watching."
   Commit (episode folder, lib.js changes, video, queue, EPISODES.md row) and push, then post it right away:
   `gh api -X POST repos/Siimon7/selfcqree-bot/actions/workflows/series.yml/dispatches -f ref=main -f 'inputs[index]=<queue index>'`
   and check the run log says "Instagram redinkepisodes: ...". (No YouTube line any more: YouTube is off, see the top.)
7. **Log** a row in EPISODES.md: number, title, date, 2-line summary, the hook for next episode.
   <send line> = one line that makes people share it (sends count a lot for reach to non-followers), specific to the episode,
   e.g. "Send this to the friend who trades without a stop." / "Send this to someone who thinks one good trade means skill."
   Hashtags: MAX 5 (Instagram's limit since Dec 2025); keep the five in the template.
6b. **Daily clip (Instagram only, since 2026-12-22; do this BEFORE the commit in step 6):** pick 25-50 s of consecutive lines that work ALONE (a clear moment, one
   lesson, ends on tension; the first line must hook a stranger) and cut it:
   `python3 tools/clip.py episodes/epNN FIRST LAST ../../series/trading/epNN.mp4 ../../series/trading/epNNclip.mp4 "EP. N"`
   (FIRST/LAST = 0-based line numbers; it adds a small banner and a 3 s "FULL EPISODE ON MY PROFILE" card). Append it to
   queue.json RIGHT AFTER the episode entry: `{"file":"series/trading/epNNclip.mp4","title":"NOBODY BELIEVED ME Ep. N – <Title> (clip)",
   "only":"instagram","caption":CLIPCAPTION,"description":CLIPCAPTION}` with CLIPCAPTION = "<one-line hook for strangers>\n\n
   Full Episode N is on my profile 👆 New episode every day.\n<send line>\n\nFictional story. Not financial advice. Trading involves
   substantial risk of loss.\n.\n.\n#daytrading #tradingpsychology #futures #storytime #animation". Commit the queue entry with the episode (the clip mp4 itself: see next paragraph).
   **Clip file goes to GitHub Releases, not into git (approved by Simon 2026-12-25; TEST with the Ep 24 clip, clips only for now).** Main's history
   is ~1 GB and grows with every committed video. Run `bash tools/media.sh ../../series/trading/epNNclip.mp4` (1-3 min); it ends with `URL <address>`.
   Put that address in the clip's queue entry as `"url":"<address>"` (keep `"file"` too) and do NOT `git add` the clip mp4. The EPISODE video is still
   committed as before. If media.sh fails: leave `url` out, commit the clip mp4 as before and tell Simon what failed.
   In the Ep 25 run, look at the `STANJE` lines at the top of the series.yml log: Ep 24 clip `sent` = the test passed, tell Simon and ask whether episodes
   should move to Releases too; `error` or anything else = tell Simon, stop using media.sh and commit clips again.
   Never delete an asset from the release `videos` before its post is `sent` (Buffer may fetch it at posting time).
   Give the clip entry an exact time: `"due":"<today>T18:07:00Z"` (UTC). First dispatch the episode's index and wait until that run is completed,
   THEN dispatch the clip's index: Buffer gets it right away and posts it at `due` (GitHub's own evening schedule ran 3-6 hours late).
   If it is already past `due`, use a time at least 4 hours after the episode. Check the log line "Instagram redinkepisodes: ... (clip) ob <due>".
   The evening scheduled run stays as a backup: it skips what is already posted.
   **YouTube refused?** (only if SERIES_YOUTUBE=1 again) The run turns red, state.json gets `youtube_failed`, and the next run (or a new dispatch of the same index) retries it,
   3 attempts in total, without posting Instagram again. `youtube_unknown` = no clear answer from Buffer: not retried (could double-post), tell Simon to check Buffer.
   **Were the last posts really published?** Every series.yml run prints `STANJE <channel> <title>: <status> <link>` for the last 5 entries. Anything
   older than an hour that is not `sent` goes into the summary for Simon.
8. Housekeeping: delete `series/trading/epNN.mp4` and `epNNclip.mp4` files older than 7 days (Buffer already has them).

## Season 2 production (new look) — CANCELLED (Simon, 2026-12-31: the series ends with Ep 30); kept only as a toolkit
Simon (2026-12-21): there will be a season 2, with better illustration and animation. The toolkit is built and tested
(`s2/`), the season-2 story (premise, arc, new lead or not) is NOT decided yet: do not start season 2 until it is written here.
Season 1 keeps using `lib.js` + `tools/build.sh` unchanged until Ep 30.

**Files:** `s2/lib2.js` (globalThis.NBM2, loads after lib.js, every season-1 helper still works), `s2/mouth.py` (lip-sync
envelope from the vo wavs), `s2/ambience.py` (location sound), `s2/build2.sh` (build), tests in `s2/test`, `s2/test2`, `s2/test3`
(read `s2/test2/film.js` first: it is the reference for a season-2 film.js).
**Episode folder:** `s2/episodes/epNN/` (lines.txt, vo/, film.js). Log in `EPISODES_S2.md`. Video: `series/trading/s2epNN.mp4`.
**Runbook differences vs season 1** (all other steps, rules, voice, length <= 179 s, caption, queue, posting stay the same):
1. lines.txt: also tag the location sound where it changes: `[amb:warehouse] [amb:kitchen] [amb:street] [amb:hall] [amb:screen] [amb:none]`.
2. film.js: every shot is `SEQ.push({ draw, cam, parallax: true, in })` and the draw calls ONE place function with the shot state:
   `breakRoom(ctx, t, s, o)` (warehouse), `kitchen2(ctx, t, s, { home: 'leo'|'marco', day, clock, lap, mug, props })`,
   `street2(ctx, t, s, o)`, `hall2(ctx, t, s, o)`, `monitor(ctx, t, s, (c) => anySeason1Screen(c, t, {...}), { glowCol })`.
   People go in `o.who: [{ who, x, y, s, face, mood, gesture, look, lookY, talk, pose, walk }]`; `talk: true` lip-syncs that character
   to the voice right now (use it for quoted lines, switch by s.dt). Props that must move with the camera go in `o.extra`/`o.props` (c) => ...
   Camera: `moveCam(frame(x, y, zoom), frame(x2, y2, zoom2))` (frame = the world point at screen centre). Close-ups: zoom 1.6-2.1 on a face,
   over-the-shoulder with `blurChars: { name: px }` and a big near character (`depth: 1.15-1.2`); rack focus by animating blurChars.
   Plain full-screen graphics (bigText, rules, journal, ledger, plBars...) still work as in season 1 (no parallax flag needed for those shots).
   Acting: `talk: true` on the speaker (lip-sync + nods/brow lifts on stressed words), `listen: true` on the listener (looks, nods a beat later),
   `since: s.t0 + X` on anyone whose gesture/pose changes at X inside a shot (settles with a squash and a blink instead of snapping).
   Keep subtitles readable: nothing important below screen y ~1250. Titles: `chip(ctx, text, t, t0)`. End: `M.run2(SEQ, { season: 2, ep: N, next: '<cliffhanger question>' })`.
3. Build: stills `bash s2/build2.sh s2/episodes/epNN N stills 5 30 60 ...` and LOOK; video `SEASON=2 TITLE="..." bash s2/build2.sh s2/episodes/epNN N`
   (about 2x slower than season 1, ~30-35 min: run in the background). Queue title: "NOBODY BELIEVED ME S2 Ep. N – <Title>".
