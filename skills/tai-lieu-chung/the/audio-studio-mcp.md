# Audio Studio MCP (Kana) + Stable Audio 3

- **Loại:** công cụ AI tạo âm thanh (chạy cục bộ, nối Claude qua MCP)
- **Nguồn:** mã nguồn của Kana (xem README trong thư mục cài); mô hình Stable Audio 3 medium của Stability AI trên Hugging Face
- **Ghi nhận:** 2026-10-31 · **Kiểm giấy phép lần cuối:** 2026-11-01

## Nó là gì
Tạo nhạc nền không lời, hiệu ứng âm thanh, vòng lặp; cắt, lặp, chuẩn hóa, xuất OGG/WAV cho game. Không tạo được giọng hát/lời nói.

## Dùng khi nào
Hiệu ứng âm thanh, tiếng động cơ, tiếng súng, nhạc nền, không khí. Mỗi lệnh ~3 s sau lần nạp đầu (~3 phút).

## Giấy phép
- Mã nguồn MCP: **MIT**, "Copyright (c) 2026 東京AI映像合同会社" (KanaWorks_AI) — https://github.com/kanaworksai-hue/audio-studio-mcp. Tên/logo/nhân vật Kana **không** thuộc MIT.
- Mô hình Stable Audio 3: **Stability AI Community License**, áp cho cả âm thanh tạo ra. README (01/11/2026) nói: cho dùng thương mại nếu tổng doanh thu năm < 1 triệu USD. Đọc bản gốc trên Hugging Face trước khi bán.
- Bán được: ✅ có điều kiện (doanh thu < 1 triệu USD/năm) — xác nhận lại bản gốc giấy phép trước khi phát hành.
- Khai báo AI (Steam): **Có** — âm thanh tạo bằng AI.
- Ghi công (người dùng muốn): "Music & sound generated with Audio Studio MCP by KanaWorks_AI (MIT), using Stable Audio 3 by Stability AI (Stability AI Community License)."

## Dung lượng và cách tải
- Mô hình medium 9,2 GB ở `D:\AICache`. Đã cài sẵn.

## Cách dùng với engine
- Xuất OGG mono cho hiệu ứng; vòng lặp SA3 thường nhỏ dần sau ~3 s → chỉ cắt đoạn đều làm loop.

## Trên máy
`D:\Dự Án Claude\audio-studio-mcp` — chi tiết cài đặt và các bản vá: bộ nhớ Claude "audio-studio-mcp".

## Kinh nghiệm đã dùng
Game Mecha (58 file âm thanh), Mecha Nhìn Từ Trên, Ca Trực Đêm, Quán Cà Phê, Lakeside (2 nhạc nền 90 s, 01/11/2026 — 107 s kể cả nạp mô hình).
- 01/11/2026: `process_audio` (định dạng ogg + loop) báo "Connection closed" 2 lần liền, ra file ogg hỏng 4 KB. Thay bằng ffmpeg: `asplit`/`atrim` + `acrossfade` (đuôi chồng vào đầu 2 s) + `loudnorm=I=-18`, `libvorbis -q:a 4` → vòng lặp liền, ~1,3 MB/90 s.
