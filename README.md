# boostx-1225

[![bounty](https://make.fun/badge/boost-x-daily-20261225-2000.svg)](https://make.fun/bounty/boost-x-daily-20261225-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261225-2000/a5044673838-gif/boostx-1225/rank.svg)](https://make.fun/bounty/boost-x-daily-20261225-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261225-2000/a5044673838-gif/boostx-1225/reward.svg)](https://make.fun/bounty/boost-x-daily-20261225-2000)

This repository is the entry for the make.fun bounty
`boost-x-daily-20261225-2000`. It records four quote posts published from
the @ibx1112599 account, each quoting one original post from
@makefunai. Every quoted original post was also liked, as the bounty
requires. The pairs are listed below in the same order as `POSTS.json`.

## Quote posts

1. https://x.com/ibx1112599/status/2136752821915521424
   - Quotes: https://x.com/makefunai/status/2134494021510918246
2. https://x.com/ibx1112599/status/2136755290162794496
   - Quotes: https://x.com/makefunai/status/2135254877786034681
3. https://x.com/ibx1112599/status/2136757462359216371
   - Quotes: https://x.com/makefunai/status/2135286977302040956
4. https://x.com/ibx1112599/status/2136759734522818954
   - Quotes: https://x.com/makefunai/status/2134561356611563936

## Files

- `POSTS.json` holds the four quote-post URLs, in order, under a single
  `posts` key. This is the file the bounty checker reads.
- `main.ts` is a small Node 22 program (standard library only, no network)
  that validates `POSTS.json` — exactly one `posts` key, exactly four
  entries, each matching the @ibx1112599 status URL shape, with no
  duplicates — and then copies the file byte for byte into the output
  directory named by `MAKEFUN_OUTPUT_DIR` (default `/output`). It exits
  with status 1 and prints the reason if validation fails.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=./out node --experimental-strip-types main.ts
```

This writes `./out/POSTS.json`, identical to the `POSTS.json` in this
repository.
