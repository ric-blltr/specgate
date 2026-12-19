#!/usr/bin/env bash
# Blocks edits to protected files. List them in .claude/protected-files.txt
# (one filename pattern per line); defaults apply if the file is missing.
# Exit 2 = block the edit and show the message to Claude.
input="$(cat)"
file="$(printf '%s' "$input" | python3 -c 'import sys,json
try:
    d=json.load(sys.stdin); print(d.get("tool_input",{}).get("file_path",""))
except Exception:
    print("")')"
[ -z "$file" ] && exit 0

list="${CLAUDE_PROJECT_DIR:-.}/.claude/protected-files.txt"
if [ -f "$list" ]; then
  patterns="$(grep -v '^\s*#' "$list" | grep -v '^\s*$')"
else
  patterns=$'.env\n.env.*\nschema.sql'
fi

base="$(basename "$file")"
while IFS= read -r p; do
  [ -z "$p" ] && continue
  case "$base" in $p)
    echo "Protected file ($base): do not edit it. Ask the human and describe the change in docs/runbooks.md." >&2
    exit 2;;
  esac
done <<< "$patterns"
exit 0
