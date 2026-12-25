# APIDACS One-Click Installers

Open **`install.html`** at the repository root in your browser. It shows exactly three choices — Windows, macOS, and Linux — all with the same APIDACS icon. Click your operating system.

## The only thing you click

| Platform | Button |
|----------|--------|
| **Windows** | Windows |
| **macOS** | macOS |
| **Linux** | Linux |

The correct choice for your device is pre-marked "Recommended for this device."

## What happens after you click

An install assistant opens with two steps:

1. **Copy the command** — a one-liner is shown; click "Copy command"
2. **Paste and run it** — paste into Terminal (macOS/Linux) or PowerShell (Windows), press Enter

The installer:
- Installs **Node.js 22.5.0+** if missing
- Installs dependencies and builds APIDACS
- Creates a **desktop launch icon** with the APIDACS icon
- Starts the server and opens the GUI

Then click **"Check if APIDACS is running"** to confirm, and **"Open APIDACS"** to launch the GUI in your browser at `http://127.0.0.1:3400`.

After the installer finishes you'll also see: Run APIDACS → enter purchase key → Exit (skip key for FREE mode).

No side-loading. No extra packages. No venv. No `npm install` by hand.

## Launching later

- **Windows:** Double-click the **APIDACS** desktop icon, or run `apidacs serve`
- **macOS:** Open **APIDACS.app** from `/Applications`, or run `apidacs serve`
- **Linux:** Double-click the **APIDACS** desktop icon, or run `apidacs serve`

## Uninstall

- **Windows:** Run `installers/windows/uninstall-windows.ps1`
- **macOS:** Drag `APIDACS.app` from `/Applications` to the Trash
- **Linux:** Run `installers/linux/uninstall-linux.sh`
