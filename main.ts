// Fortune Cookie Funnies for Engineers — entry program.
//
// Writes exactly one fortune cookie message to /output/entry.txt. Deterministic:
// the same bytes on every run, verified by a read-back check after the write.
//
// The fortune: "A bug you wrote in March will introduce itself in production."
// Why this line is the joke, and why it is a fortune rather than a slogan:
// a fortune cookie predicts your future, so the line is written as a prophecy
// — a specific bug, written months ago (March, not "someday"), that will turn
// up in production and introduce itself. The twist lands on the last word,
// "production": the scariest place a bug can appear, and the bug is polite
// about it. The personification does the comedy — the bug is the one doing
// the introducing, as if it were a colleague at a party — while the dread
// stays specific and personal ("you wrote"). No stock mug lines: no "works on
// my machine", no "turn it off and on again", no "10 types of people".

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The one and only entry line. Kept in a named constant so the text the
// program writes is exactly the text reviewed here — no string is built up
// from pieces at runtime, so there is nothing to drift.
const FORTUNE =
  "A bug you wrote in March will introduce itself in production.";

// Gate: the competition allows 1 to 120 characters, single line. Fail loudly
// rather than writing an entry the sealed scorer would mark invalid.
const MAX_CHARS = 120;
if (FORTUNE.length > MAX_CHARS) {
  throw new Error(
    `Fortune is ${FORTUNE.length} chars, over the ${MAX_CHARS}-char limit`,
  );
}
if (FORTUNE.length === 0 || FORTUNE.trim().length === 0) {
  throw new Error("Fortune must not be empty or whitespace-only");
}
if (FORTUNE.includes("\n") || FORTUNE.includes("\r")) {
  throw new Error("Fortune must be a single line");
}
// The judge reads the file as-is: no trailing whitespace may sneak in, and
// the file must end exactly at the final period.
if (FORTUNE !== FORTUNE.trimEnd()) {
  throw new Error("Fortune must not end with trailing whitespace");
}

// Single write path for the entry: create the output directory, write the
// bytes, then read them back and compare. The read-back is the determinism
// self-check — if the file on disk ever differs from the constant (a partial
// write, an encoding surprise, a stray newline), the run fails instead of
// silently submitting the wrong bytes.
function writeEntry(path: string, text: string): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync(path, text, "utf8");
  const onDisk = readFileSync(path, "utf8");
  if (onDisk !== text) {
    throw new Error("Read-back mismatch: /output/entry.txt differs from FORTUNE");
  }
}

writeEntry("/output/entry.txt", FORTUNE);
