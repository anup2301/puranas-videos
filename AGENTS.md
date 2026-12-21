# AGENTS.md: conventions for writing the Puranas Shorts

This project is a daily YouTube/Facebook/Instagram Short (45-60 seconds, Hindi narration and English captions) retelling one story from the 18 Puranas. The writing skills in `skills/creative-writing-skills/` read this file. The step-by-step method for our format is `skills/puranas-story-writer/SKILL.md`.

## The channel voice
- A calm, reverent storyteller. Plain, concrete words. Short sentences. No jokes at the gods' expense, no modern slang.
- The first line is a hook: a striking claim or question that is true to the story. The story starts at once (never "Part one", never "Today we will talk about").
- Name the main figure in the first or second line (for example Krishna, Shiva). Do not say "a boy" or "a god" when the name is known.
- Show, do not explain. Each line is one picture the viewer can see. The picture must match the words (if Shiva drinks the poison, we see it, and we see his throat turn blue).
- The last two lines give the point of the story in plain words, then "Follow for more stories."
- Avoid the common AI habits listed in `skills/creative-writing-skills/writing-principles/resources/antipatterns.md`: tidy summary endings, "not X but Y" pairs, emotional inflation, stock phrases.

## Faithfulness
- Every story names its source in the script's `sources` field: the Purana, the Skandha/Canto/Samhita and chapter. If texts disagree, follow the most common outline and say so in `sources`.
- Never invent a quotation, a verse or a detail and present it as the text's. If the owner remembers a version we cannot find, ask for the source before using it (example: the Bhagavata's Kaliya story has no "do not turn back or you turn to stone" line).
- We rotate across the 18 Puranas, not only the Bhagavata. Done so far: Bhagavata (Prahlada, Dhruva, Gajendra, Vamana, Ajamila, Samudra Manthan, Matsya, Kaliya, Nilakantha), Shiva Purana (Shiva's wedding, the pillar of fire).

## Format of a story (what the pipeline reads)
- `stories/<id>/script.en.json`: `lines` = one sentence per line (about 8-15 words), 10-11 lines, about 100-130 spoken words. Each line needs `say` (natural spoken Hindi in Devanagari), `text` (English translation) and `caps` (English caption chunks split by ` | `, with `*` before one highlighted word). Preserve the same meaning and action in both languages. The daily workflow uses Gemini Charon and estimates English word times within each Hindi line. Set `music` to `none` unless requested otherwise.
- `stories/<id>/story.json`: id, `"style": "purana-glow"`, sources, and the `en` block (title, description, tags, facebook caption, instagram caption, thumbnail text).
- `stories/<id>/shots.js`: one shot per line, in the Purana Glow kit (`styles/purana-glow/STYLE.md`).
- Titles make the viewer curious ("Two Gods Raced to the End of a Pillar of Fire"), under 100 characters, ending with the Purana or the names.

## Knowledge base
- `kb/canon.md`: the list of stories, their sources and the figures used. `kb/style-voice.md`: the narration voice with good and bad examples. Update both after every story.
