---
name: prompt-chien-dau-cat-canh
description: Viết prompt video cảnh hành động NHIỀU SHOT CÓ CẮT CẢNH (hard cut), dài 10 giây, cho Seedance qua Higgsfield/Dreamina, kiểu phim mecha / quân sự viễn tưởng — chia mốc giây, mỗi shot một góc máy, có cú lật thế (tường nổ, boss lộ diện, kẻ địch sau lưng), slow motion ngắn ở đỉnh, nối dài nhiều video thành chuỗi (Extend). Dùng khi người dùng muốn "cảnh có cắt cảnh", "nhiều góc máy", "như trailer / phim hành động", "mecha", "bắn tỉa", "lộ diện boss", "đánh bầy quái", "nối tiếp video trước", hoặc gửi nhiều ảnh tham chiếu (nhân vật, kẻ địch, bối cảnh). Không dùng cho cảnh đấu tay đôi quay một mạch không cắt (đó là skill prompt-chien-dau-mot-mach).
---

# Prompt chiến đấu có cắt cảnh

> **Bản đóng gói (bộ skill-lam-video).** Skill này chép nguyên văn từ máy của tác giả. Đường dẫn kiểu `D:\Dự Án Claude\…`, `Xưởng Phim\…`, `Làm Video cùng Claude\…`, `C:\Users\PC\…` và tên công cụ của Claude Code là của máy gốc. Đọc `../tai-lieu-chung/DOC_TRUOC.md` để biết chúng nằm đâu trong bộ này, nơi lưu sản phẩm ở máy mới và công cụ thay thế.

Cảnh mẫu: `D:\Dự Án Claude\00 Video+Prompt\Chiến đấu Mecha\` và `…\Chiến đấu Mecha - Đặc Biệt\`.
Hộp đồ nghề camera: `camera.md` (cùng thư mục với file này). **Đọc nó trước khi viết từng shot.**

## Video mẫu đã chạy tốt (xem khi cần học thêm)
| Video | Bài học |
|---|---|
| `Chiến đấu Mecha\hf_20260907_061752_781022fb…` (Pale Sentinel) | Theo đúng prompt gần như từng giây. Khung chuẩn: giữ chiến tuyến → cận vũ khí → bầy quái chết → tường nổ, boss lộ diện qua vai → cảnh rộng, quay người lại |
| `Chiến đấu Mecha - Đặc Biệt\hf_20260830_080510_b09bce37…` (bắn tỉa) | Nhìn qua ống ngắm; ghi sổ "3 con: chết, chết, sống"; khóa cái kết "chưa bắn, chưa lao vào" |
| `Chiến đấu Mecha\hf_20260829_150214…` và `…153238…` | Cùng prompt, 2 video gần như giống hệt nhau, vì mỗi khối chỉ một việc |
| `Chiến đấu Mecha\hf_20260829_130952…`, `…134549…`, `…142259…` | **Bài học xấu:** khoảng 39 sự kiện trong 10 giây làm 3 video khác hẳn nhau |
| `…Đặc Biệt\hf_20260817_154737…` và `hf_20260819_165817…` | Cùng một cảnh nối dài, viết 2 kiểu: 4 khối máy cầm tay (liền mạch) và ép 6 shot (nhịp nhanh) |

## Bản duyệt trước khi viết (luật người dùng, 09/11/2026)
Nhận câu chuyện xong thì **chưa viết prompt**. Gửi người dùng đọc bằng lời thường: (a) video sẽ diễn ra những gì, theo từng đoạn; (b) những gì sẽ viết vào prompt, đánh dấu rõ mọi chi tiết Claude tự thêm; (c) những đoạn quan trọng cần khóa. Người dùng xác nhận đúng hướng rồi mới viết.

## Hỏi người dùng (gộp vào một lần hỏi)
1. Có những ảnh nào, mỗi ảnh giữ vai gì (nhân vật chính, kẻ địch, bối cảnh). Kích thước từng nhân vật (cao bao nhiêu mét).
2. Diễn biến trong một câu: A → B → **cú lật thế** → kết.
3. Đây là cảnh mới hay **nối dài** video trước (Extend)? Nếu nối dài: video trước kết thúc ở đâu, có vết thương nào cần giữ?
4. Kết thúc: thế đối đầu "chưa đánh" (để nối tiếp), cắt sang màn đen, hay có người thắng.
5. Nhịp mong muốn: dồn dập nhiều shot, hay ít shot cầm máy bám sát.

## Luật cốt lõi
- **Mỗi khối 1–2 giây = MỘT sự kiện chính** + phản ứng của môi trường + điểm cắt. Cả video chừng **6–10 sự kiện**.
- **Độ dài prompt không phải vấn đề, số sự kiện mới là vấn đề.** Prompt 1.000–1.400 chữ vẫn ổn nếu mỗi khối chỉ một việc, phần chữ còn lại là chi tiết.
- **Đánh qua lại:** mỗi khối tối đa một lượt. Combo gom thành một câu.
- **Hành động nhỏ mà quan trọng** (bóp nát đầu, rút chốt, đổi đạn) phải có shot cận riêng, nếu không nó sẽ chỉ lóe qua một chớp.
- **Cú lật thế ở khoảng giây 4–6.** Slow motion chỉ một lần, đúng khoảnh khắc lộ diện.
- **Chuyện quá dài so với 10 giây → tách thành 2 video nối dài**, đừng nhồi.

## Khung prompt (tiếng Anh; nối dài thì có thể viết tiếng Trung như chuỗi "Đặc Biệt")
```
# 10-SECOND [TÊN CẢNH]

## Asset Bindings
**<<<image_1>>> — [TÊN]**: Strict identity reference. Preserve [giáp, màu, vũ khí, tỉ lệ]. Over [X] meters tall. Do not redesign it.
**<<<image_2>>> — [TÊN]**: … (nhiều con giống nhau → "There are exactly three identical units")
**<<<image_N>>> — ENVIRONMENT**: [bối cảnh; vật quan trọng nằm ở đâu, vd "the large wall behind and to the left of the mech"]

**Total duration: exactly 10.0 seconds.**

## CORE ACTION RULE
Start immediately in full combat. **[A → B → C → twist → ending]**. No wasted setup time.

## TIMELINE
### 0.0–2.0s — [TÊN KHỐI]
[Góc máy + chuyển động camera (theo công thức trong camera.md)]. [MỘT sự kiện chính, tả chi tiết]. [Môi trường phản ứng].
### 2.0–3.3s — [TÊN KHỐI]
**HARD CUT.** [Góc máy]. …
… (5–7 khối)
### 8.2–10.0s — [KẾT]
**HARD CUT TO A WIDE SHOT.** … End exactly at 10.0s: [mô tả khung cuối].

## CRITICAL CONTINUITY   (khi có nhiều con giống nhau, hoặc nối dài video)
[Sổ ghi: con 1 → chết ở phát 1; con 2 → …; image_4 is NOT an image_2 unit.]
### FINAL ACTION LOCK
[Kết chỉ gồm: … No final shot. No attack yet.]

## VISUAL STYLE
[Phong cách + vật lý: recoil, foot placement, scale. "Use hard cuts aggressively. No excessive blur. Slow motion ONLY during [khoảnh khắc]."]

## SOUND DESIGN
No BGM. No dialogue.
[Clip có lời thoại: bỏ "No dialogue", thêm khối SUBTITLE RULE và dòng SUBTITLE dưới từng câu theo skill lam-phim-ai (luật cứng 1).]
[8–15 tiếng động theo thứ tự xuất hiện]. [Tiếng nào to nhất]. [Có khoảng lặng trước khi cắt không].
```

## Ngữ pháp cắt cảnh
- `HARD CUT.` ở đầu mỗi khối, ngay sau đó là góc máy mới (cận, rộng, qua vai, nhìn qua ống ngắm…).
- **Cắt khi đang chuyển động** (`Cut as the barrel swings toward…`) cho nhịp nhanh, liền mạch.
- **Xen cận và rộng:** rộng (vị trí) → cận (vũ khí, mắt) → rộng (hậu quả). Đừng để 3 shot rộng liền nhau.
- **Lộ diện boss:** tiền cảnh mờ (vai nhân vật chính) → `rack focus` sang boss → slow motion ngắn → `snap back to normal speed` → cảnh rộng để thấy tỉ lệ to nhỏ.
- **Kết:** `CUT TO BLACK` sau một nhịp lặng, hoặc thế đối đầu đứng yên (để Extend nối tiếp).
- **Nối dài (Extend):** mở bằng `Extend @Video 1 forward by 10 seconds. Continue seamlessly from the last frame of Video 1.` (tiếng Trung: `从 Video 1 最后一帧无缝继续`). Ghi lại vết thương và trạng thái vũ khí. Kết bằng một khung "đứng nghỉ" ngắn.
- **Chọn kiểu chia:** muốn nhịp nhanh, nhiều cận → ép N shot (`强制多镜头切换`, 5–6 shot). Muốn cảm giác bám sát, chân thật → 4 khối cầm máy, dặn "don't over-cut".

## Video tham chiếu dựng bằng Blender (bài học 22/11/2026)
- **Quy trình đầy đủ ở skill `blender-tham-chieu-seedance`** (25/11/2026). Đọc skill đó trước khi dựng hoặc gửi video Blender.
- Seedance chép **đúng những gì có trong video tham chiếu**: số người, chỗ đứng, chiều bay. Animatic có 4 hình nộm thì video ra 4 lính, dù prompt viết "cả đại đội". Muốn dùng video Blender thì phải dựng chỉn chu như cảnh thật (đủ đông, đúng chiều, đúng tỉ lệ). Chỉ có phác thảo thô thì dùng chỉ ảnh + prompt (Mecha - Đổ Bộ: bản chỉ ảnh tốt hơn).
- Trên Pollo, gửi kèm video tham chiếu làm giá tăng khoảng 16–20%. Bản Draft lại **đắt hơn** bản thường (12 giây 480p: 116 so với 202 khi có video; 100 so với 108 khi chỉ ảnh), nên luôn tính giá cả hai rồi hỏi.
- Ảnh mecha dễ bị Pollo gắn cờ "bản quyền" (đã hoàn credit). Thử lại nguyên bản thường qua sau 1–2 lần.

## Hỏi cho rõ trước khi viết và trước khi tạo (bài học 22/11/2026)
Chỗ nào chưa rõ (kiểu vũ khí: lưỡi bật từ cẳng tay hay kiếm cầm tay; độ dài; có slow motion không; nối từ video nào) thì hỏi một lần trước khi viết prompt. Nhận xét về một video không có nghĩa là làm lại video đó. Không tự thêm slow motion hay chi tiết mà người dùng không yêu cầu, nếu thêm thì nói ra.

## Bắt buộc có trong mọi prompt hành động (bài học 23/11/2026, Mecha - Truy Kích)
Prompt chỉ liệt kê sự kiện thì Seedance cho ra mecha cứng đờ. Mỗi prompt phải có đủ:
1. **Mỗi nhịp tả cơ thể vận động:** dồn trọng tâm, bước hoặc kéo lê chân, vặn thân, giật lùi khi bắn, bám nước hoặc đất khi né. Không viết mỗi kết quả ("X bắn hạ nó").
2. **COMBAT LANGUAGE:** kiểu đánh; "every successful action immediately creates the next action"; "never reset into a neutral pose"; "no idle posing".
3. **PHYSICS:** trọng lượng, giật lùi, đặt chân khi né; "no acrobatics, no weightless movement, no superhero poses".
4. **Tính cách đánh của từng bên.**
5. **CAMERA** chi tiết (máy sát, rất thấp, bám ngang tầm giáp, đẩy máy vào điểm va chạm) và **NEAR-MISS RULE**.
6. **Nếu gửi video Blender:** làm theo skill `blender-tham-chieu-seedance`. Gửi bản sạch, có dấu hướng tam giác xanh lá trước và ô vuông đỏ sau, và chép NGUYÊN VĂN khối dặn chuẩn trong skill đó.
7. **Khóa màu từng phe:** mỗi lần nhắc tới nhân vật đều ghi kèm màu ("the BLACK PURSUER 1"). Kiểm mọi ảnh phụ (buồng lái, đạo cụ): không được mang màu hay số hiệu của phe khác, nếu có thì cắt hoặc đổi màu trước khi gửi (bài học 23/11: buồng lái vỏ trắng làm mecha đen ra màu trắng).
8. **Nối dài video:** xem khung cuối thật của video trước rồi viết câu mở cho khớp. Không tả lại hành động cũ, vào thẳng nhịp tiếp theo. Ghi hư hại cũ ngay trong phần gắn ảnh nhân vật. Mọi video trong một phim dùng cùng aspectRatio.
9. **Khóa thời tiết ở cả hình lẫn tiếng** ("no active rain" + "no rain sound", hoặc "heavy rain" + "rain sound").
10. **Mỗi đòn kết bằng hậu quả lên môi trường** (thép cong, nước bắn, tia lửa…), không dừng ở "trúng".
**Luật cứng:** NGAY LÚC VIẾT, mở lại (Read) ít nhất 2 prompt mẫu (060253, 074710, 161344). Không viết theo trí nhớ. Kèm vào bản duyệt một bảng đối chiếu "mục trong mẫu → dòng tương ứng trong prompt mới" để người dùng kiểm được. Thiếu bảng này thì chưa được đưa duyệt.

## Tự kiểm trước khi đưa người dùng
- [ ] Đếm sự kiện: mỗi khối một việc? Cả video ≤ 10 sự kiện?
- [ ] Mỗi ảnh tham chiếu có đúng một vai, có ghi kích thước? Nhiều con giống nhau đã có sổ ghi?
- [ ] Slow motion chỉ một chỗ, và chỗ cấm slow motion có ghi ngoại lệ không?
- [ ] Hành động nhỏ mà quan trọng có shot cận riêng chưa?
- [ ] (Tùy chọn) `python -I prompt_lint.py --images N --target-duration 10 <file>` trong `D:\Dự Án Claude\Xưởng Game\Tài Nguyên Mở\Đã Tải\glitterpixely-skills\seedance-25\scripts`. Nghe các cảnh báo NEGATION_CONFLICT và về nhịp; bỏ qua cảnh báo về cú pháp `<<<image_N>>>` và mốc giây lẻ (video 44 có mốc giây lẻ mà vẫn theo đúng prompt).

## Sau khi người dùng tạo video
- Cảnh quan trọng thì **tạo 2 lần**. Hai video lệch nhau nhiều → bớt sự kiện.
- Ghép 12 khung thành một ảnh nhỏ (ffmpeg `fps=1.2,scale=300:-2,tile=4x3`), so với từng khối, rồi hỏi người dùng *cảm thấy* thế nào.
- Lưu prompt vào `D:\Dự Án Claude\Xưởng Phim\Prompt\Đã Dùng\<Tên phim>\`. Prompt tốt thì đưa vào `Prompt Mẫu\`.

## Ghi công
Dựa một phần trên `seedance-25` của glitterpixely (MIT): `Prompt workflow: Creative AI Skills Studio by glitterpixely (MIT)`, kèm mô hình đã dùng. Câu chuẩn lấy từ `D:\Dự Án Claude\Xưởng Game\Tài Nguyên Mở\GHI_CONG.md`. Không ghi tên người dùng.


## Bổ sung 27/11/2026 — cách viết một pha đánh (rút từ 8 prompt mẫu "Chiến đấu Mecha - Đặc Biệt" sau phim Sao Băng hỏng)

Mẫu đọc lại khi viết: `D:\Dự Án Claude\00 Video+Prompt\Chiến đấu Mecha - Đặc Biệt\` (154737 cận chiến 10 s; 153240 và 165817 có "镜头结构（强制多镜头切换）"; 042225 kết liễu tay không; 151609 mất tay; 023854 cưa máy, quay chậm cực ngắn).

- **Một video 10 giây = một trận đối đầu chính, 4–6 cảnh, cùng hai nhân vật.** Không nhồi nhiều cặp đấu, mỗi cặp 1–2 giây.
- **Mỗi cảnh mở bằng thiết lập máy:** độ cao máy + cỡ cảnh + chuyển động + bám theo ai. Ví dụ mẫu: "低机位中全景", "极低机位高速跟踪镜头，从侧后方跟随", "中近景，环绕感手持", "腰部到胸部高度动态跟拍，偶尔切到低机位".
- **Hành động viết thành chuỗi nhân–quả từng nhịp**, không viết kết quả: ra đòn → né sát chỉ vài centimet → đòn trượt phá vào kết cấu bên cạnh (thép rách, tia lửa, nước bắn) → phản đòn → đỡ → xô ra.
- **Bắt bối cảnh tham gia:** trượt qua vũng nước, bị dồn lưng vào kết cấu, vũ khí cắm vào tường, đạn phá máy móc phía sau.
- **Có một cú lật thế:** bị dồn → chui vào trong tầm vũ khí địch → dí nòng vào khớp yếu → giằng sức dưới 1 giây → bắn ở khoảnh khắc cuối.
- **Sức nặng nói ngay trong nhịp** (quán tính, một chân đạp hãm, khớp chịu lực), không chỉ để ở mục PHYSICS.
- **Quay chậm cực ngắn 0,3–0,5 s** đúng lúc đòn sượt qua rồi bật lại tốc độ thật; chèn cận cảnh cơ cấu vũ khí khi vũ khí là điểm nhấn.
- **Kết bằng trạng thái rõ + dòng Bridge** nếu sẽ nối video sau.
- **Âm thanh:** nêu tiếng chủ đạo và tiếng to nhất; các mẫu đều ghi không nhạc nền.
- Cảnh rộng đông quân chỉ làm cảnh chuyển ngắn, không gánh hành động.
