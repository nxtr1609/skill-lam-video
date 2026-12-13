# glitterpixely/skills — "Creative AI Skills Studio"

- **Là gì:** bộ 6 skill (file hướng dẫn cho AI, dạng `SKILL.md` + `references/` + `scripts/`) giúp Claude viết prompt video/nhạc đúng "ngôn ngữ" từng mô hình. Không phải phần mềm tạo video — chỉ dạy AI viết prompt và kiểm prompt.
- **Nơi tải:** https://github.com/glitterpixely/skills (tác giả glitterpixely; Instagram/X/TikTok @glitterpixely). Chưa tải về máy.
- **Giấy phép:** MIT — Copyright (c) 2026 glitterpixely. Được dùng, sửa, chép, dùng thương mại; khi phát tán lại code/skill (nguyên hay đã sửa) phải giữ câu bản quyền + file LICENSE. Không bảo hành.
- **Câu ghi công:** `Prompt workflow: Creative AI Skills Studio by glitterpixely (MIT)`. Phim làm ra không bắt buộc ghi (chỉ là công cụ viết prompt), nhưng ghi để cảm ơn. Mô hình video/nhạc dùng thật (Seedance, Kling…) ghi riêng.
- **Kiểm:** 07/11/2026, đọc README + LICENSE + cây thư mục trên GitHub. Kho mới (6 sao, cập nhật liên tục 03–06/11/2026).

## Gồm những skill nào
| Skill | Cho mô hình | Hữu ích cho Xưởng Phim |
|---|---|---|
| `seedance-25` | Seedance 2.5 (ByteDance/Dreamina) — video 4–30 s, Long Video 30–180 s, tới 50 ảnh/video/âm thanh tham chiếu `@Image 1`… | ★★★ Người dùng đã dùng Seedance. Công thức 6 phần cho cảnh nhiều shot, giữ nhân vật liên tục |
| `kling-4-prompting` | Kling 4.0 / Flash — chữ→video, ảnh→video, khung đầu/cuối | ★★ |
| `h3-prompt-writing` | MiniMax H3 — cảnh có hình + tiếng | ★ |
| `suno-song-builder` | Suno v6 — bài hát có lời, nhạc phim | ★★ nếu cần nhạc có lời (Audio Studio chỉ làm nhạc không lời) |
| `minimax-music-30` | MiniMax Music 3.0 — 1.000 mẫu prompt theo 100 thể loại | ★ |
| `threejs-rendering` | Three.js / React Three Fiber | Dành cho Xưởng Game / web 3D |

Script kiểm prompt (`prompt_lint.py`…) là Python 3 thuần, chỉ dùng thư viện có sẵn (argparse, json, re…), không gọi mạng.

## Cách dùng
- Tải: `git clone https://github.com/glitterpixely/skills.git "D:\Dự Án Claude\Xưởng Game\Tài Nguyên Mở\Đã Tải\glitterpixely-skills"` (hỏi người dùng trước).
- Cài vào Claude: junction `C:\Users\PC\.claude\skills\seedance-25` → thư mục skill đó (giữ nguyên cả `references/`, `scripts/`).
- Kiểm prompt: `python -I prompt_lint.py <file_prompt>` trong `seedance-25\scripts`.
- Lưu ý: kho viết bằng tiếng Anh (có chữ Trung), thông số mô hình do tác giả tự tổng hợp — đối chiếu khi mô hình đổi phiên bản.

## Đã tải và chạy thử (07/11/2026)
- Đã clone vào `D:\Dự Án Claude\Xưởng Game\Tài Nguyên Mở\Đã Tải\glitterpixely-skills` (12 MB). `prompt_lint.py --self-test`: PASS.
- Thử trên 3 prompt thật của người dùng (video ra tốt): 0 lỗi, 4–10 cảnh báo, phần lớn là báo nhầm vì prompt viết cho Higgsfield (`<<<image_N>>>`, mốc giây lẻ). Xem bài học trong `Kinh Nghiệm\HANG_CHO.md`.
- Khi dùng: `python -I prompt_lint.py --images 4 --target-duration 10 <file>`.
