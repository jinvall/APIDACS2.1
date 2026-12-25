# APIDACS One-Click Installers

Double-click **`install.html`** at the repository root. It opens a window with exactly three choices — Windows, macOS, and Linux — all sharing the same APIDACS icon. Pick your operating system and the installer runs automatically.

## The only thing you click

| Platform | Button label | Installer launched |
|----------|-------------|-------------------|
| **Windows** | Windows | `installers/windows/install-windows.bat` |
| **macOS** | macOS | `installers/macos/install-macos.command` |
| **Linux** | Linux | `installers/linux/install-linux.sh` |

## What each choice does

1. Installs **Node.js 22.5.0+** if missing (no manual download)
2. Installs dependencies and builds APIDACS (`npm install` + `npm run build`)
3. Creates a **desktop launch icon** with the APIDACS icon
4. **Automatically opens the APIDACS GUI** in your browser

No side-loading. No extra packages. No venv. No `npm install` by hand. `requirements.txt` is a no-op confirmation (APIDACS is Node.js).

## Launching later

- **Windows:** Double-click the **APIDACS** desktop icon, or run `apidacs serve`
- **macOS:** Open **APIDACS.app** from `/Applications`, or run `apidacs serve`
- **Linux:** Double-click the **APIDACS** desktop icon, or run `apidacs serve`

## Uninstall

- **Windows:** Run `installers/windows/uninstall-windows.ps1`
- **macOS:** Drag `APIDACS.app` from `/Applications` to the Trash
- **Linux:** Run `installers/linux/uninstall-linux.sh`
