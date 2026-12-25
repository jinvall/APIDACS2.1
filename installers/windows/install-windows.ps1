# APIDACS One-Click Windows Installer
# Double-click install-windows.bat or right-click -> Run with PowerShell
# Installs Node.js (if missing), builds APIDACS, creates desktop icon, opens GUI.

param(
  [switch]$NoOpenGui,
  [switch]$NoDesktopIcon
)

$ErrorActionPreference = "Stop"
$ProgressPreference = "SilentlyContinue"

Write-Host "================================================" -ForegroundColor Cyan
Write-Host "  APIDACS v1.0.0 - One-Click Installer (Windows)" -ForegroundColor Cyan
Write-Host "================================================" -ForegroundColor Cyan
Write-Host ""

# --- Resolve package root (folder containing this installer) ---
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$PackageRoot = Resolve-Path (Join-Path $ScriptDir "..")  # repo root
Write-Host "Package root: $PackageRoot"

# --- Step 1: Ensure Node.js >= 22.5.0 ---
function Ensure-NodeJs {
  Write-Host "[1/5] Checking Node.js..." -ForegroundColor Yellow
  $nodeCmd = Get-Command node -ErrorAction SilentlyContinue
  if ($nodeCmd) {
    $ver = & node -e "const [m,n]=process.versions.node.split('.').map(Number); process.stdout.write((m>22||(m==22&&n>=5))?'OK:'+process.versions.node:'OLD:'+process.versions.node)"
    if ($ver -like "OK:*") {
      Write-Host "  Node.js $($ver.Split(':')[1]) already installed." -ForegroundColor Green
      return $true
    }
    Write-Host "  Node.js found but too old ($($ver.Split(':')[1])). Upgrading..." -ForegroundColor Yellow
  } else {
    Write-Host "  Node.js not found. Installing..." -ForegroundColor Yellow
  }

  # Try winget first
  $winget = Get-Command winget -ErrorAction SilentlyContinue
  if ($winget) {
    Write-Host "  Installing Node.js LTS via winget..." -ForegroundColor Yellow
    & winget install OpenJS.NodeJS.LTS --silent --accept-package-agreements --accept-source-agreements
    if (Get-Command node -ErrorAction SilentlyContinue) {
      Write-Host "  Node.js installed via winget." -ForegroundColor Green
      return $true
    }
    Write-Host "  winget install did not place node on PATH. Trying direct download..." -ForegroundColor Yellow
  }

  # Direct download fallback from nodejs.org
  $tempDir = Join-Path $env:TEMP "apidacs-node"
  New-Item -ItemType Directory -Force -Path $tempDir | Out-Null
  $nodeZip = Join-Path $tempDir "node.zip"
  $nodeUrl = "https://nodejs.org/dist/v22.12.0/node-v22.12.0-win-x64.zip"
  Write-Host "  Downloading Node.js 22.12.0 (this may take a minute)..." -ForegroundColor Yellow
  try {
    Invoke-WebRequest -Uri $nodeUrl -OutFile $nodeZip -TimeoutSec 300
    Expand-Archive -Path $nodeZip -DestinationPath $tempDir -Force
    $nodeBinDir = (Get-ChildItem -Path $tempDir -Filter "node-*" -Directory).FullName
    $nodeExe = Join-Path $nodeBinDir "node.exe"
    if (Test-Path $nodeExe) {
      # Add to PATH for this session and user
      [Environment]::SetEnvironmentVariable("Path", $nodeBinDir + ";" + [Environment]::GetEnvironmentVariable("Path", "User"), "User")
      $env:PATH = $nodeBinDir + ";" + $env:PATH
      Write-Host "  Node.js 22.12.0 installed." -ForegroundColor Green
      return $true
    }
  } catch {
    Write-Host "  Direct download failed: $($_.Exception.Message)" -ForegroundColor Red
  }

  throw "Node.js >= 22.5.0 could not be installed automatically. Please install from https://nodejs.org/ and re-run this installer."
}

Ensure-NodeJs

# Refresh node command
$nodeCmd = Get-Command node -ErrorAction SilentlyContinue
if (-not $nodeCmd) { throw "node is not on PATH after installation attempt." }

# --- Step 2: Ensure dependencies installed & CLI built ---
function Ensure-Build {
  Write-Host "[2/5] Preparing APIDACS (npm install + build)..." -ForegroundColor Yellow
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

# --- Step 3: Install APIDACS files ---
function Install-Files {
  Write-Host "[3/5] Installing APIDACS..." -ForegroundColor Yellow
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

# --- Step 4: Desktop shortcut + Start Menu ---
function Create-Shortcuts {
  if ($NoDesktopIcon) { Write-Host "[4/5] Skipping desktop icon." -ForegroundColor Yellow; return }
  Write-Host "[4/5] Creating desktop shortcut..." -ForegroundColor Yellow
  $DesktopDir = [Environment]::GetFolderPath("Desktop")
  $WshShell = New-Object -ComObject WScript.Shell
  $shortcut = $WshShell.CreateShortcut(Join-Path $DesktopDir "APIDACS.lnk")
  $shortcut.TargetPath = "powershell.exe"
  $shortcut.Arguments = "-WindowStyle Hidden -ExecutionPolicy Bypass -Command `"& '$($install.BinDir)\apidacs.ps1' serve --port 3400 --desktop --open`""
  $shortcut.WorkingDirectory = $HOME
  $iconSrc = Join-Path $PackageRoot "assets\icons\icon.ico"
  if (Test-Path $iconSrc) { $shortcut.IconLocation = $iconSrc }
  $shortcut.Save()

  # Start Menu
  $StartMenuDir = Join-Path $env:APPDATA "Microsoft\Windows\Start Menu\Programs\APIDACS"
  New-Item -ItemType Directory -Force -Path $StartMenuDir | Out-Null
  $sm = $WshShell.CreateShortcut(Join-Path $StartMenuDir "APIDACS Workbench.lnk")
  $sm.TargetPath = "powershell.exe"
  $sm.Arguments = "-WindowStyle Hidden -ExecutionPolicy Bypass -Command `"& '$($install.BinDir)\apidacs.ps1' serve --port 3400 --desktop --open`""
  $sm.WorkingDirectory = $HOME
  if (Test-Path $iconSrc) { $sm.IconLocation = $iconSrc }
  $sm.Save()
  Write-Host "  Desktop + Start Menu shortcuts created." -ForegroundColor Green
}

Create-Shortcuts

# --- Step 5: Start server + open GUI ---
function Launch-Gui {
  if ($NoOpenGui) {
    Write-Host "[5/5] Skipping GUI launch." -ForegroundColor Yellow
    Write-Host "Run: apidacs serve" -ForegroundColor Green
    return
  }
  Write-Host "[5/5] Starting APIDACS GUI..." -ForegroundColor Yellow
  $port = 3400
  $url = "http://127.0.0.1:$port"
  # Start server detached
  $psi = New-Object System.Diagnostics.ProcessStartInfo
  $psi.FileName = "powershell.exe"
  $psi.Arguments = "-WindowStyle Hidden -ExecutionPolicy Bypass -Command `"& '$($install.BinDir)\apidacs.ps1' serve --port $port --desktop`""
  $psi.UseShellExecute = $true
  $psi.CreateNoWindow = $true
  [System.Diagnostics.Process]::Start($psi) | Out-Null

  # Wait for server to be ready
  Write-Host "  Waiting for APIDACS to start..." -ForegroundColor Yellow
  $client = New-Object System.Net.WebClient
  $ready = $false
  for ($i = 0; $i -lt 30; $i++) {
    Start-Sleep -Milliseconds 500
    try {
      $client.DownloadString("$url/api/health") | Out-Null
      $ready = $true
      break
    } catch { }
  }
  if ($ready) {
    Write-Host "  APIDACS is ready at $url" -ForegroundColor Green
    Start-Process $url
  } else {
    Write-Host "  Server did not respond in time. Open $url manually." -ForegroundColor Red
  }
}

Launch-Gui

Write-Host ""
Write-Host "================================================" -ForegroundColor Cyan
Write-Host "  APIDACS installation complete!" -ForegroundColor Green
Write-Host "  Double-click the APIDACS desktop icon to open." -ForegroundColor Green
Write-Host "================================================" -ForegroundColor Cyan
