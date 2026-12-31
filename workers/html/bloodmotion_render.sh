#!/usr/bin/env bash
set -e
INPUT=${1:-composition.html}
OUTPUT=${2:-final.mp4}
if command -v bloodmotion >/dev/null 2>&1; then bloodmotion render "$INPUT" --out "$OUTPUT"; else echo 'bloodmotion not installed, fallback HyperFrames'; npx hyperframes render "$INPUT" --output "$OUTPUT"; fi
