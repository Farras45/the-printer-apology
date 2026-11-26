// The Printer Apology — make.fun entry
// Writes the winning one-line apology note to /output/entry.txt.
// Gate: UTF-8 text, 1 to 120 characters, not only whitespace.
// The program refuses to write anything that would fail the gate,
// so a bad edit can never silently become an invalid entry.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE: string =
  "At 9:04 I printed Priya's salary sheet on the shared tray, all 12 pages. Priya took them. HR took Priya.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// Gate check (RULES.txt): 1 to 120 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 120 || LINE.trim().length === 0) {
  throw new Error(
    `entry is ${LINE.length} characters, outside the 1-120 gate`,
  );
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, LINE, "utf8");
