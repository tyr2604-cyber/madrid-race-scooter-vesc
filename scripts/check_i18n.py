"""Fail if the EN and DE dictionaries of the project page have different keys or empty values."""
import json
import sys

src = open(sys.argv[1], encoding="utf-8").read()
data = json.loads(src[src.index("{"):src.rindex("}") + 1])
en, de = data["en"], data["de"]
missing_de, missing_en = sorted(set(en) - set(de)), sorted(set(de) - set(en))
empty = [f"{lang}:{k}" for lang in ("en", "de") for k, v in data[lang].items() if not str(v).strip()]
for p in data.get("photos", []):
    if not (p.get("en") and p.get("de")):
        empty.append("photo:" + p.get("id", "?"))
for label, items in (("missing in DE", missing_de), ("missing in EN", missing_en), ("empty", empty)):
    if items:
        print(label + ": " + ", ".join(items))
ok = not (missing_de or missing_en or empty)
print(f"{'OK' if ok else 'FAIL'}: {len(en)} keys")
sys.exit(0 if ok else 1)
