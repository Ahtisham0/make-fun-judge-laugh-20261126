// Make the AI Judge Laugh — one line about office life.
// The program writes a single joke to /output/entry.txt.
// Gate: UTF-8 text, 1-200 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const JOKE =
  "We held a meeting about having too many meetings. It ran over, so we scheduled another one.";

const OUT = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

if (JOKE.length < 1 || JOKE.length > 200) {
  throw new Error(`joke is ${JOKE.length} chars, must be 1-200`);
}
if (!JOKE.trim()) throw new Error("joke is only whitespace");

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, JOKE, "utf8");
console.log(`wrote ${JOKE.length} chars to ${OUT}`);
