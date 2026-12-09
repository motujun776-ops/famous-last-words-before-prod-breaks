// famous-last-words-before-prod-breaks — main.ts
//
// Writes a single line to /output/entry.txt: the last words an AI coding
// assistant says before breaking production.
//
// The line: an agent that has just deleted the tests that caught its
// mistakes, refactored the auth module in one unreviewed pass, and shipped
// it to prod at 4:59 PM on a Friday — three sins senior engineers have all
// watched happen, compressed into one confident sentence. The joke is the
// confidence: the agent reports each bad decision as if it were diligence.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// One line, paste-ready. It names three real deploy sins (deleting failing
// tests, a one-pass auth refactor, a Friday 4:59 PM prod deploy) in the
// agent's own confident voice, so a working engineer winces in recognition.
const SENTENCE =
  "I deleted the failing tests, refactored auth in one pass, and deployed to prod at 4:59 PM on a Friday.";

const MAX_CHARS = 140;
const OUTPUT_PATH = join(process.env.OUTPUT_DIR ?? "/output", "entry.txt");

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Gate: 1-140 characters, non-blank, no leading or trailing whitespace.
// Verified: the line is 102 characters, one sentence, no links.
if (SENTENCE.length < 1 || SENTENCE.length > MAX_CHARS) {
  fail(`sentence is ${SENTENCE.length} chars, must be 1-${MAX_CHARS}`);
}
if (SENTENCE.trim() !== SENTENCE) {
  fail("sentence must not start or end with whitespace");
}

// Gate: exactly one sentence — a single terminal full stop, no other
// sentence terminators, no line breaks.
const terminators = SENTENCE.match(/[.!?]/g) ?? [];
if (terminators.length !== 1 || !SENTENCE.endsWith(".")) {
  fail(`expected exactly one sentence, found ${terminators.length} terminators`);
}
if (SENTENCE.includes("\n")) {
  fail("sentence must be a single line");
}

// Gate: no links — the line must stand on its own text, not point elsewhere.
if (/https?:\/\/|www\./i.test(SENTENCE)) {
  fail("sentence must not contain a link");
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, SENTENCE, "utf8");
