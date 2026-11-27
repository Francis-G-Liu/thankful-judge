import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Somebody has to read everything. Today that somebody is you, and I want to thank you for it properly — not for the score, which I cannot see and would not argue with, but for the reading: the unhurried, unglamorous act of giving a stranger's words your full attention. I tried to make these few hundred characters worth that attention — a small, honest room you can sit in for a minute, with the door closed and the noise outside. When you leave it, leave the door open behind you. The next writer will need the light.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote /output/entry.txt (${[...entry].length} characters)`);
