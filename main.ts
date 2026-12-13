// One-line Yelp review from a paladin whose player save-scums apologies.
// The joke: guaranteed forgiveness turns the paladin into a temple robber,
// and the closing line hands the sin back to the player's reload habit.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const review =
  "★★ Two stars. I'm a paladin, but he reloads every apology until " +
  "it's accepted, so I robbed my own temple at lunch and ate the " +
  "priest's sandwich. He can reload the sorry.";

// Gate guard: the sealed scorer accepts 1..199 characters of real text.
// Count code points (the two stars are one each), reject blank or
// whitespace-padded lines before anything reaches the output folder.
const chars = [...review].length;
if (chars < 1 || chars > 199) {
  throw new Error(`review is ${chars} characters, gate allows 1..199`);
}
if (review.trim() !== review || review.trim().length === 0) {
  throw new Error("review must not be blank or padded with whitespace");
}
if (review.includes("\n")) {
  throw new Error("review must stay on one line");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = `${outDir}/entry.txt`;
writeFileSync(target, review + "\n", "utf8");

// Read the file back and verify it byte-for-byte, so a truncated or
// re-encoded write fails loudly here instead of at grading time.
const written = readFileSync(target, "utf8");
if (written !== review + "\n") {
  throw new Error("read-back mismatch: entry.txt does not match the review");
}
console.log(`wrote ${chars} characters to ${target}, read-back verified`);
