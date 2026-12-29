// The wall, for every page past the homepage: the row of tiles on top, the
// page's own tiles on twelve columns, and the tile every page ends on. A
// phone stacks them; from 1024 wide they set as masonry.

export const wall = "wall min-h-svh grid-cols-1 grid-rows-[auto_1fr_auto]";
export const bricks = "grid min-w-0 grid-cols-12 gap-[var(--gap)]";
export const pad = "p-6 md:p-9 xl:p-11";

export const h1 =
  "font-display text-[clamp(2.25rem,4.6vw,3.75rem)] leading-[1.03] font-semibold tracking-[-0.022em] text-balance";
export const h2 =
  "font-display text-[clamp(1.5rem,2.4vw,1.9rem)] leading-[1.1] font-semibold tracking-[-0.015em] text-balance";
export const h3 =
  "font-display text-[21px] leading-[1.2] font-semibold tracking-[-0.01em]";
export const lede = "text-dim text-[18px] leading-[1.5]";
export const label = "caps text-dim";
export const link =
  "text-ink decoration-ink/40 hover:decoration-ink underline underline-offset-4";

const courses = {
  tall: { areas: '"a b" "a c"', rows: "3fr 2fr", columns: "3fr 2fr" },
  wide: { areas: '"a a" "b c"', rows: "2fr 3fr", columns: "2fr 3fr" },
  stack: { areas: '"a" "b" "c"', rows: "2fr 3fr 2fr", columns: "1fr" },
  pair: { areas: '"a b"', rows: "1fr", columns: "3fr 2fr" },
};

/** Plain tiles where a row would otherwise leave bare joint. They say
    nothing, so a reader with a screen reader never meets them, and a phone,
    where every tile is a full row, leaves them out. */
export function Fill({
  course = "tall",
  terra,
  className = "",
}: {
  course?: keyof typeof courses;
  /** Which of the tiles, if any, is the terracotta one. */
  terra?: "a" | "b" | "c";
  className?: string;
}) {
  const { areas, rows, columns } = courses[course];
  const names = course === "pair" ? ["a", "b"] : ["a", "b", "c"];
  return (
    <div
      aria-hidden="true"
      className={`hidden gap-[var(--gap)] lg:grid ${className}`.trim()}
      style={{
        gridTemplateAreas: areas,
        gridTemplateRows: rows,
        gridTemplateColumns: columns,
      }}
    >
      {names.map((name) => (
        <div
          key={name}
          className={name === terra ? "tile terra" : "tile"}
          style={{ gridArea: name }}
        />
      ))}
    </div>
  );
}
