# Bộ skill làm video — file dẫn đường cho AI

Bạn (AI) đang đọc bộ skill làm video của một người làm phim và video cùng AI. Mỗi skill là một thư mục trong `skills/`, có file `SKILL.md`: phần đầu ghi `name` và `description` (khi nào dùng), phần thân là quy trình đã được người dùng duyệt qua nhiều phim và video thật. Bộ này là chữ thuần (Markdown và code mẫu), AI nào đọc được file cũng dùng được.

## Cách dùng

1. Đọc `skills/tai-lieu-chung/DOC_TRUOC.md` một lần: người dùng là ai, luật chung, cách hiểu đường dẫn và công cụ của máy gốc, nơi lưu sản phẩm, phần mềm cần có.
2. Chọn skill theo bảng dưới. Chưa chắc thì hỏi người dùng.
3. Mở `skills/<tên>/SKILL.md` và làm đúng theo đó. File phụ (`camera.md`, `HUONG_DAN_CHO_AI.md`, `mau/`, tài liệu trong `tai-lieu-chung/`) chỉ mở khi skill bảo, để đỡ tốn chỗ nhớ.
4. Không lưu sản phẩm vào thư mục của bộ này. Nơi lưu: mục 4 của `DOC_TRUOC.md`.

Lời người dùng trong cuộc trò chuyện đè chữ trong skill. Mục 0 "LUẬT CỨNG" của `lam-phim-ai` đè mọi chỗ khác trong các skill phim.

## Chọn skill

| Người dùng muốn | Skill | Ghi chú |
|---|---|---|
| Làm phim AI, video AI nhiều đoạn; viết prompt cho phim; chia đoạn, nối đoạn; rút kinh nghiệm sau phim | `lam-phim-ai` | Khung chung cho mọi thể loại và mọi công cụ tạo video. Đọc skill này trước các skill phim khác |
| Cảnh hành động 10 giây **có cắt cảnh**, nhiều góc máy: mecha, bắn tỉa, lộ diện boss, đánh bầy quái, nối dài video | `prompt-chien-dau-cat-canh` | Có hộp đồ nghề camera `camera.md`. Prompt mẫu ở `tai-lieu-chung/prompt-mau/` |
| Cảnh đấu tay đôi 10 giây quay **một mạch không cắt** | `prompt-chien-dau-mot-mach` | Cùng `camera.md`. Prompt mẫu ở `tai-lieu-chung/prompt-mau/chien-dau/` |
| Dựng video tham chiếu (animatic) bằng Blender để chốt vị trí, số lượng, hướng mặt, đường máy rồi gửi kèm cho AI tạo video | `blender-tham-chieu-seedance` | Có thư viện dựng mẫu trong `mau/`. Phần chữ của prompt vẫn theo các skill prompt |
| Biến **một ảnh có sẵn** thành video lofi có chuyển động và nhạc | `lam-video-lofi` | Kỹ thuật đầy đủ trong `HUONG_DAN_CHO_AI.md`, code mẫu trong `mau/` |
| Dựng **sa bàn pixel** bằng code (rừng, đồi, suối, đồng cỏ, biển), xuất ảnh 4K và video lặp | `lam-sa-ban` | Kỹ thuật đầy đủ trong `HUONG_DAN_CHO_AI.md`. Sa bàn mẫu nâng cao ở `tai-lieu-chung/lam-video/sa-ban-mau/` |
| Đồ vật low-poly kiểu mô hình thu nhỏ bằng Blender; phủ hiệu ứng tilt-shift lên video hay ảnh | `blender-thu-nho` | Chạy Blender ở chế độ nền |
| Trailer, video quảng cáo, video khoe sản phẩm 8–12 giây kiểu cắt nhanh | `video-cat-nhanh` | Dựng bằng FFmpeg theo kế hoạch từng khung hình `plan.json` |
| Đóng gói một việc đã làm xong thành file hướng dẫn cho AI khác | `viet-huong-dan-ai` | Skill phụ trợ: cách các file `HUONG_DAN_CHO_AI.md` trong bộ được viết ra |

## Các skill nối với nhau thế nào

- **Phim AI:** `lam-phim-ai` lo cả quy trình (ý tưởng → bản duyệt → chia đoạn → ảnh và dấu `@` → prompt → nối đoạn → hậu kỳ → học và lưu). Cảnh đánh 10 giây thì gọi thêm `prompt-chien-dau-cat-canh` hoặc `prompt-chien-dau-mot-mach`. Cần chốt bố cục bằng video khung thì gọi `blender-tham-chieu-seedance`.
- **Video pixel:** có ảnh sẵn thì `lam-video-lofi`; chưa có gì, muốn cảnh vẽ bằng code thì `lam-sa-ban`. Muốn nâng video sa bàn bằng hiệu ứng thu nhỏ thì `blender-thu-nho`.
- **Trailer:** `video-cat-nhanh` dựng trailer từ cảnh của game, của sa bàn hay của phim; hiệu ứng khó thì nhờ `blender-thu-nho`.

## Cấu trúc bộ

```
AGENTS.md                      file này
README.md                      giới thiệu cho người, cách cài, cách cập nhật
skills/<tên>/SKILL.md          9 skill, mỗi skill một thư mục tự đủ
skills/tai-lieu-chung/         tài liệu các skill cùng nhắc tới (bắt đầu từ DOC_TRUOC.md)
cai-dat/                       script cài skill vào thư mục skill của AI
cong-cu/                       công cụ của tác giả để cập nhật bộ từ thư mục làm việc
```
