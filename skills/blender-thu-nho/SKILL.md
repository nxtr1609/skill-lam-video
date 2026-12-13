---
name: blender-thu-nho
description: Phong cách "mô hình thu nhỏ" bằng Blender, chạy nền bằng code — (1) dựng đồ vật low-poly màu trơn, ánh sáng mềm như đồ chơi (cây, lều, nhà, đá…) rồi render Cycles; (2) phủ hiệu ứng tilt-shift (dải giữa nét, trên dưới mờ, màu tươi) lên một video hay ảnh có sẵn. Dùng khi người dùng muốn "làm bằng Blender", "cây/đồ vật low-poly", "kiểu mô hình thu nhỏ / tilt-shift / miniature", "giống video hướng dẫn Blender", hoặc muốn nâng một video sa bàn đã có bằng Blender. Không dùng để dựng sa bàn pixel (đó là skill lam-sa-ban).
---

# Blender thu nhỏ (low-poly + tilt-shift)

> **Bản đóng gói (bộ skill-lam-video).** Skill này chép nguyên văn từ máy của tác giả. Đường dẫn kiểu `D:\Dự Án Claude\…`, `Xưởng Phim\…`, `Làm Video cùng Claude\…`, `C:\Users\PC\…` và tên công cụ của Claude Code là của máy gốc. Đọc `../tai-lieu-chung/DOC_TRUOC.md` để biết chúng nằm đâu trong bộ này, nơi lưu sản phẩm ở máy mới và công cụ thay thế.

Nói tiếng Việt đơn giản, người dùng là tay ngang. Mọi thứ chạy bằng Blender **nền** (`-b`), không cần mở giao diện.

- Blender: `C:\Program Files\Blender Foundation\Blender 5.2\blender.exe` (bản 5.2, API compositor mới, xem "Lưu ý API").
- Bộ mẫu đã chạy thử, ở `mau/` cạnh file này:
  - `cay.py`: một cây low-poly (người dùng đã duyệt 2026-11-04, ảnh `cay_mau.png`).
  - `thu_nho.py`: hiệu ứng tilt-shift cho video/ảnh có sẵn.
- Nguồn kỹ thuật: video YouTube "Create Simple Miniature Effect Blender 4.3" (người dùng gửi). Ba ý chính: độ sâu trường ảnh nông, nhìn từ trên cao như ngắm mô hình, màu tươi và tương phản như đồ chơi.
- Lưu sản phẩm ở `D:\Dự Án Claude\Làm Video cùng Claude\Các Video\<Tên>\`. **Không lưu vào ổ C.**

## A. Dựng đồ vật low-poly

1. Tạo thư mục, chép `mau/cay.py`, sửa theo ý người dùng.
2. Chạy: `blender -b --factory-startup --python cay.py -- "<đường dẫn ảnh ra>.png"` (Cycles 96 mẫu, khoảng 1 phút).
3. **Tự xem ảnh trước khi gửi** (Read). Chỉnh rồi chạy lại. Gửi bằng SendUserFile.

Công thức đã duyệt (giữ nguyên nếu người dùng không đòi khác):
- Tán lá: `ico_sphere` **subdivisions=2**, kéo dãn (thân cao ~0,55 × 1,15), rung đỉnh ±0,05, **flat shading** (tắt `use_smooth`). Một khối chính và 1–2 khối phụ nhỏ hơn, sáng hơn.
- Màu trơn, độ nhám 0,8: lá đậm (0,07; 0,30; 0,05), lá nhạt (0,13; 0,42; 0,07), thân trắng ngà (0,93; 0,90; 0,84). Không texture.
- Mặt đất **cùng màu nền** (0,36; 0,50; 0,25), world cùng màu, cường độ 0,8, nên vật như đặt trên bàn.
- Đèn Sun năng lượng 2,6, góc 12° (bóng mềm), màu hơi ấm.
- Camera 85 mm, nhìn chéo từ trên, bật DoF f/2.8, lấy nét vào giữa vật.
- Màu: **Standard + Medium High Contrast**. AgX làm màu bạc và nhạt.
- Bài học: subdivisions=1 trông như pha lê. Nền xanh quá sáng thì chói. Camera gần quá thì cắt mất ngọn cây.

Mở rộng (chưa làm thử): cây thông = vài hình nón xếp chồng; nhiều cây = lặp với kích thước, màu, vị trí ngẫu nhiên (seed cố định); lều, nhà, đá = khối cơ bản + flat shading. Muốn hiệu ứng thu nhỏ cho cảnh nhiều vật thì thêm phần B lên ảnh render.

## B. Phủ hiệu ứng tilt-shift lên video hoặc ảnh có sẵn

1. Chép video vào thư mục làm việc (vd `goc.mp4`), chép `mau/thu_nho.py`.
2. **Thử 1 khung trước**: `blender -b --factory-startup --python thu_nho.py -- "<video>" "<thư mục thu>" 150 150`. Ghép ảnh trước/sau cạnh nhau bằng ffmpeg `hstack`, tự xem, chỉnh thông số ở đầu file.
3. Chạy cả video **ở chế độ chạy nền** (`run_in_background`): bỏ 2 số khung cuối, ra thư mục `khung/`. 600 khung 1080p mất vài phút.
4. Ghép kèm tiếng gốc: `ffmpeg -framerate 30 -i khung/%04d.png -i goc.mp4 -map 0:v -map 1:a? -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a copy -shortest <ra>.mp4`. Làm thêm một video so sánh trước/sau (`hstack`). Kiểm tra khung 1, 300, 600 khác nhau (video có chuyển động thật).

Thông số đã duyệt cho **sa bàn pixel** (video sa bàn torii, 2026-11-04): SHARPEN 0,08 · SHADOW 0,05 · dải nét y = 0,5, cao 0,30 · làm mềm viền 220 px · mờ 12 px · bão hòa 1,08 · tương phản +3. Video hướng dẫn gợi ý sharpen ~0,3, shadow 0,1–0,2, nhưng **trên ảnh pixel sẽ gắt và nổi hạt**. Với ảnh pixel chỉ để phần mờ trên dưới làm việc chính. Với render 3D trơn thì dùng gần mức của video.

Lưu ý quan trọng: hiệu ứng **không đổi được chất liệu**. Sa bàn pixel vẫn là pixel. Muốn chất liệu "hoạt hình trơn" như video hướng dẫn thì phải dựng lại bằng mẫu 3D (phần A).

## Lưu ý API Blender 5.2 (đã kiểm)
- Compositor: `t = bpy.data.node_groups.new(name, "CompositorNodeTree")`, `t.interface.new_socket("Image", in_out='OUTPUT', socket_type='NodeSocketColor')`, `scene.compositing_node_group = t`, đầu ra là `NodeGroupOutput`. **Không còn** `scene.node_tree`, `CompositorNodeComposite`, `CompositorNodeMixRGB`.
- Trộn ảnh: `ShaderNodeMix` với `data_type='RGBA'`: inputs[0] = Factor, inputs[6] = A, inputs[7] = B, outputs[2] = Result.
- Các tùy chọn giờ là socket: Filter `inputs["Type"]` ("Diamond Sharpen", "Shadow"), `inputs["Factor"]`. Blur `inputs["Size"]` (vector px). BoxMask `inputs["Position"]`, `inputs["Size"]`.
- Video làm đầu vào: `img = bpy.data.images.load(path); img.source='MOVIE'`, node Image đặt `frame_duration`, `frame_start=1`. Đặt `view_transform='Standard'` để giữ đúng màu gốc. Cần có một camera (Workbench) để `render(animation=True)` chạy.

## Luật
- Hỏi trước khi tải gì về. Không tải vào ổ C.
- Chỉ dùng tài sản có giấy phép rõ (kho `Tài Nguyên Mở`). Đồ vật Claude tự dựng bằng code thì không vướng giấy phép.
- Commit trong thư mục video nếu thư mục đó có git. Không commit `khung/` (hàng trăm PNG).
