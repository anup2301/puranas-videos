"""Hindi Katha voice track for a story with Hindi 'say' and English 'text' per cut."""
import base64
import binascii
import io
import json
import os
import re
import urllib.error
import urllib.request
import wave

import numpy as np
from scipy.io import wavfile

API = "https://generativelanguage.googleapis.com/v1beta/interactions"
MODEL = "gemini-3.8-flash-tts"
VOICE = "Charon"
SR = 24000
STYLE = (
    "Warm, medium-low Hindi storyteller speaking naturally to one curious child. "
    "Speak slowly and unhurried throughout. Begin quietly, lift questions, pause before a reveal. "
    "Clear consonants, gentle and reverent. Dry studio narration."
)


def transcript(lines):
    if not lines:
        raise ValueError("No lines to narrate.")
    parts = []
    for i, line in enumerate(lines, 1):
        say = line.get("say", "")
        if not isinstance(say, str) or not re.search("[अ-ह]", say) or re.search("[a-zA-Z<>]", say):
            raise ValueError(f"Line {i} needs Hindi 'say' in Devanagari.")
        if not line.get("text", "").strip():
            raise ValueError(f"Line {i} needs 'text' for animation and sound timing.")
        parts.append(say.strip())
    text = "\n<short pause>\n".join(parts)
    if len(text) > 4000:
        raise ValueError("Shorten the Hindi script to fit a single narration request (4000 characters).")
    return text


# Public Actions logs must never contain a Google error body. Return only fixed hints.
ERROR_HINTS = (
    (("free_tier_verification_required", "verify your", "verification needed", "verification is required"),
     "Complete project or account verification in Google AI Studio."),
    (("free_tier_unavailable", "free tier is not available", "not eligible for the free tier"),
     "Free-tier access is unavailable for this project. Check its status in AI Studio."),
    (("reported as leaked", "key was leaked", "key is blocked", "api_key_blocked"),
     "Google blocked this key. Replace it in AI Studio and GitHub Actions."),
    (("unrestricted", "standard api keys", "auth key is required"),
     "This key type is restricted by Google. Use an AI Studio authorization key."),
    (("api_key_invalid", "api key not valid", "api_key_expired", "invalid api key", "api key expired"),
     "Invalid or expired Gemini API key. Update the repository secret."),
    (("api_key_service_blocked", "api keys are not supported", "requests to this api"),
     "The key cannot access this API. Check the Generative Language API restriction."),
    (("api_key_http_referrer_blocked", "api_key_ip_address_blocked", "api_key_android_app_blocked",
      "api_key_ios_app_blocked", "requests from referer", "requests from this ip"),
     "An application restriction on the key excludes this runner."),
    (("service_disabled", "has not been used in project", "api is disabled"),
     "The Generative Language API is disabled for this project."),
    (("billing", "payment required", "prepay"),
     "Google reports a billing issue. Check the project's status in AI Studio."),
    (("location is not supported", "unsupported_country", "country is not supported"),
     "The service is unavailable in the request location."),
    (("permission '", "iam_permission_denied", "iam permission"),
     "The key's account lacks a required Google Cloud permission."),
    (("project has been denied", "project is blocked", "project has been suspended",
      "consumer_suspended", "consumer_invalid", "project has been disabled"),
     "Google restricted the project. Review its status in AI Studio."),
    (("unregistered callers", "missing a valid api key", "missing api key"),
     "Google did not recognize the API credential."),
    (("model is not available", "model is not found", "model not found", "access to the model",
      "access to model", "model does not exist"),
     "This project cannot use the selected speech model."),
    (("invalid_argument", "invalid_request", "unknown name", "invalid json payload"),
     "Google rejected the speech request format."),
)


def http_failure(exc):
    # Match known error codes and phrases locally, without logging identifiers or keys.
    try:
        raw = exc.read(32768).decode("utf-8", errors="replace").lower()
    except (OSError, AttributeError):
        raw = ""
    for patterns, hint in ERROR_HINTS:
        if any(pattern in raw for pattern in patterns):
            return hint
    if "permission_denied" in raw or "permission denied" in raw:
        return "Google denied access without a recognized reason. Check the project in AI Studio."
    if "<html" in raw or "<!doctype" in raw:
        return "The endpoint returned a web error page instead of a Gemini response."
    return {400: "Check the key and speech request.", 401: "Check GEMINI_API_KEY.",
            403: "Check the key and project permissions.", 404: f"Check access to {MODEL}.",
            429: "Gemini quota or rate limit reached. Retry later."}.get(exc.code, "Retry later.")


def check_model_access(key):
    """Separate a project-wide denial from a speech failure on a manual test."""
    req = urllib.request.Request(f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}",
                                 headers={"x-goog-api-key": key})
    try:
        with urllib.request.urlopen(req, timeout=20) as response:
            return "Gemini model lookup succeeded." if response.status == 200 else "Model lookup failed."
    except urllib.error.HTTPError as exc:
        return f"Gemini model lookup HTTP {exc.code}. {http_failure(exc)}"
    except (OSError, ValueError):
        return "Gemini model lookup unavailable."


def synthesize(text, key):
    """Send one take. Keep direction out of the spoken text and secrets out of logs."""
    if not key:
        raise RuntimeError("Add GEMINI_API_KEY in the repository's Actions secrets, then retry.")
    if re.match(r"(?i)^(?:export\s+)?GEMINI_API_KEY\s*=", key) or key[0] in ("'", '"') or any(c.isspace() for c in key):
        raise RuntimeError("The repository secret must contain the key alone, without a label, whitespace or quotes.")
    body = {
        "model": MODEL,
        "store": False,
        "input": [{"type": "user_input", "content": [{
            "type": "text", "text": text,
            "annotations": [{"type": "speech_metadata", "style": STYLE}],
        }]}],
        "response_format": {"type": "audio"},
        "generation_config": {"speech_config": [{"voice": VOICE}]},
    }
    request = urllib.request.Request(API, data=json.dumps(body, ensure_ascii=False).encode(),
                                     headers={"Content-Type": "application/json", "x-goog-api-key": key})
    try:
        with urllib.request.urlopen(request, timeout=240) as response:
            result = json.load(response)
    except urllib.error.HTTPError as exc:
        if exc.code == 403 and os.environ.get("MODE") == "test":
            print(check_model_access(key), flush=True)
        raise RuntimeError(f"Gemini TTS HTTP {exc.code}. {http_failure(exc)}") from None
    except (OSError, ValueError):
        raise RuntimeError("Gemini TTS connection or response failed. Check the Actions secret and retry.") from None

    try:
        if result.get("status", "completed") != "completed":
            raise ValueError
        blocks = [part["data"] for step in result["steps"] if step["type"] == "model_output"
                  for part in step["content"] if part["type"] == "audio"]
        if len(blocks) != 1:
            raise ValueError
        raw = base64.b64decode(blocks[0], validate=True)
        with wave.open(io.BytesIO(raw), "rb") as wav:
            if (wav.getframerate(), wav.getnchannels(), wav.getsampwidth()) != (SR, 1, 2):
                raise ValueError
            frames = wav.readframes(wav.getnframes())
            if len(frames) != 2 * wav.getnframes():
                raise ValueError
    except (KeyError, TypeError, ValueError, AttributeError, EOFError, wave.Error, binascii.Error):
        raise RuntimeError("Gemini did not return one complete 24 kHz mono narration WAV.") from None
    return np.frombuffer(frames, dtype="<i2").astype(np.float64) / 32768


def estimate_spans(audio, lines):
    """Hindi Katha alignment. Prefer pauses near the expected Hindi line lengths."""
    hop = SR // 100
    n = len(audio) // hop
    if n < 15 * len(lines) or np.max(np.abs(audio)) < 0.001:
        raise ValueError("No usable Hindi speech in the recording.")
    energy = np.sqrt(np.mean(audio[:n*hop].reshape(n, hop)**2, axis=1))
    active = np.flatnonzero(energy > 0.035 * np.percentile(energy, 99))
    if not len(active):
        raise ValueError("Silent narration.")
    begin, end = max(0, active[0]-2), min(n, active[-1]+6)
    if end - begin < 100 * sum(len(line["say"].split()) for line in lines) / 6:
        raise ValueError("Hindi take is too short for this script. Check for missing speech.")

    # Choose every break together so a long pause inside a sentence need not end a shot.
    penalties = {k: 1.8 for k in range(begin+15, end-14, 5)}
    for left, right in zip(active, active[1:]):
        if right-left >= 7:
            penalties[(left+right)//2] = max(0, 1.2 - (right-left)/32)
    penalties[begin] = penalties[end] = 0
    points = np.array(sorted(penalties))
    weights = np.array([len(line["say"].replace(" ", "")) + 4 for line in lines])
    costs = np.full(len(points), np.inf)
    costs[0] = 0
    history = []
    for target in weights * (end-begin) / weights.sum():
        current = np.full(len(points), np.inf)
        prev = np.zeros(len(points), dtype=int)
        for j, point in enumerate(points):
            start, stop = np.searchsorted(points, [point-max(3*target, 60), point-14])
            if start >= stop:
                continue
            errors = (point-points[start:stop]-target) / max(15, target*0.32)
            options = costs[start:stop] + errors**2
            choice = np.argmin(options)
            prev[j] = start + choice
            current[j] = options[choice] + penalties[point]
        costs = current
        history.append(prev)
    if not np.isfinite(costs[-1]):
        raise ValueError("Unable to align Hindi speech with the shots.")
    j = len(points)-1
    spans = []
    for prev in reversed(history):
        a, b = points[prev[j]], points[j]
        speech = active[(active >= a) & (active < b)]
        if not len(speech):
            raise ValueError("No speech for a shot. Check the Hindi take.")
        spans.append((max(a, speech[0]-2)/100, min(b, speech[-1]+6)/100))
        j = prev[j]
    return spans[::-1]


def narrate(work, key):
    script = json.loads((work / "script.json").read_text(encoding="utf-8"))
    lines = script["lines"]
    audio = synthesize(transcript(lines), key)
    spans = estimate_spans(audio, lines)
    # Keep the take continuous. English word anchors are estimated inside each Hindi line.
    lead = float(script.get("lead", 0.4))
    outro = float(script.get("outro", 0.9))
    audio = np.pad(audio, (round(lead * SR), round(outro * SR)))
    duration = round(len(audio) / SR, 3)
    timings = {"duration": duration, "voice": VOICE, "model": MODEL, "language": "hi",
               "lines": [{"i": i, "text": row["text"], "say": row["say"],
                          "start": round(lead + a, 3), "end": round(lead + b, 3)}
                         for i, (row, (a, b)) in enumerate(zip(lines, spans))]}
    data = work / "data"
    data.mkdir(exist_ok=True)
    wavfile.write(data / "narration.wav", SR, (audio * (0.87 * 32767 / np.max(np.abs(audio)))).astype(np.int16))
    (data / "lines.json").write_text(json.dumps(timings, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Hindi narration: {VOICE}, {duration:.2f}s, {len(lines)} cuts. Shot and sound timings estimated.")
