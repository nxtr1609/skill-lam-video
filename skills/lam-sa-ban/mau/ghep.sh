#!/usr/bin/env bash
# Ghép vòng 60 s (khung/vong, 1280×720) lặp 3 lần = 180 s, phóng ×3 → 3840×2160 (4K), không mờ đầu/cuối để lặp liền mạch.
# Dùng:  bash ghep.sh <nhạc 180 s> <file ra .mp4> [tiếng nền vòng lặp]
set -e
cd "$(dirname "$0")"
NHAC="${1:?thiếu file nhạc}"; RA="${2:?thiếu file ra}"; NEN="$3"
if [ -n "$NEN" ]; then
  AM=(-stream_loop -1 -i "$NEN"); TRON="[2:a]volume=0.8[s];[1:a][s]amix=inputs=2:duration=first:normalize=0[a]"
else
  AM=(); TRON="[1:a]anull[a]"
fi
ffmpeg -v error -y -stream_loop 2 -framerate 30 -i khung/vong/%05d.png -i "$NHAC" "${AM[@]}" \
  -filter_complex "[0:v]scale=3840:2160:flags=neighbor,format=yuv420p[v];$TRON" \
  -map "[v]" -map "[a]" -t 180 -c:v libx264 -preset medium -crf 18 -tune animation -r 30 -c:a aac -b:a 192k "$RA"
echo "Đã ghép: $RA"
