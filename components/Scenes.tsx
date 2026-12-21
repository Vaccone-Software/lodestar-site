"use client";

import { useEffect, useRef, useState } from "react";
import Key from "@/components/Key";
import Star from "@/components/Star";

// Drawn demonstrations. One stage — a display, windows, a row of keys —
// and one script per destination, so each section shows the behaviour it
// describes rather than a photograph that will age. A scene plays only
// while it is on screen and rests on its final frame otherwise, so the
// page never has two things moving at once. Under reduced motion every
// scene shows its final frame and nothing moves. Nothing here is a
// screenshot of Lodestar; the shapes are the argument, not the pixels.

// ---------------------------------------------------------------- engine

export type Step<T> = [number, Partial<T>];

export function useInView(threshold = 0.4) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { threshold },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, active };
}

/** Runs a script from `rest` while active, looping; resets to `rest` when
    the scene leaves the screen; shows `still` under reduced motion. */
export function useScript<T extends object>(
  rest: T,
  still: T,
  script: Step<T>[],
  active: boolean,
): T {
  const [frame, setFrame] = useState<T>(rest);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setFrame(still);
      return;
    }
    if (!active) {
      setFrame(rest);
      return;
    }
    let index = 0;
    let timer = 0;
    let disposed = false;
    setFrame(rest);
    const step = () => {
      if (disposed) return;
      const [delay, patch] = script[index];
      timer = window.setTimeout(() => {
        setFrame((f) => ({ ...f, ...patch }));
        index = (index + 1) % script.length;
        step();
      }, delay);
    };
    step();
    return () => {
      disposed = true;
      window.clearTimeout(timer);
    };
    // rest/still/script are module constants per scene
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);
  return frame;
}

// ------------------------------------------------------------ primitives

export function Display({
  children,
}: {
  /** Kept so scenes can name what is in front; the display itself draws
      no bar, because every window already wears its own name. */
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] bg-[#0d0b09] shadow-[inset_0_0_0_0.5px_rgba(241,235,226,0.08)]">
      {children}
    </div>
  );
}

export const full: React.CSSProperties = {
  left: "1.2%",
  top: "2%",
  width: "97.6%",
  height: "96%",
  zIndex: 20,
  opacity: 1,
  transform: "scale(1)",
};

export function Win({
  name,
  tone,
  style,
  children,
}: {
  name: string;
  tone: string;
  style: React.CSSProperties;
  children?: React.ReactNode;
}) {
  return (
    <div
      className="absolute overflow-hidden rounded-[8px] bg-[#1d1916] shadow-[inset_0_1px_0_rgba(241,235,226,0.1),inset_0_0_0_0.5px_rgba(241,235,226,0.08),0_10px_24px_-10px_rgba(8,6,4,0.7)] transition-[left,top,width,height,opacity] duration-[160ms] ease-out"
      style={style}
    >
      <div className="flex h-[16px] items-center gap-[4px] border-b border-[rgba(241,235,226,0.06)] px-[7px]">
        <span className="h-[5px] w-[5px] rounded-full shadow-[inset_0_0_0_0.5px_#8c8277]" />
        <span className="h-[5px] w-[5px] rounded-full shadow-[inset_0_0_0_0.5px_#8c8277]" />
        <span className="h-[5px] w-[5px] rounded-full shadow-[inset_0_0_0_0.5px_#8c8277]" />
        <span className="ml-[6px] text-[8px] font-medium text-[#a99f92]">
          {name}
        </span>
      </div>
      {children ?? <Body tone={tone} />}
    </div>
  );
}

/** A sidebar and a list, the shape most applications share. */
export function Body({
  tone,
  rows = [80, 55, 68, 74, 42, 63, 58],
}: {
  tone: string;
  rows?: number[];
}) {
  return (
    <div className="flex h-[calc(100%-16px)]">
      <Sidebar tone={tone} />
      <div className="flex-1 space-y-[7px] p-[8px]">
        <div
          className="h-[5px] w-[30%] rounded-full"
          style={{ background: "#524840" }}
        />
        {rows.map((w, i) => (
          <div key={i} className="flex items-center gap-[6px]">
            <div className="h-[7px] w-[7px] shrink-0 rounded-full bg-[#332c27]" />
            <div
              className="h-[3px] rounded-full bg-[#3a332d]"
              style={{ width: `${w}%` }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function Sidebar({ tone }: { tone: string }) {
  return (
    <div className="w-[22%] shrink-0 space-y-[6px] border-r border-[rgba(241,235,226,0.06)] bg-[#191512] p-[7px]">
      <div
        className="h-[5px] w-[70%] rounded-full"
        style={{ background: "#524840" }}
      />
      <div className="h-[3px] w-[85%] rounded-full bg-[#3a332d]" />
      <div className="h-[3px] w-[60%] rounded-full bg-[#3a332d]" />
      <div className="h-[3px] w-[75%] rounded-full bg-[#3a332d]" />
      <div className="h-[3px] w-[50%] rounded-full bg-[#3a332d]" />
    </div>
  );
}

/** One of Lodestar's own surfaces inside the display: a bar, a chip, the
    draft. A Ceramic pane, opaque, there or not there, never fading in. */
export function Glass({
  show,
  className = "",
  children,
}: {
  show: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`absolute z-30 rounded-[12px] bg-[#1d1916] shadow-[inset_0_1px_0_rgba(241,235,226,0.1),inset_0_0_0_0.5px_rgba(241,235,226,0.1),0_12px_28px_rgba(8,6,4,0.65)] ${className}`}
      style={{ opacity: show ? 1 : 0, pointerEvents: "none" }}
    >
      {children}
    </div>
  );
}

/** A hint label, the kind hints and highlighting put on the screen. */
export function Label({
  children,
  show,
  lit,
  className = "",
  style,
}: {
  children: string;
  show: boolean;
  lit?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <span
      className={`absolute z-30 rounded-[3px] px-[4px] py-[1.5px] text-[8px] leading-none font-semibold ${
        lit
          ? "bg-accent text-[#1e1814] shadow-[0_1.5px_0_#a93608]"
          : "bg-[#2b2622] text-[#f1ebe2] shadow-[0_1.5px_0_#110e0c,inset_0_0_0_0.5px_rgba(241,235,226,0.14)]"
      } ${className}`}
      style={{ opacity: show ? 1 : 0, ...style }}
    >
      {children.replace(/^[A-Z](?= |$)/, (letter) => letter.toLowerCase())}
    </span>
  );
}

/** The keys lit for star plus the key it is waiting on. */
export function starLit(held: boolean, key: string | null): string[] {
  return [...(held ? ["star"] : []), ...(key ? [key] : [])];
}

// ------------------------------------------------------------- keyboard

// The keyboard under the hero, drawn once: the one fact no caption can
// carry is that star is the right command key, so the key wears the mark.
// [label, width, id]. Doubled keys carry a side in their id, so a chord
// can light the shift on the opposite hand from the letter, the way a
// typist actually strikes it, and ⌘ is always the left one: the right ⌘
// is star.
type KeyDef = [string, number, string?];
const keyboardRows: KeyDef[][] = [
  [
    ["esc", 1],
    ["`", 1],
    ["1", 1],
    ["2", 1],
    ["3", 1],
    ["4", 1],
    ["5", 1],
    ["6", 1],
    ["7", 1],
    ["8", 1],
    ["9", 1],
    ["0", 1],
    ["-", 1],
    ["=", 1],
    ["⌫", 1.6],
  ],
  [
    ["⇥", 1.6],
    ["q", 1],
    ["w", 1],
    ["e", 1],
    ["r", 1],
    ["t", 1],
    ["y", 1],
    ["u", 1],
    ["i", 1],
    ["o", 1],
    ["p", 1],
    ["[", 1],
    ["]", 1],
    ["\\", 1],
  ],
  [
    ["⇪", 1.9],
    ["a", 1],
    ["s", 1],
    ["d", 1],
    ["f", 1],
    ["g", 1],
    ["h", 1],
    ["j", 1],
    ["k", 1],
    ["l", 1],
    [";", 1],
    ["'", 1],
    ["⏎", 1.9],
  ],
  [
    ["⇧", 2.5, "⇧L"],
    ["z", 1],
    ["x", 1],
    ["c", 1],
    ["v", 1],
    ["b", 1],
    ["n", 1],
    ["m", 1],
    [",", 1],
    [".", 1],
    ["/", 1],
    ["⇧", 2.5, "⇧R"],
  ],
  [
    ["fn", 1],
    ["⌃", 1],
    ["⌥", 1, "⌥L"],
    ["⌘", 1.25, "⌘L"],
    ["", 5.6, "space"],
    ["star", 1.25],
    ["⌥", 1, "⌥R"],
    ["◀", 1],
    ["▲▼", 1, "arrows"],
    ["▶", 1],
  ],
];
const leftHand = /^[qwertasdfgzxcvb12345`]$/i;

export function Keyboard({ lit }: { lit: string[] }) {
  const set = new Set(lit.map((k) => k.toLowerCase()));
  // A modifier lights on the side opposite the letter it is chorded with.
  const letter = lit.find((k) => k.length === 1 && /[a-z0-9]/i.test(k));
  const opposite = letter && leftHand.test(letter) ? "R" : "L";
  if (set.has("⇧")) set.add(`⇧${opposite}`.toLowerCase());
  if (set.has("⌘")) set.add("⌘l");
  if (set.has("⌥")) set.add(`⌥${opposite}`.toLowerCase());
  return (
    <div
      className="mt-4 space-y-[3px] rounded-[14px] bg-[#171310] p-[8px] shadow-[inset_0_0_0_0.5px_rgba(241,235,226,0.06)]"
      aria-hidden="true"
    >
      {keyboardRows.map((row, r) => (
        <div key={r} className="flex gap-[3px]">
          {row.map(([label, w, id], i) => {
            if (id === "arrows") {
              // Up over down, half height each, the way a Mac cuts them.
              return (
                <div
                  key={`${r}-${i}`}
                  className="flex flex-col gap-[2px]"
                  style={{ flex: `${w} ${w} 0%` }}
                >
                  {(["▲", "▼"] as const).map((arrow) => (
                    <div
                      key={arrow}
                      className={`flex h-[calc((clamp(14px,2.4vw,22px)-2px)/2)] items-center justify-center rounded-[3px] text-[clamp(5px,0.7vw,7px)] leading-none font-semibold ${
                        set.has(arrow)
                          ? "bg-accent text-[#1e1814] shadow-[0_2px_0_#a93608]"
                          : "bg-[#211d19] text-[#8c8277] shadow-[0_2px_0_#0b0907]"
                      }`}
                    >
                      {arrow}
                    </div>
                  ))}
                </div>
              );
            }
            const isStar = label === "star";
            const on = id
              ? set.has(id.toLowerCase())
              : set.has(label.toLowerCase()) && label !== "";
            return (
              <div
                key={`${r}-${i}`}
                className={`flex h-[clamp(14px,2.4vw,22px)] items-center justify-center rounded-[4px] text-[clamp(6px,0.9vw,9px)] leading-none font-semibold ${
                  on
                    ? isStar
                      ? "bg-[#f1e8df] shadow-[0_2px_0_#ada093]"
                      : "bg-accent text-[#1e1814] shadow-[0_2px_0_#a93608]"
                    : isStar
                      ? "bg-[#2b2622] shadow-[0_2px_0_#0b0907]"
                      : "bg-[#211d19] text-[#8c8277] shadow-[0_2px_0_#0b0907]"
                }`}
                style={{ flex: `${w} ${w} 0%` }}
              >
                {isStar ? <Star size="clamp(9px,1.5vw,14px)" /> : label}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

/** Under every scene: the keyboard, then what the keys did. */
export function Foot({ lit, caption }: { lit: string[]; caption: string }) {
  return (
    <>
      <Keyboard lit={lit} />
      <p className="text-dim mt-3 min-h-[1.4em] text-right text-[14.5px] leading-snug">
        {caption}
      </p>
    </>
  );
}

// ------------------------------------------------------------- windows

type App = {
  id: string;
  name: string;
  letter: string;
  tone: string;
  rest: React.CSSProperties;
};

export const apps: App[] = [
  {
    id: "notes",
    name: "Notes",
    letter: "N",
    tone: "#d8c98f",
    rest: { left: "6%", top: "6%", width: "46%", height: "58%", zIndex: 1 },
  },
  {
    id: "browser",
    name: "Browser",
    letter: "B",
    tone: "#8fb6d8",
    rest: { left: "30%", top: "22%", width: "52%", height: "62%", zIndex: 2 },
  },
  {
    id: "terminal",
    name: "Terminal",
    letter: "T",
    tone: "#a7d3a1",
    rest: { left: "52%", top: "3%", width: "42%", height: "46%", zIndex: 3 },
  },
  {
    id: "calendar",
    name: "Calendar",
    letter: "C",
    tone: "#e0a6a6",
    rest: { left: "14%", top: "40%", width: "44%", height: "52%", zIndex: 4 },
  },
  {
    id: "mail",
    name: "Mail",
    letter: "M",
    tone: "#c9c9d1",
    rest: { left: "40%", top: "34%", width: "40%", height: "50%", zIndex: 5 },
  },
];

export function pile(focus: string | null) {
  return apps.map((app) => {
    const isFocus = focus === app.id;
    const hidden = focus !== null && !isFocus;
    const style: React.CSSProperties = isFocus
      ? full
      : {
          ...app.rest,
          opacity: hidden ? 0 : 1,
          transform: hidden ? "scale(0.96)" : "scale(1)",
        };
    return <Win key={app.id} name={app.name} tone={app.tone} style={style} />;
  });
}

export function nameOf(id: string | null) {
  return apps.find((a) => a.id === id)?.name ?? "Finder";
}

// ---------------------------------------------------------------- scenes

export function PageBody({ tone }: { tone: string }) {
  return (
    <div className="space-y-[7px] p-[8px]">
      <div
        className="h-[6px] w-[34%] rounded-full"
        style={{ background: "#524840" }}
      />
      <div className="grid grid-cols-3 gap-[5px] pt-[3px]">
        <div className="h-[22px] rounded-[3px] bg-[#211d19]" />
        <div className="h-[22px] rounded-[3px] bg-[#211d19]" />
        <div className="h-[22px] rounded-[3px] bg-[#211d19]" />
      </div>
      <div className="h-[3px] w-[70%] rounded-full bg-[#3a332d]" />
      <div className="h-[3px] w-[62%] rounded-full bg-[#3a332d]" />
      <div className="h-[3px] w-[74%] rounded-full bg-[#3a332d]" />
      <div className="h-[3px] w-[48%] rounded-full bg-[#3a332d]" />
    </div>
  );
}

export function AskBar({
  text,
  hint,
  profile,
}: {
  text: string | null;
  hint: string;
  profile: string;
}) {
  return (
    <Glass
      show={text !== null}
      className="inset-x-[16%] top-[30%] px-[3%] py-[2.2%] text-[11px]"
    >
      <div className="flex items-center gap-2">
        <span className="text-[#8c8277]">ask</span>
        <span className="text-[#f1ebe2]">
          {text}
          <span className="bg-accent ml-[1px] inline-block h-[1.1em] w-[2px] translate-y-[2px]" />
        </span>
      </div>
      <div className="mt-[2%] flex items-center justify-between text-[9px] text-[#a99f92]">
        <span>
          {text && hint.startsWith(text) && text.length > 0 ? hint : "search"}
        </span>
        <span className="rounded-[4px] bg-[#2b2622] px-[5px] py-[1px] font-semibold text-[#f1ebe2] shadow-[0_1.5px_0_#110e0c]">
          {profile}
        </span>
      </div>
    </Glass>
  );
}

// An application: the letter, and the arrival.
type AppFrame = {
  held: boolean;
  key: string | null;
  focus: string | null;
  caption: string;
};
const appRest: AppFrame = {
  held: false,
  key: null,
  focus: null,
  caption: "Windows, wherever the day left them",
};
const appStill: AppFrame = {
  ...appRest,
  focus: "mail",
  caption: "m is always Mail",
};
const appScript: Step<AppFrame>[] = [
  [1200, { held: true, caption: "Hold star" }],
  [800, { key: "M" }],
  [180, { focus: "mail", caption: "m is always Mail" }],
  [420, { held: false, key: null }],
  [2600, { held: true }],
  [700, { key: "N" }],
  [
    180,
    {
      focus: "notes",
      caption: "n is always Notes, even when it has to launch",
    },
  ],
  [420, { held: false, key: null }],
  [3000, { ...appRest }],
];
export function SceneApp() {
  const { ref, active } = useInView();
  const f = useScript(appRest, appStill, appScript, active);
  return (
    <div ref={ref} className="select-none">
      <Display title={nameOf(f.focus)}>{pile(f.focus)}</Display>
      <Foot lit={starLit(f.held, f.key)} caption={f.caption} />
    </div>
  );
}

// A page: Ask, a name, and the profile it belongs to.
type PageFrame = {
  held: boolean;
  key: string | null;
  ask: string | null;
  page: boolean;
  caption: string;
};
const pageRest: PageFrame = {
  held: false,
  key: null,
  ask: null,
  page: false,
  caption: "In Mail, with something to look up",
};
const pageStill: PageFrame = {
  ...pageRest,
  page: true,
  caption: "Open in your work profile, without choosing",
};
const pageScript: Step<PageFrame>[] = [
  [1200, { held: true, caption: "Hold star" }],
  [700, { key: "⏎" }],
  [
    200,
    {
      held: false,
      key: null,
      ask: "",
      caption: "Ask. A name you saved, a site, or a search",
    },
  ],
  [500, { ask: "d", key: "d" }],
  [130, { ask: "do", key: "o" }],
  [130, { ask: "doc", key: "c" }],
  [130, { ask: "docs", key: "s" }],
  [300, { key: null }],
  [600, { key: "⏎" }],
  [
    180,
    {
      ask: null,
      key: null,
      page: true,
      caption: "Open in your work profile, without choosing",
    },
  ],
  [3200, { ...pageRest }],
];
export function ScenePage() {
  const { ref, active } = useInView();
  const f = useScript(pageRest, pageStill, pageScript, active);
  return (
    <div ref={ref} className="select-none">
      <Display title={f.page ? "Browser" : "Mail"}>
        <Win
          name="Mail"
          tone="#c9c9d1"
          style={{ ...full, opacity: f.page ? 0 : 1 }}
        />
        <Win
          name="docs · Work"
          tone="#8fb6d8"
          style={{ ...full, opacity: f.page ? 1 : 0, zIndex: 21 }}
        >
          <PageBody tone="#8fb6d8" />
        </Win>
        <AskBar text={f.ask} hint="docs" profile="Work" />
      </Display>
      <Foot lit={starLit(f.held, f.key)} caption={f.caption} />
    </div>
  );
}

// A button: what can be clicked wears a letter, and the letter clicks it.
type HintFrame = {
  held: boolean;
  key: string | null;
  labels: boolean;
  pressed: string | null;
  caption: string;
};
const hintRest: HintFrame = {
  held: false,
  key: null,
  labels: false,
  pressed: null,
  caption: "A window with things to click",
};
const hintStill: HintFrame = {
  ...hintRest,
  labels: true,
  caption: "What you can click wears a letter",
};
const hintScript: Step<HintFrame>[] = [
  [1200, { held: true, caption: "Hold star" }],
  [700, { key: ";" }],
  [
    150,
    {
      held: false,
      key: null,
      labels: true,
      caption: "What you can click wears a letter",
    },
  ],
  [1800, { key: "D", caption: "Press the letter" }],
  [
    150,
    {
      labels: false,
      pressed: "D",
      caption: "Clicked, without reaching for the mouse",
    },
  ],
  [400, { key: null }],
  [2800, { ...hintRest }],
];
const buttons: [string][] = [["A"], ["S"], ["D"], ["F"]];
const links: [string, string][] = [
  ["G", "35%"],
  ["H", "49%"],
  ["J", "63%"],
];
export function SceneButton() {
  const { ref, active } = useInView();
  const f = useScript(hintRest, hintStill, hintScript, active);
  return (
    <div ref={ref} className="select-none">
      <Display title="Browser">
        <Win name="Browser" tone="#8fb6d8" style={full}>
          <div className="flex h-[calc(100%-16px)]">
            <Sidebar tone="#8fb6d8" />
            <div className="relative flex-1 p-[8px]">
              <div className="flex gap-[6px]">
                {buttons.map(([k]) => (
                  <div
                    key={k}
                    className={`h-[14px] w-[15%] rounded-[3px] border ${
                      f.pressed === k
                        ? "border-transparent bg-[#f1e8df]"
                        : "border-transparent bg-[#2b2622]"
                    }`}
                  />
                ))}
              </div>
              <div className="mt-[14px] space-y-[11px]">
                {links.map(([k, w]) => (
                  <div key={k} className="relative flex items-center gap-[6px]">
                    <div className="h-[7px] w-[7px] rounded-full bg-[#332c27]" />
                    <div
                      className="h-[3px] rounded-full bg-[#524840]"
                      style={{ width: w }}
                    />
                    <Label show={f.labels} className="-top-[2px] left-[10px]">
                      {k}
                    </Label>
                  </div>
                ))}
                <div className="h-[3px] w-[70%] rounded-full bg-[#3a332d]" />
                <div className="h-[3px] w-[58%] rounded-full bg-[#3a332d]" />
              </div>
              {buttons.map(([k], i) => (
                <Label
                  key={k}
                  show={f.labels}
                  lit={f.key === k}
                  className="top-[3px]"
                  style={{ left: `calc(8px + ${i} * (15% + 6px) + 3px)` }}
                >
                  {k}
                </Label>
              ))}
            </div>
          </div>
        </Win>
      </Display>
      <Foot lit={starLit(f.held, f.key)} caption={f.caption} />
    </div>
  );
}

// Text on screen: type where it starts, type where it ends, and return
// takes the best match each time.
type TextFrame = {
  held: boolean;
  key: string | null;
  query: string;
  stage: "rest" | "typing" | "start" | "end" | "done";
  caption: string;
};
const textRest: TextFrame = {
  held: false,
  key: null,
  query: "",
  stage: "rest",
  caption: "Text on screen, in any application",
};
const textStill: TextFrame = {
  ...textRest,
  stage: "done",
  caption: "Copied, everything between",
};
const textScript: Step<TextFrame>[] = [
  [1200, { held: true, caption: "Hold star" }],
  [700, { key: "/" }],
  [
    150,
    {
      held: false,
      key: null,
      stage: "typing",
      caption: "Type the first word you want",
    },
  ],
  [500, { query: "r", key: "r" }],
  [140, { query: "re", key: "e" }],
  [140, { query: "rev", key: "v" }],
  [300, { key: null }],
  [700, { key: "⏎", caption: "Return starts there" }],
  [200, { key: null, stage: "start" }],
  [900, { query: "", caption: "Type the last word you want" }],
  [500, { query: "l", key: "l" }],
  [140, { query: "li", key: "i" }],
  [140, { query: "lis", key: "s" }],
  [300, { key: null }],
  [700, { key: "⏎", caption: "Return copies everything between" }],
  [200, { key: null, stage: "end" }],
  [500, { stage: "done", caption: "Copied, everything between" }],
  [3400, { ...textRest }],
];
const chosenWord = "bg-[#f1e8df] text-[#1e1814]";
/** The best match for what is typed: underlined, wearing the return key. */
function Match({ show }: { show: boolean }) {
  return (
    <>
      <span
        className="absolute right-0 -bottom-[1px] left-0 h-[1.5px] rounded-full bg-[#f1ebe2]"
        style={{ opacity: show ? 0.9 : 0 }}
      />
      <Label show={show} lit className="-top-[9px] -left-[2px]">
        ⏎
      </Label>
    </>
  );
}
export function SceneText() {
  const { ref, active } = useInView();
  const f = useScript(textRest, textStill, textScript, active);
  const marking =
    f.stage === "typing" || f.stage === "start" || f.stage === "end";
  const selected = f.stage === "end" || f.stage === "done";
  const sel = selected ? chosenWord : "";
  return (
    <div ref={ref} className="select-none">
      <Display title="Notes">
        <Win name="Notes" tone="#d8c98f" style={full}>
          <div className="flex h-[calc(100%-16px)]">
            <Sidebar tone="#d8c98f" />
            <div className="relative flex-1 p-[10px] text-[9.5px] leading-[2] text-[#cfc6ba]">
              <p>Launch review moves to Thursday.</p>
              <p>
                Bring the{" "}
                <span className="relative">
                  <span className={f.stage === "start" ? chosenWord : sel}>
                    revised
                  </span>
                  <Match
                    show={
                      f.stage === "typing" &&
                      f.query !== "" &&
                      "revised".startsWith(f.query)
                    }
                  />
                </span>
                <span className={sel}> budget and the vendor</span>
              </p>
              <p>
                <span className="relative">
                  <span className={sel}>list</span>
                  <Match
                    show={
                      f.stage === "start" &&
                      f.query !== "" &&
                      "list".startsWith(f.query)
                    }
                  />
                </span>
                , the contract renews on the first.
              </p>
              <p className="text-[#8c8277]">Ask design for the venue photos.</p>
              <Glass
                show={marking}
                className="right-[8px] bottom-[8px] px-[8px] py-[4px] text-[9px]"
              >
                <span className="text-[#8c8277]">select </span>
                <span className="text-[#f1ebe2]">{f.query}</span>
                <span className="bg-accent ml-[1px] inline-block h-[1em] w-[2px] translate-y-[1px]" />
              </Glass>
            </div>
          </div>
        </Win>
      </Display>
      <Foot lit={starLit(f.held, f.key)} caption={f.caption} />
    </div>
  );
}

// What you copied: the cards, a letter, the paste.
type ClipFrame = {
  key: string | null;
  strip: boolean;
  pasted: boolean;
  caption: string;
};
const clipRest: ClipFrame = {
  key: null,
  strip: false,
  pasted: false,
  caption: "Writing, and something from earlier is needed",
};
const clipStill: ClipFrame = {
  ...clipRest,
  strip: true,
  caption: "Your latest copies, the newest on j",
};
const clipScript: Step<ClipFrame>[] = [
  [1400, { key: "⇧⌘V", caption: "" }],
  [180, { strip: true, caption: "Your latest copies, the newest on j" }],
  [400, { key: null }],
  [1800, { key: "K", caption: "A letter pastes it" }],
  [180, { strip: false, pasted: true, caption: "Pasted where the cursor was" }],
  [400, { key: null }],
  [3000, { ...clipRest }],
];
// In the order they stand, each over the key that pastes it: the newest on J
// under the right index finger, and larger, the older ones out from there.
const cards: [string, string][] = [
  ["A", "Invoice 2209"],
  ["S", "12 ft"],
  ["D", "#FF4F00"],
  ["F", "lodestar.vaccone.software"],
  ["J", "swift build -c release"],
  ["K", "hello@example.com"],
  ["L", "The launch review moves to Thursday"],
  [";", "A8F2CD34EF"],
];
export function SceneClipboard() {
  const { ref, active } = useInView();
  const f = useScript(clipRest, clipStill, clipScript, active);
  return (
    <div ref={ref} className="select-none">
      <Display title="Mail">
        <Win name="Mail" tone="#c9c9d1" style={full}>
          <div className="flex h-[calc(100%-16px)]">
            <Sidebar tone="#c9c9d1" />
            <div className="flex-1 p-[10px] text-[9.5px] leading-[1.9] text-[#cfc6ba]">
              <p>Hi Dana,</p>
              <p>
                Send the invoice to{" "}
                <span className={f.pasted ? "text-[#f1ebe2]" : ""}>
                  {f.pasted ? "hello@example.com" : ""}
                </span>
                <span className="bg-accent ml-[1px] inline-block h-[1em] w-[2px] translate-y-[1px]" />
              </p>
            </div>
          </div>
        </Win>
        <div
          className="absolute inset-x-[2%] bottom-[4%] z-30 flex items-end gap-[5px]"
          style={{ opacity: f.strip ? 1 : 0 }}
        >
          {cards.map(([k, text]) => (
            <div
              key={k}
              className={`min-w-0 rounded-[6px] p-[6px] text-[7.5px] leading-snug ${
                k === "J" ? "min-h-[58px] flex-[1.5]" : "min-h-[46px] flex-1"
              } ${/[ASDF]/.test(k) ? "max-sm:hidden" : ""} ${
                f.key === k
                  ? "bg-[#f1e8df] text-[#1e1814] shadow-[0_2px_0_#ada093]"
                  : "bg-[#2b2622] text-[#cfc6ba] shadow-[0_2px_0_#110e0c,inset_0_1px_0_rgba(241,235,226,0.08)]"
              }`}
            >
              <div className="mb-[4px] text-[8px] font-semibold">
                {k.toLowerCase()}
              </div>
              <div className="line-clamp-2 break-words">{text}</div>
            </div>
          ))}
        </div>
      </Display>
      <Foot
        lit={f.key === "⇧⌘V" ? ["⇧", "⌘", "v"] : f.key ? [f.key] : []}
        caption={f.caption}
      />
    </div>
  );
}

// What you say: the draft takes dictation, one word near the end comes out
// wrong, and it is put right the way any text field on a Mac is: ⌥← steps
// back a word, ⌥⌫ deletes the one before, and the right word is typed.
const heardText = "Hi Dana, can you bring the revised bucket tomorrow?";
const heard = heardText.split(" ");
const wrong = "bucket ";
const right = "budget ";
const wrongAt = heardText.indexOf(wrong);
const before = heardText.slice(0, wrongAt);
const after = heardText.slice(wrongAt + wrong.length);

type SayStage = "rest" | "dictating" | "moved" | "fixing" | "pasted";
type SayFrame = {
  keys: string[];
  draft: boolean;
  words: number;
  stage: SayStage;
  typed: string;
  caption: string;
};
const sayRest: SayFrame = {
  keys: [],
  draft: false,
  words: 0,
  stage: "rest",
  typed: "",
  caption: "A message to write",
};
const sayStill: SayFrame = {
  ...sayRest,
  draft: true,
  words: heard.length,
  stage: "dictating",
  caption: "Speak, and the words appear. ⏎ puts them where your cursor was",
};
const typing: Step<SayFrame>[] = right.split("").map((c, i): Step<SayFrame> => [
  i === 0 ? 700 : 140,
  {
    keys: [c === " " ? "space" : c],
    typed: right.slice(0, i + 1),
    ...(i === right.length - 1
      ? { caption: "Typed, into the same sentence" }
      : {}),
  },
]);
const sayScript: Step<SayFrame>[] = [
  [1200, { keys: ["star"], caption: "Hold star" }],
  [700, { keys: ["star", "."] }],
  [
    150,
    {
      keys: [],
      draft: true,
      stage: "dictating",
      caption: "Speak. The words appear as you say them",
    },
  ],
  ...heard.map((_, i): Step<SayFrame> => [
    i === 0 ? 500 : 230,
    { words: i + 1 },
  ]),
  [900, { caption: "One word came out wrong" }],
  [
    1200,
    { keys: ["⌥", "◀"], stage: "moved", caption: "⌥← steps back one word" },
  ],
  [400, { keys: [] }],
  [
    900,
    {
      keys: ["⌥", "⌫"],
      stage: "fixing",
      caption: "⌥⌫ deletes the word before it",
    },
  ],
  [400, { keys: [] }],
  ...typing,
  [300, { keys: [] }],
  [1000, { keys: ["⏎"] }],
  [
    150,
    {
      keys: [],
      draft: false,
      stage: "pasted",
      caption: "Placed where your cursor was",
    },
  ],
  [3400, { ...sayRest }],
];

/** The cursor in one of Lodestar's own fields. */
export function Caret() {
  return (
    <span className="bg-accent inline-block h-[1em] w-[2px] translate-y-[1px]" />
  );
}

export function SceneSpeech() {
  const { ref, active } = useInView();
  const f = useScript(sayRest, sayStill, sayScript, active);
  const st = f.stage;
  // What the draft shows, either side of its cursor.
  const [left, rest] =
    st === "dictating"
      ? [heard.slice(0, f.words).join(" "), ""]
      : st === "moved"
        ? [before + wrong, after]
        : [before + f.typed, after];
  return (
    <div ref={ref} className="select-none">
      <Display title="Messages">
        <Win name="Messages" tone="#c9c9d1" style={full}>
          <div className="flex h-[calc(100%-16px)]">
            <Sidebar tone="#c9c9d1" />
            <div className="flex-1 p-[10px] text-[9.5px] leading-[1.9] text-[#cfc6ba]">
              <p className="text-[#8c8277]">To: Dana</p>
              <p>
                <span className="text-[#f1ebe2]">
                  {st === "pasted" ? before + right + after : ""}
                </span>
                <span className="ml-[1px]">
                  <Caret />
                </span>
              </p>
            </div>
          </div>
        </Win>
        <Glass
          show={f.draft}
          className="inset-x-[6%] bottom-[5%] px-[3%] py-[2.4%] text-[10px]"
        >
          <div className="flex items-center gap-2">
            <span className="bg-accent inline-block h-[6px] w-[6px] rounded-full" />
            <span className="text-[#8c8277]">Listening</span>
          </div>
          <p className="mt-[1.5%] min-h-[2.6em] font-mono leading-[1.6] text-[#f1ebe2]">
            {left}
            <Caret />
            {rest}
          </p>
          <div className="mt-[1.5%] text-[8px] text-[#8c8277]">
            ⏎ paste · ⇧⏎ new line · esc close
          </div>
        </Glass>
      </Display>
      <Foot lit={f.keys} caption={f.caption} />
    </div>
  );
}

// The coach: one offer, its evidence, its price, and the accept.
type CoachFrame = {
  held: boolean;
  key: string | null;
  chip: "none" | "offer" | "bound";
  caption: string;
};
const coachRest: CoachFrame = {
  held: false,
  key: null,
  chip: "none",
  caption: "Mail, reached through the launcher again",
};
const coachStill: CoachFrame = {
  ...coachRest,
  chip: "offer",
  caption: "One suggestion, with the reason for it",
};
const coachScript: Step<CoachFrame>[] = [
  [1600, { chip: "offer", caption: "One suggestion, with the reason for it" }],
  [3200, { held: true, caption: "Tap star twice to take it" }],
  [220, { held: false }],
  [180, { key: "star" }],
  [
    220,
    {
      key: null,
      chip: "bound",
      caption: "m is Mail from now on",
    },
  ],
  [3400, { chip: "none" }],
  [1200, { ...coachRest }],
];
export function SceneCoach() {
  const { ref, active } = useInView();
  const f = useScript(coachRest, coachStill, coachScript, active);
  return (
    <div ref={ref} className="select-none">
      <Display title="Mail">
        <Win name="Mail" tone="#c9c9d1" style={full} />
        <Glass
          show={f.chip !== "none"}
          className="inset-x-[8%] bottom-[6%] px-[2.6%] py-[2%] text-[10px]"
        >
          {f.chip === "bound" ? (
            <div className="flex items-center justify-between">
              <span className="text-[#f1ebe2]">
                <span className="text-[#8c8277]">coach </span>
                <span className="rounded-[4px] bg-[#2b2622] px-[5px] py-[1px] font-semibold text-[#f1ebe2] shadow-[0_1.5px_0_#110e0c]">
                  m
                </span>
                <span className="mx-[6px] text-[#a99f92]">→</span>Mail
              </span>
              <span className="text-[#f1ebe2]">Saved</span>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between">
                <span className="text-[#f1ebe2]">
                  <span className="text-[#8c8277]">coach </span>
                  <Star size="11px" className="align-[-1.5px]" /> m{" "}
                  <span className="text-[#a99f92]">→</span> Mail
                </span>
                <span
                  className={`px-[6px] ${f.held ? "rounded-[4px] bg-[#f1e8df] px-[5px] py-[1px] shadow-[0_1.5px_0_#ada093]" : "rounded-[4px] bg-[#2b2622] px-[5px] py-[1px] font-semibold text-[#f1ebe2] shadow-[0_1.5px_0_#110e0c]"}`}
                >
                  <Star size="10px" /> <Star size="10px" />
                </span>
              </div>
              <div className="mt-[1.6%] text-[8.5px] text-[#a99f92]">
                you searched for it 31 times across 6 weeks · about 40 seconds a
                week
              </div>
            </>
          )}
        </Glass>
      </Display>
      <Foot
        lit={f.held || f.key === "star" ? ["star"] : []}
        caption={f.caption}
      />
    </div>
  );
}

// What you write: a line under what reads wrong, a letter on each.
type EditFrame = {
  held: boolean;
  key: string | null;
  labels: boolean;
  fixedA: boolean;
  fixedS: boolean;
  caption: string;
};
const editRest: EditFrame = {
  held: false,
  key: null,
  labels: false,
  fixedA: false,
  fixedS: false,
  caption: "A line under what reads wrong, in any app",
};
const editStill: EditFrame = {
  ...editRest,
  caption: "A line under what reads wrong, in any app",
};
const editScript: Step<EditFrame>[] = [
  [1800, { held: true, caption: "Hold star" }],
  [700, { key: "⇥" }],
  [
    160,
    {
      held: false,
      key: null,
      labels: true,
      caption: "Every mark wears a letter and its fix",
    },
  ],
  [1300, { key: "a", caption: "A letter fixes it" }],
  [160, { key: null, fixedA: true }],
  [900, { key: "s" }],
  [
    160,
    {
      key: null,
      fixedS: true,
      labels: false,
      caption: "No lines: the message was read, and it is right",
    },
  ],
  [3200, { ...editRest }],
];
function Marked({
  word,
  fixed,
  fix,
  letter,
  labels,
  lit,
}: {
  word: string;
  fixed: boolean;
  fix: string;
  letter: string;
  labels: boolean;
  lit: boolean;
}) {
  return (
    <span className="relative">
      <span className={fixed ? "text-[#f1ebe2]" : ""}>
        {fixed ? fix : word}
      </span>
      <span
        className="absolute right-0 -bottom-[1px] left-0 h-[1.5px] rounded-full bg-[#a99f92]"
        style={{ opacity: fixed ? 0 : 0.9 }}
      />
      <Label
        show={labels && !fixed}
        lit={lit}
        className="-top-[10px] -left-[2px] whitespace-nowrap"
      >
        {`${letter} · ${fix}`}
      </Label>
    </span>
  );
}
export function SceneEditor() {
  const { ref, active } = useInView();
  const f = useScript(editRest, editStill, editScript, active);
  return (
    <div ref={ref} className="select-none">
      <Display title="Mail">
        <Win name="Mail" tone="#9fc3a0" style={full}>
          <div className="flex h-[calc(100%-16px)]">
            <Sidebar tone="#9fc3a0" />
            <div className="relative flex-1 p-[10px] text-[9.5px] leading-[2.1] text-[#cfc6ba]">
              <p className="text-[#8c8277]">
                To: Sam · Re: the vendor contract
              </p>
              <p className="mt-[4px]">Hi Sam,</p>
              <p>
                <Marked
                  word="Their"
                  fix="They're"
                  letter="A"
                  fixed={f.fixedA}
                  labels={f.labels}
                  lit={f.key === "a"}
                />
                {" going to "}
                <Marked
                  word="recieve"
                  fix="receive"
                  letter="S"
                  fixed={f.fixedS}
                  labels={f.labels}
                  lit={f.key === "s"}
                />
                {" the signed copy"}
              </p>
              <p>on Thursday. Let me know if that works.</p>
            </div>
          </div>
        </Win>
      </Display>
      <Foot lit={starLit(f.held, f.key)} caption={f.caption} />
    </div>
  );
}
