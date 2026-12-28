#!/usr/bin/env bash
# Slow retry of missing videos, without any account or cookies.
cd "$(dirname "$0")/.." || exit 1
export PATH="$PWD/.venv/bin:$PWD/.venv/lib/python3.12/site-packages/static_ffmpeg/bin/linux:$PATH"
for round in 1 2 3 4 5 6 7 8; do
  missing=0; blocked=0
  while read -r id; do
    [ -s "downloads/$id.mp4" ] && continue
    yt-dlp --js-runtimes node --no-progress --retries 10 --sleep-requests 2 -f 'bv*[height<=1080][vcodec^=avc1]+ba[acodec^=mp4a]/b[height<=1080]' \
      --merge-output-format mp4 -o 'downloads/%(id)s.%(ext)s' "https://www.youtube.com/watch?v=$id" </dev/null
    if [ -s "downloads/$id.mp4" ]; then echo "OK $id"; blocked=0; sleep 45
    else echo "FAIL $id"; missing=$((missing+1)); blocked=$((blocked+1)); sleep 120; fi
    [ "$blocked" -ge 3 ] && { echo "blocked, pausing"; missing=99; break; }
  done < <(cut -f5 work/order.tsv)
  echo "retry round $round done, missing=$missing"
  [ "$missing" = 0 ] && break
  sleep 1800
done
echo RETRY_DONE
