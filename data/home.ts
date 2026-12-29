// What the homepage says, in Lodestar's voice: the line, the facts under the
// download, and the eight things Lodestar does beyond the four doors, which
// stand on the wall around the launcher. Sentence case, no full stop on a
// line, no dash or semicolon.

export const headline = "Everything one key away";
export const subline =
  "A grammar checker, an app switcher, a clipboard history and dictation, anywhere on your Mac";
/** Which key the star is. It follows the drawn key, or the word "Star". */
export const starKey = "is the right ⌘ key, beside your space bar";
export const facts = "Free · macOS 27 or later · Apple silicon";

/** The wireframe a wall window draws beneath its words. */
export type Kind =
  "sidebar" | "browser" | "code" | "calendar" | "photos" | "term";

export type Feature = {
  id: string;
  name: string;
  line: string;
  /** The gesture, as typed; "×2" is a double tap of the key before it. */
  keys?: string[];
  /** A second gesture, where the feature has two. */
  also?: string[];
  /** The guide page that explains it. */
  guide: string;
  /** Words it is found by in the launcher, beyond its name. */
  alias: string[];
  kind: Kind;
};

/** In wall order: the row above the launcher, then the row below, each left
    to right. */
export const features: Feature[] = [
  {
    id: "layouts",
    name: "Layouts",
    line: "Save the windows you have open and bring them back with a letter",
    keys: ["star", "'", "w"],
    guide: "layout",
    alias: ["layout", "windows", "save", "breaths"],
    kind: "sidebar",
  },
  {
    id: "menus",
    name: "Menu commands",
    line: "Run anything in the menu bar by typing part of its name",
    keys: ["star", "-"],
    guide: "button",
    alias: ["menu", "menus", "commands", "command"],
    kind: "code",
  },
  {
    id: "browser",
    name: "The browser",
    line: "Open a site, a search or a saved link in the right profile",
    keys: ["star", "⏎"],
    guide: "page",
    alias: ["web", "site", "search", "profile", "ask", "links"],
    kind: "browser",
  },
  {
    id: "click",
    name: "Click and scroll",
    line: "Click any button by its letter and scroll without the mouse",
    keys: ["star", ";"],
    also: ["star", "`"],
    guide: "button",
    alias: ["click", "scroll", "buttons", "mouse", "links"],
    kind: "browser",
  },
  {
    id: "select",
    name: "Select text",
    line: "Copy any text on screen by typing where it starts and ends",
    keys: ["star", "/"],
    guide: "text",
    alias: ["text", "highlight", "copy"],
    kind: "term",
  },
  {
    id: "meetings",
    name: "Meetings",
    line: "A card appears before each call, and a double tap joins it",
    keys: ["star", "×2"],
    guide: "coach",
    alias: ["calendar", "zoom", "call", "join"],
    kind: "calendar",
  },
  {
    id: "coach",
    name: "The coach",
    line: "Notices what you do the long way and offers a shortcut",
    keys: ["star", "×2"],
    guide: "coach",
    alias: ["shortcuts", "learn", "suggest"],
    kind: "term",
  },
  {
    id: "health",
    name: "Health record",
    line: "Track your progress and get a clearer view of your own metrics",
    guide: "coach",
    alias: ["health", "progress", "metrics", "data", "insight"],
    kind: "photos",
  },
];
