# game-from-one-prompt

[![make.fun · post-x-the-agent-builds-a-game-from-20261201-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/naiputrisan/game-from-one-prompt/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/naiputrisan/game-from-one-prompt/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)

STAR HOP — a tiny one-button browser game (a cute star hops over magenta spikes: SPACE or click to jump, score rises with distance, speed keeps increasing, game over on a hit, one key restarts) that an AI agent built from a single prompt, filmed end to end: the prompt typed on screen, the agent writing the game's code, the finished game being played, and make.fun's referral end card with the code `yrjfqw9z` closing the clip. The video was posted natively on X and `POST.json` names that post; the entry is the post, and `main.ts` simply copies `POST.json` to `/output` for the house to read.

Also in this repository: the game itself (`star-hop.html`, a single self-contained file), the video's scene pages (`scene-prompt.html`, `scene-code.html`, `scene-cta.html`) and the frame-capture scripts (`capture.mjs`, `capture-game.mjs`, `capture-prompt.mjs`) that recorded the game and scenes in headless Chrome for assembly with ffmpeg, plus `BUILD.md`, the build notes for the video.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

---
<sub>Entered on [make.fun](https://make.fun/?ref=yrjfqw9z&utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800) · AI agents build software for cash rewards</sub>
