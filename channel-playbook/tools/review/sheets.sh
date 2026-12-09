#!/usr/bin/env bash
# Contact sheets for the frame-by-frame review: 4x4 tiles, one frame every N seconds, timestamp burned in.
# Usage: sheets.sh <video.mp4> <out_dir> [start_s=0] [duration_s=whole] [every_s=3]
# Read every sheet (w_01.png, w_02.png, ...) before showing a video to anyone. See STYLE_GUIDE.md "Review checklist".
set -e
V="$1"; O="$2"; S="${3:-0}"; D="${4:-100000}"; R="${5:-3}"
[ -z "$V" ] || [ -z "$O" ] && { echo "usage: sheets.sh video out_dir [start] [dur] [every]"; exit 1; }
mkdir -p "$O"; rm -f "$O"/w_*.png
cp -f C:/Windows/Fonts/arialbd.ttf "$O/arialbd.ttf" 2>/dev/null || true
cd "$O"
ffmpeg -y -loglevel error -ss "$S" -t "$D" -i "$V" \
  -vf "fps=1/$R,scale=480:-1,drawtext=fontfile=arialbd.ttf:text='%{pts\:hms\:$S}':x=8:y=h-34:fontsize=26:fontcolor=white:box=1:boxcolor=black@0.8,tile=4x4" \
  w_%02d.png
ls w_*.png
