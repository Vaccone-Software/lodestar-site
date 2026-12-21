// The guide, as data. One page per destination under the names the front
// page uses. Each page has the same anatomy: the first minute, the lessons
// for when you are ready, the fine print nobody finds on their own, the
// reason it works this way, and the config lines that belong to it.
// Scenes are named here and resolved in the page, so this file stays
// plain data the search can read.

export type Lesson = {
  /** What you want, not the key. */
  title: string;
  /** The keys, in the order pressed; "star" is the hold. */
  keys: string[];
  /** Which keys to light on the keyboard when there is no scene. */
  lit?: string[];
  rule: string;
  scene?: string;
  /** Marks a part of Lodestar nobody finds by pressing keys. */
  hidden?: boolean;
  /** Keys and what they do, when a lesson is a table rather than a line. */
  table?: [string, string][];
};

export type GuidePage = {
  slug: string;
  name: string;
  /** The title in search results: the task, in a search's words. */
  title: string;
  /** The door this page teaches, when it teaches one. */
  door?: "write" | "switch" | "keep" | "speak";
  blurb: string;
  /** The line under the title in search results: what the page teaches, in
      a search's words, at most 160 characters so it is never cut. */
  description: string;
  first: Lesson;
  ready: Lesson[];
  finePrint: string[];
  why: string;
  options: string[];
};

export const guide: GuidePage[] = [
  {
    slug: "application",
    title: "Open and Switch Apps from the Keyboard on Mac",
    door: "switch",
    name: "An application",
    blurb: "Letters, the launcher, and the map of every key.",
    description:
      "Open any app or window on your Mac with one key and a letter. Give apps their letters, find the ones without, and reach a window you lost.",
    first: {
      title: "Get to an app",
      keys: ["star", "M"],
      rule: "Star is the right ⌘ key. Hold it and press a letter, and that app comes forward and fills the display, opened first if it was closed. The first time you press a letter nothing is on, Lodestar asks which app it should open.",
      scene: "app",
    },
    ready: [
      {
        title: "See what every key does",
        keys: ["star"],
        lit: ["star"],
        rule: "Hold star by itself for half a second and the map appears. It is your keyboard, with what each key does, your apps and browser profiles on their letters, and your open windows on the numbers. Let go and it is gone.",
      },
      {
        title: "Find an app you have not given a letter",
        keys: ["star", "space"],
        rule: "The launcher lists your applications, ranked by how well they match and how often you go there. With nothing typed it shows what you use most. An app that has a letter shows it, so every search teaches you the faster way.",
        scene: "launcher",
      },
      {
        title: "Change your letters",
        keys: ["star", "="],
        lit: ["star", "="],
        rule: "The map stays up. Press or click any letter to give it another app, or free it with ⌫. In the launcher, ⌘K on an app asks which letter should open it, and a browser can have a letter for each profile.",
      },
      {
        title: "Look up the keys for what you are doing",
        keys: ["star", "?"],
        lit: ["star", "⇧", "/"],
        rule: "Star and a question mark shows every key. Inside Click, Scroll, Keep, Select or Layouts it shows only that one's, at the side of the screen, so you can keep working beside it.",
      },
      {
        title: "Arrive beside, not in front",
        keys: ["star", "⇧", "M"],
        lit: ["star", "⇧", "m"],
        rule: "Shift with a letter puts the app beside what you have instead of over it, in equal shares.",
      },
      {
        title: "Reach a window you lost",
        keys: ["star", "⇧", "⇥"],
        rule: "This lists the other windows of the app you are in, most recent first. Type part of a title or walk the list. In the launcher, ⇥ on a running app shows its windows the same way.",
        scene: "chooser",
      },
      {
        title: "Two letters when one runs out",
        keys: ["star", "E", "O"],
        lit: ["star", "e", "o"],
        rule: "An app can sit on two letters, such as e then o for Outlook, with e for email. After the first letter Lodestar waits as long as you like and shows what can come next. A wrong letter keeps you in place with a note. Only finishing or esc ends it.",
      },
      {
        title: "Play an opening again",
        keys: [],
        lit: [],
        rule: "The first launch is a short opening, done with the real keys. Click, Scroll, Keep, Select and Layouts each have a shorter one, shown the first time you open them. To play any of them again, click the star in the menu bar, then How Lodestar Works.",
      },
    ],
    finePrint: [
      "A tap of star works like holding it: the next key within a second counts as if star were down.",
      "Between two letters, stray keystrokes are swallowed. Nothing leaks into the app you were in.",
      "An app already visible on another display is focused where it is, and its arrangement is untouched. Anything hidden or newly opened arrives on the display under the pointer.",
      "A letter clears the display of the windows Lodestar placed there, so one app filling the display is what you get. star ← puts them back.",
      "Windows Lodestar did not open are left alone. A dialog, a file reveal or a ⌘N window floats exactly as macOS would have it.",
      "Every letter is yours to give. What Lodestar does itself sits on the other keys.",
      "Several letters can mean the same browser as long as each opens a different profile. A duplicate is refused by naming the letter that already has it.",
    ],
    why: "Applications are stable, can always be opened again, and there is one of each, so a letter can always mean the same one. That makes them the safe foundation of everything else, and it is why Lodestar starts there. Measured on one hand over a year, a single letter under star misfired at zero and every pair misfired more, which is why single letters come first and pairs come only when the letters run out.",
    options: [
      "graph",
      "gestures.graph",
      "gestures.launcher",
      "lode.trigger",
      "lode.tap",
    ],
  },
  {
    slug: "layout",
    title: "Arrange Windows Side by Side and Save Layouts on Mac",
    door: "switch",
    name: "A layout",
    blurb: "Side by side, saved layouts, places, displays, and undo.",
    description:
      "Put two windows side by side, save a set of windows and bring it back with a letter, send windows to another display, and undo, from the Mac keyboard.",
    first: {
      title: "Put two apps side by side",
      keys: ["star", "M", "B"],
      rule: "Hold star and press two letters before you let go. The second arrives beside the first. Three make columns. Let go, and the arrangement stands.",
      scene: "chord",
    },
    ready: [
      {
        title: "Save your windows, and bring them back",
        keys: ["star", "'", "⇧W"],
        rule: "Star and a quote shows the map with your saved layouts on it. Shift and a letter saves the windows you have open on that letter. The letter by itself puts them back, opening the apps that are closed. A second quote saves over the latest one.",
        scene: "layouts",
      },
      {
        title: "Go back",
        keys: ["star", "←"],
        rule: "Undo the last change to your windows, whether that was a letter, a split or a layout. Redo with →. There is one history across every display.",
        scene: "undo",
      },
      {
        title: "Go to a window by its place",
        keys: ["star", "3"],
        lit: ["star", "3"],
        rule: "The windows in the layout are numbered left to right, top to bottom, and star with a digit goes to that one. 9 is always the last. Hold star alone and the map shows which window has which number.",
      },
      {
        title: "Fill the display with any window",
        keys: ["star", "0"],
        lit: ["star", "0"],
        rule: "The window you are in fills the display and the others step out of the way. ⇧0 joins it beside them instead. This is also how a window Lodestar did not open becomes one it arranges.",
        hidden: true,
      },
      {
        title: "Turn columns into rows",
        keys: ["star", "\\"],
        lit: ["star", "\\"],
        rule: "Side by side becomes top and bottom, and back.",
      },
      {
        title: "Send a window to the other display",
        keys: ["star", "]"],
        lit: ["star", "]"],
        rule: "The window you are in moves to the next display and fills it. [ goes the other way. Shift arrives beside what is there.",
      },
      {
        title: "Move a window to a place",
        keys: ["star", "⇧2"],
        lit: ["star", "⇧", "2"],
        rule: "Shift with a digit moves the window you are in to that place, shifting the others along.",
      },
      {
        title: "Delete a layout",
        keys: ["star", "'", "⌫", "W"],
        lit: ["⌫", "w"],
        rule: "Delete inside Layouts means the next letter you press is removed rather than opened. Delete again changes your mind.",
      },
    ],
    finePrint: [
      "Every display has its own layout, with its own windows, direction and numbers. What you press acts on the display under the pointer.",
      "Unplug a display and its windows quietly step aside. Plug the same one back in and the arrangement returns, minus anything you placed elsewhere while it was gone.",
      "A layout can sit on two letters too. A letter that starts one of those cannot hold a layout of its own.",
      "A layout remembers every display and puts each window back on its own, or on the one you are using if that display is unplugged.",
      "Reaching a hidden window another way, with ⌘Tab or the Dock, brings it back where it was.",
    ],
    why: "One window among ten is hard to pin down and cannot always be made again, so layouts carry the real technical risk and were built last, on top of the letters. They earn their place because eliminating a step beats making one faster by any margin. On the day two letters in one hold shipped, a side by side arrangement went from 2.1 seconds to 757 milliseconds.",
    options: [
      "gestures.breaths",
      "gestures.index-jump",
      "gestures.maximize",
      "gestures.flip-orientation",
      "gestures.display-move",
      "gestures.layout-undo",
    ],
  },
  {
    slug: "page",
    title: "Open Websites and Browser Profiles from the Keyboard on Mac",
    name: "A page",
    blurb: "Ask, saved names, profiles, and links clicked anywhere.",
    description:
      "Open sites and searches in the right browser profile from the keyboard, give sites short names, and send every link you click to the profile it belongs in.",
    first: {
      title: "Open a site",
      keys: ["star", "⏎"],
      rule: "Ask takes a name you saved, a site, or a search. Each row shows the browser profile it will open in, and return opens it there. Shift return opens it beside what you have.",
      scene: "page",
    },
    ready: [
      {
        title: "Name a site, or route every link like it",
        keys: ["⌘K"],
        rule: "⌘K on a row opens its card. a saves the site under a short name. r sends everything matching it to one profile from then on, including links you click in other apps. d removes a saved link. The card always says why a page opens where it does.",
        scene: "promote",
      },
      {
        title: "Open it somewhere else, once",
        keys: ["⌘K", "o"],
        lit: ["⌘", "k"],
        rule: "On the same card, o lists every browser on your Mac and then its profiles. Choose one and this page opens there. Nothing is saved, and the next page opens where it always would.",
      },
      {
        title: "Search",
        keys: ["star", "⏎"],
        lit: ["star", "⏎"],
        rule: "Anything that is not a site is a search. Routes apply to searches too, so a search starting with a client's name opens in the profile that client lives in.",
      },
      {
        title: "Route the links you click",
        keys: [],
        lit: [],
        rule: "From the menu bar, Route Clicked Links Through Lodestar applies your routes to every link clicked in any app. A link that matches no rule goes to your default browser, untouched. The same item gives the role back.",
        hidden: true,
      },
      {
        title: "Dev servers",
        keys: ["star", "⏎"],
        lit: ["star", "⏎"],
        rule: "localhost:3000, box.local and private addresses are places to go, not searches, and they open over http because a machine on your desk has no certificate.",
        hidden: true,
      },
    ],
    finePrint: [
      "The longest matching route wins. Where no route matches, a page opens in the default browser you choose under Routing in Settings, or in the browser window you were in last if you have not chosen one.",
      "A profile is named as browser:Name, the same form everywhere. The browser's own profile list is the authority, and every name is checked against it.",
      "A clicked link that matches a rule goes to its profile and nothing else happens. Your windows are not rearranged for a link someone sent you.",
      "Uninstalling gives links back to the browser that had them first.",
      "Profiles are read from Brave, Chrome, Edge, Safari, Firefox and Zen. Every other browser on your Mac is opened as it is.",
      "macOS can keep a browser's profiles from Lodestar without saying so. Settings has a row for each browser under Routing that says when a switch is off, and Allow opens the page it is on.",
    ],
    why: "Choosing a profile is a decision made again every time a link arrives, and the hand cannot learn a decision. So a page is given its place once. The half of the problem that needed it most was never the bar, where you already have the chance to choose. It was the clicked link, where you have none.",
    options: [
      "web.links",
      "web.routes",
      "web.default",
      "web.search-url",
      "web.clicks.enabled",
      "gestures.web-bar",
    ],
  },
  {
    slug: "button",
    title: "Click Buttons and Links from the Keyboard on Mac",
    name: "A button",
    blurb: "Letters on what you can click, menus under search, and scrolling.",
    description:
      "Click any button or link on your Mac by pressing its letter. Right click, fill in forms, run menu commands by name and scroll, without the mouse.",
    first: {
      title: "Click a button",
      keys: ["star", ";"],
      rule: "What you can click wears a letter. Press the letter and it is clicked. A letter does nothing until it has been on screen long enough to read, so a key pressed too soon never clicks something you had not seen.",
      scene: "button",
    },
    ready: [
      {
        title: "Click something with no letter on it",
        keys: ["star", ";", "/"],
        lit: ["/"],
        rule: "Press slash and type a word you can see. The best match wears ⏎, and return clicks it. If it marked the wrong one, ⌥ with a letter takes another match.",
      },
      {
        title: "Chain click",
        keys: ["star", ";", "⇧A"],
        lit: ["⇧", "a"],
        rule: "Shift with the letter clicks and then puts up new letters, so you can work through a form or a menu without leaving Click.",
      },
      {
        title: "Right click",
        keys: ["star", ";", "⌃A"],
        lit: ["⌃", "a"],
        rule: "Control with the letter opens the menu a right click would.",
      },
      {
        title: "Open a link in a new tab",
        keys: ["star", ";", "⌘A"],
        lit: ["⌘", "a"],
        rule: "Command with the letter opens the link in a new tab. Add Shift to stay for the next one.",
      },
      {
        title: "Run a menu command",
        keys: ["star", "-"],
        rule: "Commands searches the app's whole menu bar. Type part of a command and run it. Each row shows the app's own shortcut, so the faster way teaches itself.",
        scene: "commands",
      },
      {
        title: "Scroll from the keys",
        keys: ["star", "`"],
        rule: "Hold j to go down, k to go up, and h or l to go sideways. The page moves at one speed and stops when you let go. d and u move half a page, gg and ⇧G go to the ends, and Shift with j or k goes faster.",
        scene: "scroll",
      },
      {
        title: "Scroll a different part of the window",
        keys: ["star", "`", "/"],
        lit: ["/"],
        rule: "Press slash and type a word in the part you want, such as the sidebar. The pointer moves there and nothing is clicked. It works in the window beside you too.",
      },
    ],
    finePrint: [
      "On a chip with two letters, the last key decides how it is clicked.",
      "Clicking a text field puts your cursor in it and ends Click, so what you type next goes there.",
      "⌫ in an empty search brings the letters back. esc ends Click, from the search or from the letters.",
      "Any other star gesture leaves Click or Scroll and happens at once. star M while scrolling takes you to Mail.",
      "A click or a swipe of your own ends Scroll, so it never swallows what you type next.",
      "Scrolling follows your natural scrolling setting. 0 and $ go to the left and right edges.",
      "The first star ; may ask for Screen Recording, which the search reads the screen with. Until you allow it, the letters still work.",
      "A heavy page never holds up the letters, because reading the window does not wait for the app.",
    ],
    why: "The app is asked what can be clicked, and anything it cannot name is found by the words on the screen. That is what makes a terminal, a browser and a chat the same to click in. It used to search as you typed, and the first letter of a word kept clicking something else, so searching now begins with a slash, here and everywhere else.",
    options: [
      "gestures.hints",
      "gestures.commands",
      "gestures.scroll",
      "scroll.speed",
    ],
  },
  {
    slug: "text",
    title: "Select Text on Screen from the Keyboard on Mac",
    name: "Text on screen",
    blurb: "Select by typing, one word or a whole passage, in any app.",
    description:
      "Select text anywhere on your Mac by typing a few letters of it: one word, several lines or a whole passage, in any app, without the mouse.",
    first: {
      title: "Select text by typing it",
      keys: ["star", "/"],
      rule: "Type the first word you want, and return starts there. Type the last word you want, and return copies everything between. The first few letters of each are enough.",
      scene: "text",
    },
    ready: [
      {
        title: "Take one word",
        keys: ["star", "/", "⏎", "⌘C"],
        lit: ["⌘", "c"],
        rule: "After the first word, ⌘C copies just that word and Select is done.",
      },
      {
        title: "Choose another match",
        keys: ["⌥A"],
        lit: ["⌥", "a"],
        rule: "The best match wears ⏎ and the others wear a letter. ⌥ with that letter takes it instead. ⌫ goes back a step at any point.",
      },
      {
        title: "Span lines and columns",
        keys: ["star", "/"],
        lit: ["star", "/"],
        rule: "The end can be on any line, or in a window beside. The selection runs the way reading does, down the column your two words share, so a sidebar stays out of the copy.",
        hidden: true,
      },
    ],
    finePrint: [
      "The copy is made the moment the second word lands. The highlight stays until your next key or click.",
      "esc after the first word copies that word.",
      "A single character matches whole words only, so i finds the word I rather than every letter i.",
      "Whole words are taken, so a few characters name a word and a web address comes out complete.",
      "Text is read twice. What the screen shows is copied at once, then the app is asked to select the same words, and its own text stands where the two agree.",
      "Inside a field you are editing, the selection becomes the app's own, so delete and replace work as they always do.",
      "The first star / asks for Screen Recording. Without it, Select covers what the app itself can name.",
    ],
    why: "Text is the last thing people still reach for the mouse to do. It needs no letter of its own, because it is made of the characters your keyboard already types. So what you read is what you type to select it.",
    options: ["gestures.select"],
  },
  {
    slug: "clipboard",
    title: "Clipboard History on Mac: Paste, Pin and Search",
    door: "keep",
    name: "What you copied",
    blurb:
      "Recent copies under letters, keepsakes under numbers, and a search that reads screenshots.",
    description:
      "Free clipboard history for Mac: paste a recent copy with a letter, keep what you paste often, search everything and find screenshots by their words.",
    first: {
      title: "Paste something from earlier",
      keys: ["⇧⌘V", "K"],
      rule: "Keep opens along the bottom with your eight latest copies, each over the key that pastes it. The newest is on j, under your index finger, then k, l and the semicolon, then f, d, s and a. The letter pastes it as plain text and Keep closes.",
      scene: "clipboard",
    },
    ready: [
      {
        title: "Keep what you paste often",
        keys: ["⇧⌘V", "⌘J", "K"],
        lit: ["⌘", "k"],
        rule: "⌘ with a card's letter opens its options, and k keeps it. A keepsake sits on 1 to 4 and never moves. Lodestar suggests a name from its first words, and return takes it.",
      },
      {
        title: "Search what you copied",
        keys: ["⇧⌘V", "/"],
        lit: ["/"],
        rule: "Slash searches. Return pastes the best match, and ⌥ with a letter pastes another one. ⇥ shows copies from one app only.",
      },
      {
        title: "Paste with formatting",
        keys: ["⇧⌘V", "⇧J"],
        lit: ["⇧", "j"],
        rule: "Shift with the letter pastes the copy as it was, with whatever formatting the app gave it.",
      },
      {
        title: "Paste converted",
        keys: ["⇧⌘V", "⌃J"],
        lit: ["⌃", "j"],
        rule: "Control with the letter pastes what Lodestar made of the card: a sum's answer, a color's name, a measurement in your units, or a time in your time zone. Hold Control to see which cards have one.",
      },
      {
        title: "Edit, save or delete a card",
        keys: ["⇧⌘V", "⌘J"],
        lit: ["⌘", "j"],
        rule: "In a card's options, e edits text or shows an image large, s saves an image, and d deletes the card. x stops Lodestar keeping anything from that app again. A copied file adds f to show it in Finder and o to open it.",
      },
      {
        title: "Save an image by name",
        keys: ["⇧⌘V", "⌘J", "S"],
        lit: ["s"],
        rule: "The name is already filled in with where the image came from and when, so return alone saves it. Or edit it: a slash is a subfolder, and ending in .jpg saves a JPEG.",
      },
      {
        title: "Find a screenshot by its words",
        keys: ["⇧⌘V", "/"],
        lit: ["/"],
        rule: "An image is read once, a moment after you copy it, and its words join the search. A screenshot of an error is found by the error. A copy from a browser remembers its site, so github finds everything you copied there.",
        hidden: true,
      },
      {
        title: "Bring words from another window",
        keys: ["⇧⌘V", "="],
        lit: ["="],
        rule: "Press equals and type a word you can see in another window. The text around it takes a card's place, and its letter pastes it where you were writing.",
        hidden: true,
      },
    ],
    finePrint: [
      "Copying reorders the cards. Pasting never does, so the letters hold still while you use them.",
      "A copy of several files stays one card that pastes all of them.",
      "When all four keepsakes are full, keeping another one asks which to replace. The oldest copies leave first when space runs out, and keepsakes never do.",
      "Search finds a color by its name, so orange finds the orange you copied as a hex.",
      "Anything a password manager marks as concealed is never kept. Nor is anything from an app you exclude, or containing a phrase you exclude.",
      "In a password field macOS blocks typed keys, so Lodestar puts the copy on the clipboard and asks you to press ⌘V yourself.",
      "The history is encrypted on your disk, left out of backups, and readable only by you.",
      "⌘V inside the search pastes into it. The same works in the launcher, Commands, Ask, Select and Click.",
    ],
    why: "What you want most is the last thing you copied, so it sits under your strongest finger and is the largest card. This is the one gesture that does not start with star, because pasting happens in the middle of typing.",
    options: [
      "clipboard.enabled",
      "clipboard.save-to",
      "clipboard.exclude",
      "clipboard.exclude-apps",
      "app.units",
      "clipboard.max-size-mb",
    ],
  },
  {
    slug: "say",
    title: "Dictation on Mac: Speak, Edit and Place Your Words",
    door: "speak",
    name: "What you say",
    blurb:
      "Dictation into any field, editing as you talk, and a Vim style for those who want it.",
    description:
      "Dictation for Mac you can edit before it lands. Speak into any field, fix a word as you go, revise what a field holds and teach it names, all on your Mac.",
    first: {
      title: "Dictate into any field",
      keys: ["star", "."],
      rule: "The draft opens at the foot of the screen and the words appear as you say them. Type into the same sentence. Return puts it where your cursor was. Recognition runs on your Mac.",
      scene: "speech",
    },
    ready: [
      {
        title: "Fix a word without stopping",
        keys: ["⌥←", "⌥⌫"],
        lit: ["⌥", "◀"],
        rule: "The draft edits like any text field on your Mac. Click a word, or move to it with the arrows, and type over it. ⌥ with an arrow moves by a word and ⌥⌫ deletes one. The microphone keeps listening.",
      },
      {
        title: "Revise what a field already holds",
        keys: ["star", "⇧."],
        rule: "The field's text, or what you selected in it, opens in the draft with the microphone off. Change it, and return puts it back exactly where it was.",
        scene: "edit",
      },
      {
        title: "Close it without sending",
        keys: ["esc"],
        lit: ["esc"],
        rule: "esc closes the draft and keeps what you said in the clipboard, so nothing is lost.",
      },
      {
        title: "Teach it a name",
        keys: [],
        lit: [],
        rule: "Add the names and terms speech gets wrong under Speak in Settings, and a word that sounds like one is written as it.",
      },
      {
        title: "Edit in the Vim style",
        keys: [],
        lit: [],
        rule: "For people who know Vim, Speak in Settings has a Vim style. esc then leaves typing for normal mode, and these are the moves a draft needs.",
        hidden: true,
        table: [
          ["h j k l", "Move by a character, and by the lines you see."],
          ["w · b", "Forward and back by a word."],
          [
            "f x · F x",
            "To the next or the previous x. Every letter you can reach lights while the move is pending.",
          ],
          ["t x · T x", "To just before it."],
          [
            "c motion",
            "Change what the motion covers, then type. cw changes the word.",
          ],
          ["d motion", "Delete it. dw, d$ to the end of the line."],
          ["y motion · p", "Copy it, and paste."],
          [
            "iw · aw",
            "The word under the cursor, without or with the space beside it.",
          ],
          [
            "q · b",
            "Any quoted thing, any bracketed thing. ciq changes what is inside the quotes.",
          ],
          ["sa · sd · sr", "Wrap in a pair, remove one, or swap one."],
          ["]s · [s", "To the next or the previous editor mark."],
          ["z= · zg", "Take the mark's fix, or keep the word as written."],
          ["u · .", "Undo, and repeat the last change."],
          ["⏎ · ⇧⏎", "Send from any mode. Shift return is a new line."],
        ],
      },
    ],
    finePrint: [
      "Words arrive grey and settle as they are understood. A second model hears the sentence again and takes out the words you took back.",
      "The models are chosen for your Mac and download once, after you say yes.",
      "Up and down follow the lines you see, not the paragraphs beneath them.",
      "In the Vim style, only y and p touch the clipboard. esc clears a pending command first, then a selection, and only then closes.",
      "The microphone is your Mac's default input unless you name another. A headset that goes silent is tried again.",
    ],
    why: "Speech makes mistakes, and a mistake is easiest to fix before the words have gone anywhere. So what you say lands in a draft first, where typing and talking share one cursor, and it reaches your app only when you press return.",
    options: [
      "gestures.draft",
      "draft.editing-style",
      "draft.input",
      "draft.words",
    ],
  },
  {
    slug: "write",
    title: "Check Spelling and Grammar as You Type on Mac",
    door: "write",
    name: "What you write",
    blurb: "A line under what reads wrong, and a letter to fix it.",
    description:
      "Free spelling and grammar checking for Mac as you type, in any app. A line under what reads wrong, and a letter to fix it or keep it as written.",
    first: {
      title: "Fix a mistake",
      keys: ["star", "⇥"],
      rule: "The editor reads the field you are writing in and draws one thin line under a misspelled word or a slip of grammar. Star and tab puts a letter on every line, beside the fix. The letter applies it. A field with no lines has been read and is fine.",
      scene: "editor",
    },
    ready: [
      {
        title: "Say yes to it once",
        keys: ["star", "⇥"],
        lit: ["star", "⇥"],
        rule: "The editor asks before it reads anything or downloads a model. Say yes and it starts. Say no and it stays off. Until you answer, star and tab asks again.",
      },
      {
        title: "Fix everything at once",
        keys: ["star", "⇥", "⏎"],
        lit: ["⏎"],
        rule: "With the letters up, return applies every fix you can see and closes. Each one is a step in the app's own undo, so ⌘Z takes it back.",
      },
      {
        title: "Keep what you wrote",
        keys: ["star", "⇥", "⇧A"],
        lit: ["⇧", "a"],
        rule: "Shift with the letter says the words are right, and the line goes. ⌥ with the letter also teaches Lodestar a name it did not know, so it is never marked again, in the draft either.",
      },
      {
        title: "Answer with the mouse",
        keys: [],
        lit: [],
        rule: "Rest the pointer on a line and a small card shows the fix, with Accept and Keep as written. It never takes the focus, so you can keep typing where you were.",
        hidden: true,
      },
      {
        title: "How closely it reads",
        keys: [],
        lit: [],
        rule: "Lodestar chooses the model your Mac suits, and Settings says which. Spelling needs none at all. With Apple Intelligence it can use Apple's own. With 16 GB of memory it uses a 3.6 GB model that takes about 4 GB while you write, and with 64 GB the most precise one.",
      },
    ],
    finePrint: [
      "It corrects spelling and grammar. It never rewords, never changes your tone, and leaves names, lowercase and casual words alone, along with anything inside code or a link.",
      "Google Docs is not read yet. It draws its text itself and keeps it from other apps, so a document there gets no lines.",
      "A sentence is read when you finish it or pause in it, so a word is never marked while you are still typing it.",
      "The easiest letters go to the marks nearest your cursor.",
      "It spells the way your Mac does. A Mac set to British English is held to British spelling.",
      "The same marks appear under what you dictate, in the draft.",
      "The model loads when you start typing and gives its memory back two minutes after you stop, or at once when macOS says memory is short. It downloads in the background, and never over a metered connection.",
      "Your text never leaves the Mac and is never kept. What Lodestar records is counts: marks shown, fixed and kept, by app.",
    ],
    why: "Silence is the statement that all is well: no badge, no score, no panel beside the text. A checker is most often confidently wrong about names, and a fix you did not see is not one you agreed to. So nothing changes by itself, and every fix is shown before you take it.",
    options: ["editor.enabled", "editor.skip-apps", "draft.words"],
  },
  {
    slug: "coach",
    title: "Keyboard Shortcut Suggestions That Learn From You",
    name: "The coach",
    blurb: "What it can offer, what it records, and how to say no.",
    description:
      "Lodestar's coach notices what you do the long way on your Mac and offers the shortcut. What it can offer, what it records, and how to turn it down.",
    first: {
      title: "Take an offer",
      keys: ["star", "star"],
      rule: "Now and then a card appears with one suggestion, the reason for it, and the time it would save each week. Tap star twice to take it. One line is written to your settings, and nothing else changes.",
      scene: "coach",
    },
    ready: [
      {
        title: "Say not this one",
        keys: ["star", "⌫"],
        lit: ["star", "⌫"],
        rule: "Star and delete turns it down, and it comes back only if the reason keeps growing. Do nothing and the card fades, and it may try again at a better moment.",
      },
      {
        title: "What it can offer",
        keys: [],
        lit: [],
        rule: "A letter for an app you keep finding through the launcher. A shorter way to an app whose two letters keep tripping you. The letter your hand already presses by mistake, given to what it wanted. A layout for two apps that travel together. Meetings, once you have joined a few by hand.",
        hidden: true,
      },
      {
        title: "Lessons for the first weeks",
        keys: [],
        lit: [],
        rule: "What you have not found yet arrives one lesson at a time, on a card with its keys, over the first weeks. A lesson is done when you have used the keys once. Anything you find by yourself is never taught.",
      },
      {
        title: "Close the slow way",
        keys: ["star", "space"],
        lit: ["star"],
        rule: "If you keep opening an app through the launcher when it has a letter, the coach may offer to close that way. Accept, and the launcher answers with the letter and opens the app only on a second return, until your hand has it.",
        hidden: true,
      },
      {
        title: "Read what it knows, or delete it",
        keys: [],
        lit: [],
        rule: "lodestar observations prints the record plainly, because a record you cannot read is one you cannot agree to. lodestar observations clear deletes both records, or one with --logbook or --health.",
      },
      {
        title: "Join a meeting as it starts",
        keys: ["star", "star"],
        rule: "With meetings on, a card appears five minutes before each one, and tapping star twice joins it in the browser profile its calendar belongs to. It is off until you turn it on, and only then is your calendar asked for.",
        scene: "meeting",
      },
    ],
    finePrint: [
      "The record is how you got places, never what you did there: pauses between keys, whether the map was shown, wrong keys, and moves from app to app. No titles, no web addresses, no text.",
      "The coach speaks rarely, a suggestion or two a month at most, and never while your camera is on. After you accept a letter it stays quiet until your hand has it.",
      "Nothing turns off on its own. The coach only ever offers.",
      "Health, on its own switch, keeps the rhythm of your hands: when each key goes down and how long it is held, by hand, finger and kind of key, and how the pointer moves. It never stores which key, but the pattern can partly show what you typed, so it stays on your Mac, encrypted.",
      "The logbook and health each have a switch and a size limit under Wellbeing in Settings, and off means nothing is written.",
    ],
    why: "Seeing a shortcut changes nothing. In the study behind this design, people who could keep using the old way used the new one 29 percent of the time, and half of them never used it at all. When the old way was closed, 73 percent switched. So the coach offers one thing at a time, with its reason, and changes something only when you accept.",
    options: [
      "coach.enabled",
      "coach.stand",
      "observations.logbook",
      "observations.logbook-mb",
      "observations.health",
      "observations.health-mb",
      "meetings.enabled",
      "meetings.calendars",
    ],
  },
  {
    slug: "settings",
    title: "Settings, the Config File and Every Option",
    name: "Settings",
    blurb: "The window, the file, the shell, and every option.",
    description:
      "Every Lodestar setting: the settings window, the plain text config file, the command line, a different star key, updates and starting at login.",
    first: {
      title: "Change anything",
      keys: ["star", ","],
      lit: ["star", ","],
      rule: "Settings opens on nine places around the star, one for each number key: 0 General, then Write, Switch, Keep and Speak, then Operate, Routing, Input and Wellbeing. A digit opens a place from anywhere, a letter works its row, / searches, and ⌘Z undoes. Opened over Keep or the draft, it starts at that one's place.",
    },
    ready: [
      {
        title: "A different star key",
        keys: [],
        lit: ["star"],
        rule: "Star is right ⌘ unless you change it. Left ⌘ is a choice under Input in Settings, and the config file takes any modifier.",
      },
      {
        title: "Updates and login",
        keys: [],
        lit: [],
        rule: "Lodestar checks each day, downloads in the background, verifies the signature and updates in a quiet moment. It starts at login, and restarts itself after a crash but never after you quit. Preview, under General, gets new builds a few days early.",
      },
      {
        title: "The file",
        keys: [],
        lit: [],
        rule: "~/.config/lodestar/lodestar.json holds only what you changed. It is watched: saving applies it at once, and a file that cannot be read is announced once and left alone.",
      },
      {
        title: "From the shell",
        keys: [],
        lit: [],
        rule: "lodestar config set writes one option. lodestar check validates everything, including profile names against the browsers on your Mac. lodestar reload applies. lodestar schema prints every option, typed and described. lodestar diagnose is what to paste into an issue.",
        hidden: true,
      },
    ],
    finePrint: [
      "Every reload checks everything: syntax, unknown names with a did you mean, types and ranges, and profiles against each browser's real list.",
      "The file's $schema line points at a schema written beside it, so an editor completes and explains every option as you type.",
      "In the file, layouts are called breaths and the star key is called lode, the names they had first. A file you already have keeps working.",
      "Your layouts and hidden windows are kept in a file of their own, with a last good copy made at every launch.",
      "The star in the menu bar holds How Lodestar Works, Settings, updates, Send Feedback, Quit and Uninstall.",
    ],
    why: "The window and the file cannot disagree, because both are made from one table in the source. Whether you edit the file, press a key in Settings or accept an offer, the same line is written. A configuration that can be read is one that can be trusted.",
    options: [
      "app.auto-update",
      "app.channel",
      "app.start-at-login",
      "app.show-menu-bar",
      "app.sounds",
      "lode.trigger",
      "keys",
    ],
  },
];
