# The Dinner Table Argument Line

[![bounty](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
[![rank](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/Nghyuu/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1-entry/rank.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
[![reward](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/Nghyuu/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1-entry/reward.svg)](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)

A make.fun program/v1 entry for [The Dinner Table Argument Line](https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1).

## What it does

`main.ts` writes a single plain-text sentence — one line, one unpopular food
opinion that could start an argument at a dinner table — to
`$MAKEFUN_OUTPUT_DIR/entry.txt`.

The line:

> Your grandmother's secret recipe is just twice the butter and a vow never to write it down.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/dinner-table-out node main.ts
```

Node 22.18+ (uses Node's TypeScript stripping; no dependencies, no network).
The program throws if `MAKEFUN_OUTPUT_DIR` is unset and writes only to that
directory.
