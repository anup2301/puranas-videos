> **Current narration settings** supersede the English-only notes below. Use [Hindi Katha](SETUP.md#hindi-narration) with Hindi `say` and internal English `text` for timing. Keep subtitles off. The `en` delivery path remains unchanged for Make.com. Always read the live queue for status.

# Puranas Shorts: Handoff (plain English)

Last updated: 2026-12-12 (evening IST). Read this whole file at the start of a new chat, then start with section 11. Claude's memory also keeps a running log and the owner's preferences, but if memory and this file disagree, trust this file and the repository.

## 1. What we are doing
The owner runs the YouTube channel "Novamind Path" (handle @NovamindPath; also a Facebook Page and the Instagram account nova_mind_path). We publish one short video (English only, now about 75-90 seconds) every day at 9:00 PM India time (IST), retelling a story from the Puranas and the Ramayana. Goal: reach 1-2 thousand views per video and grow subscribers (13 subscribers on 2026-12-12). Rules from the owner: free tools only, everything runs by itself, short simple answers, never make him repeat what is already in this file.

## 2. The daily rhythm
- During the day: the next story is written, pushed to the repository, and rendered ("staged") so `media/latest.json` has today's date.
- 9:00 PM IST: the Make.com scenario takes the staged video and uploads it to YouTube (public). Right after the upload it tells GitHub to run the "post" step.
- Just after 9:00 PM: the "post" step posts the same video to the Facebook Page and Instagram, marks the story done, and stages the next pending story for tomorrow (if there is one).
- The owner wants this to work with no daily help. When it breaks, check section 9.

## 3. How a video is made, step by step
1. **Choose the story.** See `kb/canon.md` for done stories and ideas. See section 8 for what performs.
2. **Write the story** with the creative-writing skills (copied in `skills/creative-writing-skills/`) and our method `skills/puranas-story-writer/SKILL.md`. Rules are in `AGENTS.md` and `kb/style-voice.md`. Read the new script rules in section 6 first.
3. **Narration.** `scripts/voice.py` (Kokoro voice `bm_george`), `scripts/gen_words.py` (caption timings), `engine*/tools/mix.py`. **No background music** (set `"music": "none"` in every script). Voice speed 0.9 (0.88 for heavy dramatic stories), gap 0.45.
4. **The look.** Purana Glow (`styles/purana-glow/STYLE.md`, drawing code in `engine-glow/`). Each story has a `shots.js` with one picture per script line.
5. **Rendering.** `scripts/run_daily.py` run by GitHub Actions (`.github/workflows/daily.yml`). It builds the video, compresses it with ffmpeg and writes `media/latest-en.mp4`, `thumb-en.png`, `latest.json`. Since 2026-12-10 the compressor caps the bitrate so even a long video stays under Make's 5 MB limit (the 75 s video came out 4.5 MB).
6. **YouTube upload.** Make.com scenario 8714408 "Daily Puranas Video Upload", every day at 21:00 IST: read `media/latest.json`, continue only if its date is today (IST), download the video, upload to YouTube (public, Education), call GitHub's dispatch API (module "Make a request": starts the post step), then try to set the thumbnail (errors are ignored on purpose). The YouTube connection id is 13264768 (Novamind Path).
7. **Facebook and Instagram.** The "post" step (`scripts/run_daily.py` + `scripts/publish.py`). It runs separately from Make, so it can succeed when YouTube fails.
8. **cron-job.org** was also set up to start the post step around 9 PM. It seems to work now (Instagram posted even when Make failed on 2026-12-10). Do not delete it.
9. **Analytics.** vidIQ is connected in the chat tools. Channel handle @NovamindPath. `vidiq_channel_analytics` (dimension video) gives views, average percentage viewed, subscribers per video, but lags about a day. Zapier is not used.

## 4. Where things are
- Repository (public): https://github.com/anup2301/puranas-videos (branch `main`). Raw files: https://raw.githubusercontent.com/anup2301/puranas-videos/main/<path> (cached about 5 minutes: after a push, wait before trusting a raw read).
- `queue.json`: stories and status. The first pending story is the next one. `stories/<id>/`: `script.en.json`, `story.json`, `shots.js`.
- `media/`: the staged video. `STORIES.md`, `kb/canon.md`, `AGENTS.md`, `kb/style-voice.md`.
- `docs/HANDOFF_TECHNICAL_ARCHIVE.md`: old engine notes.

## 5. How to work on the repository from a chat
- **The GitHub connector in the chat can read and write files** (`get_file_contents`, `create_or_update_file` with the file's current `sha`, `push_files`). It cannot start workflows. The old GitHub tokens the owner pasted were revoked; never ask him to paste a token into chat again, and never write a token into any file.
- **Starting a render needs the owner.** He opens GitHub, Actions, "Daily Purana stories", Run workflow, mode `stage`, leaves story empty, taps Run. About 4 minutes. Always ask for this as early in the day as possible.
- **Making a story:** create `stories/<NNN-name>/` with the three files, add it to `queue.json` as pending (keep the existing entries and mark finished ones done), then ask for the render.
- **Checking a render:** download `media/latest-en.mp4` from the raw URL, check duration and size (must be under 5 MB), pull frames with ffmpeg, make a contact sheet with PIL and look at it. Fix problems in `shots.js`, push, and force a fresh render (see section 7).
- **Checking Make:** the Make connector can read scenario 8714408 and its executions (`executions_list`). A run with 0 operations and an error means it failed before doing anything. Do not run the scenario by hand unless you really want an upload right then.

## 6. Script rules (new on 2026-12-07 to 2026-12-12, from the owner and from what worked)
- **No music. Stronger, slower voice.** Short lines hit hardest at the climax.
- **Write like a story designer, not a poet.** No rhyme-like lines, no summaries, no naming emotions. One clear action and one picture per line.
- **Explain properly.** The owner could not follow the Kama video (retention 35%, the lowest). Every person and event gets one short clause the first time (who she is, why he did this). Each line answers "why?" or "what next?". Do not skip the cause.
- **Open on conflict or a hook the viewer already knows.** Best pattern found: a real-life thing viewers know (a name, a ritual, an object) plus "the answer is hidden in this story". Example: "The name Hanuman means broken jaw. A god broke it when Hanuman was a baby." Do not give away the twist in the title if the twist is the point.
- **Each short must stand alone.** Sequels got fewer views (Dhruva 1,323 then 578; Prahlada 942 then 331). Tease the next story in the last lines instead.
- **Cite the source** (Purana, book, chapter) in the script `sources` and the description. Say when versions differ. Do not claim a chapter you did not check.
- **Length** 75-90 seconds is fine (the best competitor videos are 1.5-3 minutes). Keep under 5 MB (the compressor handles it).
- **Titles:** a full curiosity sentence, not "Story | Names".
- Figures drawn so far: see `engine-glow/src/core/kit.js` (Shiva, Parvati, Vishnu/Garuda, Brahma/Hamsa, Nandi, Airavata/Indra, asuras) and each story's `shots.js` (Kama, Yama on buffalo, Markandeya, old Brahmin, baby/adult Hanuman, Rahu, cave, wind swirls, thunderbolt). Copy helper functions from earlier `shots.js` files instead of redrawing. Not drawn yet: Krishna, Rama, Sita, Ganesha, Devi on lion, serpents.

## 7. Dates and staging: the traps
- `media/latest.json` has a `date`. Make uploads only when that date equals today in IST. After a video is uploaded its date must not stay as today (set it to `2000-01-01`) or Make uploads it again.
- The stage step renders the first pending story. If it runs before 20:00 IST the date is today; after 20:00 or right after a post, tomorrow.
- The post step refuses to post when the staged date is not today, marks the story done and stages the next pending story. If no story is pending it fails with "QUEUE EMPTY" (the owner gets an email; nothing is posted twice).
- **If a story stays "pending" it will be re-staged forever.** Mark finished stories done in `queue.json`.
- **Stage does nothing if the staged id already equals the first pending story.** To force a fresh render after fixing `shots.js`, change the `id` in `media/latest.json` to anything (for example `re-render`), then run stage again.
- **To upload a missed video:** set `date` in `media/latest.json` to today, push, and let the 9 PM run do it (or run Make once by hand).
- Hindi is paused (`queue.json` languages is `["en"]`).

## 8. Current status (2026-12-12, about 18:15 IST) and what the numbers say
- On YouTube: Dhruva 1 and 2, Prahlada, Vamana, Ajamila, Samudra Manthan, Matsya, Kaliya, Nilakantha, 012 Shiva wedding, 013 Pillar of Fire, 014 Markandeya (uploaded by hand-running Make at 9:52 AM on 12-07, only 18 views), 015 Kama burnt (112 views, retention 35%), 016 Parvati's test (uploaded 12-11 after the 12-10 run failed; about 150 views in 14 hours).
- **017 Hanuman and the sun** (Valmiki Ramayana, Uttara Kanda, Sarga 35): written and queued on 2026-12-12. It must be staged today before 9 PM (the owner has to run the stage workflow). Next in the series: Hanuman's curse that makes him forget his strength (Sarga 36), teased at the end of 017.
- **2026-12-10 failure:** Make's 9 PM run died before doing anything with "AccountValidationError ... timeout exceeded when trying to connect" (0 operations, 45 seconds). It looks like a one-off timeout connecting to YouTube; the connection itself is fine. Instagram/Facebook still posted. If it happens again, set the date to today in `media/latest.json` and run Make once, or consider asking Make support / adding a second daily attempt carefully (a second run on the same date would upload twice).
- **Retention (average percentage viewed):** Dhruva 1 58.7%, 012 wedding 58.5% (47 s), 011 Nilakantha 51.7%, 013 Pillar 51.2%, Samudra 45%, 015 Kama 35.5%, 014 Markandeya 24% (tiny sample).
- **Reference channel studied: "Maya Effects" (@maya_effects.official),** started 2026-10-25, one video a day, 1.5-3 minutes each, top videos 3-4 million views. Their most viewed are Ramayana/Hanuman/Shani/Naga stories (1-4 M); their Shiva-Shakti series (the same Sati/Parvati ground as ours) gets only 70-150 K per episode. Their titles are single curiosity sentences ("Even death could not reach Rama, because Hanuman stood at his door"). Their scripts open with something viewers see in life (lemon-and-chilli on doors), name the Purana, say "this is the moment in the Diwali picture", and end with open questions that point to the next video. Look: layered paper-cut scenes with depth, detailed backgrounds, a red theatre-curtain intro and outro, small subtitles at the bottom. Most uploads at about 10:45 UTC (4:15 PM IST); ours are at 9 PM IST.

## 9. Known problems and open decisions
- **Hindi or English?** The reference channel is Hindi-narrated with English subtitles. The owner has not decided; Hindi stays paused. Ask once.
- **Upload time:** consider testing 4:15 PM IST instead of 9 PM (changing the Make schedule and the stage timing together). Not changed yet.
- **Channel branding:** another AI reviewer said the banner and About text talk about "discipline and mindset" while the videos are illustrated Purana stories. Suggested text: banner "Illustrated stories from the Puranas"; About "Short illustrated stories from the Puranas, told in simple English. Each story names its source." Only the owner can change this in YouTube Studio. Unverified by me.
- **Thumbnails:** the thumbnail generator (`thumbs/thumbs.js`) still uses the old engine's single "god" figure, so every cover looks the same. A better fix: one clear different image per story, or a frame from the video. Not done.
- **Visual upgrade ideas from the reference:** layered depth scenes, richer backgrounds, curtain intro/outro. Not done.
- **Make module "Make a request"** has a GitHub token in its header (stored in plain text in the scenario; keep it narrow, Actions only). The thumbnail step errors are ignored on purpose.
- **Instagram** was suspended once and is active again. If it fails, Facebook still posts.
- **Compare with analytics, not public views alone:** after a day, check average percentage viewed and subscribers per video with `vidiq_channel_analytics`. Test openings: three conflict-first, three mystery-first.

## 10. The owner's preferences
- Short, simple answers, often yes or no. Do not make him repeat things.
- Free tools only; everything automatic at 9 PM.
- Visuals must show literally what the narration says; the story must be understandable on a first watch.
- No background music. Stronger voice. Properly designed stories.
- Check facts against the text; say when a remembered version is not in the source.
- He shares reference videos and screenshots; adopt what works.

## 11. First actions for a new chat
1. Read this file and `AGENTS.md`. Check the time (IST). Read `queue.json` and `media/latest.json` from the raw URLs (remember the 5-minute cache) or with the GitHub connector.
2. Is a video staged with today's date and is it before 9 PM? If not, write or finish the next story, push it, and ask the owner to run the stage workflow (section 5). If it is after 9 PM, check the Make execution and YouTube (vidIQ) to confirm the upload happened.
3. Mark finished stories done in `queue.json`. Keep at least two stories pending. Next planned: Hanuman's curse (Sarga 36), then more Ramayana/Hanuman/Rama stories, and the weaker Shiva-Shakti ground only with a strong hook.
4. Look at last night's numbers (average percentage viewed, subscribers) before choosing a style change.
5. Report in two or three plain sentences: what is staged, what is queued, what is blocked.
