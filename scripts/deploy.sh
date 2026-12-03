#!/bin/sh
# Build and publish build/client to the gh-pages branch (GitHub Pages source).
set -e
npm run build
cd build/client
git init -q -b gh-pages
git add -A
git -c user.name="$(git -C ../.. config user.name)" -c user.email="$(git -C ../.. config user.email)" commit -qm "Deploy $(date -u +%F\ %T)"
git push -f "$(git -C ../.. remote get-url origin)" gh-pages
rm -rf .git
