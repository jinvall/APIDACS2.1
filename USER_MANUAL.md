# APIDACS User Manual — Install & Run (Noob-Friendly)

Welcome to APIDACS v1.0.0. This guide walks you through installing and running APIDACS with no prior technical experience. You do **not** need to compile anything, download extra packages, or side-load software.

## What You Need Before Starting

APIDACS requires **Node.js version 22.5.0 or newer**. If you already have it, skip to Step 2.

### Install Node.js (once, on your computer)

- **Windows:** Go to https://nodejs.org/ and download the "LTS" installer. Run it and follow the prompts.
- **macOS:** Open Terminal and run: `brew install node@22`  
  (Or download from https://nodejs.org/)
- **Linux:** Go to https://nodejs.org/ and download the LTS version for your distribution.

To check if Node.js is already installed, open a terminal/command prompt and type:

```
node -v
```

If you see a version number like `v22.x.x` or higher, you're good. If you see an error, install Node.js first.

## Step 1: Run `requirements.txt` (Optional / Confirmation)

APIDACS ships a `requirements.txt` file. It confirms there are **no Python/pip packages** to install. You can run it to verify your environment is ready:

```bash
pip install -r requirements.txt
```

This command will complete successfully and install nothing — it's just a formality. APIDACS itself is a Node.js application and needs no `npm install` when using the packaged version.

## Step 2: Install APIDACS

Choose the method for your operating system.

### Windows (PowerShell)

1. Right-click the Start button and select **Terminal (Admin)** or **PowerShell**.
2. Navigate to the folder where you unzipped APIDACS, then go into the `installers/windows` folder.
3. Run:

```powershell
.\install-windows.ps1
```

4. When it finishes, open a **new** terminal window and type:

```powershell
apidacs --help
```

### macOS

1. Open **Terminal** (Cmd + Space, type "Terminal", press Enter).
2. Drag the `install-macos.command` file from the `installers/macos` folder into the Terminal window, then press Enter.  
   (Or double-click the file in Finder.)
3. When it finishes, type:

```bash
apidacs --help
```

### Linux

1. Open your terminal.
2. Go to the `installers/linux` folder where you unzipped APIDACS.
3. Run:

```bash
chmod +x install-linux.sh
./install-linux.sh
```

4. When it finishes, type:

```bash
apidacs --help
```

## Step 3: Start APIDACS

Once installed, start the APIDACS workbench:

```bash
apidacs serve
```

This opens the APIDACS dashboard in your default web browser at `http://127.0.0.1:3000`.

If the browser does not open automatically, open it yourself and go to:

```
http://127.0.0.1:3000
```

## What You'll See

The APIDACS dashboard lets you:

- Scan your code projects for issues and findings
- View security, reliability, and maintenance reports
- Apply suggested fixes and remediations
- Manage billing and subscription tiers
- Generate documentation and release packages

## Uninstalling APIDACS

- **Windows:** Run `installers/windows/uninstall-windows.ps1`
- **macOS:** Drag the APIDACS app from `/Applications` to the Trash
- **Linux:** Run `installers/linux/uninstall-linux.sh`

## Troubleshooting

| Problem | Fix |
|---|---|
| `node: command not found` | Install Node.js 22+ from https://nodejs.org/ |
| `apidacs: command not found` | Restart your terminal after installation, then try again |
| Port 3000 already in use | Close other apps using port 3000, or set `PORT=3400 apidacs serve` |
| Dashboard won't load | Make sure you ran `apidacs serve` first, then visit `http://127.0.0.1:3000` |

## Need Help?

If something isn't working, check that:
1. Node.js 22.5.0 or newer is installed (`node -v`)
2. You ran the installer for your operating system
3. You started APIDACS with `apidacs serve`

That's it — you're ready to use APIDACS.
