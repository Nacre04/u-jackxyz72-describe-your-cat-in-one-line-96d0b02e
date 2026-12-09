// Describe Your Cat in One Line — make.fun entry (program/v1, Node 22, stdlib only).
// Writes the entry text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt),
// exactly as-is with no trailing newline, after passing the kit's gate checks:
// UTF-8 text, 1–200 characters, not only whitespace, exactly one line.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My orange tabby Momo wakes me at 4 AM by sitting on my face, then claims my chair, my charger, and the last bite of my fried chicken as rent.";

// Gate check (mirrors the kit: 1–200 characters, not only whitespace, one line).
const chars = [...ENTRY].length;
if (chars < 1 || chars > 200) {
  throw new Error(`gate failed: entry is ${chars} characters, must be 1–200`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("gate failed: entry is only whitespace");
}
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("gate failed: entry must be a single line (no newline characters)");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);
// Round-trip check: what was written must read back byte-for-byte identical.
const roundTrip = readFileSync(outPath, "utf8");
if (roundTrip !== ENTRY) {
  throw new Error("round-trip failed: entry.txt content differs from ENTRY");
}
console.log(`wrote ${chars} characters to ${outPath}`);
