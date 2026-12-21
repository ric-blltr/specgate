## LOW profile — the reviewer is a human who codes, low token cost

**Only for people who can read and judge code.** If you do not program, use MEDIUM.

- No reviewer subagents. Step and final review are done by the human, on the `git diff`, one step at a time.
- Claude writes the plan and runs it step by step, **stopping after each step** with the diff ready and a 5-line summary: what changes, what it decided alone (Rulings), what it could not test.
- Tests before code stay (cheap, and they protect the human).
- Green CI is required before merging.
- Short spec (half a page), plan in a single file.
- `/specgate:smoke-checklist` optional.
- For steps touching the database, permissions or money, still ask `step-reviewer` for a second read (a mid-tier model keeps it cheap).
- Keep sessions short, since every message rereads the context: after each approved step suggest `/clear` or `/compact` (update "Resume here" first). See "Context hygiene" in `CLAUDE.md`.
