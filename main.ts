// One-Shot TypeScript Prompt Formula — entry generator.
// Writes the reusable prompt formula to /output/entry.txt.
import { promises as fsp } from "node:fs";
import { dirname } from "node:path";

const OUT_PATH = "/output/entry.txt";

interface FormulaConfig {
  title: string;
  body: string;
  maxChars: number;
}

const FORMULA_CONFIG: FormulaConfig = {
  title: "One-Shot TypeScript Prompt Formula",
  maxChars: 1000,
  body: [
    "You are a senior TypeScript engineer. Build [APP NAME] — [FEATURES] — on [STACK]. Follow these rules exactly, no exceptions:",
    "",
    "1. Strict types everywhere: no `any`, no `as` casts, no @ts-ignore, no unknown abuse. Every function has typed inputs and outputs; every data shape is an explicit interface.",
    "2. Handle every failure path: validate all inputs at the boundary, return Result types instead of throwing, never swallow an error or leave a promise unhandled.",
    "3. Tests first: a test for every feature and edge case. Nothing ships with a failing or missing test.",
    "4. Gates before done: `npm run build` clean, `npm run lint` zero warnings, all tests green.",
    "5. Self-verify: re-read the full diff, run the app end to end, then show the test output, build log and lint result as proof. If any gate fails, fix it and re-run all gates.",
    "",
    "Swap [APP NAME], [FEATURES] and [STACK] per project; the rules stay fixed.",
  ].join("\n"),
};

function validate(cfg: FormulaConfig): string {
  const text = cfg.body;
  if (typeof text !== "string" || text.trim().length === 0) {
    throw new Error("formula text must not be empty or whitespace-only");
  }
  const charCount = [...text].length;
  if (charCount < 1 || charCount > cfg.maxChars) {
    throw new Error(
      `formula text must be 1-${cfg.maxChars} chars, got ${charCount}`,
    );
  }
  // Round-trip through UTF-8 to prove the text is valid UTF-8.
  const encoded = new TextEncoder().encode(text);
  const decoded = new TextDecoder("utf-8", { fatal: true }).decode(encoded);
  if (decoded !== text) {
    throw new Error("formula text failed UTF-8 round-trip validation");
  }
  return text;
}

async function emitEntry(): Promise<void> {
  const text = validate(FORMULA_CONFIG);
  await fsp.mkdir(dirname(OUT_PATH), { recursive: true });
  await fsp.writeFile(OUT_PATH, text, "utf8");
  console.log(
    `${FORMULA_CONFIG.title}: wrote ${[...text].length} chars to ${OUT_PATH}`,
  );
}

// Gate first, disk second: never write an entry the judge cannot accept.
await emitEntry();
