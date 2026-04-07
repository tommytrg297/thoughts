#!/bin/bash
# Compiles thoughts into standalone binaries for all platforms.
# Run: bash scripts/compile.sh
# Output: dist/thoughts-<os>-<arch>

set -euo pipefail

mkdir -p dist

echo "Building for macOS (Apple Silicon)..."
bun build --compile --target=bun-darwin-arm64 index.ts --outfile dist/thoughts-darwin-arm64

echo "Building for macOS (Intel)..."
bun build --compile --target=bun-darwin-x64 index.ts --outfile dist/thoughts-darwin-x64

echo "Building for Linux (x64)..."
bun build --compile --target=bun-linux-x64 index.ts --outfile dist/thoughts-linux-x64

echo "Building for Linux (ARM64)..."
bun build --compile --target=bun-linux-arm64 index.ts --outfile dist/thoughts-linux-arm64

echo ""
echo "Done. Binaries in ./dist:"
ls -lh dist/
