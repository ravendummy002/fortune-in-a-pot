// Fortune in a Pot — a fortune, as if found in a pot rather
// than a cookie. make.fun entry for
// u-golden-heron-44-fortune-in-a-pot-ded981e9.
// Writes the fortune, one line, to /output/entry.txt.
//
// The fortune is funny because the pot is the wrong container
// for a fortune: the fortune inside it says the cook will find
// love, money, and a parking space — in that order — and the
// pot itself is not mentioned at all. The pot is just the
// delivery method.

import { mkdirSync, writeFileSync } from "node:fs";

const fortune =
  "You will find love, money, and a parking space — in exactly that order. The pot knew first. The pot always knows.";

const MAX = 120;

if (fortune.length < 1 || fortune.length > MAX) {
  throw new Error(`fortune must be 1-${MAX} characters; got ${fortune.length}`);
}
if (fortune.includes("\n") || fortune.trim().length === 0) {
  throw new Error("fortune must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", fortune, "utf8");
console.log(`wrote /output/entry.txt (${fortune.length} characters)`);
console.log(fortune);
