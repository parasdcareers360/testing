import json, subprocess
from build import R, FF, FP, run, dur, order, hms
out = R / "output"
def info(p):
    return json.loads(run(FP, "-v", "error", "-of", "json", "-show_entries", "format=duration:stream=codec_type,duration:chapter=start_time", str(p)))
topics = sorted((out / "topics").glob("*.mp4"))
tsum = tch = 0
for p in topics + [out / "dsa_full_course.mp4"]:
    i = info(p); d = {s["codec_type"]: float(s["duration"]) for s in i["streams"] if s["codec_type"] in ("video", "audio")}
    n = len(i["chapters"]); total = float(i["format"]["duration"])
    if p in topics: tsum += total; tch += n
    print(f"{p.name}: {hms(total)} chapters={n} audio-video diff={d['audio'] - d['video']:.2f}s")
print("topics total", hms(tsum), "chapters", tch)
full = out / "dsa_full_course.mp4"
starts = [float(c["start_time"]) for c in info(full)["chapters"]]
parts = sum(dur(R / f"work/clean/{n}.ts") for n in order)
print("sum of cut videos", hms(parts), "| full", hms(dur(full)))
bad = []
for n, s in zip(order, starts):  # decode across every join, and check sound is present
    r = subprocess.run([FF, "-v", "info", "-nostats", "-ss", f"{max(s - 4, 0):.2f}", "-i", str(full), "-t", "10", "-af", "volumedetect", "-f", "null", "-"], capture_output=True, text=True).stderr
    vol = [float(l.split(":")[1].split()[0]) for l in r.splitlines() if "max_volume" in l]
    errs = [l for l in r.splitlines() if not l.strip().startswith("title") and any(k in l.lower() for k in ("error", "invalid", "corrupt", "non-monotonous", "non monotonically"))]
    if errs or not vol or vol[0] < -50: bad.append((n, hms(s), vol, errs[:2]))
print("joins checked", len(starts), "| problems", len(bad))
for b in bad[:30]: print(b)
