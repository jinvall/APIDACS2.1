#!/bin/bash
cd "$(dirname "$0")/APIDACS2.1"
clear
echo "============================================"
echo "  APIDACS v2.1 - macOS Installer"
echo "============================================"
echo ""
echo "Installing everything... please wait."
python3 install-macos.py
echo ""
echo "APIDACS is installed and running."
read -p "Press any key to exit... " -n1
