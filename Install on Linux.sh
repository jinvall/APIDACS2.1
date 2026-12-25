#!/bin/bash
cd "$(dirname "$0")/APIDACS2.1"
clear
echo "============================================"
echo "  APIDACS v2.1 - Linux Installer"
echo "============================================"
echo ""
echo "Installing everything... please wait."
python3 install-linux.py
echo ""
echo "APIDACS is installed and running."
read -p "Press any key to exit... " -n1
