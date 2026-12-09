"""bluesky.py — post a Short (video + caption) to Bluesky via the AT Protocol. Standard library only.

  python bluesky.py --folder "<project>/short" --dry-run     show the post, check login + upload limits, post nothing
  python bluesky.py --folder "<project>/short"               post it (the hub asks the boss first)
  python bluesky.py --text-only "hello"                      post plain text (tests)

Reads the one .mp4 in the folder and the caption from
bluesky-caption.md, falling back to tiktok-caption.md (text between the --- lines). Captions are capped at 300 characters.
Login: handle from env BLUESKY_HANDLE (default thelayersexplained.bsky.social), app password from env BLUESKY_APP_PASSWORD.
Writes bluesky-posted.json in the folder and refuses to post the same folder twice unless --force.
"""
import argparse, glob, json, os, re, sys, time, urllib.parse, urllib.request, urllib.error
from datetime import datetime, timezone

ENTRY = "https://bsky.social"
VIDEO = "https://video.bsky.app"
DEFAULT_HANDLE = "thelayersexplained.bsky.social"
LIMIT = 300


def fail(msg):
    sys.exit(f"BLUESKY_FAILED: {msg}")


def env(name):
    v = os.environ.get(name)
    if not v and sys.platform == "win32":
        import winreg
        try:
            with winreg.OpenKey(winreg.HKEY_CURRENT_USER, "Environment") as k:
                v = winreg.QueryValueEx(k, name)[0]
        except OSError:
            v = None
    return v


def call(method, url, token=None, data=None, raw=None, ctype=None, timeout=120):
    h = {}
    if token:
        h["Authorization"] = f"Bearer {token}"
    body = None
    if raw is not None:
        body = raw; h["Content-Type"] = ctype or "application/octet-stream"
    elif data is not None:
        body = json.dumps(data).encode(); h["Content-Type"] = "application/json"
    req = urllib.request.Request(url, body, h, method=method)
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            t = r.read().decode("utf-8", "replace")
            return r.status, (json.loads(t) if t.strip() else {})
    except urllib.error.HTTPError as e:
        t = e.read().decode("utf-8", "replace")
        try:
            return e.code, json.loads(t)
        except Exception:
            return e.code, {"error": t[:300]}


# ---------- session ----------
class Session:
    def __init__(self):
        handle = env("BLUESKY_HANDLE") or DEFAULT_HANDLE
        pw = env("BLUESKY_APP_PASSWORD")
        if not pw:
            fail("env BLUESKY_APP_PASSWORD is not set (create an app password in Bluesky > Settings > Privacy and security > App passwords)")
        st, r = call("POST", f"{ENTRY}/xrpc/com.atproto.server.createSession", data={"identifier": handle, "password": pw})
        if st != 200:
            fail(f"login refused ({st}): {r.get('error')} {r.get('message', '')}")
        self.handle, self.did, self.jwt = r["handle"], r["did"], r["accessJwt"]
        self.email_ok = r.get("emailConfirmed", None)
        self.pds = ENTRY
        for s in (r.get("didDoc") or {}).get("service", []):
            if s.get("id", "").endswith("#atproto_pds"):
                self.pds = s["serviceEndpoint"].rstrip("/")

    def service_auth(self, aud, lxm, minutes=30):
        q = urllib.parse.urlencode({"aud": aud, "lxm": lxm, "exp": int(time.time()) + minutes * 60})
        st, r = call("GET", f"{self.pds}/xrpc/com.atproto.server.getServiceAuth?{q}", token=self.jwt)
        if st != 200:
            fail(f"service auth failed ({st}): {r}")
        return r["token"]


# ---------- caption + facets ----------
def caption_of(folder):
    for name in ("bluesky-caption.md", "tiktok-caption.md"):
        p = os.path.join(folder, name)
        if os.path.exists(p):
            txt = open(p, encoding="utf-8").read()
            parts = txt.split("\n---")
            if len(parts) >= 3:
                txt = parts[1].lstrip("-")
            lines = [l for l in txt.splitlines() if not l.lstrip().startswith(("# ", "## "))]
            return "\n".join(lines).strip(), name
    return None, None


def facets(text):
    """clickable links and hashtags; AT Protocol needs UTF-8 byte offsets."""
    out = []
    b = lambda i: len(text[:i].encode("utf-8"))
    for m in re.finditer(r"(https?://[^\s]+|(?<![\w/])(?:youtu\.be|youtube\.com|www\.[\w.-]+)/[^\s]*)", text):
        uri = m.group(0).rstrip(".,)")
        end = m.start() + len(uri)
        out.append({"index": {"byteStart": b(m.start()), "byteEnd": b(end)},
                    "features": [{"$type": "app.bsky.richtext.facet#link", "uri": uri if uri.startswith("http") else "https://" + uri}]})
    for m in re.finditer(r"(?<![\w#])#(\w*[A-Za-z]\w*)", text):
        out.append({"index": {"byteStart": b(m.start()), "byteEnd": b(m.end())},
                    "features": [{"$type": "app.bsky.richtext.facet#tag", "tag": m.group(1)}]})
    return out


def fit(text):
    """keep under 300 characters: drop hashtags from the end first, then trim the first paragraph."""
    if len(text) <= LIMIT:
        return text
    lines = text.split("\n")
    while len("\n".join(lines)) > LIMIT and lines and lines[-1].strip().startswith("#"):
        tags = lines[-1].split()
        lines[-1] = " ".join(tags[:-1])
        if not lines[-1].strip():
            lines.pop()
    t = "\n".join(lines).strip()
    if len(t) > LIMIT:
        fail(f"caption is {len(t)} characters even without hashtags; write a shorter bluesky-caption.md (max {LIMIT})")
    return t


# ---------- video ----------
def video_of(folder):
    vids = [v for v in glob.glob(os.path.join(folder, "*.mp4"))]
    if len(vids) != 1:
        fail(f"expected exactly one .mp4 in {folder}, found {len(vids)}")
    return vids[0]


def upload_limits(s):
    tok = s.service_auth("did:web:video.bsky.app", "app.bsky.video.getUploadLimits")
    st, r = call("GET", f"{VIDEO}/xrpc/app.bsky.video.getUploadLimits", token=tok)
    return st, r


def upload_video(s, path):
    host = urllib.parse.urlparse(s.pds).hostname
    tok = s.service_auth(f"did:web:{host}", "com.atproto.repo.uploadBlob")
    q = urllib.parse.urlencode({"did": s.did, "name": os.path.basename(path)})
    data = open(path, "rb").read()
    st, r = call("POST", f"{VIDEO}/xrpc/app.bsky.video.uploadVideo?{q}", token=tok, raw=data, ctype="video/mp4", timeout=600)
    job = r if "jobId" in r else r.get("jobStatus", r)
    if st not in (200, 409) or "jobId" not in job:
        fail(f"video upload refused ({st}): {r}")
    jid = job["jobId"]; last = None
    for _ in range(120):
        st, r = call("GET", f"{VIDEO}/xrpc/app.bsky.video.getJobStatus?jobId={jid}")
        js = r.get("jobStatus", {})
        state = js.get("state")
        if state != last:
            print(f"video {state} {js.get('progress', '')}", flush=True); last = state
        if js.get("blob"):
            return js["blob"]
        if state == "JOB_STATE_FAILED":
            fail(f"Bluesky couldn't process the video: {js.get('error') or js.get('message')}")
        time.sleep(3)
    fail("video processing timed out")


def dims(path):
    try:
        import subprocess
        o = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=p=0", path], capture_output=True, text=True).stdout.strip()
        w, h = o.split(",")[:2]
        return int(w), int(h)
    except Exception:
        return 1080, 1920


def post(s, text, embed=None):
    rec = {"$type": "app.bsky.feed.post", "text": text, "createdAt": datetime.now(timezone.utc).isoformat().replace("+00:00", "Z"), "langs": ["en"]}
    f = facets(text)
    if f:
        rec["facets"] = f
    if embed:
        rec["embed"] = embed
    st, r = call("POST", f"{s.pds}/xrpc/com.atproto.repo.createRecord", token=s.jwt, data={"repo": s.did, "collection": "app.bsky.feed.post", "record": rec})
    if st != 200:
        fail(f"post refused ({st}): {r.get('error')} {r.get('message', '')}")
    rkey = r["uri"].rsplit("/", 1)[-1]
    return r["uri"], r["cid"], f"https://bsky.app/profile/{s.handle}/post/{rkey}"


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--folder"); ap.add_argument("--dry-run", action="store_true"); ap.add_argument("--force", action="store_true")
    ap.add_argument("--text-only")
    a = ap.parse_args()
    if a.text_only:
        s = Session(); uri, cid, url = post(s, fit(a.text_only)); print(f"POST_OK {url}"); return
    if not a.folder:
        ap.error("give --folder or --text-only")
    vid = video_of(a.folder)
    cap, src = caption_of(a.folder)
    if not cap:
        fail("no bluesky-caption.md or tiktok-caption.md in the folder")
    text = fit(cap)
    done = os.path.join(a.folder, "bluesky-posted.json")
    w, h = dims(vid)
    print(f"VIDEO   {vid} ({os.path.getsize(vid) / 1048576:.1f} MB, {w}x{h})\nCAPTION from {src}, {len(text)}/{LIMIT} characters, {len(facets(text))} clickable link/tag(s)\n-----\n{text}\n-----")
    if os.path.exists(done) and not a.force:
        fail(f"already posted ({done}); pass --force to post again")
    s = Session()
    print(f"ACCOUNT {s.handle} (email confirmed: {s.email_ok})")
    st, lim = upload_limits(s)
    print(f"LIMITS  {lim}" if st == 200 else f"LIMITS  could not read ({st}): {lim}")
    if lim.get("canUpload") is False or lim.get("error") == "unconfirmed_email":
        if lim.get("error") == "unconfirmed_email":
            fail("Bluesky says the account's email isn't confirmed, so it won't take videos. In Bluesky: Settings > Account > verify your email (click the link in the email Bluesky sends), then try again.")
        fail(f"Bluesky says this account can't upload video right now: {lim.get('error') or lim.get('message')}")
    if a.dry_run:
        print("DRY_RUN_OK: nothing posted"); return
    blob = upload_video(s, vid)
    uri, cid, url = post(s, text, {"$type": "app.bsky.embed.video", "video": blob, "aspectRatio": {"width": w, "height": h}})
    json.dump({"uri": uri, "cid": cid, "url": url, "video": os.path.basename(vid), "posted": time.strftime("%Y-%m-%dT%H:%M:%S")}, open(done, "w", encoding="utf-8"), indent=1)
    print(f"POST_OK {url}")


if __name__ == "__main__":
    main()
