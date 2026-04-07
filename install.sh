#!/bin/bash
set -euo pipefail

REPO="tommytrg297/thoughts" 
BIN_NAME="thoughts"
INSTALL_DIR="/usr/local/bin"

# ─── Detect OS and architecture ─────────────────────────────────
OS=$(uname -s | tr '[:upper:]' '[:lower:]')
ARCH=$(uname -m)

case "$ARCH" in
  x86_64)          ARCH="x64" ;;
  arm64|aarch64)   ARCH="arm64" ;;
  *)
    echo "Error: Unsupported architecture: $ARCH"
    exit 1
    ;;
esac

case "$OS" in
  linux|darwin) ;;
  *)
    echo "Error: Unsupported OS: $OS (Windows not yet supported)"
    exit 1
    ;;
esac

BINARY="${BIN_NAME}-${OS}-${ARCH}"
URL="https://github.com/${REPO}/releases/latest/download/${BINARY}"

# ─── Download ────────────────────────────────────────────────────
echo "Downloading ${BIN_NAME} for ${OS}/${ARCH}..."
curl -fsSL "$URL" -o "/tmp/${BIN_NAME}"
chmod +x "/tmp/${BIN_NAME}"

# ─── Install ─────────────────────────────────────────────────────
# Try /usr/local/bin first, fall back to ~/.local/bin (no sudo needed)
if [ -w "$INSTALL_DIR" ]; then
  mv "/tmp/${BIN_NAME}" "${INSTALL_DIR}/${BIN_NAME}"
else
  INSTALL_DIR="$HOME/.local/bin"
  mkdir -p "$INSTALL_DIR"
  mv "/tmp/${BIN_NAME}" "${INSTALL_DIR}/${BIN_NAME}"
  echo "Note: installed to ${INSTALL_DIR} — make sure it's in your PATH."
  echo "  Add this to your ~/.zshrc or ~/.bashrc:"
  echo "  export PATH=\"\$HOME/.local/bin:\$PATH\""
fi

echo ""
echo "✓ ${BIN_NAME} installed to ${INSTALL_DIR}/${BIN_NAME}"
echo "  Run: ${BIN_NAME} --help"
