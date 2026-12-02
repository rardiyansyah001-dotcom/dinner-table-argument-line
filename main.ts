// The Dinner Table Argument Line — v2 entry for make.fun bounty
// u-hamsyh-the-dinner-table-argument-line-7ea9b9b1
// This program writes one argument-starting dinner-table line to
// $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt by default).
// The output is byte-identical on every run and has no trailing newline.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line. Judged on a real unpopular food opinion, wit, originality,
// relatability and brevity. R1's salt line ranked 437/2289, so v2 goes
// bolder: the bread being the best thing on the table indicts the meal.
// One sentence, 93 characters, 20 words — short enough to land out loud.
const ENTRY =
  "The best thing on this table is the bread, and that is an indictment of everything else here.";

const LIMIT = 180;

function die(reason: string): never {
  console.error(`dinner-table: ${reason}`);
  process.exit(1);
}

function checkLine(text: string): Buffer {
  if (text.length < 1 || text.length > LIMIT) {
    die(`entry must be 1..${LIMIT} chars, got ${text.length}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    die("entry must be a single line");
  }
  const body = text.endsWith(".") ? text.slice(0, -1) : text;
  if (/[.!?]/.test(body)) {
    die("entry must be a single sentence");
  }
  const data = Buffer.from(text, "utf8");
  if (data.length > LIMIT) {
    die(`entry must fit in ${LIMIT} bytes, got ${data.length}`);
  }
  return data;
}

const data = checkLine(ENTRY);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(dir, "entry.txt");

// Make the directory when missing; its own permissions are never touched.
mkdirSync(dir, { recursive: true });

// Only the file this program creates gets its mode set — never the directory.
writeFileSync(target, data, { mode: 0o644 });
chmodSync(target, 0o644);

// Refuse to report success unless the bytes on disk match exactly.
if (!readFileSync(target).equals(data)) {
  die(`${target} differs from the entry after writing`);
}

console.log(`dinner-table: wrote ${target} (${data.length} bytes, no trailing newline)`);
