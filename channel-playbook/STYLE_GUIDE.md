# Channel style guide

Every rule here came from the channel owner reviewing a real video and correcting it. Skills and agents follow this file. If a rule changes, change it here (and in the agent's memory) so the next video gets it.

Two channels share the pipeline:
- **Layers Explained** (YouTube TheLayersExplained-TV, TikTok @thelayersexplained, Bluesky thelayersexplained.bsky.social): 3D printing education, made for the wider community, not just the owner's printers. Two formats: narrated explainers (Remotion motion graphics or sketch style) and screen-recorded **Layerling** CAD demos.
- **Kisses & Crimes** (YouTube + TikTok kisses.and.crimes): illustrated micro-drama Shorts. Its own pipeline and README live in `E:\Claude\MicroDrama`. See the section at the end.

---

## 1. Formats and lengths (Layers Explained)
- **Every video = one Long + 3 Shorts.** Don't ask about length.
- **Long ≥ 8:00** so YouTube allows mid-roll ads. Aim for the voiceover at **8:10 or more**. If it's short, add real content (more steps, a real tip), never filler.
- **Shorts**: 40–60 s, vertical 1080x1920. Each one has its own hook and one strongest point, and ends on the same item it showed in the hook. Close with "full video on the channel". **No like/share/subscribe in Shorts.**
- **Early like-ask** (Longs): right after the first real payoff, about 2–3 min in, ask for a like in one or two sentences ("If you're finding this useful so far, give the video a like. It really helps the channel grow, and it means a lot to us."), with a small like pill on screen. Many viewers leave before the outro. Not in Shorts.
- **Long outro** asks for **like, share AND subscribe**. Keep it even with the early ask.
- Shorts are released 1–2 days apart after the Long (see the release-video skill).

## 2. Words
- Say **"filament"**, not "plastic", for the printing material. Write **"hot end"** (two words; TTS mangles "hotend").
- **Temperatures: Fahrenheit first**, then Celsius, in narration ("about 140 Fahrenheit, that's about 60 Celsius") and on screen ("140°F / 60°C").
- **US wording**, even with the UK voice: "counter-clockwise", "color", "organizer".
- **Plain language.** Name things plainly, and explain a technical term once the first time it appears.
- **No behind-the-scenes references.** Never mention things viewers didn't see: AI concept images, the source video an idea came from, tools used to make the video.
- **Don't assume viewers sell** their prints. No selling, licensing or "AI copyright" warnings unless the video is about selling.
- Don't scope advice to the owner's own printers. The audience is everyone.
- No caption (.srt) uploads to YouTube; the owner said no. Still proofread names and numbers.
- Run the humanizer + stop-slop pass on every script: no "not X, it's Y", no one-line dramatic closers, no forced threes, no em dashes, sentences under ~25 words.

## 3. Voice
- Narration must sound **upbeat**. Default Layerling/explainer voice: **ryan-uk-hd** (Azure HD, about 188 wpm). Kokoro "heart-kore" (Kory) is the free fallback. Caleb was too flat and his trial ended 2026-12-19 (lower retention, likes and subs than Ryan); don't use him.
- Fix mispronunciations in `tools/voice/pronunciations.json` (examples: IKEA = "eye-key-yah", Skådis = "Skay-diss"), then re-voice.
- **Stop after voicing.** The owner listens to the voiceover before any video is built.
- To fix one word, splice a newly voiced sentence into the old wav if it fits. That keeps every timing.

## 4. Fact checking (every script, Shorts too)
Three checks run in parallel before a script is shown as ready: **Codex/OpenAI** (`scriptforge/codex_factcheck.py`), **one Claude fact-checker**, and an **independent reviewer**. The reviewer also greps earlier scripts in `video-scripts/*/*.md` for contradictions. Fix MUST items and soften SHOULD items. A missed fact (PETG moisture) is why this exists.

## 5. Openings and structure
- **Payoff by 0:20–0:30.** Show the first real step or result early. A comparison video states the result in the hook.
- **Numbers on screen.** Dimensions and settings viewers might copy go in big, brief overlays or a summary card. The narration explains *why* instead of reading every number aloud.
- Lead each Short with its strongest visual in the first 1.5 s.
- Titles lead with the outcome, not a tool list in parentheses. Buyer-intent, comparison and troubleshooting topics have outperformed CAD builds. Test them.

## 6. Layerling demo rules (screen-recorded CAD)
1. **Show what is said.** Every "see the …" gets a camera move that shows it clearly: a straight-on view plus a real zoom. A part called "too long for the bed" must visibly overhang the 256 mm plate.
2. **Action in sync with the words.** The recorder's `say("phrase")` marks plus `gen_timeline.py` warp each step onto its sentence. A single speed-up across a clip drifts; don't do that.
3. **Hold on the result.** Each demo section ends on about 3.5 s of the finished design (a slow orbit), with matching silence added to the voice (`build_hold.py`). Use 0.6 s crossfades between sections, not hard cuts.
4. **Clear the workplane silently** between sections. The narrator never says "clear the workplane".
5. **256 x 256 mm workplane** for every demo (`lib.mjs openEditor`).
6. **Labels go below the cursor**, never over the field or readout being typed into.
7. **Center the design after it's built** (`frameObj`): smooth zoom out, pan, zoom in. No instant view snaps.
8. **No empty viewport** for more than a moment. Show the photo, the big preview or the panel instead.
9. **Point out problems the viewer can see** (a bad trace, a merged pocket) and show the fix.
10. **Give each part its own color**, far from the plate's gold and cream (blue, red, green, purple, teal). Orange and tan parts must be checked against `objbox.py` framing.
11. **Moves go up → across → down.** Nothing ever passes through another part. `collide.mjs checkMove` runs on every slide; a clip with collisions > 0 is fixed before the edit.
12. **Close-ups use `zoomCorner`**: 5-tick steps, re-centering after each, about 14 ticks total. Camera setup moves are wrapped in `rec.pause()`/`rec.resume()` so the drift is cut out.
13. **See-through previews** (lid preview) are invisible to auto-framing. Frame the stack small and on the left first, then don't reframe while the preview shows.
14. **Section views face the camera**: `flipped: true, showPlane: false`, with the plane placed off any center divider.
15. Don't recommend 1.75 mm filament as pins or dowels; it gets brittle.

## 7. Review checklist (before ANY video is shown to the owner)
Watch the **whole** render as timestamped contact sheets (`tools/review/sheets.sh`, one frame every 3 s). Zoom into doubtful stretches at 1–2 fps (`tools/review/zoom.sh`). Sampling 6 frames is not a review; a lid passing through a box was missed that way.
For every sheet, check:
1. **Collisions.** No part passes through another. Two colors striping together means overlap.
2. **Placement.** Parts end where they really go (lid on box, clips on pins, everything inside the plate, no unexplained leftovers).
3. **Framing.** Nothing is cut off at an edge or hidden behind the toolbar, including during orbits and lifts.
4. **Show what is said.** Each "see the X" has a real close-up of X.
5. **Text.** Captions are readable, labels don't overlap each other or the end card, and there are no stray warnings or blank viewport.
6. **Numbers** (`tools/review/final_check.sh`): length, about -14 LUFS, true peak ≤ -1.5 dBTP.
When handing over, list what was found and fixed. Only call a video ready after a clean full pass.

## 8. Release
- **Always ask before a YouTube upload**: confirm the date and time. Once the Long is confirmed, its Shorts go to every platform without asking again; then give the owner a short to-do list.
- After any re-login, check which channel the upload went to.
- Every video and Short gets `youtube-description.md` (title, description with real chapters, tags). Every Short gets a 1080x1920 cover plus TikTok and Bluesky captions that link the Long.
- TikTok goes through Buffer, in the set time slots. Each Short's **Related video** points to its Long. There is no API for it: `tools/release/set-related-batch.ps1` sets it in Studio through Chrome, as a scheduled task 30 min after the Long goes public (the picker only lists public videos).

## 9. Kisses & Crimes (micro-drama) rules
- Shorts only (no Long + 3 Shorts). The episode number is always on screen and in the title.
- Conflict line + revealing picture in the **first 2 seconds**. Each episode stands alone. Length 90–105 s. End with a spoken next-episode cue that matches the Related video.
- **Each picture shows what that line says**; split a line across two pictures if needed. Use one slow push or pull per picture, with **no animated mouths or blinks**.
- No "motion comic", tool names or credit lines in descriptions or tags.
- Two episodes a day, 8 h apart. Every upload goes into its book's playlist, and English playlists are podcasts. The owner uploads the MP4s by hand (private); the agent then sets titles, descriptions, schedule and playlist through the API.
- Pictures: ComfyUI first, OpenAI only for frames that fail. No Blender (cost).
- Foreign dubs are checked by speech-to-text plus a second-opinion agent, not by the owner.
