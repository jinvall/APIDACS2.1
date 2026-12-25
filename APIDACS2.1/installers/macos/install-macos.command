#!/usr/bin/env bash
# APIDACS One-Click macOS Installer
# Double-click install-macos.command (or right-click -> Open)
# Installs Node.js (if missing), builds APIDACS, creates .app, opens GUI.

set -euo pipefail

echo "================================================"
echo "  APIDACS v1.0.0 - One-Click Installer (macOS)"
echo "================================================"
echo ""

# --- Resolve package root ---
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PACKAGE_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
echo "Package root: $PACKAGE_ROOT"

# --- Step 1: Ensure Node.js >= 22.5.0 ---
echo "[1/5] Checking Node.js..."
NODE_OK=0
if command -v node >/dev/null 2>&1; then
  NODE_VER_OK="$(node -e 'const [m,n]=process.versions.node.split(".").map(Number); process.stdout.write((m>22||(m===22&&n>=5))?"1":"0")')"
  if [ "$NODE_VER_OK" = "1" ]; then
    echo "  Node.js $(node -v) already installed."
    NODE_OK=1
  else
    echo "  Node.js $(node -v) too old. Upgrading..."
  fi
else
  echo "  Node.js not found. Installing..."
fi

if [ "$NODE_OK" != "1" ]; then
  # Try Homebrew
  if command -v brew >/dev/null 2>&1; then
    echo "  Installing Node.js via Homebrew..."
    brew install node@22 || true
    export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
    if command -v node >/dev/null 2>&1; then
      NODE_VER_OK="$(node -e 'const [m,n]=process.versions.node.split(".").map(Number); process.stdout.write((m>22||(m===22&&n>=5))?"1":"0")')"
      if [ "$NODE_VER_OK" = "1" ]; then
        echo "  Node.js installed via Homebrew."
        NODE_OK=1
      fi
    fi
  fi

  # Direct download fallback
  if [ "$NODE_OK" != "1" ]; then
    echo "  Downloading Node.js 22.12.0 (this may take a minute)..."
    TMPDIR_NODE="$(mktemp -d)"
    ARCH="$(uname -m)"
    if [ "$ARCH" = "arm64" ]; then
      NODE_URL="https://nodejs.org/dist/v22.12.0/node-v22.12.0-darwin-arm64.tar.xz"
    else
      NODE_URL="https://nodejs.org/dist/v22.12.0/node-v22.12.0-darwin-x64.tar.xz"
    fi
    if command -v curl >/dev/null 2>&1; then
      curl -L -sS "$NODE_URL" -o "$TMPDIR_NODE/node.tar.xz"
    else
      echo "  curl not available. Cannot auto-install Node.js." >&2
      exit 1
    fi
    tar -xJf "$TMPDIR_NODE/node.tar.xz" -C "$TMPDIR_NODE"
    NODE_BIN_DIR="$(find "$TMPDIR_NODE" -maxdepth 1 -name 'node-*' -type d | head -1)/bin"
    NODE_EXE="$NODE_BIN_DIR/node"
    if [ -x "$NODE_EXE" ]; then
      # Symlink into /usr/local/bin (or ~/.local/bin)
      INSTALL_BIN="/usr/local/bin"
      if [ ! -w "$INSTALL_BIN" ]; then
        INSTALL_BIN="$HOME/.local/bin"
        mkdir -p "$INSTALL_BIN"
      fi
      ln -sf "$NODE_EXE" "$INSTALL_BIN/node"
      ln -sf "$NODE_BIN_DIR/npm" "$INSTALL_BIN/npm" 2>/dev/null || true
      export PATH="$INSTALL_BIN:$PATH"
      echo "  Node.js installed to $INSTALL_BIN"
      NODE_OK=1
    fi
  fi
fi

if [ "$NODE_OK" != "1" ]; then
  echo "  ERROR: Node.js >= 22.5.0 could not be installed automatically." >&2
  echo "  Install Node.js from https://nodejs.org/ and re-run this installer." >&2
  exit 1
fi

echo "  Node.js ready: $(node -v)"

# --- Step 2: Ensure dependencies installed & CLI built ---
echo "[2/5] Preparing APIDACS (npm install + build)..."
CLI="$PACKAGE_ROOT/dist-cli/apidacs.cjs"
SERVER="$PACKAGE_ROOT/dist-cli/server.cjs"
NEED_BUILD=0
if [ ! -f "$CLI" ] || [ ! -f "$SERVER" ]; then
  NEED_BUILD=1
fi

if [ "$NEED_BUILD" = "1" ]; then
  echo "  Running npm install..."
  (cd "$PACKAGE_ROOT" && npm install --no-audit --no-fund)
  echo "  Running npm run build..."
  (cd "$PACKAGE_ROOT" && npm run build)
fi

if [ ! -f "$CLI" ]; then
  echo "  ERROR: APIDACS CLI missing after build." >&2
  exit 1
fi
echo "  APIDACS CLI ready."

# --- Step 3: Install APIDACS files ---
echo "[3/5] Installing APIDACS..."
INSTALL_DIR="$HOME/Library/Application Support/APIDACS"
BIN_DIR="$INSTALL_DIR/bin"
LIB_DIR="$INSTALL_DIR/dist-cli"
WEB_SRC="$PACKAGE_ROOT/dist"
if [ ! -f "$WEB_SRC/index.html" ]; then WEB_SRC="$PACKAGE_ROOT/web"; fi

mkdir -p "$BIN_DIR" "$LIB_DIR"

cp "$PACKAGE_ROOT/dist-cli/apidacs.cjs" "$LIB_DIR/apidacs.cjs"
chmod 755 "$LIB_DIR/apidacs.cjs"
if [ -f "$PACKAGE_ROOT/dist-cli/server.cjs" ]; then
  cp "$PACKAGE_ROOT/dist-cli/server.cjs" "$LIB_DIR/server.cjs"
  chmod 755 "$LIB_DIR/server.cjs"
fi

if [ -d "$WEB_SRC" ] && [ -f "$WEB_SRC/index.html" ]; then
  WEB_DEST="$INSTALL_DIR/web"
  rm -rf "$WEB_DEST"
  cp -R "$WEB_SRC" "$WEB_DEST"
fi

# Wrapper script
cat > "$BIN_DIR/apidacs" <<EOF
#!/usr/bin/env bash
exec node --no-warnings "$LIB_DIR/apidacs.cjs" "\$@"
EOF
chmod 755 "$BIN_DIR/apidacs"

# Add to PATH (shell profile)
PROFILE_FILE="$HOME/.zprofile"
if [ ! -f "$PROFILE_FILE" ]; then PROFILE_FILE="$HOME/.bash_profile"; fi
if ! grep -q 'APIDACS/bin' "$PROFILE_FILE" 2>/dev/null; then
  echo '' >> "$PROFILE_FILE"
  echo '# APIDACS' >> "$PROFILE_FILE"
  echo "export PATH=\"$BIN_DIR:\$PATH\"" >> "$PROFILE_FILE"
fi
export PATH="$BIN_DIR:$PATH"

echo "  Installed to $INSTALL_DIR"

# --- Step 4: Create .app bundle ---
echo "[4/5] Creating APIDACS.app..."
APP_DIR="/Applications/APIDACS.app"
if [ ! -w "/Applications" ]; then
  APP_DIR="$HOME/Applications/APIDACS.app"
fi
mkdir -p "$APP_DIR/Contents/MacOS" "$APP_DIR/Contents/Resources"

cat > "$APP_DIR/Contents/MacOS/APIDACS" <<EOF
#!/usr/bin/env bash
exec "$BIN_DIR/apidacs" serve --port 3400 --desktop --open
EOF
chmod 755 "$APP_DIR/Contents/MacOS/APIDACS"

ICON_LINE=""
if [ -f "$PACKAGE_ROOT/assets/icons/icon.icns" ]; then
  cp "$PACKAGE_ROOT/assets/icons/icon.icns" "$APP_DIR/Contents/Resources/icon.icns"
  ICON_LINE='<key>CFBundleIconFile</key><string>icon.icns</string>'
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

echo "  App bundle at $APP_DIR"

# --- Step 5: Start server + open GUI ---
echo "[5/5] Starting APIDACS GUI..."
PORT=3400
URL="http://127.0.0.1:$PORT"

# Start server in background (detached)
nohup "$BIN_DIR/apidacs" serve --port "$PORT" --desktop > "$INSTALL_DIR/server.log" 2>&1 &
SERVER_PID=$!
echo "  Server PID: $SERVER_PID"

# Wait for server to be ready
echo "  Waiting for APIDACS to start..."
READY=0
for i in $(seq 1 30); do
  sleep 0.5
  if curl -sf "$URL/api/health" >/dev/null 2>&1; then
    READY=1
    break
  fi
done

if [ "$READY" = "1" ]; then
  echo "  APIDACS ready at $URL"
  open "$URL"
  # Also open the .app so it appears in dock
  open "$APP_DIR"
else
  echo "  Server did not respond in time. Open $URL manually." >&2
fi

echo ""
echo "================================================"
echo "  APIDACS installation complete!"
echo "  Launch anytime: open /Applications/APIDACS.app"
echo "================================================"
