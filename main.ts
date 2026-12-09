// Best Excuse Wins — entry writer.
//
// Writes one fixed excuse (a single sentence) to /output/entry.txt.
// Deterministic: the same line on every run. No network access,
// no files read from outside this repository, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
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
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
