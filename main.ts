// Dinner-table argument line, entry 2.
// One sentence, one unpopular food opinion, written to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Nobody actually likes salad — they just like the ranch it's drowning in.";

// The brief caps the entry at 180 characters; refuse to emit an invalid line.
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`LINE is ${LINE.length} chars, outside the 1-180 cap`);
}
if (LINE.split(/\s+/).length > 25) {
  throw new Error("LINE exceeds the ~25 word guidance");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
try {
  chmodSync(outPath, 0o644);
} catch {
  // File permissions are best-effort; the content is what matters.
}
