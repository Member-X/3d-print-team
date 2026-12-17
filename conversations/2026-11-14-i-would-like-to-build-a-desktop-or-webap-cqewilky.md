---
thread: cqewilky
agent: 3d-director
title: I would like to build a desktop or webapp that will allow me to downlo
project: Torrent downloaded
status: archived
updated: 2026-12-13T19:27:48.255Z
---

# I would like to build a desktop or webapp that will allow me to downlo

## You · 2026-11-14 21:18

I would like to build a desktop or webapp that will allow me to download .torrent files. which one would be more lightweight? I don't plan on sharing or uploading torrents at this time, but may want the feature added in the future. What are the steps? and I want to make sure it's secure

## Director · 2026-11-14 21:18

**Short answer: build a small desktop app. A web app isn't the lighter option here.**

### Desktop or web?
- A browser page can't speak the BitTorrent protocol. It can't open the raw connections to other peers that torrenting needs.
- A "web app" therefore still needs a program running on your PC (or a server) that does the actual downloading, with a web page as its front end. That is more moving parts, not fewer.
- A desktop app does the downloading and shows the window in one program.
- **Lightest desktop approach:** Tauri with a Rust torrent engine (`librqbit`). It idles at roughly 30–60 MB of memory and the install is a few MB. Electron would be about 150 MB or more, so avoid it.
- **Uploading later:** it's a setting. You start with uploading and seeding turned off (upload limit 0). Enabling it later means flipping a switch, not rebuilding.

### Steps
1. **Decide whether to build at all.** qBittorrent and Transmission already do this, are open source and are well-audited. Build your own only if you want something custom or want to learn.
2. **Set up the project.** Install Rust and Node, then create a Tauri app.
3. **Add the torrent engine.** Use `librqbit` as a library. Don't write your own protocol code.
4. **Add the basics.** You need to add a .torrent file or magnet link, pick a download folder, and see progress, pause and remove.
5. **Make it download-only.** Set the upload limit to 0 and don't seed after completion.
6. **Test with a legal torrent**, such as a Linux distro ISO.
7. **Package it** as a Windows installer.
8. **Later, add sharing.** Add a seeding toggle, an upload speed limit and a ratio limit.

### Security checklist
- Only open .torrent files and magnet links you choose yourself.
- Save everything into one fixed folder, and reject file paths that try to escape it (for example `..\..\`).
- Never auto-run or auto-open downloaded files. Torrents are a common way to spread malware, so scan downloads with Defender.
- If you add a web interface, bind it to localhost only and don't expose it to the internet.
- Use Tauri's strict permission settings, and don't load remote web content in the app window.
- Keep dependencies updated, and run `cargo audit` and `npm audit` regularly.
- Peers can see your IP address. A VPN, with the app bound to the VPN network interface, hides it.
- Download only content you have the right to. Linux ISOs, public-domain works and open-source game assets are all fine.

### Questions for you
1. Do you want me to build it, or would you rather just use qBittorrent?
2. Do you want a plain list-and-progress window, or something more polished?
3. Is it for Windows only?

I saved these notes in `outputs\Torrent_downloaded\notes.md`. There are no previews or scripts to keep yet.

## You · 2026-11-14 21:23

qBittorrent seems fine
more polished if I were having one built
Windows only

## Director · 2026-11-14 21:23

Got it, Windows only, with a more polished look than qBittorrent. Do you want me to hand the build to the team now?

## You · 2026-11-14 21:23

yes

## Director · 2026-11-14 21:23

Handing it to the team now, since you've confirmed the build.

## You · 2026-11-14 21:23

Build a Windows-only desktop app for downloading .torrent files and magnet links, download-only (upload limit 0, no seeding), with a more polished look than qBittorrent. Recommended stack: Tauri with the librqbit Rust torrent engine, keeping the app lightweight. Include: adding .torrent files and magnet links, choosing a download folder, progress display with pause and remove, a fixed download folder that rejects path traversal, no auto-open of downloaded files, strict Tauri permissions, and no remote web content in the window. Leave a clear hook for adding seeding, upload limits and ratio limits later. Include a Windows installer package and a test using a legal torrent such as a Linux ISO.

## Director · 2026-11-14 21:24

I'm paused before writing any code. I can't build the app yet because I don't know if Rust is installed.

- **What I tried:** running `cargo --version` to check for Rust. The system asked for approval and did not run it. Node v26 is installed.
- **Why it matters:** the Tauri and `librqbit` stack needs Rust plus the Microsoft C++ Build Tools to compile. If either is missing, they have to be installed first, and I won't install software without your OK.

**What I need from you:**
1. Allow me to run `cargo --version` and the other toolchain checks, or tell me whether Rust and the C++ build tools are already installed.
2. If they aren't installed, say whether I may install them. That means rustup, the Visual Studio Build Tools, and `tauri-cli` through cargo.

**Plan once unblocked:**
- The app screens will be plain HTML, CSS and JS, so there's no `node_modules` folder in the project.
- Build output goes outside the project folder, so no libraries land in `Torrent_downloaded`.
- The source and the single regenerate script go in `recipe`, and the installer goes in `review` as `TorrentApp_v1_draft.msi`.
- The legal-torrent test (a Linux ISO) goes in `_work`.
- A code-review sub-contractor will do a security pass before I hand it to you.

I haven't created or changed any files this turn. The notes in `notes.md` are unchanged from the last turn.

## You · 2026-11-14 21:24

What about REA agents

## Director · 2026-11-14 21:24

The reverse-engineering setup is ready. Ghidra and Java 21 are installed, and the reverse-engineer agent wraps Ghidra. ADB and apktool were skipped. Do you want to start a reverse-engineering job, or check on one that's already running?

## You · 2026-11-14 21:27

Not now

## Director · 2026-11-14 21:27

Okay, I'll leave the reverse-engineering work alone for now.

## You · 2026-11-14 21:27

Download the files you need

## Director · 2026-11-14 21:28

Got it, I'm handing the toolchain downloads and the app build to the team now.

## You · 2026-11-14 21:28

Build a Windows-only desktop app for downloading .torrent files and magnet links. It is download-only (upload limit 0, no seeding) and should look more polished than qBittorrent. Use Tauri with the librqbit Rust torrent engine and plain HTML, CSS and JS screens, with no node_modules folder in the project. Include adding .torrent files and magnet links, choosing a download folder, progress display with pause and remove, a fixed download folder that rejects path traversal, no auto-open of downloaded files, strict Tauri permissions, no remote web content in the window, and a clear hook for seeding, upload limits and ratio limits later. Download the files you need: rustup, the Microsoft Visual Studio C++ Build Tools, tauri-cli through cargo, and a legal Linux ISO torrent into the _work folder for testing. The boss has now approved these installs. Put source and the single regenerate script in the recipe folder, build output outside the project folder, and the Windows installer at review/TorrentApp_v1_draft.msi. Have a code-review sub-contractor do a security pass before handing it back.

## Director · 2026-11-14 21:28

I'm blocked again, and I won't try a workaround.

- **What I tried:** three checks, `cargo --version`, `rustup --version` and `winget --version`, to see what's already installed before I download anything.
- **What happened:** each one was stopped with "This command requires approval". You've approved the installs in conversation, but this session's permission settings still block the shell commands that run the toolchain. Only Node's version check went through earlier.
- **What I need:** allow these shell commands in this session. That means `cargo`, `rustup`, `winget`, and the downloads into `_work` and the MSI build. Alternatively, run the install yourself in PowerShell and tell me when it's done.

If you'd rather install it yourself, run these in PowerShell:
```
winget install Rustlang.Rustup
winget install Microsoft.VisualStudio.2022.BuildTools --override "--passive --add Microsoft.VisualStudio.Workload.VCTools --includeRecommended"
cargo install tauri-cli --locked
```

I haven't created or changed any files this turn. The next step is the app source in `recipe`, then the build and the review.

## You · 2026-11-14 21:28

I just improved them

## Director · 2026-11-14 21:28

Thanks. Do you mean you've updated the permissions so the Rust and build-tool commands can run now, or did you improve something else?

## You · 2026-11-14 21:29

I approved your request

## Director · 2026-11-14 21:29

Thanks, I'm handing the toolchain setup and the torrent app build to the team now.

## You · 2026-11-14 21:29

Build a Windows-only desktop app for downloading .torrent files and magnet links, download-only with upload limit 0 and no seeding, that looks more polished than qBittorrent. Use Tauri with the librqbit Rust torrent engine and plain HTML, CSS and JS screens with no node_modules folder in the project. Features: add .torrent files and magnet links, choose a download folder, progress display with pause and remove, a fixed download folder that rejects path traversal, no auto-open of downloaded files, strict Tauri permissions, no remote web content in the window, and a clear hook for adding seeding, upload limits and ratio limits later. Install rustup, the Microsoft Visual Studio C++ Build Tools, and tauri-cli through cargo (the boss has approved these installs), and download a legal Linux ISO torrent into _work for testing. Put the source and the single regenerate script in the recipe folder, keep build output outside the project folder, and write the Windows installer to review/TorrentApp_v1_draft.msi. Have a code-review sub-contractor do a security pass before handing it back.

## Director · 2026-11-14 21:36

Rust and the C++ build tools are installed, but I'm stopped at the next step.

**Done**
- Installed Rust (rustup 1.29.3) with winget.
- Installed Visual Studio Build Tools 2022 with the C++ workload.

**Blocked**
- I ran `~/.cargo/bin/rustup.exe default stable-x86_64-pc-windows-msvc` to install the Rust compiler itself. The system asked for approval and did not run it.
- The current shell doesn't see the new Rust install, because its PATH is out of date. Running `~/.cargo/bin/rustup.exe` by full path needs your OK.

**What I need from you**
- Approve running programs from `C:\Users\steve\.cargo\bin\` (`rustup.exe`, `cargo.exe`) for this session. That covers the compiler install, `cargo install tauri-cli`, and the app build.
- Alternatively, restart this session so it picks up the new PATH, and then `cargo` should run directly.

After that I'll install `tauri-cli`, write the app source in `recipe`, build the MSI into `review`, and run the test with a Linux ISO torrent in `_work`. Then the security review goes to the code-reviewer. I haven't created any project files yet.

## You · 2026-11-14 21:39

I'm running cargo install tauri-cli manually

## Director · 2026-11-14 21:40

Got it, I'll leave the install to you. Tell me when `cargo install tauri-cli` finishes, and I'll pick up from there.

## You · 2026-11-14 21:47

install is complete

## Director · 2026-11-14 21:47

Great, I'm handing the torrent app build to the team now.

## You · 2026-11-14 21:51

Build a Windows-only Tauri desktop app for downloading .torrent files and magnet links, download-only with upload limit 0 and no seeding, that looks more polished than qBittorrent. Use the librqbit Rust torrent engine and plain HTML, CSS and JS screens with no node_modules folder in the project. Features: add .torrent files and magnet links, choose a download folder, a progress display with pause and remove, a fixed download folder that rejects path traversal, no auto-open of downloaded files, strict Tauri permissions, no remote web content in the window, and a clear hook for adding seeding, upload limits and ratio limits later. rustup, the Visual Studio C++ Build Tools and cargo are installed, and the user has just finished running `cargo install tauri-cli` manually. Download a legal Linux ISO torrent into _work for testing. Put the source and the single regenerate script in the recipe folder, keep build output outside the project folder, and write the Windows installer to review/TorrentApp_v1_draft.msi. Test with the Linux ISO torrent, then have a code-review sub-contractor do a security pass before handing it back.

## Director · 2026-11-14 21:57

The app is written and compiles, but I couldn't build the installer. The build command was blocked, and I haven't run the Linux ISO test or the security review.

**What's blocked**
- `cargo tauri build` only works from inside the app folder, and I can't change folders. The alternative is setting `TAURI_APP_PATH`, and that command needs your approval.
- Running `bash recipe/build.sh` also needs approval.

**What I need:** approve either `bash outputs/Torrent_downloaded/recipe/build.sh` or the `TAURI_APP_PATH=… cargo tauri build` command. Or run `bash recipe/build.sh` yourself from `outputs\Torrent_downloaded`. The build takes a few minutes and writes `review/TorrentApp_v1_draft.msi`.

**Done**
- **Source:** `recipe/app` holds the Rust backend, the dark-themed UI, the icons and the strict permission files. `cargo check` passes.
- **Download-only:**
  - No port is open for incoming connections.
  - Upload is capped at 1 byte per second, because the engine can't express a true 0.
  - Finished torrents are paused automatically, so there's no seeding.
  - All of this sits in one `SharingPolicy` block in `main.rs`, which is where seeding, upload limits and ratio limits get added later.
- **Security:**
  - The window can call only 8 named commands.
  - The page content policy blocks inline scripts and any remote content.
  - No file, shell or "open" permissions are granted, and nothing is auto-opened.
  - Only magnet links are accepted, not web URLs.
  - A torrent is rejected if its file paths are absolute, contain `..`, or point to another drive.
  - The download folder can't be a drive root or a Windows or Program Files folder.
- **Test file:** the Debian 13.7.0 netinst torrent is saved in `_work`.

**Next:** build the MSI, run the Debian download test, then send the code to the code-reviewer for the security pass.

**Keep:**
- `recipe/build.sh`, the one regenerate script.
- `recipe/app`, the source.
- `_work/make_icon.py` and `_work/icon-source.png`, which regenerate the icons.
- `_work/debian-13.7.0-amd64-netinst.iso.torrent`, the test torrent.

I added a section to `notes.md`.

## You · 2026-11-14 22:00

The term 'bash' is not recognized as the name of a cmdlet, function, script file, or operable program.

## Director · 2026-11-14 22:00

PowerShell doesn't know the word "bash," so it can't run the build script directly. Open Git Bash and run the script there, or should I have the team run the build for you?

## You · 2026-11-14 22:07

I ran the command manually

## Director · 2026-11-14 22:07

Thanks. Once the build finishes, I can have the team run the Debian download test and the security review. Did the MSI land in review as TorrentApp_v1_draft.msi?

## You · 2026-11-14 22:08

yes

## Director · 2026-11-14 22:08

Great, the installer is ready. Do you want me to hand the Debian download test and the security review to the team now?

## You · 2026-11-14 22:09

Yes, How will I use the app did you create an interface (GUI)

## Director · 2026-11-14 22:09

Yes, it has a window: you add a .torrent file or paste a magnet link, pick a download folder, and watch progress with pause and remove buttons. I'm handing the Debian download test and the security review to the team now.

## You · 2026-11-14 22:16

In outputs\Torrent_downloaded, test the Windows Tauri torrent app (source in recipe\app, built installer at review\TorrentApp_v1_draft.msi) by downloading the Debian 13.7.0 netinst ISO using _work\debian-13.7.0-amd64-netinst.iso.torrent, confirming add, progress, pause, remove and the download-folder rules work; then have a code-review sub-contractor do a security pass on recipe\app (strict Tauri permissions, no remote content, path traversal rejection, no auto-open, download-only with upload limit 1 byte/s and no seeding) and report the results back.

## Director · 2026-11-14 22:17

Pause and resume now work, so every item you listed has passed except the folder picker, which is covered only by the unit tests. The security review is still with the code-reviewer and its report goes to your inbox, so I haven't seen it.

**Retest on a clean folder (v1 installer build)**
- **Add:** the Debian ISO was added through the window, ran at up to 17 MB/s with 34 peers, and the progress and speed updated.
- **Pause:** the byte count stayed frozen at 59,768,832 for 3 seconds and the speed dropped to 0.
- **Resume:** it picked up again and reached 305 MB at about 47 MB/s.
- **Remove:** "remove with delete files" left the download folder empty.
- **Locked-down behaviour:** web links, `javascript:` and `file:` links are still rejected, external fetches and inline scripts are blocked, and file-system and "open" calls are refused.
- **Folder rules:** unit tests cover them (3 of 3 pass), because the native folder and file pickers can't be clicked by a script.
- **Earlier surprise explained:** the first run's leftover ISO is gone. I can see the folder now and it was empty before this test.

**One cosmetic quirk for v2**
While a torrent is "Checking", the bar shows the file-check scan, not downloaded data. It read about 62% on an empty folder. The fix is to show "Checking files" with no percentage.

**Still pending**
- The installer in `review` is still the version without the Windows device-name fix and the footer path fix. Rebuilding with `bash recipe/build.sh` in Git Bash gives `TorrentApp_v1_draft.msi` again. Say so if you'd rather it be named v2.
- When the security report lands in your inbox, I can turn its findings into fixes alongside the "Checking" quirk.

**Keep:** `recipe/build.sh`, `recipe/app`, `_work/drive_test.js`, `_work/make_magnet.py`, `_work/test-run.json`, and the screenshots `_work/test-1-empty.png`, `test-2-downloading.png`, `test-3-paused.png` and `test-4-removed.png`.

I added a section to `notes.md`.
