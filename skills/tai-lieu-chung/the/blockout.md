# Blockout (shrimbly/blockout)

- **Là gì:** một "sân khấu 3D" chạy trong trình duyệt (three.js). Claude Code điều khiển nó bằng lời: dựng bối cảnh từ khối hộp và hình nộm người, đặt máy quay, chia shot, đặt chuyển động camera và đường gia tốc, rồi xuất **một file MP4 làm video tham chiếu** cho Seedance, Veo, Kling (reference-to-video). Cùng mục đích với skill `blender-tham-chieu-seedance` (animatic), nhưng nhẹ hơn Blender và Claude điều khiển trực tiếp.
- **Nơi tải:** https://github.com/shrimbly/blockout (tác giả Willie, @shrimbly). Kho mới (tạo 11/11/2026), 137 sao, cập nhật gần như mỗi ngày. Chưa tải về.
- **Giấy phép:** MIT (dòng bản quyền chỉ ghi "Copyright (c) 2026", không có tên). Được dùng, sửa, dùng thương mại; khi phát tán lại code thì giữ file LICENSE. Đi kèm: three.js 0.187 (MIT) và mediabunny 1.65 (MPL-2.0: sửa file của mediabunny rồi phát tán thì phải công khai phần sửa; chỉ dùng thì không sao).
- **Câu ghi công:** `Previs blockout: Blockout by Willie (shrimbly), MIT · three.js (MIT)`. Video tham chiếu không xuất hiện trong phim, nên ghi để cảm ơn chứ không bắt buộc.
- **Kiểm:** 28/11/2026, đọc README, LICENSE, package.json, hooks, công thức Seedance trên GitHub.

## Làm được gì
- Chat để dựng: "cắt nhanh quanh anh ta và chiếc xe theo nhịp, rồi cẩu máy chậm lên cao".
- Camera: đặt khung hình rồi bấm `K` để ghi lại khung đó tại vị trí đang đứng trên dòng thời gian (giống chụp một tấm "điểm mốc", máy tự đi giữa các mốc); có sẵn kiểu di chuyển máy, vẽ đường gia tốc, "shudder" (rung máy), nhiều shot dùng chung một bối cảnh, cắt theo nhịp nhạc.
- `canvas storyboard` ghép khung thành ảnh tổng hợp để duyệt; `canvas export` xuất MP4 (WebCodecs, cần `ffmpeg` nếu trình duyệt chỉ mã hóa được VP9).
- Tùy chọn: chạy qua ComfyUI hoặc Comfy Cloud với node Seedance 2.5 (**tốn tín dụng Comfy**). Người dùng đang tạo qua Pollo/Higgsfield, nên chỉ cần xuất MP4 rồi tự tải lên.

## Cần gì
- Node 20+ và Chrome/Edge. Máy có ffmpeg.
- Cài dạng plugin Claude Code (`/plugin marketplace add shrimbly/blockout` rồi `/plugin install blockout@blockout`), hoặc git clone + `npm install` + `node bin/canvas.mjs up` (mở http://127.0.0.1:5317).
- **Lưu ý khi cài plugin:** nó thêm 2 hook (Stop chờ tối đa 1 giờ, UserPromptSubmit) để phiên Claude lắng nghe khung chat trên canvas. Theo mô tả, hook không làm gì nếu canvas không chạy. Cách clone vào một thư mục riêng thì hook chỉ có tác dụng trong thư mục đó, an toàn hơn.

## Cách dùng với Xưởng Phim
Thay hoặc bổ sung cho bước dựng Blender trong `blender-tham-chieu-seedance`: dựng khối + hình nộm → đặt camera theo shot trong kịch bản → storyboard để duyệt → export MP4 → gửi kèm prompt (phần chữ vẫn viết theo `prompt-chien-dau-cat-canh` / `prompt-chien-dau-mot-mach`). Cần kiểm xem hình nộm có dấu hướng mặt (trước/sau) như bản Blender không.

## So với cách Blender đang dùng (28/11/2026, mới đọc tài liệu, chưa chạy thử)
- **Không đổi:** gần hết bài học trong `blender-tham-chieu-seedance` (Seedance chép mọi thứ nhìn thấy, hình nộm không tay chân, có dấu hướng, bản sạch không hiệu ứng, ánh sáng, số lượng, khối dặn trong prompt, bảng kiểm, báo giá). Các bài học này áp dụng cho mọi công cụ dựng.
- **Lợi:** xem trực tiếp trong trình duyệt, kéo camera bằng tay rồi bấm `K`; có sẵn kiểu máy (`orbit push crane dollyZoom truck…`), đường gia tốc, rung máy; nhiều shot trong một lần xuất; `canvas brief --timeline` **tự viết mô tả camera theo từng giây** để dán vào prompt (giảm lỗi video nói một đằng, chữ nói một nẻo); `canvas storyboard`.
- **Vướng:** hình nộm `person` có tay chân và tư thế, ngược với luật "không tay chân" → phải dùng `box`/`capsule` + `pyramid` làm dấu hướng (chưa rõ có ghép nhóm vật được không). Ánh sáng chỉ có `background`, `sun`, `fog` (chưa rõ có đèn điểm hay vật phát sáng không). Thư viện mẫu `mau/` phải làm lại. Kho mới, đổi mỗi ngày.

## Đã tải và chạy thử (28/11/2026)
- Đã clone vào `D:\Dự Án Claude\Xưởng Game\Tài Nguyên Mở\Đã Tải\blockout` (105 MB, có `node_modules`), Node 22. Bật bằng `node bin/canvas.mjs up --no-open`, rồi mở http://127.0.0.1:5317 trong trình duyệt của app. Tắt bằng `node bin/canvas.mjs down`.
- Cảnh thử `thu-mecha-dem` (lưu trong `scenes/saved/`): nền đêm + sương, hai mecha khối thân (trắng 9 m, đen 10 m), dấu hướng chóp xanh trước và ô đỏ sau, 2 shot (máy thấp chạy theo + rung máy; cắt sang góc qua vai rồi đi vòng). Xuất MP4 8,6 giây, 1280x720, H.264, 1,6 MB, mất vài giây. Video ở `scenes/exports/thu-mecha-dem-20261128-091505.mp4`.
- **Không có ghép nhóm vật:** thân, đầu và hai dấu hướng là 4 vật riêng; di chuyển thì phải ra cùng một lệnh `move` cho cả 4 (viết một hàm nhỏ là xong). **Quay người** sẽ làm dấu hướng lệch, vì mỗi vật quay quanh tâm của nó → muốn quay thì phải tính lại vị trí dấu hướng, hoặc thay bằng mô hình `.glb` tự làm (thân + dấu hướng liền một khối).
- `canvas brief --timeline` in ra mô tả camera và vật di chuyển theo từng giây, dùng tốt làm nháp cho prompt.
- Gặp lỗi khi dựng: shot mới mặc định nhận nhịp hành động nối từ cuối shot trước, và `--blank` để lại một khóa camera thừa → phải `shot-set --start` và `key-rm`. Lần đầu đặt camera góc qua vai bị nằm lọt trong thân mecha → nên xem storyboard trước rồi mới xuất.
