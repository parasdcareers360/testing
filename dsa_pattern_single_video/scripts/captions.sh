#!/usr/bin/env bash
cd "$(dirname "$0")/.." || exit 1
mkdir -p captions
for round in 1 2 3 4; do
  missing=0
  while read -r id; do
    ls captions/"$id".*.json3 >/dev/null 2>&1 && continue
    .venv/bin/yt-dlp --js-runtimes node --no-progress --skip-download --write-subs --write-auto-subs --sub-langs 'hi-orig,en-orig' \
      --sub-format json3 -o 'captions/%(id)s.%(ext)s' "https://www.youtube.com/watch?v=$id" </dev/null 2>&1 | grep ERROR
    ls captions/"$id".*.json3 >/dev/null 2>&1 || missing=$((missing+1))
    sleep 7
  done < <(cut -f5 work/order.tsv)
  echo "caption round $round: $missing missing"
  [ "$missing" = 0 ] && break
  sleep 900
done
echo CAPTIONS_DONE
