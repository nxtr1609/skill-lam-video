# Animatic GÓC NHÌN NGƯỜI THỨ NHẤT cho "Mecha - Góc Nhìn Lính".
# Chạy: blender.exe -b -P dung_fps.py -- <thư mục ra> <V1|V2> [--render]
# MẪU trong skill blender-tham-chieu-seedance. Hình nộm khối + DẤU HƯỚNG (tam giác xanh lá trước, ô vuông đỏ sau).
# --sach: bản gửi Seedance, tắt mọi hiệu ứng. Nhớ chỉnh màu trời (world.color) theo cảnh thật (đêm = tối).
# Blender chỉ chốt vị trí, số lượng và đường đi của MẮT NGƯỜI LÍNH. Động tác và cú nổ tả bằng prompt.
# Hướng: quân ta tiến về +x. Ụ phòng thủ địch ở x≈150. Mecha địch đến từ +x.
import bpy, bmesh, math, random, sys, os
from mathutils import Vector

ARGS = sys.argv[sys.argv.index("--") + 1:]
OUT, PART = ARGS[0], ARGS[1]
SACH = "--sach" in ARGS  # bản gửi Seedance: KHÔNG có hiệu ứng nào (nổ, đạn, mảnh vỡ, khói, lửa nòng, phản lực)
DEM = "--dem" in ARGS    # cảnh ban đêm: nền trời tối, để Seedance không chép trời sáng
FPS = 24
DUR = {"V1": 14.0, "V2": 29.5}[PART]
def F(t): return int(round(t * FPS)) + 1
EPS = 1.0 / FPS + 0.001
PI, H = math.pi, math.pi / 2

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.context.preferences.edit.keyframe_new_interpolation_type = 'LINEAR'
sc = bpy.context.scene
sc.render.fps = FPS
sc.frame_start, sc.frame_end = 1, F(DUR) - 1

def mat(name, rgb):
    m = bpy.data.materials.get(name) or bpy.data.materials.new(name)
    m.diffuse_color = (*rgb, 1); return m
def mesh_cube():
    me = bpy.data.meshes.new("cube"); bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1.0); bm.to_mesh(me); bm.free(); return me
def mesh_sphere():
    me = bpy.data.meshes.new("sph"); bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=2, radius=0.5); bm.to_mesh(me); bm.free(); return me
def mesh_cone():
    me = bpy.data.meshes.new("cone"); bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=10, radius1=0.0, radius2=0.6, depth=1.0)
    bmesh.ops.translate(bm, verts=bm.verts, vec=(0, 0, -0.5)); bm.to_mesh(me); bm.free(); return me
def put(name, me, m, parent=None, loc=(0, 0, 0), scale=(1, 1, 1), rot=(0, 0, 0)):
    o = bpy.data.objects.new(name, me); sc.collection.objects.link(o)
    if m: me.materials.append(m)
    o.parent = parent; o.location = loc; o.scale = scale; o.rotation_euler = rot; return o
def box(name, size, loc, m, parent=None, rot=(0, 0, 0)): return put(name, mesh_cube(), m, parent, loc, size, rot)
def empty(name, loc=(0, 0, 0), parent=None, rot=(0, 0, 0)):
    o = bpy.data.objects.new(name, None); sc.collection.objects.link(o); o.parent = parent; o.location = loc; o.rotation_euler = rot; return o
def keys(o, path, pts):
    for t, v in pts: setattr(o, path, v); o.keyframe_insert(path, frame=F(t))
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
        for ff, s in ((f - 1, (0, 0, 0)), (f, on), (f + hold, (0, 0, 0))): o.scale = s; o.keyframe_insert("scale", frame=ff)
def frange(a, b, step):
    out = []; x = a
    while x < b - 1e-9: out.append(round(x, 3)); x += step
    return out
def boom(name, t, pos, r, dur, m):
    if SACH: return
    o = put(name, mesh_sphere(), m, None, pos, (0, 0, 0)); d = 2 * r
    keys(o, "scale", [(0, (0, 0, 0)), (t - EPS, (0, 0, 0)), (t, (d * .3,) * 3), (t + dur * .35, (d,) * 3), (t + dur, (0, 0, 0))]); return o
def tracer(name, t, a, b, dur, m, w=0.12):
    if SACH: return
    a, b = Vector(a), Vector(b); d = b - a; L = max(2.0, d.length * .12)
    o = box(name, (L, w, w), a, m); o.rotation_euler = d.to_track_quat('X', 'Z').to_euler()
    keys(o, "location", [(t, tuple(a)), (t + dur, tuple(b))])
    keys(o, "scale", [(0, (0, 0, 0)), (t - EPS, (0, 0, 0)), (t, (L, w, w)), (t + dur, (L, w, w)), (t + dur + EPS, (0, 0, 0))])
def burst(name, t, pos, n, speed, dur, m, size, up=0.6):
    if SACH: return
    p0 = Vector(pos)
    for k in range(n):
        v = Vector((random.uniform(-1, 1), random.uniform(-1, 1), random.uniform(0.2, 1) * up)).normalized() * speed * random.uniform(0.5, 1.2)
        s = size * random.uniform(0.5, 1.4); o = put(f"{name}{k}", mesh_cube(), m, None, tuple(p0), (0, 0, 0))
        pts = []
        for a in (0, 0.35, 0.7, 1.0):
            tt = a * dur; q = p0 + v * tt + Vector((0, 0, -4.9 * tt * tt)); q.z = max(q.z, 0.05); pts.append((t + tt, tuple(q)))
        keys(o, "location", [(0, tuple(p0)), (t - EPS, tuple(p0))] + pts)
        keys(o, "scale", [(0, (0, 0, 0)), (t - EPS, (0, 0, 0)), (t, (s, s, s)), (t + dur * .8, (s, s, s)), (t + dur, (0, 0, 0))])
        keys(o, "rotation_euler", [(t, (0, 0, 0)), (t + dur, (random.uniform(-6, 6), random.uniform(-6, 6), 0))])

# ---------- màu (nền sáng trơn, chỉ để định vị) ----------
GROUND = mat("dat", (0.55, 0.55, 0.53)); CRATER = mat("ho_bom", (0.42, 0.40, 0.37))
WALLC = mat("be_tong", (0.70, 0.69, 0.66)); BUNKER = mat("u_phong_thu", (0.45, 0.45, 0.47))
FACE = mat("mat_ve", (0.05, 0.05, 0.05))
ALLY = mat("mecha_ta", (0.92, 0.92, 0.90)); ALLY_T = mat("mecha_ta_vien", (0.55, 0.58, 0.62))
ENEMY = mat("mecha_dich", (0.18, 0.18, 0.2)); ENEMY_T = mat("mecha_dich_vien", (0.45, 0.12, 0.12))
SOLD = mat("linh_ta", (0.78, 0.79, 0.78)); GUNM = mat("sung", (0.25, 0.25, 0.27))
FIRE = mat("lua", (1.0, 0.45, 0.08)); FLASH = mat("chop", (1.0, 0.9, 0.4)); SPARK = mat("tialua", (1.0, 0.95, 0.6))
TRACE_E = mat("dan_dich", (1.0, 0.3, 0.1)); TRACE_W = mat("dan_ta", (0.3, 0.8, 1.0))
DEBRIS = mat("dat_da", (0.35, 0.30, 0.26)); JET = mat("lua_dong_co", (0.5, 0.8, 1.0)); DUST = mat("khoi", (0.6, 0.6, 0.62))
world = bpy.data.worlds.new("nen"); world.color = (0.03, 0.03, 0.04) if DEM else (0.86, 0.87, 0.88); sc.world = world

# ---------- hình nộm KHỐI có MẶT ----------
def mesh_tri():  # tam giác đứng trong mặt phẳng YZ, mũi chỉ lên
    me = bpy.data.meshes.new("tri"); bm = bmesh.new()
    v = [bm.verts.new(p) for p in ((0, -0.5, -0.45), (0, 0.5, -0.45), (0, 0, 0.55))]
    bm.faces.new(v); bm.to_mesh(me); bm.free(); return me
MARK_F = mat("dau_truoc_tam_giac_xanh_la", (0.1, 0.95, 0.15)); MARK_B = mat("dau_sau_vuong_do", (0.95, 0.05, 0.05))
def marks(parent, name, x_front, x_back, z, size):
    """DẤU HƯỚNG (luật cứng): tam giác XANH LÁ ở ngực = mặt trước (+x), ô vuông ĐỎ ở lưng = mặt sau (-x).
    Prompt PHẢI giải thích hai dấu này cho Seedance (xem SKILL.md)."""
    put(name + "_dau_truoc", mesh_tri(), MARK_F, parent, (x_front, 0, z), (1, size, size))
    box(name + "_dau_sau", (0.05, size * .8, size * .8), (x_back, 0, z), MARK_B, parent)

def soldier(name, loc, yaw=0.0):
    R = empty(name, loc, rot=(0, 0, yaw))
    box(name + "_than", (0.45, 0.55, 1.35), (0, 0, 0.75), SOLD, R)
    box(name + "_dau", (0.3, 0.3, 0.3), (0, 0, 1.6), SOLD, R); marks(R, name, 0.24, -0.24, 1.05, 0.35)
    box(name + "_sung", (0.9, 0.08, 0.1), (0.45, -0.2, 1.2), GUNM, R)
    return R

def mech(name, loc, yaw, body, trim, gun=True):
    R = empty(name, loc, rot=(0, 0, yaw)); J = {"root": R}
    box(name + "_chan", (2.0, 3.4, 7.2), (0, 0, 3.6), trim, R)
    T = empty(name + "_than_goc", (0, 0, 7.2), R); J["torso"] = T
    box(name + "_than", (3.2, 4.6, 5.0), (0, 0, 2.5), body, T)
    box(name + "_dau", (2.0, 1.8, 1.7), (0.2, 0, 5.9), body, T); marks(T, name, 1.62, -1.62, 2.8, 2.4)
    for side, sy in (("L", 1), ("R", -1)):
        A = empty(f"{name}_vai{side}", (0, sy * 3.0, 4.2), T); J["arm" + side] = A
        box(f"{name}_tay{side}", (1.4, 1.3, 6.0), (0, 0, -2.6), trim, A)
        if gun and side == "R":
            g = box(name + "_sung", (6.5, 1.0, 1.0), (2.8, 0, -5.2), GUNM, A); J["gun"] = g
            fl = put(name + "_lua_nong", mesh_sphere(), FLASH, A, (6.4, 0, -5.2), (0, 0, 0)); J["flash"] = fl
    jet = put(name + "_phut", mesh_cone(), JET, T, (-2.2, 0, 1.0), (0, 0, 0)); J["jet"] = jet
    return J

def jet_on(J, spans):
    if SACH: return
    pts = [(0, (0, 0, 0))]
    for a, b in spans: pts += [(a - EPS, (0, 0, 0)), (a, (1.8, 1.8, 4)), (b, (1.8, 1.8, 4)), (b + EPS, (0, 0, 0))]
    keys(J["jet"], "scale", pts)

# ---------- máy quay = mắt người lính ----------
cd = bpy.data.cameras.new("Mat"); cd.clip_end = 3000; cd.clip_start = 0.05; cd.sensor_width = 36; cd.lens = 20
cam = bpy.data.objects.new("Mat", cd); sc.collection.objects.link(cam); sc.camera = cam
# súng của nhân vật chính gắn vào máy quay (góc dưới phải) + tia chớp đầu nòng
GUN = box("sung_nhan_vat", (0.09, 0.11, 0.75), (0.30, -0.26, -0.75), GUNM, cam)
GUNF = put("lua_sung_nhan_vat", mesh_sphere(), FLASH, cam, (0.30, -0.22, -1.2), (0, 0, 0))
HANDS = [box(f"tay_nhan_vat{s}", (0.16, 0.22, 0.12), (0.2 * s, -1.0, -0.6), SOLD, cam) for s in (-1, 1)]

def run_eye(path, look, bob_spans=(), shake=None):
    """path(t)->vị trí mắt; look(t)->điểm nhìn; bob_spans: (t0,t1,độ nhún) khi chạy; shake(t)->độ rung."""
    random.seed(5)
    for f in range(sc.frame_start, sc.frame_end + 1):
        t = (f - 1) / FPS; p = Vector(path(t)); q = Vector(look(t))
        for a, b, amp in bob_spans:
            if a <= t < b: p.z += amp * abs(math.sin(t * 2 * PI * 1.6)); q.z += amp * 0.5 * math.sin(t * 2 * PI * 1.6); p.y += amp * .4 * math.sin(t * PI * 1.6)
        s = shake(t) if shake else 0
        p += Vector((random.gauss(0, s), random.gauss(0, s), random.gauss(0, s))); q += Vector((random.gauss(0, s * 3), random.gauss(0, s * 3), random.gauss(0, s * 3)))
        cam.location = p; cam.rotation_euler = (q - p).to_track_quat('-Z', 'Y').to_euler()
        cam.keyframe_insert("location", frame=f); cam.keyframe_insert("rotation_euler", frame=f)

def labels(SHOTS):
    with open(os.path.join(OUT, f"nhan_{PART}.txt"), "w", encoding="utf-8") as fh:
        for a, b, n in SHOTS: fh.write(f"{a:.2f}\t{b:.2f}\t{n}\n")

# ---------- chiến trường chung ----------
box("mat_dat", (900, 900, 0.2), (60, 0, -0.1), GROUND)
random.seed(2)
for i in range(40):  # hố bom
    x, y, r = random.uniform(-30, 140), random.uniform(-70, 70), random.uniform(3, 8)
    box(f"ho{i}", (r, r * .8, 0.25), (x, y, 0.02), CRATER, rot=(0, 0, random.uniform(0, 3)))
for i in range(5):  # ụ phòng thủ địch
    y = -60 + i * 30; box(f"u{i}", (10, 14, 6), (150, y, 3), BUNKER); box(f"khe_u{i}", (0.3, 8, 0.8), (144.9, y, 4.2), FACE)
for i in range(14):  # tường đổ rải rác
    x, y = random.uniform(5, 120), random.uniform(-60, 60)
    if abs(x - 28) < 6 and abs(y) < 8: continue
    box(f"tuong_do{i}", (1, random.uniform(4, 9), random.uniform(1.2, 3)), (x, y, 0.8), WALLC, rot=(0, 0, random.uniform(-0.6, 0.6)))

exec(open(os.path.join(os.path.dirname(__file__), f"canh_{PART}.py"), encoding="utf-8").read())

r = sc.render; r.engine = 'BLENDER_WORKBENCH'
r.resolution_x, r.resolution_y, r.resolution_percentage = 960, 540, 100
r.image_settings.file_format = 'PNG'; r.filepath = os.path.join(OUT, f"frames_{PART}" + ("_sach" if SACH else ""), "f_")
shd = sc.display.shading; shd.light = 'STUDIO'; shd.color_type = 'MATERIAL'
shd.show_shadows = True; shd.show_cavity = True; shd.show_object_outline = True; shd.background_type = 'WORLD'
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, f"canh_{PART}.blend"))
if "--render" in ARGS: bpy.ops.render.render(animation=True)
