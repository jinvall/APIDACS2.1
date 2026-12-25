# APIDACS User Manual — Install & Run (Noob-Friendly)

Welcome to APIDACS v2.1 — Automated Project Integrity, Dependancy Tracker & Agent Compliance System. This guide walks you through installing and running APIDACS with no prior technical experience. You do **not** need to compile anything, download extra packages, or side-load software.

## Step 1: Open `install.html`

After cloning APIDACS, open **`install.html`** (at the repository root) in your web browser. It shows exactly three choices — Windows, macOS, and Linux — all with the same APIDACS icon. Click your operating system. The correct choice for your device is pre-marked "Recommended for this device."

## Step 2: Install

Click the **INSTALL APIDACS** button. The installer does everything automatically:

1. Detects your operating system and architecture.
2. Installs Node.js 22.5.0+ if missing.
3. Installs dependencies and builds APIDACS.
4. Creates a permanent application launcher.
5. Validates the installation.

Watch the progress display. When you see **APIDACS 2.1 successfully installed!**, click **LAUNCH APIDACS**.

No terminal commands. No manual dependency installation. No advanced options.

## After installation

You'll see one prominent button:

- **LAUNCH APIDACS** — opens the GUI in your browser at `http://127.0.0.1:3400`

You can also launch APIDACS anytime from your desktop or application menu — no need to run the installer again.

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
| GUI won't load | Run the installer, then click **LAUNCH APIDACS** |
| Port 3400 already in use | Close other apps using port 3400, then relaunch |
| GUI won't load | Run the installer, then visit `http://127.0.0.1:3400` |

That's it — open `install.html`, pick your OS, click INSTALL APIDACS, APIDACS is running.
