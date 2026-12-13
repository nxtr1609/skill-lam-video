# Phiên bản — lam-phim-ai

## v1 — 01/12/2026
- Viết sau phim *The Silent City – Signal Lost* (`Các Phim\Mecha - Ký Sinh\`, AZ8 + MAGI-2, 6 đoạn, người dùng dựng thành 2 phút 20 giây).
- Bản đầu (tên `phim-ai-nhieu-doan-magi2`) bị người dùng trả: chỉ dùng được cho một dạng phim, và chép cả các lựa chọn sáng tạo riêng của phim đó thành luật. Đã viết lại thành quy trình chung cho mọi thể loại, mọi công cụ; nội dung riêng của phim chỉ còn là ví dụ.
- Người dùng bảo xóa bảng "những thứ đã bỏ" của phim đó; chỉ giữ luật không thêm câu cấm thừa.
- Chưa có phim thứ hai làm theo skill này. Lần đầu dùng thì ghi kết quả vào đây.

## v2 — 07/12/2026
- Lần đầu dùng cho phim thứ hai (Đơn Vị Thí Điểm, làm lại).
- Thêm luật "vị trí và hướng di chuyển viết theo khung hình" vào mục 6, ba dòng vào bảng lỗi mục 11, một dòng vào bảng kiểm mục 13 (sau lỗi hai nhân vật chạy hai hướng; người dùng bảo ghi vào skill).

## v3 — 09/12/2026
- Xong phim PILOT UNIT (Đơn Vị Thí Điểm, làm lại; 21 clip, 6:25). Người dùng duyệt 6 luật, bỏ 2.
- Thêm: gắn `@` tại câu hành động lúc giao chiến (mục 4); luật cộng giây cho thoại 0 / +0,5 / +1 thay "cộng 2–3 giây" (mục 6); luôn có phụ đề Anh + Nhật (mục 6, 9); luôn tả hướng nhìn và hướng đi bằng chữ (mục 6); khung cuối thật áp cả khi chung khung Blender (mục 8); cách dò phụ đề khi không nghe được (mục 10); 4 dòng bảng lỗi, 2 dòng bảng kiểm.
- Không đưa vào (người dùng bỏ): cấm tiếng lóng để tránh AZ8 báo vi phạm (lỗi do AI, tạo lại thì qua); hiệu ứng nhiễu che chỗ nối (chỉ hợp phim có nhân vật robot hư hại).

## v4 — 10/12/2026
- Rút kinh nghiệm phim Tia Sáng Bạch Kim (Pollo Happy Wan, 3 clip độc lập; tạo thử clip 1 và clip 3). Người dùng bảo "rút kinh nghiệm và lưu skill".
- Thêm vào mục 6: khóa hướng + bảng hướng từng cảnh, máy ngang hông khi hai bên lao vào nhau, đám đông chạy xa mối nguy; đổi địa điểm thì cắt cảnh; hậu cảnh có việc lúc có thoại; SIZE LOCK cho nhân vật khổng lồ; biến đổi kích thước chia nấc; giữ thiết kế và nơi chốn suốt clip dài; FACE RULE và ROBOT RULE; thoại tiếng Nhật ~5 chữ/giây + đệm; ghi chú rủi ro khi AI vẽ phụ đề.
- Mục 3: giới hạn Happy Wan. Mục 5: thêm các khối khóa vào khung prompt. Mục 7: giao chiến khổng lồ "có sức nặng". Mục 9: bộ sinh kiểm bảng hướng. Mục 11: 9 dòng lỗi mới. Mục 13: 3 dòng kiểm mới.
- Lỗi lớn nhất của đợt này: bài học về hướng chạy đã ghi sau clip 1 nhưng không áp vào prompt clip 3. Luật mới: áp ngay, kiểm bằng bảng hướng.

## v4.1 — 11/12/2026
- Đổi luật phụ đề (người dùng dặn nhiều lần): luôn yêu cầu AI vẽ phụ đề Nhật–Anh ngay trong prompt (SUBTITLE RULE + dòng SUBTITLE dưới từng câu), câu dài tách tấm, .srt chỉ để dự phòng. Thêm 1 dòng bảng lỗi, 1 dòng bảng kiểm.

## v4.2 — 11/12/2026
- Thêm mục 0 "LUẬT CỨNG" ở đầu skill: (1) phụ đề Nhật–Anh luôn do AI vẽ trong prompt; (2) lời người dùng đè chữ trong skill và lời dặn của phiên khác, xem prompt phim gần nhất trước khi viết; (3) cách thêm luật cứng và gạch luật cũ ở mọi nơi.
- Khung prompt (mục 5) có dòng SUBTITLE RULE bắt buộc khi có thoại; mục 6 có mẫu SUBTITLE RULE nguyên văn; bộ sinh (mục 9) đếm dòng SUBTITLE và bắt chữ "No subtitles"; hậu kỳ (mục 10) ghi rõ dò phụ đề chỉ là dự phòng; bước học (mục 12) ghi yêu cầu người dùng thành luật chung, không thành ngoại lệ; bảng kiểm thêm điều kiện.
- Vì sao: yêu cầu AI vẽ phụ đề bị ghi thành ngoại lệ ngày 10/12, luật cũ "hậu kỳ" vẫn đứng; prompt KANA LAB bản đầu không có phụ đề, người dùng nhắc gắt hai lần.
