"""Adds silence to the voiceover -> shaped-boxes-lids-voiceover-held.{wav,srt,sections.json}.
- HOLD s after each demo section (user rule 2026-12-06: hold on the result)
- MID: extra seconds inside a section, put in the gap before the cue that starts with the phrase
  (user 2026-12-08: give time to actually see the lip).
The pauses are saved in sections.json ("pauses": [[raw time, seconds], ...]) so gen_timeline can move the recorder's marks."""
import wave, re, json, array
HOLD = 3.5
DEMO = {"THE HEXAGON BOX", "THE ROUND TWIST BOX", "THE HEART BOX", "THE CAPSULE PENCIL BOX", "THE STAR BOX", "THE TRIANGLE BOX"}
MID = {"and hollow it with two point four": 1.2, "and hollow it with two millimeter": 1.5,
       "Then, in the star's settings": 1.5, "Hollow, two millimeters.": 1.5}  # user 2026-12-17: size steps felt rushed
B = "shaped-boxes-lids-voiceover"
w = wave.open(B + ".wav"); prm = w.getparams(); A = array.array("h", w.readframes(w.getnframes())); rate, ch = prm.framerate, prm.nchannels
end = len(A) / ch / rate
sj = json.load(open(B + ".sections.json")); secs = sj["sections"]
cues = []
for b in open(B + ".srt", encoding="utf8").read().strip().split("\n\n"):
    L = b.strip().split("\n"); g = list(map(int, re.findall(r"\d+", L[1]))); cues.append([g[0]*3600+g[1]*60+g[2]+g[3]/1000, g[4]*3600+g[5]*60+g[6]+g[7]/1000, " ".join(L[2:])])
idx = lambda t: int(round(t * rate)) * ch
def quietest(t, span=0.45, win=0.04):
    """The quietest 40 ms near t, so a pause inside a sentence lands in the breath, not mid-word."""
    best, bt = None, t
    for k in range(int(-span / 0.01), int(span / 0.01) + 1):
        a = t + k * 0.01; seg = A[idx(a):idx(a + win)]
        e = sum(abs(x) for x in seg) / max(1, len(seg))
        if best is None or e < best: best, bt = e, a + win / 2
    return round(bt, 3)
pauses = []
for i, (n, s, e) in enumerate(secs):
    if n in DEMO: pauses.append([secs[i + 1][1] if i + 1 < len(secs) else end, HOLD])
for ph, p in MID.items():
    k = next((i for i, c in enumerate(cues) if c[2].startswith(ph)), None)
    if k is not None: pauses.append([round((cues[k - 1][1] + cues[k][0]) / 2, 3), p]); continue
    k = next(i for i, c in enumerate(cues) if ph in c[2]); s, e, t = cues[k]  # inside a line: before those words
    pauses.append([quietest(s + (e - s) * t.index(ph) / len(t)), p])
pauses.sort()
shift = lambda t: sum(p for at, p in pauses if at <= t + 0.05)  # a line can start a few ms before the section mark
out = array.array("h"); last = 0.0
for at, p in pauses:
    out.extend(A[idx(last):idx(at)]); out.extend(array.array("h", [0]) * idx(p)); last = at
out.extend(A[idx(last):])
f = lambda t: "%02d:%02d:%02d,%03d" % (t // 3600, t % 3600 // 60, int(t % 60), round((t % 1) * 1000) % 1000)
new = [(a + shift(a), b + shift(a), t) for a, b, t in cues]
o = wave.open(B + "-held.wav", "wb"); o.setparams(prm); o.writeframes(out.tobytes()); o.close()
open(B + "-held.srt", "w", encoding="utf8").write("\n\n".join(f"{k+1}\n{f(a)} --> {f(b)}\n{t}" for k, (a, b, t) in enumerate(new)) + "\n")
hs = [[n, round(s + shift(s), 2), round(e + shift(s) + (shift(e) - shift(s) if e - s > 0 else 0), 2)] for n, s, e in secs]
total = len(out) / ch / rate
json.dump({"sections": hs, "total": round(total + 1.5, 2), "pauses": pauses}, open(B + "-held.sections.json", "w"), indent=1)
print("held length %d:%02d" % (total // 60, total % 60)); [print(" ", x) for x in hs]

