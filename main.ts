import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const MIN_CHARS = 1;
const MAX_CHARS = 240;

const direction = "falls";
const catalyst =
  "the November CPI print at 8:30 ET on Dec 10 will read hot, killing hopes of a dovish 2027 Fed path";
const invalidation = "$1,518.35";

function validateCall(text: string): string {
  const chars = [...text].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`call length ${chars} outside ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (!text.includes(invalidation)) {
    throw new Error("invalidation level missing");
  }
  return text;
}

function assembleCall(): string {
  const first = `ETH ${direction} tomorrow: ${catalyst}.`;
  const second = `ETH trading above ${invalidation} proves this call wrong.`;
  return validateCall(`${first} ${second}`);
}

function writeEntry(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, assembleCall() + "\n", "utf8");
  chmodSync(target, 0o644);
}

writeEntry();
