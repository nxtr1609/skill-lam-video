# -*- coding: utf-8 -*-
# Phụ đề Nhật – Anh cho bản tổng hợp PILOT UNIT (1208(3).mov, 384,8 s).
# Mốc giây: dò tự động (moc_giay_do.json) — khớp tiếng phim với 21 đoạn gốc, rồi dò giọng nói (độ tuần hoàn cao độ + năng lượng dải giọng),
# cộng các chỉnh tay ở SUA bên dưới. Lời: chữ thoại trong prompt (Claude không nghe được, nếu AI đọc khác prompt thì phụ đề lệch chữ).
# Chạy:  python tao_phu_de.py [video gốc]  → PILOT_UNIT_JA_EN.ass, PILOT_UNIT_EN.srt, PILOT_UNIT_JA.srt, ..\PILOT_UNIT_phude.mp4
import io, json, os, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__))
_args = [a for a in sys.argv[1:] if not a.startswith("--")]
SRC = _args[0] if _args else r"C:\Users\PC\Downloads\000WORK\Video Hình Capcut\1208(3).mov"

# chỉnh tay mốc giây (giây bắt đầu, giây kết thúc) theo câu tiếng Anh — sau khi soi đồ thị giọng nói 09/12/2026
SUA = {
 "Officer Halden. Are you damaged?": (33.3, 35.7),
 "Beyond that... who do you think I am?": (77.8, 79.95),
 "...the City Police Department's robot pilot program, running for several months now, is showing very promising results.": (80.0, 85.1),
 "Useless junk! We're leaving!": (97.3, 99.8),
 "Listen to me, junk. I outrank you. That's a direct order: we go in. Now.": (177.9, 183.56),
 "Thirty-Two, Thirty-Three. Check the ones on the floor.": (279.1, 282.4),
 "Thirty-One. Pull its data, then catch up.": (359.75, 362.6),
}
GOP_COPY = (357.5, 359.2)   # hai tiếng "Copy." gộp một dòng

# Lời Nhật; câu dài chia nhiều dòng phụ đề: [(phần tiếng Anh, phần tiếng Nhật), ...] — thời gian chia theo số ký tự tiếng Anh
JA = {
 "Hey! You!": "おい！そこのお前！",
 "Stop right there!": "そこで止まれ！",
 "Officer Halden.": "ハルデン巡査。",
 "Do not act alone.": "単独行動はしないでください。",
 "Hands up! Don't move!": "手を上げろ！動くな！",
 "I ain't done nothing, officer.": "何もしてねえよ、お巡りさん。",
 "Shut up!": "黙れ！",
 "Officer Halden. Are you damaged?": "ハルデン巡査。損傷はありますか？",
 "What the hell took you so long?!": "何をもたもたしてやがった！",
 "I was still securing the first suspect. I could not—": "一人目の容疑者を確保していました。それ以上は――",
 "Evening, Officer Halden.": "こんばんは、ハルデン巡査。",
 "That damn robot hung me out to dry again!": "あのクソロボット、また俺を見捨てやがった！",
 "I'm out there chasing a dangerous lunatic, and it's crawling along behind me!": [
     ("I'm out there chasing a dangerous lunatic,", "俺が危ないイカれ野郎を追ってるってのに、"),
     ("and it's crawling along behind me!", "あいつは後ろでノロノロだ！")],
 "And what exactly do you want from me?": "それで、私にどうしろと？",
 "Oh, oh! How about a robot that actually works?": "おっ、そうだ！ちゃんと動くロボットってのはどうだ？",
 "The one I've been requesting for over two months!": "二か月以上も申請してるやつだよ！",
 "I can only pass your request on to the department in charge.": "ご要望は担当部署にお伝えすることしかできません。",
 "Beyond that... who do you think I am?": "それ以上は……私を何だと思ってるんです？",
 "...the City Police Department's robot pilot program, running for several months now, is showing very promising results.": [
     ("...the City Police Department's robot pilot program, running for several months now,", "……数か月前から続く市警察のロボット試験運用プログラムは、"),
     ("is showing very promising results.", "非常に有望な成果を上げています。")],
 "If all goes well, human officers could soon...": "順調に進めば、人間の警察官はまもなく……",
 "...be replaced by the new units.": "……新型ユニットに置き換えられるかもしれません。",
 "Going well?!": "順調だと！？",
 "Only idiots listen to reporters!": "記者の話を真に受けるのはバカだけだ！",
 "Useless junk! We're leaving!": "役立たずのポンコツ！行くぞ！",
 "You're right about that. Only idiots listen to reporters.": "それはその通りね。記者の話を真に受けるのはバカだけ。",
 "Two months. Two months I've been asking for a real partner, and they give me a walking toaster.": [
     ("Two months. Two months I've been asking for a real partner,", "二か月だ。二か月もまともな相棒を頼んでるのに、"),
     ("and they give me a walking toaster.", "よこしたのは歩くトースターだ。")],
 "Understood, Officer Halden.": "了解しました、ハルデン巡査。",
 "Don't talk to me.": "話しかけるな。",
 "All units, all units: shots fired at Residential Block A-17, Sector 9. Two armed gangs. Officers on scene request immediate backup.": [
     ("All units, all units: shots fired at Residential Block A-17, Sector 9.", "全ユニットへ。第9区、居住棟A-17で発砲事件。"),
     ("Two armed gangs. Officers on scene request immediate backup.", "武装した二つのギャング。現場の警官が至急応援を要請。")],
 "Unit Seven, responding. On our way.": "ユニット・セブン、対応する。現場へ向かう。",
 "Dispatch, Unit Seven on scene.": "指令室、ユニット・セブン現着。",
 "Unit Seven, copy. Land on the roof and hold position. Two tactical teams are on their way. Wait for them, then go in together and secure the building.": [
     ("Unit Seven, copy. Land on the roof and hold position.", "ユニット・セブン、了解。屋上に着陸し、その場で待機せよ。"),
     ("Two tactical teams are on their way. Wait for them, then go in together and secure the building.", "戦術チーム二班が向かっている。合流後、共に突入し建物を制圧せよ。")],
 "Copy. Rooftop, holding for backup.": "了解。屋上で応援を待つ。",
 "Help! Please, help me!": "助けて！お願い、助けて！",
 "Officer Halden. Our orders are to wait for the tactical teams.": "ハルデン巡査。命令は戦術チームを待つことです。",
 "Listen to me, junk. I outrank you. That's a direct order: we go in. Now.": [
     ("Listen to me, junk. I outrank you.", "よく聞け、ポンコツ。階級は俺が上だ。"),
     ("That's a direct order: we go in. Now.", "直接命令だ。突入する。今すぐだ。")],
 "Order acknowledged. Stay behind me, Officer Halden.": "命令を受領。私の後ろにいてください、ハルデン巡査。",
 "Stay behind me.": "私の後ろに。",
 "Help... please, help me...": "助けて……お願い、助けて……",
 "Please... help me...": "お願い……助けて……",
 "Officer Halden, don't go ahead of me. It could be a trap.": "ハルデン巡査、私より前に出ないでください。罠の可能性があります。",
 "Ma'am. It's okay. I'm police. I'm here to help you.": "奥さん、大丈夫。警察です。助けに来ました。",
 "Thirty-Two, Thirty-Three. Check the ones on the floor.": "32、33。床に倒れてる連中を確認しろ。",
 "Thirty-One, report. What happened? Why didn't you wait for backup?": "31、報告しろ。何があった？なぜ応援を待たなかった？",
 "Officer Halden ordered us to go in. I was required to comply.": "ハルデン巡査が突入を命じました。私は従う義務がありました。",
 "It's lying! I heard someone screaming for help, and this junk just—": "嘘だ！助けを呼ぶ悲鳴が聞こえたんだ、なのにこのポンコツは――",
 "Told you. This is stupid. Replace us with machines? Unbelievably stupid.": [
     ("Told you. This is stupid.", "言っただろ。バカげてる。"),
     ("Replace us with machines? Unbelievably stupid.", "俺たちを機械に置き換える？信じられねえほどバカげてる。")],
 "Finally. Someone gets it.": "やっとだ。分かってる奴がいた。",
 "Damn right. This guy was my partner for years. Saved my life more times than I can count. And now they send him to babysit this scrap.": [
     ("Damn right. This guy was my partner for years.", "まったくだ。こいつは何年も俺の相棒だった。"),
     ("Saved my life more times than I can count.", "数えきれないほど命を救ってもらった。"),
     ("And now they send him to babysit this scrap.", "なのに今じゃ、このスクラップのお守りだ。")],
 "Scrap? What are you talking about? Hey! I'm right here!": "スクラップ？何の話だ？おい！俺はここにいるぞ！",
 "Can anyone hear me?": "誰か……聞こえないのか？",
 "And get this. That thing kept filing complaints to get him retired. A clanker asking to shut down another clanker. It doesn't even know it's a machine.": [
     ("And get this. That thing kept filing complaints to get him retired.", "しかもだ。そいつ、こいつを退役させろって苦情を出し続けてた。"),
     ("A clanker asking to shut down another clanker.", "ブリキ野郎が、別のブリキ野郎を止めろだとさ。"),
     ("It doesn't even know it's a machine.", "自分が機械だってことすら分かってない。")],
 "To fool everyone else, it has to fool itself first. So first, it has to believe it's human.": [
     ("To fool everyone else, it has to fool itself first.", "皆を騙すには、まず自分を騙さなきゃならない。"),
     ("So first, it has to believe it's human.", "だからまず、自分が人間だと信じ込むのさ。")],
 "A machine? Me? No... that's a lie.": "機械？俺が？違う……そんなの嘘だ。",
 "All units inside the building, hostiles may remain. Stay sharp and sweep the floors. Over.": [
     ("All units inside the building, hostiles may remain.", "建物内の全ユニットへ。敵が残っている可能性がある。"),
     ("Stay sharp and sweep the floors. Over.", "警戒を怠らず、各階を捜索せよ。以上。")],
 "Thirty-One. Pull its data, then catch up.": "31。そいつのデータを抜いてから追いつけ。",
 "Thirty-Two, Thirty-Three. Form up. We're moving.": "32、33。隊列を組め。移動する。",
 "No... wait... please... help—": "やめ……待って……頼む……助け――",
}
# người nói xác định theo câu (bộ dò tên người nói trong moc_giay_do.json không đáng tin)
VO = {"It's lying!", "Finally. Someone", "Scrap?", "Can anyone hear me?", "A machine? Me?", "No... wait..."}   # giọng trong đầu Halden: Nhật trong （ ）, Anh nghiêng
NGOAI = {"I ain't done nothing", "Help! Please", "Help... please", "Please... help me", "All units, all units", "Unit Seven, copy.",
         "...the City Police", "If all goes well", "...be replaced", "All units inside"}   # ngoài khung / bộ đàm / TV: Anh nghiêng
def loai(en):
    if any(en.startswith(k) for k in VO): return "VO"
    if any(en.startswith(k) for k in NGOAI): return "NGOAI"
    return ""

raw = json.load(io.open(os.path.join(HERE, "moc_giay_do.json"), encoding="utf-8"))
cues = []
for d in raw:
    en = d["en"]; spk = d["spk"]
    if en == "Copy.":
        continue
    spk = loai(en)
    a, b = SUA.get(en, (d["a"], d["b"]))
    ja = JA[en]
    parts = ja if isinstance(ja, list) else [(en, ja)]
    assert "".join(p[0] for p in parts).replace(" ", "") == en.replace(" ", ""), en
    tot = sum(len(p[0]) for p in parts); t = a
    for pe, pj in parts:
        t2 = t + (b - a) * len(pe) / tot
        cues.append(dict(a=t, b=t2 - (0.04 if t2 < b - 1e-6 else 0), en=pe, ja=pj, spk=spk))
        t = t2
cues.append(dict(a=GOP_COPY[0], b=GOP_COPY[1], en="– Copy.  – Copy.", ja="― 了解。 ― 了解。", spk=""))
cues.sort(key=lambda c: c["a"])
for i in range(len(cues) - 1):
    assert cues[i]["b"] <= cues[i + 1]["a"] + 1e-6, (cues[i], cues[i + 1])

def ts(t, ass=False):
    h, r = divmod(t, 3600); m, s = divmod(r, 60)
    return ("%d:%02d:%05.2f" % (h, m, s)) if ass else ("%02d:%02d:%06.3f" % (h, m, s)).replace(".", ",")

ass = ["[Script Info]", "ScriptType: v4.00+", "PlayResX: 2478", "PlayResY: 1080", "WrapStyle: 0", "ScaledBorderAndShadow: yes", "",
       "[V4+ Styles]",
       "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding",
       "Style: JaEn,Yu Gothic,56,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,1,0,0,0,100,100,0,0,1,3,1,2,160,160,46,1", "",
       "[Events]", "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text"]
srt_en, srt_ja = [], []
for i, c in enumerate(cues, 1):
    vo = c["spk"] == "VO"; it = c["spk"] != ""
    ja = "（%s）" % c["ja"] if vo else c["ja"]
    en = c["en"]
    ass.append("Dialogue: 0,%s,%s,JaEn,,0,0,0,,%s\\N{\\fs46\\b0%s\\c&H00E0E0E0&}%s" % (ts(c["a"], 1), ts(c["b"], 1), ja, "\\i1" if it else "", en))
    srt_en += [str(i), "%s --> %s" % (ts(c["a"]), ts(c["b"])), ("<i>%s</i>" % en) if it else en, ""]
    srt_ja += [str(i), "%s --> %s" % (ts(c["a"]), ts(c["b"])), ja, ""]
io.open(os.path.join(HERE, "PILOT_UNIT_JA_EN.ass"), "w", encoding="utf-8-sig", newline="\n").write("\n".join(ass) + "\n")
io.open(os.path.join(HERE, "PILOT_UNIT_EN.srt"), "w", encoding="utf-8-sig", newline="\n").write("\n".join(srt_en))
io.open(os.path.join(HERE, "PILOT_UNIT_JA.srt"), "w", encoding="utf-8-sig", newline="\n").write("\n".join(srt_ja))
print(len(cues), "dong phu de")

if "--video" in sys.argv:
    out = os.path.join(os.path.dirname(HERE), "PILOT_UNIT_phude.mp4")
    os.chdir(HERE)   # đường dẫn ass tương đối để tránh lỗi dấu ':' của Windows trong bộ lọc
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", SRC, "-vf", "subtitles=PILOT_UNIT_JA_EN.ass",
                    "-c:v", "libx264", "-crf", "18", "-preset", "medium", "-pix_fmt", "yuv420p", "-c:a", "copy", "-movflags", "+faststart", out], check=True)
    print("xong PILOT_UNIT_phude.mp4")
