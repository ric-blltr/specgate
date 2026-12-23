# Which profile to choose

| | HIGH | MEDIUM | LOW |
| --- | --- | --- | --- |
| Who reviews the code | AI reviewers + CI | AI reviewers on risky steps + final reviewer + CI | A human who codes + CI |
| Subagents per step | Author and reviewer | Reviewer only if risky | None |
| Final review | Reviewer on the most capable model | Reviewer on the most capable model | The human |
| Fit for non-programmers | Yes | Yes | **No** |
| Token cost (indicative) | 1× | about half | about a quarter |
| Main risk | Cost | An error in a "low-risk" step slips through until CI or the final reviewer | Depends on how carefully the human reads diffs |
| When | Medium and large features, sensitive data | Everyday features, review focused on the risky parts | Developers who want the structure without the cost |

Cost ratios are order-of-magnitude estimates, not measurements: measure your own tokens on a real feature before relying on them.

You can switch profile at any time by changing the "Work profile" section of `CLAUDE.md`.
