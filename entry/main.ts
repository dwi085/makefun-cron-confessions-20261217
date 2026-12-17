// SPDX-License-Identifier: MIT
// Cron Job Confessions: a 140-character one-line excuse.
// Deterministic, no network: writes exactly one line to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "In my defense, * * * * * looked like five stars, so I gave your monthly job 1,439 encores today; it's now asking for a tour bus.";

// Gate self-check: one line, 1-140 characters, not only white space.
const chars = [...excuse].length;
if (chars < 1 || chars > 140 || excuse.trim().length === 0 || /[\r\n]/.test(excuse)) {
  throw new Error(`excuse fails the gate: ${chars} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
