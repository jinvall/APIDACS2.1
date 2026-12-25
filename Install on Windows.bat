@echo off
cd /d "%~dp0"
title APIDACS Installer - Windows
echo.
echo ============================================
echo   APIDACS v2.1 - Windows Installer
echo   Automated Project Integrity, Dependancy
echo   Tracker & Agent Compliance System
echo ============================================
echo.
echo Installing everything... please wait.
python install-windows.py
if %ERRORLEVEL% NEQ 0 (
  echo.
  echo Installer finished with errors. Press any key to exit.
  pause >nul
  exit /b %ERRORLEVEL%
)
echo.
echo APIDACS is installed and running.
pause >nul
