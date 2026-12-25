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

1. Click your operating system.
2. Click the **INSTALL APIDACS** button.
3. Watch the progress display as the installer sets up everything automatically.
4. When you see **APIDACS 2.1 successfully installed!**, click **LAUNCH APIDACS**.

The installer automatically:
- Detects your operating system and architecture.
- Installs Node.js 22.5.0+ if missing.
- Installs project dependencies.
- Builds APIDACS.
- Configures the application directory.
- Creates a permanent application launcher (desktop + application menu on Linux, desktop + Start Menu on Windows, APIDACS.app in Applications on macOS).
- Validates the completed installation.

No manual dependency installation. No terminal commands. No advanced options.

## Completion

Display:

**APIDACS 2.1 successfully installed!**

Provide one prominent button:

**LAUNCH APIDACS**

## Launching later

- **Windows:** Double-click the **APIDACS** desktop icon, or run `apidacs serve`
- **macOS:** Open **APIDACS.app** from `/Applications`, or run `apidacs serve`
- **Linux:** Double-click the **APIDACS** desktop icon, or run `apidacs serve`

The launcher starts the backend automatically, opens the GUI, detects an already-running instance and reuses it, handles shutdown and restart cleanly, and works after reboot. The installed application does not depend on the cloned repository remaining in place.

## Uninstall

- **Windows:** Run `installers/windows/uninstall-windows.ps1`
- **macOS:** Drag `APIDACS.app` from `/Applications` to the Trash
- **Linux:** Run `installers/linux/uninstall-linux.sh`
