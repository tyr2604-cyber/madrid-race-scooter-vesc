"""Build the project page: docs/index.html (English) and docs/de/index.html (German).

Run after editing scripts/site/strings.py, scripts/site/index.template.html,
docs/video/narration.json or the firmware. `--check` fails if a page is stale (CI).

Template syntax:
    {{key}}                     text from strings.py
    {{@name}}                   page value (root, url, transcript, ...)
    {{@ph id class vw}}         photo button that opens the viewer (vw = desktop width)
    {{@fig id class vw}}        the same photo with its caption
    {{@code n}}                 firmware excerpt number n
"""
import html
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts" / "site"))
from strings import DE, EN, PHOTOS  # noqa: E402

SITE = "https://tyr2604-cyber.github.io/madrid-race-scooter-vesc/"
SIZES = json.loads((ROOT / "docs/assets/photos/sizes.json").read_text(encoding="utf-8"))
NARRATION = json.loads((ROOT / "docs/video/narration.json").read_text(encoding="utf-8"))
LANGS = {
    "en": {"strings": EN, "out": "index.html", "root": "", "col": 1,
           "log": "docs/en/engineering-log.md"},
    "de": {"strings": DE, "out": "de/index.html", "root": "../", "col": 2,
           "log": "docs/de/engineering-log.md"},
}


def esc(text):
    return html.escape(str(text), quote=True)


def lines_of(fname):
    return (ROOT / "firmware/vesc" / fname).read_text(encoding="utf-8").split("\n")


def excerpt(fname, first, last, highlight):
    """The lines from `first` to `last` of a firmware file, so the page shows the real code."""
    lines = lines_of(fname)

    def find(needle, start=0):
        for i in range(start, len(lines)):
            if needle in lines[i]:
                return i
        sys.exit(f"{needle!r} not found in {fname}")

    begin = find(first)
    out = []
    for i in range(begin, find(last, begin) + 1):
        text = esc(lines[i]) or " "
        out.append(f"<mark>{text}</mark>" if any(h in lines[i] for h in highlight) else text)
    return f'<p class="file">firmware/vesc/{fname}</p><pre><code>' + "\n".join(out) + "</code></pre>"


CODE = [
    excerpt("launch_control.lisp", "(defun lc-step", "(setq lc-v-prev v)",
            ["(* lc-slip-ratio a-exp)", "(* lc-scale lc-slip-cut)"]),
    excerpt("bms_guard.lisp", "; linear derating", "(if (< v-min v-cell-min)",
            ["(clamp (- 1.0"]),
]


def photo_button(lang, pid, cls, vw):
    conf = LANGS[lang]
    caption = next(p[conf["col"]] for p in PHOTOS if p[0] == pid)
    w, h = SIZES[pid]
    k = min(1.0, 800 / max(w, h))
    base = f'{conf["root"]}assets/ph/{pid}'
    return (f'<button type="button" class="ph {cls}" data-view="{pid}" '
            f'aria-label="{esc(conf["strings"]["v.open"])}: {esc(caption)}">'
            f'<img src="{base}-800.webp" srcset="{base}-800.webp {round(w * k)}w, {base}-1600.webp {w}w" '
            f'sizes="(max-width:760px) 92vw, {vw}vw" width="{w}" height="{h}" alt="{esc(caption)}" '
            'loading="lazy" decoding="async"></button>')


def build(lang):
    conf = LANGS[lang]
    s, root = conf["strings"], conf["root"]
    url = SITE + ("de/" if lang == "de" else "")
    values = {
        "root": root, "site": SITE, "url": url, "logpath": conf["log"],
        "cur_en": 'aria-current="page"' if lang == "en" else "",
        "cur_de": 'aria-current="page"' if lang == "de" else "",
        "jsonld": json.dumps({"@context": "https://schema.org", "@type": "CreativeWork",
                              "name": "Champion of Madrid", "url": url, "inLanguage": lang,
                              "description": s["meta.desc"], "author": {"@type": "Person", "name": "tyr26"},
                              "creator": {"@type": "Person", "name": "tyr26"}}, ensure_ascii=False),
        "transcript": "".join(f"<li><b>{esc(n['title_' + lang])}</b> {esc(n[lang])}</li>" for n in NARRATION),
        "photos": json.dumps([{"id": p[0], "caption": p[conf["col"]]} for p in PHOTOS], ensure_ascii=False),
    }

    def fill(match):
        token = match.group(1).split()
        name = token[0]
        if not name.startswith("@"):
            if name not in s:
                sys.exit(f"unknown key in template: {name}")
            return esc(s[name])
        name = name[1:]
        if name in ("ph", "fig"):
            pid, cls, vw = token[1:]
            if name == "ph":
                return photo_button(lang, pid, cls, vw)
            caption = next(p[conf["col"]] for p in PHOTOS if p[0] == pid)
            button = photo_button(lang, pid, "", vw)
            return f'<figure class="{cls}">{button}<figcaption>{esc(caption)}</figcaption></figure>'
        if name == "code":
            return CODE[int(token[1])]
        return values[name]

    template = (ROOT / "scripts/site/index.template.html").read_text(encoding="utf-8")
    page = re.sub(r"\{\{([^{}]+)\}\}", fill, template)
    used = set(re.findall(r'data-view="([^"]+)"', page))
    unused = [p[0] for p in PHOTOS if p[0] not in used]
    if unused:
        sys.exit("photos missing on the page: " + ", ".join(unused))
    return page


def main():
    missing = sorted(set(EN) ^ set(DE))
    if missing:
        sys.exit("EN/DE keys differ: " + ", ".join(missing))
    targets = {ROOT / "docs" / conf["out"]: build(lang) for lang, conf in LANGS.items()}
    if "--check" in sys.argv:
        stale = [str(p.relative_to(ROOT)) for p, txt in targets.items()
                 if not p.exists() or p.read_text(encoding="utf-8") != txt]
        if stale:
            sys.exit("stale, run python scripts/build_site.py: " + ", ".join(stale))
        print(f"OK   site is up to date ({len(EN)} keys x 2 languages, {len(PHOTOS)} photos)")
    else:
        for path, text in targets.items():
            path.parent.mkdir(exist_ok=True)
            path.write_text(text, encoding="utf-8")
        print(f"built 2 pages ({len(EN)} keys x 2 languages, {len(PHOTOS)} photos)")


if __name__ == "__main__":
    main()
