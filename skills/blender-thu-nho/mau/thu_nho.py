# Hiệu ứng mô hình thu nhỏ (tilt-shift) cho video có sẵn — Blender 5.2 Compositor, chạy nền:
#   blender -b --factory-startup --python thu_nho.py -- <video vào> <thư mục khung ra> [khung_đầu khung_cuối]
# Theo video hướng dẫn "Create Simple Miniature Effect Blender 4.3": làm nét + đậm bóng,
# giữ nét một dải ngang ở giữa (Box Mask làm mềm), mờ phần trên/dưới, tăng màu.
import bpy, sys

argv = sys.argv[sys.argv.index("--") + 1:]
VAO, RA = argv[0], argv[1]
DAU = int(argv[2]) if len(argv) > 2 else 1
CUOI = int(argv[3]) if len(argv) > 3 else None

# Thông số chỉnh tay
SHARPEN = 0.08          # Diamond Sharpen (video gợi ý ~0,3)
SHADOW = 0.05           # Shadow (0,1–0,2)
DAI_Y, DAI_CAO = 0.50, 0.30   # dải giữ nét: vị trí giữa và chiều cao (tỉ lệ khung)
MEM_MASK = 220          # làm mềm viền dải (pixel, ảnh 1080p)
MO = 12                 # độ mờ phần trên/dưới (pixel)
BAO_HOA, TUONG_PHAN = 1.08, 3.0

sc = bpy.context.scene
img = bpy.data.images.load(VAO)
img.source = 'MOVIE'
so_khung = img.frame_duration
W, H = img.size
sc.render.resolution_x, sc.render.resolution_y = W, H
sc.render.resolution_percentage = 100
sc.render.fps = 30
sc.frame_start = DAU
sc.frame_end = CUOI or so_khung
sc.view_settings.view_transform = 'Standard'   # giữ đúng màu gốc
sc.view_settings.look = 'None'
sc.render.image_settings.file_format = 'PNG'
sc.render.filepath = RA.rstrip("/\\") + "/"
sc.render.engine = 'BLENDER_WORKBENCH'
cam = bpy.data.objects.new("Cam", bpy.data.cameras.new("Cam"))
sc.collection.objects.link(cam)
sc.camera = cam

t = bpy.data.node_groups.new("ThuNho", "CompositorNodeTree")
t.interface.new_socket("Image", in_out='OUTPUT', socket_type='NodeSocketColor')
sc.compositing_node_group = t
N, L = t.nodes, t.links

nguon = N.new("CompositorNodeImage"); nguon.image = img
nguon.frame_duration = so_khung; nguon.frame_start = 1

net = N.new("CompositorNodeFilter")
net.inputs["Type"].default_value = "Diamond Sharpen"
net.inputs["Factor"].default_value = SHARPEN
bong = N.new("CompositorNodeFilter")
bong.inputs["Type"].default_value = "Shadow"
bong.inputs["Factor"].default_value = SHADOW
L.new(nguon.outputs["Image"], net.inputs["Image"])
L.new(net.outputs["Image"], bong.inputs["Image"])

mau = N.new("CompositorNodeHueSat")
mau.inputs["Saturation"].default_value = BAO_HOA
tp = N.new("CompositorNodeBrightContrast")
tp.inputs["Contrast"].default_value = TUONG_PHAN
L.new(bong.outputs["Image"], mau.inputs["Image"])
L.new(mau.outputs["Image"], tp.inputs["Image"])

mo = N.new("CompositorNodeBlur")
mo.inputs["Size"].default_value = (MO, MO)
L.new(tp.outputs["Image"], mo.inputs["Image"])

hop = N.new("CompositorNodeBoxMask")
hop.inputs["Position"].default_value = (0.5, DAI_Y)
hop.inputs["Size"].default_value = (2.0, DAI_CAO)
mem = N.new("CompositorNodeBlur")
mem.inputs["Size"].default_value = (0, MEM_MASK)
L.new(hop.outputs["Mask"], mem.inputs["Image"])

tron = N.new("ShaderNodeMix"); tron.data_type = 'RGBA'
L.new(mem.outputs["Image"], tron.inputs[0])          # Factor: 1 = giữ nét
L.new(mo.outputs["Image"], tron.inputs[6])           # A: bản mờ
L.new(tp.outputs["Image"], tron.inputs[7])           # B: bản nét
ra = N.new("NodeGroupOutput")
L.new(tron.outputs[2], ra.inputs[0])

print("THU_NHO: %dx%d, khung %d-%d" % (W, H, sc.frame_start, sc.frame_end))
bpy.ops.render.render(animation=True)
print("THU_NHO: xong")
