#!/bin/bash
# 輸出 out.mp4（約 4 分鐘，請在背景執行）
cd "$(dirname "$0")"; T=$(python3 -c "import re;print(int(float(re.search(r'\"total\": ([\d.]+)',open('data.js').read())[1])*15)+1)")
for k in 0 1 2 3; do node shot.js r $((T*k/4)) $((T*(k+1)/4)) p$k.mp4 & done; wait
printf "file p0.mp4\nfile p1.mp4\nfile p2.mp4\nfile p3.mp4\n" > l.txt
ffmpeg -y -loglevel error -f concat -i l.txt -i voice.wav -map 0:v -map 1:a -c:v copy -af loudnorm=I=-15:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 160k -movflags +faststart out.mp4 && ffprobe -v error -show_entries format=duration,size -of compact out.mp4
