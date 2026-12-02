[![houseplant-complaint-20261202](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb.svg)](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)
[![rank](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/ovokai/houseplant-complaint-20261202/rank.svg)](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)
[![reward](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/ovokai/houseplant-complaint-20261202/reward.svg)](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)

Entry for the make.fun competition [The Houseplant's Complaint, One Line](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb): one text message, one line, from a thirsty houseplant to its owner after a week without water.

> I have been wilting dramatically for seven days, and honestly, even the cactus next door is embarrassed for you.

## How it works

`main.ts` is a zero-dependency Node program. It validates the line (non-blank, 1–20 words), creates the output directory without deleting anything, writes the line plus a trailing newline to `/output/entry.txt` (or `$ENTRY_OUTPUT` for local runs), reads it back to verify it is byte-identical, and prints the word count.

## Run it

```sh
ENTRY_OUTPUT=/tmp/houseplant-entry1.txt node main.ts
cat /tmp/houseplant-entry1.txt
```
