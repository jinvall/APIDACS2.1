#!/usr/bin/env python3
"""APIDACS v2.1 macOS Installer — installs and launches APIDACS.

Run:  python3 installers/macos/install.py   (or double-click install-macos.command)
The installed application lives in ~/Library/Application Support/APIDACS and
APIDACS.app in /Applications, and does not depend on this repository.
"""

import os
import shutil
import subprocess
import sys
import tarfile
import time
import urllib.error
import urllib.request
from pathlib import Path

PACKAGE_NAME = "APIDACS"
FULL_NAME = "Automated Project Integrity, Dependancy Tracker & Agent Compliance System"
VERSION = "2.1.0"
MIN_NODE = (22, 5, 0)
PORT = 3400
URL = f"http://127.0.0.1:{PORT}"

ICON_PNG = "assets/icons/icon.png"
ICON_ICNS = "assets/icons/icon.icns"

# ---------------------------------------------------------------------------
# helpers
# ---------------------------------------------------------------------------

def log(msg: str):
    print(f"[APIDACS] {msg}", flush=True)


def err(msg: str):
    print(f"[APIDACS ERROR] {msg}", file=sys.stderr, flush=True)


def run(cmd, **kw):
    log(" ".join(cmd) if isinstance(cmd, list) else str(cmd))
    return subprocess.run(cmd, check=True, **kw)


def which(cmd: str) -> str | None:
    return shutil.which(cmd)


def node_ok() -> bool:
    node = which("node")
    if not node:
        return False
    try:
        out = subprocess.check_output([node, "-e",
            "const [m,n,p]=process.versions.node.split('.').map(Number);"
            "process.stdout.write(m+','+n+','+p)"]).decode().strip()
        parts = tuple(int(x) for x in out.split(","))
        return parts >= MIN_NODE
    except Exception:
        return False


def install_node_macos() -> bool:
    log("Node.js >= 22.5.0 not found. Installing...")

    # 1) Homebrew
    if which("brew"):
        try:
            run(["brew", "install", "node@22"])
            os.environ["PATH"] = "/opt/homebrew/bin:/usr/local/bin:" + os.environ.get("PATH", "")
            if node_ok():
                return True
        except Exception:
            pass

    # 2) official binary tarball
    arch = os.uname().machine
    node_arch = "arm64" if arch in ("arm64", "aarch64") else "x64"
    url = f"https://nodejs.org/dist/v22.12.0/node-v22.12.0-darwin-{node_arch}.tar.xz"
    import tempfile
    tmp = Path(tempfile.mkdtemp(prefix="apidacs-node-"))
    tarball = tmp / "node.tar.xz"
    log(f"Downloading {url}")
    try:
        urllib.request.urlretrieve(url, tarball)
    except Exception as e:
        err(f"Download failed: {e}")
        return False

    try:
        with tarfile.open(tarball, "r:xz") as tf:
            tf.extractall(tmp)
    except Exception as e:
        err(f"Failed to extract Node.js tarball: {e}")
        return False

    node_dirs = [p for p in tmp.iterdir() if p.is_dir() and p.name.startswith("node-v")]
    if not node_dirs:
        err("Node.js tarball did not contain a node-v* directory.")
        return False
    node_bin = node_dirs[0] / "bin"
    install_bin = Path("/usr/local/bin")
    if not os.access(install_bin, os.W_OK):
        install_bin = Path.home() / ".local" / "bin"
        install_bin.mkdir(parents=True, exist_ok=True)
    for name in ("node", "npm"):
        link = install_bin / name
        try:
            if link.exists() or link.is_symlink():
                link.unlink()
            link.symlink_to(node_bin / name)
        except Exception as e:
            err(f"Could not symlink {name}: {e}")
            return False
    os.environ["PATH"] = str(install_bin) + os.pathsep + os.environ.get("PATH", "")
    return node_ok()


def ensure_node() -> str:
    if not node_ok():
        if not install_node_macos():
            err("Could not install Node.js >= 22.5.0 automatically.")
            err("Install Node.js from https://nodejs.org/ and re-run this installer.")
            sys.exit(1)
    return which("node") or "node"


# ---------------------------------------------------------------------------
# build
# ---------------------------------------------------------------------------

def npm_install_build(repo_root: Path):
    log("Installing dependencies (npm install)...")
    run(["npm", "install", "--no-audit", "--no-fund"], cwd=repo_root)
    log("Building APIDACS (npm run build)...")
    run(["npm", "run", "build"], cwd=repo_root)


# ---------------------------------------------------------------------------
# install files (fixed location; preserves user data)
# ---------------------------------------------------------------------------

def install_files(repo_root: Path):
    log("Installing APIDACS files...")
    install_dir = Path.home() / "Library" / "Application Support" / "APIDACS"
    bin_dir = install_dir / "bin"
    lib_dir = install_dir / "dist-cli"
    web_src = repo_root / "dist"

    install_dir.mkdir(parents=True, exist_ok=True)
    bin_dir.mkdir(parents=True, exist_ok=True)
    lib_dir.mkdir(parents=True, exist_ok=True)

    shutil.copy2(repo_root / "dist-cli" / "apidacs.cjs", lib_dir / "apidacs.cjs")
    server = repo_root / "dist-cli" / "server.cjs"
    if server.exists():
        shutil.copy2(server, lib_dir / "server.cjs")

    if web_src.exists() and (web_src / "index.html").exists():
        web_dest = install_dir / "web"
        if web_dest.exists():
            shutil.rmtree(web_dest)
        shutil.copytree(web_src, web_dest)

    wrapper = bin_dir / "apidacs"
    wrapper.write_text("#!/usr/bin/env bash\nexec node --no-warnings \"" + str(lib_dir / "apidacs.cjs") + "\" \"$@\"\n")
    wrapper.chmod(0o755)

    profile = Path.home() / (".zprofile" if (Path.home() / ".zprofile").exists() else ".bash_profile")
    line = f'export PATH="{bin_dir}:$PATH"  # APIDACS'
    if not profile.exists() or line not in profile.read_text():
        with profile.open("a") as f:
            f.write(f"\n{line}\n")

    os.environ["PATH"] = str(bin_dir) + os.pathsep + os.environ.get("PATH", "")
    return install_dir, bin_dir, lib_dir


# ---------------------------------------------------------------------------
# .app bundle
# ---------------------------------------------------------------------------

def create_app_bundle(install_dir: Path, bin_dir: Path, icon_src: Path):
    log("Creating APIDACS.app...")
    app_dir = Path("/Applications/APIDACS.app")
    if not os.access(Path("/Applications"), os.W_OK):
        app_dir = Path.home() / "Applications" / "APIDACS.app"
    app_dir.mkdir(parents=True, exist_ok=True)
    (app_dir / "Contents" / "MacOS").mkdir(parents=True, exist_ok=True)
    (app_dir / "Contents" / "Resources").mkdir(parents=True, exist_ok=True)

    executable = app_dir / "Contents" / "MacOS" / "APIDACS"
    executable.write_text(f"#!/usr/bin/env bash\nexec \"{bin_dir / 'apidacs'}\" serve --port {PORT} --desktop --open\n")
    executable.chmod(0o755)

    icon_line = ""
    if (repo_root := Path(__file__).resolve().parent).joinpath(ICON_ICNS).exists():
        shutil.copy2(repo_root.joinpath(ICON_ICNS), app_dir / "Contents" / "Resources" / "icon.icns")
        icon_line = '<key>CFBundleIconFile</key><string>icon.icns</string>'

    plist = f"""<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>CFBundleExecutable</key><string>APIDACS</string>
  <key>CFBundleIdentifier</key><string>com.apidacs.integrity</string>
  <key>CFBundleName</key><string>APIDACS</string>
  <key>CFBundleVersion</key><string>{VERSION}</string>
  <key>CFBundleShortVersionString</key><string>{VERSION}</string>
  <key>CFBundlePackageType</key><string>APPL</string>
  {icon_line}
</dict>
</plist>
"""
    (app_dir / "Contents" / "Info.plist").write_text(plist)
    return app_dir


# ---------------------------------------------------------------------------
# backend start / reuse / health
# ---------------------------------------------------------------------------

def is_running() -> bool:
    import urllib.request
    try:
        urllib.request.urlopen(URL + "/api/health", timeout=1)
        return True
    except Exception:
        return False


def start_server(bin_dir: Path, install_dir: Path):
    log(f"Starting APIDACS server on port {PORT}...")
    proc = subprocess.Popen(
        [str(bin_dir / "apidacs"), "serve", "--port", str(PORT), "--desktop"],
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
        start_new_session=True,
    )
    (install_dir / "apidacs.pid").write_text(str(proc.pid) + "\n")
    return proc


def wait_ready(port: int, tries: int = 60) -> bool:
    import urllib.request, time
    url = f"http://127.0.0.1:{port}/api/health"
    for _ in range(tries):
        try:
            urllib.request.urlopen(url, timeout=1)
            return True
        except Exception:
            time.sleep(0.5)
    return False


def open_browser(url: str):
    subprocess.run(["open", url], check=False)


# ---------------------------------------------------------------------------
# validation
# ---------------------------------------------------------------------------

def validate(install_dir: Path, bin_dir: Path, lib_dir: Path) -> list[str]:
    problems = []
    checks = [
        (bin_dir / "apidacs", "launcher"),
        (lib_dir / "apidacs.cjs", "CLI bundle"),
        (lib_dir / "server.cjs", "server bundle"),
        (install_dir / "web" / "index.html", "GUI static files"),
    ]
    for path, label in checks:
        if not path.exists():
            problems.append(f"missing {label}: {path}")
    try:
        urllib.request.urlopen(URL + "/api/health", timeout=2)
    except Exception:
        problems.append(f"backend not responding at {URL}")
    return problems


# ---------------------------------------------------------------------------
# main
# ---------------------------------------------------------------------------

def main():
    repo_root = Path(__file__).resolve().parent
    icon_src = repo_root / ICON_PNG

    print(f"\n{'=' * 50}")
    print(f"  {FULL_NAME}")
    print(f"  v{VERSION} — macOS Installer")
    print(f"{'=' * 50}\n")

    node = ensure_node()
    log(f"Node.js ready")

    npm_install_build(repo_root)
    install_dir, bin_dir, lib_dir = install_files(repo_root)
    app_dir = create_app_bundle(install_dir, bin_dir, icon_src)

    if is_running():
        log(f"APIDACS is already running at {URL} — reusing existing instance.")
    else:
        proc = start_server(bin_dir, install_dir)
        if not wait_ready(PORT):
            err(f"APIDACS backend did not respond at {URL} in time.")
            err(f"See {install_dir / 'server.log'} for details.")
            sys.exit(1)
        log(f"APIDACS server ready at {URL}")

    problems = validate(install_dir, bin_dir, lib_dir)
    if problems:
        err("Installation validation failed:")
        for p in problems:
            err(f"  - {p}")
        sys.exit(1)
    log("Installation validated: backend + GUI are running at " + URL)

    open_browser(URL)

    print(f"\nAPIDACS v{VERSION} installed and running.")
    print(f"GUI: {URL}")
    print(f"App: {app_dir}")
    print("CLI: apidacs --help")
    print("Installed at: " + str(install_dir))
    print("Exiting installer. APIDACS continues to run in the background.")
    sys.exit(0)


if __name__ == "__main__":
    main()
