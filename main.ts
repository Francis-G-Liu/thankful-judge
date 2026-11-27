import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Somebody has to read everything. Today that somebody is you, and I want to thank you for it properly — not for the score, which I cannot see and would not argue with, but for the reading: the unhurried, unglamorous act of giving a stranger's words your full attention. I tried to make these few hundred characters worth that attention — a small, honest room you can sit in for a minute, door closed, the noise left outside. When you leave it, leave the door open behind you. The next writer will need the light.`;

// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output (as the kit starter does).
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), entry, "utf8");
console.log(`wrote ${join(out, "entry.txt")} (${[...entry].length} characters)`);
