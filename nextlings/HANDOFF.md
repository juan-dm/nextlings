# Nextlings: handoff

The app was called Hatchlings until 26 December 2026.

A working front-end prototype. AI helpers (chicks) sit on the left, and the project is a tree branch on the right. Plain HTML, CSS and JavaScript: no build step, no packages.

## Start here

1. Open `sample.html` in a browser. That is the target: match it.
2. Read `design-system/README.md` for the look, the four connection types and the wording rules.
3. Read `design-system/components/Workspace/README.md` for the data format.

## Where things are

- `index.html`, `home.css`, `home.js`, `favicon.svg`: the front page of the website. It uses the real chicks, the real map and the real question bubble. The order in the pile of chats comes from `Nextlings.next()`, and nothing is saved there
- `motion.js`: everything that moves on the front page. One egg follows the scroll from the title to the chicks. Remove this one file and the page stands still, with everything visible. The same happens for people who ask their computer for less motion
- `sample.html`: the full screen, running on sample data (called `index.html` until 26 December 2026). `home` in its settings makes the logo a link back to the front page
- `big-project.html` and `phone-view.html`: only for testing. A made-up project with 80 tasks, and the sample at phone size. Keep them beside `sample.html`: some viewers block files outside a page's own folder. Leave them off the website
- `reference/`: screenshots of the default view, an open task and a selected chick (1 to 3, made before Needs you was added), and a chick asking a question (4 and 5, made before Stuck and the new logo), a stuck chick (6 and 7), what changed (8 and 9), proof (10 and 11), and answering a question: the choices, another way, explain, and before and now (12 to 15), and “Are you sure?”, the saved note and starting over (16 to 18), and “Next”, nothing to do, safe to close, and “Next” in a narrow window (19 to 22, where 22 shows the older phone layout), a big project (23 and 24), phones (25 to 27), and the roots, an open file, a big project after “Fit”, and Scout with the new hat (28 to 31). Pictures 1 to 27 and 29 still show the old name and Scout’s old eggshell. Pictures 1 to 27 were made before the roots, and 24 shows the older “Fit”. Pictures 1 to 18 were made before the “Next” card, so the map sits higher in them. The words in 4 to 10 are older
- `design-system/tokens.json` and `tokens.css`: colours, type, spacing, corners, outlines
- `design-system/components/bundle.js`: all drawings and behaviour, readable and unminified
- `design-system/components/bundle.css`: all styling
- `design-system/components/*/preview.html`: each part alone, with a `README.md` beside it
- `design-system/fonts/`: Bebas Neue and Courier Prime, both open licensed

## What works

Showing the one thing to do next and why, with a button that takes you there, what comes after it, and which threads are safe to close. Remembering answers, ideas, added tasks and the last visit after a reload, starting over (it always says what happened, also when there was nothing to delete), asking “Are you sure?” before anything is deleted, answering a chick's question with yes, your own idea or later, asking it to explain, copying the question for another AI, seeing what changed since the last look, reading the proof and the full message, choosing a way out when a chick is stuck, changing the answer, opening tasks, marking done, reopening, unlocking the next tasks, filters, selecting a chick, adding side tasks without running out of room, removing the ones you added (it asks first), drag, two-finger scrolling, pinch zoom, projects of any size, long names, phones upright and on their side, low windows, keyboard focus, reduced motion.

## What is not real yet

- The project ("Swimspot"), its tasks and the chicks' comments are samples, in `SAMPLE` inside `bundle.js`.
- No AI is connected. Saying yes or “Try again” only changes the sample, and trying again always works. Comments come from each task's `say` and `go` text.
- “Ask more” shows a sample of a thread. In the real app it opens a T3 thread with the same text filled in. The explanations are written by hand, and the chick repeats your idea word for word.
- “See result” and “Open thread” have nothing to open in the sample. The checks and messages are made up.
- Saving works in one browser on one device. There are no accounts, so nothing follows you to another device, and clearing the browser's data clears it. On a first visit, the last look (“yesterday evening”) is part of the sample.
- In the sample, “Next” never shows “check this before the next step can start”, because no sample task has `check`. The tests cover it. No sample task has `since` either, so ties go by plan order.
- “Safe to close” lists sample threads. “I closed it” only takes them off the list.
- The files at the roots are made up. Whether the real app can read them from the AI chats is not tested.
- Pinching in Safari and the keyboard of a real phone were only imitated in tests. Try both on real devices.
- The front page says the Mac app is coming, with nothing to download. Change that text only when there is a signed app.

## Rules to keep

- Do not redraw the chicks, nests, branch, worms, footprints or background. Reuse the SVG code in `bundle.js`.
- Black and white only. Use the tokens, not new colours.
- Work out a task's status from `done`, `side`, `needs`, `ask` and `stuck`. Never store it by hand.
- The map works out its own places in `layout()`. Do not place tasks by hand in the real app: leave `at` out. Test with `big-project.html`, a made-up big project.
- Any name can be long or strange. Give every new place that shows one a limit, and keep the full text one click away.
- Work out what comes next with `Nextlings.next(project)`. Never store or type in the order. Ten agreed situations test the order. They are kept in the private design notes, not in this repository.
- Chief never closes a thread. It only says which ones are safe to close.
- The floating chick is not built yet. When it is, show only “Yes” and “More”, with the other choices inside “More”.
- Deleting, undoing work or putting something live always needs a second yes. Use `ask.sure`.
- If you port this to React or another framework, first mount the existing bundle as it is, then replace parts one at a time and compare with `reference/`.
