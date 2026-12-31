#!/usr/bin/env bash
set -e
INPUT=${1:-composition.html}
OUTPUT=${2:-final.mp4}
npx hyperframes check "$INPUT"
npx hyperframes render "$INPUT" --output "$OUTPUT"
