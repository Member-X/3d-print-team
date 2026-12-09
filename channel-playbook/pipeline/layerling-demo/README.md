# Layerling demo pipeline (screen-recorded CAD tutorial → Long + 3 Shorts)

This is the reference implementation from the "Stackable boxes" video (Dec 2026). Each new video copies these files into its own places and renames them. The `example-` and stacking-box names show what to rename.

```
script (.md, ## sections) ──voiceover.py──▶ voice .wav + .srt
        │                                         │
        │                     make_sections.py ◀──┘   → <voice>.sections.json   [name, start, end] per ## section
        │                     build_hold.py           → <voice>-held.{wav,srt,sections.json}  (+3.5 s after each demo section)
        ▼
recorder/<video>.mjs (Playwright drives Layerling at :3000 + Layerling MCP)   → footage/<SECTION>.mp4 + .marks.json (+ .collisions.json)
        ▼
edit/gen_timeline.py   warps each clip so every say() mark lands on its words → animation-studio/public/<slug>/*.mp4 + src/<slug>/timeline.ts
edit/<Video>Long.tsx   Remotion composition (registered in animation-studio/src/Root.tsx)
        ▼
tools/release/mix_long.sh  render silent + voice + ducked music → <Name>_Long.mp4
        ▼
tools/review/*.sh  frame-by-frame review  ──▶  owner watches  ──▶  approved
        ▼
shorts/build_shorts.py   Shorts cut from the synced clips by narration phrase (each Short has its own voiceover + .srt)
shorts/make_art.py       thumbnail + Short covers
        ▼
release-video skill
```

## Files
| File | Where it lives in a real project | What it does |
|---|---|---|
| `recorder/lib.mjs` | `layerling-recorder/lib.mjs` | Shared kit. `Layerling` MCP client (spawns Layerling's `scripts/layerling-mcp-server.mjs`), `openEditor` (sets the 256 mm workplane), fake cursor and labels, `clickAt/typeInto/orbit/zoomAt`, and `startRecording` (Chrome DevTools screencast → ffmpeg, with `pause()/resume()`). Playwright is loaded from `growkaz-stickman-studio/node_modules`. |
| `recorder/collide.mjs` (+ `.test.mjs`) | same folder | `checkMove(objects, id, target)` checks a straight move path against every part's bounding box. Every slide helper calls it. |
| `recorder/objbox.py` | same folder | Finds the model in a screenshot (ignores the plate grid). Used by `frameObj`/`zoomCorner`. |
| `recorder/example-sb-long.mjs` | `layerling-recorder/<abbr>-long.mjs` | One scene per voice section. It shows the helpers that work: `say()`, `slide()` (up → across → down + collision check), `frameObj`, `zoomCorner`, `look`, `showcase`, section view, and `rec.pause()` around camera setup. Run `node <file> [SCENE ...]` from `layerling-recorder/`. |
| `voice/make_sections.py` | `video-scripts/<slug>/` | Section start/end times from the script's `##` headings matched to the .srt. |
| `voice/build_hold.py` | `video-scripts/<slug>/` | Adds the 3.5 s holds (and optional mid-section pauses) → the `-held` files the edit uses. |
| `edit/gen_timeline.py` | `animation-studio/src/<slug>/` | Piecewise time-warp of the clips onto the held voice. Writes `timeline.ts`. Re-run after re-recording or re-voicing. |
| `edit/StackBoxLong.tsx` | `animation-studio/src/<slug>/` | Remotion composition: clips, crossfades, section titles, number overlays. Uses `src/adaptive/kit.tsx`. |
| `shorts/build_shorts.py` | `video-scripts/<slug>/` | Per-Short shot list: `(source section, phrase, crop, label)`. Each shot is a 4:5 crop over a blurred fill, with the Short's own voice and captions, yellow labels, and a "FULL VIDEO ON THE CHANNEL" end label (other labels stop before it). Writes `build/sheet.png` for review. `python build_shorts.py <short-key>` |
| `shorts/make_art.py` | `video-scripts/<slug>/` | 1280x720 thumbnail and 1080x1920 covers from frames of the clips. |

## Prerequisites
- Layerling self-hosted and running: `npm run dev` in the Layerling clone (http://127.0.0.1:3000), with its MCP server registered in the repo's `.mcp.json`.
- Node 20+, Python 3 with numpy/scipy/Pillow, ffmpeg/ffprobe on PATH, Git Bash.
- `animation-studio` (`npm install`; Remotion renders with the installed Chrome) and `growkaz-stickman-studio` (`npm install`, for Playwright).

## Per-video checklist
1. Script approved and voiced (ScriptForge) → `make_sections.py` → `build_hold.py`.
2. Copy `example-sb-long.mjs` → write one scene per section, with `say()` at each step, using the style guide §6 rules.
3. Record → check `footage/*.collisions.json` are all 0 → contact-sheet every raw clip.
4. `gen_timeline.py` → composition → `mix_long.sh` → full frame-by-frame review → show the owner.
5. After approval: write and voice the Short scripts → `build_shorts.py` per Short → review each sheet → `make_art.py` → the release-video skill.

## Hard-won gotchas
- Shell: long Bash commands sometimes get rejected; use PowerShell and run `.sh` files through Git Bash. `node <recorder>.mjs` must run from `layerling-recorder/`.
- drawtext needs a font copied next to the output; a `C:\` font path breaks the filter.
- `alimiter` needs `level=disabled`, or peaks clip.
- The camera lags mouse moves. Zoom in steps and re-center after each step.
- Panels survive a workplane clear (e.g. "Close Tool insert" must be clicked), and can block the shape library.
- A texture's Apply takes up to about 18 s: wait until the "Computing" button disappears.
- Layerling's `make_lid` already makes the lid right way up. Don't flip it.
