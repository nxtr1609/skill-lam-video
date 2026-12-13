// Máy chủ quay trailer: phục vụ file game (như serve.mjs) và nhận khung hình PNG gửi lên từ trang game
// (POST /khung/<ten-canh>/<so>) rồi ghi ra thư mục khung hình. Chạy: node trailer/may_chup.mjs <thư mục khung>
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const goc = fileURLToPath(new URL('..', import.meta.url));
const raKhung = process.argv[2] || join(goc, 'trailer', 'khung');
const loai = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.ogg': 'audio/ogg', '.ttf': 'font/ttf', '.json': 'application/json' };

createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  if (req.method === 'POST' && url.pathname.startsWith('/khung/')) {
    const [, , canh, so] = url.pathname.split('/');
    if (!/^[\w-]+$/.test(canh) || !/^\d+$/.test(so)) return res.writeHead(400).end();
    const phan = [];
    for await (const c of req) phan.push(c);
    await mkdir(join(raKhung, canh), { recursive: true });
    await writeFile(join(raKhung, canh, so.padStart(5, '0') + '.png'), Buffer.concat(phan));
    return res.writeHead(200).end('ok');
  }
  // gửi theo lô: POST /lo/<ten-canh>/<so-dau> với JSON là mảng ảnh dataURL (đỡ chậm khi tab bị ẩn)
  if (req.method === 'POST' && url.pathname.startsWith('/lo/')) {
    const [, , canh, dau] = url.pathname.split('/');
    if (!/^[\w-]+$/.test(canh) || !/^\d+$/.test(dau)) return res.writeHead(400).end();
    const phan = [];
    for await (const c of req) phan.push(c);
    const anh = JSON.parse(Buffer.concat(phan).toString());
    await mkdir(join(raKhung, canh), { recursive: true });
    await Promise.all(anh.map((a, i) => writeFile(join(raKhung, canh, String(+dau + i).padStart(5, '0') + '.png'), Buffer.from(a.split(',')[1], 'base64'))));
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
}).listen(5320, '127.0.0.1');
console.log('May chup trailer: http://127.0.0.1:5320/  ->', raKhung);
