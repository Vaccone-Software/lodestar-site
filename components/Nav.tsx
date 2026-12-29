import DownloadPill from "@/components/DownloadPill";
import { doors } from "@/data/doors";

// One row of tiles on every page: the name, the four doors, the guide, the
// changelog and the download. No icon beside the name; the mark lives on
// the homepage, which carries its own row.
export default function Nav({
  tag,
  current,
}: {
  tag: string | null;
  current?: string;
}) {
  const link = (page: string) =>
    `transition-colors ${current === page ? "text-ink" : "text-dim hover:text-ink"}`;
  return (
    <nav
      aria-label="Lodestar"
      className="relative z-20 grid h-[56px] grid-cols-[1fr_auto] gap-[var(--gap)] text-[14px] font-medium md:grid-cols-[auto_1fr_auto]"
    >
      <a
        href="/"
        className="tile text-ink font-display flex items-center px-5 text-[21px] font-semibold tracking-[-0.01em] md:px-6"
      >
        Lodestar
      </a>
      <div className="tile hidden items-center justify-center gap-1 px-2 md:flex">
        {doors.map((door) => (
          <a
            key={door.slug}
            href={`/${door.slug}`}
            aria-current={current === door.slug ? "page" : undefined}
            className={`rounded-[var(--control)] px-3 py-[6px] transition-colors ${
              current === door.slug
                ? "text-ink bg-raised"
                : "text-dim hover:text-ink"
            }`}
          >
            {door.name}
          </a>
        ))}
      </div>
      <div className="tile flex items-center gap-4 px-3 sm:gap-5 sm:px-4 md:gap-6 md:px-6">
        <a
          href="/guide"
          aria-current={current === "guide" ? "page" : undefined}
          className={`hidden sm:inline ${link("guide")}`}
        >
          Guide
        </a>
        <a
          href="/changelog"
          aria-current={current === "changelog" ? "page" : undefined}
          className={`max-[359px]:hidden ${link("changelog")}`}
        >
          Changelog
        </a>
        <DownloadPill fallback={tag} label="Download" small />
      </div>
    </nav>
  );
}
