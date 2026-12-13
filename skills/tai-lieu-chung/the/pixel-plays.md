# Pixel Plays — 5 mini-game pixel isometric trên web

- **Loại:** code (game mẫu + bộ dựng hình pixel tự viết, JavaScript)
- **Nguồn:** https://github.com/amirmushichge/pixel-plays · chơi thử: https://pixel-plays-ruby.vercel.app/
- **Tác giả / chủ sở hữu:** Amir Mushich (x.com/AmirMushich), ý tưởng của abhi (x.com/awwbhi2). Phong cách tham khảo "Small plays" của shawn. (README nói không chép tài sản hay chủ đề).
- **Ghi nhận:** 2026-11-01 · **Kiểm giấy phép lần cuối:** 2026-11-01

## Nó là gì
5 game nhỏ dạng "sa bàn" pixel nhìn chéo (isometric) trong trình duyệt: Balote (lăn bi bocce với máy), Stari Most (nhảy cầu), Rooftop Laundry (phơi đồ trên sân thượng), Tie-Break (tennis sân đất nện với máy), Mini Ramp (trượt ván). Không dùng engine, không thư viện, **không có ảnh sprite nào**: mọi thứ vẽ bằng bộ dựng hình phần mềm tự viết (`engine.js`): camera, bộ đệm độ sâu, tô bóng theo dải màu, dithering Bayer, bóng đổ cứng, viền.

Quy tắc hình ảnh đáng học: khung vẽ 360×280, camera trực giao nghiêng 30°, dithering Bayer, bóng đổ cứng, viền dithered. Mỗi game chỉ khai báo `groundColor`, `bake`, `update`, `draw`.

## Dùng khi nào
- **Làm game nhỏ nhẹ cùng phong cách (người dùng đang định làm, 2026-11-01):** `engine.js` dùng chung cho cả 5 game, mỗi game chỉ viết 4 phần (`groundColor`, `bake`, `update`, `draw`). Có thể giữ `engine.js` + `shell.js` rồi viết game mới của mình theo cùng khuôn (MIT cho phép, giữ dòng bản quyền). Game web lên Steam được nếu đóng gói thành app máy tính (Electron / NW.js / Tauri). Cần đọc kỹ `engine.js` trước khi dựa vào.
- **Tham khảo phong cách** pixel isometric "sa bàn tí hon" và ý tưởng game nhỏ, vui, một màn hình.
- Học cách tạo đồ họa pixel mà không cần vẽ sprite (dựng 3D đơn giản rồi tô dither).
- **Không phải kho tài sản:** không có sprite, tilemap hay mẫu 3D để đưa vào Godot. Muốn có phong cách này trong Godot thì làm lại bằng shader (dither Bayer + bảng màu hạn chế + camera trực giao).

## Giấy phép
- Code: **MIT** (https://github.com/amirmushichge/pixel-plays/blob/main/LICENSE), "Copyright (c) 2026 Amir Mushich".
- Bán được: **Có** (phần code).
- Ghi công: giữ thông báo MIT nếu dùng lại code.
- Copyleft / mở mã: Không.
- Khai báo AI (Steam): code không cần. Nhạc là AI (Suno), nhưng dù sao cũng không được dùng.
- Cờ đỏ:
  - 🚩 **Nhạc `.mp3` trong mỗi thư mục game không thuộc MIT.** Làm bằng Suno, tác giả ghi rõ không cho dùng ngoài dự án này (`MUSIC.md`). **Không dùng.**
  - Đừng sao chép nguyên 5 game rồi bán: dùng code làm nền thì được, nhưng nên làm game của riêng mình.
  - Repo rất mới (2 commit, 2026-10-31, viết cùng AI), chưa kiểm toàn bộ `engine.js`.

## Dung lượng và cách tải
- Nhỏ: vài file JS/HTML + 5 file mp3 (chưa rõ dung lượng, ước vài MB).
- Chạy thử (cần Node, không cài gì thêm): `git clone https://github.com/amirmushichge/pixel-plays`, rồi `node serve.mjs`, mở http://127.0.0.1:5300/. Hoặc chơi luôn trên link Vercel. `serve.mjs` đã đọc: máy chủ tĩnh đơn giản, không tải hay chạy gì lạ.

## Cách dùng với engine
- Web: chạy thẳng.
- Godot: không nhập được. Chỉ mang ý tưởng: shader dither Bayer, dải tô bóng hạn chế, camera Orthogonal nghiêng 30°, độ phân giải thấp (SubViewport 360×280, phóng to không làm mờ).

## Trên máy
Đã tải 2026-11-01 (commit `0c2a70f`, 24 MB gồm .git) vào `Xưởng Game\Tài Nguyên Mở\Đã Tải\pixel-plays`. Chạy thử: `node serve.mjs` trong thư mục đó → http://127.0.0.1:5300/.

**Đọc kỹ 2026-11-01 (cho Lakeside):**
- `engine.js` (344 dòng): **không phải engine đầy đủ**, chỉ là bộ hàm vẽ dùng chung đặt thành biến toàn cục: chiếu trực giao (`project`/`unproject` — đổi vị trí chuột ra tọa độ mặt đất), `sphere`/`capsule`/`box`, bóng đổ (`castShadow`/`applyShadows`), viền (`shadeEdges`), cỏ và lá lay theo gió (`growGrass`/`growTree`/`drawTufts`/`drawLeaves`), người (`figure`), mũi tên chỉ (`drawArrow`), phóng to khung (`fit`). Khung 360×280 cố định.
- **Không có:** vòng lặp khung hình, vẽ nước, vẽ chữ, âm thanh — mỗi game tự viết trong `index.html` của nó (`bake()` vẽ cảnh tĩnh một lần, `frame()` mỗi khung). `stari-most/index.html` có sông + bãi + màu nước → tham khảo cho mặt hồ.
- An toàn: không tải mạng, không `eval`, không đọc file. `serve.mjs` chỉ phục vụ file tĩnh trong thư mục.
- File `engine.js` **không có dòng bản quyền ở đầu** → khi chép phải tự thêm thông báo MIT.
- `shell.js`: menu 5 game + tự phát mp3 + dòng credits; cần phần tử `#mute`. Gắn chặt với 5 game mẫu → game mới nên tự viết vỏ riêng.

## Kinh nghiệm đã dùng
- Lakeside (2026-11-01): đang dùng `engine.js` làm nền.
