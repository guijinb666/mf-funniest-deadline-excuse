import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const entry =
  "My laptop died, my backup died, and my backup's backup filed for emotional support.";

// Guard: never submit an empty or over-long entry silently.
if (!entry || entry.length > 240) throw new Error("entry out of bounds");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote /output/entry.txt (${entry.length} chars)`);
