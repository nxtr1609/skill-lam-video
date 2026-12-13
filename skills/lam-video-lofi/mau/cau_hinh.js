// Cấu hình riêng cho một ảnh — AI điền file này sau khi nhìn ảnh có lưới (xem HUONG_DAN_CHO_AI.md).
// Toạ độ là điểm ảnh trên ảnh GỐC (x sang phải, y xuống dưới). Mục nào không cần thì xoá hoặc để null.
// Ví dụ dưới đây là cảnh "ga tàu bỏ hoang trong rừng mưa" (ảnh 1774×887).
const CAU_HINH = {
  anh: 'phong.png',
  oy: 70,          // cắt khung 21:9 từ dòng này (bỏ trống = cắt giữa ảnh)
  T: 20,           // độ dài một vòng lặp (giây)
  tiLe: '21:9',    // '21:9' (2560×1080, rộng như phim) hoặc '16:9' (1920×1080, đầy màn hình YouTube)

  // vùng nước: gợn sóng, bóng phản chiếu lay. bien = độ lệch (điểm ảnh), 2–3 là vừa
  nuoc: [{ x0: 0, y0: 640, x1: 1774, y1: 748, bien: 2.5 }],
  // hộp KHÔNG được xê dịch (người, cọc, cột đèn dưới nước, cây cỏ đã có hiệu ứng riêng): [x, y, rộng, cao]
  chua: [[1380, 672, 125, 120], [1190, 722, 220, 64], [0, 672, 340, 215], [1486, 696, 288, 191]],

  // uốn theo cột dọc (cá, cờ, dải giấy treo): bien nhỏ nếu phía sau có nhà cửa nhiều chi tiết
  uonCot: [{ x0: 1455, x1: 1605, y0: 318, y1: 392, bien: 2, nhip: 4 }],
  // lay theo hàng ngang, ngọn lắc gốc đứng (dương xỉ, bụi cỏ, rèm)
  layHang: [{ x0: 0, x1: 340, y0: 672, y1: 887, bien: 4, nhip: 3 }, { x0: 1486, x1: 1774, y0: 696, y1: 887, bien: 4, nhip: 3 }],

  // đèn ấm tự tìm trên ảnh. sang = độ sáng quầng (0,1–0,2; quá 0,3 là chói). nhapNhay: đèn nhỏ nhấp nháy riêng
  den: { sang: 0.16, nhapNhay: true },
  // vật tự phát sáng sẵn trong ảnh (cá phát sáng, quả cầu…): thở sáng nhẹ
  toaSang: null,
  // biển neon: khoanh từng biển; chop:true = thỉnh thoảng chập chờn
  neon: [{ x0: 1000, x1: 1100, y0: 130, y1: 300, chop: true }],
  // đèn bật/tắt: tâm, bán kính, chu kỳ (giây), màu quầng
  denChop: [{ x: 1276, y: 337, r: 7, chuKy: 2, rgb: '255,60,40' }],

  // hoa/lá rơi: các tán cây [x0, x1, y0, y1], gio 1 = sang phải, -1 = sang trái, dat = mặt đất (y)
  hoa: { nguon: [[650, 860, 200, 420], [110, 320, 280, 460]], so: 40, gio: 1, dat: 660, mau: ['#e8b4cc', '#c98aa8'] },
  mua: { so: 420, manh: 1, xien: 0.08 },   // bỏ nếu cảnh không mưa
  gonMua: { so: 80 },                       // vòng gợn trên các vùng nước
  suong: { manh: 0.1, y: 40 },              // sương trôi (rừng, núi, sáng sớm)
  sao: null,                                // { so: 60, vung: [{ x0, x1, y0, y1 }] } cho trời đêm quang
  bui: null,                                // { so: 80, vung: [...], mau: '#9fdcff' } bụi sáng quanh vật kỳ ảo
};
