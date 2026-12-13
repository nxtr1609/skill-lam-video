# Làm Video cùng Claude — luật cho Claude

Đầu mỗi phiên: đọc `MUC_LUC_VIDEO.md` (một dòng mỗi video, khỏi mở từng thư mục), `README.md`, `KINH_NGHIEM.md`, `D:\Dự Án Claude\Xưởng Game\Học Viên\HO_SO.md` (người dùng là ai, thích học thế nào); nếu đang làm một video thì đọc tài liệu trong thư mục video đó và `git log` vài dòng. Nói ngắn cho người dùng đang ở đâu, việc tiếp theo.

## Người dùng
- Tay ngang (không biết code), đang học làm game và làm video cùng Claude. Nói tiếng Việt, đơn giản; giải thích khái niệm mới bằng ví dụ đời thường.
- Đưa 2–3 phương án, khuyên một, để người dùng quyết. Hay dùng ảnh/video tham chiếu.
- Việc nhỏ, dễ thì **gộp một đợt** rồi cho người dùng xem một lượt; chỉ hỏi riêng ở chỗ quyết định (ý tưởng, kịch bản, nhạc, phong cách).
- **Tuyệt đối không ghi tên người dùng vào phần ghi công / credits** của video.

## Cách làm một video
1. **Ý tưởng** — hỏi: nội dung/câu chuyện, cảm giác, độ dài, khung hình (16:9 YouTube, 9:16 Shorts/TikTok), có chữ không, ngôn ngữ chữ, nơi đăng.
2. **Kịch bản phân cảnh** — bảng: cảnh, thời lượng, hình (cảnh gì, camera, giờ trong ngày, thời tiết), chữ, âm thanh. Người dùng duyệt trước khi dựng.
3. **Dựng** — mỗi video một thư mục trong `Các Video\<Tên video>\`, git riêng. Vẽ cảnh bằng code (có thể dựa `engine.js` của Pixel Plays — MIT, giữ thông báo bản quyền — và code cảnh của Lakeside). Quay từng khung (`Công Cụ\may_chup_mau.mjs` + kịch bản quay), ghép bằng ffmpeg (`Công Cụ\ghep_mau.sh`). Xem `KINH_NGHIEM.md`.
4. **Xem thử** — trích vài khung hình ghép thành một ảnh để tự kiểm tra trước; gửi video cho người dùng xem, hỏi *cảm thấy* thế nào.
5. **Chốt** — commit, rút kinh nghiệm vào `KINH_NGHIEM.md`.

## Tài nguyên và giấy phép
- **Ghi công và cảm ơn đủ mọi bên thứ ba** đã góp vào video — cả người làm ra công cụ lẫn người làm ra mô hình/tài nguyên bên trong nó (người pha cà phê lẫn người trồng cà phê). Ví dụ nhạc: "Stable Audio 3 (Stability AI), qua Audio Studio MCP của KanaWorks_AI". Mỗi video có mục "Ghi công & cảm ơn" trong `TAI_NGUYEN.md`, kiểm tra tên và giấy phép từ nguồn; khi một công cụ tự kéo theo thứ khác (mô hình, thư viện) thì lần ra và ghi luôn. **Câu ghi công lấy từ sổ chung `D:\Dự Án Claude\Xưởng Game\Tài Nguyên Mở\GHI_CONG.md`** — không lục máy; dùng công cụ mới chưa có trong sổ thì thêm một dòng vào sổ trước.
- Nhạc, tiếng động: tạo bằng Audio Studio MCP (KanaWorks_AI, MIT) chạy mô hình Stable Audio 3 (Stability AI Community License) — ghi rõ "tạo bằng AI", seed, prompt vào `TAI_NGUYEN.md`. Ghi tên KanaWorks_AI trong phần cảm ơn, nhưng không dùng logo/nhân vật Kana làm nội dung video. Không dùng nhạc mp3 của Pixel Plays.
- Ảnh AI (nền, lớp cảnh, vật): **viết prompt để người dùng tự gửi ChatGPT**, không tự tạo qua Pollo MCP (để dành tín dụng) — trừ khi người dùng bảo rõ.
- Tài nguyên khác: tra kho `D:\Dự Án Claude\Xưởng Game\Tài Nguyên Mở` (skill `tai-nguyen-mo`) trước; hỏi người dùng trước khi tải.
- Đăng video lên mạng (YouTube, TikTok…) là việc của người dùng; Claude chỉ chuẩn bị file, tiêu đề, mô tả, ghi công khi được nhờ.

## Luật chung
- Commit git sau mỗi bước chạy được; thông điệp tiếng Việt.
- Ý tưởng mới giữa chừng → ghi lại, không làm ngay.
- Luật 2 lần: sửa một lỗi 2 lần chưa được thì dừng, hỏi lại hoặc đổi cách.
