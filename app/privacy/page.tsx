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
  title: "Privacy Policy",
  description:
    "Lodestar keeps what it records on your Mac. It has no account and no server that receives your data. What leaves your Mac, and when, is listed here.",
  path: "/privacy",
  social: "Lodestar · What you do stays on your Mac",
});

// What Lodestar keeps, what leaves the Mac and when, and what the site
// itself sees. Every line here is checked against the app's code: the
// network calls are the update check, the daily count, the downloads the
// person agrees to and the feedback note they send, and nothing else. Change this page when
// any of that changes.

const email = "privacy@vaccone.software";
const updated = "21 December 2026";

const kept = [
  "Your settings, saved layouts and parked windows",
  "Your clipboard history, including text read from copied images",
  "The logbook of how you move between apps and windows, which the coach learns from",
  "The health record: keystroke timing, pointer movement, voice features when you dictate and your daily rhythm. It never records which keys you press, and never any audio",
  "A log of what Lodestar did, for working out what went wrong",
];

const leaves: { name: string; line: string }[] = [
  {
    name: "Update checks",
    line: "Lodestar asks this site, or GitHub for preview builds, for the newest version, and downloads updates from GitHub. The request carries Lodestar's version number and nothing about you, though like any web request it shows the server your IP address.",
  },
  {
    name: "Daily count",
    line: "Once a day, after you first use Lodestar, it tells this site that a Mac used it. It sends the Lodestar version, the update channel and roughly how long ago Lodestar was installed, and nothing else: no ID and nothing about what you did. The site adds to daily totals and does not keep your IP address. Turn it off in Settings under Daily count.",
  },
  {
    name: "Models you say yes to",
    line: "When you say yes to the editor or to a dictation model, Lodestar fetches the model from Hugging Face. Nothing is downloaded before you agree.",
  },
  {
    name: "Feedback you send",
    line: "Send Feedback sends your note, the reply address if you give one, and the Lodestar and macOS versions. It reaches us by email through Resend. A diagnostic report goes with it only if you tick the box, and you can read it first. It can name windows that were open.",
  },
  {
    name: "Exports you make",
    line: "Exporting your health record writes it to a folder you choose. Where it goes from there is up to you.",
  },
];

const never = [
  "No account and no sign in",
  "No tracking in the app: no ID and no analytics service",
  "No ads",
  "Nothing sold, and nothing shared with anyone",
];

const body = "text-dim text-[16px] leading-[1.6]";

export default async function PrivacyPage() {
  const { tag } = await stableRelease();
  return (
    <div className={wall}>
      <Nav tag={tag} />
      <main id="main" className={bricks}>
        <section className={`tile ${pad} col-span-12 lg:col-span-8`}>
          <p className={label}>Privacy</p>
          <h1 className={`${h1} mt-4 max-w-[20ch]`}>
            What you do stays on your Mac
          </h1>
          <p className={`${lede} mt-6 max-w-[62ch]`}>
            Lodestar has no account and no server that receives what it records.
            Everything it keeps stays on your Mac, and Vaccone Software never
            sees it.
          </p>
          <p className="text-dim mt-4 text-[13px]">Updated {updated}</p>
        </section>
        <Fill course="tall" className="col-span-4" />

        <section className={`tile night ${pad} col-span-12 lg:col-span-8`}>
          <h2 className={h2}>What Lodestar keeps, on your Mac</h2>
          <ul className="text-dim mt-5 max-w-[68ch] list-disc space-y-2 pl-5 text-[16px] leading-[1.55]">
            {kept.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <p className={`${body} mt-5 max-w-[68ch]`}>
            The health record, the logbook, the clipboard history and the saved
            state are encrypted with AES-256, under keys kept in your login
            keychain. All of it lives in{" "}
            <code className="text-ink text-[15px]">~/.config/lodestar</code> and{" "}
            <code className="text-ink text-[15px]">
              ~/.local/share/lodestar
            </code>
            .
          </p>
          <p className={`${body} mt-3 max-w-[68ch]`}>
            Dictation, the editor&apos;s grammar checks and settings search run
            on your Mac. What you say and write is not sent to a server.
          </p>
        </section>
        <section className={`tile terra ${pad} col-span-12 lg:col-span-4`}>
          <h2 className={h2}>What we never do</h2>
          <ul className="mt-5">
            {never.map((line) => (
              <li
                key={line}
                className="border-hairline border-b py-3 text-[17px] leading-[1.4] font-medium last:border-b-0"
              >
                {line}
              </li>
            ))}
          </ul>
        </section>

        <section className={`${bricks} col-span-12`}>
          <div
            className={`tile ${pad} col-span-12 flex flex-col justify-between gap-8 lg:col-span-4`}
          >
            <div>
              <h2 className={h2}>What leaves your Mac, and when</h2>
              <p className={`${body} mt-3`}>Only these, and nothing else.</p>
            </div>
            <p className={body}>
              Sites and searches you open with Lodestar open in your browser, so
              the site you chose sees that visit as it would any other.
            </p>
          </div>
          {leaves.map((item, i) => (
            <div
              key={item.name}
              className={`tile night ${pad} col-span-12 md:col-span-6 lg:col-span-4 ${i === leaves.length - 1 && i % 2 === 0 ? "md:col-span-12" : ""}`}
            >
              <h3 className={h3}>{item.name}</h3>
              <p className="text-dim mt-3 text-[15px] leading-[1.6]">
                {item.line}
              </p>
            </div>
          ))}
        </section>

        <section
          className={`tile ${pad} col-span-12 md:col-span-6 lg:col-span-5`}
        >
          <h2 className={h2}>Research</h2>
          <p className={`${body} mt-3 max-w-[60ch]`}>
            Lodestar does not give your record to researchers. If you join a
            study, you join it through the research group, under their ethics
            approval and their consent form, and you choose what to export to
            them. See{" "}
            <a href="/research" className={link}>
              Research
            </a>
            .
          </p>
        </section>
        <section
          className={`tile ${pad} col-span-12 md:col-span-6 lg:col-span-7`}
        >
          <h2 className={h2}>This website</h2>
          <p className={`${body} mt-3 max-w-[60ch]`}>
            The site runs on Vercel, which keeps the usual server logs. Vercel
            Analytics counts page visits without cookies and without telling us
            who you are. Send to my Mac uses your phone&apos;s own share sheet,
            so nothing is sent to us.
          </p>
        </section>
        <section
          className={`tile ${pad} col-span-12 md:col-span-6 lg:col-span-7`}
        >
          <h2 className={h2}>Removing it</h2>
          <p className={`${body} mt-3 max-w-[60ch]`}>
            Uninstall, under Quit in Lodestar&apos;s menu, can also remove
            everything Lodestar has kept, with the keys that open it. To have a
            feedback note you sent deleted, write to us.
          </p>
        </section>
        <section
          className={`tile ${pad} col-span-12 md:col-span-6 lg:col-span-5`}
        >
          <h2 className={h2}>Questions</h2>
          <p className={`${body} mt-3 max-w-[60ch]`}>
            Lodestar is made by Vaccone Software. Write to{" "}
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
