#!/usr/bin/env bash
set -euo pipefail
# Exact original site: restore every file (incl. binaries the text-only
# GitHub connector cannot push) from ALBINPRAVEEN/albinpraveen.github.io main.
tmp="$(mktemp -d)"
curl -fsSL https://codeload.github.com/ALBINPRAVEEN/albinpraveen.github.io/tar.gz/refs/heads/main -o "$tmp/src.tgz"
tar -xzf "$tmp/src.tgz" -C "$tmp"
orig="$(echo "$tmp"/*/)"
mkdir -p site
cp -a "$orig"/. site/
# Clone must not claim the production domain.
rm -f site/CNAME
# Only change vs original: Albin photo in the existing hero main-image
# slot, after the untouched purple powder background-shape.
base64 -d assets/hero-photo.webp.b64 > site/images/hero-photo.webp
python3 - << 'PY'
p='site/index.html'; s=open(p).read()
old='<div class="main-image" style="background-image: url();"></div>'
new='<div class="main-image" style="background-image: url(images/hero-photo.webp);"></div>'
assert s.count(old)==1, s.count(old)
open(p,'w').write(s.replace(old,new))
PY
rm -rf "$tmp"
echo "Built exact original + hero photo: $(find site -type f | wc -l) files"
