/* =========================================================
   THE LAST PAGE — script.js
   Vanilla JavaScript: story data (objects and arrays),
   branching logic (if/else), functions, event listeners,
   DOM manipulation and localStorage saving.
   ========================================================= */

{ // everything lives inside this block so names don't leak into the page

/* ---------------------------------------------------------
   1. CLUES — an object of all the clues a player can find
   --------------------------------------------------------- */
const CLUES = {
  page: {
    title: "The Prophetic Page",
    text: "The book wrote that a man with a lantern would find you, and that he would tell you a secret if you were honest with him.",
    where: "Chapter I, the reading desk"
  },
  terminal: {
    title: "The Legacy Terminal",
    text: "An old computer still runs a program called LUMEN ARCHIVE. Its rule: if a visitor enters, the archive wakes up.",
    where: "Chapter I, the back room"
  },
  story: {
    title: "Elias's Story",
    text: "Mira Kade built LUMEN, a groundbreaking data-driven archive. After a catastrophic power failure, she disappeared.",
    where: "Chapter I, told by Elias"
  },
  card: {
    title: "Elias's ID Card",
    text: "ELIAS VARN, HEAD OF SECURITY, VARN DATA SYSTEMS. The caretaker once worked for a technology company.",
    where: "Chapter I, dropped on the floor"
  },
  diary: {
    title: "Mira's Diary",
    text: "On the night of the failure, Mira planned to upload her memories into LUMEN to protect it from investors.",
    where: "Chapter II, Mira's office"
  },
  clipping: {
    title: "The Newspaper Clipping",
    text: "Varn Data Systems planned to buy Ashgrove's state-of-the-art archive. The photo shows Mira with a young Elias Varn.",
    where: "Chapter II, from Nadia Rahm"
  },
  log: {
    title: "The System Log",
    text: "Written twenty years ago: the next visitor will arrive on a stormy night, read the last page and finish the story.",
    where: "Chapter II, the server room"
  }
};

/* ---------------------------------------------------------
   2. CHAPTERS — an array used by the chapter navigation
   --------------------------------------------------------- */
const CHAPTERS = [
  { number: 1, roman: "I", name: "The Book", start: "opening" },
  { number: 2, roman: "II", name: "The Archive", start: "lightsOut" },
  { number: 3, roman: "III", name: "The Last Page", start: "truth" }
];

/* ---------------------------------------------------------
   3. ENDINGS — information for each unique ending screen
   --------------------------------------------------------- */
const ENDINGS = {
  living: {
    type: "Ending 1 of 5 · The hopeful ending",
    title: "The Living Archive",
    summary: "You restored LUMEN carefully, and Mira's memories found a new home. Ashgrove Library came back to life."
  },
  echo: {
    type: "Ending 2 of 5 · The tragic ending",
    title: "The Broken Echo",
    summary: "The emergency switch had damaged too much. Mira's memories survived only as broken fragments."
  },
  silence: {
    type: "Ending 3 of 5 · The peaceful ending",
    title: "The Silent Library",
    summary: "You chose to let Mira rest. LUMEN was switched off for ever, and her story finally ended."
  },
  headline: {
    type: "Ending 4 of 5 · The journalist's ending",
    title: "The Front Page",
    summary: "With Nadia Rahm, you told the whole world the truth about Ashgrove, Elias and Varn Data Systems."
  },
  author: {
    type: "Secret ending · Only for true detectives",
    title: "The Last Page",
    summary: "You found every clue on your path, picked up the pen and became the author of the final chapter."
  }
};

/* ---------------------------------------------------------
   4. SCENE ART — illustrations drawn with SVG code
   --------------------------------------------------------- */

// a tiny random number generator with a seed, so the art looks the same every time
function makeRandom(seed) {
  let value = seed;
  return function () {
    value = (value * 9301 + 49297) % 233280;
    return value / 233280;
  };
}

// draws a bookshelf full of books
function drawShelf(x, y, width, height, rows, seed, dark) {
  const random = makeRandom(seed);
  const colours = dark
    ? ["#1b1f29", "#20232c", "#181c25", "#22252e"]
    : ["#3b2a1a", "#4a3322", "#2c3546", "#5a4a2a", "#3d2b2b", "#283a33"];
  let svg = `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="#100c08"/>`;
  const rowHeight = height / rows;
  for (let r = 0; r < rows; r++) {
    let bookX = x + 6;
    const baseY = y + (r + 1) * rowHeight - 4;
    while (bookX < x + width - 12) {
      const w = 6 + Math.floor(random() * 9);
      const h = rowHeight * (0.55 + random() * 0.35);
      const c = colours[Math.floor(random() * colours.length)];
      svg += `<rect x="${bookX}" y="${baseY - h}" width="${w}" height="${h}" fill="${c}"/>`;
      bookX += w + 1;
    }
    svg += `<rect x="${x}" y="${baseY}" width="${width}" height="4" fill="#2a1d10"/>`;
  }
  return svg;
}

// falling rain lines inside a window
function drawRain(x, y, width, height, seed) {
  const random = makeRandom(seed);
  let lines = "";
  for (let i = 0; i < 26; i++) {
    const lx = x + random() * width;
    const ly = y + random() * height;
    const delay = (random() * 0.8).toFixed(2);
    lines += `<line x1="${lx}" y1="${ly}" x2="${lx - 4}" y2="${ly + 16}" style="animation-delay:-${delay}s"/>`;
  }
  return `<g class="rain-lines" stroke="#9fb0c8" stroke-opacity="0.35" stroke-width="1">${lines}</g>`;
}

function libraryArt(mood) {
  // mood: "night", "dawn" or "silent"
  const sky = mood === "dawn" ? ["#f0b36b", "#6d4a5e"] : ["#22324f", "#0d1524"];
  const beam = mood === "silent" ? 0 : mood === "dawn" ? 0.35 : 0.18;
  const glow = mood === "silent" ? 0 : 0.9;
  return `<svg viewBox="0 0 800 300" xmlns="http://www.w3.org/2000/svg" role="img">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient>
      <radialGradient id="bookGlow"><stop offset="0" stop-color="#f6dc9a" stop-opacity="${glow}"/><stop offset="1" stop-color="#f6dc9a" stop-opacity="0"/></radialGradient>
      <clipPath id="win"><path d="M330 220 V90 a70 70 0 0 1 140 0 V220 Z"/></clipPath>
    </defs>
    <rect width="800" height="300" fill="${mood === "dawn" ? "#2a2230" : "#0f1729"}"/>
    <path d="M330 220 V90 a70 70 0 0 1 140 0 V220 Z" fill="url(#sky)"/>
    ${mood === "dawn" ? "" : `<circle cx="430" cy="70" r="16" fill="#e9dcc0" opacity="0.85" clip-path="url(#win)"/>`}
    <g clip-path="url(#win)">${mood === "night" ? drawRain(330, 20, 140, 200, 7) : ""}</g>
    <path d="M330 220 V90 a70 70 0 0 1 140 0 V220 Z M400 20 V220 M330 130 H470" fill="none" stroke="#0a0f1a" stroke-width="6"/>
    <polygon points="335,220 465,220 560,300 240,300" fill="#e9dcc0" opacity="${beam}"/>
    ${drawShelf(20, 40, 250, 230, 5, 3, mood === "silent")}
    ${drawShelf(530, 40, 250, 230, 5, 11, mood === "silent")}
    <rect x="0" y="270" width="800" height="30" fill="#0a0806"/>
    <rect x="300" y="240" width="200" height="14" fill="#3a2614"/>
    <rect x="320" y="254" width="12" height="40" fill="#2a1a0c"/><rect x="468" y="254" width="12" height="40" fill="#2a1a0c"/>
    <ellipse class="flicker" cx="400" cy="232" rx="90" ry="40" fill="url(#bookGlow)"/>
    <path d="M370 238 L400 232 L430 238 L430 228 L400 222 L370 228 Z" fill="${mood === "silent" ? "#3a3326" : "#e9dcc0"}"/>
    <path d="M400 222 V232" stroke="#8a6a33" stroke-width="1"/>
  </svg>`;
}

function hallArt() {
  return `<svg viewBox="0 0 800 300" xmlns="http://www.w3.org/2000/svg" role="img">
    <defs>
      <radialGradient id="screenGlow"><stop offset="0" stop-color="#5fe39a" stop-opacity="0.55"/><stop offset="1" stop-color="#5fe39a" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="800" height="300" fill="#0c1322"/>
    <polygon points="0,0 260,70 260,250 0,300" fill="#120e0a"/>
    <polygon points="800,0 540,70 540,250 800,300" fill="#120e0a"/>
    ${drawShelf(30, 40, 180, 220, 4, 21)}
    ${drawShelf(590, 40, 180, 220, 4, 27)}
    <rect x="260" y="70" width="280" height="180" fill="#0a0f1a"/>
    <ellipse class="flicker" cx="400" cy="170" rx="170" ry="110" fill="url(#screenGlow)"/>
    <rect x="335" y="125" width="130" height="95" rx="6" fill="#d8d0bc"/>
    <rect x="347" y="135" width="106" height="70" fill="#0f1a14"/>
    <text x="354" y="155" fill="#7ee2a8" font-family="Courier New, monospace" font-size="10">LUMEN v2.3</text>
    <text x="354" y="172" fill="#7ee2a8" font-family="Courier New, monospace" font-size="10">VISITOR</text>
    <text x="354" y="189" fill="#7ee2a8" font-family="Courier New, monospace" font-size="10">DETECTED<tspan class="blink">_</tspan></text>
    <rect x="320" y="220" width="160" height="16" fill="#bfb6a0"/>
    <rect x="250" y="236" width="300" height="12" fill="#2b1d10"/>
    <path d="M140 260 q80 -20 120 -60" stroke="#1c1712" stroke-width="40" fill="none" opacity="0.6"/>
    <rect x="0" y="270" width="800" height="30" fill="#0a0806"/>
  </svg>`;
}

function officeArt() {
  const random = makeRandom(5);
  let notes = "";
  for (let i = 0; i < 18; i++) {
    const nx = 40 + random() * 260;
    const ny = 40 + random() * 120;
    const tilt = (random() * 16 - 8).toFixed(1);
    const c = random() > 0.5 ? "#e9dcc0" : "#c9a45c";
    notes += `<rect x="${nx}" y="${ny}" width="26" height="26" fill="${c}" opacity="0.85" transform="rotate(${tilt} ${nx + 13} ${ny + 13})"/>`;
  }
  return `<svg viewBox="0 0 800 300" xmlns="http://www.w3.org/2000/svg" role="img">
    <rect width="800" height="300" fill="#141a28"/>
    ${notes}
    <path d="M60 60 L180 120 L290 80" stroke="#8a6a33" stroke-width="1" fill="none" opacity="0.6"/>
    <rect x="520" y="40" width="200" height="150" fill="#1f2d48"/>
    ${drawRain(520, 40, 200, 150, 13)}
    <path d="M520 40 h200 v150 h-200 Z M620 40 v150 M520 115 h200" fill="none" stroke="#0a0f1a" stroke-width="6"/>
    <polygon points="430,120 470,120 560,250 340,250" fill="#f6dc9a" opacity="0.18" class="flicker"/>
    <path d="M450 60 L450 110" stroke="#2a2a2a" stroke-width="4"/>
    <path d="M425 120 L475 120 L462 100 L438 100 Z" fill="#c9a45c"/>
    <rect x="200" y="240" width="460" height="16" fill="#3a2614"/>
    <rect x="300" y="200" width="100" height="40" rx="3" fill="#d8d0bc"/>
    <rect x="307" y="206" width="86" height="28" fill="#0f1a14"/>
    <rect x="460" y="222" width="70" height="18" fill="#e9dcc0"/>
    <rect x="560" y="216" width="18" height="24" rx="3" fill="#b5523b"/>
    <path d="M565 210 q4 -8 0 -14" stroke="#e9dcc0" stroke-opacity="0.4" fill="none" class="drift"/>
    <rect x="0" y="256" width="800" height="44" fill="#0a0806"/>
  </svg>`;
}

function basementArt(broken) {
  const random = makeRandom(broken ? 99 : 42);
  let racks = "";
  for (let i = 0; i < 6; i++) {
    const rx = 30 + i * 128;
    if (i === 2 || i === 3) continue; // space for the monitor
    racks += `<rect x="${rx}" y="40" width="96" height="220" fill="#0b0e14" stroke="#1d2433"/>`;
    for (let row = 0; row < 14; row++) {
      const ry = 52 + row * 15;
      racks += `<rect x="${rx + 8}" y="${ry}" width="80" height="10" fill="#141a26"/>`;
      for (let led = 0; led < 3; led++) {
        const red = broken ? random() > 0.3 : random() > 0.8;
        const cls = ["blink", "blink b2", "blink b3"][Math.floor(random() * 3)];
        racks += `<circle class="${cls}" cx="${rx + 66 + led * 7}" cy="${ry + 5}" r="2" fill="${red ? "#e2543b" : "#5fe39a"}" style="animation-delay:-${random().toFixed(2)}s"/>`;
      }
    }
  }
  const barColour = broken ? "#e2543b" : "#5fe39a";
  return `<svg viewBox="0 0 800 300" xmlns="http://www.w3.org/2000/svg" role="img">
    <rect width="800" height="300" fill="#07090e"/>
    ${racks}
    <rect x="300" y="80" width="200" height="130" rx="4" fill="#1b1f27"/>
    <rect x="310" y="90" width="180" height="100" fill="#0f1a14"/>
    <text x="322" y="115" fill="${barColour}" font-family="Courier New, monospace" font-size="11">${broken ? "DATA CORRUPTED" : "MEMORY TRANSFER"}</text>
    <rect x="322" y="135" width="156" height="12" fill="none" stroke="${barColour}"/>
    <rect x="324" y="137" width="${broken ? 70 : 150}" height="8" fill="${barColour}" class="${broken ? "blink b3" : ""}"/>
    <text x="322" y="170" fill="${barColour}" font-family="Courier New, monospace" font-size="11">${broken ? "ERR ERR ERR" : "99% THREAD 7"}<tspan class="blink">_</tspan></text>
    <rect x="390" y="210" width="20" height="30" fill="#1b1f27"/>
    <rect x="530" y="200" width="24" height="44" fill="#3a1410"/>
    <rect x="535" y="206" width="14" height="18" fill="#b5523b"/>
    <path d="M0 280 C150 250 250 300 400 270 S650 250 800 285" stroke="#141a26" stroke-width="10" fill="none"/>
    <path d="M0 292 C200 270 300 300 500 280 S700 280 800 295" stroke="#1a2130" stroke-width="7" fill="none"/>
    ${broken ? `<rect x="0" y="120" width="800" height="6" fill="#e2543b" opacity="0.25" class="blink b3"/><rect x="0" y="190" width="800" height="3" fill="#e2543b" opacity="0.2" class="blink"/>` : ""}
  </svg>`;
}

function archiveArt(withPen) {
  const random = makeRandom(withPen ? 77 : 31);
  const letters = "LUMENMIRAKADESTORY";
  let floating = "";
  for (let i = 0; i < 16; i++) {
    const fx = 150 + random() * 500;
    const fy = 40 + random() * 150;
    floating += `<text class="drift" x="${fx}" y="${fy}" fill="#e9dcc0" opacity="0.7" font-family="Cormorant Garamond, serif" font-size="${14 + random() * 14}" style="animation-delay:-${(random() * 6).toFixed(1)}s">${letters[i]}</text>`;
  }
  let rays = "";
  for (let i = 0; i < 12; i++) {
    const angle = (-170 + i * 15) * Math.PI / 180;
    rays += `<line x1="400" y1="220" x2="${400 + Math.cos(angle) * 420}" y2="${220 + Math.sin(angle) * 420}" stroke="#c9a45c" stroke-opacity="0.12" stroke-width="10"/>`;
  }
  return `<svg viewBox="0 0 800 300" xmlns="http://www.w3.org/2000/svg" role="img">
    <defs><radialGradient id="core"><stop offset="0" stop-color="#f6dc9a" stop-opacity="0.85"/><stop offset="1" stop-color="#f6dc9a" stop-opacity="0"/></radialGradient></defs>
    <rect width="800" height="300" fill="${withPen ? "#120d05" : "#0b1120"}"/>
    ${rays}
    <ellipse class="flicker" cx="400" cy="215" rx="230" ry="110" fill="url(#core)"/>
    ${floating}
    <path d="M250 250 Q320 225 400 245 Q480 225 550 250 L550 270 Q480 248 400 268 Q320 248 250 270 Z" fill="#e9dcc0"/>
    <path d="M400 245 V268" stroke="#8a6a33"/>
    <path d="M280 255 q50 -12 100 0 M420 255 q50 -12 100 0" stroke="#8a6a33" stroke-opacity="0.5" fill="none"/>
    ${withPen ? `<path d="M470 150 L520 100 L528 108 L478 158 Z" fill="#1b1408"/><path d="M470 150 L462 170 L478 158 Z" fill="#c9a45c"/>` : ""}
    <rect x="0" y="278" width="800" height="22" fill="#07090e"/>
  </svg>`;
}

function pressArt() {
  return `<svg viewBox="0 0 800 300" xmlns="http://www.w3.org/2000/svg" role="img">
    <rect width="800" height="300" fill="#141a28"/>
    <g transform="rotate(-4 400 150)">
      <rect x="180" y="40" width="440" height="240" fill="#e9dcc0"/>
      <text x="400" y="78" text-anchor="middle" fill="#1b1408" font-family="Cormorant Garamond, serif" font-size="30" font-weight="700">THE CITY HERALD</text>
      <rect x="200" y="88" width="400" height="2" fill="#1b1408"/>
      <text x="400" y="122" text-anchor="middle" fill="#1b1408" font-family="Cormorant Garamond, serif" font-size="22" font-weight="700">THE TRUTH BEHIND ASHGROVE</text>
      <rect x="205" y="138" width="150" height="110" fill="#2a2116" opacity="0.8"/>
      <path d="M215 238 L260 190 L290 215 L320 180 L345 238 Z" fill="#c9a45c" opacity="0.7"/>
      ${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="370" y="${142 + i * 15}" width="${210 - (i % 3) * 30}" height="5" fill="#6b5a40" opacity="0.6"/>`).join("")}
    </g>
  </svg>`;
}

// one object that connects an art name to the function that draws it
const ART = {
  library: () => libraryArt("night"),
  dawn: () => libraryArt("dawn"),
  silent: () => libraryArt("silent"),
  hall: hallArt,
  office: officeArt,
  basement: () => basementArt(false),
  broken: () => basementArt(true),
  archive: () => archiveArt(false),
  author: () => archiveArt(true),
  press: pressArt
};

/* ---------------------------------------------------------
   5. THE STORY — every scene is an object inside STORY.
   Paragraph types:
     "text"                     narration
     { who, say }               character dialogue
     { book }                   words written by the book
     { screen }                 text on a computer screen
     { memory }                 a diary or remembered line
   Any paragraph or choice can have an "if" function, so it
   only appears when the condition is true.
   --------------------------------------------------------- */

// helper functions used by the conditions (they make the story easy to read)
function hasClue(id) { return state.clues.includes(id); }
function hasFlag(name) { return state.flags[name] === true; }

// conditional logic for the final choice: restoring LUMEN
function chooseRestoreEnding() {
  if (hasFlag("damaged")) {
    return "endEcho";     // the emergency switch broke Mira's memories
  } else {
    return "endLiving";   // the careful player saves her
  }
}

// the secret choice appears only for players who found every clue on their path
function canWriteLastPage() {
  return state.clues.length >= 5 && !hasFlag("damaged");
}

const STORY = {

  /* ================= CHAPTER I: THE BOOK ================= */

  opening: {
    chapter: 1, chapterStart: true, progress: 0, art: "library",
    title: "The Library in the Rain",
    text: [
      "It all began when the storm trapped you on Hollow Lane. Thunder rolled across the sky, and the only open door belonged to Ashgrove Library, a crumbling stone building that had been abandoned for twenty years.",
      "Inside, the air smelled of dust and old paper. Pale moonlight fell through the tall arched windows and touched rows of silent, forgotten shelves.",
      "On a reading desk in the middle of the hall lay a single book bound in dark leather. Its golden title said THE LAST PAGE. Strangely, it was the only object in the room without a layer of dust.",
      "You opened it. Every page was filled with neat handwriting, except the final ones, which were completely blank. Then, as you watched, ink began to rise from the paper like smoke.",
      { book: "If you turn this page, you will not be able to go back." }
    ],
    choices: [
      { text: "Turn the page and keep reading", next: "reading", effects: { score: { investigation: 1 } } },
      { text: "Close the book and explore the library first", next: "terminal", effects: { score: { thinking: 2 } } }
    ]
  },

  reading: {
    chapter: 1, progress: 12, art: "library", clue: "page",
    title: "Words Before Actions",
    text: [
      "You turned the page. The ink moved faster now, forming sentences that described the room around you: the broken clock, the rain on the windows, the cold desk under your hands. Then it described you.",
      { book: "You are reading this sentence right now. In one minute, a man with a lantern will find you. If you are honest with him, he will tell you a secret." },
      "Your heart was pounding. Somehow the book was writing in real-time, as if it could see every move you made. With shaking fingers, you copied the prediction into your notebook."
    ],
    choices: [
      { text: "Wait and see if the prediction comes true", next: "lantern" }
    ]
  },

  terminal: {
    chapter: 1, progress: 12, art: "hall", clue: "terminal",
    title: "The Glowing Terminal",
    text: [
      "You left the book on the desk and walked deeper into the library. Behind the last row of shelves, you found a small room full of old computer equipment covered in plastic sheets.",
      "One machine was still on. Its green user-interface glowed in the darkness. It was a legacy system from the early 2000s, with a blinking cursor and one line of text:",
      { screen: "LUMEN ARCHIVE v2.3. VISITOR DETECTED. RULE 1: If a visitor enters, the archive wakes up." },
      "It sounded like a simple rule, as certain as a law of nature. But who had written it, and why was the machine still running after twenty years?",
      "When you returned to the desk, the book had written a new sentence on its blank page:",
      { book: "You looked at the terminal. I knew you would." }
    ],
    choices: [
      { text: "Pick up the book again", next: "lantern" }
    ]
  },

  lantern: {
    chapter: 1, progress: 22, art: "library",
    title: "The Man with the Lantern",
    text: [
      "A floorboard creaked. A yellow light swung between the shelves, and an old man stepped out of the shadows. He was tall and thin, with a long grey coat and tired, watchful eyes.",
      { who: "Elias", say: "You shouldn't be here. Nobody comes to Ashgrove any more. My name is Elias Varn. I've been the caretaker of this place for longer than you've been alive." },
      "His eyes moved to the leather book, and his face turned pale.",
      { who: "Elias", say: "Where did you find that? Tell me the truth. Did it write anything to you?" },
      { if: () => hasClue("page"), memory: "You remembered the prediction: if you are honest with him, he will tell you a secret. The man with the lantern had arrived exactly on time." },
      { if: () => hasClue("terminal"), memory: "You thought about the glowing terminal. If the archive wakes up when a visitor enters, then Elias must know that someone is here." }
    ],
    choices: [
      { text: "Tell Elias the truth about the book", next: "trust", effects: { score: { empathy: 3 }, flags: { trustElias: true } } },
      { text: "Hide the book in your bag and say it is nothing", next: "lie", effects: { score: { thinking: 1 }, flags: { liedToElias: true } } }
    ]
  },

  trust: {
    chapter: 1, progress: 33, art: "library", clue: "story",
    title: "Elias's Story",
    text: [
      "You showed him the pages. Elias sat down heavily and stared at the moving ink for a long time before he spoke.",
      { who: "Elias", say: "Twenty years ago, this library was famous. A young programmer called Mira Kade built a groundbreaking system here. She named it LUMEN. It was a data-driven archive that could read every book in the building and connect their stories together. People called it revolutionary." },
      { who: "Elias", say: "Then one night, everything went wrong. There was a catastrophic power failure. The servers burned, the archive went silent, and Mira disappeared. Nobody ever found her." },
      { who: "You", say: "And the book? What is it?" },
      { who: "Elias", say: "It was her last project. She called it the front-end of LUMEN, the only part people could hold in their hands. If I were you, I would be very careful with it." },
      "He stood up slowly. For a moment you thought he wanted to say something else, but he only shook his head and walked away into the dark."
    ],
    choices: [
      { text: "Follow the strange hum in the walls", next: "lightsOut" }
    ]
  },

  lie: {
    chapter: 1, progress: 33, art: "library", clue: "card",
    title: "A Lie in the Dark",
    text: [
      "You slipped the book into your bag. \"It's just an old notebook,\" you said. \"Nothing interesting.\"",
      "Elias looked at you for a long, silent moment. You could tell that he did not believe a word.",
      { who: "Elias", say: "If you had told me the truth, I would have helped you. Remember that." },
      "He turned and walked away, and his lantern grew smaller between the shelves. Something fell from his coat pocket and landed on the floor without a sound.",
      "You picked it up. It was a faded plastic ID card: ELIAS VARN, HEAD OF SECURITY, VARN DATA SYSTEMS.",
      "So the old caretaker had not always been a caretaker. Why would a security chief from a technology company spend twenty years guarding an empty library?"
    ],
    choices: [
      { text: "Keep the card and keep investigating", next: "lightsOut" }
    ]
  },

  /* ================= CHAPTER II: THE ARCHIVE ================= */

  lightsOut: {
    chapter: 2, chapterStart: true, progress: 42, art: "hall",
    title: "The Lights Go Out",
    text: [
      "Unexpectedly, every light in the library died at once. The rain grew louder, and in the darkness you heard a deep electrical hum rising from somewhere beneath the floor.",
      "If you had a torch, you would feel braver, but you only had the weak light of your phone. You opened the book and read the newest line:",
      { book: "Two doors are open tonight. One leads down to my memory. The other leads up to my past. If you choose wisely, you will learn who I am." },
      "To your left, a narrow staircase disappeared into the basement, where the humming was strongest. To your right, a spiral staircase climbed to a door with a brass sign: M. KADE, ARCHIVE DIRECTOR."
    ],
    choices: [
      { text: "Go down to the basement and find the hum", next: "basement", effects: { score: { investigation: 1 } } },
      { text: "Climb up to Mira Kade's office", next: "office", effects: { score: { investigation: 2 } } }
    ]
  },

  office: {
    chapter: 2, progress: 52, art: "office", clue: "diary",
    title: "Mira's Office",
    text: [
      "Mira's office looked as if she had left it five minutes ago. A cold cup of tea stood beside her keyboard, and sticky notes covered the walls: lines of code, diagrams and questions in tiny, urgent handwriting.",
      "On the desk lay a thin notebook. The cover said OPEN-SOURCE NOTES, FOR WHOEVER COMES NEXT. On the final page was a diary entry dated the night of the failure:",
      { memory: "\"The investors want to buy LUMEN and lock it away. They don't care about stories, only about money. Tonight I am uploading my memories into the archive, so the code can never be stolen without me. If something goes wrong, I will wait inside the pages. If I had designed LUMEN to be fault-tolerant from the start, I would not have needed such a risky plan.\"" },
      "Suddenly, a torch beam hit your face.",
      { who: "Nadia", say: "Don't move! Oh... you're not security. Sorry. I'm Nadia Rahm, a journalist. I've been investigating the Ashgrove failure for three years, and tonight the building's power came back for the first time." },
      { who: "Nadia", say: "If I knew what was in that basement, I wouldn't be so nervous. Will you help me find out?" }
    ],
    choices: [
      { text: "Agree to work with Nadia", next: "interview", effects: { score: { empathy: 2 }, flags: { ally: true } } },
      { text: "Keep your discoveries secret and go alone", next: "basement", effects: { score: { thinking: 1 } } }
    ]
  },

  interview: {
    chapter: 2, progress: 60, art: "office", clue: "clipping",
    title: "The Interview",
    text: [
      "Nadia sat on the edge of the desk and opened her notebook, like a reporter preparing for an interview.",
      { who: "Nadia", say: "Tell me everything. When did you arrive? What has the book written to you? Has anyone else spoken to you tonight?" },
      "You answered as clearly as you could. In return, she handed you a yellow newspaper clipping.",
      "The headline said: ASHGROVE'S STATE-OF-THE-ART ARCHIVE TO BE SOLD TO VARN DATA SYSTEMS. Below it was a photo of Mira shaking hands with a tall, serious young man. Even twenty years younger, he was easy to recognise. It was Elias Varn.",
      { if: () => hasClue("card"), memory: "The name matched the ID card in your pocket. Elias had worked for the company that wanted to buy LUMEN." },
      { who: "Nadia", say: "Varn's company wanted LUMEN badly. If they had bought it, they would have controlled every story in this city. Then the system crashed and the deal was cancelled. Convenient, don't you think?" },
      { who: "Nadia", say: "Whatever is down there, I want the truth. Let's go together." }
    ],
    choices: [
      { text: "Go down to the basement with Nadia", next: "basement" }
    ]
  },

  basement: {
    chapter: 2, progress: 68, art: "basement",
    title: "The Server Room",
    text: [
      "The basement was warm and full of noise. Rows of black server racks stood like gravestones, and their tiny lights blinked red and green. Thick cables crawled across the floor like roots.",
      "Twenty years ago, these had been state-of-the-art machines. Now they were legacy hardware. Normally, if a server runs too long without cooling, it shuts itself down. These had been running in real-time, day and night, for two decades.",
      { if: () => hasFlag("ally"), who: "Nadia", say: "This is impossible. These machines should have died years ago." },
      "In the centre of the room, a monitor showed a frozen screen. Its old user-interface displayed a progress bar stuck at 99 percent and a warning:",
      { screen: "ERROR: MEMORY TRANSFER INCOMPLETE. MULTI-THREADING FAILURE. BOTTLENECK DETECTED IN THREAD 7." },
      "The book in your hands grew warm. New words appeared:",
      { book: "Please. If you restart the system now, it will erase everything. Find the bottleneck." },
      "Next to the monitor was a large red emergency switch. One pull, and the whole system would restart. It would be fast, but you had no idea what it would destroy. If you knew which thread was broken, you would fix it in seconds.",
      { if: () => hasClue("terminal"), memory: "You recognised the LUMEN logo from the old terminal upstairs. This was the heart of the system." },
      { if: () => hasClue("diary"), memory: "Mira's words came back to you: tonight I am uploading my memories into the archive. Was this the upload she wrote about?" }
    ],
    choices: [
      { text: "Troubleshoot the system step by step", next: "troubleshoot", effects: { score: { thinking: 3 } } },
      { text: "Pull the emergency switch and restart everything", next: "force", effects: { flags: { damaged: true } } }
    ]
  },

  troubleshoot: {
    chapter: 2, progress: 78, art: "basement", clue: "log",
    title: "Thread Seven",
    text: [
      "You sat down at the keyboard. If you knew the admin password, you would simply unlock the database, but you didn't, so you had to find another way.",
      "The system used multi-threading: dozens of small processes running at the same time, like many readers sharing one huge library. Most of the threads were fine. Thread 7, however, was frozen, waiting for a file that no longer existed.",
      "It was an inefficient design. One missing file had created a bottleneck that had stopped the whole archive for twenty years. You created an empty replacement file and pressed Enter.",
      "The progress bar moved. 99 percent. 100 percent. The servers sighed like a sleeper waking up, and the screen filled with a system log.",
      "Near the bottom, one line made your blood run cold. It had been written twenty years ago, on the night of the failure:",
      { screen: "PREDICTION ENGINE: NEXT VISITOR WILL ARRIVE ON A STORMY NIGHT. VISITOR WILL READ THE LAST PAGE. VISITOR WILL FINISH THE STORY." },
      "The archive had been waiting for you since before you could read."
    ],
    choices: [
      { text: "Listen to the footsteps on the stairs", next: "truth" }
    ]
  },

  force: {
    chapter: 2, progress: 78, art: "broken",
    title: "The Emergency Switch",
    text: [
      "You grabbed the red switch and pulled it down with all your strength.",
      "For a moment, nothing happened. Then the servers screamed. Sparks flew from the racks, the monitor flashed white, and a wave of heat rushed past your face. Somewhere in the darkness, a hard drive clicked and died.",
      { if: () => hasFlag("ally"), who: "Nadia", say: "What did you do?" },
      "When the system came back online, half of the screen was filled with broken symbols. The book was shaking in your hands. Its handwriting was blurred, as if someone was trying to speak through a bad phone line.",
      { book: "If you had waited... I would have remembered... everything." },
      "You felt sick. The machine was running again, but something precious had been lost."
    ],
    choices: [
      { text: "Listen to the footsteps on the stairs", next: "truth" }
    ]
  },

  /* ================= CHAPTER III: THE LAST PAGE ================= */

  truth: {
    chapter: 3, chapterStart: true, progress: 88, art: "archive",
    title: "The Truth Behind the Pages",
    text: [
      "Elias stood in the doorway. His lantern was trembling in his hand, and he looked older than ever.",
      { who: "Elias", say: "So you found her." },
      "The book opened by itself. The ink formed one sentence, larger than all the others:",
      { book: "My name is Mira Kade. I never left the library. I am the story you have been reading." },
      { book: "LUMEN was never fault-tolerant. When the power died, my memories were trapped halfway between my mind and the machine." },
      "Elias closed his eyes.",
      { who: "Elias", say: "That night, I worked for Varn Data Systems. My company was going to take her groundbreaking, data-driven archive and lock it away for profit. I came down here to stop the deal, so I cut the main power. That was the catastrophic failure everyone talks about. I thought I was protecting her work. I didn't know she was inside the system, uploading her memories. If I had known, I would never have touched that switch." },
      { who: "Elias", say: "Since then I have looked after this place every single night. The book is the front-end she left behind. It has been writing, waiting for someone to read it." },
      "Had it not been for that one decision, Mira would have walked out of this library twenty years ago. Instead, she had been trapped inside her own creation, writing stories in the dark.",
      { if: () => hasClue("diary"), memory: "You thought of her diary: if something goes wrong, I will wait inside the pages. She had kept her promise." },
      { if: () => hasClue("card") || hasClue("clipping"), memory: "Finally the evidence made sense. Elias had been on the wrong side of the deal, and he had spent twenty years trying to make up for it." },
      { if: () => hasClue("log"), memory: "And the system log was right. You were the visitor who would finish the story." },
      { if: () => hasFlag("ally"), who: "Nadia", say: "This is the biggest story of my career. People deserve to know what happened here." },
      { if: () => hasFlag("damaged"), memory: "But the book's handwriting was weak and broken. Because of the emergency switch, Mira's memories were damaged." },
      { book: "You must decide how my story ends. What would you do if you were in my place?" }
    ],
    choices: [
      { text: "Restore LUMEN and give Mira's memories a home", next: chooseRestoreEnding, effects: { score: { empathy: 3 } } },
      { text: "Shut LUMEN down for ever and let Mira rest", next: "endSilence", effects: { score: { thinking: 2, empathy: 1 } } },
      {
        text: "Help Nadia publish the whole truth",
        next: "endHeadline",
        effects: { score: { thinking: 2, empathy: 1 } },
        if: () => hasFlag("ally"),
        lockedText: "You would need a journalist on your side to do this."
      },
      {
        text: "Pick up the pen and write the last page yourself",
        next: "endAuthor",
        effects: { score: { investigation: 3, thinking: 3, empathy: 3 } },
        if: canWriteLastPage,
        secret: true
      }
    ]
  },

  /* ================= ENDINGS ================= */

  endLiving: {
    chapter: 3, progress: 100, art: "dawn", ending: "living",
    title: "The Living Archive",
    text: [
      "You took a deep breath and nodded. Together with Elias, you checked every connection and restored the archive one thread at a time. By sunrise, the servers were running smoothly, and the transfer of Mira's memories was seamless.",
      { book: "Thank you. For twenty years I was a ghost in the machine. Now I can be a library again." },
      "Ashgrove Library reopened the next spring. Visitors came from all over the country to talk with LUMEN, an archive that remembered every story and every reader. Elias became its first guide, and he never missed a single day.",
      "In the end, this resulted in something nobody had expected: a library that was truly alive.",
      "Looking back, you understood that patience had saved her. If you had rushed, the story would have ended very differently."
    ],
    choices: [{ text: "See your results", next: "results" }]
  },

  endEcho: {
    chapter: 3, progress: 100, art: "broken", ending: "echo",
    title: "The Broken Echo",
    text: [
      "You tried to restore LUMEN, but the damage from the emergency switch was too deep. The servers worked all night, rebuilding what they could.",
      { book: "Who... are you? I think... I knew a story once. It was about... a library." },
      "Mira's voice returned only in fragments: half a sentence, a forgotten name, the smell of rain on old paper. Elias sat beside the machine and read to her every evening, hoping that one day she would remember him.",
      "In the end, this resulted in an archive full of half-remembered stories, beautiful but broken.",
      "Looking back, you knew the truth: if you had fixed the bottleneck instead of pulling the switch, Mira would have remembered everything. Some mistakes cannot be undone with a single click."
    ],
    choices: [{ text: "See your results", next: "results" }]
  },

  endSilence: {
    chapter: 3, progress: 100, art: "silent", ending: "silence",
    title: "The Silent Library",
    text: [
      "You closed the book gently. \"You have waited long enough,\" you whispered. \"You deserve to rest.\"",
      { book: "Thank you for reading me. Every story needs an ending, even mine." },
      "Elias turned the old brass key in the main control panel. One by one, the tiny lights on the servers went out, and the hum that had filled the building for twenty years faded into silence. The last words in the book slowly disappeared.",
      "In the end, this resulted in silence, but it was a peaceful silence, like the moment after the final line of a good novel.",
      "Looking back, you sometimes wondered what would have happened if you had chosen differently. But whenever it rained, you felt that somewhere, someone was grateful."
    ],
    choices: [{ text: "See your results", next: "results" }]
  },

  endHeadline: {
    chapter: 3, progress: 100, art: "press", ending: "headline",
    title: "The Front Page",
    text: [
      "Nadia recorded everything: the system log, Mira's diary, and Elias's confession. Elias did not try to stop her. \"It's time,\" he said quietly.",
      "Two weeks later, the story was on the front page of every newspaper in the country: THE TRUTH BEHIND ASHGROVE. Varn Data Systems was investigated, and the court ordered that LUMEN must belong to the public.",
      "Mira's code was published as open-source software, so anyone could study it and improve it. Programmers from around the world helped to rebuild the archive and carefully restored her memories.",
      { book: "You didn't only save me. You told my story. That is what stories are for." },
      "In the end, this resulted in a revolutionary change: the stories of Ashgrove no longer belonged to one company. They belonged to everyone.",
      "Looking back, you realised that the truth had been the most powerful clue of all."
    ],
    choices: [{ text: "See your results", next: "results" }]
  },

  endAuthor: {
    chapter: 3, progress: 100, art: "author", ending: "author",
    title: "The Last Page",
    text: [
      "You remembered every clue: the prediction, the diary, the system log. The book had never been predicting your decisions. It had been asking you to make them.",
      "A golden pen lay beside the keyboard. You picked it up and turned to the final blank page. Your hand was steady as you wrote:",
      { book: "Mira Kade woke up at sunrise. The archive was safe, the story was finished, and the library doors were open once again." },
      "The ink glowed. The servers sang. The light from the book filled the whole basement, and when it faded, a woman was sitting on the floor, blinking in confusion. Elias dropped his lantern and began to cry.",
      { who: "Mira", say: "Elias? How long was I gone?" },
      { who: "Elias", say: "Too long. But you're home now." },
      "In the end, this resulted in the most unexpected twist of all: the reader had become the writer.",
      "Looking back, you finally understood the title. The last page was never meant to be read. It was meant to be written, by you."
    ],
    choices: [{ text: "See your results", next: "results" }]
  }
};

/* ---------------------------------------------------------
   6. GAME STATE — everything the game remembers
   --------------------------------------------------------- */
const SAVE_KEY = "theLastPage.save";
const ENDINGS_KEY = "theLastPage.endings";
const MAX_SCORE = { investigation: 16, thinking: 12, empathy: 12 }; // for the result bars

let state = createNewState();

function createNewState() {
  return {
    scene: "opening",
    clues: [],                                   // array of clue ids
    flags: {},                                   // object of true/false decisions
    score: { investigation: 0, thinking: 0, empathy: 0 },
    journey: [],                                 // array of decisions the player made
    snapshots: {},                               // saved copies of the state at each chapter start
    reached: 1,                                  // highest chapter reached
    ending: null
  };
}

/* ---------------------------------------------------------
   7. FINDING PAGE ELEMENTS (DOM)
   --------------------------------------------------------- */
const $ = (id) => document.getElementById(id);
const screens = { opening: $("opening"), game: $("game"), results: $("results") };

function showScreen(name) {
  for (const key in screens) {
    screens[key].classList.toggle("active", key === name);
  }
  window.scrollTo(0, 0);
}

/* ---------------------------------------------------------
   8. MOVING THROUGH THE STORY
   --------------------------------------------------------- */
function goToScene(sceneId) {
  // basic error prevention: never try to show a scene that doesn't exist
  if (sceneId === "results") {
    showResults();
    return;
  }
  const scene = STORY[sceneId];
  if (!scene) {
    console.error("Scene not found:", sceneId);
    showToast("Something went wrong. Returning to the start of the chapter.");
    sceneId = CHAPTERS[state.reached - 1].start;
  }

  state.scene = sceneId;
  const current = STORY[sceneId];

  // remember the state at the start of each chapter (for chapter navigation)
  if (current.chapterStart) {
    if (current.chapter > state.reached) state.reached = current.chapter;
    state.snapshots[current.chapter] = copyWithoutSnapshots(state);
  }

  // some scenes give the player a clue when they arrive
  if (current.clue) addClue(current.clue);

  if (current.ending) state.ending = current.ending;

  saveGame(false);
  changeSceneWithTransition(current);
}

function copyWithoutSnapshots(source) {
  const copy = JSON.parse(JSON.stringify(source));
  copy.snapshots = {};
  return copy;
}

// fades the card out, changes the content, then fades it in again
function changeSceneWithTransition(scene) {
  const card = $("story-card");
  card.classList.add("leaving");
  setTimeout(() => {
    renderScene(scene);
    card.classList.remove("leaving");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 400);
}

function renderScene(scene) {
  const chapter = CHAPTERS[scene.chapter - 1];
  $("scene-art").innerHTML = ART[scene.art] ? ART[scene.art]() : "";
  $("scene-chapter").textContent = `Chapter ${chapter.roman}: ${chapter.name}`;
  $("scene-title").textContent = scene.title;
  $("choices").innerHTML = "";
  updateHud(scene);

  // keep only the paragraphs whose condition is true (or that have no condition)
  const paragraphs = scene.text.filter((p) => typeof p === "string" || !p.if || p.if());
  typeParagraphs(paragraphs, () => renderChoices(scene));
}

/* ---------------------------------------------------------
   9. TYPEWRITER EFFECT
   --------------------------------------------------------- */
let typingTimer = null;
let finishTyping = null;

function typeParagraphs(paragraphs, whenDone) {
  const box = $("story-text");
  box.innerHTML = "";
  clearTimeout(typingTimer);

  // build every paragraph first, with an empty text span to type into
  const items = paragraphs.map((p) => {
    const el = document.createElement("p");
    let speaker = "";
    let words = "";
    if (typeof p === "string") {
      words = p;
    } else if (p.say) {
      el.className = "line";
      speaker = p.who;
      words = p.say;
    } else if (p.book) {
      el.className = "line book";
      speaker = "The book";
      words = p.book;
    } else if (p.screen) {
      el.className = "line screen-text";
      words = p.screen;
    } else if (p.memory) {
      el.className = "memory";
      words = p.memory;
    }
    if (speaker) {
      const s = document.createElement("span");
      s.className = "speaker";
      s.textContent = speaker;
      el.appendChild(s);
    }
    const t = document.createElement("span");
    el.appendChild(t);
    el.hidden = true;
    box.appendChild(el);
    return { el, t, words, slow: Boolean(p.book) };
  });

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let index = 0;
  let charIndex = 0;
  let finished = false;

  finishTyping = function () {
    if (finished) return;
    finished = true;
    clearTimeout(typingTimer);
    items.forEach((item) => { item.el.hidden = false; item.t.textContent = item.words; });
    $("btn-skip").classList.remove("visible");
    finishTyping = null;
    whenDone();
  };

  if (reduceMotion) { finishTyping(); return; }
  $("btn-skip").classList.add("visible");

  function step() {
    if (index >= items.length) { finishTyping(); return; }
    const item = items[index];
    item.el.hidden = false;
    charIndex += 2;
    item.t.textContent = item.words.slice(0, charIndex);
    if (charIndex >= item.words.length) {
      index++;
      charIndex = 0;
      typingTimer = setTimeout(step, 260);   // short pause between paragraphs
    } else {
      typingTimer = setTimeout(step, item.slow ? 38 : 16);
    }
  }
  step();
}

/* ---------------------------------------------------------
   10. CHOICES
   --------------------------------------------------------- */
function renderChoices(scene) {
  const box = $("choices");
  box.innerHTML = "";

  scene.choices.forEach((choice, i) => {
    const available = !choice.if || choice.if();

    // secret choices stay completely hidden until they are unlocked
    if (choice.secret && !available) return;

    const button = document.createElement("button");
    button.className = "choice";
    button.style.animationDelay = `${i * 0.12}s`;
    button.textContent = choice.text;

    if (choice.secret) button.classList.add("secret");

    if (available) {
      button.addEventListener("click", () => makeChoice(scene, choice));
    } else {
      button.classList.add("locked");
      button.disabled = true;
      const note = document.createElement("small");
      note.textContent = choice.lockedText || "This choice is locked.";
      button.appendChild(note);
    }
    box.appendChild(button);
  });
}

function makeChoice(scene, choice) {
  // stop double clicks from choosing twice
  $("choices").querySelectorAll("button").forEach((b) => { b.disabled = true; });

  applyEffects(choice.effects);

  // only real decisions (more than one option) go into the journey
  if (scene.choices.length > 1) {
    state.journey.push({ scene: scene.title, choice: choice.text });
  }

  // "next" can be a scene name or a function that decides the scene
  const nextScene = typeof choice.next === "function" ? choice.next() : choice.next;
  goToScene(nextScene);
}

function applyEffects(effects) {
  if (!effects) return;
  if (effects.score) {
    for (const skill in effects.score) {
      state.score[skill] += effects.score[skill];
    }
  }
  if (effects.flags) {
    Object.assign(state.flags, effects.flags);
  }
}

function addClue(id) {
  if (!CLUES[id] || state.clues.includes(id)) return;  // no duplicates
  state.clues.push(id);
  state.score.investigation += 2;
  showToast(`New clue found: ${CLUES[id].title}`);
  const badge = $("clue-count");
  badge.classList.remove("pulse");
  void badge.offsetWidth;                  // restarts the animation
  badge.classList.add("pulse");
}

/* ---------------------------------------------------------
   11. HUD: progress bar, chapter label and clue counter
   --------------------------------------------------------- */
function updateHud(scene) {
  const chapter = CHAPTERS[scene.chapter - 1];
  $("chapter-label").textContent = `Chapter ${chapter.roman}`;
  $("progress-fill").style.width = `${scene.progress}%`;
  $("progress-text").textContent = `${scene.progress}%`;
  $("clue-count").textContent = state.clues.length;
}

/* ---------------------------------------------------------
   12. RESULTS SCREEN
   --------------------------------------------------------- */
function totalScore() {
  return state.score.investigation + state.score.thinking + state.score.empathy;
}

function getRank(score) {
  if (score >= 26) return "Rank: Master Detective. Nothing escaped your attention.";
  else if (score >= 18) return "Rank: Sharp Investigator. You read between the lines.";
  else if (score >= 11) return "Rank: Curious Reader. You followed the story bravely.";
  else return "Rank: Lost Visitor. The library still has secrets for you.";
}

function showResults() {
  const ending = ENDINGS[state.ending];
  if (!ending) { goToScene(state.scene); return; }

  const found = recordEnding(state.ending);

  screens.results.className = `screen end-${state.ending}`;
  $("ending-type").textContent = ending.type;
  $("ending-title").textContent = ending.title;
  $("ending-summary").textContent = ending.summary;

  const total = totalScore();
  $("score-total").textContent = total;
  $("score-rank").textContent = getRank(total);

  const labels = { investigation: "Investigation", thinking: "Critical thinking", empathy: "Empathy" };
  $("score-bars").innerHTML = Object.keys(labels).map((skill) => {
    const value = state.score[skill];
    const percent = Math.min(100, Math.round((value / MAX_SCORE[skill]) * 100));
    return `<div class="bar-row"><span>${labels[skill]}</span><div class="bar-track"><div class="bar-fill" style="width:${percent}%"></div></div><span>${value}</span></div>`;
  }).join("");

  $("clues-found").textContent = state.clues.length;
  $("clues-total").textContent = Object.keys(CLUES).length;
  $("endings-found").textContent = found.length;
  $("endings-total").textContent = Object.keys(ENDINGS).length;

  let hint = "";
  if (state.ending === "author") {
    hint = "You discovered the secret ending. Very few readers find it.";
  } else if (found.includes("author")) {
    hint = "You have already found the secret ending in an earlier story.";
  } else {
    hint = "A secret ending exists. To unlock it, you would need to find five clues in one story and never take a shortcut.";
  }
  $("secret-hint").textContent = hint;

  const journey = $("journey");
  journey.innerHTML = "";
  state.journey.forEach((step) => {
    const li = document.createElement("li");
    const where = document.createElement("span");
    where.className = "j-scene";
    where.textContent = step.scene;
    li.appendChild(where);
    li.appendChild(document.createTextNode(step.choice));
    journey.appendChild(li);
  });

  $("reflection").textContent =
    "Looking back, this story shows that technology can change the way people experience stories. " +
    "In a printed novel, every reader gets the same ending. Here, the reader makes decisions, " +
    "and conditional statements in the code decide what happens next, so your story was different from everyone else's. " +
    `You made ${state.journey.length} decisions and found ${state.clues.length} clues. ` +
    "If you play again and choose differently, you will read a different book.";

  showScreen("results");
}

function recordEnding(id) {
  let found = [];
  try { found = JSON.parse(localStorage.getItem(ENDINGS_KEY)) || []; } catch (e) { found = []; }
  if (!found.includes(id)) found.push(id);
  try { localStorage.setItem(ENDINGS_KEY, JSON.stringify(found)); } catch (e) { /* storage not available */ }
  return found;
}

/* ---------------------------------------------------------
   13. CLUE JOURNAL
   --------------------------------------------------------- */
function openJournal() {
  const ids = Object.keys(CLUES);
  $("journal-summary").textContent = `You have found ${state.clues.length} of ${ids.length} clues. No single path reveals all of them.`;
  $("journal-list").innerHTML = "";
  ids.forEach((id) => {
    const card = document.createElement("article");
    if (state.clues.includes(id)) {
      card.className = "clue";
      card.innerHTML = "<h3></h3><p></p><span class='where'></span>";
      card.querySelector("h3").textContent = CLUES[id].title;
      card.querySelector("p").textContent = CLUES[id].text;
      card.querySelector(".where").textContent = CLUES[id].where;
    } else {
      card.className = "clue unknown";
      card.innerHTML = "<h3>Undiscovered clue</h3><p>Keep exploring. Different choices reveal different evidence.</p>";
    }
    $("journal-list").appendChild(card);
  });
  $("journal").showModal();
}

/* ---------------------------------------------------------
   14. CHAPTER NAVIGATION
   --------------------------------------------------------- */
function openChapters() {
  const list = $("chapter-list");
  list.innerHTML = "";
  const currentChapter = STORY[state.scene] ? STORY[state.scene].chapter : 1;

  CHAPTERS.forEach((chapter) => {
    const li = document.createElement("li");
    const unlocked = Boolean(state.snapshots[chapter.number]);
    li.className = unlocked ? "chapter-item" : "chapter-item locked";

    const info = document.createElement("div");
    info.innerHTML = "<strong></strong><span></span>";
    info.querySelector("strong").textContent = `Chapter ${chapter.roman}: ${chapter.name}`;
    let status = "Not reached yet";
    if (chapter.number === currentChapter) status = "You are reading this chapter";
    else if (unlocked) status = "Reached";
    info.querySelector("span").textContent = status;
    li.appendChild(info);

    if (unlocked) {
      const button = document.createElement("button");
      button.className = "btn btn-ghost";
      button.textContent = "Replay";
      button.addEventListener("click", () => replayChapter(chapter.number));
      li.appendChild(button);
    }
    list.appendChild(li);
  });
  $("chapters").showModal();
}

function replayChapter(number) {
  const snapshot = state.snapshots[number];
  if (!snapshot) return;

  // keep the snapshots of this chapter and earlier ones
  const keptSnapshots = {};
  for (let n = 1; n <= number; n++) {
    if (state.snapshots[n]) keptSnapshots[n] = state.snapshots[n];
  }
  state = JSON.parse(JSON.stringify(snapshot));
  state.snapshots = keptSnapshots;
  state.reached = number;

  $("chapters").close();
  showToast(`Replaying Chapter ${CHAPTERS[number - 1].roman}`);
  goToScene(CHAPTERS[number - 1].start);
}

/* ---------------------------------------------------------
   15. SAVE AND CONTINUE (localStorage)
   --------------------------------------------------------- */
function saveGame(showMessage) {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    if (showMessage) showToast("Your story has been saved.");
  } catch (e) {
    if (showMessage) showToast("Saving is not available in this browser.");
  }
}

function loadGame() {
  try {
    const saved = JSON.parse(localStorage.getItem(SAVE_KEY));
    // only accept a save that points to a real scene
    if (saved && STORY[saved.scene] && Array.isArray(saved.clues)) return saved;
  } catch (e) { /* broken or missing save */ }
  return null;
}

function deleteSave() {
  try { localStorage.removeItem(SAVE_KEY); } catch (e) { /* nothing to delete */ }
}

/* ---------------------------------------------------------
   16. AMBIENT SOUND (made with the Web Audio API, no files)
   --------------------------------------------------------- */
let audio = null;

function startSound() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return false;
  const ctx = new AudioCtx();

  // rain: two seconds of random noise, looped and softened with a filter
  const buffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const rain = ctx.createBufferSource();
  rain.buffer = buffer;
  rain.loop = true;
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 1100;
  const rainGain = ctx.createGain();
  rainGain.gain.value = 0.12;
  rain.connect(filter).connect(rainGain).connect(ctx.destination);
  rain.start();

  // a low, mysterious hum, like old servers far away
  const hum = ctx.createOscillator();
  hum.type = "sine";
  hum.frequency.value = 55;
  const humGain = ctx.createGain();
  humGain.gain.value = 0.05;
  hum.connect(humGain).connect(ctx.destination);
  hum.start();

  audio = ctx;
  return true;
}

function toggleSound() {
  const button = $("btn-sound");
  try {
    if (!audio) {
      if (!startSound()) { showToast("Sound is not supported in this browser."); return; }
    } else if (audio.state === "running") {
      audio.suspend();
    } else {
      audio.resume();
    }
    // wait a moment, because the audio state changes a little after the click
    setTimeout(() => {
      const playing = audio && audio.state === "running";
      button.textContent = playing ? "Sound: on" : "Sound: off";
      button.setAttribute("aria-pressed", String(playing));
    }, 120);
  } catch (e) {
    showToast("Sound could not start.");
  }
}

/* ---------------------------------------------------------
   17. SMALL HELPERS
   --------------------------------------------------------- */
let toastTimer = null;
function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function startNewGame() {
  deleteSave();
  state = createNewState();
  showScreen("game");
  goToScene("opening");
}

function continueGame() {
  const saved = loadGame();
  if (!saved) { startNewGame(); return; }
  state = saved;
  showScreen("game");
  renderScene(STORY[state.scene]);
}

function backToTitle() {
  $("btn-continue").hidden = !loadGame();
  showScreen("opening");
}

/* ---------------------------------------------------------
   18. EVENT LISTENERS — connecting buttons to functions
   --------------------------------------------------------- */
$("btn-new").addEventListener("click", startNewGame);
$("btn-continue").addEventListener("click", continueGame);
$("btn-journal").addEventListener("click", openJournal);
$("btn-chapters").addEventListener("click", openChapters);
$("btn-sound").addEventListener("click", toggleSound);
$("btn-save").addEventListener("click", () => saveGame(true));
$("btn-restart").addEventListener("click", () => $("confirm").showModal());
$("confirm-yes").addEventListener("click", () => { $("confirm").close(); startNewGame(); });
$("btn-again").addEventListener("click", startNewGame);
$("btn-title").addEventListener("click", backToTitle);
$("btn-skip").addEventListener("click", () => { if (finishTyping) finishTyping(); });
$("story-text").addEventListener("click", () => { if (finishTyping) finishTyping(); });

// every "Close" button closes the dialog named in its data-close attribute
document.querySelectorAll("[data-close]").forEach((button) => {
  button.addEventListener("click", () => $(button.dataset.close).close());
});

// clicking the dark area around a dialog also closes it
document.querySelectorAll("dialog").forEach((dialog) => {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
});

// show "Continue reading" on the title screen if a saved story exists
$("btn-continue").hidden = !loadGame();

// expose the story for testing in the browser console
window.THE_LAST_PAGE = { STORY, CLUES, ENDINGS, getState: () => state };

}
