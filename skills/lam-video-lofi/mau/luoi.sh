#!/usr/bin/env bash
# Phủ lưới ô vuông 100 điểm ảnh lên ảnh nền để đo toạ độ (AI nhìn ảnh này rồi điền cau_hinh.js).
# Chạy:  bash luoi.sh phong.png        → ra luoi.png (cả ảnh) và luoi_duoi.png (nửa dưới phóng to, lưới 50)
set -e
ANH="${1:-phong.png}"
ffmpeg -v error -y -i "$ANH" -vf "drawgrid=w=100:h=100:t=1:c=yellow@0.7" luoi.png
CAO=$(ffprobe -v error -show_entries stream=height -of csv=p=0 "$ANH")
ffmpeg -v error -y -i "$ANH" -vf "crop=iw:ih/2:0:ih/2,drawgrid=w=50:h=50:t=1:c=cyan@0.6" luoi_duoi.png
echo "Đã tạo luoi.png và luoi_duoi.png (nửa dưới bắt đầu ở y = $((CAO / 2)))"
