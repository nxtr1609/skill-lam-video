---
name: lam-sa-ban
description: Dựng sa bàn pixel nhìn chéo kiểu Lakeside bằng code (engine Pixel Plays) — khối đất vuông trên nền trắng với đồi rừng, suối, đồng cỏ, cây (sugi, thông đỏ, phong, tre…), con vật — rồi xuất ảnh 4K và làm video lặp liền có gió, nước chảy, nhạc AI (Audio Studio MCP). Dùng khi người dùng muốn "làm sa bàn", "tạo một cánh rừng / đồi núi / con suối / đồng cỏ", cảnh pixel isometric vẽ bằng code, hoặc làm ảnh/video cho một sa bàn đã có. Không dùng khi người dùng gửi một ảnh có sẵn để biến thành video (đó là skill lam-video-lofi).
---

# Làm sa bàn pixel (rừng núi)

> **Bản đóng gói (bộ skill-lam-video).** Skill này chép nguyên văn từ máy của tác giả. Đường dẫn kiểu `D:\Dự Án Claude\…`, `Xưởng Phim\…`, `Làm Video cùng Claude\…`, `C:\Users\PC\…` và tên công cụ của Claude Code là của máy gốc. Đọc `../tai-lieu-chung/DOC_TRUOC.md` để biết chúng nằm đâu trong bộ này, nơi lưu sản phẩm ở máy mới và công cụ thay thế.

Nhà của nhánh: `D:\Dự Án Claude\Làm Video cùng Claude\`. Đọc `CLAUDE.md` và `KINH_NGHIEM.md` ở đó trước khi làm. Mỗi sa bàn một thư mục `Các Video\<Tên>\`, git riêng.

Kỹ thuật đầy đủ nằm trong `HUONG_DAN_CHO_AI.md` (cùng thư mục với file này): cách engine hoạt động, khung sườn code, quay, ghép, nhạc, ghi công, bài học. Bộ mẫu đã chạy thử ở `mau/`: `engine.js` đã sửa 2 dòng và có sẵn khối bản quyền MIT, `sa_ban.js` (khung sườn rừng núi có suối), `index.html`, `may_chup.mjs`, `ghep.sh`, `.gitignore`.

Người dùng là tay ngang, nói tiếng Việt đơn giản. Đưa 2–3 phương án, khuyên một. **Không bao giờ ghi tên người dùng vào ghi công.**

## Quy trình

### 1. Hỏi (một lượt, AskUserQuestion)
Bỏ câu nào người dùng đã nói sẵn. Lựa chọn khuyên dùng đứng đầu, ghi "(Recommended)".
1. **Không gian:** ~150 m, cả cánh rừng (khuyên dùng) · ~60 m, thấy rõ từng cây · ~20 m, cận cảnh. Đừng đề nghị 1 km.
2. **Mùa và giờ:** đầu hè nắng sớm · giữa hè trưa · chiều thu · đông tuyết.
3. **Ảnh 4K trước** (khuyên dùng) hay video luôn.

### 2. Dựng
- Tạo `Các Video\<Tên>\`, chép mọi file trong `mau/` vào (cả `.gitignore`), `git init`.
- Chọn **cổng chưa dùng** cho `may_chup.mjs` (các sa bàn cũ đã dùng 5343–5348; xem cuối `may_chup.mjs` của từng thư mục). Chạy nền `node may_chup.mjs`, xem bằng trình duyệt dựng sẵn: `http://127.0.0.1:<cổng>/?t=7`.
- Sửa `sa_ban.js` theo ý người dùng: địa hình, suối, vùng rừng/đồng cỏ, bảng màu theo mùa, loài cây, con vật, hướng nắng (`shadowX/shadowY` trong `index.html`).
- Cần thông đỏ, phong lá sao, tre, hươu sao, diệc, chim nhạn, đá suối, vũng nước, sương sớm, hoa dại: chép từ `Các Video\Rừng Suối Nhật Bản\rung_suoi.js` (đã làm đẹp, đã duyệt). Nước biển, san hô, thuyền: xem `Rạn San Hô Nhìn Cao\ran_cao.js` và `Chiến Thuyền Rạn San Hô\`.
- Commit sau mỗi bước chạy được.

### 3. Ảnh 4K và tự soát
Làm theo mục 6 của `HUONG_DAN_CHO_AI.md`. Luôn tự xem toàn cảnh và vài vùng phóng to trước khi gửi. Gửi bằng SendUserFile (ảnh toàn cảnh + ảnh cận cảnh), kể ngắn có gì trong cảnh, hỏi người dùng thấy thế nào.

### 4. Video (khi người dùng bảo)
Mục 7–8 của `HUONG_DAN_CHO_AI.md`: quay 1800 khung (vòng 60 s), soát khung cuối khớp khung đầu, tạo nhạc 2 bản + tiếng nền bằng Audio Studio MCP (đã cài sẵn trên máy, gọi thẳng `generate_audio`/`process_audio`), ghép 4K 180 s bằng `ghep.sh` chạy nền. Chép `.wav` + `.json` vào `nhac/`.

### 5. Ghi công, lưu, giao
- `TAI_NGUYEN.md`: hình vẽ bằng code với Pixel Plays; nhạc và tiếng nền ghi "tạo bằng AI", prompt, seed. Mục **Ghi công & cảm ơn** lấy câu từ sổ `D:\Dự Án Claude\Xưởng Game\Tài Nguyên Mở\GHI_CONG.md`. Dùng công cụ mới chưa có trong sổ thì thêm một dòng vào sổ trước.
- `README.md` ngắn: cảnh gì, tỉ lệ, cổng, cách xem, cách ghép. Commit tiếng Việt.
- Có bài học mới thì thêm vào `KINH_NGHIEM.md` (commit riêng file đó). Bài học dùng được cho mọi sa bàn thì thêm vào mục 10 của `HUONG_DAN_CHO_AI.md`.

## Luật
- Giữ chất Lakeside: nhìn chéo 30°, điểm ảnh to, dải màu ngả tím/vàng, chấm Bayer, nền trắng. Không thêm lớp phim, vân sọc, mờ.
- Không dùng nhạc `.mp3` của Pixel Plays. Không đưa tên, logo, nhân vật Kana vào video (chỉ cảm ơn KanaWorks_AI trong ghi công).
- Cần ảnh AI thì **viết prompt để người dùng tự gửi ChatGPT**, không tự tạo qua Pollo, trừ khi người dùng bảo rõ.
- Hỏi trước khi tải tài nguyên từ mạng. Đăng video lên mạng là việc của người dùng.
- Sửa một lỗi 2 lần chưa được thì dừng lại, đổi cách hoặc hỏi người dùng.
- Khi nâng cấp `mau/` hay `HUONG_DAN_CHO_AI.md`, chép `HUONG_DAN_CHO_AI.md` sang `Chia Sẻ\HUONG_DAN_AI_TAO_SA_BAN.md` (bản chia sẻ cho người khác) và giữ khung sườn trong file khớp với `mau/sa_ban.js`.
