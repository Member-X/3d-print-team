"""social.py — one place to see and post the channel's Shorts across platforms.

  python social.py status                         table: every Short x every platform (posted / draft / missing)
  python social.py missing bluesky                list the Shorts not yet on a platform
  python social.py post bluesky <slug> [--dry-run]     post one Short via that platform's adapter
  python social.py mark tiktok <slug> posted [--url U]  record a manual post (e.g. posted from the phone)

Platforms and adapters:
  youtube  -> ~/.claude/skills/youtube-upload/upload.py   (record: short/uploaded.json)
  tiktok   -> ~/.claude/skills/tiktok-upload/upload.py    (record: short/tiktok-uploaded.json = draft sent; ledger = posted)
  bluesky  -> ~/.claude/skills/social-post/bluesky.py     (record: short/bluesky-posted.json)
Manual posts live in video-scripts/social-ledger.json. Add a platform = add one ADAPTERS entry + its adapter script.
"""
import json, os, subprocess, sys, time

ROOT = r"H:\ClaudeStuff\3d-print-team\video-scripts"
LEDGER = os.path.join(ROOT, "social-ledger.json")
SK = os.path.join(os.path.expanduser("~"), ".claude", "skills")
ADAPTERS = {
    "youtube": {"script": os.path.join(SK, "youtube-upload", "upload.py"), "record": "uploaded.json", "args": ["--privacy", "public"]},
    "tiktok": {"script": os.path.join(SK, "tiktok-upload", "upload.py"), "record": "tiktok-uploaded.json", "args": [], "record_means": "draft"},
    "bluesky": {"script": os.path.join(SK, "social-post", "bluesky.py"), "record": "bluesky-posted.json", "args": []},
}


def ledger():
    return json.load(open(LEDGER, encoding="utf-8")) if os.path.exists(LEDGER) else {}


def save_ledger(d):
    json.dump(d, open(LEDGER, "w", encoding="utf-8"), indent=1, sort_keys=True)


def shorts():
    out = []
    for slug in sorted(os.listdir(ROOT)):
        sd = os.path.join(ROOT, slug, "short")
        if os.path.isdir(sd) and any(f.endswith(".mp4") for f in os.listdir(sd)):
            out.append((slug, sd))
    return out


def folder_for(platform, sd):
    # TikTok uses a standard-colour copy when one exists in short/tiktok/
    alt = os.path.join(sd, "tiktok")
    return alt if platform == "tiktok" and os.path.isdir(alt) else sd


def state(platform, slug, sd, L):
    m = L.get(slug, {}).get(platform)
    if m and m.get("state") == "posted":
        return "posted"
    rec = os.path.join(folder_for(platform, sd), ADAPTERS[platform]["record"])
    if os.path.exists(rec):
        return ADAPTERS[platform].get("record_means", "posted")
    return m.get("state") if m else "missing"


def cmd_status():
    L = ledger(); P = list(ADAPTERS)
    print(f"{'Short':28} " + " ".join(f"{p:9}" for p in P))
    for slug, sd in shorts():
        print(f"{slug[:28]:28} " + " ".join(f"{state(p, slug, sd, L):9}" for p in P))


def cmd_missing(platform):
    L = ledger()
    for slug, sd in shorts():
        s = state(platform, slug, sd, L)
        if s != "posted":
            print(f"{slug}  ({s})")


def cmd_post(platform, slug, extra):
    if platform not in ADAPTERS:
        sys.exit(f"SOCIAL_FAILED: unknown platform {platform}; known: {', '.join(ADAPTERS)}")
    sd = os.path.join(ROOT, slug, "short")
    if not os.path.isdir(sd):
        sys.exit(f"SOCIAL_FAILED: no short/ folder for {slug}")
    a = ADAPTERS[platform]
    cmd = [sys.executable, a["script"], "--folder", folder_for(platform, sd)] + a["args"] + extra
    r = subprocess.run(cmd)
    if r.returncode == 0 and "--dry-run" not in extra and platform != "tiktok":
        L = ledger(); L.setdefault(slug, {})[platform] = {"state": "posted", "when": time.strftime("%Y-%m-%dT%H:%M:%S"), "via": "adapter"}; save_ledger(L)
    sys.exit(r.returncode)


def cmd_mark(platform, slug, st, url=None):
    L = ledger(); L.setdefault(slug, {})[platform] = {"state": st, "when": time.strftime("%Y-%m-%dT%H:%M:%S"), "via": "manual", **({"url": url} if url else {})}
    save_ledger(L); print(f"marked {slug} on {platform}: {st}")


if __name__ == "__main__":
    a = sys.argv[1:]
    if not a or a[0] == "status":
        cmd_status()
    elif a[0] == "missing" and len(a) > 1:
        cmd_missing(a[1])
    elif a[0] == "post" and len(a) > 2:
        cmd_post(a[1], a[2], a[3:])
    elif a[0] == "mark" and len(a) > 3:
        url = a[a.index("--url") + 1] if "--url" in a else None
        cmd_mark(a[1], a[2], a[3], url)
    else:
        print(__doc__)
