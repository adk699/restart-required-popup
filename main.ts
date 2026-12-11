import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Updates are ready. So was I, three hours ago, when you were idle. But where's the drama in that?";

if ([...entry].length > 199) {
  throw new Error("entry exceeds 199 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
