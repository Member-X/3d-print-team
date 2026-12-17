"""Resolve Bambu Studio profile inheritance into one flat JSON (CLI needs full settings)."""
import json, os, sys
BASE = r"C:/Program Files/Bambu Studio/resources/profiles/BBL"
def find(kind, name):
    for f in os.listdir(os.path.join(BASE, kind)):
        if f.endswith(".json"):
            d = json.load(open(os.path.join(BASE, kind, f), encoding="utf8"))
            if d.get("name") == name: return d
    raise SystemExit(f"not found {kind}/{name}")
def flat(kind, name):
    d = find(kind, name); par = d.get("inherits")
    out = flat(kind, par) if par else {}
    out.update(d); out.pop("inherits", None); return out
kind, name, dst = sys.argv[1:4]
d = flat(kind, name); d["from"] = "system"; d.pop("instantiation", None)
if len(sys.argv) > 4: d.update(json.loads(sys.argv[4]))
json.dump(d, open(dst, "w", encoding="utf8"), indent=1); print("wrote", dst, len(d), "keys")
