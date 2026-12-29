import type { Metadata } from "next";
import type { StaticImageData } from "next/image";
import { notFound } from "next/navigation";
import DownloadPill from "@/components/DownloadPill";
import { Keys, KeySequence, StarNote } from "@/components/Key";
import {
  Fill,
  bricks,
  h1,
  h2,
  h3,
  label,
  lede,
  pad,
  wall,
} from "@/components/Kiln";
import Foot from "@/components/Foot";
import Nav from "@/components/Nav";
import { doors, plain, shared, type Door } from "@/data/doors";
import { guide } from "@/data/guide";
import { rivals } from "@/data/rivals";
import { stableRelease } from "@/lib/server/stable";
import keepCapture from "@/public/kiln/keep.webp";
import speakCapture from "@/public/kiln/speak.webp";
import switchCapture from "@/public/kiln/switch.webp";
import writeCapture from "@/public/kiln/write.webp";
import {
  appJsonLd,
  breadcrumbs,
  graph,
  makerJsonLd,
  pageMetadata,
} from "@/lib/seo";

// The four doors and nothing else: any other name is a 404, and the guide,
// the evidence and the changelog keep their own routes.
export const dynamicParams = false;

export function generateStaticParams() {
  return doors.map((door) => ({ door: door.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ door: string }>;
}): Promise<Metadata> {
  const { door: slug } = await params;
  const door = doors.find((d) => d.slug === slug);
  if (!door) return {};
  return pageMetadata({
    title: door.title,
    description: door.description,
    path: `/${door.slug}`,
    social: `Lodestar · ${door.h1}`,
  });
}

// The door's own surface, photographed from the app on its flat ground:
// the file, which says its own size, what it shows, and the keys that
// open it.
const captures: Record<
  Door["slug"],
  { image: StaticImageData; alt: string; keys: string[]; cap: string }
> = {
  write: {
    image: writeCapture,
    alt: "Lodestar's editor over a draft: two misspelled words underlined, with the corrections the and receive beside the keys j and k",
    keys: ["star", "⇥"],
    cap: "max-w-[820px]",
  },
  switch: {
    image: switchCapture,
    alt: "Lodestar's switcher: Safari, Mail, Notes and a Development layout, each beside the letter that opens it",
    keys: ["star", "m"],
    cap: "max-w-[440px]",
  },
  keep: {
    image: keepCapture,
    alt: "Lodestar's Keep: clipboard history as a row of cards, each with a letter, the app it came from and how long ago, and four pinned cards above",
    keys: ["⇧⌘V"],
    cap: "",
  },
  speak: {
    image: speakCapture,
    alt: "Lodestar's draft while dictating: the spoken words as text, the next words arriving in grey, bound for Messages from the MacBook Pro microphone",
    keys: ["star", "."],
    cap: "max-w-[960px]",
  },
};

// How wide each question's tile is, after the tile that names them: two
// beside the name, then pairs that trade the wide side, and a last odd one
// takes its row.
function questionSpan(i: number, n: number): string {
  if (i < 2) return "md:col-span-6 lg:col-span-4";
  const k = i - 2;
  if (i === n - 1 && k % 2 === 0) return "lg:col-span-12";
  return k % 4 === 0 || k % 4 === 3
    ? "md:col-span-6 lg:col-span-7"
    : "md:col-span-6 lg:col-span-5";
}

// The promise beside the door's own surface, then how it works, what it
// will not do and the detail as three tiles, then what people ask.
export default async function Page({
  params,
}: {
  params: Promise<{ door: string }>;
}) {
  const { door: slug } = await params;
  const door = doors.find((d) => d.slug === slug);
  if (!door) notFound();
  const { tag } = await stableRelease();
  // The guide page that goes deeper: the door page stays short, and the
  // depth is one link away, for readers and for search engines alike.
  const deeper = guide.find((page) => page.slug === door.guide[0]);
  const questions = [...door.questions, ...shared];
  const compared = rivals.filter((r) => r.door === door.slug);
  const capture = captures[door.slug];
  // Keep's row of cards is five times as wide as it is tall, so it takes
  // the whole wall; the others stand beside the promise.
  const wide = capture.image.width / capture.image.height > 4;
  const jsonLd = graph(
    appJsonLd(tag, [
      door.lede,
      ...door.steps.map((step) => `${step.title}: ${step.line}`),
    ]),
    breadcrumbs([
      { name: "Lodestar", path: "/" },
      { name: door.name, path: `/${door.slug}` },
    ]),
    makerJsonLd(),
    {
      "@type": "FAQPage",
      mainEntity: questions.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: plain(a) },
      })),
    },
  );
  return (
    <div className={wall}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
      <Nav tag={tag} current={door.slug} />
      <main id="main" className={bricks}>
        <section
          className={`tile ${pad} col-span-12 flex flex-col justify-center ${wide ? "lg:col-span-8" : "lg:col-span-5"}`}
        >
          <p className={label}>
            {door.name} · {door.kind}
          </p>
          <h1 className={`${h1} mt-4 mb-5`}>{door.h1}</h1>
          <p className={`${lede} mb-9 max-w-[30em]`}>{door.lede}</p>
          <div className="inline-grid justify-items-stretch gap-3 self-start">
            <DownloadPill fallback={tag} />
            <span className="text-dim text-center text-[13px]">
              Free · macOS 27 or later · Apple silicon
            </span>
          </div>
        </section>
        {wide ? <Fill course="tall" terra="c" className="col-span-4" /> : null}
        <figure
          className={`tile clay col-span-12 m-0 flex flex-col items-center justify-center gap-6 p-4 md:p-7 ${wide ? "" : "lg:col-span-7"}`}
        >
          <div
            className={`w-full overflow-hidden rounded-[8px] bg-[#f6f6f7] shadow-[inset_0_0_0_0.5px_rgb(30_24_20/0.14)] ${capture.cap}`}
            style={{
              aspectRatio: `${capture.image.width} / ${capture.image.height}`,
            }}
          >
            <img
              src={capture.image.src}
              alt={capture.alt}
              width={capture.image.width}
              height={capture.image.height}
              decoding="async"
              className="block h-full w-full object-contain"
            />
          </div>
          <figcaption className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Keys keys={capture.keys} />
            {capture.keys.includes("star") ? <StarNote /> : null}
          </figcaption>
        </figure>

        <section className={`tile ${pad} col-span-12 lg:col-span-5`}>
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h2 className={h2}>How it works</h2>
            {deeper ? (
              <a
                href={`/guide/${deeper.slug}`}
                className="text-dim hover:text-ink text-[13px] font-medium transition-colors"
              >
                The full guide to {door.name}
              </a>
            ) : null}
          </div>
          <ol className="grid gap-5">
            {door.steps.map((step, i) => (
              <li
                key={step.title}
                className="grid grid-cols-[20px_1fr_auto] items-baseline gap-x-3 gap-y-1"
              >
                <span className="text-dim text-[13px] font-semibold tabular-nums">
                  {i + 1}
                </span>
                <b className={h3}>{step.title}</b>
                <span>
                  {step.keys ? (
                    <KeySequence keys={step.keys} lighting={false} />
                  ) : null}
                </span>
                <p className="text-dim col-span-2 col-start-2 text-[15px] leading-[1.5]">
                  {step.line}
                </p>
              </li>
            ))}
          </ol>
        </section>
        <section
          className={`tile terra ${pad} col-span-12 md:col-span-5 lg:col-span-3`}
        >
          <h2 className={`${h2} mb-6`}>What it will not do</h2>
          <ul>
            {door.never.map((line) => (
              <li
                key={line}
                className="border-hairline border-b py-3 text-[16px] leading-[1.4] font-medium first:pt-0 last:border-b-0 last:pb-0"
              >
                {line}
              </li>
            ))}
          </ul>
        </section>
        <section
          className={`tile ${pad} col-span-12 md:col-span-7 lg:col-span-4`}
        >
          <h2 className={`${h2} mb-6`}>{door.detailTitle}</h2>
          <div className="grid">
            {door.detail.map((row) => (
              <div
                key={row.name}
                className="border-hairline grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-3 gap-y-1 border-b py-3 first:pt-0 last:border-b-0 last:pb-0"
              >
                <b className="text-[15px] font-semibold">{row.name}</b>
                <span>
                  {row.keys ? (
                    <KeySequence keys={row.keys} lighting={false} />
                  ) : null}
                </span>
                <span className="text-dim col-span-2 text-[14px] leading-[1.4]">
                  {row.line}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* What people ask before they download: the answers a search
            lands on, each said in its first sentence, a tile apiece. */}
        <section className={`${bricks} col-span-12`}>
          <div
            className={`tile ${pad} col-span-12 flex flex-col justify-between gap-6 lg:col-span-4`}
          >
            <h2 className={h2}>Questions</h2>
            {compared.length ? (
              <p className="grid gap-1">
                {compared.map((r) => (
                  <a
                    key={r.slug}
                    href={`/vs/${r.slug}`}
                    className="text-dim hover:text-ink text-[13px] font-medium transition-colors"
                  >
                    Lodestar and {r.name}, side by side
                  </a>
                ))}
              </p>
            ) : null}
          </div>
          {questions.map(({ q, a }, i) => (
            <div
              key={q}
              className={`tile night ${pad} col-span-12 ${questionSpan(i, questions.length)}`}
            >
              <h3 className={h3}>{q}</h3>
              <p className="text-dim mt-3 max-w-[56ch] text-[15px] leading-[1.55]">
                {a.split("`").map((part, i) =>
                  i % 2 ? (
                    <code
                      key={i}
                      className="text-ink font-mono text-[14px] break-all"
                    >
                      {part}
                    </code>
                  ) : (
                    part
                  ),
                )}
              </p>
            </div>
          ))}
        </section>
      </main>
      <Foot />
    </div>
  );
}
