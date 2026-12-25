#!/usr/bin/env bash
# APIDACS v2.1 One-Click Linux Installer
# Double-click install-linux.sh (or run: ./install-linux.sh)
# Installs Node.js (if missing), installs dependencies, builds APIDACS,
# installs to a fixed system location (~/.local/lib/apidacs), creates a
# desktop shortcut and application-menu entry, starts the backend and opens
# the GUI. The installed application does not depend on this repository.
set -euo pipefail

VERSION="2.1.0"
MIN_NODE_MAJOR=22
MIN_NODE_MINOR=5
PORT=3400
URL="http://127.0.0.1:${PORT}"

log() { echo "[APIDACS] $*"; }
err() { echo "[APIDACS ERROR] $*" >&2; }

# --- Resolve package root (folder containing this installer) ----------------
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PACKAGE_ROOT="$(cd "${SCRIPT_DIR}/../.." && pwd)"

echo "================================================"
echo "  APIDACS v${VERSION} - One-Click Installer (Linux)"
echo "================================================"
echo ""

# --- Detect architecture -----------------------------------------------------
ARCH="$(uname -m)"
case "$ARCH" in
  x86_64|amd64) NODE_ARCH="x64" ;;
  aarch64|arm64) NODE_ARCH="arm64" ;;
  *) err "Unsupported architecture: $ARCH"; exit 1 ;;
esac
log "Architecture: $ARCH (Node.js ${NODE_ARCH})"

# --- Helper: node version check ---------------------------------------------
node_version_ok() {
  command -v node >/dev/null 2>&1 || return 1
  node -e "const [m,n]=process.versions.node.split('.').map(Number); process.exit((m>${MIN_NODE_MAJOR}||(m===${MIN_NODE_MAJOR}&&n>=$MIN_NODE_MINOR))?0:1)" 2>/dev/null
}

# --- Step 1: Ensure Node.js >= 22.5.0 ---------------------------------------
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

install_node_distro() {
  if command -v apt-get >/dev/null 2>&1; then
    log "Installing Node.js via apt..."
    sudo apt-get update -qq || return 1
    sudo apt-get install -y -qq nodejs npm || return 1
    return 0
  elif command -v dnf >/dev/null 2>&1; then
    log "Installing Node.js via dnf..."
    sudo dnf install -y nodejs npm || return 1
    return 0
  elif command -v yum >/dev/null 2>&1; then
    log "Installing Node.js via yum..."
    sudo yum install -y nodejs npm || return 1
    return 0
  elif command -v apk >/dev/null 2>&1; then
    log "Installing Node.js via apk..."
    sudo apk add nodejs npm || return 1
    return 0
  elif command -v pacman >/dev/null 2>&1; then
    log "Installing Node.js via pacman..."
    sudo pacman -Sy --noconfirm nodejs npm || return 1
    return 0
  fi
  return 1
}

install_node_tarball() {
  local tmp_dir url node_bin_dir
  tmp_dir="$(mktemp -d)"
  url="https://nodejs.org/dist/v22.12.0/node-v22.12.0-linux-${NODE_ARCH}.tar.xz"
  log "Downloading Node.js 22.12.0 from nodejs.org (this may take a minute)..."
  if command -v curl >/dev/null 2>&1; then
    curl -L --fail --silent --show-error "$url" -o "$tmp_dir/node.tar.xz" || return 1
  elif command -v wget >/dev/null 2>&1; then
    wget -q "$url" -O "$tmp_dir/node.tar.xz" || return 1
  else
    err "curl or wget is required to auto-install Node.js."
    return 1
  fi
  tar -xJf "$tmp_dir/node.tar.xz" -C "$tmp_dir" || return 1
  node_bin_dir="$(find "$tmp_dir" -maxdepth 1 -name 'node-*' -type d | head -1)/bin"
  local install_bin="$HOME/.local/bin"
  mkdir -p "$install_bin"
  ln -sf "$node_bin_dir/node" "$install_bin/node"
  ln -sf "$node_bin_dir/npm" "$install_bin/npm" 2>/dev/null || true
  export PATH="$install_bin:$PATH"
  log "Node.js installed to $install_bin"
  return 0
}

if [ "$NODE_OK" != "1" ]; then
  if install_node_distro && node_version_ok; then
    log "Node.js installed via distro package manager."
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

export PATH="$HOME/.local/bin:$PATH"
log "Node.js ready: $(node -v)"

# --- Step 2: Install dependencies & build APIDACS ---------------------------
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

# --- Step 3: Install APIDACS files (fixed location, preserves user data) ----
echo "[3/6] Installing APIDACS..."
INSTALL_DIR="$HOME/.local/lib/apidacs"
BIN_DIR="$HOME/.local/bin"
LIB_DIR="$INSTALL_DIR/dist-cli"
WEB_SRC="$PACKAGE_ROOT/dist"

mkdir -p "$BIN_DIR" "$LIB_DIR"

# Copy application files (overwrites previous app files; keeps user data such
# as license.key and any workspace data already present in INSTALL_DIR).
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

# Add to PATH in shell profile (idempotent).
PROFILE_FILE="$HOME/.bashrc"
[ -f "$HOME/.zshrc" ] && PROFILE_FILE="$HOME/.zshrc"
if ! grep -q 'APIDACS' "$PROFILE_FILE" 2>/dev/null; then
  echo '' >> "$PROFILE_FILE"
  echo '# APIDACS' >> "$PROFILE_FILE"
  echo "export PATH=\"$BIN_DIR:\$PATH\"" >> "$PROFILE_FILE"
fi
export PATH="$BIN_DIR:$PATH"

log "Installed to $INSTALL_DIR"

# --- Step 4: Create desktop shortcut + application-menu entry ---------------
echo "[4/6] Creating application launcher..."
DESKTOP_DIR="$HOME/Desktop"
APPS_DIR="$HOME/.local/share/applications"
mkdir -p "$DESKTOP_DIR" "$APPS_DIR"

ICON_SRC="$PACKAGE_ROOT/assets/icons/icon.png"
ICON_DEST="$HOME/.local/share/icons/hicolor/512x512/apps/apidacs.png"
if [ -f "$ICON_SRC" ]; then
  mkdir -p "$(dirname "$ICON_DEST")"
  cp "$ICON_SRC" "$ICON_DEST"
fi

write_desktop_entry() {
  local target="$1"
  cat > "$target" <<EOF
[Desktop Entry]
Type=Application
Name=APIDACS
Comment=APIDACS v${VERSION} - Code Integrity Workbench
Exec=$BIN_DIR/apidacs serve --port ${PORT} --desktop --open
Icon=apidacs
Terminal=false
Categories=Development;Utility;
EOF
  chmod 755 "$target"
}

write_desktop_entry "$DESKTOP_DIR/apidacs.desktop"
write_desktop_entry "$APPS_DIR/apidacs.desktop"

if command -v gtk-update-icon-cache >/dev/null 2>&1; then
  gtk-update-icon-cache "$HOME/.local/share/icons/hicolor" 2>/dev/null || true
fi
if command -v update-desktop-database >/dev/null 2>&1; then
  update-desktop-database "$APPS_DIR" 2>/dev/null || true
fi
log "Launcher created (desktop + application menu)."

# --- Step 5: Start backend (reuse if already running) -----------------------
echo "[5/6] Starting APIDACS backend..."

# Detect an already-running instance and reuse it (no duplicate backends).
if curl -sf "$URL/api/health" >/dev/null 2>&1; then
  log "APIDACS is already running at $URL — reusing existing instance."
else
  # Start the backend detached from this installer.
  nohup "$BIN_DIR/apidacs" serve --port "$PORT" --desktop > "$INSTALL_DIR/server.log" 2>&1 &
  SERVER_PID=$!
  echo "$SERVER_PID" > "$INSTALL_DIR/apidacs.pid"
  log "Server PID: $SERVER_PID"

  # Wait for the backend to become ready.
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

# --- Step 6: Open GUI + validate --------------------------------------------
echo "[6/6] Validating installation and opening GUI..."
VALID=0
if curl -sf "$URL/api/health" >/dev/null 2>&1; then
  VALID=1
else
  err "APIDACS backend is not responding at $URL."
  exit 1
fi

if [ ! -x "$BIN_DIR/apidacs" ] || [ ! -f "$LIB_DIR/server.cjs" ] || [ ! -f "$INSTALL_DIR/web/index.html" ]; then
  err "Installed APIDACS files are missing or incomplete."
  exit 1
fi

log "Installation validated: backend + GUI are running at $URL"

if command -v xdg-open >/dev/null 2>&1; then
  xdg-open "$URL" >/dev/null 2>&1 || true
elif command -v gnome-open >/dev/null 2>&1; then
  gnome-open "$URL" >/dev/null 2>&1 || true
else
  log "Open $URL in your browser."
fi

echo ""
echo "================================================"
echo "  APIDACS v${VERSION} installation complete!"
echo "  Backend:  $URL"
echo "  GUI:      $URL"
echo "  Launch:   double-click the APIDACS desktop icon"
echo "  Location: $INSTALL_DIR"
echo "================================================"
