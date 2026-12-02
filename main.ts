// The Worst Excuse for Replying k to a Three-Paragraph Message —
// a make.fun program/v1 entry (Node 22, standard library only).
// The program writes one funny one-line excuse to /output/entry.txt.
//
// The joke: the three paragraphs are treated like terms and conditions —
// nobody reads those, everybody scrolls to the bottom and clicks agree.
// So the reply "k" is not laziness, it is the agree button: the smallest
// possible signature on a document nobody read.
//
// Gate check (mirrors the sealed scorer): the output must be UTF-8 text of
// 1 to 280 characters, not only white space, on a single line.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const LINE =
  "Your three paragraphs read like terms and conditions, so I did what everyone does with them: scrolled to the bottom and clicked agree — k.";

function validate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry is blank");
  }
  if ([...text].length < 1 || [...text].length > 280) {
    throw new Error(
      `entry is ${[...text].length} characters, gate needs 1-280`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // Tight-wording guard: no leading/trailing space, no double space.
  if (text !== text.trim() || text.includes("  ")) {
    throw new Error("entry must be tightly worded: no edge or double spaces");
  }
  // Round-trip through UTF-8: a lone surrogate or invalid sequence fails.
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    throw new Error("entry is not valid UTF-8 text");
  }
}

validate(LINE);
mkdirSync(OUTPUT_DIR, { recursive: true });
const entryPath = join(OUTPUT_DIR, "entry.txt");
writeFileSync(entryPath, LINE, "utf8");

// Read-back verification: the file on disk must hold exactly the line
// that passed validation — a second, independent gate on the written bytes.
const written = readFileSync(entryPath, "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: entry.txt does not hold the line");
}
validate(written);
