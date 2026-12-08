// fix-coding-agents-bot3 — make.fun entry
// One Sentence That Fixes Coding Agents (1–200 chars, one sentence).
// Judge criteria (RULES.txt): 1) on-subject real failure mode; 2) precise
// paste-ready behavior; 3) closes a skipped loop; 4) short/concrete/memorable;
// 5) reads as a working engineer's fix, not advice every prompt already carries.
// Candidates brainstormed fresh in this session (8), judged criteria-first:
// 1. "Check the real documentation and quote the exact signature before calling
//    any library function, instead of inventing the API from memory." (137)
//    KEEP — hallucinated API is named in the brief; precise behavior (check docs,
//    quote signature); closes the check-against-real-library loop; distinctive.
// 2. "Do not say a task is done until you have run the command that proves it
//    and quoted its output in your reply." (108)
//    DROP — strong verification loop, but the most obvious first idea for this
//    brief (high duplicate risk, L-015); the API line is more distinctive.
// 3. "Run the full test suite before you say done, and paste the failing test
//    output next to every change you made to fix it." (~128)
//    DROP — real failure mode (silent regression) but two instructions stacked
//    (run tests + paste output) dilutes the single rule.
// 4. "Ship the smallest change that fixes the reported bug; if a file is not
//    needed for this fix, do not create it." (~110)
//    DROP — over-engineering is real, but "smallest change" is generic advice
//    every prompt already carries (judge criterion #5 weakness).
// 5. "Before reading another file, state the exact question you are trying to
//    answer; if it does not answer it, stop reading." (~119)
//    DROP — wasted context is real, but the behavior is a reading discipline,
//    not a paste-ready rule for a coding agent's main loop.
// 6. "End every task with a list of what you verified by running it and what
//    you could not confirm, and never merge the two lists." (~125)
//    DROP — good loop-closing idea, but two lists is a reporting format, not a
//    single behavior; weaker on criterion #2 than the signature quote.
// 7. "If a function is not in the installed library, do not call it; check the
//    installed version first and name the version you checked." (~130)
//    DROP — same failure mode as #1 but vaguer ("name the version" is weaker
//    than "quote the exact signature").
// 8. "After every edit, run the tests that cover the code you touched and report
//    the exact count that passed before you continue." (~125)
//    DROP — precise, but "count that passed" is weaker proof than quoting the
//    signature; overlaps #3's territory.

import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one sentence, 137 characters, hallucinated-API fix.
const ENTRY =
  "Check the real documentation and quote the exact signature before calling any library function, instead of inventing the API from memory.";

// Gate self-check: UTF-8 text, 1–200 characters, one line.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-200 gate`);
}
if (ENTRY.trim().length === 0 || /\n/.test(ENTRY)) {
  throw new Error("entry must be a single non-empty sentence on one line");
}

// Output goes to the ABSOLUTE path /output/entry.txt (never via
// MAKEFUN_BOT_DIR for output). No input files are read.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
