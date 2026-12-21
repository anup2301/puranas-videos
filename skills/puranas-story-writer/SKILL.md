---
name: puranas-story-writer
description: >
  Use when writing a new Purana story for the daily Short (45-60 seconds). Runs the
  creative-writing skills in order (research, plan, draft, review) and produces the three
  files the video pipeline reads: script.en.json, story.json and shots.js.
---

# Puranas Story Writer

We write one Short a day from the 18 Puranas. This skill is how we use the creative-writing skills in `skills/creative-writing-skills/` for that job. Read `AGENTS.md` (voice, faithfulness, file formats), `kb/canon.md` (what is done) and `kb/style-voice.md` first. Do NOT run the long novel setup (`project-setup`, the full knowledge base); `AGENTS.md` and `kb/` are already set up.

## The five steps

1. **Choose.** Pick the next story from `kb/canon.md`: rotate across Puranas, favor a vivid single scene with a clear turn (the best past video was an emotional child story; the second best was a spectacle). Check the story can be drawn with the Purana Glow figures (`styles/purana-glow/STYLE.md`) or plan to add a figure.
2. **Research** (`creative-research`). Find the story in the Purana itself (skandha/canto/samhita, chapter). Search the web for the text, a translation or a reliable summary. Write down the beats the text really has, which details vary between texts, and any famous detail the text does not contain. Only use what the text supports.
3. **Plan** (`story-planning`). Pick the hook (a true, striking claim or question), 9-11 beats (one sentence and one picture each), the turn, and the one-line point at the end. Name the main figure by line 1 or 2. Decide the picture for each beat now so the narration can be shown, not explained.
4. **Draft** (`creative-writing-craft`, `writing-principles`). Write the lines at about 8-15 words each, 100-130 words in total. Trust the viewer: leave out summary sentences and emotion labels, use concrete actions. Avoid the AI habits in `writing-principles/resources/antipatterns.md`. Write natural spoken Hindi in Devanagari in each `say` field, plus matching English `text` for timing. Skip `caps` and render without subtitles. Keep each pair on the same action.
5. **Review** (`story-review`), one round only. Check: Is line 1 a hook? Is every fact in the text? Does each line give one picture? Is any line a tidy summary or a "not X but Y" pair? Is it 47-60 seconds when spoken in Hindi? Is the title a curiosity title? Fix what the review finds, then stop.

## Output (put these in `stories/<NNN-id>/`)
- `script.en.json`, `story.json`, `shots.js`: formats in `AGENTS.md`. `story.json` needs `"style": "purana-glow"`.
- Add the story to `queue.json` as `{"id": "...", "status": "pending", "note": "..."}` and to `kb/canon.md`.
- Run `python -m unittest discover -s tests` offline. Use [test mode](../../SETUP.md#hindi-narration) to check the Hindi render and listen to the timing before staging.

## Checks before pushing
- The number of lines in `script.en.json` equals the number of shots in `shots.js`.
- No token or secret in any file (the repository is public).
- The video compresses to under 5 MB (Make's free limit); keep it under about 60 seconds.
