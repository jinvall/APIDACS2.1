#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
PKG_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"
if [ ! -f "$PKG_ROOT/dist-cli/apidacs.cjs" ]; then
  PKG_ROOT="$(cd "$SCRIPT_DIR" && pwd)"
fi

if [ "$(id -u)" -eq 0 ]; then
  PREFIX="${APIDACS_PREFIX:-/usr/local}"
  APPS_DIR="/usr/share/applications"
  ICON_DIR="/usr/share/icons/hicolor/512x512/apps"
else
  PREFIX="${APIDACS_PREFIX:-$HOME/.local}"
  APPS_DIR="$HOME/.local/share/applications"
  ICON_DIR="$HOME/.local/share/icons/hicolor/512x512/apps"
fi

BIN_DIR="$PREFIX/bin"
LIB_DIR="$PREFIX/lib/apidacs"

if [ "${APIDACS_SKIP_NODE_CHECK:-0}" != "1" ] && [ ! -f "$PKG_ROOT/dist-executables/apidacs-linux-$(uname -m | sed 's/x86_64/x64/')" ]; then
  if ! command -v node >/dev/null 2>&1; then
    echo "Error: Node.js >= 22.5.0 is required but 'node' was not found in PATH." >&2
    echo "Install Node.js 22+ from https://nodejs.org/ (or see requirements.txt)." >&2
    echo "To stage files without Node.js, re-run with APIDACS_SKIP_NODE_CHECK=1." >&2
    exit 1
  fi
  NODE_OK="$(node -e 'const [maj,min]=process.versions.node.split(".").map(Number); process.stdout.write((maj>22||(maj===22&&min>=5))?"1":"0")')"
  if [ "$NODE_OK" != "1" ]; then
    echo "Error: Found Node.js $(node -v), but Node.js >= 22.5.0 is required (see requirements.txt)." >&2
    exit 1
  fi
fi

echo "Installing APIDACS to $PREFIX ..."
mkdir -p "$BIN_DIR" "$LIB_DIR" "$APPS_DIR" "$ICON_DIR"

cp "$PKG_ROOT/dist-cli/apidacs.cjs" "$LIB_DIR/apidacs.cjs"
chmod 755 "$LIB_DIR/apidacs.cjs"
if [ -f "$PKG_ROOT/dist-cli/server.cjs" ]; then
  cp "$PKG_ROOT/dist-cli/server.cjs" "$LIB_DIR/server.cjs"
  chmod 755 "$LIB_DIR/server.cjs"
fi
if [ -d "$PKG_ROOT/web" ] && [ -f "$PKG_ROOT/web/index.html" ]; then
  rm -rf "$LIB_DIR/web"
  cp -R "$PKG_ROOT/web" "$LIB_DIR/web"
elif [ -d "$PKG_ROOT/dist" ] && [ -f "$PKG_ROOT/dist/index.html" ]; then
  rm -rf "$LIB_DIR/web"
  cp -R "$PKG_ROOT/dist" "$LIB_DIR/web"
fi
if [ -f "$PKG_ROOT/requirements.txt" ]; then
  cp "$PKG_ROOT/requirements.txt" "$LIB_DIR/requirements.txt"
  chmod 644 "$LIB_DIR/requirements.txt"
fi

ARCH="$(uname -m)"
[ "$ARCH" = "x86_64" ] && ARCH="x64"
NATIVE_BIN="$PKG_ROOT/dist-executables/apidacs-linux-$ARCH"
if [ -f "$NATIVE_BIN" ]; then
  cp "$NATIVE_BIN" "$BIN_DIR/apidacs"
  cp "$NATIVE_BIN" "$BIN_DIR/integrity"
else
  cat > "$BIN_DIR/apidacs" <<EOF
#!/usr/bin/env sh
exec node --no-warnings "$LIB_DIR/apidacs.cjs" "\$@"
EOF
  cp "$BIN_DIR/apidacs" "$BIN_DIR/integrity"
fi
chmod 755 "$BIN_DIR/apidacs" "$BIN_DIR/integrity"

if [ -f "$PKG_ROOT/installers/linux/apidacs.desktop" ]; then
  cp "$PKG_ROOT/installers/linux/apidacs.desktop" "$APPS_DIR/apidacs.desktop"
  if [ "$(id -u)" -ne 0 ] && [ -d "$HOME/Desktop" ]; then
    cp "$PKG_ROOT/installers/linux/apidacs.desktop" "$HOME/Desktop/apidacs.desktop"
    chmod +x "$HOME/Desktop/apidacs.desktop"
  fi
fi
if [ -f "$PKG_ROOT/assets/icons/icon.png" ]; then
  cp "$PKG_ROOT/assets/icons/icon.png" "$ICON_DIR/apidacs.png"
fi

echo "APIDACS installed to $BIN_DIR (apidacs, integrity)."
