# Sổ ghi công — mọi công cụ, mô hình, tài nguyên của bên thứ ba

Claude tra file này khi cần viết ghi công / lời cảm ơn cho video hay game, **không cần lục lại máy**.
Ý người dùng (03/11/2026): cảm ơn **đủ mọi bên** — người làm công cụ (người pha cà phê) **và** người làm mô hình/tài nguyên bên trong (người trồng cà phê). Không bao giờ ghi tên người dùng.

**Cách dùng:** chọn các dòng đúng với thứ đã dùng → chép câu ghi công. Dùng dòng nào có mục "Kéo theo" thì ghi luôn các dòng được kéo theo.
**Khi dùng một công cụ mới lần đầu:** thêm một dòng vào đây (kiểm tra tên, giấy phép từ nguồn, ghi ngày), rồi mới làm tiếp. Chi tiết giấy phép nằm ở thẻ trong `the/`.

## Âm thanh, nhạc
| Thứ | Ai làm | Giấy phép | Câu ghi công | Kéo theo | Kiểm |
|---|---|---|---|---|---|
| Audio Studio MCP | KanaWorks_AI | MIT | Music & sound generated with Audio Studio MCP by KanaWorks_AI | Stable Audio 3 | 03/11/2026, [thẻ](the/audio-studio-mcp.md) |
| Stable Audio 3 (mô hình) | Stability AI | Stability AI Community License (bán được khi doanh thu < 1 triệu USD/năm) | using Stable Audio 3 by Stability AI | — | 03/11/2026, [thẻ](the/audio-studio-mcp.md) |

Câu gộp: *"Music & sound: AI-generated with Stable Audio 3 by Stability AI, via Audio Studio MCP by KanaWorks_AI."*

## Ảnh AI
| Thứ | Ai làm | Giấy phép | Câu ghi công | Kéo theo | Kiểm |
|---|---|---|---|---|---|
| ChatGPT (tạo ảnh) | OpenAI | Điều khoản OpenAI — người dùng sở hữu ảnh tạo ra | Background art generated with ChatGPT (OpenAI) | — | 03/11/2026 |
| Pollo AI (dịch vụ gọi nhiều mô hình) | Pollo AI | Theo gói dịch vụ (người dùng có gói Pro) | via Pollo AI | Mô hình đã chọn, vd GPT Image 2 (OpenAI) — ghi tên mô hình trong `TAI_NGUYEN.md` của video | 03/11/2026 |
| AZ8 + MAGI-2 (nền tảng và mô hình tạo video, phim PILOT UNIT) | AZ8 (nền tảng); MAGI-2: chưa kiểm nhà làm | Theo gói dịch vụ AZ8 của người dùng | Video generated with MAGI-2 on AZ8 | — | 09/12/2026, chưa đọc điều khoản |

## Code, bộ vẽ
| Thứ | Ai làm | Giấy phép | Câu ghi công | Kéo theo | Kiểm |
|---|---|---|---|---|---|
| Pixel Plays (`engine.js` bộ vẽ pixel sa bàn) | Amir Mushich | MIT — phải giữ thông báo bản quyền trong code | Pixel renderer: Pixel Plays by Amir Mushich (MIT) | — | 03/11/2026, [thẻ](the/pixel-plays.md) |
| Minamo (nước biển WebGPU) | KanaWorks_AI | Code MIT, tài sản CC0 | Water rendering based on Minamo by KanaWorks_AI (MIT) | — | [thẻ](the/minamo.md) |
| Sozai Search MCP (tìm tài sản 3D) | KanaWorks_AI | MIT | 3D assets found with Sozai Search MCP by KanaWorks_AI | ghi công từng tài sản theo `CREDITS.md` nó tạo (Poly Haven, Kenney, Quaternius, KayKit…) | 14/11/2026, [thẻ](the/sozai-search-mcp.md) |
| three.js (dựng 3D trong trình duyệt, kèm hậu kỳ SAO, bloom) | three.js authors (Ricardo Cabello "mrdoob" và cộng đồng) | MIT — giữ thông báo bản quyền nếu phát tán code | 3D rendering: three.js (MIT) | — | 03/11/2026, nạp từ CDN jsdelivr, bản 0.160.0 |
| Poly Haven (texture, HDRI, mẫu 3D) | Poly Haven và các tác giả | CC0 — không bắt buộc ghi, ghi là lịch sự | Textures: Poly Haven (CC0) | — | 03/11/2026, [thẻ](the/poly-haven.md) |
| Blender (dựng low-poly, hiệu ứng thu nhỏ) | Blender Foundation và cộng đồng | GPL — chỉ dùng như công cụ; ảnh/video làm ra là của mình, không bắt buộc ghi | Made with Blender | — | 05/11/2026, bản 5.2 |
| Pillow (thư viện Python vẽ và xử lý ảnh; fork của PIL) | Jeffrey 'Alex' Clark và cộng đồng; PIL gốc: Secret Labs AB, Fredrik Lundh | MIT-CMU — chỉ dùng như công cụ; ảnh vẽ ra là của mình, không bắt buộc ghi | Images drawn with Pillow | — | 05/12/2026, bản 12.3.0, đọc giấy phép từ gói đã cài |
| NumPy (thư viện Python tính toán mảng số) | NumPy Developers | BSD-3-Clause — chỉ dùng như công cụ, không bắt buộc ghi | Made with NumPy | — | 05/12/2026, bản 2.2.6, đọc giấy phép từ gói đã cài |
| MPFB 2 (MakeHuman Plugin For Blender) + gói MakeHuman system assets (đầu người, da, răng, lông mi) | Joel Palmius và MakeHuman Community | Mã GPL-3.0-or-later (chỉ dùng như công cụ); tài sản lõi và gói system assets CC0 — không bắt buộc ghi, ghi là lịch sự | Character base: MPFB / MakeHuman Community (CC0) | — | 11/11/2026, bản 2.0.18, [thẻ](the/mpfb.md) |
| Claude (viết code, dựng, quay) | Anthropic | — | Built with Claude (Anthropic) | — | 03/11/2026 |
| FFmpeg (ghép video) | Dự án FFmpeg | LGPL/GPL — chỉ dùng như công cụ, không bắt buộc ghi | Edited with FFmpeg | — | 03/11/2026 |
| CapCut (dựng video, người dùng tự dựng) | ByteDance | Điều khoản CapCut — chỉ dùng như công cụ | Edited with CapCut | — | 09/12/2026, chưa đọc điều khoản |
| Godot | Godot Engine contributors | MIT — giữ thông báo bản quyền khi phát hành | Made with Godot Engine | — | [thẻ](the/godot.md) |

## Phông chữ
| Thứ | Ai làm | Giấy phép | Câu ghi công | Kéo theo | Kiểm |
|---|---|---|---|---|---|
| Patrick Hand | Patrick Wagesreiter (Google Fonts) | SIL OFL 1.1 — kèm file OFL khi phát hành game | Font: Patrick Hand by Patrick Wagesreiter (SIL OFL) | — | [thẻ](the/patrick-hand.md) |
| MS Gothic (có sẵn trong Windows) | Microsoft | Phông hệ thống; dùng để vẽ chữ vào hình thì được, không phát tán file phông | Font: MS Gothic (Microsoft) | — | 03/11/2026 |

## Hướng dẫn viết prompt (skill)
| Thứ | Ai làm | Giấy phép | Câu ghi công | Kéo theo | Kiểm |
|---|---|---|---|---|---|
| Creative AI Skills Studio (glitterpixely/skills) | glitterpixely | MIT | Prompt workflow: Creative AI Skills Studio by glitterpixely (MIT) | Mô hình đã tạo hình/nhạc (Seedance, Kling, Suno…) | 07/11/2026, [thẻ](the/glitterpixely-skills.md) |
| Blockout (dựng video tham chiếu 3D) | Willie (shrimbly) | MIT | Previs blockout: Blockout by Willie (shrimbly), MIT | three.js (MIT) | 28/11/2026, [thẻ](the/blockout.md) |

## Mẫu dán vào mô tả YouTube (sửa theo thứ đã dùng)
> Background art: ChatGPT (OpenAI) · Music: Stable Audio 3 (Stability AI) via Audio Studio MCP (KanaWorks_AI) · Pixel renderer: Pixel Plays by Amir Mushich (MIT) · 3D: three.js (MIT) · Built with Claude (Anthropic), edited with FFmpeg. Thanks to all of them!
