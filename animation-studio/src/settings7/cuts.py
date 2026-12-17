"""Writes video-scripts/seven-settings/s7_cuts.json: [start seconds, 'beat'|'cut'] for every beat of Settings7.tsx
(chapter cards are 'beat'), for the GrowKaz sound plan (projects/s7-mix/story/make_shots.mjs)."""
import json, os, re
HERE = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(HERE, "Settings7.tsx"), encoding="utf8").read()
rows = re.findall(r"^\s*\[(\d+), \(([^)]*)\) => (<Chapter|.)", src, re.M)
tl = open(os.path.join(HERE, "timeline.ts"), encoding="utf8").read()
sent = json.loads(re.search(r"SENT: \[number, number\]\[\] = (\[.*?\]);", tl).group(1))
cuts = [[0 if int(k) == 0 else round(sent[int(k)][0] - 0.1, 3), "beat" if c == "<Chapter" else "cut"] for k, _, c in rows]
json.dump(cuts, open("H:/ClaudeStuff/3d-print-team/video-scripts/seven-settings/s7_cuts.json", "w"))
print(len(cuts), "cuts,", sum(1 for c in cuts if c[1] == "beat"), "chapter beats")
