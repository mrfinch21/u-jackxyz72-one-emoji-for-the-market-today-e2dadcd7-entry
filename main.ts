import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One Emoji for the Market Today — 6 Dec 2026.
// Bitcoin sits near $43,218 after losing about 29% in a week, with roughly
// $3.6B of liquidations behind it. Nothing crashed in one clean drop; the
// whole market is slowly coming apart at the edges, like wax in the sun.
// That is exactly what the Melting Face does: still smiling, losing shape.
const MARKET_TODAY = "🫠";

// The brief is strict: one line, exactly one emoji, nothing else.
// No words, no caption, no trailing newline — the file IS the emoji.
// The cap lives in a named constant so a future brief change edits
// one line instead of hunting a magic number through the checks.
const EXPECTED_GLYPHS = 1;
const glyphs = Array.from(MARKET_TODAY);
if (glyphs.length !== EXPECTED_GLYPHS) {
  throw new Error(`expected a single emoji, found ${glyphs.length} glyphs`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", MARKET_TODAY, "utf8");

// Read it back: the file must round-trip byte-identically to the pick.
// A stray newline or a second glyph here would hand the judge words
// it was never supposed to see, so fail loudly instead of shipping it.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== MARKET_TODAY) {
  throw new Error("entry.txt does not round-trip to the picked emoji");
}
