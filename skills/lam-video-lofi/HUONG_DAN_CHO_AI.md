# Hướng dẫn cho AI: biến một ảnh pixel bất kỳ thành video lofi (cách A)

> Dành cho trợ lý AI có quyền chạy lệnh và đọc ảnh (ví dụ Claude Code). Người dùng chỉ cần đưa một ảnh và nói cảm giác muốn có. Bạn (AI) tự nhìn ảnh, tự chọn hiệu ứng, tự dựng, quay, làm nhạc và ghép video.
> Rút từ ba video đã làm thật: quán ăn bên sông, sân thượng có cá phát sáng, ga tàu trong rừng mưa.

**Ý tưởng:** ảnh nền giữ nguyên. Code phủ chuyển động lên trên (mưa, hoa rơi, quầng đèn), và **cắt ảnh thành dải mỏng rồi xê dịch nhẹ** để vật trong ảnh trông như đang động (nước gợn, cá uốn mình, cỏ lay). Mọi chuyển động lặp tròn sau T giây (mặc định 20), nên quay một vòng rồi nối đuôi là ra video dài bao nhiêu cũng được.

Bộ code mẫu ở thư mục `mau/`. **Không sửa `canh.js`.** Mọi thứ riêng của từng ảnh nằm trong `cau_hinh.js`.

---

## 0. Kiểm tra công cụ
- `node -v` (Node.js 18 trở lên), `ffmpeg -version`.
- Một trình duyệt bạn điều khiển được để mở trang và chạy JavaScript. Nếu không có, người dùng tự mở trang rồi bấm nút **"Quay một vòng"**.
- Nhạc: công cụ **Audio Studio MCP** (`generate_audio`, `process_audio`), xem mục 5. Nếu không có, xin người dùng một file nhạc không lời.

## 1. Chuẩn bị
1. Tạo thư mục `<Tên video>/`, chép mọi file trong `mau/` vào đó, `git init`.
2. Đổi ảnh người dùng gửi sang png: `ffmpeg -i anh.webp phong.png`. Ảnh nên nằm ngang, khoảng 2:1. Video ra 21:9 (2560×1080) hoặc 16:9 (1920×1080).
3. Chạy `bash luoi.sh phong.png` để có `luoi.png` (lưới 100 điểm ảnh) và `luoi_duoi.png` (nửa dưới, lưới 50).

## 2. Nhìn ảnh và lập danh sách
Mở `luoi.png` và `luoi_duoi.png`, đọc toạ độ theo lưới. Đi lần lượt qua bảng dưới đây: **thấy gì trong ảnh thì bật mục đó trong `cau_hinh.js`**.

| Thấy trong ảnh | Mục cấu hình | Ghi chú |
|---|---|---|
| Mặt nước: sông, hồ, vũng, sàn ướt có bóng phản chiếu | `nuoc` (hộp x0,y0,x1,y1) | Lấy mép trên ngay dưới bờ. `bien` 2–3 |
| Người, xe, cọc, cột đèn **đứng trong vùng nước**, hoặc đồ vật không được méo | `chua` ([x, y, rộng, cao]) | Bắt buộc, nếu không người sẽ bị gợn sóng |
| Vật nằm ngang cần "sống": cá bay, cá dưới nước, cờ, dải giấy, rắn, rồng | `uonCot` | Nền sau tối và mịn thì `bien` 3–4; sau có nhà cửa thì để 2 |
| Cây cỏ tiền cảnh: dương xỉ, bụi cỏ, lau sậy, rèm cửa | `layHang` | Hộp bao từ ngọn xuống gốc; gốc nằm ở mép dưới hộp |
| Cửa sổ sáng, đèn lồng, đèn đường (vàng cam) | `den` | Máy tự tìm. `sang` 0,12–0,2. `nhapNhay: true` nếu có đèn lồng hay nến |
| Vật tự phát sáng màu lạ: cá xanh, quả cầu, pha lê | `toaSang` (hộp, `manh` 0,1–0,2) | Quá 0,3 là cháy mất chi tiết |
| Biển neon, chữ phát sáng | `neon` (khoanh từng biển) | Vài biển `chop: true` cho chập chờn |
| Đèn tín hiệu, đèn báo trên nóc nhà | `denChop` (tâm x,y, bán kính r, chuKy) | Lúc tắt, máy phủ chấm tối đè lên đèn |
| Cây có hoa (anh đào…), cây lá vàng | `hoa` (các tán, `gio`, `dat`, `mau`) | Lá thu thì đổi `mau` sang cam, nâu |
| Trời mưa, mặt đất ướt, có vệt mưa trong ảnh | `mua` + `gonMua` | Mưa phùn `manh` 0,7; mưa rõ thì 1 |
| Rừng, núi, sáng sớm, không khí mờ | `suong` | `manh` 0,08–0,12, `y` = nơi sương bắt đầu |
| Trời đêm quang | `sao` (vùng trời, tránh vật thể) | |
| Không khí kỳ ảo | `bui` (vùng quanh vật) | Chấm sáng bay lên |

Ghi nhanh ra giấy: **cảnh gì, giờ nào, thời tiết, cảm giác** (buồn, ấm, kỳ ảo…). Bạn sẽ dùng các ý này để viết lời nhắc cho nhạc ở mục 5.

**Chọn tỉ lệ và khung cắt:** `tiLe: '21:9'` (mặc định, 2560×1080, rộng như phim) hoặc `'16:9'` (1920×1080, đầy màn hình YouTube, cắt ít hơn). Khung quay 21:9 cao `rộng × 1080 / 2560` (ảnh rộng 1774 thì cao 748); khung 16:9 cao `rộng × 9 / 16`. Chọn `oy` sao cho không cắt mất vật quan trọng như đuôi cá trên trời hay cây cỏ ở góc dưới.

## 3. Điền `cau_hinh.js` rồi xem thử
1. Sửa `cau_hinh.js` (file mẫu đang là cảnh ga rừng mưa, có chú thích từng mục).
2. Chạy `node may_chup.mjs` (để chạy nền), mở `http://127.0.0.1:5320/?t=4`. Dòng chữ dưới khung cho biết máy tìm được bao nhiêu đèn và neon.
3. Chụp vài khung ở các thời điểm khác nhau, ví dụ trong console: `ve(3)` rồi lưu `canvas.toDataURL()`, hoặc gửi về máy chủ: `fetch('/lo/thu/0',{method:'POST',body:JSON.stringify([canvas.toDataURL('image/jpeg')])})` → `khung/thu/00000.jpg`. **Phóng to từng vùng có hiệu ứng** để soi.

**Lỗi hay gặp, phải soi kỹ:**
- **Quầng sáng chói, cảnh bị bạc màu:** giảm `den.sang` hoặc `toaSang.manh`. Đây là lỗi gặp nhiều nhất.
- **Người hoặc cột bị méo khi nước gợn:** thêm hộp vào `chua`.
- **Vết răng cưa ở mép vật đang uốn hoặc lay:** giảm `bien`, hoặc nới hộp ra vùng nền trơn.
- **Hoa rơi từ chỗ không có cây:** sửa `hoa.nguon`.
- **Không xoay vật nhìn nghiêng** (quạt hình bầu dục, bánh xe): sẽ lộ ngay.
- Vật trong ảnh **không đi ngang được** (tàu, người đi bộ). Báo trước với người dùng nếu họ mong điều đó.

Sửa một lỗi 2 lần chưa được thì dừng lại, đổi cách làm hoặc hỏi người dùng.

## 4. Quay
Trên trang, gọi `await quayHet()` hoặc bấm nút **"Quay một vòng"**. Trang quay 600 khung JPEG vào `khung/vong/`, mất khoảng 30 giây.

## 5. Âm thanh

### Nhạc
Tạo nhạc không lời bằng `generate_audio` (`audio_type: "music"`), dài 180 giây, `variations: 2` để người dùng chọn. Lời nhắc viết bằng tiếng Anh, một hai câu, theo công thức: **thể loại + nhạc cụ chính + lớp nền + nhịp + cảm giác + bối cảnh**, kèm `bpm` 64–72.

Mẫu (thay phần cuối cho hợp cảnh):
- Buồn, cô đơn, mưa: *"Melancholic lo-fi ambient track with soft felt piano melody, warm mellow Rhodes chords, gentle tape hiss and distant rain texture, slow lazy brushed drums and soft upright bass, lonely yet peaceful late-night mood by a quiet river."*
- Kỳ ảo: *"Dreamy melancholic lo-fi ambient track with soft music box melody and felt piano, airy shimmering synth pads, faint distant city hum, slow gentle beat with soft sub bass, wistful and quietly magical night on a rooftop."*
- Hoài niệm, rừng: *"Melancholic ambient lo-fi track with soft felt piano and gentle fingerpicked nylon guitar, warm tape-saturated pads, very slow brushed beat and deep calm bass, quiet, lonely and nostalgic mood at an abandoned forest train station."*

Xử lý bằng `process_audio`: `normalize: "loudness"`, `target_lufs: -15`, `fade_in_ms: 3000`, `fade_out_ms: 8000`.

### Tiếng nền (nên có khi cảnh có mưa, sóng, gió, côn trùng)
`generate_audio` với `audio_type: "sfx"`, dài 30 giây, điền đủ bốn mục: nguồn phát, diễn biến, chất liệu, không gian. Ví dụ tiếng mưa rừng: nguồn *"steady rain falling in an old forest"*, diễn biến *"continuous gentle downpour, soft drips, no thunder"*, chất liệu *"soft wet hiss on leaves and puddles"*, không gian *"outdoors, medium distance, natural stereo"*. Sau đó `process_audio` với `loop: true`, `loop_crossfade_ms: 1500` để thành vòng lặp liền.

Ghi lại **lời nhắc và seed** của từng file để làm `TAI_NGUYEN.md`.

## 6. Ghép video
```bash
bash ghep.sh nhac_v1.wav xuat/Ten_video_nhac1.mp4 tieng_mua_vong.wav
bash ghep.sh nhac_v2.wav xuat/Ten_video_nhac2.mp4 tieng_mua_vong.wav
```
Tham số thứ ba (tiếng nền) có thể bỏ. Phần hình chỉ mã hoá ở lần đầu (khoảng 5 phút), lần sau chỉ gắn lại tiếng nên rất nhanh.

Soát lần cuối: trích vài khung ghép thành một ảnh để xem.
```bash
ffmpeg -i xuat/Ten_video_nhac1.mp4 -vf "select='eq(n,90)+eq(n,400)',scale=1280:540,tile=1x2" -frames:v 1 -fps_mode vfr kiem_tra.png
```

## 7. Ghi công và bàn giao
Viết `TAI_NGUYEN.md` gồm: nguồn ảnh, lời nhắc và seed của nhạc, tiếng nền, và mục **Ghi công & cảm ơn**. **Không ghi tên người dùng.** Mẫu:

> Background art: ChatGPT (OpenAI) · Music & ambience: AI-generated with Stable Audio 3 by Stability AI, via Audio Studio MCP by KanaWorks_AI (https://github.com/kanaworksai-hue/audio-studio-mcp) · Animated with Claude (Anthropic), edited with FFmpeg. Thanks to all of them!

(Đổi tên công cụ cho đúng với thứ thật sự đã dùng.)

Commit git. Gửi video cho người dùng, kể ngắn những gì đang chuyển động và những gì chưa làm được, rồi hỏi họ **cảm thấy thế nào** và thích bản nhạc nào.
