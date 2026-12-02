// The Dinner Table Argument Line — entry for
// https://make.fun/bounty/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1
// Writes the one-line entry to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Deterministic: same bytes on every run. No trailing newline.
// Revision of the R1 entry (rank 437/2289): the salt line scored 600992 and
// missed the top-80 final cut, so this version states a bolder, more
// universal opinion — the bread outshining the meal indicts the whole table.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The best thing on this table is the bread, and that is an indictment of everything else here.";

const MAX_CHARS = 180;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

const line = LINE;

// Gate: one line, 1..180 chars, 1..180 bytes.
if (line.length === 0 || line.length > MAX_CHARS) {
  fail(`line must be 1..${MAX_CHARS} chars, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  fail("line must not contain a line break");
}
// Single sentence: no sentence-ending punctuation before the final period.
const body = line.endsWith(".") ? line.slice(0, -1) : line;
if (/[.!?]/.test(body)) {
  fail("line must be a single sentence");
}
const bytes = Buffer.from(line, "utf8");
if (bytes.length > MAX_CHARS) {
  fail(`line must be at most ${MAX_CHARS} bytes, got ${bytes.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

// Create the output directory if needed; never change its permissions.
mkdirSync(outDir, { recursive: true });

// Write the file with world-readable permissions; chmod only the file
// this program created, never the directory that holds it.
writeFileSync(outFile, bytes, { mode: 0o644 });
chmodSync(outFile, 0o644);

// Read the file back and refuse to claim success unless the bytes on disk
// are exactly the bytes this program meant to write.
const onDisk = readFileSync(outFile);
if (!onDisk.equals(bytes)) {
  fail(`${outFile} does not contain the expected bytes after writing`);
}

console.log(`wrote ${outFile} (${bytes.length} bytes, no trailing newline)`);
