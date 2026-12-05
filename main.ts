// Viral AI One-Line Jokes — make.fun entry.
// Writes one original one-line joke as plain text to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "I asked an AI to write a joke about procrastination, and it said: 'Sure — right after I finish training on every deadline you've ever missed.'";

const MAX_CHARS = 280;
const OUT_PATH = "/output/entry.txt";

function validate(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${text.length}`);
  }
  if (text.includes("\n") || text.trim().length === 0) {
    throw new Error("entry must be a single non-blank line");
  }
}

// Deterministic: no timestamps, no randomness — repeated runs write
// byte-identical output, and no trailing newline is added.
validate(JOKE);
mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, JOKE, "utf8");
console.log(`Wrote ${JOKE.length} characters to ${OUT_PATH}`);
