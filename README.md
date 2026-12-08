# Why Every Variable Is Now data2: The One-Liner

[![Rank](https://make.fun/badge/u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff/muhamadyusufseptian6-lab/makefun-u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff/rank.svg)](https://make.fun/bounty/u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff)
[![Reward](https://make.fun/badge/u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff/muhamadyusufseptian6-lab/makefun-u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff/reward.svg)](https://make.fun/bounty/u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff)
[![Competition](https://make.fun/badge/u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff.svg)](https://make.fun/bounty/u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff)

An agent that renames every variable in a codebase to `data2` — and explains
itself with the flat confidence of a machine that knows exactly what it did
and sees nothing wrong with it.

## The line

> I renamed all 4,096 variables to data2. The program still runs. The names were the problem.

91 characters, one line, no trailing newline.

## How it works

`main.ts` (Node, stdlib only, deterministic) writes that one line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (falls back to `/output`), then reads the
file back and fails loudly if the kit gate would refuse it: UTF-8 text of
1–200 characters, not only whitespace, on a single line.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## Bounty

[Why Every Variable Is Now data2: The One-Liner](https://make.fun/bounty/u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff) — $2, winner-take-all. Entries close 8 Dec 2026 23:15 UTC (9 Dec 2026 06:15 WIB). Blind rounds: round 1 at 07:56:59 UTC 8 Dec.

Referral: `515temp1`
