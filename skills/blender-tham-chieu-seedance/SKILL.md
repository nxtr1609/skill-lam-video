---
name: blender-tham-chieu-seedance
description: Dựng video tham chiếu (animatic) bằng Blender rồi đưa sang Seedance (Pollo) để chốt vị trí, số lượng, hướng mặt và đường máy của phim AI — hình nộm khối có DẤU HƯỚNG (tam giác xanh lá trước, ô vuông đỏ sau), hai bản render (bản duyệt cho người dùng, bản sạch gửi Seedance), câu dặn chuẩn trong prompt, bảng kiểm trước khi gửi. Dùng khi người dùng muốn "dựng Blender trước", "làm video tham chiếu", "animatic", "khung xương", "dùng video Blender cho Seedance/Pollo", hoặc khi viết prompt Seedance có kèm video Blender. Đi cùng skill prompt-chien-dau-cat-canh / prompt-chien-dau-mot-mach (phần chữ của prompt vẫn theo hai skill đó).
---

# Video tham chiếu Blender → Seedance

> **Bản đóng gói (bộ skill-lam-video).** Skill này chép nguyên văn từ máy của tác giả. Đường dẫn kiểu `D:\Dự Án Claude\…`, `Xưởng Phim\…`, `Làm Video cùng Claude\…`, `C:\Users\PC\…` và tên công cụ của Claude Code là của máy gốc. Đọc `../tai-lieu-chung/DOC_TRUOC.md` để biết chúng nằm đâu trong bộ này, nơi lưu sản phẩm ở máy mới và công cụ thay thế.

Tổng kết từ 3 phim: Mecha - Đổ Bộ, Mecha - Truy Kích, Mecha - Góc Nhìn Lính (22–25/11/2026). Chi tiết từng lỗi ở `Xưởng Phim\Kinh Nghiệm\BAI_HOC.md`.

## Điều cốt lõi: Seedance chép MỌI THỨ nhìn thấy trong video
Video tham chiếu cụ thể hơn chữ. Đã thấy Seedance chép:
- **Động tác cứng của hình nộm:** tay thẳng, chân thẳng, trượt thay vì bước (Truy Kích V1).
- **Hình dạng hiệu ứng:** quả cầu Blender thành vụ nổ dạng quả cầu cam phồng xẹp, thanh hộp thành tia laser (Góc Nhìn Lính V1).
- **Ánh sáng, màu trời:** nền Blender xám sáng nên video ra ban ngày, dù prompt khóa "đêm" (Góc Nhìn Lính V1, V2).
- **Số lượng:** animatic có 4 hình nộm thì ra 4 lính, dù prompt ghi "cả đại đội" (Đổ Bộ).

Còn video Blender làm TỐT: đường máy, góc nhìn, vị trí vật cản, chỗ đứng, thứ tự các nhịp.
Video Blender KHÔNG ép được hướng mặt nếu không có dấu hướng và prompt không giải thích dấu: M1 bị ngã sấp thay vì ngã ngửa (Góc Nhìn Lính V2).
→ **Video chỉ chứa thứ muốn Seedance chép. Mọi thứ khác tả bằng chữ.**

## Video mẫu ghép đôi (khung Blender + video thật) người dùng đưa, 26/11/2026
Nằm ở `C:\Users\PC\Downloads\000WORK\`. Xem lại khi cần học cách dựng khung. Chưa có prompt của các video này.
| File | Mô hình | Khung Blender dùng gì | Học được |
|---|---|---|---|
| `Video wwork\-sVUZm6KfitNQesH.mp4` (thời trang) | chưa rõ | Khối hộp không tay chân, mặt vẽ | 9 cảnh trong 10 giây, mỗi cảnh một dáng; dáng đến từ chữ |
| `81wS1HMjgDXe16gf.mp4` (nhảy) | chưa rõ | Thân người có khớp, chuyển động thật | Dáng được chép gần từng khung |
| `(001) Dự án phim\BLRsjHFj_IPhK71H.mp4` (nắp xe) | Higgsfield MAGI-2 | Nhà khối màu, tài xế thân xanh + đầu cầu hồng có chấm xanh lá đánh dấu mặt | Một mạch, đường máy xuyên kính khớp gần tuyệt đối |
| `(001) Dự án phim\sssx.io_1795653410270.mp4` (11 cảnh) | Higgsfield MAGI-2 | Mỗi vật một màu rực, nổ là chùm cầu, có nhãn chữ trên vật | Màu rực không lây sang video; chùm cầu ra khói cuộn hình chùm |
| `(001) Dự án phim\sssx.io_1795653443487.mp4` (ba xe) | Higgsfield MAGI-2 | Xe khối đỏ/xanh/vàng, tài xế khối có mặt vẽ và một khối tay tới vô lăng | Một mạch chui gầm xe; màu xe giữ sang video thật |
| `(001) Dự án phim\sssx.io_1795653493451.mp4` (đâm xe, hoa hồng) | Seedance 2.5 | Xe low-poly, thân người có hoạt ảnh, đạo cụ và hạt kính vỡ dựng giống thật | Dáng, đạo cụ, mảnh vỡ khớp gần từng khung |

Rút ra:
- **Mỗi vật một màu riêng** trong khung Blender, không để toàn xám. Màu có nghĩa (xe đỏ, phe trắng, phe đen) thì tô đúng màu thật, vì có thể giữ sang video. Đề xuất cho phim mecha: tô phe ta trắng, phe địch đen ngay trong Blender để chống lẫn phe (chưa thử).
- **Hiệu ứng dựng giống thật thì ra đẹp** (hạt kính vỡ, cánh hoa), dựng bằng khối thô thì hỏng. Luật "bản sạch không hiệu ứng" vẫn giữ cho khung dựng nhanh; chỉ đưa hiệu ứng vào khi dựng được giống thật.
- **Ánh sáng:** cả bốn khung mẫu nền sáng mà video ra tối hoặc đêm, trái với Góc Nhìn Lính. Chưa rõ vì sao (có thể họ gửi kèm ảnh khung đầu). Vẫn giữ luật nền tối cho cảnh đêm.
- **Đường máy táo bạo** (xuyên kính, chui gầm xe, một mạch qua nhiều xe) là việc khung Blender làm tốt nhất.
- Ba trong bốn video chạy MAGI-2, không phải Seedance: áp sang Seedance thì thử trước.

## Khi nào nên dùng video Blender
- **Bố cục phức tạp, khó tả bằng chữ** (nhiều nhân vật, đường máy đặc biệt, góc nhìn người thứ nhất): nên dùng.
- **Bố cục đơn giản:** chỉ ảnh + prompt là đủ, rẻ hơn. Ở phim Đổ Bộ, người dùng thấy bản chỉ ảnh tốt hơn.
- **Giá:** gửi kèm video đắt hơn khoảng 15–20%. Ví dụ 14 s: 135 so với 117; 28 s: 278 so với 235. Luôn báo cả hai giá.
- Dù không gửi Seedance, animatic vẫn có ích để người dùng **duyệt vị trí, nhịp, góc máy** trước khi viết prompt.

## Quy trình
1. Kịch bản bằng lời đã được duyệt (theo skill prompt).
2. **Dựng** từ thư viện mẫu trong `mau/`:
   - `dung_ngoi_thu_ba.py`: dùng cho máy quay bên ngoài. Hình nộm trong file còn có khớp: bỏ tay chân trước khi dùng (xem Luật cứng).
   - `dung_ngoi_thu_nhat.py`: hình nộm khối, máy quay là mắt nhân vật, súng và tay gắn vào máy.
   - Chép vào `Các Phim\<phim>\blender\`, viết `canh_<phần>.py`.
   - Chạy: `blender.exe -b -P dung.py -- <thư mục ra> <PHẦN> --render [--sach] [--dem]`.
3. **Render bản duyệt** cho người dùng: có hiệu ứng đánh dấu chỗ nổ, nhãn từng nhịp (ASS), HUD thử. Gửi duyệt.
4. Người dùng duyệt xong → **render bản sạch** (`--sach`, cộng `--dem` nếu cảnh đêm) để gửi Seedance.
5. **Bảng kiểm trước khi gửi** (bên dưới). Gửi người dùng ảnh ghép khung của **đúng file sẽ gửi**.
6. Viết prompt theo skill prompt, chèn **khối dặn chuẩn** (bên dưới) nguyên văn.
7. Báo giá có video và không video, chờ người dùng gật rồi mới tạo.
8. Tự kiểm video Pollo: 40 khung + khung lớn. Soi riêng hướng mặt, hiệu ứng và ánh sáng, xem có cái nào bị chép từ animatic không.

## Luật cứng khi dựng
- **HÌNH NỘM KHÔNG TAY, KHÔNG CHÂN** (người dùng chốt 26/11/2026): mỗi nhân vật chỉ là một khối thân (có thể thêm khối đầu), mang dấu hướng. Hễ hình nộm có tay chân thì Seedance chép dáng tay chân đó.
  - Bằng chứng: Truy Kích giây 4, mecha đen lướt vào thân thẳng, kiếm xoay xuống như cần gạt; giây 10, mecha trắng bay với tay cầm súng duỗi ngoặt ra sau. Cả hai giống hệt hình nộm có khớp dựng sơ sài.
  - Video mẫu thành công của người dùng (thời trang, 9 cảnh trong 10 giây) dùng khối hộp không tay chân: dáng ra tự nhiên vì dáng đến từ chữ.
  - **Ngoại lệ, chỉ ở cảnh đơn giản:** có thể thêm một khối tay hoặc một thanh để biểu hiện súng hay hướng chĩa. **Cảnh hành động thì không thêm.**
  - **Báo tư thế bằng độ cao của khối, không bằng khớp:** cảnh tả cúi người thì cho khối chìm một phần xuống dưới nền (khối thấp đi). Chỉ chìm thẳng, **không nghiêng khối** (người dùng xác nhận 26/11: cúi có nhiều tư thế, nghiêng còn có nghiêng trước, nghiêng sau; chuyện nghiêng để tính sau). Bay hoặc nhảy thì nâng khối lên khỏi nền theo cùng cách. Động tác thật vẫn tả bằng chữ.
  - Thư viện `mau/dung_ngoi_thu_ba.py` còn dựng hình nộm có khớp hông, gối, vai, khuỷu: **phải bỏ tay chân trước khi dùng**.
- **DẤU HƯỚNG trên mọi hình nộm:** **tam giác XANH LÁ ở ngực = mặt trước**, **ô vuông ĐỎ ở lưng = mặt sau**.
  - Không thay bằng mặt vẽ (mắt, miệng). Cách đó đã làm M1 ngã sai hướng.
  - Muốn đổi kiểu dấu thì hỏi người dùng trước.
- **Bản sạch KHÔNG có hiệu ứng:** không cầu lửa, không thanh đạn, không khối mảnh vỡ, không khói, không lửa đầu nòng, không phản lực. Thư viện mẫu tắt các hàm `boom / tracer / burst / flick / jet_on / splash` khi có `--sach`. Hiệu ứng tự viết trong `canh_*.py` thì phải bọc `if not SACH`.
- **Ánh sáng và màu nền giống cảnh thật:**
  - Đêm thì nền trời tối (`--dem`), không dùng nền xám sáng.
  - Không để nền trắng trơn nếu cảnh thật không trắng.
- **Đủ số lượng, đúng tỉ lệ:** muốn 100 lính thì dựng khoảng 100. Mecha cao khoảng 14 m, người khoảng 1,8 m.
- **Hành động quan trọng phải đủ thời lượng** (khuỵu gối, ngã): ≥ 1,5–2 giây, và cũng phải tả kỹ trong chữ.
- **Video và chữ nói khác nhau về vị trí thì Seedance theo video** (soi lại Góc Nhìn Lính, 26/11/2026): prompt ghi pháo nổ lệch PHẢI, khung Blender đặt khối nổ ở mép TRÁI, video ra bên trái. Trước khi gửi, lập bảng mọi mốc trái/phải/trước/sau trong prompt và đối chiếu từng mốc với khung Blender.
- **Hành động mà khung Blender không thể hiện thì dễ mất**, nếu prompt chỉ tả nó bằng một hai câu giữa một khối nhiều việc. Đã mất ở Góc Nhìn Lính: cú ngã của người lính bên trái, bàn chân M1 giẫm xuống, mecha trắng lướt phản lực. Cách làm: cho hành động đó một khối thời gian riêng trong prompt, và trong Blender cho khối nhân vật ở đúng chỗ, đúng lúc (khối bàn chân đặt xuống cạnh máy, khối lính chìm xuống nền khi ngã).
- **Cảnh nối tiếp video trước:** dựng bắt đầu đúng chỗ video trước kết thúc. Nhưng khi tạo thì dùng **khung cuối THẬT** của video Pollo trước làm ảnh tham chiếu.
- **Lưu ảnh JPG bằng ffmpeg** phải có `-pix_fmt yuvj420p -strict unofficial`, rồi `ls` kiểm file có thật. Đã từng mất file khung cuối mà không báo lỗi.

## Khối dặn chuẩn trong prompt (chép NGUYÊN VĂN, không thêm bớt)
Lời người dùng: *"video Blender chỉ để Seedance biết vị trí đặt camera và vị trí vật thể; hành động và hiệu ứng lấy từ prompt."* **Không được tự nới rộng.** Lỗi đã gặp: tự thêm "vị trí các vụ nổ" làm Seedance chép quả cầu nổ.

Tiếng Trung:
```
【参考视频用法 —— [@khung_xuong]】
[@khung_xuong] 只用于参考：摄像机的位置和角度，以及各个物体的位置。
视频中的人偶上，【绿色三角形】标在胸前，表示正面；【红色方块】标在背后，表示背面。它们只是方向标记，绝对不要画出来。
不要模仿人偶的姿态和僵硬的动作，不要使用视频中的任何爆炸、子弹、碎片、烟雾、火光，也不要使用视频的光线和天空颜色。
所有动作、效果、光线和天气，全部只按【本文字】的描述来生成。
不要渲染灰色方块或平整的灰色地面。
```
Tiếng Anh:
```
REFERENCE VIDEO USAGE — [@khung_xuong]
[@khung_xuong] is used ONLY for: camera position and angle, and the position of each object.
On the mannequins, the GREEN TRIANGLE on the chest marks the FRONT and the RED SQUARE on the back marks the BACK. They are direction markers only. Never render them.
Do not copy the mannequins' poses or stiff motion. Do not use any explosion, bullet, debris, smoke, fire, lighting or sky colour from the video.
All action, effects, lighting and weather come ONLY from this text.
Never render grey blocks or flat grey ground.
```
Ngoài khối này, prompt phải:
- **Tả hình dạng hiệu ứng:** nổ thì chớp sáng rồi khói đen cuộn, đất phụt thành cột, sóng nổ, "không quả cầu cam"; đạn thì từng chấm sáng, "không tia laser liền".
- **Ghi hướng mặt quan trọng bằng chữ:** ví dụ "M1 luôn quay lưng về phía người lính, ngã NGỬA, không bao giờ thấy mặt nó".
- **Khóa ánh sáng:** "trời đen, ánh sáng chỉ từ lửa, đạn, HUD; không lấy nền trắng và ánh sáng từ ảnh tham chiếu".

## Bảng kiểm trước khi gửi (gửi người dùng xem cùng ảnh ghép)
- [ ] Mở ảnh ghép khung của ĐÚNG file sẽ gửi (không phải bản duyệt).
- [ ] Không còn hiệu ứng nào: cầu, thanh, khối bay, khói, lửa.
- [ ] Hình nộm không tay, không chân (trừ khối biểu hiện súng ở cảnh đơn giản). Cúi, bay, nhảy báo bằng độ cao của khối.
- [ ] Mọi hình nộm có tam giác xanh lá ở trước, ô vuông đỏ ở sau. Prompt có câu giải thích dấu.
- [ ] Màu trời và độ sáng khớp cảnh thật (đêm thì tối).
- [ ] Số lượng và tỉ lệ đúng kịch bản.
- [ ] Mọi mốc trái/phải **và chiều sâu** (trước/sau, gần/xa, bên kia, qua lưng ai, qua vai nào) trong prompt khớp với khung Blender, đối chiếu **từng cảnh, tính từ chỗ máy quay** (có bảng).
- [ ] Cảnh đuổi, cảnh nhiều người cùng di chuyển: chữ nói rõ ai đi hướng nào **so với khung** ("về mép phải khung") và ai theo đường ai ("cùng hướng, theo sau vài bước").
- [ ] Chỗ đứng của từng nhân vật được nhắc lại ở mọi cảnh có họ, nhất là cảnh góc ngược (trái/phải đảo); có mốc neo (bên kia đường, xe ở giữa hai người, thùng rác bên trái khung).
- [ ] Khối không đi xuyên vật, không xuyên nhau; tốc độ khối đúng tốc độ thật và khớp chữ (chữ "đi bộ" thì khung không được nhanh như chạy; chữ "không dừng" thì khung không được đứng).
- [ ] Cảnh rộng có người di chuyển: hình nộm đủ to để thấy hướng (đặt máy gần hơn, lia theo).
- [ ] Mỗi hành động quan trọng có khối thời gian riêng trong prompt và có mặt trong khung Blender.
- [ ] Hướng nhìn, hướng đi của từng nhân vật có bằng chữ; cảnh liền nhiều clip đã ghi clip nào chờ khung cuối của clip nào.
- [ ] Khối dặn chuẩn đã chép nguyên văn, không có cụm từ nào bị thêm.
- [ ] Hiệu ứng, hướng mặt, ánh sáng, thời tiết đều đã có trong chữ.
- [ ] Đã báo giá có video và không video.

## Thư viện mẫu (`mau/`)
- `dung_ngoi_thu_ba.py` (từ Mecha - Truy Kích):
  - hình nộm có khớp hông, gối, vai, khuỷu, kèm dấu hướng;
  - các hàm `add_gun / add_blade / add_wings / add_plates`;
  - máy quay chia shot, nhãn ASS.
- `dung_ngoi_thu_nhat.py` (từ Mecha - Góc Nhìn Lính):
  - hình nộm khối, `soldier()`, `mech()` có tay rời để làm cảnh mất tay;
  - mắt người lính có nhún khi chạy và rung khi nổ (`run_eye`);
  - súng và tay gắn vào máy quay.
- Cả hai có `--sach` (tắt hiệu ứng) và `--dem` (nền tối). Phần cảnh viết trong `canh_<PHẦN>.py`, được `exec` cùng thư viện.
- `dung_ngoi_thu_nhat.py` đã render thử với `--sach --dem` (25/11): đúng. `dung_ngoi_thu_ba.py` chưa render thử, nên lần đầu dùng thì render vài khung kiểm trước.


## Bổ sung 27/11/2026 — sau phim "Sao Băng" hỏng (đọc trước khi dựng bất kỳ khung nào)

1. **Bối cảnh trong khung = mặt đất + vài mốc lớn thật cần.** Cấm rải hộp nhỏ làm nhà đổ, gạch, lều. AI vẽ nguyên các hộp đó ra video (phim Sao Băng: bãi khối bê tông vuông giữa thành phố tháp cao). Bối cảnh giao cho ảnh tham chiếu và chữ.
2. **Cảnh rộng đông chi tiết thì không dùng khung Blender** (toàn cảnh đạo quân, hỗn chiến nhìn từ trên cao). Khối nhỏ xíu trong khung = hình nộm tí hon đứng yên trong video. Tách cảnh đó ra tạo riêng bằng ảnh + chữ.
3. **Cấm lưới, hàng, làn, khoảng cách đều, cùng hướng mặt**, trừ khi kịch bản bảo dàn quân. Kể cả bối cảnh: thành phố ô bàn cờ kéo mọi thứ thẳng hàng theo. Kiểm khung đầu tiên với đúng tính từ không khí của kịch bản (hỗn loạn, hoang tàn, ẩn náu).
4. **Cấm vệt, thanh, đường đi của hiệu ứng** (vệt sao băng, tia đạn, đường bay mảnh vỡ) dù người dùng muốn có hiệu ứng đó trong phim: AI vẽ chúng thành tia lửa lạ. Tả bằng chữ.
5. **Cấm mọi chuyển động thừa của khối:** không nhún khi chạy, không lắc tại chỗ, không chạy vòng. Khối chỉ lướt thẳng; AI chép cả cái nhún.
6. **Tự hỏi trước khi render:** "nếu AI vẽ đúng y hình và chuyển động này thì có lạc quẻ không?" Nếu có, bỏ khối đó.
7. **Khung mới chưa kiểm chứng thì thử đoạn ngắn nhất trước**, không gửi cả 30 giây.

Chi tiết và bảng so với prompt mẫu: `Xưởng Phim\Kinh Nghiệm\BAI_HOC.md`, mục 27/11/2026.


## Bổ sung 07/12/2026 — hai nhân vật chạy hai hướng (Đơn Vị Thí Điểm, AZ8 + MAGI-2; người dùng bảo ghi vào skill)

**Chuyện đã xảy ra:** khung Blender cho gã tội phạm chạy sang phải dọc vỉa hè bên kia đường, cảnh sát đuổi theo cùng hướng. Video ra: gã đứng ở quầy phía gần bên phải (đúng chỗ cái quầy trong ảnh nơi chốn) và chạy ra mép phải; cảnh sát chạy thẳng vào sâu trong phố. Phần trong hẻm (máy gần, hình nộm to) thì khớp.

**Nguyên nhân:**
1. Chữ chỉ chiều sâu mơ hồ: "passing behind the car" bị hiểu là chạy ra sau xe, tức vào sâu trong khung. Lúc kiểm chỉ đối chiếu trái/phải, bỏ sót chiều sâu.
2. Không câu nào nói hai người chạy **cùng hướng**, người sau theo đường người trước.
3. Chỗ đứng của nhân vật chỉ nói một lần ở đầu prompt, nên AI lấy chỗ đứng theo bố cục ảnh nơi chốn (cảnh rộng ra gần y nguyên góc của ảnh).
4. Khung: cảnh rộng để hình nộm quá nhỏ, quá xa; đường chạy của một khối đi xuyên qua nắp xe, trái với chữ.
5. Soát clip sau còn thấy: khối Tank đi 6,5 m trong 1,2 giây (tốc độ chạy) rồi đứng im, trong khi chữ ghi "hai bước nặng nề, không dừng bước"; khối một người đi xuyên qua khối người kia lúc lướt ngang qua.

**Cách làm từ nay** (đã có trong Bảng kiểm):
- Mỗi cảnh, lập bảng: vị trí máy → nhân vật nào ở trái/phải/gần/xa khung, đi về hướng nào, qua vai nào. So từng chữ trong prompt với bảng đó.
- Viết hướng di chuyển theo khung hình ("chạy về mép phải khung", "đi về phía máy quay", "ra khỏi mép trái khung") và theo nhau ("cùng hướng, theo đúng đường gã chạy"). Câu cấm ngắn chỉ khi AI đã làm sai ("không bao giờ chạy thẳng vào sâu trong phố").
- Nhắc lại chỗ đứng ở mọi cảnh, bằng mốc có trong cảnh. Ở góc ngược, ghi luôn vật mốc nằm bên nào của khung.
- Trong khung: máy đủ gần để thấy hướng; khối đi vòng quanh vật, giữ khoảng cách với khối khác; tính tốc độ bằng mét/giây trước khi đặt khóa hình (đi 1,5–3 m/s, chạy 5–7 m/s).
- Một phần của clip hỏng mà phần còn lại tốt: tách phần hỏng thành clip ngắn riêng để tạo lại, ghép với phần tốt ở hậu kỳ (rẻ hơn tạo lại cả clip). Lần này: đoạn phố 11 giây tạo lại thì nhân vật chạy đúng hướng.


## Bổ sung 09/12/2026 — sau phim PILOT UNIT (người dùng duyệt)
- **Cảnh nhìn qua mắt nhân vật, máy đứng yên, nhiều người ra vào: dựng Blender ngay từ đầu.** Claude từng khuyên "chưa cần Blender" cho cảnh 6B, video ra lỗi, phải dựng sau. Cảnh 7 có Blender thì đúng chỗ đặt máy (thấp, sát tường, nghiêng).
- **Chung một khung Blender KHÔNG giữ được vị trí nhân vật giữa các clip** của một cảnh liền (7A–7E: mỗi clip AI đặt người một kiểu). Vẫn phải tạo lần lượt và thêm khung cuối thật của clip trước làm ảnh tham chiếu cho clip sau.
- **Hướng nhìn và hướng di chuyển luôn tả bằng chữ**, kể cả khi khung Blender đã thể hiện: nhiều lần khung một kiểu mà nhân vật làm một kiểu.
- **Chụp thử mỗi nhãn một khung trước khi render cả đoạn:** thấy sớm chỗ nhân vật gần máy che hết người phía sau.
