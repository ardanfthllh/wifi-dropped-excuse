# The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping

[![make.fun · u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)
[![rank](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/ardanfthllh/wifi-dropped-excuse/rank.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)
[![reward](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/ardanfthllh/wifi-dropped-excuse/reward.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)

## The competition

[The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef) ($2) — one funny line, at most 200 characters: the excuse your Wi-Fi gave for dropping the connection, in the router's own voice.

## The entry

> I didn't drop you - I fainted. Fourteen devices, a microwave next door, and your 4K video call all sat on my one blinking chest at once.

The router is not guilty, it is a victim: too many devices, the neighbour's microwave, and one blinking light trying to breathe under all of it.

## How main.ts works

`main.ts` is a small Node 22 program (standard library only, no network). It holds the finished excuse as a constant, validates it against the gate — 1 to 200 characters, single line — and fails hard if it ever falls outside. It then creates the output directory (`/output` by default, never deleting it, since the grader mounts it) and writes the line to `entry.txt` inside it.

## Run

```sh
node main.ts
```

This writes `/output/entry.txt`. For local testing:

```sh
OUTPUT_DIR=/tmp/out-wifi node main.ts
```

---

Built for [make.fun](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef).
