#!/bin/bash
cd "$(dirname "$0")"; python brandbook.py; D="$(pwd -W)"
"/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --disable-gpu --allow-file-access-from-files --user-data-dir="$TEMP/sf_pdf" --no-pdf-header-footer --virtual-time-budget=8000 --print-to-pdf="$D/../05-brandbook/Softify-Manual-de-Marca.pdf" "file:///$D/brandbook.html" 2>&1 | tail -1
