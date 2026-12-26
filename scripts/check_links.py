"""Fail if the project page, README files or docs point to a local file that does not exist."""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PATTERN = re.compile(r'(?:\]\(|src="|href="|data-img="|data-src="|poster="|url\()([^)"#\s]+)')
SOURCES = [ROOT / "docs/index.html", *ROOT.glob("*.md"),
           *ROOT.glob("docs/**/*.md"), *ROOT.glob("firmware/*.md")]


def missing_links():
    for source in SOURCES:
        for target in PATTERN.findall(source.read_text(encoding="utf-8")):
            if target.startswith(("http", "mailto:", "data:")):
                continue
            if not (source.parent / target).resolve().exists():
                yield source.relative_to(ROOT), target


def photo_ids():
    """Photo ids in the generated page data must have both responsive WebP sizes."""
    data = (ROOT / "docs/assets/js/i18n.js").read_text(encoding="utf-8")
    for pid in re.findall(r'"id": "([^"]+)"', data):
        for width in (800, 1600):
            if not (ROOT / f"docs/assets/ph/{pid}-{width}.webp").exists():
                yield Path("docs/assets/js/i18n.js"), f"assets/ph/{pid}-{width}.webp"


if __name__ == "__main__":
    bad = [*missing_links(), *photo_ids()]
    for source, target in bad:
        print(f"MISSING  {source}: {target}")
    print("OK   all local links resolve" if not bad else f"{len(bad)} broken link(s)")
    sys.exit(1 if bad else 0)
