# Minamo — nước biển trên web (WebGPU)

- **Loại:** code (shader nước biển, chạy trong trình duyệt)
- **Nguồn:** https://github.com/kanaworksai-hue/minamo
- **Tác giả / chủ sở hữu:** KanaWorks_AI — 東京AI映像合同会社 (Tokyo AI Visuals LLC), cùng tác giả Audio Studio MCP ([[audio-studio-mcp]]) và demo MotionBricks trong Godot ([[motionbricks]])
- **Ghi nhận:** 2026-11-01 · **Kiểm giấy phép lần cuối:** 2026-11-01

## Nó là gì
Bộ dựng hình nước biển thời gian thực rất đẹp, chạy trong Chrome bằng three.js WebGPU và shader WGSL viết tay. Không dùng engine hay plugin nào. Có cả trên mặt nước, dưới nước, và lúc camera nằm ngang mặt nước ("bán thủy diện"): vạch nước đi ngang ống kính, màng nước chảy xuống, giọt nước lăn trên ống kính.

Kỹ thuật chính:
- Sóng FFT (Tessendorf, phổ JONSWAP, 3 tầng sóng 250 m / 37 m / 7,3 m), bọt sóng.
- Đường mặt nước tính chính xác từng điểm ảnh bằng cùng hàm sóng với lưới mặt nước.
- Dưới nước: ánh sáng hấp thụ và tán xạ theo từng kênh màu (màu đỏ mất trước), caustics tách màu, tia sáng xuyên nước (god rays). Nhìn lên thấy "cửa sổ Snell" (trời bị khúc xạ), ngoài cửa sổ là phản xạ toàn phần.
- Đá, cát, vỏ ốc, vách đá và trời đều lấy từ Poly Haven ([[poly-haven]]).
- Chạy theo đoạn camera demo 37 giây, có chế độ bay tự do và bảng chỉnh thông số trực tiếp.

## Dùng khi nào
- **Game về biển:** làm mẫu tham khảo, hoặc nền nước nếu game làm trên web (three.js).
- Học cách làm nước đẹp: tài liệu `docs/HOW_IT_WORKS.md` giải thích từng bước, có cả bảng hệ số hấp thụ nước.
- **Không hợp ngay với Godot:** code là WGSL/three.js, muốn dùng trong Godot phải viết lại shader (chỉ mang được ý tưởng và thông số sang).
- Chưa có vật nổi (thuyền, phao) hay API hỏi "độ cao sóng tại điểm x,z" cho gameplay. Có hàm nội bộ `heightAt()` (chỉ dùng cho camera nổi và giọt nước), phải tự tách ra.

## Giấy phép
- Code: **MIT** (https://github.com/kanaworksai-hue/minamo/blob/main/LICENSE). Bán được, chỉ cần giữ thông báo bản quyền "Copyright (c) 2026 東京AI映像合同会社" trong mã.
- Tài sản (đá, cát, trời): **CC0** từ Poly Haven, danh sách trong `LICENSES.md`.
- Bán được: **Có**.
- Ghi công: MIT bắt buộc giữ thông báo trong code. Nên ghi credits: "Water rendering based on Minamo by KanaWorks_AI (MIT)".
- Copyleft / mở mã: Không.
- Khai báo AI (Steam): Không bắt buộc vì đây là code, không phải nội dung AI. Lưu ý commit có ghi đồng tác giả `claude`, tức code viết cùng AI. Steam không yêu cầu khai báo việc này.
- Cờ đỏ:
  - 🚩 Tên, logo KanaWorks_AI, nhân vật Kana và ảnh banner trong `docs/assets/`, `docs/brand/` **không thuộc MIT**, không được dùng lại.
  - Chỉ chạy trên **WebGPU** (Chrome/Edge máy tính). Không có bản WebGL dự phòng, không nhắm tới điện thoại hay card đồ họa tích hợp.

## Dung lượng và cách tải
- Repo nhỏ: khoảng 27 MB tài sản (GLB, WebP, EXR). Bản gốc độ phân giải cao không nằm trong git, tải bằng `npm run fetch` (cần Python 3).
- Chạy thử (cần Node ≥ 22.12, lưu trên ổ D):
  ```
  git clone https://github.com/kanaworksai-hue/minamo.git
  cd minamo
  npm ci
  npm run dev
  ```
  Mở http://localhost:5195/. Phím: kéo chuột để nhìn, Space bật tắt demo/bay tự do, WASD + Q/E để di chuyển, 1–6 chọn góc nhìn (trên, nửa, dưới, Snell, tia sáng, bờ), P xem thời gian GPU. Tham số URL: `?quality=high|medium|low`.
- Hiệu năng (tác giả đo): RTX 4070 laptop, 1080p, chất lượng cao ~7 ms/khung; trung bình ~5 ms; thấp ~4 ms.

## Cách dùng với engine
- **Web / three.js:** chạy thẳng. three.js r186 (`^0.186.1`), Vite 8. Đây là ứng dụng demo, chưa phải thư viện. Phải tự tách `src/ocean/` (sóng FFT, caustics, vật liệu nước TSL) và `src/post/post.js` (WGSL: vạch nước, ống kính, dưới nước). Lưu ý: hàm sóng trong TSL (`oceanNodes.displacement`) và trong WGSL phải luôn giống nhau, sửa một bên phải sửa cả bên kia.
- **Godot:** viết lại bằng shader Godot hoặc compute RenderingDevice. Mang theo: FFT Tessendorf + JONSWAP 3 tầng; hệ số hấp thụ σa = 0,42/0,065/0,025 và σs = 0,020/0,030/0,045 (1/m, R/G/B); caustics kiểu Evan Wallace; cửa sổ Snell.
- Kỹ thuật tham khảo mà tác giả ghi nguồn: gasgiant/FFT-Ocean, Crest (Unity), Evan Wallace WebGL Water.

## Trên máy
Chưa tải.

## Kinh nghiệm đã dùng
Chưa dùng. Repo còn mới (8 commit, cập nhật 2026-10-24, 21 sao). Việc tác giả định làm tiếp: bóng đá trong tia sáng, TAA, độ sâu trường ảnh.
