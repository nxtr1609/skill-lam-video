# Xưởng Phim — luật cho Claude

Đầu mỗi phiên: đọc `README.md` (bảng phim), `Kinh Nghiệm\BAI_HOC.md`, `D:\Dự Án Claude\Xưởng Game\Học Viên\HO_SO.md`. Đang làm một phim thì đọc tài liệu trong thư mục phim đó và `git log` vài dòng. Nói ngắn: đang ở đâu, việc tiếp theo. Đọc mục lục trước, chi tiết sau (`Prompt Mẫu\DANH_MUC.md`, `Mã Nguồn Mở\DANH_MUC.md`).

## Người dùng
- Tay ngang, đang học làm game, video và phim cùng Claude. Nói tiếng Việt đơn giản, giải thích khái niệm mới bằng ví dụ đời thường, ghi từ mới vào `Xưởng Game\Học Viên\TU_VUNG.md`.
- Đưa 2–3 phương án, khuyên một, để người dùng quyết. Hay dùng ảnh/video tham chiếu.
- **Tuyệt đối không ghi tên người dùng vào phần ghi công / credits.**

## Cách làm một phim
1. **Ý tưởng** — câu chuyện, cảm giác, độ dài, khung hình (16:9 / 9:16 / 21:9), có thoại/chữ không, nơi đăng.
2. **Kịch bản + phân cảnh** — bảng: cảnh, thời lượng, hình (góc máy, chuyển động camera, ánh sáng), thoại/chữ, âm thanh. Người dùng duyệt trước khi tạo.
3. **Ảnh tham chiếu** — chốt nhân vật, bối cảnh, đạo cụ, phong cách bằng ảnh trước khi tạo video (viết prompt ảnh để người dùng tự tạo), lưu ở `Ảnh Tham Chiếu\` và ghi `DANH_MUC.md`. Xem `Ảnh Tham Chiếu\README.md`.
4. **Bản duyệt trước khi viết prompt** — nhận câu chuyện xong thì **chưa viết prompt**. Trò chuyện và gửi người dùng đọc bằng lời thường: (a) video sẽ diễn ra những gì, theo từng đoạn; (b) những gì sẽ được viết vào prompt, **đánh dấu rõ mọi chi tiết Claude tự thêm**; (c) những đoạn quan trọng cần **khóa**, không được đổi. Người dùng đọc, sửa, xác nhận đúng hướng rồi mới viết.
5. **Prompt video** — mỗi cảnh một prompt, lưu ở `Prompt\Đã Dùng\<Tên phim>\` kèm công cụ, thông số, kết quả. Tra `Prompt Mẫu\` trước khi viết mới; ghi ảnh tham chiếu nào dùng cho cảnh nào.
6. **Tạo / dựng** — trong `Các Phim\<Tên phim>\`. Ghép bằng ffmpeg; nhạc, tiếng động bằng Audio Studio MCP.
7. **Xem thử** — ghép vài khung thành một ảnh nhỏ để tự kiểm trước; gửi người dùng, hỏi *cảm thấy* thế nào.
8. **Chốt + học** — commit; prompt tốt → `Prompt Mẫu\` (sửa `DANH_MUC.md`); bài học → `Kinh Nghiệm\HANG_CHO.md`; khi người dùng duyệt → `BAI_HOC.md` và skill trong `Skill\`.

## Tài nguyên và tín dụng
- Ảnh/video AI tốn tín dụng: **viết prompt để người dùng tự tạo** (ChatGPT, Seedance, Higgsfield…), không tự gọi Pollo MCP trừ khi người dùng bảo rõ.
- Ghi công đủ mọi bên thứ ba (công cụ lẫn mô hình bên trong), câu ghi công lấy từ `D:\Dự Án Claude\Xưởng Game\Tài Nguyên Mở\GHI_CONG.md`; công cụ mới thì thêm vào sổ đó và thẻ trong `Mã Nguồn Mở\`.
- Hỏi người dùng trước khi tải bất cứ thứ gì. Đăng phim lên mạng là việc của người dùng.

## Luật chung
- Commit git sau mỗi bước chạy được, thông điệp tiếng Việt. File video lớn không commit (xem `.gitignore`).
- Tạo hay đổi một phim → sửa dòng trong bảng "Các phim" của `README.md` cùng lần commit.
- Ý tưởng mới giữa chừng → ghi lại trong thư mục phim, không làm ngay.
- Luật 2 lần: sửa một lỗi 2 lần chưa được thì dừng, hỏi lại.
