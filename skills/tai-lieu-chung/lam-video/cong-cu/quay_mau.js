// Kịch bản quay trailer — chạy trong trang game do trailer/may_chup.mjs phục vụ (http://127.0.0.1:5320/).
// Dừng vòng lặp tự chạy, rồi tự điều khiển từng khung hình (30 khung/giây), chụp khung vẽ 480×360 và gửi
// về máy chủ để ghi PNG. Mỗi cảnh quay trả về khung cắt (crop) 16:9 để ghép video bằng ffmpeg.
window.requestAnimationFrame = () => 0;
const FPS = 30, DT = 1 / FPS;
const ketQua = {};

// chụp đồng bộ (toDataURL) và gửi theo lô 45 khung — tab bị ẩn thì việc chờ bất đồng bộ rất chậm
async function quay(canh, giay, moiKhung, veThem) {
  const n = Math.round(giay * FPS);
  let lo = [], dau = 0;
  for (let k = 0; k < n; k++) {
    if (moiKhung) moiKhung(k / n, k);
    update(DT); draw();
    if (veThem) veThem(k / n, k);
    lo.push(canvas.toDataURL('image/png'));
    if (lo.length === 45 || k === n - 1) {
      await fetch(`/lo/${canh}/${dau}`, { method: 'POST', body: JSON.stringify(lo) });
      dau = k + 1; lo = [];
    }
  }
}
// khung cắt 16:9 quanh một điểm thế giới (rộng w điểm ảnh khung vẽ)
function khungQuanh(x, y, w) {
  const p = projW(x, y, 0), h = Math.round(w * 9 / 16);
  return { x: Math.round(clamp(p.sx - w / 2, 0, W - w)), y: Math.round(clamp(p.sy - h / 2, 0, H - h)), w, h };
}
const RONG = { x: 0, y: 50, w: 480, h: 270 };
function chuan(canh, gioBatDau) {
  if (canhMa !== canh) doiCanh(canh); else { huyKeo(); bait = null; cast.phase = 'idle'; }
  rot = 0; bake();
  Object.assign(CD, { xemTam: false, hienDuongQuang: true, ngamKeoNguoc: false, dungThoiGian: true, rungManHinh: false, thoiGianPhanUng: 99, thoiTietTuDoi: false, soCa: 5 });
  datGio(gioBatDau); datThoiTiet('nang'); mucMua = 0; mucMay = 0;
  taoCa();
  for (let k = 0; k < 90; k++) update(DT); // cho cá bơi tản ra
}
function chuotTai(x, y) {
  const r = canvas.getBoundingClientRect(), p = projW(x, y, 0);
  return [r.left + p.sx / W * r.width, r.top + p.sy / H * r.height];
}

async function quayHet() {
  // 1. Tiêu đề: hồ lúc bình minh, trời sáng dần
  chuan('ho', 5.6);
  await quay('c01_tieu_de', 5, u => datGio(5.6 + u * 1.8));
  ketQua.c01_tieu_de = RONG;

  // 2. Hồ giữa ngày
  chuan('ho', 10);
  await quay('c02_ho', 4);
  ketQua.c02_ho = RONG;

  // 3. Quăng mồi, cá lại gần, cá cắn (cận cảnh)
  chuan('ho', 9.5);
  const dich = [lerp(SEAT.x, LAKE.x, .55), lerp(SEAT.y, LAKE.y, .55)];
  let ca = null;
  await quay('c03_quang', 7, (u, k) => {
    const t = k / FPS;
    if (k === 15) batDauNgam(...chuotTai(SEAT.x - 1, SEAT.y + 1));
    if (cast.phase === 'aim' && k <= 45) {
      const v = (k - 15) / 30;
      ngam(...chuotTai(lerp(SEAT.x - 1, dich[0], v), lerp(SEAT.y + 1, dich[1], v)));
    }
    if (k === 50) quang();
    if (bait && !ca) { // một con cá lượn tới
      ca = fish[0];
      ca.x = bait.x - 2.6; ca.y = bait.y + 1.2; ca.state = 'toi'; ca.timer = 0;
      for (const f of fish.slice(1)) if (Math.hypot(f.x - bait.x, f.y - bait.y) < 4) { f.x += 6; f.y -= 3; }
    }
    if (ca && ca.state === 'cho') ca.timer = 99;
    if (t > 5.3 && keo.phase === 'none' && ca && bait) caCan(ca);
  });
  ketQua.c03_quang = khungQuanh(lerp(SEAT.x, dich[0], .55), lerp(SEAT.y, dich[1], .55), 300);
  huyKeo(); bait = null;

  // 4. Sông
  chuan('song', 9);
  await quay('c04_song', 5);
  ketQua.c04_song = khungQuanh(LAKE.x, LAKE.y, 400);

  // 5. Biển (cầu gỗ)
  chuan('bien', 15.5);
  await quay('c05_bien', 5);
  ketQua.c05_bien = khungQuanh(lerp(SEAT.x, LAKE.x, .4), lerp(SEAT.y, LAKE.y, .4), 360);

  // 6. Băng: cá dưới băng quanh các lỗ khoét
  chuan('bang', 11);
  CANH_VE.bang.lo.slice(0, 4).forEach((l, i) => { if (fish[i]) { fish[i].x = l.x + 1; fish[i].y = l.y - .5; } });
  await quay('c06_bang', 5);
  ketQua.c06_bang = khungQuanh(lerp(SEAT.x, LAKE.x, .35), lerp(SEAT.y, LAKE.y, .35), 400);

  // 7. Hoàng hôn → đêm trên hồ (đom đóm, trăng)
  chuan('ho', 17.2);
  await quay('c07_dem', 6, u => datGio(17.2 + ease(u) * 4.6));
  ketQua.c07_dem = RONG;

  // 8. Mưa
  chuan('ho', 13);
  datThoiTiet('mua'); mucMua = 1; mucMay = 1;
  await quay('c08_mua', 4.5, () => { mucMua = 1; mucMay = 1; });
  ketQua.c08_mua = khungQuanh(LAKE.x * .6 + SEAT.x * .4, LAKE.y * .6 + SEAT.y * .4, 360);
  datThoiTiet('nang'); mucMua = 0; mucMay = 0;

  // 9. Các loài cá hiện ra lần lượt (vẽ đè lên khung vẽ)
  const hinh = LOAI_CA.map(l => { const c = document.createElement('canvas'); veHinhCa(c, l, false); return c; });
  chuan('ho', 10);
  await quay('c09_ca', 5.5, null, u => {
    ctx.fillStyle = 'rgba(244, 239, 230, .9)';
    ctx.fillRect(0, 50, 480, 270);
    ctx.imageSmoothingEnabled = false;
    const hien = Math.min(LOAI_CA.length, Math.floor(u * 1.4 * LOAI_CA.length));
    for (let i = 0; i < hien; i++) {
      const cot = i % 7, hang = i / 7 | 0;
      ctx.drawImage(hinh[i], 20 + cot * 64, 112 + hang * 52, 56, 28);
    }
  });
  ketQua.c09_ca = RONG;

  // 10. Kết: hồ lúc chiều yên ả
  chuan('ho', 16.3);
  await quay('c10_ket', 5.5, u => datGio(16.3 + u * .6));
  ketQua.c10_ket = RONG;
  return ketQua;
}
