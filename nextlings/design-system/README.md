Nextlings is a brood of AI helpers that guide you through building a project. The chicks live on the left. The project is a tree branch on the right, and tasks hatch as you finish them.

## Look

- Black and white only. `ink` is every ground, `paper` is every line and every filled shape. Greys mean less important or not yet, never decoration.
- The drawings are the playful part: chicks, tree, nests, worms, footprints. Everything around them in the app is quiet: `surface` panels, thin `edge` lines, flat buttons, no shadows on cards, no symbols behind the map.
- White means “look here”. On task cards only Stuck and Needs you are solid `paper`. Finished work is `surface` with a tick, work you cannot reach yet is dashed. The branch and the eggs still fill with white as work finishes.
- Halftone dots only on the task being worked on.
- The front page keeps the comic look: hard offset shadows, thick outlines and the symbols around the pointer.
- Stripes mean stuck, and nothing else.
- Main tasks use `radius-md`. Side tasks use `radius-blob`, so they look softer.
- Focus rings are solid `paper` on `ink` and solid `ink` on `paper`, 3px wide.

## The branch

Four connections, each with one meaning:

- The branch joins the nests in order. It fills in as main tasks finish.
- Twigs grow from a nest to its main tasks. One leaf when a task can be worked on, two when it is done, bare and dashed when it is waiting.
- The branch starts with roots. Each one leads to something the person gave, such as a file, a picture or a link. They always show, at every zoom, and so do all branches: nothing folds away. Never wind the branch over rows. Names stay on the nests: no loose titles around the tree.
- Footprints walk from a task to a task in another nest that needs it. They turn white when you open either one. In a big project only the paths of the open task, or of the next thing to do, are shown.
- Worms hold side tasks.

Eggs show each nest's progress, five at most, with a count under the nest when there are more tasks: dashed for future, whole for ready, cracked for working on it or stuck, a chick for done.

## Type

- The app is set in `--font-ui`, the font of the person’s own computer. Only the logo name and the nests use Bebas Neue there.
- The front page uses Bebas Neue for headlines (capitals only, but write sentence case anyway) and Courier Prime for the rest, bold for status words and buttons.

## Words

- Chicks speak in first person, in plain words, about the work: “Pins land in the right place. Now I am making them quick to tap.”
- Keep bird jokes to the drawings. “Hatched” is the one exception.
- Task names start with a verb: “Sign in with email”.
- Use these status words exactly: Stuck, Needs you, Working on it, To complete, Future, Side task, Done.
- No emoji.

## The brood

Chief runs the plan. Planner picks the work. Designer draws screens. Builder writes code. Checker finds bugs. Scout asks people. The drawings are original to this system; add new chicks in the same style: one thick outline, one body shape, one prop, a small black beak.
