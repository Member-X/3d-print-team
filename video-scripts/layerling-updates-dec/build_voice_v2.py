"""v2 voice: drop the 'clear the workplane' lines, splice re-voiced sentences, add a HOLD of silence after each demo section.
Reads orig-v1/, writes layerling-updates-dec-voiceover.{wav,srt,sections.json}."""
import wave, re, json, array, sys
HOLD = 3.5
DROP = {"Every section starts on an empty workplane, so you can follow along from scratch.", "Let's start with an empty workplane.",
        "Clear the workplane again.", "Clear the workplane."}
REPL = {"Clear the workplane, and add a cylinder, or an egg shape, or almost any body you like.": 0,
        "Clear the workplane, and make a round disc, like a coaster.": 1}
# new sentences (revoice srt entries 2..6) spoken right after this line, with a short pause after each (user, 2026-12-06)
INSERT_AFTER = {"If a light-colored tool gets missed, or a shadow gets picked up, change the Sensitivity.": [2, 3, 4, 5, 6]}
INS_GAP = 0.25
HOLD_AFTER = {"PEGBOARD PARTS", "THE NEW HOOK STYLES", "A BOARD TO SHOW THEM OFF", "BEFORE YOU PRINT A HOOK", "BOXES AND LABELS",
              "A TRAY FOR EVERY TOOL", "TOOL INSERT SETTINGS", "OPEN WALLS WITH VORONOI CELLS", "PARTIAL CYLINDERS AND RINGS",
              "TEXTURES: TREE RINGS AND COPY-PASTE"}
RV = sys.argv[1]  # folder with revoice-voiceover.wav/.srt
def srt(p):
    out = []
    for b in open(p, encoding="utf8").read().strip().split("\n\n"):
        L = b.strip().split("\n"); g = list(map(int, re.findall(r"\d+", L[1])))
        out.append([g[0]*3600+g[1]*60+g[2]+g[3]/1000, g[4]*3600+g[5]*60+g[6]+g[7]/1000, " ".join(L[2:])])
    return out
def rd(p):
    w = wave.open(p); prm = w.getparams(); a = array.array("h", w.readframes(w.getnframes())); return prm, a
prm, A = rd("orig-v1/layerling-updates-dec-voiceover.wav"); rate, ch = prm.framerate, prm.nchannels
prm2, B = rd(RV + "/revoice-voiceover.wav"); assert prm2.framerate == rate and prm2.nchannels == ch, (prm, prm2)
S = srt("orig-v1/layerling-updates-dec-voiceover.srt"); R = srt(RV + "/revoice-voiceover.srt")
secs = json.load(open("orig-v1/layerling-updates-dec-voiceover.sections.json"))["sections"]
idx = lambda t: int(round(t * rate)) * ch
total = len(A) / ch / rate
out = array.array("h"); new_srt = []; new_secs = []; cur_sec = None
def now(): return len(out) / ch / rate
for i, (s, e, text) in enumerate(S):
    nxt = S[i + 1][0] if i + 1 < len(S) else total
    sec_here = [n for n, ss, _ in secs if abs(ss - s) < 0.25]
    if sec_here:
        if cur_sec and cur_sec in HOLD_AFTER: out.extend(array.array("h", [0]) * idx(HOLD))
        cur_sec = sec_here[0]; new_secs.append([cur_sec, round(now(), 2)])
    if text in DROP: continue
    gap = nxt - e
    if text in REPL:
        k = REPL[text]; rs, re_, rt = R[k]; seg = B[idx(rs):idx(re_)]
        t0 = now(); out.extend(seg); new_srt.append([t0, now(), rt]); out.extend(array.array("h", [0]) * idx(gap)); continue
    if text in INSERT_AFTER:
        t0 = now(); out.extend(A[idx(s):idx(e)]); new_srt.append([t0, now(), text]); out.extend(array.array("h", [0]) * idx(INS_GAP))
        for k in INSERT_AFTER[text]:
            rs, re_, rt = R[k]; t1 = now(); out.extend(B[idx(rs):idx(re_)]); new_srt.append([t1, now(), rt]); out.extend(array.array("h", [0]) * idx(INS_GAP))
        out.extend(array.array("h", [0]) * idx(max(0, nxt - e - INS_GAP))); continue
    t0 = now(); out.extend(A[idx(s):idx(nxt)]); new_srt.append([t0, t0 + (e - s), text])
end = now()
for i in range(len(new_secs)): new_secs[i].append(round(new_secs[i + 1][1] - 0.18, 2) if i + 1 < len(new_secs) else round(end, 2))
w = wave.open("layerling-updates-dec-voiceover.wav", "wb"); w.setparams(prm); w.writeframes(out.tobytes()); w.close()
f = lambda t: "%02d:%02d:%02d,%03d" % (t // 3600, t % 3600 // 60, int(t % 60), round((t % 1) * 1000) % 1000)
open("layerling-updates-dec-voiceover.srt", "w", encoding="utf8").write("\n\n".join(f"{n+1}\n{f(a)} --> {f(b)}\n{t}" for n, (a, b, t) in enumerate(new_srt)) + "\n")
json.dump({"sections": new_secs, "total": round(end, 2)}, open("layerling-updates-dec-voiceover.sections.json", "w"), indent=1)
print("length %.1f s (was %.1f)" % (end, total)); [print(" ", n, s) for n, s, _ in new_secs]
