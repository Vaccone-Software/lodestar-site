import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Foot from "@/components/Foot";
import Nav from "@/components/Nav";
import GuideScene from "@/components/GuideScene";
import { Keys as KeyCaps, StarNote } from "@/components/Key";
import { bricks, h1, h2, label, lede, pad, wall } from "@/components/Kiln";
import Options, { hasOptions } from "@/components/Options";
import Permalink from "@/components/Permalink";
import { guide, type Lesson } from "@/data/guide";
import { doors } from "@/data/doors";
import { stableRelease } from "@/lib/server/stable";
import {
  appId,
  breadcrumbs,
  graph,
  makerId,
  makerJsonLd,
  pageMetadata,
  site,
} from "@/lib/seo";

export function generateStaticParams() {
  return guide.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = guide.find((p) => p.slug === slug);
  if (!page) return {};
  return pageMetadata({
    title: page.title,
    description: page.description,
    path: `/guide/${slug}`,
  });
}

function anchor(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/** The lit keys for a lesson with no scene: what it names, lowercased,
    with star as the hold and compound chords split. */
function litFor(lesson: Lesson): string[] {
  if (lesson.lit) return lesson.lit;
  return lesson.keys.flatMap((k) => {
    if (k === "⌥←") return ["⌥", "◀"];
    if (k === "⇧⌘V") return ["⇧", "⌘", "v"];
    if (k.length === 2 && k[0] === "⇧") return ["⇧", k[1]];
    return [k];
  });
}

/** The keys, said aloud, for a lesson with nothing to animate. */
const names: Record<string, string> = {
  "⇧": "shift",
  "⌘": "command",
  "⌃": "control",
  "⌥": "option",
  "⏎": "return",
  "⌫": "delete",
  "⇥": "tab",
  "←": "left arrow",
  "→": "right arrow",
  space: "space",
  esc: "esc",
  star: "star",
};
function say(key: string): string {
  if (names[key]) return names[key];
  if (key.length > 1 && /^[⇧⌘⌃⌥]+/.test(key)) {
    const mods = key
      .match(/^[⇧⌘⌃⌥]+/)![0]
      .split("")
      .map((m) => names[m]);
    return [...mods, key.slice(mods.length)].join(" ");
  }
  return key;
}
function spoken(keys: string[]): string {
  if (keys.length === 0) return "";
  const parts = keys.map((k, i) =>
    k === "star" && i === 0 ? "hold star" : say(k),
  );
  if (parts.length === 1)
    return parts[0].charAt(0).toUpperCase() + parts[0].slice(1);
  const [first, ...rest] = parts;
  return `${first.charAt(0).toUpperCase() + first.slice(1)}, then ${rest.join(", then ")}`;
}

// A lesson is two tiles: what it says, and the scene or table that shows
// it. They trade sides down the page; a phone reads the words first.
function LessonBlock({
  lesson,
  n,
  flip,
}: {
  lesson: Lesson;
  n: string;
  flip: boolean;
}) {
  return (
    <li className={`${bricks} col-span-12`}>
      <div
        id={anchor(lesson.title)}
        className={`tile ${pad} col-span-12 scroll-mt-4 lg:col-span-5 ${flip ? "lg:order-2" : ""}`}
      >
        <p className="text-dim flex items-center text-[13px] font-medium tabular-nums">
          <span>{n}</span>
          {lesson.hidden ? (
            <span className="text-dim ml-3 rounded-[var(--control)] px-2 py-0.5 shadow-[inset_0_0_0_0.5px_currentColor]">
              Few know this
            </span>
          ) : null}
          <Permalink anchor={anchor(lesson.title)} />
        </p>
        <h3 className="font-display text-ink mt-4 text-[clamp(1.45rem,2.4vw,1.9rem)] leading-[1.1] font-semibold tracking-[-0.015em] text-balance">
          {lesson.title}
        </h3>
        {lesson.keys.length ? (
          <div className="mt-5">
            <KeyCaps keys={lesson.keys} />
          </div>
        ) : null}
        <p className="text-dim mt-5 max-w-[46ch] text-[16px] leading-[1.6]">
          {lesson.rule}
        </p>
      </div>
      <div
        className={`tile night col-span-12 flex flex-col justify-center p-4 md:p-7 lg:col-span-7 ${flip ? "lg:order-1" : ""}`}
      >
        {lesson.table ? (
          <dl className="grid">
            {lesson.table.map(([keys, meaning]) => (
              <div
                key={keys}
                className="border-hairline grid grid-cols-[7.5rem_1fr] items-baseline gap-4 border-b px-2 py-3 last:border-b-0"
              >
                <dt className="text-ink text-[13px] font-semibold">{keys}</dt>
                <dd className="text-dim text-[16px] leading-[1.5]">
                  {meaning}
                </dd>
              </div>
            ))}
          </dl>
        ) : (
          <GuideScene
            scene={lesson.scene}
            lit={litFor(lesson)}
            caption={spoken(lesson.keys)}
          />
        )}
      </div>
    </li>
  );
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = guide.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const page = guide[index];
  const prev = guide[index - 1];
  const next = guide[index + 1];
  const { tag, date } = await stableRelease();
  const lessons = [page.first, ...page.ready];
  const door = doors.find((d) => d.slug === page.door);
  const jsonLd = graph(
    {
      "@type": "TechArticle",
      headline: page.title,
      description: page.description,
      url: `${site}/guide/${page.slug}`,
      mainEntityOfPage: `${site}/guide/${page.slug}`,
      image: `${site}/guide/${page.slug}/opengraph-image`,
      // The guide documents the release, so it changes when one ships.
      ...(date ? { dateModified: date } : {}),
      inLanguage: "en",
      about: { "@id": appId },
      author: { "@id": makerId },
      publisher: { "@id": makerId },
    },
    breadcrumbs([
      { name: "Lodestar", path: "/" },
      { name: "Guide", path: "/guide" },
      { name: page.name, path: `/guide/${page.slug}` },
    ]),
    makerJsonLd(),
  );
  // A section's name, said once, on a low tile of its own: the page's
  // order is already its reading order, so it wears no number.
  const section = (name: string) => (
    <p className={`tile ${label} col-span-12 px-6 py-4 md:px-9 xl:px-11`}>
      {name}
    </p>
  );
  const settings = hasOptions(page.options);
  const step =
    "tile flex min-h-[88px] items-center px-6 py-5 md:px-9 xl:px-11 font-display text-[21px] font-semibold tracking-[-0.01em] text-dim hover:text-ink transition-colors";
  return (
    <div className={wall}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
      <Nav tag={tag} current="guide" />
      <main id="main" className={bricks}>
        <section
          className={`tile ${pad} col-span-12 flex flex-col justify-center lg:col-span-5`}
        >
          <p className="text-dim text-[13px] font-medium tabular-nums">
            <a
              href="/guide"
              className="text-ink hover:text-dim transition-colors"
            >
              Guide
            </a>
            <span className="mx-2">·</span>
            {String(index + 1).padStart(2, "0")} of {guide.length}
            {door ? (
              <>
                <span className="mx-2">·</span>
                <a
                  href={`/${door.slug}`}
                  className="hover:text-ink transition-colors"
                >
                  Part of {door.name}
                </a>
              </>
            ) : null}
          </p>
          <h1 className={`${h1} mt-4`}>{page.name}</h1>
          <p className={`${lede} mt-5 max-w-[52ch]`}>{page.blurb}</p>
          <StarNote className="mt-4" />
        </section>

        {/* At a glance: every lesson on the page, with its keys, one line
            each, for the hand that only needs reminding. */}
        <nav
          aria-label="Lessons"
          className="tile night col-span-12 flex flex-col justify-center p-3 md:p-5 lg:col-span-7"
        >
          <ol className="grid gap-0.5 xl:grid-cols-2">
            {lessons.map((lesson, i) => (
              <li key={lesson.title}>
                <a
                  href={`#${anchor(lesson.title)}`}
                  className="grid min-h-[48px] grid-cols-[2rem_1fr_auto] items-center gap-2 rounded-[var(--control)] px-3 py-2 transition-colors hover:bg-black/25"
                >
                  <span className="text-dim text-[13px] font-medium tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[16px] leading-snug">
                    {lesson.title}
                  </span>
                  <span>
                    {lesson.keys.length ? <KeyCaps keys={lesson.keys} /> : null}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <section className={`${bricks} col-span-12`}>
          {section("The first minute")}
          <ol className={`${bricks} col-span-12`}>
            <LessonBlock lesson={page.first} n="01" flip={false} />
          </ol>
        </section>

        <section className={`${bricks} col-span-12`}>
          {section("When you are ready")}
          <ol className={`${bricks} col-span-12`}>
            {page.ready.map((lesson, i) => (
              <LessonBlock
                key={lesson.title}
                lesson={lesson}
                n={String(i + 2).padStart(2, "0")}
                flip={i % 2 === 0}
              />
            ))}
          </ol>
        </section>

        <section className={`${bricks} col-span-12`}>
          <div className={`tile ${pad} col-span-12 lg:col-span-5`}>
            <p className={label}>The fine print</p>
            <h2 className={`${h2} mt-3 max-w-[18ch]`}>
              What nobody finds by pressing keys
            </h2>
          </div>
          <div className={`tile night ${pad} col-span-12 lg:col-span-7`}>
            <ul className="max-w-[68ch]">
              {page.finePrint.map((line) => (
                <li
                  key={line}
                  className="border-hairline text-dim border-b py-3.5 text-[16px] leading-[1.6] first:pt-0 last:border-b-0 last:pb-0"
                >
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={`${bricks} col-span-12`}>
          <div className={`tile terra ${pad} col-span-12 lg:col-span-4`}>
            <p className={label}>Why</p>
            <h2 className={`${h2} mt-3 max-w-[18ch]`}>Why it works this way</h2>
          </div>
          <div className={`tile night ${pad} col-span-12 lg:col-span-8`}>
            <p className="text-dim max-w-[68ch] text-[17px] leading-[1.65]">
              {page.why}
            </p>
          </div>
        </section>

        <section className={`${bricks} col-span-12`}>
          <div
            className={`tile ${pad} col-span-12 ${settings ? "lg:col-span-4" : ""}`}
          >
            <p className={label}>Settings</p>
            <h2 className={`${h2} mt-3 max-w-[18ch]`}>
              The settings behind this page
            </h2>
            <p className="text-dim mt-4 max-w-[60ch] text-[16px] leading-[1.6]">
              Read from the schema Lodestar itself emits. The settings window
              shows the same rows, and each wears the path it writes.
            </p>
          </div>
          <Options keys={page.options} className="col-span-12 lg:col-span-8" />
        </section>

        <nav aria-label="Guide pages" className={`${bricks} col-span-12`}>
          {prev ? (
            <a href={`/guide/${prev.slug}`} className={`${step} col-span-6`}>
              ← {prev.name}
            </a>
          ) : (
            <a href="/guide" className={`${step} col-span-6`}>
              ← Guide
            </a>
          )}
          {next ? (
            <a
              href={`/guide/${next.slug}`}
              className={`${step} col-span-6 justify-end text-right`}
            >
              {next.name} →
            </a>
          ) : (
            <a
              href="/guide"
              className={`${step} col-span-6 justify-end text-right`}
            >
              Guide →
            </a>
          )}
        </nav>
      </main>
      <Foot />
    </div>
  );
}
