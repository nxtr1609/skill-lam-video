'use strict';
// Rừng Suối Nhật Bản — sa bàn 18 × 18 ô, mỗi ô ~8 m: một cánh rừng thưa Nhật Bản ~150 m × 150 m, đầu hè, nắng sớm, nền trắng.
// Đồi rừng phía sau (tuyết tùng sugi, thông đỏ akamatsu, sồi buna, phong momiji lá non, bụi tre), một con suối nhỏ uốn lượn
// từ trên đồi xuống qua hai bậc thác thấp và một vũng nước, đồng cỏ đuôi chuột xanh rì có chóp bông trắng bạc ở phía trước.
// Địa hình là lưới độ cao, dò tia nhìn từng điểm ảnh (giống "Rạn San Hô Nhìn Cao"). Vẽ bằng engine Pixel Plays (MIT).
// Trục engine: x chạy xuống phải màn hình, y chạy xuống trái; v = (x + y)/√2 là chiều sâu (nhỏ = phía sau).
const FPS = 30, T = 60;
const N = 9, BE = -1.1, ZTREN = 2.5;
const TAU = Math.PI * 2;
const NEN = rgb(255, 255, 255);
const sg = (t, n, p = 0) => Math.sin(TAU * n * t / T + p);
const ss = (a, b, x) => { const u = clamp((x - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };
const pha = (a, b, k) => rgb(lerp(a & 255, b[0], k), lerp(a >> 8 & 255, b[1], k), lerp(a >> 16 & 255, b[2], k));
const toneOf = (tones, v, ix, iy) => rgb(...tones[clamp(Math.floor(v * tones.length + (bayerAt(ix, iy) - .5) * .8), 0, tones.length - 1)]);
const vOf = (x, y) => (x + y) / R2, uOf = (x, y) => (x - y) / R2;

/* ---------- địa hình: đồi phía sau, thung suối, bậc thác, vũng nước ---------- */
const suoiU = v => -.5 + 1.5 * Math.sin(v * .28 + .5) + .45 * Math.sin(v * .8 + 2);                  // tim suối theo chiều sâu
const muc = v => 1.0 - .05 * v - .08 * ss(-4.2, -3.9, v) - .08 * ss(5.8, 6.1, v);                      // mặt nước, hai bậc thác
const suoiR = v => .16 + .05 * noise(v * .7, 3) + .36 * Math.exp(-(((v - 2.4) / 1.1) ** 2));          // nửa bề rộng, phình thành vũng
const cachSuoi = (x, y) => Math.abs(uOf(x, y) - suoiU(vOf(x, y)));
function hNen(x, y) {
  const v = vOf(x, y);
  return .9 - .04 * v + .5 * (noise(x * .17 + 3, y * .17) - .5) + .2 * (noise(x * .45, y * .45 + 5) - .5) + .4 * ss(-2, -10, v) + .04 * noise(x * 1.4, y * 1.4);
}
function hfTho(x, y) {
  const v = vOf(x, y), du = cachSuoi(x, y), m = muc(v), R = suoiR(v);
  let h = hNen(x, y);
  h = lerp(h, m + .05 + .12 * Math.max(0, du - R) ** 2, Math.exp(-((du / 1.9) ** 2)));                  // thung lũng
  const day = m - .05 - .08 * clamp(1 - (du / R) ** 2, 0, 1) - .02 * noise(x * 3, y * 3);
  h = lerp(h, day, ss(R + .12, R - .02, du));                                                          // lòng suối
  return h;
}
const HN = 420, HG = 2 * N / HN, HF = new Float32Array((HN + 1) * (HN + 1)), SF = new Float32Array((HN + 1) * (HN + 1));
for (let b = 0; b <= HN; b++) for (let a = 0; a <= HN; a++) {
  const x = -N + a * HG, y = -N + b * HG, h = hfTho(x, y), v = vOf(x, y), m = muc(v), j = b * (HN + 1) + a;
  HF[j] = h; SF[j] = h < m && cachSuoi(x, y) < suoiR(v) + .25 ? m : h;
}
function luoi(G, x, y) {
  const fx = clamp((x + N) / HG, 0, HN - .001), fy = clamp((y + N) / HG, 0, HN - .001), a = fx | 0, b = fy | 0, u = fx - a, v = fy - b, j = b * (HN + 1) + a;
  return lerp(lerp(G[j], G[j + 1], u), lerp(G[j + HN + 1], G[j + HN + 2], u), v);
}
const hf = (x, y) => luoi(HF, x, y), mat = (x, y) => luoi(SF, x, y);
const laNuoc = (x, y) => mat(x, y) > hf(x, y) + .004;
castShadow = function (x, y, z, r, strength = 1, dither = .4) {   // bóng in đúng độ cao địa hình
  const h = mat(x, y), p = project(x + SHADOW_X * (z - h), y + SHADOW_Y * (z - h), h);
  const rx = r * S * 1.05, ry = rx * SIN + 1;
  const y0 = Math.max(0, Math.floor(p.sy - ry)), y1 = Math.min(H - 1, Math.ceil(p.sy + ry));
  const x0 = Math.max(0, Math.floor(p.sx - rx)), x1 = Math.min(W - 1, Math.ceil(p.sx + rx));
  for (let iy = y0; iy <= y1; iy++) for (let ix = x0; ix <= x1; ix++) {
    const dx = (ix + .5 - p.sx) / rx, dy = (iy + .5 - p.sy) / ry;
    if (dx * dx + dy * dy + (bayerAt(ix, iy) - .5) * dither > 1) continue;
    const i = iy * W + ix;
    if (shadowMask[i] < strength) shadowMask[i] = strength;
  }
};
function bacSang(nx, ny, nz) {
  const nu = (nx - ny) / R2, nh = (nx + ny) / R2, nd = nh * SIN - nz * COS, nv = nh * COS + nz * SIN;
  return clamp(-.55 * nu - .6 * nd + .58 * nv, 0, 1);
}

/* ---------- vùng rừng và đồng cỏ ---------- */
function rung(x, y) {   // > .5 là nền rừng, còn lại là đồng cỏ
  const v = vOf(x, y);
  return noise(x * .2 + 7, y * .2 + 2) * .6 + noise(x * .55, y * .55 + 9) * .15 + .38 * ss(3, -6, v) + .12 * Math.exp(-((cachSuoi(x, y) / 1.4) ** 2)) - .08;
}
const tiLau = (x, y) => ss(.42, .58, noise(x * .32 + 11, y * .32 + 4));      // mảng cỏ đuôi chuột trổ bông dày
const CO_DONG = [[70, 112, 46], [92, 138, 52], [120, 164, 62], [154, 190, 84]];
const NEN_RUNG = [[44, 64, 42], [58, 82, 48], [76, 100, 54], [98, 116, 62]];
const SOI = [[128, 124, 112], [150, 146, 132], [172, 168, 152], [196, 192, 176]];
const HOA = [[250, 236, 120], [246, 244, 236], [196, 160, 220], [250, 196, 120]];
function mauDat(x, y, h, ix, iy) {
  const v = vOf(x, y), du = cachSuoi(x, y), R = suoiR(v), n1 = noise(x * 2.3, y * 2.3);
  if (du < R + .07 + .05 * noise(x * 4, y * 4) && h < muc(v) + .06) return [toneOf(SOI, .3 + n1 * .6, ix, iy), 4];   // bãi sỏi ven suối
  const r = rung(x, y), hs = hash(ix * 1.3, iy * 2.9);
  if (r > .5) {
    if (hs > .985) return [rgb(...[[132, 100, 64], [150, 118, 76], [112, 132, 70]][hs * 1000 % 3 | 0]), 2];         // lá khô, rêu
    return [toneOf(NEN_RUNG, .35 + (n1 - .5) * .6 + (r - .5) * -.6, ix, iy), 2];
  }
  if (hs > .993) return [rgb(...HOA[hs * 10000 % 4 | 0]), 1];                                                        // hoa dại li ti
  return [toneOf(CO_DONG, .5 + (n1 - .5) * .7 - tiLau(x, y) * .15 + (.5 - r) * .2, ix, iy), 1];
}
function mauCat(z, h, a) {   // mặt cắt khối đất
  const sau = h - z;
  if (sau < .05 + (noise(a * 3, 1) - .5) * .04) return [84, 122, 56];
  if (sau < .4 + noise(a, 2) * .2) return [92, 68, 50];
  if (hash(Math.floor(a * 10), Math.floor(z * 10)) > .95) return [176, 170, 156];
  if (z > BE + .55) return [128, 96, 68];
  return Math.floor(z * 6 + noise(a * .5, z * 2) * 1.6) % 2 ? [128, 120, 114] : [108, 102, 100];
}

/* ---------- dựng nền: dò tia nhìn tới mặt đất / mặt nước / mặt cắt ---------- */
const PU = new Float32Array(W), PW = new Float32Array(H);
for (let ix = 0; ix < W; ix++) PU[ix] = (ix + .5 - OX) / S;
for (let iy = 0; iy < H; iy++) PW[iy] = (iy + .5 - OY) / S;
const NUOC = [], DAT = [];
const gx = new Float32Array(W * H), gy = new Float32Array(W * H), loaiDat = new Uint8Array(W * H), suong = new Float32Array(W * H);
function dungNen() {
  const sangPhang = bacSang(0, 0, 1);
  for (let iy = 0; iy < H; iy++) for (let ix = 0; ix < W; ix++) {
    const i = iy * W + ix, u = PU[ix], w = PW[iy];
    const dT = (ZTREN + w * COS) / SIN, dX = (N * R2 - u - w * SIN) / COS, dY = (N * R2 + u - w * SIN) / COS;
    const d1 = Math.min(dT, dX, dY), d0 = Math.max((BE + w * COS) / SIN, (-N * R2 - u - w * SIN) / COS, (-N * R2 + u - w * SIN) / COS);
    if (d1 < d0) continue;
    const diem = d => { const v = w * SIN + d * COS; return [(u + v) / R2, (v - u) / R2, d * SIN - w * COS]; };
    const [x1, y1, z1] = diem(d1);
    if (d1 < dT && z1 < mat(x1, y1)) {                                                       // mặt cắt phía trước
      const traiX = dX <= dY, a = traiX ? y1 : x1, h = hf(x1, y1), v = vOf(x1, y1);
      if (z1 > h && laNuoc(x1, y1)) pix[i] = toneOf([[52, 110, 120], [64, 130, 136], [86, 154, 152]], .4 + (muc(v) - z1) * -3, ix, iy);
      else pix[i] = rampOf(mauCat(z1, h, a))[clamp(Math.floor((traiX ? 1.2 : 2.3) + (noise(a * 2, z1 * 7) - .5) * 1.2 + (bayerAt(ix, iy) - .5) * .5), 0, 4)];
      zb[i] = d1;
      continue;
    }
    const duoi = d => { const [x, y, z] = diem(d); return z <= mat(x, y); };
    let d = d1, cham = false;
    for (; d >= d0; d -= .045) if (duoi(d)) { cham = true; break; }
    if (!cham) continue;
    let lo = d, hi = d + .045;
    for (let k = 0; k < 8; k++) { const m = (lo + hi) / 2; if (duoi(m)) lo = m; else hi = m; }
    const [x, y] = diem(lo), h = hf(x, y), v = vOf(x, y);
    gx[i] = x; gy[i] = y; ground[i] = 1; zb[i] = lo;
    suong[i] = Math.exp(-((cachSuoi(x, y) / 1.5) ** 2)) * ss(1.6, .5, h);
    if (laNuoc(x, y)) {                                                                       // mặt suối: thấy đáy sỏi, ánh trời, gợn chảy
      const sau = muc(v) - h, k = 1 - Math.exp(-sau * 7), day = [[150, 136, 104], [170, 156, 120], [188, 176, 140], [120, 112, 92]][clamp(Math.floor(noise(x * 6, y * 6) * 4), 0, 3)];
      let c = [lerp(day[0] * .85, 38, k), lerp(day[1] * .95, 128, k), lerp(day[2] * .95, 132, k)];
      const toc = (muc(v - .08) - muc(v + .08)) / .16, du = uOf(x, y) - suoiU(v);
      c = c.map((q, n) => lerp(q, [206, 234, 236][n], .2));                                // gợn sáng và bọt thác vẽ mỗi khung (nuocChay)
      pix[i] = rgb(...c); loaiDat[i] = 3; kinds[i] = 2;
      NUOC.push(i, du, v, toc);
      continue;
    }
    const e = .04, gx_ = (hf(x + e, y) - hf(x - e, y)) / (2 * e), gy_ = (hf(x, y + e) - hf(x, y - e)) / (2 * e), l = Math.hypot(gx_, gy_, 1);
    const sang = lerp(1, bacSang(-gx_ / l, -gy_ / l, 1 / l) / sangPhang, .9);
    const [c, loai] = mauDat(x, y, h, ix, iy);
    pix[i] = rgb((c & 255) * sang * 1.03, (c >> 8 & 255) * sang, (c >> 16 & 255) * sang * .94);
    loaiDat[i] = loai; kinds[i] = loai === 1 || loai === 2 ? KIND_GRASS : 0;
  }
}

/* ---------- cây: lá là những con dấu điểm ảnh lưu vào leaves[] để lắc theo gió ---------- */
const DAU = { sao: [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]], tron: [[0, 0], [1, 0], [0, 1], [1, 1]], kim: [[0, 0], [1, 0], [2, 1]], ngan: [[0, 0], [1, 0]] };
function chumLa(c, R, so, pal, dau, k0, det = .6) {   // một chùm lá tròn dẹt quanh điểm c
  const px = [];
  for (let n = 0; n < so; n++) {
    const k = k0 * 97 + n, a = hash(k, 1) * TAU, d = Math.cbrt(hash(k, 2)) * R, h = (hash(k, 3) * 2 - 1) * R * det;
    const ox = Math.cos(a) * d, oy = Math.sin(a) * d, p = project(c[0] + ox, c[1] + oy, c[2] + h), ix = p.sx | 0, iy = p.sy | 0;
    if (ix < 0 || iy < 0 || ix >= W || iy >= H) continue;
    const tone = .5 + h / R * .45 - (ox + oy) / R * .25 + (hash(k, 4) - .5) * .45;
    const mau = rgb(...pal[clamp(Math.floor(tone * pal.length + (bayerAt(ix, iy) - .5) * .6), 0, pal.length - 1)]);
    for (const [dx, dy] of hash(k, 5) > .35 ? DAU[dau] : DAU.ngan) px.push(ix + dx, iy + dy, p.d + .002, mau);
  }
  leaves.push({ x: c[0], y: c[1], z: c[2], k: k0, r: R, pixels: px });
  castShadow(c[0], c[1], c[2], R * .85);
}
const LOAI = {
  phong: { la: [[52, 96, 36], [84, 140, 46], [126, 180, 62], [178, 214, 100]], dau: 'sao', vo: [96, 82, 70], than: .42, nhanh: .34, chum: .2, so: 46, dung: .35, r: .045 },
  buna: { la: [[40, 74, 40], [62, 108, 48], [94, 144, 60], [140, 180, 86]], dau: 'tron', vo: [150, 146, 136], than: .75, nhanh: .44, chum: .26, so: 58, dung: .7, r: .06 },
};
function cayLa(x, y, s, loai, seed) {   // phong, buna: thân → 3 cành chính → nhánh con 3 tầng → chùm lá ở ngọn
  const L = LOAI[loai], z0 = hf(x, y), VO = () => L.vo;
  let dem = 0;
  const moc = (p, dir, len, r, sau, k) => {
    const e = [p[0] + dir[0] * len, p[1] + dir[1] * len, p[2] + dir[2] * len];
    capsule(p, e, r, r * .7, VO, 'rough');
    if (sau === 0) { chumLa(e, L.chum * s, L.so, L.la, L.dau, seed * 31 + dem++); return; }
    if (sau === 1 && hash(k, 9) > .5) chumLa(e, L.chum * .8 * s, L.so * .7 | 0, L.la, L.dau, seed * 31 + dem++);
    const con = 2 + (hash(k, 7) > .5 ? 1 : 0);
    for (let c = 0; c < con; c++) {
      const g = hash(k, c + 11) * TAU + c * 2.1, ngang = (.8 + hash(k, c + 21) * .3) * (1.2 - L.dung * .6);
      let d = [dir[0] * .45 + Math.cos(g) * ngang, dir[1] * .45 + Math.sin(g) * ngang, dir[2] * .5 + .3 + L.dung * .4 + hash(k, c + 31) * .3];
      const l = Math.hypot(...d); d = d.map(q => q / l);
      moc(e, d, len * (.7 + hash(k, c + 41) * .12), r * .62, sau - 1, k * 5 + c + 1);
    }
  };
  for (let k = 0; k < 4; k++) { const a = seed * .37 + k * 1.57, l = .12 * s; capsule([x, y, z0 + .05 * s], [x + Math.cos(a) * l, y + Math.sin(a) * l, hf(x + Math.cos(a) * l, y + Math.sin(a) * l) - .01], L.r * .7 * s, L.r * .25 * s, VO, 'rough'); }
  const ngon = [x + .04 * s, y + .02 * s, z0 + L.than * s];
  capsule([x, y, z0 - .03], ngon, L.r * s, L.r * .7 * s, VO, 'rough');
  for (let c = 0; c < 3; c++) {
    const g = seed * .7 + c * 2.1, ng = 1.2 - L.dung * .6;
    let d = [Math.cos(g) * .6 * ng, Math.sin(g) * .6 * ng, .8 + L.dung * .3]; const l = Math.hypot(...d); d = d.map(q => q / l);
    moc(ngon, d, L.nhanh * s, L.r * .6 * s, 3, seed * 7 + c);
  }
  for (let z = .1; z < L.than * s; z += .1) castShadow(x, y, z0 + z, L.r * s);
}
function caySugi(x, y, s, seed) {   // tuyết tùng: thân thẳng nâu đỏ, tán nón hẹp nhiều tầng xanh thẫm
  const z0 = hf(x, y), cao = 3.1 * s, pal = [[18, 40, 36], [28, 58, 46], [42, 80, 54], [66, 106, 62], [104, 136, 76]];
  capsule([x, y, z0 - .05], [x, y, z0 + cao], .07 * s, .015 * s, () => [124, 84, 62], 'rough');
  for (let z = .1; z < cao * .35; z += .1) castShadow(x, y, z0 + z, .07 * s);
  for (let tg = 0; tg < 16; tg++) {
    const u = tg / 15, z = z0 + cao * (.3 + .68 * u), R = (.44 * (1 - u) ** .85 + .05) * s, px = [];
    const so = 30 + 300 * R;
    for (let n = 0; n < so; n++) {
      const k = seed * 13 + tg * 211 + n, a = hash(k, 1) * TAU, d = (.15 + Math.sqrt(hash(k, 2)) * .85) * R;
      const ox = Math.cos(a) * d, oy = Math.sin(a) * d, oz = -d * .5 + (hash(k, 3) - .5) * .1 * s;
      const p = project(x + ox, y + oy, z + oz), ix = p.sx | 0, iy = p.sy | 0;
      if (ix < 0 || iy < 0 || ix >= W || iy >= H) continue;
      const tone = .5 + (oz + d * .5) / (R + .01) * .5 - (ox + oy) / (R + .01) * .3 + (hash(k, 4) - .5) * .4 + u * .15;
      const mau = rgb(...pal[clamp(Math.floor(tone * pal.length + (bayerAt(ix, iy) - .5) * .6), 0, pal.length - 1)]);
      const sx = Math.sign(ox - oy) || 1;
      px.push(ix, iy, p.d, mau, ix + sx, iy, p.d, mau);
      if (hash(k, 5) > .5) px.push(ix + sx, iy + 1, p.d, mau);
    }
    leaves.push({ x, y, z, k: seed + tg, r: R, pixels: px });
    castShadow(x, y, z, R * .85);
  }
}
function cayThongDo(x, y, s, seed) {   // thông đỏ: thân cong vỏ cam đỏ, tán thành từng đám mây lá dẹt
  const z0 = hf(x, y), g = hash(seed, 1) * TAU, lx = Math.cos(g), ly = Math.sin(g), pal = [[26, 52, 40], [38, 74, 48], [58, 98, 56], [92, 128, 68]];
  const P = [[x, y, z0 - .04], [x + lx * .12 * s, y + ly * .12 * s, z0 + .9 * s], [x + lx * .32 * s - ly * .1 * s, y + ly * .32 * s + lx * .1 * s, z0 + 1.7 * s], [x + lx * .3 * s, y + ly * .3 * s, z0 + 2.35 * s]];
  const VO = z => z < z0 + .8 * s ? [140, 104, 86] : [198, 116, 76];
  for (let m = 0; m < 3; m++) capsule(P[m], P[m + 1], (.075 - m * .018) * s, (.06 - m * .018) * s, VO, 'rough');
  for (let z = .1; z < 1.2 * s; z += .1) castShadow(x + lx * .1 * s * z, y + ly * .1 * s * z, z0 + z, .06 * s);
  const so = 6 + (hash(seed, 2) * 3 | 0);
  for (let m = 0; m < so; m++) {
    const u = .45 + .55 * m / (so - 1), q = clamp(u * 3, 0, 2.999), i = q | 0, f = q - i, b = P[i].map((c, n) => lerp(c, P[i + 1][n], f));
    const a = hash(seed, m + 10) * TAU, l = (.45 - .25 * u) * s * (.8 + hash(seed, m + 20) * .5), e = [b[0] + Math.cos(a) * l, b[1] + Math.sin(a) * l, b[2] + .12 * s];
    capsule(b, e, .025 * s, .015 * s, () => [150, 96, 70], 'rough');
    const R = (.24 + .14 * (1 - u)) * s;
    chumLa(e, R, 70 + 160 * R, pal, 'kim', seed * 41 + m, .22);
    if (m === so - 1) chumLa(P[3], .26 * s, 90, pal, 'kim', seed * 41 + 99, .25);
  }
}
function buiTre(x, y, s, seed) {   // bụi tre: thân mảnh xanh có đốt, cong ra ngoài, lá dài thành từng chòm ở nửa trên
  const pal = [[56, 92, 38], [90, 132, 50], [134, 172, 70], [184, 206, 104]];
  for (let c = 0; c < 18; c++) {
    const a = hash(seed + c, 1) * TAU, r = Math.sqrt(hash(seed + c, 2)) * .28 * s, bx = x + Math.cos(a) * r, by = y + Math.sin(a) * r, z0 = hf(bx, by);
    const cao = (1.7 + hash(seed + c, 3) * .7) * s, nghieng = (.25 + r / s) * s, ga = a + (hash(seed + c, 4) - .5) * .6;
    const diemTre = u => [bx + Math.cos(ga) * nghieng * u * u, by + Math.sin(ga) * nghieng * u * u, z0 + cao * u];
    let truoc = diemTre(0);
    for (let m = 1; m <= 10; m++) {
      const p = diemTre(m / 10);
      capsule(truoc, p, .022 * s, .018 * s, () => m % 2 ? [128, 156, 74] : [116, 146, 66], 'solid');
      if (m >= 5) chumLa(p, .16 * s, 26, pal, 'kim', (seed + c) * 17 + m, .5);
      truoc = p;
    }
    castShadow(bx, by, z0 + cao * .5, .06 * s);
  }
}

/* ---------- đá, hươu, diệc ---------- */
function da(x, y, r, chim = .3) { const z = Math.max(hf(x, y), mat(x, y) - r * chim); sphere(x, y, z, r, [150, 146, 136], 'rough'); castShadow(x, y, z + r * .5, r * .9); }
function huou(x, y, g, s = 1.7) {   // hươu sao Nhật: lưng nâu đốm trắng, mông trắng
  const z0 = hf(x, y), fx = Math.cos(g), fy = Math.sin(g), B = (a, b, c) => [x + (fx * a - fy * b) * s, y + (fy * a + fx * b) * s, z0 + c * s];
  const nau = [160, 102, 62];
  for (const a of [-.05, .05]) for (const b of [-.018, .018]) capsule(B(a, b, 0), B(a, b, .09), .008 * s, .007 * s, () => [112, 76, 54], 'solid');
  capsule(B(-.06, 0, .115), B(.06, 0, .12), .036 * s, .036 * s, () => nau, 'solid');
  capsule(B(.06, 0, .13), B(.1, 0, .2), .016 * s, .013 * s, () => nau, 'solid');
  sphere(...B(.12, 0, .205), .018 * s, nau, 'solid');
  sphere(...B(-.095, 0, .125), .013 * s, [240, 236, 226], 'solid');
  for (let k = 0; k < 6; k++) plot(...B(-.04 + k * .016, (hash(k, g) - .5) * .03, .156), rgb(236, 226, 206));
  castShadow(x, y, z0 + .1 * s, .07 * s);
}
function diec(x, y, g, s = 1.6) {   // diệc trắng đứng rình cá trong vũng nước
  const z0 = mat(x, y), fx = Math.cos(g), fy = Math.sin(g), B = (a, c) => [x + fx * a * s, y + fy * a * s, z0 + c * s];
  for (const o of [-.008, .008]) capsule([x - fy * o, y + fx * o, z0 - .01], [x - fy * o, y + fx * o, z0 + .07 * s], .004 * s, .004 * s, () => [60, 56, 52], 'solid');
  capsule(B(-.03, .09), B(.02, .1), .022 * s, .018 * s, () => [244, 244, 238], 'solid');
  capsule(B(.02, .1), B(.04, .17), .009 * s, .008 * s, () => [244, 244, 238], 'solid');
  sphere(...B(.045, .175), .011 * s, [244, 244, 238], 'solid');
  capsule(B(.05, .175), B(.085, .17), .004 * s, .002 * s, () => [226, 186, 70], 'solid');
  castShadow(x, y, z0 + .1 * s, .04 * s);
}

/* ---------- đặt cây ---------- */
const CAY = [];
function chonCay() {
  CAY.length = 0;
  CAY.push([-3.4, -.6, 1, 'tre', 7], [1.6, -5.4, .9, 'tre', 8]);
  for (let k = 0; k < 6000 && CAY.length < 52; k++) {
    const x = (hash(k, 1) * 2 - 1) * (N - .55), y = (hash(k, 2) * 2 - 1) * (N - .55), v = vOf(x, y), r = rung(x, y);
    if (cachSuoi(x, y) < suoiR(v) + .4) continue;
    if (r < .5 && hash(k, 3) > .025) continue;                                                // vài cây lẻ giữa đồng cỏ
    const q = hash(k, 4);
    const loai = v < -3 ? (q < .5 ? 'sugi' : q < .72 ? 'thong' : q < .88 ? 'buna' : 'phong') : (q < .32 ? 'phong' : q < .6 ? 'buna' : q < .82 ? 'thong' : 'sugi');
    const cach = loai === 'sugi' ? .62 : 1.05;
    if (CAY.some(c => Math.hypot(c[0] - x, c[1] - y) < (c[3] === 'sugi' && loai === 'sugi' ? cach : 1.05) * (c[3] === 'tre' ? 1.3 : 1))) continue;
    CAY.push([x, y, .85 + hash(k, 5) * .35, loai, k + 11]);
  }
  CAY.sort((a, b) => vOf(a[0], a[1]) - vOf(b[0], b[1]));
}
function veCay([x, y, s, loai, seed]) {
  if (loai === 'sugi') caySugi(x, y, s, seed);
  else if (loai === 'thong') cayThongDo(x, y, s, seed);
  else if (loai === 'tre') buiTre(x, y, s, seed);
  else cayLa(x, y, s * (loai === 'phong' ? 1 : 1.1), loai, seed);
}

/* ---------- gió: lắc nhẹ + cơn gió quét ngang đồng cỏ ---------- */
const CON_GIO = [8, 23, 38, 52];
function gioTai(x, y, t) {
  const s = uOf(x, y);
  let g = 0;
  for (const t0 of CON_GIO) for (const lech of [-T, 0, T]) {
    const r = (-16 + 1.4 * (t - t0 - lech) * 1.6) - s;
    if (r < -8 || r > 20) continue;
    g += .9 * Math.exp(-(((r - 1) / 2.6) ** 2));
    if (r > 0) g += .2 * Math.exp(-r / 5) * Math.sin(r * 1.2);
  }
  return g;
}

/* ---------- cỏ bụi: cỏ đồng 3–7 điểm ảnh, cỏ đuôi chuột 8–14 điểm ảnh có chóp bông trắng, dương xỉ dưới tán ---------- */
const BUI = [];
function trongBui() {
  BUI.length = 0;
  for (let iy = 3; iy < H; iy++) for (let ix = 0; ix < W; ix += 2) {
    const i = iy * W + ix;
    if (kinds[i] !== KIND_GRASS || zb[i] !== groundZ[i]) continue;
    const x = gx[i], y = gy[i], dong = loaiDat[i] === 1, lau = dong && hash(ix * 3 + 7, iy * 5 + 1) < .06 + .34 * tiLau(x, y);
    if (hash(ix * 3, iy * 5) > (dong ? .5 : .16)) continue;
    const cao = lau ? 8 + (hash(ix, iy * 2) * 7 | 0) : dong ? 3 + (hash(ix, iy * 2) * 5 | 0) : 2 + (hash(ix, iy * 2) * 3 | 0);
    BUI.push({ ix, iy, i, x, y, loai: lau ? 2 : dong ? 1 : 0, cao, goc: Math.round(noise(ix * .05, iy * .1) * 2.2), pha: ix * .05 + iy * .09 + hash(ix, iy) * .9 });
  }
}
const ram = (cs, k) => cs.map(c => rgb(c[0] * k[0], c[1] * k[1], c[2] * k[2]));
const CO_SANG = [[50, 86, 40], [74, 116, 46], [100, 146, 52], [134, 176, 66], [176, 206, 98]].map(c => rgb(...c)), CO_TOI = ram([[50, 86, 40], [74, 116, 46], [100, 146, 52], [134, 176, 66], [176, 206, 98]], [.55, .56, .74]);
const BONG_SANG = [[176, 172, 140], [212, 208, 180], [236, 234, 216], [252, 250, 240]].map(c => rgb(...c)), BONG_TOI = ram([[176, 172, 140], [212, 208, 180], [236, 234, 216], [252, 250, 240]], [.62, .62, .76]);
const XI_SANG = [[34, 60, 36], [48, 80, 42], [66, 102, 48], [92, 126, 58], [122, 150, 72]].map(c => rgb(...c)), XI_TOI = ram([[34, 60, 36], [48, 80, 42], [66, 102, 48], [92, 126, 58], [122, 150, 72]], [.6, .6, .76]);
function veBui(t) {
  for (const b of BUI) {
    const lac = .3 * sg(t, 11, b.pha) + .12 * sg(t, 27, b.pha * 2.3);
    const g = clamp(lac + gioTai(b.x, b.y, t) * 1.7, -.5, 1.7), toi = staticShadow[b.i];
    for (let k = 1; k <= b.cao; k++) {
      const u = k / b.cao, jx = b.ix + Math.round(g * k * .55 * (.4 + u * .6)), jy = b.iy - Math.round(k * (1 - clamp(g, 0, 1.7) * .25));
      if (jx < 0 || jx >= W - 1 || jy < 0) continue;
      const j = jy * W + jx;
      if ((kinds[j] !== KIND_GRASS && kinds[j] !== KIND_NONE) || zb[j] !== groundZ[j]) continue;
      const sang = g > .8 ? 1 : 0;
      let c;
      if (b.loai === 2 && u > .76) c = (toi ? BONG_TOI : BONG_SANG)[clamp(Math.floor((u - .76) * 10) + sang + (hash(b.ix, k) > .55 ? 1 : 0), 0, 3)];
      else if (b.loai === 0) c = (toi ? XI_TOI : XI_SANG)[clamp(b.goc + k, 0, 4)];
      else c = (toi ? CO_TOI : CO_SANG)[clamp(b.goc + Math.floor(u * 3) + sang, 0, 4)];
      pix[j] = c;
      if (!(b.loai === 2 && u > .76 && hash(b.iy, k) > .4)) pix[j + 1] = c;                    // ngọn rộng 2 điểm ảnh, bông lấm tấm
    }
  }
}
function laCay(t) {   // tán lá lắc theo gió (tuần hoàn)
  for (const leaf of leaves) {
    const g = gioTai(leaf.x, leaf.y, t), swayX = sg(t, 9, leaf.x * .5 + leaf.z * .7) * .6 + .35 * sg(t, 23, leaf.k * 1.7) + g * 1.4;
    const dx = Math.round(swayX), dy = Math.round(sg(t, 13, leaf.y + leaf.k) * .4);
    const px = leaf.pixels;
    for (let n = 0; n < px.length; n += 4) {
      const ix = px[n] + dx, iy = px[n + 1] + dy;
      if (ix < 0 || iy < 0 || ix >= W || iy >= H) continue;
      const i = iy * W + ix;
      if (px[n + 2] <= zb[i]) continue;
      zb[i] = px[n + 2]; pix[i] = px[n + 3];
    }
  }
}
function suongSom(t) {   // sương sớm mỏng lơ lửng dọc thung suối
  const th = TAU * t / T, ox = Math.cos(th) * 1.2, oy = Math.sin(th) * .8;
  for (let i = 0; i < pix.length; i++) {
    const s = suong[i];
    if (s < .05) continue;
    const n = noise(gx[i] * .5 + ox, gy[i] * .9 + oy) * .7 + noise(gx[i] * 1.3 - oy, gy[i] * 1.3 + ox) * .3;
    const a = s * ss(.4, .75, n) * .32 + (bayerAt(i % W, i / W | 0) - .5) * .03;
    if (a > .02) pix[i] = pha(pix[i], [236, 240, 234], a);
  }
}

function nuocChay(t) {   // gợn sáng trôi xuôi dòng, bọt trắng ở bậc thác — hai lớp nhiễu đan chéo để vòng T lặp liền
  const f = t / T, L = 10, w1 = 1 - f, w2 = f, chuan = 1 / Math.hypot(w1, w2);
  for (let n = 0; n < NUOC.length; n += 4) {
    const i = NUOC[n], du = NUOC[n + 1], v = NUOC[n + 2], toc = NUOC[n + 3];
    const g = a => noise(du * 9, v * 2.2 - a) * .6 + noise(du * 20, v * 5 + 3 - a * 2.3) * .4;
    const gon = .5 + ((g(L * f) - .5) * w1 + (g(L * (f - 1)) - .5) * w2) * chuan;
    let a = .3 * ss(.6, .82, gon);
    if (gon > .8 && hash(i % W, i / W | 0) > .4) a = .5;
    if (toc > .2) { const b = a2 => noise(du * 14, v * 9 - a2 * 3); a = Math.max(a, .5 + .35 * (.5 + ((b(L * f) - .5) * w1 + (b(L * (f - 1)) - .5) * w2) * chuan - .5)); }
    if (a > .02) pix[i] = pha(pix[i], [240, 248, 246], a * (staticShadow[i] ? .55 : 1));
  }
}
function bongMay(t) {   // bóng mây lững lờ trôi qua (tuần hoàn)
  const th = TAU * t / T, ox = Math.cos(th) * 6, oy = Math.sin(th) * 4;
  for (const i of DAT) {
    if (zb[i] !== groundZ[i]) continue;
    const v = noise((gx[i] + ox) * .11 + 5, (gy[i] + oy) * .11) * .7 + noise((gx[i] - oy) * .27, (gy[i] + ox) * .27) * .3;
    const a = ss(.6, .68, v + (bayerAt(i % W, i / W | 0) - .5) * .05);
    if (a > 0) tint(i, 1 - .17 * a, 1 - .15 * a, 1 - .07 * a);
  }
}
function veChim(t) {   // vài con chim nhạn lượn vòng trên đồng cỏ
  for (let k = 0; k < 5; k++) {
    const th = TAU * (k % 2 ? 2 : 1) * t / T + k * 1.3, R = 2.2 + k * .5, cx = [1.5, 3, -1, 4.5, 0][k], cy = [3.5, 1, 5, 4, -2][k];
    const x = cx + Math.cos(th) * R, y = cy + Math.sin(th) * R * .7, z = hf(x, y) + 1.4 + .3 * Math.sin(th * 3 + k);
    const p = project(x, y, z), ix = p.sx | 0, iy = p.sy | 0, vo = Math.floor(t * 8 + k * 3) % 3;
    const hinh = vo === 0 ? [[-3, -2], [-2, -1], [-1, 0], [0, 0], [1, 0], [2, -1], [3, -2]] : vo === 1 ? [[-3, 0], [-2, 0], [-1, 0], [0, 0], [1, 0], [2, 0], [3, 0]] : [[-3, 1], [-2, 1], [-1, 0], [0, 0], [1, 0], [2, 1], [3, 1]];
    for (const [dx, dy] of hinh) for (const oy of [0, 1]) {
      const jx = ix + dx, jy = iy + dy + oy;
      if (jx < 0 || jy < 0 || jx >= W || jy >= H || (oy && Math.abs(dx) > 1)) continue;
      const j = jy * W + jx;
      if (p.d > zb[j]) pix[j] = rgb(44, 44, 52);
    }
  }
}

/* ---------- dựng cảnh tĩnh ---------- */
function bake() {
  kinds.fill(0); ground.fill(0); shadowMask.fill(0); tufts.length = 0; leaves.length = 0;
  zb.fill(-1e9); groundZ.fill(-1e9); pix.fill(NEN);
  dungNen();
  groundZ.set(zb);
  chonCay();
  for (const c of CAY) veCay(c);
  for (let k = 0; k < 70; k++) {                                                              // đá trong lòng suối và hai bờ
    const v = -12 + hash(k, 61) * 24, sd = hash(k, 62) > .5 ? 1 : -1, R = suoiR(v), u = suoiU(v) + sd * R * (hash(k, 63) * 1.25);
    const x = (u + v) / R2, y = (v - u) / R2;
    if (Math.abs(x) > N - .15 || Math.abs(y) > N - .15) continue;
    da(x, y, .04 + hash(k, 64) * .07);
  }
  for (const v of [-4.05, 5.95]) for (let m = -2; m <= 2; m++) { const R = suoiR(v), u = suoiU(v) + m * R * .55, x = (u + v + .1) / R2, y = (v + .1 - u) / R2; da(x, y, .05 + hash(m, v) * .04, .5); }
  for (const [x, y, g] of [[4.6, -1.6, 2.2], [5.1, -1.1, 2.8], [4.2, -.9, 1.6]]) huou(x, y, g);
  { const v = 2.4, u = suoiU(v) + .1; diec((u + v) / R2, (v - u) / R2, 1.9); }
  bakeOcclusion();
  staticShadow.set(shadowMask);
  applyShadows(groundZ);
  trongBui();
  DAT.length = 0;
  for (let i = 0; i < W * H; i++) if (ground[i] && zb[i] === groundZ[i] && loaiDat[i] !== 3) DAT.push(i);
  bakedPix.set(pix); bakedZ.set(zb);
}

/* ---------- một khung hình ---------- */
function ve(t) {
  t = ((t % T) + T) % T;
  pix.set(bakedPix); zb.set(bakedZ);
  laCay(Math.floor(t * WIND_FPS) / WIND_FPS);
  nuocChay(t);
  veBui(Math.floor(t * WIND_FPS * 1.5) / (WIND_FPS * 1.5));
  bongMay(t);
  suongSom(t);
  veChim(t);
  shadeEdges();
  ctx.putImageData(image, 0, 0);
}

bake();
const thamSo = new URLSearchParams(location.search);
ve(thamSo.has('t') ? +thamSo.get('t') : 7);

async function quayHet(ten = 'vong', a = 0, b = T) {
  const n0 = Math.round(a * FPS), n1 = Math.round(b * FPS);
  let lo = [], dau = n0;
  for (let k = n0; k < n1; k++) {
    ve(k / FPS);
    lo.push(canvas.toDataURL('image/png'));
    if (lo.length === 15 || k === n1 - 1) { await fetch(`/lo/${ten}/${dau}`, { method: 'POST', body: JSON.stringify(lo) }); dau = k + 1; lo = []; }
  }
  return 'xong ' + (n1 - n0) + ' khung';
}
