// The site, as it ships: built once, served, and read the way a visitor
// and a link preview read it. Run with `bun run test` (it builds first).
//
// The layout checks open a real browser. Playwright's own Chromium is used
// when it is installed (`bunx playwright install chromium`, as CI does);
// otherwise SITE_BROWSER names one, or Brave where it is.

import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import { existsSync } from "node:fs";
import { chromium, type Browser } from "playwright";
import { doors, shared } from "@/data/doors";
import { guide } from "@/data/guide";
import { rivals } from "@/data/rivals";
import { features, headline, starKey, subline } from "@/data/home";

let server: ReturnType<typeof Bun.spawn>;
let origin = "";

beforeAll(async () => {
  const port = 4100 + Math.floor(Math.random() * 800);
  origin = `http://localhost:${port}`;
  server = Bun.spawn(["bunx", "next", "start", "-p", String(port)], {
    stdout: "ignore",
    stderr: "inherit",
  });
  const deadline = Date.now() + 30_000;
  while (Date.now() < deadline) {
    try {
      if ((await fetch(origin)).ok) return;
    } catch {}
    await Bun.sleep(250);
  }
  throw new Error("the built site never answered; run `bun run build` first");
}, 40_000);

afterAll(() => server?.kill());

const page = async (path: string) => {
  const response = await fetch(origin + path);
  return {
    status: response.status,
    html: await response.text(),
    type: response.headers.get("content-type") ?? "",
  };
};

const text = (html: string) =>
  html
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&#x27;|&#39;/g, "'");
const heading = (html: string) =>
  text(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? "").trim();
const meta = (html: string, key: string) =>
  html.match(
    new RegExp(`<meta[^>]+(?:property|name)="${key}"[^>]+content="([^"]*)"`),
  )?.[1];

// MARK: - The front page says the line, and nothing else

describe("the front page", () => {
  test("its headline is the line, with no period", async () => {
    const { status, html } = await page("/");
    expect(status).toBe(200);
    expect(heading(html)).toBe(headline);
    expect(text(html)).toContain(subline);
    expect(text(html)).not.toContain(subline + ".");
  });

  test("a tab and a link preview carry the same line", async () => {
    const { html } = await page("/");
    expect(meta(html, "og:title")).toBe(`Lodestar · ${headline}`);
    expect(meta(html, "twitter:title")).toBe(`Lodestar · ${headline}`);
  });

  test("the old line is gone everywhere", async () => {
    for (const path of ["/", ...doors.map((door) => `/${door.slug}`)]) {
      expect(text((await page(path)).html)).not.toMatch(
        /Master your Mac|second nature/i,
      );
    }
  });

  test("the wall names the doors and the eight, and shows the real product", async () => {
    const { html } = await page("/");
    for (const door of doors)
      expect(html).toMatch(new RegExp(`src="/kiln/${door.slug}[^"]*\\.webp"`));
    for (const door of doors) expect(text(html)).toContain(door.what);
    for (const feature of features) expect(text(html)).toContain(feature.line);
  });

  test("every page that teaches the star says which key it is", async () => {
    for (const path of [
      "/",
      "/write",
      "/switch",
      "/speak",
      "/guide",
      ...guide.map((g) => `/guide/${g.slug}`),
    ])
      expect(text((await page(path)).html), path).toContain(starKey);
  });

  test("the link card is drawn", async () => {
    const card = await page("/opengraph-image");
    expect(card.status).toBe(200);
    expect(card.type).toContain("image/png");
  });

  test("Download points at a disk image of a release", async () => {
    const { html } = await page("/");
    expect(html).toMatch(
      /href="https:\/\/github\.com\/Vaccone-Software\/lodestar\/releases\/download\/v[\d.]+\/[^"]+\.dmg"/,
    );
  });

  test("every answer carries the site's headers", async () => {
    for (const path of ["/", "/api/stable", "/opengraph-image"]) {
      const response = await fetch(origin + path);
      expect(response.headers.get("x-content-type-options")).toBe("nosniff");
      expect(response.headers.get("x-frame-options")).toBe("DENY");
      expect(response.headers.get("referrer-policy")).toBe(
        "strict-origin-when-cross-origin",
      );
      expect(response.headers.get("x-powered-by")).toBeNull();
    }
  });

  test("Download is the build /api/stable names", async () => {
    const response = await fetch(origin + "/api/stable");
    expect(response.status).toBe(200);
    const stable = await response.json();
    expect(stable.zip.name).toBe(`lodestar-${stable.version}.zip`);
    const { html } = await page("/");
    expect(html).toContain(
      `/releases/download/${stable.tag}/lodestar-${stable.version}.dmg`,
    );
  });
});

// MARK: - The doors

describe("the doors", () => {
  test("every door has a page with its own headline", async () => {
    for (const door of doors) {
      const { status, html } = await page(`/${door.slug}`);
      expect(status).toBe(200);
      expect(heading(html)).toBe(door.h1);
    }
  });

  // The copy voice: a name or a line on a surface ends without a period
  // and carries no dash or semicolon.
  test("each door's short lines keep the voice", () => {
    for (const door of doors) {
      for (const line of [
        door.name,
        door.kind,
        door.what,
        door.h1,
        door.lede,
      ]) {
        expect(line).not.toMatch(/\.$/);
        expect(line).not.toMatch(/[—–;]/);
      }
    }
  });

  // An answer is prose, so it keeps its periods, but never a dash or a
  // semicolon, and every door answers its own questions before the shared.
  test("each door answers what people ask, in the voice", async () => {
    for (const door of doors) {
      expect(door.questions.length).toBeGreaterThanOrEqual(3);
      for (const { q, a } of [...door.questions, ...shared]) {
        expect(q).toMatch(/\?$/);
        expect(`${q} ${a}`).not.toMatch(/[—–;]/);
      }
      const { html } = await page(`/${door.slug}`);
      expect(text(html)).toContain(door.questions[0].q);
      expect(html).toContain('"@type":"FAQPage"');
    }
  });
});

// MARK: - Lodestar beside the apps people search for instead

describe("comparisons", () => {
  // Fair, or not at all: every page says what the other app does better
  // and where each fact about it came from, in the voice.
  test("each says what the other does better, and where it read it", async () => {
    for (const rival of rivals) {
      expect(rival.theirs.length).toBeGreaterThanOrEqual(2);
      expect(rival.sources.length).toBeGreaterThanOrEqual(1);
      const words = [
        rival.h1,
        rival.answer,
        ...rival.theirs,
        ...rival.ours,
        ...rival.rows.flatMap((r) => [r.fact, r.lodestar, r.rival]),
      ];
      for (const line of words) expect(line).not.toMatch(/[—–;]/);
      const { status, html } = await page(`/vs/${rival.slug}`);
      expect(status).toBe(200);
      expect(heading(html)).toBe(rival.h1);
      const door = await page(`/${rival.door}`);
      expect(door.html).toContain(`href="/vs/${rival.slug}"`);
    }
  });
});

// MARK: - Every page is its own search result and its own preview

describe("search", () => {
  test("every page in the sitemap has its own title, description and preview", async () => {
    const { html: xml } = await page("/sitemap.xml");
    const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    expect(urls.length).toBeGreaterThan(8);
    const titles = new Set<string>();
    const problems: string[] = [];
    for (const url of urls) {
      const path = new URL(url).pathname;
      const same = (other?: string) =>
        other?.replace(/\/$/, "") === url.replace(/\/$/, "");
      const { status, html } = await page(path);
      const title = text(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "");
      const description = text(meta(html, "description") ?? "");
      const say = (problem: string) => problems.push(`${path}: ${problem}`);
      if (status !== 200) say(`answers ${status}`);
      if (titles.has(title)) say(`shares its title "${title}"`);
      titles.add(title);
      if (title.length > 70) say(`title is ${title.length} characters`);
      if (!description || description.length > 160)
        say(`description is ${description.length} characters`);
      if (!same(html.match(/<link rel="canonical" href="([^"]*)"/)?.[1]))
        say("canonical is another page");
      // Next replaces a page's openGraph and twitter whole, so a page that
      // forgets them previews as the homepage.
      if (!same(meta(html, "og:url"))) say(`og:url is ${meta(html, "og:url")}`);
      if (path !== "/" && meta(html, "og:title") === `Lodestar · ${headline}`)
        say("previews as the homepage");
      if (meta(html, "twitter:title") !== meta(html, "og:title"))
        say("twitter and og titles differ");
      if (text(meta(html, "og:description") ?? "") !== description)
        say("og description differs");
    }
    expect(problems).toEqual([]);
  }, 60_000);
});

// MARK: - Nothing leads nowhere

describe("links", () => {
  test("every page a visitor can reach answers", async () => {
    const seen = new Set<string>();
    const queue = [
      "/",
      "/guide",
      "/changelog",
      "/evidence",
      ...doors.map((d) => `/${d.slug}`),
      ...guide.map((g) => `/guide/${g.slug}`),
    ];
    const broken: string[] = [];
    while (queue.length) {
      const path = queue.shift()!;
      if (seen.has(path)) continue;
      seen.add(path);
      const { status, html } = await page(path);
      if (status !== 200) {
        broken.push(`${path} ${status}`);
        continue;
      }
      for (const [, href] of html.matchAll(/href="(\/[^"#?]*)/g)) {
        if (
          href.startsWith("/_next") ||
          /\.(png|svg|ico|webm|mp4|json|xml|txt)$/.test(href)
        )
          continue;
        if (!seen.has(href)) queue.push(href);
      }
    }
    expect(broken).toEqual([]);
    expect(seen.size).toBeGreaterThan(8);
  }, 60_000);
});

// MARK: - The headline stands on one line, at every width

function browserPath(): string | undefined {
  if (process.env.SITE_BROWSER) return process.env.SITE_BROWSER;
  if (existsSync(chromium.executablePath())) return undefined;
  const brave = "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser";
  return existsSync(brave) ? brave : undefined;
}

describe("layout", () => {
  let browser: Browser;
  beforeAll(async () => {
    browser = await chromium.launch({ executablePath: browserPath() });
  }, 30_000);
  afterAll(async () => browser?.close());

  // A laptop or a big display shows the whole wall on one screen: the line,
  // the download, the doors and the eight. Narrower windows get the tall
  // wall, and scroll.
  const widths: [number, number][] = [
    [1920, 1080],
    [1440, 900],
    [1024, 768],
    [390, 844],
    [320, 640],
  ];
  for (const [width, height] of widths) {
    test(`at ${width} wide the headline is two lines and nothing scrolls sideways`, async () => {
      const tab = await browser.newPage({ viewport: { width, height } });
      await tab.goto(origin, { waitUntil: "domcontentloaded" });
      await tab.waitForSelector("h1");
      const measure = await tab.evaluate(() => {
        const h1 = document.querySelector("h1")!;
        const range = document.createRange();
        range.selectNodeContents(h1);
        // Each line of the headline is a block of its own, so the lines are
        // counted from the words, not from the boxes around them.
        const walker = document.createTreeWalker(h1, NodeFilter.SHOW_TEXT);
        const tops: number[] = [];
        while (walker.nextNode()) {
          const text = document.createRange();
          text.selectNodeContents(walker.currentNode);
          for (const rect of text.getClientRects())
            tops.push(Math.round(rect.top));
        }
        const lines = new Set(tops);
        const words = range.getBoundingClientRect();
        const download = document
          .querySelector("a.key.big, button.key.big")!
          .getBoundingClientRect();
        const doors = [...document.querySelectorAll("[data-tile] img")].map(
          (img) => img.getBoundingClientRect().bottom,
        );
        return {
          lines: lines.size,
          left: words.left,
          right: words.right,
          page: document.documentElement.scrollWidth,
          tall: document.documentElement.scrollHeight,
          viewport: window.innerWidth,
          height: window.innerHeight,
          download: download.bottom,
          doors: Math.max(...doors),
        };
      });
      expect(measure.lines).toBe(2);
      expect(measure.left).toBeGreaterThanOrEqual(0);
      expect(measure.right).toBeLessThanOrEqual(measure.viewport);
      expect(measure.page).toBeLessThanOrEqual(measure.viewport);
      // The download is always on the first screen.
      expect(measure.download).toBeLessThanOrEqual(measure.height);
      if (width >= 1180)
        expect(measure.doors).toBeLessThanOrEqual(measure.height);
      if (width >= 1180)
        expect(measure.tall).toBeLessThanOrEqual(measure.height);
      await tab.close();
    }, 30_000);
  }

  // Orange is rare: at rest, the download is the one lit thing.
  for (const [width, height] of [
    [1920, 1080],
    [1440, 900],
  ] as const) {
    test(`at ${width} wide one thing on the page is lit`, async () => {
      const tab = await browser.newPage({ viewport: { width, height } });
      await tab.goto(origin, { waitUntil: "domcontentloaded" });
      await tab.waitForSelector("h1");
      await tab.mouse.move(0, height - 1);
      const lit = await tab.evaluate(
        () =>
          [...document.querySelectorAll("body *")].filter(
            (el) =>
              el.getClientRects().length > 0 &&
              getComputedStyle(el).backgroundColor === "rgb(250, 86, 23)",
          ).length,
      );
      expect(lit).toBe(1);
      await tab.close();
    }, 30_000);
  }
});
