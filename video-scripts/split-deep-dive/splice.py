"""Splice re-voiced sentences into the raw voiceover without re-voicing everything (2026-12-19).
Ryan HD timing drifts a little on each run, so a full re-voice would knock every recorded clip off its words.
Usage: python splice.py <splice-voiceover.wav> <splice-voiceover.srt>
Edits below: each replaces one old sentence (or inserts after one) with cues from the splice voiceover.
Writes the raw voiceover .wav/.srt/.txt, the script .md, and shifts the marks of clips that are not re-recorded."""
import json, re, sys, wave, array, os
B = "split-deep-dive-voiceover"
GAP = 0.18  # the voice's own gap between sentences in one paragraph
EDITS = [  # (mode, old sentence, [new cue numbers in the splice srt])
    ("replace", "At the top of the panel there's a Mode row with the four jobs: Split in two, Stretch, Fit printer, and By colour.", [1]),
    ("replace", "I type minus fifteen, and the plane drops fifteen millimeters below the top.", [2, 3]),
    ("after", "Print the die in one color and the dots in the other.", [4, 5]),
]
MARK_RENAME = {"and the plane drops": ("The plane drops", 3)}  # phrase -> (new phrase, splice cue it now starts)
KEEP_MARKS = ["WHERE IT LIVES", "PICK FACE: A LID FROM ANY BOX"]  # clips kept; the others in edited sections are re-recorded

def rd(p):
    w = wave.open(p); prm = w.getparams(); a = array.array("h", w.readframes(w.getnframes())); return prm, a
def cues_of(p):
    out = []
    for b in open(p, encoding="utf8").read().strip().split("\n\n"):
        L = b.strip().split("\n"); g = list(map(int, re.findall(r"\d+", L[1])))
        out.append([g[0]*3600+g[1]*60+g[2]+g[3]/1000, g[4]*3600+g[5]*60+g[6]+g[7]/1000, " ".join(L[2:])])
    return out
ts = lambda s: "%02d:%02d:%02d,%03d" % (s // 3600, s % 3600 // 60, int(s % 60), round((s - int(s)) * 1000) % 1000)

prm, A = rd(B + ".wav"); R = prm.framerate
nprm, N = rd(sys.argv[1]); assert nprm.framerate == R and nprm.nchannels == 1
cues, ncues = cues_of(B + ".srt"), cues_of(sys.argv[2])
sec_old = json.load(open(B + ".sections.json"))["sections"]
S = lambda t: int(round(t * R))

shifts = []  # (old abs time from which later audio moves, delta)
new_cue_start = {}
for mode, old, nums in sorted(EDITS, key=lambda e: -next(c[0] for c in cues if c[2] == e[1])):
    i = next(k for k, c in enumerate(cues) if c[2] == old)
    seg0, seg1 = ncues[nums[0] - 1][0], ncues[nums[-1] - 1][1]
    ins = N[S(seg0):S(seg1)]
    if mode == "replace":
        a0, a1 = cues[i][0], cues[i][1]
        A = A[:S(a0)] + ins + A[S(a1):]
        new = [[a0 + ncues[n - 1][0] - seg0, a0 + ncues[n - 1][1] - seg0, ncues[n - 1][2]] for n in nums]
        delta = (seg1 - seg0) - (a1 - a0); at = a1
        cues[i:i + 1] = new
    else:
        a0 = cues[i][1] + GAP
        A = A[:S(cues[i][1])] + array.array("h", [0] * S(GAP)) + ins + A[S(cues[i][1]):]
        new = [[a0 + ncues[n - 1][0] - seg0, a0 + ncues[n - 1][1] - seg0, ncues[n - 1][2]] for n in nums]
        delta = GAP + (seg1 - seg0); at = cues[i][1]
        cues[i + 1:i + 1] = new
    for c in cues[i + len(new) + (0 if mode == "replace" else 1):]: c[0] += delta; c[1] += delta
    for n, c in zip(nums, new): new_cue_start[n] = (c[0], at, delta)
    shifts.append((at, delta)); print(f"{mode:8s} at {at:7.2f}s  {delta:+.2f}s  {old[:50]}")

w = wave.open(B + ".wav", "wb"); w.setparams(prm); w.writeframes(A.tobytes()); w.close()
open(B + ".srt", "w", encoding="utf8").write("\n\n".join(f"{k + 1}\n{ts(c[0])} --> {ts(c[1])}\n{c[2]}" for k, c in enumerate(cues)) + "\n")
open(B + ".txt", "w", encoding="utf8").write(" ".join(c[2] for c in cues) + "\n")

md = open("split-deep-dive.md", encoding="utf8").read()
for mode, old, nums in EDITS:
    txt = " ".join(ncues[n - 1][2] for n in nums)
    assert old in md, old
    md = md.replace(old, txt if mode == "replace" else old + " " + txt)
open("split-deep-dive.md", "w", encoding="utf8").write(md)

# the kept clips: their marks are times in the old voice, relative to the section start
for name in KEEP_MARKS:
    s0 = next(s for n, s, e in sec_old if n == name)
    p = f"footage/{name.replace(':', '_')}.marks.json"; mj = json.load(open(p))
    for m in mj["marks"]:
        if m["phrase"] in MARK_RENAME:
            ph, n = MARK_RENAME[m["phrase"]]; t_abs_new, at, d = new_cue_start[n]
            # edits run last-to-first, so this start is still in the old timeline before this edit
            m["phrase"], m["target"] = ph, round(t_abs_new - s0, 2)
            continue
        m["target"] = round(m["target"] + sum(d for at, d in shifts if s0 < at <= s0 + m["target"] + 0.05), 2)
    mj["slot"] = round(mj["slot"] + sum(d for at, d in shifts if s0 < at < next(e for n, s, e in sec_old if n == name)), 2)
    json.dump(mj, open(p, "w"), indent=1); print("marks moved:", name)
print("done:", round(len(A) / R, 2), "s")
