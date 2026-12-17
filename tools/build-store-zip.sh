#!/bin/sh
# Builds the Chrome Web Store upload: only the files the extension needs, manifest.json at the zip root.
# Usage: sh tools/build-store-zip.sh [output.zip]
set -e
cd "$(dirname "$0")/.."
ver=$(sed -n 's/.*"version": *"\([^"]*\)".*/\1/p' manifest.json)
out=${1:-dist/free-learning-tech-tree-$ver.zip}
mkdir -p "$(dirname "$out")"
rm -f "$out"
zip -q -X -r "$out" manifest.json background.js courses.js inject.js bridge.js overlay.js feedback.js \
  tree.html tree.js addons.js backup.js skill-titles.json icons fonts -x '*.DS_Store'
echo "$out"
unzip -l "$out" | tail -1
