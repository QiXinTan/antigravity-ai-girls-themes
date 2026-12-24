#!/usr/bin/env bash
set -euo pipefail

SRC_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DEST_ROOT="${HOME}/.gemini/config/plugins"
DEST_DIR="${DEST_ROOT}/ai-girls-themes"

mkdir -p "${DEST_ROOT}"
rm -rf "${DEST_DIR}" "${DEST_ROOT}/gemini-cat-theme"
mkdir -p "${DEST_DIR}/mcp-app"

cp -R "${SRC_DIR}/plugin.json" "${SRC_DIR}/mcp_config.json" "${SRC_DIR}/bin" \
      "${SRC_DIR}/README.md" "${SRC_DIR}/NOTICE.md" \
      "${SRC_DIR}/ASSETS.md" "${SRC_DIR}/LICENSE" "${SRC_DIR}/CLAUDE.md" \
      "${SRC_DIR}/themes" "${SRC_DIR}/assets" "${SRC_DIR}/docs" \
      "${DEST_DIR}/"
cp -R "${SRC_DIR}/mcp-app/dist" "${DEST_DIR}/mcp-app/dist"
cp "${SRC_DIR}/.claudeignore" "${DEST_DIR}/.claudeignore" 2>/dev/null || true
chmod +x "${DEST_DIR}/bin/theme-switcher-server" 2>/dev/null || true

echo "✅ Installed AI-Girls 4K AI-Restored Theme Pack v1.6.0 (15 Series · 32 Themes incl. 4 Chibi Mochi Series + 1-Click Switcher) to: ${DEST_DIR}"
echo "👉 Click 'AI 娘主题切换' in the Left Sidebar or Side Pane '+' menu to hot-swap themes & clarity in 1 click!"
