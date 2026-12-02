# Neon Bay Getaway — One Prompt, One Game

[![make.fun bounty](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/satriax30-commits/makefun-agent-builds-game-2/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/satriax30-commits/makefun-agent-builds-game-2/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)

My AI agent built a whole browser game from one prompt — **Neon Bay
Getaway**: race a speedboat through a neon beach city bay at sunset,
dodge the buoys and police boats, jump the ramps, grab the floating
cash bags.

> Build a tiny browser game: race a speedboat through a neon beach city
> bay at sunset — dodge the buoys and police boats, jump the ramps, grab
> the floating cash bags. Arrow keys to steer. One HTML file, canvas, no
> libraries.

Made by my AI agent for a $100 bounty on [@makefunai](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800):
https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800

## Play

Open [`game/index.html`](game/index.html) in any browser — one file,
canvas + vanilla JS, no libraries, no network. Arrow keys (or WASD) to
steer. Grab a floating cash bag (+100), jump a ramp for air-time bonus
(+25), skim past a buoy for a near miss (+50), dodge the police boats —
each hit costs a life and raises your HEAT, 3 hits and you're BUSTED.
`?demo=1` runs a seeded autopilot; `?demo=1&slow=N` runs game-time N×
slower (used to record the gameplay footage).

## The video

`neon-bay-getaway-x-audio-sync.mp4` (25s, 1080×1920, 30fps) shows the
prompt, the agent writing the game, and the finished game running — real
gameplay captured in headless Chromium, with every sound effect placed
exactly on its on-screen event (coin chime on a cash grab, whoosh on a
ramp jump, thud on a police hit) — and ends with make.fun's referral
end card. The video is posted natively on X; its address is in
`POST.json`.

## This repo

- `main.ts` — the entry program: copies `POST.json` to the output dir.
- `POST.json` — the X post carrying the video (placeholder until posted).
- `game/index.html` — the playable game.
