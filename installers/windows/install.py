#!/usr/bin/env python3
"""APIDACS v2.1 Windows Installer — actually installs and launches APIDACS.

Run:  python installers/windows/install.py
"""

import ctypes
import json
import os
import shutil
import subprocess
import sys
import urllib.request
import zipfile
from pathlib import Path
import winreg

PACKAGE_NAME = "APIDACS"
FULL_NAME = "Automated Project Integrity, Dependancy Tracker & Agent Compliance System"
VERSION = "2.1.0"
MIN_NODE = (22, 5, 0)

ICON_PNG = "assets/icons/icon.png"
ICON_ICO = "assets/icons/icon.ico"

# ---------------------------------------------------------------------------
# helpers
# ---------------------------------------------------------------------------

def log(msg: str):
    print(f"[APIDACS] {msg}", flush=True)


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
            "process.stdout.write(m+','+n+','+p)"], creationflags=subprocess.CREATE_NO_WINDOW).decode().strip()
        parts = tuple(int(x) for x in out.split(","))
        return parts >= MIN_NODE
    except Exception:
        return False


def install_node_windows() -> bool:
    log("Node.js >= 22.5.0 not found. Installing...")

    # 1) winget
    if which("winget"):
        try:
            run(["winget", "install", "OpenJS.NodeJS.LTS", "--silent",
                 "--accept-package-agreements", "--accept-source-agreements"],
                creationflags=subprocess.CREATE_NO_WINDOW)
            if node_ok():
                return True
        except Exception:
            pass

    # 2) direct download zip
    url = "https://nodejs.org/dist/v22.12.0/node-v22.12.0-win-x64.zip"
    import tempfile
    tmp = Path(tempfile.mkdtemp(prefix="apidacs-node-"))
    zip_path = tmp / "node.zip"
    log(f"Downloading {url}")
    try:
        urllib.request.urlretrieve(url, zip_path)
    except Exception as e:
        log(f"Download failed: {e}")
        return False

    with zipfile.ZipFile(zip_path, "r") as zf:
        zf.extractall(tmp)
    node_dir = next(p for p in tmp.iterdir() if p.is_dir() and p.name.startswith("node-v"))
    node_bin = node_dir
    install_bin = Path(os.environ.get("LOCALAPPDATA", Path.home())) / "Programs" / "APIDACS" / "node"
    install_bin.mkdir(parents=True, exist_ok=True)
    for f in node_bin.iterdir():
        if f.is_file():
            shutil.copy2(f, install_bin / f.name)
    os.environ["PATH"] = str(install_bin) + os.pathsep + os.environ.get("PATH", "")
    # add to user PATH registry
    add_to_user_path(str(install_bin))
    return node_ok()


def add_to_user_path(path_str: str):
    try:
        key = winreg.OpenKey(winreg.HKEY_CURRENT_USER, "Environment", 0, winreg.KEY_READ | winreg.KEY_WRITE)
        try:
            current = winreg.QueryValueEx(key, "Path")[0]
        except FileNotFoundError:
            current = ""
        parts = [p for p in current.split(";") if p]
        if path_str not in parts:
            parts.append(path_str)
            winreg.SetValueEx(key, "Path", 0, winreg.REG_EXPAND_SZ, ";".join(parts))
        winreg.CloseKey(key)
    except Exception as e:
        log(f"Could not update User PATH registry: {e}")


def ensure_node() -> str:
    if not node_ok():
        if not install_node_windows():
            log("ERROR: Could not install Node.js >= 22.5.0 automatically.")
            log("Install Node.js from https://nodejs.org/ and re-run this installer.")
            sys.exit(1)
    return which("node") or "node"


# ---------------------------------------------------------------------------
# build
# ---------------------------------------------------------------------------

def npm_install_build(repo_root: Path):
    log("Installing dependencies (npm install)...")
    run(["npm", "install", "--no-audit", "--no-fund"], cwd=repo_root, creationflags=subprocess.CREATE_NO_WINDOW)
    log("Building APIDACS (npm run build)...")
    run(["npm", "run", "build"], cwd=repo_root, creationflags=subprocess.CREATE_NO_WINDOW)


# ---------------------------------------------------------------------------
# install files
# ---------------------------------------------------------------------------

def install_files(repo_root: Path):
    log("Installing APIDACS files...")
    local = Path(os.environ.get("LOCALAPPDATA", Path.home()))
    install_dir = local / "Programs" / "APIDACS"
    bin_dir = install_dir / "bin"
    lib_dir = install_dir / "dist-cli"
    web_src = repo_root / "dist"
    if not (web_src / "index.html").exists():
        web_src = repo_root / "web"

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

    # wrapper batch + ps1
    bat = bin_dir / "apidacs.bat"
    bat.write_text(f'@echo off\nnode --no-warnings "{lib_dir / "apidacs.cjs"}" %*\n')
    ps1 = bin_dir / "apidacs.ps1"
    ps1.write_text(f'param([switch]$NoOpen)\n$cli = "{lib_dir / "apidacs.cjs"}"\nif ($NoOpen) {{ & node --no-warnings $cli @args }} else {{ & node --no-warnings $cli serve @args }}\n')

    add_to_user_path(str(bin_dir))
    os.environ["PATH"] = str(bin_dir) + os.pathsep + os.environ.get("PATH", "")
    return install_dir, bin_dir, lib_dir


# ---------------------------------------------------------------------------
# windows shortcuts
# ---------------------------------------------------------------------------

def create_shortcuts(install_dir: Path, bin_dir: Path, icon_src: Path):
    log("Creating desktop + Start Menu shortcuts...")
    try:
        import win32com.client
    except ImportError:
        log("pywin32 not installed; creating .cmd stub shortcuts instead")
        create_shortcuts_fallback(install_dir, bin_dir, icon_src)
        return

    shell = win32com.client.Dispatch("WScript.Shell")
    desktop = Path(shell.SpecialFolders("Desktop"))
    start_menu = Path(shell.SpecialFolders("StartMenu")) / "Programs" / "APIDACS"
    start_menu.mkdir(parents=True, exist_ok=True)

    icon_path = str(icon_src) if icon_src.exists() else ""

    targets = {
        desktop / "APIDACS.lnk": "APIDACS",
        start_menu / "APIDACS Workbench.lnk": "APIDACS Workbench",
    }
    for lnk_path, desc in targets.items():
        sc = shell.CreateShortcut(str(lnk_path))
        sc.TargetPath = str(bin_dir / "apidacs.ps1")
        sc.Arguments = "serve --port 3400 --desktop --open"
        sc.WorkingDirectory = str(Path.home())
        if icon_path:
            sc.IconLocation = icon_path
        sc.save()

    # uninstaller shortcut
    uninst = install_dir / "uninstall-windows.ps1"
    if not uninst.exists() and (repo_root := Path(__file__).resolve().parents[2]).joinpath("installers/windows/uninstall-windows.ps1").exists():
        shutil.copy2(repo_root.joinpath("installers/windows/uninstall-windows.ps1"), uninst)


def create_shortcuts_fallback(install_dir: Path, bin_dir: Path, icon_src: Path):
    desktop = Path.home() / "Desktop"
    desktop.mkdir(exist_ok=True)
    start_menu = Path.home() / "AppData" / "Roaming" / "Microsoft" / "Windows" / "Start Menu" / "Programs" / "APIDACS"
    start_menu.mkdir(parents=True, exist_ok=True)
    ps1 = bin_dir / "apidacs.ps1"
    for name in ("APIDACS", "APIDACS Workbench"):
        (desktop / f"{name}.cmd").write_text(f'@echo off\npowershell.exe -ExecutionPolicy Bypass -File "{ps1}" serve --port 3400 --desktop --open\n')
        (start_menu / f"{name}.cmd").write_text(f'@echo off\npowershell.exe -ExecutionPolicy Bypass -File "{ps1}" serve --port 3400 --desktop --open\n')


# ---------------------------------------------------------------------------
# launch + purchase key
# ---------------------------------------------------------------------------

def start_server(bin_dir: Path, port: int = 3400):
    log(f"Starting APIDACS server on port {port}...")
    ps1 = bin_dir / "apidacs.ps1"
    proc = subprocess.Popen(
        ["powershell.exe", "-WindowStyle", "Hidden", "-ExecutionPolicy", "Bypass",
         "-Command", f"& '{ps1}' serve --port {port} --desktop"],
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
        creationflags=subprocess.CREATE_NO_WINDOW,
    )
    return proc


def wait_ready(port: int, tries: int = 30):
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
    os.startfile(url)


def purchase_key_prompt():
    print("\n" + "=" * 50)
    print("  APIDACS v2.1 — Purchase / License Key")
    print("=" * 50)
    print("Enter your purchase key to unlock premium features,")
    print("or press Enter to continue in FREE mode.")
    key = input("Purchase key: ").strip()
    store = Path(os.environ.get("LOCALAPPDATA", Path.home())) / "Programs" / "APIDACS" / "license.key"
    store.parent.mkdir(parents=True, exist_ok=True)
    store.write_text(key + "\n")
    if key:
        log("Purchase key saved.")
    else:
        log("Running in FREE mode.")
    print("=" * 50 + "\n")


# ---------------------------------------------------------------------------
# main
# ---------------------------------------------------------------------------

def main():
    repo_root = Path(__file__).resolve().parents[2]
    icon_src = repo_root / ICON_PNG
    icon_ico = repo_root / ICON_ICO

    print(f"\n{'=' * 50}")
    print(f"  {FULL_NAME}")
    print(f"  v{VERSION} — Windows Installer")
    print(f"{'=' * 50}\n")

    node = ensure_node()
    log(f"Node.js ready: {node}")

    npm_install_build(repo_root)
    install_dir, bin_dir, lib_dir = install_files(repo_root)
    create_shortcuts(install_dir, bin_dir, icon_ico if icon_ico.exists() else icon_src)

    proc = start_server(bin_dir)
    try:
        if wait_ready(3400):
            log("APIDACS server ready at http://127.0.0.1:3400")
            open_browser("http://127.0.0.1:3400")
        else:
            log("Server did not respond in time. Open http://127.0.0.1:3400 manually.")
    finally:
        pass

    purchase_key_prompt()

    print("\nAPIDACS is installed and running.")
    print("Shortcut: APIDACS (Desktop + Start Menu)")
    print("GUI: http://127.0.0.1:3400")
    print("CLI: apidacs --help")
    print("\nExiting installer. APIDACS continues to run in the background.")
    sys.exit(0)


if __name__ == "__main__":
    main()
