# FOMO FREDDY: runbook for the automatic episodes
Simon (2026-12-25): "delaj dalje ta roblox style, v stilu animacije, pogovora... more bit malo absurdno, fuck, fucking itd., ne rabiš me spraševat."
So: make and post without asking. Same 3D "Roblox" look, same dry narrator, second person ("you"), absurd, with casual swearing.
Why: the first one (One Barrel) got 1,559 views and 31 s average watch time on Instagram; the 3-minute episodes got 8-71 views.

## Direction (Simon, 2026-12-31)
From January 2027 this is the ONLY series on the profile (NOBODY BELIEVED ME ends with Ep 30). The heart of it is the "Investor" and his funny investments: every episode = one
ridiculous thing he invests in or one ridiculous fix, told dead serious.

## When
- EVERY day (Simon, 2026-12-31: "boljše da kar vsak dan").
- Look at EPISODES.md first. If an episode is already dated today, stop: there is nothing to do.
- Goes out at 16:00 UTC (17:00 in Slovenia) on Instagram only (YouTube is off since 2026-12-30: Buffer free plan no longer publishes to YouTube; scripts/series.py skips it).

## Hard rules
1. 45-59 s, 210-250 words, 235-265 words per minute. Read CONCEPT.md ("What makes the reference funny") before writing.
2. The whole joke in line one. Pivot "So you, being an investor, <dumb solution>." Then "Investor." Halfway "Wait, fuck." Last line "Fucking investor."
3. "Fuck/fucking" 5-9 times, thrown away, before the noun. No slurs, no sex, nothing about race, religion, disability or suicide; violence only as
   slapstick. Nobody real as a character, no real company or prop firm as the butt of a claim. No copied lines or catchphrases from @semigenius.
4. One real trading idea hides in every story (stop loss, margin call, shorting...), explained by the absurdity and correct. Never a promise of profit.
5. The line "Fictional comedy. Not financial advice." is on screen at the end; the caption has the full disclaimer.
6. Original characters only: never draw a known character, logo or brand.

## The gang (Simon, 2026-12-26: "kaj pa vsi njegovi kolegi?")
Freddy is never alone. EVERY episode has at least two of his friends, named by the narrator the first time ("Revenge Ricky says..."), each with one short
dry line or one stupid act that moves the story on (never just standing in the background). Over any 3 episodes all four appear.
- **Revenge Ricky** (red shirt, white headband): "double it." Everything must be won back, right now.
- **Leverage Larry** (purple shirt, gold star, black hair): always has a credit card, 50x on everything. Prop: the "BANK OF LARRY · LIMIT: NONE" card.
- **Breakeven Brad** (grey stripes, round glasses, long blond hair): three years, exactly $0, never reacts to anything. Prop: the "$0 · 3 YEARS" sign.
- **Paperhands Pete** (orange shirt, curly hair, freckles): panics and leaves, each time in a more absurd way (through a window, in a catapult, down the drain).
Every 4th episode one friend is the main trouble-maker of the whole story. New side characters (Steve, Margin Call) may come back. Their looks and props are
in `ep03/scene.js` (ricky, larry, brad, pete, card, zero): copy them unchanged. A new character must not look like one of the gang.

## Stories
The gang note under each story says where the friends fit: write them INTO the lines (and stay under 250 words, so cut elsewhere).
Take the next unused story from STORIES.md (the ones marked USED are gone). When fewer than 2 are left, write 3 new ones there first, same recipe, new subject.
Every new story needs a different everyday object and a different trading idea than the ones in EPISODES.md.

## Production (N = last row of EPISODES.md + 1; work in studio/fomo; WORK = a folder in the scratchpad)
1. `epNN/lines.txt`: one short beat per line. Count the words.
2. Voice: Speko `audio_synthesize`, voice "Algenib", model "gemini-3.8-flash-tts", intent {language:"en-US"}, constraints {allowedProviders:{tts:["google-tts"]}},
   instructions: "Deadpan comedy narrator of a viral short video. Dry, fast, completely serious about absurd things, never laughing. Casual swearing thrown away,
   not shouted. Almost no pauses between sentences. Quoted lines in a slightly different flat voice. The single words 'Investor.' are smug and dry."
   Decode audio_base64 to RAW.wav. `audio_transcribe` with its synthesis_id and word_timestamps -> TRANSCRIPT.json.
   `pip install --break-system-packages soundfile scipy`, then `python3 tools/voice.py RAW.wav TRANSCRIPT.json epNN WORK/vo.wav` (needs >= 90 % words matched).
3. Picture: `epNN/scene.js`. Copy the structure of `ep03/scene.js` (THE REFERENCE) and reuse its helpers, characters and camera habits; more props and sets are in
   `ep02/scene_ep02.js` (yard, cars, tank, barrels, cows, fish), `ep04/scene.js` (lawn that grows and gets mowed, rain, mower, pickup, dogs, SOLD board, price billboard, nine neighbors, Brad in a suit), `ep06/scene.js` (garage, kitchen, time tunnel, dinosaurs, washing machine, an instanced crowd of 100+ light Freddies: `crowd.at(t, { mode, faces })`), `ep08/scene.js` (eggs with faces, instanced baskets, open-cab truck you can ride in, 4-lane highway that scrolls, speed bump, haystack, helicopter, toast, omelette, hen) and in `pilot/kit_head.html` (PROPS, POSES, HAIR, HATS, makeKid).
   - A new picture on every sentence: 45-55 shots, times always from `at(line, word)`, never typed seconds. Something moves in every shot.
   - The caption sits at 66 % of the height. Keep faces, signs and props ABOVE it: aim the camera's look point about 1 unit below the chin.
   - Freddy: green hoodie, yellow cap, bolt. Friends: see "The gang". Quoted lines are lip-synced with `say('talk'|'mad'|'dead', t)`.
   - Funny signs, labels and faces in the background; every serious face stays serious (deadpan is the joke).
4. `python3 tools/build.py epNN WORK/vo.wav WORK/page`, `node tools/sheet.js WORK/page WORK/stills`, `python3 ../trading/tools/sheets.py WORK/stills WORK/sheets`.
   LOOK at every sheet at full size. Fix: caption over a face or a sign, someone cut in half, a prop inside a body, a face hidden by a glove or cap, text off the frame. Repeat until clean.
   Two people side by side: camera at least 9 units away, or their arms and heads are cut off. A laptop in front of someone: scale .7, person .5 higher.
5. Sound: `epNN/sound.py` like ep03 (the beat stops on punchlines, an effect on every hit): `python3 epNN/sound.py WORK/vo.wav WORK/mix.wav`.
6. Render in the background (~35 min): `node pilot/render3d.js WORK/page <duration> WORK/v.mp4 --audio WORK/mix.wav`, then
   `ffmpeg -i WORK/v.mp4 -c:v copy -af loudnorm=I=-14:TP=-1.5 -ar 48000 -c:a aac -b:a 192k ../../series/trading/fomoNN.mp4`. Check: <= 60 s, 1080x1920, has audio, look at 6 frames.
   Keep the voice: `ffmpeg -i WORK/vo.wav -b:a 128k epNN/voice.mp3`.
7. Post. `git pull --rebase` first (another scheduled run writes to the same queue around 13:30-14:30 Slovenian time), then append to `series/queue.json`:
   `{"file":"series/trading/fomoNN.mp4","title":"FOMO FREDDY – <Title>","hook":H,"question":"","due":"<today>T16:00:00Z","caption":C,"description":C}`
   C = "<first line of the story, clean version without swearing>\n\nFOMO FREDDY – \"<Title>\"\n<send this to... line>\n\nFictional comedy. Not financial advice. Trading involves
   substantial risk of loss.\n.\n.\n#daytrading #stoploss #tradinghumor #animation #comedy" (5 hashtags at most, second one = the story's subject).
   Add the row to EPISODES.md, commit (epNN, tools, video, queue), push. Find the index of YOUR file in the pushed queue.json (do not assume it) and dispatch it:
   `gh api -X POST repos/Siimon7/selfcqree-bot/actions/workflows/series.yml/dispatches -f ref=main -f 'inputs[index]=<index>'`; the log must show Instagram with the due time (YouTube is off).
   If 16:00 UTC has passed, use a time 10 minutes from now. If the clip test in ../trading/BIBLE.md (step 6b) has passed, use tools/media.sh + "url" instead of committing the video.
8. Views: read the `STANJE` lines in the log (were the last posts published?). Never post a half-finished video: if something fails and can't be fixed, stop and say what failed.
9. Report to Simon in Slovenian, 3-4 sentences: title, what happens, length, when it goes out, problems.
