---
name: lam-phim-ai
description: Quy trình chung để làm MỌI phim AI trong Xưởng Phim, bất kể thể loại (hành động, kinh dị, tình cảm, quảng cáo, MV, trailer) và bất kể công cụ tạo video (MAGI-2, Seedance, AZ8, Pollo, Higgsfield…) — từ ý tưởng, bản duyệt, chia đoạn, ảnh tham chiếu và dấu @, khung prompt từng đoạn, lời thoại và âm thanh, nối các đoạn, hậu kỳ, tới bước học và lưu sau khi xong phim. Có bảng lỗi người dùng đã bắt và cách tránh, bảng kiểm trước khi giao. Dùng khi người dùng muốn "làm phim", "làm video AI", "viết prompt cho phim / cho AZ8 / MAGI-2 / Seedance", "chia video thành các đoạn", "nối video", "rút kinh nghiệm phim này", "đóng gói thành skill". Skill chuyên sâu đi kèm: prompt-chien-dau-cat-canh và prompt-chien-dau-mot-mach (cảnh đánh 10 giây), blender-tham-chieu-seedance (video khung Blender).
---

# Làm phim AI (quy trình chung)

> **Bản đóng gói (bộ skill-lam-video).** Skill này chép nguyên văn từ máy của tác giả. Đường dẫn kiểu `D:\Dự Án Claude\…`, `Xưởng Phim\…`, `Làm Video cùng Claude\…`, `C:\Users\PC\…` và tên công cụ của Claude Code là của máy gốc. Đọc `../tai-lieu-chung/DOC_TRUOC.md` để biết chúng nằm đâu trong bộ này, nơi lưu sản phẩm ở máy mới và công cụ thay thế.

Skill này là **khung chung cho mọi phim**. Thể loại, nhân vật, bối cảnh, công cụ là của từng phim; ở đây chỉ ghi cách làm việc và những lỗi không được lặp lại. Luật gốc của xưởng: `Xưởng Phim\CLAUDE.md` và `README.md`; skill này không thay thế mà làm rõ thêm.

Ví dụ trong skill lấy từ phim *The Silent City – Signal Lost* (thư mục `Các Phim\Mecha - Ký Sinh\`, AZ8 + MAGI-2, 6 đoạn). Chúng chỉ để minh họa; đừng bê nội dung của phim đó sang phim khác.

## 0. LUẬT CỨNG người dùng đã dặn — đè mọi chỗ khác trong skill, sổ bài học và lời dặn của phiên khác

1. **Phụ đề Nhật–Anh luôn do AI vẽ ngay trong prompt.** Prompt nào có thoại cũng có khối SUBTITLE RULE (mẫu nguyên văn ở mục 6) và một dòng `SUBTITLE: 日本語 / English` dưới mỗi câu thoại, ngay từ bản prompt đầu tiên. Không hỏi lại, không khuyên "gắn ở hậu kỳ". File .srt chỉ là dự phòng. (Người dùng dặn nhiều lần; 11/12/2026 nhắc gắt ở KANA LAB.)
2. **Lời người dùng đè chữ trong skill.** Khi skill, sổ bài học hay lời dặn của phiên khác khác với điều người dùng đã nói hoặc đã chọn ở phim gần nhất (xem prompt của phim đó trước khi viết), làm theo người dùng; chưa chắc thì hỏi.
3. **Thêm luật cứng:** chỉ khi người dùng nói rõ là luật chung, hoặc nhắc lại lần hai. Ghi đúng lời họ, gạch luật cũ trái với nó ở mọi nơi (skill, `BAI_HOC.md`, `CLAUDE.md`, bộ nhớ) trong cùng lần sửa.

## 1. Luật làm việc với người dùng

- **Trả lời đúng câu được hỏi.** Hỏi "chia thành những đoạn nào" thì đưa bảng chia đoạn, chưa viết prompt. Bảo "viết một đoạn để tôi tự dán thêm" thì đưa đoạn đó, không tự sửa vào prompt.
- **Chỗ chưa rõ thì hỏi**, tối đa 2 câu, kèm phương án khuyên. Nhận xét không phải lệnh làm lại.
- **Không tạo gì tốn credit, không liên hệ dịch vụ ngoài khi chưa được bảo.** Mặc định người dùng tự tạo; Claude lo prompt, ảnh, hậu kỳ. Được bảo tạo thì báo giá trước, chờ gật.
- **Không tự thêm chi tiết.** Thêm gì ngoài kịch bản thì ghi riêng mục "chỗ tôi tự thêm" cuối báo cáo.
- **Người dùng cho số (giây, số đoạn, tên) thì dùng đúng số đó**; cộng lại phải khớp tổng họ nêu.
- Người dùng tự dựng thêm sau cùng và không báo hết: đừng "sửa" số liệu của họ theo số của mình.
- **Muốn bỏ một thứ thì chỉ xóa nó khỏi prompt.** Không viết thêm câu cấm cho thứ prompt đã không còn nhắc (kiểu "X NEVER…", "No …"): nó làm AI rối và nhắc tên là gợi ra. Câu cấm chỉ giữ khi thứ bị cấm có thật trong tư liệu gửi kèm (phông xanh, hình nộm giữ chỗ) hoặc AI đã tự sinh ra ở lần tạo trước. Khối luật chung chỉ đặt ở đoạn có liên quan.
- Prompt gửi AI viết tiếng Anh; kèm **bản tiếng Việt để người dùng kiểm**, sinh từ cùng một nguồn.

## 2. Quy trình (theo `CLAUDE.md` của xưởng)

1. **Ý tưởng:** câu chuyện, cảm giác, độ dài, khung hình, có thoại hay không, tiếng gì, nơi đăng, công cụ tạo.
2. **Bản duyệt bằng lời** (chưa viết prompt): phim diễn ra thế nào theo từng đoạn; bảng phân cảnh tiếng Việt có lời thoại; đánh dấu chi tiết Claude tự thêm; chỗ cần khóa. Người dùng sửa và xác nhận.
3. **Chia đoạn** (mục 3), trả lời riêng, chờ duyệt.
4. **Ảnh tham chiếu** (mục 4): đặt tên, đánh dấu `@`, bảng ảnh.
5. **Viết prompt** bằng bộ sinh (mục 9), bản Anh + bản Việt.
6. Người dùng đọc bản Việt, góp ý → sửa **nguồn** → sinh lại cả hai bản. Đoạn nào người dùng nói "ổn" thì không đụng nữa.
7. Người dùng tạo (thường theo thứ tự đoạn 1 → n); Claude giúp lấy khung cuối, soi video khi được nhờ.
8. **Hậu kỳ** khi được nhờ (mục 10).
9. **Xong phim → học và lưu** (mục 12). Bước này là bắt buộc, không đợi nhắc.

## 3. Chia đoạn

- Tra giới hạn của công cụ trước (độ dài tối đa một lần tạo, số ảnh, số ký tự). Ví dụ MAGI-2: 4–30 giây, tối đa 10 ảnh, prompt dưới 15.000 ký tự; Pollo Happy Wan: 2–45 giây, tối đa 50 ảnh, prompt dưới 20.000 ký tự, gọi ảnh bằng `[@tên]` (tra 10/12/2026). Công cụ khác thì tra lại, không đoán.
- **Ít đoạn nhất có thể** để giọng nói và âm thanh nhất quán. Dồn lời của một nhân vật vào ít đoạn nhất.
- Cắt ở chỗ đổi nơi chốn hoặc điểm nghỉ tự nhiên của truyện. Chuỗi hành động dài hơn một đoạn thì cắt ở chỗ nhân vật vừa đổi thế (nấp xong, ngã xuống, lộ diện).
- Giao bảng: đoạn | giây | nội dung | ai nói | ảnh dùng.

## 4. Ảnh tham chiếu và dấu @

- Đổi tên ảnh ngắn, có số (`a1.png…`), mỗi ảnh một vai. Tên file = tên sau dấu `@` trong prompt. Mỗi lần người dùng thêm hay bỏ ảnh thì **đánh dấu lại** và đưa bảng tên mới.
- Mỗi đoạn chỉ nối ảnh của thứ **có mặt** trong đoạn đó. Người chỉ nghe tiếng, vật chưa tới lượt: không nối ảnh, không nhắc tên.
- Ảnh có vật giữ chỗ (hình nộm, phông xanh lá, khung trống): mô tả ảnh phải nói nó giữ chỗ cho cái gì.
- **Ảnh môi trường chỉ để tham chiếu nơi chốn và phong cách**, không phải phông nền. Mỗi prompt có một mục nhấn mạnh: không dán ảnh 1:1 ra sau hành động, không lặp một góc; mỗi cảnh có vị trí và góc máy riêng; AI tự dựng không gian ba chiều quanh hành động. Trong cảnh viết "the place of @aN", "in the style of @aN", "a new angle".
- Ảnh phụ có thể lây màu, ký hiệu sang nhân vật khác: xem `BAI_HOC.md`.
- **Giao chiến, hỗn loạn, đông người: gắn `@` đúng nhân vật ngay tại câu tả hành động** ("@r1 lunges left…"), không chỉ khai ở ASSET BINDINGS. Thiếu `@` lúc rối thì AI nhân đôi nhân vật (PILOT UNIT: hai Tank, lính trùng mặt).

## 5. Khung một prompt

```
<N>-SECOND CLIP k OF n — TÊN ĐOẠN
ASSET BINDINGS        mỗi ảnh một đoạn: @tên — vai, mô tả, thứ phải giữ
(luật thiết kế)       một dòng: không đổi, không trộn thiết kế; không chữ trên hình ngoài phụ đề
ENVIRONMENT RULE      mục 4
SIZE LOCK             phim có nhân vật khổng lồ: con số, mốc trong cảnh, so sánh giữa nhân vật, không đổi (mục 6)
SCREEN DIRECTION LOCK ai luôn ở trái/phải khung, mặt hướng đâu, máy không vòng sang phía kia (mục 6)
FACE RULE / ROBOT RULE nét mặt người rõ theo từng cảnh; robot mặt nạ cứng, không cử động hàm khi nói (mục 6)
LIGHT / WEATHER LOCK  y hệt ở mọi đoạn cùng bối cảnh
VOICE LOCK            chỉ ở đoạn có lời thoại: tả giọng từng người, y hệt giữa các đoạn
SUBTITLE RULE         BẮT BUỘC ở mọi đoạn có lời thoại (luật cứng 1, mẫu ở mục 6); dưới mỗi câu thoại: SUBTITLE: 日本語 / English
TOTAL DURATION        đúng N giây, kiểu cắt
STARTING STATE        ai, ở đâu, cầm gì, tình trạng gì
SHOT 1 (0.0–x.xs) …   mốc giây liền nhau, cộng đúng N; mỗi cảnh ghi kiểu máy
END STATE
CONTINUITY            thứ phải giữ sang đoạn sau (hư hại, đồ đã mất, vết bẩn, quần áo)
(chỉ đạo riêng)       ví dụ COMBAT DIRECTION cho đoạn hành động
SOUND                 nhạc nền có hay không + chuỗi âm thanh theo thứ tự, nêu âm to nhất
```

Chỉ đưa vào khối nào đoạn đó cần. Không có thoại thì không có VOICE LOCK và SUBTITLE RULE; có thoại thì phải có cả hai.

## 6. Luật viết từng cảnh

- **Một cảnh phải đủ việc cho số giây của nó.** Cảnh dài hơn hành động được tả thì AI lấp bằng đứng nhìn. Cảnh thiết lập, cảnh chèn: 1,5–2,5 giây.
- **Hành động phải có đích rõ.** Không viết "nhìn lên"; viết nhìn vào **cái gì**, nó nằm ở đâu, và máy quay đi theo tới đó.
- **Cảm xúc tả bằng thứ quay được:** tư thế, cử động, nhịp, ánh sáng, âm thanh. Nhân vật không lộ phần nào (mặt sau kính, lưng quay lại) thì không tả phần đó.
- **Đổi trạng thái phải có tác nhân:** bất động → một tiếng động / một hình ảnh cắt ngang → phản ứng ngay. Không để nhân vật tự dưng đổi thái độ.
- **Va chạm phải có hậu quả nhìn thấy:** thứ trúng thì nổ, rách, văng, để lại dấu; ghi dấu đó vào CONTINUITY và nhắc lại ở STARTING STATE của các đoạn sau. Hiệu ứng "suýt trúng" tinh vi dễ ra giả.
- **Lời thoại:** viết ngay trong cảnh mà nó được nói (`TÊN, giọng điệu: "…"`), không gom thành mục riêng cuối prompt. Câu ngắn, tự nhiên, người dùng duyệt từng câu. Tính khoảng 2,5 từ tiếng Anh mỗi giây, rồi **cộng vào mốc giây đã chia theo hình theo luật người dùng**: vài câu ngắn gọn → không cộng; câu dài hơn mức ngắn gọn → +0,5 giây; câu dài hơn nữa → +1 giây. Giữa các câu có nhịp chờ. **Thoại tiếng Nhật:** tính khoảng 5 chữ Nhật mỗi giây, cộng 1–1,5 s đệm, viết "spoken slowly and clearly, with a short pause between sentences" (đếm theo từ tiếng Anh thì câu Nhật dài vẫn bị nói dồn).
- **Phụ đề Anh + Nhật luôn có, kể cả khi người dùng không nhắc** (người xem chính nói tiếng Anh và Nhật): mỗi câu thoại có sẵn bản Nhật cạnh bản Anh trong bản duyệt và trong bộ sinh; **Luôn yêu cầu AI vẽ phụ đề ngay trong prompt** (người dùng dặn nhiều lần, BAI_HOC 11/12): khối SUBTITLE RULE (dòng Nhật trên, dòng Anh dưới, giữa đáy khung, chữ trắng viền đen, hiện đúng lúc câu nói) và dưới mỗi câu thoại một dòng `SUBTITLE: 日本語 / English` chép đúng chữ. Câu dài tách thành nhiều tấm ngắn (Happy Wan vẽ câu dài sai chữ, câu ngắn đúng). Bộ sinh vẫn xuất .srt theo mốc giây prompt làm dự phòng (mục 10). Mẫu khối, chép nguyên văn vào prompt:
  ```
  SUBTITLE RULE: Burn bilingual subtitles into the video for every spoken line. Each subtitle shows two lines, centered near the bottom of the frame: the Japanese line on top, the English line directly below it. Clean white sans-serif text with a thin black outline, the same size and position in every shot. A subtitle appears exactly when its line starts being spoken and disappears when it ends. Use exactly the subtitle text written under each line - same words, same punctuation.
  ```
  Dưới câu thoại: `KANA: 「…」` rồi dòng `SUBTITLE: … / …`.
- **Âm thanh:** chỉ liệt kê thứ muốn nghe. Âm AI hay tự thêm quá tay ở lần tạo trước (thở nặng, nhạc, tiếng hô) thì ghi mức mong muốn hoặc một câu cấm ngắn, chỉ ở đoạn liên quan.
- **Hướng nhìn và hướng di chuyển luôn viết bằng chữ**, kể cả khi có video Blender: Blender một kiểu mà nhân vật vẫn làm một kiểu nếu chữ im lặng.
- **Vị trí và hướng di chuyển viết theo khung hình:** ai ở trái/phải/gần/xa so với máy, đi về mép nào của khung, theo đường ai ("cùng hướng, theo sau vài bước"). Tránh chữ chỉ chiều sâu mơ hồ ("behind the car" = sau xe theo hướng nào?). Nhắc lại chỗ đứng ở mọi cảnh bằng mốc trong cảnh, nhất là cảnh góc ngược; nếu không, AI lấy chỗ đứng theo bố cục ảnh nơi chốn.
- **Khóa hướng trong khung và bảng hướng từng cảnh** (BAI_HOC 10/12): khối SCREEN DIRECTION LOCK; trước khi giao, điền bảng "cảnh | ai ở đâu | đi từ mép nào sang mép nào" vào bản Việt. Đám đông chạy trốn: "chạy XA khỏi mối nguy, quay lưng lại nó", nhắc ở mọi cảnh đám đông. Hai bên lao vào nhau: máy ngang hông, vuông góc, ghi mép xuất phát và hướng chạy từng bên; không viết "camera between them" (AI cho cả hai chạy về phía máy).
- **Đổi địa điểm thì cắt cảnh.** Một shot chỉ có một địa điểm; "bế em bé rồi chạy tới chỗ cảnh sát ở góc phố" là hai shot, nếu không AI kéo cảnh sát tới đứng ngay cạnh.
- **Nhân vật ở hậu cảnh lúc có thoại vẫn có việc theo mốc giây**, nếu không họ đứng nhìn nhau suốt câu thoại.
- **Nhân vật khổng lồ: SIZE LOCK** gồm con số (ví dụ 60 m), mốc trong cảnh (đầu ngang mái nhà 15 tầng), so sánh giữa các nhân vật (mắt ngang nhau), vật nhỏ (xe cỡ bàn tay), "không đổi qua mọi cảnh". "As tall as the buildings" là quá mơ hồ.
- **Biến đổi kích thước** (hóa khổng lồ, lớn dần): chia nấc theo giây, có vật so sánh ("mũ nhô trên mái nhà → vai → ngực → hết cỡ"); shot đó chỉ có nhân vật đang biến đổi, phản ứng của người khác để shot riêng.
- **Giữ thiết kế và nơi chốn suốt clip dài:** cảnh sau nhắc "same design as @x"; tả màu đúng như ảnh, đừng nhấn một màu nhiều lần (kéo cả nhân vật sang màu đó); neo nơi chốn bằng `in the place of @bN` ở cảnh cuối; tránh chữ gợi cảnh khác (nước bắn tung → AI chuyển ra bến cảng).
- **Nét mặt và robot:** khối FACE RULE (mặt người hiện rõ cảm xúc, ghi cụ thể từng cảnh: sợ hãi, lo lắng, dịu lại, quyết tâm; chỉ đổi khi có tác nhân). Robot, nhân vật đeo mặt nạ: khối ROBOT RULE (mặt nạ cứng, không miệng, không hàm cử động kể cả khi nói; tiếng ra từ loa; khe mắt sáng hơn khi nói), nếu không AI cho hàm robot cử động. Nhân vật đội mũ kín thì tả bằng tư thế.
- **Chữ trên hình:** mặc định không có, trừ phụ đề (AI vẽ, xem dòng phụ đề ở trên). Tiêu đề làm ở hậu kỳ. Cần một con số, một ký hiệu trong cảnh thì ghi ngoại lệ ấy chỉ trong prompt của đoạn đó.

## 7. Đoạn hành động, giao tranh

Chi tiết và hộp đồ nghề camera: skill `prompt-chien-dau-cat-canh`, `prompt-chien-dau-mot-mach`. Tóm tắt phải nhớ:

- Khối 1–1,5 giây (tối đa 2), **mỗi khối một sự kiện chính** kèm phản ứng của bên kia và của môi trường. Đoạn 18–20 giây cần 12–13 khối.
- Khối nào cũng phóng sang khối sau: "no pause", "in the same movement", "it does not stop".
- **Mọi bên trong khung luôn làm gì đó.** Bên bị tấn công phải giãy, gỡ, kéo, phản đòn; không có khối nào một bên chỉ chịu trận.
- Đòn kết có sức cản: bên thua còn chồm thêm một nhịp rồi mới gục.
- Quay chậm chỉ 0,3–0,5 giây ở khoảnh khắc trúng hoặc sượt, rồi về tốc độ thật.
- Máy quay luôn động; mỗi khối ghi kiểu máy.
- Đuôi: cắt giữa chuyển động hoặc ngay khi đòn cuối xong; không đứng tạo dáng.
- Một mục chỉ đạo ngắn cuối prompt: không tạo dáng, không chần chừ, không đứng nhìn.
- **Giao chiến khổng lồ "có sức nặng"** (người dùng thích, học từ video mẫu Happy Wan): chuyển động chậm có quán tính; nước, bụi, mảnh vỡ văng trễ một nhịp; máy ở xa ống tele, nhìn qua vật tiền cảnh; rung kiểu tài liệu khi va; cận chỗ tiếp xúc; vật lộn, ghì, quật thay cho đá xoay nhanh. Ghi thành khối STYLE.

## 8. Nối các đoạn

- Lấy **khung hình cuối** của đoạn trước làm ảnh tham chiếu cho đoạn sau (`cong_cu\khung_cuoi.py`). Phải tạo tuần tự. **Áp cả khi các clip dùng chung một khung Blender**: chung khung không giữ được vị trí nhân vật giữa các clip (PILOT UNIT 7A–7E). Ghi sẵn trong `DOC_TRUOC` clip nào chờ khung cuối của clip nào.
- **Đoạn nối tiếp cùng chỗ, nhất là hành động:** dùng khung cuối làm khung mở đầu; cảnh 1 viết "opens on exactly the picture of @eK and continues from it" rồi mới đổi góc. Đừng tả một khuôn hình riêng cho cảnh 1 vì chưa biết khung cuối thật trông ra sao.
- **Đoạn mở bằng cắt thẳng sang chỗ khác:** nếu cần giữ nơi chốn hay vật thể thì nối khung cuối làm ảnh giữ liền mạch và ghi rõ đoạn không mở bằng hình đó. Cắt sạch thì không cần.
- Trạng thái cuối đoạn N và trạng thái đầu đoạn N+1 viết bằng cùng chữ.
- Giữ giọng nhân vật qua nhiều đoạn: công cụ nào có tham chiếu âm thanh (ví dụ Audio Toolbox của AZ8, người dùng biết qua Zumi, chưa thử) thì cân nhắc cho phim nhiều thoại.
- Video tham chiếu (khung Blender…) là tùy phim, tùy công cụ: chỉ dùng khi người dùng muốn, theo skill `blender-tham-chieu-seedance`.

## 9. Bộ sinh prompt (dùng cho phim từ 3 đoạn trở lên)

Một file Python trong thư mục phim (mẫu: `Các Phim\Mecha - Ký Sinh\blender\prompt_v2.py`): từ điển mô tả ảnh (Anh, Việt) + khối luật chung + danh sách đoạn (số, giây, ảnh, thân Anh, thân Việt). Khi ghép phải tự kiểm:

- tập `@tên` trong prompt = danh sách ảnh của đoạn, ở cả hai bản; ảnh có file; không vượt giới hạn số ảnh và số ký tự của công cụ;
- mốc giây các cảnh liền nhau và cộng đúng thời lượng, ở cả hai bản;
- số câu thoại bản Anh = bản Việt = số dòng `SUBTITLE:`; đoạn nào có thoại thì có khối SUBTITLE RULE và không có chữ "No subtitles"; xuất file .srt dự phòng;
- bảng hướng từng cảnh có trong bản Việt; không có chữ "camera between" ở cảnh lao vào nhau.

Ghi ra: prompt để gửi, bản Việt để kiểm (thư mục riêng, tên có `_VI`), và `DOC_TRUOC.md` (đoạn | giây | prompt | ảnh phải nối). Sửa bằng script thay chuỗi có `assert count == 1`; chạy với `PYTHONIOENCODING=utf-8`.

## 10. Hậu kỳ khi được nhờ

- **Phụ đề cho video đã tạo** (chỉ khi AI vẽ sai chữ phải gắn lại, hoặc video cũ chưa có phụ đề): Claude không nghe được. Bản dựng ghép từ nhiều clip: khớp đường bao âm lượng của bản dựng với từng clip gốc để biết clip nằm ở giây nào; rồi dò giọng nói (độ tuần hoàn cao độ 70–350 Hz + năng lượng dải 200–3400 Hz), đặt câu theo mốc giây prompt và bám vào chỗ có giọng, vẽ đồ thị soi rồi chỉnh tay. Mẫu: `Các Phim\Đơn Vị Thí Điểm\Làm Lại\dung\phu_de\tao_phu_de.py`. Gắn `.ass` bằng ffmpeg chạy qua Python (Git Bash làm hỏng đường dẫn `C:` trong bộ lọc; libass tự tìm phông Windows). Nói rõ mốc giờ là suy ra và chữ lấy từ prompt.
- **Soi video:** ghép 2 khung/giây thành một ảnh nhỏ, chỗ chưa rõ 4–6 khung/giây; báo cả đúng lẫn sai.
- **Poster, ảnh bìa:** chữ duy nhất là tiêu đề người dùng đưa, viết nguyên văn.
- **Bài đăng:** viết theo văn phong và sự thật của người dùng, chỉ sửa lỗi gõ và nối ý; câu nào Claude tự thêm thì chỉ ra. Chương trình có quy định (ví dụ CPP AZ8: ghi nhớ `az8-cpp-mua-2`) thì đối chiếu từng yêu cầu: hashtag, thẻ tài khoản, dấu nước, nơi đăng, phần kể quy trình.

## 11. Lỗi người dùng đã bắt → cách tránh (áp cho mọi phim)

| Lỗi | Cách tránh |
|---|---|
| Cảnh dài hơn hành động, nhân vật đứng đơ | Mục 6 dòng đầu, mục 7 |
| Một bên bị tấn công mà chỉ đứng nhìn | Mọi bên luôn hành động (mục 7) |
| Hành động mơ hồ ("nhìn lên") | Nêu đích và vị trí của đích |
| Nhân vật nói quá gấp | Luật cộng: ngắn gọn 0 / dài hơn +0,5 s / dài nữa +1 s (mục 6) |
| Lời thoại thô | Người dùng duyệt từng câu; ưu tiên câu họ tự sửa |
| Âm thanh AI tự thêm quá tay | Ghi mức mong muốn ở mục âm thanh của đoạn liên quan |
| Va chạm, hiệu ứng trông giả | Cho hậu quả nhìn thấy được, giữ sang đoạn sau |
| Nhân vật tự dưng đổi trạng thái | Thêm tác nhân cắt ngang |
| AI dán ảnh môi trường làm nền, lặp một góc | Mục ENVIRONMENT RULE (mục 4) |
| Giọng lệch giữa các đoạn | Ít đoạn, dồn lời, VOICE LOCK |
| Thứ chưa tới lượt lọt vào khung | Không nối ảnh, không nhắc tên trong đoạn đó |
| `@` không khớp ảnh nối | Bộ sinh tự kiểm |
| Thêm câu cấm thừa làm AI rối | Mục 1 |
| Tự chia lại số giây người dùng đã cho | Dùng đúng số, cộng kiểm tổng |
| Làm vượt câu hỏi, hiểu sai yêu cầu | Đọc lại câu yêu cầu; chưa rõ thì hỏi |
| Bỏ quên bước học và lưu của xưởng | Mục 12 |
| Hai nhân vật chạy hai hướng, lệch khung tham chiếu | Viết hướng theo khung và "cùng hướng"; đối chiếu cả chiều sâu, không chỉ trái/phải (mục 6; skill `blender-tham-chieu-seedance`, bổ sung 07/12/2026) |
| Nhân vật đứng sai chỗ, theo bố cục ảnh nơi chốn | Nhắc lại chỗ đứng ở mọi cảnh, neo bằng mốc trong cảnh |
| Một phần clip hỏng, phần còn lại tốt | Tách phần hỏng thành clip ngắn tạo lại, ghép ở hậu kỳ |
| Cảnh liền nhiều clip, vị trí nhân vật nhảy giữa các clip | Tạo lần lượt, khung cuối thật của clip trước làm ảnh cho clip sau (mục 8) — PILOT UNIT 7A–7E |
| Nhân vật bị nhân đôi lúc giao chiến | Gắn `@` ngay tại câu hành động (mục 4) |
| Nhân vật làm khác video Blender | Tả hướng nhìn, hướng đi bằng chữ (mục 6) |
| Quên phụ đề tới khi phim xong | Luôn có bản Nhật cạnh bản Anh từ lúc viết thoại (mục 6) |
| Prompt không yêu cầu AI vẽ phụ đề (KANA LAB, người dùng nhắc gắt) | Mọi prompt có thoại đều có SUBTITLE RULE + dòng SUBTITLE dưới từng câu (mục 6) |
| Đám đông chạy về phía mối nguy; hai bên lao vào nhau ra chạy song song về phía máy (Tia Sáng Bạch Kim) | SCREEN DIRECTION LOCK + bảng hướng từng cảnh; máy ngang hông khi lao vào nhau (mục 6) |
| Bài học vừa ghi nhưng prompt sau vẫn lặp lỗi | Áp ngay ở prompt kế tiếp; kiểm bằng bảng hướng trước khi giao |
| Hai địa điểm trong một shot, nhân vật bị kéo về đứng cạnh nhau | Đổi địa điểm thì cắt cảnh (mục 6) |
| Nhân vật khổng lồ đổi kích thước qua các cảnh | SIZE LOCK (mục 6) |
| Nhân vật hậu cảnh đứng nhìn nhau trong lúc có thoại | Hậu cảnh có việc theo mốc giây (mục 6) |
| Hóa khổng lồ ra to sẵn, không "từ từ" | Chia nấc theo giây, có vật so sánh, shot riêng (mục 6) |
| Nhân vật đổi màu, cảnh tự đổi nơi chốn giữa clip | Nhắc "same design as @x", không nhấn một màu, neo nơi chốn (mục 6) |
| Câu tiếng Nhật dài bị nói dồn | ~5 chữ Nhật/giây + 1–1,5 s đệm, "spoken slowly" (mục 6) |
| Hàm robot cử động khi nói | ROBOT RULE (mục 6) |

## 12. Xong phim → học và lưu (làm đủ, không đợi nhắc)

1. **Prompt:** chép prompt đã dùng vào `Prompt\Đã Dùng\<Tên phim>\` kèm `ghi_chu.md` (công cụ, thông số, kết quả từng đoạn: tốt / hỏng, vì sao). Prompt người dùng khen → `Prompt Mẫu\`, sửa `DANH_MUC.md`.
2. **Bài học:** ghi vào `Kinh Nghiệm\HANG_CHO.md` trong lúc làm; người dùng duyệt thì chuyển sang `BAI_HOC.md`. Ghi điều người dùng yêu cầu thành **luật chung, đúng lời họ**; không biến nó thành "ngoại lệ khi người dùng muốn" (lỗi phụ đề 10/12: yêu cầu AI vẽ phụ đề bị ghi thành ngoại lệ, luật cũ "hậu kỳ" vẫn đứng).
3. **Skill:** bài học đã duyệt đưa vào skill. Viết thành **luật chung dùng được cho phim khác**, nội dung riêng của phim (nhân vật, cốt truyện, lựa chọn sáng tạo của riêng phim đó) chỉ để làm ví dụ hoặc để lại trong thư mục phim. Sửa skill sẵn có trước khi nghĩ tới tạo skill mới. Ghi `PHIEN_BAN.md` của skill và dòng trong `Skill\README.md`.
4. Skill mới: nối junction `C:\Users\PC\.claude\skills\<tên>` → `Xưởng Phim\Skill\<tên>`.
5. Sửa dòng của phim trong bảng "Các phim" của `README.md`; cập nhật `BAN_GIAO.md` trong thư mục phim; commit.

## 13. Bảng kiểm trước khi giao prompt

- [ ] Mỗi câu trong prompt là thứ muốn thấy hoặc nghe; không có câu cấm thừa; khối luật chỉ ở đoạn liên quan.
- [ ] Ảnh: tên khớp `@`, chỉ nối thứ có mặt, vật giữ chỗ đã giải thích, có ENVIRONMENT RULE.
- [ ] Mốc giây liền nhau, cộng đúng tổng; số giây người dùng cho được giữ nguyên.
- [ ] Cảnh có thoại đã cộng giây theo luật 0 / +0,5 / +1; lời thoại đã được duyệt; mỗi câu có bản Nhật cho phụ đề.
- [ ] Có khối SUBTITLE RULE và dòng `SUBTITLE: 日本語 / English` dưới mỗi câu thoại; câu dài đã tách tấm; không còn "No subtitles" hay "không phụ đề" ở đoạn có thoại (luật cứng 1).
- [ ] Cảnh đông người, giao chiến: `@` gắn tại từng câu hành động; hướng nhìn và hướng đi đều có bằng chữ.
- [ ] Không cảnh nào thiếu việc để làm; đoạn hành động theo mục 7.
- [ ] Đoạn từ 2 trở đi: đã quyết cách dùng khung cuối; trạng thái đầu khớp trạng thái cuối đoạn trước; thứ phải giữ được nhắc lại.
- [ ] Bộ sinh qua mọi kiểm tra; có bản Việt; có bảng ảnh phải nối.
- [ ] Mọi chữ chỉ vị trí và hướng (trái/phải, gần/xa, bên kia, qua vai nào, hướng chạy) đã đối chiếu từng cảnh với khung tham chiếu hay kế hoạch; chỗ đứng được nhắc lại ở mỗi cảnh.
- [ ] Bảng hướng từng cảnh đã điền; có SCREEN DIRECTION LOCK; cảnh lao vào nhau quay ngang hông; đám đông chạy XA mối nguy.
- [ ] Đổi địa điểm là cắt cảnh; nhân vật hậu cảnh có việc; nhân vật khổng lồ có SIZE LOCK; robot có ROBOT RULE; nét mặt người ghi từng cảnh.
- [ ] Bài học ghi trong phiên này đã áp vào prompt đang giao.
- [ ] Báo cáo có mục "chỗ tôi tự thêm" và nói rõ cái gì chưa thử với công cụ.
