#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
PKG_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"
if [ ! -f "$PKG_ROOT/dist-cli/apidacs.cjs" ]; then
  PKG_ROOT="$(cd "$SCRIPT_DIR" && pwd)"
fi

PREFIX="${APIDACS_PREFIX:-/usr/local}"
if [ ! -w "$PREFIX/bin" ] 2>/dev/null; then
  PREFIX="$HOME/.local"
fi

BIN_DIR="$PREFIX/bin"
LIB_DIR="$PREFIX/lib/apidacs"
APP_DIR="/Applications/APIDACS.app"
if [ ! -w "/Applications" ]; then
  APP_DIR="$HOME/Applications/APIDACS.app"
fi

if [ "${APIDACS_SKIP_NODE_CHECK:-0}" != "1" ] && [ ! -f "$PKG_ROOT/dist-executables/apidacs-macos-$(uname -m)" ]; then
  if ! command -v node >/dev/null 2>&1; then
    echo "Error: Node.js >= 22.5.0 is required but 'node' was not found in PATH." >&2
    echo "Install via 'brew install node@22' or https://nodejs.org/ (see requirements.txt)." >&2
    exit 1
  fi
  NODE_OK="$(node -e 'const [maj,min]=process.versions.node.split(".").map(Number); process.stdout.write((maj>22||(maj===22&&min>=5))?"1":"0")')"
  if [ "$NODE_OK" != "1" ]; then
    echo "Error: Found Node.js $(node -v), but Node.js >= 22.5.0 is required (see requirements.txt)." >&2
    exit 1
  fi
fi

echo "Installing APIDACS CLI to $BIN_DIR ..."
mkdir -p "$BIN_DIR" "$LIB_DIR"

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

NATIVE_BIN="$PKG_ROOT/dist-executables/apidacs-macos-$(uname -m)"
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

# Create APIDACS.app wrapper in Applications (embeds assets/icons/icon.icns when present)
mkdir -p "$APP_DIR/Contents/MacOS" "$APP_DIR/Contents/Resources"
cat > "$APP_DIR/Contents/MacOS/APIDACS" <<EOF
#!/usr/bin/env sh
exec "$BIN_DIR/apidacs" serve --port 3400 --desktop --open
EOF
chmod 755 "$APP_DIR/Contents/MacOS/APIDACS"

ICON_LINE=""
if [ -f "$PKG_ROOT/assets/icons/icon.icns" ]; then
  cp "$PKG_ROOT/assets/icons/icon.icns" "$APP_DIR/Contents/Resources/icon.icns"
  ICON_LINE="<key>CFBundleIconFile</key><string>icon.icns</string>"
fi

cat > "$APP_DIR/Contents/Info.plist" <<EOF
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>CFBundleExecutable</key><string>APIDACS</string>
  <key>CFBundleIdentifier</key><string>com.apidacs.integrity</string>
  <key>CFBundleName</key><string>APIDACS</string>
  <key>CFBundleVersion</key><string>1.0.0</string>
  <key>CFBundleShortVersionString</key><string>1.0.0</string>
  <key>CFBundlePackageType</key><string>APPL</string>
  $ICON_LINE
</dict>
</plist>
EOF

echo "Installed apidacs & integrity to $BIN_DIR and app bundle to $APP_DIR"
echo "Ensure $BIN_DIR is in your PATH, then run: apidacs --help"
