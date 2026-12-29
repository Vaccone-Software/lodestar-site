import type { Metadata } from "next";
import Foot from "@/components/Foot";
import { Fill, bricks, h1, label, lede, pad, wall } from "@/components/Kiln";
import Nav from "@/components/Nav";
import Releases from "@/components/Releases";
import { parseReleases, releasesUrl, type Release } from "@/lib/releases";
import { stableRelease } from "@/lib/server/stable";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Changelog and Release Notes",
  description:
    "Every release of Lodestar, the free Mac app, in the words it shipped with: what is new, what changed and what was fixed, version by version.",
  path: "/changelog",
  social: "Lodestar · Every release, as it shipped",
});

// Built once and rebuilt in the background at most ten minutes after a
// release, so a new release reaches the page without a deploy; the client
// re-reads the API as well.
async function baked(): Promise<Release[]> {
  try {
    const response = await fetch(releasesUrl, { next: { revalidate: 600 } });
    return parseReleases(await response.json());
  } catch {
    return [];
  }
}

export default async function Page() {
  const releases = await baked();
  // The download in the nav is stable; the list below is every build.
  const latest = (await stableRelease()).tag;
  return (
    <div className={wall}>
      <Nav tag={latest} current="changelog" />
      <main id="main" className={bricks}>
        <section className={`tile ${pad} col-span-12 lg:col-span-8`}>
          <p className={label}>Changelog</p>
          <h1 className={`${h1} text-ink mt-4`}>
            Every release, as it shipped
          </h1>
          <p className={`${lede} mt-5 max-w-[52ch]`}>
            A minor release changes what Lodestar is. A patch keeps a promise
            the last one made. Each series opens with the release that named it,
            and its patches follow.
          </p>
        </section>
        <Fill course="wide" terra="c" className="col-span-4" />
        <Releases fallback={releases} />
      </main>
      <Foot />
    </div>
  );
}
