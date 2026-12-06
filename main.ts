// SPDX-License-Identifier: MIT
// Quantum One-Liner Sprint — make.fun program/v1 entry.
// Writes exactly one original quantum one-liner to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22+, no dependencies, no network, no secrets.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One fresh line, invented for this entry: a quantum computer in therapy
// over its commitment issues. Setup + turn, stops at the punchline.
const LINE =
  "My therapist says I have commitment issues: I'm a quantum computer — I live in every possible state at once, and the moment someone asks how I'm doing, I collapse into 'fine'.";

// Self-check: the gate requires UTF-8 text of 1 to 280 characters,
// not only whitespace, on a single line.
const charCount = [...LINE].length; // count code points, not UTF-16 units
if (LINE.trim().length === 0) {
  throw new Error("entry line is empty or only whitespace");
}
if (charCount > 280) {
  throw new Error(`entry line is ${charCount} characters, over the 280 limit`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file holds exactly one line, nothing else.
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${charCount} characters to ${join(outDir, "entry.txt")}`);
