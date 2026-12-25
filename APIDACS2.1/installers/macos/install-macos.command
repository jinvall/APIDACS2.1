#!/usr/bin/env bash
# APIDACS v2.1 One-Click macOS Installer
# Double-click install-macos.command (or run: ./install-macos.command)
# Installs Node.js (if missing), installs dependencies, builds APIDACS,
# installs to ~/Library/Application Support/APIDACS, creates APIDACS.app in
# /Applications, starts the backend (reusing any running instance) and opens
# the GUI. The installed application does not depend on this repository.
set -euo pipefail

VERSION="2.1.0"
MIN_NODE_MAJOR=22
MIN_NODE_MINOR=5
PORT=3400
URL="http://127.0.0.1:${PORT}"

log() { echo "[APIDACS] $*"; }
err() { echo "[APIDACS ERROR] $*" >&2; }

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PACKAGE_ROOT="$(cd "${SCRIPT_DIR}/../.." && pwd)"

echo "================================================"
echo "  APIDACS v${VERSION} - One-Click Installer (macOS)"
echo "================================================"
echo ""

ARCH="$(uname -m)"
case "$ARCH" in
  arm64|aarch64) NODE_ARCH="arm64" ;;
  x86_64|amd64) NODE_ARCH="x64" ;;
  *) err "Unsupported architecture: $ARCH"; exit 1 ;;
esac
log "Architecture: $ARCH (Node.js ${NODE_ARCH})"

node_version_ok() {
  command -v node >/dev/null 2>&1 || return 1
  node -e "const [m,n]=process.versions.node.split('.').map(Number); process.exit((m>${MIN_NODE_MAJOR}||(m===${MIN_NODE_MAJOR}&&n>=$MIN_NODE_MINOR))?0:1)" 2>/dev/null
}

echo "[1/6] Checking Node.js..."
NODE_OK=0
if node_version_ok; then
  log "Node.js $(node -v) already installed (>= ${MIN_NODE_MAJOR}.${MIN_NODE_MINOR})."
  NODE_OK=1
else
  if command -v node >/dev/null 2>&1; then
    log "Node.js $(node -v) is too old. Upgrading..."
  else
    log "Node.js not found. Installing..."
  fi
fi

install_node_brew() {
  command -v brew >/dev/null 2>&1 || return 1
  log "Installing Node.js via Homebrew..."
  brew install node@22 >/dev/null 2>&1 || true
  export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
  node_version_ok
}

install_node_tarball() {
  local tmp_dir url node_bin_dir install_bin
  tmp_dir="$(mktemp -d)"
  url="https://nodejs.org/dist/v22.12.0/node-v22.12.0-darwin-${NODE_ARCH}.tar.xz"
  log "Downloading Node.js 22.12.0 from nodejs.org (this may take a minute)..."
  command -v curl >/dev/null 2>&1 || { err "curl is required to auto-install Node.js."; return 1; }
  curl -L --fail --silent --show-error "$url" -o "$tmp_dir/node.tar.xz" || return 1
  tar -xJf "$tmp_dir/node.tar.xz" -C "$tmp_dir" || return 1
  node_bin_dir="$(find "$tmp_dir" -maxdepth 1 -name 'node-*' -type d | head -1)/bin"
  install_bin="/usr/local/bin"
  [ -w "$install_bin" ] || { install_bin="$HOME/.local/bin"; mkdir -p "$install_bin"; }
  ln -sf "$node_bin_dir/node" "$install_bin/node"
  ln -sf "$node_bin_dir/npm" "$install_bin/npm" 2>/dev/null || true
  export PATH="$install_bin:$PATH"
  log "Node.js installed to $install_bin"
  return 0
}

if [ "$NODE_OK" != "1" ]; then
  if install_node_brew && node_version_ok; then
    log "Node.js installed via Homebrew."
    NODE_OK=1
  fi
fi

if [ "$NODE_OK" != "1" ]; then
  if install_node_tarball && node_version_ok; then
    NODE_OK=1
  fi
fi

if [ "$NODE_OK" != "1" ]; then
  err "Node.js >= ${MIN_NODE_MAJOR}.${MIN_NODE_MINOR} could not be installed automatically."
  err "Install Node.js from https://nodejs.org/ and re-run this installer."
  exit 1
fi

export PATH="$HOME/.local/bin:/opt/homebrew/bin:/usr/local/bin:$PATH"
log "Node.js ready: $(node -v)"

echo "[2/6] Preparing APIDACS (npm install + build)..."
(
  cd "$PACKAGE_ROOT"
  npm install --no-audit --no-fund
  npm run build
)
if [ ! -f "$PACKAGE_ROOT/dist-cli/apidacs.cjs" ]; then
  err "APIDACS CLI (dist-cli/apidacs.cjs) missing after build."
  exit 1
fi
if [ ! -f "$PACKAGE_ROOT/dist-cli/server.cjs" ]; then
  err "APIDACS server bundle (dist-cli/server.cjs) missing after build."
  exit 1
fi
log "APIDACS CLI and server ready."

echo "[3/6] Installing APIDACS..."
INSTALL_DIR="$HOME/Library/Application Support/APIDACS"
BIN_DIR="$INSTALL_DIR/bin"
LIB_DIR="$INSTALL_DIR/dist-cli"
WEB_SRC="$PACKAGE_ROOT/dist"

mkdir -p "$BIN_DIR" "$LIB_DIR"

cp "$PACKAGE_ROOT/dist-cli/apidacs.cjs" "$LIB_DIR/apidacs.cjs"
chmod 755 "$LIB_DIR/apidacs.cjs"
cp "$PACKAGE_ROOT/dist-cli/server.cjs" "$LIB_DIR/server.cjs"
chmod 755 "$LIB_DIR/server.cjs"

if [ -d "$WEB_SRC" ] && [ -f "$WEB_SRC/index.html" ]; then
  WEB_DEST="$INSTALL_DIR/web"
  rm -rf "$WEB_DEST"
  cp -r "$WEB_SRC" "$WEB_DEST"
fi

cat > "$BIN_DIR/apidacs" <<EOF
#!/usr/bin/env bash
exec node --no-warnings "$LIB_DIR/apidacs.cjs" "\$@"
EOF
chmod 755 "$BIN_DIR/apidacs"

PROFILE_FILE="$HOME/.zprofile"
[ -f "$HOME/.bash_profile" ] && PROFILE_FILE="$HOME/.bash_profile"
if ! grep -q 'APIDACS' "$PROFILE_FILE" 2>/dev/null; then
  echo '' >> "$PROFILE_FILE"
  echo '# APIDACS' >> "$PROFILE_FILE"
  echo "export PATH=\"$BIN_DIR:\$PATH\"" >> "$PROFILE_FILE"
fi
export PATH="$BIN_DIR:$PATH"

log "Installed to $INSTALL_DIR"

echo "[4/6] Creating APIDACS.app..."
APP_DIR="/Applications/APIDACS.app"
if [ ! -w "/Applications" ]; then
  APP_DIR="$HOME/Applications/APIDACS.app"
fi
mkdir -p "$APP_DIR/Contents/MacOS" "$APP_DIR/Contents/Resources"

cat > "$APP_DIR/Contents/MacOS/APIDACS" <<EOF
#!/usr/bin/env bash
exec "$BIN_DIR/apidacs" serve --port ${PORT} --desktop --open
EOF
chmod 755 "$APP_DIR/Contents/MacOS/APIDACS"

ICON_LINE=""
ICON_SRC="$PACKAGE_ROOT/assets/icons/icon.icns"
if [ -f "$ICON_SRC" ]; then
  cp "$ICON_SRC" "$APP_DIR/Contents/Resources/icon.icns"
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
  <key>CFBundleVersion</key><string>${VERSION}</string>
  <key>CFBundleShortVersionString</key><string>${VERSION}</string>
  <key>CFBundlePackageType</key><string>APPL</string>
  ${ICON_LINE}
</dict>
</plist>
EOF

log "App bundle at $APP_DIR"

echo "[5/6] Starting APIDACS backend..."
if curl -sf "$URL/api/health" >/dev/null 2>&1; then
  log "APIDACS is already running at $URL — reusing existing instance."
else
  nohup "$BIN_DIR/apidacs" serve --port "$PORT" --desktop > "$INSTALL_DIR/server.log" 2>&1 &
  SERVER_PID=$!
  echo "$SERVER_PID" > "$INSTALL_DIR/apidacs.pid"
  log "Server PID: $SERVER_PID"

  READY=0
  for i in $(seq 1 60); do
    if curl -sf "$URL/api/health" >/dev/null 2>&1; then
      READY=1
      break
    fi
    sleep 0.5
  done

  if [ "$READY" != "1" ]; then
    err "APIDACS backend did not respond at $URL within 30 seconds."
    err "See $INSTALL_DIR/server.log for details."
    exit 1
  fi
  log "APIDACS backend ready at $URL"
fi

echo "[6/6] Validating installation and opening GUI..."
if ! curl -sf "$URL/api/health" >/dev/null 2>&1; then
  err "APIDACS backend is not responding at $URL."
  exit 1
fi
if [ ! -x "$BIN_DIR/apidacs" ] || [ ! -f "$LIB_DIR/server.cjs" ] || [ ! -f "$INSTALL_DIR/web/index.html" ]; then
  err "Installed APIDACS files are missing or incomplete."
  exit 1
fi
log "Installation validated: backend + GUI are running at $URL"

open "$URL" >/dev/null 2>&1 || log "Open $URL in your browser."

echo ""
echo "================================================"
echo "  APIDACS v${VERSION} installation complete!"
echo "  Backend:  $URL"
echo "  GUI:      $URL"
echo "  Launch:   open /Applications/APIDACS.app"
echo "  Location: $INSTALL_DIR"
echo "================================================"
