#!/usr/bin/env bash
set -e
npx remotion render src/index.ts ${1:-Template} ${2:-final.mp4}
