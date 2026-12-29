import data from "@/data/kiln.json";

// The wall's layout, shared by the page that sets the scene before the
// first paint and the component that fills it. data/kiln.json is written
// by the render, so a tile is always where its photograph is.

export type Placed = {
  id: string;
  kind: string;
  x: number;
  y: number;
  w: number;
  h: number;
  glaze: string;
};
export type Layout = {
  w: number;
  h: number;
  tiles: Placed[];
  star: { x: number; y: number; r: number };
};

export const kiln = data as { desk: Layout; phone: Layout };

/** One grid unit in points, as each layout is drawn before it is scaled. */
export const unit = { desk: 94.5, phone: 65 } as const;
/** Where the tall wall takes over: a narrow window, or one taller than it
    is wide. Home.module.css repeats it, and so does `fit`, in numbers: a
    media query can still hold its old answer while a window is resizing. */
export const tall = "(max-width: 959px), (max-aspect-ratio: 9/10)";

const place = (layout: Layout, u: number) =>
  layout.tiles
    .map(
      (t) =>
        `[data-tile="${t.id}"]{left:${t.x * u}px;top:${t.y * u}px;width:${t.w * u}px;height:${t.h * u}px}`,
    )
    .join("") +
  `[data-stage]{width:${layout.w * u}px;height:${layout.h * u}px}` +
  `[data-mark]{left:${layout.star.x * u}px;top:${layout.star.y * u}px}`;

const { desk, phone } = kiln;
/** Where each tile stands, for both layouts. */
export const placement = `${place(desk, unit.desk)}@media ${tall}{${place(phone, unit.phone)}}`;

// The wall is drawn at one size and scaled to the window, before the first
// paint, so nothing moves when the page wakes. Wide, the tiles that carry
// words, from the row with the name to the row that ends the page, fill the window's width, with a margin of plain tiles once there
// is room for one, and never stand taller than the window; the wall is
// drawn well past them on every side, so it covers a square window as it
// does a broad one. Tall, it is as wide as the window, and no wider than a
// large phone. The scale is written in a sheet of its own, so React finds
// the page as it rendered it.
export const fit = `(function(){var r=document.documentElement,s=document.head.appendChild(document.createElement("style"));function f(){var w=r.clientWidth,h=innerHeight;s.textContent=":root{--z:"+(innerWidth<960||innerWidth/h<=0.9?Math.min(w,560)/${
  phone.w * unit.phone
}:Math.min(Math.max(w/${15 * unit.desk},Math.min(w/${14.2 * unit.desk},1)),h/${9.7 * unit.desk}))+"}"}f();addEventListener("resize",f)})()`;
