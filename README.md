# Nextlings

Build with AI without losing the thread.

Nextlings keeps your AI-built project organized on one living map, so you always know what's done, what's happening and what comes next.

## Try it

Open <https://nextlings.amplify.app>, or open `nextlings/index.html` in a browser. That is the front page. "Try the sample" opens `nextlings/sample.html`.

There is nothing to install and no build step: it is plain HTML, CSS and JavaScript.

## What works today

- The sample project: the map, "Next", answering questions, proof of finished work, and saving in your browser.
- Map your own project: you send your AI one message, and it keeps a map in your project folder that the page follows. You can also paste an answer from a chat. The steps on the map fit the project, so it also works for a trip, a book or an event.
- The sample project, Swimspot, is made up, and no AI is connected.
- On your own map, you still paste your answers in the chat yourself. The Mac app, which is meant to bring them there, is not built yet.

## Where things are

- `nextlings/`: the front page, the sample and the design system. Start with `nextlings/HANDOFF.md`.
- `publish.sh`: puts the website on AWS Amplify.
- `public/` and `amplify.jsonc`: the first small test page for AWS Amplify.
- `docs/proof.md`: how the AWS Amplify skill was set up and used.

## Licence

The code is under the MIT licence, see `LICENSE`. The fonts, Bebas Neue and Courier Prime, are under the SIL Open Font License. Their licence texts are beside them in `nextlings/design-system/fonts/`.
