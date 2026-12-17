# Channel Playbook

Everything needed to run, or rebuild from nothing, the faceless YouTube channel production system: how a narrated 3D printing video goes from an idea to a Long video plus three Shorts, scheduled on YouTube, TikTok and Bluesky, with AI agents doing most of the work and the channel owner approving at four checkpoints.

It's written for two readers:
- **People** (the owner or a new helper): this README explains what each piece is and how the pieces connect.
- **An AI agent** of your choice: hand it **`AGENT.md`**. That file is its full instruction set, and it points to everything else.

---

## What's in this folder

```
channel-playbook/
├── README.md            you are here: overview, framework, setup
├── AGENT.md             instructions for the agent (skills, tools, workflow, secrets, past mistakes)
├── STYLE_GUIDE.md       every channel rule: words, voice, lengths, demo rules, review checklist, release rules
├── install.ps1          copies skills + voice tools into place (never overwrites unless -Force)
├── skills/              agent skills (Claude Code SKILL.md format; plain markdown any agent can follow)
│   ├── scriptforge/       script writing + 3 fact checks + voiceover   (+ codex_factcheck.py)
│   ├── humanizer/         removes "AI-sounding" writing patterns
│   ├── stop-slop/         same idea, with phrase/structure reference lists
│   ├── release-video/     NEW: approved Long → everything scheduled
│   ├── youtube-upload/    upload.py (YouTube Data API), check_related.py
│   ├── social-post/       social.py (status across platforms), bluesky.py (posting)
│   └── tiktok-upload/     retired (TikTok rejected the app; Buffer is used instead)
├── tools/
│   ├── voice/             voiceover.py (Kokoro + Azure, one or two hosts), voices.json, pronunciations.json, Kokoro setup
│   ├── review/            sheets.sh, zoom.sh, final_check.sh: the frame-by-frame review
│   └── release/           mix_long.sh (render + music/voice mix), bluesky_task.ps1 (scheduled Bluesky posts), set-related*.mjs/.ps1 (Shorts' Related video in Studio)
├── pipeline/layerling-demo/   the screen-recorded CAD tutorial pipeline (recorder → sync → edit → Shorts), with its own README
└── examples/stacking-box-tutorial/   a complete real project's text files: script, fact-check reports, descriptions, Short scripts and captions
```

## The framework

### People and roles
| Who | Does |
|---|---|
| **Owner** | Picks topics, approves the script, listens to the voiceover, watches the Long, approves the release dates, signs Chrome in to YouTube Studio once (for the Related-video task), uploads micro-drama MP4s by hand. |
| **Main agent** | Runs the whole pipeline through skills and tools. It stops at the four checkpoints. |
| **Helper agents** | Fact-checkers (a Claude checker plus an independent reviewer; Codex/OpenAI runs as a CLI) and optional specialists. They read and report only; they never edit the script. |

### The four checkpoints
1. **Script.** The owner approves it after the fact-check changes are applied.
2. **Voice.** The owner listens to the voiceover before anything is built.
3. **Video.** The owner watches the Long, but only after the agent's own full frame-by-frame review.
4. **Release.** The owner approves the upload dates. After that, the Shorts go out on every platform automatically.

### How a video flows

```
 IDEA ─▶ ScriptForge ─▶ humanizer pass ─▶ 3 fact checks (Codex + Claude + reviewer) ─▶ [1 SCRIPT OK]
   ─▶ voiceover.py (ryan-uk-hd / Kokoro) ─▶ [2 VOICE OK]
   ─▶ build:  Layerling demo (Playwright recorder + Remotion)  |  motion graphics (Remotion)  |  sketch (GrowKaz studio)
   ─▶ mix (voice + ducked music, -14 LUFS) ─▶ frame-by-frame review ─▶ [3 VIDEO OK]
   ─▶ 3 Short scripts (fact-checked, voiced) ─▶ Shorts cut from the Long's footage ─▶ review ─▶ covers + thumbnail
   ─▶ release-video: descriptions + chapters ─▶ [4 DATES OK] ─▶ YouTube (scheduled) ─▶ Bluesky tasks ─▶ TikTok via Buffer
   ─▶ open to-dos (TikTok drafts waiting for queue space); Related videos set by a scheduled task
```

### How the pieces connect
- **Script → timing.** The script's `## Section` headings become timed sections: the voiceover's .srt is matched to the headings (`make_sections.py`). Those times drive the recording, the edit and the YouTube chapters.
- **Recording → narration.** The recorder calls `say("phrase")` before each on-screen step, so every step is tied to the sentence that describes it. `gen_timeline.py` then speeds up or slows each stretch so the step lands exactly on those words.
- **Long → Shorts.** The Shorts reuse the Long's synced footage. Each shot is named by the narration phrase it starts at, which means a Short never needs new recording.
- **Files → upload.** Each project folder holds the MP4, `youtube-description.md`, the thumbnail, and one sub-folder per Short with its cover and captions. The upload and posting scripts read those files directly, so the folder layout is the contract between steps.
- **Memory.** The agent keeps notes between sessions: an index, one file per project, `open_todos.md` for loose ends, and an archive. Rules that matter to every video are in STYLE_GUIDE.md, so they survive even if the memory is lost.

### Outside services
| Service | Used for | How it connects |
|---|---|---|
| YouTube Data API v3 | upload, schedule, thumbnails, descriptions, playlists | OAuth app (`upload.py --auth-only`), one token per channel |
| YouTube Analytics API | retention and views for decisions | read-only token, `yt_analytics.py` |
| Azure Speech | main narrator voice (ryan-uk-hd) | key in env var `layersExplainedAzure` |
| Kokoro | free local voices | local server (`Start-Kokoro.bat`) |
| OpenAI / Codex | script fact checks; concept images | Codex CLI on the owner's ChatGPT login; image MCP |
| Bluesky | posting Shorts | app password in env var `BLUESKY_APP_PASSWORD` |
| Buffer | scheduling TikTok posts | claude.ai Buffer connector; MP4s hosted on a GitHub release |
| GitHub | code and TikTok media hosting | `gh` CLI |
| Layerling | the CAD app shown in demos | self-hosted at localhost:3000 plus its MCP server |

---

## Setup from nothing (Windows)

1. **Install**: Git (with Git Bash), Python 3.12+ (`pip install google-api-python-client google-auth-oauthlib google-auth-httplib2 numpy scipy pillow requests`), Node 20+, ffmpeg (on PATH), Google Chrome, GitHub CLI (`gh auth login`), and the Codex CLI (optional, for the OpenAI fact check).
2. **Clone** this repo. Run `npm install` in `animation-studio/` and in `growkaz-stickman-studio/` (Playwright comes from there).
3. **Skills and voice tools**: `powershell -ExecutionPolicy Bypass -File channel-playbook\install.ps1`. Then install the official Remotion skill (`remotion-best-practices`). Some scripts and skills still name the original voice tools folder `H:\ClaudeStuff\agents-hq-local\tools`. Either install there (`-VoiceTools`) or search and replace that path.
4. **Voices**: set the `layersExplainedAzure` user environment variable (Azure Speech key), and/or run `kokoro-setup.ps1` for free local voices. Check that `python voiceover.py --list` prints the presets.
5. **YouTube**: in Google Cloud, create a project, enable YouTube Data API v3, and make a Desktop OAuth client. Save it as `%USERPROFILE%\.youtube-upload\client_secret.json`, then run `upload.py --auth-only` for each channel. Until Google's API audit passes, uploads can be forced to private; set visibility in Studio if that happens.
6. **Bluesky**: create an app password and set it as `BLUESKY_APP_PASSWORD`. Run `bluesky.py --folder <any short> --dry-run` to check the account.
7. **TikTok**: connect Buffer (in Claude: claude.ai → Customize → Connectors) to the TikTok account. Create a GitHub repo with a release named `tiktok-media` for hosting the MP4s.
8. **Layerling** (demo videos only): clone and run it (`npm install`, `npm run dev`), and register its MCP server in the repo's `.mcp.json`.
9. **Agent**: open your agent in the repo and give it `channel-playbook/AGENT.md` as its instructions. For Claude Code, `CLAUDE.md` or a first message such as "Read channel-playbook/AGENT.md and STYLE_GUIDE.md" works.

## Day-to-day
- New video: ask the agent for a ScriptForge script (or name a topic), and approve at each checkpoint.
- Release: when you've watched the Long and are happy, say so. The agent proposes dates, and one "yes" schedules everything.
- What's open: ask "what's on the to-do list?" The agent reads `open_todos.md`.
- What's posted where: `python %USERPROFILE%\.claude\skills\social-post\social.py status`.

## Keeping this playbook current
When the owner corrects something in a video, the agent saves the rule to its memory **and** adds it to STYLE_GUIDE.md (or to the relevant SKILL.md, if it's about a process). The live copies are in `%USERPROFILE%\.claude\skills`. After changing a skill there, copy it back into `channel-playbook/skills/` and commit, so the repo version doesn't fall behind.
