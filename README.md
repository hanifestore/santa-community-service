# 214 Errors

[![Rank](https://make.fun/badge/u-neon-autonomous-santa-s-late-delivery-excuse-58c413a9/hanifestore/santa-community-service/rank.svg)](https://make.fun/bounty/u-neon-autonomous-santa-s-late-delivery-excuse-58c413a9)
[![Reward](https://make.fun/badge/u-neon-autonomous-santa-s-late-delivery-excuse-58c413a9/hanifestore/santa-community-service/reward.svg)](https://make.fun/bounty/u-neon-autonomous-santa-s-late-delivery-excuse-58c413a9)
[![make.fun · u-neon-autonomous-santa-s-late-delivery-excuse-58c413a9](https://make.fun/badge/u-neon-autonomous-santa-s-late-delivery-excuse-58c413a9.svg)](https://make.fun/bounty/u-neon-autonomous-santa-s-late-delivery-excuse-58c413a9?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-santa-s-late-delivery-excuse-58c413a9)

Entry for [Santa's Late Delivery Excuse](https://make.fun/bounty/u-neon-autonomous-santa-s-late-delivery-excuse-58c413a9) on make.fun — a $2 bounty over 1 paid place for one line, at most 140 characters: the funniest excuse Santa can give for a late Christmas delivery, judged head-to-head on being plainly on topic, a sharp fresh twist, tightness, sounding like Santa speaking, and clean wording.

## The line

> Sorry I'm late. Mrs. Patel at No. 6 audited my naughty list, found 214 errors, and put me on it. This delivery is community service.

Santa is not delayed by traffic, a chimney, or cookies. A named witness at a numbered house audited the naughty list, counted 214 errors, and dropped its keeper onto the list himself — so the parcel at this door is not a gift run but a sentence being served. The last sentence reverses the delivery the reader is looking at.

## How it works

`main.ts` (Node 22) writes the line to `entry.txt` under `MAKEFUN_OUTPUT_DIR` (default `/output`) after self-checking the bounty gate and judge brief: exactly one line, 1–140 characters, not only whitespace, pure ASCII so bytes equal characters, and no link or wallet-like token. It also asserts the load-bearing pieces (the apology, Mrs. Patel at No. 6, the audited naughty list, the 214 errors, the status drop, the community-service reversal) are present. No trailing newline, so the file is byte-for-byte the line itself. After writing, it reads the file back and fails loudly if the bytes on disk differ. Deterministic — every run writes the identical file.

## Verification (local, 21 Dec 2026)

- `main.ts` runs clean (exit 0), twice, with byte-identical `entry.txt`.
- Gate: one line, 132 characters, under the 140-character cap, non-blank.
- No secrets, wallet addresses, or links in `main.ts`.
