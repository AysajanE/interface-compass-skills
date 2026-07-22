#!/usr/bin/env sh
set -eu

repo="${1:-https://github.com/thanhaq/interface-compass-skills}"
skill="${2:-}"

if [ -n "$skill" ]; then
  npx skills add "$repo" --skill "$skill"
else
  npx skills add "$repo"
fi
