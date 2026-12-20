// The Funniest Text Your Dog Would Send You (refactored)
// slug: u-vinzsenzo-the-funniest-text-your-dog-would-send-you-e0ef6ba7
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "You've been gone 11 minutes, I've aged 7 years, the cat is in charge now, and I traded your slipper for safe passage to the couch.";
const MAX_CHARS = 160;

function validate(text: string): number {
  const chars = [...text].length;
  if (text.trim().length === 0) throw new Error("gate failed: blank entry");
  if (chars > MAX_CHARS) throw new Error(`gate failed: ${chars} chars`);
  if (text.includes("\n")) throw new Error("gate failed: not one line");
  return chars;
}

function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
}

function writeEntry(text: string): number {
  const chars = validate(text);
  const dir = resolveOutputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), text, "utf8");
  return chars;
}

console.log(`entry.txt written: ${writeEntry(ENTRY)} chars`);
