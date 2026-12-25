#!/bin/bash
cd "$(dirname "$0")"
clear
echo "============================================"
echo "  APIDACS v2.1 - macOS Installer"
echo "  Automated Project Integrity, Dependancy"
echo "  Tracker & Agent Compliance System"
echo "============================================"
echo ""
echo "Installing everything... please wait."
python3 install-macos.py
echo ""
echo "APIDACS is installed and running."
read -p "Press any key to exit... " -n1
