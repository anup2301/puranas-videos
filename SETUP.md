# Daily Shorts setup

## Hindi narration

1. Create a Gemini API key in [Google AI Studio](https://aistudio.google.com/apikey) for a project with access to [Gemini Flash TTS](https://ai.google.dev/gemini-api/docs/speech-generation). Check the project's quota and billing in AI Studio.
2. Open [New repository secret](https://github.com/anup2301/puranas-videos/settings/secrets/actions/new). Enter `GEMINI_API_KEY` under **Name**. Paste just the key under **Secret**, then choose **Add secret**. If the name already exists, use [Update secret](https://github.com/anup2301/puranas-videos/settings/secrets/actions). Keep it out of files, workflow inputs, repository variables and chat.
3. Open [Daily Purana stories](https://github.com/anup2301/puranas-videos/actions/workflows/daily.yml). Choose **Run workflow** on **main**, select **test**, and leave the story field blank for `017-hanuman-sun`. Download the **rendered** artifact from the finished run. Listen for Hindi, check that captions and action line up, and confirm the ending is complete. This uses one speech request and leaves the queue, staged media and social accounts alone.

The key is passed to the render step as an environment secret. GitHub sends the Hindi transcript and voice directions to Gemini. The request selects Charon. The story's English caption text stays in the renderer. Missing keys, refused requests, unusable audio and missing Hindi lines stop the render. Check the Actions run for a short error. Resolve key access or quota before retrying.

## 1. Write a bilingual story

Each shot in `script.en.json` has one Hindi line and matching English captions. For example,

```json
{"say":"उन्हें लगा, ये तो कोई फल है!", "text":"He thought it was a fruit!", "caps":"He *thought | it was a *fruit!"}
```

Use Devanagari, spell out numbers and keep the spoken lines in scene order. Write captions in English. Keep the entire narration under 4,000 characters including pause tags. A single performance preserves the narrator's voice. Short pauses between lines guide shot boundaries. English word timing is approximate because Hindi word order differs. The engine honors lead and outro. Internal pauses follow the Hindi performance.

**Delivery.** Make.com reads the existing English metadata and media paths. The scheduled workflow stages the next pending story. The external upload automation controls YouTube posting time. Mode **post** may publish immediately and must never be used as a voice test. No changes to posting accounts or schedule are needed for the new voice.

## 2. Facebook Page + Instagram Reels (free, direct API)
1. developers.facebook.com > My Apps > Create App (type Business). Add the Facebook Login product if asked. Keep the app in Development mode (works for your own Page and Instagram because you are the app admin).
2. Your Instagram must be a Business/Professional account linked to your Facebook Page (you already did this).
3. Tools > Graph API Explorer. Pick your app. Click "Get User Access Token" and tick: `pages_show_list`, `pages_read_engagement`, `pages_manage_posts`, `publish_video`, `instagram_basic`, `instagram_content_publish`, `business_management`. Choose your Page when asked. Copy the token.
4. On your computer: `python scripts/meta_token.py APP_ID APP_SECRET THAT_TOKEN`. It prints your Page id, your Instagram business id and a long-lived PAGE token.
5. GitHub repo > Settings > Secrets and variables > Actions > New repository secret: `FB_PAGE_TOKEN` = the page token. (The Page id and Instagram id are read from the token automatically; you do not need to add them.)
Meta changes its screens and permission names often. If a step differs, tell Claude what you see.

## 3. Legacy Zapier instructions for alternate setups
The pipeline writes `media/latest.json`, `latest-en.mp4` and `thumb-en.png` to this repo before 21:00 IST.
Create one Zap on zapier.com:
- Trigger: **Schedule by Zapier**, every day at 9:00 PM (your time zone: Asia/Kolkata).
- Action 1: **Code by Zapier** (Run Python): fetch `https://raw.githubusercontent.com/anup2301/puranas-videos/main/media/latest.json` with `requests`, return `en_title, en_description, en_video, en_thumbnail` (and tags).
- Action 2: **YouTube > Upload Video**: video URL = `en_video`, title, description, Privacy = Public, Category = Education, Made for kids = No.
- Action 3: **YouTube > Update Video Thumbnail**: video id from action 2, thumbnail = `en_thumbnail`.
Free Zapier plan = 100 tasks/month. This Zap uses 3 tasks a day = about 90 a month (one bilingual video), so it fits as long as nothing else uses your Zapier tasks (so I cannot also post by chat on the same account). Check zapier.com/pricing, plans change.
Alternative, fully free but slower to start: apply for Google's YouTube API compliance audit, then add secrets `YT_CLIENT_ID`, `YT_CLIENT_SECRET`, `YT_REFRESH_TOKEN` and the pipeline uploads (with thumbnails) by itself. Until the audit passes, API uploads are locked private.

## 4. Switch on daily posting
Repo > Settings > Secrets and variables > Actions > Variables > New variable `PUBLISH` = `true`. This variable controls explicit post runs. Staging can still feed the external uploader.

## 5. Feeding the queue
`queue.json` lists story ids in order; the daily job posts the first `pending` one and marks it `done`. When the queue is empty the job fails with "QUEUE EMPTY" (you get an email): ask Claude for the next batch. Claude writes each story as a folder `stories/<id>/` (story.json, the bilingual script.en.json, shots.js), checks the facts against sources, and adds the id to the queue. A series posts one part per day.

## 6. The Zap's dispatch (exact 9:00 PM posting to Facebook + Instagram)
Create a fine-grained GitHub token for ONLY this repo with **Actions: Read and write** (nothing else). In the Zap's Code step, after computing `go`, add:
```python
import requests
TOKEN = "PASTE_THE_FINE_GRAINED_TOKEN_HERE"
if output["go"] == "yes":
    requests.post("https://api.github.com/repos/anup2301/puranas-videos/actions/workflows/daily.yml/dispatches",
        headers={"Authorization": "Bearer " + TOKEN, "Accept": "application/vnd.github+json"},
        json={"ref": "main", "inputs": {"mode": "post"}})
```
Without this step nothing posts to Facebook/Instagram (unless the repo variable `POST_FROM_SCHEDULE` is `true`, which posts at whatever time GitHub happens to run, usually at night).
