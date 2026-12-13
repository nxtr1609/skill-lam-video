'use strict';
// Rạn San Hô Nhìn Cao — sa bàn 18 × 18 ô, mỗi ô ~14 m: một mảng rạn san hô 250 m × 250 m nhìn từ trên cao, nền trắng.
// Phía sau là mặt rạn nông có sóng vỗ ở mép, giữa là các hồ cát trắng xen rãnh san hô, phía trước dốc đổ xuống vực
// xanh thẫm. Độ sâu phóng đại ~2 lần. Chiến thuyền neo trên hồ cát (dây neo xuyên qua nước xuống đáy), thuyền buồm nhỏ,
// xuồng chèo; rùa, cá đuối, cá mập rạn, cá heo, cá rạn li ti; các đàn cá như những đám mây đen, đàn đổi hướng loé bạc.
// Vẽ bằng engine Pixel Plays (MIT); chiến thuyền chép từ "Chiến Thuyền Rạn San Hô" (thuyen.js), thu nhỏ theo TL.
const FPS = 30, T = 90;
const KS = 17 / S, PX = Math.max(1, Math.round(S / 17));
const TL = .5, KT = KS / TL;                  // chiến thuyền dài 6,7 đơn vị gốc → ~3,4 ô ≈ 47 m
const N = 9, M = 3.2, ZTREN = M + .05, BE = -1.2;
const NEN = rgb(255, 255, 255);
const TAU = Math.PI * 2;
const sg = (t, n, p = 0) => Math.sin(TAU * n * t / T + p);
const cg = (t, n, p = 0) => Math.cos(TAU * n * t / T + p);
const ss = (a, b, x) => { const u = clamp((x - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };
const pha = (a, b, k) => rgb(lerp(a & 255, b[0], k), lerp(a >> 8 & 255, b[1], k), lerp(a >> 16 & 255, b[2], k));
const toneOf = (tones, v, ix, iy) => rgb(...tones[clamp(Math.floor(v * tones.length + (bayerAt(ix, iy) - .5) * .8), 0, tones.length - 1)]);

/* ---------- địa hình: mặt rạn nông phía sau, hồ cát giữa, rãnh san hô, dốc ra vực phía trước ---------- */
function hoCat(x, y) { const v = (x + y) / R2; return ss(.56, .7, noise(x * .26 + 3, y * .26 + 1)) * ss(4.5, 1, v) + Math.exp(-((x - .6) ** 2 + (y + .9) ** 2) / 5); }
function ngon(x, y) { const u = (x - y) / R2; return ss(.1, .6, Math.sin(u * 2.4 + noise(x * .35 + 4, y * .35) * 3.5)); }   // ngón san hô bò xuống dốc
function hfTho(x, y) {
  const v = (x + y) / R2, u = (x - y) / R2;
  let h = lerp(M - .7, M - 2.6, ss(0, 9.5, v)) - .6 * ss(4.5, 7, v) * ss(10, 7, v) - .15 * noise(x * .5, y * .5);
  h += .3 * ngon(x, y) * ss(2.5, 5.5, v) * ss(12, 8, v);
  h = lerp(h, M - .32 - .08 * noise(x * 2, y * 2), ss(-7, -9.5, v));                                          // mào rạn sát mặt nước ở mép sau
  const ranh = Math.abs(Math.sin(u * 2.1 + noise(x * .45, y * .45) * 3.2));                                 // rãnh xẻ dọc hướng dốc
  h -= .1 * (1 - ss(.1, .9, ranh)) * ss(-3, 1, v) * ss(8, 4, v);
  const ho = Math.min(1, hoCat(x, y));
  h = lerp(h, Math.min(h, M - 1.05 - .1 * noise(x, y)), ho);
  h += .32 * ss(.72, .86, noise(x * 1.15 + 9, y * 1.15)) * (.4 + .6 * ho);                                  // mỏm san hô
  return Math.max(.35, h);
}
const HN = 420, HG = 2 * N / HN, HF = new Float32Array((HN + 1) * (HN + 1));
for (let b = 0; b <= HN; b++) for (let a = 0; a <= HN; a++) HF[b * (HN + 1) + a] = hfTho(-N + a * HG, -N + b * HG);
function hf(x, y) {
  const fx = clamp((x + N) / HG, 0, HN - .001), fy = clamp((y + N) / HG, 0, HN - .001), a = fx | 0, b = fy | 0, u = fx - a, v = fy - b, j = b * (HN + 1) + a;
  return lerp(lerp(HF[j], HF[j + 1], u), lerp(HF[j + HN + 1], HF[j + HN + 2], u), v);
}
const laSanHo = (x, y) => { const h = hf(x, y); return hoCat(x, y) < .45 && (h > M - 2.1 || (ngon(x, y) > .5 && h > M - 3.2)) ? 1 : h - (M - 1.05 - .1) > .12 ? 1 : 0; };
castShadow = function (x, y, z, r, strength = 1, dither = .4) {
  const h = hf(x, y), p = project(x + SHADOW_X * (z - h), y + SHADOW_Y * (z - h), h);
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

/* ---------- màu đáy ---------- */
const SAN_HO = [[246, 120, 150], [255, 166, 70], [176, 116, 214], [250, 222, 110], [96, 200, 172], [240, 234, 216], [230, 80, 84], [160, 196, 90], [255, 140, 110], [250, 190, 80], [236, 150, 190]];
function mauNen(x, y, h, ix, iy) {
  const n1 = noise(x * 3.1, y * 3.1), hs = hash(ix * 1.7, iy * 2.3);
  if (laSanHo(x, y)) {
    const v = noise(x * 11, y * 11) * .7 + noise(x * 23, y * 23 + 5) * .3;
    if (v > .56 || hs > .95) {
      const c = SAN_HO[(noise(x * 3.3 + 20, y * 3.3) * SAN_HO.length * 1.5 | 0) % SAN_HO.length], k = .8 + (v - .6) * 1.1 + (bayerAt(ix, iy) - .5) * .18, nau = [140, 124, 98];
      return rgb(lerp(c[0], nau[0], .2) * k, lerp(c[1], nau[1], .2) * k, lerp(c[2], nau[2], .2) * k);
    }
    return toneOf([[96, 90, 74], [120, 110, 88], [142, 130, 104], [162, 150, 122]], .3 + n1 * .45 + (v - .4) * .5, ix, iy);
  }
  if (h > M - 1.5) return toneOf([[214, 206, 182], [230, 222, 200], [242, 236, 216], [250, 246, 230]], .45 + (n1 - .5) * .5 + Math.sin((x * .8 - y) * 9 + n1 * 4) * .1, ix, iy);   // hồ cát trắng
  return toneOf([[150, 148, 140], [172, 168, 154], [192, 186, 164], [208, 200, 176]], .3 + (h / M) * .5 + (n1 - .5) * .4, ix, iy);   // cát xám dưới sâu
}
function mauCat(z, h, x) {
  const sau = h - z;
  if (sau < .1 + (noise(x * 3, 1) - .5) * .05) return [222, 208, 170];
  if (sau < .55 + noise(x, 2) * .3) return Math.floor(z * 7 + noise(x * 2, z * 3) * 2) % 2 ? [200, 186, 160] : [184, 170, 146];
  if (hash(Math.floor(x * 14), Math.floor(z * 14)) > .93) return [226, 220, 204];
  return z < BE + .3 ? [70, 66, 76] : [132, 124, 128];
}

/* ---------- dựng nền: dò tia nhìn tới đáy, mặt cắt hoặc vách nước sâu ---------- */
const PU = new Float32Array(W), PW = new Float32Array(H);
for (let ix = 0; ix < W; ix++) PU[ix] = (ix + .5 - OX) / S;
for (let iy = 0; iy < H; iy++) PW[iy] = (iy + .5 - OY) / S;
const dVao = new Float32Array(W * H).fill(-1e9), dTop = new Float32Array(W * H), matNuoc = new Uint8Array(W * H), mx = new Float32Array(W * H), my = new Float32Array(W * H), nenSau = new Uint8Array(W * H);
function dungNen() {
  const sangPhang = bacSang(0, 0, 1, false);
  for (let iy = 0; iy < H; iy++) for (let ix = 0; ix < W; ix++) {
    const i = iy * W + ix, u = PU[ix], w = PW[iy];
    const dT = (ZTREN + w * COS) / SIN, dX = (N * R2 - u - w * SIN) / COS, dY = (N * R2 + u - w * SIN) / COS;
    const d1 = Math.min(dT, dX, dY), d0 = Math.max((BE + w * COS) / SIN, (-N * R2 - u - w * SIN) / COS, (-N * R2 + u - w * SIN) / COS);
    if (d1 < d0) continue;
    const diem = d => { const v = w * SIN + d * COS; return [(u + v) / R2, (v - u) / R2, d * SIN - w * COS]; };
    const [x1, y1, z1] = diem(d1);
    let dTrung;
    if (d1 < dT && z1 < hf(x1, y1)) {
      const mat = dX <= dY ? 1.2 : 2.3, c = mauCat(z1, hf(x1, y1), dX <= dY ? y1 : x1);
      pix[i] = rampOf(c)[clamp(Math.floor(mat + (noise(x1 * 2 + y1 * 2, z1 * 7) - .5) * 1.2 + (bayerAt(ix, iy) - .5) * .5), 0, 4)];
      zb[i] = d1; dTrung = d1;
    } else {
      const duoi = d => { const [x, y, z] = diem(d); return z <= hf(x, y); };
      let d = d1, cham = false;
      for (; d >= d0; d -= .04) if (duoi(d)) { cham = true; break; }
      if (!cham && duoi(d0 - 1e-4)) { cham = true; d = d0; }
      if (!cham) { if (diem(d0)[2] >= M) continue; pix[i] = rgb(30, 74, 110); zb[i] = dTrung = d0; nenSau[i] = 1; }
      else {
        let lo = d, hi = d + .04;
        for (let k = 0; k < 7; k++) { const m = (lo + hi) / 2; if (duoi(m)) lo = m; else hi = m; }
        const [x, y] = diem(lo), h = hf(x, y);
        const e = .04, gx_ = (hf(x + e, y) - hf(x - e, y)) / (2 * e), gy_ = (hf(x, y + e) - hf(x, y - e)) / (2 * e), l = Math.hypot(gx_, gy_, 1);
        const sang = lerp(1, bacSang(-gx_ / l, -gy_ / l, 1 / l, false) / sangPhang, .85);
        const c = mauNen(x, y, h, ix, iy);
        pix[i] = rgb((c & 255) * sang, (c >> 8 & 255) * sang, (c >> 16 & 255) * sang);
        ground[i] = 1; zb[i] = lo; dTrung = lo;
      }
    }
    if (diem(dTrung)[2] < M) {
      const dM = (M + w * COS) / SIN, dW = Math.min(dM, dX, dY);
      dVao[i] = dW; dTop[i] = dM;
      if (dM <= Math.min(dX, dY)) { const v = w * SIN + dM * COS, x = (u + v) / R2, y = (v - u) / R2; if (Math.abs(x) <= N && Math.abs(y) <= N) { matNuoc[i] = 1; mx[i] = x; my[i] = y; } }
    }
  }
}

/* ---------- san hô khối: san hô não, san hô cành, san hô bàn, quạt biển ---------- */
function sanHo1(x, y, h, c, loai, s, k) {
  if (loai < .32) { sphere(x, y, h + .03 * s, .06 * s, c, 'rough'); castShadow(x, y, h + .06 * s, .065 * s); }                                // san hô não / tảng
  else if (loai < .6) {                                                                                                                       // san hô cành (gạc nai)
    for (let m = 0; m < 7; m++) {
      const a = hash(k, m + 10) * TAU, l = (.05 + hash(k, m + 20) * .07) * s, p = [x + Math.cos(a) * l * .55, y + Math.sin(a) * l * .55, h + l];
      capsule([x, y, h], p, .012 * s, .009 * s, () => c, 'solid');
      if (s > 1.1) capsule(p, [p[0] + Math.cos(a + .7) * l * .4, p[1] + Math.sin(a + .7) * l * .4, p[2] + l * .3], .008 * s, .006 * s, () => c, 'solid');
    }
    castShadow(x, y, h + .08 * s, .07 * s);
  } else if (loai < .84) {                                                                                                                    // san hô bàn
    const R = .075 * s, z = h + .07 * s;
    capsule([x, y, h], [x, y, z], .012 * s, .012 * s, () => c, 'solid');
    for (let r = 0; r <= R; r += .3 / S) { const n = Math.max(1, Math.round(r * TAU * S / .7)); for (let m = 0; m < n; m++) { const a = m / n * TAU; plot(x + Math.cos(a) * r, y + Math.sin(a) * r, z + r * .15, rampOf(c)[r > R * .8 ? 2 : 3 + (hash(m, k) > .8 ? 1 : 0)]); } }
    castShadow(x, y, z, R);
  } else {                                                                                                                                    // quạt biển
    const g = hash(k, 6) * Math.PI, ux = Math.cos(g), uy = Math.sin(g);
    for (let m = 0; m < 7; m++) { const a = -1 + m * .33, l = .12 * s; capsule([x, y, h], [x + ux * Math.sin(a) * l, y + uy * Math.sin(a) * l, h + Math.cos(a) * l], .008 * s, .006 * s, () => c, 'solid'); }
  }
}
function veSanHo() {
  // 1) cụm san hô (bommie): một khối đá vôi tròn, phủ kín 10–40 tập đoàn san hô 2–3 màu
  let cum = 0;
  for (let k = 0; k < 40000 && cum < 700; k++) {
    const x = (hash(k, 1) * 2 - 1) * (N - .35), y = (hash(k, 2) * 2 - 1) * (N - .35);
    if (!laSanHo(x, y) || noise(x * 1.3 + 30, y * 1.3) < .3) continue;
    cum++;
    const R = .12 + Math.pow(hash(k, 3), 1.5) * .34, h0 = hf(x, y), Rk = R * .6, zk = Math.min(h0 - R * .25, M - .2 - Rk);
    const mau = [0, 1, 2].map(m => SAN_HO[(hash(k, 4 + m) * SAN_HO.length) | 0]);
    sphere(x, y, zk, Rk, [150, 132, 104], 'rough');
    const so = 10 + (R * 85 | 0);
    for (let m = 0; m < so; m++) {
      const j = k * 61 + m, a = hash(j, 8) * TAU, r = R * Math.sqrt(hash(j, 9)), px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
      const mat = r < Rk ? zk + Math.sqrt(Rk * Rk - r * r) : hf(px, py), s = .8 + hash(j, 11) * 1.1;
      sanHo1(px, py, Math.min(mat, M - .16 * s), mau[(hash(j, 12) * 3) | 0], hash(j, 13), s, j);
    }
  }
  // 2) tập đoàn lẻ rải khắp mặt rạn
  let dat = 0;
  for (let k = 0; k < 16000 && dat < 3200; k++) {
    const x = (hash(k, 21) * 2 - 1) * (N - .15), y = (hash(k, 22) * 2 - 1) * (N - .15);
    if (!laSanHo(x, y) || noise(x * 1.7 + 30, y * 1.7) < .3) continue;
    dat++;
    const s = .7 + hash(k, 25) * .9;
    sanHo1(x, y, Math.min(hf(x, y), M - .16 * s), SAN_HO[(hash(k, 23) * SAN_HO.length) | 0], hash(k, 24), s, k + 90000);
  }
}

/* ---------- vật trên mặt nước và sinh vật ---------- */
function thuyenBuom(x, y, g, buom, than, t, k, s) {
  const fx = Math.cos(g), fy = Math.sin(g), sx = -fy, sy = fx, z = M + .01;
  for (let m = -3; m <= 3; m++) { const r = .022 * s * (1 - Math.abs(m) / 4.2); capsule([x + fx * m * .022 * s, y + fy * m * .022 * s, z], [x + fx * m * .022 * s, y + fy * m * .022 * s, z], r + .006, r + .006, () => than, 'solid'); }
  capsule([x, y, z], [x, y, z + .2 * s], .006 * s, .005 * s, () => [90, 70, 56], 'solid');
  const rung = .01 * s * sg(t, 13, k);
  for (let a = 0; a <= 1; a += .3 / S / (.12 * s)) for (let c = 0; c <= 1 - a; c += .3 / S / (.18 * s)) {
    const ph = .03 * s * Math.sin(Math.PI * a) + rung;
    plot(x - fx * a * .12 * s + sx * ph, y - fy * a * .12 * s + sy * ph, z + .03 * s + c * .18 * s, rampOf(buom)[a < .08 || c < .05 ? 2 : 3 + (Math.sin(a * 9) > .8 ? 1 : 0)]);
  }
  BONG_NHO.push(x, y, z + .1 * s);
}
function xuong(x, y, g, t, s) {
  const fx = Math.cos(g), fy = Math.sin(g), sx = -fy, sy = fx, z = M + .005, mai = .7 * sg(t, 40);
  capsule([x - fx * .05 * s, y - fy * .05 * s, z], [x + fx * .05 * s, y + fy * .05 * s, z], .014 * s, .012 * s, () => [140, 96, 64], 'solid');
  for (const o of [-.02, .02]) sphere(x + fx * o * s, y + fy * o * s, z + .022 * s, .01 * s, [226, 220, 210], 'solid');
  for (const sd of [-1, 1]) capsule([x + sx * sd * .015 * s, y + sy * sd * .015 * s, z + .01 * s], [x + sx * sd * .05 * s + fx * mai * .02 * s, y + sy * sd * .05 * s + fy * mai * .02 * s, z], .004 * s, .004 * s, () => [110, 80, 60], 'solid');
}
const BONG_NHO = [];
// sinh vật phóng to ~2–2,5 lần cho dễ nhìn (kiểu sa bàn), kích thước nhân s
function rua(x, y, g, z, t, k, s = 3) {
  const fx = Math.cos(g), fy = Math.sin(g), sx = -fy, sy = fx, vay = sg(t, 20, k) * .5;
  sphere(x, y, z, .045 * s, [150, 124, 70], 'rough'); sphere(x + fx * .055 * s, y + fy * .055 * s, z, .018 * s, [176, 170, 124], 'solid');
  for (const d of [-1, 1]) capsule([x + fx * .015 * s + sx * d * .035 * s, y + fy * .015 * s + sy * d * .035 * s, z], [x - fx * .01 * s + sx * d * (.075 + .01 * vay) * s, y - fy * .01 * s + sy * d * (.075 + .01 * vay) * s, z + .02 * vay * s], .014 * s, .006 * s, () => [176, 170, 124], 'solid');
  castShadow(x, y, z, .05 * s, 1, .6);
}
function caDuoi(x, y, g, z, t, s = 2.2) {
  const fx = Math.cos(g), fy = Math.sin(g), sx = -fy, sy = fx, vo = sg(t, 15);
  for (let k = -6; k <= 6; k++) sphere(x + sx * k * .024 * s - fx * Math.abs(k) * .01 * s, y + sy * k * .024 * s - fy * Math.abs(k) * .01 * s, z + vo * Math.abs(k) * .006 * s, (.028 - Math.abs(k) * .0018) * s, Math.abs(k) < 2 ? [60, 66, 84] : [36, 40, 56], 'solid');
  for (const d of [-1, 1]) capsule([x + fx * .03 * s + sx * d * .012 * s, y + fy * .03 * s + sy * d * .012 * s, z], [x + fx * .06 * s + sx * d * .02 * s, y + fy * .06 * s + sy * d * .02 * s, z], .007 * s, .004 * s, () => [36, 40, 56], 'solid');
  capsule([x - fx * .03 * s, y - fy * .03 * s, z], [x - fx * .14 * s, y - fy * .14 * s, z], .006 * s, .003 * s, () => [36, 40, 56], 'solid');
  castShadow(x, y, z, .14 * s, 1, .6);
}
function caMap(x, y, g, z, t, k, s = 2.2) {
  const fx = Math.cos(g), fy = Math.sin(g), sx = -fy, sy = fx, c = [126, 136, 150];
  for (let m = 0; m < 7; m++) { const a = (.07 - m * .025) * s, lac = sg(t, 40, k - m * .6) * .004 * m * s; sphere(x + fx * a + sx * lac, y + fy * a + sy * lac, z, [.012, .018, .02, .018, .014, .01, .007][m] * s, c, 'solid'); }
  for (const d of [-1, 1]) capsule([x + fx * .03 * s, y + fy * .03 * s, z], [x + sx * d * .045 * s, y + sy * d * .045 * s, z - .01 * s], .008 * s, .002 * s, () => c, 'solid');
  capsule([x, y, z], [x - fx * .01 * s, y - fy * .01 * s, z + .035 * s], .008 * s, .002 * s, () => c, 'solid');
  castShadow(x, y, z, .04 * s, 1, .6);
}
function caHeo(x, y, g, z, t, k, s = 1.5) {
  const fx = Math.cos(g), fy = Math.sin(g), R = [.008, .014, .02, .022, .02, .016, .012, .008];
  const d = R.map((r, m) => [x - fx * (m - 3) * .022 * s, y - fy * (m - 3) * .022 * s, z + .005 * s * sg(t, 60, k - m * .7)]);
  for (let m = 0; m < R.length - 1; m++) capsule(d[m], d[m + 1], R[m] * s, R[m + 1] * s, () => [86, 100, 124], 'solid');
  capsule(d[3], [d[3][0] - fx * .02 * s, d[3][1] - fy * .02 * s, d[3][2] + .03 * s], .008 * s, .002 * s, () => [86, 100, 124], 'solid');
}
function caNhamVoi(x, y, g, z, t, s = 1.4) { // cá nhám voi: thân dày xám xanh, chấm trắng trên lưng
  const fx = Math.cos(g), fy = Math.sin(g), sx = -fy, sy = fx, c = () => [92, 112, 134], cv = () => [80, 98, 120];
  const R = [.05, .075, .085, .085, .078, .066, .052, .038, .026, .016, .01].map(r => r * s);
  const d = R.map((r, m) => { const lac = .03 * s * sg(t, 12, -m * .5) * (m / R.length) ** 1.5; return [x - fx * m * .085 * s + sx * lac, y - fy * m * .085 * s + sy * lac, z]; });
  for (let m = 0; m < R.length - 1; m++) capsule(d[m], d[m + 1], R[m], R[m + 1], c, 'solid');
  for (const e of [-1, 1]) capsule(d[2], [d[2][0] - fx * .1 * s + sx * e * .19 * s, d[2][1] - fy * .1 * s + sy * e * .19 * s, z - .02 * s], .03 * s, .008 * s, cv, 'solid');
  capsule(d[3], [d[4][0], d[4][1], z + .13 * s], .02 * s, .006 * s, cv, 'solid');
  const e = d[R.length - 1], lac = .06 * s * sg(t, 12, -5);
  capsule(e, [e[0] - fx * .05 * s + sx * lac, e[1] - fy * .05 * s + sy * lac, z + .16 * s], .016 * s, .004 * s, cv, 'solid');
  capsule(e, [e[0] - fx * .06 * s + sx * lac, e[1] - fy * .06 * s + sy * lac, z - .08 * s], .012 * s, .004 * s, cv, 'solid');
  for (let m = 0; m < 160; m++) { const q = hash(m, 301) * (R.length - 2), i = q | 0, r = R[i] * .8 * (hash(m, 302) * 2 - 1); plot(lerp(d[i][0], d[i + 1][0], q - i) + sx * r, lerp(d[i][1], d[i + 1][1], q - i) + sy * r, z + R[i] * .9, rgb(236, 240, 232)); }
  castShadow(x - fx * .4 * s, y - fy * .4 * s, z, .4 * s, 1, .6);
}

/* ---------- lưới ánh sáng: mây, bóng thuyền, vân sáng, cột nắng ---------- */
const GN = 420, G0 = -12, GS = 24 / GN, MASK = new Float32Array(GN * GN), MTMP = new Float32Array(GN * GN), CLD = new Float32Array(GN * GN), SUNG = new Float32Array(GN * GN), CAU = new Float32Array(GN * GN), SHA = new Float32Array(GN * GN);
const SUN_W = [.32, -.1], SUN_A = [.45, -.15];
function gi(x, y) { let a = ((x - G0) / GS) | 0, b = ((y - G0) / GS) | 0; a = a < 0 ? 0 : a >= GN ? GN - 1 : a; b = b < 0 ? 0 : b >= GN ? GN - 1 : b; return b * GN + a; }
function lapLuoi(t) {
  MASK.fill(1);
  const them = arr => { for (let n = 0; n < arr.length; n += 3) { const x = arr[n], y = arr[n + 1], z = arr[n + 2]; MASK[gi(z > M ? x + (z - M) * SUN_A[0] : x - (M - z) * SUN_W[0], z > M ? y + (z - M) * SUN_A[1] : y - (M - z) * SUN_W[1])] = 0; } };
  them(BONG); them(BONG_NHO);
  for (let lan = 0; lan < 2; lan++) {
    for (let b = 0; b < GN; b++) for (let a = 0; a < GN; a++) { const j = b * GN + a; MTMP[j] = (MASK[j] * 2 + (a > 0 ? MASK[j - 1] : 1) + (a < GN - 1 ? MASK[j + 1] : 1)) / 4; }
    for (let b = 0; b < GN; b++) for (let a = 0; a < GN; a++) { const j = b * GN + a; MASK[j] = (MTMP[j] * 2 + (b > 0 ? MTMP[j - GN] : 1) + (b < GN - 1 ? MTMP[j + GN] : 1)) / 4; }
  }
  const th = TAU * t / T, ox = Math.cos(th) * .7, oy = Math.sin(th) * .7, t6 = TAU * 6 * t / T, cx = Math.cos(t6) * 1.4, cy = Math.sin(t6) * 1.4, t2 = TAU * 2 * t / T, sx2 = Math.cos(t2) * .8, sy2 = Math.sin(t2) * .8;
  for (let b = 0; b < GN; b++) for (let a = 0; a < GN; a++) {
    const j = b * GN + a, x = G0 + (a + .5) * GS, y = G0 + (b + .5) * GS;
    const v = noise(x * .09 + ox + 3, y * .09 + oy) * .62 + noise(x * .22 - oy, y * .22 + ox + 7) * .26 + noise(x * .7, y * .7 + 2) * .12;
    CLD[j] = 1 - .4 * ss(.6, .7, v);
    SUNG[j] = CLD[j] * MASK[j];
    const c = noise(x * 4.2 + cx, y * 4.2 + cy) + noise(x * 6.3 - cy, y * 6.3 + cx);
    CAU[j] = Math.max(0, 1 - Math.abs(c - 1) / .1);
    SHA[j] = ss(.52, .8, noise(x * .6 + sx2, y * .6 + sy2 + 11) * .75 + noise(x * 1.6 - sy2 * 2, y * 1.6 + sx2 * 2) * .25) * SUNG[j];
  }
}
const SIG = [.7, .2, .08], INS_NONG = [58, 196, 214], INS_SAU = [12, 58, 112];
function chieuSang() {
  for (let iy = 0; iy < H; iy++) {
    const w = PW[iy];
    for (let ix = 0; ix < W; ix++) {
      const i = iy * W + ix, d = zb[i];
      if (d < -1e8) continue;
      const c = pix[i];
      let r = c & 255, g = c >> 8 & 255, b = c >> 16 & 255;
      const u = PU[ix], v = w * SIN + d * COS, z = d * SIN - w * COS, x = (u + v) / R2, y = (v - u) / R2;
      const L = dVao[i] - d;
      if (L > 0 && z < M) {
        const dep = M - z, j = gi(x - dep * SUN_W[0], y - dep * SUN_W[1]), sun = nenSau[i] ? .8 : SUNG[j], cau = nenSau[i] ? 0 : CAU[j] * ss(2.2, .4, dep);
        const E = .46 + sun * (.66 + cau * .55), tan = .55 + .45 * sun;
        r *= E * Math.exp(-SIG[0] * dep * .5); g *= E * Math.exp(-SIG[1] * dep * .5); b *= E * Math.exp(-SIG[2] * dep * .5);
        const t0 = Math.exp(-SIG[0] * L), t1 = Math.exp(-SIG[1] * L), t2 = Math.exp(-SIG[2] * L), f = ss(0, 2.5, dep);
        let sh = 0;
        if (L > .6) {                                                                                          // cột nắng trong nước sâu
          for (let k = 0; k < 6; k++) {
            const dk = d + (k + .5) / 6 * L, zk = dk * SIN - w * COS, vk = w * SIN + dk * COS, depk = Math.max(0, M - zk);
            sh += SHA[gi((u + vk) / R2 - depk * SUN_W[0], (vk - u) / R2 - depk * SUN_W[1])] * ss(0, 1.5, depk);
          }
          sh = sh / 6 * Math.min(L, 6) * .05 + (bayerAt(ix, iy) - .5) * .008;
        }
        r = r * t0 + lerp(INS_NONG[0], INS_SAU[0], f) * (1 - t0) * tan + 250 * sh;
        g = g * t1 + lerp(INS_NONG[1], INS_SAU[1], f) * (1 - t1) * tan + 248 * sh;
        b = b * t2 + lerp(INS_NONG[2], INS_SAU[2], f) * (1 - t2) * (.35 + .65 * tan) + 230 * sh;
      } else {
        const e = .8 + .28 * CLD[gi(x, y)];
        r *= e * 1.02; g *= e; b *= e * .98;
      }
      pix[i] = rgb(Math.max(0, r), Math.max(0, g), Math.max(0, b));
    }
  }
}

/* ---------- mặt biển ---------- */
const LOE = [];
function matBien(t) {
  LOE.length = 0;
  const th = TAU * 3 * t / T, c3 = Math.cos(th), s3 = Math.sin(th);
  for (let i = 0; i < pix.length; i++) {
    if (!matNuoc[i] || zb[i] >= dTop[i] - .02) continue;
    const x = mx[i], y = my[i], ix = i % W, iy = i / W | 0;
    let c = pix[i];
    const g = noise(x * 5 + c3 * 2, y * 6.5 + s3 * 2) - noise(x * 5 + c3 * 2 + .08, y * 6.5 + s3 * 2 + .05);
    c = pha(c, g > 0 ? [226, 244, 255] : [10, 50, 90], Math.min(.07, Math.abs(g) * .45) + .025);
    const cl = CLD[gi(x, y)];
    if (cl < .95) c = pha(c, [18, 60, 100], (1 - cl) * .2);
    const b = M - hf(x, y);
    if (b < .38) { const bot = ss(.38, .3, b) * .6 * (noise(x * 4 + c3, y * 4 + s3) > .4 ? .7 : .25) * (noise(x * 9, y * 9 + 3) > .35 ? 1 : .4); c = pha(c, [244, 250, 252], Math.min(.75, bot + (bayerAt(ix, iy) - .5) * .12)); }
    const vung = Math.exp(-(((x - 3.5) ** 2) / 22 + ((y + 3.8) ** 2) / 12));
    if (vung > .05) c = pha(c, [250, 248, 236], .06 * vung * cl);
    pix[i] = c;
    const hq = hash(ix * 1.31, iy * 2.71 + 3);
    if (hq > 1 - (.0008 + .016 * vung) * cl && b > .25) LOE.push(i, hq > 1 - .0015 * vung ? 2 : 1, .35 + .4 * vung);
  }
}
function veLoe() {
  for (let n = 0; n < LOE.length; n += 3) {
    const i = LOE[n], a = LOE[n + 2];
    pix[i] = pha(pix[i], [255, 254, 240], a);
    if (LOE[n + 1] === 2) for (const o of [-1, 1, -W, W]) { const j = i + o; if (j >= 0 && j < pix.length && matNuoc[j]) pix[j] = pha(pix[j], [255, 254, 240], a * .45); }
  }
}
function bot(x, y, a) {
  if (Math.abs(x) > N - .02 || Math.abs(y) > N - .02) return;
  const p = project(x, y, M), ix = p.sx | 0, iy = p.sy | 0;
  for (let oy = 0; oy < PX; oy++) for (let ox = 0; ox < PX; ox++) {
    const jx = ix + ox, jy = iy + oy, i = jy * W + jx;
    if (jx < 0 || jy < 0 || jx >= W || jy >= H || p.d + .01 <= zb[i] || !matNuoc[i]) continue;
    pix[i] = pha(pix[i], [242, 250, 252], a);
  }
}
function vetSong(x, y, g, dai, rong, k) {
  const fx = Math.cos(g), fy = Math.sin(g), sx = -fy, sy = fx;
  for (let m = 0; m < dai * 120; m++) {
    const s = m / 120, mo = 1 - s / dai;
    for (const sd of [-1, 1]) if (hash(m * 3 + sd, k) < .55 * mo) bot(x - fx * s + sx * sd * (rong + s * .3) + (hash(m, k + 3) - .5) * .03, y - fy * s + sy * sd * (rong + s * .3), .2 + .4 * mo);
    if (hash(m, k + 7) < .35 * mo) bot(x - fx * s + sx * (hash(m, k + 9) - .5) * .1 * (1 + s * 3), y - fy * s + sy * (hash(m, k + 9) - .5) * .1 * (1 + s * 3), .25 + .45 * mo);
  }
}

/* ---------- đàn cá: đám chấm đen như mây, đàn đổi hướng loé bạc; cá rạn li ti nhiều màu ---------- */
const DAN = [ // [tâm x, tâm y, hướng, dài, rộng, số con, độ sâu, độ loé]
  [3.6, 3.4, -.5, 1.6, .8, 2600, .5, 1], [-3.8, 4.6, 1.8, 1.1, .6, 1500, .45, 0], [5.2, -1.6, 2.4, 1.2, .55, 1600, .55, .45],
  [-5.2, -1.8, .4, .8, .45, 900, .3, 0]];
function veDanCa(t) {
  DAN.forEach(([cx0, cy0, g0, dai, rong, so, sau, loe], d) => {
    const cx = cx0 + .4 * sg(t, 1, d), cy = cy0 + .3 * cg(t, 1, d * 2), g = g0 + .35 * sg(t, 2, d);
    const fx = Math.cos(g), fy = Math.sin(g), sx = -fy, sy = fx;
    for (let k = 0; k < so; k++) {
      const a = hash(k, d + 1) * TAU, q = Math.pow(hash(k, d + 2), .75) * (.75 + .5 * noise(Math.cos(a) * 1.5 + d * 3, Math.sin(a) * 1.5));
      const ex = Math.cos(a) * q * dai, ey = Math.sin(a) * q * rong * (1 - .3 * Math.cos(a)), be = .12 * Math.sin(ex * 2.5 + d);
      const x = cx + fx * ex + sx * (ey + be), y = cy + fy * ex + sy * (ey + be);
      if (M - hf(x, y) < sau + .1 || Math.abs(x) > N - .05 || Math.abs(y) > N - .05) continue;
      const p = project(x, y, M - sau), ix = p.sx | 0, iy = p.sy | 0;
      if (ix < 0 || iy < 0 || ix >= W || iy >= H) continue;
      const i = iy * W + ix;
      if (!matNuoc[i] || zb[i] > p.d) continue;
      const dai_ = Math.sin(ex / dai * 3.2 - 1.2 + d) * .5 + .5, sang = loe * ss(.72, .92, dai_) * (hash(k, 77) > .25 ? 1 : 0);
      pix[i] = sang > .05 ? pha(pix[i], [214, 232, 242], .45 + .4 * sang) : pha(pix[i], [12, 30, 46], .42 + .22 * (1 - q));
    }
  });
}
const CA_RAN = [[250, 214, 60], [60, 140, 240], [250, 120, 60], [240, 240, 236], [120, 220, 230]];
function caRan(t) { // cá rạn li ti lượn trên san hô (vẽ trước khi chiếu sáng để bị nước nhuộm)
  for (let k = 0; k < 4000; k++) {
    let x = (hash(k, 91) * 2 - 1) * (N - .2), y = (hash(k, 92) * 2 - 1) * (N - .2);
    if (!laSanHo(x, y)) continue;
    x += .06 * sg(t, 3 + k % 4, k); y += .06 * cg(t, 3 + k % 5, k);
    const z = Math.min(hf(x, y) + .1 + hash(k, 93) * .15, M - .06), c = rgb(...CA_RAN[k % CA_RAN.length]);
    for (let o = 0; o < PX; o++) plot(x + o * .5 / S, y - o * .5 / S, z, c);
  }
}

/* ---------- dựng cảnh tĩnh ---------- */
function bake() {
  kinds.fill(0); ground.fill(0); shadowMask.fill(0); tufts.length = 0; leaves.length = 0;
  zb.fill(-1e9); groundZ.fill(-1e9); pix.fill(NEN);
  dungNen();
  groundZ.set(zb);
  veSanHo();
  bakeOcclusion();
  staticShadow.set(shadowMask);
  applyShadows(groundZ);
  bakedPix.set(pix); bakedZ.set(zb);
  taoTau();
}
function vienKinh() {
  const ve = (x, y, z) => { const p = project(x, y, z), ix = p.sx | 0, iy = p.sy | 0; if (ix >= 0 && iy >= 0 && ix < W && iy < H) { const i = iy * W + ix; if (p.d + .05 >= zb[i]) pix[i] = pha(pix[i], [220, 246, 255], .1); } };
  const canh = (a, b) => { for (let u = 0; u <= 1; u += .001) ve(lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)); };
  canh([-N, N, M], [N, N, M]); canh([N, N, M], [N, -N, M]);
}

/* ---------- một khung hình ---------- */
const NEO = [-.2, -1.2, 2.5];                                          // chiến thuyền neo trên hồ cát
function viTri() { return NEO; }
function tf(a, b, c) { a *= TL; b *= TL; c *= TL; TF[0] = MT[9] + MT[0] * a + MT[1] * b + MT[2] * c; TF[1] = MT[10] + MT[3] * a + MT[4] * b + MT[5] * c; TF[2] = MT[11] + MT[6] * a + MT[7] * b + MT[8] * c; return TF; }
function veDayNeo() { // xích neo từ mũi tàu xuyên qua nước xuống đáy, neo nằm trên cát
  const a = tf(3.3, .45, .8).slice(), fx = Math.cos(NEO[2]), fy = Math.sin(NEO[2]);
  const qx = NEO[0] + fx * 2.9 + .3, qy = NEO[1] + fy * 2.9, qz = hf(qx, qy);
  const n = Math.ceil(Math.hypot(qx - a[0], qy - a[1], qz - a[2]) * S * 1.5);
  for (let k = 0; k <= n; k++) {
    const s = k / n, z = Math.max(hf(lerp(a[0], qx, s), lerp(a[1], qy, s)) + .01, lerp(a[2], qz, Math.pow(s, .7)) - .25 * Math.sin(Math.PI * s));
    plot(lerp(a[0], qx, s), lerp(a[1], qy, s), z, (k >> 1) % 2 ? rgb(70, 64, 62) : rgb(110, 100, 92));
  }
  capsule([qx, qy, qz + .01], [qx + fx * .14, qy + fy * .14, qz + .01], .012, .012, () => [80, 74, 72], 'solid');
  for (const s of [-1, 1]) capsule([qx + fx * .14, qy + fy * .14, qz + .01], [qx + fx * .08 - fy * .07 * s, qy + fy * .08 + fx * .07 * s, qz + .03], .01, .006, () => [80, 74, 72], 'solid');
}
function ve(t) {
  t = ((t % T) + T) % T;
  pix.set(bakedPix); zb.set(bakedZ);
  BONG = []; BONG_NHO.length = 0; laTau.fill(0);
  caRan(t);
  const psi = veTau(t);
  veDayNeo();
  for (let k = 0; k < 5; k++) { const a = psi + .25 + k * .12, r = 2.3 + .12 * (k % 3); caHeo(NEO[0] + Math.cos(psi) * 2.2 + (k - 2) * .1 * -Math.sin(psi) + .05 * sg(t, 6, k), NEO[1] + Math.sin(psi) * 2.2 + (k - 2) * .1 * Math.cos(psi), psi, M - .08 - .04 * (k % 2), t, k); }
  const sau = (x, y, d) => Math.max(M - d, hf(x, y) + .18);           // giữ sinh vật trên đáy
  [[-4, 2.4, .6 + .2 * sg(t, 1), .5], [-2.4, 0, 2.4, .45], [1.6, -3.2, -.8, .4], [4, -4.8, 1.2, .4], [-.8, 2.4, 3.4, .5], [2.4, -2.2, -2.2, .45], [-4.6, -2.2, .3, .5]]
    .forEach(([x, y, g, d], k) => rua(x, y, g, sau(x, y, d), t, k));
  caDuoi(.8 + .3 * sg(t, 1), .9, 2.6, sau(.8, .9, .45), t); caDuoi(-3.2, 3.6, -.9, sau(-3.2, 3.6, .5), t); caDuoi(-4 + .3 * sg(t, 1, 1), -3.4, 1.4, sau(-4, -3.4, .45), t); caDuoi(5.8, 5.2, -2.4, M - 1.1, t, 2.6);
  caMap(-1.6 + .4 * sg(t, 1, 2), -3.2, .3, sau(-1.6, -3.2, .5), t, 0); caMap(4, -2.6, 2.0, sau(4, -2.6, .5), t, 1); caMap(-4.8, 4.6, -1.2, sau(-4.8, 4.6, .5), t, 2);
  caNhamVoi(-2.2 + .3 * sg(t, 1), 3.8, -2.3, M - .4, t);
  thuyenBuom(-5.2, 4.6, -.6, [246, 240, 226], [236, 236, 230], t, 0, 3.4);
  xuong(1.8, .9, 2.8, t, 2.6);
  for (let k = 0; k < 8; k++) { const x = (hash(k, 41) - .5) * 14, y = (hash(k, 42) - .5) * 14, z = M + 1.2 + hash(k, 43) * .8, vo = Math.floor(t * 6 + k) % 2 ? .03 : -.01; for (const s of [-1, 1]) for (let l = 0; l <= .07; l += .3 / S) plot(x + s * l * .7, y - s * l * .7, z + vo * l / .07, rgb(248, 248, 246)); }
  vienTau();
  lapLuoi(t);
  chieuSang();
  matBien(t);
  for (let n = 0; n < BOT_VO.length; n += 3) if (hash(n, 3) > .35) { const w = tf(BOT_VO[n], BOT_VO[n + 1] + BOT_VO[n + 2] * .3 * hash(n, 5), 0); bot(w[0], w[1], .55); }
  vetSong(-5.2 - Math.cos(-.6) * .25, 4.6 - Math.sin(-.6) * .25, -.6, 2.2, .08, 13);
  vetSong(1.8 - Math.cos(2.8) * .12, .9 - Math.sin(2.8) * .12, 2.8, .5, .04, 51);
  veDanCa(t);
  veLoe();
  vienKinh();
  ctx.putImageData(image, 0, 0);
}

bake();
const thamSo = new URLSearchParams(location.search);
ve(thamSo.has('t') ? +thamSo.get('t') : 20);
