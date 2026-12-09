"""TikTok draft uploader for the Layers Explained channel (TikTok Content Posting API, inbox/draft mode).

  python upload.py --auth-only                     sign in once (opens the browser)
  python upload.py --folder "<project>/short" --dry-run
  python upload.py --folder "<project>/short"      upload the Short as a draft to the TikTok inbox
  python upload.py --status <publish_id>           check an upload

Reads the one .mp4 in the folder and tiktok-caption.md (the caption). Inbox uploads can't carry a caption
through the API, so the caption is copied to the clipboard and printed; paste it in the TikTok app when posting.
Keys: %USERPROFILE%\\.tiktok-upload\\client.json  {"client_key": "...", "client_secret": "..."}
Token: %USERPROFILE%\\.tiktok-upload\\token.json (written by --auth-only, refreshed automatically).
Sign-in goes to https://member-x.github.io/tiktok-app-pages/callback.html, which hands the result to a
one-shot listener on http://127.0.0.1:8765. Only the standard library is used.
"""
import argparse, glob, json, math, os, secrets, subprocess, sys, time, urllib.parse, urllib.request, urllib.error, webbrowser
from http.server import BaseHTTPRequestHandler, HTTPServer

HOME = os.path.join(os.path.expanduser("~"), ".tiktok-upload")
CLIENT = os.path.join(HOME, "client.json")
TOKEN = os.path.join(HOME, "token.json")
REDIRECT = "http://127.0.0.1:8765/callback"   # Desktop app type: TikTok only allows localhost/127.0.0.1 redirects
SCOPES = "user.info.basic,video.upload"
API = "https://open.tiktokapis.com"
PORT = 8765


def fail(msg):
    sys.exit(f"UPLOAD_FAILED: {msg}")


def client():
    if not os.path.exists(CLIENT):
        fail(f"key file not found: {CLIENT}")
    c = json.load(open(CLIENT, encoding="utf-8-sig"))
    if "PASTE" in c.get("client_key", "PASTE") or "PASTE" in c.get("client_secret", "PASTE"):
        fail(f"put your Client key and Client secret into {CLIENT} (Notepad), then try again")
    return c


def http(method, url, data=None, headers=None, form=False, raw=None):
    headers = dict(headers or {})
    body = None
    if raw is not None:
        body = raw
    elif data is not None:
        if form:
            body = urllib.parse.urlencode(data).encode(); headers["Content-Type"] = "application/x-www-form-urlencoded"
        else:
            body = json.dumps(data).encode(); headers["Content-Type"] = "application/json; charset=UTF-8"
    req = urllib.request.Request(url, body, headers, method=method)
    try:
        with urllib.request.urlopen(req, timeout=300) as r:
            txt = r.read().decode("utf-8", "replace")
            return r.status, (json.loads(txt) if txt.strip().startswith("{") else txt)
    except urllib.error.HTTPError as e:
        txt = e.read().decode("utf-8", "replace")
        try:
            return e.code, json.loads(txt)
        except Exception:
            return e.code, txt


def save_token(t):
    t["obtained_at"] = int(time.time())
    os.makedirs(HOME, exist_ok=True)
    json.dump(t, open(TOKEN, "w", encoding="utf-8"), indent=1)


def auth(no_browser=False):
    c = client()
    state = secrets.token_urlsafe(16)
    got = {}

    class H(BaseHTTPRequestHandler):
        def do_GET(self):
            if urllib.parse.urlparse(self.path).path == "/start":     # short address that forwards to TikTok sign-in
                self.send_response(302); self.send_header("Location", url); self.end_headers(); return
            q = urllib.parse.parse_qs(urllib.parse.urlparse(self.path).query)
            if not q:
                self.send_response(404); self.end_headers(); return
            got.update({k: v[0] for k, v in q.items()})
            ok = "code" in got and got.get("state") == state
            self.send_response(200); self.send_header("Content-Type", "text/html; charset=utf-8"); self.end_headers()
            self.wfile.write(("<h2>Signed in. You can close this tab.</h2>" if ok else "<h2>Sign-in did not finish. Go back to the terminal.</h2>").encode())

        def log_message(self, *a):
            pass

    srv = HTTPServer(("127.0.0.1", PORT), H)
    # PKCE: required for Desktop apps, harmless for Web. TikTok wants the challenge as a HEX sha256 (not base64url).
    import hashlib
    verifier = secrets.token_urlsafe(48)[:64]
    challenge = hashlib.sha256(verifier.encode()).hexdigest()
    url = "https://www.tiktok.com/v2/auth/authorize/?" + urllib.parse.urlencode(
        {"client_key": c["client_key"], "scope": SCOPES, "response_type": "code", "redirect_uri": REDIRECT, "state": state,
         "code_challenge": challenge, "code_challenge_method": "S256"})
    print(f"SIGN_IN_READY: open  http://127.0.0.1:{PORT}/start  in the browser window you want to sign in from", flush=True)
    if not no_browser:
        webbrowser.open(f"http://127.0.0.1:{PORT}/start")
    srv.timeout = 600
    deadline = time.time() + 600
    while "code" not in got and "error" not in got and time.time() < deadline:
        srv.handle_request()
    srv.server_close()
    if "error" in got:
        fail(f"TikTok said: {got.get('error')} {got.get('error_description', '')}")
    if got.get("state") != state or "code" not in got:
        fail("sign-in timed out or the reply didn't match; run --auth-only again")
    st, t = http("POST", API + "/v2/oauth/token/", {"client_key": c["client_key"], "client_secret": c["client_secret"],
                 "code": got["code"], "grant_type": "authorization_code", "redirect_uri": REDIRECT, "code_verifier": verifier}, form=True)
    if st != 200 or "access_token" not in t:
        fail(f"token exchange failed ({st}): {t}")
    save_token(t)
    who = user_info(t["access_token"])
    print(f"AUTH_OK signed in as {who.get('display_name', '?')} (scopes: {t.get('scope')})")


def token():
    if not os.path.exists(TOKEN):
        fail("not signed in yet; run  python upload.py --auth-only")
    t = json.load(open(TOKEN, encoding="utf-8"))
    if time.time() < t["obtained_at"] + t.get("expires_in", 0) - 300:
        return t["access_token"]
    if time.time() > t["obtained_at"] + t.get("refresh_expires_in", 0) - 60:
        fail("sign-in expired; run  python upload.py --auth-only")
    c = client()
    st, n = http("POST", API + "/v2/oauth/token/", {"client_key": c["client_key"], "client_secret": c["client_secret"],
                 "grant_type": "refresh_token", "refresh_token": t["refresh_token"]}, form=True)
    if st != 200 or "access_token" not in n:
        fail(f"couldn't refresh the sign-in ({st}): {n}. Run --auth-only again")
    save_token(n)
    return n["access_token"]


def user_info(tok):
    st, r = http("GET", API + "/v2/user/info/?fields=open_id,display_name", headers={"Authorization": f"Bearer {tok}"})
    return (r.get("data") or {}).get("user", {}) if isinstance(r, dict) else {}


def caption_of(folder):
    p = os.path.join(folder, "tiktok-caption.md")
    if not os.path.exists(p):
        return None
    txt = open(p, encoding="utf-8").read()
    parts = [s for s in txt.split("\n---") ]
    if len(parts) >= 3:                      # caption written between --- lines (the usual format)
        txt = parts[1].lstrip("-")
    lines = [l for l in txt.splitlines() if not l.lstrip().startswith("# ") and not l.lstrip().startswith("## ")]
    return "\n".join(lines).strip()


def to_clipboard(text):
    try:
        subprocess.run(["clip"], input=text.encode("utf-16le"), check=True)
        return True
    except Exception:
        return False


def plan_chunks(size):
    MB = 1024 * 1024
    if size <= 64 * MB:
        return size, 1
    chunk = 10 * MB
    return chunk, size // chunk           # last chunk carries the remainder (TikTok allows it up to 128 MB)


def upload(folder, dry, force):
    vids = [v for v in glob.glob(os.path.join(folder, "*.mp4"))]
    if len(vids) != 1:
        fail(f"expected exactly one .mp4 in {folder}, found {len(vids)}")
    vid = vids[0]; size = os.path.getsize(vid)
    cap = caption_of(folder)
    done = os.path.join(folder, "tiktok-uploaded.json")
    chunk, count = plan_chunks(size)
    print(f"VIDEO   {vid}\nSIZE    {size / 1048576:.1f} MB in {count} chunk(s)\nCAPTION {'(none - tiktok-caption.md missing)' if cap is None else str(len(cap)) + ' characters'}")
    if cap:
        print("-----\n" + cap + "\n-----")
    if os.path.exists(done) and not force:
        fail(f"already uploaded ({done}); pass --force to send it again")
    if dry:
        print("DRY_RUN_OK"); return
    tok = token()
    who = user_info(tok)
    print(f"ACCOUNT {who.get('display_name', '?')}", flush=True)
    st, r = http("POST", API + "/v2/post/publish/inbox/video/init/",
                 {"source_info": {"source": "FILE_UPLOAD", "video_size": size, "chunk_size": chunk, "total_chunk_count": count}},
                 headers={"Authorization": f"Bearer {tok}"})
    err = (r.get("error") or {}) if isinstance(r, dict) else {}
    if st != 200 or err.get("code") not in (None, "ok"):
        fail(f"TikTok refused the upload ({st}): {err.get('code')} {err.get('message')}")
    pid, up = r["data"]["publish_id"], r["data"]["upload_url"]
    with open(vid, "rb") as f:
        for i in range(count):
            start = i * chunk
            end = size - 1 if i == count - 1 else start + chunk - 1
            f.seek(start); part = f.read(end - start + 1)
            s2, r2 = http("PUT", up, raw=part, headers={"Content-Type": "video/mp4", "Content-Length": str(len(part)),
                                                         "Content-Range": f"bytes {start}-{end}/{size}"})
            if s2 not in (200, 201, 206):
                fail(f"chunk {i + 1}/{count} failed ({s2}): {r2}")
            print(f"sent chunk {i + 1}/{count}", flush=True)
    final = wait_status(tok, pid)
    json.dump({"publish_id": pid, "status": final, "video": os.path.basename(vid), "uploaded_at": time.strftime("%Y-%m-%d %H:%M:%S")},
              open(done, "w", encoding="utf-8"), indent=1)
    if cap and to_clipboard(cap):
        print("CAPTION copied to the clipboard - paste it in TikTok when you post the draft.")
    print(f"UPLOAD_OK publish_id={pid} status={final}. Open TikTok > inbox notification to finish the post.")


def wait_status(tok, pid, tries=30):
    last = None
    for _ in range(tries):
        st, r = http("POST", API + "/v2/post/publish/status/fetch/", {"publish_id": pid}, headers={"Authorization": f"Bearer {tok}"})
        s = ((r.get("data") or {}).get("status") if isinstance(r, dict) else None) or "UNKNOWN"
        if s != last:
            print(f"status {s}", flush=True); last = s
        if s in ("SEND_TO_USER_INBOX", "PUBLISH_COMPLETE"):
            return s
        if s == "FAILED":
            fail(f"TikTok processing failed: {(r.get('data') or {}).get('fail_reason')}")
        time.sleep(4)
    return last


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--folder"); ap.add_argument("--dry-run", action="store_true"); ap.add_argument("--force", action="store_true")
    ap.add_argument("--auth-only", action="store_true"); ap.add_argument("--status")
    ap.add_argument("--no-browser", action="store_true", help="don't open a browser; open http://127.0.0.1:8765/start yourself")
    a = ap.parse_args()
    if a.auth_only:
        return auth(a.no_browser)
    if a.status:
        print(wait_status(token(), a.status, tries=1)); return
    if not a.folder:
        ap.error("give --folder, --auth-only or --status")
    upload(a.folder, a.dry_run, a.force)


if __name__ == "__main__":
    main()
