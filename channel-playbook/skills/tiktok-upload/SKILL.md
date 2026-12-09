---
name: tiktok-upload
description: Send a finished Short to the boss's TikTok account as a draft (TikTok inbox) with its caption ready to paste. Use when the user says "upload it to TikTok", "send the Short to TikTok", runs /tiktok-upload, or after a Short is finished and uploaded to YouTube.
---

# TikTok upload (draft to inbox)

**Boss's preference (2026-11-10): until the Production app is approved, do NOT send drafts to the phone inbox.** The boss hates managing TikTok on the phone and uploads from the computer in TikTok Studio on the web (tiktok.com/tiktokstudio/upload, in their private browser window). For each finished Short, give the MP4 path and the caption from `tiktok-caption.md` in a copy-ready block instead. Use the inbox upload below only if the boss asks for it. After approval, offer Direct Post (captions sent by the API, posts straight from the PC), which needs a revision adding the `video.publish` scope.

Uses TikTok's official Content Posting API in **inbox/draft mode**: the MP4 lands in the TikTok app's inbox, then the boss opens it, adds sound, pastes the caption and posts. Nothing posts automatically. Script: `~/.claude/skills/tiktok-upload/upload.py` (standard library only).

It reads from the Short's folder (`video-scripts/<slug>/short/`):
- the one `.mp4` in the folder
- `tiktok-caption.md`: the caption. **Rule:** every TikTok caption links the YouTube LONG video ("Full video on YouTube: youtu.be/<id>"), plus hashtags. Lines starting with `#` followed by a space are treated as headings and skipped, so write hashtags inline (`#3dprinting #petg`). Write this file first if it's missing.

## Steps
1. **Always ask first** (it sends content to TikTok): confirm which Short.
2. Dry run and show the summary: `python ~/.claude/skills/tiktok-upload/upload.py --folder "<short folder>" --dry-run`
3. Upload: `python ~/.claude/skills/tiktok-upload/upload.py --folder "<short folder>"`
4. Report `UPLOAD_OK` and remind the boss: open TikTok, tap the inbox notification, then edit, add sound, paste the caption (already on the clipboard), and post. The script writes `tiktok-uploaded.json` and refuses a second upload of the same folder unless `--force` is passed.

## Errors
- `key file not found` / `put your Client key...`: fill `%USERPROFILE%\.tiktok-upload\client.json` (setup step 3).
- `not signed in yet` / `sign-in expired`: `python ~/.claude/skills/tiktok-upload/upload.py --auth-only`, then the boss approves in the browser.
- `scope_not_authorized` / `unaudited_client...`: the app's scopes or Sandbox test user aren't set up; see setup.
- `spam_risk_too_many_pending_share`: too many drafts waiting in the inbox (max 5 per 24 h). Post or delete some in the app.

## One-time setup (state as of 2026-11-10)
1. developers.tiktok.com app "Layers Explained Uploader" with **Login Kit** + **Content Posting API**, scopes **user.info.basic** and **video.upload** only. Website, terms and privacy pages: https://member-x.github.io/tiktok-app-pages/ (repo Member-X/tiktok-app-pages; URL prefix verified with the signature file, which must stay in the repo).
2. The app platform is **Desktop**. Login Kit's Desktop redirect URI is `http://127.0.0.1:8765/callback` (TikTok only allows localhost/127.0.0.1 for Desktop). The script uses PKCE with a hex SHA-256 challenge, which Desktop requires. Click **Apply changes** in the portal after any edit, because unsaved settings show up as `unauthorized_client` / `client_key` errors. callback.html on the site is no longer used.
   Sign-in: `upload.py --auth-only --no-browser`, then open `127.0.0.1:8765/start` in the browser window that's signed in as thelayersexplained (the boss uses a private window). Signed in OK 2026-11-10 as "The Layers Explained-TV".
3. Sandbox: add the boss's TikTok account as a target/test user. Put the Sandbox **Client key** and **Client secret** in `%USERPROFILE%\.tiktok-upload\client.json`. Never paste the secret into chat or the repo. After the app is approved, swap in the Production key/secret and run --auth-only again.
4. `python ~/.claude/skills/tiktok-upload/upload.py --auth-only`
5. App review: needs a demo video of the full flow (sign-in, approve, upload, draft in inbox) recorded in Sandbox, plus the scope explanation text.
