# Phân tích kho Video+Prompt (Seedance 2.5)

*Lập ngày 20/10/2026 — dựa trên 78 cặp video/prompt (13/8 → 07/9/2026).*

## 1. Số liệu chung

| Mục | Kết quả |
|---|---|
| Số video | 78 (68 prompt khác nhau; 8 prompt được chạy lại 2–4 lần) |
| Thời lượng | Tất cả 10,04 s, 24 fps |
| Khung hình | 1470×630 (21:9) gần như toàn bộ; 1280×720 (16:9) cho loạt "kéo dài video" ngày 19–20/8 |
| Độ dài prompt | 1,9k → 11,5k ký tự (trung bình ~5,7k) |
| Ngôn ngữ | Tiếng Anh là chính; 11 prompt tiếng Trung (17–24/8) |
| Chủ đề | ~85% mecha chiến đấu; còn lại: thiếu nữ anime đấu nhau, trưng bày sản phẩm nền trắng, côn trùng/ổ trứng, lính bộ binh |

Prompt chạy lại nhiều lần: kiếm lưỡi hái vs búa (×4), bắn tỉa (×2), kéo dài video robot vs súng máy (×2 + 2 bản sửa), ký sinh trùng (×2), phi công thoát hiểm (×2), phá tường bọ khổng lồ (×2 + 1 bản viết lại), cuộc đấu android (×2), robot có cánh (×2). → Cùng một prompt cho kết quả khác nhau; dự trù 2–4 lần chạy cho mỗi cảnh quan trọng.

## 2. Prompt đã thay đổi qua 6 giai đoạn

| Giai đoạn | Video | Kiểu prompt | Nhận xét |
|---|---|---|---|
| A. 13–21/8 | 1–4, 6–8, 16–18 | Mẫu cố định ~2k ký tự: `Image 1 is the first frame` → 1 dòng phong cách → mô tả nhân vật Trái/Phải → 4 khối giờ (0–2.5 / 2.5–5.5 / 5.5–8 / 8–10) → `Camera: continuous one-shot` → câu âm thanh → "every near-miss feels lethal" | Ngắn, gọn. Hầu như giữ được một cảnh liền (đo được rất ít điểm cắt cảnh). |
| B. 17–20/8 | 5, 9–15 | Tiếng Trung, **kéo dài video** (`继续向前延长 @Video 1`), 9 ảnh môi trường + 2 ảnh robot, `镜头1…6` có mốc giờ, khối **Bridge** cuối để nối clip sau | Cùng một cảnh phải chạy 4 lần (9–13), lần cuối bỏ hẳn Shot 1 → dấu hiệu khó khớp với clip trước. |
| C. 21–22/8 | 19–22 | Trưng bày sản phẩm trên nền trắng; danh sách "POSITIVE LOCKS" dài lặp lại các điều cấm | Nền trắng giữ hình dạng robot rất tốt. Lệnh cấm bị lặp lại 3–4 lần (No pilot / No human / No mannequin). |
| D. 23–24/8 | 23–29 | Tiếng Trung ngắn: danh sách ảnh + `严格参考<<<image_n>>>` mỗi lần nhắc + 2–5 cảnh + **Bridge** | Ngắn nhất, nối chuỗi tốt; cảnh cuối thường bị cắt bớt khi có ≥5 cảnh. |
| E. 26/8–3/9 | 30–67 | Tiếng Anh dài 5–11k: **Asset Bindings** + tên riêng (PALE SENTINEL, STEEL REAVER, RAVEN-07…) + mốc giờ có tiêu đề + mỗi câu một dòng + từ tượng thanh (BOOM, CLACK, BRRRT) + khối "Priority/Continuity" + âm thanh có "sự kiện to nhất" | Cho kết quả điện ảnh nhất, nhưng cũng là nơi lộ giới hạn: cảnh quá nhiều nhịp, mưu mẹo nhân quả phức tạp. |
| F. 5–7/9 | 68–78 | Có khung chuẩn: `TITLE / ASSET BINDINGS / DURATION / CORE ACTION RULE / TIMELINE / VISUAL STYLE / SOUND`; dùng Character A/B; có "Slow motion rule" | Cấu trúc rõ nhất, dễ dùng lại làm mẫu. |

## 3. Cái làm được (đối chiếu khung hình)

1. **Ảnh đầu = khung đầu.** Khi ghi `Image 1 is the first frame` hoặc "Opening State", bố cục 0,0 s trùng ảnh (1, 2, 44, 45).
2. **"Đã đang đánh ở 0,0 s".** Câu kiểu *"At 0.0s both are already fighting at close range. No intro."* cho hành động ngay từ khung đầu (64, 65, 71, 72, 75–78).
3. **Mốc giờ được tôn trọng về thứ tự.** Cảnh nhiều cú cắt nhưng mỗi cảnh một ý rõ ràng ra gần như đúng từng nhịp:
   - 36 bắn tỉa: toàn cảnh → cận cảm biến → nhìn qua ống ngắm → nạp năng lượng → tia bắn → nổ kho đạn → qua vai.
   - 49 hủy diệt hành tinh, 74 máy bay phóng tên lửa: đúng thứ tự, đúng quy mô.
   - 43 trượt tay dọc tường, 45 hành quyết bằng súng máy, 52 ký sinh trùng: khớp gần trọn.
4. **Nền studio trắng (cyclorama)** giữ đúng thiết kế robot và cho thấy rõ tỉ lệ (19, 20, 58, 61). Ghi số đo cụ thể ("mecha 10 m, phi công 1,8 m") cho tỉ lệ người–máy đúng (58).
5. **Một hình ảnh đinh mỗi clip.** Clip tốt đều có 1 khoảnh khắc chính (phá tường lộ bọ khổng lồ, tia bắn tỉa, lò lửa trong ngực) và các nhịp khác phục vụ nó.
6. **Tương phản phe rõ** (trắng-xanh vs đen-đỏ, máy vs côn trùng tím) → hầu như không lẫn nhân vật.
7. **Khối Bridge** cuối prompt giúp clip sau nối liền clip trước (23–27, 41–45).

## 4. Cái bị lệch (thấy trong khung hình)

| Vấn đề | Ví dụ | Nguyên nhân có thể |
|---|---|---|
| **Quá nhiều nhịp → nhịp cuối bị bỏ/biến đổi** | 25: 5 cảnh, 2 cận mặt cuối và cú lao xuống thành cảnh hoang tàn trống | 5–9 nhịp trong 10 s; mỗi nhịp < 1,5 s |
| **Hai nhân vật cùng màu bị nhập làm một** | 56: "Light" và "Heavy" đều trắng-xám → trông như hai bản sao | Mô tả khác nhau chỉ bằng chữ, không khác màu/dáng |
| **Tỉ lệ ghi bằng số giữa hai robot bị bỏ qua** | 60: robot đen 4,25 m trông to ngang robot trắng 8,9 m | Ảnh tham chiếu không cho thấy tỉ lệ; số đo bị ưu tiên thấp |
| **Đếm số lượng cùng loài** | 67: "đúng 2 con Predator" → phần lớn khung chỉ thấy 1 | Hai cá thể giống hệt nhau từ 1 ảnh |
| **Nhân quả cần thấy cả hai bên cùng lúc** | 32: tay xuyên ngực từ phía sau → chỉ thấy lỗ sáng, không thấy robot trắng phía sau; 63: phi công nhô ra khỏi ngực bắn → khó thấy | Khung máy quay không được chỉ định để chứa cả hai |
| **Cưa xích thành kiếm ánh sáng** | 39, 64–65: "energized cyan teeth" → lưỡi phát sáng liền khối, không thấy mắt xích chạy | Chữ "glowing/energized/cyan" kéo mô hình về lightsaber |
| **Chữ trên giáp** | 66: "@ CuriousOne_01" không đọc được trong khung | Chữ nhỏ trên vật thể chuyển động hiếm khi giữ được |
| **Nhòe chuyển động** dù đã dặn tránh | 33, 34 | Cảnh tốc độ cao + máy quay xoay quanh |
| **Bạo lực với người bị làm nhẹ** | 73: lính bị xé → không xuất hiện | Mô hình tự giảm nội dung; đừng xây cảnh dựa vào nó |
| **Kéo dài video khó khớp** | 9–13: 4 lần cho một cảnh | Mô tả Shot 1 phải trùng khung cuối clip trước |

## 5. Lỗi vệ sinh prompt (nên dọn)

- **Nhiều kiểu thẻ ảnh lẫn lộn** trong cùng kho: `<<<image_1>>>`, `@Image 8`, `@`, `Image 1`, `@Video 1`. Prompt 26–27, 49, 58 trộn `<<<image_n>>>` với `@Image n` trong cùng một bài.
- **Ký tự `@` bị biến thành thẻ ảnh**: ở 66 dòng "Correct spelling" thành `<<<image_1>>> CuriousOne_01` — chữ `@` trong nội dung bị trình soạn đổi thành tham chiếu ảnh. Tránh `@` trong chữ thường.
- **Thẻ bị mất**: 22 có dòng bắt đầu bằng `: reference for the internal pilot cabin…` (mất `<<<image_2>>>`), nên ảnh buồng lái không được dùng.
- **Rác dán từ chat**: 5 mở đầu bằng câu "下面是同一版…的中文提示词" (lời của trợ lý viết prompt); 15 và 31 còn nguyên khung ```` ```text ```` / ```` ```prompt ````.
- **Nhầm loại prompt**: 21 là prompt *ảnh* ("two-view comparison image, AR 2:1") chạy trên video.
- **Lặp lệnh cấm** 3–4 lần (19, 20, 22); dài thêm mà không thấy lợi.
- Dùng "him" cho robot (52) — nhỏ nhưng có thể khiến mô hình nghĩ đến người.

## 6. Quy tắc rút ra

1. **≤ 5–6 nhịp cho 10 s, mỗi nhịp ≥ 1,5 s.** Nhịp nào quan trọng nhất cho 2–3 s.
2. **Một khoảnh khắc chính + tối đa một đoạn quay chậm.** Ghi rõ "slow motion only at X".
3. **Trạng thái đầu và cuối viết thành câu riêng** ("At 0.0s…", "Final frame: …").
4. **Phân biệt nhân vật bằng màu + dáng + vũ khí**, đặt tên riêng và giữ nguyên tên suốt bài. Tránh hai đơn vị cùng bảng màu trong một cảnh.
5. **Tỉ lệ**: số đo + câu so sánh ("A is twice as tall as B; B's head reaches A's waist") + đặt vật mốc (xe, cửa, người).
6. **Khi cần thấy nhân quả, ghi luôn khung máy chứa cả hai bên** ("wide side angle showing both A behind and B in front").
7. **Mỗi câu một hành động, chủ ngữ là tên nhân vật.** Kiểu "A ducks. B's blade passes over A's head." cho kết quả rõ hơn câu ghép dài.
8. **Âm thanh**: "No BGM. No dialogue. No subtitles." + danh sách tiếng động + "loudest event = …".
9. **Một kiểu thẻ ảnh duy nhất**, không dùng `@` trong chữ thường, dán vào ô prompt bản thô (không khung code, không lời dẫn).
10. **Prompt 3–6k ký tự là đủ**; phần "Priority" chỉ một chuỗi mũi tên tóm tắt, không chép lại cả timeline.
11. Với vũ khí cơ khí (cưa xích, súng máy): mô tả bộ phận chuyển động bằng vật liệu thật ("steel chain links visibly circulating, no glow"), tránh chữ "energy/glowing" nếu không muốn ra kiếm ánh sáng. *(Chưa thử — cần kiểm.)*

## 7. Khung mẫu đề xuất

```
TITLE: <tên cảnh ngắn>

ASSET BINDINGS
<<<image_1>>> — <TÊN A>: <3–5 đặc điểm nhận diện>, <màu chính>, <vũ khí>, height ≈ X m.
<<<image_2>>> — <TÊN B>: ... height ≈ Y m. (B is clearly smaller than A: ...)
<<<image_3>>> — Environment: <5–8 danh từ chính>.

DURATION: exactly 10.0 seconds. FORMAT: <one continuous shot | 4–5 shots with hard cuts>.

CORE RULE
At 0.0s: <trạng thái đầu>. Final frame at 10.0s: <trạng thái cuối>.
Slow motion only at <khoảnh khắc chính>.

TIMELINE
0.0–2.0s — <TIÊU ĐỀ>. <Kiểu khung + góc máy>. <A làm gì>. <B phản ứng gì>.
2.0–4.5s — ...
4.5–7.0s — <KHOẢNH KHẮC CHÍNH> ...
7.0–10.0s — ...

CONTINUITY LOCKS
- <Hư hại giữ nguyên: ...> - <Số lượng: exactly N ...> - <Không đổi vũ khí/màu>.

VISUAL STYLE: <2–3 dòng: thể loại, ánh sáng, thời tiết, trọng lượng máy>.

SOUND: No BGM. No dialogue. No subtitles. <tiếng động chính>. Loudest event: <...>.
```

## 8. Danh mục theo nhóm (số = thứ tự file theo tên)

| Nhóm | Video |
|---|---|
| Kiếm sĩ dịch chuyển | 1 |
| Thiếu nữ/android đấu (mẫu A) | 2, 3, 4, 6, 7, 8, 16=18, 17 |
| Kéo dài video robot vs súng máy (TQ) | 5, 9, 10=11, 12, 13, 14, 15 |
| Trưng bày buồng lái nền trắng | 19, 20, 21 (prompt ảnh), 22 |
| Robot có cánh – chuỗi (TQ) | 23, 24, 25, 26=27 |
| Kết liễu (TQ) | 28, 29 |
| Rượt đuổi vũ trụ | 30 |
| Xé đôi robot nhỏ | 31 |
| Đấm xuyên tim | 32 |
| Lưỡi hái vs búa plasma | 33=34=35=38 |
| Bắn tỉa | 36=37 |
| Cưa xích vs rìu | 39 |
| Pháo binh xa | 40, 46 |
| Chuỗi RAVEN (phục kích → hành quyết) | 41, 42, 43, 44, 45 |
| Côn trùng / bầy đàn | 47, 48, 49, 50, 51 |
| Ký sinh trùng trong robot | 52=53, 71 |
| Bay trưng bày / thành phố nhiễm nấm | 54, 55, 56 |
| 1 chọi 2 robot nhiễm | 57 |
| Phi công ra khỏi buồng lái | 58, 59 |
| Phi công thoát hiểm / đánh lạc hướng | 60=62, 63 |
| Bản vẽ tách lớp (exploded view) | 61 |
| Cưa xích vs dao phay đỏ | 64, 65 |
| Có chữ trên giáp | 66 |
| Hai con Predator | 67 |
| Người: phòng cuối, ổ trứng, lính vs robot nhiễm | 68, 69, 70, 73 |
| Đấu A/B | 72 |
| Máy bay phóng tên lửa | 74 |
| Phá tường – bọ khổng lồ | 75, 76=78, 77 |

*Ghi chú: phân tích hình dựa trên 10 khung trích đều mỗi video (không nghe được âm thanh), nên các nhận xét về âm thanh chưa được kiểm.*
