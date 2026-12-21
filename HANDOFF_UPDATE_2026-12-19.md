> **Current narration settings** supersede the voice plan below. [Hindi Katha](SETUP.md#hindi-narration) uses Gemini Charon with Hindi `say` and internal English `text` for timing. Keep subtitles off. Check `queue.json` for the current story status.

# Handoff update, 2026-12-19 (read this together with HANDOFF.md)

This file adds what changed after HANDOFF.md was written on 2026-12-12. Where the two disagree, this file wins.

## State of the pipeline
- 015 to 018 were uploaded (015 Kama 12-08, 016 Parvati 12-11, 017 Hanuman and the sun 12-12 at midnight, 018 Hanuman's curse 12-14). Days with no upload because the queue was empty or a story was not staged in time: 12-09, 12-13, 12-15, 12-16, 12-17, 12-18. The queue ran empty again because stories were written one at a time.
- **019 (Hanuman and the three tests of the sea, Valmiki Ramayana, Sundara Kanda Sarga 1)** is fully pushed: `stories/019-hanuman-three-tests/` has `script.en.json`, `story.json`, `shots.js` (12 shots). It was added to `queue.json` as pending on 2026-12-19. It has NOT been rendered or staged yet. Nothing is staged for today.
- Next steps for 019: ask the owner to run the stage workflow (GitHub, Actions, Daily Purana stories, Run workflow, mode stage, story empty) before 7:30 PM IST, then download `media/latest-en.mp4` from the raw URL and check it (duration, size under 5 MB, a contact sheet of frames). If it is staged after 8 PM the date is tomorrow: fix `media/latest.json` date from the chat. Do not forget to keep at least two pending stories in the queue from now on.
- The 019 script is about 300 words (about two minutes). Voice settings in its script: `bm_fable`, speed 0.66 (an interim voice, see below), lead 0.6, outro 1.0, gap 0.5, and per-line `gap` values for longer pauses (the pipeline may or may not honour per-line gaps; check). The script's caption text had to match the spoken text exactly (checked).
- The compressor in `scripts/run_daily.py` caps the bitrate so a long video stays under Make's 5 MB limit. A two-minute video will be at about 270 kbps, so look at the frames for blockiness; if it is bad, lower the output size to 720 by 1280 inside the ffmpeg step.

## Voice and speaking style (the main open job)
- The owner rejected every Kokoro voice sample made so far (bm_george, bm_fable, am_onyx, deeper variants). He wants a more natural, human-sounding, expressive narrator like the Dharmaverse and Maya Effects channels.
- He asked to clone the narrator of a reference video. Do not do that: it is another creator's voice, and VoiceStudio's own rules require the voice owner's permission. The agreed legitimate route is VoiceStudio (https://github.com/debpalash/VoiceStudio) with Voice design (describe the voice in words) or a voice of someone who agreed, saved under the name **puranas-voices**. The brief is in `voices/puranas-voices.md`; `scripts/export_narration.py <story-id>` writes `stories/<id>/narration.txt` for pasting into VoiceStudio. Check that the chosen model's licence allows a monetized channel (the default OmniVoice weights are CC-BY-NC, not allowed).
- The owner's laptop (Windows, 24 GB RAM, RTX 4050 6 GB) can run VoiceStudio. GitHub Actions cannot (no GPU). So the plan is: he generates the narration WAV on the laptop and uploads it as `stories/<id>/narration.wav`; the pipeline must then use that file instead of Kokoro and cut it into lines. This integration is NOT written yet. Build it only after testing against a real WAV from him. Suggested method: split on the long silences between lines (the narration text has one paragraph per line) or align with faster-whisper in Actions.
- The folder `C:\Users\anupk\Downloads\puranas-voice` was created by the owner and is still EMPTY. The chat has a filesystem connector limited to `C:\Users\anupk\Downloads`. That folder also holds personal documents (ID cards, recovery codes, a Google client secret). Never open those; only look inside `puranas-voice` or files the owner names. Suggest he connects only a dedicated folder.
- Numbers measured from the Dharmaverse reference (English, 2 min 36 s, "The First Man to Die Found Heaven | Yama"): about 330 words, about 2.1 words per second, voice pitch about 104 Hz with lots of movement, quiet raga music bed (tanpura and bansuri). Our old videos were about 2.6 words per second at about 140 Hz. The best Kokoro match found was `bm_fable` at speed 0.62 to 0.66 (about 104 Hz, 2.3 words per second). The owner has not said whether he wants quiet music back; he asked for no music from 2026-12-07. Ask once.
- Script style learned from that reference: opens with a question, shows people feeling things, spoken English with contractions, one surprising detail (for example "there was no night then, so the gods made night"), ends by changing how you see something familiar, no "follow for more". 019 follows this style.

## Tools in the chat
- The GitHub connector can read and write the repo (use `create_or_update_file` with the current sha). Some turns it is unavailable or a write times out after four minutes; retry once, and ask the owner to check Claude Desktop for an approval prompt.
- Make connector: scenario 8714408, `executions_list` shows each 9 PM run (7 operations means it uploaded, 2 means it skipped because the staged date was not today).
- vidIQ: `vidiq_channel_analytics` (dimension video) for views and average percentage viewed; `vidiq_video_transcript` and `vidiq_channel_videos` for competitors. Reference channels: Maya Effects (@maya_effects.official), Dharmaverse.
- soundbox/Mirli generates sound and cannot "hear" audio for us; mcp-video-analyzer was not installed (not needed). Audio analysis is done with ffmpeg and librosa in the sandbox.
- Kokoro runs in the chat sandbox (kokoro-onnx plus the model from GitHub releases) for making voice samples.

## First actions in a new chat
1. Read HANDOFF.md and this file. Check the time (IST) and `media/latest.json` plus `queue.json`.
2. Get 019 rendered and uploaded today (see above). Then check last videos' numbers in vidIQ (017, 018) before changing style.
3. Ask the owner for one 30-second WAV from VoiceStudio (voice puranas-voices) saved in `Downloads\puranas-voice`, measure it, then wire `narration.wav` support into the render.
4. Write the next two stories ahead of time so the queue never runs empty again (Ramayana and Hanuman topics perform best; ideas: Hanuman finds Sita in Lanka, Hanuman burns Lanka, Rama and the squirrel, Jatayu).
