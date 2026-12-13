#!/bin/sh
# Cài các skill làm video vào thư mục skill của AI (mặc định: thư mục skill của Claude Code).
#
# Dùng:
#   sh cai-dat/cai_dat.sh                  nối vào ~/.claude/skills
#   sh cai-dat/cai_dat.sh "/đường/dẫn"     nối vào thư mục khác
#   CHEP=1 sh cai-dat/cai_dat.sh           chép hẳn sang, không nối
#
# Mặc định tạo liên kết mềm: sửa hay cập nhật bộ này là skill đổi theo.
# Thư mục đã có ở nơi cài thì BỎ QUA, không ghi đè, không xóa.
set -e

DICH="${1:-$HOME/.claude/skills}"
NGUON="$(cd "$(dirname "$0")/.." && pwd)/skills"
[ -d "$NGUON" ] || { echo "Không thấy thư mục skills: $NGUON" >&2; exit 1; }
mkdir -p "$DICH"

da_cai=0; bo_qua=0
for d in "$NGUON"/*/; do
    d="${d%/}"
    ten="$(basename "$d")"
    if [ -e "$DICH/$ten" ] || [ -L "$DICH/$ten" ]; then
        echo "BỎ QUA (đã có sẵn): $DICH/$ten"
        bo_qua=$((bo_qua + 1))
        continue
    fi
    if [ -n "$CHEP" ]; then
        cp -R "$d" "$DICH/$ten"
    else
        ln -s "$d" "$DICH/$ten"
    fi
    echo "ĐÃ CÀI: $ten"
    da_cai=$((da_cai + 1))
done
echo ""
echo "Xong: đã cài $da_cai, bỏ qua $bo_qua. Nơi cài: $DICH"
echo "Mở phiên AI mới để dùng skill."
