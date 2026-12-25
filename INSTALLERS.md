# APIDACS One-Click Installers

Open **`install.html`** at the repository root in your browser. It shows exactly three choices — Windows, macOS, and Linux — all with the same APIDACS icon. Click your operating system.

## The only thing you click

| Platform | Button | Installer downloaded |
|----------|--------|---------------------|
| **Windows** | Windows | `installers/windows/install.py` |
| **macOS** | macOS | `installers/macos/install.py` |
| **Linux** | Linux | `installers/linux/install.py` |

The correct choice for your device is pre-marked "Recommended for this device."

## What the installer does

1. Installs **Node.js 22.5.0+** if missing (no manual download)
2. Installs dependencies and builds APIDACS (`npm install` + `npm run build`)
3. Installs APIDACS to the correct system location
4. Creates a **desktop launch icon** with the APIDACS icon
5. Starts the server and **automatically opens the GUI** in your browser

After installation finishes, you get three options:
- **Run APIDACS** — opens the GUI at `http://127.0.0.1:3400`
- **Enter purchase key** — unlock premium features (or skip for FREE mode)
- **Exit** — close the installer (APIDACS keeps running in the background)

No side-loading. No extra packages. No venv. No `npm install` by hand.

## Launching later

- **Windows:** Double-click the **APIDACS** desktop icon, or run `apidacs serve`
- **macOS:** Open **APIDACS.app** from `/Applications`, or run `apidacs serve`
- **Linux:** Double-click the **APIDACS** desktop icon, or run `apidacs serve`

## Uninstall

- **Windows:** Run `installers/windows/uninstall-windows.ps1`
- **macOS:** Drag `APIDACS.app` from `/Applications` to the Trash
- **Linux:** Run `installers/linux/uninstall-linux.sh`
