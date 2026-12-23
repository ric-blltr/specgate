## MEDIUM profile — review only risky steps, medium token cost

For everyday features with a few delicate parts, when you want to spend less: it suits non-programmers and developers alike.

- A single context writes the code (no author subagent per step), unless a step is large.
- **Step review only on risky steps:** database, permissions and authentication, money or calculations, code used by everything else. CI covers the others.
- The plan marks every step `risk: high | low`. The human approves this classification too.
- `final-reviewer` always, one round.
- Tests before code, green CI, `/specgate:smoke-checklist`.
- The savings come from step review, the most expensive item in HIGH.
- Suggest `/clear` after each finished feature (state is in the files), and see "Context hygiene" in `CLAUDE.md`.
