"""Upload a finished video (or Short) to the boss's YouTube channel.

Reads everything from the project folder:
  - the one .mp4 at the top of the folder
  - youtube-description.md  (## Title / ## Description between --- lines / ## Tags)
  - the thumbnail .jpg (file name contains "Thumbnail"); skipped for Shorts

Usage:
  python upload.py --auth-only                       # one-time sign-in
  python upload.py --folder <project folder> --dry-run
  python upload.py --folder <project folder> [--privacy private|unlisted|public]
                   [--publish-at 2026-11-10T15:00] [--category 28] [--force]

Login files live in %USERPROFILE%\\.youtube-upload\\ (client_secret.json, token.json).
"""
import argparse, datetime, json, re, sys, time
from pathlib import Path

HOME = Path.home() / ".youtube-upload"
CLIENT = HOME / "client_secret.json"
TOKEN = HOME / "token.json"
SCOPES = ["https://www.googleapis.com/auth/youtube.upload"]
FULL_SCOPES = ["https://www.googleapis.com/auth/youtube"]  # used for --account logins (upload + edit)


def use_account(name):
    """Point the login at a second channel: token-<name>.json with the full YouTube scope."""
    global TOKEN, SCOPES
    TOKEN = HOME / f"token-{name}.json"
    SCOPES = FULL_SCOPES


def fail(msg):
    print("UPLOAD_FAILED: " + msg)
    sys.exit(1)


def parse_md(md_path):
    text = md_path.read_text(encoding="utf-8")
    def after(header):
        m = re.search(r"^## " + header + r"[^\n]*\n(.*?)(?=^## |\Z)", text, re.S | re.M)
        return m.group(1) if m else ""
    title = after("Title").strip().splitlines()[0].strip() if after("Title").strip() else ""
    desc_block = after("Description")
    m = re.search(r"^---\s*\n(.*?)\n---\s*$", desc_block, re.S | re.M)
    desc = (m.group(1) if m else desc_block).strip()
    tag_line = " ".join(l.strip() for l in after("Tags").splitlines() if l.strip())
    tags = [t.strip() for t in tag_line.split(",") if t.strip()]
    return title, desc, tags


def check(title, desc, tags):
    problems = []
    if not title: problems.append("no title found under '## Title'")
    if len(title) > 100: problems.append(f"title is {len(title)} characters (max 100)")
    if len(desc) > 5000: problems.append(f"description is {len(desc)} characters (max 5000)")
    if "<" in title + desc or ">" in title + desc: problems.append("title/description contain < or >, which YouTube rejects")
    tag_len = sum(len(t) + (2 if " " in t else 0) for t in tags) + max(len(tags) - 1, 0)
    if tag_len > 500: problems.append(f"tags total about {tag_len} characters (max 500)")
    return problems, tag_len


def find_files(folder):
    mp4s = sorted(folder.glob("*.mp4"))
    if len(mp4s) != 1:
        fail(f"expected exactly one .mp4 in {folder}, found {len(mp4s)}: {[p.name for p in mp4s]}")
    thumbs = [p for p in folder.glob("*.jpg") if "thumbnail" in p.name.lower()]
    return mp4s[0], (thumbs[0] if thumbs else None)


def get_service():
    try:
        from google.oauth2.credentials import Credentials
        from google_auth_oauthlib.flow import InstalledAppFlow
        from google.auth.transport.requests import Request
        from googleapiclient.discovery import build
    except ImportError:
        fail("Google libraries missing. Run:  pip install google-api-python-client google-auth-oauthlib google-auth-httplib2")
    if not CLIENT.exists():
        fail(f"login file not found: {CLIENT}  (download it from Google Cloud > Clients > Desktop app)")
    creds = Credentials.from_authorized_user_file(str(TOKEN), SCOPES) if TOKEN.exists() else None
    if creds and creds.expired and creds.refresh_token:
        try:
            creds.refresh(Request())
        except Exception:
            creds = None
    if not creds or not creds.valid:
        flow = InstalledAppFlow.from_client_secrets_file(str(CLIENT), SCOPES)
        creds = flow.run_local_server(port=0, prompt="consent")
    HOME.mkdir(exist_ok=True)
    TOKEN.write_text(creds.to_json(), encoding="utf-8")
    return build("youtube", "v3", credentials=creds)


def to_rfc3339(s):
    dt = datetime.datetime.fromisoformat(s)
    if dt.tzinfo is None:
        dt = dt.astimezone()  # local time zone
    if dt <= datetime.datetime.now(dt.tzinfo):
        fail("--publish-at must be in the future")
    return dt.astimezone(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.000Z")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--folder")
    ap.add_argument("--privacy", default="private", choices=["private", "unlisted", "public"])
    ap.add_argument("--publish-at", help="local time, e.g. 2026-11-10T15:00 (forces private until then)")
    ap.add_argument("--category", default="28", help="28 Science & Technology (default), 27 Education, 26 Howto & Style")
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--auth-only", action="store_true")
    ap.add_argument("--account", help="second-channel login, e.g. kisses-crimes (separate token, full scope)")
    ap.add_argument("--short", action="store_true", help="treat as a Short even if the folder is not named short")
    ap.add_argument("--force", action="store_true", help="upload even if uploaded.json says it's already up")
    a = ap.parse_args()
    if a.account:
        use_account(a.account)

    if a.auth_only:
        get_service()
        print(f"AUTH_OK: signed in, token saved to {TOKEN}")
        return

    if not a.folder:
        fail("--folder is required")
    folder = Path(a.folder)
    md = folder / "youtube-description.md"
    if not md.exists():
        fail(f"missing {md}")
    log = folder / "uploaded.json"
    if log.exists() and not a.force and not a.dry_run:
        fail(f"already uploaded: {json.loads(log.read_text())['url']}  (use --force to upload again)")

    title, desc, tags = parse_md(md)
    video, thumb = find_files(folder)
    is_short = a.short or folder.name.lower() == "short"
    if is_short:
        thumb = None  # YouTube doesn't take API thumbnails for Shorts; pick the cover frame in the YouTube app
    problems, tag_len = check(title, desc, tags)

    status = {"privacyStatus": a.privacy, "selfDeclaredMadeForKids": False, "embeddable": True}
    if a.publish_at:
        status["privacyStatus"] = "private"
        status["publishAt"] = to_rfc3339(a.publish_at)
    body = {
        "snippet": {"title": title, "description": desc, "tags": tags, "categoryId": a.category,
                    "defaultLanguage": "en", "defaultAudioLanguage": "en"},
        "status": status,
    }

    size_mb = video.stat().st_size / 1e6
    print(f"Video:     {video.name} ({size_mb:.0f} MB){'  [Short]' if is_short else ''}")
    print(f"Thumbnail: {thumb.name if thumb else '(none)'}")
    print(f"Title:     {title}")
    print(f"Desc:      {len(desc)} chars, first line: {desc.splitlines()[0] if desc else ''}")
    print(f"Tags:      {len(tags)} tags, ~{tag_len} chars")
    print(f"Account:   {a.account or 'main channel'}")
    print(f"Privacy:   {status['privacyStatus']}" + (f", publishes {a.publish_at} local" if a.publish_at else ""))
    if problems:
        fail("; ".join(problems))
    if a.dry_run:
        print("DRY_RUN_OK: nothing uploaded")
        return

    from googleapiclient.http import MediaFileUpload
    from googleapiclient.errors import HttpError
    yt = get_service()
    media = MediaFileUpload(str(video), mimetype="video/mp4", chunksize=8 * 1024 * 1024, resumable=True)
    req = yt.videos().insert(part="snippet,status", body=body, media_body=media)
    resp, retries = None, 0
    while resp is None:
        try:
            st, resp = req.next_chunk()
            if st:
                print(f"  uploading... {int(st.progress() * 100)}%", flush=True)
            retries = 0
        except HttpError as e:
            if e.resp.status in (500, 502, 503, 504) and retries < 6:
                retries += 1; time.sleep(2 ** retries); continue
            fail(f"YouTube said: {e}")
        except (ConnectionError, TimeoutError, OSError) as e:
            if retries < 6:
                retries += 1; time.sleep(2 ** retries); continue
            fail(f"network problem: {e}")
    vid = resp["id"]
    url = f"https://youtu.be/{vid}" if not is_short else f"https://youtube.com/shorts/{vid}"
    print(f"  uploaded: {url}")

    thumb_ok = None
    if thumb:
        try:
            yt.thumbnails().set(videoId=vid, media_body=MediaFileUpload(str(thumb), mimetype="image/jpeg")).execute()
            thumb_ok = True
            print("  thumbnail set")
        except HttpError as e:
            thumb_ok = False
            print(f"  THUMBNAIL_FAILED: {e}  (custom thumbnails need a verified channel: youtube.com/verify)")

    final_privacy = resp.get("status", {}).get("privacyStatus")
    log.write_text(json.dumps({"id": vid, "url": url, "title": title, "privacy": final_privacy,
                               "publishAt": status.get("publishAt"), "thumbnail": thumb_ok,
                               "uploaded": datetime.datetime.now().isoformat(timespec="seconds")}, indent=2))
    print(f"UPLOAD_OK: {url}  privacy={final_privacy}")
    print(f"Studio:    https://studio.youtube.com/video/{vid}/edit")


if __name__ == "__main__":
    main()
