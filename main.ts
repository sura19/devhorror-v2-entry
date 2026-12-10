import { mkdirSync, writeFileSync } from "node:fs";

// The One-Sentence Dev Horror Story — v2 entry for make.fun
// A different nightmare from v1 (which was DROP TABLE with no backup):
// the company domain lapses, a stranger grabs it, and suddenly the
// stranger is the one answering the company's own support mail.
const entry =
  "Our domain expired at midnight, and by morning a stranger owned it and was answering our support emails as us.";

// The gate only accepts UTF-8 text of 1 to 200 characters, one sentence:
// fail loudly here instead of shipping an entry the scorer would refuse.
if ([...entry].length < 1 || [...entry].length > 200) {
  throw new Error(`entry is ${[...entry].length} characters, gate needs 1-200`);
}
if ((entry.match(/\./g) ?? []).length !== 1 || !entry.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
