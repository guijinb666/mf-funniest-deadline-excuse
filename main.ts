import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "My laptop died, my backup died, and my backup's backup filed for emotional support.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
