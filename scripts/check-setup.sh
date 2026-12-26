#!/usr/bin/env bash
# Run from the repository root in Git Bash.
set -eu
for tool in node npm git docker openssl; do
  command -v "$tool" >/dev/null || { echo "Missing: $tool"; exit 1; }
done
node -e 'if (parseInt(process.versions.node) < 24) { console.error("Use Node.js 24 or later"); process.exit(1); }'
docker compose version
docker info >/dev/null || { echo "Start Docker Desktop and retry"; exit 1; }
echo "Ready for ChAMP Calendar ($(node -v))"
