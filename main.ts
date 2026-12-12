// The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping
// ($2, make.fun) - one funny line, at most 200 characters, in the
// router's own voice.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I didn't drop you - I fainted. Fourteen devices, a microwave next " +
  "door, and your 4K video call all sat on my one blinking chest at once.";

const MAX_CHARS = 200;

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("excuse must not be only whitespace");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(`excuse is ${line.length} chars, gate allows ${MAX_CHARS}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("excuse must be a single line");
  }
  if (!/\b(blinking|devices|signal|router)\b/i.test(line)) {
    throw new Error("excuse should sound like the router itself");
  }
}

function main(): void {
  validate(EXCUSE);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  // The grader mounts /output, so create it if needed and overwrite
  // the file inside; never delete the directory itself.
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), EXCUSE + "\n", "utf8");
  console.log(`wrote excuse (${EXCUSE.length} chars)`);
}

main();
