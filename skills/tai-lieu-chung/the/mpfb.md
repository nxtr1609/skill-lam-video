# MPFB 2 (MakeHuman Plugin For Blender)

- **Loại:** plugin Blender + mô hình 3D người
- **Nguồn:** https://extensions.blender.org/add-ons/mpfb/ · tài liệu https://static.makehumancommunity.org/mpfb/docs/getting_started.html
- **Tác giả / chủ sở hữu:** Joel Palmius, MakeHuman Community
- **Ghi nhận:** 2026-11-11 · **Kiểm giấy phép lần cuối:** 2026-11-11

## Nó là gì
Tiện ích tạo người cho Blender (kế thừa MakeHuman): một lệnh ra thân người có thể chỉnh tuổi, giới, dáng mặt. Gói "makehuman system assets" thêm da, mắt, răng, lưỡi, lông mi, lông mày, tóc, quần áo.

## Dùng khi nào
Cần một hình người/đầu người làm nền (video, game, tham chiếu tỉ lệ). Lưới mặt thưa và da ảnh 2K — cận cảnh thì phải tự làm thêm chi tiết (mắt, lỗ chân lông, môi).

## Giấy phép
- Mã: GPL-3.0-or-later (trang Extensions). Tài sản lõi: CC0 — https://static.makehumancommunity.org/about/license.html ("All core assets are shared under Creative Commons, CC0… nor give attribution").
- Gói system assets: mọi dòng trong bảng gói ghi CC0.
- Bán được: Có (FAQ "Can I sell models made with MPFB?" → "Yes"). Ghi công: không bắt buộc; câu lịch sự: `Character base: MPFB / MakeHuman Community (CC0)`.
- Copyleft: chỉ với mã plugin, không lan sang hình/video/mẫu xuất ra.
- Khai báo AI: Không.
- Cờ đỏ: các gói tài sản *khác* của cộng đồng có thể là CC-BY — kiểm từng gói.

## Dung lượng và cách tải
- Plugin 43,8 MB: trong Blender `bpy.ops.extensions.package_install(repo_index=0, pkg_id="mpfb")` (kho extensions.blender.org, cần bật online access).
- Gói system assets 267 MB: https://files2.makehumancommunity.org/asset_packs/makehuman_system_assets/makehuman_system_assets_cc0.zip

## Cách dùng với engine
Blender 4.2+ (đã chạy trên 5.2.1). Tạo người: `bpy.ops.mpfb.create_human()`. Dữ liệu người dùng mặc định nằm ở ổ C (`%APPDATA%\Blender Foundation\Blender\5.2\extensions\.user\blender_org\mpfb`); muốn để gói ở ổ D thì giải nén rồi trỏ tuỳ chọn `mpfb_second_root` tới thư mục `data`.

## Trên máy
- Plugin: cài trong Blender 5.2 (2026-11-11).
- Gói system assets: `Đã Tải\mpfb\` (2026-11-11).

## Kinh nghiệm đã dùng
- Video "Cận Cảnh Mắt Môi" (Làm Video cùng Claude) — xem README của video đó.
