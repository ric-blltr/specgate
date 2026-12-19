#!/usr/bin/env bash
# Post-release site check. Usage: ./scripts/check-deploy.sh https://your-site.example
# Reports, does not block. Add your own checks.
set -u
url="${1:?give the site URL}"
ok=0; ko=0
check() { if eval "$2" >/dev/null 2>&1; then echo "OK  $1"; ok=$((ok+1)); else echo "KO  $1"; ko=$((ko+1)); fi; }

check "home returns 200" "[ \"\$(curl -s -o /dev/null -w '%{http_code}' \"$url\")\" = 200 ]"
check "no header leaking the server stack" "! curl -sI \"$url\" | grep -qi '^x-powered-by'"
# "the code running online is the code I have locally": compare commit SHAs.
# Requires your app to expose its commit at /version.txt.
local_sha="$(git rev-parse --short HEAD 2>/dev/null)"
check "online commit = local commit ($local_sha)" "curl -s \"$url/version.txt\" | grep -q \"$local_sha\""

echo "---- $ok ok, $ko ko"
[ "$ko" -eq 0 ]
