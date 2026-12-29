"use client";

import { useState } from "react";
import DownloadPill from "@/components/DownloadPill";
import { Keys } from "@/components/Key";
import Mark from "@/components/home/Mark";
import { doors } from "@/data/doors";
import {
  facts,
  features,
  headline,
  starKey,
  subline,
  type Feature,
} from "@/data/home";
import { kiln, tall, type Layout } from "@/components/home/kiln";
import styles from "./Home.module.css";

// The homepage is one wall of fired tiles, photographed (public/kiln, laid
// out by data/kiln.json, which the render and this page share). The mark,
// the line and the download stand on the middle tile; the four doors are
// pale clay, each showing the real product; the eight other things
// Lodestar does are carved in relief around them. A laptop sees the whole
// wall on one screen. A phone or a narrow window gets the same wall laid
// out tall.

type Slug = "write" | "switch" | "keep" | "speak";
const doorKeys: Record<Slug, string[]> = {
  write: ["star", "⇥"],
  switch: ["star", "m"],
  keep: ["⇧⌘V"],
  speak: ["star", "."],
};

/** How large each capture stands in its well, by the side that binds, and
    how far it moves to centre what it shows. */
const fill: Record<Slug, Record<string, string>> = {
  write: { "--w": "114%", "--x": "7.4%" },
  switch: { "--h": "122%" },
  keep: { "--h": "100%" },
  speak: { "--w": "112%" },
};

/** The real product, photographed on a flat ground. */
const pictures: Record<
  Slug,
  { src: string; alt: string; width: number; height: number }
> = {
  write: {
    src: "/kiln/write.webp",
    alt: "A sentence with two misspelt words underlined, and Lodestar offering the corrections beside lettered keys",
    width: 820,
    height: 250,
  },
  switch: {
    src: "/kiln/switch.webp",
    alt: "Lodestar's guide listing Safari, Mail and Notes, each with the letter that switches to it",
    width: 582,
    height: 542,
  },
  keep: {
    src: "/kiln/keep-home.webp",
    alt: "Lodestar's clipboard history as a row of cards, the newest chosen, each with a letter that pastes it",
    width: 1218,
    height: 609,
  },
  speak: {
    src: "/kiln/speak.webp",
    alt: "Lodestar's dictation draft holding the words just spoken, ready to edit before they go to Messages",
    width: 1162,
    height: 327,
  },
};

const desk = kiln.desk as Layout;

function FeatureKeys({ feature }: { feature: Feature }) {
  if (!feature.keys) return <span className="caps">In Settings</span>;
  return <Keys keys={feature.keys} />;
}

export default function Home({ tag }: { tag: string | null }) {
  const [told, setTold] = useState<string | null>(null);
  const tell = (line: string) => ({
    onMouseEnter: () => setTold(line),
    onMouseLeave: () => setTold(null),
    onFocus: () => setTold(line),
    onBlur: () => setTold(null),
  });

  return (
    <div className={styles.room}>
      <div className={styles.stage} data-stage>
        <picture>
          <source media={tall} srcSet="/kiln/wall-phone.webp" />
          <img
            className={styles.wall}
            src="/kiln/wall.webp"
            alt=""
            fetchPriority="high"
            decoding="sync"
          />
        </picture>

        <nav aria-label="Lodestar" className={styles.nav}>
          <a
            href="/"
            className={`font-display ${styles.word}`}
            data-tile="name"
          >
            Lodestar
          </a>
          <div className={styles.links} data-tile="links">
            <a href="/guide" className={styles.guide}>
              Guide
            </a>
            <a href="/changelog">Changelog</a>
            <DownloadPill fallback={tag} label="Download" small />
          </div>
        </nav>

        <div className={styles.mark} data-mark>
          <Mark size={176} />
        </div>

        <main id="main" className={styles.panel} data-tile="panel">
          <h1 className={`font-display ${styles.headline}`}>
            <span>{headline.split(" ")[0]}</span>{" "}
            <span>{headline.split(" ").slice(1).join(" ")}</span>
          </h1>
          <p className={styles.subline}>{subline}</p>
          <DownloadPill fallback={tag} />
          <p className={styles.facts}>
            {facts}
            <span> · No account</span>
          </p>
          <p className={styles.note} aria-live="polite">
            {told ?? `The star ${starKey}`}
          </p>
        </main>

        {doors.map((door) => {
          const picture = pictures[door.slug];
          return (
            <a
              key={door.slug}
              href={`/${door.slug}`}
              className={`clay ${styles.door}`}
              data-tile={door.slug}
              {...tell(door.what)}
            >
              <span className={styles.doorHead}>
                <b className="font-display">{door.name}</b>
                <span className={styles.kind}>{door.kind}</span>
                <Keys keys={doorKeys[door.slug]} className="ml-auto" />
              </span>
              <span
                className={`well ${styles.frame}`}
                style={fill[door.slug] as React.CSSProperties}
              >
                <img
                  src={picture.src}
                  alt={picture.alt}
                  width={picture.width}
                  height={picture.height}
                  decoding="async"
                />
              </span>
              <span className="sr-only">{door.what}</span>
            </a>
          );
        })}

        {features.map((feature) => (
          <a
            key={feature.id}
            href={`/guide/${feature.guide}`}
            className={`${styles.feature} ${
              desk.tiles.find((t) => t.id === feature.id)?.glaze === "terra"
                ? styles.terra
                : ""
            }`}
            data-tile={feature.id}
            {...tell(feature.line)}
          >
            <b className="font-display">{feature.name}</b>
            <FeatureKeys feature={feature} />
            <span className="sr-only">{feature.line}</span>
          </a>
        ))}

        <footer className={`caps ${styles.foot}`}>
          <span className={styles.made} data-tile="made">
            A passion project by Vaccone
          </span>
          <span className={styles.legal} data-tile="legal">
            <a href="/research">Research</a>
            <a href="/privacy">Privacy</a>
          </span>
        </footer>
      </div>
    </div>
  );
}
