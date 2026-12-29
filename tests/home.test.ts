// The homepage's arithmetic and words: the mark's geometry, the wall of
// tiles, the eight features in the copy voice, and keys drawn as
// typed. Pure functions, so no browser and no build.

import { describe, expect, test } from "bun:test";
import { band, legend } from "@/components/Key";
import { kiln } from "@/components/home/kiln";
import { doors } from "@/data/doors";
import { features, headline, subline } from "@/data/home";
import { faces, parseHex, toHex } from "@/lib/mark";

describe("the mark", () => {
  test("shows the faces turned toward you, none of them hidden behind another", () => {
    const seen = faces(0.6, [0, 0]);
    expect(seen.length).toBeGreaterThan(20);
    expect(seen.length).toBeLessThan(60);
    for (const face of seen) expect(face.normal[2]).toBeGreaterThan(0);
  });

  test("its orange survives a round trip through hex", () => {
    expect(toHex(parseHex("#fa5617"))).toBe("#fa5617");
  });
});

// The wall as the render lays it: wide for a laptop, tall for a phone. The
// page sets its words by these same numbers, so they are checked here.
for (const name of ["desk", "phone"] as const) {
  describe(`the wall, ${name}`, () => {
    const layout = kiln[name];
    const named = (kind: string) =>
      layout.tiles.filter((t) => t.kind === kind).map((t) => t.id);

    test("has one middle tile, the four doors and the eight", () => {
      expect(named("panel")).toEqual(["panel"]);
      expect(named("door").sort()).toEqual(doors.map((d) => d.slug).sort());
      expect(named("feature").sort()).toEqual(features.map((f) => f.id).sort());
    });

    test("no tile stands on another, and none leaves the wall", () => {
      for (const [i, a] of layout.tiles.entries()) {
        expect(a.x).toBeGreaterThanOrEqual(0);
        expect(a.y).toBeGreaterThanOrEqual(0);
        expect(a.x + a.w).toBeLessThanOrEqual(layout.w);
        expect(a.y + a.h).toBeLessThanOrEqual(layout.h);
        for (const b of layout.tiles.slice(i + 1)) {
          const apart =
            a.x + a.w <= b.x + 1e-9 ||
            b.x + b.w <= a.x + 1e-9 ||
            a.y + a.h <= b.y + 1e-9 ||
            b.y + b.h <= a.y + 1e-9;
          expect(apart).toBe(true);
        }
      }
    });

    test("the mark stands on the middle tile", () => {
      const panel = layout.tiles.find((t) => t.id === "panel")!;
      expect(layout.star.x).toBeGreaterThan(panel.x);
      expect(layout.star.x).toBeLessThan(panel.x + panel.w);
      expect(layout.star.y - layout.star.r).toBeGreaterThan(panel.y);
    });
  });
}

describe("the words", () => {
  // The copy voice: a name or a line on a surface ends without a period and
  // carries no dash or semicolon.
  test("every line keeps the voice", () => {
    for (const line of [
      headline,
      subline,
      ...features.flatMap((f) => [f.name, f.line]),
    ]) {
      expect(line).not.toMatch(/\.$/);
      expect(line).not.toMatch(/[—–;]/);
    }
  });

  test("the eight are eight, each with a guide page", () => {
    expect(features).toHaveLength(8);
    expect(new Set(features.map((f) => f.id)).size).toBe(8);
    for (const f of features) expect(f.guide).toMatch(/^[a-z]+$/);
  });
});

describe("a key", () => {
  test("a bare keystroke is drawn as typed, a chord keeps its capital", () => {
    expect(legend("M")).toBe("m");
    expect(legend("⇧W")).toBe("⇧W");
    expect(legend("⌘K")).toBe("⌘K");
    expect(legend("star")).toBe("star");
  });

  test("a legend stands on its band", () => {
    expect(band("space")).toBe("x");
    expect(band("a")).toBe("x");
    expect(band("⇧⌘V")).toBe("");
    expect(band("'")).toBe("punct");
    expect(band("`")).toBe("punct");
  });
});
