import schema from "@/data/schema.json";

// The config lines that belong to a page, read from the schema Lodestar
// itself emits (`lodestar schema`), so the guide cannot describe an option
// the app does not have. Each shows its type, its default, its
// description, and the shell command that sets it.

type Node = {
  type?: string | string[];
  description?: string;
  default?: unknown;
  enum?: unknown[];
  properties?: Record<string, Node>;
  minimum?: number;
  maximum?: number;
};

function lookup(path: string): Node | null {
  let node: Node = schema as Node;
  for (const part of path.split(".")) {
    const next = node.properties?.[part];
    if (!next) return null;
    node = next;
  }
  return node;
}

function typeOf(node: Node): string {
  const t = Array.isArray(node.type)
    ? node.type.filter((x) => x !== "null").join(" or ")
    : node.type;
  if (node.enum) return node.enum.map(String).join(" · ");
  return t ?? "";
}

function example(path: string, node: Node): string {
  const value =
    node.default !== undefined && node.default !== null
      ? typeof node.default === "string"
        ? node.default
        : JSON.stringify(node.default)
      : Array.isArray(node.type) || node.type === "object"
        ? "…"
        : node.type === "boolean"
          ? "true"
          : "…";
  return `lodestar config set ${path} ${value}`;
}

/** Whether any of a page's options is one the app has, so the page knows
    if the tile below will stand. */
export function hasOptions(keys: string[]): boolean {
  return keys.some((k) => lookup(k));
}

export default function Options({
  keys,
  className = "",
}: {
  keys: string[];
  className?: string;
}) {
  const rows = keys.map((k) => [k, lookup(k)] as const).filter(([, n]) => n);
  if (rows.length === 0) return null;
  return (
    <dl className={`tile night grid p-3 md:p-5 ${className}`.trim()}>
      {rows.map(([path, node]) => (
        <div
          key={path}
          className="border-hairline grid gap-x-8 gap-y-2 border-b px-3 py-5 last:border-b-0 xl:grid-cols-[17rem_1fr]"
        >
          <dt>
            <code className="text-ink font-mono text-[13px] font-medium">
              {path}
            </code>
            <div className="text-dim mt-1 text-[13px]">
              {typeOf(node!)}
              {node!.default !== undefined &&
              node!.default !== null &&
              typeof node!.default !== "object"
                ? ` · default ${String(node!.default)}`
                : ""}
            </div>
          </dt>
          <dd>
            <p className="text-dim text-[16px] leading-[1.55]">
              {node!.description}
            </p>
            <code className="well text-dim mt-3 block px-3 py-2 font-mono text-[13px] break-all">
              <span className="text-dim">$ </span>
              {example(path, node!)}
            </code>
          </dd>
        </div>
      ))}
    </dl>
  );
}
