# A Bug You Wrote in March

One original fortune cookie message for a software engineer, for make.fun's `u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a` bounty.

The fortune: *"A bug you wrote in March will introduce itself in production."* (61 characters, one line, inside the 120-character gate)

The angle: a prophecy in fortune-cookie voice. A specific bug, written months ago, turns up in production and introduces itself — polite, inevitable, and already on the clock. The twist lands on the last word, "production", and the joke is the bug's personification rather than a stock line. No "works on my machine", no "turn it off and on again", no "10 types of people": the fortune is fresh because the dread is specific — March, not someday — and the bug is the one doing the introducing.

`main.ts` (TypeScript, Node stdlib only) writes the fortune to `/output/entry.txt`, deterministically.

## Revisions

The entry line itself never changed — every revision below keeps the output byte-identical. What changed is the program around it, so the entry is guarded rather than merely written:

- **Revision 1 (main.ts):** the line now lives in a named `FORTUNE` constant, and the program validates it before writing: at most 120 characters, non-empty and not whitespace-only, a single line with no `\n`/`\r`, and no trailing whitespace. A bad line now fails the run instead of producing an entry the sealed scorer would mark invalid.
- **Revision 2 (main.ts):** the write path is now a single `writeEntry` function that writes the file and then reads it back, comparing the bytes on disk to the constant — a determinism self-check that catches a partial write or encoding surprise instead of silently submitting wrong bytes. The header comment also now explains why the line is the joke (prophecy structure, the "production" twist, the bug's polite personification) rather than just stating the fortune.

## Verification

Ran `node main.ts` twice after the revisions: both runs produced byte-identical output (sha256 `85e482f50a4887ee9a32f66dc9ca88c94de1bceeb0de0afc26dca1a4bc31270d` — unchanged from before the revisions, as the output line is identical), exactly the fortune and nothing else — 61 characters, 61 bytes, one line, inside the 120-character gate. The read-back self-check passed on both runs.

[![make.fun bounty](https://make.fun/badge/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a.svg)](https://make.fun/bounty/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a)
[![rank](https://make.fun/badge/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a/doms99999/oneliner-fortune-engineer/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a)
[![reward](https://make.fun/badge/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a/doms99999/oneliner-fortune-engineer/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a)
