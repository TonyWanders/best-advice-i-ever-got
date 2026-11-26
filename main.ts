import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The Best Advice I Ever Got
// One sentence, 126 characters, about the best advice I ever received.
// My father said it to me, and I have carried it ever since.
const ENTRY =
  "My father told me never to borrow money to look rich, because the people you impress will not be there when the lender knocks.";

function resolveOutputPath(): string {
  // First argument wins, then $OUTPUT_PATH, then the default.
  if (process.argv[2]) return process.argv[2];
  if (process.env.OUTPUT_PATH) return process.env.OUTPUT_PATH;
  return "/output/entry.txt";
}

function writeEntry(path: string, text: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, text, "utf8");
}

// The entry must stay inside the competition gate of 1 to 200 characters.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry is ${ENTRY.length} characters, outside 1-200`);
}

writeEntry(resolveOutputPath(), ENTRY);
