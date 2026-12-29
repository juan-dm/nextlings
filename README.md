# Nextlings

Build with AI without losing the thread.

For people who build with AI and aren't programmers. Your AI updates one living map of your whole project, so you can keep track and always know what to do next.

- **Website:** <https://nextlings.amplify.app>
- **Sample:** <https://nextlings.amplify.app/sample.html>
- **A real run, played again:** <https://nextlings.amplify.app/run.html>
- **The real map of how Nextlings was made:** <https://nextlings.amplify.app/our-map.html>

Made for the AWS Amplify Your Ideas Competition.

![A question on the map gets an answer, the AI works, and the map changes by itself: an egg hatches and Chief walks on](docs/pictures/run.gif)

*From a real recording: one answer, 37 seconds of work by an AI, played faster.*

## The problem

One project becomes many AI chats. One waits for an answer, one is stuck, one says it is done. It is hard to see which one to follow and what comes first.

## How it works

1. You send one message to the AI you already use, in your project folder.
2. From then on, your AI keeps a small text file there, `.nextlings/map.js`: tasks, status, questions, and what was and wasn't checked.
3. Nextlings reads that file and draws the map. When the file changes, the map changes.

![You answer your AI in the chat, your AI updates one text file, and Nextlings draws the map from it](docs/pictures/how-it-works.png)

There is no AI inside Nextlings, no account and nothing to install. The map is plain text inside a comment, and the page only uses that text. The browser loads the file like a small script, so trust it as much as you trust the AI that writes in your folder.

The page in your folder is only a few lines. It loads the app from the website each time you open it, so a fix reaches every map, while the map itself stays on your computer.

"Next" puts the work in a fixed order: first the work that has stopped until you answer, then finished work you have to check, then the rest. If nothing needs you and no work is running, it names the task to start with: the one most other tasks wait for.

## What testers say, and what I measured

- Five people who build with AI tried it on five projects. All five said the map makes it easier to keep track, that it saved them time, and that they will keep using it.
- Timed test, eight friends who had never used Nextlings: answering four questions about a project took 94.6 seconds on average in its chats and 47.9 seconds with its map. All eight were faster with the map. Right answers: 29 of 32 and 32 of 32. It is a small test, and it measures how fast you find your next step, not a whole project. [The test and all eight results](tests/timed), or [take it yourself](https://nextlings.amplify.app/test.html).
- One message to your AI gives a first map. Three test runs with two AI tools took 47, 55 and 88 seconds.
- "Next" picked the right task in 10 of 10 situations that were agreed before the code was written.
- A stranger can't list, change or delete shared maps: 16 of 16 checks on the real database. Sharing, from the button to the deleted link: 42 of 42 steps on the real website, in Chrome.
- The map works in Chrome, Firefox and Safari's engine, and the website on one real phone.

## What works today

![The sample: a project as a tree branch with five nests, and the one thing to do next at the top](docs/pictures/sample.png)

- **The sample:** the map, "Next", answering questions, proof of finished work, and saving in your browser. The project in it is made up, and no AI is connected.
- **Your own map:** it follows your project folder by itself. For a chat without a folder, you can paste its answer. Every project gets its own map and its own link.
- **Share this map:** saves a copy in the database on AWS Amplify and gives you a link. Others can look, not change it. You can delete it, and the link stops working after 90 days.
- It also works for a trip, a book or an event.

## What runs on AWS Amplify

- **The website and the app.** Plain files, put online with `publish.sh`: first on a test address, then on the real one. The page in your project folder loads the app from there.
- **The database behind "Share this map".** Postgres with row level security. Visitors have no rights to the table. The only way in is three functions: save one map, open one map, delete one map. The browser keeps the delete key, and the database stores only a hash of it.
- **Limits against misuse.** 120 KB for a map, 100 new maps an hour, 2,000 in total. Links stop working after 90 days.

How it was set up, step by step: [docs/proof.md](docs/proof.md).

## What doesn't work yet

- You still paste your answers into the chat yourself. A desktop app that brings them there is planned.
- The map is only as true as your AI keeps it.
- User testing has only just started. The first round found two faults (a second project landed on the first one's map, and my own example was read as real tasks). Both are fixed.
- Not tried yet: more than one real phone, and a project that runs for many weeks.

## Run it yourself

There is no build step: it is plain HTML, CSS and JavaScript. Download the code and open `nextlings/index.html` in a browser. Everything except sharing works that way.

To run the tests, you only need Node.js 22 or newer:

```
node --test tests/*.test.mjs
```

They check the rules behind "Next", how a map is read, and what is left out when you share one. GitHub runs them after every change.

Three more checks use the real website, or your own copy if you add its address. The last one needs Chrome:

```
node tests/online/awake.mjs
node tests/online/strangers.mjs
node tests/online/sharing.mjs
```

The first one only looks: it opens the pages and one shared test map. GitHub runs it once a day, which also keeps the free database switched on. The second tries what a stranger could try with the database (16 checks). The third shares a map, opens it like somebody else, and deletes it (42 steps).

To put your own copy on AWS Amplify, you need an AWS account and the AWS CLI:

1. Choose your own app name, and put it in `amplify.jsonc` (`name`) and in `publish.sh` (`app=`).
2. Create the app: `aws amplifygen3 create --name YOUR-NAME --region eu-north-1`
3. The first time, make the test version and its database: `./publish.sh preview first`
4. Then publish the test version, now with sharing: `./publish.sh`
5. For the real website, do the same with `./publish.sh production first` and `./publish.sh production`

On the free plan, Amplify switches a database off after 7 days without any use. To switch it on again: `aws amplifygen3 backend resume --app YOUR-NAME`.

## Where things are

- `nextlings/`: the website, the sample and the design system. Start with `nextlings/HANDOFF.md`.
- `nextlings/reader.js`: the message for your AI, and the code that reads its map.
- `tests/`: automatic checks of the rules and the reader. `tests/online/` checks the real website and its database. `tests/timed/` is the timed test with its results.
- `.github/workflows/`: runs the tests after every change, and opens the website once a day.
- `migrations/`: the Postgres database for shared maps, and its rules.
- `amplify.jsonc` and `publish.sh`: the settings for AWS Amplify, and the script that publishes the website.
- `docs/proof.md`: how the AWS Amplify skill was installed and used.
- `docs/pictures/`: the pictures on this page.

## Licence

The code is under the MIT licence, see `LICENSE`. The fonts, Bebas Neue and Courier Prime, are under the SIL Open Font License. Their licence texts are beside them in `nextlings/design-system/fonts/`.
