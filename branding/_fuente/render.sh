#!/bin/bash
# uso: render.sh porcentaje muestras escena...
cd "$(dirname "$0")"; p=$1; m=$2; shift 2
for s in "$@"; do t=$SECONDS; "/c/Program Files/Blender Foundation/Blender 5.3/blender.exe" -b --factory-startup -P escenas.py -- $s $p $m 2>&1 | grep -E "Error|error|line [0-9]+" ; echo "$s $((SECONDS-t))s"; done
