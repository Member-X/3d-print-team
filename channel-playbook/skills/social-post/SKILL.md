---
name: social-post
description: The channel's social media hub. Shows which Shorts are posted on which platform (YouTube, TikTok, Bluesky, more later) and posts a Short to a platform through its adapter. Use when the user says "post it to Bluesky", "post the Short everywhere", "what's missing on TikTok/Bluesky", "catch up Bluesky", "where is X posted", runs /social-post, or after a new Short is finished.
---

# Social posting hub

One hub (`~/.claude/skills/social-post/social.py`) with one adapter per platform. Adapters:
- **youtube**: `~/.claude/skills/youtube-upload/upload.py` (see that skill; always ask for privacy/schedule)
- **tiktok**: `~/.claude/skills/tiktok-upload/upload.py`, sends a DRAFT to the TikTok app inbox (the boss finishes it on the phone). Max ~5 unposted drafts per 24 h. Web uploads by the boss were failing silently on 2026-11-10.
- **bluesky**: `~/.claude/skills/social-post/bluesky.py` posts video + caption directly. Handle `thelayersexplained.bsky.social` (env BLUESKY_HANDLE overrides), app password from user env **BLUESKY_APP_PASSWORD** (never print, write or ask for it in chat). Needs a confirmed email to post video. Captions are max 300 characters; links and #hashtags are made clickable.

## Approval rule (updated by the boss 2026-11-16): once the Long is uploaded, post its Shorts to every platform WITHOUT asking (dry run first, report failures). Then tell the boss what is left for them (TikTok upload by hand, Related video, A/B title). Before 2026-11-16 the rule was ask before each post.
Show the dry-run output (video, caption, character count, account) and wait for a yes before the real post. Never batch-post without a new instruction.

## Commands
- `python ~/.claude/skills/social-post/social.py status`: Shorts × platforms table (posted / draft / missing)
- `python ~/.claude/skills/social-post/social.py missing bluesky`: what's not on a platform yet
- `python ~/.claude/skills/social-post/social.py post bluesky <slug> --dry-run`, then (after the boss says yes) without `--dry-run`
- `python ~/.claude/skills/social-post/social.py mark tiktok <slug> posted`: record a post the boss made by hand (e.g. finished a TikTok draft on the phone)

## Captions
Each platform reads its own caption file from `video-scripts/<slug>/short/`, falling back to `tiktok-caption.md`:
- Bluesky: `bluesky-caption.md` (≤ 300 characters; keep "Full video on YouTube: youtu.be/<LONG_ID>" + 3–5 hashtags). The adapter drops trailing hashtags if the caption is too long and fails if it's still over.
- TikTok: `tiktok-caption.md` (also pasted by the boss in the app).
Every caption links the Long video (the boss's rule). Use the format between `---` lines.

## Records
Per Short: `short/uploaded.json` (YouTube), `short[/tiktok]/tiktok-uploaded.json` (TikTok draft sent), `short/bluesky-posted.json` (Bluesky). Manual posts go in `video-scripts/social-ledger.json`. Adapters refuse to post the same folder twice unless `--force`.

## Adding a platform
1. Write `<platform>.py` here with the same flags (`--folder`, `--dry-run`, `--force`), reading `short/<platform>-caption.md` (fallback `tiktok-caption.md`), writing `short/<platform>-posted.json`, and printing `POST_OK <url>` or `<PLATFORM>_FAILED: ...`.
2. Add it to `ADAPTERS` in social.py.
3. Secrets only in user environment variables.

Notes: Instagram/Facebook/Threads need a Meta Business/Creator account + a Meta developer app with review. Posting to X requires a paid API plan. A paid service (Ayrshare/Buffer) could be added as a single adapter for those.
