import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DownloadPill from "@/components/DownloadPill";
import Foot from "@/components/Foot";
import {
  Fill,
  bricks,
  h1,
  h2,
  label,
  lede,
  pad,
  wall,
} from "@/components/Kiln";
import Nav from "@/components/Nav";
import { rivals } from "@/data/rivals";
import { doors } from "@/data/doors";
import { stableRelease } from "@/lib/server/stable";
import {
  appJsonLd,
  breadcrumbs,
  graph,
  makerJsonLd,
  pageMetadata,
} from "@/lib/seo";

// Lodestar beside the app people search for it instead of: the same facts
// for both, what the other one does that Lodestar does not, and where each
// fact about the other came from. Fair, or not at all: a page that only
// flatters is one nobody trusts and no answer quotes.
export const dynamicParams = false;

export function generateStaticParams() {
  return rivals.map((r) => ({ rival: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ rival: string }>;
}): Promise<Metadata> {
  const { rival: slug } = await params;
  const rival = rivals.find((r) => r.slug === slug);
  if (!rival) return {};
  return pageMetadata({
    title: rival.title,
    description: rival.description,
    path: `/vs/${rival.slug}`,
    social: `Lodestar · ${rival.h1}`,
  });
}

export default async function Page({
  params,
}: {
  params: Promise<{ rival: string }>;
}) {
  const { rival: slug } = await params;
  const rival = rivals.find((r) => r.slug === slug);
  if (!rival) notFound();
  const door = doors.find((d) => d.slug === rival.door)!;
  const { tag } = await stableRelease();
  const jsonLd = graph(
    appJsonLd(tag),
    breadcrumbs([
      { name: "Lodestar", path: "/" },
      { name: door.name, path: `/${door.slug}` },
      { name: `Lodestar and ${rival.name}`, path: `/vs/${rival.slug}` },
    ]),
    makerJsonLd(),
  );
  // Three narrow columns on a phone rather than a table that hides the
  // other app off to the side.
  const cell = "border-hairline border-b px-2.5 py-3 align-top md:px-4";
  return (
    <div className={wall}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
      <Nav tag={tag} current={door.slug} />
      <main id="main" className={bricks}>
        <section className={`tile ${pad} col-span-12 lg:col-span-8`}>
          <p className={label}>
            {door.name} · Lodestar and {rival.name}
          </p>
          <h1 className={`${h1} mt-4 mb-5 max-w-[20ch]`}>{rival.h1}</h1>
          <p className={`${lede} mb-9 max-w-[60ch]`}>{rival.answer}</p>
          <div className="inline-grid justify-items-stretch gap-3">
            <DownloadPill fallback={tag} />
            <span className="text-dim text-center text-[13px]">
              Free · macOS 27 or later · Apple silicon
            </span>
          </div>
        </section>
        <Fill course="tall" terra="c" className="col-span-4" />

        <section className="tile night col-span-12 p-3 md:p-7 xl:p-9">
          <table className="w-full border-collapse text-left text-[14px] leading-[1.45] [overflow-wrap:anywhere] md:text-[15px]">
            <caption className="sr-only">
              Lodestar and {rival.name}, fact by fact
            </caption>
            <thead>
              <tr className="text-dim text-[13px]">
                <th scope="col" className={`${cell} w-[26%] font-semibold`}>
                  <span className="sr-only">Fact</span>
                </th>
                <th
                  scope="col"
                  className={`${cell} text-ink font-display text-[19px] font-semibold`}
                >
                  Lodestar
                </th>
                <th
                  scope="col"
                  className={`${cell} font-display text-[19px] font-semibold`}
                >
                  {rival.name}
                </th>
              </tr>
            </thead>
            <tbody>
              {rival.rows.map((row) => (
                <tr key={row.fact} className="last:[&>*]:border-b-0">
                  <th scope="row" className={`${cell} text-dim font-medium`}>
                    {row.fact}
                  </th>
                  <td className={cell}>{row.lodestar}</td>
                  <td className={`${cell} text-dim`}>{row.rival}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section
          className={`tile ${pad} col-span-12 md:col-span-6 lg:col-span-5`}
        >
          <h2 className={`${h2} mb-5`}>Choose {rival.name} if</h2>
          <ul className="grid gap-2.5">
            {rival.theirs.map((line) => (
              <li key={line} className="text-dim text-[16px] leading-[1.5]">
                {line}
              </li>
            ))}
          </ul>
        </section>
        <section
          className={`tile ${pad} col-span-12 md:col-span-6 lg:col-span-7`}
        >
          <h2 className={`${h2} mb-5`}>Choose Lodestar if</h2>
          <ul className="grid gap-2.5">
            {rival.ours.map((line) => (
              <li key={line} className="text-dim text-[16px] leading-[1.5]">
                {line}
              </li>
            ))}
          </ul>
          <a
            href={`/${door.slug}`}
            className="text-dim hover:text-ink mt-6 inline-block text-[13px] font-medium transition-colors"
          >
            How {door.name} works
          </a>
        </section>

        <section
          className={`tile text-dim ${pad} col-span-12 text-[13px] leading-[1.6]`}
        >
          <p className="max-w-[80ch]">
            What this page says of {rival.name} comes from its own pages, read{" "}
            {rival.checked}. {rival.name} is a trademark of its owner, and
            Lodestar is not affiliated with it. Something here out of date? Send
            a note from Lodestar&apos;s menu and it will be put right.
          </p>
          <ul className="mt-3 grid gap-1">
            {rival.sources.map((url) => (
              <li key={url}>
                <a
                  href={url}
                  rel="nofollow noopener"
                  className="hover:text-ink break-all transition-colors"
                >
                  {url}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Foot />
    </div>
  );
}
