// The router explains itself. One line, in the Wi-Fi's own
// voice, pleading not guilty to dropping the connection: it
// did not quit, it collapsed under the household.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Denial first, then the pile-up of culprits, then the blinking
// light as the physical punchline.
const ENTRY =
  "I didn't drop you - I fainted. Fourteen devices, a microwave next door, and your 4K video call all sat on my one blinking chest at once.";

// Gate for this Mini: a single line of 1 to 200 characters.
const GATE = { minChars: 1, maxChars: 200 } as const;

function checkEntry(text: string): void {
  // Blank text has length but no excuse in it; reject it first.
  if (text.trim().length === 0) {
    throw new Error("entry is blank");
  }
  if (text.length < GATE.minChars || text.length > GATE.maxChars) {
    throw new Error(
      `entry length ${text.length} outside ${GATE.minChars}-${GATE.maxChars}`,
    );
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must stay on one line");
  }
  // No leading or trailing padding: the file holds the excuse
  // itself, trimmed clean at both ends.
  if (text !== text.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  // The speaker has to be the router, so demand at least one
  // detail only the hardware would mention about itself.
  if (!/\b(blinking|devices|microwave|signal)\b/i.test(text)) {
    throw new Error("entry should sound like the router talking");
  }
}

function emit(): void {
  checkEntry(ENTRY);

  // OUTPUT_DIR redirects local runs; without it the grader's
  // mounted /output folder is the destination.
  const targetDir = process.env.OUTPUT_DIR ?? "/output";

  // Create the folder when missing and overwrite entry.txt in
  // place. Never remove the folder itself — it is a mount point
  // during grading and deleting it would fail the run.
  mkdirSync(targetDir, { recursive: true });
  writeFileSync(join(targetDir, "entry.txt"), `${ENTRY}\n`, "utf8");

  console.log(`entry.txt written: ${ENTRY.length} chars`);
}

emit();
