One task on the branch. Call `Nextlings.RoadmapTask(element, task, status)`.

- `stuck`: `paper` with a striped frame and an exclamation bubble. Work started, then something went wrong. The chick stands still.
- `needs`: solid `paper` with a hard shadow and a question bubble. The chick is waiting for your answer.
- `doing`: `paper` with halftone dots and a double ring. One per chick at most.
- `todo`: solid outline with a hard shadow. Ready to start.
- `future`: dashed `smoke` outline. Waiting for another task.
- `side`: rounded with `radius-blob`, held by a worm. Never blocks anything.
- `done`: solid `paper` with a tick.

Pass `'changed'` or `'new'` as a fourth argument to mark a task that changed, or was added, since the last look. It is a mark, not a status.

Keep names under 32 characters and start them with a verb. The status word always shows.
