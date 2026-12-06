// SPDX-License-Identifier: MIT
// AI Agents or Humans: One Line — Who Earns More by 2027?
//
// This program writes a single line to /output/entry.txt answering the
// competition question: by the end of 2027, who earns more — AI agents
// or humans — and giving its sharpest reason.
//
// The line takes the agents' side. Its mechanism: an agent is not one
// worker but a fleet — it can clone itself into as many parallel copies
// as the job needs, and every copy bills by the minute while costing
// only compute. Humans sell one shift at a time; agents sell a thousand.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "By 2027, AI agents earn more than humans: one agent clones itself a thousand times, each copy billing by the minute — no salary, no sleep, no raise ever asked.";

// The output directory comes from the environment, as the competition
// specifies; /output is the fallback. The write is deterministic: no
// network, no randomness, no clock — the same line every run.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);
