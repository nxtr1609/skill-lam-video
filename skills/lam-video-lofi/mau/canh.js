// Bộ máy cách A: ảnh nền AI + chuyển động phủ lên bằng code. KHÔNG cần sửa file này —
// mọi thứ riêng của từng ảnh nằm trong cau_hinh.js (toạ độ đo trên ảnh gốc, đơn vị điểm ảnh).
// Mọi chuyển động lặp tròn sau CAU_HINH.T giây, nên quay một vòng rồi nối đuôi là thành video dài.
'use strict';
const CH = CAU_HINH, T = CH.T || 20, FPS = 30, TAU = Math.PI * 2;
const canvas = document.getElementById('khung'), ctx = canvas.getContext('2d');
let W, H, AW, AH, OY;   // khung quay W×H (21:9), ảnh gốc AW×AH, dòng bắt đầu cắt OY

// ---------- tiện ích ----------
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function bam(x, y, s = 0) { let h = (x * 374761393 + y * 668265263 + s * 982451653) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; }
const kep = (v, a, b) => v < a ? a : v > b ? b : v;
const song = (t, n = 1, p = 0) => Math.sin(TAU * t / T * n + p);      // dao động lặp tròn trong T
const tuoi = (t, bd, ck) => ((t - bd) % ck + ck) % ck;                 // tuổi trong một chu kỳ sinh lại
const tron2 = v => Math.round(v / 2) * 2;                               // bám lưới 2 điểm ảnh cho ra chất pixel
function hcn(x, y, w, h, c) { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); }
function lop(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
const trongHop = (x, y, [a, b, w, h]) => x >= a && x < a + w && y >= b && y < b + h;
const biChua = (x, y) => (CH.chua || []).some(r => trongHop(x, y, r));

const anh = new Image();
anh.src = CH.anh;
const DEN = [], NEON = [];
let QUANG, SUONG = [];

// ---------- tự nhận diện trên ảnh ----------
function gomCum(luoi, GW, GH, nguong) { // gom các ô lưới sáng liền nhau thành cụm → [{x0,y0,x1,y1}] theo ô
  const da = new Uint8Array(GW * GH), cum = [];
  for (let k = 0; k < GW * GH; k++) {
    if (luoi[k] < nguong || da[k]) continue;
    const hang = [k]; da[k] = 1; const c = { x0: 1e9, y0: 1e9, x1: -1, y1: -1 };
    while (hang.length) {
      const q = hang.pop(), qx = q % GW, qy = q / GW | 0;
      c.x0 = Math.min(c.x0, qx); c.x1 = Math.max(c.x1, qx); c.y0 = Math.min(c.y0, qy); c.y1 = Math.max(c.y1, qy);
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = qx + dx, ny = qy + dy, n = ny * GW + nx;
        if (nx >= 0 && ny >= 0 && nx < GW && ny < GH && !da[n] && luoi[n] >= nguong) { da[n] = 1; hang.push(n); }
      }
    }
    cum.push(c);
  }
  return cum;
}
function chuanBi() {
  const c = lop(AW, AH), g = c.getContext('2d'); g.drawImage(anh, 0, 0);
  const d = g.getImageData(0, 0, AW, AH).data;
  const am = lop(AW, AH), ag = am.getContext('2d'), imA = ag.createImageData(AW, AH);
  const ne = lop(AW, AH), ng = ne.getContext('2d'), imN = ng.createImageData(AW, AH);
  const O = 6, GW = Math.ceil(AW / O), GH = Math.ceil(AH / O), luoiA = new Uint16Array(GW * GH);
  const vungNeon = (CH.neon || []), vungDen = CH.den && CH.den.vung;
  for (let y = 0; y < AH; y++) for (let x = 0; x < AW; x++) {
    const i = (y * AW + x) * 4, r = d[i], gg = d[i + 1], b = d[i + 2];
    // đèn ấm: sáng, ngả cam vàng (cửa sổ, đèn lồng, đèn đường)
    if (CH.den && r > 175 && gg > 115 && r - b > 65 && (!vungDen || vungDen.some(v => x >= v.x0 && x < v.x1 && y >= v.y0 && y < v.y1))) {
      imA.data.set([r, gg, b, 255], i); luoiA[(y / O | 0) * GW + (x / O | 0)]++;
    }
    // neon: sáng, rực màu, chỉ trong vùng đã khoanh
    const mx = Math.max(r, gg, b), mn = Math.min(r, gg, b);
    if (mx > 190 && mx - mn > 100 && vungNeon.some(v => x >= v.x0 && x < v.x1 && y >= v.y0 && y < v.y1)) imN.data.set([r, gg, b, 255], i);
  }
  ag.putImageData(imA, 0, 0); ng.putImageData(imN, 0, 0);
  QUANG = lop(AW, AH); const qa = QUANG.getContext('2d');
  qa.filter = 'blur(16px)'; qa.drawImage(am, 0, 0); qa.filter = 'blur(4px)'; qa.drawImage(am, 0, 0);
  // cụm nhỏ = đèn lồng, đèn đường → nhấp nháy riêng từng ngọn
  if (CH.den && CH.den.nhapNhay) for (const k of gomCum(luoiA, GW, GH, 5)) {
    const w = (k.x1 - k.x0 + 1) * O, h = (k.y1 - k.y0 + 1) * O;
    if (w < 12 || h < 12 || w > 60 || h > 72) continue;
    const s = { x: (k.x0 + k.x1 + 1) / 2 * O, y: (k.y0 + k.y1 + 1) / 2 * O, r: Math.max(w, h) * 1.5 + 14, p: DEN.length * 2.3, n: 9 + DEN.length % 7 };
    const sz = Math.ceil(s.r * 2), sp = s.sprite = lop(sz, sz), sg = sp.getContext('2d'), gr = sg.createRadialGradient(s.r, s.r, 0, s.r, s.r, s.r);
    gr.addColorStop(0, 'rgba(255,170,80,0.55)'); gr.addColorStop(0.4, 'rgba(255,140,60,0.18)'); gr.addColorStop(1, 'rgba(255,120,40,0)');
    sg.fillStyle = gr; sg.fillRect(0, 0, sz, sz);
    DEN.push(s);
  }
  // neon: mỗi vùng khoanh là một biển, có quầng riêng, biển nào chop:true thì thỉnh thoảng chập chờn
  const mo = lop(AW, AH), mg = mo.getContext('2d');
  mg.filter = 'blur(7px)'; mg.drawImage(ne, 0, 0); mg.filter = 'none'; mg.drawImage(ne, 0, 0);
  const rn = rng(5);
  for (const v of vungNeon) NEON.push({ ...v, n: 3 + (rn() * 5 | 0), p: rn() * TAU, luc: rn() * T });
  NEON.anh = mo;
  // sương: nhiễu thô phóng to rồi làm mờ, hai lớp trôi ngược chiều
  if (CH.suong) SUONG = [11, 23].map(s => {
    const nho = lop(64, 18), sg = nho.getContext('2d'), im = sg.createImageData(64, 18), r = rng(s);
    const [cr, cg, cb] = CH.suong.mau || [150, 170, 185];
    for (let k = 0; k < 64 * 18; k++) { const v = r(); im.data.set([cr, cg, cb, v > 0.45 ? (v - 0.45) * 300 : 0], k * 4); }
    sg.putImageData(im, 0, 0);
    const to = lop(AW + 240, Math.round(AH * 0.65)), tg = to.getContext('2d'); tg.filter = 'blur(20px)';
    tg.drawImage(nho, 0, 0, to.width, to.height);
    return to;
  });
}

// ---------- các vật sinh lại theo chu kỳ (chu kỳ chia hết T nên lặp tròn) ----------
const r9 = rng(42);
const GIOT = CH.mua ? Array.from({ length: CH.mua.so || 260 }, (_, i) => ({ i, ck: T / (14 + (r9() * 8 | 0)), bd: r9() * T, xa: i % 3 === 0 })) : [];
const GON = CH.gonMua ? Array.from({ length: CH.gonMua.so || 50 }, (_, i) => ({ i, ck: T / (14 + (r9() * 12 | 0)), bd: r9() * T })) : [];
const ROI = CH.hoa ? Array.from({ length: CH.hoa.so || 60 }, (_, i) => ({ i, ck: T / (1 + (r9() * 2 | 0)), bd: r9() * T, vy: 16 + r9() * 14, vx: (6 + r9() * 18) * (CH.hoa.gio || 1), lac: 4 + r9() * 7, nguon: i % CH.hoa.nguon.length })) : [];
const BUI = CH.bui ? Array.from({ length: CH.bui.so || 80 }, (_, i) => ({ i, ck: T / (3 + (r9() * 3 | 0)), bd: r9() * T, vung: i % CH.bui.vung.length })) : [];
let SAO = [];

// ---------- các kiểu "cắt dải xê dịch" ----------
function gonNuoc(v, t) {   // dải ngang 3 điểm ảnh lệch trái phải theo sóng → nước gợn, bóng đèn lay
  ctx.save(); ctx.beginPath(); ctx.rect(v.x0, v.y0, v.x1 - v.x0, v.y1 - v.y0);
  for (const [a, b, w, h] of CH.chua || []) ctx.rect(a, b, w, h);
  ctx.clip('evenodd');
  const bien = v.bien || 2.5;
  for (let y = v.y0; y < v.y1; y += 3) {
    const sau = kep((y - v.y0) / 60, 0.3, 1);   // xa bờ gợn mạnh hơn
    const dx = tron2((Math.sin(y * 0.11 + TAU * t / T * 5) * bien + Math.sin(y * 0.037 - TAU * t / T * 3) * bien * 0.6) * sau);
    if (dx) ctx.drawImage(anh, v.x0, y, v.x1 - v.x0, 3, v.x0 + dx, y, v.x1 - v.x0, 3);
  }
  ctx.restore();
}
function uonCot(v, t, k) { // cột dọc 2 điểm ảnh lên xuống theo sóng chạy dọc thân, hai mép đứng yên → cá uốn mình, cờ, dải giấy
  const w = v.x1 - v.x0, h = v.y1 - v.y0, bien = v.bien || 3, nhip = v.nhip || 5;
  for (let x = v.x0; x < v.x1; x += 2) {
    const u = (x - v.x0) / w, bao = Math.sin(Math.PI * u) ** 1.5;
    const dy = Math.round(Math.sin(TAU * (u * 1.2 + t / T * nhip) + k * 2.1) * bien * bao + song(t, 2, k) * bien * 0.5 * bao);
    if (dy) ctx.drawImage(anh, x, v.y0, 2, h, x, v.y0 + dy, 2, h);
  }
}
function layHang(v, t, k) { // dải ngang 2 điểm ảnh lệch trái phải, ngọn (trên) lắc nhiều, gốc (dưới) đứng yên → cây cỏ, rèm
  const bien = v.bien || 4, nhip = v.nhip || 3;
  for (let y = v.y0; y < v.y1; y += 2) {
    const u = (v.y1 - y) / (v.y1 - v.y0);
    const dx = tron2(Math.sin(TAU * t / T * nhip + k * 1.3 + u * 1.5) * bien * u);
    if (dx) ctx.drawImage(anh, v.x0, y, v.x1 - v.x0, 2, v.x0 + dx, y, v.x1 - v.x0, 2);
  }
}

// ---------- vẽ một khung ở thời điểm t ----------
function ve(t) {
  ctx.setTransform(1, 0, 0, 1, 0, -OY);
  ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
  ctx.drawImage(anh, 0, 0);
  for (const s of SAO) { const b = song(t, s.n, s.p); if (b > 0.2) { ctx.globalAlpha = (b - 0.2) * 0.9; hcn(s.x, s.y, 2, 2, '#dfe8ff'); } }
  ctx.globalAlpha = 1;
  if (SUONG.length) {
    const m = CH.suong.manh || 0.1, y0 = CH.suong.y || 0;
    ctx.globalAlpha = m + 0.03 * song(t, 1); ctx.drawImage(SUONG[0], -120 + song(t, 1) * 90, y0);
    ctx.globalAlpha = m * 0.8 + 0.03 * song(t, 1, 2); ctx.drawImage(SUONG[1], -120 - song(t, 1, 1) * 90, y0 + 80);
    ctx.globalAlpha = 1;
  }
  (CH.nuoc || []).forEach(v => gonNuoc(v, t));
  (CH.uonCot || []).forEach((v, k) => uonCot(v, t, k));
  (CH.layHang || []).forEach((v, k) => layHang(v, t, k));

  ctx.globalCompositeOperation = 'lighter';
  if (CH.den) {   // mọi đèn ấm "thở" chung, đèn nhỏ nhấp nháy riêng
    const s = CH.den.sang ?? 0.15;
    ctx.globalAlpha = s + s * 0.3 * song(t, 3) + s * 0.15 * song(t, 13, 1);
    ctx.drawImage(QUANG, 0, 0);
    for (const d of DEN) { ctx.globalAlpha = kep(0.4 + 0.22 * song(t, d.n, d.p) + 0.1 * song(t, d.n * 3 + 1, d.p * 2), 0, 1); ctx.drawImage(d.sprite, d.x - d.r, d.y - d.r); }
  }
  if (CH.toaSang) for (const v of CH.toaSang) {   // vật tự phát sáng sẵn trong ảnh (cá, đom đóm lớn…): thở sáng
    ctx.globalAlpha = (v.manh || 0.15) * (1 + 0.6 * song(t, 2));
    ctx.drawImage(anh, v.x0, v.y0, v.x1 - v.x0, v.y1 - v.y0, v.x0, v.y0, v.x1 - v.x0, v.y1 - v.y0);
  }
  for (const s of NEON) {
    let a = 0.4 + 0.2 * song(t, s.n, s.p);
    if (s.chop) { const q = tuoi(t, s.luc, T); if (q < 0.6 && Math.floor(q * 15) % 3 === 0) a = 0; }
    ctx.globalAlpha = a;
    const x = s.x0 - 16, y = s.y0 - 16, w = s.x1 - s.x0 + 32, h = s.y1 - s.y0 + 32;
    ctx.drawImage(NEON.anh, x, y, w, h, x, y, w, h);
  }
  for (const b of BUI) {   // bụi sáng bay lên quanh vùng chỉ định
    const a = tuoi(t, b.bd, b.ck), lan = Math.floor(tuoi(t, b.bd, T) / b.ck), v = CH.bui.vung[b.vung];
    const x = v.x0 + bam(b.i, lan, 1) * (v.x1 - v.x0) + Math.sin(a * 1.3 + b.i) * 6, y = v.y0 + bam(b.i, lan, 2) * (v.y1 - v.y0) - a * 9;
    ctx.globalAlpha = Math.sin(Math.PI * a / b.ck) * (0.5 + 0.5 * Math.sin(a * 9 + b.i)) * 0.9;
    hcn(tron2(x), tron2(y), 2, 2, CH.bui.mau || '#9fdcff');
  }
  ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
  for (const d of CH.denChop || []) {   // đèn bật/tắt (đèn tín hiệu, đèn báo máy bay)
    const bat = Math.floor(t / ((d.chuKy || 2) / 2)) % 2 === 0;
    if (bat) {
      ctx.globalCompositeOperation = 'lighter';
      const R = (d.r || 7) * 5, gr = ctx.createRadialGradient(d.x, d.y, 0, d.x, d.y, R), m = d.rgb || '255,60,40';
      gr.addColorStop(0, `rgba(${m},0.7)`); gr.addColorStop(0.3, `rgba(${m},0.25)`); gr.addColorStop(1, `rgba(${m},0)`);
      ctx.fillStyle = gr; ctx.fillRect(d.x - R, d.y - R, R * 2, R * 2);
      ctx.globalCompositeOperation = 'source-over';
    } else {
      ctx.globalAlpha = 0.75; ctx.fillStyle = d.mauTat || '#2a0c0c'; ctx.beginPath(); ctx.arc(d.x, d.y, d.r || 7, 0, TAU); ctx.fill(); ctx.globalAlpha = 1;
    }
  }
  for (const r of GON) {   // gợn mưa trên các vùng nước
    const a = tuoi(t, r.bd, r.ck), lan = Math.floor(tuoi(t, r.bd, T) / r.ck);
    if (a > 0.7) continue;
    const v = CH.nuoc[r.i % CH.nuoc.length];
    const x = tron2(v.x0 + bam(r.i, lan, 5) * (v.x1 - v.x0)), y = tron2(v.y0 + 6 + bam(r.i, lan, 6) * (v.y1 - v.y0 - 8));
    if (biChua(x, y)) continue;
    const rr = 2 + Math.round(a * 7) * 2;
    ctx.globalAlpha = 0.42 * (1 - a / 0.7);
    hcn(x - rr, y, 2, 2, '#bccbe4'); hcn(x + rr, y, 2, 2, '#bccbe4'); hcn(x - rr + 2, y - 2, rr * 2 - 2, 2, '#bccbe4');
  }
  for (const p of ROI) {   // hoa / lá rơi
    const a = tuoi(t, p.bd, p.ck), lan = Math.floor(tuoi(t, p.bd, T) / p.ck), [x0, x1, y0, y1] = CH.hoa.nguon[p.nguon];
    const x = x0 + bam(p.i, lan, 1) * (x1 - x0) + a * p.vx + Math.sin(a * 1.6 + p.i) * p.lac, y = y0 + bam(p.i, lan, 2) * (y1 - y0) + a * p.vy;
    if (y > (CH.hoa.dat || AH - 20) + bam(p.i, lan, 3) * 80) continue;
    ctx.globalAlpha = kep(a * 2, 0, 1) * 0.88;
    const lat = Math.floor(a * 4 + p.i) % 3, mau = CH.hoa.mau || ['#ffc6d8', '#f093b4'];
    hcn(tron2(x), tron2(y), lat === 1 ? 2 : 4, lat === 2 ? 2 : 4, mau[p.i % mau.length]);
  }
  for (const r of GIOT) {  // mưa hai lớp: xa (ngắn, mờ, chậm) và gần (dài, rõ, nhanh)
    const a = tuoi(t, r.bd, r.ck), lan = Math.floor(tuoi(t, r.bd, T) / r.ck);
    const x0 = bam(r.i, lan, 1) * (AW + 120) - 100, day = r.xa ? OY + bam(r.i, lan, 2) * H * 0.8 : OY + H * 0.7 + bam(r.i, lan, 2) * H * 0.35;
    const y = OY - 30 + a * (r.xa ? 650 : 950);
    if (y > day) continue;
    const x = tron2(x0 + (y - OY) * (CH.mua.xien ?? 0.1)), yy = tron2(y), m = CH.mua.manh ?? 1;
    ctx.globalAlpha = (r.xa ? 0.13 : 0.22) * m;
    hcn(x, yy, 2, r.xa ? 8 : 14, '#c4d4e8');
    if (!r.xa) hcn(x + 2, yy + 14, 2, 6, '#c4d4e8');
  }
  ctx.globalAlpha = 1;
}

// ---------- chạy, xem thử, quay ----------
const thamSo = new URLSearchParams(location.search);
let dangQuay = false;
anh.onload = () => {
  AW = anh.naturalWidth; AH = anh.naturalHeight;
  W = AW; H = Math.min(AH, Math.round(AW * (CH.tiLe === '16:9' ? 9 / 16 : 1080 / 2560)));   // khung 21:9 (2560×1080) hoặc 16:9 (1920×1080)
  OY = kep(CH.oy ?? Math.round((AH - H) / 2), 0, AH - H);
  canvas.width = W; canvas.height = H;
  chuanBi();
  if (CH.sao) for (let i = 0; i < (CH.sao.so || 60); i++) {
    const v = CH.sao.vung[i % CH.sao.vung.length];
    SAO.push({ x: tron2(v.x0 + r9() * (v.x1 - v.x0)), y: tron2(v.y0 + r9() * (v.y1 - v.y0)), n: 4 + (r9() * 8 | 0), p: r9() * TAU });
  }
  const tin = document.getElementById('tin');
  if (tin) tin.textContent = `Ảnh ${AW}×${AH}, khung quay ${W}×${H} từ dòng ${OY}. Tìm được ${DEN.length} đèn nhấp nháy, ${NEON.length} vùng neon.`;
  if (thamSo.has('t')) ve(+thamSo.get('t'));
  else (function chay() { if (!dangQuay) ve((performance.now() / 1000) % T); requestAnimationFrame(chay); })();
};

// quay một vòng T giây: 30 khung/giây, JPEG, gửi theo lô về máy chủ may_chup.mjs (ghi vào khung/vong)
async function quayHet(ten = 'vong') {
  dangQuay = true;
  const n = Math.round(T * FPS), tin = document.getElementById('tin');
  let lo = [], dau = 0;
  for (let k = 0; k < n; k++) {
    ve(k / FPS);
    lo.push(canvas.toDataURL('image/jpeg', 0.94));
    if (lo.length === 20 || k === n - 1) {
      await fetch(`/lo/${ten}/${dau}`, { method: 'POST', body: JSON.stringify(lo) });
      dau = k + 1; lo = [];
      if (tin) tin.textContent = `Đang quay: ${dau}/${n} khung…`;
    }
  }
  dangQuay = false;
  if (tin) tin.textContent = `Xong ${n} khung. Chạy ghep.sh để ra video.`;
  return 'xong ' + n + ' khung';
}
