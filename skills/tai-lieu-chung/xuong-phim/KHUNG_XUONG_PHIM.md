# Xưởng Phim

Nơi chứa mọi thứ cho việc **làm phim cùng Claude** (phim ngắn, phim AI từ prompt, trailer, MV…). Tạo ngày 2026-11-07, theo khuôn của `Xưởng Game`.

## Bên trong

| Thư mục | Là gì |
|---|---|
| `Các Phim\` | Mỗi phim một thư mục (kịch bản, phân cảnh, prompt từng cảnh, đoạn quay, bản dựng) |
| `Prompt\` | Prompt đã viết/đã dùng, gom theo phim trong `Prompt\Đã Dùng\` — kèm kết quả (tốt/hỏng, vì sao) |
| `Prompt Mẫu\` | Prompt mẫu **đã kiểm chứng là tốt**, xếp theo loại (camera, hành động, nhân vật, cảnh, ánh sáng…). Mục lục: `Prompt Mẫu\DANH_MUC.md` |
| `Skill\` | Các skill làm phim rút ra sau mỗi phim hoàn thiện (mỗi skill một thư mục con có `SKILL.md`) |
| `Ảnh Tham Chiếu\` | Ảnh tạo ra làm **nguồn tham khảo cho AI tạo video**: nhân vật, bối cảnh, đạo cụ, phong cách, khung đầu/cuối cảnh. Mục lục: `Ảnh Tham Chiếu\DANH_MUC.md` |
| `Mã Nguồn Mở\` | Thẻ ghi nhớ công cụ / mô hình AI / mã nguồn mở dùng cho phim (kèm giấy phép, ghi công). Mục lục: `Mã Nguồn Mở\DANH_MUC.md` |
| `Kinh Nghiệm\` | `BAI_HOC.md` — bài học đã duyệt · `HANG_CHO.md` — bài học mới chờ đưa vào skill |

## Vòng làm việc

1. **Làm phim** trong `Các Phim\<Tên phim>\` — ý tưởng → kịch bản → phân cảnh → prompt → tạo/quay → dựng → nhạc, chữ.
2. **Ghi lại trong lúc làm:** prompt vào `Prompt\Đã Dùng\<Tên phim>\`, bài học vào `Kinh Nghiệm\HANG_CHO.md`, công cụ mới vào `Mã Nguồn Mở\`.
3. **Xong phim → học và lưu:** prompt tốt chuyển sang `Prompt Mẫu\`, bài học được duyệt vào `BAI_HOC.md`, cách làm đóng gói thành **skill** trong `Skill\`.

## Cách dùng (nói với Claude)

- **Phim mới:** "Mình muốn làm phim …" → Claude hỏi ý tưởng, chưa tạo ngay.
- **Tiếp tục:** "Làm tiếp phim <tên>".
- **Lưu prompt mẫu:** "Prompt này tốt, lưu làm mẫu".
- **Rút kinh nghiệm / tạo skill:** "Rút kinh nghiệm phim này" · "Đóng gói thành skill".

## Nối với Claude

Skill mới tạo trong `Skill\<tên>\` được nối vào Claude bằng junction:
`C:\Users\PC\.claude\skills\<tên>` → `Xưởng Phim\Skill\<tên>` (sửa file ở đây là skill đổi theo).

## Liên quan (đã có từ trước, chưa dời)

- `D:\Dự Án Claude\00 Video+Prompt\` — video + prompt tạo trước đây, có `PHAN_TICH_CAMERA.md`, `PHAN_TICH_PROMPT_SEEDANCE.md`.
- `D:\Dự Án Claude\Làm Video cùng Claude\` — video pixel/sa bàn/lofi vẽ bằng code và các skill video.
- `D:\Dự Án Claude\Xưởng Game\Tài Nguyên Mở\` — kho tài nguyên chung + sổ ghi công `GHI_CONG.md`.
- `D:\Dự Án Claude\Xưởng Game\Học Viên\` — hồ sơ học và sổ từ vựng.

