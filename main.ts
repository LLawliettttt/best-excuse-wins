// Best Excuse Wins — entry writer.
//
// Writes one fixed excuse (a single sentence) to /output/entry.txt.
// Deterministic: the same line on every run. No network access,
// no files read from outside this repository, no randomness.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I finished it early, then lost three days deciding whether 'Best regards' sounded too friendly for a deadline email.";

// The gate allows 1-140 characters and exactly one sentence.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-140`);
}
if ((ENTRY.match(/\./g) ?? []).length !== 1 || !ENTRY.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

const outDir = "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");

// Read-back verification: confirm what landed on disk is byte-identical
// to the intended entry and still within the 1-140 character gate, so a
// truncated or partial write fails loudly instead of submitting silently.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match the intended entry after write");
}
if (written.length < 1 || written.length > 140) {
  throw new Error(`written entry is ${written.length} characters, must be 1-140`);
}
