#!/usr/bin/env bash
# At the end of a turn, lint the files changed in git.
# Set the lint command in $LINT_CMD or in .claude/lint-cmd (first line).
input="$(cat)"
active="$(printf '%s' "$input" | python3 -c 'import sys,json
try: print(json.load(sys.stdin).get("stop_hook_active", False))
except Exception: print(False)')"
[ "$active" = "True" ] && exit 0   # avoid loops

cd "${CLAUDE_PROJECT_DIR:-.}" 2>/dev/null || exit 0
git rev-parse --git-dir >/dev/null 2>&1 || exit 0

files="$( (git diff --name-only; git diff --name-only --cached; git ls-files --others --exclude-standard) | sort -u | grep -E '\.(ts|tsx|js|jsx)$' )"
[ -z "$files" ] && exit 0

cmd="${LINT_CMD:-}"
[ -z "$cmd" ] && [ -f .claude/lint-cmd ] && cmd="$(head -1 .claude/lint-cmd)"
[ -z "$cmd" ] && cmd="npx --no-install eslint"

out="$(echo "$files" | xargs $cmd 2>&1)" || {
  echo "Lint errors in the files you touched, fix them:" >&2
  echo "$out" | head -40 >&2
  exit 2
}
exit 0
