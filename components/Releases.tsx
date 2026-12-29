"use client";

import { useEffect, useState } from "react";
import Key from "@/components/Key";
import { Fill, bricks, h2, label, pad } from "@/components/Kiln";
import { parseReleases, releasesUrl, type Release } from "@/lib/releases";

/* The notes arrive hard-wrapped at the width they were written at.
   Blank lines separate paragraphs; single newlines are only the wrap. */
function paragraphs(body: string): string[] {
  return body
    .replace(/\r\n/g, "\n")
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.replace(/\n/g, " ").trim())
    .filter(Boolean);
}

/* A release's tagline is either in its name ("Lodestar v0.24.1: the
   tagline") or, as the notes are written now, the first short paragraph
   of its body. The tag already carries the version, so the heading keeps
   only the tagline, and the body keeps what follows it. */
function split(release: Release): { title: string; body: string[] } {
  const all = paragraphs(release.body);
  const named = release.name.match(/^Lodestar v?[\d.]+:\s*(.+)$/);
  if (named) return { title: named[1], body: all };
  if (all.length > 1 && all[0].length <= 90)
    return { title: all[0].replace(/\.$/, ""), body: all.slice(1) };
  return { title: release.name, body: all };
}
function heading(release: Release): string {
  return split(release).title;
}

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/* Formatted from the ISO string itself: a Date object would shift the
   day with the reader's timezone and split server from client. */
function shown(date: string): string {
  const [year, month, day] = date.slice(0, 10).split("-").map(Number);
  if (!year || !month || !day) return "";
  return `${months[month - 1]} ${day}, ${year}`;
}

function parts(tag: string): [number, number, number] {
  const [a, b, c] = tag.replace(/^v/, "").split(".").map(Number);
  return [a || 0, b || 0, c || 0];
}

/* A series is one minor version and the patches that kept its promises.
   The release that named it (x.y.0) opens the series; when the list the
   API returns does not reach back to it, the newest patch stands in. */
type Series = {
  key: string;
  kind: "major" | "minor";
  opener: Release | null;
  patches: Release[];
  newest: Release;
};

function group(releases: Release[]): Series[] {
  const map = new Map<string, Series>();
  for (const release of releases) {
    const [major, minor, patch] = parts(release.tag);
    const key = `${major}.${minor}`;
    let series = map.get(key);
    if (!series) {
      series = {
        key,
        kind: minor === 0 ? "major" : "minor",
        opener: null,
        patches: [],
        newest: release,
      };
      map.set(key, series);
    }
    if (patch === 0) series.opener = release;
    else series.patches.push(release);
  }
  return [...map.values()];
}

function Body({ release }: { release: Release }) {
  return (
    <div className="text-dim max-w-[68ch] space-y-4 text-[16px] leading-[1.65]">
      {split(release).body.map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
    </div>
  );
}

export default function Releases({ fallback }: { fallback: Release[] }) {
  const [items, setItems] = useState(fallback);
  useEffect(() => {
    fetch(releasesUrl)
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        const parsed = parseReleases(data);
        if (parsed.length) setItems(parsed);
      })
      .catch(() => {});
  }, []);
  const series = group(items);
  return (
    <div className={`${bricks} col-span-12`}>
      {series.map((s) => {
        const lead = s.opener ?? s.newest;
        const patches = s.patches.filter((p) => p.tag !== lead.tag);
        return (
          <section key={s.key} className={`${bricks} col-span-12`}>
            {/* The series: its version on a key, its kind and day in quiet
                ink, then the tagline of the release that opened it. Its
                patches stand on the tile beside it. */}
            <div
              className={`tile night ${pad} col-span-12 ${patches.length > 0 ? "lg:col-span-7" : "lg:col-span-9"}`}
            >
              <div className="text-dim flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px]">
                <Key>{s.key}</Key>
                <span>
                  {s.kind === "major" ? "Major" : "Minor"} · {shown(lead.date)}
                </span>
              </div>
              <h2 className={`${h2} text-ink mt-5 max-w-[26ch]`}>
                {heading(lead)}
              </h2>
              <div className="mt-6">
                <Body release={lead} />
              </div>
            </div>

            {patches.length > 0 ? (
              <div className="tile col-span-12 p-3 md:p-5 lg:col-span-5">
                <p className={`${label} px-3 pt-3 pb-3`}>
                  {patches.length === 1
                    ? "One patch"
                    : `${patches.length} patches`}
                </p>
                <ul>
                  {patches.map((patch) => (
                    <li key={patch.tag} className="border-hairline border-t">
                      <details className="group">
                        <summary className="flex cursor-pointer list-none items-center gap-4 rounded-[var(--control)] px-3 py-3 hover:bg-black/20 [&::-webkit-details-marker]:hidden">
                          <span className="w-[4.5rem] shrink-0">
                            <Key quiet>{patch.tag.replace(/^v/, "")}</Key>
                          </span>
                          <span className="flex-1">
                            <span className="text-ink block text-[16px] leading-snug font-medium">
                              {heading(patch)}
                            </span>
                            <span className="text-dim mt-1 block text-[13px] tabular-nums">
                              {shown(patch.date)}
                            </span>
                          </span>
                          <span
                            className="text-dim text-[16px] leading-none group-open:rotate-90"
                            aria-hidden="true"
                          >
                            ›
                          </span>
                        </summary>
                        <div className="px-3 pt-1 pb-6">
                          <Body release={patch} />
                        </div>
                      </details>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <Fill course="pair" className="col-span-3" />
            )}
          </section>
        );
      })}
    </div>
  );
}
