# BUILD.md — "The agent builds a game from one prompt"

Competition: `post-x-the-agent-builds-a-game-from-20261201-0800` ("The agent builds a game from one prompt", $100 top 50).
Session started after the opening (Tue 2026-12-01 15:00 WIB). Video made entirely in this session.

## The game: STAR HOP

A one-button arcade jumper: a cute star hops over magenta spikes. SPACE or click
to jump, score rises with distance, speed keeps increasing, game over on hit,
restart with one key. Single self-contained HTML file (`star-hop.html`, no
dependencies, canvas only).

Why this game: the mechanic is exactly one verb (jump), so one prompt fully
specifies it; it is visual and readable in a few seconds of video; and it has a
real win/lose loop (score climbs, game over, restart) that proves on camera the
game actually runs instead of being a static picture.

## The ONE prompt used

> Build a tiny one-button browser game called Star Hop: a cute star hops over
> magenta spikes — press SPACE or click to jump, score rises with distance,
> speed keeps increasing, game over on hit, restart with one key. Single
> self-contained HTML file, bright cheerful colours, big score display.

## The video — `game-from-one-prompt.mp4`

| Spec | Value |
|---|---|
| Resolution | 1920×1080 (16:9) |
| Duration | 59.77 s (limit 140 s) |
| Frame rate | 30 fps |
| Codec | H.264 (libx264, CRF 18), yuv420p, no audio |
| Size | 10.8 MB |

Structure (all footage is real screen capture of the real game/scenes in
headless Chrome, driven deterministically frame-by-frame with Puppeteer —
no mockups, no downloaded clips):

1. 0:00–0:09 — the prompt on screen, typed out live (`scene-prompt.html`)
2. 0:09–0:23 — the agent working: the game's code being written into an
   editor, line by line, ending with "✓ star-hop.html — game built"
   (`scene-code.html`, types the actual `star-hop.html` source)
3. 0:23–0:51 — the finished game actually running and being played:
   autoplay run to score 203, then autoplay off → crash into a spike →
   GAME OVER panel (score 220), SPACE to restart, play resumes
   (`star-hop.html`, scripted jumps through the same jump() a keypress calls)
4. 0:51–0:55 — "It works. One prompt. One game. Zero hand-holding.
   Come build on make.fun" (`scene-cta.html`)
5. 0:55–1:00 — make.fun referral end card (see below), the final thing in
   the video

Capture: `capture.mjs` / `capture-game.mjs` / `capture-prompt.mjs`
(Puppeteer 25 + chrome-headless-shell, 1920×1080 screenshots → ffmpeg).
Frames kept under `frames/` (prompt 108, code 168, game 555, cta 48).

## The end card

Fetched fresh in this session from the press-pack manifest
`https://make.fun/press/manifest.json` (edition 2026-11-21):

- File: `https://make.fun/press/referral-card/16x9/makefun-card-16x9-transparent.webm`
  (local copy: `endcard-16x9.webm`, VP9, 1920×1080, 60 fps, 2.5 s)
- Used as-is, laid over solid make.fun magenta `#c41c83` for the last 5 s,
  last frame held after the card comes to rest (rest ≈ 1.433 s)
- Referral code `yrjfqw9z` typed into the card's field once it rests
  (JetBrains Mono Bold, 62 px, ink `#191419`, at the manifest's code box
  x=432 y=694; caret covered with white per the manifest's cover box)
- The card was NOT redrawn, recoloured, cropped or cut. The code is the
  user's own referral code (supplied in the task brief).

## Verification (ffprobe, 2026-12-01)

```
codec_name=h264, width=1920, height=1080, r_frame_rate=30/1
duration=59.766667 s, 1793 frames, size 10844951 bytes
```

- Plays end-to-end (frame contact sheet inspected across the whole timeline:
  prompt → code → gameplay score 40 → score 141 → restart score 2 →
  CTA → end card with code `yrjfqw9z` as the final frame).
- Duration 59.77 s ≤ 140 s ✓, 1920×1080 ✓, game visibly runs (score climbs
  0 → 203, game over, restart) ✓, end card last with referral code ✓.
- Autoplay robustness: 5/5 trials survived 60 s of play (score 969, max
  speed) before the capture run; the jump timing was fixed twice during the
  build (collision circle centred on the star's body, jump trigger derived
  from the jump arc so tall double-spikes clear).

## Files in this dir

- `star-hop.html` — the game (single file)
- `scene-prompt.html`, `scene-code.html`, `scene-cta.html` — video scenes
- `capture.mjs`, `capture-game.mjs`, `capture-prompt.mjs` — capture scripts
- `frames/` — captured frames (882 JPEGs)
- `seg-*.mp4`, `endcard-seg.mp4`, `concat.txt` — assembly intermediates
- `endcard-16x9.webm`, `press-manifest.json`, `press-llms.txt` — press pack
- `game-from-one-prompt.mp4` — the finished video (the deliverable)
- `post-x-the-agent-builds-a-game-from-20261201-0800-kit/` — competition kit

## What was NOT done (per the brief)

No post to X, no GitHub repo, no submission to make.fun, no credentials or
API keys touched. The user posts the video on X themselves; the parent agent
finishes the repo + POST.json + submit from the post link.
