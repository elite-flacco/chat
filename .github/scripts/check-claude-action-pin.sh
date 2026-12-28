#!/usr/bin/env bash
set -euo pipefail

if grep -R --include='*.yml' --include='*.yaml' -n 'claude-code-action@beta' .github/workflows; then
  echo "Pin anthropics/claude-code-action to @v1 instead of @beta."
  exit 1
fi
