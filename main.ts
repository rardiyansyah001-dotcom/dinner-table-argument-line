// The Dinner Table Argument Line — make.fun bounty
// u-hamsyh-the-dinner-table-argument-line-7ea9b9b1
// Writes one unpopular food opinion to /output/entry.txt (no trailing newline).
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Anyone who salts their food before tasting it has already decided the cook is guilty.";

// Gate: the sealed scorer requires /output/entry.txt to be UTF-8 text of
// 1 to 180 characters, not only white space (kit RULES.txt, "The gate").
// A single line, and at most 180 bytes too, so the size tie-break stays low.
const chars = [...LINE].length;
if (chars < 1 || chars > 180) {
  throw new Error(`entry must be 1-180 characters, got ${chars}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
const bytes = Buffer.byteLength(LINE, "utf8");
if (bytes > 180) {
  throw new Error(`entry must be at most 180 bytes, got ${bytes}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
// The grader collects outputs as another user: leave the file readable
// by everyone (0644). Never chmod the /output directory itself.
chmodSync(outPath, 0o644);

// Byte-identical read-back self-check.
const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch: entry.txt differs from the chosen line");
}

console.log(`wrote ${outPath}: ${chars} chars, ${bytes} bytes`);
