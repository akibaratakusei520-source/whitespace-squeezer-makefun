// Whitespace Squeezer: one in-place pass over the input bytes.
// A run of spaces/tabs between two characters of a line becomes one
// space; a run at a line start or end (or a blanks-only line) is
// dropped. LFs and every other byte pass through untouched, so the
// output is never longer than the input and can compact in place.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";

const name = readdirSync("/input")[0];
const buf = readFileSync("/input/" + name);
const n = buf.length;
let o = 0; // write cursor, always <= read cursor
let pending = false; // a blank run after line content, maybe one space
let content = false; // current line already holds a non-blank byte
for (let i = 0; i < n; i++) {
  const b = buf[i];
  if (b === 10) {
    pending = false;
    content = false;
    buf[o++] = b;
  } else if (b === 32 || b === 9) {
    if (content) pending = true;
  } else {
    if (pending) {
      buf[o++] = 32;
      pending = false;
    }
    content = true;
    buf[o++] = b;
  }
}
mkdirSync("/output", { recursive: true });
// "<id>.in" -> "<id>.out" without a regex pass over the name.
writeFileSync("/output/" + name.slice(0, -3) + ".out", buf.subarray(0, o));
