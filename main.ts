import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const text = readFileSync(join(dir, "entry.txt"), "utf8");

if (text.length < 1 || text.length > 1000) {
  throw new Error(`entry.txt must be 1 to 1000 characters, got ${text.length}`);
}

// Explicit length guard: refuse to print an over-limit entry.
const MAX_ENTRY_CHARS = 1000;
if (text.length > MAX_ENTRY_CHARS) {
  console.error(`Entry exceeds ${MAX_ENTRY_CHARS}-character limit: got ${text.length} characters.`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(text);
console.log(`Characters: ${text.length}`);
