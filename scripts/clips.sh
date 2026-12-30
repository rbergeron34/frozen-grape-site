#!/bin/bash
# Cuts one home-page clip from a recording of the real app, plus its first frame.
#   scripts/clips.sh <app-slug> <clip-name> <recording> <start-seconds> <length-seconds> [extra ffmpeg video filters]
# Writes public/assets/apps/<slug>/clips/<name>.mp4 (silent) and <name>.jpg.
# Keep the length under 5 seconds, and use a new name when a clip changes.
set -euo pipefail
slug=$1 name=$2 source=$3 start=$4 length=$5 extra=${6:+$6,}
out="$(cd "$(dirname "$0")/.." && pwd)/public/assets/apps/$slug/clips"
mkdir -p "$out"
# Upright phones are 640 wide (twice their size on the page), sideways ones 1280.
size="scale='if(gt(iw,ih),1280,640)':-2:flags=lanczos"
ffmpeg -v error -y -ss "$start" -t "$length" -i "$source" -an \
  -vf "${extra}fps=30,$size,format=yuv420p" \
  -c:v libx264 -preset slow -crf 28 -profile:v high -movflags +faststart \
  -colorspace bt709 -color_primaries bt709 -color_trc bt709 "$out/$name.mp4"
ffmpeg -v error -y -i "$out/$name.mp4" -frames:v 1 -q:v 3 "$out/$name.jpg"
ls -l "$out/$name.mp4" "$out/$name.jpg" | awk '{print $5, $NF}'
