# lodestar-site

The Lodestar product page, as a wall of fired tiles (Kiln): the homepage is
one photographed wall with the mark, the line and the download on its
middle tile, the four doors in pale clay showing the real product, and the
rest of Lodestar carved in relief around them (components/home), beside the
guide, the changelog and a page for each door, all set in the same tiles
(`.wall` and `.tile` in app/globals.css). Next.js, Tailwind.

```sh
bun install
bun run dev
bun run test        # typecheck, build, then every test
```

The stable channel is decided here: `GET /api/stable` (lib/server/stable.ts,
the rule in lib/promotion.ts). The server reads GitHub's releases list; set
`GITHUB_TOKEN` (a token with no permissions is enough) to lift the anonymous
limit of sixty requests an hour, on Vercel and when testing locally.

Bun only: `bun.lock` is the one lockfile, and `packageManager` in
package.json names the version. Vercel installs with Bun when it finds
`bun.lock`.

Deployed on Vercel. The product lives at
[Vaccone-Software/lodestar](https://github.com/Vaccone-Software/lodestar).

## The wall

The homepage wall and the tile textures in public/kiln are rendered with
Blender (Cycles) by tools/kiln/scene.py, which also writes the layout the
page sets its words by:

```sh
B=/Applications/Blender.app/Contents/MacOS/Blender
$B -b --factory-startup -P tools/kiln/scene.py -- layout=desk star=0 glow=0 sun=2.7 scale=1 samples=110
$B -b --factory-startup -P tools/kiln/scene.py -- layout=phone star=0 glow=0 sun=2.9 scale=1 samples=110
$B -b --factory-startup -P tools/kiln/scene.py -- layout=swatch glaze=dark star=0 glow=0 sun=2.7 scale=0.5
```

Each writes a PNG and a layout JSON to tools/kiln/out. The two layouts go
into data/kiln.json (`desk` and `phone`), the PNGs into public/kiln as
wall.webp and wall-phone.webp, and a swatch (dark, clay, terra, night),
mirrored so it repeats, becomes that glaze's texture. The door pictures
are photographs of the app itself, staged on a flat ground by the app's
`__strip-preview` (120 Keep, 70 Speak, 132 Write, 6 Switch).
