# -*- coding: utf-8 -*-
# Lấy khung hình cuối của một video làm ảnh tham chiếu mở đầu cho đoạn sau.
# Dùng:  python khung_cuoi.py "<video đoạn N>" "<thư mục bộ gửi>\eN.png"
import subprocess, sys
v, out = sys.argv[1], sys.argv[2]
subprocess.check_call(["ffmpeg", "-y", "-v", "error", "-sseof", "-0.25", "-i", v, "-update", "1", "-q:v", "1", out])
print("da ghi", out)
