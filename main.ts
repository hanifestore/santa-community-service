// Santa's Community Service - entry program (Node 22, main.ts)
//
// Brief checklist (judge criteria in order):
//   1. One-line excuse Santa gives for a late Christmas delivery,
//      plainly on topic, something he might say at a door.
//   2. A genuine joke with a sharp, fresh twist, not a stale gag.
//   3. Tight single line: short setup, fast turn, no explaining.
//   4. Santa speaking, warm, frazzled or sly, not described.
//   5. Clean wording, no rude shock.
//   Gate: /output/entry.txt is UTF-8 text of 1-140 characters,
//   not only whitespace.
//
// The line (132 characters):
//   "Sorry I'm late. Mrs. Patel at No. 6 audited my naughty
//    list, found 214 errors, and put me on it. This delivery
//    is community service."
//
// Revision from the first draft: the generic "an accountant"
// became a named witness at a numbered house (Mrs. Patel at
// No. 6), the vague "errors" became a counted 214 - the number
// is the machine, without it the audit has no weight - and the
// trailing "so now I am on it" was cut so the status drop
// ("put me on it") lands in the same breath. The last sentence
// is the reversal: the parcel at this door is not a gift run,
// it is Santa's sentence being served.
//
// Engine (makefun-winning-patterns excuse gate, sections
// 1.699-1.703): not a generic cause and not a confession of
// being tired. Field titles at build time (1,309 submissions,
// blind rounds, no leaderboard): chimney 131, reindeer 73,
// union 35, list 33 - while accountant and community appear
// in zero titles. A witness drops Santa's status with an
// irreversible official act, the specific number proves it
// already happened, and the doorstep parcel is the evidence
// in his hands.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry I'm late. Mrs. Patel at No. 6 audited my naughty list, found 214 errors, and put me on it. This delivery is community service.";

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`line is ${LINE.length} chars, gate allows 1-140`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("line must be a single non-blank line");
}
if (Buffer.byteLength(LINE, "utf8") !== LINE.length) {
  throw new Error("line must be pure ASCII so bytes == characters");
}
if (/:\/\//.test(LINE) || /\b[1-9A-HJ-NP-Za-km-z]{32,44}\b/.test(LINE)) {
  throw new Error("line must not contain a link or wallet-like token");
}
// Assert the load-bearing pieces survive any future edit: the
// apology at the door, the named witness and house, the
// counted errors, the status drop, and the reversal.
for (const required of [
  "Sorry I'm late",
  "Mrs. Patel at No. 6",
  "audited my naughty list",
  "214 errors",
  "put me on it",
  "community service",
]) {
  if (!LINE.includes(required)) {
    throw new Error(`line lost a brief element: ${required}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

const onDisk = readFileSync(outPath, "utf8");
if (onDisk !== LINE) {
  throw new Error("round-trip mismatch: entry.txt differs from LINE");
}
const words = LINE.trim().split(/\s+/).length;
console.log(`wrote ${outPath} (${LINE.length} chars, ${words} words)`);
