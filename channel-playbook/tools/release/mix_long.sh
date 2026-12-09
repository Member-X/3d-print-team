#!/usr/bin/env bash
# Render a Remotion composition silently, then lay the voiceover and ducked music under it (the channel's mix chain).
# Usage: mix_long.sh <CompositionId> <project_dir> <voice_base> <out.mp4> <music.wav>
#   voice_base = the voiceover file name without extension, e.g. stacking-box-tutorial-voiceover-held
#   (needs <voice_base>.wav and <voice_base>.sections.json with "total" in the project dir)
# Chain: music -20 dB, sidechain-ducked under the voice, 3 s fade out, loudnorm -14 LUFS / -2 dBTP,
# alimiter with level=disabled (without it the limiter re-gains the signal and peaks clip).
set -e
COMP="$1"; PROJ="$2"; VB="$3"; OUT="$4"; MUSIC="$5"
STUDIO="$(cd "$(dirname "$0")/../../.." && pwd)/animation-studio"
TMP="${TMPDIR:-/tmp}/mix_long_$$"; mkdir -p "$TMP"
( cd "$STUDIO" && npx remotion render src/index.ts "$COMP" "$TMP/silent.mp4" --muted --log=error )
cd "$PROJ"
T=$(python -c "import json;print(json.load(open('$VB.sections.json'))['total'])")
FO=$(python -c "print($T-3)")
ffmpeg -y -loglevel error -i "$TMP/silent.mp4" -i "$VB.wav" -stream_loop -1 -i "$MUSIC" -filter_complex \
 "[1:a]aresample=48000,apad=whole_dur=$T,asplit=2[v][vk];[2:a]aresample=48000,volume=-20dB,atrim=0:$T[m];[m][vk]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=400[md];[v][md]amix=inputs=2:normalize=0:duration=first,afade=t=out:st=$FO:d=3,loudnorm=I=-14:TP=-2:LRA=11,alimiter=limit=0.79:level=disabled[a]" \
 -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -shortest "$OUT"
rm -rf "$TMP"
ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT"
