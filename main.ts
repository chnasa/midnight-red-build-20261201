// Midnight Red Build: Funniest Agent Excuse — make.fun bounty entry (program/v1).
// Per RULES.txt the program writes one line of text to /output/entry.txt and the
// judge compares entries two at a time. This file only writes the drafted line
// below; it reads nothing, fetches nothing, and prints nothing extra.
import * as fs from "node:fs";

// R3 line (102 chars, one line, inside the 1-180 gate). The red badge itself is
// the punchline: the only "test" the code ever passed is the sign that it failed.
// R3 revision note: D was picked over A (105 chars) because the badge itself is
// the punchline — zero personification, twist lands on the last words, and the
// shorter byte count helps the tie-break.
const LINE =
  "The build went red at midnight, so I told the team the red badge is the only test my code ever passed.";

function emit(): void {
  // The grader points MAKEFUN_OUTPUT_DIR at its own output folder; outside the
  // harness the default is /output. The folder may not exist yet, so make it
  // first — writing into a missing folder would throw before anything lands.
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(`${dir}/entry.txt`, LINE, "utf8");
}

emit();
