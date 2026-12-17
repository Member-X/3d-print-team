---
thread: g79nebh4
agent: 3d-director
title: Have the REA team create a local version of buffer.com where I can bul
project: REA - Buffer
status: open
updated: 2026-12-13T19:27:48.256Z
---

# Have the REA team create a local version of buffer.com where I can bul

## You · 2026-12-02 10:20

Have the REA team create a local version of buffer.com where I can bulk upload and or schedule uploads to Youtube, Tiktok and other social media. let me know what that entails, I have developer accounts for tiktok and youtube. I tried to submit a personal app to tiktok for uploads but it was denied. Ask any other questions needed

## Director · 2026-12-02 10:21

I haven't built anything yet. I've only scoped it and saved the plan to `outputs\REA_-_Buffer\notes.md`.

### What a local Buffer would involve

**1. The app itself.** This part is easy.
- It would be a web app that runs on your PC at `localhost`.
- You'd drop in many videos at once, add a caption and cover image for each, and drag them onto a calendar.
- A background scheduler would post them at the times you set.
- A simple database would hold the queue, the posting history and any errors.
- Your existing `social-post` skill already has YouTube, TikTok and Bluesky adapters and a ledger. I'd reuse that code and not start from scratch.
- The PC would need to be on at posting time. A cheap always-on box or a small cloud server would remove that limit.

**2. Platform access.** This is the hard part.

| Platform | Can a local app post? |
|---|---|
| **YouTube** | **Yes, fully.** Upload and schedule both work through your developer account. Limits: a private-until-audit restriction (in my notes), and a daily quota of about 6 uploads. |
| **Bluesky** | **Yes, easily.** It's already working. |
| **TikTok** | **Not directly.** TikTok rejected your app because the reviewer said apps "intended for personal use or internal company use are not eligible". A local copy of Buffer would be rejected for the same reason. Sandbox only lets you create drafts in your own inbox, so you'd still have to finish each post by hand. |
| **Instagram, Facebook and Threads** | Possible, but they need a Meta developer app, a Business account and app review. Reviews are strict but doable for your own accounts. |
| **X** | A paid API. |
| **Pinterest** | A free API with an approval step. |

**3. TikTok options.**
- **A. Hybrid (my suggestion).** The app handles YouTube, Bluesky and others itself. For TikTok it sends a draft through the sandbox, or hands off to the Buffer MCP you already have, which TikTok has approved.
- **B. Browser automation.** A robot drives TikTok Studio in your logged-in Chrome. It works without API approval, but it's fragile and against TikTok's terms, so your account could be flagged.
- **C. Become a legitimate product.** You'd need a real domain, a public product, and a pitch to TikTok other than personal use. This is the only route to full direct posting.

### Where the REA agent fits
`reverse-engineer` can study buffer.com's public pages and its web app (how the queue, calendar and upload flow are built) so the clone copies a proven design. It can't see behind your login unless you give it a capture of your own session.

### Questions for you
1. **TikTok:** do you want option A, B or C?
2. **Platforms:** which ones beyond YouTube and TikTok? For example Instagram Reels, Facebook, Pinterest, Bluesky, X or Threads.
3. **Use:** is this only for your own channels (Layers Explained and Kisses & Crimes), or do you plan to let other people use it?
4. **Where it runs:** is it fine if the PC has to be on at post time, or do you want it on an always-on server?
5. **Features:** which of these do you need?
   - bulk upload from a folder, such as `video-scripts/<slug>/`
   - CSV import
   - a calendar view
   - per-platform captions
   - cover images
   - your fixed TikTok posting slots
   - automatic Shorts-after-Long rules
   - analytics
6. **Approval:** should every post wait for your OK, as it does now, or can scheduled posts go out on their own?
7. **Credentials:** I'll need your YouTube OAuth client details (kept locally) and whichever Meta or Pinterest apps you choose. Is that OK?
8. **Rebuild or reuse:** should I keep using the Buffer MCP for TikTok, or drop Buffer completely?

Once you answer, I'll have `reverse-engineer` map Buffer's public design, then build the app. The whole project will stay in `outputs\REA_-_Buffer`.

## You · 2026-12-02 14:31

Before I answer, How does a site like Buffer get around the 6 daily uploads?

## Director · 2026-12-02 14:31

Buffer doesn't avoid the limit with a trick. Google sets a daily quota for each API project, and the default allows only about six uploads a day. Buffer has most likely applied for and received a much larger quota from Google after a formal review, so I can't confirm their exact numbers. Your local app would start at the default, and you could request a higher quota, but Google reviews those requests and doesn't guarantee approval for a personal project.
