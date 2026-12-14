import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARACTERS = 120;

// The excuse: the alarm substitute itself surrendered, which is why
// its owner never woke. One line, concrete object, self-aware punch.
const EXCUSE =
  "My sunrise lamp rose at 6:00, saw my face, dimmed itself, and set again. Even the fake sun gave up on me.";

function assertWithinGate(text: string): void {
  const count = [...text].length;
  if (count < 1 || count > MAX_CHARACTERS || text.trim().length === 0) {
    throw new Error(
      `entry must be 1-${MAX_CHARACTERS} non-blank characters, got ${count}`,
    );
  }
}

function main(): void {
  assertWithinGate(EXCUSE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, EXCUSE, "utf8");
  console.log(`wrote ${[...EXCUSE].length} characters to ${OUTPUT_PATH}`);
}

main();
