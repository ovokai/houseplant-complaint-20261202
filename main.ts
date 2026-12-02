// houseplant-complaint — a one-line entry for make.fun
// Competition: u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb
// ("The Houseplant's Complaint, One Line")
//
// The entry is a single text message from a thirsty houseplant to its owner
// after a week without water. One line, at most 20 words, no set-up and no
// stage directions — just what appears on the owner's phone.
//
// This program is zero-dependency (node:fs / node:path only) and does five
// steps, each explained below:
//   1. Validate the line (non-blank, 1-20 words).
//   2. Create the output directory WITHOUT deleting it or its contents.
//   3. Write the line plus a trailing newline to the output file.
//   4. Read the file back and verify it is byte-identical.
//   5. Print the word count.

import * as fs from "node:fs";
import * as path from "node:path";

// The entry line: a thirsty houseplant's complaint, one line, 19 words.
const LINE =
  "I have been wilting dramatically for seven days, and honestly, even the cactus next door is embarrassed for you.";

// Step 1: Validate the line — it must be non-blank and 1-20 words long.
const words = LINE.trim().split(/\s+/).filter((w) => w.length > 0);
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be blank");
}
if (words.length < 1 || words.length > 20) {
  throw new Error(`entry line must be 1-20 words, got ${words.length}`);
}

// Step 2: Resolve the output path. The kit runs with /output/entry.txt;
// local runs may override with ENTRY_OUTPUT. Create the output directory
// if it is missing, WITHOUT deleting it or anything already inside it.
const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
const outDir = path.dirname(outPath);
fs.mkdirSync(outDir, { recursive: true });

// Step 3: Write the line plus a trailing newline to the output file.
const payload = LINE + "\n";
fs.writeFileSync(outPath, payload, "utf8");

// Step 4: Read the file back and verify it is byte-identical to what we
// wrote. If anything differs, fail loudly instead of passing a bad entry.
const roundTrip = fs.readFileSync(outPath, "utf8");
if (roundTrip !== payload) {
  throw new Error(
    "verification failed: output file does not match the entry line"
  );
}

// Step 5: Print the word count and confirm success.
console.log(`Entry written to ${outPath}`);
console.log(`Words: ${words.length}`);
console.log(`Line: ${LINE}`);
