# Bài học làm phim (đã duyệt)

## Duyệt bằng lời trước khi viết prompt (người dùng đặt luật 09/11/2026)
Nhận câu chuyện thì trò chuyện trước, cho người dùng đọc: video sẽ diễn ra gì, những gì vào prompt (kể cả chi tiết Claude tự thêm), đoạn nào cần khóa. Đúng hướng rồi mới viết.
**Vì sao:** prompt Hẻm Núi Rồng v3 lệch ý người dùng (thiếu độ dữ dội, tự thêm cú quay đầu) mà tới lúc tạo xong video mới biết, tốn tín dụng.

## Video Blender làm tham chiếu phải dựng chỉn chu như cảnh thật (người dùng duyệt 22/11/2026)
Seedance bắt chước **đúng những gì có trong video tham chiếu**, kể cả những thứ chỉ là tạm. Prompt viết "cả đại đội đang tấn công" mà video Blender chỉ có 4 hình nộm thì video ra đúng 4 lính. Chiều bay, chỗ đứng, số người trong Blender đều bị chép lại.
**Vì sao:** Mecha - Đổ Bộ, Video A (Seedance 2.5 + animatic khối hộp): bám đúng Blender nhưng trận đánh trông nghèo nàn, chiều mecha đáp xuống sai. Bản chỉ ảnh + prompt (không video tham chiếu) người dùng thấy tốt hơn.
**Cách làm:** muốn dùng video Blender thì dựng đủ số lượng (đông lính, nhiều vụ nổ), đúng chiều chuyển động, đúng tỉ lệ như cảnh thật mong muốn. Nếu chỉ có phác thảo thô thì dùng chỉ ảnh + prompt.

## Hỏi lại cho rõ ý người dùng trước khi tạo, làm sai rất tốn tín dụng (người dùng duyệt 22/11/2026)
Yêu cầu có chỗ chưa rõ thì hỏi lại trước khi viết prompt và trước khi tạo, đừng tự đoán. Nhận xét về một video đã có không có nghĩa là làm lại video đó: người dùng gọi tên video nào thì làm đúng video đó. Chi tiết tự thêm phải nói ra để người dùng duyệt.
**Vì sao:** Mecha - Đổ Bộ: người dùng chê B "ở xa quá" rồi bảo viết video C. Claude khuyên làm lại B, tốn 75 tín dụng không cần thiết. Prompt C còn tự thêm slow motion và tự hiểu "rút kiếm" thành lưỡi bật ra từ cẳng tay, sai ý người dùng.
**Cách làm:** trước khi viết prompt, liệt kê các chỗ chưa rõ (kiểu vũ khí, độ dài, slow motion, nối từ video nào…) và hỏi một lần. Trước mỗi lần tạo, báo giá bản thường và bản Draft, chờ người dùng chọn.

## Video Blender chỉ dùng cho vị trí và góc máy, KHÔNG cho động tác (người dùng yêu cầu rút kinh nghiệm 23/11/2026)
Seedance chép luôn **cách cử động** của hình nộm Blender: tay giơ thẳng ngang như chữ T, chân thẳng đơ, trượt trên mặt đất không bước, bay đứng thẳng như tượng, chuyển động đều đều (do nội suy tuyến tính). Mecha trông như khối hộp biết đi.
**Vì sao:** Mecha - Truy Kích, Video 1: prompt bảo Seedance theo `[@khung_xuong]` cho "every movement path", mà hình nộm khối hộp không có trọng lượng, không có bước chân, không vặn người. Kết quả: X đứng đơ giơ súng thẳng tay, mecha đen lướt tới thay vì lao, cảnh bay cứng đờ.
**Cách làm:**
- Trong prompt, giới hạn video Blender: chỉ lấy **vị trí đứng, số lượng, hướng mặt, đường máy, điểm cắt**. Ghi thẳng: "Do NOT copy the mannequins' poses or stiff motion".
- Động tác phải tả bằng lời theo kiểu các prompt mẫu: dồn trọng tâm, bước chân, vặn thân, giật lùi khi bắn, kéo lê chân trên nước…
- Cảnh hành động nặng: cân nhắc chỉ dùng ảnh + prompt, hoặc chỉ gửi video Blender cho các shot cần giữ bố cục.

## Học prompt mẫu phải học đủ, không chỉ học khung (người dùng yêu cầu rút kinh nghiệm 23/11/2026)
Người dùng gửi 11 prompt mẫu để học cách viết. Claude chỉ học phần khung (Asset Bindings, mốc giây, HARD CUT, khóa số lượng) mà bỏ phần làm nên chất lượng. Mỗi nhịp chỉ viết một câu liệt kê sự kiện, nên Seedance không biết mecha phải chuyển động thế nào.
**Những phần prompt mẫu luôn có mà Claude đã bỏ:**
- **Mỗi nhịp tả cơ thể vận động**, không chỉ kết quả. Ví dụ: "twists aside, lowers its torso, drags one heavy foot through the wet street", "plants one foot — twists — yanks violently", "drives its shoulder into the chest".
- **Mục COMBAT LANGUAGE / COMBAT BEHAVIOR:** liệt kê kiểu đánh (body check, arm trapping, headbutt, near-miss…); "every successful action immediately creates the next action"; "never let either robot reset into a neutral pose"; "no idle posing".
- **Mục PHYSICS / PHYSICALITY:** "every step compresses suspension and splashes water", "every strike creates recoil", "every dodge requires foot placement and momentum"; "no acrobatics, no weightless movement, no superhero poses".
- **Tính cách đánh của từng nhân vật:** con nặng thì kiểm soát, lì đòn; con bị nhiễm thì hoang dại, thất thường.
- **Mục CAMERA chi tiết:** máy sát nguy hiểm, góc rất thấp, bám ngang tầm giáp, đẩy máy vào điểm va chạm, chỉ rung khi va chạm lớn.
- **NEAR-MISS RULE:** người né cử động trước, rồi vũ khí mới lướt qua chỗ cũ.

**Cách làm:** trước khi viết, lập bảng đối chiếu từng mục của prompt mẫu với prompt mình viết. Prompt nào thiếu mục nào thì bổ sung, rồi mới đưa người dùng duyệt.

## Ảnh tham chiếu phụ có thể "lây" màu và thiết kế sang nhân vật khác (người dùng yêu cầu ghi nhớ 23/11/2026)
Mecha - Truy Kích, Video 2: con mecha ĐEN bị bắn xuyên buồng lái lại ra màu TRẮNG, giống thiết kế của X. Phim là 1 trắng chọi 2 đen, nên lỗi này làm hỏng cả câu chuyện.
**Nghi nguyên nhân:** 2 ảnh buồng lái (06, 07) có vỏ ngoài trắng xám, in số 07 giống X. Seedance hiểu buồng lái đó là của mecha trắng.
**Cách làm:**
- Ảnh phụ (buồng lái, đạo cụ, bối cảnh) không được mang màu hay ký hiệu của phe khác. Trước khi gửi: cắt chỉ lấy phần bên trong, hoặc đổi màu cho khớp phe sở hữu, hoặc tạo ảnh mới.
- Trong prompt, mỗi lần nhắc tới nhân vật đều ghi kèm màu: "the BLACK PURSUER 1", không chỉ "PURSUER 1". Thêm câu khóa: "PURSUER 1 is BLACK in every exterior shot. Only X is white."
- Khi một nhân vật có cả cảnh bên trong và bên ngoài, ghi rõ: buồng lái này thuộc mecha ĐEN.

## Cách làm đã chạy tốt (Mecha - Truy Kích, Video 2, 23/11/2026)
- Video Blender chỉ để định vị, động tác tả bằng lời theo kiểu prompt mẫu (vận động, COMBAT LANGUAGE, PHYSICS, NEAR-MISS). Mecha chuyển động mềm, có trọng lượng, không còn cứng như hình nộm.
- Dặn "hình nộm trắng trong ảnh buồng lái chỉ là chỗ ngồi, thay bằng phi công ảnh X". Seedance đã thay đúng.
- Cận cảnh riêng cho nhịp nhỏ (cẳng tay mở ống phun, tia plasma thành lưỡi): ra rất rõ và đẹp.
- Vẫn còn: nhịp nhỏ không có cận cảnh riêng thì mất (cú quăng súng); mốc giờ trễ khoảng 1 giây.

## Bài học từ chuỗi 5 video nối dài "Đặc Biệt" (kiểm 24/11/2026, áp vào lúc VIẾT)
Kiểm 154737, 153240, 165817, 005517, 042225: 20 khung mỗi video, so khung cuối video trước với khung đầu video sau, xem 8 khung/giây ở hai nhịp tả kỹ nhất.
1. **Câu tả vận động có nguyên nhân → tiếp xúc → hậu quả lên môi trường thì ra chuyển động có trọng lượng.** Câu "猛烈的横向推进滑行…掀起巨大的横向水浪…单脚踩地固定身体，快速转身" (154737, giây 3–4,5) cho ra cú trượt nghiêng người, gối gập, sóng nước dựng cao. Mỗi đòn đánh trong mẫu đều kết bằng chuyện môi trường bị phá (钢材弯曲、撕裂、火花、水珠飞溅).
2. **Khóa thời tiết ở CẢ phần hình lẫn phần tiếng:** "暴雨已经完全停止…当前没有任何降雨" và "没有下雨声". Kết quả: cả 5 video đều mặt đất ướt nhưng không có mưa rơi.
3. **Ghi hư hại từ video trước ngay trong phần gắn ảnh nhân vật:** "以及 @Video 1 中刚刚形成的肩部损伤". Vết cháy vai giữ được qua các video.
4. **Khi nối dài, Seedance nghe khung cuối hơn nghe chữ.** 153240 kết lúc hai bên chỉ cách 3–4 m, nhưng 165817 mở đầu lại thấy địch ở rất xa. Bản 005517 bỏ hẳn shot mở đầu ("đang lao tới") thì nối khớp hơn. **Cách làm:** xem khung cuối thật rồi mới viết câu mở; không tả lại hành động đã xảy ra trong video trước; bắt đầu ngay từ nhịp tiếp theo.
5. **Shot cuối kiểu "Bridge" để nối:** "两机近距离对峙，即将发生第一次碰撞". Video kết ở thế chuẩn bị, video sau vào thẳng hành động.
6. **Khóa tỉ lệ khung cho cả chuỗi.** Trong chuỗi mẫu, 154737 và 042225 ra 21:9 (1470×630), ba video còn lại ra 16:9. Ghép lại sẽ lệch khung. Mọi video trong một phim phải cùng aspectRatio.
7. **Mật độ cắt điều khiển được bằng chữ:** "不要进行过多快速剪辑" thì ít cắt, "强制多镜头切换" kèm cỡ cảnh từng shot (低机位中全景, 肩膀特写, 中近景环绕手持) thì cắt nhiều. Viết rõ một trong hai, không bỏ trống.
8. **Prompt tiếng Trung chạy tốt ngang tiếng Anh**, nhất là khi nối dài video.

## Hình nộm Blender không tay, không chân (người dùng chốt 26/11/2026)
So ba video ghép đôi (video thật + khung Blender):
- **Thời trang (thành công):** khối hộp không tay chân, có mặt vẽ. Seedance lấy vị trí, góc máy, hướng mặt, điểm cắt; dáng tự nhiên vì đến từ chữ. 9 cảnh trong 10 giây, mỗi cảnh một dáng.
- **Nhảy (thành công):** thân người có khớp, chuyển động thật. Seedance chép gần từng khung, đẹp vì chuyển động gốc đẹp.
- **Mecha - Truy Kích (hỏng):** có tay chân nhưng dựng sơ sài. Giây 4 mecha đen lướt vào thân thẳng, kiếm xoay như cần gạt. Giây 10 mecha trắng bay với tay cầm súng ngoặt ra sau.

**Quy luật:** hình nộm có tay chân thì Seedance chép dáng tay chân. Có tay chân mà dựng sơ sài là kiểu tệ nhất.
**Cách làm:**
- Hình nộm chỉ là khối thân, có tam giác xanh lá ở trước và ô vuông đỏ ở sau.
- Cảnh đơn giản có thể thêm một khối tay hay thanh để biểu hiện súng. Cảnh hành động thì không.
- Cúi người: cho khối chìm một phần xuống dưới nền. Bay, nhảy: nâng khối lên khỏi nền. Động tác thật tả bằng chữ.

## Video và chữ lệch nhau thì Seedance theo video; hành động vắng mặt trong Blender thì dễ mất (soi lại Góc Nhìn Lính ở 6 khung/giây, 26/11/2026)
- **Giây 7:** prompt ghi pháo nổ lệch phải, khung Blender đặt khối nổ ở mép trái, video ra cầu lửa bên trái. Đá bay và tia laser cũng nằm đúng chỗ khối hộp và thanh đạn của Blender.
- **Ba hành động bị mất:** người lính bên trái trúng đạn ngã (chỉ có tia đỏ quét qua, xác nằm sẵn bên phải); bàn chân M1 giẫm cạnh người lính (M1 nhô lên từ góc dưới, nòng pháo ra trước); mecha trắng lướt phản lực (chỉ bước). Cả ba không có trong khung Blender, và prompt chỉ tả bằng một hai câu giữa khối nhiều việc.
- **Né đạn ở tường:** có thụt đầu nhưng một lần, sau khi bắn, không theo thứ tự "thụt trước, đạn qua sau, bắn tiếp".
**Cách làm:** trước khi gửi, đối chiếu từng mốc trái/phải/trước/sau của prompt với khung Blender. Hành động quan trọng phải có khối thời gian riêng trong prompt và có mặt trong khung Blender.
**Vì sao soi dày:** ở 2 khung/giây không thấy được các lỗi này; phải xem 6 khung/giây ở đoạn nghi ngờ, ghép cả nửa Blender bên dưới để so.

## Bốn video mẫu ghép đôi của người khác (người dùng đưa 26/11/2026)
Ba video chạy Higgsfield MAGI-2, một video chạy Seedance 2.5. Bảng đầy đủ và đường dẫn ở skill `blender-tham-chieu-seedance`.
- Không video nào dùng hình nộm "có tay chân mà dựng sơ sài": hoặc khối đơn giản, hoặc thân người có hoạt ảnh thật.
- Cảnh ngồi lái xe có thêm một khối tay tới vô lăng: khớp ngoại lệ "cảnh đơn giản được thêm khối tay".
- Khung nào cũng đánh dấu mặt trước (chấm xanh lá, mặt vẽ, hoặc thân người thật).
- Mỗi vật một màu riêng; màu có nghĩa thì giữ sang video thật (ba xe đỏ, xanh, vàng).
- Hiệu ứng dựng giống thật (hạt kính, cánh hoa) ra đẹp; chùm cầu ra khói cuộn hình chùm.
- Nền sáng trong khung không bị chép sang video ở cả bốn mẫu, trái với Góc Nhìn Lính. Chưa rõ nguyên nhân, vẫn giữ luật nền tối cho cảnh đêm.

## Seedance chép luôn HIỆU ỨNG trong video Blender: vụ nổ thành quả cầu cam, đạn thành thanh laser (người dùng phát hiện 24/11/2026)
Mecha - Góc Nhìn Lính, Video 1:
- Mọi vụ nổ ra thành một **bán cầu cam tròn trơn**, phồng lên rồi xẹp tại chỗ. Không có cột khói, không có đất phụt lên, không có sóng nổ. Đó chính là quả cầu `boom()` trong Blender.
- Đạn vạch sáng ra thành **tia laser đỏ dày, thẳng tắp**, giống hệt thanh hộp `tracer()`.
- Mảnh vỡ ra thành các khối tròn hoặc vuông bay qua kính.

**Vì sao:** tôi cho cả hiệu ứng vào animatic (cầu lửa, thanh đạn, khối mảnh vỡ), trong khi luật đã chốt là "Blender chỉ để định vị". Prompt chỉ cấm chép hình nộm, không cấm chép hình dạng của vụ nổ và đạn. Seedance lấy hình dạng hiệu ứng từ video vì video cụ thể hơn chữ.

**Cách làm từ nay:**
- Video Blender gửi cho Seedance **KHÔNG được có hiệu ứng**: không cầu lửa, không thanh đạn, không khối mảnh vỡ, không khói. Chỉ giữ địa hình, vật cản, nhân vật và đường máy.
- Nếu cần đánh dấu chỗ nổ cho người dùng duyệt, chỉ làm ở bản duyệt (nhãn chữ trên ASS), không có trong bản gửi Seedance.
- Trong prompt, ghi rõ: "the animatic contains NO effects; every explosion, tracer and debris comes ONLY from this text", rồi tả hình dạng thật của vụ nổ: cột đất phụt, khói đen cuộn, sóng nổ, lửa tắt nhanh, không phải quả cầu.


## 27/11/2026 — Rút kinh nghiệm phim "Thử Nhạc MAGI-2 - Sao Băng" (AZ8, MAGI-2, 30 s, 2.400 credit, HỎNG)

Người dùng nêu bốn bài học sau khi xem video. Ghi nguyên ý, kèm cách làm từ nay.

### 1. Khung Blender: tránh cảnh rộng có nhiều chi tiết bối cảnh; cấm vật "lệch tông" với không gian
- Chuyện đã xảy ra: phông nền là nhà cao tầng đổ, nhưng quanh mecha tôi rải thêm các HỘP THẤP làm "nhà đổ". AI vẽ nguyên các hộp đó thành khối bê tông vuông giữa thành phố tháp cao. Ba cảnh toàn cảnh hỏng hết.
- Luật: trong khung Blender, bối cảnh chỉ có MẶT ĐẤT và vài mốc lớn thật cần cho vị trí (một bức tường, một cây cầu). Không rải hộp nhỏ làm "đổ nát", "nhà", "gạch". Bối cảnh để ảnh tham chiếu và chữ lo.
- Cảnh toàn cảnh đông chi tiết (đạo quân rải rác, hỗn chiến nhìn từ cao): KHÔNG dùng khung Blender; tách ra tạo riêng chỉ bằng ảnh + chữ.
- Khối nào đặt vào khung thì AI sẽ vẽ ra. Trước khi render tự hỏi từng loại khối: "nếu AI vẽ đúng hình này thì có lạc quẻ không?"

### 2. Chú ý không gian: lệnh là "hỗn loạn" thì mẫu không được thẳng hàng
- Chuyện đã xảy ra: 4 bản liên tiếp bị trả vì dàn hàng (bãi trống xếp lưới; thành phố ô bàn cờ; bộ binh xếp hàng; cặp đấu xếp làn).
- Luật: lưới, hàng, làn, khoảng cách đều, cùng hướng mặt = cấm, trừ khi kịch bản bảo "dàn quân". Vị trí và hướng mặt lấy ngẫu nhiên; bối cảnh cũng ngẫu nhiên (thành phố ô bàn cờ kéo mọi thứ thẳng hàng theo).
- Trước khi dựng, đọc lại tính từ chỉ không khí trong kịch bản (hoang tàn, suy yếu, ẩn náu, hỗn loạn) và kiểm khung đầu tiên với đúng từ đó.

### 3. Không vẽ "đường đi" hay vệt hiệu ứng vào khung Blender
- Chuyện đã xảy ra: thanh cam dài tôi dùng làm vệt sao băng và thanh vàng làm đạn phòng không bị AI đưa thẳng vào video thành những tia lửa kỳ lạ.
- Luật cũ "bản sạch không hiệu ứng" là tuyệt đối, kể cả khi người dùng muốn có sao băng/đạn: thứ đó tả bằng CHỮ + ảnh tham chiếu. Nếu cần báo vị trí vật đang rơi thì dùng một khối nhỏ cùng loại với vật đó, không kéo vệt.

### 4. Cảnh đánh nhau phải được BIÊN ĐẠO trong prompt (đối chiếu 8 prompt mẫu "Chiến đấu Mecha - Đặc Biệt")
Prompt Sao Băng tả mỗi pha bằng 2–3 câu tóm tắt ("bắn ba phát, phát ba xuyên ngực") trong 1,5 giây. Mẫu thì khác hẳn:

| Mẫu làm | Prompt hỏng của tôi |
|---|---|
| Một trận tay đôi kéo suốt 10 giây, 4–6 cảnh, cùng hai nhân vật | 14 cảnh trong 30 giây, 6 nhóm nhân vật khác nhau, mỗi pha 1,5 giây |
| Mỗi cảnh mở bằng thiết lập máy: độ cao + cỡ cảnh + chuyển động + bám theo ai ("低机位中全景", "极低机位高速跟踪，从侧后方跟随", "中近景，环绕感手持", "腰部到胸部高度动态跟拍") | Chỉ ghi "low shot", "orbit" |
| Hành động là chuỗi nhân–quả từng nhịp: ra đòn → né sát "chỉ vài centimet" → đòn trượt phá vào kết cấu bên cạnh (thép rách, tia lửa, nước bắn) → phản đòn → đỡ bằng cẳng tay → xô ra | Liệt kê kết quả, không có né, không có đòn trượt |
| Bối cảnh tham gia trận đánh: trượt qua vũng nước tung sóng, bị dồn lưng vào kết cấu, vũ khí cắm vào tường | Bối cảnh chỉ là phông |
| Có lật thế: bị dồn → chui vào trong tầm vũ khí địch → dí nòng vào khớp yếu → giằng sức chưa tới 1 giây → bắn ở khoảnh khắc cuối | Bên thắng thắng thẳng |
| Sức nặng nói rõ ở từng nhịp (quán tính, một chân đạp hãm, khớp chịu lực) | Một mục PHYSICS chung ở cuối |
| Quay chậm cực ngắn 0,3–0,5 s đúng lúc đòn sượt qua đầu rồi bật lại tốc độ thật; chèn cận cảnh cơ cấu vũ khí | Không có |
| Kết bằng trạng thái rõ + dòng Bridge để nối video sau (Extend) | Không có |
| Âm thanh: nêu tiếng chủ đạo và tiếng to nhất của cảnh | Danh sách tiếng |

- Luật từ nay: mỗi video 10 giây chỉ một trận đối đầu chính; mỗi cảnh viết đủ (a) thiết lập máy, (b) 3–6 nhịp nhân–quả có ít nhất một cú né sát và một lần đòn đánh vào bối cảnh, (c) một cú lật thế, (d) trạng thái kết. Cảnh rộng đông quân chỉ làm cảnh chuyển ngắn, không gánh hành động.
- Vẫn phải Read lại ≥ 2 prompt mẫu ngay lúc viết (lần Sao Băng tôi đã bỏ bước này).

### 5. Về tiền
- 2.400 credit mất cho một video hỏng vì gửi nguyên một khung chưa từng được thử ở quy mô nhỏ (30 s, 14 cảnh, 150 khối). Từ nay với cách dựng mới chưa kiểm chứng: thử đoạn ngắn nhất gói cho phép trước, và không đề nghị "làm thử lại" khi chưa nói rõ sẽ tốn bao nhiêu và vì sao lần này khác.

## 30/11/2026 — Cảnh đánh bị đơ vì prompt thưa nhịp (Mecha - Ký Sinh, MAGI-2)

Người dùng xem lại video giao tranh: cảnh dài hơn lượng hành động trong prompt nên mecha đứng đơ (ví dụ tơ quấn mà mecha chính chỉ đứng nhìn rồi mới bật plasma). So với 6 prompt mẫu trong `00 Video+Prompt\Chiến đấu Mecha` và `Chiến đấu Mecha - Đặc Biệt`:

- **Mật độ:** mẫu chia 10 giây thành 6–9 khối 1–1,5 giây, mỗi khối 2–4 nhịp. Mỗi cảnh 3–4,5 giây chỉ có một hành động thì AI lấp chỗ trống bằng đứng nhìn.
- **Nhân–quả liền nhau:** khối nào cũng kết bằng việc phóng sang nhịp sau ("immediately", "no pause", "before it can recover").
- **Cả hai bên luôn hành động:** bên bị tấn công phải giãy, đỡ, phản đòn; không có lúc nào một bên chỉ chịu trận.
- **Có sức cản:** đòn kết thúc phải vật lộn mới xong (đẩy từng bước, khựng lại, dồn sức), không phải chạm là xong.
- **Cấm thẳng:** "no posing, no hesitation, no extended staring, no idle".
- **Quay chậm:** chỉ 0,3–0,5 giây ở khoảnh khắc sượt hoặc trúng, rồi bật lại tốc độ thật.
- **Máy quay luôn động:** cầm tay, bám theo, vòng quanh, whip-pan, chèn cực cận; không cảnh đứng yên quan sát.
- **Đuôi cảnh:** kết ngay khi đòn cuối xong hoặc cắt giữa hành động; không để 2–3 giây đứng tạo dáng.
- **Đoạn kết prompt:** một mục "Combat direction" nêu ưu tiên và các cú bất ngờ.

## 07/12/2026 — Đơn Vị Thí Điểm (làm lại), clip 1A: hai nhân vật chạy hai hướng khác nhau (người dùng duyệt, đưa vào skill 07/12/2026)
- **Chuyện đã xảy ra:** khung Blender: gã bỏ chạy ở vỉa hè bên kia đường, chạy sang phải; Halden băng qua đường đuổi theo cùng hướng. Video MAGI-2: gã đứng ở quầy bên phải phía gần (đúng chỗ quầy trong ảnh phố b1), chạy ra mép phải; Halden chạy thẳng vào sâu trong phố. Phần hẻm (khung gần, hình nộm to) thì khớp.
- **Nguyên nhân phía prompt:** (1) "passing behind the car" bị hiểu là chạy ra sau xe = vào sâu trong khung; (2) không câu nào nói Halden chạy CÙNG HƯỚNG, theo đúng đường của gã; (3) shot 3, 4 không nhắc lại gã đứng ở vỉa hè BÊN KIA đường, nên AI lấy chỗ đứng từ ảnh b1 (cảnh rộng ra gần y nguyên góc ảnh b1).
- **Nguyên nhân phía khung Blender:** cảnh rộng để hình nộm quá nhỏ và xa (gã gần như không thấy); đường chạy của khối Halden đi xuyên qua nắp capô, trái với chữ.
- **Cách tránh:** đối chiếu cả từ chỉ chiều sâu (trước/sau/bên kia/xa/gần) với khung, không chỉ trái/phải; với cảnh đuổi, viết rõ "cùng hướng, theo sau vài bước, cùng chạy về mép phải khung"; nhắc lại chỗ đứng của nhân vật ở mỗi shot; cảnh rộng có người chạy thì đặt máy đủ gần để khối thấy rõ; không để khối đi xuyên vật.
- **Soát clip sau (1B) theo luật mới còn thấy:** khối Tank đi 6,5 m trong 1,2 giây (tốc độ chạy) rồi đứng im, trái với chữ "hai bước, không dừng"; khối Halden đi xuyên khối Tank. Đã sửa. Luật vào skill `blender-tham-chieu-seedance` (v2) và `lam-phim-ai` (v2).
- **Kết quả:** tách phần phố thành clip 11 giây, tạo lại thì nhân vật chạy đúng hướng.

## 09/12/2026 — Tổng kết PILOT UNIT (Đơn Vị Thí Điểm, làm lại; AZ8 + MAGI-2, 21 clip, 6:25) — người dùng duyệt 6 luật
1. **Cảnh nhìn qua mắt nhân vật, máy đứng yên, nhiều người ra vào → dựng Blender ngay từ đầu.**
   **Vì sao:** Claude khuyên "6B chưa cần Blender"; 6B ra lỗi, phải dựng Blender sau. Cảnh 7 có Blender thì đúng chỗ đặt máy.
2. **Cảnh liền chia nhiều clip → tạo lần lượt, khung cuối THẬT của clip trước làm ảnh tham chiếu cho clip sau.**
   **Vì sao:** 7A–7E viết và tạo một lượt, chung khung Blender mà mỗi clip AI đặt người một kiểu; phải che chỗ nối ở hậu kỳ.
3. **Luôn có phụ đề tiếng Anh và tiếng Nhật**, kể cả khi người dùng không nhắc: người xem chính nói tiếng Anh và tiếng Nhật. Mỗi câu thoại trong prompt có sẵn bản Nhật; bộ sinh xuất kèm file phụ đề nháp (SRT/ASS) theo mốc giây của prompt. ~~AI tạo video không vẽ phụ đề; phụ đề gắn ở hậu kỳ~~ → **sửa 11/12/2026: luôn yêu cầu AI vẽ phụ đề ngay trong prompt** (xem mục 11/12); file nháp giữ làm dự phòng.
   **Vì sao:** người dùng quên yêu cầu, tới khi phim xong mới làm phụ đề, phải dò mốc giây và dịch lại từ đầu.
4. **Thời lượng cho thoại** (cộng vào mốc giây đã chia theo hình): vài câu ngắn gọn thì không cộng; câu dài hơn mức ngắn gọn cộng 0,5 giây; câu thoại dài hơn nữa cộng 1 giây. Để nhân vật không phải nói vội cho kịp.
   **Vì sao:** Cảnh 4 nhồi câu 28 từ vào 6 giây; lần sửa đầu Claude cộng cả cho câu vài từ.
5. **Luôn tả hướng nhìn và hướng di chuyển của nhân vật bằng chữ trong prompt**, không giao hết cho video Blender.
   **Vì sao:** nhiều lần Blender một kiểu mà nhân vật hành động một kiểu (1A chạy lệch hướng, Cảnh 7 quay mặt sai).
6. **Khoảnh khắc giao chiến, hỗn loạn, đông người: gắn `@` đúng nhân vật ngay tại câu tả hành động đó**, không chỉ khai báo ở đầu prompt.
   **Vì sao:** nhiều cảnh có nhân vật bị nhân đôi (hai Tank, lính trùng mặt) vì không thiết lập `@` đủ trong lúc rối.

**Người dùng KHÔNG duyệt (đừng áp):**
- Cấm tiếng lóng, cấm tả cười nhạo để tránh bị AZ8 báo vi phạm: nhiều lần bị báo nhưng tạo lại thì qua, lỗi do AI (điểm yếu MAGI-2) chứ không phải prompt; sắp đổi công cụ, không cần cứng.
- Hiệu ứng nhiễu, nhòe để che chỗ nối: chỉ hợp phim này vì nhân vật chính là robot hư hại; phim khác không dùng.

## 10/12/2026 — Tia Sáng Bạch Kim (Pollo Happy Wan, 3 clip độc lập) — người dùng duyệt "rút kinh nghiệm và lưu skill"
1. **Khóa hướng trong khung + bảng hướng từng cảnh.** Prompt có khối SCREEN DIRECTION LOCK (bên nào luôn ở trái/phải khung, mặt hướng về đâu, máy không vòng sang phía kia). Trước khi giao, Claude điền **bảng hướng từng cảnh** (ai ở đâu, đi từ mép nào sang mép nào) vào bản Việt. Hai bên lao vào nhau: **máy đứng ngang hông, vuông góc**, ghi mép xuất phát và hướng chạy của từng bên; không viết "camera between them". Đám đông chạy trốn: "chạy XA khỏi mối nguy, quay lưng lại nó", nhắc ở mọi cảnh đám đông.
   **Vì sao:** clip 1 đám đông chạy về phía kaiju; người dùng đã nhắc, bài học đã ghi, vậy mà clip 3 hai bên khổng lồ vẫn chạy song song về phía máy vì prompt viết "low camera between them". Bài học ghi xong phải áp ngay ở prompt kế tiếp.
2. **Đổi địa điểm thì cắt cảnh.** Không để hai địa điểm (giữa phố / góc phố có cảnh sát) trong một shot.
   **Vì sao:** clip 1 dồn "Jin bế cô bé + chạy tới chỗ robot" vào một shot 6 s, AI đặt robot ngay cạnh cô bé.
3. **Nhân vật khổng lồ → khối SIZE LOCK:** một con số (60 m), một mốc trong cảnh (đầu ngang mái nhà 15 tầng), so sánh giữa các nhân vật (mắt ngang nhau), vật nhỏ (xe cỡ bàn tay), "không đổi qua mọi cảnh".
   **Vì sao:** clip 3 chỉ ghi "as tall as the buildings", kích thước anh hùng và kaiju đổi liên tục.
4. **Hậu cảnh lúc có thoại vẫn phải có việc theo mốc giây.**
   **Vì sao:** cảnh bộ đàm nhìn từ trong xe 9,5 s, prompt chỉ ghi hai bên "đối mặt nhau" → đứng nhìn nhau ngớ ngẩn, trong khi lẽ ra đã đánh.
5. **Thoại tiếng Nhật:** tính theo khoảng 5 chữ Nhật mỗi giây, cộng 1–1,5 s đệm (vẫn áp luật 0 / +0,5 / +1 của 09/12); viết "spoken slowly and clearly, with a short pause between sentences".
   **Vì sao:** clip 1 câu robot (~45 chữ) và câu trạm (~55 chữ) bị nói dồn dù đã cộng giây theo cách đếm từ tiếng Anh. Clip 3 cho câu tổng bộ 6 s thì vừa.
6. **Biến đổi kích thước (hóa khổng lồ, lớn dần) chia nấc theo giây, có vật so sánh** ("mới thấy mũ nhô trên mái nhà → vai → ngực → hết cỡ"); shot đó chỉ có nhân vật đang biến đổi, phản ứng của người khác để shot riêng.
   **Vì sao:** clip 3 viết "slowly grows… in the distance" chung shot với kaiju ở tiền cảnh: anh hùng hiện ra to sẵn, đứng sát kaiju.
7. **Giữ thiết kế và nơi chốn suốt clip dài:** ở các cảnh sau nhắc "same design as @x"; tả màu đúng như ảnh, không nhấn một màu nhiều lần; neo nơi chốn bằng `in the place of @bN` ngay ở cảnh cuối; tránh chữ gợi cảnh khác (nước bắn → bến cảng).
   **Vì sao:** clip 3 kaiju từ nâu đen thành xanh đen sau khi prompt nhắc "blue veins pulsing" nhiều lần; cảnh cuối tự chạy ra bến cảng.
8. **Nét mặt và robot:** khối FACE RULE (mặt người hiện rõ cảm xúc, ghi cụ thể ở từng cảnh, chỉ đổi khi có tác nhân) và ROBOT RULE (mặt nạ cứng, không miệng, không hàm cử động kể cả khi nói; tiếng ra từ loa; khe mắt sáng hơn khi nói). Nhân vật đội mũ kín thì tả bằng tư thế.
   **Vì sao:** người dùng dặn; AI hay để hàm robot cử động khi nói. Thử trên Happy Wan: robot không cử động hàm, nét mặt rõ.
9. **Giao chiến khổng lồ "có sức nặng"** (học từ video mẫu Pacific Rim Demo của Happy Wan): chuyển động chậm có quán tính; nước, bụi, mảnh vỡ văng trễ một nhịp; máy ở xa ống tele, nhìn qua vật tiền cảnh; rung kiểu tài liệu khi va; cận chỗ tiếp xúc; vật lộn, ghì, quật thay cho đá xoay nhanh.
   **Vì sao:** người dùng muốn phong cách đó cho clip 3; bản tạo thử có sức nặng rõ.
10. **Phụ đề AI vẽ thẳng lên video** (người dùng thử 10/12): câu dài sai nhiều chữ (お援い, シャルター, "Sedivate", mất đoạn giữa), câu ngắn ra đúng. Chữ đã vẽ không xóa được. → ~~Mặc định vẫn gắn ở hậu kỳ~~ → **sửa 11/12/2026** (mục 11/12): vẫn cho AI vẽ, chia câu dài thành nhiều tấm ngắn, giữ file .srt dự phòng.

## 11/12/2026 — Phụ đề luôn yêu cầu AI vẽ ngay trong prompt (người dùng dặn nhiều lần, nhắc gắt ở phim KANA LAB)
- **Luật:** mọi prompt có thoại đều có khối SUBTITLE RULE: AI vẽ phụ đề song ngữ, dòng Nhật trên, dòng Anh dưới, giữa đáy khung, chữ trắng viền đen; dưới mỗi câu thoại ghi đúng chữ phụ đề (`SUBTITLE: 日本語 / English`). Không đợi người dùng nhắc, không đề xuất "gắn ở hậu kỳ" làm mặc định.
- **Giảm sai chữ:** câu dài tách thành nhiều tấm phụ đề ngắn (mỗi câu một tấm), vì AI vẽ câu ngắn đúng hơn (bài học 10 của 10/12).
- **Dự phòng:** bộ sinh vẫn xuất file .srt theo mốc giây prompt.
- **Vì sao:** Claude theo luật cũ (09/12: "AI không vẽ phụ đề, gắn hậu kỳ"), viết prompt KANA LAB không có phụ đề; người dùng: "Đã dặn bao nhiêu lần là phải yêu cầu AI tạo phụ đề ngay trong prompt rồi hả".
