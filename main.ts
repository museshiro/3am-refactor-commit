// The 3 A.M. Refactor Commit Message, in One Line.
// Writes the winning one-line commit message to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "refactor: removed all error handling — the codebase was carrying too much negativity, and frankly it runs lighter without the constant worrying";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
  console.log("Wrote one-line commit message to /output/entry.txt");
} catch (error) {
  console.error(error);
  process.exit(1);
}
