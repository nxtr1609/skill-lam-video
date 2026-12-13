# Hộp đồ nghề camera cho cảnh hành động

> File này có ở cả hai skill `prompt-chien-dau-mot-mach` và `prompt-chien-dau-cat-canh`, nội dung giống hệt nhau. Sửa ở một bên thì chép sang bên kia.

## Công thức viết một chuyển động camera
`Kỹ thuật + nhìn vào ai + bắt đầu ở đâu + đi hướng nào, nhanh chậm ra sao + kết thúc ở đâu + người xem thấy gì`

- Sai: `Camera: orbit, push-in, whip pan.` (chỉ liệt kê tên kỹ thuật thì AI không biết camera đi đường nào)
- Đúng: `The camera orbits half a circle around both fighters at waist height as the axe passes overhead, ending behind the marksman's shoulder with the executioner framed ahead.`
- **Mỗi chuyển động camera phải gắn với một hành động** ("khi lưỡi rìu vung qua…", "khi nó bật khỏi tường…"). Camera đi theo lý do thì video mới mượt.

## Bảng kỹ thuật
| Kỹ thuật (tiếng Anh để dán vào prompt) | Đời thường là gì | Dùng khi nào | Cách viết mẫu |
|---|---|---|---|
| **Low-angle tracking shot** | Máy đặt sát đất, chạy theo nhân vật | Lao tới, chạy, trượt, cảnh mở đầu | `Low-angle tracking shot racing beside her charge, ground debris streaking past the lens` |
| **Orbit** | Máy đi vòng quanh nhân vật | Lúc hai bên chạm nhau hay né sát | `A fast half-orbit around both fighters during the near-miss, ending on the opposite side` |
| **Push-in / crash zoom** | Máy lao vào gần (crash zoom là dí sát rất nhanh) | Mắt mở, vũ khí nạp năng lượng, phát hiện ra điều gì | `Rapid push-in toward her eyes as they ignite cyan` |
| **Pull-back / dolly out** | Máy lùi ra | Để lộ quy mô, sau cú nổ, cảnh kết | `The camera pulls back fast as the shockwave expands, revealing the whole street` |
| **Whip pan** | Lia máy thật nhanh tới mức nhòe | Đổi mục tiêu, dịch chuyển tức thời, nối hai cảnh | `Whip-pan right toward her new position, motion blur filling the frame, settling on her mid-slash` |
| **Over-the-shoulder** | Nhìn qua vai một nhân vật | Đối mặt, kẻ địch lớn lộ diện | `Over-the-shoulder behind the mech, its armor soft in the foreground, the giant bug sharp beyond` |
| **Rack focus** | Đổi chỗ lấy nét từ gần ra xa | Lộ diện kẻ địch sau lưng | `Focus shifts from the mech's shoulder to the creature bursting through the wall` |
| **POV / scope view** | Nhìn bằng mắt nhân vật hay qua ống ngắm | Bắn tỉa, khóa mục tiêu | `Sniper-scope POV, crosshair tracking the patrol mech far below` |
| **FPV dive** | Máy bay mini lao xuống, bay luồn | Từ trên cao lao vào trận | `FPV dive from the rooftop straight down into the clash` |
| **Handheld shake** | Máy cầm tay rung | Cận chiến hỗn loạn | `Handheld shake at chest height, staying close but keeping both fighters readable` |
| **Camera impulse** | Máy giật mạnh một nhịp lúc va chạm | Đòn trúng, khi không muốn dùng slow motion | `The frame jolts once on impact, then keeps moving` |
| **Brief slow motion / speed ramp** | Chậm lại một chút rồi tăng tốc trở lại | **Chỉ một khoảnh khắc đỉnh** (lộ diện, đòn quyết định) | `Real-time → brief slow motion as the wall bursts → snap back to full speed` |
| **Freeze frame** | Dừng hình | Khoảnh khắc va chạm cuối, để ngỏ kết quả | `Freeze frame at the instant of impact before the outcome is revealed` |
| **Parallax** | Cảnh gần trôi nhanh, cảnh xa trôi chậm | Diễn tả tốc độ | `Strong parallax: pillars rush past in the foreground while the moon stays still` |
| **Dutch angle** | Máy nghiêng | Lúc thất thế, choáng | `Dutch angle as she staggers back` |
| **Top-down / aerial** | Nhìn từ trên xuống | Cho thấy vị trí hai bên, quy mô chiến trường | `High overhead view of the sniper far above three patrol mechs` |

## Luật dùng chung
- **Nói rõ ai ở bên trái, ai ở bên phải màn hình** và giữ nguyên suốt video (luật 180°), để khán giả không lẫn hai bên.
- **Cho thấy rõ lúc chạm** rồi mới cho chớp sáng, cú nổ to. Giữ rõ dáng người, màu năng lượng của mỗi bên, và chỗ bị đánh.
- **Để dành cú nổ lớn nhất cho cao trào.** Đừng cho đòn nào cũng to như nhau.
- **Tốc độ thể hiện bằng** máy chạy theo, cảnh trôi (parallax), vải bay, vệt sáng, hồi phục nhanh. Không phải bằng cách nhồi thêm động tác.
- **Slow motion:** cả video chỉ một lần, đặt ở đỉnh. Nếu đã viết "No slow motion" ở chỗ khác thì phải ghi rõ ngoại lệ, để khỏi tự mâu thuẫn.

Nguồn: rút từ prompt đã chạy tốt của người dùng (`D:\Dự Án Claude\00 Video+Prompt\`) và tài liệu `seedance-25` của glitterpixely (MIT), gồm `prompt-architecture.md` và `desk-prompt-patterns.md`.
