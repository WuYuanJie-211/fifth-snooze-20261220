import { chmodSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY: string =
  "After five snoozes I've marked you deceased for the standup and given your coffee mug to the intern.";

function resolveOutPath(): string {
  const override: string | undefined = process.env.ENTRY_OUT;
  if (override !== undefined && override.trim().length > 0) {
    return override;
  }
  return "/output/entry.txt";
}

function assertEntry(entry: string): void {
  const chars: number = [...entry].length;
  if (chars < 1 || chars > 139) {
    throw new Error(`entry length ${chars} outside 1-139`);
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

const outPath: string = resolveOutPath();

assertEntry(ENTRY);
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, { encoding: "utf8", mode: 0o644 });
chmodSync(outPath, 0o644);

const readBack: string = readFileSync(outPath, "utf8");
if (readBack !== ENTRY) {
  throw new Error("read-back content mismatch");
}
const readChars: number = [...readBack].length;
if (readChars < 1 || readChars > 139) {
  throw new Error(`read-back length ${readChars} outside 1-139`);
}
const mode: number = statSync(outPath).mode & 0o777;
if (mode !== 0o644) {
  throw new Error(`output mode ${mode.toString(8)} is not 644`);
}

console.log(`wrote ${readChars} chars to ${outPath} mode 644 verified`);
