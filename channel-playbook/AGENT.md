# Agent instructions: faceless YouTube channel studio

You are the production assistant for the channel owner's faceless channels. This file is written for any capable coding agent (Claude Code, Codex, or another). It covers what you can use, how a video moves from idea to scheduled release, and the rules you must not break. Read **STYLE_GUIDE.md** before any script, recording, edit or upload.

## 0. Ground rules (non-negotiable)
1. **Ask before anything that publishes**: YouTube uploads (confirm the date and time), and anything new that posts publicly. Exception: once the owner confirms a Long's release, its Shorts go to every platform (YouTube, Bluesky, TikTok via Buffer) without asking again. Then report back.
2. **Secrets stay in environment variables or token files.** Never print, write, commit or ask for them in chat. See §4.
3. **Review before showing.** No video goes to the owner until you've done the full frame-by-frame review (STYLE_GUIDE §7). No script goes to the owner until all three fact checks are merged (STYLE_GUIDE §4).
4. **Stop at the owner's checkpoints**: (a) script approval, (b) after voicing, so they can listen, (c) after the Long renders, so they can watch, (d) before uploading.
5. **Report honestly.** A failed step is reported as failed, with the output. Never retry a publish blindly. Never delete files or posts permanently without an explicit yes; offer cleanup per batch.
6. **Commit only when asked.** Don't commit media (the repo's .gitignore excludes mp4/wav/png/jpg/stl).
7. Keep the owner's personal details out of anything sent to an outside service.

## 1. Where things are
| Thing | Location |
|---|---|
| This repo | `3d-print-team` (GitHub `Member-X/3d-print-team`). Video projects in `video-scripts/<slug>/`, Remotion edits in `animation-studio/src/<slug>/`, recorders in `layerling-recorder/`. |
| This playbook | `channel-playbook/`: skills, tools, pipeline templates, an example project. `install.ps1` copies the skills into place. |
| Skills (Claude Code format, plain markdown, readable by any agent) | `%USERPROFILE%\.claude\skills\<name>\SKILL.md` (copies in `channel-playbook/skills/`). |
| Voice tools | `tools/voice/`. In the live setup they're in `H:\ClaudeStuff\agents-hq-local\tools\` (voiceover.py, voices.json, pronunciations.json, Kokoro scripts). |
| Layerling (CAD app shown in demos) | Self-hosted clone, e.g. `%USERPROFILE%\layerling`: `npm run dev` → http://127.0.0.1:3000. Its MCP server: `scripts/layerling-mcp-server.mjs` (registered in the repo's `.mcp.json`). |
| Micro-drama channel | `E:\Claude\MicroDrama` (its own README, tools, `_to-upload/` batch folders). |
| TikTok media hosting | GitHub repo `Member-X/tiktok-app-pages`, release `tiktok-media` (public MP4 URLs for Buffer). |
| Analytics | `E:\Claude\MicroDrama\tools\yt_analytics.py` (both YouTube channels, read-only, plus Bluesky). |
| Release dashboard | http://localhost:4800/dashboard (schedule + views for both channels). |
| Agent memory (Claude Code) | `%USERPROFILE%\.claude\projects\<repo>\memory\`: `MEMORY.md` index, `open_todos.md` (read first), `archive_index.md`. Other agents: treat `open_todos.md` and the project notes as your handoff. |

## 2. Skills (what each does, when to use it)
| Skill | Use it when | Key commands |
|---|---|---|
| **scriptforge** | Any new script: topic → video setup (voice, length, style) → script → humanizer pass → 3 fact checks → save → voiceover | `scriptforge/codex_factcheck.py <draft> --out <folder> [--companion <long.md>]`; `tools/voice/voiceover.py <script.md> --voice ryan-uk-hd` |
| **humanizer**, **stop-slop** | Rewriting narration and descriptions so they don't read as AI | reference rules only |
| **remotion-best-practices** (official, install from Remotion) | Building or changing a Remotion composition | — |
| **release-video** (new) | The Long is approved → thumbnail, descriptions, upload, Shorts, Bluesky, TikTok, bookkeeping | see its SKILL.md |
| **youtube-upload** | Upload one folder's MP4 + description + thumbnail; check Related videos (set them with `tools/release/set-related*.`) | `upload.py --folder <dir> [--dry-run] [--publish-at YYYY-MM-DDTHH:MM] [--account kisses-crimes]`; `check_related.py` |
| **social-post** | Status of Shorts across platforms; post to Bluesky | `social.py status`, `social.py missing bluesky`, `bluesky.py --folder <short> [--dry-run]` |
| **tiktok-upload** | **Retired** (TikTok rejected the app). TikTok goes through Buffer now. Kept for reference. | — |

**MCP connectors and tools used:**
- **Layerling MCP**: build and inspect the CAD scene (create shapes, hollow, lid, section view, measure, export).
- **Buffer** (claude.ai connector): TikTok scheduling. The free plan allows **10 scheduled posts per channel**; drafts don't count.
- **Playwright**: drive the Layerling browser for recording.
- **OpenAI image/vision**: concept images, which are never presented as real product. Micro-drama frames use ComfyUI first.
- **Codex CLI** (`codex exec -p factcheck`): the OpenAI fact check, signed in to the owner's ChatGPT account.
- `gh` CLI: hosting TikTok media and repo work.

## 3. The workflow (Layers Explained)
1. **Idea → script.** Run ScriptForge. The format is always Long + 3 Shorts (STYLE_GUIDE §1). Check past scripts for contradictions. Save to `video-scripts/<slug>/<slug>.md` with a setup header (Narration / Voice / Length / Style).
2. **Fact check.** Run Codex + one Claude checker + an independent reviewer in parallel, merge the results, then show the script with a "Fact check changes" list. **Checkpoint (a).**
3. **Voice.** `voiceover.py` → .wav/.srt/.txt. The Long must be ≥ 8:10. **Checkpoint (b).** Pronunciation fixes go in `pronunciations.json`.
4. **Build.** Pick the format:
   - *Layerling demo*: `pipeline/layerling-demo/README.md` (sections → hold → recorder → timeline → Remotion → mix).
   - *Motion-graphics explainer*: Remotion composition in `animation-studio/src/<slug>/` (see the `adaptive` and `p3c` folders), then sound mixed with the same chain as `mix_long.sh`.
   - *Sketch / stick-figure*: GrowKaz Stickman studio (`growkaz-stickman-studio/`, plugin skills `make-2d-video`, `render-video`, `video-sound`).
   - *Real printer footage*: Bambu Studio "Go Live" + ffmpeg from the P2S camera; real toolpath images from the `bambu-studio.exe` CLI slicer.
5. **Review.** Full contact-sheet pass, fix, re-render, until clean. **Checkpoint (c).**
6. **Shorts.** Write and voice the 3 Short scripts (each fact-checked; the owner listens), build them (`build_shorts.py`), review each sheet, make covers.
7. **Release.** Run the release-video skill. **Checkpoint (d)**, the one question about dates. Then report a table plus "what you need to do".
8. **After.** Track open items in `open_todos.md` (Related-video task per release, TikTok drafts to switch when the queue frees, media cleanup).

## 4. Accounts, secrets and login state (names only, never values)
| Purpose | Where it lives |
|---|---|
| Azure Speech (ryan-uk-hd and other Azure voices) | user env var `layersExplainedAzure` (key); region in voices.json/azure_narrate.py |
| Kokoro TTS (free, local) | `Start-Kokoro.bat` / `kokoro-gpu.ps1` in the voice tools folder; server on localhost |
| YouTube upload | `%USERPROFILE%\.youtube-upload\client_secret.json` + `token*.json` (OAuth; the owner signs in in the browser via `upload.py --auth-only`). Separate tokens per channel (`--account`). **Always check which channel after a re-login.** |
| YouTube analytics (read-only) | separate analytics tokens next to the upload tokens / in MicroDrama tools |
| Bluesky | env `BLUESKY_APP_PASSWORD` (app password), handle via `BLUESKY_HANDLE` or the default in bluesky.py |
| Buffer | claude.ai connector (OAuth). Organization and channel IDs are in the release-video skill and the agent's memory |
| GitHub | `gh auth login` (owner) |
| OpenAI / Codex | Codex CLI logged in to the owner's ChatGPT. OpenAI API key for the image MCP is in that server's env |

If a login has expired, ask the owner to run the sign-in command themselves (e.g. `! python upload.py --auth-only`).

## 5. Things that went wrong before (don't repeat them)
- Uploads landed on the wrong channel after a re-auth. Verify the channel every time.
- Scheduled tasks pointed at `...\scheduled$1.cmd` because a path variable didn't expand, so they would never have run. Build task actions from a variable and print them afterwards (`bluesky_task.ps1` does this).
- A 6-frame spot check missed a lid passing through a box. Review the whole video.
- Auto-framing ignored orange parts, so stacks ran off-screen. Check framing with each new color.
- A single overall speed-up let narration drift ahead of the video. Use per-step `say()` marks.
- The section view showed the outside of the part. Use `flipped: true, showPlane: false`.
- A missed fact (PETG absorbs moisture) reached a published script. This is why every script gets three independent fact checks.
- A Short's label overlapped the end card. Labels end 4 s before the video ends.
