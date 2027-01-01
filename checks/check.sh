#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

node "$ROOT_DIR/checks/metadata-gate.mjs" "$ROOT_DIR"
node "$ROOT_DIR/checks/prose-gate.mjs" "$ROOT_DIR"
node "$ROOT_DIR/checks/registry-gate.mjs" "$ROOT_DIR"
node "$ROOT_DIR/checks/expression-gate.mjs" "$ROOT_DIR"
node "$ROOT_DIR/checks/living-gate.mjs" "$ROOT_DIR"
node "$ROOT_DIR/checks/ecosystem-parity.mjs" "$ROOT_DIR"

echo "ALL SYNTROPHIC CENTRAL REPO GATES GREEN."
