#!/usr/bin/env bash
# APIDACS One-Click Linux Installer
# Double-click install-linux.sh (or run: ./install-linux.sh)
# Installs Node.js (if missing), builds APIDACS, creates desktop icon, opens GUI.

set -euo pipefail

echo "================================================"
echo "  APIDACS v1.0.0 - One-Click Installer (Linux)"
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

install_node_distro() {
  if command -v apt-get >/dev/null 2>&1; then
    echo "  Installing Node.js via apt..."
    sudo apt-get update -qq
    sudo apt-get install -y -qq nodejs npm || return 1
    return 0
  elif command -v dnf >/dev/null 2>&1; then
    echo "  Installing Node.js via dnf..."
    sudo dnf install -y nodejs npm || return 1
    return 0
  elif command -v yum >/dev/null 2>&1; then
    echo "  Installing Node.js via yum..."
    sudo yum install -y nodejs npm || return 1
    return 0
  elif command -v apk >/dev/null 2>&1; then
    echo "  Installing Node.js via apk..."
    sudo apk add nodejs npm || return 1
    return 0
  elif command -v pacman >/dev/null 2>&1; then
    echo "  Installing Node.js via pacman..."
    sudo pacman -Sy --noconfirm nodejs npm || return 1
    return 0
  fi
  return 1
}

if [ "$NODE_OK" != "1" ]; then
  if install_node_distro; then
    NODE_VER_OK="$(node -e 'const [m,n]=process.versions.node.split(".").map(Number); process.stdout.write((m>22||(m===22&&n>=5))?"1":"0")' 2>/dev/null || echo 0)"
    if [ "$NODE_VER_OK" = "1" ]; then
      echo "  Node.js installed via distro package manager."
      NODE_OK=1
    fi
  fi
fi

# Direct download fallback (Node.js official binary tarball)
if [ "$NODE_OK" != "1" ]; then
  echo "  Downloading Node.js 22.12.0 (this may take a minute)..."
  TMPDIR_NODE="$(mktemp -d)"
  ARCH="$(uname -m)"
  case "$ARCH" in
    x86_64) NODE_ARCH="x64" ;;
    aarch64|arm64) NODE_ARCH="arm64" ;;
    *) echo "  Unsupported architecture: $ARCH" >&2; exit 1 ;;
  esac
  NODE_URL="https://nodejs.org/dist/v22.12.0/node-v22.12.0-linux-$NODE_ARCH.tar.xz"
  if command -v curl >/dev/null 2>&1; then
    curl -L -sS "$NODE_URL" -o "$TMPDIR_NODE/node.tar.xz"
  elif command -v wget >/dev/null 2>&1; then
    wget -q "$NODE_URL" -O "$TMPDIR_NODE/node.tar.xz"
  else
    echo "  curl/wget not available. Cannot auto-install Node.js." >&2
    exit 1
  fi
  tar -xJf "$TMPDIR_NODE/node.tar.xz" -C "$TMPDIR_NODE"
  NODE_BIN_DIR="$(find "$TMPDIR_NODE" -maxdepth 1 -name 'node-*' -type d | head -1)/bin"
  INSTALL_BIN="$HOME/.local/bin"
  mkdir -p "$INSTALL_BIN"
  ln -sf "$NODE_BIN_DIR/node" "$INSTALL_BIN/node"
  ln -sf "$NODE_BIN_DIR/npm" "$INSTALL_BIN/npm" 2>/dev/null || true
  export PATH="$INSTALL_BIN:$PATH"
  echo "  Node.js installed to $INSTALL_BIN"
  NODE_OK=1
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
INSTALL_DIR="$HOME/.local/lib/apidacs"
BIN_DIR="$HOME/.local/bin"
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

cat > "$BIN_DIR/apidacs" <<EOF
#!/usr/bin/env bash
exec node --no-warnings "$LIB_DIR/apidacs.cjs" "\$@"
EOF
chmod 755 "$BIN_DIR/apidacs"

# Add to PATH in shell profile
PROFILE_FILE="$HOME/.bashrc"
if [ -f "$HOME/.zshrc" ]; then PROFILE_FILE="$HOME/.zshrc"; fi
if ! grep -q 'APIDACS' "$PROFILE_FILE" 2>/dev/null; then
  echo '' >> "$PROFILE_FILE"
  echo '# APIDACS' >> "$PROFILE_FILE"
  echo "export PATH=\"$BIN_DIR:\$PATH\"" >> "$PROFILE_FILE"
fi
export PATH="$BIN_DIR:$PATH"

echo "  Installed to $INSTALL_DIR"

# --- Step 4: Create desktop icon ---
echo "[4/5] Creating desktop shortcut..."
DESKTOP_DIR="$HOME/Desktop"
mkdir -p "$DESKTOP_DIR"
APPS_DIR="$HOME/.local/share/applications"
mkdir -p "$APPS_DIR"

ICON_SRC="$PACKAGE_ROOT/assets/icons/icon.png"
ICON_DEST="$HOME/.local/share/icons/hicolor/512x512/apps/apidacs.png"
if [ -f "$ICON_SRC" ]; then
  mkdir -p "$(dirname "$ICON_DEST")"
  cp "$ICON_SRC" "$ICON_DEST"
fi

cat > "$DESKTOP_DIR/apidacs.desktop" <<EOF
[Desktop Entry]
Type=Application
Name=APIDACS
Comment=APIDACS v1.0.0 - Code Integrity Workbench
Exec=bash -c '$BIN_DIR/apidacs serve --port 3400 --desktop --open'
Icon=apidacs
Terminal=false
Categories=Development;Utility;
EOF
chmod +x "$DESKTOP_DIR/apidacs.desktop"

cat > "$APPS_DIR/apidacs.desktop" <<EOF
[Desktop Entry]
Type=Application
Name=APIDACS
Comment=APIDACS v1.0.0 - Code Integrity Workbench
Exec=bash -c '$BIN_DIR/apidacs serve --port 3400 --desktop --open'
Icon=apidacs
Terminal=false
Categories=Development;Utility;
EOF

if command -v gtk-update-icon-cache >/dev/null 2>&1; then
  gtk-update-icon-cache "$HOME/.local/share/icons/hicolor" 2>/dev/null || true
fi
if command -v update-desktop-database >/dev/null 2>&1; then
  update-desktop-database "$APPS_DIR" 2>/dev/null || true
fi

echo "  Desktop icon created."

# --- Step 5: Start server + open GUI ---
echo "[5/5] Starting APIDACS GUI..."
PORT=3400
URL="http://127.0.0.1:$PORT"

nohup "$BIN_DIR/apidacs" serve --port "$PORT" --desktop > "$INSTALL_DIR/server.log" 2>&1 &
SERVER_PID=$!
echo "  Server PID: $SERVER_PID"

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
  if command -v xdg-open >/dev/null 2>&1; then
    xdg-open "$URL"
  elif command -v gnome-open >/dev/null 2>&1; then
    gnome-open "$URL"
  else
    echo "  Open $URL in your browser."
  fi
else
  echo "  Server did not respond in time. Open $URL manually." >&2
fi

echo ""
echo "================================================"
echo "  APIDACS installation complete!"
echo "  Launch anytime: double-click the APIDACS desktop icon"
echo "================================================"
