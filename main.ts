import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Birthday excuse, told as a surprise that backfired.
// Three preparations build the scene; waking up on Sunday
// with the cake still in hand delivers the reframe.

const preparations = [
  "I bought your cake Friday",
  "blew up 12 balloons",
  "hid in your hall closet at 6pm Saturday, ready to jump out",
] as const;

const confession =
  "I woke up Sunday, still holding the cake — my surprise worked, just only on me.";

function assembleExcuse(): string {
  return `${preparations.join(", ")}; ${confession}`;
}

const OUTPUT_PATH = "/output/entry.txt";
const CHARACTER_CAP = 200;

function checkGate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry must not be empty");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be exactly one line");
  }
  if (line.length > CHARACTER_CAP) {
    throw new Error(`entry is ${line.length} characters, cap is ${CHARACTER_CAP}`);
  }
}

const entry = assembleExcuse();
checkGate(entry);
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, entry + "\n", "utf8");
console.log(entry);
