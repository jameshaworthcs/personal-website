#!/usr/bin/env bash
# Run on worktree creation or by hand in a fresh clone.
set -euo pipefail

# A calling hook's Git environment would point commands back at its checkout.
for name in "${!GIT_@}"; do unset "$name"; done
cd -P "$(dirname "${BASH_SOURCE[0]}")/.."

# npm ci empties node_modules. Never follow a link to another checkout.
if [[ -L node_modules ]]; then
  echo 'workspace-setup: remove the node_modules symlink before installing.' >&2
  exit 1
fi

inputs=$(git hash-object package.json package-lock.json)
stamp=node_modules/.workspace-install
if [[ -x node_modules/.bin/next && -x node_modules/.bin/tsc &&
      -f node_modules/.package-lock.json && -f "$stamp" && $(cat "$stamp") == "$inputs" ]]; then
  exit 0
fi

npm ci --include=dev --no-audit --no-fund
printf '%s\n' "$inputs" > "$stamp"
