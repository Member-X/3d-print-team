"""Adds silence to the voiceover -> shaped-boxes-lids-voiceover-held.{wav,srt,sections.json}.
- HOLD s after each demo section (user rule 2026-12-06: hold on the result)
- MID: extra seconds inside a section, put in the gap before the cue that starts with the phrase
  (user 2026-12-08: give time to actually see the lip).
The pauses are saved in sections.json ("pauses": [[raw time, seconds], ...]) so gen_timeline can move the recorder's marks."""
import wave, re, json, array
HOLD = 3.5
DEMO = {"THE HEXAGON BOX", "THE ROUND TWIST BOX", "THE HEART BOX", "THE CAPSULE PENCIL BOX", "THE STAR BOX", "THE TRIANGLE BOX"}
MID = {"and hollow it with two point four": 1.2, "and hollow it with two millimeter": 1.5,
       "Then, in the star's settings": 1.5, "Hollow, two millimeters.": 1.5,
       # user 2026-12-17: the capsule lid clicks (from 5:43) were too quick to follow
       "Push in, with@320": 1.5, "with a Hinge at the back@320": 1.5, "a three millimeter pin@320": 1.0,
       "Then I set Latches to one@320": 1.2, "and under Kind@320": 0.8}  # user 2026-12-17: size steps felt rushed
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
    ph, _, after = ph.partition("@"); after = float(after or 0)  # "phrase@320": the first match after 320 s (raw)
    k = next((i for i, c in enumerate(cues) if c[0] >= after and c[2].startswith(ph)), None)
    if k is not None: pauses.append([round((cues[k - 1][1] + cues[k][0]) / 2, 3), p]); continue
    k = next(i for i, c in enumerate(cues) if c[0] >= after and ph in c[2]); s, e, t = cues[k]  # inside a line: before those words
    pauses.append([quietest(s + (e - s) * t.index(ph) / len(t)), p])
# AUTO PACE (user 2026-12-17: clicks should be followable, as if the viewer is copying the steps).
# For every recorded step, if the footage between two marks would play faster than PACE, add silence just
# before the later mark's words so it plays at PACE. Marks run ~0.2 s ahead of the .srt (gen_timeline allows 0.35).
PACE, MAXP = 1.1, 3.0
LOUD = sum(abs(v) for v in A[::50]) / len(A[::50])  # average loudness of the voice
import os
auto = []
for n, s0, e0 in secs:
    mk = f"footage/{n}.marks.json"
    if not os.path.exists(mk): continue
    m = json.load(open(mk))["marks"]
    pts = [(0.0, 0.0)] + [(x["actual"], x["target"]) for x in m]
    for (a0, t0), (a1, t1), x in zip(pts, pts[1:], m):
        if a1 - a0 < 0.6: continue
        have = (t1 - t0) + sum(p for at, p in pauses + auto if s0 + t0 + 0.35 < at <= s0 + t1 + 0.35)
        need = (a1 - a0) / PACE - have
        if need > 0.15:
            at = quietest(s0 + t1 - 0.1, span=0.3)
            seg = A[idx(at - 0.02):idx(at + 0.02)]
            if sum(abs(v) for v in seg) / max(1, len(seg)) > 0.05 * LOUD:  # not a real gap: use the gap before this sentence
                k = max(i for i, c in enumerate(cues) if c[0] <= s0 + t1 + 0.35)
                gap = round((cues[k - 1][1] + cues[k][0]) / 2, 3)
                if gap > s0 + t0 + 0.35: at = gap
            auto.append([at, round(min(MAXP, need), 2)])
            print(f"  pace {n[4:]:<20} {x['phrase'][:30]:<30} +{min(MAXP, need):.2f}s" + ("  (capped)" if need > MAXP else ""))
pauses += auto
print("auto pace total +%.1fs" % sum(p for _, p in auto))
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

