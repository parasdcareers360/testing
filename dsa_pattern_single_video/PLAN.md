# Plan: one DSA course video from the Code & Debug playlist

Source: https://youtube.com/playlist?list=PLhR2IpV1b2FwWwviBHRrR118YAaSlyhTU
Checked: 230 videos, Parts 1-230 with none missing, about 73.7 hours, mostly Hindi.
For personal study only: YouTube's terms do not allow downloading without permission. Do not share or re-upload.

## Steps
1. Setup: a local Python environment here with yt-dlp and ffmpeg (no sudo).
2. Manifest: save each video's part number, title, length and link to manifest.csv.
3. Test: download 3 videos, join them, check sound, sync and chapters.
4. Download all at 720p (H.264 + AAC) into downloads/. Resumable; failures are retried and listed.
5. Check: every file present, length matches the manifest, decodes without errors.
6. Order: rearrange by the module list below.
7. Merge: same-format files are joined without re-encoding; any odd one is converted first.
8. Chapters: one chapter per video, plus INDEX.md with timestamps.
9. Verify: total length, chapter count, spot checks at the joins.

## Module order (playlist part numbers)
 1. Basics and complexity: 2-9
 2. Hashing and recursion: 10-18
 3. Sorting: 19-23
 4. Arrays: 24-39
 5. Matrix, 3Sum, 4Sum: 40-45
 6. Strings: 217-226
 7. Binary search: 46-54
 8. Linked lists: 55-63, 162-167
 9. Stack and queue: 82-93
10. Sliding window: 94-97
11. Bit manipulation: 64-68
12. Recursion and backtracking: 69-81
13. Greedy: 98-105
14. Binary trees: 106-116
15. Binary search trees: 168-179
16. Heaps: 180-189 (182 before 183)
17. Tries: 227-230
18. Graphs: 117-161 (134 before 135)
19. Dynamic programming: 190-216 (193 before 194, 196 before 197, 202 before 203)

## What is left out
- Part 1 (56-second intro).
- The two related-playlist entries at the end (Python course, live sessions).
- Possible repeats (for example parts 139 and 140, same problem) are kept unless confirmed identical.

## Output
- dsa_full_course.mp4 (all modules, with chapters)
- INDEX.md, manifest.csv
- Expected size is roughly 15-30 GB; downloads plus the merged file need about double.
