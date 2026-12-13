# Hướng dẫn cho AI: dựng sa bàn pixel rừng núi bằng code (ảnh 4K và video có nhạc)

> Dành cho trợ lý AI có quyền chạy lệnh, đọc ảnh và điều khiển trình duyệt (ví dụ Claude Code). Người dùng chỉ cần tả cảnh muốn có ("một cánh rừng thưa có suối chảy qua, đồng cỏ…"). Bạn (AI) tự tải mã nguồn mở, dựng cảnh, chụp ảnh, làm video, tạo nhạc và ghép.
> Rút từ các sa bàn đã làm thật: "Rừng Suối Nhật Bản" (rừng 150 m, suối, đồng cỏ), "Rạn San Hô Nhìn Cao", "Chiến Thuyền Rạn San Hô", "Đồng Cỏ Gió".

**Sa bàn là gì:** một khối đất vuông lơ lửng trên nền trắng, nhìn chéo từ trên cao (góc 30°, kiểu isometric). Mặt trên là cảnh (đồi, rừng, suối), bốn mặt bên là mặt cắt đất đá. **Không có ảnh nào cả**: mọi thứ được vẽ bằng code từng điểm ảnh rồi phóng to không làm mờ, nên ra chất pixel art sắc nét.

**Khác với cách A (biến một ảnh có sẵn thành video lofi):** ở đây không cần ảnh đầu vào. Muốn đổi cảnh thì đổi code.

---

## 0. Công cụ cần có
- **Node.js 18+** (`node -v`), **ffmpeg** (`ffmpeg -version`), **git**.
- Một trình duyệt bạn điều khiển được để mở trang và chạy JavaScript (Claude Code có trình duyệt dựng sẵn). Không có thì người dùng tự mở trang và gõ lệnh trong Console (F12).
- Nhạc: **Audio Studio MCP** (mục 2). Không có thì xin người dùng một file nhạc không lời.

## 1. Tải bộ vẽ pixel: Pixel Plays (MIT)
Bộ vẽ là file `engine.js` của dự án **Pixel Plays** của Amir Mushich: https://github.com/amirmushichge/pixel-plays (giấy phép MIT). Nó lo phần chiếu nhìn chéo, bộ đệm độ sâu, tô bóng theo dải màu ngả tím/vàng, chấm Bayer, bóng đổ, viền. Cảnh của mình viết trong một file riêng, gọi các hàm của nó.

```bash
git clone https://github.com/amirmushichge/pixel-plays
```
(Bản đã dùng: commit `0c2a70f`.) Chỉ lấy **`engine.js`** và file `LICENSE`. **Không dùng các file nhạc `.mp3` trong repo**: tác giả không cho dùng ngoài dự án đó.

### Sửa 2 dòng trong `engine.js`
1. Cho phép đổi cỡ khung và tỉ lệ. Tìm `const W = 360, H = 280, S = 10;` đổi thành
   `const W = SCENE.width || 360, H = SCENE.height || 280, S = SCENE.scale || 10;`
2. Hộp `box()` tô kín khi tỉ lệ lớn. Tìm `const step = .045, longX` đổi thành `const step = .765 / S, longX`.

Lệnh làm hộ (chạy trong thư mục có `engine.js`):
```bash
sed -i 's/^const W = 360, H = 280, S = 10;/const W = SCENE.width || 360, H = SCENE.height || 280, S = SCENE.scale || 10;/; s/const step = \.045, longX/const step = .765 \/ S, longX/' engine.js
```

### Giữ bản quyền MIT
`engine.js` gốc **không có dòng bản quyền ở đầu**. Hãy dán vào đầu file một khối chú thích gồm: nguồn (link repo + commit), hai dòng đã sửa, và **nguyên văn giấy phép MIT** từ file `LICENSE` ("Copyright (c) 2026 Amir Mushich" + đoạn cho phép + đoạn miễn trừ). Chép thêm `LICENSE` thành `pixel-plays-MIT.txt` để cạnh đó.

### Các hàm toàn cục của engine bạn sẽ dùng
`project(x,y,z)` → `{sx, sy, d}` (toạ độ màn hình và độ sâu) · `sphere(x,y,z,r,màu,'rough'|'solid')` · `capsule(a,b,r0,r1,()=>màu,mode)` (thân, cành, khối dài) · `box(...)` · `plot(x,y,z,màuRgb)` · `castShadow(x,y,z,r)` + `applyShadows(groundZ)` · `bakeOcclusion()` (tối chân vật) · `shadeEdges()` (viền) · `rampOf([r,g,b])` (dải 5 bậc tô bóng) · `bayerAt(ix,iy)` · `hash`, `noise`, `lerp`, `clamp`, `rgb` · mảng `pix`, `zb`, `ground`, `groundZ`, `kinds`, `leaves`, `shadowMask`, `staticShadow`, `bakedPix`, `bakedZ`. Trục: **x chạy xuống phải màn hình, y chạy xuống trái**, z lên trên; v = (x+y)/√2 là chiều sâu (nhỏ = phía sau).

## 2. Tải bộ tạo âm thanh: Audio Studio MCP của Kana (KanaWorks_AI)
**Audio Studio MCP** (https://github.com/kanaworksai-hue/audio-studio-mcp, mã nguồn MIT, của KanaWorks_AI / 東京AI映像合同会社) chạy mô hình **Stable Audio 3** của Stability AI ngay trên máy, rồi nối vào AI qua MCP. Nó tạo được nhạc không lời, tiếng động, tiếng nền; cắt, lặp, chuẩn hoá âm lượng. Không cần mạng khi tạo, không tốn tiền.

- **Windows** (cần card NVIDIA ≥ 8 GB VRAM, ~14 GB ổ đĩa, tài khoản Hugging Face miễn phí):
  1. `winget install Git.Git` và `winget install Gyan.FFmpeg` nếu chưa có.
  2. Người dùng mở https://huggingface.co/stabilityai/stable-audio-3-medium, đăng nhập, bấm đồng ý giấy phép một lần, rồi tạo token quyền đọc ở https://huggingface.co/settings/tokens. **Việc đăng nhập và token là của người dùng**; AI không tự gõ token.
  3. ```powershell
     git clone https://github.com/kanaworksai-hue/audio-studio-mcp.git
     cd audio-studio-mcp
     powershell -ExecutionPolicy Bypass -File install.ps1
     ```
     Bộ cài tự lấy PyTorch có CUDA và tải mô hình (~10 GB). Khi AI chạy nó (không có cửa sổ nhập), nếu chưa đăng nhập Hugging Face nó in hướng dẫn rồi dừng; người dùng đăng nhập xong thì chạy lại.
  4. Đăng ký với Claude Code bằng đúng lệnh bộ cài in ra cuối cùng, dạng:
     `claude mcp add --scope user audio-studio -- "C:\đường\dẫn\audio-studio-mcp\.venv\Scripts\audio-studio-mcp.exe"`, rồi khởi động lại Claude Code.
- **macOS** (Apple Silicon M1 trở lên): `git clone …`, `cd audio-studio-mcp`, `./install.sh` (mô hình ~6 GB), rồi chạy lệnh `claude mcp add …` mà nó in ra.
- Đọc README của repo nếu bộ cài báo lỗi. Lần tạo đầu nạp mô hình mất vài phút; nhạc 3 phút có thể mất ~10 phút trên máy yếu.
- Giấy phép: mã MCP là MIT. **Tên, logo và nhân vật Kana không thuộc MIT**, nên không đưa vào video. Âm thanh tạo ra theo **Stability AI Community License** (dùng thương mại được khi tổng doanh thu dưới 1 triệu USD/năm; đọc bản gốc trên Hugging Face trước khi bán).

Các lệnh dùng: `generate_audio` (tạo), `process_audio` (lặp, chuẩn hoá), `edit_audio` (kéo dài, sửa một đoạn). Mỗi file có kèm `.json` ghi prompt và seed.

## 3. Hỏi người dùng (một lượt, 2–3 phương án, khuyên một)
Người dùng thường không rành kỹ thuật, nói tiếng Việt đơn giản, giải thích bằng ví dụ đời thường. Hỏi gộp một lần:
1. **Không gian rộng cỡ nào** (quyết định mọi thứ to nhỏ ra sao), sa bàn luôn là 18 × 18 ô:
   - ~20 m (mỗi ô ~1 m): cận cảnh vài cây to, bờ suối, thấy bướm.
   - ~60 m (mỗi ô ~3 m): thấy rõ từng cây có cành lá, từng bụi cỏ.
   - **~150 m (mỗi ô ~8 m): cả một cánh rừng, cây vẫn ra hình, cỏ thành từng mảng sóng.** (Đã làm, đẹp.)
   - Đừng đề nghị 1 km: mọi thứ thành chấm, người dùng chê "rộng quá chả thấy gì".
2. **Mùa và giờ:** đầu hè nắng sớm (lá non, sương mỏng), giữa hè trưa, chiều thu (phong đỏ), đông tuyết…
3. **Ảnh 4K trước hay video luôn.** Khuyên ảnh trước: chốt hình rồi mới làm chuyển động và nhạc.

Ý tưởng mới nảy ra giữa chừng thì ghi lại, làm sau.

## 4. Dựng thư mục và các file
Mỗi sa bàn một thư mục, `git init`, commit sau mỗi bước chạy được. Trong thư mục:
```
engine.js            (đã sửa 2 dòng + khối bản quyền)
pixel-plays-MIT.txt
index.html
sa_ban.js            (cảnh của bạn: bắt đầu từ khung sườn bên dưới)
may_chup.mjs         (máy chủ xem trang và nhận khung hình)
ghep.sh              (ghép video)
nhac/  xuat/  khung/
```
`.gitignore`: `khung/`, `xuat/`, `nhac/*.wav`.

### `index.html`
```html
<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<title>Tên sa bàn</title>
<style>
  html, body { margin: 0; background: #fff; height: 100%; }
  body { display: grid; place-items: center; }
  canvas { width: min(100vw, 1280px); image-rendering: pixelated; }
</style>
</head>
<body>
<canvas id="c"></canvas>
<script>window.PP_SCENE = { width: 1280, height: 720, scale: 34, originY: 30, shadowX: 1.1, shadowY: -.45 };</script>
<script src="engine.js"></script>
<script src="sa_ban.js"></script>
</body>
</html>
```
Khung **1280×720, tỉ lệ S = 34**, xuất ra phóng ×3 = **3840×2160 (4K)**. `originY` dời cả khối lên xuống cho vừa khung (cây cao thì tăng). `shadowX/shadowY` là hướng và độ dài bóng: nắng sớm/chiều bóng dài (`1.1, -.45`), trưa bóng ngắn (`.3, -.1`).

### `may_chup.mjs`
Máy chủ tĩnh nhỏ, chỉ phục vụ file trong thư mục và nhận khung PNG gửi lên (`POST /lo/<tên>/<số đầu>`) rồi ghi vào `khung/<tên>/00000.png…`. Mỗi sa bàn một cổng riêng (sửa số cổng ở cuối file). Chạy nền: `node may_chup.mjs`, mở `http://127.0.0.1:<cổng>/?t=7` (`?t=` là giây trong vòng lặp để xem đứng yên).
```js
// Máy chủ quay: phục vụ file trong thư mục video và nhận khung hình PNG gửi lên theo lô
// (POST /lo/<ten-canh>/<so-dau>, thân là mảng dataURL) rồi ghi ra thư mục khung hình.
// Chạy: node may_chup.mjs [thư mục khung]   (đổi số cổng 5348 ở cuối cho mỗi sa bàn)
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const goc = fileURLToPath(new URL('.', import.meta.url));
const raKhung = process.argv[2] || join(goc, 'khung');
const loai = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.ttf': 'font/ttf', '.json': 'application/json' };

createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  if (req.method === 'POST' && url.pathname.startsWith('/lo/')) {
    const [, , canh, dau] = url.pathname.split('/');
    if (!/^[\w-]+$/.test(canh) || !/^\d+$/.test(dau)) return res.writeHead(400).end();
    const phan = [];
    for await (const c of req) phan.push(c);
    const anh = JSON.parse(Buffer.concat(phan).toString());
    await mkdir(join(raKhung, canh), { recursive: true });
    const duoi = a => a.startsWith('data:image/jpeg') ? '.jpg' : '.png';  // khung lớn gửi JPEG cho nhẹ
    await Promise.all(anh.map((a, i) => writeFile(join(raKhung, canh, String(+dau + i).padStart(5, '0') + duoi(a)), Buffer.from(a.split(',')[1], 'base64'))));
    return res.writeHead(200).end('ok');
  }
  const duong = normalize(decodeURIComponent(url.pathname));
  const tep = join(goc, duong.endsWith(sep) || duong === sep ? join(duong, 'index.html') : duong);
  if (!tep.startsWith(goc)) return res.writeHead(403).end();
  try {
    const noiDung = await readFile(tep);
    res.writeHead(200, { 'content-type': loai[extname(tep)] || 'application/octet-stream', 'cache-control': 'no-store' });
    res.end(noiDung);
  } catch {
    res.writeHead(404).end('not found');
  }
}).listen(5348, '127.0.0.1');
console.log('May chup: http://127.0.0.1:5348/  ->', raKhung);
```

### `sa_ban.js` — khung sườn đã chạy thử
Đây là cảnh rừng núi đầy đủ ở dạng gọn: đồi cao dần về phía sau, một con suối uốn lượn có bậc thác, đồng cỏ phía trước, ~45 cây (tuyết tùng sugi + cây lá rộng), cỏ bụi có bông trắng, gió quét, nước trôi, bóng mây, nút quay video. Chép nguyên rồi sửa dần theo ý người dùng.
```js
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
```

**Cách code hoạt động (để sửa đúng chỗ):**
1. **Địa hình là lưới độ cao** `hfTho(x,y)`: đồi bằng `noise` nhiều tầng + dốc theo v. Suối là **tim suối** `suoiU(v)` (một đường uốn theo chiều sâu), **mực nước** `muc(v)` giảm dần ra phía trước (bậc thác = một `ss` hẹp), thung lũng = kéo đất về mực nước theo khoảng cách tới tim suối. Lưới `HF` là đất, `SF` là "mặt" (bằng mực nước trong lòng suối, bằng đất ở chỗ khác).
2. **Dò tia** `dungNen()`: mỗi điểm ảnh đi dọc tia nhìn từ trần xuống, bước 0,045 rồi chia đôi 8 lần cho khớp, tìm chỗ chạm "mặt". Chạm vách trước là mặt cắt đất (`mauCat`). Chạm nước thì tô đáy sỏi nhuộm xanh theo độ sâu + ánh trời. Chạm đất thì tô màu theo vùng (`mauDat`) nhân độ sáng theo độ nghiêng (`bacSang`).
3. **`castShadow` được thay** để bóng in đúng độ cao địa hình (bản gốc chỉ in xuống mặt phẳng z = 0).
4. **Cây**: thân và cành là `capsule`; lá là **con dấu điểm ảnh** (2–5 điểm) gom thành `leaves[]` để mỗi khung dịch theo gió. Cây lá rộng = thân → 3 cành → nhánh con 3 tầng → chùm lá ở ngọn (tán thưa nhìn xuyên thấy cành). Sugi = thân thẳng + 16 tầng kim xoè, dưới rộng trên hẹp.
5. **Cỏ bụi**: mỗi bụi là một cột điểm ảnh **rộng 2** mọc từ một điểm đất, cao 2–14 điểm, nghiêng theo gió; bụi trổ bông thì 1/4 ngọn màu trắng bạc.
6. **Chuyển động** đều tuần hoàn theo `T` (60 s): gió là dải Gauss chạy ngang, nước đan hai lớp nhiễu, mây xoay vòng. Nhờ vậy khung cuối nối liền khung đầu, lặp bao nhiêu lần cũng được.
7. `bake()` vẽ phần đứng yên **một lần** (đất, cây, bóng); `ve(t)` chỉ chép lại rồi vẽ phần động. Khung 1280×720 mất ~100 ms.

## 5. Thêm loài cây, con vật, chi tiết (mẫu đã làm)
Dựa vào các hàm trong khung sườn, ở tỉ lệ ~8 m/ô:
- **Thông đỏ akamatsu**: thân cong 3 đoạn `capsule`, vỏ dưới xám nâu, trên cam đỏ `[198,116,76]`; 6–8 cành ngang, cuối mỗi cành một **đám lá dẹt** (`chumLa` với chiều dày ~0,22 bán kính), màu xanh thông thẫm.
- **Phong momiji**: như cây lá rộng nhưng nhỏ hơn (thân ~0,42 ô), lá con dấu hình sao `[[0,0],[1,0],[-1,0],[0,1],[0,-1]]`, đầu hè xanh non `[[52,96,36],[84,140,46],[126,180,62],[178,214,100]]`, mùa thu đổi sang đỏ/cam.
- **Bụi tre**: 18 thân mảnh (`capsule` bán kính ~0,02) mọc quanh một gốc, cong ra ngoài theo bình phương độ cao, xen đốt sáng tối; chòm lá dài (con dấu `[[0,0],[1,0],[2,1]]`) ở nửa trên.
- **Hươu sao**: thân `capsule` nâu `[160,102,62]`, 4 chân mảnh, cổ, đầu, mông trắng, vài chấm trắng trên lưng; phóng to ~1,7 lần cho dễ thấy.
- **Diệc trắng** đứng trong vũng nước, **chim nhạn** lượn vòng (hình chữ V 7 điểm ảnh, vỗ cánh 3 kiểu).
- **Đá suối**: `sphere` xám ngập một phần dưới mực nước, rải dọc hai bờ và ở bậc thác.
- **Vũng nước**: cho `suoiR(v)` phình ra một chỗ bằng hàm Gauss.
- **Sương sớm**: phủ trắng mờ những điểm đất thấp gần suối, nhiễu trôi chậm.
- **Hoa dại**: rải vài điểm vàng/trắng/tím (xác suất ~0,7%) trong màu đồng cỏ.

## 6. Chụp ảnh 4K và tự kiểm tra
Trên trang (trình duyệt điều khiển được), sau khi trang vẽ xong:
```js
const c = document.querySelector('canvas');
await fetch('/lo/anh/0', { method: 'POST', body: JSON.stringify([c.toDataURL('image/png')]) });
```
Rồi phóng to không làm mờ:
```bash
ffmpeg -y -i khung/anh/00000.png -vf "scale=3840:2160:flags=neighbor" xuat/Ten_4K.png
ffmpeg -y -i khung/anh/00000.png -vf "crop=640:360:320:150,scale=3840:2160:flags=neighbor" xuat/Ten_can_canh.png
```
**Luôn tự xem ảnh trước khi gửi**: xem toàn cảnh và cắt phóng to vài vùng (`crop=…,scale=iw*2:ih*2:flags=neighbor`). Soát: cây có ra hình không, bông cỏ có quá nhiều không, nước có trong không, có vệt lạ hay lỗ đen không, bảng điều khiển console có báo lỗi không.

## 7. Làm video
1. **Quay** một vòng `T` = 60 s × 30 khung = 1800 khung PNG (~3–5 phút). Bấm chạy không chờ:
   ```js
   window.tienDo = 'đang quay'; quayHet('vong', 0, 60).then(r => window.tienDo = r);
   ```
   Kiểm tra bằng `window.tienDo` hoặc đếm file trong `khung/vong/`. Nếu khung pane trình duyệt bị ẩn mà quay dừng giữa chừng (lỗi mạng bị treo), tải lại trang rồi quay tiếp từ giây đã dừng: `quayHet('vong', <giây dừng>, 60)`.
2. **Soát chỗ nối**: ghép khung `01799` cạnh `00000` thành một ảnh để xem: phải gần như y hệt.
3. **Ghép** bằng `ghep.sh` (vòng 60 s lặp 3 lần = 180 s, 4K, nhạc + tiếng nền trộn nhỏ):
```bash
#!/usr/bin/env bash
# Ghép vòng 60 s (khung/vong, 1280×720) lặp 3 lần = 180 s, phóng ×3 → 3840×2160 (4K), không mờ đầu/cuối để lặp liền mạch.
# Dùng:  bash ghep.sh <nhạc 180 s> <file ra .mp4> [tiếng nền vòng lặp]
set -e
cd "$(dirname "$0")"
NHAC="${1:?thiếu file nhạc}"; RA="${2:?thiếu file ra}"; NEN="$3"
if [ -n "$NEN" ]; then
  AM=(-stream_loop -1 -i "$NEN"); TRON="[2:a]volume=0.8[s];[1:a][s]amix=inputs=2:duration=first:normalize=0[a]"
else
  AM=(); TRON="[1:a]anull[a]"
fi
ffmpeg -v error -y -stream_loop 2 -framerate 30 -i khung/vong/%05d.png -i "$NHAC" "${AM[@]}" \
  -filter_complex "[0:v]scale=3840:2160:flags=neighbor,format=yuv420p[v];$TRON" \
  -map "[v]" -map "[a]" -t 180 -c:v libx264 -preset medium -crf 18 -tune animation -r 30 -c:a aac -b:a 192k "$RA"
echo "Đã ghép: $RA"
```
   Chạy nền: `bash ghep.sh nhac/ten_nhac1_vong.wav xuat/Ten_video.mp4` (~5 phút, ~400 MB). Muốn file nhẹ hơn: đổi `3840:2160` thành `2560:1440` (×2) và `-crf 18` thành `-crf 20`.

## 8. Nhạc và tiếng nền
- **Nhạc nền**: `generate_audio`, `audio_type: "music"`, dài 182 s, `bpm` 64–72, `variations: 2` (hai seed liền nhau để người dùng chọn). Prompt tiếng Anh một hai câu: **thể loại + nhạc cụ chính + lớp nền + nhịp + cảm giác + bối cảnh**. Mẫu rừng Nhật đầu hè: *"Peaceful Japanese ambient track with gentle koto plucks, breathy shakuhachi flute melody, soft felt piano and warm string pads, light wind chimes and distant temple bell, slow and airy, calm and hopeful like an early summer morning in a quiet forest by a stream."* Đổi nhạc cụ theo cảnh: rừng Bắc Âu (harp, cello), rừng nhiệt đới (marimba, hang drum)…
- Rồi `process_audio`: `loop: true`, `loop_crossfade_ms: 2000`, `normalize: "loudness"`, `target_lufs: -15` → đúng 180 s.
- **Tiếng nền**: `audio_type: "sfx"`, dài 32 s, điền đủ 4 mục `sound_source`, `sound_action`, `sound_material`, `sound_space`. Mẫu suối rừng: nguồn *"small clear mountain stream in a forest, with songbirds"*, diễn biến *"continuous gentle babbling and trickling over pebbles, a soft small waterfall splash, occasional bird chirps"*, chất *"bright clear water, light airy texture, soft rustling leaves"*, không gian *"outdoors, early morning forest, close to the water, wide stereo, natural reverb, no wind noise"*. Rồi `process_audio` `loop: true`, `loop_crossfade_ms: 2000`, `target_lufs: -24`.
- Chép các file `.wav` và `.json` vào `nhac/`. Ghi **prompt và seed** từng file vào `TAI_NGUYEN.md`, ghi rõ **"tạo bằng AI"**.

## 9. Ghi công và bàn giao
`TAI_NGUYEN.md` gồm: hình vẽ bằng code với engine nào, nhạc/tiếng nền (prompt, seed, "tạo bằng AI"), và mục **Ghi công & cảm ơn**, cảm ơn cả người làm công cụ lẫn người làm mô hình bên trong:

> Pixel renderer: Pixel Plays by Amir Mushich (MIT) · Music & sound: AI-generated with Stable Audio 3 by Stability AI, via Audio Studio MCP by KanaWorks_AI (https://github.com/kanaworksai-hue/audio-studio-mcp) · Built with Claude (Anthropic), edited with FFmpeg. Thanks to all of them!

**Không bao giờ ghi tên người dùng vào ghi công.** Đăng video lên mạng là việc của người dùng; bạn chỉ chuẩn bị file, tiêu đề, mô tả khi được nhờ.

Viết `README.md` ngắn (cảnh gì, tỉ lệ, cổng, cách xem, cách ghép). Commit. Gửi ảnh/video, kể ngắn những gì có trong cảnh và những gì đang chuyển động, rồi hỏi người dùng **cảm thấy thế nào**.

## 10. Bài học đã trả giá (đừng lặp lại)
- **Giữ chất Lakeside/Pixel Plays**: nhìn chéo 30°, điểm ảnh to, dải màu ngả tím/vàng, chấm Bayer, viền theo độ sâu, khối rõ, nền trắng. Đừng đổi sang góc dốc, lớp phim, vân sọc, mờ: người dùng chê "xấu hơn".
- **Cỏ 1 điểm ảnh ở khung lớn thành nhiễu**: cỏ bụi phải rộng 2 điểm ảnh ở khung 1280.
- **Cỏ "xanh rì có chóp trắng"**: chỉ ~10–40% bụi trổ bông, bông chỉ 1/4 ngọn và lấm tấm. Bản đầu cho nhiều bông quá, cả đồng trắng xoá như tuyết.
- **Tán cây "cục tròn" bị chê**: phải có thân → cành phân nhánh → chùm lá thưa nhìn xuyên thấy cành.
- **Tỉ lệ quá lớn (1 km) thì chả thấy gì**: chọn 150 m trở xuống cho cảnh có cây và con vật. Con vật phóng to 1,5–3 lần (kiểu sa bàn) và đặt chỗ nền tương phản (bãi cỏ, cát) để đọc ra.
- **Đường viền trắng sắc trên mặt nước "ngứa mắt"**: làm mờ hết (độ đậm ≤ 0,1–0,15).
- **Tia nhìn lọt ra sau khối thành lỗ đen**: cho địa hình phía sau cao lên (đồi) hoặc tô một màu nền cho tia không chạm gì.
- **Ảnh tĩnh muốn nét gấp đôi**: tăng `scale` và khung lên 2 lần, nhân bước lấy mẫu và cỡ chấm theo `S`.
- **Lặp liền mạch**: mọi chuyển động dùng `sin(2π·n·t/T)` với n nguyên; thứ trôi một chiều (nước) thì đan hai lớp nhiễu như `nuocChay`.
- **Luật 2 lần**: sửa một lỗi 2 lần chưa được thì dừng, hỏi người dùng hoặc đổi cách.
- **Ảnh AI** (nếu cần thêm nền hay vật): viết prompt để người dùng tự gửi ChatGPT, đừng tự tạo bằng dịch vụ tốn tín dụng khi chưa được bảo.
