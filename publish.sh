#!/usr/bin/env bash
# Push this project to https://github.com/ed100084/personal
#
# Run from the `project/` folder. Requires git and a GitHub auth method
# (gh CLI logged in, SSH key, or a personal access token configured).

set -euo pipefail

REMOTE="https://github.com/ed100084/personal.git"
BRANCH="main"

if [ ! -d .git ]; then
  echo "→ Initialising git repo on branch $BRANCH"
  git init -b "$BRANCH"
fi

if ! git remote | grep -q '^origin$'; then
  echo "→ Adding remote origin = $REMOTE"
  git remote add origin "$REMOTE"
else
  echo "→ Remote origin already set"
fi

echo "→ Staging all files"
git add -A

if ! git diff --cached --quiet; then
  echo "→ Committing"
  git commit -m "Slash design system + personal website UI kit

- Editorial-minimal design system (colors_and_type.css)
- 21 preview cards under preview/ for tokens & components
- Full personal-site prototype under ui_kits/website/ (React via Babel)
- Bio source (content/bio.md) extracted from résumé PDF
- SKILL.md for reuse by future Claude sessions"
else
  echo "→ Nothing to commit"
fi

echo "→ Pushing to $REMOTE ($BRANCH)"
# First try a normal push; if remote already has commits, rebase and retry.
if ! git push -u origin "$BRANCH"; then
  echo "→ Push rejected; fetching and rebasing on top of remote"
  git fetch origin
  git rebase "origin/$BRANCH" || {
    echo "!! Rebase failed. Resolve conflicts, then:"
    echo "     git rebase --continue && git push -u origin $BRANCH"
    exit 1
  }
  git push -u origin "$BRANCH"
fi

echo "✓ Done — https://github.com/ed100084/personal"
