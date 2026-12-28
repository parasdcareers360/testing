"""Build <pattern>/index.html from lessons/*.js and each folder's easy/medium/hard.md.
Run: python3 _tutor/build.py   (01_two_pointers is hand-written and left alone)."""
import html, json, re
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent

def inline(s):
    codes = []
    def keep(m):
        codes.append(f"<code>{m[1]}</code>")
        return f"\0{len(codes) - 1}\0"
    s = re.sub(r"`([^`]+)`", keep, html.escape(s, quote=False))
    s = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", s)
    return re.sub(r"\0(\d+)\0", lambda m: codes[int(m[1])], s)

def md(text):
    out, lines, i = [], text.strip("\n").split("\n"), 0
    while i < len(lines):
        line = lines[i]
        if line.lstrip().startswith("```"):
            body = []
            i += 1
            while i < len(lines) and not lines[i].lstrip().startswith("```"):
                body.append(f"<span>{html.escape(lines[i], quote=False)}</span>")
                i += 1
            out.append("<pre>" + "".join(body) + "</pre>")
        elif line.startswith("|"):
            rows = []
            while i < len(lines) and lines[i].startswith("|"):
                if not re.fullmatch(r"[|\s:-]+", lines[i]):
                    tag = "td" if rows else "th"
                    cells = "".join(f"<{tag}>{inline(c.strip())}</{tag}>" for c in lines[i].strip("|").split("|"))
                    rows.append(f"<tr>{cells}</tr>")
                i += 1
            out.append('<div class="scroll"><table class="grid wide">' + "".join(rows) + "</table></div>")
            continue
        elif m := re.match(r"(\s*)([-*]|\d+\.|[a-z]\.)\s+(.*)", line):
            mark = m[2] if m[2] not in "-*" else "•"
            out.append(f'<div class="li" style="margin-left:{len(m[1]) * 6}px">{mark} {inline(m[3])}</div>')
        elif line.strip():
            out.append(f"<p>{inline(line.strip())}</p>")
        i += 1
    return "".join(out)

def problem(path, level):
    text = path.read_text()
    title = re.match(r"#[^\n]*?— *([^\n]+)", text)
    parts = {}
    for chunk in re.split(r"^## ", text, flags=re.M)[1:]:
        head, _, body = chunk.partition("\n")
        parts[head.split()[0]] = body
    pick = lambda key, head="": (f"<h3>{head}</h3>" if head and key in parts else "") + md(parts.get(key, ""))
    return {"level": level, "title": title[1].strip() if title else path.stem,
            "statement": pick("Problem"), "examples": pick("Examples", "Examples"),
            "constraints": pick("Constraints", "Constraints"), "intuition": pick("Intuition"),
            "approach": pick("Approach"), "solution": pick("Solution"), "dry": pick("Dry"),
            "complexity": pick("Complexity"), "takeaways": pick("Key", "Takeaways")}

EXTRA_CSS = """
.graph{width:100%;max-width:520px;height:auto;display:block;margin:4px auto}
.edge{stroke:var(--line);stroke-width:2.5}.edge.on{stroke:var(--r);stroke-width:4}.arrow{fill:var(--muted)}
.node circle{fill:var(--card);stroke:var(--muted);stroke-width:2}
.node text{fill:var(--ink);text-anchor:middle;font:700 13px ui-monospace,monospace}
.node.cur circle{stroke:var(--r);stroke-width:4}.node.hit circle{fill:color-mix(in srgb,var(--good) 35%,var(--card));stroke:var(--good)}
.node.done circle{fill:color-mix(in srgb,var(--l) 28%,var(--card));stroke:var(--l)}
text.weight,.node text.weight{fill:var(--muted);font-size:11px;text-anchor:middle}
.track{margin:4px 0}.iv{border:2px solid var(--l);border-radius:7px;font:.75rem ui-monospace,monospace;white-space:nowrap;padding:1px 4px}
.iv.cur{border-color:var(--r);background:color-mix(in srgb,var(--r) 18%,transparent)}
.iv.hit{border-color:var(--good);background:color-mix(in srgb,var(--good) 22%,transparent)}.iv.out{opacity:.35}
.cell{width:auto;min-width:46px}.cell b{padding-inline:6px}
.grid.wide td,.grid.wide th{width:auto;padding:3px 8px}
pre span{min-height:1.6em}code{overflow-wrap:anywhere}
label{max-width:100%}label input{max-width:100%;min-width:0;width:auto}main{min-width:0}h2,p,.say{overflow-wrap:anywhere}.row{min-width:0}
"""

PAGE = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<link rel="icon" href="data:,">
<title>{title} — learn it with a tutor</title>
<style>{css}</style>
</head>
<body>
<div class="app">
<nav>
<h1>{title}</h1>
<p>Pattern {num} · learn by doing<br><a style="display:inline;padding:0" href="../index.html">All patterns</a></p>
<progress id="prog" value="0" max="1" aria-label="Chapters completed"></progress>
<ol id="toc" style="list-style:none;padding:0;margin:0"></ol>
<div class="row"><button id="voice">🔊 Read this chapter</button></div>
</nav>
<main><div class="pager"><button id="prev">← Previous</button><button id="next" class="primary">Done, next chapter →</button></div></main>
</div>
<script>
{engine}
const LESSON = {lesson};
const MORE = {more};
mount(LESSON, {problems}, {key}, MORE);
</script>
</body>
</html>
"""

def lessons(sub="lessons"):
    found = {}
    for f in sorted((HERE / sub).glob("*.js")):
        for block in re.split(r"^//== ", f.read_text(), flags=re.M)[1:]:
            name, _, body = block.partition("\n")
            found[name.strip()] = body.strip().rstrip(";")
    return found

def main():
    css = (ROOT / "01_two_pointers/index.html").read_text().split("<style>")[1].split("</style>")[0] + EXTRA_CSS
    engine = (HERE / "engine.js").read_text()
    all_lessons, extra, links = lessons(), lessons("more"), []
    for folder in sorted(p for p in ROOT.iterdir() if re.match(r"\d\d_", p.name)):
        num, _, slug = folder.name.partition("_")
        m = re.search(r"title:\s*'([^']+)'", all_lessons.get(folder.name, ""))
        title = m[1] if m else slug.replace("_", " ").title()
        if folder.name != "01_two_pointers":
            if folder.name not in all_lessons:
                print("no lesson:", folder.name)
                continue
            probs = [problem(folder / f"{n}.md", n.title()) for n in ("easy", "medium", "hard") if (folder / f"{n}.md").exists()]
            page = PAGE.format(title=title, num=num, css=css, engine=engine, lesson=all_lessons[folder.name], more=extra.get(folder.name, "{{}}").replace("{{}}", "{}"),
                               problems=json.dumps(probs).replace("</", "<\\/"), key=json.dumps(folder.name + "-done"))
            (folder / "index.html").write_text(page)
        links.append(f'<li><a href="{folder.name}/index.html">{num}. {title}</a></li>')
    (ROOT / "index.html").write_text(
        '<!DOCTYPE html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'
        '<meta name="color-scheme" content="light dark"><title>DSA patterns</title>'
        '<style>body{font:18px/2 system-ui,sans-serif;max-width:900px;margin:auto;padding:20px}ul{columns:2 260px;list-style:none;padding:0}</style>'
        '<h1>DSA patterns</h1><p>Go in order. Finish one walkthrough before opening the next.</p><p><a href="checklist.html">Problem-solving checklist</a>: keep it open while you practise.</p><ul>' + "".join(links) + "</ul></html>")
    print("pages linked:", len(links))

if __name__ == "__main__":
    main()
