# Nextlings

Build with AI without losing the thread.

For people who build with AI and aren't programmers. Your AI updates one living map of your whole project, so you can keep track and always know what to do next.

- **Website:** <https://nextlings.amplify.app>
- **Sample:** <https://nextlings.amplify.app/sample.html>
- **The real map of how Nextlings was made:** <https://nextlings.amplify.app/our-map.html>

Made for the AWS Amplify Your Ideas Competition.

![The sample: a project as a tree branch with five nests, and the one thing to do next at the top](docs/pictures/sample.png)

## The problem

One project becomes many AI chats. One waits for an answer, one is stuck, one says it is done. It is hard to see which one to follow and what comes first.

## How it works

1. You send one message to the AI you already use, in your project folder.
2. From then on, your AI keeps a small text file there, `.nextlings/map.js`: tasks, status, questions, and what was and wasn't checked.
3. Nextlings reads that file and draws the map. When the file changes, the map changes.

![You answer your AI in the chat, your AI updates one text file, and Nextlings draws the map from it](docs/pictures/how-it-works.png)

There is no AI inside Nextlings, no account and nothing to install. The page reads the file as text and never runs anything in it.

"Next" puts the work in a fixed order: first the work that has stopped until you answer, then finished work you have to check, then the rest. If nothing needs you and no work is running, it names the task to start with: the one most other tasks wait for.

## What works today

- **The sample:** the map, "Next", answering questions, proof of finished work, and saving in your browser. The project in it is made up, and no AI is connected.
- **Your own map:** it follows your project folder by itself. For a chat without a folder, you can paste its answer. Every project gets its own map and its own link.
- **Share this map:** saves a copy in the database on AWS Amplify and gives you a link. Others can look, not change it. You can delete it, and the link stops working after 90 days.
- It also works for a trip, a book or an event.

## What doesn't work yet

- You still paste your answers into the chat yourself. A desktop app that brings them there is planned.
- The map is only as true as your AI keeps it.
- User testing has only just started: one short round, five people who build with AI, five projects. All five said the map makes it easier to keep track, and that they will keep using it. They found two faults (a second project landed on the first one's map, and our own example was read as real tasks). Both are fixed. All five say it saved them time. In a first small timing with four people, reading and answering the next step took 54.5 seconds on average in a normal chat and 18.8 seconds with Nextlings.
- The website was tried on only one real phone, where it works. Not tried yet: Firefox, and a project that runs for many weeks.

## Run it yourself

There is no build step: it is plain HTML, CSS and JavaScript. Download the code and open `nextlings/index.html` in a browser. Everything except sharing works that way.

To run the tests, you only need Node.js 22 or newer:

```
node --test tests/*.test.mjs
```

They check the rules behind "Next", how a map is read, and what is left out when you share one. They don't open the pages in a browser and don't test the online database.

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
- `tests/`: automatic checks of the rules and the reader.
- `migrations/`: the Postgres database for shared maps, and its rules.
- `amplify.jsonc` and `publish.sh`: the settings for AWS Amplify, and the script that publishes the website.
- `public/`: the first small test page for AWS Amplify.
- `docs/proof.md`: how the AWS Amplify skill was installed and used.
- `docs/pictures/`: the two pictures on this page.

## Licence

The code is under the MIT licence, see `LICENSE`. The fonts, Bebas Neue and Courier Prime, are under the SIL Open Font License. Their licence texts are beside them in `nextlings/design-system/fonts/`.
