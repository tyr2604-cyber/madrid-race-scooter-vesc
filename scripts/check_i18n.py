"""Fail if the EN and DE texts of the project page differ in keys or have empty values."""
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent / "site"))
from strings import DE, EN, PHOTOS

problems = ["missing in DE: " + k for k in sorted(set(EN) - set(DE))]
problems += ["missing in EN: " + k for k in sorted(set(DE) - set(EN))]
for lang, texts in (("en", EN), ("de", DE)):
    problems += [f"empty: {lang}:{k}" for k, v in texts.items() if not v.strip()]
problems += [f"caption missing: {pid}" for pid, en, de in PHOTOS if not (en and de)]
print("\n".join(problems))
print(f"{'FAIL' if problems else 'OK'}: {len(EN)} keys, {len(PHOTOS)} photo captions")
sys.exit(1 if problems else 0)
