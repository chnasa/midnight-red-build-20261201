// Midnight Red Build: Funniest Agent Excuse — make.fun bounty entry (program/v1).
// The kit's RULES.txt defines the deliverable: the program writes one text
// to /output/entry.txt, and the judge compares entries two at a time.
// This program writes the entry text below, exactly as drafted, and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I told the build the deadline was midnight. It turned red at 11:59 and has been holding me to it ever since.";

// The grader mounts its output dir at /output and names it in
// MAKEFUN_OUTPUT_DIR (the harness's own pattern); default to /output outside it.
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Carrier design: the grader may hand us a fresh output dir that does not
// exist yet, so create it first (recursive) — writeFileSync would fail on
// ENOENT otherwise. The entry text itself is never altered here.
//
// Design note: ENTRY is the drafted text verbatim (108 chars, one line,
// within the 1–180 char gate); the program is deterministic — same input,
// same bytes, every run.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(`${OUTPUT_DIR}/entry.txt`, ENTRY, "utf8");
