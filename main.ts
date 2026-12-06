// Viral AI One-Line Jokes — make.fun entry, round 2.
// One original one-line joke, written as plain text to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const PUNCHLINE =
  "My AI apologized for the delay, then apologized for apologizing, then asked me to rate its apology.";

const MAX_CHARS = 280;
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";

function checkJoke(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`joke must be 1-${MAX_CHARS} chars, got ${text.length}`);
  }
  if (text.includes("\n") || text.trim().length === 0) {
    throw new Error("joke must be a single non-blank line");
  }
}

checkJoke(PUNCHLINE);
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(`${OUT_DIR}/entry.txt`, PUNCHLINE, "utf8");
console.log(`Wrote ${PUNCHLINE.length} characters to ${OUT_DIR}/entry.txt`);
// Escalation in threes — sorry, sorrier, survey — so the laugh lands on the last word.
