#!/usr/bin/env bash
# Close-up check of a short stretch: one frame per second (or per 0.5 s with rate 2), 3x3 tiles, larger frames.
# Use it wherever a contact sheet looks doubtful (a zoom, a part moving near another, a label change).
# Usage: zoom.sh <video.mp4> <start_s> <duration_s> <out.png> [fps=1]
set -e
V="$1"; S="$2"; D="${3:-8}"; OUT="$4"; F="${5:-1}"
DIR=$(dirname "$OUT"); mkdir -p "$DIR"; cp -f C:/Windows/Fonts/arialbd.ttf "$DIR/arialbd.ttf" 2>/dev/null || true
cd "$DIR"
ffmpeg -y -loglevel error -ss "$S" -t "$D" -i "$V" \
  -vf "fps=$F,scale=640:-1,drawtext=fontfile=arialbd.ttf:text='%{pts\:hms\:$S}':x=8:y=h-34:fontsize=26:fontcolor=white:box=1:boxcolor=black@0.8,tile=3x3" \
  -frames:v 1 "$(basename "$OUT")"
echo "$OUT"
