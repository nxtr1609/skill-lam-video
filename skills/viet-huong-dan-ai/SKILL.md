---
name: viet-huong-dan-ai
description: Đóng gói một việc đã làm xong và được người dùng duyệt thành MỘT file hướng dẫn cho AI (Markdown) — để bất kỳ AI nào nhận file (Claude Code hay trợ lý khác, trên máy khác) cũng làm lại được việc đó với cùng chất lượng — kèm nơi tải và giấy phép của mọi mã nguồn mở, mô hình AI, công cụ, MCP đã dùng, code mẫu đã chạy thử, quy trình hỏi người dùng, cách tự kiểm tra, ghi công và các bài học. Dùng khi người dùng nói "viết hướng dẫn cho AI", "đóng gói cách làm", "để AI khác làm được", "viết file hướng dẫn để chia sẻ", "chuyển thành hướng dẫn / skill" sau khi một việc (video, game, sa bàn, công cụ, quy trình…) đã hoàn thành.
---

# Viết hướng dẫn cho AI từ một việc đã làm xong

> **Bản đóng gói (bộ skill-lam-video).** Skill này chép nguyên văn từ máy của tác giả. Đường dẫn kiểu `D:\Dự Án Claude\…`, `Xưởng Phim\…`, `Làm Video cùng Claude\…`, `C:\Users\PC\…` và tên công cụ của Claude Code là của máy gốc. Đọc `../tai-lieu-chung/DOC_TRUOC.md` để biết chúng nằm đâu trong bộ này, nơi lưu sản phẩm ở máy mới và công cụ thay thế.

Mục tiêu: **một file duy nhất**, đọc xong là một AI khác (không có trí nhớ, không có máy của người dùng, không biết lịch sử trò chuyện) làm lại được việc đó đến đúng mức người dùng đã chấp nhận. Người dùng là tay ngang, nói tiếng Việt; hướng dẫn viết bằng tiếng Việt rõ ràng (trừ khi người dùng muốn ngôn ngữ khác), thuật ngữ kỹ thuật giữ nguyên tên gốc.

## 0. Kiểm tra điều kiện
- Việc đã xong và **người dùng đã duyệt** chưa? Chưa thì hỏi: viết theo bản hiện tại hay chờ làm xong.
- Hỏi một lượt (AskUserQuestion) những gì chưa rõ, chỉ hỏi chỗ cần quyết:
  1. **Phạm vi:** đúng cái việc vừa làm (khuyên dùng) hay khái quát cho cả loại việc.
  2. **Người đọc:** AI có quyền chạy lệnh như Claude Code (khuyên dùng) hay AI chỉ chat (khi đó code phải dán đủ, người dùng tự chạy).
  3. **Để ở đâu:** thư mục `Chia Sẻ\` của dự án (khuyên dùng), và có muốn **biến luôn thành skill** cho Claude trên máy này không.

## 1. Thu thập (đọc, đừng đoán)
- **Kết quả đã duyệt:** thư mục dự án, `git log`, `README.md`, bản cuối cùng của code/cấu hình, file xuất ra.
- **Người dùng đã khen gì, chê gì:** `KINH_NGHIEM.md` của nhánh, ghi chú, lịch sử trò chuyện hiện có. Mỗi lời chê đã sửa là một bài học phải ghi.
- **Mọi thứ bên thứ ba đã dùng** (cả thứ mà công cụ tự kéo theo): thư viện, engine, mô hình AI, MCP, phông chữ, ảnh, âm thanh, dịch vụ. Với mỗi thứ, tra **thẻ trong kho `D:\Dự Án Claude\Xưởng Game\Tài Nguyên Mở\the\`** (skill `tai-nguyen-mo`) và sổ `GHI_CONG.md`, rồi đối chiếu bản thật trong thư mục đã tải (README, LICENSE, `git log -1`) để lấy:
  - tên, tác giả, **link gốc** (GitHub / trang chủ / Hugging Face), **phiên bản hoặc commit** đã dùng;
  - **giấy phép** và điều kiện (giữ thông báo bản quyền, giới hạn thương mại, copyleft, thứ KHÔNG được dùng kèm theo như nhạc mp3 trong repo, tên/logo/nhân vật);
  - **cách tải và cài** chính xác (lệnh clone, bộ cài, yêu cầu máy: hệ điều hành, GPU, dung lượng);
  - **đã sửa gì** trong mã gốc (dòng nào, vì sao) — viết thành lệnh sửa tự động được (`sed`, đoạn thay thế);
  - **bước cần người dùng tự làm** (tạo tài khoản, đồng ý giấy phép, token, thanh toán) — AI đọc hướng dẫn không được tự làm thay.
  Thứ chưa có thẻ trong kho thì tra trực tiếp từ nguồn (README/LICENSE trong thư mục đã tải, hoặc trang gốc) và báo người dùng để thêm thẻ sau.

## 2. Viết file
Đặt tên `HUONG_DAN_AI_<VIỆC>.md` (chữ hoa không dấu). Bố cục:
1. **Đầu file:** dành cho ai (loại AI, quyền cần có), làm ra cái gì, rút từ những việc thật nào. Một đoạn "ý tưởng cốt lõi" để AI hiểu vì sao làm thế.
2. **Công cụ cần có** và lệnh kiểm tra (`node -v`, `ffmpeg -version`…).
3. **Tải từng mã nguồn mở / mô hình / MCP**: link, phiên bản, giấy phép, lệnh tải/cài, lệnh sửa, cách giữ bản quyền, thứ cấm dùng, bước của người dùng. Mỗi thứ một mục.
4. **Hỏi người dùng gì** trước khi làm (câu hỏi + phương án + khuyến nghị), và giọng nói chuyện hợp với người dùng.
5. **Cấu trúc thư mục và file mẫu**: dán nguyên **code của mình** (đã chạy thử, xem mục 3) trong khối code; giải thích từng phần để AI biết sửa chỗ nào. Code của bên thứ ba thì **không dán**, chỉ dẫn link tải + lệnh sửa (trừ đoạn ngắn cần thiết, giữ thông báo bản quyền).
6. **Quy trình từng bước** đến sản phẩm cuối, với lệnh cụ thể và thông số đã chọn (kèm lý do ngắn).
7. **Tự kiểm tra** trước khi giao: cách xem/soát kết quả, các lỗi thường gặp và dấu hiệu nhận ra.
8. **Ghi công và bàn giao**: câu ghi công đầy đủ (người làm công cụ lẫn người làm mô hình bên trong), ghi rõ phần nào tạo bằng AI; **không bao giờ ghi tên người dùng**; việc đăng lên mạng là của người dùng.
9. **Bài học đã trả giá**: mỗi lời chê/lỗi đã gặp thành một dòng "đừng làm X, vì Y; làm Z".

Luật khi viết:
- **Tự đủ:** không dẫn tới trí nhớ, lịch sử trò chuyện hay file chỉ có trên máy này. Không có đường dẫn tuyệt đối của máy người dùng (`D:\…`, `C:\Users\…`) — đổi thành đường dẫn tương đối hoặc mô tả.
- **Không lộ thông tin riêng:** không tên/email người dùng, không token, khoá API, mật khẩu, không đường dẫn thư mục cá nhân.
- Lệnh và thông số phải là **đúng cái đã chạy**, không bịa. Chỗ nào chưa kiểm chứng thì ghi rõ "chưa thử".
- Ngắn gọn, đánh số, mỗi bước một việc. Người đọc là AI nhưng người dùng cũng có thể đọc.

## 3. Chạy thử code mẫu
Dựng một thư mục sạch trong scratchpad, làm đúng theo file (bản sao mã nguồn mở đã tải trên máy được dùng thay cho tải mạng; hỏi người dùng trước nếu phải tải mới). Lệnh sửa mã gốc phải chạy trên **bản gốc chưa sửa**. Chạy, xem kết quả (chụp ảnh, mở video, đọc console). Sai thì sửa cả code lẫn file hướng dẫn. Tốt nhất là ghép code mẫu vào file bằng script (đọc từ file đã chạy thử) để chắc chắn hai bên giống hệt.

## 4. Lưu và giao
- Lưu vào nơi đã chọn (mặc định `Chia Sẻ\` của dự án), commit tiếng Việt. Muốn gửi kèm file mẫu thì nén thư mục thành `.zip` cạnh đó.
- Nếu người dùng muốn thành **skill**: tạo thư mục skill trong dự án (`SKILL.md` + file hướng dẫn đổi tên `HUONG_DAN_CHO_AI.md` + `mau/`), `SKILL.md` có `name`, `description` nêu rõ khi nào dùng / khi nào không, quy trình ngắn trỏ vào file hướng dẫn, các luật riêng của người dùng. Cài bằng liên kết thư mục vào `C:\Users\PC\.claude\skills\<tên>` (như các skill cũ, ví dụ `lam-video-lofi`), kiểm tra liên kết mở được. Ghi luật: sửa skill thì chép lại bản chia sẻ.
- Báo người dùng: file nằm đâu, gồm những phần gì, đã chạy thử phần nào, phần nào chưa thử được (ví dụ bộ cài cần GPU/tài khoản), và cách chia sẻ (chỉ cần gửi đúng file đó).
