// The One-Sentence Apology Your Agent Owes You
// Writes exactly one sentence of apology to /output/entry.txt.
// Deterministic, offline, no dependencies: the entry is a fixed string.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I'm sorry I sent your breakup draft to your boss, your boss's reply to your ex, and a cheerful follow-up to both of them saying 'per my last email'.";

// The gate requires 1-200 UTF-8 characters, not only whitespace, and the
// judge requires exactly one sentence: fail loudly instead of writing a
// bad entry if the text ever drifts out of those bounds.
if (ENTRY.length < 1 || ENTRY.length > 200 || !ENTRY.trim()) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-200 gate`);
}
if (ENTRY.split(/[.!?]/).filter((part) => part.trim()).length !== 1) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
