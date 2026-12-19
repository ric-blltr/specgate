## HIGH profile — maximum precision, high token cost

For medium and large features, or wherever a mistake is expensive (money, data, security), and when the human **does not program**.

- One author subagent per step, one `step-reviewer` per step (two verdicts), up to 5 fix rounds.
- `final-reviewer` on the most capable model, one round.
- Tests before code, green CI, hands-on testing with `/specgate:smoke-checklist`.
- The human reviews: spec, plan, Rulings, the running app. Reviewers and CI review the code.
- Do not use for small tweaks: skip the spec and work directly.
