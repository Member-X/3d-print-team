---
name: youtube-upload
description: Upload a finished video or Short to the boss's YouTube channel with its title, description, tags and thumbnail from the project folder. Use when the user says "upload it", "post it to YouTube", "schedule the video", runs /youtube-upload, or after ScriptForge step 6 when the video is ready to go up.
---

# YouTube upload

Uploads with the official YouTube upload tool for apps (YouTube Data API v3). The script is `~/.claude/skills/youtube-upload/upload.py`. It reads everything from the project folder (`video-scripts/<slug>/`, or `<slug>/short/` for the Short):
- the one `.mp4` at the top of the folder
- `youtube-description.md` (ScriptForge step 6 format: `## Title`, `## Description` between `---` lines, `## Tags`)
- the thumbnail `.jpg` with "Thumbnail" in its name (main videos only; Shorts can't take a thumbnail through the API, so the user picks the cover frame in the YouTube app)

## Steps
1. **Always ask first** (uploading publishes content): confirm which video(s), and the privacy (private, unlisted, public, or a scheduled time). Default to private if the user doesn't say.
2. Dry run first and show the user the summary it prints:
   `python ~/.claude/skills/youtube-upload/upload.py --folder "<folder>" --dry-run`
   Fix anything it reports (title over 100 characters, tags over 500 characters, `<` or `>` characters, missing files).
3. Upload, in the background for big files:
   `python ~/.claude/skills/youtube-upload/upload.py --folder "<folder>" --privacy private`
   Schedule: `--publish-at 2026-11-10T15:00` (local time; YouTube keeps it private until then).
   Category: `--category 28` Science & Technology (default), `27` Education, `26` Howto & Style.
4. Report the link from `UPLOAD_OK`, the Studio edit link, and whether the thumbnail went on. The script writes `uploaded.json` in the folder and refuses to upload the same folder twice unless `--force` is passed.
5. For a video plus its Short, upload the main video first, then the Short.

## Related video on Shorts
Not in the API. After the Long is public, `channel-playbook/tools/release/set-related-batch.ps1 -Long <id> -Shorts a,b,c -Name <abbr>` sets it in Studio (signed-in Chrome profile D:\ClaudeWork\studio-profile, headless). Schedule it per release; see the release-video skill step 4b. `check_related.py` verifies.

## Errors
- `UPLOAD_FAILED: Google libraries missing`: the user runs `pip install google-api-python-client google-auth-oauthlib google-auth-httplib2` themselves.
- `login file not found`: setup step 4 below wasn't finished.
- Sign-in expired or revoked: run `python ~/.claude/skills/youtube-upload/upload.py --auth-only` and the user signs in again in the browser.
- `THUMBNAIL_FAILED`: the channel needs phone verification at youtube.com/verify, then set the thumbnail in Studio.
- `quotaExceeded`: the free daily limit is about 6 uploads; wait until midnight Pacific time.

## Private-until-reviewed limit
Until Google reviews the app (the "YouTube API Services audit" form), YouTube forces every upload from it to stay **private**, even with `--privacy public` or `--publish-at`. The script prints the privacy YouTube actually gave it. While this limit lasts, tell the user to open the Studio link and set Visibility to Public or Schedule. Once the review passes, the privacy options work as normal.

## One-time setup (already done if `%USERPROFILE%\.youtube-upload\token.json` exists)
1. console.cloud.google.com, signed in with the Google account that owns the channel. Create a project ("YouTube Uploader").
2. APIs & Services > Library > "YouTube Data API v3" > Enable.
3. Google Auth Platform (OAuth consent screen) > Get started: app name, your email, Audience **External**, finish. Then Audience > **Publish app** (otherwise the sign-in expires every 7 days).
4. Clients > Create client > **Desktop app** > Create > Download JSON. Save it as `%USERPROFILE%\.youtube-upload\client_secret.json`.
5. `pip install google-api-python-client google-auth-oauthlib google-auth-httplib2`
6. `python ~/.claude/skills/youtube-upload/upload.py --auth-only`. Sign in, choose the channel, and click Advanced > Go to (app) on the "Google hasn't verified this app" screen (it's the user's own app). Allow.
7. Optional: youtube.com/verify for custom thumbnails, and the audit form to lift the private-only limit.
