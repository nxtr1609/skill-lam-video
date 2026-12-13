# -*- coding: utf-8 -*-
"""
Đồng bộ bộ skill làm video.

Chép các skill làm video và tài liệu chúng nhắc tới, từ thư mục làm việc của tác giả
vào thư mục này (thư mục dùng để đẩy lên GitHub). Skill chép NGUYÊN VĂN; chỉ thêm một
đoạn ghi chú ngắn dưới tiêu đề của mỗi SKILL.md, trỏ tới tai-lieu-chung/DOC_TRUOC.md.

Dùng (chạy trên máy tác giả, sau mỗi lần sửa skill):
    python cong-cu/dong_bo.py                    gốc mặc định: D:\\Dự Án Claude
    python cong-cu/dong_bo.py --goc "E:\\Dự Án"   gốc khác
    python cong-cu/dong_bo.py --kiem             chỉ kiểm tra bộ hiện có, không chép

Thêm skill mới: thêm một dòng vào SKILL bên dưới, và một dòng vào bảng trong AGENTS.md, README.md.
"""
import argparse
import re
import shutil
import sys
from pathlib import Path

BO = Path(__file__).resolve().parent.parent          # gốc của bộ
SKILLS = BO / "skills"
CHUNG = SKILLS / "tai-lieu-chung"
KHUON = Path(__file__).resolve().parent / "DOC_TRUOC.khuon.md"
GOC_MAC_DINH = r"D:\Dự Án Claude"

# ---------------------------------------------------------------- bảng kê
# (tên skill, thư mục nguồn tính từ gốc)
SKILL = [
    ("lam-phim-ai", "Xưởng Phim/Skill/lam-phim-ai"),
    ("prompt-chien-dau-cat-canh", "Xưởng Phim/Skill/prompt-chien-dau-cat-canh"),
    ("prompt-chien-dau-mot-mach", "Xưởng Phim/Skill/prompt-chien-dau-mot-mach"),
    ("blender-tham-chieu-seedance", "Xưởng Phim/Skill/blender-tham-chieu-seedance"),
    ("lam-video-lofi", "Làm Video cùng Claude/Skill Video Lofi"),
    ("lam-sa-ban", "Làm Video cùng Claude/Skill Sa Ban"),
    ("blender-thu-nho", "Làm Video cùng Claude/Skill Blender Thu Nho"),
    ("video-cat-nhanh", "Làm Video cùng Claude/Skill Video Cat Nhanh"),
    ("viet-huong-dan-ai", "Skill Viết Hướng Dẫn AI"),
]

# File lẻ: (nguồn tính từ gốc, đích tính từ tai-lieu-chung, skill gọi nó là gì)
FILE_LE = [
    ("Xưởng Phim/CLAUDE.md", "xuong-phim/LUAT_XUONG_PHIM.md",
     r"`Xưởng Phim\CLAUDE.md`: luật gốc của Xưởng Phim"),
    ("Xưởng Phim/README.md", "xuong-phim/KHUNG_XUONG_PHIM.md",
     r"`Xưởng Phim\README.md`: cấu trúc và vòng làm việc của xưởng (bảng “Các phim” không kèm)"),
    ("Xưởng Phim/Kinh Nghiệm/BAI_HOC.md", "xuong-phim/BAI_HOC.md",
     r"`Xưởng Phim\Kinh Nghiệm\BAI_HOC.md`, `BAI_HOC.md`: bài học làm phim đã duyệt"),
    ("Xưởng Phim/Ảnh Tham Chiếu/README.md", "xuong-phim/ANH_THAM_CHIEU.md",
     r"`Ảnh Tham Chiếu\README.md`: cách đặt tên và lưu ảnh tham chiếu"),
    ("Xưởng Phim/Mã Nguồn Mở/DANH_MUC.md", "xuong-phim/MA_NGUON_MO.md",
     r"`Mã Nguồn Mở\DANH_MUC.md`: danh mục công cụ làm phim"),
    ("Xưởng Phim/Các Phim/Mecha - Ký Sinh/blender/prompt_v2.py", "xuong-phim/mau/prompt_v2.py",
     r"`Các Phim\Mecha - Ký Sinh\blender\prompt_v2.py`: bộ sinh prompt mẫu (`lam-phim-ai` mục 9)"),
    ("Xưởng Phim/Các Phim/Đơn Vị Thí Điểm/Làm Lại/dung/phu_de/tao_phu_de.py", "xuong-phim/mau/tao_phu_de.py",
     r"`Các Phim\Đơn Vị Thí Điểm\Làm Lại\dung\phu_de\tao_phu_de.py`: mẫu dò phụ đề (`lam-phim-ai` mục 10)"),
    ("Xưởng Game/Tài Nguyên Mở/GHI_CONG.md", "GHI_CONG.md",
     r"`D:\Dự Án Claude\Xưởng Game\Tài Nguyên Mở\GHI_CONG.md`: sổ ghi công"),
    ("Làm Video cùng Claude/CLAUDE.md", "lam-video/LUAT_LAM_VIDEO.md",
     r"`Làm Video cùng Claude\CLAUDE.md`: luật gốc của nhánh làm video"),
    ("Làm Video cùng Claude/KINH_NGHIEM.md", "lam-video/KINH_NGHIEM.md",
     r"`Làm Video cùng Claude\KINH_NGHIEM.md`: kinh nghiệm làm video pixel"),
    ("Làm Video cùng Claude/Các Video/Rừng Suối Nhật Bản/rung_suoi.js", "lam-video/sa-ban-mau/rung_suoi.js",
     r"`Các Video\Rừng Suối Nhật Bản\rung_suoi.js`: sa bàn mẫu đã duyệt (thông đỏ, phong, tre, hươu, diệc, sương…)"),
    ("Làm Video cùng Claude/Các Video/Rạn San Hô Nhìn Cao/ran_cao.js", "lam-video/sa-ban-mau/ran_cao.js",
     r"`Các Video\Rạn San Hô Nhìn Cao\ran_cao.js`: sa bàn mẫu nước biển, san hô"),
    ("Làm Video cùng Claude/Các Video/Chiến Thuyền Rạn San Hô/chien_thuyen.js", "lam-video/sa-ban-mau/chien_thuyen.js",
     r"`Các Video\Chiến Thuyền Rạn San Hô\`: sa bàn mẫu có thuyền"),
    ("Làm Video cùng Claude/Skill Sa Ban/mau/pixel-plays-MIT.txt", "lam-video/sa-ban-mau/pixel-plays-MIT.txt",
     r"Giấy phép MIT của Pixel Plays, đi kèm ba sa bàn mẫu ở trên"),
    ("Xưởng Game/Các Game/Game Nhỏ/cong_cu/quay_trailer.js", "lam-video/quay_trailer.js",
     r"`Game Nhỏ/cong_cu/quay_trailer.js`: quay từng khung từ game web (`video-cat-nhanh`)"),
    ("00 Video+Prompt/PHAN_TICH_CAMERA.md", "prompt-mau/PHAN_TICH_CAMERA.md",
     r"`00 Video+Prompt\PHAN_TICH_CAMERA.md`: phân tích camera từ các video mẫu"),
    ("00 Video+Prompt/PHAN_TICH_PROMPT_SEEDANCE.md", "prompt-mau/PHAN_TICH_PROMPT_SEEDANCE.md",
     r"`00 Video+Prompt\PHAN_TICH_PROMPT_SEEDANCE.md`: phân tích prompt Seedance"),
]

# Cả nhóm file: (thư mục nguồn, mẫu tên hoặc danh sách tên, thư mục đích, skill gọi nó là gì)
THU_MUC = [
    ("00 Video+Prompt/Chiến đấu", "*.txt", "prompt-mau/chien-dau",
     r"`D:\Dự Án Claude\00 Video+Prompt\Chiến đấu\`: prompt của 10 video đấu tay đôi một mạch"),
    ("00 Video+Prompt/Chiến đấu Mecha", "*.txt", "prompt-mau/chien-dau-mecha",
     r"`…\00 Video+Prompt\Chiến đấu Mecha\`: prompt các cảnh mecha có cắt cảnh"),
    ("00 Video+Prompt/Chiến đấu Mecha - Đặc Biệt", "*.txt", "prompt-mau/chien-dau-mecha-dac-biet",
     r"`…\00 Video+Prompt\Chiến đấu Mecha - Đặc Biệt\`: prompt chuỗi nối dài, bắn tỉa, cận chiến"),
    ("Làm Video cùng Claude/Công Cụ", "*", "lam-video/cong-cu",
     r"`Làm Video cùng Claude\Công Cụ\`: máy chủ nhận khung, kịch bản quay, script ghép mẫu"),
    ("Xưởng Phim/Mã Nguồn Mở/the", ["glitterpixely-skills.md", "blockout.md"], "the",
     r"`Xưởng Phim\Mã Nguồn Mở\the\<tên>.md`: thẻ công cụ làm phim"),
    ("Xưởng Game/Tài Nguyên Mở/the",
     # Không kèm flash-cut-starter.md: thẻ ghi chép về bộ công cụ chưa có giấy phép của người khác.
     ["audio-studio-mcp.md", "pixel-plays.md", "minamo.md", "sozai-search-mcp.md",
      "poly-haven.md", "mpfb.md", "godot.md", "patrick-hand.md"], "the",
     r"`Xưởng Game\Tài Nguyên Mở\the\<tên>.md`: thẻ công cụ có trong sổ ghi công"),
]

# Thư mục đích chỉ chứa file sinh ra: xóa trước khi chép để file đã bỏ ở nguồn cũng mất ở đây.
XOA_TRUOC = ["prompt-mau/chien-dau", "prompt-mau/chien-dau-mecha", "prompt-mau/chien-dau-mecha-dac-biet",
             "lam-video/cong-cu", "the"]

# Chỉ lấy phần đầu file, dừng trước dòng này.
CAT_TRUOC = {"xuong-phim/KHUNG_XUONG_PHIM.md": "## Các phim"}

# Sửa liên kết cho khớp vị trí mới: (file đích, chuỗi cũ, chuỗi mới)
THAY = [("GHI_CONG.md", "../../Xưởng Phim/Mã Nguồn Mở/the/", "the/")]

BO_QUA = {".git", "__pycache__", "node_modules", "khung", "xuat"}

GHI_CHU = (
    "> **Bản đóng gói (bộ skill-lam-video).** Skill này chép nguyên văn từ máy của tác giả. "
    "Đường dẫn kiểu `D:\\Dự Án Claude\\…`, `Xưởng Phim\\…`, `Làm Video cùng Claude\\…`, `C:\\Users\\PC\\…` "
    "và tên công cụ của Claude Code là của máy gốc. Đọc `../tai-lieu-chung/DOC_TRUOC.md` để biết chúng nằm đâu "
    "trong bộ này, nơi lưu sản phẩm ở máy mới và công cụ thay thế."
)

DUOI_CHU = {".md", ".txt", ".py", ".js", ".mjs", ".sh", ".ps1", ".html", ".json", ".css", ".yml", ".yaml"}

# Mẫu dò thông tin riêng (chỉ cảnh báo, không tự sửa)
DO_RIENG = [
    ("email", re.compile(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}")),
    ("khóa / token", re.compile(
        r"sk-[A-Za-z0-9_-]{20,}|ghp_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{20,}|AKIA[0-9A-Z]{16}"
        r"|AIza[0-9A-Za-z_-]{30,}|xox[baprs]-[A-Za-z0-9-]{10,}|-----BEGIN [A-Z ]*PRIVATE KEY-----")),
    ("gán mật khẩu / khóa", re.compile(
        r"(?i)(api[_-]?key|secret|passwd|password|mật khẩu|access[_-]?token)\s*[:=]\s*['\"]?[A-Za-z0-9_\-]{12,}")),
]
EMAIL_BO_QUA = ("noreply@", "@example.", "@users.noreply.")

loi, canh_bao = [], []


def doc(p: Path) -> str:
    return p.read_bytes().decode("utf-8-sig")


def ghi(p: Path, s: str) -> None:
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_bytes(s.encode("utf-8"))


def trong_bo(p: Path) -> bool:
    try:
        p.resolve().relative_to(BO.resolve())
        return True
    except ValueError:
        return False


def xoa_thu_muc(p: Path) -> None:
    if p.exists():
        assert trong_bo(p) and p.resolve() != BO.resolve(), f"không xóa ngoài bộ: {p}"
        shutil.rmtree(p)


def chen_ghi_chu(s: str) -> str:
    """Chèn GHI_CHU ngay dưới tiêu đề H1 đầu tiên sau phần đầu (frontmatter)."""
    nl = "\r\n" if "\r\n" in s else "\n"
    dong = s.split(nl)
    bat_dau = 0
    if dong and dong[0].strip() == "---":
        for i in range(1, len(dong)):
            if dong[i].strip() == "---":
                bat_dau = i + 1
                break
    for i in range(bat_dau, len(dong)):
        if dong[i].startswith("# "):
            return nl.join(dong[: i + 1] + ["", GHI_CHU] + dong[i + 1:])
    raise ValueError("không thấy tiêu đề H1")


def ten_trong_dau(s: str) -> str:
    m = re.search(r"^name:\s*(.+?)\s*$", s, re.M)
    return m.group(1) if m else ""


def phien_ban(thu_muc: Path) -> str:
    p = thu_muc / "PHIEN_BAN.md"
    if not p.exists():
        return "-"
    v = re.findall(r"^## (v[0-9.]+)", doc(p), re.M)
    return v[-1] if v else "-"


def chep_skill(goc: Path) -> None:
    for ten, nguon in SKILL:
        src = goc / nguon
        if not (src / "SKILL.md").exists():
            loi.append(f"skill {ten}: không thấy {src / 'SKILL.md'}")
            continue
        if ten_trong_dau(doc(src / "SKILL.md")) != ten:
            loi.append(f"skill {ten}: dòng name trong SKILL.md nguồn không khớp")
            continue
        dst = SKILLS / ten
        xoa_thu_muc(dst)
        shutil.copytree(src, dst, ignore=shutil.ignore_patterns(*BO_QUA))
        ghi(dst / "SKILL.md", chen_ghi_chu(doc(dst / "SKILL.md")))


def chep_chung(goc: Path):
    """Chép tài liệu chung. Trả về các dòng của bảng đổi đường dẫn."""
    bang = []
    for d in XOA_TRUOC:
        xoa_thu_muc(CHUNG / d)
    for nguon, dich, goi in FILE_LE:
        src, dst = goc / nguon, CHUNG / dich
        if not src.exists():
            loi.append(f"thiếu nguồn: {src}")
            continue
        dst.parent.mkdir(parents=True, exist_ok=True)
        if dich in CAT_TRUOC:
            s = doc(src)
            i = s.find("\n" + CAT_TRUOC[dich])
            if i < 0:
                loi.append(f"{dich}: không thấy dòng cắt “{CAT_TRUOC[dich]}”")
                continue
            ghi(dst, s[: i + 1])
        else:
            shutil.copyfile(src, dst)
        bang.append((goi, dich))
    for nguon, mau, dich, goi in THU_MUC:
        src = goc / nguon
        if not src.is_dir():
            loi.append(f"thiếu thư mục nguồn: {src}")
            continue
        ds = sorted(p for p in src.glob(mau) if p.is_file()) if isinstance(mau, str) else [src / n for n in mau]
        (CHUNG / dich).mkdir(parents=True, exist_ok=True)
        dem = 0
        for p in ds:
            if not p.exists():
                loi.append(f"thiếu nguồn: {p}")
                continue
            shutil.copyfile(p, CHUNG / dich / p.name)
            dem += 1
        bang.append((goi, f"{dich}/ ({dem} file)"))
    for dich, cu, moi in THAY:
        p = CHUNG / dich
        if p.exists():
            s = doc(p)
            if cu not in s:
                canh_bao.append(f"{dich}: không còn chuỗi cần thay “{cu}”")
            ghi(p, s.replace(cu, moi))
    return bang


def viet_doc_truoc(bang) -> None:
    dong = ["| Skill viết | Trong bộ này |", "|---|---|"]
    dong += [f"| {goi} | `{dich}` |" for goi, dich in bang]
    s = doc(KHUON)
    dau = "<!-- BANG_DOI_DUONG_DAN -->"
    if dau not in s:
        loi.append("file khuôn thiếu dấu " + dau)
        return
    ghi(CHUNG / "DOC_TRUOC.md", s.replace(dau, "\n".join(dong)))


def kiem_tra() -> None:
    # 1. mỗi skill có SKILL.md đúng tên, có ghi chú đóng gói
    for ten, _ in SKILL:
        p = SKILLS / ten / "SKILL.md"
        if not p.exists():
            loi.append(f"thiếu {p.relative_to(BO)}")
            continue
        s = doc(p)
        if not s.startswith("---") or ten_trong_dau(s) != ten or "description:" not in s:
            loi.append(f"{ten}: phần đầu SKILL.md không hợp lệ")
        if "tai-lieu-chung/DOC_TRUOC.md" not in s:
            loi.append(f"{ten}: thiếu ghi chú đóng gói")
    # 2. camera.md của hai skill chiến đấu phải giống nhau
    a = SKILLS / "prompt-chien-dau-cat-canh" / "camera.md"
    b = SKILLS / "prompt-chien-dau-mot-mach" / "camera.md"
    if a.exists() and b.exists() and a.read_bytes() != b.read_bytes():
        canh_bao.append("camera.md của hai skill chiến đấu khác nhau (skill dặn phải giống hệt)")
    if not (CHUNG / "DOC_TRUOC.md").exists():
        loi.append("thiếu tai-lieu-chung/DOC_TRUOC.md")
    # 3. liên kết trong README.md, AGENTS.md ở gốc bộ phải mở được
    for ten in ("README.md", "AGENTS.md"):
        p = BO / ten
        if not p.exists():
            loi.append(f"thiếu {ten} ở gốc bộ")
            continue
        for lk in re.findall(r"\]\(([^)#\s]+)\)", doc(p)):
            if not lk.startswith(("http://", "https://")) and not (BO / lk).exists():
                loi.append(f"{ten}: liên kết hỏng {lk}")
    # 4. dò thông tin riêng trong mọi file chữ của bộ
    for p in sorted(BO.rglob("*")):
        if not p.is_file() or ".git" in p.relative_to(BO).parts or p.suffix.lower() not in DUOI_CHU:
            continue
        if p.resolve() == Path(__file__).resolve():
            continue
        try:
            s = doc(p)
        except UnicodeDecodeError:
            canh_bao.append(f"{p.relative_to(BO)}: không phải UTF-8")
            continue
        for so, d in enumerate(s.splitlines(), 1):
            for nhan, mau in DO_RIENG:
                m = mau.search(d)
                if m and not (nhan == "email" and any(x in m.group(0) for x in EMAIL_BO_QUA)):
                    canh_bao.append(f"có thể là {nhan}: {p.relative_to(BO)}:{so}: {m.group(0)[:60]}")


def main() -> int:
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    ap = argparse.ArgumentParser(description="Đồng bộ bộ skill làm video")
    ap.add_argument("--goc", default=GOC_MAC_DINH, help="thư mục gốc chứa Xưởng Phim, Làm Video cùng Claude…")
    ap.add_argument("--kiem", action="store_true", help="chỉ kiểm tra, không chép")
    a = ap.parse_args()

    if not a.kiem:
        goc = Path(a.goc)
        if not goc.is_dir():
            print(f"LỖI: không thấy thư mục gốc {goc}")
            return 1
        chep_skill(goc)
        viet_doc_truoc(chep_chung(goc))
    kiem_tra()

    print("Skill trong bộ:")
    for ten, _ in SKILL:
        d = SKILLS / ten
        n = sum(1 for p in d.rglob("*") if p.is_file()) if d.exists() else 0
        print(f"  {ten:30} {phien_ban(d):6} {n:3} file")
    tat_ca = [p for p in BO.rglob("*") if p.is_file() and ".git" not in p.relative_to(BO).parts]
    print(f"Tổng: {len(tat_ca)} file, {sum(p.stat().st_size for p in tat_ca) / 1024:.0f} KB")
    for c in canh_bao:
        print("CẢNH BÁO:", c)
    for e in loi:
        print("LỖI:", e)
    print("XONG, không lỗi." if not loi else f"CÓ {len(loi)} LỖI.")
    return 1 if loi else 0


if __name__ == "__main__":
    sys.exit(main())
