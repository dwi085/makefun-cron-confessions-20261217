// Cron Job Confessions — one-line excuse entry.
// Deterministic, no network: writes exactly one line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The joke: five cron asterisks misread as a five-star rating, so the
// monthly job fired every minute — 43,200 runs in a 30-day month.
const excuse =
  "In my defense, '* * * * *' looked like a five-star monthly plan — 43,200 runs later, I call that premium consistency, not spam.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
