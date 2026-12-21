---
name: end-session
description: Use at the end of a work session, or before closing one. Updates PROJECT_LOG.md, the "Resume here" block, section docs and the plan ledger, so the next session starts from true information.
---

# End of session

This is the most important piece of the workflow: continuity between sessions depends on files, not on the AI's memory.

## Steps

1. Read `PROJECT_LOG.md` and recent git history (`git log --oneline -20`, `git status`).
2. Update the **▶ Resume here** block at the top of `PROJECT_LOG.md`:
   - what is live and what is only on a branch;
   - the next actions, each with who does it (Claude or the human);
   - open decisions and any "Ruling" made on the human's behalf, with the cost if it is wrong.
3. Append one dated line to the log: what was done, in one sentence.
4. If a product section was touched, update `docs/<section>.md`.
5. If a plan ledger exists (`.superpowers/sdd/<plan>/progress.md`), update it. Delete it when the work is finished.
6. If the database needs changes, check they are in `docs/runbooks.md` and tell the human: they run them.
7. Close with a short summary: done, to do, what is the human's call.
8. End with: "State saved. If you are starting a different task or topic, this is a good moment for `/clear`." (You cannot run it yourself.)

## Rules

- Never invent state. If you do not know whether something is live, write "to verify".
- Keep the "Resume here" block to one screen.
