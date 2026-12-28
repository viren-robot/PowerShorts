#!/bin/bash
# bash make.sh "Video name"  (run in the project folder, after voice.py, scenes.js and sfx.py are ready)
set -e; S="$(cd "$(dirname "$0")" && pwd)"
python3 "$S/sound.py"
node "$S/render.js" 0 .5 p0.mp4 & A=$!; node "$S/render.js" .5 1 p1.mp4 & B=$!; wait $A; wait $B
printf "file p0.mp4\nfile p1.mp4\n" > l.txt; ffmpeg -y -loglevel error -f concat -i l.txt -c copy v.mp4
ffmpeg -y -loglevel error -i v.mp4 -i mix.wav -map 0:v -map 1:a -c:v copy -af loudnorm=I=-14:TP=-1.2:LRA=9 -ar 48000 -c:a aac -b:a 256k -movflags +faststart "$1.mp4"
ffprobe -v error -show_entries stream=codec_name,width,height,duration -of csv "$1.mp4"
echo "still moments (want 0): $(ffmpeg -hide_banner -i v.mp4 -vf freezedetect=n=-45dB:d=0.1 -f null - 2>&1 | grep -c freeze_start || true)"
ffmpeg -hide_banner -i "$1.mp4" -af ebur128=peak=true -f null - 2>&1 | grep -E "^ +(I|Peak):"
ffmpeg -y -loglevel error -i v.mp4 -vf "fps=1.45,scale=216:-1,tile=12x5" -frames:v 1 sheet.jpg; echo "look at sheet.jpg"
