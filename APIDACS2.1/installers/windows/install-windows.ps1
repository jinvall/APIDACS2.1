# APIDACS v2.1 One-Click Windows Installer
# Double-click install-windows.bat or right-click -> Run with PowerShell
# Installs Node.js (if missing), installs dependencies, builds APIDACS,
# installs to %LOCALAPPDATA%\Programs\APIDACS, creates Desktop + Start Menu
# shortcuts, starts the backend (reusing any running instance) and opens the
# GUI. The installed application does not depend on this repository.

param(
  [switch]$NoOpenGui,
  [switch]$NoDesktopIcon
)

$ErrorActionPreference = "Stop"
$ProgressPreference = "SilentlyContinue"

$VERSION = "2.1.0"
$PORT = 3400
$URL = "http://127.0.0.1:$PORT"

Write-Host "================================================" -ForegroundColor Cyan
Write-Host "  APIDACS v$VERSION - One-Click Installer (Windows)" -ForegroundColor Cyan
Write-Host "================================================" -ForegroundColor Cyan
Write-Host ""

# --- Resolve package root ---
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$PackageRoot = Resolve-Path (Join-Path $ScriptDir "..")  # repo root
Write-Host "Package root: $PackageRoot"

# --- Step 1/6: Ensure Node.js >= 22.5.0 -------------------------------------
function Test-NodeOk {
  $cmd = Get-Command node -ErrorAction SilentlyContinue
  if (-not $cmd) { return $false }
  $out = & node -e "const [m,n]=process.versions.node.split('.').map(Number); process.stdout.write((m>22||(m==22&&n>=5))?'OK':'OLD')"
  return $out -eq "OK"
}

Write-Host "[1/6] Checking Node.js..." -ForegroundColor Yellow
$nodeOk = Test-NodeOk
if ($nodeOk) {
  $ver = & node -v
  Write-Host "  Node.js $ver already installed (>= 22.5.0)." -ForegroundColor Green
} else {
  if (Get-Command node -ErrorAction SilentlyContinue) {
    Write-Host "  Node.js found but too old. Upgrading..." -ForegroundColor Yellow
  } else {
    Write-Host "  Node.js not found. Installing..." -ForegroundColor Yellow
  }

  # Try winget first
  $winget = Get-Command winget -ErrorAction SilentlyContinue
  if ($winget) {
    Write-Host "  Installing Node.js LTS via winget..." -ForegroundColor Yellow
    & winget install OpenJS.NodeJS.LTS --silent --accept-package-agreements --accept-source-agreements | Out-Null
    if (Test-NodeOk) {
      Write-Host "  Node.js installed via winget." -ForegroundColor Green
      $nodeOk = $true
    }
  }

  # Direct download fallback from nodejs.org
  if (-not $nodeOk) {
    $tempDir = Join-Path $env:TEMP "apidacs-node"
    New-Item -ItemType Directory -Force -Path $tempDir | Out-Null
    $nodeZip = Join-Path $tempDir "node.zip"
    $nodeUrl = "https://nodejs.org/dist/v22.12.0/node-v22.12.0-win-x64.zip"
    Write-Host "  Downloading Node.js 22.12.0 (this may take a minute)..." -ForegroundColor Yellow
    try {
      Invoke-WebRequest -Uri $nodeUrl -OutFile $nodeZip -TimeoutSec 300 | Out-Null
      Expand-Archive -Path $nodeZip -DestinationPath $tempDir -Force | Out-Null
      $nodeBinDir = (Get-ChildItem -Path $tempDir -Filter "node-*" -Directory | Select-Object -First 1).FullName
      $nodeExe = Join-Path $nodeBinDir "node.exe"
      if (Test-Path $nodeExe) {
        # Add to PATH for this session and user
        $oldPath = [Environment]::GetEnvironmentVariable("Path", "User")
        $newPath = $nodeBinDir + ";" + $oldPath
        [Environment]::SetEnvironmentVariable("Path", $newPath, "User")
        $env:PATH = $nodeBinDir + ";" + $env:PATH
        Write-Host "  Node.js 22.12.0 installed." -ForegroundColor Green
        $nodeOk = $true
      }
    } catch {
      Write-Host "  Direct download failed: $($_.Exception.Message)" -ForegroundColor Red
    }
  }
}

if (-not $nodeOk) {
  throw "Node.js >= 22.5.0 could not be installed automatically. Please install from https://nodejs.org/ and re-run this installer."
}

RefreshEnv 2>$null || { }
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
  throw "node is not on PATH after installation attempt."
}
Write-Host "  Node.js ready: $(node -v)" -ForegroundColor Green

# --- Step 2/6: Ensure dependencies installed & CLI built --------------------
function Ensure-Build {
  Write-Host "[2/6] Preparing APIDACS (npm install + build)..." -ForegroundColor Yellow
  $cli = Join-Path $PackageRoot "dist-cli\apidacs.cjs"
  $server = Join-Path $PackageRoot "dist-cli\server.cjs"
  $needBuild = $false
  if (-not (Test-Path $cli) -or -not (Test-Path $server)) { $needBuild = $true }

  if ($needBuild) {
    Write-Host "  Running npm install..." -ForegroundColor Yellow
    & npm install --no-audit --no-fund
    if ($LASTEXITCODE -ne 0) { throw "npm install failed." }
    Write-Host "  Running npm run build..." -ForegroundColor Yellow
    & npm run build
    if ($LASTEXITCODE -ne 0) { throw "npm run build failed." }
  } else {
    Write-Host "  Pre-built CLI found. Skipping build." -ForegroundColor Green
  }

  if (-not (Test-Path $cli)) { throw "APIDACS CLI (dist-cli/apidacs.cjs) missing after build." }
  Write-Host "  APIDACS CLI ready." -ForegroundColor Green
}

Ensure-Build

# --- Step 3/6: Install APIDACS files (fixed location; preserves user data) --
function Install-Files {
  Write-Host "[3/6] Installing APIDACS..." -ForegroundColor Yellow
  $InstallDir = Join-Path $env:LOCALAPPDATA "Programs\APIDACS"
  $BinDir = Join-Path $InstallDir "bin"
  $LibDir = Join-Path $InstallDir "dist-cli"
  $WebSrc = Join-Path $PackageRoot "dist"
  if (-not (Test-Path (Join-Path $WebSrc "index.html"))) { $WebSrc = Join-Path $PackageRoot "web" }

  New-Item -ItemType Directory -Force -Path $BinDir | Out-Null
  New-Item -ItemType Directory -Force -Path $LibDir | Out-Null

  Copy-Item -Force (Join-Path $PackageRoot "dist-cli\apidacs.cjs") (Join-Path $LibDir "apidacs.cjs")
  $serverSrc = Join-Path $PackageRoot "dist-cli\server.cjs"
  if (Test-Path $serverSrc) { Copy-Item -Force $serverSrc (Join-Path $LibDir "server.cjs") }

  if (Test-Path (Join-Path $WebSrc "index.html")) {
    $WebDest = Join-Path $InstallDir "web"
    if (Test-Path $WebDest) { Remove-Item -Recurse -Force $WebDest }
    Copy-Item -Recurse -Force $WebSrc $WebDest
  }

  # Wrapper scripts
  $bat = Join-Path $BinDir "apidacs.bat"
  Set-Content -Path $bat -Value @"
@echo off
node --no-warnings """$LibDir\apidacs.cjs""" %*
"@
  $ps1 = Join-Path $BinDir "apidacs.ps1"
  Set-Content -Path $ps1 -Value @"
param([switch]$NoOpen)
$node = "node"
$cli = """$LibDir\apidacs.cjs"""
if ($NoOpen) { & $node --no-warnings $cli @args } else { & $node --no-warnings $cli serve @args }
"@

  # Add to User PATH idempotently
  $UserPath = [Environment]::GetEnvironmentVariable("Path", "User")
  $Parts = if ($UserPath) { $UserPath.Split(";") | Where-Object { $_ } } else { @() }
  if ($Parts -notcontains $BinDir) {
    $NewPath = ($Parts + $BinDir) -join ";"
    [Environment]::SetEnvironmentVariable("Path", $NewPath, "User")
    $env:PATH = $env:PATH + ";" + $BinDir
  }

  Write-Host "  Installed to $InstallDir" -ForegroundColor Green
  return @{ InstallDir = $InstallDir; BinDir = $BinDir; LibDir = $LibDir }
}

$install = Install-Files

# --- Step 4/6: Desktop shortcut + Start Menu --------------------------------
function Create-Shortcuts {
  if ($NoDesktopIcon) { Write-Host "[4/6] Skipping desktop icon." -ForegroundColor Yellow; return }
  Write-Host "[4/6] Creating desktop shortcut..." -ForegroundColor Yellow
  $DesktopDir = [Environment]::GetFolderPath("Desktop")
  $WshShell = New-Object -ComObject WScript.Shell
  $shortcut = $WshShell.CreateShortcut(Join-Path $DesktopDir "APIDACS.lnk")
  $shortcut.TargetPath = "powershell.exe"
  $shortcut.Arguments = "-WindowStyle Hidden -ExecutionPolicy Bypass -Command `"& '$($install.BinDir)\apidacs.ps1' serve --port $PORT --desktop --open`""
  $shortcut.WorkingDirectory = $HOME
  $iconSrc = Join-Path $PackageRoot "assets\icons\icon.ico"
  if (Test-Path $iconSrc) { $shortcut.IconLocation = $iconSrc }
  $shortcut.Save()

  # Start Menu
  $StartMenuDir = Join-Path $env:APPDATA "Microsoft\Windows\Start Menu\Programs\APIDACS"
  New-Item -ItemType Directory -Force -Path $StartMenuDir | Out-Null
  $sm = $WshShell.CreateShortcut(Join-Path $StartMenuDir "APIDACS Workbench.lnk")
  $sm.TargetPath = "powershell.exe"
  $sm.Arguments = "-WindowStyle Hidden -ExecutionPolicy Bypass -Command `"& '$($install.BinDir)\apidacs.ps1' serve --port $PORT --desktop --open`""
  $sm.WorkingDirectory = $HOME
  if (Test-Path $iconSrc) { $sm.IconLocation = $iconSrc }
  $sm.Save()

  # Uninstaller shortcut (copy alongside installed files)
  $uninstSrc = Join-Path $PackageRoot "installers\windows\uninstall-windows.ps1"
  $uninstDst = Join-Path $install.InstallDir "uninstall-windows.ps1"
  if (Test-Path $uninstSrc) { Copy-Item -Force $uninstSrc $uninstDst }

  Write-Host "  Desktop + Start Menu shortcuts created." -ForegroundColor Green
}

Create-Shortcuts

# --- Step 5/6: Start backend (reuse if already running) ---------------------
function Is-Running {
  try {
    $client = New-Object System.Net.WebClient
    $client.DownloadString("$URL/api/health") | Out-Null
    $client.Dispose()
    return $true
  } catch { return $false }
}

Write-Host "[5/6] Starting APIDACS backend..." -ForegroundColor Yellow
if (Is-Running) {
  Write-Host "  APIDACS is already running at $URL — reusing existing instance." -ForegroundColor Green
} else {
  $psi = New-Object System.Diagnostics.ProcessStartInfo
  $psi.FileName = "powershell.exe"
  $psi.Arguments = "-WindowStyle Hidden -ExecutionPolicy Bypass -Command `"& '$($install.BinDir)\apidacs.ps1' serve --port $PORT --desktop`""
  $psi.UseShellExecute = $true
  $psi.CreateNoWindow = $true
  [System.Diagnostics.Process]::Start($psi) | Out-Null

  Write-Host "  Waiting for APIDACS to start..." -ForegroundColor Yellow
  $client = New-Object System.Net.WebClient
  $ready = $false
  for ($i = 0; $i -lt 60; $i++) {
    Start-Sleep -Milliseconds 500
    try {
      $client.DownloadString("$URL/api/health") | Out-Null
      $ready = $true
      break
    } catch { }
  }
  $client.Dispose()
  if (-not $ready) {
    throw "APIDACS backend did not respond at $URL within 30 seconds. Check $($install.InstallDir)\server.log."
  }
  Write-Host "  APIDACS backend ready at $URL" -ForegroundColor Green
}

# --- Step 6/6: Validate + open GUI ------------------------------------------
Write-Host "[6/6] Validating installation and opening GUI..." -ForegroundColor Yellow
if (-not (Is-Running)) {
  throw "APIDACS backend is not responding at $URL."
}
$required = @(
  Join-Path $install.BinDir "apidacs.bat",
  Join-Path $install.LibDir "apidacs.cjs",
  Join-Path $install.LibDir "server.cjs",
  Join-Path $install.InstallDir "web\index.html"
)
foreach ($req in $required) {
  if (-not (Test-Path $req)) { throw "Installed APIDACS file missing: $req" }
}
Write-Host "  Installation validated: backend + GUI are running at $URL" -ForegroundColor Green

if (-not $NoOpenGui) {
  Start-Process $URL
}

Write-Host ""
Write-Host "================================================" -ForegroundColor Cyan
Write-Host "  APIDACS installation complete!" -ForegroundColor Green
Write-Host "  Double-click the APIDACS desktop icon to open." -ForegroundColor Green
Write-Host "================================================" -ForegroundColor Cyan
