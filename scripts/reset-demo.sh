#!/usr/bin/env bash
set -euo pipefail

# reset-demo.sh
# Resets the demo repo back to a clean `main` so an interview run can be
# repeated. Safe and idempotent: it can be run even when there is nothing to
# clean up and when no remote is configured.

BRANCH="demo/headline"

echo "Resetting demo to a clean main..."

# Switch to main and discard any uncommitted changes.
git checkout main
git reset --hard
git checkout -- .

# Delete the local demo branch if it exists.
if git show-ref --verify --quiet "refs/heads/${BRANCH}"; then
  git branch -D "${BRANCH}"
  echo "Deleted local branch '${BRANCH}'."
else
  echo "No local branch '${BRANCH}' to delete."
fi

# Optionally delete the remote demo branch, but only if 'origin' exists AND the
# branch exists on it. Guarded so it never hard-errors when there's no remote.
if git remote get-url origin >/dev/null 2>&1; then
  if git ls-remote --exit-code --heads origin "${BRANCH}" >/dev/null 2>&1; then
    git push origin --delete "${BRANCH}" || echo "Could not delete remote '${BRANCH}' (skipping)."
    echo "Deleted remote branch 'origin/${BRANCH}'."
  else
    echo "No remote branch 'origin/${BRANCH}' to delete."
  fi
else
  echo "No 'origin' remote configured; skipping remote cleanup."
fi

echo "Demo reset complete — main is clean."
