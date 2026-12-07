# NOBODY BELIEVED ME: series bible and daily production runbook

A daily animated series (9:16) posted to Instagram @redinkepisodes and YouTube Shorts (Red Ink Episodes)
by the bot in this repo. The owner (Simon) asked for: a realistic, constantly interesting story about a
day trader nobody believed in, what he tried and learned (RSI, VWAP, ICT, indicators, risk, psychology,
books, a mentor), new episode every day, every episode UNDER 3 MINUTES, everything correct and legal.

## Hard rules (never break)
1. **Length: the final MP4 must be <= 179 s** including the 4 s end card (YouTube Shorts refuses > 3:00).
   About 40-44 voice lines, ~380-420 words. `make_score.py` and `cover.py` warn if it is over: cut lines.
2. **Fiction, honest about risk.** Leo is a fictional character. No promises of profit, payouts or being
   funded; no "anyone can do it"; no fake screenshots presented as real. Losses, failed challenges and
   slow progress are normal in the story. Wins are modest and earned with risk management.
   The end card always says "Fictional story. Not financial advice. Trading involves substantial risk of loss."
3. **No prop-firm brand inside the story.** The story says "a prop firm" / "the challenge". The only brand
   mention is the end card + caption: "TOPSTEP CODE SIIMKE · discount on your first account · referral code"
   (lib.js `endCard` already draws it). Caption must say it's a referral code and that he may get a reward.
   Topstep's Friendsgiving 50% promo ran Nov 16 - Dec 7, 2026 (11:59pm CT); the standard referral discount is 15%
   (topstep.com/trader-referral-discount-code-disclaimer). Re-check the current promo before stating a % in the caption.
4. Strategies are explained correctly and neutrally (what the tool is, where it helps, where it fails).
   Never claim a strategy "works" or has a win rate as fact; Leo's numbers are his paper/journal results.
   Real books may be named (Trading in the Zone, Market Wizards, Reminiscences of a Stock Operator,
   The Disciplined Trader) but never quoted at length. Do not mock real people; "ICT" as a set of concepts is fine.
5. Every episode ends on a hook (an open question) so people come back.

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
19+. Keep it real: he loses the funded account once and rebuilds; Okafor's old rival from the pit; a market crash day; Leo keeps the warehouse job for a while; Okafor's last lesson. Rotate topics: psychology, a new tool (moving averages done right, volume profile, opening range), a person, a setback.

## Story style (what makes it addictive)
- Cold open in the first 2 seconds: a number, a shock, a question (e.g. "-$2,000,000." / "Day six. I broke rule two.").
- One clear lesson per episode, shown on screen (chart, notebook, numbers), never a lecture.
- Every 10-15 s something changes: a stamp, a counter, a chart moving, a cut to another place.
- Dialogue lines are short; Okafor speaks in questions; Leo narrates in first person, past tense.
- End with an open question / reveal that the next episode answers.

## Daily production runbook (for the scheduled Claude run)
Work in a clone of this repo (`studio/trading`). N = next episode number = last row of EPISODES.md + 1.
1. **Write** `episodes/epNN/lines.txt`: 40-44 lines, English, with mood tags at the start of a line where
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
3. **Picture.** Write `episodes/epNN/film.js` like `episodes/ep01/film_reference.js` but using `globalThis.NBM`
   (see lib.js): one `add(draw, {in, cam})` per line IN ORDER, then `run(SEQ, N)`. Reuse places/charts/overlays;
   add new reusable helpers to lib.js if needed. Faces/text must stay inside the safe area (y 220-1500).
4. **Check stills:** `bash tools/build.sh N stills` and LOOK at /tmp/nbm-epNN/out/stills/*.png
   (faces hidden? text overlapping? something unreadable?). Fix and repeat.
5. **Render:** `TITLE="<title>" bash tools/build.sh N` (about 20 min; run it in the background and poll).
   It writes `series/trading/epNN.mp4` (with title card) and prints the length: must be <= 179 s.
6. **Queue + post:** append to `series/queue.json`:
   `{"file":"series/trading/epNN.mp4","title":"NOBODY BELIEVED ME Ep. N – <Title>","hook":..., "question":...,
   "caption":CAPTION,"description":CAPTION}` where CAPTION =
   "<hook>\n\nNOBODY BELIEVED ME – Episode N\n<question> 👇\nFollow for Episode N+1.\n\nWant to try a challenge yourself? My Topstep referral code SIIMKE gives a discount on your first account (standard referral discount 15%; current promos can change it). I may receive a reward if you use it.\n\nFictional story. Not financial advice. Trading involves substantial risk of loss.\n.\n.\n#daytrading #trading #propfirm #futures #tradingpsychology #storytime #animation"
   Commit (episode folder, lib.js changes, video, queue, EPISODES.md row) and push, then post it right away:
   `gh api -X POST repos/Siimon7/selfcqree-bot/actions/workflows/series.yml/dispatches -f ref=main -f 'inputs[index]=<queue index>'`
   and check the run log says "Instagram redinkepisodes: ..." and "YouTube ...". If YouTube fails, report why.
7. **Log** a row in EPISODES.md: number, title, date, 2-line summary, the hook for next episode.
8. Housekeeping: delete `series/trading/epNN.mp4` files older than 7 days (Buffer already has them).
