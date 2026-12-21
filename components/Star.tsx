import mark from "@/data/mark.json";

// Lodestar's mark, small enough to stand on a key or in a line of text. The
// faces are drawn once, in the layout, and every star points at that drawing,
// so a guide page with thirty star keys carries the shape once.

const id = "star";

/** The one drawing, placed at the top of every page and never seen itself. */
export function StarSheet() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <symbol id={id} viewBox="-1.04 -1.04 2.08 2.08">
        {mark.faces.map((face, i) => (
          <polygon
            key={i}
            points={face.points.map((p) => p.join(",")).join(" ")}
            fill={face.fill}
            stroke={face.fill}
            strokeWidth={0.02}
            strokeLinejoin="round"
          />
        ))}
      </symbol>
    </svg>
  );
}

export default function Star({
  size = "1em",
  className = "",
}: {
  size?: string;
  className?: string;
}) {
  return (
    <svg
      role="img"
      aria-label="star"
      width={size}
      height={size}
      className={`inline-block flex-none ${className}`.trim()}
    >
      <use href={`#${id}`} />
    </svg>
  );
}
