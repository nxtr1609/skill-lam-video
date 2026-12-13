---
name: lam-video-lofi
description: Biến một ảnh (thường là ảnh pixel người dùng tạo bằng ChatGPT) thành video lofi có chuyển động và nhạc AI — mưa, nước gợn, đèn nhấp nháy, hoa rơi, vật uốn mình — theo "cách A" (ảnh nền giữ nguyên, code phủ chuyển động, quay từng khung, ghép ffmpeg). Dùng khi người dùng gửi một ảnh và muốn làm video từ nó ("làm video cho cảnh này", "làm video với ảnh này", "làm video lofi"), hoặc gửi ảnh trong nhánh Làm Video cùng Claude.
---

# Làm video lofi từ một ảnh

> **Bản đóng gói (bộ skill-lam-video).** Skill này chép nguyên văn từ máy của tác giả. Đường dẫn kiểu `D:\Dự Án Claude\…`, `Xưởng Phim\…`, `Làm Video cùng Claude\…`, `C:\Users\PC\…` và tên công cụ của Claude Code là của máy gốc. Đọc `../tai-lieu-chung/DOC_TRUOC.md` để biết chúng nằm đâu trong bộ này, nơi lưu sản phẩm ở máy mới và công cụ thay thế.

Nhà của nhánh: `D:\Dự Án Claude\Làm Video cùng Claude\` (đọc `CLAUDE.md`, `KINH_NGHIEM.md` ở đó trước khi làm). Mỗi video một thư mục `Các Video\<Tên video>\`, git riêng.

Kỹ thuật chi tiết nằm trong `HUONG_DAN_CHO_AI.md` (cùng thư mục với file này). Bộ code mẫu nằm ở `mau/`: **không sửa `canh.js`**, chỉ điền `cau_hinh.js` cho từng ảnh.

Người dùng là tay ngang, nói tiếng Việt đơn giản. Đưa phương án kèm khuyến nghị để họ chọn. **Không bao giờ ghi tên người dùng vào ghi công.**

## Quy trình

### 1. Nhận ảnh, nhìn trước
Đọc ảnh, kể thật ngắn (2–3 dòng): đây là cảnh gì, và **những thứ có thể cho chuyển động** (nước, đèn, neon, cây hoa, mưa, vật uốn được), những thứ **sẽ đứng yên** (người, tàu xe, vì nằm sẵn trong ảnh).

### 2. Hỏi phong cách (một lượt, bằng AskUserQuestion)
Đặt câu hỏi gợi ý theo đúng ảnh, mỗi câu 2–4 lựa chọn, lựa chọn khuyên dùng đứng đầu và ghi "(Khuyên dùng)":
1. **Cảm giác:** buồn, cô đơn, yên bình · ấm áp, thư giãn · kỳ ảo, mơ màng · bí ẩn, se lạnh. Chọn sẵn cái hợp nhất với ảnh.
2. **Thời tiết, không khí:** giữ như ảnh · thêm mưa (kèm tiếng mưa) · thêm sương · hoa hoặc lá rơi nhiều hơn. Tuyết làm bằng mục `hoa` với màu trắng, rơi chậm.
3. **Kiểu nhạc:** piano lofi · guitar mộc · synth ambient mơ màng · hộp nhạc. Ghi rõ là luôn tạo **2 bản** để chọn.
4. **Độ dài và khung hình:** 3 phút 21:9 (khuyên dùng) · 3 phút 16:9 · 10 phút · 1 tiếng (báo trước là ghép lâu hơn).

Người dùng đã nói sẵn ý nào thì bỏ câu đó. Nếu họ bảo "tuỳ bạn" thì tự chọn theo khuyến nghị rồi làm luôn.

### 3. Dựng, quay, làm nhạc, ghép
Làm theo `HUONG_DAN_CHO_AI.md`, mục 1 đến 6:
- Tạo thư mục video, chép `mau/` vào, chuyển ảnh sang `phong.png`, chạy `luoi.sh`.
- Nhìn lưới rồi điền `cau_hinh.js` theo bảng "thấy gì → bật mục nào". Áp phong cách đã chọn vào cấu hình (mưa, sương, màu hoa…) và vào lời nhắc nhạc.
- Mỗi video chạy máy chủ ở một cổng riêng (sửa cổng trong `may_chup.mjs`) để không đụng các phiên khác.
- Soi khung thử, phóng to từng vùng (quầng sáng chói, vật bị méo, vết răng cưa) rồi mới quay.
- Nhạc: Audio Studio MCP, 180 giây × 2 bản. Có mưa, sóng, gió thì thêm tiếng nền vòng lặp. Video dài hơn 3 phút thì tạo nhạc dài hơn, hoặc nối nhiều bài.
- `ghep.sh` ra 2 bản video (nhạc 1, nhạc 2), rồi trích vài khung ghép một ảnh để soát.

### 4. Ghi công, lưu, giao
- `TAI_NGUYEN.md`: nguồn ảnh, lời nhắc và seed của nhạc. Mục **Ghi công & cảm ơn** lấy câu từ sổ `D:\Dự Án Claude\Xưởng Game\Tài Nguyên Mở\GHI_CONG.md`, kèm link Audio Studio MCP: https://github.com/kanaworksai-hue/audio-studio-mcp.
- `README.md` ngắn, `.gitignore` bỏ `khung/`, `xuat/`, `nhac/*.wav`. Commit tiếng Việt.
- Gửi 2 video bằng SendUserFile. Kể những gì đang chuyển động và những gì chưa làm được. Hỏi người dùng **cảm thấy thế nào** và thích bản nhạc nào.
- Có bài học mới thì thêm vào `KINH_NGHIEM.md` (commit riêng file đó).

## Luật
- Cần ảnh AI mới thì **viết prompt để người dùng tự gửi ChatGPT**, không tự tạo qua Pollo (để dành tín dụng), trừ khi người dùng bảo rõ.
- Hỏi trước khi tải tài nguyên từ mạng hoặc đăng gì lên mạng.
- Sửa một lỗi 2 lần chưa được thì dừng lại, đổi cách làm hoặc hỏi người dùng.
- Khi nâng cấp `mau/` hay `HUONG_DAN_CHO_AI.md` ở đây, chép sang bộ chia sẻ `Chia Sẻ\Video_Lofi_Pixel_Cach_A\` và nén lại file zip.
