// "Per My Last Coffee"
//
// A text message from an empty mug at 3 p.m., politely threatening its
// human with corporate email language unless a refill arrives. The entry
// is assembled from the mug's three beats below, checked to stay strictly
// under 159 characters on one line, and written as entry.txt.
// Node.js stdlib only, fully deterministic, no network access.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const CHARACTER_CEILING = 159; // entry must stay strictly below this

/** The mug's message, beat by beat: the timestamp, the shared predicament,
 *  and the sign-off nobody wants to receive. */
const MESSAGE_BEATS: readonly string[] = [
  "It's 3 p.m.",
  "I'm empty, you're fading, and we both know how this ends.",
  "Refill me before you start signing emails 'per my last coffee.'",
];

function assembleEntry(beats: readonly string[]): string {
  return beats.map((beat) => beat.trim()).join(" ");
}

function validateEntry(text: string, ceiling: number): void {
  if (text.length === 0) {
    throw new Error("entry is empty");
  }
  if (text.length >= ceiling) {
    throw new Error(`entry too long: ${text.length} chars (must be < ${ceiling})`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (/ {2,}/.test(text)) {
    throw new Error("entry must not contain double spaces");
  }
  // The joke only lands if the timestamp and the dreaded sign-off both
  // survive any future edit of the beats.
  for (const required of ["3 p.m.", "per my last coffee"]) {
    if (!text.includes(required)) {
      throw new Error(`entry is missing required detail: ${required}`);
    }
  }
}

const entry = assembleEntry(MESSAGE_BEATS);
validateEntry(entry, CHARACTER_CEILING);

mkdirSync(OUTPUT_DIR, { recursive: true });
const destination = join(OUTPUT_DIR, "entry.txt");
writeFileSync(destination, `${entry}\n`, "utf8");
const headroom = CHARACTER_CEILING - 1 - entry.length;
console.log(`wrote ${destination} (${entry.length} chars, ${headroom} to spare)`);
console.log(entry);
