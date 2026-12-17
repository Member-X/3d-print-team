#!/bin/sh
# Record the Bambu P2S camera through Bambu Studio's "Go Live" stream (RTP on 127.0.0.1:1234,
# described by cameratools/ffmpeg.sdp). Bambu Studio must be open with Go Live switched on.
#
#   sh p2s-cam.sh clip  <out.mp4> <seconds>        real-time clip (15 fps)
#   sh p2s-cam.sh lapse <out-folder> <every-sec>   one JPEG every N seconds until stopped (timelapse)
#   sh p2s-cam.sh build <out-folder> <out.mp4>     join the timelapse JPEGs into a 30 fps MP4
#   sh p2s-cam.sh record <out-folder> <max-sec>    BOTH at once: real-time video in 10-min parts + a JPEG every 10 s
#
# Only ONE recorder can read the stream at a time (two ffmpegs on port 1234 both fail), so use record for a whole print.
#
# Re-encodes on purpose: "-c copy" gives zero timestamps and decode errors from this stream.
SDP="C:/Users/steve/AppData/Roaming/BambuStudio/cameratools/ffmpeg.sdp"
IN="-protocol_whitelist file,udp,rtp -use_wallclock_as_timestamps 1 -i $SDP"

case "$1" in
  clip)
    ffmpeg -y -hide_banner -loglevel fatal $IN -t "${3:-10}" -vf fps=15 -c:v libx264 -crf 18 -pix_fmt yuv420p "$2" ;;
  lapse)
    mkdir -p "$2"
    # numbered by start time so a restart never overwrites earlier frames
    ffmpeg -hide_banner -loglevel fatal $IN -vf "fps=1/${3:-10}" -q:v 2 "$2/f$(date +%H%M%S)_%05d.jpg" ;;
  build)
    (cd "$2" && ls *.jpg | sort | sed "s/^/file '/; s/$/'/") > "$2/list.txt"
    ffmpeg -y -hide_banner -loglevel error -f concat -safe 0 -r 30 -i "$2/list.txt" -c:v libx264 -crf 18 -pix_fmt yuv420p "$3" ;;
  record)
    mkdir -p "$2/realtime" "$2/lapse"
    T=$(date +%H%M%S)
    ffmpeg -hide_banner -loglevel fatal $IN -t "${3:-16200}" \
      -map 0:v -vf fps=15 -c:v libx264 -preset veryfast -crf 23 -pix_fmt yuv420p -f segment -segment_time 600 -reset_timestamps 1 "$2/realtime/rt${T}_%03d.mp4" \
      -map 0:v -vf fps=1/10 -q:v 2 "$2/lapse/f${T}_%05d.jpg" ;;
  *) echo "usage: p2s-cam.sh clip|lapse|build ..." ;;
esac
