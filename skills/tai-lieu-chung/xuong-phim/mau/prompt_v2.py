# -*- coding: utf-8 -*-
# Bộ sinh prompt BẢN 2 (30/11/2026): 6 đoạn, KHÔNG video khung, lời thoại tiếng Anh, không phụ đề.
# Chạy:  python prompt_v2.py     → ghi vào ..\gui_az8_v2\  (bản Anh để gửi, bản Việt để người dùng kiểm)
import io, os, re, shutil, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__))
F = os.path.dirname(HERE)
OLD = os.path.join(F, "gui_az8")
OUT = os.path.join(F, "gui_az8_v2")
VI = os.path.join(OUT, "ban_tieng_viet_de_kiem")
os.makedirs(VI, exist_ok=True)

# ---------- ảnh: tên mới ← nguồn ----------
NEW = sys.argv[1] if len(sys.argv) > 1 else None   # thư mục chứa 42–45.webp (chỉ cần lần đầu)
SRC = {"a%d" % k: os.path.join(OLD, "a%d.png" % k) for k in range(1, 12)}
SRC["a19"] = os.path.join(OLD, "a20.png")
for name, n in (("a15", 42), ("a16", 43), ("a17", 44), ("a18", 45)):
    dst = os.path.join(OUT, name + ".png")
    if not os.path.exists(dst):
        assert NEW, "lần đầu phải đưa thư mục ảnh mới"
        subprocess.check_call(["ffmpeg", "-y", "-v", "error", "-i", os.path.join(NEW, "%d.webp" % n), dst])
for name, src in SRC.items():
    dst = os.path.join(OUT, name + ".png")
    if not os.path.exists(dst):
        shutil.copyfile(src, dst)

# ---------- mô tả ảnh (Anh, Việt) ----------
A = {
 "a1": ("THE SCOUT, the hero's mech. White-beige armor, large layered wing binders on its back like folded feathers, amber visor. About 11 meters tall. It holds an assault rifle in its RIGHT hand and a huge cleaver blade with a red glowing edge in its LEFT hand. Strictly preserve this design.",
        "THE SCOUT, mecha của nhân vật chính. Giáp trắng ngà, sau lưng có cụm cánh xếp lớp như lông vũ gập lại, kính mắt màu hổ phách. Cao khoảng 11 mét. Tay PHẢI cầm súng trường, tay TRÁI cầm thanh đao lớn có lưỡi đỏ phát sáng. Giữ đúng thiết kế này."),
 "a2": ("THE WRECK OF UNIT 07. A white mech marked 07, destroyed: slumped against a wall, armor scorched, its chest armor torn open into a dark hole where the cockpit is, pale organic cords growing over it.",
        "XÁC MECHA 07. Mecha trắng mang số 07, đã bị phá: ngồi sụp tựa vào tường, giáp cháy sém, giáp ngực bị xé toạc thành một lỗ tối (chỗ khoang lái), dây hữu cơ nhạt màu mọc phủ lên."),
 "a3": ("UNIT 07 when it was intact: a white mech with the number 07 painted on it. It appears only in the photograph.",
        "MECHA 07 lúc còn nguyên: mecha trắng có sơn số 07. Chỉ xuất hiện trong tấm ảnh chụp chung."),
 "a4": ("STRANGER A. A city defense mech marked A-03, damaged and overgrown with dark red and pale organic cords and membranes. Its right forearm is gone, replaced by a hanging mass of organic growth; its left hand is intact. It carries no weapon. It limps.",
        "KẺ LẠ A. Mecha phòng vệ thành phố mang ký hiệu A-03, hư hại, bị dây và màng hữu cơ đỏ sẫm, nhạt màu mọc phủ. Cẳng tay phải đã mất, thay bằng một khối mô hữu cơ lủng lẳng; bàn tay trái còn nguyên. Không mang vũ khí. Đi cà nhắc."),
 "a5": ("STRANGER B. A city defense mech marked A-07, heavily overgrown; where its head was there is only a crater of organic growth. It holds a rifle in its right hand.",
        "KẺ LẠ B. Mecha phòng vệ thành phố mang ký hiệu A-07, bị mọc phủ nặng; chỗ cái đầu chỉ còn một hốc mô hữu cơ. Tay phải cầm súng trường."),
 "a6": ("THE PILOT of THE SCOUT. A man in black armored flight gear and a black helmet with a dark visor. His face is never seen behind the visor.",
        "PHI CÔNG của THE SCOUT. Người đàn ông mặc đồ bay bọc giáp đen, mũ đen kính đen. Không bao giờ thấy mặt anh sau lớp kính."),
 "a7": ("LYRA, the pilot of Unit 07, as she was: a young woman pilot, exactly as in this image.",
        "LYRA, nữ phi công của mecha 07, lúc còn bình thường: cô phi công trẻ, đúng như trong ảnh."),
 "a8": ("LYRA INFECTED: the same woman, her body and flight suit overgrown and pierced by the organic growth. In this film she is SEATED in a pilot seat, not standing.",
        "LYRA ĐÃ BỊ KÝ SINH: vẫn là cô ấy, cơ thể và bộ đồ bay bị mô hữu cơ mọc phủ, xuyên qua. Trong phim cô NGỒI trên ghế lái, không đứng."),
 "a9": ("the command room of the mothership: a dark room with a large round holographic map table glowing cyan, consoles along the walls, wide windows onto a grey sky.",
        "phòng chỉ huy trên tàu mẹ: phòng tối, giữa là bàn bản đồ ba chiều hình tròn phát sáng xanh lơ, các bàn điều khiển dọc tường, cửa sổ rộng nhìn ra trời xám."),
 "a10": ("THE COMMANDER: an older officer in a white uniform coat.", "CHỈ HUY: sĩ quan lớn tuổi mặc áo khoác quân phục trắng."),
 "a11": ("a crew member of the command room, seen only in the background.", "một thành viên tổ lái trong phòng chỉ huy, chỉ thấy ở hậu cảnh."),
 "a15": ("PLACE REFERENCE — the satellite city seen from high above: a vast dark gothic-industrial city of spired towers, long elevated viaducts and round structures, half buried in cloud, a pale sun low behind the clouds.",
         "ẢNH THAM CHIẾU NƠI CHỐN — thành phố vệ tinh nhìn từ trên cao: thành phố công nghiệp kiểu gô-tích tối màu, rộng lớn, nhiều tháp nhọn, cầu cạn dài và công trình tròn, chìm một nửa trong mây, mặt trời nhạt thấp sau mây."),
 "a16": ("PLACE REFERENCE — inside the city, among the towers: dark steel towers and bridges wrapped in pale organic webs as thick as cables, with large egg-like pods hanging in the webs; cloud far below.",
         "ẢNH THAM CHIẾU NƠI CHỐN — bên trong thành phố, giữa các tháp: tháp và cầu thép tối màu bị quấn trong lưới tơ hữu cơ nhạt màu to như dây cáp, có những bọc lớn hình trứng treo trong lưới; mây ở rất xa bên dưới."),
 "a17": ("PLACE REFERENCE — the great plaza: wet stone paving, a tall winged STATUE on a stepped pedestal at the centre (the statue with its pedestal is about 10 meters high, about as tall as a mech), arcades with red banners around the plaza, braziers, low walls and wrecked carts, organic webs and pods on the buildings.",
         "ẢNH THAM CHIẾU NƠI CHỐN — quảng trường lớn: nền đá ướt, giữa là BỨC TƯỢNG có cánh trên bệ nhiều bậc (tượng cùng bệ cao khoảng 10 mét, xấp xỉ một mecha), dãy vòm có cờ đỏ bao quanh quảng trường, lò lửa, tường thấp và xe hỏng, lưới tơ và bọc trứng trên các tòa nhà."),
 "a18": ("the inside of THE SCOUT's cockpit seen from the pilot's seat: the dark angular console with three screens at the bottom, and the frame of the wide canopy window. The GREEN area is only a placeholder for the canopy window: through it we see the outside world of the shot. Never render green.",
         "bên trong buồng lái của THE SCOUT nhìn từ ghế phi công: bàn điều khiển góc cạnh tối màu với ba màn hình ở phía dưới, và khung cửa kính buồng lái rộng. Vùng XANH LÁ chỉ là chỗ giữ chỗ cho cửa kính: qua đó ta thấy thế giới bên ngoài của cảnh. Không bao giờ vẽ màu xanh lá."),
 "a19": ("the pilot's seat of THE SCOUT seen from the front, with the two control sticks. The white dummy is only a placeholder: THE PILOT of @a6.png sits there. Never render the white dummy. The console and canopy are those of @a18.png.",
         "ghế phi công của THE SCOUT nhìn từ phía trước, có hai cần điều khiển. Hình nộm trắng chỉ để giữ chỗ: người ngồi đó là PHI CÔNG của @a6.png. Không bao giờ vẽ hình nộm trắng. Bàn điều khiển và cửa kính là của @a18.png."),
}

A["e2"] = ("CONTINUITY REFERENCE — the LAST FRAME of the previous clip (clip 2). It shows the real plaza, the real wreck of UNIT 07 and the corner where it lies, as they were actually rendered. Keep the plaza, the wreck and its position exactly like this. This clip does NOT open on this picture.",
           "ẢNH GIỮ LIỀN MẠCH — KHUNG HÌNH CUỐI của đoạn trước (đoạn 2). Nó cho thấy quảng trường thật, xác mecha 07 thật và cái góc nó nằm, đúng như đã được vẽ ra. Giữ quảng trường, cái xác và vị trí của nó y như vậy. Đoạn này KHÔNG mở đầu bằng hình này.")
for _k in ("e3", "e4", "e5"):
    A[_k] = ("OPENING FRAME — the LAST FRAME of the previous clip. This clip OPENS on exactly this picture: the same framing, the same machines in the same positions, the same damage, the same light, smoke and ground. The motion continues from it with no jump, no reset and no redesign.",
             "KHUNG MỞ ĐẦU — KHUNG HÌNH CUỐI của đoạn trước. Đoạn này MỞ ĐẦU bằng đúng hình này: cùng khuôn hình, cùng các cỗ máy ở cùng vị trí, cùng hư hại, cùng ánh sáng, khói và mặt đất. Chuyển động tiếp nối từ đó, không giật, không đặt lại, không vẽ lại thiết kế.")

RULES = ("""Never exchange designs. Never merge two designs into one. Never duplicate limbs or weapons. No on-screen text, no captions, no subtitles, no logos.%07EN%

ENVIRONMENT RULE — VERY IMPORTANT
The images marked PLACE REFERENCE are references for the PLACE and its STYLE only: architecture, materials, organic webs, colour, light, scale. They are NOT backgrounds. Never paste a reference image 1:1 behind the action. Never show the same view of the place twice. Every shot has its own camera position and angle: build the place as a real three-dimensional space around the action and show new sides, new corners and new distances of it, always in the same architecture and mood as the reference.

LIGHT AND WEATHER LOCK — identical in every clip of this film
Heavy overcast grey daylight, cold and flat. Wet ground. Thin mist. No rain falling. Desaturated colours; the only strong colours are the cockpit lights, fire, and the red edge of THE SCOUT's blade.

VOICE LOCK — identical in every clip of this film. All speech is in ENGLISH.
THE PILOT: a man in his early thirties, low, controlled, slightly hoarse voice, heard through his helmet radio.
THE COMMANDER: a man in his fifties, deep, calm, grave voice.

BREATHING RULE
The pilot's breathing is never a foreground sound. No heavy breathing, no gasping, no panting at any time.""",
"""Không bao giờ đổi thiết kế giữa các máy. Không trộn hai thiết kế làm một. Không nhân đôi tay chân hay vũ khí. Không chữ trên hình, không chú thích, không phụ đề, không logo.%07VI%

LUẬT MÔI TRƯỜNG — RẤT QUAN TRỌNG
Các ảnh ghi ẢNH THAM CHIẾU NƠI CHỐN chỉ để tham chiếu NƠI CHỐN và PHONG CÁCH: kiến trúc, chất liệu, lưới tơ hữu cơ, màu, ánh sáng, tỷ lệ. Chúng KHÔNG phải phông nền. Không bao giờ dán nguyên ảnh tham chiếu 1:1 ra sau hành động. Không bao giờ dùng lại cùng một góc nhìn hai lần. Mỗi cảnh có vị trí máy và góc máy riêng: hãy dựng nơi chốn thành một không gian ba chiều thật bao quanh hành động và cho thấy những mặt mới, góc mới, khoảng cách mới của nó, luôn cùng kiến trúc và không khí với ảnh tham chiếu.

KHÓA ÁNH SÁNG VÀ THỜI TIẾT — giống hệt nhau ở mọi đoạn của phim
Trời u ám xám nặng, lạnh và phẳng. Mặt đất ướt. Sương mỏng. Không mưa rơi. Màu nhạt; màu mạnh duy nhất là đèn buồng lái, lửa, và lưỡi đỏ của thanh đao.

KHÓA GIỌNG NÓI — giống hệt nhau ở mọi đoạn của phim. Mọi lời nói bằng TIẾNG ANH.
PHI CÔNG: đàn ông ngoài ba mươi, giọng trầm, kìm nén, hơi khàn, nghe qua bộ đàm trong mũ.
CHỈ HUY: đàn ông ngoài năm mươi, giọng sâu, điềm tĩnh, nghiêm.

LUẬT TIẾNG THỞ
Tiếng thở của phi công không bao giờ là âm thanh nổi bật. Không thở nặng, không thở gấp, không hổn hển ở bất kỳ lúc nào.""")

WEIGHT = ("""WEIGHT AND MOTION
Every mech weighs hundreds of tons: steps crack the ground and throw up water and dust, every stop is a skid, recoil rocks the torso, joints strain under load. THE SCOUT moves fast only on its thrusters. No acrobatics, no floating.""",
"""SỨC NẶNG VÀ CHUYỂN ĐỘNG
Mỗi mecha nặng hàng trăm tấn: bước chân làm nứt nền, hất nước và bụi, mỗi lần dừng là một lần trượt, độ giật làm rung thân, khớp oằn dưới tải. THE SCOUT chỉ nhanh khi dùng động cơ đẩy. Không nhào lộn, không lơ lửng.""")

COMBAT = ('COMBAT DIRECTION\nFast, brutal and physically heavy. At every instant every machine in the frame is attacking, defending, struggling or falling: no posing, no hesitation, no staring, no waiting. Each action starts before the previous one has finished. The two infested machines behave unnaturally: damage does not slow them. The camera is always moving: handheld, tracking, whip-pans, short macro inserts. Slow motion only where it is written, then instantly back to full speed.',
          'CHỈ ĐẠO GIAO TRANH\nNhanh, tàn bạo, nặng nề. Ở mọi khoảnh khắc, mọi cỗ máy trong khung đều đang tấn công, chống đỡ, giằng co hoặc ngã: không tạo dáng, không chần chừ, không đứng nhìn, không chờ. Mỗi hành động bắt đầu khi hành động trước còn chưa xong. Hai cỗ máy bị ký sinh hành xử bất thường: hư hại không làm chúng chậm lại. Máy quay luôn chuyển động: cầm tay, bám theo, whip-pan, chèn cực cận ngắn. Quay chậm chỉ ở chỗ có ghi, rồi lập tức về tốc độ thật.')

C = []   # mỗi đoạn: n, dur, imgs, tiêu đề (Anh, Việt), thân (Anh, Việt), có mục sức nặng?

C.append(dict(n=1, dur=20, imgs=["a1", "a15", "a18", "a19", "a6", "a9", "a10", "a11", "a7", "a3"], weight=False,
 title=("20-SECOND CLIP 1 OF 6 — THE WAY IN", "ĐOẠN 1 / 6 — 20 GIÂY — ĐƯỜNG VÀO"),
 body=("""STARTING STATE
High in the sky above a sea of grey cloud. Far below lies the satellite city. THE SCOUT has not entered the frame yet.

SHOT 1 (0.0–2.5s)
High, wide, static aerial shot looking down at the dark city of @a15.png far below: spired towers and long viaducts half buried in cloud, a pale sun low behind the clouds, no movement anywhere.
Almost at once THE SCOUT of @a1.png bursts into the frame from right beside the camera, huge and blurred, its back thrusters flaring blue-white, the shockwave shaking the camera. It dives away from us toward the city at full speed and shrinks fast to a small bright point above the towers, trailing a thin line of vapour.

SHOT 2 (2.5–4.0s)
HARD CUT. Inside the cockpit, from the pilot's seat, exactly the view of @a18.png: the dark console with its three screens at the bottom, the pilot's black-gloved hands on the two control sticks at the lower corners. Through the canopy window, cloud streams past and the dark city grows ahead. The frame trembles slightly with the speed. Nobody speaks.

SHOT 3 (4.0–10.5s) — MEMORY
HARD CUT. Slightly softer, cooler image. The command room of @a9.png, wide shot from behind THE PILOT of @a6.png, who stands with his back to us, helmet on, at the round holographic map table. On the far side of the table stands THE COMMANDER of @a10.png. A crew member like @a11.png works at a console in the background. Above the table floats a small hologram of a city with one district marked red, and beside it a small figure of a white mech.
THE COMMANDER, calm and grave, unhurried, with a pause between the two sentences: "We've lost contact with the satellite city. Unit 07 went in to investigate... and we lost her signal too."

SHOT 4 (10.5–16.0s) — MEMORY
HARD CUT. Medium close-up of THE COMMANDER across the glowing table, the cyan light on his face. He looks straight at the pilot, lets a moment pass, then speaks slowly.
THE COMMANDER: "Go in there to investigate the situation and find Unit 07."

SHOT 5 (16.0–18.5s)
HARD CUT. Back in the cockpit, sharp and cold again. Close shot of THE PILOT from the front, seated as in @a19.png, the console lights reflected in his dark visor. He is still. Then he lifts his head and turns it up and to his right: he is looking at a small printed PHOTOGRAPH taped to the canopy frame at the upper right. The camera tilts up along his line of sight until the photograph is in the frame.

SHOT 6 (18.5–20.0s)
HARD CUT. Close-up of the photograph, slightly worn, held by a strip of tape, trembling faintly with the flight. In it, two pilots stand side by side in a bright hangar: THE PILOT in the black flight gear of @a6.png, helmet on, visor down, and beside him LYRA exactly like @a7.png, smiling. Behind them stands UNIT 07 of @a3.png, intact. Hold on the photograph to the end of the clip.

END STATE
THE SCOUT is about to enter the city. The pilot is silent.

SOUND
No BGM. High wind; a sudden thruster roar passing the camera and fading into the distance; then a low, steady cockpit hum and soft console tones, quiet. In the memory: the quiet hum of the ship and the commander's voice. Back in the cockpit: hum only.""",
"""TRẠNG THÁI ĐẦU
Trên cao, phía trên biển mây xám. Xa bên dưới là thành phố vệ tinh. THE SCOUT chưa vào khung hình.

CẢNH 1 (0,0–2,5 giây)
Cảnh rộng từ trên cao, máy đứng yên, nhìn xuống thành phố tối của @a15.png ở xa bên dưới: tháp nhọn và cầu cạn dài chìm nửa trong mây, mặt trời nhạt thấp sau mây, không có gì chuyển động.
Gần như ngay lập tức THE SCOUT của @a1.png lao vọt vào khung từ sát cạnh máy quay, rất to và nhòe, động cơ sau lưng lóe trắng xanh, sóng xung kích làm rung máy. Nó bổ nhào rời xa chúng ta về phía thành phố hết tốc lực và nhỏ nhanh thành một chấm sáng trên các tháp, kéo theo một vệt hơi mỏng.

CẢNH 2 (2,5–4,0 giây)
CẮT THẲNG. Trong buồng lái, nhìn từ ghế phi công, đúng góc của @a18.png: bàn điều khiển tối với ba màn hình ở dưới, hai bàn tay đeo găng đen của phi công trên hai cần điều khiển ở hai góc dưới. Qua cửa kính, mây lướt qua và thành phố tối lớn dần phía trước. Khung hình rung nhẹ vì tốc độ. Không ai nói.

CẢNH 3 (4,0–10,5 giây) — KÝ ỨC
CẮT THẲNG. Hình hơi mềm và lạnh hơn. Phòng chỉ huy của @a9.png, cảnh rộng từ sau lưng PHI CÔNG của @a6.png, anh đứng quay lưng về phía ta, đội mũ, cạnh bàn bản đồ ba chiều hình tròn. Bên kia bàn là CHỈ HUY của @a10.png. Một thành viên tổ lái như @a11.png làm việc ở bàn điều khiển phía sau. Trên bàn nổi một hình ba chiều nhỏ của thành phố, có một khu đánh dấu đỏ, bên cạnh là hình nhỏ một mecha trắng.
CHỈ HUY, điềm tĩnh và nghiêm, không vội, có một quãng ngừng giữa hai câu: "We've lost contact with the satellite city. Unit 07 went in to investigate... and we lost her signal too." (Chúng ta đã mất liên lạc với thành phố vệ tinh. Đơn vị 07 vào điều tra... và chúng ta cũng mất tín hiệu của cô ấy.)

CẢNH 4 (10,5–16,0 giây) — KÝ ỨC
CẮT THẲNG. Trung cận CHỈ HUY qua mặt bàn phát sáng, ánh xanh lơ trên mặt ông. Ông nhìn thẳng vào phi công, để một thoáng trôi qua, rồi nói chậm rãi.
CHỈ HUY: "Go in there to investigate the situation and find Unit 07." (Hãy vào đó điều tra tình hình và tìm đơn vị 07.)

CẢNH 5 (16,0–18,5 giây)
CẮT THẲNG. Trở lại buồng lái, hình sắc và lạnh trở lại. Cận PHI CÔNG từ phía trước, ngồi như trong @a19.png, đèn bàn điều khiển phản chiếu trên kính mũ đen. Anh ngồi yên. Rồi anh ngẩng đầu, quay lên phía trên bên phải: anh đang nhìn vào một TẤM ẢNH in nhỏ dán trên khung cửa kính ở góc trên bên phải. Máy quay ngước theo hướng nhìn của anh cho tới khi tấm ảnh vào khung.

CẢNH 6 (18,5–20,0 giây)
CẮT THẲNG. Cận tấm ảnh, hơi cũ, dán bằng một mẩu băng dính, rung nhẹ theo chuyến bay. Trong ảnh, hai phi công đứng cạnh nhau trong nhà chứa sáng sủa: PHI CÔNG mặc đồ bay đen của @a6.png, đội mũ, kính hạ xuống, và bên cạnh là LYRA đúng như @a7.png, đang cười. Sau lưng họ là MECHA 07 của @a3.png, còn nguyên. Giữ trên tấm ảnh tới hết đoạn.

TRẠNG THÁI CUỐI
THE SCOUT sắp vào thành phố. Phi công im lặng.

ÂM THANH
Không nhạc nền. Gió trên cao; tiếng động cơ gầm vụt qua máy quay rồi xa dần; sau đó là tiếng ù trầm, đều của buồng lái và vài tiếng bíp nhẹ, khẽ. Trong ký ức: tiếng ù khẽ của con tàu và giọng chỉ huy. Trở lại buồng lái: chỉ còn tiếng ù.""")))

C.append(dict(n=2, dur=27, imgs=["a1", "a16", "a18", "a19", "a6", "a17", "a2"], weight=True,
 title=("27-SECOND CLIP 2 OF 6 — THE DEAD CITY", "ĐOẠN 2 / 6 — 27 GIÂY — THÀNH PHỐ CHẾT"),
 body=("""STARTING STATE
THE SCOUT of @a1.png has reached the city and slows down among its towers. Rifle in its right hand, blade with the red edge in its left.

SHOT 1 (0.0–4.0s)
Wide tracking shot among the towers of the city, in the style of @a16.png. THE SCOUT flies upright and slowly on its thrusters between dark steel towers and bridges wrapped in pale organic webs. The webs span the gaps between towers and are far bigger than the mech; large egg-like pods hang in them. Nothing moves except the mech and the drifting mist. The camera travels beside it, then lets it pass.

SHOT 2 (4.0–6.0s)
HARD CUT. Inside the cockpit, from the pilot's seat, the view of @a18.png. Through the canopy window, thick web strands and one huge pale pod slide past very close. The console screens glow quietly.

SHOT 3 (6.0–17.0s)
HARD CUT. Close shot of THE PILOT of @a6.png from the front, seated as in @a19.png. A radio call comes in: a small light on the console blinks and the speaker crackles. It is THE COMMANDER calling him, his voice already breaking up.
THE COMMANDER, over the radio, through heavy hiss: "Scout, this is Command. Your signal is breaking up, we're losing—"
The voice dissolves into hiss and crackle. A few more broken syllables come through, not words, nothing that can be understood. Then only static. The exchange is never finished.
THE PILOT, at once: "Command? Command, do you copy?"
Static. He waits a second, touches the side of his helmet and tries again, sharper: "Command, respond."
Static. He waits again. Then, louder: "Command!"
No answer. The static thins out and dies. He goes completely still.

SHOT 4 (17.0–19.0s)
HARD CUT. From the pilot's seat again, the view of @a18.png. A soft repeating ping begins. The centre screen of the console lights up: one blinking marker with the digits 07 beside it, and a small lamp on the console blinks in time with the ping. The pilot's helmet drops toward the screen; then his hands push both control sticks hard.

SHOT 5 (19.0–23.5s)
HARD CUT. Exterior, wide. THE SCOUT banks hard and drops between the towers toward a great open plaza, the place of @a17.png, with the tall winged STATUE at its centre. It brakes on its thrusters in a burst of blue-white fire and lands heavily on the wet stone: the paving cracks, water sprays, it skids a few meters and stops.

SHOT 6 (23.5–27.0s)
HARD CUT. Low wide shot from behind THE SCOUT as it straightens up and takes one heavy step. The camera moves past its leg and finds what it has seen: in a far corner of the plaza, under hanging webs, slumped against the wall of the arcade, lies THE WRECK OF UNIT 07, exactly like @a2.png, its chest armor torn open into a dark hole. Slow push in toward the dark hole in its chest. THE SCOUT stops dead.

END STATE
THE SCOUT stands frozen on the plaza, facing the wreck of UNIT 07 in the corner. Nobody speaks.

%WEIGHT%

SOUND
No BGM. Soft thrusters and wind through the webs; quiet cockpit hum; the radio crackling to life; the commander's voice breaking up in heavy hiss, then broken syllables, then static; the pilot's three calls, each answered only by static; the static dying away; a soft repeating ping; thruster roar in the turn; one enormous ground impact, the loudest sound of the clip; water and grit falling; heavy slow footsteps; then near silence.""",
"""TRẠNG THÁI ĐẦU
THE SCOUT của @a1.png đã tới thành phố và giảm tốc giữa các tháp. Súng ở tay phải, đao lưỡi đỏ ở tay trái.

CẢNH 1 (0,0–4,0 giây)
Cảnh rộng, máy đi theo, giữa các tháp của thành phố, theo phong cách của @a16.png. THE SCOUT bay thẳng đứng, chậm, bằng động cơ đẩy giữa các tháp và cầu thép tối màu bị quấn trong lưới tơ hữu cơ nhạt. Lưới tơ giăng qua khoảng trống giữa các tháp và to hơn mecha rất nhiều; những bọc lớn hình trứng treo trong lưới. Không có gì chuyển động ngoài mecha và sương trôi. Máy quay đi cạnh nó, rồi để nó vượt qua.

CẢNH 2 (4,0–6,0 giây)
CẮT THẲNG. Trong buồng lái, nhìn từ ghế phi công, góc của @a18.png. Qua cửa kính, những sợi tơ dày và một bọc trứng nhạt màu khổng lồ lướt qua rất gần. Các màn hình trên bàn điều khiển sáng lặng lẽ.

CẢNH 3 (6,0–17,0 giây)
CẮT THẲNG. Cận PHI CÔNG của @a6.png từ phía trước, ngồi như trong @a19.png. Có cuộc gọi bộ đàm tới: một đèn nhỏ trên bàn điều khiển nhấp nháy và loa lạo xạo. Đó là CHỈ HUY chủ động gọi anh, giọng ông đã đứt quãng sẵn.
CHỈ HUY, qua bộ đàm, lẫn trong tiếng rè nặng: "Scout, this is Command. Your signal is breaking up, we're losing—" (Trinh sát, đây là Tổng bộ. Tín hiệu của cậu đang đứt quãng, chúng tôi đang mất—)
Giọng nói tan vào tiếng rè và lạo xạo. Thêm vài âm tiết vỡ vụn lọt qua, không thành tiếng, không nghe ra được gì. Rồi chỉ còn nhiễu. Cuộc trao đổi không bao giờ kịp hoàn thành.
PHI CÔNG, ngay lập tức: "Command? Command, do you copy?" (Tổng bộ? Tổng bộ, nghe rõ không?)
Tiếng rè. Anh chờ một giây, chạm tay vào bên mũ và thử lại, gắt hơn: "Command, respond." (Tổng bộ, trả lời đi.)
Tiếng rè. Anh lại chờ. Rồi, to hơn: "Command!" (Tổng bộ!)
Không có trả lời. Tiếng rè mỏng dần rồi tắt. Anh ngồi bất động.

CẢNH 4 (17,0–19,0 giây)
CẮT THẲNG. Lại từ ghế phi công, góc của @a18.png. Một tiếng ping nhẹ lặp đi lặp lại vang lên. Màn hình giữa của bàn điều khiển sáng lên: một dấu hiệu nhấp nháy, bên cạnh là con số 07, và một đèn nhỏ trên bàn điều khiển nhấp nháy theo nhịp ping. Mũ phi công cúi về phía màn hình; rồi hai tay anh đẩy mạnh cả hai cần điều khiển.

CẢNH 5 (19,0–23,5 giây)
CẮT THẲNG. Bên ngoài, cảnh rộng. THE SCOUT nghiêng gắt và hạ xuống giữa các tháp về phía một quảng trường lớn trống trải, nơi chốn của @a17.png, giữa quảng trường là BỨC TƯỢNG có cánh. Nó hãm bằng động cơ đẩy trong một luồng lửa trắng xanh rồi đáp nặng xuống nền đá ướt: nền nứt, nước bắn tung, nó trượt vài mét rồi dừng.

CẢNH 6 (23,5–27,0 giây)
CẮT THẲNG. Cảnh rộng, thấp, từ sau lưng THE SCOUT khi nó đứng thẳng dậy và bước một bước nặng. Máy quay lướt qua chân nó và thấy thứ nó vừa thấy: ở một góc xa của quảng trường, dưới lưới tơ rủ xuống, ngồi sụp tựa vào tường dãy vòm, là XÁC MECHA 07, đúng như @a2.png, giáp ngực bị xé toạc thành một lỗ tối. Máy đẩy chậm vào lỗ tối trên ngực nó. THE SCOUT khựng lại.

TRẠNG THÁI CUỐI
THE SCOUT đứng sững trên quảng trường, đối mặt xác mecha 07 ở góc. Không ai nói.

%WEIGHT%

ÂM THANH
Không nhạc nền. Động cơ đẩy khẽ và gió luồn qua lưới tơ; tiếng ù khẽ của buồng lái; bộ đàm lạo xạo bật lên; giọng chỉ huy đứt quãng trong tiếng rè nặng, rồi những âm tiết vỡ vụn, rồi nhiễu; ba lần phi công gọi, mỗi lần chỉ có tiếng rè đáp lại; tiếng rè tắt dần; tiếng ping nhẹ lặp lại; động cơ gầm khi đổi hướng; một cú chạm đất cực nặng, âm thanh to nhất của đoạn; nước và sạn rơi; bước chân nặng, chậm; rồi gần như im lặng.""")))

C.append(dict(n=3, dur=28, imgs=["e2", "a1", "a4", "a2", "a17", "a18", "a19", "a6", "a7"], weight=True,
 title=("28-SECOND CLIP 3 OF 6 — THE STRANGER", "ĐOẠN 3 / 6 — 28 GIÂY — KẺ LẠ"),
 body=("""STARTING STATE
On the great plaza, the place of @a17.png. THE SCOUT of @a1.png stands frozen, facing THE WRECK OF UNIT 07 of @a2.png, which lies slumped in a corner of the plaza with its chest torn open, exactly as the previous clip left them in @e2.png. Rifle in THE SCOUT's right hand, blade in its left.

SHOT 1 (0.0–3.5s)
Close shot of THE PILOT of @a6.png from the front, seated as in @a19.png. He does not move and does not speak. He is in shock: his whole body rigid, his hands locked on the control sticks. The image softens at the edges and the sound drops away.

SHOT 2 (3.5–6.0s) — MEMORY
HARD CUT. One single memory, seen through his own eyes: warm soft sunlight in a hangar, shallow focus, slightly overexposed. LYRA, exactly like @a7.png, a few steps ahead, turns back toward the camera and laughs.

SHOT 3 (6.0–8.0s)
HARD CUT, on a sharp alarm tone. The memory is gone. From the pilot's seat, the view of @a18.png, sharp and cold: the right-hand screen of the console flashes amber with a moving marker, and an amber lamp on the right of the console blinks fast. The pilot's hands clamp on the control sticks at once.

SHOT 4 (8.0–10.5s)
HARD CUT. Close on THE PILOT from the front. His helmet snaps to his right. The shock is gone: he is instantly focused. He leans slightly forward, shoulders tight, grip hard on the sticks, and his helmet turns slowly from side to side: wary, on guard, uneasy.

SHOT 5 (10.5–15.0s)
HARD CUT. Exterior, wide, a new angle across the plaza. THE SCOUT pivots away from the wreck, grinding on the wet stone, and brings its rifle up to the ready. On the far side of the plaza, out of the darkness under the arcade, STRANGER A of @a4.png walks into the open. It limps, dragging one leg, the mass of organic growth swinging from its right arm. It comes straight toward THE SCOUT.

SHOT 6 (15.0–19.0s)
HARD CUT. Over THE SCOUT's shoulder, STRANGER A small in the distance and coming closer. The pilot's voice booms from the mech's external speaker and echoes around the plaza.
THE PILOT, firm: "Defense unit. Identify yourself."
No answer. Cut closer on STRANGER A: its sensor is dead, cords pulse slowly under its armor. It does not slow down.

SHOT 7 (19.0–23.0s)
HARD CUT. Low angle on THE SCOUT from the front as it raises the rifle fully and aims.
THE PILOT, louder: "Stop. One more step and I fire."
STRANGER A keeps coming, the same uneven dragging steps.

SHOT 8 (23.0–28.0s)
HARD CUT. Side view, both machines in the frame. THE SCOUT lowers its aim to the ground and fires ONE shot into the paving just in front of STRANGER A's feet: a crater bursts open, stone and water fly. STRANGER A walks through the smoke without flinching.
THE PILOT, shouting: "I said stop!"
It does not stop.

END STATE
STRANGER A is still limping toward THE SCOUT, now about twenty meters away. THE SCOUT has its rifle aimed at it. It has fired exactly one shot, into the ground.

%WEIGHT%

SOUND
No BGM. Near silence and the faint cockpit hum; the hum fades almost to nothing; a faint, distant, echoing laugh; a sharp repeating alarm tone that cuts it off; the grinding pivot; wind through the webs; the pilot's amplified voice echoing in the plaza; uneven dragging footsteps that never stop; ONE heavy rifle shot and the crater blast; then the footsteps again.""",
"""TRẠNG THÁI ĐẦU
Trên quảng trường lớn, nơi chốn của @a17.png. THE SCOUT của @a1.png đứng sững, đối mặt XÁC MECHA 07 của @a2.png, nằm sụp ở một góc quảng trường, ngực bị xé toạc, đúng như đoạn trước để lại trong @e2.png. Súng ở tay phải THE SCOUT, đao ở tay trái.

CẢNH 1 (0,0–3,5 giây)
Cận PHI CÔNG của @a6.png từ phía trước, ngồi như trong @a19.png. Anh không cử động và không nói gì. Anh đang sốc: cả người cứng đờ, hai tay khóa chặt trên cần điều khiển. Hình mềm đi ở rìa và âm thanh lặng dần.

CẢNH 2 (3,5–6,0 giây) — KÝ ỨC
CẮT THẲNG. Một ký ức duy nhất, nhìn qua chính mắt anh: nắng ấm dịu trong nhà chứa, nét nông, hơi dư sáng. LYRA, đúng như @a7.png, đi trước vài bước, quay lại phía máy quay và cười.

CẢNH 3 (6,0–8,0 giây)
CẮT THẲNG, đúng lúc một tiếng báo động gắt vang lên. Ký ức biến mất. Từ ghế phi công, góc của @a18.png, sắc và lạnh: màn hình bên phải của bàn điều khiển nháy màu hổ phách với một dấu hiệu đang di chuyển, và một đèn hổ phách bên phải bàn điều khiển nhấp nháy nhanh. Hai tay phi công lập tức siết chặt cần điều khiển.

CẢNH 4 (8,0–10,5 giây)
CẮT THẲNG. Cận PHI CÔNG từ phía trước. Mũ anh quay phắt sang phải. Cơn sốc biến mất: anh tập trung lại ngay lập tức. Anh hơi chồm tới, vai căng, tay siết cứng cần điều khiển, và chiếc mũ quay chậm từ bên này sang bên kia: cảnh giác, đề phòng, bất an.

CẢNH 5 (10,5–15,0 giây)
CẮT THẲNG. Bên ngoài, cảnh rộng, một góc mới nhìn ngang quảng trường. THE SCOUT xoay khỏi cái xác, nghiến trên nền đá ướt, và nâng súng lên thế sẵn sàng. Ở phía bên kia quảng trường, từ bóng tối dưới dãy vòm, KẺ LẠ A của @a4.png bước ra chỗ trống. Nó đi cà nhắc, kéo lê một chân, khối mô hữu cơ đung đưa ở tay phải. Nó đi thẳng về phía THE SCOUT.

CẢNH 6 (15,0–19,0 giây)
CẮT THẲNG. Qua vai THE SCOUT, KẺ LẠ A nhỏ ở xa và đang tới gần. Giọng phi công vang ra từ loa ngoài của mecha và dội quanh quảng trường.
PHI CÔNG, dứt khoát: "Defense unit. Identify yourself." (Đơn vị phòng vệ. Xưng danh đi.)
Không trả lời. Cắt gần hơn vào KẺ LẠ A: cảm biến của nó đã tắt, những sợi dây đập chậm dưới lớp giáp. Nó không chậm lại.

CẢNH 7 (19,0–23,0 giây)
CẮT THẲNG. Góc thấp nhìn THE SCOUT từ phía trước khi nó nâng hẳn súng lên và ngắm.
PHI CÔNG, to hơn: "Stop. One more step and I fire." (Dừng lại. Bước thêm một bước là tôi bắn.)
KẺ LẠ A vẫn tới, vẫn những bước kéo lê không đều.

CẢNH 8 (23,0–28,0 giây)
CẮT THẲNG. Nhìn ngang, cả hai máy trong khung. THE SCOUT hạ nòng xuống đất và bắn MỘT phát vào nền đá ngay trước chân KẺ LẠ A: một hố nổ tung, đá và nước văng lên. KẺ LẠ A bước xuyên qua khói mà không hề chùn.
PHI CÔNG, quát: "I said stop!" (Tôi bảo dừng lại!)
Nó không dừng.

TRẠNG THÁI CUỐI
KẺ LẠ A vẫn cà nhắc tiến về THE SCOUT, giờ còn khoảng hai mươi mét. THE SCOUT đang chĩa súng vào nó. Nó đã bắn đúng một phát, xuống đất.

%WEIGHT%

ÂM THANH
Không nhạc nền. Gần như im lặng và tiếng ù khẽ của buồng lái; tiếng ù nhỏ dần gần như mất; một tiếng cười xa xăm, vọng lại, khẽ; tiếng báo động gắt lặp lại cắt ngang; tiếng nghiến khi xoay; gió qua lưới tơ; giọng phi công qua loa dội trong quảng trường; bước chân kéo lê không đều không bao giờ dừng; MỘT phát súng nặng và tiếng nổ hố; rồi lại tiếng bước chân.""")))

C.append(dict(n=4, dur=18, imgs=["e3", "a1", "a4", "a5", "a17", "a18"], weight=True,
 title=("18-SECOND CLIP 4 OF 6 — THE AMBUSH", "ĐOẠN 4 / 6 — 18 GIÂY — PHỤC KÍCH"),
 body=("""STARTING STATE
On the great plaza, the place of @a17.png. THE SCOUT of @a1.png stands with its rifle aimed at STRANGER A of @a4.png, which limps toward it, about twenty meters away. THE SCOUT is undamaged.

SHOT 1 (0.0–1.5s) — THE HIT
The clip opens on exactly the picture of @e3.png and continues from it: THE SCOUT with its rifle aimed, STRANGER A limping toward it through the thinning smoke of the warning shot. Half a second later a heavy round slams into THE SCOUT's LEFT shoulder from off-screen left.

SHOT 2 (1.5–2.5s)
HARD CUT. Extreme close-up of the left shoulder. 0.4 seconds of slow motion: the round HITS, a small orange fireball bursts against the armor, the plates buckle and tear, fragments and sparks spray out. Snap back to full speed: THE SCOUT is knocked a full step sideways, its foot gouging the wet stone, the torn edge of the armor glowing orange-hot.

SHOT 3 (2.5–3.5s)
HARD CUT. Inside the cockpit, from the pilot's seat, the view of @a18.png. The whole frame is thrown sideways, fire flashes across the left of the canopy window, the left screen turns red and flashes, red lamps blink across the console. The pilot's hands wrench both control sticks.

SHOT 4 (3.5–5.0s)
WHIP-PAN across the plaza to the attacker. Under the arcade on the left, half hidden in mist, STRANGER B of @a5.png is already firing again: three muzzle flashes, the recoil jerking its overgrown body. Whip back with the rounds: THE SCOUT is twisting away when the second round bursts on a wing binder in a small explosion and tears off one feather plate, which spins away.

SHOT 5 (5.0–6.5s)
Handheld, close behind THE SCOUT's shoulder. Still staggering, it swings its rifle toward the arcade and fires twice on the move. The first shot blows a chunk out of the pillar beside STRANGER B. The second punches into STRANGER B's chest. STRANGER B rocks back one step and keeps firing as if nothing had happened.

SHOT 6 (6.5–8.0s)
HARD CUT, low angle. STRANGER A has not stopped: it is now right beside THE SCOUT and its one good hand shoots out for the rifle arm. THE SCOUT's thrusters ignite blue-white and it launches itself sideways. The hand scrapes across its forearm armor in a spray of sparks and closes on nothing.

SHOT 7 (8.0–10.0s)
Low tracking shot racing beside THE SCOUT as it dashes across the plaza. Rounds blow up the paving around it in bursts of stone and water. A third round HITS its right thigh in a small explosion: the armor cracks, the leg buckles, THE SCOUT drops onto one knee at full speed and slides, carving a trench in the stone and throwing up a sheet of water.

SHOT 8 (10.0–11.5s)
It does not stop. While still sliding it fires its thrusters again, shoves itself up off the knee and drives on, rounds cracking past its head.

SHOT 9 (11.5–13.0s)
HARD CUT. STRANGER B steps out from under the arcade into the open, firing as it walks, each shot jerking its body, its rifle following THE SCOUT across the plaza.

SHOT 10 (13.0–14.5s)
HARD CUT, the camera diving with it. THE SCOUT throws itself behind the stepped pedestal of the winged STATUE and slams shoulder-first into the stone. Rounds smash into the statue above it: one stone wing shatters and heavy blocks come down.

SHOT 11 (14.5–16.5s)
Close handheld. THE SCOUT throws up its rifle arm and knocks a falling block aside, leans out past the corner and fires one shot back, then jerks back in as rounds chew the corner of the pedestal to dust.

SHOT 12 (16.5–18.0s)
WHIP-PAN to the other side of the pedestal. Dragging steps, getting faster. STRANGER A comes round the corner at a lurching run, its one good hand reaching, the mass of growth on its other arm swinging. THE SCOUT's head snaps toward it. Cut at exactly 18.0 seconds, in mid-motion.

END STATE
THE SCOUT is in cover behind the statue, rifle in its right hand, blade in its left. STRANGER A is rushing at it round the pedestal. STRANGER B is advancing across the plaza, still firing.

DAMAGE CONTINUITY
From 1.5s on THE SCOUT's left shoulder armor is torn open and scorched. From shot 4 on, one feather plate of a wing binder is missing. From shot 7 on, its right thigh armor is cracked and scorched. This damage stays for the rest of the film.

%COMBAT%

%WEIGHT%

SOUND
No BGM. No dialogue. Dragging footsteps; one sudden shattering impact and a short sharp explosion; metal tearing; a harsh blaring alarm in the cockpit; heavy steady gunfire echoing in the plaza; THE SCOUT's two answering shots; thrusters; a second and a third short explosion on armor; stone bursting; the long grinding slide on one knee; the slam into the pedestal; stone blocks crashing down; one more shot; then fast dragging footsteps closing in.""",
"""TRẠNG THÁI ĐẦU
Trên quảng trường lớn, nơi chốn của @a17.png. THE SCOUT của @a1.png đứng chĩa súng vào KẺ LẠ A của @a4.png, đang cà nhắc tiến tới, cách khoảng hai mươi mét. THE SCOUT chưa bị hư hại gì.

CẢNH 1 (0,0–1,5 giây) — TRÚNG ĐẠN
Đoạn mở đầu bằng đúng hình của @e3.png và tiếp nối từ đó: THE SCOUT đang chĩa súng, KẺ LẠ A cà nhắc tiến tới qua làn khói đang tan của phát bắn cảnh cáo. Nửa giây sau, một viên đạn nặng găm thẳng vào vai TRÁI của THE SCOUT từ ngoài khung bên trái.

CẢNH 2 (1,5–2,5 giây)
CẮT THẲNG. Cực cận vai trái. 0,4 giây quay chậm: viên đạn TRÚNG, một quả cầu lửa cam nhỏ bung ra trên giáp, các tấm giáp oằn và rách, mảnh vỡ và tia lửa văng ra. Bật lại tốc độ thật: THE SCOUT bị hất nguyên một bước sang ngang, chân cày lên nền đá ướt, mép giáp rách đỏ rực.

CẢNH 3 (2,5–3,5 giây)
CẮT THẲNG. Trong buồng lái, nhìn từ ghế phi công, góc của @a18.png. Cả khung hình bị hất sang ngang, lửa chớp qua bên trái cửa kính, màn hình trái chuyển đỏ và nháy liên hồi, đèn đỏ nhấp nháy khắp bàn điều khiển. Hai tay phi công giật mạnh cả hai cần điều khiển.

CẢNH 4 (3,5–5,0 giây)
WHIP-PAN ngang quảng trường tới kẻ tấn công. Dưới dãy vòm bên trái, khuất nửa trong sương, KẺ LẠ B của @a5.png đã bắn tiếp: ba chớp nòng, độ giật làm giật thân hình mọc phủ của nó. Whip ngược lại theo đường đạn: THE SCOUT đang vặn người né thì viên thứ hai nổ trên cụm cánh thành một vụ nổ nhỏ và xé bay một tấm lông vũ, tấm này xoay tít văng đi.

CẢNH 5 (5,0–6,5 giây)
Máy cầm tay, sát sau vai THE SCOUT. Còn đang loạng choạng, nó vung súng về phía dãy vòm và bắn hai phát trong lúc di chuyển. Phát đầu thổi bay một mảng cột cạnh KẺ LẠ B. Phát thứ hai găm vào ngực KẺ LẠ B. KẺ LẠ B bật lùi một bước rồi bắn tiếp như không có chuyện gì.

CẢNH 6 (6,5–8,0 giây)
CẮT THẲNG, góc thấp. KẺ LẠ A vẫn không dừng: nó đã ở ngay cạnh THE SCOUT và bàn tay còn lành chộp tới cánh tay cầm súng. Động cơ đẩy của THE SCOUT bật lửa trắng xanh và nó phóng mình sang ngang. Bàn tay kia cào qua giáp cẳng tay nó tóe lửa rồi chụp vào khoảng không.

CẢNH 7 (8,0–10,0 giây)
Máy thấp, chạy theo sát THE SCOUT khi nó lướt ngang quảng trường. Đạn làm nền đá quanh nó nổ tung thành những cụm đá và nước. Viên thứ ba TRÚNG đùi phải, nổ thành vụ nổ nhỏ: giáp nứt, chân khuỵu, THE SCOUT sụp xuống một gối giữa lúc đang lao hết tốc và trượt đi, cày một rãnh trên đá, hất lên cả một màn nước.

CẢNH 8 (10,0–11,5 giây)
Nó không dừng. Còn đang trượt, nó bật động cơ đẩy lần nữa, chống gối bật dậy và lao tiếp, đạn rít sát qua đầu.

CẢNH 9 (11,5–13,0 giây)
CẮT THẲNG. KẺ LẠ B bước ra khỏi dãy vòm, ra chỗ trống, vừa đi vừa bắn, mỗi phát làm giật cả thân, nòng súng bám theo THE SCOUT ngang quảng trường.

CẢNH 10 (13,0–14,5 giây)
CẮT THẲNG, máy quay nhào theo. THE SCOUT quăng mình ra sau bệ nhiều bậc của BỨC TƯỢNG có cánh và đập vai vào đá. Đạn nện vào bức tượng phía trên nó: một cánh đá vỡ nát và những khối đá nặng rơi xuống.

CẢNH 11 (14,5–16,5 giây)
Cận, máy cầm tay. THE SCOUT vung tay cầm súng gạt văng một khối đá đang rơi, nhoài ra khỏi góc bệ bắn trả một phát, rồi giật người vào lại khi đạn nghiền góc bệ thành bụi.

CẢNH 12 (16,5–18,0 giây)
WHIP-PAN sang phía bên kia bệ tượng. Tiếng bước kéo lê, nhanh dần. KẺ LẠ A vòng qua góc bệ trong một cú chạy loạng choạng, bàn tay còn lành vươn tới, khối mô trên tay kia đung đưa. Đầu THE SCOUT quay phắt về phía nó. Cắt đúng 18,0 giây, giữa lúc đang chuyển động.

TRẠNG THÁI CUỐI
THE SCOUT nấp sau bức tượng, súng ở tay phải, đao ở tay trái. KẺ LẠ A đang lao tới nó quanh bệ tượng. KẺ LẠ B đang tiến ngang quảng trường, vẫn bắn.

HƯ HẠI PHẢI GIỮ
Từ 1,5 giây trở đi giáp vai trái của THE SCOUT bị rách toạc và cháy sém. Từ cảnh 4 trở đi, cụm cánh mất một tấm lông vũ. Từ cảnh 7 trở đi, giáp đùi phải nứt và cháy sém. Hư hại này giữ nguyên tới hết phim.

%COMBAT%

%WEIGHT%

ÂM THANH
Không nhạc nền. Không lời thoại. Bước chân kéo lê; một cú va chạm vỡ nát đột ngột và một tiếng nổ ngắn, gắt; kim loại rách; còi báo động rít trong buồng lái; tiếng súng nặng, đều, dội trong quảng trường; hai phát bắn trả của THE SCOUT; động cơ đẩy; tiếng nổ ngắn thứ hai và thứ ba trên giáp; đá nổ tung; tiếng trượt dài nghiến trên một gối; cú đập vào bệ tượng; các khối đá đổ ầm xuống; thêm một phát súng; rồi tiếng bước kéo lê nhanh dần áp sát.""")))

C.append(dict(n=5, dur=19, imgs=["e4", "a1", "a4", "a5", "a17"], weight=True,
 title=("19-SECOND CLIP 5 OF 6 — THE FIGHT", "ĐOẠN 5 / 6 — 19 GIÂY — TRẬN ĐÁNH"),
 body=("""STARTING STATE
On the great plaza, the place of @a17.png. THE SCOUT of @a1.png is behind the pedestal of the tall winged STATUE, rifle in its right hand, blade with the red edge in its left. Its left shoulder armor is torn open and scorched, one feather plate of a wing binder is missing, its right thigh armor is cracked. STRANGER A of @a4.png is rushing at it round the pedestal. STRANGER B of @a5.png is advancing across the plaza, firing.

SHOT 1 (0.0–1.5s) — THE GRAB
The clip opens on exactly the picture of @e4.png and continues from it with no pause: STRANGER A finishes its lurching rush. THE SCOUT swings the rifle toward it, too late. STRANGER A's one good hand clamps onto the rifle arm and the mass of growth on its other arm wraps around the weapon.

SHOT 2 (1.5–3.0s)
Tight handheld, circling. The two machines wrench against each other, feet gouging the wet stone. THE SCOUT fires; the barrel is forced aside and the shot blows a crater in the paving. It rams its damaged shoulder into STRANGER A's chest. STRANGER A does not let go: it tears the rifle out of THE SCOUT's hand, and the weapon clatters away across the plaza.

SHOT 3 (3.0–4.5s) — THE CUT
HARD CUT. Close low angle, the camera swinging with the blow. In the same movement THE SCOUT brings the cleaver in its LEFT hand up and across. The red edge shears through STRANGER A's gripping arm at the elbow in a burst of sparks, torn cable and severed cords. THE SCOUT plants a foot in its chest and kicks it away; STRANGER A crashes onto its back and slides.

SHOT 4 (4.5–6.0s) — THE CHARGE
No pause. Rounds from STRANGER B smash into the pedestal beside THE SCOUT's head. THE SCOUT breaks from cover, thrusters burning, and charges straight across the plaza at STRANGER B. Extreme-low tracking camera racing backward in front of it.

SHOT 5 (6.0–7.5s)
A round bursts on its forearm armor; it does not slow. 0.4 seconds of slow motion, extreme close-up: the next round passes centimeters from its amber visor. Snap back to full speed: it is on STRANGER B.

SHOT 6 (7.5–9.0s)
Tight handheld. STRANGER B swings its rifle like a club. THE SCOUT ducks inside the swing; one upward stroke takes off the rifle arm. STRANGER B slams its whole body into THE SCOUT. THE SCOUT takes the blow, skids half a step, and its back stroke cuts across STRANGER B's chest. STRANGER B folds and drops.

SHOT 7 (9.0–10.5s) — THE THRUST
HARD CUT, medium shot from the side. Behind THE SCOUT, STRANGER A is already back on its feet and running at it, armless on one side, the mass of growth whipping. THE SCOUT spins on its heel and drives the cleaver straight out behind it. STRANGER A runs onto the blade: the red edge punches through its belly and out of its back. The impact shoves THE SCOUT back a step.

SHOT 8 (10.5–12.0s) — THE TENDRILS
Close-up along the blade. STRANGER A does not stop: it pushes itself further up the blade toward THE SCOUT. Pale organic tendrils burst out of the wound and wind along the blade and over THE SCOUT's left hand. THE SCOUT wrenches at the blade at once. It is stuck fast.

SHOT 9 (12.0–13.5s)
Tight handheld. THE SCOUT's right hand rips fistfuls of tendrils off its left arm and flings them away. New ones lash round that wrist too and pull it down. More cords push out of STRANGER A's chest and stretch toward THE SCOUT's chest.

SHOT 10 (13.5–15.0s)
Low wide, tracking. THE SCOUT fires its thrusters in full reverse and drags STRANGER A across the plaza with it, both machines' feet carving trenches in the stone, STRANGER A hauling against it. Macro insert: the tendrils reach the seams of THE SCOUT's chest armor and pry at the cockpit hatch; the edge of the plate lifts, sparks spit.

SHOT 11 (15.0–16.5s) — THE FLARE
THE SCOUT stamps both feet into the stone and twists the blade in the wound. The red edge flares to a blinding white light. The tendrils on the blade and on its arms flash to ash. Fire bursts through STRANGER A from inside: light pours out of its joints and its chest.

SHOT 12 (16.5–18.0s)
Burning, STRANGER A still thrashes and lunges one more step up the blade, the mass of growth clawing at THE SCOUT's face plate. THE SCOUT kicks it in the chest and rips the blade out sideways through its flank.

SHOT 13 (18.0–19.0s)
STRANGER A drops to its knees and crashes face-down on the stone, burning. THE SCOUT staggers back one step, the light of its blade fading to red. Cut at exactly 19.0 seconds.

END STATE
Both strangers lie destroyed on the plaza, one cut down, one burning. THE SCOUT stands alone, blade in its left hand. Its rifle is gone.

DAMAGE CONTINUITY
THE SCOUT keeps its torn left shoulder, the missing wing plate and the cracked right thigh. From 3.0s on it has no rifle. STRANGER A has lost its good arm from 4.0s on. Destroyed machines stay where they fall.

%COMBAT%

%WEIGHT%

SOUND
No BGM. No dialogue. Grinding metal in the grapple; one wild rifle shot and a crater blast; the rifle skidding away; one shearing cut; a heavy kick and a body sliding; gunfire and breaking stone; thrusters in the charge; a short explosion on armor; two heavy strokes and a body falling; the heavy crunch of the thrust; a wet tearing and rustling as the tendrils move and are ripped away; thrusters straining in reverse and stone grinding; metal prying; then a rising electric howl and a roar of fire, the loudest sound of the clip; a last kick; a heavy body crashing down; crackling flames.""",
"""TRẠNG THÁI ĐẦU
Trên quảng trường lớn, nơi chốn của @a17.png. THE SCOUT của @a1.png ở sau bệ BỨC TƯỢNG có cánh, súng ở tay phải, đao lưỡi đỏ ở tay trái. Giáp vai trái rách toạc và cháy sém, cụm cánh mất một tấm lông vũ, giáp đùi phải nứt. KẺ LẠ A của @a4.png đang lao tới nó quanh bệ tượng. KẺ LẠ B của @a5.png đang tiến ngang quảng trường, vừa đi vừa bắn.

CẢNH 1 (0,0–1,5 giây) — CHỘP SÚNG
Đoạn mở đầu bằng đúng hình của @e4.png và tiếp nối ngay, không ngừng: KẺ LẠ A hoàn tất cú xông loạng choạng. THE SCOUT vung súng về phía nó, quá muộn. Bàn tay còn lành của KẺ LẠ A kẹp chặt cánh tay cầm súng, còn khối mô trên tay kia quấn lấy khẩu súng.

CẢNH 2 (1,5–3,0 giây)
Cận, máy cầm tay, xoay vòng. Hai cỗ máy giằng nhau, chân cày lên nền đá ướt. THE SCOUT bóp cò; nòng súng bị ép lệch và phát đạn thổi một hố trên nền đá. Nó húc cái vai hỏng vào ngực KẺ LẠ A. KẺ LẠ A không buông: nó giật khẩu súng khỏi tay THE SCOUT, và khẩu súng văng lóc cóc qua quảng trường.

CẢNH 3 (3,0–4,5 giây) — NHÁT CHẶT
CẮT THẲNG. Cận, góc thấp, máy quay vung theo nhát đao. Ngay trong cùng động tác, THE SCOUT đưa thanh đao ở tay TRÁI lên và chém ngang. Lưỡi đỏ cắt đứt cánh tay đang kẹp của KẺ LẠ A ở khuỷu, tia lửa, cáp rách và dây hữu cơ đứt tung ra. THE SCOUT đặt chân lên ngực nó và đạp văng đi; KẺ LẠ A ngã ngửa và trượt dài.

CẢNH 4 (4,5–6,0 giây) — XÔNG TỚI
Không ngừng. Đạn của KẺ LẠ B nện vào bệ tượng ngay cạnh đầu THE SCOUT. THE SCOUT lao khỏi chỗ nấp, động cơ đẩy rực lửa, xông thẳng qua quảng trường về phía KẺ LẠ B. Máy cực thấp chạy lùi ngay trước mặt nó.

CẢNH 5 (6,0–7,5 giây)
Một viên nổ trên giáp cẳng tay nó; nó không chậm lại. 0,4 giây quay chậm, cực cận: viên kế tiếp lướt qua cách kính mắt hổ phách vài phân. Bật lại tốc độ thật: nó đã áp sát KẺ LẠ B.

CẢNH 6 (7,5–9,0 giây)
Cận, máy cầm tay. KẺ LẠ B vung khẩu súng như một cây chùy. THE SCOUT cúi lọt vào trong tầm vung; một nhát hất lên chặt đứt tay cầm súng. KẺ LẠ B húc cả thân vào THE SCOUT. THE SCOUT chịu cú húc, trượt lùi nửa bước, và nhát ngược của nó chém ngang ngực KẺ LẠ B. KẺ LẠ B gập người và đổ xuống.

CẢNH 7 (9,0–10,5 giây) — CÚ ĐÂM
CẮT THẲNG, trung cảnh nhìn ngang. Sau lưng THE SCOUT, KẺ LẠ A đã gượng dậy và đang chạy tới, cụt một bên tay, khối mô quật qua quật lại. THE SCOUT xoay trên gót và đâm thẳng thanh đao ra phía sau. KẺ LẠ A đâm sầm vào lưỡi đao: lưỡi đỏ xuyên qua bụng nó và trồi ra sau lưng. Cú va đẩy THE SCOUT lùi một bước.

CẢNH 8 (10,5–12,0 giây) — TƠ BÒ
Cận dọc theo lưỡi đao. KẺ LẠ A không dừng: nó tự đẩy mình trượt sâu thêm trên lưỡi đao về phía THE SCOUT. Những sợi tơ hữu cơ nhạt màu bật ra từ vết thương, quấn dọc lưỡi đao và trùm lên bàn tay trái của THE SCOUT. THE SCOUT giật đao ra ngay lập tức. Đao kẹt cứng.

CẢNH 9 (12,0–13,5 giây)
Cận, máy cầm tay. Tay phải của THE SCOUT giật đứt từng nắm tơ khỏi cánh tay trái và quăng đi. Tơ mới quất lên quấn luôn cổ tay đó và kéo nó xuống. Thêm nhiều sợi dây trồi ra từ ngực KẺ LẠ A và vươn về phía ngực THE SCOUT.

CẢNH 10 (13,5–15,0 giây)
Rộng, thấp, máy bám theo. THE SCOUT bật động cơ đẩy lùi hết cỡ và kéo lê KẺ LẠ A theo ngang quảng trường, chân cả hai cỗ máy cày rãnh trên đá, KẺ LẠ A ghì ngược lại. Chèn cực cận: tơ chạm tới các khe giáp ngực của THE SCOUT và cạy cửa khoang lái; mép tấm giáp bị nhấc lên, tóe lửa.

CẢNH 11 (15,0–16,5 giây) — LÓE SÁNG
THE SCOUT dậm cả hai chân xuống đá và vặn lưỡi đao trong vết thương. Lưỡi đỏ lóe lên thành ánh sáng trắng chói lòa. Tơ trên lưỡi đao và trên hai tay nó cháy thành tro trong chớp mắt. Lửa bùng xuyên KẺ LẠ A từ bên trong: ánh sáng tuôn ra từ các khớp và ngực nó.

CẢNH 12 (16,5–18,0 giây)
Đang cháy, KẺ LẠ A vẫn quẫy và chồm thêm một bước dọc lưỡi đao, khối mô cào vào mặt nạ của THE SCOUT. THE SCOUT đạp vào ngực nó và giật lưỡi đao ra ngang qua sườn nó.

CẢNH 13 (18,0–19,0 giây)
KẺ LẠ A khuỵu gối và đổ sấp xuống nền đá, cháy rực. THE SCOUT loạng choạng lùi một bước, ánh sáng lưỡi đao dịu lại về màu đỏ. Cắt đúng 19,0 giây.

TRẠNG THÁI CUỐI
Cả hai kẻ lạ nằm bị hủy trên quảng trường, một bị chém gục, một đang cháy. THE SCOUT đứng một mình, đao ở tay trái. Khẩu súng đã mất.

HƯ HẠI PHẢI GIỮ
THE SCOUT giữ nguyên vai trái rách, tấm cánh bị mất và đùi phải nứt. Từ 3,0 giây trở đi nó không còn súng. KẺ LẠ A mất cánh tay lành từ 4,0 giây trở đi. Máy bị hủy nằm yên chỗ nó ngã.

%COMBAT%

%WEIGHT%

ÂM THANH
Không nhạc nền. Không lời thoại. Kim loại nghiến khi giằng co; một phát súng lạc và tiếng nổ hố; khẩu súng trượt đi; một nhát cắt ngọt; một cú đạp nặng và thân máy trượt dài; tiếng súng và đá vỡ; động cơ đẩy khi xông tới; một tiếng nổ ngắn trên giáp; hai nhát chém nặng và một thân máy đổ; tiếng đâm nặng nề; tiếng xé và sột soạt ướt khi tơ cử động và bị giật đứt; động cơ đẩy gằn lùi và đá nghiến; kim loại bị cạy; rồi một tiếng hú điện dâng lên và tiếng lửa gầm, âm thanh to nhất của đoạn; cú đạp cuối; một thân máy nặng đổ sập; lửa lách tách.""")))

C.append(dict(n=6, dur=20, imgs=["e5", "a1", "a2", "a17", "a18", "a19", "a6", "a8"], weight=False,
 title=("20-SECOND CLIP 6 OF 6 — THE COCKPIT", "ĐOẠN 6 / 6 — 20 GIÂY — KHOANG LÁI"),
 body=("""STARTING STATE
On the great plaza, the place of @a17.png. The fight is over. THE SCOUT of @a1.png stands alone, blade in its left hand, no rifle; its left shoulder armor is torn and scorched, one wing plate is missing, its right thigh armor is cracked. One wrecked machine burns behind it. In a corner of the plaza lies THE WRECK OF UNIT 07 of @a2.png.

SHOT 1 (0.0–4.0s)
The clip opens on exactly the picture of @e5.png: THE SCOUT standing over the burning machine. The camera slowly pulls back to a wide, still view of the plaza. Smoke drifts. The fire on the fallen machine is dying down. THE SCOUT stands motionless, then slowly lowers its blade.

SHOT 2 (4.0–9.0s)
HARD CUT. Slow tracking shot from behind THE SCOUT as it walks, heavily, toward the corner of the plaza and the wreck of UNIT 07 under the hanging webs. It stops in front of it and sinks down on one knee, bringing its head level with the torn chest.

SHOT 3 (9.0–12.0s)
HARD CUT. Close shot of THE PILOT of @a6.png from the front, seated as in @a19.png. He leans forward, very slowly, toward the canopy. He does not speak.

SHOT 4 (12.0–15.5s)
HARD CUT. From the pilot's seat, the view of @a18.png. Through the canopy window, very close, the torn chest armor of the wreck and the black hole in it. THE SCOUT's searchlight comes on and its pale beam creeps over the torn metal and into the hole, finding the edge of a pilot seat inside.

SHOT 5 (15.5–20.0s)
HARD CUT. Inside the cockpit of the wreck, lit only by the searchlight beam through the torn armor, dust floating in the light. LYRA INFECTED, exactly like @a8.png, SITS in the pilot seat. The organic growth has grown through her flight suit and into the seat and the walls around her. Her head is bowed. She does not move; only the cords around her pulse, slowly. Hold on her until the end of the clip.

END STATE
The light rests on her. Silence.

SOUND
No BGM. No dialogue. Crackling flames dying down; wind through the webs; heavy slow footsteps; the long groan of metal as the mech kneels; near silence in the cockpit, only the faint hum; the soft click of the searchlight; then a low, slow, wet pulsing, and nothing else.""",
"""TRẠNG THÁI ĐẦU
Trên quảng trường lớn, nơi chốn của @a17.png. Trận đánh đã xong. THE SCOUT của @a1.png đứng một mình, đao ở tay trái, không còn súng; giáp vai trái rách và cháy sém, mất một tấm cánh, giáp đùi phải nứt. Một cỗ máy bị hủy đang cháy sau lưng nó. Ở một góc quảng trường là XÁC MECHA 07 của @a2.png.

CẢNH 1 (0,0–4,0 giây)
Đoạn mở đầu bằng đúng hình của @e5.png: THE SCOUT đứng bên cỗ máy đang cháy. Máy quay lùi chậm ra thành cảnh rộng, đứng yên, nhìn quảng trường. Khói trôi. Lửa trên cỗ máy gục đang tàn dần. THE SCOUT đứng bất động, rồi từ từ hạ đao xuống.

CẢNH 2 (4,0–9,0 giây)
CẮT THẲNG. Máy đi chậm theo sau lưng THE SCOUT khi nó bước, nặng nề, về phía góc quảng trường và xác mecha 07 dưới lưới tơ rủ. Nó dừng trước cái xác và quỳ một gối xuống, đưa đầu ngang với phần ngực bị xé.

CẢNH 3 (9,0–12,0 giây)
CẮT THẲNG. Cận PHI CÔNG của @a6.png từ phía trước, ngồi như trong @a19.png. Anh chồm tới, rất chậm, về phía cửa kính. Anh không nói gì.

CẢNH 4 (12,0–15,5 giây)
CẮT THẲNG. Từ ghế phi công, góc của @a18.png. Qua cửa kính, rất gần, là lớp giáp ngực bị xé của cái xác và cái lỗ đen trong đó. Đèn rọi của THE SCOUT bật lên và luồng sáng nhạt bò qua lớp kim loại rách, vào trong lỗ, chạm tới mép một chiếc ghế lái bên trong.

CẢNH 5 (15,5–20,0 giây)
CẮT THẲNG. Bên trong khoang lái của cái xác, chỉ được soi bằng luồng đèn rọi xuyên qua lớp giáp rách, bụi lơ lửng trong ánh sáng. LYRA ĐÃ BỊ KÝ SINH, đúng như @a8.png, NGỒI trên ghế lái. Mô hữu cơ đã mọc xuyên qua bộ đồ bay của cô, vào ghế và các vách quanh cô. Đầu cô cúi xuống. Cô không cử động; chỉ có những sợi dây quanh cô đập, chậm rãi. Giữ hình trên cô cho tới hết đoạn.

TRẠNG THÁI CUỐI
Ánh đèn dừng trên cô. Im lặng.

ÂM THANH
Không nhạc nền. Không lời thoại. Lửa lách tách tàn dần; gió qua lưới tơ; bước chân nặng, chậm; tiếng kim loại rên dài khi mecha quỳ xuống; gần như im lặng trong buồng lái, chỉ còn tiếng ù khẽ; tiếng tách nhẹ của đèn rọi; rồi một nhịp đập ướt, trầm, chậm, và không gì khác.""")))

# ---------- ghép và kiểm ----------
def build(c, L):
    hd = ["ASSET BINDINGS", "GÁN ẢNH"][L]
    tot = ["TOTAL DURATION: EXACTLY %d.0 SECONDS. Hard cuts only. No reference video is used: build every shot from this text and the images.",
           "TỔNG THỜI LƯỢNG: ĐÚNG %d,0 GIÂY. Chỉ cắt thẳng. Không dùng video tham chiếu: dựng mọi cảnh từ chữ này và các ảnh."][L] % c["dur"]
    s = c["title"][L] + "\n\n" + hd + "\n\n" + "\n\n".join("@%s.png — %s" % (k, A[k][L]) for k in c["imgs"])
    rules = RULES[L].replace(["%07EN%", "%07VI%"][L], [" The digits 07 on the cockpit screen in shot 4 are the only text.", " Con số 07 trên màn hình buồng lái ở cảnh 4 là chữ duy nhất."][L] if c["n"] == 2 else "")
    blocks = rules.split("\n\n")
    if c["n"] >= 4: blocks = [b for b in blocks if not b.startswith(("VOICE LOCK", "KHÓA GIỌNG NÓI"))]
    if c["n"] in (4, 5): blocks = [b for b in blocks if not b.startswith(("BREATHING RULE", "LUẬT TIẾNG THỞ"))]
    s += "\n\n" + "\n\n".join(blocks) + "\n\n" + tot + "\n\n" + c["body"][L].replace("%WEIGHT%", WEIGHT[L]).replace("%COMBAT%", COMBAT[L]) + "\n"
    return s

for f in os.listdir(OUT):
    if re.match(r"p\d.*\.txt$", f): os.remove(os.path.join(OUT, f))
for f in os.listdir(VI):
    os.remove(os.path.join(VI, f))
doc = ["# Bộ gửi AZ8 — bản 2 (không video khung, lời thoại tiếng Anh, không phụ đề)", "",
       "MAGI-2, Reference to Video, 1080p. Mỗi đoạn: dán prompt tiếng Anh, nối ĐÚNG các ảnh ghi trong bảng (tên file = tên sau dấu @ trong prompt). Không nối video nào.",
       "Bản tiếng Việt trong `ban_tieng_viet_de_kiem\\` chỉ để đọc kiểm, KHÔNG gửi.", "",
       "Ảnh `e2.png`…`e5.png` CHƯA CÓ SẴN: `eN.png` là khung hình cuối của video đoạn N sau khi tạo xong. Lấy bằng: `python blender\\khung_cuoi.py <video đoạn N> N`. Đoạn 3 dùng `e2` để giữ quảng trường và xác 07; đoạn 4, 5, 6 mở đầu bằng `e3`, `e4`, `e5`. Đoạn 1 và 2 không cần.", "",
       "| Đoạn | Giây | Prompt gửi | Ảnh phải nối |", "|---|---|---|---|"]
tong = 0
for c in C:
    en, vi = build(c, 0), build(c, 1)
    for L, s in (("EN", en), ("VI", vi)):
        used = set(re.findall(r"@([ae]\d+)\.png", s))
        assert used == set(c["imgs"]), (c["n"], L, used ^ set(c["imgs"]))
        assert "%WEIGHT%" not in s and ("WEIGHT AND MOTION" in en) == c["weight"]
        key = r"SHOT \d+ \(([\d.]+)–([\d.]+)s\)" if L == "EN" else r"CẢNH \d+ \(([\d,]+)–([\d,]+) giây\)"
        t = 0.0
        for a, b in re.findall(key, s):
            a, b = float(a.replace(",", ".")), float(b.replace(",", "."))
            assert abs(a - t) < 1e-6, (c["n"], L, a, t); t = b
        assert abs(t - c["dur"]) < 1e-6, (c["n"], L, t)
    assert len(c["imgs"]) <= 10 and len(en) < 15000
    for k in c["imgs"]:
        assert k[0] == "e" or os.path.exists(os.path.join(OUT, k + ".png")), k
    assert en.count('"') == vi.count('"'), (c["n"], "số câu thoại lệch")
    name = "p%d_%ds" % (c["n"], c["dur"])
    io.open(os.path.join(OUT, name + ".txt"), "w", encoding="utf-8", newline="\n").write(en)
    io.open(os.path.join(VI, name + "_VI.txt"), "w", encoding="utf-8", newline="\n").write(vi)
    doc.append("| %d | %d | `%s.txt` | %s |" % (c["n"], c["dur"], name, ", ".join("`%s.png`" % k for k in c["imgs"])))
    tong += c["dur"]
    print(c["n"], c["dur"], "s;", len(en), "ky tu;", len(c["imgs"]), "anh")
doc += ["", "Tổng %d giây." % tong, "", "## Ảnh", "", "| File | Vai |", "|---|---|"]
for k in sorted(A, key=lambda x: (x[0], int(x[1:]))):
    doc.append("| `%s.png` | %s |" % (k, A[k][1].split(".")[0].split(":")[0]))
io.open(os.path.join(OUT, "DOC_TRUOC.md"), "w", encoding="utf-8", newline="\n").write("\n".join(doc) + "\n")
print("tong", tong)
