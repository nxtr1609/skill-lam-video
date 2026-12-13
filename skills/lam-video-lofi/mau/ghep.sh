#!/usr/bin/env bash
# Ghép video: vòng lặp khung/vong/*.jpg nối đuôi cho đủ độ dài nhạc, phóng lên 2560×1080 (21:9) hoặc 1920×1080 (16:9),
# mờ vào/ra, gắn nhạc. Có thể trộn thêm tiếng nền (mưa, gió…) nhỏ dưới nhạc.
# Chạy:  bash ghep.sh nhac.wav ra.mp4 [tieng_nen.wav]
set -e
cd "$(dirname "$0")"
NHAC="${1:?thiếu file nhạc}"; RA="${2:?thiếu file ra}"; NEN="$3"
GIAY=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$NHAC")
mkdir -p xuat
TIENG="$NHAC"
if [ -n "$NEN" ]; then   # tiếng nền lặp lại cho đủ dài, nhỏ hơn nhạc ~11 dB
  TIENG="xuat/tieng_tron.wav"
  ffmpeg -v error -y -i "$NHAC" -stream_loop -1 -i "$NEN" -filter_complex \
    "[0:a]loudnorm=I=-15[n];[1:a]loudnorm=I=-26,atrim=0:$GIAY,afade=t=in:d=4,afade=t=out:st=$(awk "BEGIN{print $GIAY-8}"):d=8[m];[n][m]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.89[a]" \
    -map "[a]" -ar 48000 "$TIENG"
fi
# khung rộng hơn 2:1 → 21:9 (2560×1080), còn lại → 16:9 (1920×1080)
CO=$(ffprobe -v error -show_entries stream=width,height -of csv=p=0 khung/vong/00000.jpg)
CO_RA=$(awk -F, '{print ($1/$2 > 2) ? "2560:1080" : "1920:1080"}' <<< "$CO")
HINH="xuat/hinh_$(printf %.0f "$GIAY")s_${CO_RA%%:*}.mp4"
if [ ! -f "$HINH" ]; then   # phần hình chỉ mã hoá một lần, đổi nhạc thì chỉ gắn lại tiếng
  ffmpeg -v error -y -stream_loop -1 -framerate 30 -i khung/vong/%05d.jpg -t "$GIAY" \
    -vf "scale=$CO_RA:flags=lanczos,fade=t=in:st=0:d=2.5,fade=t=out:st=$(awk "BEGIN{print $GIAY-4}"):d=4,format=yuv420p" \
    -c:v libx264 -preset slow -crf 20 -r 30 "$HINH"
fi
ffmpeg -v error -y -i "$HINH" -i "$TIENG" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest "$RA"
echo "Đã ghép: $RA"
