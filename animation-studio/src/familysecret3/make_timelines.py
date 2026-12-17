"""Writes src/familysecret3/timelines.ts from each Family Secret episode's voice JSON, keyed "1".."10".
Same rules as The Witness Table: shot starts 0.25 s before its first row; endAt = 1 s after the last row; total = endAt + 4.4.
CARDS = on-screen lettering the script says is 'lettered in post'. Trigger = shot start ("shot") or the first line by SPEAKER in that shot;
holds to the end of the shot. Story facts (made up, consistent): Avery born June 14, 2007, 4:15 AM, 7 lb 2 oz, Millbrook General;
mother Renee Dale, 22. Petal & Pine, Carver Falls, 20 min / 11.4 mi from Millbrook.
Run from animation-studio: python src/familysecret/make_timelines.py"""
import json, glob, os
BASE = "E:/Claude/MicroDrama/family-secret-v3/episodes/"
CARDS = {
 3: [dict(shot=3, at="shot", kind="text", side="in", who="Kayla", time="12:04 AM", body="Why is Mom crying in the car?")],
 5: [dict(shot=6, at="shot", kind="envelope", head="MILLBROOK GENERAL HOSPITAL", lines=["June 14, 2007"])],
 6: [dict(shot=3, at="shot", kind="doc", head="CERTIFICATE OF LIVE BIRTH", lines=["Child: Avery Lynn Dale", "June 14, 2007 · 4:15 AM", "7 lb 2 oz · Millbrook General"], hi=[0]),
     dict(shot=5, at="shot", kind="doc", head="CERTIFICATE OF LIVE BIRTH", lines=["Father:", "Mother:"], hi=[0]),
     dict(shot=6, at="shot", kind="doc", head="CERTIFICATE OF LIVE BIRTH", lines=["Mother: Renee", "Age of mother: 22"], hi=[0]),
     dict(shot=7, at="shot", kind="doc", head="CERTIFICATE OF LIVE BIRTH", lines=["Mother: Renee Dale", "Child: Avery Lynn Dale"], hi=[0, 1])],
 8: [dict(shot=5, at="shot", kind="doc", head="PETAL & PINE · CARVER FALLS", lines=["Meet Our Team", "Tasha · Luis · Marge · Renee"], hi=[1]),
     dict(shot=7, at="shot", kind="dates", rows=[["PETAL & PINE", "20 MIN"], ["MILLBROOK → CARVER FALLS", "11.4 MI"]])],
 9: [dict(shot=3, at="MARK", kind="text", side="in", who="Mark", time="4:52 PM", body="Where are you? Mom says you left without telling her where. Call me.")],
 10: [dict(shot=1, at="shot", kind="sign", head="CLOSED")],
}
CARDS_ID = {
 3: [dict(shot=3, at="shot", kind="text", side="in", who="Kayla", time="00.04", body="Tante, kenapa mamaku nangis di mobil?")],
 5: [dict(shot=6, at="shot", kind="envelope", head="RUMAH SAKIT MILLBROOK", lines=["14 Juni 2007"])],
 6: [dict(shot=3, at="shot", kind="doc", head="AKTA KELAHIRAN", lines=["Anak: Avery Lynn Dale", "14 Juni 2007 · 04.15", "3,2 kg · RS Millbrook"], hi=[0]),
     dict(shot=5, at="shot", kind="doc", head="AKTA KELAHIRAN", lines=["Ayah:", "Ibu:"], hi=[0]),
     dict(shot=6, at="shot", kind="doc", head="AKTA KELAHIRAN", lines=["Ibu: Renee", "Usia ibu: 22"], hi=[0]),
     dict(shot=7, at="shot", kind="doc", head="AKTA KELAHIRAN", lines=["Ibu: Renee Dale", "Anak: Avery Lynn Dale"], hi=[0, 1])],
 8: [dict(shot=5, at="shot", kind="doc", head="PETAL & PINE · CARVER FALLS", lines=["Kenali Tim Kami", "Tasha · Luis · Marge · Renee"], hi=[1]),
     dict(shot=7, at="shot", kind="dates", rows=[["PETAL & PINE", "20 MENIT"], ["MILLBROOK → CARVER FALLS", "18 KM"]])],
 9: [dict(shot=3, at="MARK", kind="text", side="in", who="Mark", time="16.52", body="Kamu di mana? Kata Mama kamu pergi nggak bilang ke mana. Telepon aku.")],
 10: [dict(shot=1, at="shot", kind="sign", head="TUTUP")],
}
MUSIC_OFF = (9, 10)   # drop the score under the last line ("Did your grandmother send you?" / "Could you stay a little longer?")
out = {}
import re
_V3 = open("E:/Claude/MicroDrama/family-secret-v3/family-secret-scripts.md", encoding="utf8").read()
SRC = {}   # (ep, v2 shot) -> [v3 shots showing that v2 frame]
for _p in re.split(r"\n(?=# The Family Secret, Episode )", _V3)[1:]:
    _n = int(re.match(r"# The Family Secret, Episode (\d+)", _p).group(1))
    for _m in re.finditer(r"## SHOT (\d+) · (\d\d)([A-J])[^\n]*", _p):
        if "[NEW FRAME]" in _m.group(0) or (_n, int(_m.group(1))) == (5, 7): continue
        _r = re.search(r"reuse (\d\d)([A-J])", _m.group(0)); _l = _r.group(2) if _r else _m.group(3)
        SRC.setdefault((_n, ord(_l) - 64), []).append(int(_m.group(1)))
def remap(tab):
    return {n: [dict(c, shot=s3) for c in cs for s3 in SRC.get((n, c["shot"]), [])] for n, cs in tab.items()}
CARDS, CARDS_ID = remap(CARDS), remap(CARDS_ID)
ID_DUBS = "E:/Claude/MicroDrama/family-secret-v3/localization/id/dubs/"
def build(n, vjson, cards_tab, key):
    rows = json.load(open(vjson, encoding="utf8"))["lines"]
    shots, seen = [], set()
    for r in rows:
        s = int(r["shot"].split()[1])
        if s not in seen:
            seen.add(s); shots.append({"n": s, "start": 0 if not shots else round(r["start"] - 0.25, 3)})
    lines = [{"shot": int(l["shot"].split()[1]), "who": l["speaker"], "text": l["text"], "s": round(l["start"], 3), "e": round(l["end"], 3)}
             for l in rows if l["speaker"] != "SFX"]
    endAt = round(max(lines[-1]["e"], rows[-1]["end"]) + 1.0, 2); total = round(endAt + 4.4, 1)
    cards = []
    for c in cards_tab.get(n, []):
        i = next(k for k, s in enumerate(shots) if s["n"] == c["shot"])
        a = shots[i]["start"] + 0.3 if c["at"] == "shot" else next(l["s"] for l in lines if l["shot"] == c["shot"] and l["who"] == c["at"])
        b = shots[i + 1]["start"] if i + 1 < len(shots) else endAt
        cards.append({**c, "a": round(a, 2), "b": round(b, 2)})
    out[key] = {"total": total, "endAt": endAt, "shots": shots, "lines": lines, "cards": cards,
                "musicOff": lines[-2]["s"] - 0.3 if n in MUSIC_OFF else None}
for d in sorted(glob.glob(BASE + "ep*")):
    n = int(os.path.basename(d)[2:4]); vj = glob.glob(d + "/*-script-voice.json")
    if not vj or not glob.glob(d + "/frames/shot*.png"): continue
    build(n, vj[0], CARDS, str(n))
    vid = ID_DUBS + f"ep{n:02d}-script-id-voice.json"
    if os.path.exists(vid): build(n, vid, CARDS_ID, f"id-{n}")
open("src/familysecret3/timelines.ts", "w", encoding="utf8").write("// generated by make_timelines.py\nexport const TL: Record<string, any> = " + json.dumps(out, indent=1, ensure_ascii=False) + ";\n")
for k, v in out.items():
    print(f"ep{k} total {v['total']} shots {len(v['shots'])} cards {[(c['kind'], c['a'], c['b']) for c in v['cards']]}")
