import { writeFileSync, mkdirSync } from "node:fs";

// One line: the commit message after a "small refactor" that touched 214 files.
const line =
  "small refactor: renamed isReady to isReadyForRealThisTime across 214 files; nothing else changed, everything is different now";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
