# Sozai Search MCP (KanaWorks)

- **Loại:** công cụ (MCP tìm và tải mẫu 3D, vật liệu, HDRI miễn phí)
- **Nguồn:** https://github.com/kanaworksai-hue/sozai-search-mcp
- **Tác giả / chủ sở hữu:** KanaWorks_AI
- **Ghi nhận:** 2026-11-14 · **Kiểm giấy phép lần cuối:** 2026-11-14 (README + LICENSE MIT qua GitHub API; bản cập nhật 11/11/2026, 51 sao)

## Nó là gì
Một MCP "chỉ mục": tìm trong ~39.000 tài sản miễn phí (Poly Haven, ambientCG, Kenney, Quaternius, KayKit, Polygonal Mind, Open Source Avatars VRM, NASA, danh sách Megascans) theo từ khóa hoặc theo nghĩa (mọi ngôn ngữ). Xem ảnh xem trước (tối đa 8), tải về một `.glb` đã chỉnh **đúng kích thước mét**, tự ghi `CREDITS.md`. Không chứa file tài sản: tải thẳng từ nguồn gốc.

## Dùng khi nào
- Cần đồ vật, cảnh, vật liệu, HDRI miễn phí nhanh (thùng, đá, đồ đạc, hầm ngục KayKit, nhân vật Quaternius có xương).
- Hợp game low-poly / kiểu khối. **Không hợp** khi cần khớp phong cách anime tô màu riêng (vd nhân vật ChatGPT + Meshy của Dị Giới): khi đó tự tạo bằng Meshy/Hyper3D.
- Súng: có trong kit Kenney (Blaster Kit), Quaternius, nhưng kit Kenney/Quaternius phải **tự tải zip về rồi `sozai ingest`** mới fetch được.

## Giấy phép
- Code: MIT. Tài sản: phần lớn CC0; NASA theo hướng dẫn truyền thông NASA; Megascans theo Fab Standard License (dùng được, không phân phối lại file; Sozai không tải được, chỉ dẫn link Fab).
- Bán được: Có (với tài sản CC0). Lọc `redistributable_only` để chỉ lấy thứ được phát hành.
- Ghi công: CC0 không bắt buộc; công cụ tự ghi `CREDITS.md`. Poly Haven xin ghi "Powered by Poly Haven".
- Copyleft: Không. Khai báo AI (Steam): Không (tài sản do người làm).
- Cờ đỏ: logo/nhân vật Kana không dùng; Megascans không phân phối lại; tài sản NASA kiểm từng cái.

## Dung lượng và cách tải
- Máy chủ nhẹ (Python thư viện chuẩn). Lần tìm đầu tải dữ liệu chỉ mục ~15 MB. Tìm theo nghĩa (tùy chọn): thêm ~600 MB (gói Python 250 MB + mô hình 350 MB) — hỏi người dùng trước.
- Cài cho Claude Code (cần `uv`, máy đã có): `claude mcp add sozai -s user -- uvx --from git+https://github.com/kanaworksai-hue/sozai-search-mcp sozai` (README gợi ý `-s project`; dùng `-s user` để không ghi vào kho game). Mở phiên mới mới thấy công cụ.
- Công cụ: `search_assets`, `get_asset`, `view_assets`, `fetch_asset` (cho đường dẫn tuyệt đối), `update_index`.
- Chỉ mục ở `%LOCALAPPDATA%\sozai` (ổ C, nhỏ); đổi bằng biến `SOZAI_HOME` nếu cần.

## Cách dùng với engine
- Ra `.glb` đúng mét → Unreal: nhân 100 nếu nhập không tự đổi đơn vị (1 đv = 1 cm). Blender đọc thẳng.

## Ý tưởng học được
- Đo kích thước thật bằng vật mốc trong kit (cửa 2,1 m, người 1,75 m) rồi chỉnh tỉ lệ khi giao.
- Cho AI "nhìn ảnh xem trước rồi mới chọn" thay vì chọn theo tên.
- Tìm lai: từ khóa + vector chữ + vector ảnh, gộp thứ hạng.

## Trên máy
Đã cài 14/11/2026 ở phạm vi người dùng (`claude mcp add sozai -s user -- uvx --from git+... sozai`), chỉ tìm theo từ khóa. Chạy dòng lệnh: `uvx --from git+https://github.com/kanaworksai-hue/sozai-search-mcp sozai search "..." --kind model`.

## Kinh nghiệm đã dùng
- 14/11 tìm "double barrel shotgun" cho Dị Giới: 15 kết quả, toàn Quaternius (Ultimate Gun Pack, Survival, Pirate Kit `Weapon_DoubleShotgun`, Toon Shooter…), ~700–1.700 tam giác. Dữ liệu Quaternius **không có ảnh xem trước** và **không tải được** khi chưa tải zip kit về + `sozai ingest`. Ultimate Gun Pack: 40 súng màu trơn, không texture, kiểu khối.
 Người dùng gửi link lần đầu trước 14/11 nhưng chưa được ghi thẻ.
