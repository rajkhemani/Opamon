#!/usr/bin/env bash
set -euo pipefail

# Strip any non-interactive early-return guard from ~/.bashrc so BASH_ENV shells pick up PATH exports.
touch "$HOME/.bashrc"
sed -i '/case \$- in/,/esac/d' "$HOME/.bashrc" 2>/dev/null || true

# Pin Node.js 20 (matching .nvmrc) when installed via nvm so `npm test` (`node --test tests/`) works cleanly.
NODE20_DIR="$(ls -d /opt/nvm/versions/node/v20.* 2>/dev/null | sort -V | tail -n 1 || true)"
if [ -n "$NODE20_DIR" ] && [ -d "$NODE20_DIR/bin" ]; then
  NODE20_LINE="export PATH=\"$NODE20_DIR/bin:\$PATH\""
  grep -qxF "$NODE20_LINE" "$HOME/.bashrc" || echo "$NODE20_LINE" >> "$HOME/.bashrc"
  export PATH="$NODE20_DIR/bin:$PATH"
fi

# Install ffmpeg for finishing renders and worker pipelines if missing.
if ! command -v ffmpeg >/dev/null 2>&1; then
  sudo apt-get update -qq
  sudo DEBIAN_FRONTEND=noninteractive apt-get install -y -qq --no-install-recommends ffmpeg
fi

# Install Next.js / Node.js control plane dependencies.
npm install --no-audit --no-fund

# Set up Python virtualenv outside the repo so `npm run syntax` and `npm run audit:package` do not scan site-packages.
VENV_DIR="$HOME/.venvs/opamon"
mkdir -p "$HOME/.venvs"
if [ ! -x "$VENV_DIR/bin/python3" ]; then
  python3 -m venv "$VENV_DIR"
fi
"$VENV_DIR/bin/pip" install --no-input -q \
  -r finish/requirements.txt \
  -r workers/server/requirements.txt \
  -r mcp/requirements.txt \
  -r agents/deepagents/requirements.txt

VENV_LINE="export PATH=\"$VENV_DIR/bin:\$PATH\""
grep -qxF "$VENV_LINE" "$HOME/.bashrc" || echo "$VENV_LINE" >> "$HOME/.bashrc"
export PATH="$VENV_DIR/bin:$PATH"

# Install Flutter mobile scaffold dependencies when Flutter is available.
if command -v flutter >/dev/null 2>&1 && [ -f "mobile/flutter_app/pubspec.yaml" ]; then
  flutter pub get --directory=mobile/flutter_app
fi
