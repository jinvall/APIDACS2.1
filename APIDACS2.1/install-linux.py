#!/usr/bin/env python3
"""APIDACS v2.1 Linux Installer — installs and launches APIDACS.

Run:  python3 installers/linux/install.py   (or python3 install-linux.py)
The installed application lives in ~/.local/lib/apidacs and does not depend
on this repository remaining in place.
"""

import ctypes
import json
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


def node_version_str() -> str:
    node = which("node") or "node"
    try:
        return subprocess.check_output([node, "-v"]).decode().strip()
    except Exception:
        return "unknown"


def install_node_linux() -> bool:
    """Try distro package manager, then official Node.js binary tarball."""
    log("Node.js >= 22.5.0 not found. Installing...")

    # 1) distro package manager
    for mgr in (["apt-get", "update", "-qq"], ["dnf", "install", "-y", "nodejs", "npm"],
                ["yum", "install", "-y", "nodejs", "npm"], ["apk", "add", "nodejs", "npm"],
                ["pacman", "-Sy", "--noconfirm", "nodejs", "npm"]):
        try:
            if mgr[0] == "apt-get":
                run(["sudo"] + mgr)
                run(["sudo", "apt-get", "install", "-y", "-qq", "nodejs", "npm"])
            else:
                run(["sudo"] + mgr)
            if node_ok():
                return True
        except Exception:
            continue

    # 2) official binary tarball
    arch = os.uname().machine
    node_arch = "x64" if arch in ("x86_64", "amd64") else "arm64"
    url = f"https://nodejs.org/dist/v22.12.0/node-v22.12.0-linux-{node_arch}.tar.xz"
    tmp = Path("/tmp/apidacs-node")
    tmp.mkdir(exist_ok=True)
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
        if not install_node_linux():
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
    install_dir = Path.home() / ".local" / "lib" / "apidacs"
    bin_dir = Path.home() / ".local" / "bin"
    lib_dir = install_dir / "dist-cli"
    web_src = repo_root / "dist"

    install_dir.mkdir(parents=True, exist_ok=True)
    bin_dir.mkdir(parents=True, exist_ok=True)
    lib_dir.mkdir(parents=True, exist_ok=True)

    # Application files (overwrite previous app files; user data such as
    # license.key and workspace data already in install_dir are preserved).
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

    # PATH in shell profile (idempotent)
    profile = Path.home() / (".zshrc" if (Path.home() / ".zshrc").exists() else ".bashrc")
    line = f'export PATH="{bin_dir}:$PATH"  # APIDACS'
    if not profile.exists() or line not in profile.read_text():
        with profile.open("a") as f:
            f.write(f"\n{line}\n")

    os.environ["PATH"] = str(bin_dir) + os.pathsep + os.environ.get("PATH", "")
    return install_dir, bin_dir, lib_dir


# ---------------------------------------------------------------------------
# desktop shortcut + application menu entry
# ---------------------------------------------------------------------------

def create_desktop_shortcut(install_dir: Path, bin_dir: Path, icon_src: Path):
    log("Creating desktop shortcut and application-menu entry...")
    desktop = Path.home() / "Desktop"
    desktop.mkdir(exist_ok=True)
    apps = Path.home() / ".local" / "share" / "applications"
    apps.mkdir(parents=True, exist_ok=True)

    icon_dest = Path.home() / ".local" / "share" / "icons" / "hicolor" / "512x512" / "apps" / "apidacs.png"
    if icon_src.exists():
        icon_dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(icon_src, icon_dest)

    entry = f"""[Desktop Entry]
Type=Application
Name=APIDACS
Comment={FULL_NAME} v{VERSION}
Exec={bin_dir / 'apidacs'} serve --port {PORT} --desktop --open
Icon=apidacs
Terminal=false
Categories=Development;Utility;
"""
    for target in (desktop / "apidacs.desktop", apps / "apidacs.desktop"):
        target.write_text(entry)
        target.chmod(0o755)

    try:
        subprocess.run(["gtk-update-icon-cache", str(Path.home() / ".local" / "share" / "icons" / "hicolor")],
                       capture_output=True)
        subprocess.run(["update-desktop-database", str(apps)], capture_output=True)
    except Exception:
        pass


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
    try:
        subprocess.run(["xdg-open", url], check=False)
    except Exception:
        try:
            subprocess.run(["firefox", url], check=False)
        except Exception:
            pass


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
    print(f"  v{VERSION} — Linux Installer")
    print(f"{'=' * 50}\n")

    node = ensure_node()
    log(f"Node.js ready: {node} ({node_version_str()})")

    npm_install_build(repo_root)
    install_dir, bin_dir, lib_dir = install_files(repo_root)
    create_desktop_shortcut(install_dir, bin_dir, icon_src)

    # Reuse an already-running instance (no duplicate backend processes).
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
    print(f"Desktop icon: APIDACS")
    print(f"CLI: apidacs --help")
    print("Installed at: " + str(install_dir))
    print("Exiting installer. APIDACS continues to run in the background.")
    sys.exit(0)


if __name__ == "__main__":
    main()
