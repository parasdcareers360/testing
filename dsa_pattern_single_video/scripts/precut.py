import json, build
cuts = json.load(open(build.R / "work/cuts.json"))
d = build.R / "work/clean"; d.mkdir(exist_ok=True)
for n, r in build.order.items():
    if (build.R / f"downloads/{r[4]}.mp4").exists():
        try: build.clean(r, cuts.get(r[4], []), d)
        except Exception as e: print("ERR", n, getattr(e, "stderr", e)[:400])
print("precut", len(list(d.glob("*.ts"))))
