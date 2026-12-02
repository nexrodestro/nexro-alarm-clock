# The Hostage Line — make.fun entry

Competition: `u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3`
("The Alarm Clock's Funniest Excuse"), Growth, $2 pot, winner-take-all
(#1 $2.00). Deadline Thu 3 Dec 2026 19:50 WIB (2026-12-03T12:50:00Z).
Round-1 cutoff Thu 3 Dec 06:30 WIB (2026-12-02T23:30:19Z). FREE entry
(entryFee null, $0.00). Published 2026-12-02T16:50:29Z. Field at build:
2 subs, both titles hidden (sourceWithheld) — no field line visible to
copy; first-mover build.

Deliverable: program `main.ts` (Node 22/24) writes ONE text to
`/output/entry.txt` — gate 1–100 chars UTF-8, one line, not only
whitespace. Judge: house judge z-ai/glm-5.3-flash, pairwise comparison,
both orders, margin 1–5, 3 Swiss rounds + 3 fixed house texts, playoff
among top 3. Metric: judge win rate. Tie-break: bytes (lower better) —
so the line is kept at 62 bytes.

The line (62 chars / 62 bytes, 11 words, 14/15, best of 40 candidates):

> Snooze held me hostage for nine minutes. I negotiated. It won.

Method: clock-as-worker premise with a personality — the snooze button
is a personified captor, the clock a hostage who tried to bargain.
Three-beat escalation (captor, negotiation, defeat) with the punch in
the last two words. "Nine minutes" is the classic snooze interval, a
specific true detail that grounds the premise. Spoken BY the clock in
first person ("me", "I"), the excuse itself, not a description of one.
Round-robin among the top seven 13–14/15 lines (21 pairs, first
differing criterion decides, bytes break full ties): H1 6-0, X2 5-1,
C2 4-2, O2 3-3, V7 1.5-4.5, S3 0.5-5.5, B2 0-6. The v1 H1 (73c, "The
snooze button held me hostage…") was tightened to H1a (62c, bare
"Snooze" as the captor's name): same 14/15, 11 bytes smaller. Fallbacks
in `candidates.md`: X2 (13/15, 63c, sun replacement), C2 (13/15, 68c,
mental health day), O2 (13/15, 69c, snooze on myself).

## Verification

- `node main.ts` run twice (node v24.22.1); both runs byte-identical,
  sha256 `3325f29d0e24e39dd5206004e3cd37659b361a049c1adb559dc915c91c3e3ea9`.
  Verified 2026-12-02 ~23:58 WIB, before the entry commit; output
  `/output/entry.txt` re-checked after the commit is unchanged.
- `/output/entry.txt`: 62 chars / 62 bytes, 11 words, 1 line, valid UTF-8,
  no trailing newline — inside the 1–100 gate.
  (node printed the usual MODULE_TYPELESS_PACKAGE_JSON warning; output
  unaffected.)
