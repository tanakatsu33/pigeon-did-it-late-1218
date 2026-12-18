import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Pigeon Did It writes a boss-ready late excuse in one tap—sincere, absurd, or traffic-related—and sends it before 9:00. Download now; arrive forgiven.";

const MAX_CHARS = 160;
const length = [...ENTRY].length;
if (length > MAX_CHARS) {
  throw new Error(`Entry is ${length} characters; limit is ${MAX_CHARS}.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY);
