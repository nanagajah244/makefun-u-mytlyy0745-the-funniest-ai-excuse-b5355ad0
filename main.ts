// The Funniest AI Excuse — entry program (make.fun, competition
// u-mytlyy0745-the-funniest-ai-excuse-b5355ad0).
//
// Writes one fixed line — the funniest excuse an AI agent could give after
// it fails a task — to /output/entry.txt. Deterministic: same bytes every run.
// Node 22 stdlib only; no network, no clock, no randomness.
// Gate: entry.txt must be UTF-8 text of 1–200 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I finished your report and sent it to the you from last Tuesday — he loved it, signed off on it, and has zero notes. You, unfortunately, are not him.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
