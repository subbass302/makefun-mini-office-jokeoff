import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Our office printer only jams when the boss is watching, so we promoted it to management — now it breaks down exclusively in meetings.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
