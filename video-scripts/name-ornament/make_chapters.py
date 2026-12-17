"""Real YouTube chapters for the ornament Long: first sentence of each script section -> its start time in the voiceover .srt."""
import re
D = "H:/ClaudeStuff/3d-print-team/video-scripts/name-ornament/"
md = open(D + "name-ornament-long.md", encoding="utf8").read()
srt = open(D + "name-ornament-long-voiceover.srt", encoding="utf8").read()
subs = []
for b in srt.strip().split("\n\n"):
    ls = b.splitlines()
    h, m, s = re.match(r"(\d+):(\d+):(\d+)", ls[1]).groups()
    subs.append((int(h) * 3600 + int(m) * 60 + int(s), " ".join(ls[2:])))
NAMES = {"HOOK": "Intro", "PROMISE": None, "THE TREE: ONE STAR": "The tree: one star", "TAPER AND TWIST": "Taper and Twist",
         "THE NAME BAND": "Wrap a name around the band", "A STAR ON TOP": "A star on top", "GROUP AND CHECK THE TREE": "Group and Print check",
         "THE SNOWFLAKE: A HEXAGON": "The snowflake", "A CRYSTAL ARM FROM A BOX": "Narrow Along and Slope Along", "BRANCHES AND THE PATTERN": "Branches and Pattern",
         "NAME AND LOOP": "Name and ribbon loop", "THE GYROSCOPE: FOUR RINGS": "The gyroscope rings", "THE PIVOTS": "The pivots",
         "CUT OUT THE SOCKETS": "Cut out the sockets", "WHY MY FIRST ONE FELL APART": "Why my first one fell apart",
         "INNER PIVOTS AND THE NAME": "Inner pivots and the name", "OUTRO": "Outro"}
norm = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())
for sec, body in re.findall(r"^## ([^@\n]+?) @[^\n]*\n\*\*\[NARRATION\]\*\*\n(.+?)\n", md, re.M):
    name = NAMES.get(sec.strip())
    if not name: continue
    first = norm(body.split(". ")[0])[:30]
    t = next((t for t, x in subs if norm(x).startswith(first[:20])), None)
    print(f"{t // 60}:{t % 60:02d} {name}" if t is not None else f"?? {name} ({first})")
