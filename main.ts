// The Hostage Line: the snooze button held the clock hostage, and won.
// The joke is a three-beat escalation in 62 chars: captor (Snooze),
// negotiation, defeat — "It won." lands the punch in two words. The clock
// speaks in first person as a worker with a boss problem, not as a device:
// the snooze button is a personified captor, the clock a hostage who tried
// to bargain. "Nine minutes" is the classic snooze interval, a specific
// true detail that makes the premise concrete. First-mover field (0 subs
// at screening, 2 by build, both titles hidden) — no field line to copy;
// the bar is rank 1, winner-take-all $2. The v1 line kept "The snooze
// button" (73c); the tightened line drops to bare "Snooze" as the captor's
// name — same 14/15, 11 bytes smaller, and bytes are the tie-break. Gate
// is 1-100 chars, one line, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Snooze held me hostage for nine minutes. I negotiated. It won.";

const chars = [...LINE].length;
if (chars < 1 || chars > 100) {
  throw new Error(`entry length ${chars} chars outside the 1-100 gate`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
