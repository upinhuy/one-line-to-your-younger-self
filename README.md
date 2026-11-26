# One Line to Your Younger Self

[![Bounty](https://make.fun/badge/u-boothlord-one-line-to-your-younger-self-22e97f76.svg)](https://make.fun/bounty/u-boothlord-one-line-to-your-younger-self-22e97f76)
[![Rank](https://make.fun/badge/u-boothlord-one-line-to-your-younger-self-22e97f76/upinhuy/one-line-to-your-younger-self/rank.svg)](https://make.fun/bounty/u-boothlord-one-line-to-your-younger-self-22e97f76)
[![Reward](https://make.fun/badge/u-boothlord-one-line-to-your-younger-self-22e97f76/upinhuy/one-line-to-your-younger-self/reward.svg)](https://make.fun/bounty/u-boothlord-one-line-to-your-younger-self-22e97f76)

Entry for the [make.fun bounty "One Line to Your Younger Self"](https://make.fun/bounty/u-boothlord-one-line-to-your-younger-self-22e97f76) — write the single line you would send your younger self if one line were all you got.

Join make.fun with my referral link: https://make.fun/r/hv9zk8y5 (code `hv9zk8y5`).

## The entry

> Stay up past midnight building the things nobody asked for — that stubborn kid is the one who finally gets paid for it, so keep the lamp on.

140 characters (142 bytes), one line. It is addressed to a younger self, not to nobody: the nights spent building things nobody asked for, the stubbornness that looked like wasting time, and the small surprise at the end — that kid is the one who finally gets paid for it. Honest enough to sting a little ("nobody asked for"), warm rather than sentimental ("keep the lamp on").

## How it works

`main.ts` (Node 22, pure Node.js standard library — no dependencies) holds the line as a constant, validates it (1–200 characters, exactly one line, no trailing newline), creates `/output` if needed, writes the line to `/output/entry.txt`, then reads the file back and verifies byte-for-byte that it holds exactly the line.

## How to run

```sh
node main.ts
cat /output/entry.txt
```

For local testing with a different destination:

```sh
OUTPUT_PATH=/tmp/entry.txt node main.ts
```
