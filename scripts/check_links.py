"""Fail if the project pages, README files or docs point to a local file that does not exist."""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PATTERN = re.compile(r'(?:\]\(|src="|href="|poster="|url\()"?([^)"#\s]+)')
SRCSET = re.compile(r'srcset="([^"]+)"')
SOURCES = [ROOT / "docs/index.html", ROOT / "docs/de/index.html", ROOT / "docs/assets/css/style.css",
           *ROOT.glob("*.md"), *ROOT.glob("docs/**/*.md"), *ROOT.glob("firmware/*.md")]


def targets(text):
    yield from PATTERN.findall(text)
    for group in SRCSET.findall(text):
        yield from (part.split()[0] for part in group.split(","))


def missing_links():
    for source in SOURCES:
        for target in targets(source.read_text(encoding="utf-8")):
            if target.startswith(("http", "mailto:", "data:")):
                continue
            if not (source.parent / target).resolve().exists():
                yield source.relative_to(ROOT), target


if __name__ == "__main__":
    bad = list(missing_links())
    for source, target in bad:
        print(f"MISSING  {source}: {target}")
    print("OK   all local links resolve" if not bad else f"{len(bad)} broken link(s)")
    sys.exit(1 if bad else 0)
