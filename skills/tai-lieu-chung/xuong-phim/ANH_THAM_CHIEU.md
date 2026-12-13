# Ảnh tham chiếu

Ảnh tạo ra để **làm nguồn tham khảo cho AI tạo video** (Seedance, Kling, Veo…): giữ nhân vật giống nhau qua các cảnh, chốt bối cảnh, màu, phong cách trước khi tốn tín dụng tạo video.

Ví dụ đời thường: giống đoàn phim chụp ảnh thử trang phục và dựng ảnh bối cảnh trước khi quay. AI video nhìn ảnh này để biết nhân vật trông thế nào, cảnh ở đâu.

## Thư mục

| Thư mục | Chứa gì |
|---|---|
| `Nhân Vật\` | Bảng nhân vật: mặt trước / nghiêng / sau, biểu cảm, trang phục. Mỗi nhân vật một thư mục con |
| `Bối Cảnh\` | Ảnh nơi chốn: góc rộng, góc hẹp, ngày/đêm |
| `Đạo Cụ\` | Vật quan trọng: vũ khí, xe, mecha, đồ vật có trong nhiều cảnh |
| `Phong Cách\` | Ảnh chốt phong cách hình, bảng màu, ánh sáng cho cả phim |
| `Khung Đầu Cuối\` | Khung hình đầu / cuối của từng cảnh (dùng cho kiểu "ảnh → video", nối cảnh liền mạch) |

Ảnh riêng của một phim có thể để trong `Các Phim\<Tên phim>\anh\`; ảnh dùng lại được cho nhiều phim thì để ở đây.

## Mỗi ảnh đi kèm

Một file `.md` cùng tên (hoặc một dòng trong `DANH_MUC.md`): prompt đã dùng, công cụ tạo (ChatGPT, Midjourney, Flux…), thông số, dùng cho phim/cảnh nào. Prompt ảnh tốt → chép sang `..\Prompt Mẫu\` (loại "ảnh").

## Quy trình

1. Từ kịch bản phân cảnh, liệt kê nhân vật, bối cảnh, đạo cụ cần chốt.
2. Claude viết prompt ảnh → **người dùng tự tạo** (để dành tín dụng; Claude chỉ tạo qua Pollo khi được bảo rõ).
3. Chọn ảnh tốt, lưu vào đúng thư mục, ghi dòng vào `DANH_MUC.md`.
4. Khi viết prompt video, nhắc ảnh tham chiếu nào dùng cho cảnh nào.
