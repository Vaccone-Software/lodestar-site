import type { Metadata } from "next";
import Foot from "@/components/Foot";
import {
  Fill,
  bricks,
  h1,
  h2,
  h3,
  label,
  lede,
  link,
  pad,
  wall,
} from "@/components/Kiln";
import Nav from "@/components/Nav";
import { stableRelease } from "@/lib/server/stable";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Research: Typing, Pointer and Voice Data from the Mac",
  description:
    "What Lodestar records for research: keystroke timing, pointer movement, voice features and daily rhythm, on the Mac, for as long as a person uses it.",
  path: "/research",
  social: "Lodestar · What Lodestar records, for research",
});

// For clinical researchers meeting Lodestar for the first time: what it is,
// what we are looking for, what it records, how that compares with the
// published studies, and how far it has been checked. Short on purpose, and
// every claim that is not Lodestar's own carries its source.

const email = "research@vaccone.software";

const sources = {
  pratap: "https://doi.org/10.1038/s41746-020-0224-8",
  giancardo: "https://doi.org/10.1038/srep34468",
  physionet: "https://physionet.org/content/nqmitcsxpd/1.0.0/",
  lanYeo: "https://doi.org/10.1371/journal.pone.0219114",
  arroyo: "https://www.jmir.org/2018/3/e89/",
  adams: "https://doi.org/10.1371/journal.pone.0188226",
  gajos: "https://doi.org/10.1002/mds.27915",
  zulueta: "https://doi.org/10.2196/jmir.9775",
  mpower: "https://doi.org/10.1038/sdata.2016.11",
  design: "https://github.com/Vaccone-Software/lodestar/blob/main/DESIGN.md",
};

/** What the record holds, as of Lodestar 0.54, grouped as a researcher
    would look for it. */
const record: { name: string; items: string[] }[] = [
  {
    name: "Keyboard",
    items: [
      "Every keystroke: when the key went down and how long it was held, in microseconds, from the keyboard event's own stamp",
      "The hand, the finger and the kind of key (letter, space, backspace and so on), never which key",
      "Every 90 seconds of typing: hold time quantiles, the log fluctuation index, flight and overlap, by hand and by direction",
    ],
  },
  {
    name: "Pointer",
    items: [
      "Every movement as the device reports it: motion that ends in a click, motion that comes to rest, and drags",
      "Every click, with its source, the device, Force Touch pressure and how long it was held",
      "Every scroll",
      "Each movement's speed profile: peak speed, submovements, and power in the 1 to 3, 4 to 7 and 8 to 12 Hz bands",
    ],
  },
  {
    name: "Voice, when dictating",
    items: [
      "Pitch and its spread, loudness, jitter, shimmer and harmonics to noise",
      "Pauses, speech rate and articulation rate",
      "Never the audio",
    ],
  },
  {
    name: "Daily rhythm",
    items: [
      "Interdaily stability and intradaily variability",
      "The most active ten hours and least active five, onset, offset and midpoint",
      "Bouts of work, and the drift within each",
    ],
  },
  {
    name: "Context",
    items: [
      "The kind of app (browser, terminal, chat and so on) and its name",
      "The keyboards attached and the report interval of each, the screens, power and the lid",
      "When it could not see (secure input, asleep, not running), and every change of build or device",
    ],
  },
  {
    name: "About the person",
    items: [
      "Year of birth, sex as assigned at birth, dominant hand and whether they touch type",
      "All optional",
    ],
  },
];

/** The published studies closest to Lodestar, and how its record compares.
    "Yes" means every measure the study used can be computed from the record;
    "Partly" says what is missing. */
const studies: {
  name: string;
  href: string;
  condition: string;
  how: string;
  lodestar: string;
}[] = [
  {
    name: "Giancardo et al. 2016",
    href: sources.giancardo,
    condition: "Early Parkinson's",
    how: "Key hold times from one typing session of about fourteen minutes (MIT neuroQWERTY)",
    lodestar: "Yes, every hold, every day",
  },
  {
    name: "Lan and Yeo 2019",
    href: sources.lanYeo,
    condition: "Early Parkinson's",
    how: "A simpler index of how hold times fluctuate, on the MIT data",
    lodestar: "Yes, computed every 90 seconds",
  },
  {
    name: "Arroyo-Gallego et al. 2018",
    href: sources.arroyo,
    condition: "Early Parkinson's",
    how: "Key hold times from everyday typing at home",
    lodestar: "Yes",
  },
  {
    name: "Adams 2017 (Tappy)",
    href: sources.adams,
    condition: "Early Parkinson's",
    how: "Hold, latency and flight times by hand and direction, typing on their own keyboards",
    lodestar: "Yes",
  },
  {
    name: "Gajos et al. 2020",
    href: sources.gajos,
    condition: "Ataxia and parkinsonism",
    how: "Mouse movement in a short test in a web browser",
    lodestar: "Yes, in everyday use rather than a fixed task",
  },
  {
    name: "Zulueta et al. 2018 (BiAffect)",
    href: sources.zulueta,
    condition: "Bipolar disorder",
    how: "Keystroke timing and corrections on a phone keyboard, over eight weeks",
    lodestar:
      "Partly: the same kind of timing on a Mac keyboard, no phone sensors",
  },
  {
    name: "mPower (Bot et al. 2016)",
    href: sources.mpower,
    condition: "Parkinson's",
    how: "Tapping, voice, walking and memory tasks on a phone",
    lodestar: "Partly: voice when dictating, no walking",
  },
];

const body = "text-dim text-[16px] leading-[1.6]";

export default async function ResearchPage() {
  const { tag } = await stableRelease();
  return (
    <div className={wall}>
      <Nav tag={tag} />
      <main id="main" className={bricks}>
        <section className={`tile ${pad} col-span-12 lg:col-span-8`}>
          <p className={label}>Research</p>
          <h1 className={`${h1} mt-4 max-w-[20ch]`}>What Lodestar records</h1>
          <p className={`${lede} mt-6 max-w-[62ch]`}>
            Lodestar is a free Mac app people use all day for its own sake.
            While they do, it records how their hands type and point, on their
            Mac, for as long as they use it. It is not a diagnostic.
          </p>
        </section>
        <Fill course="tall" className="col-span-4" />

        <section className={`tile night ${pad} col-span-12 xl:col-span-6`}>
          <h2 className={h2}>What we are looking for</h2>
          <div className={`${body} mt-4 max-w-[68ch] space-y-3`}>
            <p className="text-ink">
              Research groups who want to find out whether this record can help
              identify conditions, and follow them over time.
            </p>
            <p>
              Parkinson&apos;s disease is where the published work is strongest,
              but the record is not limited to it. A first study could be small:
              people with a diagnosis and people without, recording for a few
              months alongside your clinical assessments. Lodestar is free, we
              would build the consent and data export with you, and the data is
              yours to analyse.
            </p>
          </div>
          <a
            href={`mailto:${email}`}
            className={`${link} mt-6 inline-block text-[16px] break-words`}
          >
            Write to Rocco Vaccone, {email}
          </a>
        </section>
        <section
          className={`tile ${pad} col-span-12 md:col-span-6 xl:col-span-3`}
        >
          <h2 className={h2}>Duration</h2>
          <p className={`${body} mt-3`}>
            There is no task to do, so the record runs as long as the person
            keeps using it. Across eight remote smartphone studies of more than
            100,000 people, median retention was 5.5 days (
            <a href={sources.pratap} className={link}>
              Pratap et al. 2020
            </a>
            ).
          </p>
        </section>
        <section
          className={`tile ${pad} col-span-12 md:col-span-6 xl:col-span-3`}
        >
          <h2 className={h2}>Breadth</h2>
          <p className={`${body} mt-3`}>
            It keeps every keystroke and every pointer movement, not summaries,
            so the published keyboard and mouse measures can be recomputed from
            it, and so can ones nobody has proposed yet.
          </p>
        </section>

        <section className={`${bricks} col-span-12`}>
          <div className={`tile ${pad} col-span-12 lg:col-span-4`}>
            <h2 className={h2}>What it records</h2>
            <p className={`${body} mt-3 max-w-[62ch]`}>
              As of Lodestar 0.54. Everything is kept on the Mac, sealed, and
              can be exported.
            </p>
          </div>
          {record.map((group) => (
            <section
              key={group.name}
              className={`tile night ${pad} col-span-12 md:col-span-6 lg:col-span-4`}
            >
              <h3 className={h3}>{group.name}</h3>
              <ul className="mt-4 grid gap-2.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="text-dim flex gap-3 text-[15px] leading-[1.5]"
                  >
                    <span
                      aria-hidden="true"
                      className="bg-dim mt-[9px] h-1 w-1 flex-none rounded-full"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <p
            className={`tile terra ${pad} col-span-12 flex items-center text-[18px] leading-[1.5] font-medium lg:col-span-8`}
          >
            <span className="max-w-[56ch]">
              The keystroke record never names a key, but the pattern of hand,
              finger and kind of key can partly reconstruct what was typed.
              Treat it as sensitive.
            </span>
          </p>
        </section>

        <section className={`tile night ${pad} col-span-12`}>
          <h2 className={h2}>How it compares</h2>
          <p className={`${body} mt-3 max-w-[68ch]`}>
            The published studies closest to Lodestar. Several measured people
            once, in one typing session or a short test. Lodestar records the
            same signals during ordinary work, every day.
          </p>
          <div className="mt-7 overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-[14px] leading-[1.45]">
              <thead>
                <tr className="text-dim text-[13px]">
                  <th className="py-3 pr-5 font-semibold">Study</th>
                  <th className="px-5 py-3 font-semibold">Condition</th>
                  <th className="px-5 py-3 font-semibold">What it measured</th>
                  <th className="py-3 pl-5 font-semibold">
                    In Lodestar&apos;s record
                  </th>
                </tr>
              </thead>
              <tbody>
                {studies.map((s) => (
                  <tr
                    key={s.name}
                    className="border-hairline border-t align-top"
                  >
                    <td className="py-3 pr-5 font-medium whitespace-nowrap">
                      <a href={s.href} className={link}>
                        {s.name}
                      </a>
                    </td>
                    <td className="text-dim px-5 py-3">{s.condition}</td>
                    <td className="text-dim px-5 py-3">{s.how}</td>
                    <td className="py-3 pl-5">{s.lodestar}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className={`${bricks} col-span-12`}>
          <div className={`tile ${pad} col-span-12 lg:col-span-4`}>
            <h2 className={h2}>How far it has been checked</h2>
          </div>
          <dl className={`${bricks} col-span-12 lg:col-span-8`}>
            <div className={`tile night ${pad} col-span-12`}>
              <dt className={h3}>Against the MIT study</dt>
              <dd className={`${body} mt-3 max-w-[68ch]`}>
                Replaying the MIT neuroQWERTY study&apos;s{" "}
                <a href={sources.physionet} className={link}>
                  published data
                </a>{" "}
                through Lodestar, on all 85 people, gives an AUC of 0.750 for
                Lan and Yeo&apos;s index computed their way, against their
                0.752. Lodestar&apos;s own 90 second windows give 0.743. This
                shows the code computes the measure as published, nothing more.
              </dd>
            </div>
            <div className={`tile night ${pad} col-span-12 md:col-span-6`}>
              <dt className={h3}>Its own timing</dt>
              <dd className={`${body} mt-3`}>
                Lodestar measures itself as it records: it hears each key about
                5 ms after the keyboard event&apos;s own stamp, and sees the
                hold of 99% of the keys struck.
              </dd>
            </div>
            <div className={`tile night ${pad} col-span-12 md:col-span-6`}>
              <dt className={h3}>Clinical validation</dt>
              <dd className={`${body} mt-3`}>
                Not done. So far the record is one person, with no diagnosed
                participants and no clinical labels. That is what working with
                researchers is for.
              </dd>
            </div>
          </dl>
        </section>

        <section className={`tile ${pad} col-span-12 md:col-span-5`}>
          <h2 className={h2}>What participants need</h2>
          <p className={`${body} mt-3 max-w-[60ch]`}>
            A Mac with Apple silicon and macOS 27 or later. Lodestar would be
            installed on the participant&apos;s own Mac.
          </p>
        </section>
        <section className={`tile ${pad} col-span-12 md:col-span-7`}>
          <h2 className={h2}>Who we are</h2>
          <p className={`${body} mt-3 max-w-[60ch]`}>
            Lodestar is built by Rocco Vaccone. The full design of the record is
            in the{" "}
            <a href={sources.design} className={link}>
              design specification
            </a>
            . Write to{" "}
            <a href={`mailto:${email}`} className={`${link} break-words`}>
              {email}
            </a>
            .
          </p>
        </section>
      </main>
      <Foot />
    </div>
  );
}
