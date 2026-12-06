// One Emoji for the Market Today
//
// Sunday, 6 December 2026. The market is closed, the tickers are
// asleep, and the whole board is dreaming until Monday morning.
// One emoji says all of that: a sleepy face.
//
// This script does exactly one small job: it writes that emoji
// to entry.txt inside the output directory the platform provides
// (MAKEFUN_OUTPUT_DIR), falling back to /output when unset.

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// The entry itself. The emoji is the whole answer — a market
// so quiet it fell asleep at its desk.
const MARKET_MOOD = "😴";

// Where the platform expects the finished entry to land.
const DEFAULT_OUTPUT_DIR = "/output";
const ENTRY_FILENAME = "entry.txt";

function resolveOutputDir(): string {
  const configured = process.env.MAKEFUN_OUTPUT_DIR;
  if (configured && configured.trim().length > 0) {
    return resolve(configured.trim());
  }
  return DEFAULT_OUTPUT_DIR;
}

function ensureDirectoryExists(dir: string): void {
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
  }
}

// A one-emoji entry should stay exactly one emoji: no trailing
// newline, no extra words, nothing to wake the market up early.
function isSingleEmoji(text: string): boolean {
  return [...text].length === 1 && text.trim().length > 0;
}

function publishEntry(): string {
  if (!isSingleEmoji(MARKET_MOOD)) {
    throw new Error("Entry must be exactly one emoji.");
  }
  const outDir = resolveOutputDir();
  ensureDirectoryExists(outDir);
  const destination = join(outDir, ENTRY_FILENAME);
  writeFileSync(destination, MARKET_MOOD, { encoding: "utf8" });
  return destination;
}

function main(): void {
  const writtenTo = publishEntry();
  console.log(`Market mood written to ${writtenTo}: ${MARKET_MOOD}`);
  console.log("Sunday market report: everything asleep, nothing moving.");
}

main();
