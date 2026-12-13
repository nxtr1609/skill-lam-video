#!/usr/bin/env bash
# Ghép trailer từ khung hình đã chụp (trailer/quay.js + trailer/may_chup.mjs).
# Mỗi cảnh: cắt khung 16:9 → phóng to bằng bội số nguyên (pixel vẫn vuông, sắc) lên 1920×1080 → chữ phông
# Patrick Hand hiện/mờ dần → mờ vào/ra đen. Rồi nối các cảnh và thêm nhạc.
# Chạy trong thư mục game:  bash trailer/ghep.sh <thư mục khung hình>
set -e
cd "$(dirname "$0")/.."
KHUNG="${1:?thiếu thư mục khung hình}"
TAM="$KHUNG/../doan"; rm -rf "$TAM"; mkdir -p "$TAM"
PHONG="phong/PatrickHand-Regular.ttf"

# khung cắt quanh tâm (cx, cy), rộng w (w = 480/4, 384/5, 320/6 để phóng to đúng bội số)
cat_khung() { # cx cy w → "w:h:x:y"
  local cx=$1 cy=$2 w=$3 h=$(( $3 * 9 / 16 ))
  local x=$(( cx - w / 2 )) y=$(( cy - h / 2 ))
  (( x < 0 )) && x=0; (( y < 0 )) && y=0
  (( x > 480 - w )) && x=$(( 480 - w )); (( y > 360 - h )) && y=$(( 360 - h ))
  echo "$w:$h:$x:$y"
}
# chữ: tep, cỡ, vị trí y (biểu thức), lúc hiện, lúc tắt
chu() {
  local a="if(lt(t,$4),0,if(lt(t,$4+0.6),(t-$4)/0.6,if(gt(t,$5-0.5),max(0,($5-t)/0.5),1)))"
  echo "drawtext=fontfile=$PHONG:textfile=trailer/chu/$1.txt:fontsize=$2:fontcolor=white:borderw=$(( $2 / 14 + 3 )):bordercolor=0x2b2722:x=(w-text_w)/2:y=$3:alpha='$a'"
}
doan() { # tên-cảnh giây khung-cắt "bộ-lọc-chữ"
  local ten=$1 giay=$2 cat=$3 chuLoc=$4
  ffmpeg -v error -y -framerate 30 -i "$KHUNG/$ten/%05d.png" -t "$giay" \
    -vf "crop=$cat,scale=1920:1080:flags=neighbor${chuLoc:+,$chuLoc},fade=t=in:st=0:d=0.35,fade=t=out:st=$(awk "BEGIN{print $giay-0.35}"):d=0.35,format=yuv420p" \
    -c:v libx264 -preset slow -crf 18 -r 30 "$TAM/$ten.mp4"
  echo "file '$ten.mp4'" >> "$TAM/ds.txt"
  echo "  xong $ten"
}

doan c01_tieu_de 5   "480:270:0:22"           "$(chu c01a 180 'h*0.03' 0.6 5),$(chu c01b 64 'h*0.03+205' 1.4 5)"
doan c02_ho      4   "480:270:0:50"           "$(chu c02 76 'h-190' 0.4 4)"
doan c03_quang   7   "$(cat_khung 302 202 320)" "$(chu c03a 76 'h-190' 0.3 4.4),$(chu c03b 76 'h-190' 4.7 7)"
doan c04_song    5   "$(cat_khung 217 206 384)" "$(chu c04 76 'h-190' 0.4 5)"
doan c05_bien    5   "$(cat_khung 208 216 384)" "$(chu c05 76 'h-190' 0.4 5)"
doan c06_bang    5   "$(cat_khung 263 202 384)" "$(chu c06 76 'h-190' 0.4 5)"
doan c07_dem     6   "480:270:0:50"           "$(chu c07 76 'h-190' 0.6 6)"
doan c08_mua     4.5 "$(cat_khung 262 202 384)" "$(chu c08 76 'h-190' 0.4 4.5)"
doan c09_ca      5.5 "480:270:0:50"           "$(chu c09 84 'h*0.13' 0.3 5.5)"
doan c10_ket     5.5 "480:270:0:22"           "$(chu c10a 180 'h*0.03' 0.4 5.5),$(chu c10b 64 'h*0.03+205' 1.0 5.5),$(chu c10c 64 'h-120' 1.6 5.5)"

ffmpeg -v error -y -f concat -safe 0 -i "$TAM/ds.txt" -c copy "$TAM/hinh.mp4"
ffmpeg -v error -y -i "$TAM/hinh.mp4" -i trailer/nhac_trailer.m4a -map 0:v -map 1:a -c:v copy -c:a copy -shortest trailer/Lakeside_trailer.mp4
echo "Đã ghép: trailer/Lakeside_trailer.mp4"
