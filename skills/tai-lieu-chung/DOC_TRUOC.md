# Đọc trước — dùng bộ skill làm video ở máy khác, với AI bất kỳ

> File này do `cong-cu/dong_bo.py` sinh ra từ `cong-cu/DOC_TRUOC.khuon.md` (muốn sửa thì sửa file khuôn rồi chạy lại).
> Các skill trong bộ được chép **nguyên văn** từ máy của tác giả, nên còn nhắc tới đường dẫn và công cụ của máy đó. File này nói cách hiểu chúng ở máy khác. Đọc một lần trước khi làm theo skill nào trong bộ.

## 1. Người dùng và luật chung (áp cho mọi skill)

- Người dùng là tay ngang (không viết code), nói tiếng Việt. Trả lời bằng tiếng Việt đơn giản, giải thích khái niệm mới bằng ví dụ đời thường.
- Chỗ cần quyết: đưa 2–3 phương án, khuyên một, để người dùng chọn. Chỗ chưa rõ thì hỏi gọn trong một lượt. Việc nhỏ, dễ thì gộp làm rồi cho xem một lượt.
- **Duyệt bằng lời trước.** Chưa viết prompt, chưa dựng khi người dùng chưa duyệt hướng đi. Đánh dấu rõ mọi chi tiết AI tự thêm.
- **Không tiêu tín dụng (credit), không tải gì về, không đăng gì lên mạng khi chưa được bảo.** Mặc định AI viết prompt, người dùng tự tạo ảnh và video trên dịch vụ của họ. Được bảo tạo thì báo giá trước, chờ gật.
- **Không bao giờ ghi tên người dùng vào ghi công (credits).** Ghi công đủ mọi bên thứ ba: người làm công cụ lẫn người làm mô hình bên trong. Câu ghi công lấy từ `GHI_CONG.md` (cùng thư mục với file này).
- Luật 2 lần: sửa một lỗi 2 lần chưa được thì dừng, đổi cách hoặc hỏi người dùng.
- Tự kiểm trước khi giao (ghép vài khung hình thành một ảnh nhỏ để soi). Nói thật cái gì đã kiểm, cái gì chưa. Hỏi người dùng *cảm thấy* thế nào, không tự khen đẹp.
- Lời người dùng trong cuộc trò chuyện đè chữ trong skill. Chưa chắc thì hỏi.

Luật đầy đủ: `xuong-phim/LUAT_XUONG_PHIM.md` (phim AI) và `lam-video/LUAT_LAM_VIDEO.md` (video pixel, lofi, sa bàn).

## 2. Đổi đường dẫn: skill viết thế này → trong bộ này nằm ở đây

Thư mục gốc trên máy tác giả là `D:\Dự Án Claude`. Cột phải tính từ thư mục chứa file này (`tai-lieu-chung/`).

| Skill viết | Trong bộ này |
|---|---|
| `Xưởng Phim\CLAUDE.md`: luật gốc của Xưởng Phim | `xuong-phim/LUAT_XUONG_PHIM.md` |
| `Xưởng Phim\README.md`: cấu trúc và vòng làm việc của xưởng (bảng “Các phim” không kèm) | `xuong-phim/KHUNG_XUONG_PHIM.md` |
| `Xưởng Phim\Kinh Nghiệm\BAI_HOC.md`, `BAI_HOC.md`: bài học làm phim đã duyệt | `xuong-phim/BAI_HOC.md` |
| `Ảnh Tham Chiếu\README.md`: cách đặt tên và lưu ảnh tham chiếu | `xuong-phim/ANH_THAM_CHIEU.md` |
| `Mã Nguồn Mở\DANH_MUC.md`: danh mục công cụ làm phim | `xuong-phim/MA_NGUON_MO.md` |
| `Các Phim\Mecha - Ký Sinh\blender\prompt_v2.py`: bộ sinh prompt mẫu (`lam-phim-ai` mục 9) | `xuong-phim/mau/prompt_v2.py` |
| `Các Phim\Đơn Vị Thí Điểm\Làm Lại\dung\phu_de\tao_phu_de.py`: mẫu dò phụ đề (`lam-phim-ai` mục 10) | `xuong-phim/mau/tao_phu_de.py` |
| `D:\Dự Án Claude\Xưởng Game\Tài Nguyên Mở\GHI_CONG.md`: sổ ghi công | `GHI_CONG.md` |
| `Làm Video cùng Claude\CLAUDE.md`: luật gốc của nhánh làm video | `lam-video/LUAT_LAM_VIDEO.md` |
| `Làm Video cùng Claude\KINH_NGHIEM.md`: kinh nghiệm làm video pixel | `lam-video/KINH_NGHIEM.md` |
| `Các Video\Rừng Suối Nhật Bản\rung_suoi.js`: sa bàn mẫu đã duyệt (thông đỏ, phong, tre, hươu, diệc, sương…) | `lam-video/sa-ban-mau/rung_suoi.js` |
| `Các Video\Rạn San Hô Nhìn Cao\ran_cao.js`: sa bàn mẫu nước biển, san hô | `lam-video/sa-ban-mau/ran_cao.js` |
| `Các Video\Chiến Thuyền Rạn San Hô\`: sa bàn mẫu có thuyền | `lam-video/sa-ban-mau/chien_thuyen.js` |
| Giấy phép MIT của Pixel Plays, đi kèm ba sa bàn mẫu ở trên | `lam-video/sa-ban-mau/pixel-plays-MIT.txt` |
| `Game Nhỏ/cong_cu/quay_trailer.js`: quay từng khung từ game web (`video-cat-nhanh`) | `lam-video/quay_trailer.js` |
| `00 Video+Prompt\PHAN_TICH_CAMERA.md`: phân tích camera từ các video mẫu | `prompt-mau/PHAN_TICH_CAMERA.md` |
| `00 Video+Prompt\PHAN_TICH_PROMPT_SEEDANCE.md`: phân tích prompt Seedance | `prompt-mau/PHAN_TICH_PROMPT_SEEDANCE.md` |
| `D:\Dự Án Claude\00 Video+Prompt\Chiến đấu\`: prompt của 10 video đấu tay đôi một mạch | `prompt-mau/chien-dau/ (10 file)` |
| `…\00 Video+Prompt\Chiến đấu Mecha\`: prompt các cảnh mecha có cắt cảnh | `prompt-mau/chien-dau-mecha/ (36 file)` |
| `…\00 Video+Prompt\Chiến đấu Mecha - Đặc Biệt\`: prompt chuỗi nối dài, bắn tỉa, cận chiến | `prompt-mau/chien-dau-mecha-dac-biet/ (12 file)` |
| `Làm Video cùng Claude\Công Cụ\`: máy chủ nhận khung, kịch bản quay, script ghép mẫu | `lam-video/cong-cu/ (3 file)` |
| `Xưởng Phim\Mã Nguồn Mở\the\<tên>.md`: thẻ công cụ làm phim | `the/ (2 file)` |
| `Xưởng Game\Tài Nguyên Mở\the\<tên>.md`: thẻ công cụ có trong sổ ghi công | `the/ (8 file)` |

File nằm cùng thư mục với skill (`camera.md`, `HUONG_DAN_CHO_AI.md`, `PHIEN_BAN.md`, `mau/`, `cong_cu/`) vẫn ở cạnh `SKILL.md`, đúng như skill viết.

## 3. Thứ không kèm trong bộ, và cách thay

| Skill nhắc tới | Vì sao không kèm | Làm gì ở máy khác |
|---|---|---|
| Video mẫu `.mp4` trong `00 Video+Prompt\…` (tên dạng `hf_2026…`) | Nặng hàng trăm MB | Đọc file prompt cùng tên trong `prompt-mau/`. Skill gọi video bằng 6 số giờ-phút-giây trong tên (ví dụ `061752`) hoặc bằng số thứ tự ("video 01", "video 44" = thứ tự tên file trong thư mục) |
| `C:\Users\PC\Downloads\000WORK\` | Video mẫu của người khác | Bài học rút từ chúng đã ghi sẵn trong skill `blender-tham-chieu-seedance` |
| `Xưởng Game\Học Viên\HO_SO.md`, `TU_VUNG.md` | Hồ sơ riêng của người dùng | Dùng mục 1 của file này. Cần biết thêm thì hỏi người dùng |
| `Kinh Nghiệm\HANG_CHO.md`, `Prompt\Đã Dùng\`, `Prompt Mẫu\`, `Các Phim\`, `Các Video\`, `Ảnh Tham Chiếu\`, `MUC_LUC_VIDEO.md`, bảng "Các phim" | Là nơi làm việc và sản phẩm, không phải kiến thức | Tạo trên máy mới theo mục 4 |
| `…\Tài Nguyên Mở\Đã Tải\glitterpixely-skills\…\prompt_lint.py` | Mã của bên thứ ba (MIT); bước kiểm này là tùy chọn | Hỏi người dùng rồi tải theo thẻ `the/glitterpixely-skills.md`. Không có thì bỏ qua bước đó |
| Thẻ `Tài Nguyên Mở\the\flash-cut-starter.md` | Ghi chép về bộ công cụ của người khác, bộ đó chưa có giấy phép | Skill `video-cat-nhanh` đã mang đủ cách làm; khi dùng thì báo nguồn ý tưởng như skill dặn |
| Kho `Tài Nguyên Mở`, `DANH_MUC.md` của kho, skill `tai-nguyen-mo` | Skill khác của tác giả, ngoài bộ video | Sổ ghi công và các thẻ liên quan đã kèm (`GHI_CONG.md`, `the/`). Cần tài nguyên mới thì hỏi người dùng |
| `Chia Sẻ\Video_Lofi_Pixel_Cach_A\`, `Chia Sẻ\HUONG_DAN_AI_TAO_SA_BAN.md` | Bản chia sẻ cũ, trùng nội dung với skill | Bỏ qua bước "chép sang bản chia sẻ" |
| "bộ nhớ", ghi nhớ `az8-cpp-mua-2` | Trí nhớ riêng của Claude trên máy gốc | Hỏi người dùng quy định của chương trình đó |
| `C:\Program Files\Blender Foundation\Blender 5.2\blender.exe` | Đường dẫn cài đặt của máy gốc | Tìm Blender trên máy đang dùng (`blender --version`). Không thấy thì hỏi người dùng |
| Cổng máy chủ đã dùng (5320, 5343–5348…) | Số của máy gốc | Chọn một cổng còn trống trên máy đang dùng |
| Skill `lam-game`, `he-thong\game-web.md`, game Lakeside | Ngoài bộ video | Không cần cho các skill trong bộ |

## 4. Nơi lưu sản phẩm trên máy mới

Skill ghi nơi lưu theo máy gốc (`D:\Dự Án Claude\Xưởng Phim\…`, `D:\Dự Án Claude\Làm Video cùng Claude\Các Video\<Tên>\`). Ở máy khác:

1. Hỏi người dùng thư mục làm việc (gọi là `<GỐC>`). Nếu họ đã có sẵn `Xưởng Phim` hay `Làm Video cùng Claude` thì dùng đúng chỗ đó.
2. Chưa có thì tạo khung, chỉ tạo phần sắp dùng:

```
<GỐC>/Xưởng Phim/
    Các Phim/<Tên phim>/          mỗi phim một thư mục
    Prompt/Đã Dùng/<Tên phim>/    prompt đã dùng + ghi_chu.md (công cụ, thông số, kết quả)
    Prompt Mẫu/DANH_MUC.md        prompt đã kiểm chứng là tốt
    Ảnh Tham Chiếu/               ảnh nhân vật, bối cảnh, đạo cụ
    Kinh Nghiệm/BAI_HOC.md        bài học đã duyệt   (khởi đầu: chép từ xuong-phim/BAI_HOC.md)
    Kinh Nghiệm/HANG_CHO.md       bài học mới, chờ người dùng duyệt
<GỐC>/Làm Video cùng Claude/
    Các Video/<Tên video>/        mỗi video một thư mục, git riêng
    KINH_NGHIEM.md                (khởi đầu: chép từ lam-video/KINH_NGHIEM.md)
    MUC_LUC_VIDEO.md              một dòng mỗi video
```

3. Bài học mới, prompt mới ghi vào thư mục làm việc ở trên. **Không lưu sản phẩm vào thư mục của bộ skill.** Khi người dùng duyệt một bài học thành luật chung thì mới sửa skill, và ghi `PHIEN_BAN.md` của skill đó.

## 5. Đổi công cụ khi không dùng Claude Code

| Skill viết | Ở AI khác |
|---|---|
| `AskUserQuestion` | Hỏi người dùng một lượt bằng câu hỏi có sẵn lựa chọn; lựa chọn khuyên dùng đứng đầu |
| `SendUserFile` | Đưa file cho người dùng theo cách công cụ cho phép: đính kèm, hoặc ghi đường dẫn đầy đủ |
| `Read` (mở file, xem ảnh) | Công cụ đọc file, xem ảnh của AI đang dùng. AI không xem được ảnh thì nói rõ và nhờ người dùng soi |
| `run_in_background`, "chạy nền" | Chạy lệnh dài ở chế độ nền, không hỏi dò liên tục. Không có thì báo người dùng thời gian chờ |
| "trình duyệt dựng sẵn" | Trình duyệt nào AI điều khiển được cũng dùng được. Không có thì người dùng tự mở trang và bấm nút quay |
| Audio Studio MCP (`generate_audio`, `process_audio`) | Cài theo thẻ `the/audio-studio-mcp.md` (cần hỏi người dùng), hoặc dùng công cụ tạo nhạc khác người dùng có, hoặc xin một file nhạc không lời. Ghi công đúng công cụ đã dùng |
| Pollo MCP và mọi dịch vụ tạo ảnh, video tính tiền | Chỉ gọi khi người dùng bảo rõ, báo giá trước |
| Liên kết thư mục (junction) vào `C:\Users\PC\.claude\skills\<tên>` | Thư mục skill của AI đang dùng; xem mục cài đặt trong `README.md` ở gốc bộ |
| `CLAUDE.md` của xưởng | `xuong-phim/LUAT_XUONG_PHIM.md`, `lam-video/LUAT_LAM_VIDEO.md` trong bộ này |
| AI chỉ trò chuyện, không chạy được lệnh | Viết đủ prompt, code, lệnh; người dùng tự chạy rồi gửi lại kết quả |

## 6. Phần mềm và dịch vụ cần có

Chỉ cần thứ mà skill đang dùng đòi. Kiểm tra trước, thiếu thì hỏi người dùng rồi mới cài.

| Thứ | Skill dùng | Kiểm tra, ghi chú |
|---|---|---|
| FFmpeg | Mọi skill có dựng, ghép, soi khung hình | `ffmpeg -version` |
| Node.js 18 trở lên | `lam-video-lofi`, `lam-sa-ban` (máy chủ nhận khung hình `may_chup.mjs`, không cần cài gói npm) | `node -v` |
| Trình duyệt AI điều khiển được | `lam-video-lofi`, `lam-sa-ban` (quay từng khung) | Xem mục 5 |
| Python 3 | `lam-phim-ai` (lấy khung cuối, bộ sinh prompt, dò phụ đề) | `python --version`; các file mẫu chỉ dùng thư viện có sẵn của Python và gọi FFmpeg |
| Blender 5.2 | `blender-thu-nho`, `blender-tham-chieu-seedance` | Chạy nền `blender -b`; ghi chú API trong skill là của bản 5.2 |
| Git | Lưu từng bước làm | `git --version` |
| Audio Studio MCP + mô hình Stable Audio 3 | Nhạc và tiếng động cho video | Thẻ `the/audio-studio-mcp.md` |
| Dịch vụ tạo video AI: Seedance (qua Higgsfield, Dreamina, Pollo), MAGI-2 (trên AZ8), Pollo Happy Wan | Các skill phim và prompt | Người dùng tự tạo. Tra giới hạn của công cụ (độ dài, số ảnh, số ký tự) trước khi chia đoạn |
| ChatGPT (tạo ảnh) | Ảnh nền, ảnh tham chiếu | Người dùng tự tạo từ prompt AI viết |
| Pixel Plays `engine.js` (MIT) | `lam-sa-ban` | Đã kèm trong `lam-sa-ban/mau/`; giữ nguyên thông báo bản quyền |
