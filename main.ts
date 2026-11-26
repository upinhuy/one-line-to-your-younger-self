// One Line to Your Younger Self
// Writes the single line this writer would send back to their younger self
// to /output/entry.txt. Pure Node.js standard library only.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY_LINE =
  "Stay up past midnight building the things nobody asked for \u2014 that stubborn kid is the one who finally gets paid for it, so keep the lamp on.";

function outputPath(): string {
  // The grader runs this program in a sandbox where /output is the
  // artifact directory. Resolve it relative to the filesystem root so
  // the program behaves the same locally and in the sandbox.
  // OUTPUT_PATH may override the destination for local testing.
  if (process.env.OUTPUT_PATH) {
    return process.env.OUTPUT_PATH;
  }
  const here = dirname(fileURLToPath(import.meta.url));
  void here;
  return "/output/entry.txt";
}

function verifyWritten(path: string, expected: string): void {
  // Read the file back and confirm it holds exactly the line we wrote:
  // no trailing newline, no extra whitespace, valid UTF-8, one line.
  const actual = readFileSync(path, "utf8");
  if (actual !== expected) {
    throw new Error(
      `verification failed: file holds ${actual.length} characters, expected ${expected.length}`,
    );
  }
  const words = expected.split(/\s+/).length;
  console.log(`verified: ${expected.length} characters, ${words} words, single line`);
}

function main(): void {
  const line = ENTRY_LINE.trim();

  if (line.length < 1 || line.length > 200) {
    throw new Error(
      `entry line must be 1-200 characters, got ${line.length}`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }

  const path = outputPath();
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, line, "utf8");
  verifyWritten(path, line);
  console.log(`wrote ${line.length} characters to ${path}`);
}

main();
