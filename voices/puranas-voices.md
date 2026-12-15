# puranas-voices: the channel's narrator voice

Status: to be created in VoiceStudio (https://github.com/debpalash/VoiceStudio) by the owner, then used for every video.
Last updated: 2026-12-15.

## Rules
- The voice is **designed** (described in words) or cloned from a **person who agreed to it** (the owner's own voice, or a hired voice actor). We never clone another creator's narration, even with small changes.
- Before using a model on a monetized channel, open VoiceStudio's Model Manager and check that the model's licence allows commercial use. The default OmniVoice weights are non-commercial (CC-BY-NC): do not use them for the channel.
- Save the voice in VoiceStudio under the exact name **puranas-voices**.

## Voice design brief (paste into VoiceStudio, Voice design)
Adult male storyteller. Deep, warm baritone. Calm, unhurried, with quiet gravitas. Clear educated Indian English that international listeners understand. Speaks slowly (about two words per second), lowers his voice and pauses longer before dramatic moments, lets wonder and sadness show in the tone, takes natural breaths. No announcer shouting, no singing rhythm, no robotic evenness.

## Targets measured from a successful reference (we measure, we do not copy)
- Speech pace about 2.1 to 2.4 words per second including pauses.
- Voice pitch around 100 to 115 Hz, with real up-and-down movement (not flat).
- Longer pauses (0.6 to 1.0 s) before turning points, short pauses elsewhere.

## Per-story steps (about 10 minutes on the laptop)
1. Open `stories/<id>/narration.txt` (made by `scripts/export_narration.py`). One paragraph per script line; blank line between lines.
2. In VoiceStudio choose the voice **puranas-voices**, paste the text, generate, and export one WAV file.
3. Save it in the repository as `stories/<id>/narration.wav` (GitHub, Add file, Upload files).
4. The render uses that file instead of the Kokoro voice when it exists (to be wired in once a sample is checked).

## Pronunciation (write names like this in narration.txt if the voice mispronounces them)
Hanuman = HUN-oo-mahn. Markandeya = mar-kun-DAY-ya. Yama = YAH-mah. Brahma = BRAH-mah. Vayu = VAH-yoo. Jambavan = JUM-bah-vahn. Parvati = PAR-vuh-tee. Kesari = KAY-suh-ree.
