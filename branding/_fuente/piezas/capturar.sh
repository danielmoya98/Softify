#!/bin/bash
# uso: capturar.sh pieza ancho alto escala
cd "$(dirname "$0")"; D="$(pwd -W)"
"/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files --user-data-dir="$TEMP/sf_$1" --window-size=$2,$3 --force-device-scale-factor=${4:-1} --virtual-time-budget=3000 --screenshot="$D/$1.png" "file:///$D/$1.html" >/dev/null 2>&1; rm -rf "$TEMP/sf_$1"
