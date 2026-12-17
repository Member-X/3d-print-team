"""Writes layerling-stencil-bridges-support-rib-voiceover.sections.json: [name, start, end] per ## section of the script,
matched by the first narration sentence in the voiceover .srt (same format the lid video's recorder reads)."""
import json, os, re
D = os.path.dirname(os.path.abspath(__file__))
md = open(os.path.join(D, "layerling-stencil-bridges-support-rib.md"), encoding="utf8").read()
srt = open(os.path.join(D, "layerling-stencil-bridges-support-rib-voiceover.srt"), encoding="utf8").read()
cues = []
for blk in re.split(r"\n\s*\n", srt.strip()):
    L = blk.strip().splitlines(); g = list(map(int, re.match(r"(\d+):(\d+):(\d+),(\d+) --> (\d+):(\d+):(\d+),(\d+)", L[1]).groups()))
    cues.append((g[0]*3600+g[1]*60+g[2]+g[3]/1000, g[4]*3600+g[5]*60+g[6]+g[7]/1000, " ".join(L[2:])))
norm = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())
secs = []
for m in re.finditer(r"^## (.+?)(?: \([^)]*\))?\s*\n\s*\**\[NARRATION\]\**\s*\n(.+?)$", md, re.M):
    name, first = re.sub(r"s*@.*$", "", m.group(1)).strip(), m.group(2).strip()
    key = norm(first)[:40]
    i = next((k for k, c in enumerate(cues) if norm(c[2]).startswith(key[:min(len(key), len(norm(c[2])))]) or key.startswith(norm(c[2])[:30])), None)
    if i is None: print("NO MATCH", name, first[:50]); continue
    secs.append([name, round(cues[i][0], 2), i])
out = []
for k, (n, s, i) in enumerate(secs):
    j = secs[k + 1][2] - 1 if k + 1 < len(secs) else len(cues) - 1
    out.append([n, s, round(cues[j][1], 2)])
json.dump({"sections": out, "total": round(cues[-1][1] + 1.5, 2)}, open(os.path.join(D, "layerling-stencil-bridges-support-rib-voiceover.sections.json"), "w"), indent=1)
for r in out: print(r)



