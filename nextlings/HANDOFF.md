# Nextlings: handoff

The app was called Hatchlings until 26 December 2026.

A working front-end prototype. AI helpers (chicks) sit on the left, and the project is a tree branch on the right. Plain HTML, CSS and JavaScript: no build step, no packages.

## Start here

1. Open `sample.html` in a browser. That is the target: match it.
2. Read `design-system/README.md` for the look, the four connection types and the wording rules.
3. Read `design-system/components/Workspace/README.md` for the data format.

## Where things are

- `index.html`, `home.css`, `home.js`, `favicon.svg`: the front page of the website. It uses the real chicks, the real map and the real question bubble. The order in the pile of chats comes from `Nextlings.next()`, and nothing is saved there
- `motion.js`: everything that moves on the front page. The first screen stands still while the scroll puts the six chats in order and walks down them (`pile.show(mix, at)` in `home.js` draws each moment; nothing needs a click). On screens up to 1080 wide only Chief and the chats stand still. One egg follows the scroll from the title to the chicks. Remove this one file and the page stands still, with everything visible. The same happens for people who ask their computer for less motion
- The background symbols (`GlyphGround`) are always visible in the front page's top bar. Below it they show only around the mouse pointer (`#peek`, in `home.js`). On touch screens the first screen shows them all the time
- Until the visitor moves for the first time, the page below the first screen stands still and complete (`still` in `motion.js`). So a picture of the whole page, or a program that reads it, never sees an empty map. `#cue` (“Scroll to follow the egg”) shows until the first scroll
- `our-map.html`, `our-map.js`, `view.js`: the real map of how Nextlings was made, to look at. A cleaned copy from 27 December, changed by hand: it never reads this project's own map. `view` in the settings of `Workspace` takes away everything that answers, adds or closes
- `your-map.html`, `your-map.css`, `your-map.js`: map your own project, in two ways. Everything stays in this browser unless you share it, and the page is not allowed to connect to anything
  - **Follow a folder.** You send your AI one message (`setup` in `reader.js`). In the project folder it saves the rules (`.nextlings/rules.md`), the map (`.nextlings/map.js`) and a tiny page (`.nextlings/map.html`), and it adds one line to its own instruction file, so every chat in that folder keeps the same map true. You open that page and keep it open. It loads `live.js`, looks at the map every 1.5 seconds and shows what changed, without losing what is open or typed. Half a file never replaces a map that works
    - Why a page in the folder: a website can only read a folder through a browser window that asks for it, only in some browsers, and never inside a hidden folder. That was built and dropped
    - A page on the disk may not load files from another folder in Safari or in the viewers of some AI apps. So while this site is not online, the message tells the AI to copy the app files (`APP` in `reader.js`) to `.nextlings/app`. Once it is online, the page loads `live.js` from the site instead
    - `map.js` holds the map as a comment inside a function. The page only reads the text of that function and never runs it
    - Browsers do not let the page in the folder load fonts from the website, and a plain site on Amplify cannot send the header that would allow it. So `publish.sh` also makes `fonts-inline.css`, with the fonts inside, and `live.js` loads that
  - **Paste** (for chats without a folder). You copy a message (`MESSAGE`), and paste the answer. Several chats fit on one map, also next to a folder. Another project gets a map of its own in the same browser (“Start a new map”): it has an id in the address (`?map=…`) and its own place in the storage. The first project has none, so older maps still open. A chat that was put on the wrong map can be moved to its own (“Move to its own map”, or “Split them all”), with the answers you gave. The page with your chats has a button to open each project. If our own form or example is pasted along with the answer, `lines` in `reader.js` leaves it out
  - **Nests that fit the project.** The AI writes the big steps in one line (`NESTS: Ideas | Book | Pack | Go`), 3 to 6 of them. The last one is the moment it was all for, such as the journey or the party. Software always gets Plan, Design, Build, Test and Launch, and so does a map without that line. The page takes at most eight. With several chats the folder's nests lead (else the first chat's), and a nest from another chat joins when it holds a task (`nests`, `find` and `join` in `reader.js`). On your own map the chicks describe their work in general words (`JOB` in `reader.js`), because it may not be software. If it is not, Designer is called Artist and Builder is called Maker (`NAME`). The sample keeps the software words
- `reader.js`: both messages, reading the map (`read`), and putting chats together (`project`). In the file, each task has its own `CHAT` line. The message for a next pasted chat lists the tasks on the map, so that AI can write `SAME AS: A2` for the same piece of work. When chats do not agree, the newest one counts, but it never hides something that needs the person (`pick`)
- `sample.html`: the full screen, running on sample data (called `index.html` until 26 December 2026). `home` in its settings makes the logo a link back to the front page
- `big-project.html` and `phone-view.html`: only for testing. A made-up project with 80 tasks, and the sample at phone size. Keep them beside `sample.html`: some viewers block files outside a page's own folder. Leave them off the website
- `reference/`: screenshots of the default view, an open task and a selected chick (1 to 3, made before Needs you was added), and a chick asking a question (4 and 5, made before Stuck and the new logo), a stuck chick (6 and 7), what changed (8 and 9), proof (10 and 11), and answering a question: the choices, another way, explain, and before and now (12 to 15), and “Are you sure?”, the saved note and starting over (16 to 18), and “Next”, nothing to do, safe to close, and “Next” in a narrow window (19 to 22, where 22 shows the older phone layout), a big project (23 and 24), phones (25 to 27), and the roots, an open file, a big project after “Fit”, and Scout with the new hat (28 to 31). Pictures 1 to 27 and 29 still show the old name and Scout’s old eggshell. Pictures 1 to 27 were made before the roots, and 24 shows the older “Fit”. All of them show the older comic look, from before the map was made quieter (26 December 2026). Pictures 1 to 18 were made before the “Next” card, so the map sits higher in them. The words in 4 to 10 are older
- `design-system/tokens.json` and `tokens.css`: colours, type, spacing, corners, outlines
- `design-system/components/bundle.js`: all drawings and behaviour, readable and unminified
- `design-system/components/bundle.css`: all styling
- `design-system/components/*/preview.html`: each part alone, with a `README.md` beside it
- `design-system/fonts/`: Bebas Neue and Courier Prime, both open licensed

## What works

Showing the one thing to do next and why, with a button that takes you there, what comes after it, and which threads are safe to close. Remembering answers, ideas, added tasks and the last visit after a reload, starting over (it always says what happened, also when there was nothing to delete), asking “Are you sure?” before anything is deleted, answering a chick's question with yes, your own idea or later, asking it to explain, copying the question for another AI, seeing what changed since the last look, reading the proof and the full message, choosing a way out when a chick is stuck, changing the answer, opening tasks, marking done, reopening, unlocking the next tasks, filters, selecting a chick, adding side tasks without running out of room, removing the ones you added (it asks first), drag, two-finger scrolling, pinch zoom, projects of any size, long names, phones upright and on their side, low windows, keyboard focus, reduced motion.

Sharing a map (`share.html`, `share.js`, `share.css`): it is saved in the database on Amplify, whose rules are in `../migrations/`. This is the only page that may talk to a server. `../publish.sh` fills in the database address and writes `share-config.js`, so sharing does not work from the files alone. On the free plan the database is switched off after 7 days in which nobody uses it. Shared links then say they can't reach the map, until somebody runs `aws amplifygen3 backend resume --app nextlings`.

## What is not real yet

- Your own map only reads. An answer you give on the map is not sent: you paste it in the chat.
- The map file is only as true as the AI keeps it, and how often it changes during a long turn differs per AI.
- The map is only as good as the AI's answer. The page checks the form of an answer, not whether it is true.
- The project ("Swimspot"), its tasks and the chicks' comments are samples, in `SAMPLE` inside `bundle.js`.
- No AI is connected. In the sample, saying yes or “Try again” only changes the sample, and trying again always works. Comments come from each task's `say` and `go` text.
- “Ask more” shows a sample of a thread. In the real app it opens a new chat with the same text filled in. The explanations are written by hand, and the chick repeats your idea word for word.
- “See result” and “Open thread” have nothing to open in the sample. The checks and messages are made up.
- Saving works in one browser on one device. There are no accounts, so nothing follows you to another device, and clearing the browser's data clears it. On a first visit, the last look (“yesterday evening”) is part of the sample.
- In the sample, “Next” never shows “check this before the next step can start”, because no sample task has `check`. The tests cover it. No sample task has `since` either, so ties go by plan order.
- “Safe to close” lists sample threads. “I closed it” only takes them off the list.
- The files at the roots are made up. Whether the real app can read them from the AI chats is not tested.
- Pinching in Safari and the keyboard of a real phone were only imitated in tests. Try both on real devices.
- The front page says the Mac app is coming, with nothing to download. Change that text only when there is a signed app.

## Rules to keep

- Do not redraw the chicks, nests, branch, worms, footprints or background. Reuse the SVG code in `bundle.js`.
- Black, white and grey only. Use the tokens, not new colours.
- Keep the app quiet: plain font, thin lines, no shadows on cards, nothing behind the map. White cards are only for Stuck and Needs you. The comic look stays on the front page.
- Work out a task's status from `done`, `side`, `needs`, `ask` and `stuck`. Never store it by hand. Only your own map adds `state`, which is what the chat itself says.
- The map works out its own places in `layout()`. Do not place tasks by hand in the real app: leave `at` out. Test with `big-project.html`, a made-up big project.
- Any name can be long or strange. Give every new place that shows one a limit, and keep the full text one click away.
- Work out what comes next with `Nextlings.next(project)`. Never store or type in the order. When nothing needs the person and no work is running, it gives the open task that most others wait for (`kind: 'start'`), only on your own map. Ten agreed situations test the order, and sixteen more were added later. They are kept in the private design notes, not in this repository.
- Chief never closes a thread. It only says which ones are safe to close.
- The floating chick is not built yet. When it is, show only “Yes” and “More”, with the other choices inside “More”.
- Deleting, undoing work or putting something live always needs a second yes. Use `ask.sure`.
- If you port this to React or another framework, first mount the existing bundle as it is, then replace parts one at a time and compare with `reference/`.
