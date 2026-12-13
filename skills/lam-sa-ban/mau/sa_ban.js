'use strict';
// Khung sườn sa bàn rừng núi: đồi + suối (lưới độ cao, dò tia từng điểm ảnh), cây sugi và cây lá rộng, cỏ bụi có bông trắng,
// nước trôi, gió quét, bóng mây. Vẽ bằng engine Pixel Plays (MIT). Trục: x xuống phải màn hình, y xuống trái, v = (x+y)/√2 là chiều sâu.
const FPS = 30, T = 60;                         // vòng lặp T giây, mọi chuyển động tuần hoàn theo T
const N = 9, BE = -1.1, ZTREN = 2.5;            // sa bàn 2N × 2N ô, đáy khối BE, trần dò tia ZTREN (> đỉnh đồi cao nhất)
const TAU = Math.PI * 2;
const sg = (t, n, p = 0) => Math.sin(TAU * n * t / T + p);
const ss = (a, b, x) => { const u = clamp((x - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };
const pha = (a, b, k) => rgb(lerp(a & 255, b[0], k), lerp(a >> 8 & 255, b[1], k), lerp(a >> 16 & 255, b[2], k));
const toneOf = (tones, v, ix, iy) => rgb(...tones[clamp(Math.floor(v * tones.length + (bayerAt(ix, iy) - .5) * .8), 0, tones.length - 1)]);
const vOf = (x, y) => (x + y) / R2, uOf = (x, y) => (x - y) / R2;

/* ---------- 1. địa hình ---------- */
const suoiU = v => -.5 + 1.5 * Math.sin(v * .28 + .5);                                  // tim suối (toạ độ ngang u) theo chiều sâu v
const muc = v => 1.0 - .05 * v - .08 * ss(-4.2, -3.9, v);                                // mực nước: thấp dần ra trước, một bậc thác
const suoiR = v => .17 + .05 * noise(v * .7, 3);                                         // nửa bề rộng suối
const cachSuoi = (x, y) => Math.abs(uOf(x, y) - suoiU(vOf(x, y)));
function hfTho(x, y) {
  const v = vOf(x, y), du = cachSuoi(x, y), m = muc(v), R = suoiR(v);
  let h = .9 - .04 * v + .5 * (noise(x * .17 + 3, y * .17) - .5) + .2 * (noise(x * .45, y * .45 + 5) - .5) + .4 * ss(-2, -10, v);  // đồi cao dần về sau
  h = lerp(h, m + .05 + .12 * Math.max(0, du - R) ** 2, Math.exp(-((du / 1.9) ** 2)));  // thung lũng kéo về mực nước
  return lerp(h, m - .05 - .08 * clamp(1 - (du / R) ** 2, 0, 1), ss(R + .12, R - .02, du));  // lòng suối
}
const HN = 420, HG = 2 * N / HN, HF = new Float32Array((HN + 1) ** 2), SF = new Float32Array((HN + 1) ** 2);
for (let b = 0; b <= HN; b++) for (let a = 0; a <= HN; a++) {
  const x = -N + a * HG, y = -N + b * HG, h = hfTho(x, y), v = vOf(x, y), j = b * (HN + 1) + a;
  HF[j] = h; SF[j] = h < muc(v) && cachSuoi(x, y) < suoiR(v) + .25 ? muc(v) : h;      // SF = "mặt": nước nếu có, không thì đất
}
function luoi(G, x, y) {
  const fx = clamp((x + N) / HG, 0, HN - .001), fy = clamp((y + N) / HG, 0, HN - .001), a = fx | 0, b = fy | 0, u = fx - a, v = fy - b, j = b * (HN + 1) + a;
  return lerp(lerp(G[j], G[j + 1], u), lerp(G[j + HN + 1], G[j + HN + 2], u), v);
}
const hf = (x, y) => luoi(HF, x, y), mat = (x, y) => luoi(SF, x, y), laNuoc = (x, y) => mat(x, y) > hf(x, y) + .004;
castShadow = function (x, y, z, r, strength = 1, dither = .4) {                        // bóng đổ in đúng độ cao địa hình
  const h = mat(x, y), p = project(x + SHADOW_X * (z - h), y + SHADOW_Y * (z - h), h), rx = r * S * 1.05, ry = rx * SIN + 1;
  for (let iy = Math.max(0, Math.floor(p.sy - ry)); iy <= Math.min(H - 1, Math.ceil(p.sy + ry)); iy++)
    for (let ix = Math.max(0, Math.floor(p.sx - rx)); ix <= Math.min(W - 1, Math.ceil(p.sx + rx)); ix++) {
      const dx = (ix + .5 - p.sx) / rx, dy = (iy + .5 - p.sy) / ry, i = iy * W + ix;
      if (dx * dx + dy * dy + (bayerAt(ix, iy) - .5) * dither <= 1 && shadowMask[i] < strength) shadowMask[i] = strength;
    }
};
function bacSang(nx, ny, nz) {                                                          // độ sáng mặt nghiêng, cùng hướng nắng với sphere()
  const nu = (nx - ny) / R2, nh = (nx + ny) / R2;
  return clamp(-.55 * nu - .6 * (nh * SIN - nz * COS) + .58 * (nh * COS + nz * SIN), 0, 1);
}

/* ---------- 2. màu đất, mặt cắt ---------- */
const rung = (x, y) => noise(x * .2 + 7, y * .2 + 2) * .6 + .38 * ss(3, -6, vOf(x, y)) - .02;   // > .5 là rừng, còn lại đồng cỏ
const CO = [[70, 112, 46], [92, 138, 52], [120, 164, 62], [154, 190, 84]], NEN_RUNG = [[44, 64, 42], [58, 82, 48], [76, 100, 54], [98, 116, 62]];
const SOI = [[128, 124, 112], [150, 146, 132], [172, 168, 152], [196, 192, 176]];
function mauDat(x, y, h, ix, iy) {
  const v = vOf(x, y), n1 = noise(x * 2.3, y * 2.3);
  if (cachSuoi(x, y) < suoiR(v) + .08 && h < muc(v) + .06) return [toneOf(SOI, .3 + n1 * .6, ix, iy), 4];
  if (rung(x, y) > .5) return [toneOf(NEN_RUNG, .35 + (n1 - .5) * .6, ix, iy), 2];
  return [toneOf(CO, .5 + (n1 - .5) * .7, ix, iy), 1];
}
function mauCat(z, h, a) {
  const sau = h - z;
  if (sau < .05) return [84, 122, 56];
  if (sau < .4 + noise(a, 2) * .2) return [92, 68, 50];
  if (z > BE + .55) return [128, 96, 68];
  return Math.floor(z * 6 + noise(a * .5, z * 2) * 1.6) % 2 ? [128, 120, 114] : [108, 102, 100];
}

/* ---------- 3. dò tia: mỗi điểm ảnh đi dọc tia nhìn tới khi chạm "mặt" ---------- */
const PU = new Float32Array(W), PW = new Float32Array(H);
for (let ix = 0; ix < W; ix++) PU[ix] = (ix + .5 - OX) / S;
for (let iy = 0; iy < H; iy++) PW[iy] = (iy + .5 - OY) / S;
const gx = new Float32Array(W * H), gy = new Float32Array(W * H), loaiDat = new Uint8Array(W * H), NUOC = [], DAT = [];
function dungNen() {
  const sangPhang = bacSang(0, 0, 1);
  for (let iy = 0; iy < H; iy++) for (let ix = 0; ix < W; ix++) {
    const i = iy * W + ix, u = PU[ix], w = PW[iy];
    const dT = (ZTREN + w * COS) / SIN, dX = (N * R2 - u - w * SIN) / COS, dY = (N * R2 + u - w * SIN) / COS;
    const d1 = Math.min(dT, dX, dY), d0 = Math.max((BE + w * COS) / SIN, (-N * R2 - u - w * SIN) / COS, (-N * R2 + u - w * SIN) / COS);
    if (d1 < d0) continue;                                                             // tia không đi qua khối
    const diem = d => { const v = w * SIN + d * COS; return [(u + v) / R2, (v - u) / R2, d * SIN - w * COS]; };
    const [x1, y1, z1] = diem(d1);
    if (d1 < dT && z1 < mat(x1, y1)) {                                                 // chạm vách trước: mặt cắt đất
      const traiX = dX <= dY, a = traiX ? y1 : x1, h = hf(x1, y1);
      pix[i] = z1 > h && laNuoc(x1, y1) ? rgb(64, 130, 136) : rampOf(mauCat(z1, h, a))[clamp(Math.floor((traiX ? 1.2 : 2.3) + (noise(a * 2, z1 * 7) - .5) * 1.2 + (bayerAt(ix, iy) - .5) * .5), 0, 4)];
      zb[i] = d1; continue;
    }
    const duoi = d => { const [x, y, z] = diem(d); return z <= mat(x, y); };
    let d = d1, cham = false;
    for (; d >= d0; d -= .045) if (duoi(d)) { cham = true; break; }
    if (!cham) continue;
    let lo = d, hi = d + .045;
    for (let k = 0; k < 8; k++) { const m = (lo + hi) / 2; if (duoi(m)) lo = m; else hi = m; }
    const [x, y] = diem(lo), h = hf(x, y), v = vOf(x, y);
    gx[i] = x; gy[i] = y; ground[i] = 1; zb[i] = lo;
    if (laNuoc(x, y)) {                                                                // mặt suối: đáy sỏi nhuộm xanh theo độ sâu + ánh trời
      const k = 1 - Math.exp(-(muc(v) - h) * 7), day = [160, 146, 112];
      pix[i] = rgb(lerp(lerp(day[0] * .85, 38, k), 206, .2), lerp(lerp(day[1] * .95, 128, k), 234, .2), lerp(lerp(day[2] * .95, 132, k), 236, .2));
      loaiDat[i] = 3; kinds[i] = 2; NUOC.push(i, uOf(x, y) - suoiU(v), v, (muc(v - .08) - muc(v + .08)) / .16);
      continue;
    }
    const e = .04, gx_ = (hf(x + e, y) - hf(x - e, y)) / (2 * e), gy_ = (hf(x, y + e) - hf(x, y - e)) / (2 * e), l = Math.hypot(gx_, gy_, 1);
    const sang = lerp(1, bacSang(-gx_ / l, -gy_ / l, 1 / l) / sangPhang, .9), [c, loai] = mauDat(x, y, h, ix, iy);
    pix[i] = rgb((c & 255) * sang * 1.03, (c >> 8 & 255) * sang, (c >> 16 & 255) * sang * .94);
    loaiDat[i] = loai; kinds[i] = loai <= 2 ? KIND_GRASS : 0;
  }
}

/* ---------- 4. cây: lá là con dấu điểm ảnh lưu trong leaves[] để lắc theo gió ---------- */
const DAU = { tron: [[0, 0], [1, 0], [0, 1], [1, 1]], ngan: [[0, 0], [1, 0]] };
function chumLa(c, R, so, pal, k0) {
  const px = [];
  for (let n = 0; n < so; n++) {
    const k = k0 * 97 + n, a = hash(k, 1) * TAU, d = Math.cbrt(hash(k, 2)) * R, h = (hash(k, 3) * 2 - 1) * R * .6;
    const ox = Math.cos(a) * d, oy = Math.sin(a) * d, p = project(c[0] + ox, c[1] + oy, c[2] + h), ix = p.sx | 0, iy = p.sy | 0;
    const tone = .5 + h / R * .45 - (ox + oy) / R * .25 + (hash(k, 4) - .5) * .45;     // trên và phía nắng sáng hơn
    const mau = rgb(...pal[clamp(Math.floor(tone * pal.length + (bayerAt(ix, iy) - .5) * .6), 0, pal.length - 1)]);
    for (const [dx, dy] of hash(k, 5) > .35 ? DAU.tron : DAU.ngan) px.push(ix + dx, iy + dy, p.d + .002, mau);
  }
  leaves.push({ x: c[0], y: c[1], z: c[2], k: k0, r: R, pixels: px });
  castShadow(c[0], c[1], c[2], R * .85);
}
function cayLa(x, y, s, seed) {                                                         // cây lá rộng: thân → 3 cành → nhánh con 3 tầng → chùm lá
  const z0 = hf(x, y), VO = () => [150, 146, 136], pal = [[40, 74, 40], [62, 108, 48], [94, 144, 60], [140, 180, 86]];
  let dem = 0;
  const moc = (p, dir, len, r, sau, k) => {
    const e = p.map((q, n) => q + dir[n] * len);
    capsule(p, e, r, r * .7, VO, 'rough');
    if (sau === 0) { chumLa(e, .26 * s, 58, pal, seed * 31 + dem++); return; }
    for (let c = 0; c < 2 + (hash(k, 7) > .5 ? 1 : 0); c++) {
      const g = hash(k, c + 11) * TAU + c * 2.1;
      let d = [dir[0] * .45 + Math.cos(g) * .85, dir[1] * .45 + Math.sin(g) * .85, dir[2] * .5 + .58 + hash(k, c + 31) * .3];
      const l = Math.hypot(...d); d = d.map(q => q / l);
      moc(e, d, len * (.7 + hash(k, c + 41) * .12), r * .62, sau - 1, k * 5 + c + 1);
    }
  };
  const ngon = [x, y, z0 + .75 * s];
  capsule([x, y, z0 - .03], ngon, .06 * s, .042 * s, VO, 'rough');
  for (let c = 0; c < 3; c++) { const g = seed * .7 + c * 2.1; let d = [Math.cos(g) * .5, Math.sin(g) * .5, 1]; const l = Math.hypot(...d); moc(ngon, d.map(q => q / l), .44 * s, .036 * s, 3, seed * 7 + c); }
  for (let z = .1; z < .75 * s; z += .1) castShadow(x, y, z0 + z, .06 * s);
}
function caySugi(x, y, s, seed) {                                                       // tuyết tùng: thân thẳng, tán nón hẹp nhiều tầng
  const z0 = hf(x, y), cao = 3.1 * s, pal = [[18, 40, 36], [28, 58, 46], [42, 80, 54], [66, 106, 62], [104, 136, 76]];
  capsule([x, y, z0 - .05], [x, y, z0 + cao], .07 * s, .015 * s, () => [124, 84, 62], 'rough');
  for (let tg = 0; tg < 16; tg++) {
    const u = tg / 15, z = z0 + cao * (.3 + .68 * u), R = (.44 * (1 - u) ** .85 + .05) * s, px = [];
    for (let n = 0; n < 30 + 300 * R; n++) {
      const k = seed * 13 + tg * 211 + n, a = hash(k, 1) * TAU, d = (.15 + Math.sqrt(hash(k, 2)) * .85) * R, ox = Math.cos(a) * d, oy = Math.sin(a) * d, oz = -d * .5;
      const p = project(x + ox, y + oy, z + oz), ix = p.sx | 0, iy = p.sy | 0, sx = Math.sign(ox - oy) || 1;
      const mau = rgb(...pal[clamp(Math.floor((.5 - (ox + oy) / (R + .01) * .3 + (hash(k, 4) - .5) * .4 + u * .15) * 5 + (bayerAt(ix, iy) - .5) * .6), 0, 4)]);
      px.push(ix, iy, p.d, mau, ix + sx, iy, p.d, mau);
    }
    leaves.push({ x, y, z, k: seed + tg, r: R, pixels: px });
    castShadow(x, y, z, R * .85);
  }
}
const CAY = [];
function chonCay() {                                                                    // rải cây theo vùng rừng, tránh suối, giữ khoảng cách
  for (let k = 0; k < 6000 && CAY.length < 45; k++) {
    const x = (hash(k, 1) * 2 - 1) * (N - .55), y = (hash(k, 2) * 2 - 1) * (N - .55);
    if (cachSuoi(x, y) < suoiR(vOf(x, y)) + .4 || (rung(x, y) < .5 && hash(k, 3) > .025)) continue;
    if (CAY.some(c => Math.hypot(c[0] - x, c[1] - y) < .9)) continue;
    CAY.push([x, y, .85 + hash(k, 5) * .35, hash(k, 4) < .5 ? 'sugi' : 'la', k + 11]);
  }
}

/* ---------- 5. chuyển động mỗi khung (tuần hoàn theo T) ---------- */
const CON_GIO = [8, 23, 38, 52];
function gioTai(x, y, t) {                                                              // cơn gió: dải Gauss chạy ngang màn hình
  let g = 0;
  for (const t0 of CON_GIO) for (const lech of [-T, 0, T]) { const r = -16 + 2.24 * (t - t0 - lech) - uOf(x, y); if (r > -8 && r < 20) g += .9 * Math.exp(-(((r - 1) / 2.6) ** 2)); }
  return g;
}
const BUI = [];
function trongBui() {                                                                   // cỏ bụi rộng 2 điểm ảnh; ~1/5 bụi trổ bông trắng ở ngọn
  for (let iy = 3; iy < H; iy++) for (let ix = 0; ix < W; ix += 2) {
    const i = iy * W + ix, dong = loaiDat[i] === 1;
    if (kinds[i] !== KIND_GRASS || zb[i] !== groundZ[i] || hash(ix * 3, iy * 5) > (dong ? .5 : .16)) continue;
    const bong = dong && hash(ix * 3 + 7, iy * 5 + 1) < .2;
    BUI.push({ ix, iy, i, x: gx[i], y: gy[i], bong, cao: bong ? 8 + (hash(ix, iy * 2) * 7 | 0) : 2 + (hash(ix, iy * 2) * 5 | 0), goc: Math.round(noise(ix * .05, iy * .1) * 2.2), pha: hash(ix, iy) * 9 });
  }
}
const CO_BUI = [[50, 86, 40], [74, 116, 46], [100, 146, 52], [134, 176, 66], [176, 206, 98]], BONG = [[212, 208, 180], [236, 234, 216], [252, 250, 240]];
function veBui(t) {
  for (const b of BUI) {
    const g = clamp(.3 * sg(t, 11, b.pha) + gioTai(b.x, b.y, t) * 1.7, -.5, 1.7), toi = staticShadow[b.i] ? [.55, .56, .74] : [1, 1, 1];
    for (let k = 1; k <= b.cao; k++) {
      const u = k / b.cao, jx = b.ix + Math.round(g * k * .55 * (.4 + u * .6)), jy = b.iy - Math.round(k * (1 - clamp(g, 0, 1.7) * .25));
      if (jx < 0 || jx >= W - 1 || jy < 0) continue;
      const j = jy * W + jx;
      if ((kinds[j] !== KIND_GRASS && kinds[j] !== KIND_NONE) || zb[j] !== groundZ[j]) continue;
      const c = b.bong && u > .76 ? BONG[clamp(Math.floor((u - .76) * 10) + (g > .8 ? 1 : 0), 0, 2)] : CO_BUI[clamp(b.goc + Math.floor(u * 3) + (g > .8 ? 1 : 0), 0, 4)];
      pix[j] = pix[j + 1] = rgb(c[0] * toi[0], c[1] * toi[1], c[2] * toi[2]);
    }
  }
}
function laCay(t) {
  for (const leaf of leaves) {
    const dx = Math.round(sg(t, 9, leaf.x * .5 + leaf.z * .7) * .6 + gioTai(leaf.x, leaf.y, t) * 1.4), px = leaf.pixels;
    for (let n = 0; n < px.length; n += 4) {
      const ix = px[n] + dx, iy = px[n + 1], i = iy * W + ix;
      if (ix < 0 || iy < 0 || ix >= W || iy >= H || px[n + 2] <= zb[i]) continue;
      zb[i] = px[n + 2]; pix[i] = px[n + 3];
    }
  }
}
function nuocChay(t) {                                                                  // gợn trôi xuôi dòng: đan 2 lớp nhiễu để vòng lặp liền
  const f = t / T, L = 10, chuan = 1 / Math.hypot(1 - f, f);
  for (let n = 0; n < NUOC.length; n += 4) {
    const i = NUOC[n], du = NUOC[n + 1], v = NUOC[n + 2], g = a => noise(du * 9, v * 2.2 - a) * .6 + noise(du * 20, v * 5 + 3 - a * 2.3) * .4;
    const gon = .5 + ((g(L * f) - .5) * (1 - f) + (g(L * (f - 1)) - .5) * f) * chuan;
    const a = NUOC[n + 3] > .2 ? .6 : .3 * ss(.6, .82, gon);                              // bậc thác thì bọt trắng
    if (a > .02) pix[i] = pha(pix[i], [240, 248, 246], a * (staticShadow[i] ? .55 : 1));
  }
}
function bongMay(t) {
  const th = TAU * t / T, ox = Math.cos(th) * 6, oy = Math.sin(th) * 4;
  for (const i of DAT) if (zb[i] === groundZ[i] && noise((gx[i] + ox) * .11 + 5, (gy[i] + oy) * .11) > .64) tint(i, .83, .85, .93);
}

/* ---------- 6. dựng tĩnh một lần, vẽ từng khung ---------- */
function bake() {
  zb.fill(-1e9); pix.fill(rgb(255, 255, 255));
  dungNen();
  groundZ.set(zb);
  chonCay();
  for (const [x, y, s, loai, seed] of CAY) loai === 'sugi' ? caySugi(x, y, s, seed) : cayLa(x, y, s, seed);
  bakeOcclusion();
  staticShadow.set(shadowMask);
  applyShadows(groundZ);
  trongBui();
  for (let i = 0; i < W * H; i++) if (ground[i] && zb[i] === groundZ[i] && loaiDat[i] !== 3) DAT.push(i);
  bakedPix.set(pix); bakedZ.set(zb);
}
function ve(t) {
  t = ((t % T) + T) % T;
  pix.set(bakedPix); zb.set(bakedZ);
  laCay(Math.floor(t * WIND_FPS) / WIND_FPS);                                           // gió nhảy bậc 8 khung/giây cho giống vẽ tay
  nuocChay(t);
  veBui(Math.floor(t * 12) / 12);
  bongMay(t);
  shadeEdges();
  ctx.putImageData(image, 0, 0);
}
bake();
ve(new URLSearchParams(location.search).has('t') ? +new URLSearchParams(location.search).get('t') : 7);
async function quayHet(ten = 'vong', a = 0, b = T) {                                  // quay từng khung PNG gửi lên may_chup.mjs
  const n0 = Math.round(a * FPS), n1 = Math.round(b * FPS);
  let lo = [], dau = n0;
  for (let k = n0; k < n1; k++) {
    ve(k / FPS); lo.push(canvas.toDataURL('image/png'));
    if (lo.length === 15 || k === n1 - 1) { await fetch(`/lo/${ten}/${dau}`, { method: 'POST', body: JSON.stringify(lo) }); dau = k + 1; lo = []; }
  }
  return 'xong ' + (n1 - n0) + ' khung';
}
