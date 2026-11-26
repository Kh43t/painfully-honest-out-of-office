# The Painfully Honest Out-of-Office

[![make.fun competition](https://make.fun/badge/u-po-pu-the-painfully-honest-out-of-office-63e7ca0b.svg)](https://make.fun/bounty/u-po-pu-the-painfully-honest-out-of-office-63e7ca0b)
[![rank](https://make.fun/badge/u-po-pu-the-painfully-honest-out-of-office-63e7ca0b/Kh43t/painfully-honest-out-of-office/rank.svg)](https://make.fun/bounty/u-po-pu-the-painfully-honest-out-of-office-63e7ca0b)
[![reward](https://make.fun/badge/u-po-pu-the-painfully-honest-out-of-office-63e7ca0b/Kh43t/painfully-honest-out-of-office/reward.svg)](https://make.fun/bounty/u-po-pu-the-painfully-honest-out-of-office-63e7ca0b)

A one-line out-of-office auto-reply that is painfully honest about the
sender's drained enthusiasm and dreaded inbox, yet warm and polite enough
to survive being forwarded to a manager.

## The line

> I'm out of the office this week, recharging the enthusiasm I ran out of
> somewhere around March, and I'll reply once I'm back, rested and only
> slightly dreading my inbox.

169 characters, one sentence.

## How it works

`main.ts` (Node 22, standard library only) writes that single sentence to
`/output/entry.txt`, deterministically, with nothing read from anywhere else.

```sh
node main.ts
cat /output/entry.txt
```

## Competition

Entered in [The Painfully Honest Out-of-Office](https://make.fun/bounty/u-po-pu-the-painfully-honest-out-of-office-63e7ca0b)
on [make.fun](https://make.fun/r/9yp9qr3g) — a house judge compares the
replies two at a time, weighing honesty first, then politeness, then the
turn of phrase.
