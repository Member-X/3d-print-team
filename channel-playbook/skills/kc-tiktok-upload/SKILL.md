---
name: kc-tiktok-upload
description: Schedule released Kisses & Crimes episodes on TikTok (kisses.and.crimes), through Buffer (hands-off, default) or TikTok Studio (backup). Use when the user says "put the K&C videos on TikTok", "catch TikTok up", "queue the next story on TikTok", "are all the episodes on TikTok", or runs /kc-tiktok-upload. Not for The Layers Explained Shorts (see social-post).
---

# Kisses & Crimes to TikTok

## 1. Find what is missing
- **Released:** public videos on the K&C YouTube channel with "· Episode N:" in the title (full-story Longs do not go to TikTok). The uploads playlist SKIPS videos: merge it with every channel playlist and the ids in `H:\ClaudeStuff\release-dashboard\history.json`, and check the public count against the channel's videoCount. Read-only token: `~/.youtube-upload/token-kisses-crimes-analytics.json`.
- **On TikTok:** Buffer `list_posts` (organization `6b0746fa73504886c91f8ea9`, channel `6b0778d58541f09ecba6dbc2`) PLUS the TikTok Studio post list (https://www.tiktok.com/tiktokstudio/content). Studio posts do not show in Buffer. Scheduled ones show a blue date badge.
- Order: English first, oldest story first, 2 a day at 7:00 AM and 3:00 PM Eastern.

## 2. Build the batch folder
`E:\Claude\MicroDrama\_to-upload\<YYYY-MM-DD>_tiktok-<story>\`: copy the MP4s (keep names; archived stories are under `I:\Kisses Archive\<story>\episodes\`) and write `captions-and-times.md`. Captions are the text between the `---` lines of each episode's `tiktok-caption.md` (in `E:\Claude\MicroDrama\<story>\episodes\ep*\`).

## Approval
Show the list (episodes, captions, times) and get one yes for the whole batch. That yes covers the GitHub upload and the scheduling. It does not cover anything not on the list, or TikTok's "Post now".

## 3A. Buffer (default, nothing for the user to click)
1. `gh release upload tiktok-media <files> --repo Member-X/tiktok-app-pages --clobber` (public download links).
2. For each file: Buffer `upload_asset` with `organizationId` and `url` = `https://github.com/Member-X/tiktok-app-pages/releases/download/tiktok-media/<file>`. Note the asset id.
   - "requires additional permissions" means the user must disconnect and reconnect Buffer in connector settings.
3. `create_post`: channelId above, `schedulingType` automatic, `mode` customScheduled, `dueAt` with the Eastern offset (-05:00 winter, -04:00 summer), `text` = caption, `assets` = `[{"video":{"id":"<asset id>","metadata":{"thumbnailOffset":2500}}}]`.
4. Check each reply says `status: scheduled`.
- Limit: **10 scheduled posts per channel**. Queue only what fits; save the rest for when posts have sent (note it in open_todos).
- After a post shows `sent`: `gh release delete-asset tiktok-media <file> --repo Member-X/tiktok-app-pages -y`.

## 3B. TikTok Studio (backup; Claude in Chrome)
One video per upload. The extension's `file_upload` stops at 10 MB, so **the user picks each file**: they click **Select video** in the tab inside Claude's tab group, then say "ready".

Screen positions below were seen at 1388x825. Take a screenshot and check before trusting them.
1. https://www.tiktok.com/tiktokstudio/upload (avatar top right must be the lips-and-knife K&C picture). Leave the "video you were editing wasn't saved" banner alone.
2. Description starts as the file name: click it, ctrl+a, type the caption with a trailing space, click the "Details" heading to close hashtag suggestions.
3. Cover: **Edit cover**, drag the frame selector to a bright frame showing a character, screenshot to check, **Save**.
4. Scroll down. **When to post** defaults to Now: pick **Schedule**. The first time ever, a popup asks to save the video on TikTok's servers: ask the user before clicking Allow.
5. Date: open the date box, click the day (for next month use the arrow at the top right of the calendar; 30 days ahead was offered on 2026-12-24). Time: open the time box, scroll the hour and minute columns separately, then screenshot and confirm the value (the default time moves, so do not rely on a fixed number of ticks).
6. Who can see: Everyone.
7. Checks: turn **Music copyright check** on if it is off. If **Content check lite** already says "No issues found", schedule. If it is still running (it can say about 10 minutes), **turn the Content check lite toggle off** and press Schedule; no popup appears then (user's choice, 2026-12-24: the videos are original). The content check has a daily limit (hit on 2026-12-24 after many uploads): the toggle is greyed out, so just schedule. The music check sometimes turns itself on a few seconds after the page settles, so wait, take a screenshot, and only then click it.
8. Click **Schedule**.
   - If nothing happens, look for the toast **"You can only schedule up to 30 posts."** (seen 2026-12-24 after 45+ videos scheduled that day; the post list held 50 scheduled, so it may be a daily cap, not confirmed). Stop and try again the next day. Do not use `navigate force` over an unscheduled upload without telling the user.
   - A "Continue to post?" popup means the check is still running. Its button says **Post now**: NEVER click it. Cancel, wait, press Schedule again.
9. Reload the post list and confirm the episode shows the right date badge before the next one.

Stop and tell the user if a check flags something, a human check appears, or the screen does not match.

## Finish
Report what is scheduled, what is left, and when to top up.

Indonesian episodes: post 12:00 AM and 8:00 AM Eastern (noon and 8 PM Jakarta), clear of the English 7 AM / 3 PM. Captions: series, episode number and title, the Indonesian description, a next-episode line, hashtags.

## Not tried
Playwright's `browser_file_upload` might pick large files itself (needs its own TikTok sign-in; TikTok may challenge it).
