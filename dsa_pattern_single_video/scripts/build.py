"""Cut each video (no re-encode, on keyframes), then join into topic files and one full file."""
import json, re, subprocess, sys, shutil
from pathlib import Path
from text import order, R

BIN = R / ".venv/lib/python3.12/site-packages/static_ffmpeg/bin/linux"
FF, FP = str(BIN / "ffmpeg"), str(BIN / "ffprobe")
run = lambda *a: subprocess.run(a, check=True, capture_output=True, text=True).stdout
hms = lambda s: f"{int(s // 3600):d}:{int(s % 3600 // 60):02d}:{int(s % 60):02d}"
dur = lambda p: float(run(FP, "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)))

def keyframes(p):
    out = run(FP, "-v", "error", "-select_streams", "v", "-show_entries", "packet=pts_time,flags", "-of", "csv=p=0", str(p))
    return sorted(float(l.split(",")[0]) for l in out.split() if "K" in l.split(",")[1])

def keeps(cuts, keys, total):
    """Ranges to keep; each range must begin on a keyframe."""
    out, t = [], 0.0
    for a, b, _ in sorted(cuts) + [[total, total, ""]]:
        if a - t > 4: out.append((t, a))
        later = next((k for k in keys if k >= b), total)
        earlier = max((k for k in keys if k <= b), default=0)
        t = max(t, later if later - b <= 3 else earlier)
    return out

def clean(row, cuts, d):
    n, vid = row[0], row[4]
    src, out = R / f"downloads/{vid}.mp4", d / f"{n}.ts"
    if out.exists(): return out
    ranges = keeps(cuts, keyframes(src), dur(src))
    parts = []
    for i, (a, b) in enumerate(ranges):
        p = d / f"{n}_{i}.part.ts"
        run(FF, "-v", "error", "-y", "-ss", f"{a + 0.01:.3f}", "-i", str(src), "-t", f"{b - a:.3f}", "-map", "0:v:0", "-map", "0:a:0",
            "-c", "copy", "-bsf:v", "h264_mp4toannexb", "-avoid_negative_ts", "make_zero", "-f", "mpegts", str(p))
        parts.append(p)
    tmp = d / f"{n}.tmp"
    run(FF, "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", write_list(d / f"{n}.txt", parts), "-c", "copy", "-f", "mpegts", str(tmp))
    tmp.rename(out)
    for p in parts + [d / f"{n}.txt"]: p.unlink()
    return out

def write_list(path, files):
    path.write_text("".join(f"file '{p}'\n" for p in files))
    return str(path)

def join(items, out, work):
    """items: (title, ts path). Writes out with one chapter per item; returns [(title, start)]."""
    meta, starts, t = [";FFMETADATA1"], [], 0.0
    for title, p in items:
        d = dur(p)
        esc = re.sub(r"([=;#\\])", r"\\\1", title)
        meta += ["[CHAPTER]", "TIMEBASE=1/1000", f"START={int(t * 1000)}", f"END={int((t + d) * 1000)}", f"title={esc}"]
        starts.append((title, t)); t += d
    (work / "meta.txt").write_text("\n".join(meta) + "\n")
    lst = write_list(work / "list.txt", [p for _, p in items])
    tmp = out.with_suffix(".tmp.mp4")
    run(FF, "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", lst, "-i", str(work / "meta.txt"), "-map", "0", "-map_metadata", "1",
        "-c", "copy", "-bsf:a", "aac_adtstoasc", "-movflags", "+faststart", str(tmp))
    tmp.rename(out)
    return starts

def main():
    cuts = json.load(open(R / "work/cuts.json"))
    d = R / "work/clean"; d.mkdir(exist_ok=True)
    out = R / "output"; (out / "topics").mkdir(parents=True, exist_ok=True)
    sections = {}
    for n, row in order.items():
        ts = clean(row, cuts.get(row[4], []), d)
        sections.setdefault(row[1], []).append((f"{n} {row[3]}", ts))
        print("cut", n, flush=True)
    index = ["# Index", ""]
    for i, (sec, items) in enumerate(sections.items(), 1):
        name = re.sub(r"\(.*?\)", "", sec.split(".", 1)[1])
        name = f"{i:02d}_" + re.sub(r"[^A-Za-z0-9]+", "_", name).strip("_")
        starts = join(items, out / "topics" / f"{name}.mp4", d)
        index += [f"## {sec}  (topics/{name}.mp4)"] + [f"- {hms(t)}  {title}" for title, t in starts] + [""]
        print("topic", name, flush=True)
    full = join([x for v in sections.values() for x in v], out / "dsa_full_course.mp4", d)
    index += ["## Full file (dsa_full_course.mp4)"] + [f"- {hms(t)}  {title}" for title, t in full]
    (out / "INDEX.md").write_text("\n".join(index) + "\n")
    log = ["# What was cut (times are in the original video)", ""]
    for n, row in order.items():
        log.append(f"- {n} {row[3]} (https://youtu.be/{row[4]}): " + (", ".join(f"{kind} {hms(a)}-{hms(b)}" for a, b, kind in cuts.get(row[4], [])) or "nothing"))
    (out / "CUTS.md").write_text("\n".join(log) + "\n")
    print("BUILD_DONE", flush=True)

if __name__ == "__main__":
    main()
