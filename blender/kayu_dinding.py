# Ubah dinding polos menjadi papan kayu vertikal (material prosedural, Blender 5.x).
#
# Cara pakai: tab Scripting > Open > pilih file ini > Run Script (Alt+P).
# Aman dijalankan berulang. Material asli disimpan sebagai "<nama>_asli"
# (fake user), jadi bisa dikembalikan lewat slot material kapan saja.
#
# Semua pola dibuat di node group "Papan Kayu", jadi lebar papan, skala serat,
# dan warna bisa diubah langsung di Shader Editor tanpa menjalankan skrip lagi.
# Pola memakai koordinat dunia: papan di potongan dinding atas/bawah jendela
# tetap segaris dengan papan di sebelahnya.

import bpy

# material yang diubah -> (warna terang, warna gelap, warna celah), nilai linear
TARGET = {
    "wall": ((0.30, 0.14, 0.060), (0.11, 0.045, 0.018), (0.02, 0.010, 0.005)),
    # Hapus tanda # di bawah untuk ikut mengganti tekstur gambar pada gebyok.
    # "gebyok": ((0.26, 0.11, 0.045), (0.09, 0.035, 0.014), (0.02, 0.010, 0.005)),
}
LEBAR_PAPAN = 0.20     # m
SKALA_SERAT = 6.0
CELAH = 0.025          # lebar celah antar papan, relatif terhadap lebar papan
KEKASARAN = 0.6
BUMP = 0.35

GRUP = "Papan Kayu"


def sock(node, name, out=False, kind=None):
    names = {name, "Factor", "Fac"} if name in ("Fac", "Factor") else {name}  # Blender 5 ganti Fac -> Factor
    for s in (node.outputs if out else node.inputs):
        if s.name in names and (kind is None or s.type == kind) and s.enabled:
            return s
    raise KeyError(f"{node.name}: socket {name}")


def math(nodes, op, loc, a=None, b=None):
    n = nodes.new("ShaderNodeMath")
    n.operation = op
    n.location = loc
    if a is not None:
        n.inputs[0].default_value = a
    if b is not None:
        n.inputs[1].default_value = b
    return n


def mix(nodes, blend, loc):
    n = nodes.new("ShaderNodeMix")
    n.data_type = "RGBA"
    n.blend_type = blend
    n.location = loc
    return n


def buat_grup():
    ng = bpy.data.node_groups.get(GRUP)
    if ng is not None:
        bpy.data.node_groups.remove(ng)
    ng = bpy.data.node_groups.new(GRUP, "ShaderNodeTree")
    itf = ng.interface
    s = itf.new_socket("Lebar Papan", in_out="INPUT", socket_type="NodeSocketFloat"); s.default_value = LEBAR_PAPAN; s.min_value = 0.01
    s = itf.new_socket("Skala Serat", in_out="INPUT", socket_type="NodeSocketFloat"); s.default_value = SKALA_SERAT
    s = itf.new_socket("Celah", in_out="INPUT", socket_type="NodeSocketFloat"); s.default_value = CELAH; s.min_value = 0.0; s.max_value = 0.5
    itf.new_socket("Warna Terang", in_out="INPUT", socket_type="NodeSocketColor")
    itf.new_socket("Warna Gelap", in_out="INPUT", socket_type="NodeSocketColor")
    itf.new_socket("Warna Celah", in_out="INPUT", socket_type="NodeSocketColor")
    itf.new_socket("Warna", in_out="OUTPUT", socket_type="NodeSocketColor")
    itf.new_socket("Tinggi", in_out="OUTPUT", socket_type="NodeSocketFloat")

    N, L = ng.nodes, ng.links.new
    gi = N.new("NodeGroupInput"); gi.location = (-1600, 0)
    go = N.new("NodeGroupOutput"); go.location = (900, 0)

    # Koordinat mendatar sepanjang dinding: x dunia untuk dinding yang menghadap
    # sumbu Y, y dunia untuk dinding yang menghadap sumbu X.
    geo = N.new("ShaderNodeNewGeometry"); geo.location = (-1600, -300)
    pos = N.new("ShaderNodeSeparateXYZ"); pos.location = (-1400, -250)
    nrm = N.new("ShaderNodeSeparateXYZ"); nrm.location = (-1400, -450)
    L(sock(geo, "Position", True), pos.inputs[0])
    L(sock(geo, "True Normal", True), nrm.inputs[0])
    ax = math(N, "ABSOLUTE", (-1200, -400)); L(nrm.outputs["X"], ax.inputs[0])
    ay = math(N, "ABSOLUTE", (-1200, -500)); L(nrm.outputs["Y"], ay.inputs[0])
    hx = math(N, "MULTIPLY", (-1000, -250)); L(pos.outputs["X"], hx.inputs[0]); L(ay.outputs[0], hx.inputs[1])
    hy = math(N, "MULTIPLY", (-1000, -400)); L(pos.outputs["Y"], hy.inputs[0]); L(ax.outputs[0], hy.inputs[1])
    h = math(N, "ADD", (-850, -300)); L(hx.outputs[0], h.inputs[0]); L(hy.outputs[0], h.inputs[1])

    # Indeks papan dan posisi di dalam papan (0..1).
    u = math(N, "DIVIDE", (-700, -300)); L(h.outputs[0], u.inputs[0]); L(gi.outputs["Lebar Papan"], u.inputs[1])
    idx = math(N, "FLOOR", (-550, -200)); L(u.outputs[0], idx.inputs[0])
    frac = math(N, "SUBTRACT", (-550, -350)); L(u.outputs[0], frac.inputs[0]); L(idx.outputs[0], frac.inputs[1])
    inv = math(N, "SUBTRACT", (-400, -450), a=1.0); L(frac.outputs[0], inv.inputs[1])
    tepi = math(N, "MINIMUM", (-250, -400)); L(frac.outputs[0], tepi.inputs[0]); L(inv.outputs[0], tepi.inputs[1])
    alur = N.new("ShaderNodeMapRange"); alur.location = (-100, -400)
    alur.interpolation_type = "SMOOTHSTEP"
    L(tepi.outputs[0], alur.inputs["Value"])
    alur.inputs["From Min"].default_value = 0.0
    L(gi.outputs["Celah"], alur.inputs["From Max"])

    # Nilai acak per papan: menggeser serat dan mengubah terang-gelap papan.
    acak = N.new("ShaderNodeTexWhiteNoise"); acak.location = (-400, -150)
    acak.noise_dimensions = "1D"
    L(idx.outputs[0], acak.inputs["W"])
    geser = math(N, "MULTIPLY", (-250, -100), b=37.0); L(sock(acak, "Value", True), geser.inputs[0])

    # Serat kayu: pita gelombang searah papan, diregangkan secara vertikal.
    vec = N.new("ShaderNodeCombineXYZ"); vec.location = (-100, 50)
    vx = math(N, "ADD", (-250, 100)); L(h.outputs[0], vx.inputs[0]); L(geser.outputs[0], vx.inputs[1])
    vz = math(N, "MULTIPLY", (-250, 250), b=0.12); L(pos.outputs["Z"], vz.inputs[0])
    L(vx.outputs[0], vec.inputs["X"]); L(geser.outputs[0], vec.inputs["Y"]); L(vz.outputs[0], vec.inputs["Z"])
    wave = N.new("ShaderNodeTexWave"); wave.location = (100, 150)
    wave.wave_type = "BANDS"; wave.bands_direction = "X"; wave.wave_profile = "SIN"
    L(vec.outputs[0], wave.inputs["Vector"])
    L(gi.outputs["Skala Serat"], wave.inputs["Scale"])
    wave.inputs["Distortion"].default_value = 7.0
    wave.inputs["Detail"].default_value = 3.0
    wave.inputs["Detail Scale"].default_value = 1.5
    noise = N.new("ShaderNodeTexNoise"); noise.location = (100, -50)
    L(vec.outputs[0], noise.inputs["Vector"])
    noise.inputs["Scale"].default_value = 3.0
    serat = N.new("ShaderNodeMapRange"); serat.location = (300, 150)
    L(sock(wave, "Fac", True), serat.inputs["Value"])
    serat.inputs["From Min"].default_value = 0.15
    serat.inputs["From Max"].default_value = 0.95
    fak = math(N, "MULTIPLY", (450, 150)); L(serat.outputs["Result"], fak.inputs[0]); L(sock(noise, "Fac", True), fak.inputs[1])
    fak.use_clamp = True

    warna = mix(N, "MIX", (600, 200))
    L(fak.outputs[0], warna.inputs["Factor"])
    L(gi.outputs["Warna Gelap"], sock(warna, "A", kind="RGBA"))
    L(gi.outputs["Warna Terang"], sock(warna, "B", kind="RGBA"))
    terang = math(N, "MULTIPLY_ADD", (450, -150), b=0.45); L(sock(acak, "Value", True), terang.inputs[0]); terang.inputs[2].default_value = 0.75
    variasi = mix(N, "MULTIPLY", (750, 100)); variasi.inputs["Factor"].default_value = 1.0
    L(sock(warna, "Result", True, "RGBA"), sock(variasi, "A", kind="RGBA"))
    L(terang.outputs[0], sock(variasi, "B", kind="RGBA"))
    akhir = mix(N, "MIX", (900, 150))
    L(alur.outputs["Result"], akhir.inputs["Factor"])
    L(gi.outputs["Warna Celah"], sock(akhir, "A", kind="RGBA"))
    L(sock(variasi, "Result", True, "RGBA"), sock(akhir, "B", kind="RGBA"))
    go.location = (1100, 0)
    L(sock(akhir, "Result", True, "RGBA"), go.inputs["Warna"])

    tinggi = math(N, "MULTIPLY_ADD", (900, -200), b=0.12)
    L(fak.outputs[0], tinggi.inputs[0]); L(alur.outputs["Result"], tinggi.inputs[2])
    L(tinggi.outputs[0], go.inputs["Tinggi"])
    return ng


def ubah_material(nama, warna, ng):
    mat = bpy.data.materials.get(nama)
    if mat is None:
        print(f"lewati: material {nama} tidak ada")
        return
    if bpy.data.materials.get(f"{nama}_asli") is None:
        cadangan = mat.copy()
        cadangan.name = f"{nama}_asli"
        cadangan.use_fake_user = True
    if mat.node_tree is None:
        mat.use_nodes = True
    N = mat.node_tree.nodes
    N.clear()
    out = N.new("ShaderNodeOutputMaterial"); out.location = (500, 0)
    bsdf = N.new("ShaderNodeBsdfPrincipled"); bsdf.location = (150, 0)
    bsdf.inputs["Roughness"].default_value = KEKASARAN
    g = N.new("ShaderNodeGroup"); g.location = (-250, 0)
    g.node_tree = ng
    for sname, col in zip(("Warna Terang", "Warna Gelap", "Warna Celah"), warna):
        g.inputs[sname].default_value = (*col, 1.0)
    bump = N.new("ShaderNodeBump"); bump.location = (-20, -250)
    bump.inputs["Strength"].default_value = BUMP
    bump.inputs["Distance"].default_value = 0.01
    L = mat.node_tree.links.new
    L(g.outputs["Warna"], bsdf.inputs["Base Color"])
    L(g.outputs["Tinggi"], bump.inputs["Height"])
    L(bump.outputs["Normal"], bsdf.inputs["Normal"])
    L(bsdf.outputs["BSDF"], out.inputs["Surface"])
    mat.diffuse_color = (*warna[0], 1.0)
    print(f"material {nama}: papan kayu")


ng = buat_grup()
for nama, warna in TARGET.items():
    ubah_material(nama, warna, ng)
