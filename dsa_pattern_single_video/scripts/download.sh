#!/usr/bin/env bash
# Resumable: finished files are skipped. Videos first, then captions.
cd "$(dirname "$0")/.." || exit 1
export PATH="$PWD/.venv/bin:$PWD/.venv/lib/python3.12/site-packages/static_ffmpeg/bin/linux:$PATH"
mkdir -p downloads captions
cut -f5 work/order.tsv > work/ids.txt
common=(--js-runtimes node --no-progress --retries 20 --fragment-retries 20 --retry-sleep 10)
for round in 1 2 3 4 5 6; do
  missing=0
  while read -r id; do
    [ -s "downloads/$id.mp4" ] && continue
    yt-dlp "${common[@]}" -f 'bv*[height<=1080][vcodec^=avc1]+ba[acodec^=mp4a]/b[height<=1080]' --merge-output-format mp4 \
      -o 'downloads/%(id)s.%(ext)s' "https://www.youtube.com/watch?v=$id" </dev/null
    if [ -s "downloads/$id.mp4" ]; then echo "OK $id"; else echo "FAIL $id"; missing=$((missing+1)); fi
    sleep 8
  done < work/ids.txt
  echo "video round $round: $missing missing"
  [ "$missing" = 0 ] && break
  sleep $((round * 600))
done
echo VIDEOS_DONE
for round in 1 2 3 4 5 6; do
  missing=0
  while read -r id; do
    ls captions/"$id".*.json3 >/dev/null 2>&1 && continue
    yt-dlp "${common[@]}" --skip-download --write-subs --write-auto-subs --sub-langs 'hi-orig,en-orig' --sub-format json3 \
      -o 'captions/%(id)s.%(ext)s' "https://www.youtube.com/watch?v=$id" </dev/null
    ls captions/"$id".*.json3 >/dev/null 2>&1 || missing=$((missing+1))
    sleep 6
  done < work/ids.txt
  echo "caption round $round: $missing missing"
  [ "$missing" = 0 ] && break
  sleep $((round * 600))
done
echo ALL_DONE
