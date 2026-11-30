# Pasang genteng 3D di semua atap joglo (Blender 5.x).
#
# Cara pakai: buka tab Scripting > Open > pilih file ini > Run Script (Alt+P).
# Aman dijalankan berulang: hasil sebelumnya dihapus lalu dibuat ulang.
#
# Genteng dibuat dari mesh objek "Plane" (genteng buatanmu). Objek master
# "genteng_master" memakai mesh yang sama, jadi kalau bentuk Plane diedit di
# Edit Mode, semua genteng di atap ikut berubah. Penataannya memakai Geometry
# Nodes (grup "Pasang Genteng"): tiap atap punya objek titik "genteng_<atap>"
# dan "wuwung_<atap>" yang menjadi anak objek atapnya.

import bpy
import bmesh
import math
from mathutils import Vector, Matrix

# ---------------------------------------------------------------- parameter
SUMBER = "Plane"          # objek genteng buatanmu (mesh satu genteng)
ATAP = {                  # objek atap hasil impor -> nama singkat
    "roof": "pendopo_bawah",
    "roof.001": "pendopo_atas",
    "roof.002": "dalem_bawah",
    "roof.003": "dalem_atas",
}
RASIO_KOLOM = 0.91        # jarak antar kolom / lebar genteng (sama dengan Array_x)
RASIO_BARIS = 0.80        # jarak antar baris / panjang genteng (genteng saling tumpang)
ANGKAT = 0.02             # tepi bawah genteng diangkat (m) agar menumpang baris di bawahnya
JARAK_ATAP = 0.012        # jarak genteng dari permukaan atap asli (m)
WUWUNG_PANJANG = 0.36     # panjang satu wuwung (genteng jurai)
WUWUNG_JARAK = 0.30       # jarak antar wuwung (tumpang 6 cm)
WUWUNG_R = (0.12, 0.105)  # jari-jari wuwung di ujung bawah / atas (meruncing)
WUWUNG_TURUN = 0.03       # wuwung diturunkan sedikit agar menutup ujung genteng
WARNA = ((0.30, 0.075, 0.032), (0.40, 0.115, 0.05))  # rentang warna terakota (linear)

KOLEKSI = "Genteng"
GRUP = "Pasang Genteng"


# ---------------------------------------------------------------- bantuan
def koleksi():
    col = bpy.data.collections.get(KOLEKSI)
    if col is None:
        col = bpy.data.collections.new(KOLEKSI)
        bpy.context.scene.collection.children.link(col)
    return col


def hapus_hasil_lama():
    for o in list(bpy.data.objects):
        if o.name.startswith(("genteng_", "wuwung_")):
            me = o.data if o.type == "MESH" else None
            bpy.data.objects.remove(o)
            if me is not None and me.users == 0 and me.name.startswith(("titik_", "wuwung")):
                bpy.data.meshes.remove(me)


def material_genteng():
    mat = bpy.data.materials.get("genteng")
    if mat is None:
        mat = bpy.data.materials.new("genteng")
    if mat.node_tree is None:
        mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["Roughness"].default_value = 0.75
    attr = nt.nodes.new("ShaderNodeAttribute")
    attr.attribute_type = "INSTANCER"   # nilai acak per genteng dari Geometry Nodes
    attr.attribute_name = "acak"
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].color = (*WARNA[0], 1)
    ramp.color_ramp.elements[1].color = (*WARNA[1], 1)
    nt.links.new(attr.outputs["Fac"], ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], bsdf.inputs["Base Color"])
    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    attr.location, ramp.location, bsdf.location, out.location = (-600, 0), (-350, 0), (0, 0), (300, 0)
    mat.diffuse_color = (*WARNA[1], 1)
    return mat


def grup_pasang():
    """Geometry Nodes: titik (+ atribut 'rot') -> instance objek genteng."""
    ng = bpy.data.node_groups.get(GRUP)
    if ng is not None:
        bpy.data.node_groups.remove(ng)
    ng = bpy.data.node_groups.new(GRUP, "GeometryNodeTree")
    ng.interface.new_socket("Geometry", in_out="INPUT", socket_type="NodeSocketGeometry")
    s_obj = ng.interface.new_socket("Genteng", in_out="INPUT", socket_type="NodeSocketObject")
    s_skala = ng.interface.new_socket("Skala", in_out="INPUT", socket_type="NodeSocketFloat")
    s_skala.default_value = 1.0
    s_skala.min_value = 0.0
    s_seed = ng.interface.new_socket("Seed Warna", in_out="INPUT", socket_type="NodeSocketInt")
    ng.interface.new_socket("Geometry", in_out="OUTPUT", socket_type="NodeSocketGeometry")

    n = ng.nodes
    gin = n.new("NodeGroupInput"); gin.location = (-800, 0)
    gout = n.new("NodeGroupOutput"); gout.location = (500, 0)
    info = n.new("GeometryNodeObjectInfo"); info.location = (-550, -150)
    info.transform_space = "ORIGINAL"
    rot = n.new("GeometryNodeInputNamedAttribute"); rot.location = (-550, -350)
    rot.data_type = "QUATERNION"
    rot.inputs["Name"].default_value = "rot"
    inst = n.new("GeometryNodeInstanceOnPoints"); inst.location = (-250, 0)
    rnd = n.new("FunctionNodeRandomValue"); rnd.location = (-250, -300)
    rnd.data_type = "FLOAT"
    store = n.new("GeometryNodeStoreNamedAttribute"); store.location = (150, 0)
    store.data_type = "FLOAT"
    store.domain = "INSTANCE"
    store.inputs["Name"].default_value = "acak"

    L = ng.links.new
    L(gin.outputs["Geometry"], inst.inputs["Points"])
    L(gin.outputs["Genteng"], info.inputs["Object"])
    L(info.outputs["Geometry"], inst.inputs["Instance"])
    L(rot.outputs["Attribute"], inst.inputs["Rotation"])
    L(gin.outputs["Skala"], inst.inputs["Scale"])
    L(gin.outputs["Seed Warna"], rnd.inputs["Seed"])
    L(inst.outputs["Instances"], store.inputs["Geometry"])
    L(rnd.outputs["Value"], store.inputs["Value"])
    L(store.outputs["Geometry"], gout.inputs["Geometry"])
    return ng, s_obj.identifier, s_seed.identifier


def master_genteng(mat, col):
    src = bpy.data.objects.get(SUMBER)
    if src is None or src.type != "MESH":
        raise RuntimeError(f'Objek "{SUMBER}" (genteng) tidak ditemukan')
    me = src.data
    if mat.name not in [m.name for m in me.materials if m]:
        me.materials.append(mat)
    o = bpy.data.objects.new("genteng_master", me)   # berbagi mesh dengan Plane
    col.objects.link(o)
    o.location = src.location + Vector((0, 1.2, 0))
    sol = src.modifiers.get("Solidify")
    m = o.modifiers.new("Solidify", "SOLIDIFY")
    m.thickness = sol.thickness if sol else 0.01
    m.offset = sol.offset if sol else -1.0
    o.hide_render = True
    o.hide_set(True)
    xs = [v.co for v in me.vertices]
    lebar = max(c.x for c in xs) - min(c.x for c in xs)
    panjang = max(c.y for c in xs) - min(c.y for c in xs)
    x0 = min(c.x for c in xs)
    y0 = min(c.y for c in xs)
    return o, lebar, panjang, Vector((x0, y0, 0))


def master_wuwung(mat, col, src):
    """Genteng bubungan setengah lingkaran yang meruncing (ujung bawah lebih lebar)."""
    me = bpy.data.meshes.new("wuwung")
    bm = bmesh.new()
    seg = 10
    rows = []
    for y, r in ((0.0, WUWUNG_R[0]), (WUWUNG_PANJANG, WUWUNG_R[1])):
        rows.append([bm.verts.new((r * math.cos(math.pi * i / seg), y, r * math.sin(math.pi * i / seg)))
                     for i in range(seg + 1)])
    for i in range(seg):
        bm.faces.new((rows[0][i], rows[0][i + 1], rows[1][i + 1], rows[1][i]))
    bm.normal_update()
    bm.to_mesh(me)
    bm.free()
    for p in me.polygons:
        p.use_smooth = True
    me.materials.append(mat)
    o = bpy.data.objects.new("wuwung_master", me)
    col.objects.link(o)
    o.location = src.location + Vector((0, 2.0, 0))
    m = o.modifiers.new("Solidify", "SOLIDIFY")
    m.thickness = 0.012
    m.offset = 1.0
    o.hide_render = True
    o.hide_set(True)
    return o


# ---------------------------------------------------------------- geometri atap
def bidang_atap(obj):
    """Kelompokkan segitiga atap per bidang miring -> daftar trapesium."""
    me = obj.data
    up = (obj.matrix_world.inverted().to_3x3() @ Vector((0, 0, 1))).normalized()
    grup = {}
    for p in me.polygons:
        n = p.normal.copy()
        if n.dot(up) < 0:
            n.negate()          # atap dua sisi: pakai normal yang menghadap ke atas
        key = tuple(round(c, 2) for c in n)
        g = grup.setdefault(key, {"n": n, "pts": {}})
        for vi in p.vertices:
            co = me.vertices[vi].co
            g["pts"][tuple(round(c, 4) for c in co)] = co.copy()
    bidang = []
    for g in grup.values():
        pts = sorted(g["pts"].values(), key=lambda c: c.dot(up))
        if len(pts) < 3:
            continue
        n = g["n"].normalized()
        bawah, atas = pts[:2], pts[-2:]
        B0, B1 = bawah
        e = (B1 - B0).normalized()
        s = n.cross(e)
        if s.dot(up) < 0:
            B0, B1 = B1, B0
            e = -e
            s = n.cross(e)
        u = lambda p: (p - B0).dot(e)
        v = lambda p: (p - B0).dot(s)
        T0, T1 = sorted(atas, key=u)
        bidang.append({"B0": B0, "B1": B1, "T0": T0, "T1": T1, "e": e, "s": s, "n": n,
                       "Lb": u(B1), "a": u(T0), "b": u(T1), "H": v(T0)})
    return bidang, up


def kuaternion(x, y, z):
    return Matrix((x, y, z)).transposed().to_quaternion()


def titik_genteng(bidang, lebar, panjang, asal):
    langkah_u = lebar * RASIO_KOLOM
    langkah_v = panjang * RASIO_BARIS
    alpha = math.asin(min(0.5, ANGKAT / panjang))
    hasil = []
    for f in bidang:
        e, s, n, H = f["e"], f["s"], f["n"], f["H"]
        s2 = s * math.cos(alpha) - n * math.sin(alpha)   # genteng sedikit miring
        n2 = n * math.cos(alpha) + s * math.sin(alpha)
        q = kuaternion(e, s2, n2)
        geser = -(e * asal.x + s2 * asal.y)              # titik asal mesh -> pojok genteng
        vs = []
        v = -0.04                                        # sedikit menjorok di cucuran
        while v + panjang < H:
            vs.append(v)
            v += langkah_v
        vs.append(max(H - panjang, -0.04))               # baris teratas rata dengan puncak
        for v in vs:
            vm = min(v + panjang / 2, H)
            uL = f["a"] * vm / H
            uR = f["Lb"] + (f["b"] - f["Lb"]) * vm / H
            k = max(1, math.ceil((uR - uL) / langkah_u))
            u0 = (uL + uR) / 2 - (k - 1) * langkah_u / 2
            for i in range(k):
                uc = u0 + i * langkah_u
                p = f["B0"] + e * (uc - lebar / 2) + s * v + n * (JARAK_ATAP + ANGKAT) + geser
                hasil.append((p, q))
    return hasil


def titik_wuwung(bidang):
    jurai = {}
    for f in bidang:
        for b, t in ((f["B0"], f["T0"]), (f["B1"], f["T1"])):
            key = tuple(sorted((tuple(round(c, 3) for c in b), tuple(round(c, 3) for c in t))))
            jurai.setdefault(key, {"b": b, "t": t, "n": []})["n"].append(f["n"])
    hasil = []
    for j in jurai.values():
        arah = j["t"] - j["b"]
        L = arah.length
        y = arah.normalized()
        z = sum(j["n"], Vector()).normalized()
        z = (z - y * z.dot(y)).normalized()
        x = y.cross(z)
        q = kuaternion(x, y, z)
        t = 0.0
        while t + WUWUNG_PANJANG * 0.5 < L:
            hasil.append((j["b"] + y * t - z * WUWUNG_TURUN, q))
            t += WUWUNG_JARAK
    return hasil


def objek_titik(nama, parent, data, col, ng, id_obj, id_seed, master, seed):
    me = bpy.data.meshes.new(f"titik_{nama}")
    me.vertices.add(len(data))
    me.vertices.foreach_set("co", [c for p, _ in data for c in p])
    attr = me.attributes.new("rot", "QUATERNION", "POINT")
    attr.data.foreach_set("value", [c for _, q in data for c in q])
    o = bpy.data.objects.new(nama, me)
    col.objects.link(o)
    o.parent = parent
    o.matrix_parent_inverse.identity()   # koordinat titik = koordinat lokal atap
    m = o.modifiers.new("Pasang Genteng", "NODES")
    m.node_group = ng
    set_input(m, id_obj, master)
    set_input(m, id_seed, seed)
    return o


def set_input(mod, ident, value):
    # Blender 5 memindahkan nilai input modifier ke mod.properties.inputs.
    props = getattr(mod, "properties", None)
    if props is not None and hasattr(props.inputs, ident):
        getattr(props.inputs, ident).value = value
    else:
        mod[ident] = value


# ---------------------------------------------------------------- utama
def main():
    if bpy.context.object and bpy.context.object.mode != "OBJECT":
        bpy.ops.object.mode_set(mode="OBJECT")
    hapus_hasil_lama()
    col = koleksi()
    mat = material_genteng()
    ng, id_obj, id_seed = grup_pasang()
    genteng, lebar, panjang, asal = master_genteng(mat, col)
    wuwung = master_wuwung(mat, col, bpy.data.objects[SUMBER])

    total = 0
    for i, (nama_obj, nama) in enumerate(ATAP.items()):
        atap = bpy.data.objects.get(nama_obj)
        if atap is None:
            print(f"lewati: objek {nama_obj} tidak ada")
            continue
        bidang, _ = bidang_atap(atap)
        tg = titik_genteng(bidang, lebar, panjang, asal)
        tw = titik_wuwung(bidang)
        objek_titik(f"genteng_{nama}", atap, tg, col, ng, id_obj, id_seed, genteng, i)
        objek_titik(f"wuwung_{nama}", atap, tw, col, ng, id_obj, id_seed, wuwung, 10 + i)
        total += len(tg)
        print(f"{nama}: {len(bidang)} bidang, {len(tg)} genteng, {len(tw)} wuwung")
    print(f"Selesai: {total} genteng terpasang")


main()
