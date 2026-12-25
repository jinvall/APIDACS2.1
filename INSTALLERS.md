# APIDACS One-Click Installers

Double-click the installer for your platform. It does everything:

1. Installs **Node.js 22.5.0+** if missing (no manual download)
2. Installs dependencies and builds APIDACS (`npm install` + `npm run build`)
3. Installs APIDACS with a **desktop launch icon**
4. **Automatically opens the APIDACS GUI** in your browser

No side-loading. No extra packages. No venv. One click.

## Which file do I run?

| Platform | Installer file | Location |
|----------|---------------|----------|
| **Windows** | `install-windows.bat` (or `install-windows.ps1`) | `installers/windows/` |
| **macOS** | `install-macos.command` | `installers/macos/` |
| **Linux** | `install-linux.sh` | `installers/linux/` |

## What happens after I run it?

- **Windows:** A desktop shortcut "APIDACS" and a Start Menu entry "APIDACS Workbench" are created. The GUI opens in your default browser at `http://127.0.0.1:3400`.
- **macOS:** An `APIDACS.app` is installed to `/Applications`. The GUI opens in your default browser.
- **Linux:** A desktop icon "APIDACS" and an app menu entry are created. The GUI opens in your default browser.

## Launching later

- **Windows:** Double-click the **APIDACS** desktop icon, or run `apidacs serve` in a terminal.
- **macOS:** Open **APIDACS.app** from `/Applications`, or run `apidacs serve` in Terminal.
- **Linux:** Double-click the **APIDACS** desktop icon, or run `apidacs serve` in a terminal.

## Requirements

The installer handles everything. The only thing it cannot do for you is obtain administrator rights if your system blocks unsigned scripts — on Windows you may need to allow the PowerShell script to run; on macOS/Linux you may need to allow execution (`chmod +x`) or grant Gatekeeper permission the first time.

If you already have Node.js 22.5.0+, the installer skips the Node.js step and goes straight to building and launching APIDACS.

## Uninstall

- **Windows:** Run `installers/windows/uninstall-windows.ps1`
- **macOS:** Drag `APIDACS.app` from `/Applications` to the Trash
- **Linux:** Run `installers/linux/uninstall-linux.sh`
