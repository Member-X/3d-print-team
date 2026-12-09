"""Check the Related video on every public Layers Explained Short (<=3 min) against the 'Full video' link in its description.
The Data API has no Related-video field; it's read from the public Shorts player data (reel_item_watch). Read-only.
usage: python check_related.py   -> prints OK / NONE / DIFF per Short"""
import os, sys, re, json, urllib.request
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import upload
upload.use_account("layers"); yt = upload.get_service()
up = yt.channels().list(part="contentDetails", mine=True).execute()["items"][0]["contentDetails"]["relatedPlaylists"]["uploads"]
ids, tok = [], None
while True:
    r = yt.playlistItems().list(part="contentDetails", playlistId=up, maxResults=50, pageToken=tok).execute()
    ids += [i["contentDetails"]["videoId"] for i in r["items"]]; tok = r.get("nextPageToken")
    if not tok: break
V = {}
for k in range(0, len(ids), 50):
    for v in yt.videos().list(part="snippet,status,contentDetails", id=",".join(ids[k:k + 50])).execute()["items"]:
        m = re.match(r"PT(?:(\d+)M)?(?:(\d+)S)?$", v["contentDetails"]["duration"])
        if m: V[v["id"]] = dict(id=v["id"], pub=v["snippet"]["publishedAt"][:10], title=v["snippet"]["title"], secs=int(m[1] or 0) * 60 + int(m[2] or 0), priv=v["status"]["privacyStatus"], desc=v["snippet"]["description"])
def reel(vid):
    body = {"context": {"client": {"clientName": "WEB", "clientVersion": "2.20251201.01.00", "hl": "en", "gl": "US"}}, "playerRequest": {"videoId": vid}, "params": "CA8%3D", "disablePlayerResponse": True}
    r = urllib.request.Request("https://www.youtube.com/youtubei/v1/reel/reel_item_watch?prettyPrint=false", data=json.dumps(body).encode(), headers={"Content-Type": "application/json", "User-Agent": "Mozilla/5.0"})
    return json.loads(urllib.request.urlopen(r).read().decode())
def walk(o, p=""):
    if isinstance(o, dict):
        for k, v in o.items():
            if k == "videoId" and isinstance(v, str): yield p, v
            yield from walk(v, p + "/" + k)
    elif isinstance(o, list):
        for x in o: yield from walk(x, p)
def expected(d):
    m = re.search(r"[Ff]ull (?:video|walkthrough)[^\n]*?(?:youtu\.be/|watch\?v=)([\w-]{11})", d) or re.search(r"(?:youtu\.be/|watch\?v=)([\w-]{11})", d)
    return m[1] if m else None
n = ok = 0
for v in sorted((v for v in V.values() if v["secs"] <= 180 and v["priv"] == "public"), key=lambda v: v["pub"]):
    rel = next((x for p, x in walk(reel(v["id"])) if x != v["id"] and "ButtonViewModel" in p and "watchEndpoint" in p), None)
    exp = expected(v["desc"]); n += 1
    st = "NONE" if not rel else ("OK" if rel == exp or not exp else "DIFF"); ok += st == "OK"
    print(f"{st:4} {v['pub']} {v['id']} {v['title'][:50]}  related={rel} expected={exp}")
print(f"{ok} of {n} OK")
