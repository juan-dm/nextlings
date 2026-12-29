# The timed test

Does a map help you find your next step faster than the chats themselves? Everybody does both: one made-up project as six chats, another one as a map, with four questions about each.

Try it: <https://nextlings.amplify.app/test.html>

## Result of 29 December 2026

Eight people, one after the other on the same computer. None of them had used Nextlings before.

| | Chats | Map |
| --- | --- | --- |
| Average time for all four questions | 94.6 seconds | 47.9 seconds |
| Right answers | 29 of 32 | 32 of 32 |
| Faster | 0 people | 8 people |
| "Easier for you?" | 0 people | 8 people |
| Average, started with the chats (4 people) | 110.2 seconds | 51.9 seconds |
| Average, started with the map (4 people) | 78.9 seconds | 43.9 seconds |

All eight results are in `results.txt`, without names. `node tests/timed/results.mjs` counts them again.

## How it was kept fair

- Four numbers swap what comes first, and which project is shown which way. Each number was used twice.
- The same facts are in the chats and on the map, and both projects have the same shape and length.
- Everybody who finishes counts, also when it is bad for Nextlings.
- Each result ends with a code. If a number or a word changes on the way, the code no longer fits and the result is not counted. Texts from an earlier version of the page, which had no code, are not used.

## What it doesn't show

- It is small, and the eight people are friends of the person who made Nextlings, who also made up the projects.
- It measures how fast you find the next step, not how much time you save in a whole project.
- One person left the page for 71 seconds in total. Without that result the averages are 91.8 and 46.8 seconds.

## Do it with your own people

`node tests/timed/build.mjs` makes one file, `nextlings-test.html`. Give everybody a number from 1 to 4, each one equally often. At the end they copy a text. Paste all texts in `results.txt` and count them with `results.mjs`.
