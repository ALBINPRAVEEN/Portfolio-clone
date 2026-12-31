#!/usr/bin/env bash
set -euo pipefail
# Binary assets (images/fonts/resume) live in the original public repo;
# the GitHub connector snapshot is text-only, so restore them at build time.
tmp="$(mktemp -d)"
curl -fsSL https://codeload.github.com/ALBINPRAVEEN/albinpraveen.github.io/tar.gz/refs/heads/main -o "$tmp/src.tgz"
tar -xzf "$tmp/src.tgz" -C "$tmp"
orig="$(echo "$tmp"/*/)"
# copy only binary asset types, never overwrite updated text files
( cd "$orig" && find . -type f \( -iname '*.png' -o -iname '*.jpg' -o -iname '*.jpeg' -o -iname '*.jfif' -o -iname '*.webp' -o -iname '*.gif' -o -iname '*.ico' -o -iname '*.pdf' -o -iname '*.woff' -o -iname '*.woff2' -o -iname '*.ttf' -o -iname '*.otf' -o -iname '*.eot' -o -iname '*.svg' \) -print0 ) | while IFS= read -r -d '' f; do
  mkdir -p "site/$(dirname "$f")"
  cp "$orig/$f" "site/$f"
done
# new hero image (base64 text in repo)
mkdir -p site/images
base64 -d assets/hero-splash.webp.b64 > site/images/hero-splash.webp
rm -rf "$tmp"
echo "Assets restored: $(find site -type f | wc -l) files"
