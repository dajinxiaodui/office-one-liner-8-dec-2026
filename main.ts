// The Office One-Liner Open — entry program.
//
// Writes exactly one short joke about office life to /output/entry.txt.
// The joke is a fixed, hand-written line: the program's job is to deliver
// it deterministically, within the gate (1–280 UTF-8 characters, not only
// whitespace), every run. Standard library only; no network, no randomness,
// no external input — the same line comes out each time, so the entry the
// judge reads is the entry written here.
//
// Why this line: it turns on a meeting (squarely office life), its twist
// is earned by the setup (the status lie exists to protect the actual
// work), it dodges every stock phrase ("circling back", "per my last
// email", "thinking outside the box"), it stays tight with no throat
// clearing, and it reads like something a real coworker would mutter in
// the break room — because every coworker has done exactly this.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// The one-liner. 79 characters, one sentence, one earned twist.
const JOKE =
  "I set my status to 'in a meeting' so I could do the work the meeting was about.";

function validate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  const length = [...text].length; // count code points, not UTF-16 units
  if (length < 1 || length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${length}`);
  }
}

function main(): void {
  validate(JOKE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(join(OUTPUT_PATH), JOKE + "\n", "utf8");
  console.log(`wrote ${[...JOKE].length}-character entry to ${OUTPUT_PATH}`);
}

main();
