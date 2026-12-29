import EscHome from "@/components/EscHome";
import Foot from "@/components/Foot";
import Key from "@/components/Key";
import { Fill, bricks, h1, label, lede, pad, wall } from "@/components/Kiln";
import Nav from "@/components/Nav";
import { stableRelease } from "@/lib/server/stable";

// A page that does not exist is a destination that does not exist, and
// the answer is the same one every surface in Lodestar gives: esc.
export default async function NotFound() {
  const { tag } = await stableRelease();
  return (
    <div className={wall}>
      <Nav tag={tag} />
      <main id="main" className={bricks}>
        <EscHome />
        <section
          className={`tile ${pad} col-span-12 flex flex-col justify-center lg:col-span-8`}
        >
          <p className={label}>404 · No such destination</p>
          <h1 className={`${h1} mt-4`}>Nothing is named that</h1>
          <p className={`${lede} mt-5 max-w-[46ch]`}>
            Every surface in Lodestar answers the same key when a place does not
            exist. The page does too.
          </p>
          <a
            href="/"
            className="text-dim hover:text-ink mt-9 inline-flex items-center gap-3 self-start text-[16px]"
          >
            <Key lit>esc</Key> goes home
          </a>
        </section>
        <Fill course="tall" terra="b" className="col-span-4" />
      </main>
      <Foot />
    </div>
  );
}
