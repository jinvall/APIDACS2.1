@echo off
:: APIDACS One-Click Windows Installer
:: Double-click this file. It launches the PowerShell installer with bypassed execution policy.
setlocal enabledelayedexpansion

echo.
echo ============================================
echo   APIDACS v2.1.0 - One-Click Installer
echo ============================================
echo.

:: Locate the script directory
set "SCRIPT_DIR=%~dp0"

:: Launch PowerShell installer
powershell.exe -NoProfile -ExecutionPolicy Bypass -Command "& '%SCRIPT_DIR%install-windows.ps1'"

if ERRORLEVEL 1 (
  echo.
  echo Installation encountered an error. See messages above.
  pause
  exit /b 1
)

echo.
echo Done. Press any key to exit.
pause >nul
