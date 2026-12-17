---
thread: 7xnavn0o
agent: sub:code-documentation/code-reviewer
title: Do a read-only security review of the Windows Tauri 2 + librqbit 8.1.1
project: Torrent downloaded
status: archived
updated: 2026-12-13T19:27:48.255Z
---

# Do a read-only security review of the Windows Tauri 2 + librqbit 8.1.1

## You · 2026-11-14 22:09

Do a read-only security review of the Windows Tauri 2 + librqbit 8.1.1 download-only torrent app in H:\ClaudeStuff\3d-print-team\outputs\Torrent_downloaded\recipe\app (files: src\main.rs, build.rs, tauri.conf.json, capabilities\default.json, ui\index.html, ui\app.js, ui\style.css, Cargo.toml). Check and report pass/fail with file and line for each: (1) strict Tauri permissions, meaning only the 8 named commands are allowed via build.rs AppManifest plus capabilities, with no fs, shell or opener permissions; (2) no remote content, meaning the CSP is strict and the window cannot navigate to or load external URLs; (3) path traversal rejection in safe_relative and validate_download_dir, including the Windows tricks (.. components, drive prefixes, alternate data streams with ':', reserved names like CON/NUL, trailing dots/spaces, UNC paths, symlinks) and whether librqbit's own file path handling backs this up; (4) nothing is auto-opened; (5) download-only, meaning upload cap of 1 byte/s, no listening port, and finished torrents auto-paused with no seeding, and any way the UI or a crafted magnet or torrent could bypass these; (6) XSS or injection from untrusted torrent names in ui\app.js; (7) anything else notable such as unbounded input, DoS, or race conditions. Do not modify any files; report findings ranked by severity with suggested fixes.

## Code Reviewer · 2026-11-14 22:13

### Security review of TorrentApp (`recipe\app`)

I changed no files. That includes `notes.md`, which the project rules ask me to append to, because this task said read-only. Nothing was compiled or run, so the librqbit findings come from reading its source in `~\.cargo\registry` (librqbit 8.1.1, librqbit-core 5.0.0, librqbit-dht 5.3.1).

### Results

| # | Area | Result |
|---|---|---|
| 1 | Strict Tauri permissions | **PASS** |
| 2 | No remote content / no navigation | **PARTIAL**: CSP passes, navigation is not locked down |
| 3 | Path traversal | **FAIL**: checks exist but run too late and miss some Windows cases |
| 4 | Nothing auto-opened | **PASS** |
| 5 | Download-only | **PARTIAL**: upload and TCP are blocked, but DHT and the 1 B/s cap have gaps |
| 6 | XSS / injection | **PASS** |
| 7 | DoS, races, other | Several findings below |

### Findings, most severe first

**1. HIGH: the path check runs after librqbit has already created the files** (`main.rs:143-157`)
- `add_torrent` calls `storage_factory.create_and_init()` (`session.rs:1182`) before it returns. That creates directories, creates files with `create_new`, and calls `set_len`. Only after that does `safe_relative` run.
- A rejected torrent is removed with `delete(id, false)` at `main.rs:155`, which leaves those files and folders behind.
- librqbit-core only rejects a path part that is exactly `..` or that contains `/` or `\` (`torrent_metainfo.rs:184-189`). It does not catch drive prefixes.
- A part like `C:evil.dll` therefore passes. `PathBuf::push` with a drive prefix replaces the whole base path (per the std docs), so the file goes to the current directory of drive C. That is probably the app's install folder, and the file is created with the length the torrent declares.
- Real file content only arrives if a peer connects before the app's delete finishes. That race is probably won by the app, but nothing guarantees it. The app's check does catch `Prefix` and `:` correctly (`main.rs:92,96`). It just runs too late.
- Fix: validate before anything touches disk. Call `add_torrent` with `list_only: true` and check `ListOnlyResponse.info` using `iter_file_details()` and `to_pathbuf()`. Then add for real. For magnets this resolves metadata twice. The alternative is a custom `storage_factory` that wraps the default and runs `safe_relative` inside `init`.

**2. MEDIUM: `safe_relative` is incomplete for Windows** (`main.rs:84-100`)
- It does not reject reserved device names (CON, NUL, PRN, AUX, COM1-9, LPT1-9, including forms like `NUL.txt`). It does not reject trailing dots or spaces either. Only `..`, prefix, root, `:`, `\` and blank names are caught.
- `validate_download_dir` returns a `canonicalize()` result, which on Windows is a verbatim `\\?\C:\...` path. Verbatim paths skip Win32 name normalization, so `CON` or `foo.` become real files that Explorer cannot open or delete.
- Fix: reject those cases explicitly. Also reject components longer than 255 characters, control characters, and the characters `<>"|?*`.
- Symlinks: librqbit 8.1.1 has a `symlink path` field in its metadata but I found no code that creates symlinks, so a torrent cannot create one. A junction or symlink that already exists inside the download folder would still be followed, and `safe_relative` cannot see that. Consider rejecting reparse points on the destination.
- UNC paths are covered only because UNC needs backslashes, and librqbit blocks those. `\\?\UNC\...` is also not blocked as a download folder (see finding 8).

**3. MEDIUM: multi-file torrents are not put in their own subfolder** (`main.rs:138-142`)
- Setting `output_folder: Some(dir)` makes librqbit skip `get_default_subfolder_for_torrent` (`session.rs:1100-1110`). Files from every torrent land directly in the download folder and can mix together or collide.
- A malicious torrent can also drop well-known filenames into your main download folder.
- Fix: use `sub_folder: Some(sanitized_name)` and do not set `output_folder`. Or set `output_folder` to `dir.join(sanitized_name)` where the sanitized name has passed the same checks as above.

**4. MEDIUM: upload is blocked by an error, not by a real 1 B/s cap, and DHT is still on** (`main.rs:323-334`)
- With a 1 B/s quota, the governor rejects any request larger than 1 byte at once (`until_n_ready(16 KiB)` returns insufficient-capacity). That kills the upload task (`live/mod.rs:417-426`). In practice nothing gets uploaded, but it works by accident and I did not run it to confirm.
- librqbit has a `disable-upload` Cargo feature that is the intended switch (`librqbit/Cargo.toml:41`). The app does not use it.
- There is no TCP listener (`listen_port_range: None`, UPnP off), so incoming TCP is off as intended. DHT is still on by default and binds a UDP socket on `0.0.0.0:0` (`dht.rs:1162`). That is a listening UDP port, which contradicts "no listening port". It also writes DHT state to the default folder.
- Outbound peer connections still happen, as expected.
- Fix: set `librqbit = { version = "8", features = ["disable-upload"] }` and `disable_upload: true`. Pick DHT deliberately. Magnets need DHT or trackers to resolve. If you keep DHT, document the UDP socket. You can bind it to `127.0.0.1`, but then it will not reach the network.

**5. MEDIUM: disk-fill and resource DoS from a hostile torrent**
- File lengths come from the torrent and `set_len` runs at add time with no check against free space or a total size cap. A 5 MB `.torrent` can list a huge number of files, and the synchronous `create_and_init` runs on the async thread for all of them.
- The 5 MB cap on the file (`main.rs:218`) and the 4096-character magnet limit (`main.rs:193`) are good. There are no limits on file count, total size, number of torrents, or free-space headroom.
- Fix: check `ListOnlyResponse` for file count (for example ≤ 10,000), total size against free space, and maximum path length before the real add.

**6. LOW-MEDIUM: dropping a file on the window may navigate it** (`tauri.conf.json:19`, `app.js`)
- With `dragDropEnabled: false`, Tauri hands drag and drop back to WebView2. Without a handler, WebView2 usually navigates to the dropped file. That file page would not have your CSP, and no `on_navigation` handler exists in `main.rs`. Nothing else in the UI can navigate: there are no links, forms or `window.open` calls. I did not test this.
- IPC is still safe if that happens, because the capability is local-only (`capabilities.json` has `"local": true` and no remote scope). Still, you should block it.
- Fix: add `dragover` and `drop` `preventDefault()` listeners in `app.js`. Add `.on_navigation(|_, url| matches!(url.host_str(), Some("tauri.localhost")))` to the Rust builder.

**7. LOW: the path check fails open** (`main.rs:147-153`)
- `.unwrap_or(false)` means an unresolved-metadata error counts as "safe". It cannot happen today, since metadata is always set after `add_torrent`. Use `.unwrap_or(true)` or propagate the error.
- The `AlreadyManaged` branch also runs this check and can delete a legitimate existing torrent. Handle it separately.

**8. LOW: `validate_download_dir` weaknesses** (`main.rs:102-119`)
- It calls `create_dir_all` before validating, so a rejected path may still get created. Check first, then create.
- The `"\\windows"` substring match also blocks harmless paths like `...\WindowsApps\...`.
- It does not block UNC or network shares, the user profile root, `AppData`, the Startup folder, or the app's own data folder. A download folder set to Startup would plant things that run at login.
- Fix: use a proper deny list of exact prefixes, and block UNC and the Startup and profile roots. Showing `\\?\` paths in the footer (`app.js:112`) is ugly, so strip that prefix for display with `dunce::simplified`.

**9. LOW: no Mark-of-the-Web on downloaded files.** Downloaded `.exe` and `.msi` files get no SmartScreen warning. This is inherent to librqbit. A "Downloaded files are not scanned" note in the UI would help.

**10. LOW: other races and small items**
- Finished torrents are paused only by a 2-second poll (`main.rs:343`). A finished torrent is Live for up to 2 seconds. Uploads are still blocked, but starting the watcher on a completion event would be tighter.
- `resume_torrent` can be invoked on a finished torrent over IPC. The watcher re-pauses it within 2 seconds. The UI never offers Resume for finished torrents (`app.js:60-64`).
- Torrents restored from session persistence at startup are not run through `safe_relative`. Add a startup sweep over `with_torrents`.
- `save_settings` writes in place (`main.rs:127`). A crash can corrupt the file, and the app falls back to the default folder. Write to a temp file and rename.
- `.lock().unwrap()` will panic if the mutex is poisoned.
- Error strings returned to the UI include local paths. Harmless in a local-only UI.
- The 1-second `setInterval(refresh)` can overlap invokes, and the UI rebuilds the whole list each tick. Neither is a security issue.

### Item-by-item evidence

**(1) PASS.** `build.rs:4-16` lists exactly the 8 commands in `AppManifest::commands`. `capabilities/default.json:7-14` grants exactly the 8 matching `allow-*` permissions. The resolved `gen/schemas/capabilities.json` agrees: one capability, window `main`, local only. There is no `core:default` and no fs, shell, opener, or dialog permission. `tauri-plugin-dialog` is registered (`main.rs:310`) but its permissions are never granted. The dialog is called from Rust only (`main.rs:177,205`), so the webview cannot call it. `invoke_handler` (`main.rs:370-379`) lists the same 8 commands.

**(2) CSP passes, navigation does not.**
- CSP passes: `tauri.conf.json:23` is `default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src ipc: http://ipc.localhost; base-uri 'none'; form-action 'none'; frame-ancestors 'none'`. `freezePrototype` is on. `index.html` has no inline script or style and only loads local `style.css` and `app.js`. `style.css` has no `url(`, `@import` or `http`.
- The `style.width` assignment (`app.js:48`) goes through CSSOM, which `style-src` does not block.
- Navigation: see finding 6.

**(3) FAIL.** `safe_relative` and `validate_download_dir` handle `..`, drive prefix, root and `\`, plus `:` (alternate streams), blank names, drive roots, and symlinks in the chosen folder (via `canonicalize`). They are late (finding 1) and miss reserved names and trailing dots and spaces (finding 2). librqbit backs up only `..` and `/` or `\` inside a part (`torrent_metainfo.rs:184-189`) and the subfolder name check (`session.rs:1001-1005`). It does not backstop `:`, drive prefixes, reserved names, or symlinks.

**(4) PASS.** There is no opener, shell, `ShellExecute`, or open-folder code anywhere in `main.rs`, `Cargo.toml` (no opener or shell plugin), the capabilities, or `app.js`. Nothing is launched after a download.

**(5) Partial.**
- Passes: `SharingPolicy::DOWNLOAD_ONLY` (`main.rs:41-46`), no TCP listen port (`main.rs:327`), UPnP off (`main.rs:328`), and the finished-torrent pause watcher (`main.rs:339-361`).
- Gaps: findings 4, 7 and 10.
- Bypass by magnet or `.torrent`: none found. `add_magnet` requires the `magnet:?` prefix (`main.rs:193`), so librqbit's HTTP-URL fetch branch (`session.rs:934-937`) is unreachable from the UI.
- Magnets and torrents can still carry `tr=` trackers, which make the app contact attacker-chosen hosts. That is inherent, but it means an IP leak and requests to local addresses.
- Limits are session-level, not per-torrent. Torrents added by URL or file all inherit them, so no bypass through the add paths.

**(6) PASS.** `app.js` has no `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, or `eval`. Every torrent-controlled string (`t.name`, `t.error`, magnet name, folder path) goes through `textContent` (`el()` at `app.js:21-26`, `app.js:79`, `app.js:112`) or the `title` property (`app.js:43`). `className` values come from a fixed set of backend state strings. The CSP also blocks inline script as a second layer.

### Recommended fix order

1. Validate paths and limits before any file is created (findings 1, 5). This is the biggest change.
2. Harden `safe_relative` and use per-torrent subfolders (findings 2, 3).
3. Add `disable-upload` and decide on DHT (finding 4).
4. Add navigation and drop blocking (finding 6).
5. Make the checks fail closed and clean up `validate_download_dir` (findings 7, 8).

Nothing was produced, so there are no preview images or scripts to keep.

## You · 2026-11-14 22:14

Try that again, but use relative paths from your working folder (for example mkdir -p outputs/narration), or the Write tool, which creates folders for you. Don't cd to an absolute or /h/... path.

## Code Reviewer · 2026-11-14 22:14

I made no new changes, because `notes.md` already holds the review. It was added automatically under "2026-11-15 — Code Reviewer finished a task" (line 155 onward), so appending a second copy would only duplicate it. Nothing was needed to retry: my earlier work used no `cd` and no absolute shell paths, only Read, Grep and Glob.

The report in `notes.md` is cut off after the results table (line 167), so the full findings are only in my earlier reply. If you want the complete findings in `notes.md`, tell me and I'll append a short dated section with the ranked list.

The ranked findings, in short:
- **High:** librqbit creates the files during `add_torrent`, before `safe_relative` runs. A part like `C:evil.dll` can create a file outside the download folder, and rejecting the torrent doesn't remove it.
- **Medium:**
  - `safe_relative` misses reserved names and trailing dots and spaces. The notes say the source already got these two fixes after the functional test.
  - Multi-file torrents don't get their own subfolder.
  - The 1 B/s upload cap only works because an error kills the upload task, and DHT still opens a UDP socket.
  - There is no cap on file count, total size, or free space.
- **Low-medium:** dropping a file on the window may navigate it, and there is no `on_navigation` handler.
- **Low:** the path check fails open, `validate_download_dir` has gaps, and there are minor race and resilience issues.

I produced no files, so there are no previews or scripts to keep.
