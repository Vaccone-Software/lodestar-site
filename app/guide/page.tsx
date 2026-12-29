import type { Metadata } from "next";
import Foot from "@/components/Foot";
import GuideSearch from "@/components/GuideSearch";
import { Fill, bricks, h1, h2, h3, lede, pad, wall } from "@/components/Kiln";
import { StarNote } from "@/components/Key";
import Nav from "@/components/Nav";
import { doors } from "@/data/doors";
import { guide, type GuidePage } from "@/data/guide";
import { stableRelease } from "@/lib/server/stable";
import { breadcrumbs, graph, pageMetadata, site } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Guide: Every Feature and Keyboard Shortcut for Mac",
  description:
    "The Lodestar guide: every feature and keyboard shortcut, one page per destination, each lesson shown before it is described, with the setting behind it.",
  path: "/guide",
  social: "Lodestar · Everything Lodestar does, and the keys for it",
});

// The guide is read by destination, and found by door: each door names
// the pages that teach it, and everything past the doors follows.
const byDoor: Record<string, string[]> = {
  write: ["write"],
  switch: ["application", "layout"],
  keep: ["clipboard"],
  speak: ["say"],
};

// What a page of the guide holds, said under its name.
function Counts({ page }: { page: GuidePage }) {
  const lessons = 1 + page.ready.length;
  const few = [page.first, ...page.ready].filter((l) => l.hidden).length;
  return (
    <span className="text-dim mt-3 block text-[13px]">
      {lessons} lessons
      {few ? ` · ${few} few know` : ""}
      {page.options.length ? ` · ${page.options.length} settings` : ""}
    </span>
  );
}

function number(page: GuidePage): string {
  return String(guide.indexOf(page) + 1).padStart(2, "0");
}

// A page of the guide, as a row on its door's tile: its name, what it
// covers, and how much is in it.
function Row({ page }: { page: GuidePage }) {
  return (
    <li className="border-hairline border-t">
      <a
        href={`/guide/${page.slug}`}
        className="group -mx-3 grid grid-cols-[2rem_1fr_auto] items-baseline gap-x-3 rounded-[var(--control)] px-3 py-5 transition-colors hover:bg-black/20"
      >
        <span className="text-dim text-[13px] font-medium tabular-nums">
          {number(page)}
        </span>
        <span>
          <span className={`${h3} text-ink block`}>{page.name}</span>
          <span className="text-dim mt-1.5 block text-[16px] leading-[1.45]">
            {page.blurb}
          </span>
          <Counts page={page} />
        </span>
        <span aria-hidden="true" className="text-dim text-[16px]">
          →
        </span>
      </a>
    </li>
  );
}

// The doors trade the wide side, row by row, and the pages past the doors
// are a tile each.
const doorSpans = [
  "lg:col-span-5",
  "lg:col-span-7",
  "lg:col-span-7",
  "lg:col-span-5",
];
function restSpan(i: number, n: number): string {
  const md = i === n - 1 && n % 2 === 1 ? "md:col-span-12" : "md:col-span-6";
  const three = n % 2 === 1 && n >= 3;
  if (three && i < 3) return `${md} lg:col-span-4`;
  const k = three ? i - 3 : i;
  return k % 4 === 0 || k % 4 === 3
    ? `${md} lg:col-span-5`
    : `${md} lg:col-span-7`;
}

export default async function GuideIndex() {
  const { tag } = await stableRelease();
  const inDoors = new Set(Object.values(byDoor).flat());
  const rest = guide.filter((p) => !inDoors.has(p.slug));
  const hidden = guide.reduce(
    (n, p) => n + [p.first, ...p.ready].filter((l) => l.hidden).length,
    0,
  );
  // The index as a list a search engine can walk, in the order it reads.
  const jsonLd = graph(
    {
      "@type": "CollectionPage",
      name: "The Lodestar guide",
      url: `${site}/guide`,
      mainEntity: {
        "@type": "ItemList",
        itemListElement: guide.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: p.title,
          url: `${site}/guide/${p.slug}`,
        })),
      },
    },
    breadcrumbs([
      { name: "Lodestar", path: "/" },
      { name: "Guide", path: "/guide" },
    ]),
  );
  return (
    <div className={wall}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
      <Nav tag={tag} current="guide" />
      <main id="main" className={bricks}>
        <section className={`tile ${pad} col-span-12 lg:col-span-8`}>
          <h1 className={`${h1} max-w-[18ch]`}>
            Everything Lodestar does, and the keys for it
          </h1>
          <p className={`${lede} mt-6 max-w-[56ch]`}>
            One page per destination. Each starts with the first minute, then
            the lessons for when you are ready, the fine print nobody finds by
            pressing keys, and the settings behind it.
          </p>
          <StarNote className="mt-4" />
          <div className="mt-9 max-w-[720px]">
            <GuideSearch />
          </div>
        </section>
        <Fill course="tall" terra="b" className="col-span-4" />

        <section className={`${bricks} col-span-12`}>
          {doors.map((door, i) => (
            <div
              key={door.slug}
              className={`tile ${pad} col-span-12 md:col-span-6 ${doorSpans[i % doorSpans.length]}`}
            >
              <div className="mb-5 flex items-baseline justify-between gap-4">
                <h2 className={h2}>{door.name}</h2>
                <a
                  href={`/${door.slug}`}
                  className="text-dim hover:text-ink text-[13px] transition-colors"
                >
                  The {door.name} page
                </a>
              </div>
              <ol>
                {byDoor[door.slug]
                  .map((slug) => guide.find((p) => p.slug === slug))
                  .filter((p): p is GuidePage => !!p)
                  .map((page) => (
                    <Row key={page.slug} page={page} />
                  ))}
              </ol>
            </div>
          ))}
        </section>

        <section className={`${bricks} col-span-12`}>
          <div className={`tile col-span-12 px-6 py-5 md:px-9 xl:px-11`}>
            <h2 className={h2}>Everything else</h2>
          </div>
          <ol className={`${bricks} col-span-12`}>
            {rest.map((page, i) => (
              <li
                key={page.slug}
                className={`col-span-12 grid ${restSpan(i, rest.length)}`}
              >
                <a
                  href={`/guide/${page.slug}`}
                  className={`tile night ${pad} grid grid-cols-[2rem_1fr_auto] items-baseline gap-x-3`}
                >
                  <span className="text-dim text-[13px] font-medium tabular-nums">
                    {number(page)}
                  </span>
                  <span>
                    <span className={`${h3} text-ink block`}>{page.name}</span>
                    <span className="text-dim mt-1.5 block max-w-[52ch] text-[16px] leading-[1.45]">
                      {page.blurb}
                    </span>
                    <Counts page={page} />
                  </span>
                  <span aria-hidden="true" className="text-dim text-[16px]">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </section>

        <p
          className={`tile text-dim col-span-12 px-6 py-5 text-[13px] md:px-9 xl:px-11`}
        >
          {guide.length} pages · {hidden} things few know · the{" "}
          <a
            href="https://github.com/Vaccone-Software/lodestar/blob/main/GUIDE.md"
            className="text-ink underline underline-offset-4"
          >
            terse reference
          </a>{" "}
          in the repository, for the hand that wants it all on one screen
        </p>
      </main>
      <Foot />
    </div>
  );
}
