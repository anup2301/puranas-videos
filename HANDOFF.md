# Puranas Shorts: Handoff (plain English)

Last updated: 2026-12-03. Read this whole file at the start of a new chat, then start with section 11. Claude's memory also keeps a running log and the owner's preferences, but if memory and this file disagree, trust this file and the repository.

## 1. What we are doing
The owner runs the YouTube channel "Novamind Path" (also a Facebook Page and an Instagram account). We publish one short video (45-60 seconds, English only) every day at 9:00 PM India time (IST), retelling a story from the 18 Puranas. Goal: grow views and subscribers (about 8 subscribers so far). Rules from the owner: use free tools only, make everything run by itself, give short simple answers, and do not make him repeat things already in this file.

## 2. The daily rhythm
- During the day: stories are written ahead of time (we keep at least two stories waiting in the queue). The next story is rendered and "staged" in the repository.
- 9:00 PM IST: the Make.com scenario takes the staged video and uploads it to YouTube (public). Right after the upload it tells GitHub to run the "post" step.
- Just after 9:00 PM: the "post" step posts the same video to the Facebook Page and Instagram, marks the story done, and renders and stages the next story for tomorrow.
- The owner wants this to work with no daily help. When it breaks, check section 9.

## 3. How a video is made, step by step (and which skill or tool does each step)
1. **Choose the story.** From the 18 Puranas, rotating (not only the Bhagavata). The list of done and planned stories is `kb/canon.md`.
2. **Write the story.** We use the creative-writing skills (copied into this repo at `skills/creative-writing-skills/`, from github.com/haowjy/creative-writing-skills): research the real text, plan the beats, draft the narration, review once. Our own short method for this is `skills/puranas-story-writer/SKILL.md`; the voice and rules are in `AGENTS.md`, `kb/style-voice.md`. The result is a script of about 11 lines, with caption chunks.
3. **Narration (the voice).** The `faceless-shorts` skill's tools do this, and they are copied into this repo: `scripts/voice.py` (the Kokoro text-to-speech voice, we use `bm_george`, speed 0.95), `scripts/gen_words.py` (word timings for captions) and `engine*/tools/mix.py` (voice plus music bed plus sound effects). It runs on the free GitHub machines; nothing is installed on the owner's computer.
4. **The look.** Every new story uses the **Purana Glow** style (sepia glowing Kailash, flat sacred figures with a cream edge light, gold serif small-caps captions). Its rules are `styles/purana-glow/STYLE.md` and a picture `styles/purana-glow/style-sheet.png`; its drawing code is `engine-glow/` (the figures are in `engine-glow/src/core/kit.js`). Older stories (before 2026-12-02) use the old "Divine Lines" look in `engine/`. The faceless-shorts skill now includes Purana Glow as its seventh style (the owner has the updated skill zip, `faceless-shorts-with-purana-glow.zip`, in his skills). Each story has a `shots.js` that draws one picture per line.
5. **Rendering.** `scripts/run_daily.py` (run by GitHub Actions, workflow `.github/workflows/daily.yml`) builds the video, compresses it with ffmpeg (Make's free limit is 5 MB; our videos come out about 3.5-4.2 MB), makes the thumbnail, and writes three files in `media/`: `latest-en.mp4`, `thumb-en.png`, `latest.json` (title, description, tags, date, links).
6. **YouTube upload.** Make.com scenario 8714408 "Daily Puranas Video Upload", every day at 21:00 IST: read `media/latest.json`, only continue if its date is today in IST, download the video, upload it to YouTube (public, Education, tags included), call GitHub's dispatch API (module "Make a request", see section 9), then download the thumbnail and set it (errors in the thumbnail step are ignored on purpose, because YouTube once returned 403).
7. **Facebook and Instagram.** The "post" step in `scripts/run_daily.py` / `scripts/publish.py` posts the video (Facebook gets the custom thumbnail; Instagram uses the frame at 1.5 seconds as its cover; if Instagram is not linked or paused it is skipped and Facebook still posts).
8. **cron-job.org.** It was meant to start the post step at 9:10 PM. It never reached GitHub (no runs from it appear), so it is no longer needed; the Make scenario does that job now. Ignore it or delete it.
9. **Analytics.** vidIQ is connected in the chat tools (`vidiq_channel_analytics`, `vidiq_channel_videos`). Channel id `UCu_J8vkNE4ywrSUxHvAr61w`. Zapier is not used (its free plan cannot do the job and is out of tasks until 22 Jan).

## 4. Where things are
- Repository (public): https://github.com/anup2301/puranas-videos (branch `main`). Raw files: https://raw.githubusercontent.com/anup2301/puranas-videos/main/<path>
- `queue.json`: the list of stories and their status (pending or done). The first pending story is the next one.
- `stories/<id>/`: `script.en.json`, `story.json`, `shots.js` for each story.
- `media/`: the video that is staged for upload. `STORIES.md`: a readable log. `kb/canon.md`: stories and sources. `AGENTS.md`: writing rules.
- `skills/creative-writing-skills/` (copy of the haowjy skills, Apache 2.0) and `skills/puranas-story-writer/`.
- `docs/HANDOFF_TECHNICAL_ARCHIVE.md`: the older technical notes (engine details, old fixes). Read it only if you need engine internals.
- `uploads/gajendra-en.mp4`: a temporary copy of the Gajendra video (see section 8).

## 5. How to add a new story (checklist)
1. Read `AGENTS.md`, `kb/canon.md`, `skills/puranas-story-writer/SKILL.md`. Follow the five steps (choose, research, plan, draft, review).
2. Create `stories/<NNN-name>/` with the three files. Add it to `queue.json` as pending and to `kb/canon.md`.
3. Test render locally if you have a browser: `CHROME=<path to chrome> python3 scripts/run_daily.py --story <id> --dry-run --only en`, then look at frames (a contact sheet). The test takes 3-5 minutes. Check that lines equal shots.
4. Push to `main`. (Pushing needs a GitHub token from the owner with Contents read and write; never write a token into a file in this repository.)
5. If you want the video ready today, run the stage step (section 7).

## 6. The Purana Glow look in brief
Warm sepia world (browns, amber, cream); jewel colors only on sacred figures; light is a thin cream rim plus soft glow; slow dissolves and a drifting camera; captions are gold serif small-caps with one bright word. Figures available: Shiva (with trident, many poses), Parvati/the bride, Vishnu on Garuda, Brahma on the Hamsa swan, Nandi the bull, Airavata the elephant (Indra), asuras. Not yet available: Krishna, Hanuman, Ganesha, Devi on her lion, serpents; draw them in the same flat-fill-plus-rim style in `engine-glow/src/core/kit.js` before using them. Props that one story needs (a boar, a flower, a pillar of light, a poison cloud, a glowing throat) are drawn inside that story's `shots.js` (see `stories/011-nilakantha/` and `stories/013-pillar-of-fire/` for examples).

## 7. Dates and staging: the traps (read before touching the queue)
- `media/latest.json` has a `date`. Make uploads only when that date equals today in IST. After a video has been uploaded, its date must not stay as today, or Make uploads it again at 9 PM.
- Stage step (GitHub, workflow "Daily Purana stories", mode `stage`) renders the first pending story. If it runs before 20:00 IST the date is today; after 20:00, or right after a post, the date is tomorrow.
- Post step (mode `post`) refuses to post when the staged date is not today. It posts to Facebook/Instagram, marks the story done and stages the next pending story dated tomorrow. If the queue has no pending story it stops with "QUEUE EMPTY" and the owner gets an email.
- To run a step: GitHub, Actions, "Daily Purana stories", Run workflow, choose the mode. Or call the dispatch API with a token that has Actions read and write.
- To fix a missed day: set the date in `media/latest.json` to the date you want, push, and run Make once by hand (Make, the scenario, Run once) or wait for 9 PM.

## 8. Current status (2026-12-03, about 11:00 IST)
- Done and on YouTube: intro, Prahlada (2 parts), Dhruva (2 parts), Vamana, Ajamila, Samudra Manthan, Matsya, Kaliya (old look, says "a boy"), Nilakantha (first Purana Glow video, uploaded by hand-running Make on 12-03).
- **012 Shiva's wedding** (Shiva Purana): staged for tonight 2026-12-03 9 PM. **013 The pillar of fire** (Shiva Purana): pending next. After that the queue is empty: write more stories first (ideas are in `kb/canon.md`).
- Gajendra (005) was made but never reached YouTube (its file is `uploads/gajendra-en.mp4`, 4 MB, with title and description in `stories/005-gajendra/story.json`). Decide with the owner: upload it by hand in YouTube Studio, or remake it in Purana Glow and re-queue it. Delete `uploads/gajendra-en.mp4` afterwards.
- Kaliya should be remade in Purana Glow with Krishna named in line 1 (needs a Krishna figure and a serpent). The Bhagavata has no "do not turn back or you turn to stone" line; do not add it without a source.
- Views so far (vidIQ): Dhruva Part 1 about 1,318 (best), Dhruva Part 2 569, Samudra Manthan 430, Kaliya 196, Matsya 165, Vamana 121, Ajamila 16. Viewers watch only about 43% of most videos. Lever: shorter videos with a stronger first line and a clear picture for every line.

## 9. Known problems and what the owner still has to do
- **Make module "Make a request" (the dispatch call) needs a token.** Its Authorization header currently says `Bearer GITHUB_TOKEN_PLACEHOLDER`. The owner must replace the placeholder text with a GitHub token that has Actions read and write on this repository (the same token he used in cron-job.org works). Until then that step fails harmlessly (the scenario continues) and the post step has to be started by hand after each upload.
- **YouTube thumbnails** through Make once failed with a 403 (the connection has the right permissions, so it is likely a YouTube-side limit). The step is set to ignore errors; set a thumbnail by hand in Studio if it matters. YouTube also once answered "429 too many requests" to uploads; waiting a day cleared it.
- **Instagram** was suspended and is active again. If posting fails there, Facebook still posts.
- **Tokens:** the owner has pasted several GitHub tokens in chats (one classic token with full access works). They should be revoked at github.com/settings/tokens when setup is stable, and only a narrow Actions token kept in Make.
- **The older Hindi videos** are near zero views; we publish English only.

## 10. The owner's preferences
- Short, simple answers, often yes or no. Do not ask him to repeat what is already here.
- Free tools only (no monthly fees); everything automatic at 9 PM.
- Visuals must show literally what the narration says (for example, Shiva really drinks the poison and his throat turns blue). Better voice and presenting style; more camera angles; colorful scenes. Name Krishna, Shiva and so on in the first lines, not "a boy".
- Check facts against the Purana text; tell him when his remembered version is not in the text, and ask for a source.
- He sends reference screenshots and styles; we adopt them (Purana Glow is the current one).

## 11. First actions for a new chat
1. Read this file and `AGENTS.md`. Fetch the raw files `queue.json` and `media/latest.json` and check the time (IST).
2. Check what is staged for today (`media/latest.json` id and date). If the date is today and it is before 9 PM, it will upload at 9 PM. If the date is today and it is after the upload, make sure it is not staged as today again.
3. Make sure at least two stories are pending in the queue; if not, write the next ones with `skills/puranas-story-writer/SKILL.md` (use the Make connector or the GitHub token the owner gives for pushing).
4. Ask the owner for the token placeholder fix (section 9), only if he has not done it.
5. Report in two or three plain sentences: what is staged, what is queued, what is blocked.
