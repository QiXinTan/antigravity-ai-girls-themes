#!/usr/bin/env bash
set -euo pipefail

SRC_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DEST_ROOT="${HOME}/.gemini/config/plugins"
DEST_DIR="${DEST_ROOT}/ai-girls-themes"

mkdir -p "${DEST_ROOT}"
rm -rf "${DEST_DIR}" "${DEST_ROOT}/gemini-cat-theme"
mkdir -p "${DEST_DIR}"

cp -R "${SRC_DIR}/plugin.json" "${SRC_DIR}/README.md" "${SRC_DIR}/NOTICE.md" \
      "${SRC_DIR}/ASSETS.md" "${SRC_DIR}/LICENSE" "${SRC_DIR}/CLAUDE.md" \
      "${SRC_DIR}/themes" "${SRC_DIR}/assets" \
      "${DEST_DIR}/"
cp "${SRC_DIR}/.claudeignore" "${DEST_DIR}/.claudeignore" 2>/dev/null || true

echo "✅ Installed AI-Girls 4K & Live Theme Pack (10 Series · 20 Themes) to: ${DEST_DIR}"
echo "👉 Open Google Antigravity -> Settings > Appearance > Preset and click Apply!"
