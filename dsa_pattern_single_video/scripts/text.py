"""Print caption text of a video in timed chunks: text.py ORDER_NO [head_s] [tail_s]"""
import json, sys, glob
from pathlib import Path
R = Path(__file__).resolve().parent.parent
order = {l.split("\t")[0]: l.rstrip("\n").split("\t") for l in open(R / "work/order.tsv")}
def chunks(vid, size=12):
    f = sorted(glob.glob(str(R / f"captions/{vid}.*.json3")))
    if not f: return []
    out = []
    for e in json.load(open(f[0]))["events"]:
        t = "".join(s.get("utf8", "") for s in e.get("segs", [])).strip()
        if not t: continue
        s = int(e["tStartMs"] / 1000)
        if out and s - out[-1][0] < size: out[-1][1] += " " + t
        else: out.append([s, t])
    return out
if __name__ == "__main__":
    head = int(sys.argv[2]) if len(sys.argv) > 2 else 75
    tail = int(sys.argv[3]) if len(sys.argv) > 3 else 100
    for n in sys.argv[1].split(","):
        row = order[n]; c = chunks(row[4]); d = int(row[5])
        print(f"\n### {n} {row[3]} ({d}s)" + ("" if c else " NO CAPTIONS"))
        for s, t in c:
            if s <= head or s >= d - tail: print(s, t)
