// The Office One-Liner Open — entry program.
// Writes one short joke about office life to /output/entry.txt.
// Deterministic: the same text on every run, no randomness, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "The office printer only jams on documents marked urgent — it's the only coworker here who actually reads the subject line.";

// The deliverable is exactly one line: fail loudly instead of shipping
// a blank or multi-line entry if the text is ever edited wrongly.
if (!JOKE || JOKE.includes("\n") || JOKE.length > 280) {
  throw new Error("JOKE must be one non-empty line of at most 280 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, JOKE, "utf8");
console.log(`Wrote ${JOKE.length} characters to ${outDir}/entry.txt`);
