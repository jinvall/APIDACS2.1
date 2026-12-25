#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
ROOT_DIR="$(cd "$SCRIPT_DIR/../.." && pwd)"
OUT_DIR="$ROOT_DIR/dist-installers"
mkdir -p "$OUT_DIR"

ARCH_RAW="$(uname -m)"
if [ "$ARCH_RAW" = "x86_64" ]; then
  DEB_ARCH="amd64"
  NODE_ARCH="x64"
elif [ "$ARCH_RAW" = "aarch64" ] || [ "$ARCH_RAW" = "arm64" ]; then
  DEB_ARCH="arm64"
  NODE_ARCH="arm64"
else
  DEB_ARCH="$ARCH_RAW"
  NODE_ARCH="$ARCH_RAW"
fi

STAGE_DIR="$(mktemp -d)"
chmod 755 "$STAGE_DIR"
trap 'rm -rf "$STAGE_DIR"' EXIT

mkdir -p "$STAGE_DIR/DEBIAN" \
         "$STAGE_DIR/usr/local/bin" \
         "$STAGE_DIR/usr/local/lib/apidacs" \
         "$STAGE_DIR/usr/share/applications"

cp "$ROOT_DIR/dist-cli/apidacs.cjs" "$STAGE_DIR/usr/local/lib/apidacs/apidacs.cjs"
chmod 755 "$STAGE_DIR/usr/local/lib/apidacs/apidacs.cjs"
if [ -f "$ROOT_DIR/dist-cli/server.cjs" ]; then
  cp "$ROOT_DIR/dist-cli/server.cjs" "$STAGE_DIR/usr/local/lib/apidacs/server.cjs"
  chmod 755 "$STAGE_DIR/usr/local/lib/apidacs/server.cjs"
fi
if [ -d "$ROOT_DIR/dist" ] && [ -f "$ROOT_DIR/dist/index.html" ]; then
  rm -rf "$STAGE_DIR/usr/local/lib/apidacs/web"
  cp -R "$ROOT_DIR/dist" "$STAGE_DIR/usr/local/lib/apidacs/web"
fi
if [ -f "$ROOT_DIR/installers/requirements.txt" ]; then
  cp "$ROOT_DIR/installers/requirements.txt" "$STAGE_DIR/usr/local/lib/apidacs/requirements.txt"
  chmod 644 "$STAGE_DIR/usr/local/lib/apidacs/requirements.txt"
fi

NATIVE_BIN="$ROOT_DIR/dist-executables/apidacs-linux-$NODE_ARCH"
if [ -f "$NATIVE_BIN" ]; then
  cp "$NATIVE_BIN" "$STAGE_DIR/usr/local/bin/apidacs"
  ln -sf apidacs "$STAGE_DIR/usr/local/bin/integrity"
else
  cat > "$STAGE_DIR/usr/local/bin/apidacs" <<'EOF'
#!/usr/bin/env sh
exec node --no-warnings /usr/local/lib/apidacs/apidacs.cjs "$@"
EOF
  ln -sf apidacs "$STAGE_DIR/usr/local/bin/integrity"
fi
chmod 755 "$STAGE_DIR/usr/local/bin/apidacs"

cp "$ROOT_DIR/installers/linux/apidacs.desktop" "$STAGE_DIR/usr/share/applications/apidacs.desktop"

if [ -f "$ROOT_DIR/assets/icons/icon.png" ]; then
  mkdir -p "$STAGE_DIR/usr/share/icons/hicolor/512x512/apps"
  cp "$ROOT_DIR/assets/icons/icon.png" "$STAGE_DIR/usr/share/icons/hicolor/512x512/apps/apidacs.png"
fi

PKG_VERSION="${APIDACS_VERSION:-1.0.0}"
PKG_MAINTAINER_NAME="${APIDACS_MAINTAINER_NAME:-APIDACS}"
PKG_MAINTAINER_EMAIL="${APIDACS_MAINTAINER_EMAIL:-maintainers@apidacs.local}"

INSTALLED_KB="$(du -sk "$STAGE_DIR/usr" | awk '{print $1}')"
cat > "$STAGE_DIR/DEBIAN/control" <<EOF
Package: apidacs
Version: $PKG_VERSION
Section: devel
Priority: optional
Architecture: $DEB_ARCH
Installed-Size: $INSTALLED_KB
Suggests: nodejs (>= 22.5.0)
Maintainer: $PKG_MAINTAINER_NAME <$PKG_MAINTAINER_EMAIL>
Description: Automated Project Integrity, Dependency Tracking & Finding Lifecycle System
 Cross-platform project integrity scanner, SQLite finding registry,
 AST data-flow analyzer, and compliance enforcement CLI (apidacs / integrity).
 Requires Node.js >= 22.5.0 (see /usr/local/lib/apidacs/requirements.txt).
EOF

cat > "$STAGE_DIR/DEBIAN/postinst" <<'EOF'
#!/usr/bin/env sh
set -e
if ! command -v node >/dev/null 2>&1; then
  echo "APIDACS notice: Node.js >= 22.5.0 is required but 'node' was not found in PATH." >&2
  echo "Install Node.js 22+ from https://nodejs.org/ or see /usr/local/lib/apidacs/requirements.txt" >&2
else
  NODE_OK="$(node -e 'const [maj,min]=process.versions.node.split(".").map(Number); process.stdout.write((maj>22||(maj===22&&min>=5))?"1":"0")' 2>/dev/null || echo 0)"
  if [ "$NODE_OK" != "1" ]; then
    echo "APIDACS notice: Found Node.js $(node -v 2>/dev/null || echo unknown), but >= 22.5.0 is required." >&2
    echo "See /usr/local/lib/apidacs/requirements.txt for upgrade instructions." >&2
  fi
fi
exit 0
EOF
chmod 755 "$STAGE_DIR/DEBIAN/postinst"

DEB_OUT="$OUT_DIR/apidacs_${PKG_VERSION}_${DEB_ARCH}.deb"
dpkg-deb -Zgzip --build --root-owner-group "$STAGE_DIR" "$DEB_OUT.tmp"
mv -f "$DEB_OUT.tmp" "$DEB_OUT"
echo "Built Debian/Ubuntu install package: $DEB_OUT"
