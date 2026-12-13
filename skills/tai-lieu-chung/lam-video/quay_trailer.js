// Quay các cảnh trailer Thock Garden từng khung (30 khung/giây), chỉ lấy bàn phím 3D.
// Chạy trong trang game mở qua máy chủ quay (cổng 8791), viewport 1920×1080: quayTrailer(); theo dõi window.QUAY_TT.
// Khung ảnh và lịch tiếng gõ (am.json) ghi vào thư mục video Trailer Thock Garden/khung.
window.quayTrailer = async (chi) => {   // chi: danh sách số cảnh muốn quay lại (bỏ trống = quay hết)
  const FPS = 30, B = BanPhim3D, W = 1920, H = 1080;
  window.QUAY = { t: 1000 }; AmThanh.khoiTao();
  const c2 = document.createElement('canvas'); c2.width = W; c2.height = H; const x = c2.getContext('2d');
  let T = 0, stt = 0; const am = [];
  const buoc = () => { T += 1 / FPS; QUAY.t = 1000 + T; B.buocKhung(1 / FPS, T); };
  const cam = (m, r, th, ph) => { const n = B.nhin; n.daChinh = true; n.muc.set(m[0], m[1], m[2]); n.r = r; n.theta = th; n.phi = ph; B.datMay(); };
  const tron = (a, b, k) => a + (b - a) * k, go = (s, tuF = 2, cach = 3) => [...s].map((c, i) => [tuF + i * cach, c === ' ' ? 'Space' : 'Key' + c.toUpperCase()]);
  CD.gocNhin = '60'; CD.thuPhong = 100; CD.loaiPhim = 'slime'; CD.mauSlime = 'ocean'; CD.led = 'tat'; B.doiLoai(); B.renderer.setPixelRatio(1); dispatchEvent(new Event('resize')); B.veGoc();
  const R0 = B.nhin.r, PH0 = B.nhin.phi, GOC = [0, -0.1, 0.05];
  const SLIME = { loaiPhim: 'slime', mauSlime: 'ocean', led: 'tat' }, VUON = { loaiPhim: 'kinh', phongCach: 'vuon', led: 'tat' };
  const CANH = [
    { n: 24, cd: SLIME, a: [[-4.6, .2, .2], 6.5, -.25, .7], b: [[-4.6, .2, .2], 5.6, -.25, .7], go: [[2, 'KeyA'], [8, 'KeyS'], [14, 'KeyD'], [20, 'KeyF']] },
    { n: 22, cd: VUON, a: [[-4.8, .3, -.2], 4.6, .2, .85], b: [[-4.8, .3, -.2], 4, .2, .85], go: [[3, 'KeyW'], [11, 'KeyE'], [18, 'KeyD']] },
    { n: 22, cd: { loaiPhim: 'su', kieuSu: 'kintsugi', led: 'tat' }, a: [[-2, .2, 0], 7, -.1, .6], b: [[-2, .2, 0], 6.2, -.1, .6], go: [[4, 'KeyG'], [12, 'KeyH'], [18, 'KeyJ']] },
    { n: 22, cd: { loaiPhim: 'su', kieuSu: 'matchuoc', led: 'tat' }, a: [[-3.8, .2, -1.4], 6.5, .25, .7], b: [[-3.8, .2, -1.4], 5.8, .25, .7], go: [[3, 'Digit3'], [10, 'Digit5'], [17, 'Digit7']] },
    { n: 40, cd: VUON, a: [[-2, .3, -.2], 6.5, -.15, .8], b: [[2, .3, -.2], 6.5, -.15, .8], go: [[10, 'KeyR'], [28, 'KeyU']] },
    { n: 25, cd: { loaiPhim: 'kinh', phongCach: 'bien', led: 'tat' }, a: [[-4, .3, 0], 5.5, .2, .8], b: [[-2, .3, 0], 5.5, .2, .8], go: [[12, 'KeyS']] },
    { n: 25, cd: { loaiPhim: 'kinh', phongCach: 'dong', led: 'tat' }, a: [[2, .3, 0], 5.5, -.2, .8], b: [[4, .3, 0], 5.5, -.2, .8], go: [[12, 'KeyK']] },
    { n: 40, cd: { loaiPhim: 'slime', mauSlime: 'ocean', led: 'cauVong' }, a: [[-2, .2, .2], 7, 0, .5], b: [[-2, .2, .2], 6.2, 0, .5], go: go('keyboard happy', 1, 3) },
    { n: 35, cd: { loaiPhim: 'slime', mauSlime: 'ocean', led: 'cauVong' }, a: [GOC, R0 * .78, 0, .6], b: [GOC, R0 * .72, 0, .6], go: go('typing all day', 1, 2) },
    { n: 45, cd: { loaiPhim: 'slime', mauSlime: 'ocean', led: 'cauVong' }, xoay: true, go: [] },
    { n: 60, cd: { loaiPhim: 'slime', mauSlime: 'ocean', led: 'tat' }, a: [[0, -0.1, -1.3], R0 * 1.24, 0, PH0], b: [[0, -0.1, -1.3], R0 * 1.2, 0, PH0], go: [] },
  ];
  const tong = CANH.reduce((s, c) => s + c.n, 0);
  let fTong = 0;
  for (const [i, c] of CANH.entries()) {
    if (chi && !chi.includes(i)) { stt += c.n; fTong += c.n; continue; }
    Object.assign(CD, c.cd); B.doiLoai();
    const dat = (k, f) => {
      if (c.xoay) cam(GOC, R0 * .85, .75 * Math.sin(f / 45 * Math.PI * 3), PH0 + .25 * Math.sin(f / 45 * Math.PI * 2));
      else cam([tron(c.a[0][0], c.b[0][0], k), tron(c.a[0][1], c.b[0][1], k), tron(c.a[0][2], c.b[0][2], k)], tron(c.a[1], c.b[1], k), tron(c.a[2], c.b[2], k), tron(c.a[3], c.b[3], k));
    };
    dat(0, 0); for (let i = 0; i < 50; i++) buoc();   // để các nút đứng yên sau khi đổi cảnh
    const tha = [];
    for (let f = 0; f < c.n; f++) {
      dat(f / Math.max(1, c.n - 1), f);
      for (const [g, ma] of c.go) if (g === f) { B.giu(ma, true); B.nhan(ma, 'dung'); tha.push([f + 3, ma]); am.push({ f: fTong + f, ma, loai: CD.loaiPhim }); }
      for (const [g, ma] of tha) if (g === f) B.giu(ma, false);
      buoc();
      x.fillStyle = '#1f2a2b'; x.fillRect(0, 0, W, H); x.drawImage(B.renderer.domElement, 0, 0, W, H);
      const blob = await new Promise(r => c2.toBlob(r, 'image/jpeg', .93));
      await fetch(`/trailer/${String(stt++).padStart(4, '0')}.jpg`, { method: 'POST', body: blob });
      window.QUAY_TT = `${stt}/${tong}`;
    }
    fTong += c.n;
  }
  if (!chi) await fetch('/trailer/am.json', { method: 'POST', body: JSON.stringify(am) });
  window.QUAY = null; window.QUAY_TT = 'xong ' + stt;
};
