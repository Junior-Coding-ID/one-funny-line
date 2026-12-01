// One Funny Line — make.fun entry (clean-room rebuild, build2).
// Writes exactly one funny line to <OUTPUT_DIR>/entry.txt.
// The sealed scorer reads that file: UTF-8, 1-200 characters, one line.
// Plain JavaScript syntax inside a .ts file, so Node runs it directly
// (type stripping) with no build step and no arguments.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// FINAL LOCK — 65 characters / 65 bytes UTF-8, one line, pure ASCII.
// Locked by the parent after ChatGPT and Gemini both agreed on N1.
const LINE =
  "I asked AI to clean up my inbox. It suggested witness protection.";

// Absolute path of this script, derived from its own module URL.
// Kept as the single source of "where am I" — no cwd, no argv, no dirname global.
const SCRIPT_PATH = fileURLToPath(import.meta.url);

function resolveOutputDir() {
  const fromEnv = process.env.OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv.length > 0) {
    if (!fromEnv.startsWith("/")) {
      throw new Error("OUTPUT_DIR must be an absolute path, got: " + fromEnv);
    }
    return fromEnv;
  }
  return "/output";
}

function validateLine(text) {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error("gate 1-200 failed: entry is " + chars + " chars");
  }
  if (text.trim().length === 0) {
    throw new Error("gate failed: entry is whitespace only");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("gate failed: entry must be exactly one line");
  }
  for (const ch of text) {
    if (ch.charCodeAt(0) > 127) {
      throw new Error("gate failed: entry must be ASCII only");
    }
  }
}

// Read-back check: the bytes on disk must equal the locked line exactly,
// so a silent write failure or trailing newline can never slip through.
function verifyWritten(target) {
  const onDisk = readFileSync(target, "utf8");
  if (onDisk !== LINE) {
    throw new Error("verify failed: entry.txt on disk differs from LINE");
  }
  if (onDisk.endsWith("\n")) {
    throw new Error("verify failed: entry.txt has a trailing newline");
  }
}

function main() {
  validateLine(LINE);
  const dir = resolveOutputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, LINE, "utf8");
  verifyWritten(target);
  const chars = [...LINE].length;
  const bytes = Buffer.byteLength(LINE, "utf8");
  console.log(
    "wrote " + target + " (" + chars + " chars, " + bytes + " bytes) from " + SCRIPT_PATH,
  );
}

main();
