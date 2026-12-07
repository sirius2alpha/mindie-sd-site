#!/usr/bin/env bash
set -euo pipefail

# Build MindIE SD website and push static dist/ to standalone GitHub Pages repo.
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_URL="${1:-https://github.com/sirius2alpha/mindie-sd-site.git}"
STAGE="$(mktemp -d)"

cleanup() {
  rm -rf "$STAGE"
}
trap cleanup EXIT

cd "$SCRIPT_DIR"
npm run build

cp -R "$SCRIPT_DIR/dist/." "$STAGE/"
cd "$STAGE"
git init -b main >/dev/null
git add -A
git commit -m "Deploy MindIE SD website ($(date '+%Y-%m-%d %H:%M'))" >/dev/null
git remote add origin "$REPO_URL"
git push -u origin main --force

echo "Deployed successfully to $REPO_URL"
