// The Painfully Honest Out-of-Office — make.fun program/v1 entry.
//
// Writes exactly one single-sentence out-of-office auto-reply to
// /output/entry.txt. The line is honest about the sender's drained
// enthusiasm and dreaded inbox, yet warm and polite enough that a
// manager reading it would let it stand. Deterministic, stdlib only.
// Verified locally: the reply is 169 characters, one sentence, and the
// program writes it byte-for-byte to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const REPLY =
  "I'm out of the office this week, recharging the enthusiasm I ran out of somewhere around March, and I'll reply once I'm back, rested and only slightly dreading my inbox.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REPLY, "utf8");
console.log(`Wrote ${REPLY.length} characters to /output/entry.txt`);
