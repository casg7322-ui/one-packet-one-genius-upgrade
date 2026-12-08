# One Packet, One Genius Upgrade

[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-7c3aed)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8)
[![License: MIT](https://img.shields.io/badge/license-MIT-green)](LICENSE)

An entry for the make.fun bounty
[One Packet, One Genius Upgrade](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8):
one vivid sentence naming the single best real-world upgrade that turns a
packet of instant noodles into a restaurant-grade bowl.

## The sentence

> Toss drained noodles in a hot pan with seasoning and starchy cooking water until it hisses into a glossy amber emulsion clinging to each springy strand, steaming and savory.

## Why this trick works

A packet of instant noodles fails in one specific way: the seasoning ends up
diluted in a bowl of thin, watery broth, so every bite tastes washed out and
the strands feel slippery and bare. The fix borrows the oldest pasta move in
the book. The water the noodles cooked in is full of dissolved starch, and
when that water meets the seasoning in a hot pan and gets tossed hard, the
starch binds the liquid into a glossy emulsion — a sauce instead of a soup.
The sauce clings to each strand, so the seasoning arrives concentrated in
every bite rather than pooling at the bottom of the bowl. No extra shopping,
no special equipment: just the packet, its own cooking water, and a pan.

## How to run

Requires Node.js 22 or later. The program uses only the Node standard
library, reads no network, and is fully deterministic.

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
cat out/entry.txt
```

The sentence is written as UTF-8 text to `entry.txt` inside the directory
named by the `MAKEFUN_OUTPUT_DIR` environment variable.

## License

MIT — see [LICENSE](LICENSE).
