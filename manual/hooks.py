"""Build steps for the manual: live boards, truth tables, search data, help links and fonts."""
import html
import json
import re
import shutil
from html.parser import HTMLParser
from pathlib import Path

from mkdocs.exceptions import PluginError

HERE = Path(__file__).parent
STATES = "01XZ"
_search, _anchors = [], {}


def _known(v):
    return v if v in "01" else "X"


def _not(v):
    return {"0": "1", "1": "0"}.get(v, "X")


def _and(a, b):
    a, b = _known(a), _known(b)
    return "0" if "0" in (a, b) else "X" if "X" in (a, b) else "1"


def _xor(a, b):
    a, b = _known(a), _known(b)
    return "X" if "X" in (a, b) else str(int(a != b))


# The same rules as src/Core/Logic.cs.
GATES = {
    "NOT": _not, "BUF": _known,
    "AND": _and, "NAND": lambda a, b: _not(_and(a, b)),
    "OR": lambda a, b: _not(_and(_not(_known(a)), _not(_known(b)))),
    "NOR": lambda a, b: _and(_not(_known(a)), _not(_known(b))),
    "XOR": _xor, "XNOR": lambda a, b: _not(_xor(a, b)),
    "TRI": lambda a, en: "Z" if en == "0" else _known(a) if en == "1" else "X",
}


def _cell(v, tag="td"):
    return f'<{tag} class="s{v}">{v}</{tag}>'


def _truth(name):
    f = GATES[name]
    if f.__code__.co_argcount == 1:
        head = "".join(_cell(a, "th") for a in STATES)
        body = "".join(_cell(f(a)) for a in STATES)
        return (f'<table class="truth"><caption>{name}, all four states</caption><tr><th>In</th>{head}</tr>'
                f"<tr><th>Out</th>{body}</tr></table>\n")
    side, top = ("In", "Enable") if name == "TRI" else ("A", "B")
    rows = "".join(f'<tr>{_cell(a, "th")}{"".join(_cell(f(a, b)) for b in STATES)}</tr>' for a in STATES)
    return (f'<table class="truth"><caption>{name}, all four states</caption><tr><th>{side} \\ {top}</th>'
            f'{"".join(_cell(b, "th") for b in STATES)}</tr>{rows}</table>\n')


def _board(match):
    name, height, text = match["name"], match["height"] or "220", (match["text"] or "").strip()
    if not re.search(rf"[ ,]{name}: ", (HERE / "theme/js/boards.js").read_text().split("window.BOARDS", 1)[1]):
        raise PluginError(f"There is no live board called {name}.")
    label = html.escape(re.sub(r"[*`]", "", text) or f"A working {name.upper()} example.", quote=True)
    caption = f'<figcaption markdown="span">{text}</figcaption>\n' if text else ""
    return (f'<figure class="board" markdown="block">\n<canvas data-board="{name}" data-h="{height}" aria-label="{label}"></canvas>\n'
            f'<button class="try" data-try="{name}" hidden>Try it in the sandbox</button>\n'
            f'{caption}</figure>\n')


def on_page_markdown(markdown, page, config, files):
    markdown = re.sub(r"^:::board (?P<name>\w+)(?: (?P<height>\d+))?(?: \| (?P<text>.+))?$", _board, markdown, flags=re.M)
    markdown = re.sub(r"^:::cmos (\w+) \| (.+)$", lambda m: f'<figure class="board" markdown="block">\n<div class="cmos" data-cmos="{m[1]}"></div>\n<figcaption markdown="span">{m[2]}</figcaption>\n</figure>\n', markdown, flags=re.M)
    return re.sub(r"^:::truth (\w+)$", lambda m: _truth(m[1]), markdown, flags=re.M)


class _Sections(HTMLParser):
    """Splits a page into the pieces search can land on."""
    def __init__(self, title):
        super().__init__()
        self.parts, self._head, self._skip = [["", title, ""]], False, 0

    def handle_starttag(self, tag, attrs):
        if tag in ("h2", "h3"):
            self.parts.append([dict(attrs).get("id", ""), "", ""])
            self._head = True
        elif tag == "h1":
            self._skip += 1
        elif tag in ("td", "th", "li", "p", "br", "tr"):
            self.parts[-1][2] += " "

    def handle_endtag(self, tag):
        if tag in ("h2", "h3"):
            self._head = False
        elif tag == "h1":
            self._skip -= 1

    def handle_data(self, data):
        if not self._skip:
            self.parts[-1][1 if self._head else 2] += data


def on_pre_build(config):
    _search.clear()
    _anchors.clear()


def on_page_content(content, page, config, files):
    content = content.replace("<table>", '<div class="scroll"><table>').replace("</table>", "</table></div>") \
        .replace('<table class="truth">', '<div class="scroll"><table class="truth">')
    reader = _Sections(page.title)
    reader.feed(content)
    _anchors[page.url] = set(re.findall(r'\bid="([^"]+)"', content))
    for anchor, head, text in reader.parts:
        text = re.sub(r"\s+", " ", text).strip()
        if text or anchor:
            _search.append([page.url + ("#" + anchor if anchor else ""), page.title, head.strip(), text])
    return content


def on_post_build(config):
    site = Path(config["site_dir"])
    for font in ("Jost-400", "Jost-500", "Jost-600", "Jost-700", "JetBrainsMono-500", "JetBrainsMono-700"):
        shutil.copy(HERE.parent / "assets/fonts" / f"{font}.ttf", site / "fonts")
    for note in ("Jost-OFL.txt", "JetBrainsMono-OFL.txt"):
        shutil.copy(HERE.parent / "assets/fonts" / note, site / "fonts")
    # Other words people type for the same thing, such as "multiplexer" for MUX.
    names = json.loads((HERE / "names.json").read_text())
    for row in _search:
        row.append(names.pop(row[0], ""))
    if names:
        raise PluginError(f"names.json: {', '.join(names)} does not exist.")
    (site / "js/search-data.js").write_text("window.MANUAL_SEARCH = " + json.dumps(_search, ensure_ascii=False, separators=(",", ":")) + ";\n")
    # The game opens these pages for the part, panel or tool a player asks about.
    links = json.loads((HERE / "help.json").read_text())
    for key, url in links.items():
        page, _, anchor = url.partition("#")
        if page not in _anchors or anchor and anchor not in _anchors[page]:
            raise PluginError(f"help.json: {key} points at {url}, which does not exist.")
    shutil.copy(HERE / "help.json", site / "help.json")
    for extra in ("sitemap.xml", "sitemap.xml.gz"):
        (site / extra).unlink(missing_ok=True)
