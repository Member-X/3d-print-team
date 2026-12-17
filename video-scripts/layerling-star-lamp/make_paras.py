"""make_paras.py - paragraph and section start times from the voiceover .srt (one cue per sentence)."""
import re, json, sys
sys.path.insert(0, "H:/ClaudeStuff/agents-hq-local/tools")
import narrate
D = "H:/ClaudeStuff/3d-print-team/video-scripts/layerling-star-lamp/"
md = open(D + "layerling-star-lamp-long.md", encoding="utf8").read()
srt = open(D + "layerling-star-lamp-long-voiceover.srt", encoding="utf8").read()
starts, end = [], 0
for m in re.finditer(r"(\d\d):(\d\d):(\d\d),(\d\d\d) --> (\d\d):(\d\d):(\d\d),(\d\d\d)", srt):
    g = list(map(int, m.groups()))
    starts.append(g[0]*3600+g[1]*60+g[2]+g[3]/1000); end = g[4]*3600+g[5]*60+g[6]+g[7]/1000
paras, secs, k = [], [], 0
for m in re.finditer(r"^## (.*?) @\S+\s*\n(.*?)(?=^## |\Z)", md, re.S | re.M):
    nar = re.search(r"\*\*\[NARRATION\]\*\*\s*\n(.*?)(?=\n\*\*\[VISUAL\]|\Z)", m.group(2), re.S)
    if not nar: continue
    secs.append([m.group(1), round(starts[k], 3)])
    for i, p in enumerate([p for p in nar.group(1).strip().split("\n") if p.strip()]):
        paras.append([f"{m.group(1)} {i+1}", round(starts[k], 3)])
        k += len(narrate.sentences(p))
print("sentences", k, "cues", len(starts))
json.dump({"paras": paras, "end": end}, open(D + "layerling-star-lamp-long-voiceover.paras.json", "w"), indent=0)
json.dump({"sections": secs, "end": end}, open(D + "layerling-star-lamp-long-voiceover.sections.json", "w"), indent=0)
for (n, s), nx in zip(paras, paras[1:] + [["", end]]): print(f"{n:32} {s:7.1f} {nx[1]-s:5.1f}")
