# Thử một cái cây low-poly kiểu "mô hình thu nhỏ" (màu trơn, ánh sáng mềm) — Blender 5.2, chạy nền:
#   blender -b --factory-startup --python cay.py -- <ảnh ra.png>
import bpy, bmesh, sys, random, math
from mathutils import Vector

RA = sys.argv[sys.argv.index("--") + 1]
random.seed(7)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene

NEN = (0.36, 0.50, 0.25)   # xanh pastel cho nền và mặt đất

def vat_lieu(ten, mau, nham=0.8):
    m = bpy.data.materials.new(ten)
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*mau, 1)
    b.inputs["Roughness"].default_value = nham
    return m

def lam_phang(ob):
    for p in ob.data.polygons:
        p.use_smooth = False

def khoi_la(ten, vi_tri, co, mau, rung=0.05):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=1, location=vi_tri)
    ob = bpy.context.object; ob.name = ten
    bm = bmesh.new(); bm.from_mesh(ob.data)
    for v in bm.verts:
        v.co = Vector((v.co.x * co[0], v.co.y * co[1], v.co.z * co[2]))
        v.co += Vector([random.uniform(-rung, rung) for _ in range(3)])
    bm.to_mesh(ob.data); bm.free()
    lam_phang(ob)
    ob.data.materials.append(mau)
    return ob

# Thân cây
than = vat_lieu("Than", (0.93, 0.90, 0.84))
bpy.ops.mesh.primitive_cylinder_add(vertices=6, radius=0.09, depth=0.9, location=(0, 0, 0.45))
ob = bpy.context.object; lam_phang(ob); ob.data.materials.append(than)

# Tán lá: một khối chính cao, hai khối phụ — kiểu cây trong video hướng dẫn
la1 = vat_lieu("La1", (0.07, 0.30, 0.05))
la2 = vat_lieu("La2", (0.13, 0.42, 0.07))
khoi_la("TanChinh", (0, 0, 1.70), (0.55, 0.55, 1.15), la1)
khoi_la("TanPhai", (0.42, -0.18, 1.15), (0.40, 0.40, 0.62), la2)
khoi_la("TanTrai", (-0.36, 0.22, 1.30), (0.34, 0.34, 0.55), la2)

# Mặt đất cùng màu nền để cây như đặt trên bàn
dat = vat_lieu("Dat", NEN, 0.95)
bpy.ops.mesh.primitive_plane_add(size=40)
bpy.context.object.data.materials.append(dat)

# Ánh sáng mềm: mặt trời góc rộng + bầu trời cùng tông nền
bpy.ops.object.light_add(type='SUN', rotation=(math.radians(50), math.radians(10), math.radians(-35)))
sun = bpy.context.object.data
sun.energy = 2.6; sun.angle = math.radians(12); sun.color = (1.0, 0.97, 0.90)
w = bpy.data.worlds.new("Troi"); sc.world = w
w.node_tree.nodes["Background"].inputs["Color"].default_value = (*NEN, 1)
w.node_tree.nodes["Background"].inputs["Strength"].default_value = 0.8

# Camera nhìn hơi cao, có độ sâu trường ảnh nhẹ
cam_data = bpy.data.cameras.new("Cam"); cam_data.lens = 85
cam = bpy.data.objects.new("Cam", cam_data); sc.collection.objects.link(cam)
cam.location = (9.5, -11.3, 6.6)
huong = Vector((0, 0, 1.15)) - cam.location
cam.rotation_euler = huong.to_track_quat('-Z', 'Y').to_euler()
cam_data.dof.use_dof = True
cam_data.dof.focus_distance = huong.length
cam_data.dof.aperture_fstop = 2.8
sc.camera = cam

sc.render.engine = 'CYCLES'
sc.cycles.samples = 96
sc.cycles.use_denoising = True
sc.render.resolution_x, sc.render.resolution_y = 1600, 1200
sc.view_settings.view_transform = 'Standard'
sc.view_settings.look = 'Medium High Contrast'
sc.render.filepath = RA
bpy.ops.render.render(write_still=True)
print("CAY: xong", RA)
