#!/bin/sh
# Build and publish build/client to the gh-pages branch (GitHub Pages source).
set -e
rm -rf build/client/.git
npm run build
cd build/client
git init -q -b gh-pages
git add -A
git -c user.name="$(git -C ../.. log -1 --format=%an)" -c user.email="$(git -C ../.. log -1 --format=%ae)" commit -qm "Deploy $(date -u +%F\ %T)"
git push -f "$(git -C ../.. remote get-url origin)" gh-pages
rm -rf .git
