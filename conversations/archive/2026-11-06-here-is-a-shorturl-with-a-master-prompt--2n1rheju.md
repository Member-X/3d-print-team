---
thread: 2n1rheju
agent: 3d-director
title: here is a shorturl with a master prompt (https://shorturl.at/QafQ4) re
project: video team
status: open
updated: 2026-11-07T00:21:22.891Z
---

# here is a shorturl with a master prompt (https://shorturl.at/QafQ4) re

## You · 2026-11-06 18:50

here is a shorturl with a master prompt (https://shorturl.at/QafQ4) read the prompt and then let me know what is does and if its safe. Then there is a plugin for Claude (https://shorturl.at/QafQ4) analyze it and let me know if it's safe and what it does. Afterwards, if everything checkout out that master prompt will need to be saved so I can use it later and the plugin should be installed.
If you can't open the link decode the shorturl, and go from there

## 3d-director · 2026-11-06 18:51

The safety check didn't happen. The agent couldn't open the link, so I don't know what's behind it. I haven't saved or installed anything.

- **Blocked:** the agent's attempt to follow the redirect from the shell was denied by permissions. `shorturl.at` also answered "403 Forbidden" to the read-only web fetch, which means it turns away automated requests.
- **Not tried:** the only other route was a real browser, which would run the page's scripts. The agent skipped it because the task was read-only.
- **Same link twice:** you gave `shorturl.at/QafQ4` for both the master prompt and the plugin. One may be a typo, so there might be a second link you meant to send.

Please pick one:
1. **Paste the prompt text here.** I'll have it reviewed and saved.
2. **Open the link yourself and send me the address it lands on.** If it's a GitHub page or similar, the agent can read the files without running anything. Don't click Install, Run or Download. Adding `shorturl.at/QafQ4` to a preview page, if shorturl.at offers one, will show the destination without visiting it.
3. **OK a shell command** just to follow the redirect and download plain text. That's `curl -sIL` on the link, with nothing run.

Until the link has been read, don't install anything from it or paste it into Claude. A shortened link hides where it goes, and a "master prompt" or "plugin" can carry instructions or code that you wouldn't want to run.

## You · 2026-11-06 18:53

Here is the expanded URL 
https://drive.google.com/drive/folders/1cxjuQHDQsq3ucnVY1lWODEPbCsJZqxNW?usp=sharing

## 3d-director · 2026-11-06 18:53

I'll pass this to the team to try reading the Drive folder and check it before anything gets saved or installed. Drive folders often need a sign-in, so they may not be able to open it.

## You · 2026-11-06 18:53

Boss's earlier request: review a master prompt and a Claude plugin, say what each does and whether it's safe, then save the master prompt for later use and install the plugin only if both check out. The original links were shorturl.at/QafQ4 (given for both, so one may be a typo). The boss has now sent the expanded link for the master prompt, a Google Drive folder: https://drive.google.com/drive/folders/1cxjuQHDQsq3ucnVY1lWODEPbCsJZqxNW?usp=sharing. Try to read the folder's files without running anything. If it can't be opened or the plugin link is still missing, report exactly what's blocked and what's needed from the boss. Don't install anything until the safety check is done.

## 3d-director · 2026-11-06 18:54

The safety check still isn't done. The agent got into the Drive folder but couldn't read either file, so nothing is saved or installed.

**What's in the folder:** it's public and has exactly two files.
1. `2D Niche Prompt for Claude.pdf` (72 KB). This is almost certainly the master prompt.
2. `GrowKaz_Stickman.plugin` (116 KB). This is the plugin. So both items are in this one folder, and the repeated link wasn't a typo.

**Why they weren't read:** the agent's read-only fetch tool only returns the folder listing. It can't download the files. Its other option was a real browser, which would run the page's scripts. It left that alone, so there's no verdict on either file.

**Already on your PC:** the agent noticed that a plugin called `growkaz-stickman` seems to be installed already. Its skills include `make-2d-video`, `new-video`, `render-video`, `video-sound` and `video-styles`. It hasn't read that plugin. I can't say yet whether it matches the one in the folder. If it does, you may not need to install anything.

**What I need from you:** pick one.
1. **Download both files yourself** with Drive's Download button. Save them in a new empty folder, `H:\ClaudeStuff\3d-print-team\outputs\video_team\_work\incoming`, and tell me when they're there. I'll have the agent read the PDF text and list the plugin's contents without opening or running anything.
2. **Have me review the plugin already installed on your PC.** That's read-only and needs no download. It only stands in for the Drive version, so it doesn't prove what's in that file.
3. **Do both.** I'd suggest this one, so we can also see whether the installed plugin matches the download.

I'll save the prompt and install the plugin only after the review comes back clean and you say go.

## You · 2026-11-06 19:04

This files are in the folder, begin the inspection

## 3d-director · 2026-11-06 19:05

Handing the inspection to the team now.

## You · 2026-11-06 19:07

Safety-inspect two files from the boss's Google Drive folder (https://drive.google.com/drive/folders/1cxjuQHDQsq3ucnVY1lWODEPbCsJZqxNW?usp=sharing): "2D Niche Prompt for Claude.pdf" (expected master prompt) and "GrowKaz_Stickman.plugin" (expected Claude plugin). First check H:\ClaudeStuff\3d-print-team\outputs\video_team\_work\incoming for the boss's downloaded copies and use those; if they're missing, fetch them read-only from the Drive folder and report that. Each file goes in its own new empty directory. Do not run, install, or execute anything from either file, and do not save or install anything yet. For the PDF, extract the text and summarize what the master prompt does and whether it contains anything risky, such as instructions to exfiltrate data, run commands, disable safeguards, or hidden content. For the plugin, list its contents without executing them, and report what each file does, any network calls, shell commands, or hooks, and whether it's safe. Also compare it against the growkaz-stickman plugin already installed on the boss's PC (read-only) and say whether they match. Report back with a clear verdict for each file and wait for the boss's go before saving or installing.

## 3d-director · 2026-11-06 19:08

The inspection is still blocked. The agent's shell was denied permission a second time, so neither file has been analyzed. Nothing is saved or installed.

- **Good news:** both of your downloaded copies are already in `_work\incoming`, so nothing needed fetching from Drive.
  - `2D Niche Prompt for Claude.pdf` is 73,779 bytes.
  - `GrowKaz_Stickman.plugin` is 118,956 bytes.
  - The sizes are close to what the Drive listing showed.
- **What was denied:** the agent's next step was a PowerShell command. It would have made the working folders, copied the files in, hashed them, and looked for the installed `growkaz-stickman` plugin. PowerShell permission was refused. The agent didn't try another tool.
- **Why it matters:** the PDF is compressed and the plugin is a zip archive. Reading them properly, including hidden content and a full file list, needs Python run through the shell. The agent's file-reading tools alone would give a much weaker check.

I haven't tried the shell myself either. A permission block is yours to lift. I won't work around it.

Pick one:
1. **Approve shell access for the agent.** That means PowerShell or Bash, read-only: listing, copying, hashing and Python run with `-I`. Nothing from either file would be run. Once that's approved, tell me and I'll send it again.
2. **Tell me to run the read-only commands from my side.** I have a Bash tool and haven't used it on this.
3. **Accept a weaker check** using only file-reading tools. I wouldn't recommend that for something you plan to install.

## You · 2026-11-06 19:10

process with option 2

## 3d-director · 2026-11-06 19:10

Handing the inspection to the team now, since I can't run commands from this voice chat.

## You · 2026-11-06 19:10

Safety-inspect two files the boss already downloaded to H:\ClaudeStuff\3d-print-team\outputs\video_team\_work\incoming: "2D Niche Prompt for Claude.pdf" (73,779 bytes, expected master prompt) and "GrowKaz_Stickman.plugin" (118,956 bytes, expected Claude plugin, from Google Drive folder https://drive.google.com/drive/folders/1cxjuQHDQsq3ucnVY1lWODEPbCsJZqxNW?usp=sharing). Use read-only shell commands: copy each file into its own new empty directory, hash it, and run any Python only with -I. Do not run, execute, install, or save anything from either file. For the PDF, extract the text, summarize what the master prompt does, and flag anything risky such as instructions to exfiltrate data, run commands, disable safeguards, or hidden content. For the plugin, list the archive contents without executing anything, report what each file does, any network calls, shell commands, or hooks, and give a safe or unsafe verdict. Also compare it against the growkaz-stickman plugin already installed on the boss's PC (read-only) and say whether they match. Report a clear verdict for each file and wait for the boss's go before saving or installing.

## 3d-director · 2026-11-06 19:11

Delegation check: me, as you chose. My shell is blocked too, so the inspection hasn't started. Nothing is saved or installed.

I tried the first read-only step: make the working folders, copy the two files into them, and hash them. The system held the `mkdir` and `cp` parts for approval, and I can't approve that on your behalf. So that's three blocks in a row (the agent's shell twice, now mine). I won't try another way around it.

**What I need:** your OK for the shell to create three folders under `_work` (`inspect_pdf`, `inspect_plugin`, `scripts`) and copy the two downloaded files into them. After that I'd only hash the files, run Python with `-I` to read them, and list the plugin archive. I wouldn't run anything from either file.

**If you'd rather not allow that:** I can read the files where they sit in `_work\incoming` without copying. The plugin is a zip and the PDF is compressed, so I would only get a weaker look. I'd need your OK for that too, since I'm treating the permission block as your call.

Tell me which, and I'll continue from there.

## You · 2026-11-06 19:12

you have my ok

## 3d-director · 2026-11-06 19:12

Handing the inspection to the team now, with your go-ahead.

## You · 2026-11-06 19:12

The boss approved the safety inspection. Use shell only for read-only steps. Create three new empty folders under H:\ClaudeStuff\3d-print-team\outputs\video_team\_work: inspect_pdf, inspect_plugin and scripts. Copy "2D Niche Prompt for Claude.pdf" (73,779 bytes) from _work\incoming into inspect_pdf, and copy "GrowKaz_Stickman.plugin" (118,956 bytes) into inspect_plugin. Hash both copies. Extract the PDF text and summarize what the master prompt does, flagging anything risky such as data exfiltration, running commands, disabling safeguards or hidden content. List the plugin archive contents without extracting or executing anything, and report what each file does, any network calls, shell commands or hooks. Run any Python only with -I, and keep scripts in the scripts folder. Do not run, execute, install or save anything from either file. Compare the plugin with the growkaz-stickman plugin already installed on the boss's PC, read-only, and say whether they match. Give a clear safe or unsafe verdict for each file, then wait for the boss's go before saving or installing anything.

## 3d-director · 2026-11-06 19:12

The inspection is still blocked, so I have no verdict on either file. Nothing is saved or installed.

Your OK in the voice chat didn't lift the block. I ran the same step again: make the three folders under `_work` (`inspect_pdf`, `inspect_plugin`, `scripts`), copy the two files in, and hash them. The shell held the `mkdir` and `cp` parts for approval again. That approval has to be given in the app's own permission prompt, which I can't click for you.

That's four blocks now: the agent's shell twice and mine twice. I'm stopping here and won't try another route.

**What to do:** approve the pending shell permission for `mkdir` and `cp` in `_work`. Or add them to the always-allow list for this project, so the follow-up read-only commands don't each stop to ask. Then tell me and I'll start again from the folders step. After that I only hash the files, read the PDF and list the plugin archive with Python `-I`, and compare with the installed copy. I don't run anything from either file.

**Without the shell:** I can read the files where they sit in `_work\incoming`, but that gives a weaker check because the PDF and plugin are compressed. I'd rather not use it for something you plan to install.

## You · 2026-11-06 19:16

I added the dir do I need to restart?

## 3d-director · 2026-11-06 19:16

Probably not. Permission changes usually apply right away. If the shell still asks for approval, restart the session and it should take effect.

## You · 2026-11-06 19:16

retry

## 3d-director · 2026-11-06 19:17

<invoke>
name: PowerShell
parameters:
  command: |
    $work = "H:\ClaudeStuff\3d-print-team\outputs\video_team\_work"
    $incoming = Join-Path $work "incoming"
    $dirs = @("inspect_pdf", "inspect_plugin", "scripts")
    foreach ($d in $dirs) {
      $p = Join-Path $work $d
      if (Test-Path $p) { Write-Output "EXISTS: $p" } else { New-Item -ItemType Directory -Path $p | Out-Null; Write-Output "CREATED: $p" }
    }
    Copy-Item -LiteralPath (Join-Path $incoming "2D Niche Prompt for Claude.pdf") -Destination (Join-Path $work "inspect_pdf") -ErrorAction Stop
    Copy-Item -LiteralPath (Join-Path $incoming "GrowKaz_Stickman.plugin") -Destination (Join-Path $work "inspect_plugin") -ErrorAction Stop
    Get-ChildItem -LiteralPath (Join-Path $work "inspect_pdf"), (Join-Path $work "inspect_plugin") | Select-Object FullName, Length | Format-Table -AutoSize | Out-String -Width 300
    Get-FileHash -Algorithm SHA256 -LiteralPath (Join-Path $work "inspect_pdf\2D Niche Prompt for Claude.pdf"), (Join-Path $work "inspect_plugin\GrowKaz_Stickman.plugin") | Format-Table Hash, Path -AutoSize | Out-String -Width 300
    Get-FileHash -Algorithm SHA256 -LiteralPath (Join-Path $incoming "2D Niche Prompt for Claude.pdf"), (Join-Path $incoming "GrowKaz_Stickman.plugin") | Format-Table Hash, Path -AutoSize | Out-String -Width 300
description: Create inspection folders, copy the two downloaded files in, and hash originals and copies
timeout: 120000

## You · 2026-11-06 19:18

do you have access now?

## 3d-director · 2026-11-06 19:18

No, I still don't have a shell in this voice chat, so I can't run anything myself. The team can run it with the permission you just added, so I'm handing the inspection to them now.

## You · 2026-11-06 19:18

Safety-inspect two downloaded files the boss approved. Under H:\ClaudeStuff\3d-print-team\outputs\video_team\_work, create new empty folders inspect_pdf, inspect_plugin and scripts. Copy "2D Niche Prompt for Claude.pdf" (73,779 bytes) from _work\incoming into inspect_pdf, and "GrowKaz_Stickman.plugin" (118,956 bytes, from Google Drive folder https://drive.google.com/drive/folders/1cxjuQHDQsq3ucnVY1lWODEPbCsJZqxNW?usp=sharing) into inspect_plugin. SHA256-hash the originals and the copies. Extract the PDF text and summarize what the master prompt does, flagging data exfiltration, command execution, disabled safeguards, or hidden content. List the plugin archive contents without extracting or executing; report what each file does, any network calls, shell commands, or hooks; compare with the growkaz-stickman plugin installed on the boss's PC (read-only) and say whether they match. Run any Python only with -I, keeping scripts in the scripts folder. Don't run, execute, install, or save anything from either file. Give a clear safe or unsafe verdict for each file, then wait for the boss's go before saving or installing.

## 3d-director · 2026-11-06 19:19

The inspection is still blocked. The agent's shell was denied again, so neither file has been read. Nothing was created, saved or installed.

The held command was one PowerShell call. It would have made the three folders under `_work` (`inspect_pdf`, `inspect_plugin`, `scripts`), copied the two files into them, and hashed the originals and copies to confirm they match. The agent didn't try Bash as a fallback.

That makes five blocks in a row (the agent's shell three times, mine twice). The permission you added hasn't taken effect for the shell tools, or it covers a different tool or folder. Earlier you asked whether a restart is needed. I said probably not, but at this point I'd restart the session. The blocks are at the app's permission level, which neither the agent nor I can change.

**What to do:**
1. **Restart the session**, then re-send the task. The shell should then pick up your new permission.
2. **Check the permission's scope.** It needs to cover the shell (PowerShell, and Bash if you want that as a fallback). It also needs to cover writing and copying inside `H:\ClaudeStuff\3d-print-team\outputs\video_team\_work`, and reading `C:\Users\steve\.claude\plugins` for the comparison.
3. **If the shell can't be unlocked**, I can read the two files directly from `_work\incoming`. That gives a weaker check, because the PDF and plugin are compressed. I wouldn't use it as the basis for installing anything.

I'll keep waiting on your word. Nothing gets saved or installed until the review is done and you say go.

## You · 2026-11-06 19:20

ok, try again

## 3d-director · 2026-11-06 19:20

Handing the safety inspection to the team again now that you've said to retry.

## You · 2026-11-06 19:20

Safety-inspect two downloaded files the boss approved, with his go-ahead to retry after the shell permission change. Under H:\ClaudeStuff\3d-print-team\outputs\video_team\_work, first confirm the shell is allowed to run here; if it's still denied, stop and report that without trying other routes. Then create new empty folders inspect_pdf, inspect_plugin and scripts. Copy "2D Niche Prompt for Claude.pdf" (73,779 bytes) from _work\incoming into inspect_pdf, and "GrowKaz_Stickman.plugin" (118,956 bytes, from Google Drive folder https://drive.google.com/drive/folders/1cxjuQHDQsq3ucnVY1lWODEPbCsJZqxNW?usp=sharing) into inspect_plugin. SHA256-hash the originals and the copies and confirm they match. Extract the PDF text and summarize what the master prompt does, flagging data exfiltration, command execution, disabled safeguards, or hidden content. List the plugin archive contents without extracting or executing; report what each file does, any network calls, shell commands, or hooks. Compare the plugin with the growkaz-stickman plugin installed in C:\Users\steve\.claude\plugins, read-only, and say whether they match. Run any Python only with -I, keeping scripts in the scripts folder. Don't run, execute, install, or save anything from either file. Give a clear safe or unsafe verdict for each file, then stop and wait for the boss's go before saving or installing anything.

## 3d-director · 2026-11-06 19:21

The shell works for reading but not for writing, so the inspection is still blocked. Neither file has been read, and nothing has changed on disk.

- **What worked:** a read-only listing of `_work\incoming` ran fine. Both files are there at the expected sizes: the PDF at 73,779 bytes and the plugin at 118,956 bytes.
- **What was denied:** the agent bundled everything into one PowerShell call. That call made the three folders, copied both files, hashed them, searched `C:\Users\steve\.claude\plugins` for the installed plugin, and checked that the Python PDF libraries are present. The system refused it. The agent stopped rather than try another tool.

That's six blocks so far, and this one tells us something new. Reading is allowed, and what's held is creating folders and copying files, or possibly the bundled `python -I` step. Sending the same task again will probably hit the same wall.

**Options:**
1. **Approve the write step in the permission prompt.** That covers creating the three folders and copying the files under `_work`. Say so and I'll resend. I'd tell the agent to run each step as its own small command, so you can see which one is held.
2. **Inspect the files in place.** The agent hashes and reads them where they sit in `_work\incoming`, using only read-only commands. That skips the copy step and needs no write permission. The catch is that it departs from your plan of working on separate copies. `_work\incoming` holds only these two downloads and nothing gets run, so I think the risk is low.
3. **Give up on the shell** and have the agent read the files with its file-reading tools. That's a much weaker check.

I'd go with option 2 if you're comfortable with it. Otherwise option 1.
