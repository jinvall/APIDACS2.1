# APIDACS User Manual — Install & Run (Noob-Friendly)

Welcome to APIDACS v2.1 — Automated Project Integrity, Dependancy Tracker & Agent Compliance System. This guide walks you through installing and running APIDACS with no prior technical experience. You do **not** need to compile anything, download extra packages, or side-load software.

## Step 1: Open `install.html`

After downloading APIDACS, open **`install.html`** (at the repository root) in your web browser. It shows exactly three choices — Windows, macOS, and Linux — all with the same APIDACS icon. Click your operating system.

## Step 2: Download and run the installer

The page downloads the correct Python installer for your platform. Run it:

- **Windows:** `python installers\windows\install.py` (PowerShell)
- **macOS:** `python3 installers/macos/install.py` (Terminal)
- **Linux:** `python3 installers/linux/install.py` (Terminal)

The installer:
1. Installs **Node.js 22.5.0+** if missing
2. Installs dependencies and builds APIDACS
3. Creates a desktop launch icon
4. Opens the APIDACS GUI in your browser at `http://127.0.0.1:3400`

## After installation

You'll see three options:
- **Run APIDACS** — opens the GUI
- **Enter purchase key** — unlock premium features (or press Enter for FREE mode)
- **Exit** — close the installer; APIDACS keeps running in the background

## Requirements

The installer handles everything. The only requirement is an internet connection (to download Node.js if missing). If you already have Node.js 22.5.0+, that step is skipped.

## What You'll See

The APIDACS dashboard lets you scan code projects, view findings, apply fixes, manage billing, and generate documentation.

## Uninstalling APIDACS

- **Windows:** Run `installers/windows/uninstall-windows.ps1`
- **macOS:** Drag `APIDACS.app` from `/Applications` to the Trash
- **Linux:** Run `installers/linux/uninstall-linux.sh`

## Troubleshooting

| Problem | Fix |
|---|---|
| `install.html` won't open | Open it in Chrome, Edge, Safari, or Firefox |
| `python: command not found` | Install Python 3, or use `python3` instead |
| `node: command not found` after install | Restart your terminal, then try `apidacs --help` |
| Port 3400 already in use | Close other apps using port 3400 |
| GUI won't load | Run the installer, then visit `http://127.0.0.1:3400` |

That's it — open `install.html`, pick your OS, run the installer, APIDACS is running.
