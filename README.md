# Bộ skill làm video

Toàn bộ skill làm video gom về một chỗ: phim AI, prompt cảnh hành động, video tham chiếu Blender, video lofi từ một ảnh, sa bàn pixel, mô hình thu nhỏ, trailer cắt nhanh. Tải thư mục này về là AI nào đọc được file cũng làm theo được.

Skill là một thư mục có file `SKILL.md`: bản hướng dẫn cho AI cách làm một loại việc, rút ra từ những phim và video đã làm thật và đã được duyệt.

## Có gì bên trong

| Skill | Làm gì |
|---|---|
| [`lam-phim-ai`](skills/lam-phim-ai/SKILL.md) | Quy trình chung cho mọi phim AI: bản duyệt, chia đoạn, ảnh tham chiếu và dấu `@`, khung prompt, lời thoại và phụ đề, nối đoạn, hậu kỳ, bảng lỗi đã gặp, bảng kiểm trước khi giao |
| [`prompt-chien-dau-cat-canh`](skills/prompt-chien-dau-cat-canh/SKILL.md) | Prompt cảnh hành động 10 giây nhiều shot có cắt cảnh (mecha, bắn tỉa, lộ diện boss, nối dài video) |
| [`prompt-chien-dau-mot-mach`](skills/prompt-chien-dau-mot-mach/SKILL.md) | Prompt cảnh đấu tay đôi 10 giây quay một mạch không cắt |
| [`blender-tham-chieu-seedance`](skills/blender-tham-chieu-seedance/SKILL.md) | Dựng video tham chiếu bằng Blender để chốt vị trí, hướng mặt, đường máy cho AI tạo video |
| [`lam-video-lofi`](skills/lam-video-lofi/SKILL.md) | Biến một ảnh thành video lofi có chuyển động (mưa, nước gợn, đèn, hoa rơi) và nhạc AI |
| [`lam-sa-ban`](skills/lam-sa-ban/SKILL.md) | Dựng sa bàn pixel bằng code, xuất ảnh 4K và video lặp có gió, nước, nhạc |
| [`blender-thu-nho`](skills/blender-thu-nho/SKILL.md) | Đồ vật low-poly kiểu mô hình thu nhỏ bằng Blender; hiệu ứng tilt-shift cho video, ảnh |
| [`video-cat-nhanh`](skills/video-cat-nhanh/SKILL.md) | Trailer, video quảng cáo 8–12 giây kiểu cắt nhanh, dựng bằng FFmpeg |
| [`viet-huong-dan-ai`](skills/viet-huong-dan-ai/SKILL.md) | Skill phụ trợ: đóng gói một việc đã làm xong thành file hướng dẫn cho AI khác |

Ngoài ra:

- [`AGENTS.md`](AGENTS.md): file dẫn đường cho AI (chọn skill nào, các skill nối với nhau ra sao).
- [`skills/tai-lieu-chung/`](skills/tai-lieu-chung/DOC_TRUOC.md): tài liệu các skill cùng nhắc tới: luật làm việc, sổ bài học, prompt mẫu, sổ ghi công, thẻ công cụ, code mẫu. Bắt đầu từ `DOC_TRUOC.md`.
- `cai-dat/`: script cài skill vào thư mục skill của AI.
- `cong-cu/`: công cụ cập nhật bộ này từ thư mục làm việc (chỉ dùng trên máy tác giả).

Phiên bản của từng skill ghi trong `PHIEN_BAN.md` ở thư mục skill đó (skill nào có).

## Tải về

Trang của bộ: https://github.com/nxtr1609/skill-lam-video. Bấm **Code → Download ZIP** rồi giải nén. Hoặc dùng git:

```
git clone https://github.com/nxtr1609/skill-lam-video.git
```

Repo để **công khai**: ai có link cũng xem và tải được, không cần đăng nhập. AI nào đọc được trang web hoặc chạy được lệnh `git` thì chỉ cần đưa link trên và bảo nó đọc `AGENTS.md` trước.

AI chỉ mở được từng file qua đường link thì dùng địa chỉ file thô, bắt đầu bằng `https://raw.githubusercontent.com/nxtr1609/skill-lam-video/main/`, ví dụ https://raw.githubusercontent.com/nxtr1609/skill-lam-video/main/AGENTS.md.

## Dùng với Claude Code

Chạy script cài, một lần. Script nối từng skill vào thư mục skill của Claude (`~/.claude/skills`); skill nào đã có sẵn thì bỏ qua, không ghi đè.

Windows (PowerShell), đứng trong thư mục của bộ:

```powershell
powershell -ExecutionPolicy Bypass -File cai-dat\cai_dat.ps1
```

macOS, Linux:

```
sh cai-dat/cai_dat.sh
```

Mở phiên Claude mới là dùng được: nói "làm phim…", "làm video cho ảnh này", "làm sa bàn…", "làm trailer…". Giữ nguyên thư mục đã tải, vì skill được nối tới đó (muốn chép hẳn sang thì thêm `-Chep` trên Windows).

## Dùng với AI khác

- **AI chạy được lệnh và đọc được thư mục** (các công cụ lập trình bằng AI): mở thư mục này trong công cụ đó, rồi nói: *"Đọc AGENTS.md rồi giúp tôi làm …"*. Công cụ nào có thư mục skill riêng thì cài vào đó: `cai_dat.ps1 -Dich "<thư mục skill>"` hoặc `sh cai_dat.sh "<thư mục skill>"`.
- **AI chỉ trò chuyện** (web, điện thoại): gửi file ZIP của bộ, hoặc gửi `AGENTS.md`, `skills/tai-lieu-chung/DOC_TRUOC.md` và thư mục skill cần dùng. Nói: *"Đọc AGENTS.md rồi làm theo skill …"*. AI loại này không tự chạy lệnh được: nó viết prompt, code và lệnh, bạn tự chạy.

## Cập nhật bộ này (trên máy tác giả)

Skill gốc vẫn nằm ở thư mục làm việc và tiếp tục được sửa ở đó. Mỗi lần muốn đưa bản mới lên GitHub:

```powershell
python cong-cu\dong_bo.py
```

Lệnh này chép lại toàn bộ skill và tài liệu chung, rồi tự rà xem có lẫn email, mật khẩu hay khóa nào không. Sau đó commit và đẩy lên GitHub. Thêm skill mới: thêm một dòng vào bảng `SKILL` trong `cong-cu/dong_bo.py`, một dòng vào bảng ở trên và bảng trong `AGENTS.md`.

## Không có trong bộ

Video và ảnh đã làm, hồ sơ riêng của tác giả, sổ bài học đang chờ duyệt, mã của bên thứ ba chưa có giấy phép. Chi tiết và cách thay: mục 3 của [`DOC_TRUOC.md`](skills/tai-lieu-chung/DOC_TRUOC.md).

## Ghi công và giấy phép

- `skills/lam-sa-ban/mau/engine.js` là bộ vẽ **Pixel Plays** của Amir Mushich (giấy phép MIT), có sửa vài dòng như ghi ở đầu file. Giấy phép: `skills/lam-sa-ban/mau/pixel-plays-MIT.txt`. Các sa bàn mẫu vẽ bằng bộ vẽ này.
- Hai skill prompt chiến đấu và `camera.md` có dùng kiến thức từ `seedance-25` trong **Creative AI Skills Studio** của glitterpixely (MIT).
- `video-cat-nhanh` lấy ý tưởng dựng cắt nhanh từ Amir Mushich; chỉ mang ý tưởng, không chép code hay tài liệu.
- `blender-thu-nho` học từ video YouTube "Create Simple Miniature Effect Blender 4.3".
- Nhạc và tiếng động trong quy trình: Stable Audio 3 (Stability AI) qua Audio Studio MCP (KanaWorks_AI).
- Câu ghi công cho từng công cụ: [`skills/tai-lieu-chung/GHI_CONG.md`](skills/tai-lieu-chung/GHI_CONG.md).
- Phần còn lại do tác giả viết cùng Claude (Anthropic).
