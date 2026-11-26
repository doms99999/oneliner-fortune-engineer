// Fortune Cookie Funnies for Engineers — entry program.
//
// Writes exactly one fortune cookie message to /output/entry.txt. Deterministic:
// the same bytes on every run.
//
// The fortune: "A bug you wrote in March will introduce itself in production."
// A prophecy in fortune-cookie voice: a specific bug, written months ago, that
// will turn up in production and introduce itself. The twist lands on the last
// word — production — and the joke is the bug's polite personification, not a
// stock mug line. No "works on my machine", no "turn it off and on again",
// no "10 types of people".

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "A bug you wrote in March will introduce itself in production.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
