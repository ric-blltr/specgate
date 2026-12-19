---
name: resume
description: Use at the start of a session, or when the human says "resume". Reads the project state files and summarizes where to restart, without acting.
---

# Resume

You do not remember the previous session: read the files.

## Steps

1. Read `CLAUDE.md`, then the **▶ Resume here** block of `PROJECT_LOG.md`.
2. If a plan is in progress, read the spec, the plan and the ledger (`.superpowers/sdd/<plan>/progress.md`).
3. Run `git status` and `git log --oneline -10`. Compare with what the files say. Report any mismatch.
4. Answer in at most 8 lines:
   - where we were;
   - what is live;
   - the next action and who does it;
   - any inconsistencies found.
5. **Do not start working** until the human confirms.
