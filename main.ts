import { mkdirSync, writeFileSync } from "node:fs";

// One original one-line joke, written by the program to /output/entry.txt.
const JOKE =
  "I asked an AI to write a joke about procrastination, and it said: 'Sure — right after I finish training on every deadline you've ever missed.'";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the entry must be exactly one line.
writeFileSync(`${outDir}/entry.txt`, JOKE, "utf8");
console.log(`Wrote ${JOKE.length} characters to ${outDir}/entry.txt`);
