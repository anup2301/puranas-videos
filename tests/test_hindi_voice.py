"""Offline checks. No API key, network access or posting."""
import base64
import io
import json
import subprocess
import sys
import tempfile
import unittest
import urllib.error
from pathlib import Path
from unittest.mock import patch

import numpy as np
from scipy.io import wavfile

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
import hindi_voice as voice
import run_daily

LINES = [{"say": "देखो, सूरज उग रहा है।", "text": "Look, the sun is rising."},
         {"say": "ये तो फल है!", "text": "It's a fruit!"}]


def response(audio):
    buffer = io.BytesIO()
    wavfile.write(buffer, voice.SR, np.asarray(audio, dtype=np.int16))
    data = base64.b64encode(buffer.getvalue()).decode()
    step = {"type": "model_output", "content": [{"type": "audio", "data": data}]}
    return io.BytesIO(json.dumps({"status": "completed", "steps": [step]}).encode())


class HindiKatha(unittest.TestCase):
    def test_stories_have_hindi_and_animation_cues(self):
        queue = json.loads((ROOT / "queue.json").read_text(encoding="utf-8"))
        self.assertEqual(queue["languages"], ["en"])
        self.assertEqual(queue["narration_language"], "hi")
        for entry in queue["stories"]:
            with self.subTest(story=entry["id"]):
                path = ROOT / "stories" / entry["id"] / "script.en.json"
                lines = json.loads(path.read_text(encoding="utf-8"))["lines"]
                self.assertEqual(voice.transcript(lines).count("<short pause>"), len(lines)-1)
                for row in lines:
                    self.assertRegex(row["text"], "[A-Za-z]")

    @patch("urllib.request.urlopen")
    def test_one_take_and_english_word_anchors(self, send):
        sr = voice.SR
        send.return_value = response(np.r_[np.full(sr*2, 4000), np.zeros(sr//2), np.full(sr, -3500)])
        with tempfile.TemporaryDirectory() as project:
            work = Path(project)
            (work / "script.json").write_text(json.dumps({"lines": LINES, "lead": 0.5, "outro": 1}))
            voice.narrate(work, "dummy")
            send.assert_called_once()
            request = send.call_args.args[0]
            payload = json.loads(request.data)
            self.assertNotIn("dummy", request.full_url + str(payload))
            self.assertEqual(request.get_header("X-goog-api-key"), "dummy")
            self.assertEqual(payload["generation_config"]["speech_config"], [{"voice": "Charon"}])
            speech = payload["input"][0]["content"][0]["text"]
            self.assertEqual(speech, "\n<short pause>\n".join(x["say"] for x in LINES))
            data = work / "data"
            clock = json.loads((data / "lines.json").read_text(encoding="utf-8"))
            self.assertEqual(clock["duration"], 5)
            self.assertAlmostEqual(clock["lines"][0]["end"], 2.5, delta=0.1)
            self.assertAlmostEqual(clock["lines"][1]["start"], 3.0, delta=0.1)
            rate, audio = wavfile.read(data / "narration.wav")
            self.assertEqual(len(audio), rate * 5)
            subprocess.run([sys.executable, "-X", "utf8", ROOT / "scripts/gen_words.py", work], check=True)
            words = json.loads((data / "words.json").read_text(encoding="utf-8"))
            self.assertEqual([w["w"] for w in words], [w for row in LINES for w in row["text"].split()])
            for word in words:
                line = clock["lines"][word["line"]]
                self.assertTrue(line["start"] <= word["s"] < word["e"] <= line["end"])

    @patch("urllib.request.urlopen")
    def test_missing_key_or_incomplete_hindi_never_calls_google(self, send):
        with self.assertRaisesRegex(RuntimeError, "GEMINI_API_KEY"):
            voice.synthesize(voice.transcript(LINES), "")
        for bad in ("", "English", "हिंदी with instructions", "<tag>राम"):
            with self.assertRaises(ValueError):
                voice.transcript([dict(LINES[0], say=bad)])
        send.assert_not_called()

    @patch("urllib.request.urlopen")
    def test_bad_response_and_quota_stop_without_leaking_details(self, send):
        send.return_value = io.BytesIO(b'{"steps":[]}')
        with self.assertRaises(RuntimeError):
            voice.synthesize("सूरज", "dummy")
        send.side_effect = urllib.error.HTTPError(voice.API, 429, "dummy", None, None)
        with self.assertRaisesRegex(RuntimeError, "429") as failure:
            voice.synthesize("सूरज", "dummy")
        self.assertNotIn("dummy", str(failure.exception))
        with self.assertRaises(ValueError):
            voice.estimate_spans(np.zeros(voice.SR * 3), LINES)

    @patch("urllib.request.urlopen")
    def test_google_errors_explain_the_fix_and_never_echo_data(self, send):
        for reason, hint in [("FREE_TIER_VERIFICATION_REQUIRED", "verification"),
                             ("API_KEY_SERVICE_BLOCKED", "API restriction"),
                             ("Your API key was reported as leaked", "blocked this key")]:
            with self.subTest(reason=reason):
                error = {"error": {"status": "PERMISSION_DENIED", "message": "private detail " + reason}}
                send.side_effect = urllib.error.HTTPError(voice.API, 403, "dummy", None,
                                                          io.BytesIO(json.dumps(error).encode()))
                with self.assertRaisesRegex(RuntimeError, hint) as failure:
                    voice.synthesize("सूरज", "dummy")
                self.assertNotIn("private", str(failure.exception))
                self.assertNotIn("dummy", str(failure.exception))

    @patch.dict(voice.os.environ, {"MODE": "test"})
    @patch("urllib.request.urlopen")
    def test_manual_denial_checks_model_without_a_second_generation(self, send):
        def denied():
            return urllib.error.HTTPError(voice.API, 403, "private", None, io.BytesIO(b"permission denied"))
        send.side_effect = [denied(), denied()]
        with patch("builtins.print") as output, self.assertRaisesRegex(RuntimeError, "403"):
            voice.synthesize("सूरज", "dummy")
        self.assertEqual([c.args[0].get_method() for c in send.call_args_list], ["POST", "GET"])
        self.assertIn("model lookup HTTP 403", output.call_args.args[0])
        self.assertNotIn("private", output.call_args.args[0])

    def test_old_english_or_subtitled_media_is_never_reused(self):
        entry = {"id": "017-hanuman-sun"}
        self.assertFalse(run_daily.staged_hindi(entry, dict(entry, en={})))
        old = dict(entry, en={"audio_language": "hi", "caption_language": "en"})
        self.assertFalse(run_daily.staged_hindi(entry, old))
        current = dict(entry, en={"audio_language": "hi", "caption_language": None})
        self.assertTrue(run_daily.staged_hindi(entry, current))


if __name__ == "__main__":
    unittest.main()
