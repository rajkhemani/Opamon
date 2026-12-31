#!/usr/bin/env bash
set -e
echo 'Bloodshot experimental route. Pin version, frame check, fallback Blender or HyperFrames.'
bloodshot build ${1:-film.blood} --export ${2:-final.mp4}
