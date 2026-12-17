"""Adds HOLD s of silence after each demo section (user rule 2026-12-06: hold on the result) ->
joining-printed-parts-voiceover-held.{wav,srt,sections.json}. Times inside a section don't change."""
import wave, re, json, array
HOLD = 3.5
DEMO = {"DOWEL PINS", "DOVETAIL", "A LIP FOR HOLLOW PARTS", "MAGNETS", "HEAT-SET INSERTS", "SCREW AND NUT", "PRINTED THREADS", "SNAP-FIT", "HIRTH JOINT"}
B = "joining-printed-parts-voiceover"
w = wave.open(B + ".wav"); prm = w.getparams(); A = array.array("h", w.readframes(w.getnframes())); rate, ch = prm.framerate, prm.nchannels
sj = json.load(open(B + ".sections.json")); secs = sj["sections"]
idx = lambda t: int(round(t * rate)) * ch
cues = []
for b in open(B + ".srt", encoding="utf8").read().strip().split("\n\n"):
    L = b.strip().split("\n"); g = list(map(int, re.findall(r"\d+", L[1]))); cues.append([g[0]*3600+g[1]*60+g[2]+g[3]/1000, g[4]*3600+g[5]*60+g[6]+g[7]/1000, " ".join(L[2:])])
out = array.array("h"); shift = 0.0; cuts = []  # (orig time, shift after)
for i, (n, s, e) in enumerate(secs):
    nxt = secs[i + 1][1] if i + 1 < len(secs) else len(A) / ch / rate
    out.extend(A[idx(s):idx(nxt)] if i else A[0:idx(nxt)])
    secs[i] = [n, round(s + shift, 2), round(e + shift, 2)]
    if n in DEMO: out.extend(array.array("h", [0]) * idx(HOLD)); shift += HOLD
    cuts.append((nxt, shift))
def sh(t):
    for c, s in cuts:
        if t < c - 1e-6: return t + (s - (HOLD if False else 0)) - (s - prev(c))
    return t + cuts[-1][1]
def prev(c):
    p = 0.0
    for cc, s in cuts:
        if cc >= c: return p
        p = s
    return p
f = lambda t: "%02d:%02d:%02d,%03d" % (t // 3600, t % 3600 // 60, int(t % 60), round((t % 1) * 1000) % 1000)
new = []
for a, b, t in cues:
    off = prev(next(c for c, _ in cuts if a < c - 0.05) if any(a < c - 0.05 for c, _ in cuts) else 1e9)
    new.append((a + off, b + off, t))
o = wave.open(B + "-held.wav", "wb"); o.setparams(prm); o.writeframes(out.tobytes()); o.close()
open(B + "-held.srt", "w", encoding="utf8").write("\n\n".join(f"{k+1}\n{f(a)} --> {f(b)}\n{t}" for k, (a, b, t) in enumerate(new)) + "\n")
total = len(out) / ch / rate
json.dump({"sections": secs, "total": round(total + 1.5, 2)}, open(B + "-held.sections.json", "w"), indent=1)
print("held length %d:%02d" % (total // 60, total % 60)); [print(" ", x) for x in secs]
