# Puranas Shorts

One vertical video per story with **Hindi narration and English captions**. GitHub Actions runs Gemini speech generation, renders the animation, mixes the audio and prepares the upload for Make.com.

1. [Add the Gemini key and test a story](SETUP.md#hindi-narration).
2. Write each cut in `stories/<id>/script.en.json`. Put the spoken Hindi in `say`, the English translation in `text` and the highlighted English caption phrases in `caps`. See [Hanuman and the sun](stories/017-hanuman-sun/script.en.json).
3. Set the style and English metadata in `story.json`. Match each cut to a shot in `shots.js`. See the [Purana Glow guide](styles/purana-glow/STYLE.md).
4. The daily workflow stages the first pending story from [the queue](queue.json). Keep completed stories marked done. Use **test** for previews of any existing story.

## How the files fit together

- [Daily Purana stories](.github/workflows/daily.yml) runs [the pipeline](scripts/run_daily.py). [Hindi Katha](scripts/hindi_voice.py) generates one Hindi performance with the Charon voice. [Caption timing](scripts/gen_words.py) estimates English word positions inside each spoken line.
- The `en` slot in the queue, `media/latest.json` and `media/latest-en.mp4` stays compatible with the existing upload automation. New renders have `audio_language` set to `hi` and `caption_language` set to `en`.
- The renderer uses [engine-glow](engine-glow) for Purana Glow and [engine](engine) for earlier stories. Older Kokoro voice and speed fields belong to the optional local English tool. The daily workflow ignores them.
- [Publishing](scripts/publish.py) handles the configured destinations. A test run never stages or posts a video.

For offline checks, install NumPy and SciPy and run `python -m unittest discover -s tests`.
