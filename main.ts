// BTC Tomorrow: The Sharpest One-Line Call — entry program (program/v1, node22).
// Writes exactly one sentence to /output/entry.txt, deterministically.
// The sentence is an exact BTC/USD close call for tomorrow (Friday 11 Dec 2026)
// plus the single catalyst behind it, inside the 1-160 character gate.
import { mkdirSync, writeFileSync, chmodSync, readFileSync } from "node:fs";

process.umask(0o022);

// The catalyst: spot ETFs absorb $600M of fresh inflows into the weekly close,
// so shorts cover and the close prints at $92,000.
const SENTENCE =
  "Bitcoin closes Friday at $92,000 as spot ETFs absorb $600M of fresh inflows and shorts cover into the weekly close.";

// The bounty gates the line at 1-160 characters; refuse to emit an out-of-gate line.
if (SENTENCE.length < 1 || SENTENCE.length > 160) {
  throw new Error(`entry line is ${SENTENCE.length} chars, outside the 1-160 gate`);
}

mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", SENTENCE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);

// Verify what was written, so a silent short write can never pass as valid.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== SENTENCE) {
  throw new Error("entry.txt does not match the sentence");
}
