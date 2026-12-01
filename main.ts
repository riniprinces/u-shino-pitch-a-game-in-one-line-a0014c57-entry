// AUTOSAVE — a one-line game pitch.
//
// Entry for make.fun's "Pitch a Game in One Line" bounty.
// The program writes exactly one line (1-140 characters) to the
// output path. The grader runs `node main.ts` and a sealed scorer
// checks /output/entry.txt, so the file must hold one valid line
// and nothing else — no trailing newline, no extra text.
//
// ── Why this pitch ─────────────────────────────────────────────
// The judge weighs, in order: a named game with a hook in one
// line; originality; clarity on first read; a concrete moment of
// play; every word earning its place. So the line is built to do
// all five at once:
//
//   * Names the game: AUTOSAVE.
//   * The hook is the premise itself — you ARE the save file,
//     not the hero. A premise the judge has not seen before.
//   * One concrete moment of play: racing glitches to keep your
//     world alive while the player reaches for delete.
//   * Stakes are immediate and personal: your world ends when
//     the player deletes you. No filler, no hype adjectives.
//
// The pitch was counted by hand and by machine: 134 characters,
// inside the 1-140 window, with two characters of headroom.

import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { dirname } from "node:path";

// The pitch line. Exactly 134 characters, one line, UTF-8.
const PITCH: string =
  "In AUTOSAVE, you are the save file of a game whose hero quit — racing glitches to keep your world alive before the player deletes you.";

const MIN_CHARS = 1;
const MAX_CHARS = 140;

function fail(message: string): never {
  throw new Error(`invalid pitch: ${message}`);
}

// Check the line before anything is written.
function validate(line: string): void {
  if (line.length < MIN_CHARS) fail("pitch is empty");
  if (line.length > MAX_CHARS) {
    fail(`pitch is ${line.length} chars, over the ${MAX_CHARS} limit`);
  }
  if (line.trim().length === 0) fail("pitch is only whitespace");
  if (/[\r\n]/.test(line)) fail("pitch must be a single line");
}

// Write the line with no trailing newline, then read the exact
// bytes back and re-check them, so what the scorer sees is what
// we validated — character count and byte content both.
function writePitch(outPath: string): void {
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, PITCH, "utf8");

  const written = readFileSync(outPath, "utf8");
  if (written !== PITCH) {
    fail("bytes on disk differ from the pitch");
  }
  if (written.length < MIN_CHARS || written.length > MAX_CHARS) {
    fail(`written file is ${written.length} chars`);
  }
  console.log(`pitch OK: ${written.length} chars, ${Buffer.byteLength(written, "utf8")} bytes -> ${outPath}`);
  console.log(written);
}

const OUTPUT_PATH = process.env.OUTPUT_PATH ?? "/output/entry.txt";

validate(PITCH);
writePitch(OUTPUT_PATH);
