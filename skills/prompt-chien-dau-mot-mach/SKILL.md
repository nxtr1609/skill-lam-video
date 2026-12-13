---
name: prompt-chien-dau-mot-mach
description: Viết prompt video cảnh chiến đấu 1 chọi 1, quay MỘT MẠCH không cắt (one-take), dài 10 giây, cho Seedance qua Higgsfield/Dreamina. Hai bên đánh qua lại liên tục (kiếm, súng, phép, mecha cận chiến), camera bám theo bằng tracking, orbit, whip pan để có cảm giác hành động đỉnh cao. Dùng khi người dùng muốn "cảnh đánh nhau một mạch", "không cắt cảnh", "one-take", "long take", "đấu tay đôi", hoặc gửi ảnh hai nhân vật làm khung đầu và muốn hai bên lao vào đánh. Không dùng cho cảnh nhiều shot có cắt cảnh, lộ diện boss, bắn tỉa, đánh bầy quái (đó là skill prompt-chien-dau-cat-canh).
---

# Prompt chiến đấu một mạch (one-take)

> **Bản đóng gói (bộ skill-lam-video).** Skill này chép nguyên văn từ máy của tác giả. Đường dẫn kiểu `D:\Dự Án Claude\…`, `Xưởng Phim\…`, `Làm Video cùng Claude\…`, `C:\Users\PC\…` và tên công cụ của Claude Code là của máy gốc. Đọc `../tai-lieu-chung/DOC_TRUOC.md` để biết chúng nằm đâu trong bộ này, nơi lưu sản phẩm ở máy mới và công cụ thay thế.

Cảnh mẫu: thư mục `D:\Dự Án Claude\00 Video+Prompt\Chiến đấu\`, gồm 10 video Seedance 10 giây của người dùng. Hai bên đánh nhau ngay từ giây đầu, camera không cắt.
Hộp đồ nghề camera: `camera.md` (cùng thư mục với file này). **Đọc nó trước khi viết đoạn Camera.**

## Bản duyệt trước khi viết (luật người dùng, 09/11/2026)
Nhận câu chuyện xong thì **chưa viết prompt**. Gửi người dùng đọc bằng lời thường: (a) video sẽ diễn ra những gì, theo từng đoạn; (b) những gì sẽ viết vào prompt, đánh dấu rõ mọi chi tiết Claude tự thêm; (c) những đoạn quan trọng cần khóa. Người dùng xác nhận đúng hướng rồi mới viết.

## Hỏi người dùng (gộp vào một lần hỏi)
1. Ảnh khung đầu: có không? (thường là `Image 1 is the first frame`). Có thêm ảnh nhân vật riêng không?
2. Hai nhân vật: ai bên trái, ai bên phải màn hình, mỗi người cầm vũ khí gì, năng lượng màu gì.
3. Bối cảnh và phong cách (dark fantasy, cyberpunk, anime-realistic…).
4. Kết thúc thế nào: hai đòn chạm nhau rồi **dừng hình** (để ngỏ kết quả, nối tiếp được), hay có người thắng.
5. Âm thanh: chỉ tiếng động (mặc định), hay có nhạc.

## Luật cốt lõi (rút từ việc so video, 08/11/2026)
- **Nhồi nhiều sự kiện = video ra ngẫu nhiên.** Cùng một prompt tạo 3 lần mà ra 3 video khác hẳn là vì có khoảng 39 sự kiện trong 10 giây. Prompt mỗi khối một việc thì tạo lần nào cũng gần như giống nhau.
- **Mỗi khối thời gian = MỘT lượt trao đổi:** một đòn tấn công + một cách né hoặc đỡ + phản ứng của môi trường. Phản đòn thì để sang khối sau.
- **Combo nhiều đòn → gom thành một câu** ("unleashes a rapid three-strike chain"), đừng kể từng đòn.
- **Một mô-típ lặp lại tính là một sự kiện.** Ví dụ "chém xong là biến mất, hiện ra chỗ khác" (video 01) chạy tốt vì AI chỉ phải hiểu một quy luật.
- **Chi tiết thì cứ viết nhiều:** vật liệu, ánh sáng, khoảng cách né ("by centimeters"), mảnh vỡ. Chi tiết giúp ổn định.
- Cả video chừng **5–8 sự kiện**: 4 khối (0–2.5, 2.5–5.5, 5.5–8, 8–10 s) hoặc 5 khối mỗi khối 2 giây.

## Khung prompt (tiếng Anh, dán thẳng vào ô prompt)
```
Image 1 is the first frame.
[1 câu phong cách + ánh sáng + không khí]
On the left, [nhân vật A: ngoại hình, giáp, vũ khí, màu năng lượng, tư thế].
On the right, [nhân vật B: …].

0-2.5s: [A tấn công] → [B né/đỡ, cách bao nhiêu] → [môi trường phản ứng].
2.5-5.5s: [B phản đòn] → [A né/đỡ] → [môi trường].
5.5-8s: [một lượt trao đổi gắt hơn, hoặc một mô-típ lặp] → [môi trường lớn hơn].
8-10s: Both commit to simultaneous finishing attacks … [hai đòn chạm nhau ở giữa] — freeze frame at the instant of impact before the outcome is revealed.

Camera: one continuous shot with no cuts. [3–4 chuyển động camera, mỗi cái gắn với một hành động, viết theo công thức trong camera.md]. Keep both fighters spatially readable; A stays screen-left, B screen-right.
Sound design only: [6–10 tiếng động cụ thể]. The final clash is the loudest sound.
Preserve the exact designs of both characters from the image. No cuts or scene change. Do not create duplicates.
```
Khung trên dành cho cảnh không lời. Có lời thoại thì thêm khối SUBTITLE RULE và dòng SUBTITLE dưới từng câu theo skill lam-phim-ai (luật cứng 1).

## Camera cho kiểu một mạch
- **Không có cắt cảnh nên phải tả đường đi của camera:** bắt đầu ở đâu (`begins in a low-angle tracking shot behind A`), đi theo hành động nào, kết thúc ở góc nào.
- Muốn đổi góc lớn thì dùng **cầu nối**: whip pan, khói hay mảnh vỡ che kín khung hình, nhân vật lướt sát ống kính. Sau cầu nối, nói rõ khung hình mới trông thế nào.
- Bộ chạy tốt nhất trong các video mẫu: `low-angle tracking` lúc lao tới → `half-orbit` lúc né sát → `push-in` lúc dồn lực → `whip-pan` theo cú dịch chuyển → `tight side angle + freeze frame` ở đòn cuối.

## Tự kiểm trước khi đưa người dùng
- [ ] Đếm sự kiện: mỗi khối chỉ một lượt trao đổi? Cả video ≤ 8 sự kiện?
- [ ] Trái/phải màn hình được giữ nguyên từ đầu đến cuối?
- [ ] Không vừa cấm slow motion vừa xin slow motion?
- [ ] Có đủ câu `one continuous shot with no cuts` và `No cuts or scene change`?
- [ ] (Tùy chọn) chạy `python -I prompt_lint.py --images N --target-duration 10 <file>` trong `D:\Dự Án Claude\Xưởng Game\Tài Nguyên Mở\Đã Tải\glitterpixely-skills\seedance-25\scripts`. Nghe các cảnh báo về nhịp và mâu thuẫn; bỏ qua cảnh báo về cú pháp `<<<image_N>>>` và mốc giây lẻ.

## Sau khi người dùng tạo video
- Nhắc người dùng: cảnh quan trọng thì **tạo 2 lần**. Hai video lệch nhau nhiều tức là prompt quá nén, cần bớt sự kiện.
- Ghép 8–12 khung thành một ảnh nhỏ để xem (ffmpeg `fps=1.2,scale=300:-2,tile=4x3`), so với từng khối thời gian, rồi hỏi người dùng *cảm thấy* thế nào.
- Lưu prompt vào `D:\Dự Án Claude\Xưởng Phim\Prompt\Đã Dùng\<Tên phim>\`. Prompt tốt thì đưa vào `Prompt Mẫu\`.

## Ghi công
Skill này dùng kiến thức từ `seedance-25` của glitterpixely (MIT). Khi phát hành phim có thể ghi: `Prompt workflow: Creative AI Skills Studio by glitterpixely (MIT)`, kèm mô hình đã dùng (Seedance – ByteDance, qua Higgsfield). Câu chuẩn lấy từ `D:\Dự Án Claude\Xưởng Game\Tài Nguyên Mở\GHI_CONG.md`. Không ghi tên người dùng.

## Nếu dùng video Blender làm tham chiếu
Làm theo skill `blender-tham-chieu-seedance`: bản sạch, dấu hướng, khối dặn chuẩn chép nguyên văn.
