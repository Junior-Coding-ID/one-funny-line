// One Funny Line — make.fun entry.
// A single self-contained funny line, written to /output/entry.txt.
// The sealed scorer reads that file: UTF-8, 1 to 200 characters, one line,
// not whitespace only. Plain JavaScript syntax in a .ts wrapper (Node 22+),
// so no build step is needed and the program runs with no arguments.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// FINAL LOCK N1 — 65 characters, 65 bytes UTF-8, one line, pure ASCII.
// Locked by the parent after two independent AI analyses agreed:
// ChatGPT (GPT-6.2, High) locked N1 after a 3-round blind duel
// (N1 5-0 in the decider round, 10/10 directed duels), and Gemini
// cross-checked and AGREED (N1 #1 of 12, 21-1). The coordinator lock F-D
// (meal-prep raccoon, 93 chars) was rejected by both: its frame already
// repeats on make.fun (entry #29/907 @gemuwashi, same sink-raccoon shape),
// so its Freshness collapses under criterion 3.
const LINE =
  "I asked AI to clean up my inbox. It suggested witness protection.";

function outputDir() {
  const env = process.env.OUTPUT_DIR;
  if (env !== undefined && env.length > 0) {
    return env;
  }
  return "/output";
}

function checkGate(text) {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error("gate failed: entry is " + chars + " chars, need 1-200");
  }
  if (text.trim().length === 0) {
    throw new Error("gate failed: entry is whitespace only");
  }
  if (text.indexOf("\n") !== -1 || text.indexOf("\r") !== -1) {
    throw new Error("gate failed: entry must be exactly one line");
  }
  for (const ch of text) {
    if (ch.charCodeAt(0) > 127) {
      throw new Error("gate failed: entry must be ASCII");
    }
  }
}

function main() {
  checkGate(LINE);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, LINE, "utf8");
  const chars = [...LINE].length;
  const bytes = Buffer.byteLength(LINE, "utf8");
  console.log("wrote " + target + " (" + chars + " chars, " + bytes + " bytes)");
}

main();
