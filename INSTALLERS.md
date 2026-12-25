# APIDACS One-Click Installers

Open **`install.html`** at the repository root in your browser. It shows exactly three choices — Windows, macOS, and Linux — all with the same APIDACS icon. Click your operating system.

## The only thing you click

| Platform | Button | Installer launched |
|----------|--------|-------------------|
| **Windows** | Windows | `installers/windows/install-windows.bat` |
| **macOS** | macOS | `installers/macos/install-macos.command` |
| **Linux** | Linux | `installers/linux/install-linux.sh` |

The correct choice for your device is pre-marked "Recommended for this device."

## What each choice does

1. Installs **Node.js 22.5.0+** if missing (no manual download)
2. Installs dependencies and builds APIDACS (`npm install` + `npm run build`)
3. Creates a **desktop launch icon** with the APIDACS icon
4. **Automatically opens the APIDACS GUI** in your browser when finished

No side-loading. No extra packages. No venv. No `npm install` by hand.

## Launching later

- **Windows:** Double-click the **APIDACS** desktop icon, or run `apidacs serve`
- **macOS:** Open **APIDACS.app** from `/Applications`, or run `apidacs serve`
- **Linux:** Double-click the **APIDACS** desktop icon, or run `apidacs serve`

## Uninstall

- **Windows:** Run `installers/windows/uninstall-windows.ps1`
- **macOS:** Drag `APIDACS.app` from `/Applications` to the Trash
- **Linux:** Run `installers/linux/uninstall-linux.sh`
