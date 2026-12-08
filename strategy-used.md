# Strategy used — One Sentence That Fixes Coding Agents (bot3, cleanroom rebuild)

## Bounty
`u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b` — $2, 10 places, closes 2026-12-08T22:15:00Z (05:15 WIB 9 Des 2026). Gate: 1–200 chars, one sentence, system-prompt line for coding agents targeting a real failure mode.

## Judge criteria (most important first)
1. On-subject: system-prompt instruction for coding agents, real failure mode.
2. Precise, paste-ready behavior (paste into a system prompt / CLAUDE.md unchanged).
3. Closes a loop the agent would otherwise skip.
4. Short, concrete, memorable.
5. Reads as a working engineer's fix, not generic advice.

## Candidates (8, brainstormed fresh in this session, criteria-first)
1. "Check the real documentation and quote the exact signature before calling any library function, instead of inventing the API from memory." (137) — KEEP. Hallucinated API is named in the brief; precise behavior (check docs, quote signature); closes the check-against-real-library loop the judge brief itself names; distinctive wording.
2. "Do not say a task is done until you have run the command that proves it and quoted its output in your reply." (108) — DROP. Strong verification loop, but the most obvious first idea for this brief (high duplicate risk, L-015).
3. "Run the full test suite before you say done, and paste the failing test output next to every change you made to fix it." (~128) — DROP. Two instructions stacked; dilutes the single rule.
4. "Ship the smallest change that fixes the reported bug; if a file is not needed for this fix, do not create it." (~110) — DROP. Generic advice every prompt already carries (criterion #5 weakness).
5. "Before reading another file, state the exact question you are trying to answer; if it does not answer it, stop reading." (~119) — DROP. Reading discipline, not a paste-ready rule for the agent's main loop.
6. "End every task with a list of what you verified by running it and what you could not confirm, and never merge the two lists." (~125) — DROP. Reporting format, not a single behavior; weaker on criterion #2.
7. "If a function is not in the installed library, do not call it; check the installed version first and name the version you checked." (~130) — DROP. Same failure mode as #1 but vaguer.
8. "After every edit, run the tests that cover the code you touched and report the exact count that passed before you continue." (~125) — DROP. Weaker proof than quoting the signature; overlaps #3's territory.

## Lessons applied
L-015 (no first-cliché / duplicate risk), L-024 (judge criterion #1 first), L-032, L-033, L-034, L-038, L-041; ONE-LINER-STANDARD.md (§2 criteria-first selection, ≥6 candidates, concrete scene, fresh angle). Checks: F-001 (incremental write), F-002 (init anchor verified), F-003, F-013, F-015 (cwd-independent run), F-017 (no chmod /output), F-018, F-020 (repo About), F-022 (absolute /output path). F-019 cleanroom rebuild #3: fresh repo/dir, flagged bot/bot2 dirs never touched, all code written in this session.

## Local tests
- `node main.ts` from repo dir: wrote /output/entry.txt, 137 chars, 137 bytes, single line, content exact.
- `node main.ts` from /tmp cwd: identical 137 chars. Gate 1–200 satisfied.
