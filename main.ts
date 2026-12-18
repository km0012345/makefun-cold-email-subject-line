// Entrypoint: emit one reusable cold-email subject-line formula plus
// one filled example to /output/entry.txt.
//
// Why this shape works on a busy stranger: it opens with their name
// and a concrete trigger at their company, so it reads as researched,
// not blasted. Then a named peer and a measured result in a stated
// timeframe give the payoff in numbers, and it closes by offering
// the breakdown — a concrete asset, not a pitch or a meeting ask.
// Six obvious slots — name,
// trigger, company, peer, result, time — so an outreach team can
// refill it for any recipient or offer without rewriting the line.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Formula: [Name], noticed [trigger] at [Company] — [peer] " +
  "[result] in [time]; want the breakdown? Example: Maya, noticed " +
  "12 SDR openings at Acme — Northwind cut ramp time 31% in 6 " +
  "weeks; want the breakdown?";

// Collapse any stray whitespace so the output is exactly one line
// with a single trailing newline on every run.
const line = entry.split(/\s+/).join(" ").trim();
const words = line.split(" ").length;
if (line.length < 1 || line.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${line.length}`);
}
if (words >= 40) {
  throw new Error(`entry must be under 40 words, got ${words}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${line}\n`);
console.log(`${line}\n${line.length} characters, ${words} words`);
