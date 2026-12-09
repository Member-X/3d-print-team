#!/usr/bin/env bash
# Last numbers before a video is shown: length, loudness and peak. Targets: Long >= 8:00 (480 s),
# Short <= 60 s, integrated loudness about -14 LUFS, true peak at or below -1.5 dBTP.
# Usage: final_check.sh <video.mp4>
V="$1"
echo "duration_s: $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$V")"
ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate -of csv=p=0 "$V" | sed 's/^/video: /'
ffmpeg -hide_banner -i "$V" -af ebur128=peak=true -vn -f null - 2>&1 | grep -E "^\s+(I:|Peak:)" | tail -2
