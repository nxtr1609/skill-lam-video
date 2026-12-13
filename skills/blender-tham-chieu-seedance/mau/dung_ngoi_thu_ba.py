# Animatic cho "Mecha - Truy Kích": hình nộm có khớp + dấu hướng, dựng riêng từng video V1 / V2.
# (Viết lại từ dung_v2.py của phim "Mecha - Đổ Bộ".)
# Chạy: blender.exe -b -P dung.py -- <thư mục ra> <V1|V2> [--render]
# Luật hướng: phe trắng bên TRÁI (-x, mặt quay +x), phe đỏ bên PHẢI (+x, mặt quay -x). Camera đứng phía -y.
# Dấu hướng trên mọi hình nộm: TAM GIÁC XANH LÁ = mặt trước (ngực), Ô VUÔNG ĐỎ = mặt sau (lưng).
# Phe trắng (X + đồng đội) bên TRÁI, phe đen bên PHẢI.
import bpy, bmesh, math, random, sys, os
from mathutils import Vector, Euler

ARGS = sys.argv[sys.argv.index("--") + 1:]
SACH = "--sach" in ARGS  # bản gửi Seedance: KHÔNG có hiệu ứng (nổ, đạn, mảnh vỡ, khói, lửa nòng, phản lực)
DEM = "--dem" in ARGS    # cảnh ban đêm: nền trời tối, để Seedance không chép trời sáng
OUT, PART = ARGS[0], ARGS[1]
FPS = 24
DUR = {"V1": 20.0, "V2": 20.0}[PART]
def F(t): return int(round(t * FPS)) + 1
EPS = 1.0 / FPS + 0.001
PI, H = math.pi, math.pi / 2

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.context.preferences.edit.keyframe_new_interpolation_type = 'LINEAR'
sc = bpy.context.scene
sc.render.fps = FPS
sc.frame_start, sc.frame_end = 1, F(DUR) - 1

# ---------- tiện ích ----------
def mat(name, rgb):
    m = bpy.data.materials.get(name) or bpy.data.materials.new(name)
    m.diffuse_color = (*rgb, 1); return m

def mesh_cube():
    me = bpy.data.meshes.new("cube"); bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0); bm.to_mesh(me); bm.free(); return me

def mesh_sphere():
    me = bpy.data.meshes.new("sph"); bm = bmesh.new()
    bmesh.ops.create_icosphere(bm, subdivisions=2, radius=0.5); bm.to_mesh(me); bm.free(); return me

def mesh_cone():  # mũi nhọn ở gốc, loe ra theo -z
    me = bpy.data.meshes.new("cone"); bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=10, radius1=0.0, radius2=0.6, depth=1.0)
    bmesh.ops.translate(bm, verts=bm.verts, vec=(0, 0, -0.5)); bm.to_mesh(me); bm.free(); return me

def mesh_tri():  # tam giác đứng trong mặt phẳng YZ, mũi chỉ lên
    me = bpy.data.meshes.new("tri"); bm = bmesh.new()
    v = [bm.verts.new(p) for p in ((0, -0.5, -0.45), (0, 0.5, -0.45), (0, 0, 0.55))]
    bm.faces.new(v); bm.to_mesh(me); bm.free(); return me

def put(name, me, m, parent=None, loc=(0, 0, 0), scale=(1, 1, 1), rot=(0, 0, 0)):
    o = bpy.data.objects.new(name, me); sc.collection.objects.link(o)
    if m: me.materials.append(m)
    o.parent = parent; o.location = loc; o.scale = scale; o.rotation_euler = rot
    return o

def box(name, size, loc, m, parent=None, rot=(0, 0, 0)): return put(name, mesh_cube(), m, parent, loc, size, rot)

def empty(name, loc=(0, 0, 0), parent=None, rot=(0, 0, 0)):
    o = bpy.data.objects.new(name, None); sc.collection.objects.link(o)
    o.parent = parent; o.location = loc; o.rotation_euler = rot; return o

def keys(o, path, pts):
    for t, v in pts:
        setattr(o, path, v); o.keyframe_insert(path, frame=F(t))

def pw(t, pts):
    if t <= pts[0][0]: return pts[0][1]
    for (t0, v0), (t1, v1) in zip(pts, pts[1:]):
        if t <= t1:
            a = (t - t0) / (t1 - t0) if t1 > t0 else 1
            if isinstance(v0, (int, float)): return v0 + (v1 - v0) * a
            return tuple(x + (y - x) * a for x, y in zip(v0, v1))
    return pts[-1][1]

def flick(o, times, on, hold=2):
    if SACH: return
    o.scale = (0, 0, 0); o.keyframe_insert("scale", frame=1)
    for t in times:
        f = F(t)
        for ff, s in ((f - 1, (0, 0, 0)), (f, on), (f + hold, (0, 0, 0))):
            o.scale = s; o.keyframe_insert("scale", frame=ff)

def boom(name, t, pos, r, dur, m):
    if SACH: return
    o = put(name, mesh_sphere(), m, None, pos, (0, 0, 0)); d = 2 * r
    keys(o, "scale", [(0, (0, 0, 0)), (t - EPS, (0, 0, 0)), (t, (d * .3,) * 3),
                      (t + dur * .35, (d,) * 3), (t + dur, (0, 0, 0))])
    return o

def splash(name, t, pos, r, dur=0.6):  # nước bắn: bán cầu dẹt màu trắng xanh
    if SACH: return
    o = put(name, mesh_sphere(), WATER_FX, None, pos, (0, 0, 0))
    keys(o, "scale", [(0, (0, 0, 0)), (t - EPS, (0, 0, 0)), (t, (r * .6, r * .6, r * .3)),
                      (t + dur * .4, (r * 2, r * 2, r * 1.1)), (t + dur, (0, 0, 0))])

def tracer(name, t, a, b, dur, m, w=0.15):  # vệt đạn bay từ a tới b
    if SACH: return
    a, b = Vector(a), Vector(b); d = b - a
    o = box(name, (d.length * .18, w, w), a, m)
    o.rotation_euler = d.to_track_quat('X', 'Z').to_euler()
    keys(o, "location", [(t, tuple(a)), (t + dur, tuple(b))])
    keys(o, "scale", [(0, (0, 0, 0)), (t - EPS, (0, 0, 0)), (t, (d.length * .18, w, w)),
                      (t + dur, (d.length * .18, w, w)), (t + dur + EPS, (0, 0, 0))])

def frange(a, b, step):
    out = []; x = a
    while x < b - 1e-9: out.append(round(x, 3)); x += step
    return out

# ---------- màu ----------
GROUND = mat("dat_uot", (0.13, 0.14, 0.16)); WATER = mat("nuoc", (0.10, 0.13, 0.18))
WALLC = mat("be_tong", (0.36, 0.35, 0.33)); BLD = mat("nha", (0.24, 0.25, 0.28))
DIRT = mat("dat_bun", (0.22, 0.18, 0.14))
FIRE = mat("lua", (1.0, 0.45, 0.08)); FLASH = mat("chop", (1.0, 0.9, 0.4)); SPARK = mat("tialua", (1.0, 0.95, 0.6))
TRACE_E = mat("dan_dich", (1.0, 0.35, 0.15)); TRACE_W = mat("dan_ta", (1.0, 0.85, 0.4))
WATER_FX = mat("nuoc_ban", (0.75, 0.82, 0.9)); HOT = mat("nung_do", (1.0, 0.35, 0.0))
MARK_F = mat("dau_truoc_xanh_la", (0.1, 0.95, 0.15)); MARK_B = mat("dau_sau_do", (0.95, 0.05, 0.05))
JET = mat("lua_dong_co", (0.55, 0.8, 1.0))
BLADE_W = mat("plasma_xanh", (0.25, 0.85, 1.0)); BLADE_R = mat("plasma_do", (1.0, 0.18, 0.12))
DARKM = mat("sung_xam", (0.38, 0.38, 0.40))
LIGHTB = mat("den_roi", (1.0, 0.95, 0.7)); DUST = mat("khoi_bui", (0.45, 0.45, 0.47)); SCREEN = mat("man_hinh", (0.2, 0.8, 0.9))
WARN = mat("den_bao_dong", (1.0, 0.05, 0.02))
world = bpy.data.worlds.new("dem"); world.color = (0.03, 0.03, 0.04) if DEM else (0.86, 0.87, 0.88); sc.world = world

# ---------- hình nộm có khớp ----------
# Gốc ở mặt đất giữa hai chân, mặt quay +x cục bộ, bên trái = +y. Cao ~14.5 đơn vị * s.
def mannequin(name, s, body, trim, glow, loc=(0, 0, 0), yaw=0.0, marks=True):
    R = empty(name, loc, rot=(0, 0, yaw)); R.scale = (s, s, s)
    J = {"root": R}
    pel = empty(name + "_hong", (0, 0, 7.0), R); J["pelvis"] = pel
    box(name + "_khung_hong", (1.8, 3.0, 1.2), (0, 0, 0), trim, pel)
    for side, sy in (("L", 1), ("R", -1)):
        hip = empty(f"{name}_hang{side}", (0, 1.15 * sy, -0.3), pel); J["hip" + side] = hip
        box(f"{name}_dui{side}", (1.6, 1.5, 3.5), (0, 0, -1.75), body, hip)
        kn = empty(f"{name}_goi{side}", (0, 0, -3.5), hip); J["knee" + side] = kn
        box(f"{name}_ong{side}", (1.5, 1.4, 3.3), (0, 0, -1.65), body, kn)
        box(f"{name}_ban{side}", (2.6, 1.4, 0.55), (0.45, 0, -3.35), trim, kn)
    sp = empty(name + "_lung", (0, 0, 0.4), pel); J["spine"] = sp
    box(name + "_than", (2.6, 4.2, 4.4), (0, 0, 2.4), body, sp)
    box(name + "_bung", (2.0, 2.6, 1.0), (0.1, 0, 0.3), trim, sp)
    box(name + "_balo", (1.3, 3.0, 3.0), (-1.9, 0, 2.8), trim, sp)
    jet = put(name + "_phut", mesh_cone(), JET, sp, (-2.2, 0, 1.0), (1.6, 1.6, 3.2)); jet.scale = (0, 0, 0)
    J["jet"] = jet
    if marks:  # DẤU HƯỚNG
        put(name + "_dau_truoc", mesh_tri(), MARK_F, sp, (1.32, 0, 2.6), (1, 2.2, 2.2))
        box(name + "_dau_sau", (0.05, 1.8, 1.8), (-2.58, 0, 2.9), MARK_B, sp)
    hd = empty(name + "_co", (0, 0, 4.7), sp); J["head"] = hd
    box(name + "_dau", (1.6, 1.4, 1.5), (0, 0, 0.8), body, hd)
    vis = box(name + "_mat", (0.25, 1.0, 0.35), (0.82, 0, 0.95), glow, hd); J["visor"] = vis
    for side, sy in (("L", 1), ("R", -1)):
        sh = empty(f"{name}_vai{side}", (0, 2.75 * sy, 4.0), sp); J["sh" + side] = sh
        box(f"{name}_giapvai{side}", (1.9, 1.3, 1.3), (0, 0.2 * sy, 0.2), trim, sh)
        box(f"{name}_canhtay{side}", (1.3, 1.2, 3.1), (0, 0, -1.55), body, sh)
        el = empty(f"{name}_khuyu{side}", (0, 0, -3.1), sh); J["el" + side] = el
        box(f"{name}_cangtay{side}", (1.2, 1.2, 2.9), (0, 0, -1.45), body, el)
        hand = empty(f"{name}_tay{side}", (0, 0, -3.0), el); J["hand" + side] = hand
        box(f"{name}_ban_tay{side}", (0.8, 0.7, 0.8), (0, 0, -0.3), trim, hand)
    return J

def add_wings(J, m):  # mecha đen ảnh 03: hai cánh nhọn sau lưng
    for sy in (1, -1):
        w = box(J["root"].name + f"_canh{sy}", (0.4, 7.5, 1.2), (-2.2, 3.6 * sy, 5.6), m, J["spine"])
        w.rotation_euler = (0.55 * sy, 0, 0)

def add_plates(J, m):  # mecha đen ảnh 02: tấm giáp lớn trên vai
    for s_, sy in (("L", 1), ("R", -1)):
        box(J["root"].name + f"_tam{s_}", (2.6, 0.5, 3.2), (-0.6, 0.6 * sy, 2.3), m, J["sh" + s_])

def add_light(J):  # đèn rọi từ đầu, chiếu về phía trước
    c = put(J["root"].name + "_den_roi", mesh_cone(), LIGHTB, J["head"], (0.9, 0, 0.9), (0, 0, 0))
    c.rotation_euler = (0, H, 0); J["light"] = c; return c

def rot(o, pts):  # pts: (t, (x,y,z)) — euler
    keys(o, "rotation_euler", pts)

def add_gun(J, side, length=6.0, w=0.9, m=None):
    g = box(J["root"].name + "_sung", (w, w, length), (0, 0, -length / 2 + 0.3), m or DARKM, J["hand" + side])
    fl = put(J["root"].name + "_lua_nong", mesh_sphere(), FLASH, J["hand" + side], (0, 0, -length - 0.3), (0, 0, 0))
    J["gun"] = g; J["flash"] = fl; J["gun_len"] = length; return g

def add_blade(J, side, m):  # lưỡi bật ra từ cẳng tay, chạy dọc cẳng tay vượt qua bàn tay
    pv = empty(J["root"].name + "_goc_luoi", (0, -0.75 if side == "R" else 0.75, -0.6), J["el" + side])
    b = box(J["root"].name + "_luoi", (0.3, 0.12, 6.5), (0, 0, -3.25), m, pv)
    pv.scale = (1, 1, 0.001); J["blade"] = pv; return pv

def blade_out(J, t0, t1, t_in=None, t_in1=None):
    pts = [(0, (1, 1, 0.001)), (t0, (1, 1, 0.001)), (t1, (1, 1, 1))]
    if t_in: pts += [(t_in, (1, 1, 1)), (t_in1, (1, 1, 0.001))]
    keys(J["blade"], "scale", pts)

def jet_on(J, spans):
    if SACH: return
    pts = [(0, (0, 0, 0))]
    for a, b in spans:
        pts += [(a - EPS, (0, 0, 0)), (a, (1.6, 1.6, 3.2)), (b, (1.6, 1.6, 3.2)), (b + EPS, (0, 0, 0))]
    keys(J["jet"], "scale", pts)

def wpos(J, key, t, local=(0, 0, 0)):  # vị trí thế giới của một khớp lúc t
    sc.frame_set(F(t)); bpy.context.view_layer.update()
    return J[key].matrix_world @ Vector(local)

# màu hai phe
W_BODY = mat("trang_xam", (0.82, 0.82, 0.80)); W_TRIM = mat("trang_vien_xam", (0.35, 0.36, 0.38))
X_TRIM = mat("X_vien_vang", (0.85, 0.65, 0.15)); W_GLOW = mat("mat_xanh", (0.3, 0.9, 1.0))
R_BODY = mat("den_than", (0.12, 0.12, 0.13)); R_TRIM = mat("den_vien", (0.25, 0.25, 0.27))
R_GLOW = mat("mat_do_dich", (1.0, 0.1, 0.08))
S_BODY = mat("phi_cong_den", (0.15, 0.15, 0.16)); S_TRIM = mat("phi_cong_xam", (0.35, 0.36, 0.37))
S_GLOW = mat("kinh_mu", (0.05, 0.05, 0.06))

def soldier(name, loc, yaw=0.0, crouch=0.0, aim=True):
    J = mannequin(name, 0.123, S_BODY, S_TRIM, S_GLOW, loc, yaw)
    add_gun(J, "R", 2.6, 0.5)
    if crouch:
        rot(J["hipL"], [(0, (0, -crouch, 0))]); rot(J["hipR"], [(0, (0, -crouch, 0))])
        rot(J["kneeL"], [(0, (0, crouch * 1.8, 0))]); rot(J["kneeR"], [(0, (0, crouch * 1.8, 0))])
        J["pelvis"].location.z = 7.0 - 3.2 * crouch
    if aim:
        rot(J["shR"], [(0, (0, -H, 0))]); rot(J["shL"], [(0, (0, -1.3, -0.5))])
    return J

# ---------- camera ----------
cd = bpy.data.cameras.new("Cam"); cd.clip_end = 3000; cd.clip_start = 0.05; cd.sensor_width = 36
cam = bpy.data.objects.new("Cam", cd); sc.collection.objects.link(cam); sc.camera = cam

def run_camera(SHOTS, extra_shake=None):
    random.seed(3)
    for f in range(sc.frame_start, sc.frame_end + 1):
        t = (f - 1) / FPS
        s = next(x for x in SHOTS if x[0] <= t < x[1] + 1e-6)
        a = min(1.0, (t - s[0]) / (s[1] - s[0]))
        shk = s[6]
        if extra_shake: shk = extra_shake(t, shk)
        p = Vector(s[3](t, a)) + Vector((random.gauss(0, shk), random.gauss(0, shk * .3), random.gauss(0, shk)))
        q = Vector(s[4](t, a)) + Vector((random.gauss(0, shk * 2), 0, random.gauss(0, shk * 2)))
        cam.location = p
        cam.rotation_euler = (q - p).to_track_quat('-Z', 'Y').to_euler()
        cd.lens = s[5]
        cam.keyframe_insert("location", frame=f); cam.keyframe_insert("rotation_euler", frame=f)
        cd.keyframe_insert("lens", frame=f)
    # nhãn shot cho bản duyệt
    with open(os.path.join(OUT, f"nhan_{PART}.txt"), "w", encoding="utf-8") as fh:
        for s in SHOTS: fh.write(f"{s[0]:.2f}\t{min(s[1], DUR):.2f}\t{s[2]}\n")

def ground(size=800, cx=0, cy=0):
    box("mat_dat", (size, size, 0.2), (cx, cy, -0.1), WATER)

def city(seed, keep_out, n=70, area=(-150, 200, -60, 220)):
    random.seed(seed); k = 0
    while k < n:
        x, y = random.uniform(area[0], area[1]), random.uniform(area[2], area[3])
        if any(a < x < b and c < y < d for a, b, c, d in keep_out): continue
        w, d, h = random.uniform(6, 20), random.uniform(6, 20), random.uniform(8, 45)
        box(f"nha{k}", (w, d, h), (x, y, h / 2), BLD); k += 1

exec(open(os.path.join(os.path.dirname(__file__), f"canh_{PART}.py"), encoding="utf-8").read())

# ---------- render ----------
r = sc.render
r.engine = 'BLENDER_WORKBENCH'
r.resolution_x, r.resolution_y, r.resolution_percentage = 960, 540, 100
r.image_settings.file_format = 'PNG'
r.filepath = os.path.join(OUT, f"frames_{PART}", "f_")
shd = sc.display.shading
shd.light = 'STUDIO'; shd.color_type = 'MATERIAL'
shd.show_shadows = True; shd.show_cavity = True; shd.show_object_outline = True
shd.background_type = 'WORLD'
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, f"canh_{PART}.blend"))
if "--render" in ARGS:
    bpy.ops.render.render(animation=True)
