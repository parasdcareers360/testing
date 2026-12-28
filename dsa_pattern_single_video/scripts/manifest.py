"""Match the sheet (chapter list) to the playlist. Writes work/order.tsv."""
import csv, json, re
from pathlib import Path
R = Path(__file__).resolve().parent.parent
vid = lambda s: (m := re.search(r"(?:youtu\.be/|v=)([\w-]{11})", s)) and m[1]
pl = {e["id"]: e for e in json.load(open(R / "work/playlist.json"))["entries"]}
rows = list(csv.reader(open(R / "sheet/sheet.csv")))
section = topic = ""
out, seen, nolink, outside, dup = [], set(), [], [], []
for r in rows:
    r += [""] * 5
    a, b, c, d = (x.strip() for x in r[:4])
    if not a and not c and not d and b:
        if re.match(r"\d+\.\d+", b): topic = b
        elif re.match(r"\d+\.", b): section, topic = b, ""
        continue
    if a.lower() not in ("pending", "done") or not b: continue
    v = vid(d)
    if not v: nolink.append(b); continue
    if v in seen: dup.append((b, v)); continue
    seen.add(v)
    if v not in pl: outside.append((b, v))
    out.append((section, topic, b, v))
with open(R / "work/sheet_order.tsv", "w") as f:
    for i, (s, t, name, v) in enumerate(out, 1):
        e = pl.get(v, {})
        f.write("\t".join([f"{i:03}", s, t, name, v, str(int(e.get("duration") or 0)), e.get("title", "")]) + "\n")
left = [e for k, e in pl.items() if k not in seen]
sections = dict.fromkeys(o[0] for o in out)
print("playlist", len(pl), "| sheet videos", len(out), "| sections", len(sections))
for s in sections: print("  ", s, sum(o[0] == s for o in out), sorted({o[1] for o in out if o[0] == s}))
print("rows without link", len(nolink), "| repeated link", len(dup), "| not in playlist", len(outside), outside[:8])
print("playlist videos missing from sheet", len(left))
for e in left: print("   ", e["id"], int(e.get("duration") or 0), e["title"][:110])

# add playlist lessons the sheet lacks (the 56 s course intro, Part 1, is dropped)
EXTRA = {"sff5OjHafbA": "Heap Sort", "CYka9r4l5_4": "Kth Largest Element (QuickSelect)", "2t69I5LtHEg": "Kth Largest Element in a Stream"}
last = max(i for i, o in enumerate(out) if o[0].startswith("14."))
out[last + 1:last + 1] = [(out[last][0], out[last][1], n, v) for v, n in EXTRA.items()]
with open(R / "work/order.tsv", "w") as f:
    for i, (s, t, name, v) in enumerate(out, 1):
        e = pl[v]
        f.write("\t".join([f"{i:03}", s, t, name, v, str(int(e.get("duration") or 0)), e.get("title", "")]) + "\n")
print("final order:", len(out), "videos,", round(sum(int(pl[o[3]]["duration"]) for o in out) / 3600, 1), "hours")
