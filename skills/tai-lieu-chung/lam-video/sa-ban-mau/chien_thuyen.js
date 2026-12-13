'use strict';
// Chiến Thuyền Rạn San Hô — sa bàn một khối biển nhiệt đới lơ lửng trên nền đen, nhìn chéo từ trên cao:
// mặt biển gợn sóng trong vắt, một chiến thuyền buồm ba cột chầm chậm đi một vòng quanh sa bàn, kéo vệt sóng trắng;
// nhìn xuyên nước thấy rạn san hô, đàn cá, rùa, cá mập, cá đuối, cá heo lượn trước mũi thuyền.
// Nước nhuộm màu theo quãng đường ánh sáng đi trong nước (đỏ tắt trước, lam còn lâu), cột nắng xiên xuống đáy,
// vân sáng trên cát, bóng thuyền và bóng mây in xuống đáy, mặt nước khúc xạ làm đáy lung linh, thỉnh thoảng loé nắng.
// Mọi chuyển động tuần hoàn theo T nên khung cuối nối liền khung đầu. Vẽ bằng engine Pixel Plays (MIT).
const FPS = 30, T = 90;
const KS = 17 / S, PX = Math.max(1, Math.round(S / 17));   // dựng ở tỉ lệ lớn hơn (ảnh tĩnh) thì lấy mẫu dày hơn, chấm to hơn
const NEN = rgb(255, 255, 255);                               // nền trắng hoàn toàn
const N = 9, M = 6, DAY = -1.8, BE = -2.2;
const TAU = Math.PI * 2;
const sg = (t, n, p = 0) => Math.sin(TAU * n * t / T + p);
const cg = (t, n, p = 0) => Math.cos(TAU * n * t / T + p);
const ss = (a, b, x) => { const u = clamp((x - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); };
const toneOf = (tones, v, ix, iy) => rgb(...tones[clamp(Math.floor(v * tones.length + (bayerAt(ix, iy) - .5) * .7), 0, tones.length - 1)]);
const CAT = [[176, 160, 128], [196, 180, 146], [214, 198, 162], [230, 216, 182]];
const DA = [120, 112, 128];

/* ---------- ánh sáng trong nước ---------- */
const SUN_W = [.37, -.12];   // nắng đi xuống trong nước: mỗi đơn vị sâu lệch ngang bấy nhiêu (đã khúc xạ, dốc hơn)
const SUN_A = [.49, -.16];   // trên mặt nước (xiên hơn)
const SIG = [.085, .024, .015];               // nước hút ánh sáng đỏ nhanh nhất, lam chậm nhất
const INS_NONG = [44, 184, 214], INS_SAU = [16, 98, 156], SKY = [214, 238, 255];
const K = new Float32Array(64);
function datGio(t) { // ban ngày: san hô chỉ phát sáng rất nhẹ, nhịp chậm
  for (let g = 0; g < 64; g++) K[g] = .13 * (.7 + .3 * sg(t, 3 + g % 5, g * 1.3));
  K[5] = .3;
}

/* ---------- điểm tự sáng (giữ từ Rạn San Hô) ---------- */
const emitC = new Uint32Array(W * H), emitZ = new Float32Array(W * H), emitG = new Uint8Array(W * H);
const bakedEmitC = new Uint32Array(W * H), bakedEmitZ = new Float32Array(W * H), bakedEmitG = new Uint8Array(W * H);
const pha = (a, b, k) => rgb(lerp(a & 255, b[0], k), lerp(a >> 8 & 255, b[1], k), lerp(a >> 16 & 255, b[2], k));
function phatSang(ve, neon, g, manh = .65) {
  capture = []; ve(); const cap = capture; capture = null;
  for (let n = 0; n < cap.length; n += 4) {
    const ix = cap[n], iy = cap[n + 1], i = iy * W + ix;
    if (cap[n + 2] <= zb[i]) continue;
    zb[i] = cap[n + 2]; pix[i] = cap[n + 3];
    emitC[i] = pha(cap[n + 3], neon, Math.min(.9, manh + .12)); emitZ[i] = cap[n + 2]; emitG[i] = g;
  }
}
/* ---------- địa hình đáy: phẳng ở phía trước, dốc dần lên thành rạn nông ở phía sau ---------- */
const HN = 160, HG = 2 * N / HN, HF = new Float32Array((HN + 1) * (HN + 1));
for (let b = 0; b <= HN; b++) for (let a = 0; a <= HN; a++) {
  const x = -N + a * HG, y = -N + b * HG, v = (x + y) / R2;
  HF[b * (HN + 1) + a] = Math.max(0, 4.3 * ss(-1, -11.5, v) + (noise(x * .35 + 2, y * .35) - .5) * 1.6 * ss(-1, -6, v));
}
function hf(x, y) {
  const fx = clamp((x + N) / HG, 0, HN - .001), fy = clamp((y + N) / HG, 0, HN - .001), a = fx | 0, b = fy | 0, u = fx - a, v = fy - b, j = b * (HN + 1) + a;
  return lerp(lerp(HF[j], HF[j + 1], u), lerp(HF[j + HN + 1], HF[j + HN + 2], u), v);
}
// bóng của engine chiếu xuống mặt z = 0; ở đây chiếu xuống đúng độ cao địa hình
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
const trongKhoi = (x, y, z = 1) => Math.abs(x) < N - .05 && Math.abs(y) < N - .05 && z > hf(x, y) + .05 && z < M - .05;

/* ---------- đáy cát ---------- */
const DAM_CO = [[-2.5, 6, 2.2], [6.5, -1.5, 1.8], [-7, -1, 1.6]];
function mauDay(x, y, ix, iy, i) {
  for (const [cx, cy, r] of DAM_CO) if (Math.hypot(x - cx, y - cy) < r + (noise(x, y) - .5)) { kinds[i] = KIND_GRASS; return toneOf([[120, 128, 90], [146, 150, 104], [168, 168, 120]], .3 + noise(x * 2, y * 2) * .6, ix, iy); }
  const gon = Math.sin((x * .8 + y * .5) * 3 + noise(x * .4, y * .4) * 4) * .5 + .5;
  if (hash(ix * 3, iy * 5) > .985) return rgb(240, 236, 226);
  if (hf(x, y) > .6 && noise(x * 2.3, y * 2.3) > .62 && hash(ix, iy * 3) > .55) return rgb(...[[226, 214, 200], [206, 186, 176], [190, 170, 180]][hash(ix * 5, iy) * 3 | 0]);   // san hô vụn trên rạn
  return toneOf(CAT, .25 + gon * .35 + (noise(x * 3, y * 3) - .5) * .3, ix, iy);
}
function veMatCat() {
  const ve = (x, y, z, c, base) => {
    const p = project(x, y, z), ix = p.sx | 0, iy = p.sy | 0;
    if (ix < 0 || iy < 0 || ix >= W || iy >= H) return;
    const i = iy * W + ix;
    if (p.d <= zb[i]) return;
    zb[i] = p.d;
    pix[i] = rampOf(c)[clamp(Math.floor(base + (noise(x * 2 + y * 2, z * 7) - .5) * 1.3 + (bayerAt(ix, iy) - .5) * .5), 0, 4)];
  };
  const lop = (a, z) => {
    if (hash(Math.floor(a * 9), Math.floor(z * 9)) > .97) return [236, 230, 214];
    if (z > -.35 + (noise(a, 1) - .5) * .15) return [214, 198, 162];
    if (z > -1 + (noise(a * .4, 2) - .5) * .4) return Math.floor(z * 6 + noise(a, z) * 2) % 2 ? [184, 166, 130] : [166, 150, 118];
    return [120, 112, 116];
  };
  for (let a = -N; a <= N; a += .04 * KS) for (let z = DAY; z <= 0; z += .04 * KS) ve(a, N, z, lop(a, z), 2.3);
  for (let a = -N; a <= N; a += .04 * KS) for (let z = DAY; z <= 0; z += .04 * KS) ve(N, a, z, lop(a + 5, z), 1.2);
  box(-N - .3, -N - .3, BE, N + .3, N + .3, DAY, [40, 44, 56], 3);
}

/* ---------- đá và san hô (giữ từ Rạn San Hô) ---------- */
function da(x, y, r, s) { const h = hf(x, y); sphere(x, y, h + r * .3, r, DA, 'rough'); for (let k = 0; k < 3; k++) sphere(x + (hash(s, k) - .5) * r, y + (hash(s, k + 9) - .5) * r, h + r * .25, r * .6, [104, 100, 118], 'rough'); castShadow(x, y, h + r * .5, r * .9); }
let nhomSo = 10;
const nhomMoi = () => nhomSo = nhomSo >= 41 ? 10 : nhomSo + 1;
function sanHoNhanh(x, y, z0, s, mau, neon, seed) {
  const g = nhomMoi();
  phatSang(() => {
    const moc = (p, dx, dy, len, r, sau, k) => {
      const e = [p[0] + dx * len, p[1] + dy * len, p[2] + len * .95];
      capsule(p, e, r, r * .78, () => mau, 'solid');
      if (sau === 0) { sphere(...e, r * 1.15, mau.map(v => Math.min(255, v * 1.15)), 'solid'); return; }
      for (let c = 0; c < 3; c++) { const a = hash(k, c + seed) * 6.283; moc(e, dx * .4 + Math.cos(a) * .55, dy * .4 + Math.sin(a) * .55, len * .78, r * .76, sau - 1, k * 3 + c); }
    };
    moc([x, y, z0], 0, 0, .55 * s, .13 * s, 3, seed);
  }, neon, g);
  castShadow(x, y, z0 + .6 * s, .6 * s);
}
function sanHoNao(x, y, z0, r, mau, neon) {
  const g = nhomMoi();
  phatSang(() => sphere(x, y, z0 + r * .35, r, mau, 'rough'), neon, g, .55);
  for (let a = 0; a < 6.283; a += .22) for (let b = .2; b < 1.4; b += .05) {
    const zz = z0 + r * .35 + Math.cos(b) * r * 1.01, rr = Math.sin(b) * r * 1.01;
    if (Math.sin(a * 7 + b * 9 + Math.sin(b * 13) * 2) > .6) plot(x + Math.cos(a) * rr, y + Math.sin(a) * rr, zz, rgb(...mau.map(v => v * .6)));
  }
  castShadow(x, y, z0 + r * .4, r);
}
function sanHoBan(x, y, z0, R, mau, neon) {
  const g = nhomMoi();
  phatSang(() => {
    capsule([x, y, z0], [x, y, z0 + .6], .12, .1, () => mau, 'solid');
    for (let r = 0; r <= R; r += .12) { const n = Math.max(1, Math.round(r * 6.283 / .12)); for (let k = 0; k < n; k++) { const a = k / n * 6.283; sphere(x + Math.cos(a) * r, y + Math.sin(a) * r, z0 + .62 + r * .08, .12, mau, 'solid'); } }
  }, neon, g);
  for (let r = .2; r <= R; r += .4) castShadow(x, y, z0 + .62, r);
}
function sanHoOng(x, y, z0, mau, neon, seed) {
  const g = nhomMoi();
  phatSang(() => {
    for (let k = 0; k < 7; k++) {
      const a = hash(seed, k) * 6.283, d = hash(seed, k + 7) * .35, h = .5 + hash(seed, k + 14) * 1.1;
      const px = x + Math.cos(a) * d, py = y + Math.sin(a) * d;
      capsule([px, py, z0], [px + Math.cos(a) * .15, py + Math.sin(a) * .15, z0 + h], .1, .12, () => mau, 'solid');
      sphere(px + Math.cos(a) * .15, py + Math.sin(a) * .15, z0 + h + .02, .09, mau.map(v => v * .55), 'solid');
    }
  }, neon, g);
  castShadow(x, y, z0 + .6, .5);
}
function quatBien(x, y, z0, goc, s, mau, neon) {
  const g = nhomMoi(), ux = Math.cos(goc), uy = Math.sin(goc);
  phatSang(() => {
    for (let k = 0; k < 9; k++) {
      const a = -1.1 + k * .275, len = (1.2 + hash(k, 3) * .4) * s;
      const e = [x + ux * Math.sin(a) * len, y + uy * Math.sin(a) * len, z0 + Math.cos(a) * len];
      capsule([x, y, z0], e, .05, .03, () => mau, 'solid');
      for (let m = 1; m < 4; m++) { const f = m / 4; capsule([x + (e[0] - x) * f, y + (e[1] - y) * f, z0 + (e[2] - z0) * f], [x + (e[0] - x) * (f + .1) + ux * .12, y + (e[1] - y) * (f + .1) + uy * .12, z0 + (e[2] - z0) * (f + .1) + .1], .03, .02, () => mau, 'solid'); }
    }
  }, neon, g);
  castShadow(x, y, z0 + .8 * s, .5 * s);
}
const HAI_QUY = [2.4, 2.2];
function haiQuy(x, y, z0) {
  const g = nhomMoi();
  phatSang(() => {
    sphere(x, y, z0 + .15, .3, [180, 90, 120], 'solid');
    for (let k = 0; k < 40; k++) {
      const a = k * 2.4, d = .1 + hash(k, 1) * .3;
      capsule([x + Math.cos(a) * d * .6, y + Math.sin(a) * d * .6, z0 + .3], [x + Math.cos(a) * (d + .25), y + Math.sin(a) * (d + .25), z0 + .55 + hash(k, 2) * .3], .045, .05, () => [236, 150, 200], 'solid');
    }
  }, [255, 120, 230], g);
}
function trai(x, y, z0) {
  sphere(x - .25, y, z0 + .2, .32, [170, 166, 150], 'rough'); sphere(x + .25, y, z0 + .2, .32, [170, 166, 150], 'rough');
  phatSang(() => { for (let a = -.3; a <= .3; a += .07) sphere(x + a, y + .02, z0 + .38, .08, [100, 70, 160], 'solid'); }, [170, 110, 255], 7, .8);
}
function saoBien(x, y, a0, mau) { // sao biển năm cánh nằm trên cát
  const h = hf(x, y); for (let k = 0; k < 5; k++) { const a = a0 + k * TAU / 5; capsule([x, y, h + .05], [x + Math.cos(a) * .32, y + Math.sin(a) * .32, h + .04], .07, .03, () => mau, 'solid'); }
}
function veRan() {
  const C = { hong: [214, 96, 150], tim: [140, 90, 200], cam: [236, 130, 70], vang: [226, 200, 80], xanh: [70, 180, 190], la: [130, 200, 90], do: [210, 70, 80] };
  const NEON = { hong: [255, 110, 220], tim: [180, 120, 255], cam: [255, 160, 80], vang: [255, 240, 120], xanh: [80, 255, 240], la: [170, 255, 110], do: [255, 90, 120] };
  const CUM = [[-5, -5, 1.4], [3, -6, 1.2], [-6, 3.5, 1.2], [5, 4, 1.4], [0, -.5, 1], [-1.5, -7.5, .9], [7, -3.5, .9], [-1.5, 3, .8], [-7.6, -1, .9], [4.5, -8, .8], [-3.5, -2.2, .9], [1.5, -3.2, .8]];
  CUM.forEach(([x, y, r], k) => da(x, y, r, k));
  const loai = ['hong', 'tim', 'cam', 'vang', 'xanh', 'la', 'do'];
  let k = 0;
  for (const [cx, cy, r] of CUM) for (let m = 0; m < 12; m++, k++) {
    const a = hash(k, 1) * 6.283, d = r * (.15 + hash(k, 2) * 1.05), x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d, z = Math.max(0, r * .9 - d * .55) + hf(x, y);
    const ten = loai[k % loai.length], kieu = k % 5;
    if (kieu === 0) sanHoNhanh(x, y, z, 1 + hash(k, 3) * .6, C[ten], NEON[ten], k);
    else if (kieu === 1) sanHoNao(x, y, z - .1, .38 + hash(k, 4) * .25, C[ten], NEON[ten]);
    else if (kieu === 2) sanHoOng(x, y, z, C[ten], NEON[ten], k);
    else if (kieu === 3) quatBien(x, y, z, hash(k, 5) * 3, .9, C[ten], NEON[ten]);
    else sanHoBan(x, y, z, .6 + hash(k, 6) * .3, C[ten], NEON[ten]);
  }
  for (let m = 0; m < 40; m++, k++) {
    const x = (hash(m, 31) * 2 - 1) * (N - 1), y = (hash(m, 32) * 2 - 1) * (N - 1), ten = loai[m % loai.length];
    if (CUM.some(([cx, cy, r]) => Math.hypot(x - cx, y - cy) < r + .6)) continue;
    const h = hf(x, y);
    [() => sanHoNhanh(x, y, h, .7, C[ten], NEON[ten], k), () => sanHoOng(x, y, h, C[ten], NEON[ten], k), () => sanHoNao(x, y, h - .1, .35, C[ten], NEON[ten]), () => quatBien(x, y, h, hash(m, 7) * 3, .7, C[ten], NEON[ten])][m % 4]();
  }
  haiQuy(...HAI_QUY, 0);
  trai(-3, 7, 0);
  for (let m = 0; m < 10; m++) { // nhím biển
    const x = (hash(m, 51) * 2 - 1) * 8, y = (hash(m, 52) * 2 - 1) * 8, h = hf(x, y);
    sphere(x, y, h + .12, .15, [40, 30, 52], 'solid');
    for (let k = 0; k < 14; k++) { const a = k * 2.4, b = .3 + hash(k, m) * 1.1; capsule([x, y, h + .14], [x + Math.cos(a) * Math.sin(b) * .32, y + Math.sin(a) * Math.sin(b) * .32, h + .14 + Math.cos(b) * .32], .025, .012, () => [30, 24, 40], 'solid'); }
  }
  for (let m = 0; m < 9; m++) saoBien((hash(m, 41) * 2 - 1) * 8, (hash(m, 42) * 2 - 1) * 8, hash(m, 43) * 6, m % 2 ? [230, 110, 60] : [200, 60, 90]);
  // mỏ neo cũ phủ rêu
  capsule([6.8, 7, .1], [6.2, 6.2, 1.6], .1, .1, () => [110, 84, 70], 'rough');
  capsule([7.3, 6.6, .1], [6.3, 7.4, .1], .1, .1, () => [110, 84, 70], 'rough');
  sphere(6.2, 6.2, 1.7, .16, [110, 84, 70], 'rough');
}

/* ---------- khối nước: mỗi điểm ảnh biết tia nhìn vào nước ở đâu ---------- */
const trongNuoc = new Uint8Array(W * H), matNuoc = new Uint8Array(W * H), mx = new Float32Array(W * H), my = new Float32Array(W * H);
const dVao = new Float32Array(W * H), dTop = new Float32Array(W * H), nenSau = new Uint8Array(W * H);
const PU = new Float32Array(W), PW = new Float32Array(H);
for (let ix = 0; ix < W; ix++) PU[ix] = (ix + .5 - OX) / S;
for (let iy = 0; iy < H; iy++) PW[iy] = (iy + .5 - OY) / S;
function lapVungNuoc() {
  const goc = [];
  for (const x of [-N, N]) for (const y of [-N, N]) for (const z of [0, M]) { const p = project(x, y, z); goc.push([p.sx, p.sy]); }
  const pts = goc.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo = [], up = [];
  for (const p of pts) { while (lo.length >= 2 && cross(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
  for (const p of pts.slice().reverse()) { while (up.length >= 2 && cross(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }
  const hull = lo.slice(0, -1).concat(up.slice(0, -1));
  for (let iy = 0; iy < H; iy++) for (let ix = 0; ix < W; ix++) {
    const p = [ix + .5, iy + .5];
    let vao = true;
    for (let k = 0; k < hull.length; k++) if (cross(hull[k], hull[(k + 1) % hull.length], p) < 0) { vao = false; break; }
    if (!vao) continue;
    const i = iy * W + ix, u = PU[ix], w = PW[iy];
    trongNuoc[i] = 1;
    // tia nhìn: v = w·SIN + d·COS, z = d·SIN − w·COS; đi về phía mắt thì d tăng. Điểm vào nước = d lớn nhất còn trong hộp
    const dz = (M + w * COS) / SIN, dx = (N * R2 - u - w * SIN) / COS, dy = (N * R2 + u - w * SIN) / COS;
    dTop[i] = dz; dVao[i] = Math.min(dz, dx, dy);
    if (dz <= Math.min(dx, dy)) {
      const v = w * SIN + dz * COS, x = (u + v) / R2, y = (v - u) / R2;
      if (Math.abs(x) <= N && Math.abs(y) <= N) { matNuoc[i] = 1; mx[i] = x; my[i] = y; }
    }
  }
}

/* ---------- sóng mặt biển: 4 con sóng, tần số nguyên lần theo T ---------- */
const SONG = [[.4, 3.1, .05, 9], [2.1, 2.3, .035, 13], [-1.2, 1.7, .025, 17], [1.0, 1.2, .014, 23]].map(([g, lam, A, n]) => ({ kx: Math.cos(g) * TAU / lam, ky: Math.sin(g) * TAU / lam, A, w: TAU * n / T }));
const SH = { h: 0, hx: 0, hy: 0 };
function song(x, y, t) {
  let h = 0, hx = 0, hy = 0;
  for (const s of SONG) { const ph = s.kx * x + s.ky * y - s.w * t, sn = Math.sin(ph), cs = Math.cos(ph); h += s.A * sn; hx += s.A * s.kx * cs; hy += s.A * s.ky * cs; }
  SH.h = h; SH.hx = hx; SH.hy = hy;
}

/* ---------- chiến thuyền: dựng một lần trong hệ toạ độ thân tàu (a dọc, b ngang, c đứng; c = 0 là mớn nước) ---------- */
const A0 = -3.3, A1 = 3.4, BR = 1.0;
function nuaRong(a) { const t = (a - A0) / (A1 - A0); if (t < .12) return BR * (.8 + .2 * t / .12); if (t < .55) return BR; const u = (t - .55) / .45; return BR * Math.sqrt(Math.max(0, 1 - Math.pow(u, 2.2))); }
const sanH = a => a < -1.6 ? 1.6 : a > 2.1 ? 1.25 : .95;
const manH = a => sanH(a) + .22;
function keel(a) { const t = (a - A0) / (A1 - A0); return t < .08 ? -.5 - .2 * t / .08 : -.7 + .5 * Math.pow(Math.max(0, (t - .6) / .4), 2); }
function hinhCat(a, c) { const k = keel(a), top = manH(a); if (c < .3) { const q = (.3 - c) / (.3 - k); return Math.sqrt(Math.max(0, 1 - q * q)); } return 1 - .12 * Math.pow((c - .3) / (top - .3), 1.5); }
const vo = (a, c) => nuaRong(a) * hinhCat(a, c);
const PAL = [[150, 82, 58], [46, 38, 36], [212, 166, 78], [100, 64, 44], [226, 186, 86], [192, 156, 110], [136, 96, 64], [24, 18, 18], [250, 214, 120], [152, 112, 74], [238, 228, 206], [196, 52, 48], [40, 62, 140], [70, 54, 42]];
const I_DONG = 0, I_DEN = 1, I_OCHRE = 2, I_NAU = 3, I_VANG = 4, I_SAN = 5, I_GO = 6, I_LO = 7, I_KINH = 8, I_RAM = 9, I_BUOM = 10, I_DO = 11, I_LAM = 12, I_DAY = 13;
const RAMP = PAL.map(c => rampOf(c));
const cuaPhao = (a, a0) => Math.abs(((a - a0 + .25) % .5 + .5) % .5 - .25) < .085;
function mauVo(a, c) {
  const top = manH(a), ke = (c % .1 + .1) % .1 < .03 ? -1 : 0;
  if (c > top - .05) return [I_NAU, 1];
  if (c > top - .15 && c < top - .09) return [I_VANG, 0];
  if (c < .08) return [I_DONG, 0];
  if (c < .3) return [I_DEN, 0];
  if (c < .62) return a > -1.45 && a < 1.85 && cuaPhao(a, -1.3) ? (c > .38 && c < .55 ? [I_LO, 0] : c >= .55 && c < .6 ? [I_DO, 0] : [I_OCHRE, ke]) : [I_OCHRE, ke];
  if (c < .7) return [I_DEN, 0];
  if (c < .98) return a > -1.3 && a < 1.7 && cuaPhao(a, -1.05) ? (c > .76 && c < .9 ? [I_LO, 0] : c >= .9 && c < .94 ? [I_DO, 0] : [I_OCHRE, ke]) : [I_OCHRE, ke];
  if (a < -2.2 && c > 1.15 && c < 1.36 && Math.abs(((a + 3.3) % .3) - .15) < .07) return [I_KINH, 0];
  return [I_NAU, ke];
}
let VO_TAU = null;                    // mỗi mẫu: a, b, c, nx, ny, nz, màu, bậc
const COT = [], DAY_CHANG = [], BOT_VO = [];
const BUOM_VUONG = [ // [a cột, z trên, z dưới, nửa rộng trên, nửa rộng dưới, độ phồng]
  [2.0, 3.15, 1.75, 1.3, 1.42, .32], [2.0, 4.5, 3.3, .92, 1.25, .26], [2.0, 5.25, 4.62, .52, .88, .15],
  [.15, 3.45, 1.45, 1.55, 1.7, .38], [.15, 5.0, 3.6, 1.05, 1.5, .3], [.15, 5.85, 5.08, .6, 1.0, .17],
  [-2.3, 4.5, 3.78, .72, .8, .15]];
const BRACE = .55, YD = [-Math.sin(BRACE), Math.cos(BRACE), 0], FW = [Math.cos(BRACE), Math.sin(BRACE), 0];
const DINH_COT = [[2.0, 5.55], [.15, 6.15], [-2.3, 5.25]];
function taoTau() {
  const v = [], B = .03 * KS;
  const day = (a, b, c, n, mau, bac) => { const l = Math.hypot(...n) || 1; v.push(a, b, c, n[0] / l, n[1] / l, n[2] / l, mau, bac); };
  // mạn tàu hai bên
  for (let a = A0; a <= A1; a += B) for (let c = keel(a); c <= manH(a); c += B) for (const sd of [-1, 1]) {
    const e = .02, b = sd * vo(a, c), dba = sd * (vo(a + e, c) - vo(a - e, c)) / (2 * e), dbc = sd * (vo(a, c + e) - vo(a, c - e)) / (2 * e);
    let n = [-dba, 1, -dbc]; if (sd < 0) n = [dba, -1, dbc];   // pháp tuyến chĩa ra ngoài
    const [m, bac] = mauVo(a, c);
    day(a, b, c, n, m, bac);
  }
  // đuôi tàu phẳng: hai hàng cửa sổ vàng, viền vàng
  for (let c = keel(A0); c <= manH(A0); c += B) { const r = vo(A0, c); for (let b = -r; b <= r; b += B) {
    let m = I_NAU, bac = (c % .1 + .1) % .1 < .03 ? -1 : 0;
    if (c < .08) m = I_DONG; else if (c < .3) m = I_DEN;
    else if ((c > 1.18 && c < 1.36 || c > 1.58 && c < 1.74) && Math.abs(((b + 1) % .3) - .15) < .075) { m = I_KINH; bac = 0; }
    else if (c > 1.43 && c < 1.5 || c > .98 && c < 1.05) { m = I_VANG; bac = 0; }
    day(A0, b, c, [-1, 0, 0], m, bac);
  } }
  // sàn tàu: ván dọc, nắp hầm
  for (let a = A0 + .02; a <= A1 - .1; a += B) { const z = sanH(a), r = vo(a, z) - .05; for (let b = -r; b <= r; b += B) {
    let m = I_SAN, bac = Math.abs(((b + 5) % .16) - .08) > .065 ? -1 : 0;
    if (a > -.95 && a < -.35 && Math.abs(b) < .32) { m = I_GO; bac = (Math.abs(((a + 5) % .12) - .06) > .045 || Math.abs(((b + 5) % .12) - .06) > .045) ? -1 : 0; }
    day(a, b, z, [0, 0, 1], m, bac);
  } }
  // vách đứng giữa các tầng sàn (có cửa)
  for (let c = .95; c <= 1.6; c += B) { const r = vo(-1.6, c); for (let b = -r; b <= r; b += B) day(-1.6, b, c, [1, 0, 0], Math.abs(b) < .15 && c < 1.42 ? I_DAY : I_GO, (c % .1) < .03 ? -1 : 0); }
  for (let c = .95; c <= 1.25; c += B) { const r = vo(2.1, c); for (let b = -r; b <= r; b += B) day(2.1, b, c, [-1, 0, 0], I_GO, 0); }
  // mặt trong mạn
  for (let a = A0 + .02; a <= A1 - .15; a += B) for (let c = sanH(a); c <= manH(a); c += B) for (const sd of [-1, 1]) day(a, sd * (vo(a, c) - .045), c, [0, -sd, 0], I_RAM, 0);
  // sàn chòi canh trên cột
  for (const [ac, zc] of [[2.0, 3.65], [.15, 4.05], [-2.3, 3.75]]) for (let a = -.3; a <= .3; a += B) for (let b = -.3; b <= .3; b += B) if (a * a + b * b < .09) day(ac + a, b, zc, [0, 0, 1], I_GO, a * a + b * b > .06 ? -1 : 0);
  VO_TAU = new Float32Array(v);
  // cột, xà, mũi nhọn, pháo, đèn: vẽ bằng capsule mỗi khung
  const go = [118, 84, 56], den = [42, 42, 46];
  COT.push([[2.0, 0, 1.25], [2.0, 0, 5.55], .1, .065, go], [[.15, 0, .95], [.15, 0, 6.15], .115, .07, go], [[-2.3, 0, 1.6], [-2.3, 0, 5.25], .09, .06, go]);
  for (const [am, zt, , hT] of BUOM_VUONG) { const h = hT + .1; COT.push([[am - YD[0] * h, -YD[1] * h, zt], [am + YD[0] * h, YD[1] * h, zt], .055, .055, go]); }
  COT.push([[3.25, 0, 1.15], [5.1, 0, 1.95], .085, .05, go]);              // mũi nhọn
  COT.push([[-2.3, 0, 4.25], [-3.4, 0, 4.9], .05, .04, go], [[-2.3, 0, 2.05], [-3.75, 0, 2.0], .055, .045, go]);  // xà buồm lái
  COT.push([[A0 - .05, 0, 1.9], [A0 - .25, 0, 3.0], .035, .03, go]);       // cột cờ đuôi
  COT.push([[.55, 0, 1.12], [1.45, 0, 1.12], .2, .2, [150, 112, 72]]);     // xuồng con trên sàn
  for (let k = 0; k < 7; k++) for (const sd of [-1, 1]) { const a = -1.3 + k * .5, b = sd * vo(a, .465); COT.push([[a, b, .465], [a, b + sd * .17, .47], .045, .04, den]); }
  for (let k = 0; k < 6; k++) for (const sd of [-1, 1]) { const a = -1.05 + k * .5, b = sd * vo(a, .83); COT.push([[a, b, .83], [a, b + sd * .15, .84], .04, .035, den]); }
  COT.push([[3.42, 0, .95], [3.42, 0, .95], .1, .1, [236, 196, 90]]);      // tượng mũi vàng
  for (const sd of [-1, 1]) { const b = sd * (vo(2.75, .9) + .05); COT.push([[2.75, b, 1.0], [2.75, b, .45], .04, .04, den], [[2.62, b, .5], [2.88, b, .5], .04, .03, den], [[2.75, b, 1.0], [2.75, b, 1.0], .06, .06, den]); }
  for (const b of [-.5, 0, .5]) COT.push([[A0 - .06, b, 2.08 + (b ? 0 : .12)], [A0 - .06, b, 2.08 + (b ? 0 : .12)], .08, .08, [255, 226, 140]]);
  // dây chằng
  for (const [ac, zc] of [[2.0, 3.65], [.15, 4.05], [-2.3, 3.75]]) for (const sd of [-1, 1]) for (let k = 0; k < 4; k++) {
    const a = ac - .35 + k * .17; DAY_CHANG.push([[a, sd * (vo(a, manH(a)) - .02), manH(a)], [ac, sd * .27, zc]]);
  }
  for (const [ac, zc] of [[2.0, 3.65], [.15, 4.05], [-2.3, 3.75]]) for (const sd of [-1, 1]) for (let f = .12; f < .95; f += .1) {
    const P = a => { const b0 = sd * (vo(a, manH(a)) - .02); return [lerp(a, ac, f), lerp(b0, sd * .27, f), lerp(manH(a), zc, f)]; };
    DAY_CHANG.push([P(ac - .35), P(ac + .16)]);
  }
  DAY_CHANG.push([[2.0, 0, 5.5], [5.05, 0, 1.95]], [[.15, 0, 6.1], [2.0, 0, 1.5]], [[.15, 0, 4.1], [1.95, 0, 3.6]], [[-2.3, 0, 5.2], [.15, 0, 3.4]], [[2.0, 0, 4.5], [4.9, 0, 1.9]], [[-3.4, 0, 4.9], [-2.3, 0, 5.2]]);
  for (const [ac, zt] of DINH_COT) for (const sd of [-1, 1]) DAY_CHANG.push([[ac, 0, zt - .1], [ac - .9, sd * (vo(ac - .9, manH(ac - .9)) - .02), manH(ac - .9)]]);
  // bọt quanh mớn nước
  for (let a = A0; a <= A1 + .05; a += .045) for (const sd of [-1, 1]) BOT_VO.push(a, sd * vo(Math.min(a, A1), 0), sd);
}

/* ---------- đường đi của thuyền: vòng elip chậm quanh sa bàn ---------- */
const TAM = [-.4, -.4], E1 = [1 / R2, -1 / R2], E2 = [1 / R2, 1 / R2], RA = 2.9, RB = 1.25;
function viTri(t) {
  const f = TAU * t / T, c = Math.cos(f), s = Math.sin(f);
  const x = TAM[0] + RA * c * E1[0] + RB * s * E2[0], y = TAM[1] + RA * c * E1[1] + RB * s * E2[1];
  const vx = -RA * s * E1[0] + RB * c * E2[0], vy = -RA * s * E1[1] + RB * c * E2[1];
  return [x, y, Math.atan2(vy, vx)];
}
const MT = new Float32Array(12);     // ma trận quay 3×3 + dịch chuyển
function datMaTran(t) {
  const [X, Y, psi] = viTri(t), ro = .028 * sg(t, 7, 1) - .02, pi = .016 * sg(t, 11, 2), Z = M - .03 + .035 * sg(t, 9);
  const cp = Math.cos(pi), sp = Math.sin(pi), cr = Math.cos(ro), sr = Math.sin(ro), cy = Math.cos(psi), sy = Math.sin(psi);
  const col = (a, b, c) => { const a1 = a * cp + c * sp, c1 = -a * sp + c * cp, b2 = b * cr - c1 * sr, c2 = b * sr + c1 * cr; return [a1 * cy - b2 * sy, a1 * sy + b2 * cy, c2]; };
  const ea = col(1, 0, 0), eb = col(0, 1, 0), ec = col(0, 0, 1);
  MT.set([ea[0], eb[0], ec[0], ea[1], eb[1], ec[1], ea[2], eb[2], ec[2], X, Y, Z]);
  return psi;
}
const TF = [0, 0, 0];
function tf(a, b, c) { TF[0] = MT[9] + MT[0] * a + MT[1] * b + MT[2] * c; TF[1] = MT[10] + MT[3] * a + MT[4] * b + MT[5] * c; TF[2] = MT[11] + MT[6] * a + MT[7] * b + MT[8] * c; return TF; }
const laTau = new Uint8Array(W * H);
function datTau(x, y, z, c) {
  const p = project(x, y, z), ix = p.sx | 0, iy = p.sy | 0;
  if (ix < 0 || iy < 0 || ix >= W || iy >= H) return false;
  const i = iy * W + ix;
  if (p.d <= zb[i]) return false;
  zb[i] = p.d; pix[i] = c; laTau[i] = 1;
  return true;
}
// tô sáng theo pháp tuyến như sphere() của engine: sáng từ trên-trái màn hình và phía mắt nhìn
function bacSang(nx, ny, nz, haiMat) {
  const nu = (nx - ny) / R2, nh = (nx + ny) / R2;
  let nd = nh * SIN - nz * COS, nv = nh * COS + nz * SIN, du = nu;
  if (nv < 0) { if (!haiMat) return -1; nv = -nv; nd = -nd; du = -du; }
  return clamp(-.55 * du - .6 * nd + .58 * nv, 0, 1);
}
let BONG = [];                        // điểm của thuyền/chim để in bóng xuống đáy
function veBongDiem(x, y, z) { BONG.push(x, y, z); }
function nhanCap(cap) {
  for (let n = 0; n < cap.length; n += 4) {
    const i = cap[n + 1] * W + cap[n];
    if (cap[n + 2] <= zb[i]) continue;
    zb[i] = cap[n + 2]; pix[i] = cap[n + 3]; laTau[i] = 1;
  }
}
function veBuomMat(P, nu, nv, haiMat, mauOf, bongCach) { // vẽ một mặt buồm tham số P(u,v) → [x,y,z] cục bộ
  let dem = 0;
  for (let j = 0; j <= nv; j++) for (let k = 0; k <= nu; k++) {
    const u = k / nu, v = j / nv, p = P(u, v), pu = P(Math.min(1, u + .02), v), pv = P(u, Math.min(1, v + .02));
    const ta = [pu[0] - p[0], pu[1] - p[1], pu[2] - p[2]], tb = [pv[0] - p[0], pv[1] - p[1], pv[2] - p[2]];
    const n = [ta[1] * tb[2] - ta[2] * tb[1], ta[2] * tb[0] - ta[0] * tb[2], ta[0] * tb[1] - ta[1] * tb[0]];
    const w = tf(p[0], p[1], p[2]), x = w[0], y = w[1], z = w[2];
    const nx = MT[0] * n[0] + MT[1] * n[1] + MT[2] * n[2], ny = MT[3] * n[0] + MT[4] * n[1] + MT[5] * n[2], nz = MT[6] * n[0] + MT[7] * n[1] + MT[8] * n[2], l = Math.hypot(nx, ny, nz) || 1;
    const s = Math.max(.52, bacSang(nx / l, ny / l, nz / l, haiMat));   // vải buồm mỏng, nắng xuyên qua nên không tối hẳn
    const [m, bac] = mauOf(u, v);
    const pp = project(x, y, z);
    datTau(x, y, z, RAMP[m][clamp(Math.floor(s * 4.4 + .3 + bac + (bayerAt(pp.sx | 0, pp.sy | 0) - .5) * .6), 0, 4)]);
    if (++dem % bongCach === 0) veBongDiem(x, y, z);
  }
}
function veTau(t) {
  const psi = datMaTran(t);
  const v = VO_TAU;
  // thân, sàn, đuôi
  for (let n = 0, q = 0; n < v.length; n += 8, q++) {
    const w = tf(v[n], v[n + 1], v[n + 2]), x = w[0], y = w[1], z = w[2];
    const nx = MT[0] * v[n + 3] + MT[1] * v[n + 4] + MT[2] * v[n + 5], ny = MT[3] * v[n + 3] + MT[4] * v[n + 4] + MT[5] * v[n + 5], nz = MT[6] * v[n + 3] + MT[7] * v[n + 4] + MT[8] * v[n + 5];
    if (q % 7 === 0) veBongDiem(x, y, z);
    const s = bacSang(nx, ny, nz, false);
    if (s < 0) continue;
    const m = v[n + 6], pp = project(x, y, z), ix = pp.sx | 0, iy = pp.sy | 0;
    const c = m === I_KINH ? rgb(255, 224, 140) : RAMP[m][clamp(Math.floor(s * 4.4 + .3 + v[n + 7] + (bayerAt(ix, iy) - .5) * .7), 0, 4)];
    datTau(x, y, z, c);
  }
  // cột, xà, pháo, đèn
  capture = [];
  for (const [a, b, r0, r1, mau] of COT) { const p = tf(...a).slice(), q = tf(...b).slice(); capsule(p, q, r0, r1, () => mau, a[0] === b[0] && a[2] === b[2] ? 'gloss' : 'solid'); veBongDiem(...q); }
  const cap = capture; capture = null; nhanCap(cap);
  // buồm vuông: phồng về phía trước, rung nhẹ theo gió
  BUOM_VUONG.forEach(([am, zt, zd, hT, hB, phong], si) => {
    const hw = Math.max(hT, hB), rung = 1 + .05 * sg(t, 17, si * 1.7);
    const P = (u, vv) => {
      const x = u * 2 - 1, h = lerp(hT, hB, vv), bl = phong * rung * Math.pow(1 - x * x, .8) * Math.sin(Math.PI * (.08 + .86 * vv)) + .018 * sg(t, 36, si + x * 2 + vv * 5);
      return [am + YD[0] * x * h + FW[0] * bl, YD[1] * x * h + FW[1] * bl, lerp(zt, zd, vv)];
    };
    veBuomMat(P, Math.ceil(hw * 2 / (.028 * KS)), Math.ceil((zt - zd) / (.028 * KS)), true, (u, vv) => {
      const xx = (u * 2 - 1) * lerp(hT, hB, vv);
      const bac = Math.abs(((xx + 5) % .3) - .15) > .138 || Math.abs(vv - .14) < .012 || Math.abs(vv - .24) < .012 || vv > .965 ? -1 : 0;
      return [I_BUOM, bac];
    }, 5);
  });
  // buồm tam giác mũi tàu và buồm lái
  const tamGiac = (p0, p1, p2, phong, si) => veBuomMat((u, vv) => {
    const a = [lerp(p1[0], p2[0], u), lerp(p1[1], p2[1], u), lerp(p1[2], p2[2], u)];
    const bl = phong * Math.sin(Math.PI * u) * Math.sin(Math.PI * Math.min(1, vv * 1.05)) * (1 + .06 * sg(t, 19, si));
    return [lerp(p0[0], a[0], vv), lerp(p0[1], a[1], vv) + bl, lerp(p0[2], a[2], vv)];
  }, Math.ceil(40 / KS), Math.ceil(80 / KS), true, (u, vv) => [I_BUOM, vv > .97 || Math.abs(((u * 6) % 1) - .5) > .46 ? -1 : 0], 6);
  tamGiac([2.05, 0, 4.45], [4.85, 0, 1.92], [3.55, 0, 1.45], .22, 1);
  tamGiac([2.05, 0, 3.55], [4.15, 0, 1.68], [3.1, 0, 1.42], .16, 2);
  veBuomMat((u, vv) => {
    const tren = [lerp(-2.32, -3.38, u), 0, lerp(4.22, 4.86, u)], duoi = [lerp(-2.36, -3.7, u), 0, 2.08];
    const bl = .2 * Math.sin(Math.PI * u) * Math.sin(Math.PI * vv) * (1 + .06 * sg(t, 21));
    return [lerp(tren[0], duoi[0], vv), bl, lerp(tren[2], duoi[2], vv)];
  }, Math.ceil(50 / KS), Math.ceil(80 / KS), true, (u, vv) => [I_BUOM, Math.abs(((u * 5) % 1) - .5) > .46 ? -1 : 0], 6);
  // dây chằng
  for (const [a, b] of DAY_CHANG) {
    const p = tf(...a).slice(), q = tf(...b).slice(), n = Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) / (.03 * KS));
    for (let k = 0; k <= n; k++) datTau(lerp(p[0], q[0], k / n), lerp(p[1], q[1], k / n), lerp(p[2], q[2], k / n), rgb(58, 44, 34));
  }
  // cờ đuôi nheo trên đỉnh cột và cờ đuôi tàu, bay về phía mũi theo gió
  DINH_COT.forEach(([ac, zt], k) => {
    for (let l = 0; l < 1.4; l += .025 * KS) {
      const song_ = sg(t, 30, k * 2 - l * 5), rong = .1 * (1 - l / 1.5);
      for (let r = -rong; r <= rong; r += .03 * KS) {
        const w = tf(ac + l, .12 * song_ * l, zt + .05 - l * .12 + r);
        datTau(w[0], w[1], w[2], RAMP[Math.abs(r) < rong * .3 ? I_BUOM : I_DO][song_ > 0 ? 3 : 2]);
      }
    }
  });
  for (let l = 0; l < .75; l += .025 * KS) for (let r = 0; r < .45; r += .03 * KS) {
    const song_ = sg(t, 27, 1 - l * 4), w = tf(A0 - .25 + l, .08 * song_ * l, 2.98 - r - l * .05);
    const vien = r < .05 || r > .4 || l > .7;
    datTau(w[0], w[1], w[2], RAMP[vien ? I_VANG : I_LAM][song_ > 0 ? 3 : 2]);
  }
  // thuỷ thủ tí hon
  capture = [];
  const NGUOI = [[-.85 + .8 * sg(t, 3), .35], [1.0 * sg(t, 2, 1) + 1.4, -.45], [-2.85, 0], [2.6, .3], [-1.2, -.5]];
  NGUOI.forEach(([a, b], k) => { const z = sanH(a); const p = tf(a, b, z + .17).slice(), h = tf(a, b, z + .33).slice(); sphere(...p, .085, k % 2 ? [236, 234, 226] : [70, 86, 140], 'solid'); sphere(...h, .065, [226, 180, 140], 'solid'); });
  nhanCap(capture); capture = null;
  return psi;
}
function vienTau() { // viền tối quanh bóng thuyền như phong cách Lakeside
  for (let iy = 1; iy < H - 1; iy++) for (let ix = 1; ix < W - 1; ix++) {
    const i = iy * W + ix;
    if (!laTau[i]) continue;
    const d = zb[i];
    if ((!laTau[i - 1] && zb[i - 1] < d - .4) || (!laTau[i + 1] && zb[i + 1] < d - .4) || (!laTau[i - W] && zb[i - W] < d - .4) || (!laTau[i + W] && zb[i + W] < d - .4)) tint(i, .62, .6, .7);
  }
}

/* ---------- chim hải âu lượn vòng ---------- */
function veChim(t) {
  for (let k = 0; k < 3; k++) {
    const a = TAU * (2 + k % 2) * t / T * (k === 1 ? -1 : 1) + k * 2.1, r = 2.6 + k * .7;
    const x = -1 + Math.cos(a) * r, y = -1.5 + Math.sin(a) * r * .8, z = M + 3.3 + k * .45 + .25 * sg(t, 5, k);
    const huong = a + (k === 1 ? -1 : 1) * Math.PI / 2, fx = Math.cos(huong), fy = Math.sin(huong), sx = -fy, sy = fx;
    const vo_ = sg(t, 70 + k * 6, k), trang = rgb(250, 250, 246), xam = rgb(150, 156, 168), den = rgb(50, 52, 60);
    const buoc = .5 / S;
    for (let l = -.13; l <= .14; l += buoc) datTau(x + fx * l, y + fy * l, z, l > .11 ? rgb(240, 190, 80) : trang);
    for (let s = -1; s <= 1; s += 2) for (let l = .02; l <= .5; l += buoc) for (let r = 0; r < .05 * (1 - l * 1.4); r += buoc) {
      const zz = z + vo_ * l * .45 + (l > .3 ? -vo_ * .04 : 0);
      datTau(x + sx * s * l - fx * (l * .15 + r), y + sy * s * l - fy * (l * .15 + r), zz, l > .38 ? den : l > .16 ? xam : trang);
    }
    for (let s = -1; s <= 1; s += 2) for (let l = .07; l <= .5; l += .14) veBongDiem(x + sx * s * l, y + sy * s * l, z);
    veBongDiem(x, y, z);
  }
}

/* ---------- cá heo lượn trước mũi thuyền, thỉnh thoảng nhảy vọt ---------- */
const NHAY = [14, 41, 68], NHAY_DAI = 1.8;
const ToaDoCaHeo = [];
function veCaHeo(t, psi) {
  ToaDoCaHeo.length = 0;
  const cy = Math.cos(psi), sy = Math.sin(psi), X = MT[9], Y = MT[10];
  for (let k = 0; k < 3; k++) {
    let a = 4.1 + .45 * sg(t, 5, k * 2) + k * .35, b = (k - 1) * .75 + .18 * sg(t, 7, k), c = -.55 - .15 * sg(t, 9, k), doc = .12 * cg(t, 9, k);
    const u = (t - NHAY[k]) / NHAY_DAI;
    if (u > 0 && u < 1) { c = -.55 + 2.0 * Math.sin(Math.PI * u); doc = Math.atan(2.0 * Math.PI * Math.cos(Math.PI * u) / (NHAY_DAI * 2.2)) ; a += u * .8; }
    const R = [.05, .1, .14, .16, .155, .13, .1, .07, .05];
    const wx = X + a * cy - b * sy, wy = Y + a * sy + b * cy, wz = M + c;
    ToaDoCaHeo.push([wx, wy, wz, u]);
    const fx = cy * Math.cos(doc), fy = sy * Math.cos(doc), fz = Math.sin(doc);
    const lung = [70, 88, 116], bung = [196, 206, 214];
    const diem = R.map((r, m) => { const s = (m - 3) * .16, lac = .06 * sg(t, 80, k - m * .7) * (m / 8); return [wx - fx * s, wy - fy * s, wz - fz * s + lac]; });
    R.forEach((r, m) => {   // thân liền mạch: nối các đốt bằng ống thuôn, bụng sáng phía dưới
      const p = diem[m];
      if (m < R.length - 1) {
        const q = diem[m + 1];
        capsule(p, q, r, R[m + 1], () => lung, 'solid');
        if (m > 0 && m < 7) capsule([p[0], p[1], p[2] - r * .4], [q[0], q[1], q[2] - R[m + 1] * .4], r * .72, R[m + 1] * .72, () => bung, 'solid');
      }
      if (m === 3) capsule(p, [p[0] - fx * .14, p[1] - fy * .14, p[2] + .24], .07, .02, () => lung, 'solid');
      if (m === 8) for (const sd of [-1, 1]) capsule(p, [p[0] - fx * .14 - sy * .2 * sd, p[1] - fy * .14 + cy * .2 * sd, p[2]], .05, .02, () => lung, 'solid');
    });
    if (c > -.2) veBongDiem(wx, wy, wz);
  }
}

/* ---------- sinh vật dưới nước (giữ từ Rạn San Hô, chỉnh cho vòng 90 s) ---------- */
function coBien(t) {
  for (const tuft of tufts) {
    const gust = sg(t, 10, tuft.phase) + .5 * sg(t, 23, tuft.phase * 2.3);
    const colors = staticShadow[tuft.i] ? tuftDark : tuftLit;
    for (let k = 1; k <= tuft.height + 1; k++) {
      const jx = tuft.ix + Math.round(gust * .95 * k / 3), jy = tuft.iy - k;
      if (jx < 0 || jx >= W || jy < 0) continue;
      const j = jy * W + jx;
      if ((kinds[j] !== KIND_GRASS && kinds[j] !== KIND_NONE) || zb[j] !== groundZ[j]) continue;
      pix[j] = colors[clamp(tuft.base + k, 1, 4)];
    }
  }
}
const TAO = Array.from({ length: 8 }, (_, k) => [7.6 + hash(k, 1) * 1, -7 + k * 1.1, 3.8 + hash(k, 3) * 1.6, k]).concat(
  Array.from({ length: 6 }, (_, k) => [-8.3 + hash(k, 4) * 1, 1 + k * 1.2, 3.6 + hash(k, 5) * 1.6, k + 9]));
function taoBe(t) {
  for (const [x, y, cao, k] of TAO) {
    const h0 = hf(x, y), dai = Math.min(cao, M - .25 - h0);
    if (dai < .8) continue;
    let p = [x, y, h0];
    for (let m = 1; m <= 12; m++) {
      const z = h0 + dai * m / 12, lech = (z - h0) * .12;
      const q = [x + sg(t, 3, z * .5 + k) * lech, y + cg(t, 2, z * .4 + k) * lech * .6, z];
      capsule(p, q, .07, .06, () => [104, 124, 50], 'solid');
      if (m % 2 === 0) sphere(q[0] + .12, q[1], q[2], .13, [124, 146, 60], 'solid');
      p = q;
    }
    castShadow(x, y, h0 + dai * .6, .3);
  }
}
const DAN_CA = [
  [16, [236, 210, 60], [220, 160, 40], .13, t => [4.6 * sg(t, 1), 4.6 * sg(t, 2, 1), 2.6 + .8 * sg(t, 3)]],
  [22, [80, 150, 230], [60, 110, 200], .1, t => [2.4 * cg(t, 3), 2.4 * sg(t, 3) - .5, 2 + .5 * sg(t, 2)]],
  [12, [240, 240, 236], [40, 40, 50], .14, t => [5.5 * sg(t, 1, 2), 3.5 * sg(t, 1, .5), 3.9 + .6 * sg(t, 2)]],
  [10, [250, 120, 70], [240, 240, 236], .11, t => [-5 + 1.8 * cg(t, 3), 3.5 + 1.8 * sg(t, 3), 2.3 + .4 * sg(t, 4)]],
];
function ca(x, y, z, huong, r, than, duoi, t, k) {
  if (!trongKhoi(x, y, z)) return;
  const fx = Math.cos(huong), fy = Math.sin(huong), ve = sg(t, 180, k) * .05;
  sphere(x, y, z, r, than, 'solid');
  sphere(x + fx * r * .9, y + fy * r * .9, z + r * .1, r * .55, than, 'solid');
  sphere(x - fx * r * 1.4 - fy * ve, y - fy * r * 1.4 + fx * ve, z, r * .6, duoi, 'solid');
}
const BAC = [214, 222, 230], BAC2 = [150, 170, 190];
function veDanCa(t) {
  DAN_CA.forEach(([so, than, duoi, r, duong], d) => {
    const [cx, cy, cz] = duong(t), [ax, ay] = duong(t + .4), huong = Math.atan2(ay - cy, ax - cx);
    for (let k = 0; k < so; k++) {
      const ox = (hash(k, d) - .5) * 2.2, oy = (hash(k, d + 5) - .5) * 2.2, oz = (hash(k, d + 9) - .5) * 1;
      const lac = .15 * sg(t, 15 + k % 5, k);
      ca(cx + ox * Math.cos(huong) - oy * Math.sin(huong) + lac, cy + ox * Math.sin(huong) + oy * Math.cos(huong), cz + oz, huong + lac * .5, r, than, duoi, t, k + d * 50);
    }
  });
  for (let k = 0; k < 2; k++) {
    const a = TAU * 4 * t / T + k * Math.PI;
    ca(HAI_QUY[0] + Math.cos(a) * .55, HAI_QUY[1] + Math.sin(a) * .55, .65 + .1 * sg(t, 10, k), a + Math.PI / 2, .1, [250, 130, 40], [250, 250, 250], t, 900 + k);
  }
  // đàn cá mồi xoáy tròn thành khối
  for (let k = 0; k < 54; k++) {
    const lop = k % 3, a = TAU * (8 + lop * 2) * t / T + hash(k, 81) * TAU, r = .5 + lop * .28 + .08 * sg(t, 12, k);
    ca(-3.2 + Math.cos(a) * r, -1.6 + Math.sin(a) * r, 3.3 + (hash(k, 82) - .5) * 1.2 + .15 * sg(t, 9, k), a + Math.PI / 2, .075, BAC, BAC2, t, 300 + k);
  }
}
function quaVung(t, t0, t1, a, b) {
  if (t < t0 || t > t1) return null;
  const u = (t - t0) / (t1 - t0);
  return { x: lerp(a[0], b[0], u), y: lerp(a[1], b[1], u), z: lerp(a[2], b[2], u), huong: Math.atan2(b[1] - a[1], b[0] - a[0]) };
}
const MAI_RUA = [96, 110, 70], DA_RUA = [150, 150, 110], DA_CAMAP = [130, 140, 152], DA_DUOI = [56, 62, 80];
function rua(v, t) {
  const fx = Math.cos(v.huong), fy = Math.sin(v.huong), sx = -fy, sy = fx, P = (a, b, c) => [v.x + fx * a + sx * b, v.y + fy * a + sy * b, v.z + c];
  const vay = sg(t, 25) * .5;
  for (const [a, b] of [[.35, 0], [0, 0], [-.35, 0], [.15, .3], [.15, -.3], [-.2, .3], [-.2, -.3]]) { const p = P(a, b, .05); if (trongKhoi(...p)) sphere(...p, .32, MAI_RUA, 'rough'); }
  const dau = P(.85, 0, .05); if (trongKhoi(...dau)) sphere(...dau, .17, DA_RUA, 'solid');
  for (const s of [-1, 1]) {
    const goc = P(.35, .4 * s, 0), mut = P(.15, (1.1 + .1 * vay) * s, .55 * vay - .1);
    if (trongKhoi(...goc) && trongKhoi(...mut)) capsule(goc, mut, .12, .06, () => DA_RUA, 'solid');
    const g2 = P(-.45, .3 * s, 0), m2 = P(-.75, .5 * s, -.05);
    if (trongKhoi(...g2) && trongKhoi(...m2)) capsule(g2, m2, .08, .04, () => DA_RUA, 'solid');
  }
  castShadow(v.x, v.y, v.z, .8, 1, .6);
}
function camap(v, t) {
  const fx = Math.cos(v.huong), fy = Math.sin(v.huong), sx = -fy, sy = fx;
  const R = [.16, .24, .28, .26, .21, .15, .1, .07];
  let duoi = null;
  R.forEach((r, k) => {
    const a = .9 - k * .38, lac = sg(t, 45, -k * .6) * .045 * k;
    const p = [v.x + fx * a + sx * lac, v.y + fy * a + sy * lac, v.z];
    if (trongKhoi(...p)) sphere(...p, r, DA_CAMAP, 'solid');
    if (k === 2 && trongKhoi(...p)) { capsule(p, [p[0] - fx * .25, p[1] - fy * .25, p[2] + .5], .08, .02, () => DA_CAMAP, 'solid'); for (const s of [-1, 1]) capsule(p, [p[0] - fx * .2 + sx * .55 * s, p[1] - fy * .2 + sy * .55 * s, p[2] - .2], .07, .02, () => DA_CAMAP, 'solid'); }
    if (k === R.length - 1) duoi = p;
  });
  if (duoi && trongKhoi(...duoi)) { capsule(duoi, [duoi[0] - fx * .35, duoi[1] - fy * .35, duoi[2] + .45], .06, .02, () => DA_CAMAP, 'solid'); capsule(duoi, [duoi[0] - fx * .3, duoi[1] - fy * .3, duoi[2] - .3], .05, .02, () => DA_CAMAP, 'solid'); }
  castShadow(v.x, v.y, v.z, .5, 1, .6);
}
function caDuoi(v, t) {
  const fx = Math.cos(v.huong), fy = Math.sin(v.huong), sx = -fy, sy = fx, vo_ = sg(t, 18);
  for (let k = -6; k <= 6; k++) {
    const b = k * .28, a = -Math.abs(k) * .12, z = v.z + vo_ * Math.abs(k) * .07;
    const p = [v.x + fx * a + sx * b, v.y + fy * a + sy * b, z];
    if (trongKhoi(...p)) sphere(...p, k === 0 ? .3 : .24 - Math.abs(k) * .015, DA_DUOI, 'solid');
  }
  const duoi = [v.x - fx * 1.4, v.y - fy * 1.4, v.z]; if (trongKhoi(...duoi)) capsule([v.x - fx * .3, v.y - fy * .3, v.z], duoi, .04, .02, () => DA_DUOI, 'solid');
  castShadow(v.x, v.y, v.z, 1.2, 1, .6);
}
const SUA = Array.from({ length: 3 }, (_, k) => [(hash(k, 61) * 2 - 1) * 6, (hash(k, 62) * 2 - 1) * 6, 3.6 + hash(k, 63) * 1.2, k]);
function veSua(t) {
  for (const [x0, y0, zc, k] of SUA) {
    const x = x0 + 1.4 * sg(t, 1, k), y = y0 + 1.1 * cg(t, 1, k * 2), z = zc + .7 * sg(t, 2, k * 1.7);
    const bop = sg(t, 36, k), r = .32 * (1 + .14 * bop), mau = k % 2 ? [236, 190, 220] : [190, 220, 240], neon = k % 2 ? [255, 140, 230] : [120, 230, 255];
    phatSang(() => {
      for (let a = 0; a < 6.283; a += .5) for (let b = 0; b < 1.3; b += .32) sphere(x + Math.cos(a) * Math.sin(b) * r, y + Math.sin(a) * Math.sin(b) * r, z + Math.cos(b) * r * (.7 - .1 * bop), .1, mau, 'solid');
      for (let m = 0; m < 6; m++) {
        const a = m / 6 * 6.283; let p = [x + Math.cos(a) * r * .7, y + Math.sin(a) * r * .7, z];
        for (let s = 1; s <= 4; s++) { const q = [p[0] + sg(t, 20, s + m) * .04, p[1], p[2] - .22]; capsule(p, q, .025, .02, () => mau, 'solid'); p = q; }
      }
    }, neon, 5, .7);
  }
}
const PHU_DU = Array.from({ length: 60 }, (_, k) => [(hash(k, 71) * 2 - 1) * (N - .3), (hash(k, 72) * 2 - 1) * (N - .3), .3 + hash(k, 73) * (M - .8), k]);
function vePhuDu(t) {
  const c = rgb(226, 240, 244);
  for (const [x, y, z, k] of PHU_DU) {
    const p = [x + .3 * sg(t, 1, k), y + .3 * cg(t, 1, k * 1.3), z + .25 * sg(t, 2, k * .7)];
    if (!trongKhoi(...p) || sg(t, 20 + k % 10, k) < -.4) continue;
    plot(...p, c);
  }
}
function veBongBong(t) {
  for (const [x, y] of [[-3, 7], [-5.2, -4.4], [3.4, -5.6]]) for (let k = 0; k < 6; k++) {
    const ck = T / 18, age = ((t + k * ck / 6) % ck) / ck, z = .4 + age * (M - .5);
    plot(x + sg(t, 60, k) * .08 + age * .2, y, z, rgb(220, 240, 250));
  }
}

/* ---------- lưới ánh sáng trên mặt nước: mây, bóng thuyền, vân sáng, cột nắng ---------- */
const GN = Math.round(192 / KS), G0 = -12, GS = 24 / GN;
const MASK = new Float32Array(GN * GN), MTMP = new Float32Array(GN * GN), CLD = new Float32Array(GN * GN), SUNG = new Float32Array(GN * GN), CAU = new Float32Array(GN * GN), SHA = new Float32Array(GN * GN);
function gi(x, y) {
  let a = ((x - G0) / GS) | 0, b = ((y - G0) / GS) | 0;
  a = a < 0 ? 0 : a >= GN ? GN - 1 : a; b = b < 0 ? 0 : b >= GN ? GN - 1 : b;
  return b * GN + a;
}
function lapLuoi(t) {
  MASK.fill(1);
  for (let n = 0; n < BONG.length; n += 3) {         // chiếu từng điểm của thuyền/chim theo hướng nắng xuống mặt nước
    const x = BONG[n], y = BONG[n + 1], z = BONG[n + 2];
    const qx = z > M ? x + (z - M) * SUN_A[0] : x - (M - z) * SUN_W[0], qy = z > M ? y + (z - M) * SUN_A[1] : y - (M - z) * SUN_W[1];
    MASK[gi(qx, qy)] = 0;
  }
  for (let lan = 0; lan < 2; lan++) {                // làm mềm mép bóng
    for (let b = 0; b < GN; b++) for (let a = 0; a < GN; a++) { const j = b * GN + a; MTMP[j] = (MASK[j] * 2 + (a > 0 ? MASK[j - 1] : 1) + (a < GN - 1 ? MASK[j + 1] : 1)) / 4; }
    for (let b = 0; b < GN; b++) for (let a = 0; a < GN; a++) { const j = b * GN + a; MASK[j] = (MTMP[j] * 2 + (b > 0 ? MTMP[j - GN] : 1) + (b < GN - 1 ? MTMP[j + GN] : 1)) / 4; }
  }
  const th = TAU * t / T, cox = Math.cos(th) * .9, coy = Math.sin(th) * .9;
  const t6 = TAU * 6 * t / T, ox = Math.cos(t6) * 1.6, oy = Math.sin(t6) * 1.6, t5 = TAU * 5 * t / T, s5 = Math.sin(t5) * 1.2, c5 = Math.cos(t5) * 1.2;
  const t2 = TAU * 2 * t / T, sx2 = Math.cos(t2) * .9, sy2 = Math.sin(t2) * .9;
  for (let b = 0; b < GN; b++) for (let a = 0; a < GN; a++) {
    const j = b * GN + a, x = G0 + (a + .5) * GS, y = G0 + (b + .5) * GS;
    const v = noise(x * .07 + cox + 3, y * .07 + coy) * .65 + noise(x * .17 - coy, y * .17 + cox + 7) * .35;
    const may = 1 - .5 * ss(.6, .72, v);
    CLD[j] = may;
    const sun = may * MASK[j];
    SUNG[j] = sun;
    const c = noise(x * 1.1 + ox, y * 1.1 + oy) + noise(x * 1.7 - s5, y * 1.7 + c5);
    CAU[j] = Math.max(0, 1 - Math.abs(c - 1) / .09);
    const s = noise(x * .33 + sx2, y * .33 + sy2 + 11) * .75 + noise(x * .9 - sy2 * 2, y * .9 + sx2 * 2) * .25;
    SHA[j] = ss(.52, .78, s) * sun;
  }
}

/* ---------- chiếu sáng từng điểm ảnh theo vị trí thật trong nước ---------- */
function chieuSang() {
  for (let iy = 0; iy < H; iy++) {
    const w = PW[iy];
    for (let ix = 0; ix < W; ix++) {
      const i = iy * W + ix, d = zb[i];
      if (d < -1e8) continue;
      const c = pix[i];
      let r = c & 255, g = c >> 8 & 255, b = c >> 16 & 255;
      if (emitC[i] && d === emitZ[i]) { const k = K[emitG[i]], e = emitC[i]; r = lerp(r, e & 255, k); g = lerp(g, e >> 8 & 255, k); b = lerp(b, e >> 16 & 255, k); }
      const u = PU[ix], v = w * SIN + d * COS, z = d * SIN - w * COS, x = (u + v) / R2, y = (v - u) / R2;
      const L = trongNuoc[i] ? dVao[i] - d : 0;
      if (L > 0 && z < M + .1) {
        const dep = Math.max(0, M - z), j = gi(x - dep * SUN_W[0], y - dep * SUN_W[1]);
        const sun = nenSau[i] ? .8 : SUNG[j], cau = nenSau[i] ? 0 : CAU[j] * Math.min(1, dep / 1.2);
        const E = .36 + sun * (.78 + cau * .9), tan = .5 + .5 * sun;
        r *= E * Math.exp(-SIG[0] * dep) * 1.06; g *= E * Math.exp(-SIG[1] * dep) * 1.03; b *= E * Math.exp(-SIG[2] * dep);
        const t0 = Math.exp(-SIG[0] * L), t1 = Math.exp(-SIG[1] * L), t2 = Math.exp(-SIG[2] * L), f = Math.min(1, dep / M);
        // cột nắng: cộng dồn độ sáng các tia nắng dọc quãng tia nhìn đi trong nước
        let sh = 0;
        for (let k = 0; k < 6; k++) {
          const dk = d + (k + .5) / 6 * L, zk = dk * SIN - w * COS, vk = w * SIN + dk * COS, depk = Math.max(0, M - zk);
          sh += SHA[gi((u + vk) / R2 - depk * SUN_W[0], (vk - u) / R2 - depk * SUN_W[1])] * (1 - depk / M * .5);
        }
        sh = sh / 6 * Math.min(L, 12) * .075 + (bayerAt(ix, iy) - .5) * .012;
        r = r * t0 + lerp(INS_NONG[0], INS_SAU[0], f) * (1 - t0) * tan + 255 * sh;
        g = g * t1 + lerp(INS_NONG[1], INS_SAU[1], f) * (1 - t1) * tan + 250 * sh;
        b = b * t2 + lerp(INS_NONG[2], INS_SAU[2], f) * (1 - t2) * (.3 + .7 * tan) + 226 * sh;
      } else {
        const e = .8 + .28 * CLD[gi(x, y)];
        r *= e * 1.02; g *= e; b *= e * .98;
      }
      pix[i] = rgb(Math.max(0, r), Math.max(0, g), Math.max(0, b));
    }
  }
}

/* ---------- mặt biển: khúc xạ, ánh trời, gợn sóng, loé nắng ---------- */
const pixA = new Uint32Array(W * H);
const LOE = [];
function matBien(t) {
  pixA.set(pix);
  LOE.length = 0;
  const th = TAU * 4 * t / T, c4 = Math.cos(th), s4 = Math.sin(th), song2 = .5 + .5 * sg(t, 2, 1);
  for (let i = 0; i < pix.length; i++) {
    if (!matNuoc[i] || zb[i] >= dTop[i] - .03) continue;
    const x = mx[i], y = my[i];
    song(x, y, t);
    const L = Math.min(14, dTop[i] - zb[i]);
    const ox = clamp(Math.round(SH.hx * L / KS), -3 * PX, 3 * PX), oy = clamp(Math.round(SH.hy * L * .6 / KS), -2 * PX, 2 * PX);
    let c = pix[i];
    if (ox || oy) { const j = i + oy * W + ox; if (j >= 0 && j < pix.length && matNuoc[j] && zb[j] < dTop[j] - .03) c = pixA[j]; }
    const nghieng = -SH.hx * .55 - SH.hy * .35;
    const v = noise(x * .9 + c4 * 1.4, y * .9 + s4 * 1.4) + noise(x * 1.6 - s4 * 1.1, y * 1.6 + c4 * 1.1);
    const gon = Math.abs(v - 1) < .045;
    const cl = CLD[gi(x, y)];
    let k = .05 + Math.max(0, nghieng) * .8 + (gon ? .035 : 0);
    if (nghieng < -.05) c = pha(c, [10, 60, 100], .06);
    c = pha(c, SKY, Math.min(.4, k));
    if (cl < .9) c = pha(c, [20, 70, 110], (1 - cl) * .25);
    pix[i] = c;
    // loé nắng: điểm sáng chớp tắt trên đỉnh sóng, dày hơn ở vùng phản chiếu mặt trời, có lúc rộ lên
    const ix = i % W, iy = i / W | 0, hq = hash(ix * 1.3, iy * 2.7 + 5);
    if (hq > 1 - .025 * KS * KS && SH.h > .015) {
      const vung = Math.exp(-((x + 4.5) ** 2 + (y + 3.5) ** 2) / 40);
      const nhay = sg(t, 40 + ((hq * 1e4) % 40 | 0), hq * 977);
      const nguong = 1 - (.012 + .06 * vung * song2) * cl * cl;
      if (nhay > nguong) LOE.push(i, nhay > 1 - (nguong < .97 ? .004 : 0) ? 2 : 1);
    }
  }
}
function veLoe() {
  for (let n = 0; n < LOE.length; n += 2) {
    const i = LOE[n];
    pix[i] = rgb(255, 255, 244);
    const dai = LOE[n + 1] === 2 ? 2 * PX : PX - 1;
    for (let k = 1; k <= dai; k++) for (const o of [-k, k, -W * k, W * k]) { const j = i + o; if (j >= 0 && j < pix.length && matNuoc[j] && !laTau[j]) pix[j] = pha(pix[j], [255, 255, 240], .7 * (1 - (k - 1) / (dai + 1))); }
  }
}
function bot(x, y, a) { // một chấm bọt trắng trên mặt biển (che bởi thân tàu nhờ chiều sâu)
  if (Math.abs(x) > N - .03 || Math.abs(y) > N - .03) return;
  const p = project(x, y, M), ix = p.sx | 0, iy = p.sy | 0;
  if (ix < 0 || iy < 0 || ix >= W || iy >= H) return;
  for (let oy = 0; oy < PX; oy++) for (let ox = 0; ox < PX; ox++) {
    const jx = ix + ox, jy = iy + oy, i = jy * W + jx;
    if (jx >= W || jy >= H || p.d + .02 <= zb[i] || !matNuoc[i]) continue;
    pix[i] = pha(pix[i], [240, 250, 252], a);
  }
}
function veBot(t, psi) {
  const fr = Math.floor(((t % T) + T) % T * 10);
  // bọt quanh mớn nước, dày ở mũi
  for (let n = 0, k = 0; n < BOT_VO.length; n += 3, k++) {
    const a = BOT_VO[n], b = BOT_VO[n + 1], sd = BOT_VO[n + 2], mui = a > 2.4 ? (a - 2.4) * 1.2 : 0;
    for (let m = 0; m < 1 + (mui > 0 ? 2 : 0); m++) {
      const h = hash(k * 3 + m, fr), off = .03 + h * (.1 + mui * .35);
      if (hash(k + m * 7, fr + 3) > .7 + mui * .3) continue;
      const w = tf(a + (mui ? h * .15 : 0), b + sd * off, 0);
      bot(w[0], w[1], .55 + .35 * (1 - h));
    }
  }
  // vệt sóng sau đuôi: hai cánh chữ V loe dần và dải bọt giữa, chấm bọt nằm yên trên nước khi thuyền đi qua
  for (let k = 1; k <= 150; k++) {
    const tau = k * .1, tt = t - tau, [sx, sy, ps] = viTri(tt), key = Math.round(((tt % T) + T) % T * 10);
    const ex = sx - Math.cos(ps) * 3.15, ey = sy - Math.sin(ps) * 3.15, px = -Math.sin(ps), py = Math.cos(ps), con = 1 - tau / 15;
    for (const sd of [-1, 1]) for (let m = 0; m < 3; m++) {
      if (hash(key * 3 + m, sd + 5) > con) continue;
      const lat = .7 + tau * .085 + (hash(key, m + sd * 3) - .5) * .18, lui = (hash(key + 1, m) - .5) * .1;
      bot(ex + px * sd * lat - Math.cos(ps) * lui, ey + py * sd * lat - Math.sin(ps) * lui, .35 + .45 * con);
    }
    for (let m = 0; m < 3; m++) if (hash(key, 9 + m) < con * .85) {
      const lat = (hash(key, 11 + m) - .5) * .7 * (1 + tau * .06);
      bot(ex + px * lat, ey + py * lat, .3 + .5 * con);
    }
  }
  // cá heo nhô lên: bọt quanh lưng, vòng tung toé khi lao lên và rơi xuống
  ToaDoCaHeo.forEach(([x, y, z, u], k) => {
    if (z > M - .35 && z < M + .3) for (let m = 0; m < 10; m++) bot(x + (hash(m, k + fr) - .5) * .5, y + (hash(m + 5, k + fr) - .5) * .5, .7);
    for (const tVa of [NHAY[k] + NHAY_DAI * .07, NHAY[k] + NHAY_DAI * .93]) {
      const age = t - tVa;
      if (age < 0 || age > 1.6) continue;
      const r = .2 + age * .5, so = 22;
      for (let m = 0; m < so; m++) { const a = m / so * TAU; if (hash(m, k) < .8) bot(x + Math.cos(a) * r, y + Math.sin(a) * r, .8 * (1 - age / 1.6)); }
    }
  });
}
function vienKinh(t) {
  const ve = (x, y, z, a) => { const p = project(x, y, z), ix = p.sx | 0, iy = p.sy | 0; if (ix >= 0 && iy >= 0 && ix < W && iy < H) { const i = iy * W + ix; if (p.d + .05 >= zb[i] || !laTau[i]) pix[i] = pha(pix[i], [214, 246, 255], a); } };
  const canh = (a, b, al) => { for (let u = 0; u <= 1; u += .002 * KS) ve(lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u), al); };
  canh([N, N, 0], [N, N, M], .12); canh([N, -N, 0], [N, -N, M], .1); canh([-N, N, 0], [-N, N, M], .1);
  canh([-N, -N, M], [N, -N, M], .08); canh([-N, N, M], [-N, -N, M], .08);
  canh([-N, N, 0], [N, N, 0], .1); canh([N, N, 0], [N, -N, 0], .1);
  // mép trước của mặt nước nhấp nhô theo sóng
  for (let a = -N; a <= N; a += .02 * KS) {
    song(N, a, t); ve(N, a, M + SH.h, .16);
    song(a, N, t); ve(a, N, M + SH.h, .16);
  }
}

/* ---------- dựng cảnh tĩnh ---------- */
function bake() {
  kinds.fill(0); ground.fill(0); shadowMask.fill(0); emitC.fill(0); emitZ.fill(0); emitG.fill(0);
  tufts.length = 0; leaves.length = 0;
  zb.fill(-1e9); groundZ.fill(-1e9); pix.fill(NEN);
  lapVungNuoc();
  const sangPhang = bacSang(0, 0, 1, false);
  for (let iy = 0; iy < H; iy++) for (let ix = 0; ix < W; ix++) {
    const i = iy * W + ix;
    if (!trongNuoc[i]) continue;
    const u = PU[ix], w = PW[iy];
    const dRa = Math.max((-N * R2 - u - w * SIN) / COS, (-N * R2 + u - w * SIN) / COS, w * COS / SIN);
    const diem = d => { const v = w * SIN + d * COS; return [(u + v) / R2, (v - u) / R2, d * SIN - w * COS]; };
    const duoi = d => { const [x, y, z] = diem(d); return z <= hf(x, y); };
    let d = dVao[i], cham = false;
    for (; d >= dRa; d -= .08) if (duoi(d)) { cham = true; break; }
    if (!cham && duoi(dRa - 1e-4)) { cham = true; d = dRa; }
    if (!cham) { pix[i] = rgb(26, 70, 100); zb[i] = groundZ[i] = dRa; nenSau[i] = 1; continue; }   // nhìn xuyên vách sau: nước sâu
    let lo = d, hi = d + .08;
    for (let k = 0; k < 6; k++) { const m = (lo + hi) / 2; if (duoi(m)) lo = m; else hi = m; }
    const [x, y] = diem(lo);
    if (Math.abs(x) > N || Math.abs(y) > N) continue;
    const e = .1, gx_ = (hf(x + e, y) - hf(x - e, y)) / (2 * e), gy_ = (hf(x, y + e) - hf(x, y - e)) / (2 * e), l = Math.hypot(gx_, gy_, 1);
    const sang = lerp(1, bacSang(-gx_ / l, -gy_ / l, 1 / l, false) / sangPhang, .8);
    const c = mauDay(x, y, ix, iy, i);
    pix[i] = rgb((c & 255) * sang, (c >> 8 & 255) * sang, (c >> 16 & 255) * sang); ground[i] = 1;
    zb[i] = lo;
  }
  growGrass();
  groundZ.set(zb);
  veMatCat();
  veRan();
  bakeOcclusion();
  staticShadow.set(shadowMask);
  applyShadows(groundZ);
  bakedPix.set(pix); bakedZ.set(zb); bakedEmitC.set(emitC); bakedEmitZ.set(emitZ); bakedEmitG.set(emitG);
  taoTau();
}

/* ---------- một khung hình ---------- */
function ve(t) {
  t = ((t % T) + T) % T;
  datGio(t);
  pix.set(bakedPix); zb.set(bakedZ); emitC.set(bakedEmitC); emitZ.set(bakedEmitZ); emitG.set(bakedEmitG);
  pendingShadows.length = 0; BONG = [];
  coBien(Math.floor(t * WIND_FPS) / WIND_FPS);
  taoBe(t);
  veDanCa(t);
  const r1 = quaVung(t, 4, 38, [-12, 3, 3.4], [12, -2, 2.8]), r2 = quaVung(t, 48, 84, [11, 8, 2.6], [-11, -5, 3.6]);
  if (r1) rua(r1, t); if (r2) rua(r2, t);
  const m1 = quaVung(t, 30, 50, [12, -4, 3.2], [-12, 5, 3.4]); if (m1) camap(m1, t);
  const d1 = quaVung(t, 58, 86, [12, 6, 4.2], [-12, -2, 4.6]); if (d1) caDuoi(d1, t);
  veSua(t);
  vePhuDu(t);
  veBongBong(t);
  flushShadows();
  applyShadows(groundZ);
  shadeEdges();
  laTau.fill(0);
  const psi = veTau(t);
  veCaHeo(t, psi);
  veChim(t);
  vienTau();
  lapLuoi(t);
  chieuSang();
  matBien(t);
  veBot(t, psi);
  veLoe();
  vienKinh(t);
  ctx.putImageData(image, 0, 0);
}

bake();
const thamSo = new URLSearchParams(location.search);
let dangQuay = false;
if (thamSo.has('t')) ve(+thamSo.get('t'));
else { const t0 = performance.now(); (function chay() { if (!dangQuay) ve((performance.now() - t0) / 1000); requestAnimationFrame(chay); })(); }

// quay giây a → b, gửi khung PNG theo lô; gọi không chờ rồi đếm file (công cụ JS ngắt sau 45 s)
async function quayHet(ten = 'vong', a = 0, b = T) {
  dangQuay = true;
  const n0 = Math.round(a * FPS), n1 = Math.round(b * FPS);
  let lo = [], dau = n0;
  for (let k = n0; k < n1; k++) {
    ve(k / FPS);
    lo.push(canvas.toDataURL('image/png'));
    if (lo.length === 30 || k === n1 - 1) { await fetch(`/lo/${ten}/${dau}`, { method: 'POST', body: JSON.stringify(lo) }); dau = k + 1; lo = []; }
  }
  dangQuay = false;
  return 'xong ' + (n1 - n0) + ' khung';
}
