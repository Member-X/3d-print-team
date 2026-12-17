---
name: release-video
description: Take an APPROVED Long video and its 3 Shorts from "finished MP4s" to "everything scheduled" on YouTube, Bluesky and TikTok (via Buffer), with thumbnail, covers, descriptions, captions and memory updated. Use when the user approves a Long ("that looks fine", "approved", "ship it"), says "release it", "upload and schedule", or runs /release-video.
---

# Release a video (Long + 3 Shorts)

Channel rules live in `channel-playbook/STYLE_GUIDE.md`; read it once per session. This skill is the order of work and the checks.
Paths below are relative to the repo root (`3d-print-team/`). `<slug>` = the project folder `video-scripts/<slug>/`.

## 0. Preconditions (stop and fix if any fail)
- The user approved the Long after watching it. Every Short was reviewed frame by frame (STYLE_GUIDE "Review checklist"); don't show or ship an unreviewed render.
- Long ≥ 8:00 (YouTube mid-rolls). Each Short ≤ 60 s and vertical 1080x1920. Run `tools/review/final_check.sh` on every MP4.

## 1. Artwork
- **Long thumbnail**: 1280x720, saved as `<slug>/<Name>_Thumbnail.jpg` + `.png` (upload.py looks for "Thumbnail" in the name). Bold 2–4 word text on one side, the finished object large on the other, real footage frame (no AI art).
- **Short covers**: 1080x1920 `<short>/<Name>_Short_Cover.jpg`: cover text from the Short's script on top, a 4:5 frame below. Template: `pipeline/layerling-demo/shorts/make_art.py`.
- Look at every image before moving on (cut-off text, UI chrome in the corner, the object filling the frame).

## 2. Text files (formats: see `examples/stacking-box-tutorial/`)
- `<slug>/youtube-description.md`: `## Title` (≤ 100 chars, no `<` `>`), `## Description` between `---` lines (1-paragraph summary → CHAPTERS → QUICK NOTES → companion video links → Layerling link → 3 hashtags), `## Tags` (comma list, ≤ 500 chars).
  - **Chapters must be real**: take each section's start from `<voice>-held.sections.json` (or the .srt), first one `0:00`, ≥ 3 chapters, each ≥ 10 s.
  - Every "linked in the description" line in the narration needs its link here. Find past video IDs in their `uploaded.json`.
- Each Short folder: `youtube-description.md` (title ends `#Shorts`), `tiktok-caption.md`, `bluesky-caption.md` (≤ 300 chars incl. link). Captions use the placeholder `LONG_ID` until the Long exists.

## 3. Ask once, then upload
Ask the user one question with a concrete proposal: Long date/time + the 3 Shorts' dates/times. Look at what is already scheduled first (`uploaded.json` files, the release dashboard) so dates don't collide. House pattern: Long 8 AM; Short 1 same day, Shorts 2 and 3 every 2 days, 1 PM or 8 PM.
After the yes:
1. `python ~/.claude/skills/youtube-upload/upload.py --folder "<slug>" --dry-run`, then the real run with `--publish-at YYYY-MM-DDTHH:MM` (local time).
2. **Verify the channel** the video landed on (the Data API `videos.list` with a token for that channel, or Studio). One past batch went to the wrong channel because the token had been re-authorised on the other channel.
3. Replace `LONG_ID` in all Short captions/descriptions with the new ID.
4. Upload each Short with its own `--publish-at`. Record IDs (upload.py writes `uploaded.json`).

## 4. Bluesky (no further asking: "Shorts follow the Long" rule)
- Dry run once: `python ~/.claude/skills/social-post/bluesky.py --folder "<short>" --dry-run`.
- For each Short: `tools/release/bluesky_task.ps1 -Name <abbr>-short<N> -Folder "<short>" -At "<release + 5 min>"`.
- Print the tasks and check the Execute path ends in `\<name>.cmd`.

## 4b. Related video on each Short (automated since 2026-12-17)
YouTube has no API for it, so `tools/release/set-related.mjs` sets it in Studio through Chrome, using the signed-in profile `D:\ClaudeWork\studio-profile` (channel owner signs in once; no other window may have that profile open).
- Studio's picker only lists PUBLIC videos, so it can only run once the Long is live. It works on private/scheduled Shorts.
- Register one Windows task per release, Long publish time + 30 min:
  `Register-ScheduledTask "Layers Related video <abbr>"` running `pwsh -NoProfile -WindowStyle Hidden -File tools/release/set-related-batch.ps1 -Long <LONG_ID> -Shorts <id1>,<id2>,<id3> -Name <abbr>` (trigger -Once at that time, -StartWhenAvailable).
- The batch runs headless (normal Chrome user agent; Studio blocks "HeadlessChrome"), tries each Short 3 times, logs to `related-logs/<abbr>.log`, and pops up a message if one fails.
- One-off / test: `node tools/release/set-related.mjs <shortId> <longId> <shotDir>` (dry run), add `--save` to save.
- Verify any time: `check_related.py` lists public Shorts whose Related video is missing or wrong.

## 5. TikTok via Buffer (claude.ai Buffer connector)
- Upload the MP4s to the hosting release: `gh release upload tiktok-media <mp4s> --repo Member-X/tiktok-app-pages --clobber`; HEAD-check each URL returns 200.
- `list_posts` for the TikTok channel (status scheduled + draft). Free plan: **10 scheduled per channel**; drafts don't count.
- Slots: Mon/Sun 9–10 AM, Tue 7–8 AM, Fri 8–9 PM, Sat 7–8 PM (ET), the first free ones after the YouTube release, one Short per slot.
- `create_post`: channelId, schedulingType automatic, mode customScheduled, dueAt with ET offset, text = caption between the `---` lines, assets `[{video:{url, metadata:{thumbnailOffset:1500}}}]`. If the queue is full use `saveToDraft: true` and add the draft IDs to the open to-do list. The cloud task "Layers TikTok Buffer queue filler" (every 3 h) switches drafts to scheduled at their stored times as room frees up; a draft whose time passed stays a draft and needs a new time.

## 6. Bookkeeping
- Project memory: IDs, times, Bluesky task names, TikTok post/draft IDs. One-line update in the memory index.
- Open to-do list: the Related-video task name and time (step 4b), TikTok drafts waiting for queue space, media to delete from the release after posts send.
- Offer to clean up raw footage/renders once the Long is live (ask per batch, the dev drive is small).

## 7. Report to the user
A table: video, goes-live time, link. Then a short "what you need to do" list (anything that failed; Related videos are set by the step 4b task). Report failures as failures; never retry a publish blindly.
