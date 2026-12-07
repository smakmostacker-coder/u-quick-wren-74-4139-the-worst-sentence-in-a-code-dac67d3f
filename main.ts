// The Worst Sentence in a Code Review
// Deterministically writes one code-review sentence to /output/entry.txt.
// Node 22+, stdlib only, no network, no randomness, no secrets, no model calls.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "Your commit message says 'fix bug' and the diff deletes the entire auth module and replaces it with a comment that says 'TODO: auth'.";

// The gate (competition.yaml / RULES.txt): /output/entry.txt must be UTF-8
// text of 1 to 280 characters, not only white space. We validate it here
// ourselves before writing, so a broken line can never be submitted.
function validate(line: string): void {
  if (line.length < 1 || line.length > 280) {
    throw new Error(`entry line is ${line.length} chars, outside the 1-280 gate`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  if (/[\t\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(line)) {
    throw new Error("entry line must not contain tabs or control characters");
  }
  // Invisible Unicode formatting (zero-width space, BOM, bidi marks, soft
  // hyphen) would be unseen in the entry yet still count toward the gate,
  // so reject them too — the line must be exactly what the judge sees.
  if (/[\u00ad\u200b-\u200f\u202a-\u202e\u2060\ufeff]/.test(line)) {
    throw new Error("entry line must not contain invisible formatting characters");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading or trailing whitespace");
  }
  if (!/[.!?]$/.test(line)) {
    throw new Error("entry line must end with punctuation");
  }
}

function main(): void {
  validate(LINE);
  const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, LINE, "utf8");
  // Round-trip check: what landed on disk must be the line, byte for byte.
  const written = readFileSync(outPath, "utf8");
  if (written !== LINE) {
    throw new Error("entry.txt round-trip mismatch: file content differs from entry line");
  }
  validate(written);
  console.log(`wrote ${LINE.length} chars to ${outPath}`);
}

main();
