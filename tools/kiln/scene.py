import bpy, bmesh, json, math, os, random, sys
from mathutils import Vector, Matrix

args = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
opt = dict(a.split("=") for a in args)
LAYOUT = opt.get("layout", "desk")
SCALE = float(opt.get("scale", "0.25"))
SAMPLES = int(opt.get("samples", "48"))
PASS = opt.get("pass", "base")
DIR = opt.get("dir", os.path.join(os.path.dirname(os.path.abspath(__file__)), "out"))
os.makedirs(DIR, exist_ok=True)
OUT = opt.get("out", f"{DIR}/{LAYOUT}-{PASS}.png")
random.seed(7)

def lin(h):
    h = h.lstrip("#")
    out = []
    for i in (0, 2, 4):
        c = int(h[i:i + 2], 16) / 255
        out.append(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4)
    return (*out, 1)

def desk():
    W, H = 16, 10
    t = []
    t.append(dict(id="panel", kind="panel", x=5, y=2.4, w=6, h=5.2, glaze="night"))
    for i, (d, x, y) in enumerate([("write", 1, 2.4), ("switch", 11, 2.4), ("keep", 1, 5), ("speak", 11, 5)]):
        t.append(dict(id=d, kind="door", x=x, y=y, w=4, h=2.6, glaze="clay"))
    top = [("layouts", 1, 3.5, "terra"), ("menus", 4.5, 3.5, "dark"), ("browser", 8, 3.5, "dark"), ("click", 11.5, 3.5, "terra")]
    for f, x, w, g in top:
        t.append(dict(id=f, kind="feature", x=x, y=1, w=w, h=1.4, glaze=g))
    bot = [("select", 1, 3.5, "dark"), ("meetings", 4.5, 3.5, "terra"), ("coach", 8, 3.5, "terra"), ("health", 11.5, 3.5, "dark")]
    for f, x, w, g in bot:
        t.append(dict(id=f, kind="feature", x=x, y=7.6, w=w, h=1.4, glaze=g))
    fill = []
    def run(x0, x1, y, h, widths, glazes):
        x, i = x0, 0
        while x < x1:
            w = widths[i % len(widths)]
            fill.append((x, y, w, h, glazes[i % len(glazes)]))
            x += w
            i += 1
    def row(y, h, parts):
        x = -4.5
        for part in parts:
            if isinstance(part[0], str):
                name, w = part
                t.append(dict(id=name, kind="bar", x=x, y=y, w=w, h=h, glaze="dark"))
            else:
                w, g = part
                fill.append((x, y, w, h, g))
            x += w
    row(0.15, 0.85, [(2, "dark"), (1.5, "gloss"), (2, "dark"), ("name", 2.4), (2.6, "dark"), (1.2, "terra"), (2.2, "dark"), (1.6, "gloss"), ("links", 4), (1.5, "dark"), (2.5, "dark"), (1.5, "gloss")])
    row(9, 0.75, [(1.5, "gloss"), (2.5, "dark"), (1.5, "dark"), ("made", 4.4), (2.2, "dark"), (1.4, "terra"), (3, "dark"), ("legal", 3), (2, "dark"), (1.5, "gloss"), (2, "dark")])
    run(-5, 20, -1.2, 1.35, [3, 2, 1.5, 3.5, 2, 2.5, 1.5, 3, 2], ["gloss", "dark", "dark", "dark", "gloss", "dark", "terra", "dark", "dark"])
    run(-4.5, 20, 9.75, 1.45, [2, 3, 2.5, 1.5, 2, 3.5, 2, 2.5], ["dark", "dark", "gloss", "dark", "terra", "dark", "dark", "gloss"])
    for x in (-1, 15):
        for (yy, hh, g) in ([(1, 1.4, "dark"), (2.4, 2.6, "gloss"), (5, 1.3, "terra"), (6.3, 1.3, "dark"), (7.6, 1.4, "dark")] if x < 0 else [(1, 1.4, "gloss"), (2.4, 1.3, "dark"), (3.7, 1.3, "terra"), (5, 2.6, "dark"), (7.6, 1.4, "dark")]):
            fill.append((x, yy, 2, hh, g))
        for (yy, hh, g) in [(1, 3, "dark"), (4, 2.5, "dark"), (6.5, 2.5, "gloss")]:
            fill.append((x - 2 if x < 0 else x + 2, yy, 2, hh, g))
        for (yy, hh, g) in [(1, 2, "gloss"), (3, 3.2, "dark"), (6.2, 2.8, "dark")] if x < 0 else [(1, 2.6, "dark"), (3.6, 2, "terra"), (5.6, 3.4, "dark")]:
            fill.append((x - 4 if x < 0 else x + 4, yy, 2, hh, g))
    run(-5.5, 20, -2.2, 1, [2, 3, 1.5, 2.5, 1, 3, 2, 1.5, 2.5], ["dark", "dark", "terra", "dark", "gloss", "dark", "dark", "gloss", "dark"])
    run(-5, 20, -3.4, 1.2, [3.5, 2, 2.5, 1.5, 3, 2, 1.5, 3], ["dark", "gloss", "dark", "dark", "dark", "terra", "dark", "gloss"])
    run(-5, 20, 11.2, 1, [1.5, 2.5, 3, 2, 1, 2.5, 3, 1.5, 2], ["gloss", "dark", "dark", "terra", "dark", "dark", "gloss", "dark", "dark"])
    run(-5.5, 20, 12.2, 1.2, [3, 2.5, 2, 3.5, 1.5, 2, 3, 2], ["dark", "dark", "gloss", "dark", "dark", "terra", "dark", "dark"])
    for i, (x, y, w, h, g) in enumerate(fill):
        t.append(dict(id=f"fill{i}", kind="fill", x=x, y=y, w=w, h=h, glaze=g))
    for tile in t:
        tile["x"] += 4
        tile["y"] += 3
    return 24, 16, t, dict(x=12, y=6.3, r=0.78)

def phone():
    W = 6
    t = []
    y = 0
    t.append(dict(id="panel", kind="panel", x=0.25, y=0.9, w=5.5, h=7.3, glaze="night"))
    y = 8.2
    for d in ["write", "switch", "keep", "speak"]:
        t.append(dict(id=d, kind="door", x=0.25, y=y, w=5.5, h=4.3, glaze="clay"))
        y += 4.3
    fs = [("layouts", "terra"), ("menus", "dark"), ("browser", "dark"), ("click", "terra"), ("select", "terra"), ("meetings", "dark"), ("coach", "dark"), ("health", "terra")]
    for i, (f, g) in enumerate(fs):
        t.append(dict(id=f, kind="feature", x=0.25 + (i % 2) * 2.75, y=y, w=2.75, h=2.3, glaze=g))
        if i % 2:
            y += 2.3
    H = y + 1.6
    t.append(dict(id="fill0", kind="fill", x=-1, y=-1, w=4.2, h=1.9, glaze="dark"))
    t.append(dict(id="fill1", kind="fill", x=3.2, y=-1, w=3.8, h=1.9, glaze="gloss"))
    t.append(dict(id="fill2", kind="fill", x=-1, y=y, w=3.6, h=3, glaze="gloss"))
    t.append(dict(id="fill3", kind="fill", x=2.6, y=y, w=4.4, h=3, glaze="dark"))
    t.append(dict(id="fill4", kind="fill", x=-1.75, y=0.9, w=2, h=y - 0.9, glaze="dark"))
    t.append(dict(id="fill5", kind="fill", x=5.75, y=0.9, w=2, h=y - 0.9, glaze="dark"))
    return W, H, t, dict(x=3, y=2.3, r=0.78)

def swatch():
    return 16, 10, [dict(id="panel", kind="panel", x=-3, y=-3, w=22, h=16, glaze=opt.get("glaze", "dark"))], dict(x=8, y=5, r=0.5)

W, H, tiles, star = desk() if LAYOUT == "desk" else swatch() if LAYOUT == "swatch" else phone()
json.dump(dict(w=W, h=H, tiles=[t for t in tiles if t["kind"] != "fill"], star=star), open(f"{DIR}/{LAYOUT}.json", "w"), indent=1)

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
col = scene.collection

def noise_bump(nt, links, bsdf, scale, strength, detail=6.0):
    tex = nt.nodes.new("ShaderNodeTexNoise")
    tex.inputs["Scale"].default_value = scale
    tex.inputs["Detail"].default_value = detail
    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = strength
    bump.inputs["Distance"].default_value = 0.02
    links.new(tex.outputs["Fac"], bump.inputs["Height"])
    links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])
    return tex

def material(name, base, rough, speck=None, bump=(40, 0.25), coat=0.0, wave=None, mottle=0.08):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    links = nt.links
    bsdf = nt.nodes["Principled BSDF"]
    bsdf.inputs["Roughness"].default_value = rough
    coord = nt.nodes.new("ShaderNodeTexCoord")
    big = nt.nodes.new("ShaderNodeTexNoise")
    big.inputs["Scale"].default_value = 0.9
    big.inputs["Detail"].default_value = 3
    links.new(coord.outputs["Object"], big.inputs["Vector"])
    ramp = nt.nodes.new("ShaderNodeMapRange")
    ramp.inputs["From Min"].default_value = 0.3
    ramp.inputs["From Max"].default_value = 0.7
    ramp.inputs["To Min"].default_value = 1 - mottle
    ramp.inputs["To Max"].default_value = 1 + mottle
    links.new(big.outputs["Fac"], ramp.inputs["Value"])
    mul = nt.nodes.new("ShaderNodeMixRGB")
    mul.blend_type = "MULTIPLY"
    mul.inputs["Fac"].default_value = 1
    mul.inputs["Color1"].default_value = lin(base)
    links.new(ramp.outputs["Result"], mul.inputs["Color2"])
    last = mul.outputs["Color"]
    if speck:
        vor = nt.nodes.new("ShaderNodeTexNoise")
        vor.inputs["Scale"].default_value = speck[0]
        vor.inputs["Detail"].default_value = 2
        links.new(coord.outputs["Object"], vor.inputs["Vector"])
        thr = nt.nodes.new("ShaderNodeMapRange")
        thr.inputs["From Min"].default_value = speck[1]
        thr.inputs["From Max"].default_value = speck[1] + 0.03
        links.new(vor.outputs["Fac"], thr.inputs["Value"])
        mix = nt.nodes.new("ShaderNodeMixRGB")
        mix.inputs["Color2"].default_value = lin(speck[2])
        links.new(thr.outputs["Result"], mix.inputs["Fac"])
        links.new(last, mix.inputs["Color1"])
        last = mix.outputs["Color"]
    links.new(last, bsdf.inputs["Base Color"])
    if wave:
        tex = noise_bump(nt, links, bsdf, wave[0], wave[1], 1.0)
    else:
        tex = noise_bump(nt, links, bsdf, bump[0], bump[1])
    links.new(coord.outputs["Object"], tex.inputs["Vector"])
    if coat:
        bsdf.inputs["Coat Weight"].default_value = coat
        bsdf.inputs["Coat Roughness"].default_value = 0.08
    return m

M = dict(
    clay=material("clay", "#efe5da", 0.78, speck=(260, 0.7, "#b9a894"), bump=(150, 0.1), mottle=0.04),
    terra=material("terra", "#b53a12", 0.62, speck=(220, 0.69, "#7c2a10"), bump=(140, 0.13), mottle=0.08),
    dark=material("dark", "#26160b", 0.6, speck=(240, 0.7, "#40291a"), bump=(140, 0.13), mottle=0.12),
    gloss=material("gloss", "#15110e", 0.16, wave=(1.6, 0.5), coat=1.0, mottle=0.2),
    night=material("night", "#0d0a08", 0.6, bump=(60, 0.15), mottle=0.1),
    grout=material("grout", "#070605", 0.9),
)
orange = bpy.data.materials.new("orange")
orange.use_nodes = True
ob = orange.node_tree.nodes["Principled BSDF"]
ob.inputs["Base Color"].default_value = lin("#fa5617")
ob.inputs["Roughness"].default_value = 0.3
ob.inputs["Coat Weight"].default_value = 0.6
ob.inputs["Emission Color"].default_value = lin("#fa5617")
ob.inputs["Emission Strength"].default_value = 0.75 if PASS == "base" else 1.6
M["orange"] = orange

def finish(o, mat, bevel):
    o.data.materials.append(M[mat])
    for p in o.data.polygons:
        p.use_smooth = True
    if bevel:
        b = o.modifiers.new("b", "BEVEL")
        b.width = bevel
        b.segments = 4
        b.limit_method = "ANGLE"
        w = o.modifiers.new("w", "WEIGHTED_NORMAL")
        w.keep_sharp = True
    col.objects.link(o)
    return o

def box(x, y, w, h, z0, z1, mat, bevel=0.03):
    me = bpy.data.meshes.new("box")
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1)
    bm.to_mesh(me)
    bm.free()
    o = bpy.data.objects.new("box", me)
    o.scale = (w, h, z1 - z0)
    o.location = (x + w / 2, -(y + h / 2), (z0 + z1) / 2)
    finish(o, mat, bevel)
    bpy.context.view_layer.update()
    me.transform(Matrix.Diagonal((*o.scale, 1)))
    o.scale = (1, 1, 1)
    return o

def disc(cx, cy, r, z0, z1, mat, bevel=0.02):
    me = bpy.data.meshes.new("disc")
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=96, radius1=r, radius2=r, depth=z1 - z0)
    bm.to_mesh(me)
    bm.free()
    o = bpy.data.objects.new("disc", me)
    o.location = (cx, -cy, (z0 + z1) / 2)
    return finish(o, mat, bevel)

GAP = 0.035
LIFT = dict(panel=0.16, door=0.2, feature=0.13, bar=0.13, fill=0.1)
faces = {}
for t in tiles:
    z = LIFT[t["kind"]] + (random.uniform(-0.05, 0.05) if t["kind"] in ("fill", "feature") else 0)
    faces[t["id"]] = z
    bevel = 0.045 if t["kind"] in ("door", "panel") else 0.035
    box(t["x"] + GAP, t["y"] + GAP, t["w"] - 2 * GAP, t["h"] - 2 * GAP, -0.2, z, t["glaze"], bevel)
box(-4, -4, W + 8, H + 8, -0.4, -0.12, "grout", 0)

def contrast(glaze):
    return "clay" if glaze in ("dark", "gloss") else "dark"

def relief(t):
    g, z = t["glaze"], faces[t["id"]]
    c = contrast(g)
    rh = 0.86 if LAYOUT == "desk" else 0.9
    rw = rh * 1.3
    ox = t["x"] + t["w"] - rw - 0.26 if LAYOUT == "desk" else t["x"] + (t["w"] - rw) / 2
    oy = t["y"] + (t["h"] - rh) / 2 if LAYOUT == "desk" else t["y"] + 0.24
    def b(x, y, w, h, up, mat=None, bevel=0.018):
        box(ox + x * rh, oy + y * rh, w * rh, h * rh, z - 0.02, z + up, mat or g, bevel)
    def d(x, y, r, up, mat=None):
        disc(ox + x * rh, oy + y * rh, r * rh, z - 0.02, z + up, mat or g)
    f = t["id"]
    if f == "layouts":
        b(0, 0, 0.62, 1, 0.07, c)
        b(0.68, 0, 0.62, 0.47, 0.11)
        b(0.68, 0.53, 0.62, 0.47, 0.045)
    elif f == "menus":
        for i in range(4):
            b(0, i * 0.265, 1.3, 0.205, 0.1 if i == 1 else 0.045, c if i == 1 else None)
    elif f == "browser":
        b(0, 0.24, 1.3, 0.76, 0.05)
        for i in range(3):
            b(i * 0.36, 0, 0.32, 0.3, 0.1 if i == 0 else 0.05, c if i == 0 else None)
        b(0.08, 0.36, 1.14, 0.14, 0.085, c, 0.03)
    elif f == "click":
        d(0.5, 0.5, 0.5, 0.05)
        d(0.5, 0.5, 0.3, 0.1, c)
        d(0.5, 0.5, 0.1, 0.15, g)
        b(1.1, 0, 0.2, 1, 0.04)
        b(1.1, 0.12, 0.2, 0.34, 0.1, c)
    elif f == "select":
        b(0.28, 0.2, 0.86, 0.6, 0.035, c)
        for i, (a, e) in enumerate([(0, 1.3), (0, 1.14), (0, 1.3), (0, 0.7)]):
            if i in (1, 2):
                lo, hi = 0.28, 1.14
                if a < lo:
                    b(a, i * 0.265 + 0.03, lo - a - 0.04, 0.145, 0.05)
                b(lo + 0.04, i * 0.265 + 0.03, hi - lo - 0.08, 0.145, 0.09, "terra")
                if e > hi:
                    b(hi + 0.04, i * 0.265 + 0.03, e - hi - 0.04, 0.145, 0.05)
            else:
                b(a, i * 0.265 + 0.03, e, 0.145, 0.05)
    elif f == "meetings":
        for r in range(3):
            for q in range(4):
                hot = (r, q) == (1, 2)
                b(q * 0.335, r * 0.35, 0.295, 0.3, 0.12 if hot else 0.05, c if hot else None)
    elif f == "coach":
        for i in range(3):
            hot = i == 1
            b(i * 0.45, 0.28, 0.4, 0.44, 0.2 if hot else 0.07, c if hot else None, 0.04)
    elif f == "health":
        for i, v in enumerate([0.3, 0.45, 0.38, 0.6, 0.52, 0.8, 1.0]):
            b(i * 0.19, 1 - v, 0.15, v, 0.06 + 0.012 * i, c if i == 6 else None)

for t in tiles:
    if t["kind"] == "feature":
        relief(t)

phi = (1 + 5 ** 0.5) / 2
def star_mesh():
    corners, directions, ip = [], [], 1 / phi
    for x in (-1, 1):
        for y in (-1, 1):
            for z in (-1, 1):
                corners.append(Vector((x, y, z)))
    for a in (-1, 1):
        for b in (-1, 1):
            corners += [Vector((0, a * ip, b * phi)), Vector((a * ip, b * phi, 0)), Vector((a * phi, 0, b * ip))]
            directions += [Vector((0, a, b * phi)), Vector((a, b * phi, 0)), Vector((a * phi, 0, b))]
    verts, tris = [], []
    for dvec in directions:
        n = dvec.normalized()
        face = sorted(corners, key=lambda p: -p.dot(n))[:5]
        c = sum(face, Vector()) / 5
        u = (face[0] - c).normalized()
        w = n.cross(u)
        face.sort(key=lambda p: math.atan2((p - c).dot(w), (p - c).dot(u)))
        apex = n * 3.05
        for i in range(5):
            tri = [face[i], face[(i + 1) % 5], apex]
            nn = (tri[1] - tri[0]).cross(tri[2] - tri[0])
            if nn.dot(sum(tri, Vector()) / 3 - c) < 0:
                tri = [tri[0], tri[2], tri[1]]
            k = len(verts)
            verts += [tuple(v) for v in tri]
            tris.append((k, k + 1, k + 2))
    me = bpy.data.meshes.new("star")
    me.from_pydata(verts, [], tris)
    return me

so = bpy.data.objects.new("star", star_mesh())
so.data.materials.append(orange)
so.visible_shadow = False
if opt.get("star", "1") == "1":
    col.objects.link(so)
k = star["r"] / 3.05
rot = Matrix.Rotation(math.radians(14), 4, "X") @ Matrix.Rotation(math.radians(24), 4, "X") @ Matrix.Rotation(math.radians(-18), 4, "Y") @ Matrix.Rotation(math.radians(8), 4, "Z")
so.matrix_world = Matrix.Translation((star["x"], -star["y"], faces["panel"] + star["r"] * 0.75)) @ rot @ Matrix.Scale(k, 4)

def light(kind, name, loc, energy, color=(1, 1, 1), **kw):
    l = bpy.data.lights.new(name, kind)
    l.energy = energy
    l.color = color
    for a, v in kw.items():
        setattr(l, a, v)
    o = bpy.data.objects.new(name, l)
    o.location = loc
    col.objects.link(o)
    return o

if PASS == "base":
    sun = light("SUN", "key", (0, 0, 10), float(opt.get("sun", "1.5")), (1.0, 0.9, 0.78), angle=math.radians(2.5))
    sun.rotation_euler = (math.radians(-36), math.radians(-30), 0)
glow = float(opt.get("glow", "700")) if PASS == "base" else float(opt.get("flare", "1400"))
gl = light("POINT", "glow", (star["x"], -star["y"], faces["panel"] + float(opt.get("gz", "2.4"))), glow, lin(opt.get("gc", "#ff9a5c"))[:3], shadow_soft_size=0.12)
others = bpy.data.collections.new("others")
for o in list(col.objects):
    if o.type == "MESH" and o.name != "star":
        others.objects.link(o)
gl.light_linking.receiver_collection = others
gl.light_linking.blocker_collection = others

world = bpy.data.worlds.new("w")
world.use_nodes = True
bg = world.node_tree.nodes["Background"]
bg.inputs["Color"].default_value = (0.03, 0.022, 0.016, 1)
bg.inputs["Strength"].default_value = 1.0 if PASS == "base" else 0.0
scene.world = world

if PASS == "base" and LAYOUT == "desk":
    em = bpy.data.materials.new("softbox")
    em.use_nodes = True
    nt = em.node_tree
    nt.nodes.remove(nt.nodes["Principled BSDF"])
    e = nt.nodes.new("ShaderNodeEmission")
    e.inputs["Strength"].default_value = 1.2
    e.inputs["Color"].default_value = (1, 0.78, 0.6, 1)
    nt.links.new(e.outputs[0], nt.nodes["Material Output"].inputs[0])
    for (x, y, sx, sy) in [(W / 2 - 14, -H / 2 + 10, 22, 3.2), (W / 2 + 12, -H / 2 - 13, 16, 2.2)]:
        me = bpy.data.meshes.new("sb")
        bm = bmesh.new()
        bmesh.ops.create_grid(bm, x_segments=1, y_segments=1, size=0.5)
        bm.to_mesh(me)
        bm.free()
        o = bpy.data.objects.new("sb", me)
        o.scale = (sx, sy, 1)
        o.location = (x, y, 30)
        o.rotation_euler = (math.radians(180), 0, math.radians(-28))
        o.data.materials.append(em)
        o.visible_camera = False
        o.visible_diffuse = False
        col.objects.link(o)

cam = bpy.data.cameras.new("cam")
cam.type = "ORTHO"
cam.ortho_scale = max(W, H)
co = bpy.data.objects.new("cam", cam)
co.location = (W / 2, -H / 2, 40)
col.objects.link(co)
scene.camera = co
cam.clip_end = 200

PX = 200 if LAYOUT == "desk" else 195
scene.render.resolution_x = int(W * PX)
scene.render.resolution_y = int(H * PX)
scene.render.resolution_percentage = int(SCALE * 100)
scene.render.engine = "CYCLES"
scene.cycles.samples = SAMPLES
scene.cycles.use_denoising = True
scene.cycles.max_bounces = 6
try:
    prefs = bpy.context.preferences.addons["cycles"].preferences
    prefs.compute_device_type = "METAL"
    prefs.get_devices()
    for dv in prefs.devices:
        dv.use = True
    scene.cycles.device = "GPU"
except Exception as ex:
    print("cpu", ex)
scene.view_settings.view_transform = "Standard"
scene.view_settings.look = "None"
scene.render.image_settings.file_format = "PNG"
scene.render.filepath = OUT
bpy.ops.render.render(write_still=True)
print("WROTE", OUT)
