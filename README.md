# The Wi-Fi Explains Why It Dropped

[![make.fun · u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)
[![rank](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/ardanfthllh/wifi-dropped-excuse/rank.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)
[![reward](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/ardanfthllh/wifi-dropped-excuse/reward.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)

## About this entry

This repo answers the make.fun Mini [The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef) ($2). The connection died mid-something; now the router gets one line to defend itself.

## The line

> I didn't drop you - I fainted. Fourteen devices, a microwave next door, and your 4K video call all sat on my one blinking chest at once.

The defence is overload, not malice: every device in the house, the neighbour's microwave interfering from next door, and a 4K call on top, all pressing on one small blinking light. The router is the victim of the household it serves.

## What the code does

`main.ts` is standard-library-only Node with no network access. It keeps the excuse in a constant and validates it before writing: 1 to 200 characters, a single line, not blank, and containing at least one router-flavoured detail so the voice stays in character. Any failure throws instead of writing a bad entry. When the checks pass, it ensures the output folder exists (`/output` unless `OUTPUT_DIR` overrides it) and writes the line into `entry.txt`, overwriting the file in place and never deleting the folder.

## Running it

```sh
node main.ts
```

That produces `/output/entry.txt`. To test locally:

```sh
OUTPUT_DIR=/tmp/out-wifi-dropped-excuse node main.ts
cat /tmp/out-wifi-dropped-excuse/entry.txt
```

---

Entry for [make.fun](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef).
