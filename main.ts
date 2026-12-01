// The Dinner Table Argument Line — make.fun program/v1 entry.
// Writes one plain-text sentence (a single line) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node stdlib only, no network, no dependencies. Deterministic output.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: a fresh, specific unpopular food opinion — an attack on the
// beloved "secret family recipe" ritual, not a reheated cliché.
const LINE =
  "Your grandmother's secret recipe is just twice the butter and a vow never to write it down.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// Create the output directory (recursive only — never remove it).
mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");

// Make the output file readable; never bare-chmod the output directory.
try {
  chmodSync(outPath, 0o644);
} catch {
  // Best effort only — the entry is already written.
}
