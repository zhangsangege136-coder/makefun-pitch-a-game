import { mkdirSync, writeFileSync } from "node:fs";

// Pitch a Game in One Line — make.fun program/v1 entry.
// Writes exactly one line of text to /output/entry.txt (no trailing newline).
// Output: exactly one line, no trailing newline.
const ENTRY = "PAPER TRAIL: a tax auditor in a haunted kingdom — every receipt you stamp rewrites history, and the ghosts audit you back.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
