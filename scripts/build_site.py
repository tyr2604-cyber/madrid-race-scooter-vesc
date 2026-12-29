"""Build the project page: docs/index.html (English), docs/de/index.html (German) and docs/sw.js.

Run after editing scripts/site/*, docs/assets/js, docs/video/narration.json or the firmware.
`--check` fails if a generated file is stale (CI).

Template syntax:
    {{key}}                         text from strings.py
    {{@name}}                       page value (root, url, transcript, ...)
    {{@fig id class vw}}            photo with caption that opens the viewer (vw = desktop width)
    {{@problem n render photo src}} problem / solution block with a 3D render and a real photo
    {{@gallery key}}                horizontal photo strip, ids from GALLERY
    {{@field name min max step factor unit}}  slider for a firmware constant
    {{@code n}}                     firmware excerpt number n
"""
import hashlib
import html
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path[:0] = [str(ROOT / "scripts/site"), str(ROOT)]
from strings import DE, EN, GALLERY, PHOTOS  # noqa: E402

from tools.lisp_params import read_params  # noqa: E402

DOCS = ROOT / "docs"
SITE = "https://tyr2604-cyber.github.io/madrid-race-scooter-vesc/"
REPO = "https://github.com/tyr2604-cyber/madrid-race-scooter-vesc"
PHOTO_DATA = json.loads((DOCS / "assets/ph/photos.json").read_text(encoding="utf-8"))
NARRATION = json.loads((DOCS / "video/narration.json").read_text(encoding="utf-8"))
RACE = (ROOT / "firmware/vesc/race.lisp").read_text(encoding="utf-8")
PARAMS = read_params("launch_control.lisp") | read_params("bms_guard.lisp")
LANGS = {
    "en": {"strings": EN, "out": "index.html", "root": "", "col": 1, "log": "docs/en/engineering-log.md"},
    "de": {"strings": DE, "out": "de/index.html", "root": "../", "col": 2, "log": "docs/de/engineering-log.md"},
}


def esc(text):
    return html.escape(str(text), quote=True)


def excerpt(fname, first, last, highlight):
    """The lines from `first` to `last` of a firmware file, so the page always shows the real code."""
    lines = (ROOT / "firmware/vesc" / fname).read_text(encoding="utf-8").split("\n")
    begin = next(i for i, line in enumerate(lines) if first in line)
    end = next(i for i, line in enumerate(lines) if i >= begin and last in line)
    out = [f"<mark>{esc(x)}</mark>" if highlight in x else esc(x) for x in lines[begin:end + 1]]
    link = f'<p><a href="{REPO}/blob/main/firmware/vesc/{fname}">firmware/vesc/{fname}</a></p>'
    return link + "<pre><code>" + "\n".join(out) + "</code></pre>"


CODE = [excerpt("launch_control.lisp", "(defun lc-step", "(setq lc-v-prev v)", "lc-slip-cut")]


def minify(css):
    css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
    css = re.sub(r"\s+", " ", css)
    return re.sub(r" ?([{};,]) ?", r"\1", css).replace(";}", "}").strip()


class Page:
    def __init__(self, lang, version):
        self.conf = LANGS[lang]
        self.s, self.root = self.conf["strings"], self.conf["root"]
        self.lang = lang
        url = SITE + ("de/" if lang == "de" else "")
        css = (ROOT / "scripts/site/style.css").read_text(encoding="utf-8").replace("ROOT/", self.root)
        person = {"@type": "Person", "name": "tyr26", "url": "https://github.com/tyr2604-cyber"}
        self.values = {
            "root": self.root, "site": SITE, "repo": REPO, "url": url, "logpath": self.conf["log"],
            "version": version, "css": minify(css),
            "frames": len(list((DOCS / "assets/seq/d").glob("*.avif"))),
            "params": esc(json.dumps({k: v for k, v in PARAMS.items() if k.startswith("lc-")})),
            "cur_en": 'aria-current="page"' if lang == "en" else "",
            "cur_de": 'aria-current="page"' if lang == "de" else "",
            "jsonld": json.dumps({"@context": "https://schema.org", "@type": "CreativeWork",
                                  "name": "Champion of Madrid", "url": url, "inLanguage": lang,
                                  "description": self.s["meta.desc"], "author": person, "creator": person},
                                 ensure_ascii=False),
            "transcript": "".join(f"<li><b>{esc(n['title_' + lang])}</b> {esc(n[lang])}</li>" for n in NARRATION),
        }

    def caption(self, pid):
        return next(p[self.conf["col"]] for p in PHOTOS if p[0] == pid)

    def photo(self, pid, cls, sizes):
        info, caption = PHOTO_DATA[pid], self.caption(pid)
        w, h = info["size"]
        base = f"{self.root}assets/ph/{pid}"
        srcset = ", ".join(f"{base}-{side}.avif {round(w * min(1, side / max(w, h)))}w" for side in (640, 1600))
        return (f'<button type="button" class="ph {cls}" data-view="{pid}" style="--c:{info["color"]};--r:{w / h:.3f}" '
                f'aria-label="{esc(self.s["v.open"])}: {esc(caption)}">'
                f'<picture><source srcset="{srcset}" sizes="{sizes}" type="image/avif">'
                f'<img src="{self.root}assets/photos/{pid}.jpg" width="{w}" height="{h}" '
                f'alt="{esc(caption)}" loading="lazy" decoding="async"></picture></button>')

    def fig(self, pid, cls, vw):
        photo = self.photo(pid, "", f"(max-width:760px) 92vw, {vw}vw")
        return f'<figure class="{cls}">{photo}<figcaption>{esc(self.caption(pid))}</figcaption></figure>'

    def problem(self, n, render, photo, source):
        s = self.s
        code = (f'<p class="links"><a href="{REPO}/blob/main/firmware/vesc/{source}">{esc(s["lbl.code"])}</a></p>'
                if source != "-" else "")
        img = f"{self.root}assets/img/r-{render}"
        return f'''<article class="prob">
    <div class="shot">
      <figure class="render"><img src="{img}-1600.avif" srcset="{img}-800.avif 800w, {img}-1600.avif 1600w" sizes="(max-width:900px) 100vw, 60vw" width="1800" height="1200" alt="" loading="lazy" decoding="async"><figcaption>{esc(s["lbl.render"])}</figcaption></figure>
      <figure class="inset">{self.photo(photo, "", "240px")}<figcaption>{esc(s["lbl.real"])}</figcaption></figure>
    </div>
    <div class="txt">
      <h3>{esc(s[f"p{n}.t"])}</h3>
      <dl><div><dt>{esc(s["lbl.problem"])}</dt><dd>{esc(s[f"p{n}.p"])}</dd></div><div><dt>{esc(s["lbl.solution"])}</dt><dd>{esc(s[f"p{n}.s"])}</dd></div><div class="res"><dt>{esc(s["lbl.result"])}</dt><dd>{esc(s[f"p{n}.r"])}</dd></div></dl>
      {code}
    </div>
  </article>'''

    def gallery(self, key):
        items = "".join(f"<li>{self.photo(pid, 'tile', '(max-width:760px) 75vw, 480px')}</li>" for pid in GALLERY[key])
        return f'<h3>{esc(self.s[key])}</h3><ul class="strip" tabindex="0" aria-label="{esc(self.s[key])}">{items}</ul>'

    def field(self, name, low, high, step, factor, unit):
        value = round(PARAMS[name] * float(factor), 2)
        return (f'<label>{esc(self.s["f." + name])}<output></output>'
                f'<input type="range" name="{name}" min="{low}" max="{high}" step="{step}" value="{value:g}" '
                f'data-factor="{factor}" data-unit="{esc(self.s[unit])}"></label>')

    def fill(self, match):
        name, *args = match.group(1).split()
        if not name.startswith("@"):
            return esc(self.s[name])
        name = name[1:]
        if name == "code":
            return CODE[int(args[0])]
        if name == "cap":
            return esc(self.caption(args[0]))
        if name in ("fig", "problem", "gallery", "field"):
            return getattr(self, name)(*args)
        return str(self.values[name])

    def render(self):
        template = (ROOT / "scripts/site/index.template.html").read_text(encoding="utf-8")
        page = re.sub(r"\{\{([^{}]+)\}\}", self.fill, template)
        used = set(re.findall(r'data-view="([^"]+)"', page))
        unused = [p[0] for p in PHOTOS if p[0] not in used]
        if unused:
            sys.exit("photos missing on the page: " + ", ".join(unused))
        return re.sub(r"\n\s+", "\n", page)


def build():
    """Return {path: text} for every generated file."""
    scripts = sorted((DOCS / "assets/js").rglob("*.js"))
    sources = [*scripts, *sorted((ROOT / "scripts/site").glob("*.*")), DOCS / "video/narration.json"]
    version = hashlib.sha256(b"".join(p.read_bytes() for p in sources) + RACE.encode()).hexdigest()[:10]
    out = {DOCS / conf["out"]: Page(lang, version).render() for lang, conf in LANGS.items()}
    core = ["./", "de/", "assets/fonts/archivo.woff2", f"assets/js/main.js?v={version}",
            *(str(p.relative_to(DOCS)) for p in scripts if p.name != "main.js")]
    worker = (ROOT / "scripts/site/sw.template.js").read_text(encoding="utf-8")
    out[DOCS / "sw.js"] = worker.replace("__VERSION__", version).replace("__CORE__", json.dumps(core))
    out[DOCS / "assets/firmware/race.lisp"] = RACE
    return out


def main():
    missing = sorted(set(EN) ^ set(DE))
    if missing:
        sys.exit("EN/DE keys differ: " + ", ".join(missing))
    files = build()
    if "--check" in sys.argv:
        stale = [str(p.relative_to(ROOT)) for p, text in files.items()
                 if not p.exists() or p.read_text(encoding="utf-8") != text]
        if stale:
            sys.exit("stale, run python scripts/build_site.py: " + ", ".join(stale))
        print(f"OK   site is up to date ({len(EN)} keys x 2 languages, {len(PHOTOS)} photos)")
        return
    for path, text in files.items():
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(text, encoding="utf-8")
    print(f"built {len(files)} files ({len(EN)} keys x 2 languages, {len(PHOTOS)} photos)")


if __name__ == "__main__":
    main()
