# Kinh nghiệm làm video pixel

Thêm dần sau mỗi video. Mỗi bài: luật — vì sao — rút từ đâu.

## Từ trailer Lakeside (2026-11-02)

1. **Quay thẳng từ cảnh vẽ bằng code, từng khung một.** Tắt vòng lặp tự chạy của trang (`window.requestAnimationFrame = () => 0`), rồi mỗi khung gọi `update(1/30)` + `draw()`, chụp canvas. Video mượt tuyệt đối, không phụ thuộc máy nhanh hay chậm. — `Công Cụ\quay_mau.js`.
2. **Gửi khung hình theo lô.** Trình duyệt trong app bị ẩn thì việc chờ bất đồng bộ rất chậm (~1 khung/giây). Chụp `canvas.toDataURL()` đồng bộ, gom ~45 khung rồi POST một lần → 1.600 khung trong ~30 giây. — `Công Cụ\may_chup_mau.mjs` (đường `/lo/<cảnh>/<số đầu>`).
3. **Phóng pixel theo bội số nguyên.** Khung vẽ 480×360: cắt 480×270 (×4), 384×216 (×5) hoặc 320×180 (×6) rồi `scale=1920:1080:flags=neighbor` → pixel vuông, sắc. Muốn cảnh "gần" thì cắt khung nhỏ hơn quanh chỗ hành động.
4. **Chữ bằng `drawtext textfile=`** (mỗi câu một file) → khỏi lo dấu phẩy, dấu nháy; phông Patrick Hand (OFL, đủ dấu tiếng Việt); viền tối dày cho dễ đọc; hiện/mờ bằng biểu thức `alpha`.
5. **Kiểm tra trước khi gửi:** trích 6–9 khung ghép thành một ảnh (`select` + `tile`/`xstack`) để thấy lỗi bố cục (chữ đè lên cảnh ở trailer Lakeside lần đầu).
6. **Kịch bản điều khiển cảnh:** mỗi cảnh một hàm đặt trạng thái (cảnh nào, giờ, thời tiết, vị trí cá…) rồi quay N giây; giờ trong ngày, mưa, tuyết đổi được trong lúc quay (time-lapse hoàng hôn → đêm).
7. **Giao diện HTML không nằm trong canvas thì không chụp được** theo cách này — muốn có trong video thì vẽ vào canvas.
8. **Nhạc riêng cho video**, tạo bằng AI cho vừa độ dài (ví dụ 56 s rồi cắt 52,5 s, mờ đầu/cuối, `loudnorm`).
9. Mỗi cảnh mờ vào/ra đen 0,35 s là đủ gọn; nối bằng `concat` (cùng thông số mã hoá) rồi ghép nhạc.

## Từ "Quán Ăn Bên Sông" (2026-11-02)

10. **Vẽ cảnh nhìn thẳng bằng canvas phẳng (cách B) ra hình phẳng, kém xa Lakeside** — người dùng chê "tệ hơn game câu cá". Chất lượng Lakeside đến từ engine Pixel Plays: z-buffer, dải màu đổ bóng ngả tím/vàng, chấm Bayer, viền theo độ sâu, bóng đổ, lá cây đung đưa. Muốn pixel đẹp thì dựng bằng engine đó (sa bàn nhìn chéo), đừng tự vẽ bằng `fillRect`.
11. **Cách A (ảnh AI làm phông + phủ hiệu ứng) đẹp nhưng vật trong ảnh không chuyển động thật** — người dùng muốn tàu chạy, người đi. Hợp làm nền "lofi" tĩnh, không hợp khi cần nhân vật/xe cộ.
12. **Sa bàn trên khối hộp** (giống ảnh tham chiếu diorama): mặt đất `z=0` trong khối, sàn ở `z=NEN` ngoài khối (unproject với `sy + z·COS·S`), hai mặt cắt trước vẽ theo lớp đất. Khối hình thoi chiếm ~1,4:1 nên khung 21:9 dư hai bên; nhà cao để phía phải cho khỏi chạm mép trên.
13. **Ban đêm có đèn:** đèn tự sáng lưu riêng (màu + độ sâu) rồi trả lại sau khi nhân ánh sáng đêm; mỗi đèn cộng một vùng sáng hình elip vào hệ số sáng từng điểm ảnh. Đêm đừng tối quá (≈ .4/.44/.68) vì YouTube nén cảnh tối rất xấu.
14. **Quay cả video không lặp** khi mọi thứ là hàm của t: 5.400 khung 640×270 mất ~2,5 phút; công cụ JS của trình duyệt ngắt sau 45 s nên chia lô 60 s một lần, hoặc để chạy rồi đếm file.
15. Tiếng mưa AI ở -30 LUFS trộn dưới nhạc (-14 LUFS) bằng `amix normalize=0` làm cảnh "ướt" hơn hẳn.
16. **Sa bàn đặt trong không gian đen hoặc trắng hoàn toàn** (người dùng dặn, 02–03/11, xem bản sa bàn Quán Ăn Bên Sông): không vẽ sàn, lưới, dây cáp bên dưới — chỉ khối đất (và bệ nếu cần) lơ lửng trên nền một màu, cho mắt dồn vào cảnh. Hỏi người dùng chọn đen hay trắng theo không khí video (đêm → đen).
17. **Người dùng thích nhất cách dựng bằng engine** ("tốt hơn rất nhiều"). Hướng tiếp: phân tích ảnh tham chiếu (vị trí, tầm mắt, khoảng cách) rồi dựng lại cảnh 3D bằng engine với camera nhìn ngang có phối cảnh, chi tiết cao (khung lớn, xuất 4K).

## Từ "Cá Trời Đêm" (2026-11-02)

18. **Engine Pixel Plays chạy được với camera nhìn ngang có phối cảnh** (sửa `project`, thêm `tiaMat`, `boxPC`): bán kính cầu theo `p.k` (điểm ảnh/mét), bước vẽ hộp ≈ 0,7/k — **đừng chặn bước ở 0,045** kẻo nhà cao 150 m ở xa vẽ hàng triệu điểm và treo trình duyệt.
19. **Dựng lại ảnh tham chiếu:** đo tầm mắt (đường chân trời ~56% chiều cao, mắt 1,6 m), chọn tiêu cự f = 831 cho khung 960 ngang (góc nhìn 60°), rồi suy khoảng cách từng vật từ vị trí/cỡ của nó trên ảnh (cỡ điểm ảnh = cỡ thật × f / khoảng cách).
20. **Sàn ướt soi bóng:** vẽ cả cảnh lần hai qua gương mặt sàn (`guong = true`, z → −z) vào bộ đệm riêng rồi trộn lên điểm sàn theo độ ướt. Mặt sông xa: lật ảnh theo hàng bờ sông là đủ.
21. **Vật phát sáng cộng màu (cá)** không xét độ sâu nên đè lên cây ở gần — cần so với độ sâu trước khi cộng.
22. Khung 960×411 → ×4 = 3840×1644 (4K 21:9): ~50 ms/khung, quay 3 phút ~6 phút, video ~125 MB.

## Từ "Công Viên Nhìn Phố" (2026-11-02)

23. **Mẹo "nhìn từ xa" chữa được góc nhìn ngang** (người dùng gợi ý): camera đặt cao và xa, ống kính dài (cao 45 m, f = 1300 cho khung 960, chân trời đẩy lên bằng `originY` thay vì nghiêng camera). Vật gần nhất cách ~200 m, nên cỡ điểm ảnh gần/xa chỉ chênh ~10 lần thay vì ~300 lần; không còn vật khổng lồ lộ khối.
24. **Sương theo khoảng cách** (`1 − e^(−(D−230)/3200)`, tối đa 0,5, màu theo chân trời của giờ đó) là thứ làm ra chiều sâu. Đèn cửa sổ bật **trước** khi phủ sương để thành phố đêm vẫn lấp lánh.
25. **Vòng lặp một ngày:** giờ = hàm tuần hoàn của t; mây trôi bằng bản đồ mật độ nối liền hai đầu (trộn `n(x)` với `n(x−W)`), trôi đúng một vòng trong T; các sự kiện (tàu, người, chim) xếp theo giờ trong ngày. Nhạc làm vòng bằng `process_audio loop` rồi lấy độ dài vòng làm T; không mờ đầu cuối.
26. Thành phố cần cụm cao ở giữa, rìa thưa và thấp dần, cửa sổ đêm chỉ sáng ~40% — sáng hết thì thành bức tường.

## Từ "Bàn Học Đêm Mưa" (2026-11-02)

27. **Vì sao "Công Viên Nhìn Phố" không chill** (người dùng nhận xét): tua nhanh cả ngày trong 3 phút làm cảm giác vội; không có góc ấm ở gần để mắt dừng; trời ban ngày sáng gắt; hình kiểu "mô phỏng 3D" chứ không phải tranh pixel. Video chill = **một khoảnh khắc đứng yên**, góc ấm ở gần, vùng sáng vàng giữa không gian tối xanh, vài thứ nhỏ cử động chậm.
28. **Bộ vẽ pixel 2D theo "chất liệu"** cho chất tranh pixel thật: mỗi vật tô bằng chất liệu 5 nấc màu (tối ngả tím → sáng ngả vàng); nấc = ánh đèn tại điểm đó + nấc riêng của hình (mặt hướng về đèn +1) + chấm Bayer; viền tối tự động quanh mỗi hình. Bảng màu cố định nên cả cảnh hài hoà. Quầng sáng cũng chấm Bayer thành bậc. ~13 ms/khung ở 480×270.
29. Khung 480×270 phóng ×8 = 3840×2160 đúng 4K 16:9 — cảnh trong phòng hợp 16:9 hơn 21:9.
30. Những chi tiết làm ra "chill": mưa hai lớp (xa ngắn mờ, gần dài sáng), giọt nước đọng + giọt chảy để lại vệt trên kính, hơi trà chấm thưa dần, mèo thở, đèn dây nhấp nháy chậm, tàu điện thỉnh thoảng chạy qua, bảng neon thỉnh thoảng chập chờn, lưng ghế tối ở tiền cảnh.
31. **Ảnh AI tách lớp + code làm chuyển động** (người dùng chọn, chi tiết nhất): nhờ AI vẽ **phòng có kính tô hồng tím #FF00FF**, **phố riêng**, **mèo trên nền hồng tím** — tự tách bằng màu, khỏi tốn tín dụng tách nền. gpt-image-2.5 1K medium chỉ 1 tín dụng/ảnh và làm đúng chỉ dẫn tô màu kính.
32. **Pixel hoá ảnh AI cho thành tranh pixel thật:** thu về lưới nhỏ, mỗi ô lấy **màu chiếm nhiều nhất** (bỏ 15% mép khối, không lấy trung bình để khỏi nhoè), rồi k-means về 20–64 màu. Mèo thu theo cỡ "điểm tranh" của nó (~12 px gốc) rồi phóng ×2 cho khớp cỡ điểm của phòng.
33. Đoàn tàu vẽ sẵn trong ảnh phố thì **cắt ra làm hình tàu chạy**, và chỉ lấy phần ảnh không có tàu làm nền — vật trong ảnh AI thành vật chuyển động thật.
34. Để vật dán vào hợp ánh phòng: nhân tối (~0,75) và pha 10–15% màu tường, thêm bóng tiếp đất dưới chân.

## Từ "Phố Sông Anh Đào" (2026-11-02)

35. **Ghép nhiều lớp ảnh AI** (ý của người dùng) cho kết quả đẹp nhất tới giờ: làm trong một cuộc trò chuyện ChatGPT — ảnh gốc trước, các lớp sau là "sửa ảnh gốc, chỉ giữ X, còn lại tô #FF00FF" (`Các Video/Phố Sông Anh Đào/PROMPT_LOP_CANH.md`). ChatGPT có thể trả lớp đã cắt sẵn thành dải (1536×355…), nên bố cục do code tự đặt.
36. **Lọc hồng tím:** viền ảnh AI pha lẫn hồng tím (dây điện, mép). Ngưỡng `r>90, b>90, g < 0,45·min(r,b)` bỏ được viền mà giữ hoa anh đào; ngưỡng 0,62 ăn mất hoa hồng đậm.
37. **Vật đi phía sau lan can:** vẽ vật rồi **vẽ lại dải lan can của lớp đó** đè lên (tàu sau lan can cầu cạn, người sau lan can cầu đá). Chân người đi theo đường mặt cầu đo tay (bật `?dbg=1` để thấy).
38. **Sông do code vẽ** soi bóng cả tàu và người đang chuyển động — thứ ảnh tĩnh không làm được. Trụ cầu cạn ngắn hơn mặt nước thì kéo dài bằng cách chép hàng trụ xuống.
39. Lỗi còn: đèn đỏ nhỏ trên nóc nhà bị k-means gộp thành chấm tối — cần giữ riêng màu hiếm (đỏ) khi ép bảng màu.

## Từ "Sân Thượng Cá Trời" (2026-11-03, cách A)
- **Vật trong ảnh vẫn "sống" được mà không cần cắt ra:** dịch từng cột dọc 2 điểm ảnh lên xuống theo sóng chạy dọc thân, biên độ về 0 ở hai mép khung bao → cá uốn mình bơi tại chỗ, không lộ vết (nền trời tối, mịn che đường nối). Nền sau có nhà cao tầng thì để biên độ nhỏ (2 điểm ảnh).
- **Quầng sáng cộng màu (lighter) dễ chói:** cá phát sáng sẵn trong ảnh chỉ cần thêm 0,1–0,2; để 0,35 là cháy mất chi tiết vảy. Luôn soi một khung phóng to trước khi quay.
- Biển neon tìm tự động (điểm sáng, rực màu trong dải thành phố, gom cụm) rồi cho vài biển chập chờn — rẻ mà sống động. Quạt máy lạnh nhìn nghiêng (hình elip) thì đừng xoay, sẽ lộ.
- Mã hoá phần hình một lần (`xuat/hinh_180s.mp4`), mỗi bản nhạc chỉ ghép lại tiếng (`-c:v copy`) → ra 2 bản để người dùng chọn nhạc mà không tốn thêm thời gian.

## Từ "Quán Cà Phê Ngày Mưa" và "Bên Trong Quán Cà Phê" (2026-11-03)

- **"Quán cà phê" có thể là bên ngoài hay bên trong** — người dùng muốn bên trong mà mình dựng bên ngoài. Hỏi rõ "nhìn từ ngoài phố hay trong phòng" ngay ở bước ý tưởng.
- **Vòng một ngày lặp liền mạch:** giờ = 6 + t/T·24; mọi dao động dùng `sin(2π·n·t/T)` với n nguyên (chép `drawLeaves`/`drawTufts` của engine thành bản tuần hoàn), vật sinh lại theo chu kỳ T/m; nhạc AI tạo dài hơn 2 s rồi `process_audio loop` nối đuôi 2 s cho đúng T; không mờ đầu/cuối.
- **Đèn theo nhóm giờ:** mỗi điểm tự sáng lưu màu bật + nhóm; điểm ảnh = trộn (màu khi tắt × ánh sáng chung) với màu bật theo độ sáng nhóm. Cửa sổ chung cư mỗi nhà một giờ bật tắt trông rất sống.
- **Phòng cắt mở:** tường sau là hộp ở y = -N (mặt y1 quay ra người xem), tường trái ở x = -N; khung cảnh ngoài cửa sổ vẽ lại mỗi khung lên mặt tường bằng điểm tự sáng (trời theo giờ, nhà bên kia đường, vệt mưa tuần hoàn).
- Nhiều phiên cùng chạy máy chủ quay → **trùng cổng** (5323 đang bị phiên khác dùng, trang hiện cảnh khác). Mỗi video một cổng riêng, kiểm tra tiêu đề trang trước khi quay.


## Từ "Ga Rừng Mưa" (2026-11-03, cách A)
- **Cảnh mưa thêm tiếng mưa dưới nhạc** rất đáng: tạo 30 s tiếng mưa (SFX) → `process_audio loop` thành vòng liền → nhạc -15 LUFS + mưa -26 LUFS trộn bằng `amix=normalize=0` rồi `alimiter`. Tiếng mưa khớp với hình mưa, video "thật" hơn hẳn.
- Cây cỏ tiền cảnh (dương xỉ) lay bằng dịch từng hàng ngang, ngọn lắc nhiều gốc đứng yên; dải giấy treo lay bằng dịch cột dọc. Đèn tín hiệu tắt thì phủ một chấm tối đè lên đèn trong ảnh — không cần sửa ảnh.
- Mưa hai lớp: lớp xa ngắn mờ rơi chậm, lớp gần dài rõ rơi nhanh → có chiều sâu.

## Từ "Rạn San Hô" (2026-11-03)

- **Sa bàn dưới nước:** khối nước = bao lồi 8 góc hộp chiếu lên màn hình; phủ màu nước theo độ sâu (xa → đậm), chỗ trống trong khối tô nước chuyển màu trên–dưới; mặt nước là mặt trên hộp (unproject với `sy + z·COS·S`) có vân gợn; viền kính sáng ở các cạnh.
- **Tia nắng/tia trăng:** dải xiên theo `noise(sx·.9 + sy·.42)`, mạnh gần mặt nước, nhạt dần xuống đáy; **vân sáng trên cát:** đường đồng mức `|noise+noise − 1| < .07`, dịch theo vòng tròn trong không gian nhiễu cho tuần hoàn.
- **Phát sáng neon:** vẽ bằng sphere/capsule với `capture` → mỗi điểm có màu thường + màu neon, độ sáng nhóm nhịp nhẹ theo t; thêm **quầng màu** (cộng màu điểm sáng vào lưới 1/4, làm mờ 3 lần, cộng lại) → ban đêm lung linh hẳn.
- Con vật bơi qua mép khối: chỉ vẽ phần nằm trong khối (`trongKhoi`) — trông như bơi vào/ra mặt cắt, tự nhiên.
- Hoàng hôn dưới nước đừng ngả cam mạnh (lần đầu cả sa bàn đỏ hồng); ~.08 là đủ.


## Từ "Sa Bàn Bậc Thang" và "Sa Bàn 3D" (2026-11-03)

40. **Sa bàn nhiều trục bậc thang** (ý người dùng, kèm hình vẽ): mỗi lớp cảnh là một khối thuôn dài, khối sau cao hơn khối trước, nên từ góc chéo hay góc ngang đều thấy đủ các lớp. Góc ngang của engine Pixel lần đầu trông ổn nhờ các bậc.
41. **Engine Pixel có trần chất lượng:** nó là 2D giả 3D (cầu, hộp, ống; không ánh sáng nảy, bóng mềm, chất liệu). Người dùng muốn mức ảnh render 3D (voxel, low-poly) → phải dùng **3D thật**.
42. **three.js trong trình duyệt** (MIT, nạp CDN có số bản cố định) là cách nhanh nhất: voxel bằng `InstancedMesh` (~65.000 khối vẫn nhẹ), `MeshStandardMaterial` + bóng mềm PCF, hậu kỳ SAO (góc khuất tối) + UnrealBloom (đèn toả) + ACES. Ô cửa sổ/đèn là lưới riêng `MeshBasicMaterial toneMapped:false` để bloom bắt sáng. Vật chạy ra ngoài sa bàn thì cắt bằng `clippingPlanes`.
43. Nhoè ống kính (BokehPass) với camera trực giao dễ làm mờ cả cảnh — bỏ hoặc chỉnh rất nhẹ. Quay khung JPEG 0,93 cỡ 1920×1080 rồi ffmpeg phóng lanczos lên 4K (ảnh 3D mịn, không dùng neighbor như tranh pixel). Hai góc camera ghép bằng `xfade`.
44. Hướng tiếp nếu cần đẹp hơn nữa: Blender (Eevee/Cycles) qua Blender MCP — cần người dùng mở Blender và bật MCP.
45. **Chi tiết kiểu "trình tạo cây three.js"** (video tham khảo của người dùng): tán cây = hàng chục nghìn mảnh lá phẳng (`InstancedMesh`, pháp tuyến hướng lên cho sáng đều), gió bằng cách thay `#include <project_vertex>` trong `onBeforeCompile` để dịch đỉnh theo toạ độ thế giới (tần số là bội của 2π/T cho lặp tròn). Cỏ là tam giác mảnh, gió nhân theo chiều cao². ~70.000 mảnh vẫn ~5 ms/khung.
46. Bỏ lưới voxel 1 đơn vị, dùng khối tự do (tâm, cỡ, góc quay) + `thanh(a, b)` nối hai điểm → làm được ngói từng hàng, song cửa, dây điện, cành cây, bánh xe đạp. Mặt cắt đất đá có đá nhô ra và cỏ rủ ở mép.
47. Hậu kỳ trong `EffectComposer` mất khử răng cưa → truyền render target `samples: 4, HalfFloatType`. Mặt sông: `Reflector` (chạy được cả với camera trực giao) + một lớp nước mỏng trong suốt nhận bóng.

## Từ "Ga Rừng Mưa 3D" (2026-11-03)

48. **Trước khi tạo thư mục video mới, kiểm tra tên đã có chưa** — thư mục "Ga Rừng Mưa" đã có bản cách A của phiên khác, suýt bị ghi đè (đã khôi phục bằng `git checkout`, chuyển bản 3D sang "Ga Rừng Mưa 3D"). Dùng `ls "Các Video"` trước, đặt tên khác nếu trùng.
49. Rừng mưa trong three.js: thân cây khổng lồ là `CylinderGeometry` thuôn có méo vòng (sin theo góc) + vệt vỏ cây bằng khối dài; tán nhiều tầng mảnh lá dẹt; rêu và dương xỉ là mảnh lá; mưa là vài nghìn khối mảnh trong suốt; `Fog` cho cây xa mờ sương. Cảnh mưa cần sáng hơn tưởng (hemisphere ~2, exposure ~1.8) kẻo tối đen.
50. Vũng nước `Reflector` trên nền đen phản chiếu ra màu đen như lỗ thủng → phủ một lớp nước sáng màu (opacity ~0,55) lên trên; nhiều vũng gộp một hình bằng `mergeGeometries` để chỉ tốn một lượt phản chiếu.

## Từ "Trạm Biển Anh Đào" (2026-11-03) — website 3D + trailer

51. **Bí quyết lên chất như các tác phẩm three.js nổi tiếng:** texture PBR thật (Poly Haven CC0, 1K là đủ cho web: diff + nor_gl + rough), shader nước riêng (Gerstner 4 sóng + fresnel + phản chiếu màu trời + vệt nắng `pow(R·L, 900)` + lấp lánh băm theo ô + nhìn xuyên đáy theo độ nông), bầu trời shader theo buổi, một cảnh nhỏ làm kỹ thay vì nhồi nhiều thứ.
52. **Bốn buổi = bảng thông số** (hướng nắng, màu nắng, màu trời đỉnh/chân, hemisphere, màu nước sâu/nông, sương, độ phơi sáng, độ tối) nội suy mượt 4 s; đèn, cửa sổ tàu, bloom theo độ tối.
53. **Sóng do tàu:** truyền vị trí đầu tàu và vận tốc vào shader nước; sóng `sin(ngang·k − sau·k2 − t·ω)` tắt dần theo khoảng cách ngang và phía sau đuôi tàu, kèm bọt trắng sát ray. Gió cây mạnh lên khi tàu chạy ngang.
54. **Cánh hoa có chỗ đáp:** hàm `caoDat(x, z)` dùng chung cho cánh hoa (đáp sân ga/đảo hay trôi trên nước) — mọi thứ là hàm của t nên trailer quay lại giống hệt.
55. **Một file cho cả website lẫn trailer:** `?quay=1` bỏ giao diện, cố định khung 2560×1440, buổi và camera theo kịch bản (CatmullRom qua 11 điểm / 40 s), tàu lệch giờ cho khớp cảnh. Nhạc web dùng OGG -15 LUFS (~2,8 MB/bài 150 s). Trailer 4K crf 20 ~280 MB.
56. Hình học lạ (nửa ống làm mái tàu xoay sai trục) phải xem ảnh từ nhiều góc mới thấy — luôn trích khung trailer kiểm tra trước khi gửi.

## Từ "Đồng Cỏ Gió" (2026-11-03)

- **Bản Pixel Noir bị chê "xấu hơn cả Lakeside".** Lý do: nhìn dốc 56° làm cảnh phẳng; 50.000 ngọn cỏ mảnh 1 điểm ảnh thành nhiễu, mất khối; tán cây to như quả bóng; lớp phim (vân sọc, mờ, hạt) làm đục thêm. **Người dùng thích chất Lakeside:** nhìn chéo 30°, điểm ảnh to (khung 640×360 ×3), dải màu ngả tím/vàng có chấm Bayer, viền theo độ sâu, khối rõ, nền sáng. Nâng cấp phải giữ nền tảng đó, chỉ thêm chi tiết (cỏ bụi cao hơn, gió, nước lấp lánh, lá bay) — đừng đổi sang phong cách khác.
- **Cỏ bụi cao + gió quét:** mỗi bụi là cột điểm ảnh cao 2–7 (bông lau 4–8) vẽ như `drawTufts`; độ nghiêng = lắc nền + `gioTai` (dải Gauss chạy theo hướng gió, sau đó rung tắt dần); nghiêng mạnh thì ngọn thấp xuống và sáng lên một bậc → cả dải cỏ đổ rạp thấy rõ. Tán lá dịch theo cùng cơn gió.
- **Cây có cành và lá thật** (người dùng chê tán "cục tròn"): thân → 3 cành chính → nhánh con 4 tầng bằng `capsule`; cuối nhánh là chùm lá thưa, mỗi lá là 1 con dấu điểm ảnh (phong: dấu cộng hình sao, bạch quả: hình quạt) lưu vào `leaves[].pixels` để engine vẫn cho lắc theo gió. Thông: các tầng kim xoè rủ, mỗi tầng một mục `leaves`. Liễu: vòm lá + dải rủ vẽ lại mỗi khung (lắc mạnh dần về ngọn). Rễ: 5 `capsule` từ gốc bò xuống mặt đất. Tán thưa nhìn xuyên thấy cành → trông "thật" hơn hẳn.
- Bash heredoc dài chứa nhiều dấu nháy có lúc lỗi "unexpected EOF" → viết script Python/JS ra file bằng Write rồi chạy.


## Từ "Chiến Thuyền Rạn San Hô" (2026-11-03)

- **Biết toạ độ thật của từng điểm ảnh:** từ (ix, iy, zb) tính ngược `v = w·SIN + d·COS`, `z = d·SIN − w·COS` (u, w là toạ độ màn hình chia S). Nhờ vậy chiếu sáng được như 3D thật: độ sâu dưới mặt nước, quãng tia nhìn đi trong nước (`dVao − zb`, với `dVao` = giao tia với mặt trên/vách trước của hộp).
- **Nước trong như thật:** nhân màu với `exp(−σ·quãng)` riêng từng kênh (đỏ σ lớn, lam nhỏ) + màu tán xạ của nước; nắng xuống tới điểm đó cũng yếu dần theo độ sâu. Một luật chung cho mọi thứ: vật trên mặt nước (buồm, cột, chim, cá heo nhảy) tự động không bị nhuộm vì quãng âm.
- **Lưới ánh sáng trên mặt nước** (192×192, tính mỗi khung): mây × bóng thuyền × vân sáng × cột nắng. Bóng = chiếu từng điểm của thuyền/chim theo hướng nắng xuống mặt nước rồi làm mềm; điểm dưới đáy tra lưới theo đường nắng đi ngược lên → bóng thuyền in xuống rạn san hô, cột nắng bị bóng thuyền cắt. Cột nắng thể tích = cộng 6 mẫu dọc tia nhìn.
- **Nhìn xiên 30° qua nước sâu thì nửa sau sa bàn trống** (tia nhìn xuyên ra vách sau thấy nền đen) → cho đáy dốc lên thành rạn nông phía sau (dò tia tới bản đồ độ cao, tô dốc theo pháp tuyến), chỗ còn hở tô màu nước sâu. Ghi đè `castShadow` để bóng chiếu đúng độ cao địa hình.
- **Thuyền dựng từ mẫu bề mặt** (mạn theo hàm bề rộng × mặt cắt, sàn, đuôi, buồm phồng tham số) trong hệ toạ độ thân tàu, mỗi khung nhân ma trận quay (lắc, chòng chành, hướng đi) rồi tô theo pháp tuyến giống `sphere()`. Buồm hai mặt cho sáng tối thiểu ~.5 kẻo nhìn nghiêng thành mảng xám. Vệt sóng: chấm bọt gắn với *thời điểm* đuôi tàu đi qua (băm theo giờ tuyệt đối) nên nằm yên trên nước và loe dần.
- Trình duyệt ẩn có lúc treo giữa chừng khi quay (dừng ở khung 780) → theo dõi số khung, treo thì nạp lại trang và `quayHet(ten, giâyDừng, T)` quay tiếp. Video 180 s nhiều chuyển động ở crf 16 nặng ~330 MB.
- **Ảnh tĩnh chất lượng cao = dựng tỉ lệ gấp đôi** (`anh.html`: 1280×720, S = 34) rồi phóng ×3 lên 4K: vẫn là tranh pixel nhưng chi tiết gấp 4. Mọi bước lấy mẫu theo đơn vị thế giới phải nhân `KS = 17/S` (mạn tàu, buồm, dây, mặt cắt cát, `box()` trong engine), chấm bọt/loé nắng to theo `PX`, lưới ánh sáng dày theo. Thân cá heo nối các đốt bằng `capsule(p, q)` thay vì chuỗi cầu rời (ở tỉ lệ lớn chuỗi cầu thành hạt cườm).
- Người dùng thấy **các đường gợn trắng trên mặt nước và viền kính sáng "ngứa mắt"** → gợn chỉ còn .035, viền kính ~.1, mép nước .16. Sa bàn để **nền trắng** hợp hơn.
- Vách nước sâu phía sau không được nhận vân sáng đáy (thành hình loằng ngoằng) → đánh dấu `nenSau` và bỏ vân sáng ở đó.
- Quay bị treo là do trình duyệt ẩn tạm ngắt mạng (`ERR_NETWORK_IO_SUSPENDED`, fetch lỗi) → nạp lại và quay tiếp từ giây dừng.

## Từ "Vùng Biển Đảo San Hô" (2026-11-03)

- **Sa bàn "nhìn từ máy bay"** (người dùng gợi ý: 1 km² trong 18 × 18 ô): vật nhỏ lại nên che được sự thiếu chi tiết. Độ sâu phải **phóng đại ~4 lần** như bản đồ địa hình, nếu không khối nước mỏng như tờ giấy. Màu nước theo độ sâu làm nên vẻ đẹp: σ đỏ lớn (~.95) để chỗ nông thành xanh ngọc, màu tán xạ sâu xanh thẫm.
- Dò tia nhìn tới bản đồ độ cao cho cả đảo trên mặt nước lẫn mặt cắt vách trước; tia xuyên ra vách sau mà chưa chạm đáy thì tô màu nước sâu (không thì sa bàn khuyết thành hình quả đồi trên nền trắng).
- **San hô nhìn từ cao:** nền nâu ô-liu + tập đoàn màu là những đốm tròn từ nhiễu tần số cao, màu chọn theo nhiễu mượt. Chọn màu theo ô băm thì thành ô vuông như giấy vụn; chia bậc nhiễu theo bảng màu thì thành sọc như bản đồ nhiệt — cả hai đều xấu.
- **Đàn cá ở tỉ lệ xa:** vài trăm chấm 1 điểm ảnh trong hình mây méo (bán kính theo góc có nhiễu), lõi dày rìa thưa; nhiều quá thành mảng đen đặc. Loé bạc = một dải chạy dọc đàn được pha màu bạc.
- Chiến thuyền chi tiết dùng lại được ở tỉ lệ nhỏ: tách thành `thuyen.js`, nhân toạ độ cục bộ với TL trong `tf()`, bước lấy mẫu chia TL.
- **1 km thì "rộng quá chả thấy gì"** — người dùng chọn 250 m (mỗi ô ~14 m): thuyền ~¼ sa bàn, rùa/cá đuối/san hô khối còn ra hình, đàn cá vẫn là đám chấm. Mặt rạn nông quá (~.4 ô) thì nước gần như trong suốt nên trông như đất khô → hạ xuống ~.7 ô và tăng σ đỏ (~1.35). Rãnh xẻ hẹp sâu trên dốc thành sọc đen — chỉ khắc rất nông.
- **Sa bàn 250 m mà "trống, rạn san hô đâu"** — san hô rải lẻ cỡ 1 m chỉ thành thảm xanh lấm tấm. Cái làm ra "rạn" là **cụm san hô** (bommie): khối đá vôi tròn 0,1–0,5 ô phủ 10–40 tập đoàn 2–3 màu, ~700 cụm, cộng **ngón san hô bò xuống dốc** (sọc theo hướng dốc) cho vùng sâu khỏi trống. σ đỏ ~.7 để còn thấy hồng/cam ở chỗ nông. Sinh vật phóng to 2–3 lần (kiểu sa bàn) và **đặt trên hồ cát trắng** — trên san hô thì lẫn hết; cá nhám voi chấm trắng là con dễ đọc nhất.

## Từ "Rừng Suối Nhật Bản" (2026-11-03)

- **Rừng đất liền tỉ lệ ~8 m/ô** dùng lại cách dò tia lưới độ cao của sa bàn biển: lưới độ cao + lưới "mặt" (= mực nước trong lòng suối, = đất ở chỗ khác); suối là tim suối `u(v)` uốn theo chiều sâu, mực nước giảm dần theo v có bậc thác (`ss` hẹp), thung lũng bằng cách kéo đất về mực nước theo Gauss khoảng cách.
- **Cỏ đuôi chuột "xanh rì có chóp trắng"**: bản đầu cho bông trắng 30% ngọn và dài 1/3 cây → cả đồng thành trắng xoá như tuyết. Đúng ý là chỉ ~10–40% bụi trổ bông (theo mảng nhiễu) và bông chỉ là 1/4 ngọn, lấm tấm (bỏ bớt cột thứ 2). Cỏ bụi rộng 2 điểm ảnh ở khung 1280 để khỏi thành nhiễu.
- Loài cây Nhật đọc rõ ở tỉ lệ này: sugi (nón hẹp nhiều tầng xanh thẫm), thông đỏ (thân cong cam + đám lá dẹt), buna/phong (cành phân nhánh, lá non sáng), tre (thân mảnh có đốt, chòm lá dài ở nửa trên).
- **Nước trôi lặp liền mạch:** gợn nước dịch theo dòng `noise(p − L·f)` không tuần hoàn → đan hai lớp `noise(p − L·f)` và `noise(p − L·(f−1))` với trọng số (1−f, f), chia cho √((1−f)²+f²) để giữa vòng khỏi nhạt. Khung 1799 và 0 khớp nhau. Video 4K 180 s (vòng 60 s ×3, crf 18) ~410 MB; 1280×720 vẽ ~100 ms/khung, quay 1800 khung một lèo không bị treo.
