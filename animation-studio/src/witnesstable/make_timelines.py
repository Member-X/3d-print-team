"""Writes src/witnesstable/timelines.ts from each Witness Table episode's voice JSON, keyed "1".."10".
Same rules as Blue Lunchbox: shot starts 0.25 s before its first row; endAt = 1 s after the last row; total = endAt + 4.4.
CARDS = on-screen lettering (texts, exhibit, thread, dates) the script says is 'lettered in post'. Each card appears at its
trigger (shot start, or the first line by SPEAKER in that shot) and holds to the end of the shot.
Story dates (made up, consistent): June's warning + Nia's two replies the night of March 2; lease email 10:14 PM that night;
locksmith invoice March 3; Harborline's surrender form March 4.
Run from animation-studio: python src/witnesstable/make_timelines.py"""
import json, glob, os
BASE = "E:/Claude/MicroDrama/witness-table/episodes/"
CARDS = {
 1: [dict(shot=6, at="JUNE", kind="text", side="in", who="June", time="Mar 2 · 9:12 PM", body="Someone might change your locks. Be careful.")],
 2: [dict(shot=6, at="shot", kind="text", side="out", who="Nia", time="Mar 2 · 9:41 PM", body="Let them do it. I'm tired of fighting.")],
 3: [dict(shot=1, at="shot", kind="doc", head="EXHIBIT 14 · TEXT MESSAGE", lines=["From: Nia Brooks", "\u201cLet them do it.", "I'm tired of fighting.\u201d"], hi=[1, 2]),
     dict(shot=4, at="NIA", kind="dates", rows=[["LOCKSMITH INVOICE", "MARCH 3"], ["SURRENDER FORM", "MARCH 4"]])],
 5: [dict(shot=4, at="shot", kind="thread", rows=[["9:41 PM", "Let them do it. I'm tired of fighting."], ["9:43 PM", "I need tonight. I'll open at six."]])],
 7: [dict(shot=5, at="shot", kind="doc", head="COUNSEL'S COPY", lines=["Sent to:", "Harborline Development", "Lease Inbox"], hi=[1, 2])],
 8: [dict(shot=1, at="shot", kind="doc", head="ARCHIVED EMAIL", lines=["From: June Calder", "To: Harborline Lease Inbox", "March 2 · 10:14 PM", "Attached: signed lease extension"], hi=[2]),
     dict(shot=3, at="shot", kind="dates", rows=[["LEASE EMAIL", "MARCH 2 · 10:14 PM"], ["LOCKSMITH INVOICE", "MARCH 3"], ["SURRENDER FORM", "MARCH 4"]])],
 9: [dict(shot=6, at="shot", kind="text", side="out", who="Nia", time="3:20 PM", body="Coffee tomorrow? You can come in the front door.")],
}
# Indonesian dub "Meja Saksi" (2026-12-08): same cards, Indonesian lettering, 24-hour times; text cards sit lower (lowered=True).
CARDS_ID = {
 1: [dict(shot=6, at="JUNE", kind="text", side="in", who="June", time="2 Mar · 21.12", lowered=True, body="Mungkin ada yang mau mengganti kunci kedaimu. Hati-hati.")],
 2: [dict(shot=6, at="shot", kind="text", side="out", to="Kepada:", who="Nia", time="2 Mar · 21.41", body="Biar mereka lakukan. Aku capek melawan.")],
 3: [dict(shot=1, at="shot", kind="doc", head="BUKTI 14 · PESAN TEKS", lines=["Dari: Nia Brooks", "\u201cBiar mereka lakukan.", "Aku capek melawan.\u201d"], hi=[1, 2]),
     dict(shot=4, at="NIA", kind="dates", rows=[["TAGIHAN TUKANG KUNCI", "3 MARET"], ["SURAT PENYERAHAN", "4 MARET"]])],
 5: [dict(shot=4, at="shot", kind="thread", head="PESAN · NIA → JUNE · 2 MAR", rows=[["21.41", "Biar mereka lakukan. Aku capek melawan."], ["21.43", "Aku butuh malam ini. Jam enam aku buka."]])],
 7: [dict(shot=5, at="shot", kind="doc", head="SALINAN PENGACARA", lines=["Dikirim ke:", "Harborline Development", "Kotak Masuk Bagian Sewa"], hi=[1, 2])],
 8: [dict(shot=1, at="shot", kind="doc", head="EMAIL ARSIP", lines=["Dari: June Calder", "Kepada: Bagian Sewa Harborline", "2 Maret · 22.14", "Lampiran: perpanjangan sewa bertanda tangan"], hi=[2]),
     dict(shot=3, at="shot", kind="dates", rows=[["EMAIL SEWA", "2 MARET · 22.14"], ["TAGIHAN TUKANG KUNCI", "3 MARET"], ["SURAT PENYERAHAN", "4 MARET"]])],
 9: [dict(shot=6, at="shot", kind="text", side="out", to="Kepada:", who="Nia", time="15.20", body="Ngopi besok? Kamu boleh masuk lewat pintu depan.")],
}
ID_DUBS = "E:/Claude/MicroDrama/witness-table/localization/id/dubs/"
MUSIC_OFF = (3, 7)   # drop the score under the last line ("Yes." / "They can check.")
out = {}
def build(n, vjson, cards_tab, key):
    rows = json.load(open(vjson, encoding="utf8"))["lines"]
    shots, seen = [], set()
    for r in rows:
        s = int(r["shot"].split()[1])
        if s not in seen:
            seen.add(s); shots.append({"n": s, "start": 0 if not shots else round(r["start"] - 0.25, 3)})
    lines = [{"shot": int(l["shot"].split()[1]), "who": l["speaker"], "text": l["text"], "s": round(l["start"], 3), "e": round(l["end"], 3)}
             for l in rows if l["speaker"] != "SFX"]
    sfx = [{"at": r["start"], "end": r["end"], "text": r["text"]} for r in rows if r["speaker"] == "SFX"]
    endAt = round(max(lines[-1]["e"], rows[-1]["end"]) + 1.0, 2); total = round(endAt + 4.4, 1)
    cards = []
    for c in cards_tab.get(n, []):
        i = next(k for k, s in enumerate(shots) if s["n"] == c["shot"])
        a = shots[i]["start"] + 0.3 if c["at"] == "shot" else next(l["s"] for l in lines if l["shot"] == c["shot"] and l["who"] == c["at"])
        b = shots[i + 1]["start"] if i + 1 < len(shots) else endAt
        cards.append({**c, "a": round(a, 2), "b": round(b, 2)})
    out[key] = {"total": total, "endAt": endAt, "shots": shots, "lines": lines, "sfx": sfx, "cards": cards,
                "musicOff": lines[-1]["s"] - 0.3 if n in MUSIC_OFF else None}
for d in sorted(glob.glob(BASE + "ep*")):
    n = int(os.path.basename(d)[2:4]); vj = glob.glob(d + "/*-script-voice.json")
    if not vj or not glob.glob(d + "/frames/shot*.png"): continue
    build(n, vj[0], CARDS, str(n))
    vid = ID_DUBS + f"ep{n:02d}-script-id-voice.json"
    if os.path.exists(vid): build(n, vid, CARDS_ID, f"id-{n}")
open("src/witnesstable/timelines.ts", "w", encoding="utf8").write("// generated by make_timelines.py\nexport const TL: Record<string, any> = " + json.dumps(out, indent=1, ensure_ascii=False) + ";\n")
for k, v in out.items():
    print(f"ep{k} total {v['total']} cards {[(c['kind'], c['a'], c['b']) for c in v['cards']]}")
