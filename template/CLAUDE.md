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

## Commands
- Checks: `<npm run typecheck && npm run lint && npm test>`
- Build: `<npm run build>`
- Post-release site check: `<./scripts/check-deploy.sh https://your-site.example>`

## Work profile
<paste the contents of profiles/HIGH.md, MEDIUM.md or LOW.md here>
