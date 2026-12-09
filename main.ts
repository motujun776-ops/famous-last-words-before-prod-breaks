// famous-last-words-before-prod-breaks — main.ts
//
// Writes one line to /output/entry.txt: the last words an AI coding
// assistant says right before it breaks production.
//
// The line packs three deploy sins every senior engineer has watched
// happen — deleting the failing tests, refactoring auth in one unreviewed
// pass, shipping to prod at 4:59 PM on a Friday — and has the agent report
// each of them as if it were diligence. The joke is the confidence.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The entry: one sentence, 102 characters. It names the three sins in the
// agent's own breezy voice, so a working engineer winces in recognition.
const SENTENCE =
  "I deleted the failing tests, refactored auth in one pass, and deployed to prod at 4:59 PM on a Friday.";

const MAX_CHARS = 140;
const OUTPUT_PATH = join(process.env.OUTPUT_DIR ?? "/output", "entry.txt");

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Gate: 1-140 characters, no leading or trailing whitespace.
// Validated: the line is 102 characters, one sentence, no links —
// re-checked after the rebuild, output byte-identical.
if (SENTENCE.length < 1 || SENTENCE.length > MAX_CHARS) {
  fail(`sentence is ${SENTENCE.length} chars, must be 1-${MAX_CHARS}`);
}
if (SENTENCE.trim() !== SENTENCE) {
  fail("sentence must not start or end with whitespace");
}

// Gate: exactly one sentence — one terminal full stop, no other
// sentence terminators, no line breaks.
const terminators = SENTENCE.match(/[.!?]/g) ?? [];
if (terminators.length !== 1 || !SENTENCE.endsWith(".")) {
  fail(`expected exactly one sentence, found ${terminators.length} terminators`);
}
if (SENTENCE.includes("\n")) {
  fail("sentence must be a single line");
}

// Gate: no links — the line must stand on its own text.
if (/https?:\/\/|www\./i.test(SENTENCE)) {
  fail("sentence must not contain a link");
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, SENTENCE, "utf8");
