# THE LAST PAGE: Presentation Guide

Interactive story website for Unit 2 "Talking about Stories", integrated with IT (Option 1: Web Programming).
Files: `index.html` (structure), `style.css` (design), `script.js` (story data and game logic).
To open it, keep the three files in one folder and double-click `index.html`.

---

## 1. Story map

```
CHAPTER I: THE BOOK
opening ── DECISION 1 ──┬─ "Turn the page"     → reading   [clue: The Prophetic Page]
                        └─ "Explore first"     → terminal  [clue: The Legacy Terminal]
                                   ↓ (both)
lantern ── DECISION 2 ──┬─ "Tell the truth"    → trust     [clue: Elias's Story]
                        └─ "Hide the book"     → lie       [clue: Elias's ID Card]

CHAPTER II: THE ARCHIVE
lightsOut ─ DECISION 3 ─┬─ "Basement" ─────────────────────────────→ basement
                        └─ "Mira's office" → office [clue: Mira's Diary]
                                   DECISION 4 ┬─ "Work with Nadia" → interview [clue: Newspaper Clipping] → basement
                                              └─ "Go alone" ──────────────────────────────────────────────→ basement
basement ─ DECISION 5 ─┬─ "Troubleshoot"       → troubleshoot [clue: The System Log]
                       └─ "Pull the switch"    → force  (sets damaged = true)

CHAPTER III: THE LAST PAGE
truth ──── DECISION 6 ─┬─ "Restore LUMEN" ─ if damaged → THE BROKEN ECHO
                       │                    else       → THE LIVING ARCHIVE
                       ├─ "Shut LUMEN down"            → THE SILENT LIBRARY
                       ├─ "Publish the truth" (only if you worked with Nadia) → THE FRONT PAGE
                       └─ SECRET: "Write the last page" (only with 5 clues)  → THE LAST PAGE
```

- **6 decision points**, **5 endings** (including 1 hidden secret ending), **7 clues**.
- **Plot twist:** the book is not predicting you. It is Mira Kade, the missing programmer, whose memories were trapped in the LUMEN system. And Elias, the kind caretaker, caused the failure himself.
- **Clues change the story:** the text in later scenes changes depending on which clues you have (for example, the diary line in Chapter III). The secret ending only appears with 5 clues.
- **Tested:** all 60 possible paths were played automatically on a desktop and a phone screen size. Every path reaches an ending, and there were no JavaScript errors.

---

## 2. Rubric checklist (where each item is in the story)

### Criterion 1: Conditionals in IT/tech contexts

| Type | Sentence | Scene |
|---|---|---|
| Zero | "If a visitor enters, the archive wakes up." | The Glowing Terminal |
| Zero | "Normally, if a server runs too long without cooling, it shuts itself down." | The Server Room |
| First | "If you turn this page, you will not be able to go back." | The Library in the Rain |
| First | "If you restart the system now, it will erase everything." | The Server Room |
| First | "If something goes wrong, I will wait inside the pages." | Mira's Office |
| Second | "If you knew the admin password, you would simply unlock the database..." | Thread Seven |
| Second | "If you knew which thread was broken, you would fix it in seconds." | The Server Room |
| Second | "What would you do if you were in my place?" | The Truth Behind the Pages |
| Third | "If I had designed LUMEN to be fault-tolerant from the start, I would not have needed such a risky plan." | Mira's Office |
| Third | "If they had bought it, they would have controlled every story in this city." | The Interview |
| Third | "If I had known, I would never have touched that switch." | The Truth Behind the Pages |
| Third (inverted) | "Had it not been for that one decision, Mira would have walked out of this library twenty years ago." | The Truth Behind the Pages |

### Criterion 2: Compound words (all 8 used)
data-driven, front-end (Elias's Story, The Truth) · real-time (Words Before Actions, The Server Room) · user-interface (The Glowing Terminal, The Server Room) · bottleneck, troubleshoot, multi-threading (The Server Room, Thread Seven) · open-source (Mira's Office, The Front Page)

### Criterion 3: Advanced adjectives (all 8 used)
groundbreaking, revolutionary, catastrophic (Elias's Story, The Truth) · legacy (The Glowing Terminal, The Server Room) · state-of-the-art (The Interview, The Server Room) · inefficient (Thread Seven) · fault-tolerant (Mira's Office, The Truth) · seamless (The Living Archive)

### Criterion 4: Storytelling phrases (all 5 used)
- "It all began when..." opens the story.
- "Unexpectedly..." opens Chapter II.
- "Had it not been for..." is in the plot twist.
- "In the end, this resulted in..." and "Looking back..." are in every ending. "Looking back..." also starts the reflection on the results screen.

### Criterion 5: Driving question
The results screen answers: **"How can technology change the way people experience stories?"** In a printed novel, every reader gets the same ending; here the reader's decisions and the code's conditional statements create a different story for each person.
*(Check the exact wording of the driving question with your teacher and change it in `index.html` and `script.js` if it is different.)*

---

## 3. How the code works (for Stage 7 of the presentation)

`script.js` is divided into numbered sections. Open it and follow the numbers.

**Objects (sections 1, 3 and 5).** `CLUES`, `ENDINGS` and `STORY` are objects. Each scene in `STORY` is itself an object with a `title`, a `text` array and a `choices` array:
```js
lantern: {
  chapter: 1, title: "The Man with the Lantern",
  text: [ "A floorboard creaked...", { who: "Elias", say: "You shouldn't be here..." } ],
  choices: [
    { text: "Tell Elias the truth", next: "trust", effects: { score: { empathy: 3 }, flags: { trustElias: true } } },
    { text: "Hide the book", next: "lie", effects: { flags: { liedToElias: true } } }
  ]
}
```
*What to say:* "The whole story is data. To add a new scene, I only add a new object. I don't need to write new code."

**Arrays (sections 2 and 6).** `CHAPTERS` is an array of chapters. In the game state, `clues` is an array of clue ids and `journey` is an array of every decision. `state.clues.push(id)` adds a clue, and `state.clues.includes(id)` checks if you have it.

**Conditional statements (if/else).** They control the branching:
```js
function chooseRestoreEnding() {
  if (hasFlag("damaged")) {
    return "endEcho";     // the emergency switch broke Mira's memories
  } else {
    return "endLiving";   // the careful player saves her
  }
}
```
Other examples: `canWriteLastPage()` unlocks the secret ending only if `state.clues.length >= 5`; `getRank()` uses `if / else if / else` to choose your rank; paragraphs with `if: () => hasClue("diary")` only appear when you have that clue.

**Functions.** Each job has its own reusable function: `goToScene()` moves to a new scene, `renderScene()` draws it, `typeParagraphs()` makes the typewriter effect, `makeChoice()` handles a click, `applyEffects()` changes the score, `addClue()` adds a clue, `showResults()` builds the final screen, `saveGame()` and `loadGame()` use localStorage.

**Event listeners (section 18).** They connect buttons to functions:
```js
$("btn-new").addEventListener("click", startNewGame);
$("btn-journal").addEventListener("click", openJournal);
```
The choice buttons are created by JavaScript in `renderChoices()`, and each one gets its own listener: `button.addEventListener("click", () => makeChoice(scene, choice));`

**DOM manipulation.** `document.getElementById()` (shortened to `$()`) finds elements; `textContent`, `innerHTML`, `createElement()` and `appendChild()` change the page; `classList.add/remove` starts the CSS animations and transitions.

**Score system.** Every choice can add points to three skills: investigation, critical thinking and empathy. Each clue gives +2 investigation. Different paths give points in different skills, so no single path is the only "correct" one.

**Save and continue.** After every scene, the game state is turned into text with `JSON.stringify()` and saved in `localStorage`. "Continue reading" loads it again with `JSON.parse()`. `try / catch` prevents errors if the browser blocks storage.

**Error prevention.** `goToScene()` checks that a scene exists before showing it; `loadGame()` only accepts a save that points to a real scene; choice buttons are disabled after one click, so a double click can't choose twice.

**Chapter navigation.** When a chapter starts, a copy of the game state (a "snapshot") is stored. "Replay" in the Chapters window restores that copy.

**Sound.** The rain and the low hum are created with the Web Audio API (random noise + a 55 Hz tone), so the project needs no sound files.

**Design (style.css).** The colours are stored as CSS variables (`--navy`, `--gold`, `--parchment`). The scene pictures are drawn with SVG code in section 4 of `script.js`. `@media` rules change the layout for phones and tablets, and `prefers-reduced-motion` turns animations off for people who don't like motion.
