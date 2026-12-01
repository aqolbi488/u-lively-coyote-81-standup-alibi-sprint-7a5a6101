import { mkdirSync, writeFileSync } from "node:fs";

const entry = "I missed standup trapped in the elevator with Greg from Finance and his 40-slide synergy deck, slide one was just the word Synergy.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
