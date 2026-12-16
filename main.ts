// The bed speaks for itself: one line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const plea =
  "In my defence: you climbed in at midnight, set three alarms you never obey, " +
  "and the duvet had already signed a treaty with your legs. I merely honoured the paperwork.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", plea + "\n", "utf8");
console.log(plea);
