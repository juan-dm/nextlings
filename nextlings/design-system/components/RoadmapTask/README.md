One task on the branch. Call `Nextlings.RoadmapTask(element, task, status)`.

- `stuck`: `paper` with a striped frame and an exclamation bubble. Work started, then something went wrong. The chick stands still.
- `needs`: solid `paper` with a question bubble. The chick is waiting for your answer.
- `doing`: `surface` with halftone dots and a `paper` outline. One per chick at most.
- `todo`: solid `smoke` outline. Ready to start.
- `future`: dashed `graphite` outline. Waiting for another task.
- `side`: rounded with `radius-blob`, held by a worm. Never blocks anything.
- `done`: `surface` with a thin `edge` line and a tick.

Pass `'changed'` or `'new'` as a fourth argument to mark a task that changed, or was added, since the last look. It shows as a white dot in the corner, with the word for screen readers and under the pointer. It is a mark, not a status.

Keep names under 32 characters and start them with a verb. The status word always shows.
