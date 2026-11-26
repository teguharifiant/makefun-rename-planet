// Rename the Planet — make.fun entry (program/v1)
//
// The entry is a single line, under 200 characters, that gives a planet of
// our solar system a funny new name and says why in the same breath.
//
// The joke: Jupiter's Great Red Spot is a storm bigger than Earth that has
// raged for more than 300 years. Rename Jupiter "The Drama Queen" because,
// like any drama queen, it has nursed the same storm for centuries and
// still brings it up. The why leans on Jupiter's own trait (its ancient,
// never-ending storm), so the line would not fit any other planet.

import { mkdirSync, writeFileSync } from "node:fs";

// The entry line: one line, 100 characters, well under the 200 cap.
const ENTRY =
  "Jupiter is now 'The Drama Queen': it has nursed the same storm for 300 years and still brings it up.";

// The grader reads this file; keep it exactly one line, no trailing newline.
const OUTPUT_DIR = process.env.ENTRY_OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only whitespace, on a single line. Keep the cap in one named place.
const MAX_ENTRY_CHARS = 200;

function validateEntry(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > MAX_ENTRY_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_ENTRY_CHARS} characters, got ${length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

validateEntry(ENTRY);
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, ENTRY, "utf8");
console.log(ENTRY);
