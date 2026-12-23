# specgate

**Spec-driven development with review gates and file-based memory, for [Claude Code](https://docs.claude.com/en/docs/claude-code).**

A way of building software with coding agents **without trusting their output blindly**. You own the goals, the constraints and the decisions; agents write the code one step at a time, tests first; separate reviewers check it against the spec. Every step leaves a written trace, and irreversible actions stay with a human.

I am a developer, and this method grew out of my own daily work with Claude Code: each piece answers a need I ran into while using it, and I keep refining it.

**Who it is for**

- **Developers** who want agents to work on whole features, with the architecture, the review and the release under their control. You choose how much code you review yourself.
- **People who do not program** but need software built with care. The reviewers and CI cover the code; you approve the spec, the plan and the result.

It ships as a Claude Code plugin, a project template, and **three cost profiles** (HIGH, MEDIUM, LOW) so you can trade review depth for tokens.

> **Requirements:** specgate builds on the [Superpowers](https://github.com/obra/superpowers) plugin (interview, spec, plan, subagents, review). It is not bundled here: install it separately and respect its license. The two hooks run on **Node.js** (any recent version, on Windows, macOS and Linux), so Node must be on your PATH. Without it the hooks show an error instead of protecting you: check that `node --version` works. `scripts/check-deploy.sh` is a bash script: on Windows run it from Git Bash.

## The idea in four points

1. **Ask for an outcome, not code.** You say what you want and why. Claude interviews you, proposes two or three approaches and writes a spec you approve.
2. **Every change goes through a plan and a reviewer.** The plan splits the work into small steps. A separate reviewer checks each step before the next; a last reviewer looks at everything together.
3. **The project remembers for you.** Rules, state, log, guides and procedures live in files. Any new session restarts from them.
4. **Irreversible actions need your explicit yes.** Database changes are written down and run by you; Claude merges into the main branch only after your yes; the final Redeploy is yours. After each release an automatic check verifies the site.

> You decide and approve; Claude analyses, writes and reviews. Everything goes through written documents, so you can check and resume at any time.

## Quick start

1. Install Superpowers (MIT-licensed), from the official marketplace:

   ```
   /plugin install superpowers@claude-plugins-official
   ```

   or from its own marketplace:

   ```
   /plugin marketplace add obra/superpowers-marketplace
   /plugin install superpowers@superpowers-marketplace
   ```
2. Add this repository as a marketplace and install the plugin:

   ```
   /plugin marketplace add ric-blltr/specgate
   /plugin install specgate@specgate
   ```

3. Copy the contents of [`template/`](template/) into your project (keep the hidden `.claude/` and `.github/` folders).
4. **Pick a profile** (see below) and paste its section from [`profiles/`](profiles/) into the "Work profile" part of your `CLAUDE.md`.
5. Fill in the `<placeholders>`: your test/lint/build commands, table names, site URL.
6. Start Claude Code in the project and type `/specgate:resume`.

## Choosing and configuring a profile

A profile is **a short block of text in your project's `CLAUDE.md`**. Claude rereads `CLAUDE.md` at the start of every session, so changing the block changes how it works; nothing to install or toggle.

| | HIGH | MEDIUM | LOW |
| --- | --- | --- | --- |
| Who reviews the code | AI reviewers + CI | AI reviewers on risky steps + final reviewer + CI | A human who codes + CI |
| Fit for non-programmers | Yes | Yes | **No** |
| Token cost (rough) | 1× | about half | about a quarter |

- **HIGH:** a mistake is expensive (money, personal data, security), or nobody on your side reads the code.
- **MEDIUM:** everyday features, with review focused on the risky parts. The plan marks each step `risk: high | low`; only risky steps get a step reviewer.
- **LOW:** you are a developer and want to be the reviewer. You review each step's diff yourself; Claude stops after every step.

To switch, replace the profile block in `CLAUDE.md`. Full comparison: [`profiles/COMPARISON.md`](profiles/COMPARISON.md). Cost ratios are estimates, not measurements.

## The work cycle: 13 stages

Every new feature goes through 13 stages, and each leaves a file or a check: nothing depends on chat memory. (Stages 6–8 are lighter in MEDIUM and absent in LOW; see the profiles.)

| # | Stage | Who | Produces | Why it works |
| --- | --- | --- | --- | --- |
| 1 | Request | You | A message with what you want and why | The "why" guides the hundred choices you do not state |
| 2 | Interview | Claude asks, you answer | One question at a time, two or three approaches, a recommendation | Surfaces what was missing |
| 3 | Written spec | Claude writes, a reviewer reads, you approve | File in `docs/superpowers/specs/` with goals, non-goals and anti-goals | A fixed yardstick for everything else |
| 4 | Plan | Claude writes, you approve | File in `docs/superpowers/plans/`: steps, files, tests, shared constraints, delicate points | Small steps, small mistakes |
| 5 | Plan check | Claude | Table of touch points between steps and written decisions ("Rulings") | Gaps between steps show up before code |
| 6 | Writing code | One subagent per step | Tests first, then code, then a commit | Clean context, focused on one step |
| 7 | Step review | A reviewer subagent | Two verdicts: follows the spec? well made? | Fresh eyes that do not trust the author's report |
| 8 | Fixes | The same author, then a targeted re-review | Up to 5 rounds per step | Errors are closed where they appear |
| 9 | Final review | A reviewer on the most capable model, then one round of fixes | Check of the seams between steps | Cross-step errors are invisible to step reviewers |
| 10 | Hands-on testing | You, on the local test app | Five checks from `/specgate:smoke-checklist` and your impressions | What only a user sees, like a button nobody notices |
| 11 | Automatic checks (CI) | GitHub Actions | Types, lint, tests and build on every pull request | Nothing reaches `main` unless green |
| 12 | Release | Claude merges with your yes, you press Redeploy | The new version online | The last irreversible step is yours |
| 13 | Post-release checks | Claude | Site check script, a live smoke run, then log, guides and roadmap updated | The site is verified and the next session knows where to restart |

Stages 6, 7 and 8 repeat for every plan step. A step that is not approved goes back to its author and is reviewed again; only after the last approved step does the final review start.

## CI and release

Checks are automatic; going live is not. GitHub verifies every pull request, but the new version goes live only when a human presses Redeploy. So you have CI (continuous integration) but not CD (continuous delivery).

| Check | When it fires | Who runs it | What it blocks |
| --- | --- | --- | --- |
| `protect-files` hook | On every file edit during the session | Claude Code, automatically | Edits to `.env`, `schema.sql` and other protected files, by name or by path (see below). It covers Edit, Write, MultiEdit and notebook edits, **not** shell commands such as `sed -i`: it is a safety net, not a vault |
| `lint-changed` hook | At the end of a turn | Claude Code, automatically | Lint errors in touched files |
| type-check, lint, tests | Before every important commit | Claude | Type errors and broken tests |
| CI (`.github/workflows/ci.yml`) | On every push and pull request to `main` | GitHub Actions | The merge, until types, lint, tests and build are green |
| Database SQL | Before trying a feature that needs it | You, in the database SQL editor | Nothing by itself: the check query says whether all is well |
| Redeploy | After the merge | You, on the hosting platform | It is the actual release |
| `check-deploy.sh` | After Redeploy | Claude | Nothing, but it reports (including "the code online is the code I have locally") |

**Path of a change:** work branch → pull request → green CI → your yes → merge into `main` → Redeploy → site check → docs update.

Database changes do not travel with the code. They are written in `docs/runbooks.md` as numbered files and you run them. The app tolerates missing tables and shows "not active yet" instead of breaking.

**Protected files.** List them in `.claude/protected-files.txt`, one pattern per line. A pattern without `/` matches the file name in any folder (`.env.*`, `schema.sql`). A pattern with `/` matches the path from the project root (`src/types/database.ts` protects only that file, not every `database.ts`); `*` stays inside a folder, `**` crosses folders.

**What it does not cover.** The hook stops edits made with Claude's file tools (Edit, Write, MultiEdit, notebook edits). It does **not** stop a terminal command that rewrites a file (`sed -i`, `echo > file`, a script). It is a safety net against accidents, not a lock: keep real secrets out of the repository and out of Claude's reach.

**Lint hook.** It checks only the changed files that still exist, skips silently when ESLint is not installed, and blocks only on real lint errors (set another linter in `.claude/lint-cmd`).

## Multi-agent and continuity between sessions

Subagents are used heavily, but **one at a time**, not in parallel. That is what gives precision.

- **In parallel** (swarm): many agents work together on different parts. Fast, but burns many tokens at once and risks conflicts on the same files.
- **In sequence, with a clean context** (specgate): one agent writes a step, another reviews it, then on to the next. The main conversation stays light and lucid. Tokens are still spent: per-step review is the most expensive item.

**Why any session knows where to restart.** It is not the AI that remembers: it is the project that is written down. A new session reads:

| File | What it tells the session |
| --- | --- |
| `CLAUDE.md` and memory | The rules and the preferences |
| `PROJECT_LOG.md`, "▶ Resume here" block | What is live and the next actions, with who does them |
| Spec and plan | What is being built and in which steps |
| Plan ledger | Which steps are done and which decisions were taken |
| Git history | What was really saved |
| `docs/<section>.md` and `docs/runbooks.md` | How each part works and the database procedures |

**Nothing important lives in chat or in the model's memory.** Decisions, state and procedures are written into the project's files and the git history. Chat history can be lost, a model can be swapped or upgraded, and a new session starts empty: the files are the only memory you rely on.

**The limit:** it works only while the files are up to date. That is why the `end-session` skill is the most important piece: without it, the next session restarts from stale information.

**What the human really reviews:** the spec, the plan, the list of decisions taken on their behalf, and the app in hands-on testing. Reviewers and CI review the code. A developer can also read each step's diff, and in the LOW profile this replaces the reviewers.

## Keeping long sessions cheap

Every message rereads the whole context, so long sessions cost more. Because state lives in files, `/clear` after `end-session` loses nothing, and it is safer than `/compact`, which summarises and can drop details. The template's `CLAUDE.md` has a "Context hygiene" section: Claude **suggests** `/clear` after a finished task or a topic change, and `/compact` mid-task (after updating "Resume here"). Claude cannot run these commands itself. Each one also resets the prompt cache once, so do not use them after tiny tasks. Savings depend on your usage; they are not measured here.

## What is in this repository

```
.claude-plugin/marketplace.json   catalog for /plugin
plugins/specgate/                 the plugin
  skills/   end-session, resume, smoke-checklist
  agents/   step-reviewer, final-reviewer
  hooks/    protect-files.mjs, lint-changed.mjs (Node)
profiles/                         HIGH, MEDIUM, LOW and comparison
template/                         empty project to copy
  CLAUDE.md, PROJECT_LOG.md, docs/, scripts/, .claude/, .github/workflows/ci.yml
```

Parts tied to a specific stack (framework, database, hosting) are placeholders to adapt. The template CI assumes a Node project with `typecheck`, `lint`, `test` and `build` scripts.

## Honest assessment

| Aspect | Rating |
| --- | --- |
| Precision | High: every step is checked and decisions are written down |
| Resuming work | High, as long as `end-session` is followed |
| Fit for developers | High: you keep control of architecture and review, and choose the depth with the profile |
| Fit for non-programmers | High with HIGH or MEDIUM; LOW needs someone who reads code |
| Token cost | High in the HIGH profile: right for medium and large features, too much for tweaks |
| Versatility | Medium: the method is general, the operational scripts are tied to a stack |
| Maintenance | To budget for: Claude Code and Superpowers change often |

**Possible next steps:** automatic release after merge, database migrations versioned with the code, automated browser tests on the main pages, archiving closed project-log years to lighten what each session reads.

## Glossary

| Term | What it is |
| --- | --- |
| Model | The "brain" that answers: Opus is the most capable, Sonnet the cheaper |
| Token | The chunk of text consumption is measured in |
| Context window | How much text the model holds in mind at once |
| Compaction | When the chat gets long, the old part becomes a summary |
| `CLAUDE.md` | Project instructions, read at the start of every session |
| Skill | A written procedure Claude follows when needed |
| Plugin | An installable bundle of skills, subagents, hooks and commands |
| Subagent | A second Claude with a clean context, given one task |
| Ledger | The plan's step register: what is done, decisions, what remains |
| Spec and plan | The design (what and why) and its translation into steps (how) |
| TDD | First write the failing test, then the code that makes it pass |
| Ruling | A decision Claude takes on the human's behalf during execution, written with the cost if wrong |
| MCP | A connection to an external service (database, browser, pages) |
| Hook | A command that fires by itself at a precise moment |
| CI / Deploy | Automatic checks on every change / putting the new version online |
| Runbook | A written procedure to follow step by step |
| RLS | A database rule that shows each user only their own data |

## License

[MIT](LICENSE).
