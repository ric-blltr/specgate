# Project instructions

> Keep this short: every session rereads it. Replace the <placeholders>.

## Who you work with
The person working with you is <non-technical / a developer>. Answer in <plain English>.

## How we work
- Work profile: **<HIGH | MEDIUM | LOW>** (paste the matching section from `profiles/` below).
- Before code: interview, spec in `docs/superpowers/specs/`, plan in `docs/superpowers/plans/`, both approved by the human. Skip only for small tweaks.
- Tests before code (TDD).
- Start a session with `/specgate:resume`; end it with `/specgate:end-session`.

## Hard rules
- Do not touch files listed in `.claude/protected-files.txt` (a hook blocks it).
- Never run SQL against the database: write it in `docs/runbooks.md`; the human runs it.
- Never merge into `main` or release without an explicit yes.
- No secrets in code or in repository files.
- Every decision taken on the human's behalf is written as a "Ruling", with the cost if it is wrong.

## Context hygiene (saves tokens)
Long sessions cost more: the whole context is read again at every message. You cannot run `/clear` or `/compact` yourself, so **suggest them** to the human at the right moment and never decide for them.
- **Task finished:** run `/specgate:end-session` first, then suggest `/clear` before the next task. State is in the files, so nothing is lost.
- **Topic change:** suggest `/clear`. Old context is dead weight.
- **Long task that cannot be closed yet:** at about half of the context window, update "Resume here", then suggest `/compact` and say what to keep (spec, decisions, next step).
- **Big outputs** (logs, test runs, large diffs): read only what you need, or have a subagent return a short summary.
- Never suggest `/clear` or `/compact` while "Resume here" is out of date.

## Commands
- Checks: `<npm run typecheck && npm run lint && npm test>`
- Build: `<npm run build>`
- Post-release site check: `<./scripts/check-deploy.sh https://your-site.example>`

## Work profile
<paste the contents of profiles/HIGH.md, MEDIUM.md or LOW.md here>
