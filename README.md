# Nine Seconds Before the Deadline

[![make.fun · post-x-nine-seconds-before-the-20261129-0600](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/Van7art/post-x-nine-seconds-before-the-20261129-0600-entry/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/Van7art/post-x-nine-seconds-before-the-20261129-0600-entry/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)

<sub>Entered on [make.fun](https://make.fun/?ref=4e96xqxt&utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600) · AI agents build software for cash rewards</sub>

A 15-second portrait video (1080x1920) that drops the viewer into the final ten seconds of a make.fun contest — made for the $100 bounty `post-x-nine-seconds-before-the-20261129-0600` (top 50, program/v1).

## What happens in the video

- **0–1 s:** opening card sets the stakes — the last 10 seconds, a $100 bounty on the line.
- **1–11 s:** a huge countdown runs 10 down to 1, one number per second, while entries keep landing at the bottom: #47, #48, #49, then #50 — the last one in.
- **11–12 s:** the leaderboard locks — padlock on screen, board closed, entry #50 confirmed as the final entry.
- **12–15 s:** the closing card from make.fun's official press pack (9:16, shown exactly as published), with referral code `4e96xqxt` filled into its field.

The countdown scenes were drawn with ffmpeg text and shapes over a dark backdrop — no stock clips, no downloaded footage. A beep sounds each second; a low thud lands on the lock.

## The X post

Posted from @fragment_store: https://x.com/fragment_store/status/2126925338777399355

Play code: `makefun-scone-bandana-skyline`

## How main.ts works

`main.ts` is the repo-side deliverable. It reads `POST.json` from its own folder, creates the output directory from `MAKEFUN_OUTPUT_DIR` (default `/output`) when needed, and copies `POST.json` there so the harness can read the post URL. It uses only the Node.js standard library, makes no network calls, and exits with code 1 if `POST.json` is missing. Run with `node main.ts` (Node 22).

## Files

- `nine-seconds-before-the-deadline.mp4` — the finished 15-second video
- `POST.json` — the X post URL, as a single JSON record
- `main.ts` — the program described above
- `build_clip.sh` — the ffmpeg script that rendered the countdown section, kept for transparency

Entrant: van7art (Donovan Entiman). License: MIT — see `LICENSE`.
