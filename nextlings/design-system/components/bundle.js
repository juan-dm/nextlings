/* @ds-bundle: {"format":4,"namespace":"Nextlings","components":[{"name":"Workspace"},{"name":"AgentRail"},{"name":"AgentSticker"},{"name":"RoadmapTask"},{"name":"SpeechBubble"},{"name":"GlyphGround"}]} */
(function () {
  "use strict";
  var esc = function (s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  };

  /* ---------- The crew: s = silhouette, f = features drawn on top ---------- */
  var K = 'fill="#000"',
    L = 'fill="none" stroke="#000" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"',
    W = 'fill="#fff"';
  var ART = {
    chief: {
      s: '<path d="M50 28L38 10L54 15L60 0L68 15L84 9L72 28Z"/><path d="M60 24C84 22 99 36 102 53L114 57L105 66L112 77L100 81C94 97 80 105 60 105C40 105 26 97 20 81L8 77L15 66L6 57L18 53C21 36 36 22 60 24Z"/>',
      f:
        '<path d="M22 60C22 18 98 18 98 60" fill="none" stroke="#000" stroke-width="7"/><rect x="13" y="54" width="17" height="27" rx="8" ' +
        K +
        '/><rect x="90" y="54" width="17" height="27" rx="8" ' +
        K +
        '/><path d="M98 81Q95 95 78 95" ' +
        L +
        '/><circle cx="76" cy="95" r="4.5" ' +
        K +
        '/><path d="M36 48L52 55M84 48L68 55" ' +
        L +
        '/><circle cx="45" cy="63" r="4.8" ' +
        K +
        '/><circle cx="75" cy="63" r="4.8" ' +
        K +
        '/><path d="M49 73Q60 64 71 73Q65 82 60 85Q55 82 49 73Z" ' +
        K +
        ' stroke="#000" stroke-width="3" stroke-linejoin="round"/><path d="M54 74Q60 77 66 74" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>',
    },
    planner: {
      s: '<path d="M58 18C50 10 56 0 66 2C74 4 72 13 64 12" stroke-width="7"/><path d="M80 33L108 11L115 19L88 43Z"/><path d="M60 14C84 14 100 44 101 68C102 92 84 105 60 105C36 105 18 92 19 68C20 44 36 14 60 14Z"/>',
      f:
        '<path d="M88 34L108 11L115 19L95 40Z" ' +
        W +
        ' stroke="#000" stroke-width="4" stroke-linejoin="round"/><path d="M103 17L110 25" ' +
        L +
        '/><path d="M58 17C50 10 56 0 66 2C74 4 72 13 64 12" ' +
        L +
        ' style="stroke-width:6"/><rect x="26" y="45" width="29" height="25" rx="6" ' +
        W +
        ' stroke="#000" stroke-width="5"/><rect x="65" y="45" width="29" height="25" rx="6" ' +
        W +
        ' stroke="#000" stroke-width="5"/><path d="M55 55H65" ' +
        L +
        '/><circle cx="42" cy="58" r="5.4" ' +
        K +
        '/><circle cx="78" cy="58" r="5.4" ' +
        K +
        '/><path d="M49 77Q60 68 71 77Q65 86 60 89Q55 86 49 77Z" ' +
        K +
        ' stroke="#000" stroke-width="3" stroke-linejoin="round"/><path d="M54 78Q60 81 66 78" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><path d="M30 88Q36 93 41 88M79 88Q84 93 90 88" ' +
        L +
        "/>",
    },
    designer: {
      s: '<path d="M60 30C84 30 94 46 97 60C99 71 111 77 108 90C105 102 84 105 60 105C36 105 15 102 12 90C9 77 21 71 23 60C26 46 36 30 60 30Z"/><path d="M6 42C-2 18 30 2 60 7C90 11 98 29 88 38C66 46 30 54 6 42Z"/><path d="M52 7L56 -3" stroke-width="8"/>',
      f:
        '<path d="M6 42C-2 18 30 2 60 7C90 11 98 29 88 38C66 46 30 54 6 42Z" fill="#000"/><path d="M52 7L56 -3" ' +
        L +
        ' style="stroke-width:8"/><path d="M18 30Q28 17 48 16" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/><circle cx="42" cy="65" r="5.2" ' +
        K +
        '/><path d="M70 66Q78 58 86 66" ' +
        L +
        '/><path d="M50 76Q61 67 72 76Q66 85 61 88Q56 85 50 76Z" ' +
        K +
        ' stroke="#000" stroke-width="3" stroke-linejoin="round"/><path d="M55 77Q61 80 67 77" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><path d="M27 80L33 84M26 88L32 90M94 80L88 84M95 88L89 90" ' +
        L +
        "/>",
    },
    builder: {
      s: '<path d="M22 50H98L110 62L104 70C113 82 110 93 103 97C92 104 78 105 60 105C42 105 28 104 17 97C10 93 7 82 16 70L10 62Z"/><path d="M27 44Q28 12 60 12Q92 12 93 44L103 45Q107 46 107 50Q107 54 103 54H17Q13 54 13 50Q13 46 17 45Z"/>',
      f:
        '<path d="M17 54H103" ' +
        L +
        '/><path d="M27 44H93" ' +
        L +
        '/><path d="M50 13V34M70 13V34M50 34H70" ' +
        L +
        '/><path d="M80 24Q86 31 87 39" ' +
        L +
        '/><path d="M36 61L50 65M84 61L70 65" ' +
        L +
        '/><circle cx="44" cy="72" r="4.8" ' +
        K +
        '/><circle cx="76" cy="72" r="4.8" ' +
        K +
        '/><path d="M49 81Q60 72 71 81Q65 90 60 93Q55 90 49 81Z" ' +
        K +
        ' stroke="#000" stroke-width="3" stroke-linejoin="round"/><path d="M54 82Q60 85 66 82" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>',
    },
    checker: {
      s: '<g transform="translate(120 0) scale(-1 1)"><path d="M100 62L121 92"/><path d="M42 34L34 13L51 21L60 2L69 21L85 12L78 34Z"/><path d="M60 28C88 28 104 46 106 68C108 92 88 105 60 105C32 105 12 92 14 68C16 46 32 28 60 28Z"/></g>',
      f:
        '<g transform="translate(120 0) scale(-1 1)"><path d="M97 64L121 92" stroke="#000" stroke-width="9" stroke-linecap="round"/><circle cx="83" cy="52" r="22" ' +
        W +
        ' stroke="#000" stroke-width="6"/><circle cx="82" cy="53" r="11" ' +
        K +
        '/><circle cx="86" cy="48" r="3.8" ' +
        W +
        '/><path d="M31 46L48 51" ' +
        L +
        '/><circle cx="41" cy="61" r="4.8" ' +
        K +
        '/><path d="M46 79Q57 70 68 79Q62 88 57 91Q52 88 46 79Z" ' +
        K +
        ' stroke="#000" stroke-width="3" stroke-linejoin="round"/><path d="M51 80Q57 83 63 80" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></g>',
    },
    scout: {
      s: '<path d="M60 24C84 22 99 36 102 53L113 60L104 68L110 80L99 83C92 97 80 105 60 105C40 105 28 97 21 83L10 80L16 68L7 60L18 53C21 36 36 22 60 24Z"/><path d="M31 40Q32 3 49 5Q60 12 71 5Q88 3 89 40Z"/><path d="M8 45Q32 33 60 33Q88 33 111 45Q113 54 103 54Q60 43 17 54Q6 54 8 45Z"/>',
      f:
        '<path d="M31 37Q60 28 89 37L88 29Q60 20 32 29Z" ' +
        K +
        '/><path d="M60 6V15" ' +
        L +
        '/><circle cx="43" cy="67" r="6.4" ' +
        K +
        '/><circle cx="77" cy="67" r="6.4" ' +
        K +
        '/><circle cx="45.5" cy="64.5" r="2.2" ' +
        W +
        '/><circle cx="79.5" cy="64.5" r="2.2" ' +
        W +
        '/><path d="M49 77Q60 68 71 77Q65 86 60 89Q55 86 49 77Z" ' +
        K +
        ' stroke="#000" stroke-width="3" stroke-linejoin="round"/><path d="M54 78Q60 81 66 78" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><path d="M28 82H36M84 82H92" ' +
        L +
        "/>",
    },
  };
  function sticker(id, size) {
    var a = ART[id] || ART.chief;
    size = size || 64;
    return (
      '<svg class="sk-sticker" width="' +
      size +
      '" height="' +
      size +
      '" viewBox="-6 -8 134 128" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">' +
      '<g fill="#fff" stroke="#fff" stroke-width="18">' +
      a.s +
      '<g transform="translate(5 6)">' +
      a.s +
      "</g></g>" +
      '<g fill="#000" stroke="#000" stroke-width="9">' +
      a.s +
      '<g transform="translate(5 6)">' +
      a.s +
      "</g></g>" +
      '<g fill="#fff" stroke="#000" stroke-width="4">' +
      a.s +
      "</g>" +
      a.f +
      "</svg>"
    );
  }

  /* ---------- Background: egg, footprint, hatched shell, git branch, feather, egg in braces, worm, nest, ticked egg, prompt ---------- */
  var gid = 0,
    GL = [
      '<path d="M13 2C20 2 24 11 24 17C24 23 19 27 13 27C7 27 2 23 2 17C2 11 6 2 13 2Z"/>',
      '<path d="M14 26V8M14 14L4 5M14 14L24 5M14 14V2"/>',
      '<path d="M2 13L7 9L12 14L17 9L23 13C23 22 19 27 12.500 27C6 27 2 22 2 13Z"/><path d="M4 7C6 2 9 0 13 0C17 0 20 2 22 7"/>',
      '<circle cx="5" cy="14" r="4"/><path d="M9 14H15M28 5H24L15 14L24 23H28"/>',
      '<path d="M4 26L10 19M10 19C5 10 14 2 25 2C26 13 19 22 10 19ZM10 19L19 9"/>',
      '<path d="M8 2Q4 2 4 8Q4 13 0 13Q4 13 4 18Q4 24 8 24M26 2Q30 2 30 8Q30 13 34 13Q30 13 30 18Q30 24 26 24"/><path d="M17 5C21 5 23 11 23 15C23 19 20 21 17 21C14 21 11 19 11 15C11 11 13 5 17 5Z"/>',
      '<path d="M1 18Q5 8 10 14T19 14T28 10"/><path d="M28 10V9.900"/>',
      '<path d="M2 12Q14 17 26 12Q25 25 14 25Q3 25 2 12ZM7 11C7 5 13 5 13 12M15 12C15 5 21 5 21 11"/>',
      '<path d="M13 2C20 2 24 11 24 17C24 23 19 27 13 27C7 27 2 23 2 17C2 11 6 2 13 2ZM8 17L12 21L18 13"/>',
      '<path d="M2 5L11 13L2 21M14 22H25"/>',
    ];
  /* The logo is the egg in braces from the background, larger and in white. */
  var LOGO =
    '<svg class="sk-logo" viewBox="-1.5 -2 37 30" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g transform="rotate(-14 17 13)">' +
    GL[5] +
    "</g></svg>";
  function ground() {
    var id = "skg" + ++gid,
      o = "",
      R = [-14, 8, -6, 0, 12, -4, 6, -10, 10, -2];
    for (var r = 0; r < 10; r++)
      for (var c = 0; c < 10; c++) {
        var n = (c + r * 3) % 10;
        o +=
          '<g transform="translate(' +
          (c * 56 + (r % 2 ? 32 : 4)) +
          " " +
          (r * 46 + 8) +
          ") rotate(" +
          R[(n + r) % 10] +
          ' 13 13) scale(.86)">' +
          GL[n] +
          "</g>";
      }
    /* the half-step rows spill over the right edge, so repeat them on the left */
    return (
      '<svg class="sk-ground" aria-hidden="true"><defs><pattern id="' +
      id +
      '" width="560" height="460" patternUnits="userSpaceOnUse">' +
      o +
      '<g transform="translate(-560 0)">' +
      o +
      '</g></pattern></defs><rect width="100%" height="100%" fill="url(#' +
      id +
      ')"/></svg>'
    );
  }

  /* ---------- Sample project ---------- */
  var AGENTS = [
    { id: "chief", name: "Chief", job: "runs the plan" },
    { id: "planner", name: "Planner", job: "picks the work" },
    { id: "designer", name: "Designer", job: "draws screens" },
    { id: "builder", name: "Builder", job: "writes code" },
    { id: "checker", name: "Checker", job: "finds bugs" },
    { id: "scout", name: "Scout", job: "asks people" },
  ];
  var SAMPLE = {
    name: "Swimspot",
    sample: true,
    agents: AGENTS,
    /* what statuses() gave the last time you looked. A task that is missing here was added since */
    seen: {
      when: "yesterday evening",
      was: {
        talk: "done",
        job: "done",
        map: "done",
        draw: "done",
        icon: "side",
        save: "doing",
        pins: "future",
        empty: "doing",
        login: "future",
        temp: "side",
        five: "future",
        safe: "future",
        fix: "future",
        shots: "future",
        page: "future",
        send: "future",
        clubs: "future",
        print: "side",
      },
    },
    /* what the person gave the chicks to work with. The roots of the tree lead to it */
    context: [
      {
        id: "idea",
        name: "My idea",
        kind: "Note",
        url: "#",
        used: ["talk", "job"],
        say: "One page about why you want to know if a lake is safe before you drive there.",
      },
      {
        id: "photos",
        name: "Lake photos",
        kind: "12 pictures",
        url: "#",
        used: ["draw", "empty", "shots"],
        say: "Photos from three lakes, taken in sun and in rain.",
      },
      {
        id: "rules",
        name: "Water safety rules",
        kind: "Link",
        url: "#",
        used: ["map", "safe"],
        say: "The page that says when a lake is closed for swimming.",
      },
      {
        id: "clubs-list",
        name: "Swim clubs",
        kind: "List",
        url: "#",
        used: ["five", "clubs"],
        say: "Names and addresses of 14 clubs near you.",
      },
    ],
    stops: [
      { name: "Plan", y: 470 },
      { name: "Design", y: 442 },
      { name: "Build", y: 476 },
      { name: "Test", y: 446 },
      { name: "Launch", y: 472 },
    ],
    tasks: [
      {
        id: "talk",
        stop: 0,
        at: -1,
        by: "scout",
        done: true,
        viewed: true,
        title: "Talk to 3 swimmers",
        say: "All three said the same thing: finding out if a spot is safe takes too long.",
        full: "I talked to three people who swim at the lake every week.\n\nAll three check at least two websites before they go. Two of them have driven there and turned back.\n\nOne also asked for a list of friends. I left that out, because only one person wanted it.",
        thread: "#",
        proof: { result: "#", checks: [{ what: "Notes from all 3 talks are saved", by: "scout" }], not: ["Swimmers from other places"] },
      },
      {
        id: "job",
        stop: 0,
        at: 1,
        by: "planner",
        done: true,
        viewed: true,
        needs: ["talk"],
        title: "Pick the one main job",
        say: "The app answers one question: can I swim here today?",
      },
      {
        id: "map",
        stop: 1,
        at: -1,
        by: "planner",
        done: true,
        viewed: true,
        needs: ["job"],
        title: "Map every screen",
        say: "Four screens. I cut the other nine.",
        full: "The four screens are: map, spot, save and account.\n\nI cut chat, photos, badges, weather history, friends, events, shop, blog and settings. None of them help answer “can I swim here today?”.",
        thread: "#",
        proof: {
          result: "#",
          checks: [{ what: "Every screen helps answer the main question", by: "planner" }],
          not: ["Trying the order of the screens with real people"],
        },
      },
      {
        id: "draw",
        stop: 1,
        at: 1,
        by: "designer",
        done: true,
        viewed: true,
        needs: ["map"],
        title: "Draw the main screen",
        say: "Big map, one button. You can use it with wet hands.",
        full: "The map fills the screen. The one button is 64 points tall, which is bigger than the usual 44.\n\nI used dark text on white so it can be read in the sun.",
        thread: "#",
        proof: {
          result: "#",
          checks: [
            { what: "The button is big enough for wet hands", by: "designer" },
            { what: "The text can be read in bright sun", by: "checker" },
          ],
          not: ["Very small phones"],
        },
      },
      {
        id: "icon",
        stop: 1,
        at: 2,
        by: "designer",
        side: true,
        title: "Try a second app icon",
        say: "The first icon looks like a sink. I would like another go when there is time.",
      },
      {
        id: "save",
        stop: 2,
        at: -2,
        by: "builder",
        done: true,
        needs: ["draw"],
        title: "Save a swim spot",
        say: "Spots save and are still there after a restart.",
        full: "Saving a spot now works.\n\nChanged files: spots.js, save-button.js and spots.test.js.\nTests: 14 passed, 0 failed.\n\nIf there is no signal, the app says so and keeps the spot until it can save it. I have not tried it with a very long list.",
        thread: "#",
        proof: {
          result: "#",
          checks: [
            { what: "3 saved spots were still there after a restart", by: "checker" },
            { what: "Saving with no signal shows a clear message", by: "builder" },
          ],
          not: ["Saving more than 100 spots"],
        },
      },
      {
        id: "pins",
        stop: 2,
        at: -1,
        by: "builder",
        needs: ["save"],
        title: "Show spots on a map",
        say: "Pins land in the right place. Now I am making them quick to tap.",
      },
      {
        id: "empty",
        stop: 2,
        at: 1,
        by: "designer",
        needs: ["draw"],
        title: "Design empty screens",
        say: "A new swimmer has no spots saved. I am drawing what they see first.",
        full: "I made 4 of the 6 pictures. The last two failed.\n\nThe picture tool answered: “503 Service unavailable”. That means the problem is on their side, not in our project.\n\nI tried three times, ten minutes apart. Nothing was lost.",
        thread: "#",
        stuck: {
          why: "The picture tool stopped working, so I cannot finish the last two screens.",
          tried: "I ran it three times and got the same error.",
          fix: "Use simple drawings",
          then: "Simple drawings it is. They load faster too.",
        },
      },
      {
        id: "login",
        stop: 2,
        at: 2,
        by: "builder",
        needs: ["save"],
        title: "Sign in with email",
        say: "I start this as soon as the map is finished.",
        go: "One email, one link, no password to forget.",
        ask: {
          q: "Can people sign in with a link in their email? Then there is no password to forget.",
          yes: "Yes, use a link",
          then: "Good. I start this as soon as the map is finished.",
          eg: "use Google instead",
          explain: {
            what: "People type their email. We send them a link. They tap it, and they are in.",
            why: "Nobody has to make up or remember a password, and we never have to keep one safe.",
            pick: "Use the link. It is simple for them and quick to build. The downside is one trip to their email.",
          },
        },
      },
      {
        id: "temp",
        stop: 2,
        at: -3,
        by: "builder",
        side: true,
        title: "Add water temperature",
        say: "There is a free data source for this. Nice to have, not needed for launch.",
      },
      {
        id: "five",
        stop: 3,
        at: -1,
        by: "scout",
        needs: ["pins", "empty"],
        title: "Test with 5 swimmers",
        say: "Five people said yes. I need the map and the empty screens first.",
        go: "Five swimmers, one afternoon at the lake. I am writing down every wrong tap.",
      },
      {
        id: "safe",
        stop: 3,
        at: 1,
        by: "checker",
        needs: ["login"],
        title: "Check sign-in is safe",
        say: "I will try to break into the account screen once Builder has made it.",
        go: "I am trying every wrong email and old link I can think of.",
      },
      {
        id: "fix",
        stop: 3,
        at: 2,
        by: "builder",
        needs: ["five"],
        title: "Fix what testers find",
        say: "I keep two days free for this. There is always something.",
        go: "Working through the testers’ list, worst problem first.",
      },
      {
        id: "tidy",
        stop: 3,
        at: -2,
        by: "checker",
        side: true,
        title: "Tidy up old files",
        say: "Twelve files are no longer used. Removing them makes my checks faster.",
        ask: {
          q: "Twelve files are no longer used. Can I remove them?",
          yes: "Yes, remove them",
          then: "Thanks. I am removing them one at a time and checking that nothing breaks.",
          eg: "keep the pictures, remove the rest",
          sure: {
            text: "This deletes the twelve files below. They stay in the project history, so they can be brought back.",
            yes: "Yes, delete them",
            own: "Careful: this can still delete files.",
            list: [
              "old-map.js",
              "old-map.css",
              "logo-draft-1.png",
              "logo-draft-2.png",
              "logo-draft-3.png",
              "test-page.html",
              "colours-old.css",
              "notes-march.txt",
              "spots-backup.json",
              "button-try.js",
              "button-try.css",
              "welcome-v1.html",
            ],
          },
          explain: {
            what: "Twelve old files that nothing in the project uses any more, such as early drafts.",
            why: "With fewer files my checks run faster, and nobody edits the wrong one. The app looks the same either way.",
            pick: "Remove them. They stay in the project history, so we can bring them back.",
          },
        },
      },
      {
        id: "shots",
        stop: 4,
        at: -2,
        by: "designer",
        needs: ["fix"],
        title: "Make store pictures",
        say: "I take these last, so they match the real app.",
        go: "Taking them now, on a sunny day at the lake.",
      },
      {
        id: "page",
        stop: 4,
        at: -1,
        by: "planner",
        needs: ["five"],
        title: "Write the store page",
        say: "I want to use the words our testers use.",
        go: "First line so far: know before you go.",
      },
      {
        id: "send",
        stop: 4,
        at: 1,
        by: "chief",
        needs: ["fix", "safe"],
        title: "Send to the app store",
        say: "I will not send it until Checker says yes.",
        go: "Checker said yes. I am filling in the last form.",
      },
      {
        id: "clubs",
        stop: 4,
        at: 2,
        by: "scout",
        needs: ["send"],
        title: "Tell local swim clubs",
        say: "I have a list of clubs ready for launch day.",
        go: "Writing to the clubs one at a time.",
      },
      { id: "print", stop: 4, at: 3, by: "scout", side: true, title: "Print some stickers", say: "For the changing room noticeboards." },
    ],
  };

  /* ---------- Text typed by a person ---------- */
  var MAX = 300;
  /* one plain line: no line breaks, control characters or marks that flip the reading direction */
  function clean(v) {
    v = String(v || "")
      .replace(/[\u0000-\u001F\u007F-\u009F\u2028\u2029]+/g, " ")
      .replace(/[\u200E\u200F\u202A-\u202E\u2066-\u2069]/g, "")
      .replace(/ +/g, " ")
      .trim()
      .slice(0, MAX)
      .replace(/[\uD800-\uDBFF]$/, "");
    return /[^\s\u200B-\u200D\u2060\uFEFF]/.test(v) ? v : "";
  }
  /* names longer than this get smaller letters on the map */
  function long(v, n) {
    return String(v).length > n ? " is-long" : "";
  }
  function clip(v) {
    return v.length > 60
      ? v
          .slice(0, 58)
          .replace(/[\uD800-\uDBFF]$/, "")
          .trim() + "…"
      : v;
  }

  /* ---------- Saving: only what the person did, kept apart from the project itself ---------- */
  var ADDED = "You added this one. It can wait until the main work allows it.";
  function own(o, k) {
    return o && typeof o === "object" && Object.prototype.hasOwnProperty.call(o, k) ? o[k] : undefined;
  }
  /* a moment in plain words, to go after “Since” */
  function whenText(at, now) {
    var a = new Date(at),
      n = new Date(now),
      day = function (d) {
        return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5;
      },
      gone = day(n) - day(a),
      h = a.getHours(),
      two = function (x) {
        return (x < 10 ? "0" : "") + x;
      };
    if (!isFinite(gone) || at > now + 6e4) return "your last visit";
    if (gone <= 0) return two(h) + ":" + two(a.getMinutes()) + " today";
    if (gone === 1) return "yesterday " + (h < 12 ? "morning" : h < 18 ? "afternoon" : "evening");
    if (gone < 7) return ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][a.getDay()];
    return (
      a.getDate() +
      " " +
      ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][
        a.getMonth()
      ] +
      (a.getFullYear() === n.getFullYear() ? "" : " " + a.getFullYear())
    );
  }
  /* fresh holds the changes not looked at yet. They keep their old status, so they are still marked next time */
  function pack(p, fresh, drafts, now) {
    var st = statuses(p),
      d = { v: 1, tasks: {}, added: [], drafts: {}, seen: { was: {} } },
      left = false;
    p.tasks.forEach(function (t) {
      var o = {};
      if (t.done !== t.old || t.mine) {
        o.done = !!t.done;
        o.mine = !!t.mine;
        o.state = t.state;
      }
      /* tied to the message it was about: if the chick reports something new, you have not seen that yet */
      if (t.done && ((t.viewed && !t.old_v) || t.checked || t.closed))
        o.look = { say: t.say, viewed: !!t.viewed, checked: !!t.checked, closed: !!t.closed };
      if (t.ask && t.ask.answer) o.ask = { q: t.ask.q, answer: t.ask.answer, idea: t.ask.idea };
      if (t.stuck && t.stuck.answer) o.stuck = { why: t.stuck.why, answer: t.stuck.answer };
      if (t.added)
        d.added.push({ id: t.id, stop: t.stop, nest: (p.stops[t.stop] || {}).name, at: t.at, col: t.col, by: t.by, title: t.title });
      if (Object.keys(o).length) d.tasks[t.id] = o;
      if (drafts[t.id]) d.drafts[t.id] = drafts[t.id];
      if (t.id in fresh && fresh[t.id] !== st[t.id]) {
        left = true;
        if (fresh[t.id]) d.seen.was[t.id] = fresh[t.id];
      } else d.seen.was[t.id] = st[t.id];
    });
    if (left && p.seen && p.seen.at) d.seen.at = p.seen.at;
    else if (left && p.seen) d.seen.when = p.seen.when;
    else d.seen.at = now;
    return d;
  }
  /* put saved actions back on a fresh copy of the project. Anything odd is skipped, and an answer only counts for the same question */
  function unpack(p, d, now) {
    var drafts = {};
    (Array.isArray(d.added) ? d.added : []).forEach(function (a) {
      var title = clean(own(a, "title")).slice(0, 32);
      if (
        title &&
        /^new\d{1,6}$/.test(a.id) &&
        p.agents.some(function (x) {
          return x.id === a.by;
        }) &&
        !p.tasks.some(function (t) {
          return t.id === a.id;
        })
      )
        p.tasks.push({
          id: a.id,
          stop: (p.stops || []).reduce(function (s, q, i) {
            return q.name === a.nest ? i : s;
          }, a.stop),
          at: a.at,
          col: a.col,
          by: a.by,
          side: true,
          title: title,
          say: ADDED,
          added: true,
          old: false,
          done: false,
        });
    });
    p.tasks.forEach(function (t) {
      var o = own(d.tasks, t.id),
        k = own(o, "ask"),
        x = own(o, "stuck"),
        w = clean(own(d.drafts, t.id));
      /* your own tick counts until the chat itself says something new about the task */
      if (typeof own(o, "done") === "boolean" && own(o, "state") === t.state) {
        t.done = o.done;
        t.mine = o.done && o.mine === true;
      }
      var v = own(o, "look");
      if (t.done && own(v, "say") === t.say)
        ["viewed", "checked", "closed"].forEach(function (f) {
          if (own(v, f) === true) t[f] = true;
        });
      if (t.ask && own(k, "q") === t.ask.q) {
        if (k.answer === "yes" || k.answer === "later") t.ask.answer = k.answer;
        else if (k.answer === "own" && clean(k.idea)) {
          t.ask.answer = "own";
          t.ask.idea = clean(k.idea);
        }
      }
      if (t.stuck && own(x, "why") === t.stuck.why && (x.answer === "fix" || x.answer === "again")) t.stuck.answer = x.answer;
      if (t.ask && w) drafts[t.id] = w;
    });
    var s = d.seen,
      was = own(s, "was");
    if (
      was &&
      typeof was === "object" &&
      Object.keys(was).some(function (i) {
        return own(WORDS, was[i]);
      })
    ) {
      p.seen = { was: {}, at: typeof s.at === "number" ? s.at : undefined };
      p.seen.when = p.seen.at === undefined ? clean(s.when).slice(0, 40) || "your last visit" : whenText(p.seen.at, now);
      Object.keys(was).forEach(function (i) {
        if (own(WORDS, was[i])) p.seen.was[i] = was[i];
      });
    }
    return drafts;
  }

  /* ---------- Status is worked out from the links, never typed in ---------- */
  /* both answers that let work start: the chick's plan, or your own idea */
  function agreed(t) {
    return !!t.ask && (t.ask.answer === "yes" || t.ask.answer === "own");
  }
  var AGAIN = "Try again",
    WORDS = {
      stuck: "Stuck",
      needs: "Needs you",
      doing: "Working on it",
      todo: "To complete",
      future: "Future",
      side: "Side task",
      done: "Done",
    };
  /* finished work with `check` holds up the next step until the person has looked at it */
  function unchecked(t) {
    return !!(t.done && t.check && !t.checked && !t.mine);
  }
  function fin(t) {
    return !!t.done && !unchecked(t);
  }
  /* a task from a real chat (your own map) that you have answered on the map */
  function replied(t) {
    return !!t.chat && !t.done && (agreed(t) || !!(t.stuck && t.stuck.answer));
  }
  function statuses(p) {
    var by = {},
      busy = {},
      out = {};
    /* work that has started is either going well or stuck. Both keep the chick busy */
    var start = function (t) {
      busy[t.by] = 1;
      out[t.id] = t.stuck && !t.stuck.answer ? "stuck" : "doing";
    };
    p.tasks.forEach(function (t) {
      by[t.id] = t;
    });
    p.tasks.forEach(function (t) {
      if (t.done) out[t.id] = unchecked(t) ? "needs" : "done";
      else if (t.side) out[t.id] = t.ask && !t.ask.answer ? "needs" : "side";
      else if (
        (t.needs || []).some(function (n) {
          return by[n] && !fin(by[n]);
        })
      )
        out[t.id] = "future";
      else if (t.ask && !t.ask.answer) out[t.id] = "needs";
      /* from a real chat: what the chat says counts. After your answer nothing moves until you have pasted it there */
      else if (t.chat && (replied(t) || t.state === "not started")) out[t.id] = "todo";
      else if (t.chat && (t.state === "working" || t.state === "stuck")) start(t);
      else if (!busy[t.by] && (!t.ask || agreed(t))) start(t);
      else out[t.id] = "todo";
    });
    /* a side task you said yes to starts once its chick has no main task */
    p.tasks.forEach(function (t) {
      if (out[t.id] === "side" && agreed(t) && !busy[t.by]) start(t);
    });
    return out;
  }
  /* what is different from the last look: task id -> the status it had then, or '' if it is a new task */
  function changes(p, st) {
    var out = {};
    st = st || statuses(p);
    if (p.seen)
      p.tasks.forEach(function (t) {
        var was = p.seen.was[t.id] || "";
        if (was !== st[t.id]) out[t.id] = was;
      });
    return out;
  }
  var FIRST = ["stuck", "needs", "done", "doing", "todo", "side", "future"];
  function newsList(p, st, fresh) {
    return p.tasks
      .filter(function (t) {
        return t.id in fresh && fresh[t.id] !== st[t.id];
      })
      .sort(function (a, b) {
        return FIRST.indexOf(st[a.id]) - FIRST.indexOf(st[b.id]);
      });
  }
  /* ---------- Next: the one thing to do now. Worked out from the tasks, never stored ---------- */
  /* rank 1: stopped until you answer. 2: finished, and the next step waits until you check it. 3: the rest. 4: you said later.
   Ties: holds up the most later tasks, then `since` (waiting longest), then the order of the plan.
   Nothing on that list and nobody at work, in a real chat: then the task to start with (kind `start`), the open one that most others wait for */
  function next(p, st) {
    st = st || statuses(p);
    var held = function (id) {
      var got = {},
        more = [id],
        list = [];
      while (more.length) {
        var x = more.shift();
        p.tasks.forEach(function (t) {
          if (!got[t.id] && t.id !== id && !fin(t) && (t.needs || []).indexOf(x) > -1) {
            got[t.id] = 1;
            more.push(t.id);
            list.push(t);
          }
        });
      }
      return list;
    };
    var list = [],
      busy = false;
    p.tasks.forEach(function (t, i) {
      var s = st[t.id],
        k = null;
      if (s === "doing") busy = true;
      if (s === "stuck") k = ["stuck", 1];
      else if (unchecked(t)) k = ["check", 2];
      else if (s === "needs") k = ["ask", t.side ? 3 : 1];
      else if (!t.done && s !== "future" && t.ask && t.ask.answer === "later") k = ["ask", 4];
      else if (s === "done" && !t.viewed && !t.mine) k = ["look", 3];
      if (k) list.push({ task: t, kind: k[0], rank: k[1], later: k[1] === 4, holds: held(t.id), i: i });
    });
    var age = function (x) {
      return typeof x.task.since === "number" ? x.task.since : Infinity;
    };
    list.sort(function (a, b) {
      return a.rank - b.rank || b.holds.length - a.holds.length || (age(a) === age(b) ? 0 : age(a) < age(b) ? -1 : 1) || a.i - b.i;
    });
    /* what you put off waits for as long as some chick has work */
    var rest = list.length && list[0].later && busy;
    if (!list.length && !busy && !p.tasks.some(replied)) {
      var open = p.tasks
        .filter(function (t) {
          return t.chat && st[t.id] === "todo";
        })
        .map(function (t, i) {
          return { task: t, kind: "start", holds: held(t.id), i: i };
        })
        .sort(function (a, b) {
          return b.holds.length - a.holds.length || a.i - b.i;
        });
      if (open.length) return { now: open[0], after: null, more: 0, also: open.length - 1, busy: false, close: closable(p, st) };
    }
    return {
      now: rest ? null : list[0] || null,
      after: (rest ? list[0] : list[1]) || null,
      more: Math.max(0, list.length - (rest ? 1 : 2)),
      busy: busy,
      close: closable(p, st),
    };
  }
  /* threads that are finished, ask nothing and whose result was seen. A thread can hold several tasks: then all of them count */
  function closable(p, st) {
    var by = {},
      out = [];
    p.tasks.forEach(function (t) {
      if (t.thread) {
        var k = t.thread === "#" ? "task " + t.id : t.thread;
        (by[k] = by[k] || []).push(t);
      }
    });
    Object.keys(by).forEach(function (k) {
      if (
        by[k].every(function (t) {
          return st[t.id] === "done" && (t.viewed || t.mine) && !t.closed;
        })
      )
        out.push(by[k][0]);
    });
    return out;
  }
  function who(p, t) {
    var a = p.agents.filter(function (x) {
      return x.id === t.by;
    })[0];
    return a ? a.name : t.by;
  }
  function nextTitle(p, x) {
    var n = who(p, x.task);
    return x.kind === "start"
      ? "Start with"
      : x.kind === "stuck"
        ? "Help " + n
        : x.kind === "ask"
          ? "Answer " + n
          : "Check " + n + "’s work";
  }
  function nextWhy(p, x) {
    var n = who(p, x.task),
      h = x.holds,
      wait = h.length
        ? "“" +
          clip(h[0].title) +
          "”" +
          (h.length > 1 ? " and " + (h.length - 1) + " more " + (h.length === 2 ? "task" : "tasks") : "") +
          " can’t start until "
        : "";
    if (x.kind === "start") {
      var ask = x.task.live ? "Ask your AI to start on it." : "ask your AI to start on it.",
        others = h.length + (h.length === 1 ? " other task waits for it." : " other tasks wait for it.");
      return p.view
        ? "Nothing is in its way" + (h.length ? ", and " + others : ".")
        : ask + " " + (h.length ? others : "Nothing is in its way.");
    }
    if (x.later) return "You said later. " + (wait ? wait + "you answer." : "No chick is working now, so this is a good moment.");
    if (x.kind === "stuck")
      return n + " is stuck. " + (wait ? wait + "you choose what to do." : n + " has stopped until you choose what to do.");
    if (x.kind === "ask")
      return wait
        ? wait + "you answer."
        : x.task.side
          ? "It is a side task, so nothing else is waiting for it."
          : n + " can’t start this until you answer.";
    if (x.kind === "check") return "It is finished. " + (wait ? wait + "you have checked it." : "It only counts once you have checked it.");
    return "It is finished, but you have not seen the result yet.";
  }
  function nextHTML(p, x) {
    /* view: a map to look at. Nothing can be answered, added or closed there */
    var a = x.after,
      c = p.view ? 0 : x.close.length,
      link = function (id, txt) {
        return '<button type="button" class="sk-quiet" data-next="' + esc(id) + '">' + esc(txt) + "</button>";
      },
      t,
      why,
      mine = p.tasks.filter(replied),
      due = mine[0],
      paste = due && !x.now;
    if (x.now) {
      t = nextTitle(p, x.now) + ": " + x.now.task.title;
      why = nextWhy(p, x.now);
    } else if (paste) {
      t = "Paste your answer in your chat";
      why =
        "It is about “" +
        clip(due.title) +
        "”" +
        (mine.length > 1
          ? ", and " + (mine.length - 1) + " more " + (mine.length === 2 ? "answer is" : "answers are") + " waiting too"
          : "") +
        ". " +
        (due.live ? "The map moves on by itself." : "Then update that chat here, so the map moves on.");
    } else {
      var w = p.tasks.filter(function (t) {
          return statuses(p)[t.id] === "doing";
        }),
        all = p.tasks.every(function (t) {
          return t.side || fin(t);
        });
      t = "Nothing needs you right now";
      why = w.length
        ? who(p, w[0]) +
          " is working on “" +
          clip(w[0].title) +
          "”" +
          (w.length > 1 ? ", and " + (w.length - 1) + " more " + (w.length === 2 ? "task is" : "tasks are") + " in progress" : "") +
          ". If something needs you, it shows up here."
        : all
          ? "The whole plan is finished."
          : p.view
            ? "Open a task on the branch to see what it is about."
            : p.chats
              ? p.chats.some(function (c) {
                  return c.live;
                })
                ? "When your AI changes something, it shows up here by itself."
                : "When a chat has moved on, update it here to see what changed."
              : "No chick is working either. Open a task on the branch to see what it waits for.";
    }
    return (
      sticker("chief", 72) +
      '<div class="sk-next-txt">' +
      (x.now || paste ? '<span class="sk-label">Next</span>' : "") +
      "<h2>" +
      esc(t) +
      "</h2><p>" +
      ((x.now ? x.now.task : paste ? due : {}).chat && !(x.now && x.now.kind === "start" && (p.view || x.now.task.live))
        ? "<b>" + (p.view ? "Chat" : "In your chat") + " “" + esc((x.now ? x.now.task : due).chat) + "”:</b> "
        : "") +
      esc(why) +
      "</p></div>" +
      (x.now || paste
        ? '<button type="button" class="sk-btn" data-next="' + esc((x.now ? x.now.task : due).id) + '">Take me there</button>'
        : "") +
      '<div class="sk-after">' +
      (x.now
        ? "<span>" +
          (a
            ? "After that: " +
              esc(
                nextTitle(p, a).replace(/^./, function (l) {
                  return l.toLowerCase();
                }),
              ) +
              (a.later ? ", which you put off" : "") +
              "." +
              (x.more ? " Then " + x.more + " more." : "")
            : due
              ? "After that: paste your " +
                (mine.length > 1 ? mine.length + " answers in your chats." : "answer about “" + esc(clip(due.title)) + "” in your chat.")
              : x.now.kind === "start"
                ? x.also
                  ? x.also + (x.also === 1 ? " other task can start too." : " other tasks can start too.")
                  : "No question is waiting for you."
                : "After that, nothing else needs you.") +
          "</span>"
        : a
          ? link(a.task.id, "For later: " + clip(a.task.title)) + (x.more ? "<span>and " + x.more + " more</span>" : "")
          : "") +
      (c ? link("close", c + (c === 1 ? " thread is" : " threads are") + " safe to close") : "") +
      "</div>"
    );
  }
  function filesHTML(p) {
    return (
      "<header>" +
      sheetIcon(64) +
      '<div><h2>What you gave</h2><span class="sk-label">' +
      p.context.length +
      ' things</span></div></header><ul class="sk-news">' +
      p.context
        .map(function (f) {
          return (
            '<li><button type="button" data-file="' +
            esc(f.id) +
            '">' +
            sheetIcon(36) +
            '<span><span class="t">' +
            esc(f.name) +
            '</span><span class="was">' +
            esc(f.kind || "File") +
            "</span></span></button></li>"
          );
        })
        .join("") +
      '</ul><footer><button type="button" class="sk-btn alt" data-act="close">Close</button></footer>'
    );
  }
  function fileHTML(p, f, hint) {
    var used = p.tasks.filter(function (t) {
        return (f.used || []).indexOf(t.id) > -1;
      }),
      go = linkHTML(f.url, "Open it");
    return (
      "<header>" +
      sheetIcon(64) +
      '<div><h2 class="' +
      long(f.name, 40) +
      '">' +
      esc(f.name) +
      '</h2><span class="sk-label">' +
      esc(f.kind || "File") +
      ", from you</span></div></header>" +
      (f.say ? "<p>" + esc(f.say) + "</p>" : "") +
      (used.length
        ? "<dl><dt>Used in</dt><dd>" +
          used
            .slice(0, 5)
            .map(function (t) {
              return esc(clip(t.title));
            })
            .join(", ") +
          (used.length > 5 ? " and " + (used.length - 5) + " more" : "") +
          "</dd></dl>"
        : '<p class="sk-hint">No task uses this yet.</p>') +
      '<p class="sk-hint" role="status">' +
      (hint ? esc(p.name) + " is made up, so there is nothing to open here. In a real project this opens in a new tab." : "") +
      "</p><footer>" +
      go +
      '<button type="button" class="sk-btn' +
      (go ? " alt" : "") +
      '" data-act="close">Close</button></footer>'
    );
  }
  function closeHTML(p, list) {
    return (
      "<header>" +
      sticker("chief", 72) +
      '<div><h2>Safe to close</h2><span class="sk-label">' +
      list.length +
      (list.length === 1 ? " thread" : " threads") +
      "</span></div></header><p>Finished, nothing asked, and you have seen the result. I never close a thread myself.</p>" +
      (p.sample
        ? '<p class="sk-hint">These are sample threads. There is nothing real to close, so “I closed it” only takes them off this list.</p>'
        : "") +
      '<ul class="sk-news sk-closing">' +
      list
        .map(function (t) {
          return (
            '<li><button type="button" data-news="' +
            esc(t.id) +
            '">' +
            sticker(t.by, 40) +
            '<span><span class="t">' +
            esc(t.chat || t.title) +
            '</span><span class="was">' +
            esc(t.chat ? "All its tasks are done" : who(p, t)) +
            '</span></span></button><button type="button" class="sk-quiet" data-closed="' +
            esc(t.id) +
            '" aria-label="I closed it: ' +
            esc(t.chat || t.title) +
            '">I closed it</button></li>'
          );
        })
        .join("") +
      '</ul><footer><button type="button" class="sk-btn alt" data-act="close">Close this list</button></footer>'
    );
  }
  /* starting over always answers, also when there was nothing to delete: a click that changes nothing looks broken */
  function resetHTML(step) {
    var ok = '<button type="button" class="sk-btn" data-reset="no">OK</button>',
      x = {
        ask: [
          "Are you sure?",
          "This deletes your answers, your ideas and the tasks you added. The sample goes back to how it was at the start. You cannot undo this.",
          '<button type="button" class="sk-btn" data-reset="yes">Yes, start over</button><button type="button" class="sk-btn alt" data-reset="no">No, keep it</button>',
        ],
        done: ["Done", "The sample is back at the start. Chief shows what to do first at the top.", ok],
        none: ["Nothing to delete", "You have not answered or added anything yet, so the sample is already at the start.", ok],
      }[step];
    return (
      "<header>" +
      sticker("chief", 72) +
      '<div><h2>Start over</h2><span class="sk-label">' +
      x[0] +
      '</span></div></header><p class="sk-read" tabindex="-1">' +
      x[1] +
      "</p><footer>" +
      x[2] +
      "</footer>"
    );
  }
  function before(s) {
    return s === "future" ? "Waiting" : s ? WORDS[s] : "Not added yet";
  }
  function newsHTML(p, st, fresh) {
    return (
      "<header>" +
      sticker("chief", 72) +
      '<div><h2>While you were away</h2><span class="sk-label">Since ' +
      esc(p.seen.when) +
      '</span></div></header><ul class="sk-news">' +
      newsList(p, st, fresh)
        .map(function (t) {
          return (
            '<li><button type="button" data-news="' +
            esc(t.id) +
            '">' +
            sticker(t.by, 40) +
            '<span><span class="t">' +
            esc(t.title) +
            "</span><b>Now: " +
            WORDS[st[t.id]] +
            '</b><span class="was">Before: ' +
            before(fresh[t.id]) +
            "</span></span></button></li>"
          );
        })
        .join("") +
      '</ul><footer><button type="button" class="sk-btn" data-act="seen">Mark all as seen</button><button type="button" class="sk-btn alt" data-act="close">Close</button></footer>'
    );
  }
  function line(t, s) {
    if (replied(t)) return "I can go on once you have pasted your answer in the chat.";
    if (s === "stuck") return t.stuck.why;
    if (s === "doing" && t.stuck) return t.stuck.answer === "fix" ? t.stuck.then : "I am trying the same thing once more.";
    if (t.ask && !t.done && s !== "future") {
      if (!agreed(t)) return t.ask.q;
      if (t.ask.answer === "own")
        return (s === "doing" ? "I am doing this your way: “" : "When I start this, I do it your way: “") + clip(t.ask.idea) + "”.";
      if (t.side || s === "todo") return s === "side" ? "You said yes. I start this when my main task is done." : t.ask.then;
    }
    return s === "done" && !t.old ? "Hatched. On to the next egg." : s === "doing" && t.go ? t.go : t.say;
  }
  /* what this chick wants you to look at: a stuck task first, then a question */
  function asking(p, id, st) {
    var f = function (s) {
      return p.tasks.filter(function (t) {
        return t.by === id && st[t.id] === s;
      })[0];
    };
    return f("stuck") || f("needs");
  }
  function comment(p, a, st) {
    var core = p.tasks.filter(function (t) {
        return !t.side;
      }),
      mine = p.tasks.filter(function (t) {
        return t.by === a.id;
      });
    var find = function (s) {
      return mine.filter(function (t) {
        return st[t.id] === s;
      })[0];
    };
    var d = find("doing"),
      q = asking(p, a.id, st);
    if (q) return line(q, st[q.id]);
    if (a.id === "chief" && !d) {
      var n = core.filter(fin).length,
        w = p.tasks.filter(function (t) {
          return st[t.id] === "doing";
        }),
        y = p.tasks.filter(function (t) {
          return st[t.id] === "needs";
        }).length,
        x = p.tasks.filter(function (t) {
          return st[t.id] === "stuck";
        }).length;
      return n === core.length
        ? "Every egg has hatched. We launched."
        : n +
            " of " +
            core.length +
            " tasks have hatched. " +
            (w.length === 1 ? "One is" : (w.length || "None") + " are") +
            " being worked on." +
            (x ? " " + (x === 1 ? "One is" : x + " are") + " stuck." : "") +
            (y ? " " + (y === 1 ? "One needs" : y + " need") + " you." : "");
    }
    if (d) return line(d, "doing");
    var r = find("todo");
    if (r && r.chat) return replied(r) ? line(r, "todo") : "Not started yet: “" + clip(r.title) + "”.";
    if (!mine.length && p.chats) return "No tasks for me yet.";
    var f = find("future");
    if (f) {
      var need = p.tasks.filter(function (t) {
        return (f.needs || []).indexOf(t.id) > -1 && !fin(t);
      })[0];
      return "Waiting for “" + clip(need.title) + "”.";
    }
    var s = find("side");
    return s ? "Main work done. I can pick up “" + clip(s.title) + "”." : "All my tasks are done.";
  }

  var TICK =
    '<circle cx="14" cy="14" r="12" fill="#000" stroke="#fff" stroke-width="3"/><path d="M8.5 14.5L12.5 18.5L20 10" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>';
  /* only real web addresses become links. '#' stands for a link in the sample, which has nothing to open */
  function linkHTML(url, txt, alt) {
    var c = 'class="sk-btn' + (alt ? " alt" : "") + '"';
    return url === "#"
      ? '<button type="button" ' + c + ' data-sample="1">' + txt + "</button>"
      : /^https?:\/\//i.test(url || "")
        ? "<a " + c + ' href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + txt + "</a>"
        : "";
  }
  /* one line about how far a finished task can be trusted */
  function trust(p, t) {
    var a = p.agents.filter(function (x) {
        return x.id === t.by;
      })[0],
      f = t.proof,
      c = f && f.checks ? f.checks.length : 0,
      n = f && f.not ? f.not.length : 0;
    if (t.mine) return "You marked this as done yourself.";
    if (!c) return "Nothing was checked. You only have " + a.name + "’s word for it.";
    return c + (c === 1 ? " check" : " checks") + " passed" + (n ? ", " + n + (n === 1 ? " thing" : " things") + " not checked" : "") + ".";
  }
  /* the pages behind a question: your own idea, the chick repeating it, a simple explanation, and a thread for more */
  var ASKING = {
    sure: "Are you sure?",
    other: "Another way",
    check: "Your idea",
    explain: "Explain",
    more: "Ask more",
    remove: "Are you sure?",
    send: "Your answer",
  };
  function toPage(page, txt, alt) {
    return '<button type="button" class="sk-btn' + (alt ? " alt" : "") + '" data-page="' + page + '">' + txt + "</button>";
  }
  function questionText(p, t) {
    var a = p.agents.filter(function (x) {
        return x.id === t.by;
      })[0],
      e = t.ask.explain;
    return (
      "Project: " +
      p.name +
      "\nTask: " +
      t.title +
      "\n" +
      a.name +
      " asks: " +
      t.ask.q +
      (e ? "\n" + a.name + " recommends: " + e.pick : "") +
      "\n\nI do not understand this well enough to decide. Explain it in simple words, tell me what my options are, and say which one you would pick and why. Do not change anything yet."
    );
  }
  /* your own map: the answer to paste in the chat it belongs to. Nothing is sent from here */
  function replyText(t) {
    var x = t.stuck && t.stuck.answer,
      a = x ? (x === "fix" ? t.stuck.fix : AGAIN) : t.ask.answer === "own" ? t.ask.idea : t.ask.yes;
    return (
      "About “" +
      t.title +
      "”.\n" +
      (x ? "You are stuck: " + t.stuck.why : "You asked: " + t.ask.q) +
      "\n\nMy answer: " +
      a +
      "\n\n" +
      (!x && t.ask.sure ? "Before you do anything that cannot be undone, tell me exactly what will happen." : "Please go on with this.")
    );
  }
  function countText(n) {
    return n + " of " + MAX + " characters" + (n >= MAX ? ". That is the limit." : "");
  }
  function askHTML(p, t, page, hint, draft) {
    var e = t.ask.explain || {},
      later = t.ask.answer ? "" : '<button type="button" class="sk-quiet" data-act="later">Later</button>',
      yes = '<button type="button" class="sk-btn" data-act="yes">' + esc(t.ask.yes) + "</button>",
      back = toPage("back", "Back", 1),
      body,
      foot;
    if (page === "sure") {
      var u = t.ask.sure;
      body =
        '<p class="sk-read" tabindex="-1">' +
        esc(u.text) +
        "</p>" +
        (u.list && u.list.length
          ? '<div class="sk-thread"><div class="sk-full" tabindex="0" role="region" aria-label="What will be deleted">' +
            u.list.map(esc).join("\n") +
            "</div></div>"
          : "") +
        (p.sample ? '<p class="sk-hint">This is a sample, so nothing is really deleted.</p>' : "");
      foot = '<button type="button" class="sk-btn" data-act="yes">' + esc(u.yes) + "</button>" + toPage("back", "No, go back", 1);
    } else if (page === "other") {
      body =
        '<label class="sk-label sk-idea">What would you like instead?<textarea rows="3" maxlength="' +
        MAX +
        '" placeholder="' +
        (t.ask.eg ? "For example: " + esc(t.ask.eg) : "Type your idea") +
        '"' +
        (hint ? ' aria-invalid="true"' : "") +
        ">" +
        esc(draft) +
        '</textarea></label><p class="sk-count">' +
        countText(draft.length) +
        '</p><p class="sk-hint" role="status">' +
        (hint ? "Type your idea first." : "") +
        "</p>";
      foot = toPage("check", "Next") + back;
    } else if (page === "check") {
      body =
        '<p class="sk-said" tabindex="-1">You want: “<bdi>' +
        esc(draft) +
        "</bdi>”. Shall I do it that way?</p>" +
        (t.ask.sure ? '<p class="sk-warn">' + esc(t.ask.sure.own || t.ask.sure.text) + "</p>" : "") +
        (p.sample ? '<p class="sk-hint">This is a sample, so I am only repeating your words. No AI has read them.</p>' : "");
      foot = '<button type="button" class="sk-btn" data-act="own">Yes, do it</button>' + toPage("other", "Edit", 1) + back;
    } else if (page === "explain") {
      body =
        '<dl class="sk-read" tabindex="-1">' +
        [
          ["What it is", e.what],
          ["Why it matters", e.why],
          ["What I recommend", e.pick],
        ]
          .map(function (x) {
            return x[1] ? "<dt>" + x[0] + "</dt><dd>" + esc(x[1]) + "</dd>" : "";
          })
          .join("") +
        "</dl>";
      foot = p.view ? back : yes + toPage("other", "Another way", 1) + toPage("more", "Ask more", 1) + later + back;
    } else {
      body =
        '<p class="sk-read" tabindex="-1">' +
        (p.sample
          ? "In the real app, this opens a new chat with the details filled in. This is only a sample of it."
          : t.chat
            ? "Copy this question and paste it in your chat “" + esc(t.chat) + "”."
            : "Copy this question and paste it into the AI you use.") +
        '</p><div class="sk-thread">' +
        (p.sample ? "<b>Sample, not a real thread</b>" : "") +
        '<div class="sk-full" tabindex="0" role="region" aria-label="Your question">' +
        esc(questionText(p, t)) +
        '</div></div><p class="sk-hint" role="status"></p>';
      foot = '<button type="button" class="sk-btn" data-copy="1">Copy question</button>' + back;
    }
    return (
      "<header>" +
      sticker(t.by, 72) +
      '<div><h2 class="' +
      long(t.title, 40) +
      '">' +
      esc(t.title) +
      '</h2><span class="sk-label">' +
      ASKING[page] +
      "</span></div></header>" +
      body +
      "<footer>" +
      foot +
      "</footer>"
    );
  }
  /* the two pages behind a bubble: the proof, and the chick's full message */
  function pageHTML(p, t, page, hint, draft) {
    if (page === "remove")
      return (
        "<header>" +
        sticker(t.by, 72) +
        '<div><h2 class="' +
        long(t.title, 40) +
        '">' +
        esc(t.title) +
        '</h2><span class="sk-label">' +
        ASKING[page] +
        '</span></div></header><p class="sk-read" tabindex="-1">This takes the task off the map. You cannot undo this.</p><footer><button type="button" class="sk-btn" data-act="remove">Yes, remove it</button>' +
        toPage("back", "No, keep it", 1) +
        "</footer>"
      );
    if (page === "send")
      return (
        "<header>" +
        sticker(t.by, 72) +
        '<div><h2 class="' +
        long(t.title, 40) +
        '">' +
        esc(t.title) +
        '</h2><span class="sk-label">' +
        ASKING[page] +
        '</span></div></header><p class="sk-read" tabindex="-1">Paste this in your chat “' +
        esc(t.chat) +
        '”. I can’t send it for you.</p><div class="sk-thread is-reply"><div class="sk-full" tabindex="0" role="region" aria-label="Your answer">' +
        esc(replyText(t)) +
        '</div></div><p class="sk-hint" role="status"></p><footer><button type="button" class="sk-btn" data-copy="1">Copy my answer</button>' +
        toPage("back", "Back", 1) +
        "</footer>"
      );
    if (ASKING[page]) return askHTML(p, t, page, hint, draft);
    var name = function (id) {
        var a = p.agents.filter(function (x) {
          return x.id === id;
        })[0];
        return a ? a.name : id;
      },
      f = t.proof || {},
      li = function (ok, txt, by) {
        return (
          '<li><svg viewBox="0 0 28 28" width="22" height="22" aria-hidden="true">' +
          (ok ? TICK : '<circle cx="14" cy="14" r="11" fill="none" stroke="#545454" stroke-width="3" stroke-dasharray="5 4"/>') +
          "</svg><span>" +
          esc(txt) +
          (by ? '<span class="by">' + esc(by) + "</span>" : "") +
          "</span></li>"
        );
      };
    return (
      "<header>" +
      sticker(t.by, 72) +
      '<div><h2 class="' +
      long(t.title, 40) +
      '">' +
      esc(t.title) +
      '</h2><span class="sk-label">' +
      (page === "proof" ? "Proof" : t.chat ? "More detail" : "Full message") +
      "</span></div></header>" +
      (page === "proof"
        ? '<h3 class="sk-label">Checked</h3><ul class="sk-checks">' +
          f.checks
            .map(function (c) {
              return li(1, c.what, "by " + name(c.by) + (c.by === t.by ? ", who did the work" : ""));
            })
            .join("") +
          "</ul>" +
          (f.not && f.not.length
            ? '<h3 class="sk-label">Not checked</h3><ul class="sk-checks">' +
              f.not
                .map(function (n) {
                  return li(0, n);
                })
                .join("") +
              "</ul>"
            : "")
        : '<div class="sk-full" tabindex="0" role="region" aria-label="' +
          (t.chat ? "More detail" : "Full message") +
          '">' +
          esc(t.full) +
          "</div>") +
      '<p class="sk-hint" role="status">' +
      (hint ? esc(p.name) + " is made up, so there is nothing to open here. In a real project this opens in a new tab." : "") +
      "</p>" +
      "<footer>" +
      (page === "proof" ? linkHTML(f.result, "See result") : "") +
      linkHTML(t.thread, "Open thread", page === "proof") +
      '<button type="button" class="sk-btn alt" data-page="back">Back</button></footer>'
    );
  }
  function taskHTML(t, s, extra, fresh) {
    var tick =
      s === "done"
        ? '<svg class="sk-tick" viewBox="0 0 28 28" aria-hidden="true">' + TICK + "</svg>"
        : s === "needs" || s === "stuck"
          ? '<svg class="sk-ask" viewBox="0 0 44 46" aria-hidden="true"><path d="M22 3C33 3 41 10 41 20C41 30 33 37 22 37L11 44L13 35C7 32 3 27 3 20C3 10 11 3 22 3Z" fill="#000" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><path d="' +
            (s === "stuck" ? "M22 10V22" : "M16 16C16 8 28 8 28 15C28 20 22 19 22 24") +
            '" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="22" cy="30" r="2.6" fill="#fff"/></svg>'
          : "";
    return (
      '<button type="button" class="sk-task ' +
      s +
      (t.side ? " side" : "") +
      long(t.title, 22) +
      '" data-task="' +
      esc(t.id) +
      '" ' +
      (extra || "") +
      ">" +
      sticker(t.by, 44) +
      '<span class="txt"><span class="t">' +
      esc(t.title) +
      '</span><span class="s">' +
      (t.side && s === "done" ? "Side task, done" : WORDS[s]) +
      "</span></span>" +
      tick +
      (fresh
        ? '<span class="sk-new" title="' +
          (fresh === "new" ? "New" : "Changed") +
          ' since your last visit"><span class="sk-sr">' +
          (fresh === "new" ? "New" : "Changed") +
          "</span></span>"
        : "") +
      "</button>"
    );
  }
  function railHTML(p, sel, st, news) {
    return p.agents
      .map(function (a) {
        var q = asking(p, a.id, st);
        return (
          '<button type="button" class="sk-agent" data-agent="' +
          a.id +
          '" aria-pressed="' +
          (sel === a.id) +
          '">' +
          sticker(a.id, 68) +
          '<span class="sk-body"><span class="sk-name">' +
          esc(a.name) +
          "</span> " +
          (q
            ? '<span class="sk-tag ' + st[q.id] + '">' + WORDS[st[q.id]] + "</span>"
            : news && a.id === "chief"
              ? '<span class="sk-tag">' + news + (news === 1 ? " change" : " changes") + "</span>"
              : '<span class="sk-job">' + esc(a.job) + "</span>") +
          '<span class="sk-say">' +
          esc(comment(p, a, st)) +
          "</span></span></button>"
        );
      })
      .join("");
  }
  function bubbleHTML(p, t, st, was, page, hint, draft) {
    if (page) return pageHTML(p, t, page, hint, draft || "");
    var a = p.agents.filter(function (x) {
      return x.id === t.by;
    })[0];
    var names = function (l) {
      return (
        l
          .slice(0, 5)
          .map(function (x) {
            return esc(clip(x.title));
          })
          .join(", ") + (l.length > 5 ? " and " + (l.length - 5) + " more" : "")
      );
    };
    var need = p.tasks.filter(function (x) {
      return (t.needs || []).indexOf(x.id) > -1 && !fin(x);
    });
    var opens = p.tasks.filter(function (x) {
      return (x.needs || []).indexOf(t.id) > -1;
    });
    var s = st[t.id],
      chk = unchecked(t),
      sure = t.done && !t.mine && t.proof && (t.proof.checks || []).length,
      way = (s === "doing" || replied(t)) && t.stuck ? t.stuck.answer : "",
      ans = t.ask && !t.done && s !== "future" ? t.ask.answer || "none" : "",
      btn = function (act, txt, alt) {
        return '<button type="button" class="sk-btn' + (alt ? " alt" : "") + '" data-act="' + act + '">' + esc(txt) + "</button>";
      };
    return (
      "<header>" +
      sticker(a.id, 72) +
      '<div><h2 class="' +
      long(t.title, 40) +
      '">' +
      esc(t.title) +
      '</h2><span class="sk-label">' +
      esc(a.name) +
      ", " +
      WORDS[st[t.id]].toLowerCase() +
      "</span></div></header>" +
      "<p>" +
      esc(line(t, st[t.id])) +
      "</p>" +
      (t.full && !t.mine
        ? '<button type="button" class="sk-more" data-page="full">' + (t.chat ? "Read more" : "Read full message") + "</button>"
        : "") +
      "<dl>" +
      (t.chat ? "<dt>Chat</dt><dd>" + esc(t.chat) + ". An AI wrote this, so it can be wrong.</dd>" : "") +
      (was === undefined ? "" : "<dt>While you were away</dt><dd>Before: " + before(was) + "<br>Now: " + WORDS[s] + "</dd>") +
      (t.done ? "<dt>Proof</dt><dd>" + esc(trust(p, t)) + "</dd>" : "") +
      (s === "stuck" && t.stuck.tried ? "<dt>Already tried</dt><dd>" + esc(t.stuck.tried) + "</dd>" : "") +
      (way
        ? "<dt>Your answer</dt><dd>" + esc(way === "fix" ? t.stuck.fix : AGAIN) + "</dd>"
        : ans === "yes"
          ? "<dt>Your answer</dt><dd>" + esc(t.ask.yes) + "</dd>"
          : ans === "own"
            ? "<dt>Your answer</dt><dd>“<bdi>" + esc(t.ask.idea) + "</bdi>”</dd>"
            : ans === "later"
              ? "<dt>Your answer</dt><dd>Later. I will not ask again, but you can say yes here.</dd>"
              : "") +
      (need.length ? "<dt>Needs first</dt><dd>" + names(need) + "</dd>" : "") +
      (opens.length ? "<dt>Leads to</dt><dd>" + names(opens) + "</dd>" : "") +
      "</dl>" +
      "<footer>" +
      (p.view
        ? (ans && t.ask.explain ? toPage("explain", "Explain") : "") + (sure ? toPage("proof", "See proof") : "")
        : s === "stuck"
          ? btn("fix", t.stuck.fix) + btn("again", AGAIN, 1)
          : ans === "none" || ans === "later"
            ? btn("yes", t.ask.yes) +
              toPage("other", "Another way", 1) +
              (t.ask.explain ? toPage("explain", "Explain", 1) : toPage("more", "Ask more", 1)) +
              (ans === "none" ? '<button type="button" class="sk-quiet" data-act="later">Later</button>' : "")
            : s === "future"
              ? ""
              : (chk ? btn("ok", "Looks good") : "") +
                (sure ? '<button type="button" class="sk-btn' + (chk ? " alt" : "") + '" data-page="proof">See proof</button>' : "") +
                btn("toggle", t.done ? "Reopen task" : "Mark as done", sure || chk || replied(t)) +
                (replied(t) ? toPage("send", "Copy my answer") : "") +
                (way || replied(t) || ans === "yes" || ans === "own" ? btn("undo", "Change answer", 1) : "")) +
      (t.added ? toPage("remove", "Remove task", 1) : "") +
      btn("close", "Close", 1) +
      "</footer>"
    );
  }

  /* ---------- Drawing the tree ---------- */
  var FOOT = "M-5 0H7M-1 0L6 -6M-1 0L6 6",
    LEAF = "M0 0C5 -13 20 -15 29 -5C22 8 8 10 0 0ZM3 -1L19 -4";
  function bez(a, b, c, d, t) {
    var u = 1 - t,
      f = function (k) {
        return u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k];
      },
      g = function (k) {
        return 3 * u * u * (b[k] - a[k]) + 6 * u * t * (c[k] - b[k]) + 3 * t * t * (d[k] - c[k]);
      };
    return { x: f(0), y: f(1), a: (Math.atan2(g(1), g(0)) * 180) / Math.PI };
  }
  function thick(x, end) {
    return x > end - 300
      ? Math.max(3, (17 * (end - x)) / 300 + 3 + Math.sin(x * 0.05) * 1.2)
      : 20 + Math.sin(x * 0.043) * 2.6 + Math.sin(x * 0.117 + 1) * 1.6 + Math.max(0, (500 - x) * 0.006);
  }
  function limb(probe, total, end) {
    var up = [],
      dn = [],
      bark = "";
    for (var s = 0, i = 0; s <= total; s += 11, i++) {
      var q = probe.getPointAtLength(s),
        h = thick(q.x, end);
      up.push(q.x.toFixed(1) + " " + (q.y - h).toFixed(1));
      dn.unshift(q.x.toFixed(1) + " " + (q.y + h).toFixed(1));
      if (i % 4 === 0 && h > 9) {
        var o = [-0.45, 0.4, -0.05, 0.55, -0.3][(i / 4) % 5] * h,
          w = [26, 16, 34, 20, 12][(i / 4) % 5],
          e = probe.getPointAtLength(Math.min(total, s + w));
        bark +=
          "M" +
          q.x.toFixed(1) +
          " " +
          (q.y + o).toFixed(1) +
          "Q" +
          ((q.x + e.x) / 2).toFixed(1) +
          " " +
          ((q.y + e.y) / 2 + o - 3).toFixed(1) +
          " " +
          e.x.toFixed(1) +
          " " +
          (e.y + o).toFixed(1);
      }
      if (i % 29 === 17 && h > 12)
        bark += "M" + (q.x - 9) + " " + q.y + "a9 5.5 0 1 0 18 0a9 5.5 0 1 0 -18 0M" + (q.x - 3) + " " + q.y + "h5";
    }
    return { shape: "M" + up.join("L") + "L" + dn.join("L") + "Z", bark: bark };
  }
  function track(d) {
    var q = document.createElementNS("http://www.w3.org/2000/svg", "path");
    q.setAttribute("d", d);
    return q;
  }
  /* like limb(), but for a path that also goes up, down or back: the roots. `half` gives half the thickness at a point */
  function bough(q, from, to, half) {
    var up = [],
      dn = [],
      bark = "",
      at = function (s, o) {
        var a = q.getPointAtLength(Math.max(0, s - 1)),
          b = q.getPointAtLength(s + 1),
          c = q.getPointAtLength(s),
          l = Math.hypot(b.x - a.x, b.y - a.y) || 1;
        return (c.x - ((b.y - a.y) / l) * o).toFixed(1) + " " + (c.y + ((b.x - a.x) / l) * o).toFixed(1);
      };
    for (var s = from, i = 0; ; s += 8, i++) {
      if (s > to) s = to;
      var h = half(s);
      up.push(at(s, -h));
      dn.unshift(at(s, h));
      if (i % 6 === 2 && h > 7 && s + 30 < to) {
        var o = [-0.45, 0.4, -0.05, 0.5][((i / 6) | 0) % 4] * h;
        bark += "M" + at(s, o) + "Q" + at(s + 14, o - 3) + " " + at(s + 28, o);
      }
      if (s === to) break;
    }
    return { shape: "M" + up.join("L") + "L" + dn.join("L") + "Z", bark: bark };
  }
  /* a sheet of paper, for everything the person gave */
  var SHEET =
    '<path d="M7 4H29L41 16V44H7Z" fill="#fff" stroke="#000" stroke-width="4" stroke-linejoin="round"/><path d="M29 4V16H41" fill="none" stroke="#000" stroke-width="3.5" stroke-linejoin="round"/><path d="M14 24H33M14 31H30M14 38H25" fill="none" stroke="#000" stroke-width="3.5" stroke-linecap="round"/>';
  function sheetIcon(size) {
    return '<svg class="sk-sheet" viewBox="0 0 48 48" width="' + size + '" height="' + size + '" aria-hidden="true">' + SHEET + "</svg>";
  }
  var EGG = "M0 -19C9 -19 14 -6 14 3C14 12 8 17 0 17C-8 17 -14 12 -14 3C-14 -6 -9 -19 0 -19Z",
    CRACK = "M-12 -4L-6 1L-1 -5L4 2L8 -3L13 0";
  /* a nest has room for five eggs. With more tasks they stand for a share of the work, and every kind of egg that is there stays visible:
   so a nest only looks finished when it is */
  var EGGS = 5;
  function eggs(list, st) {
    if (list.length <= EGGS) return list;
    var kinds = [["done"], ["doing", "stuck"], ["needs", "todo"], ["future"]]
      .map(function (k) {
        return list.filter(function (t) {
          return k.indexOf(st[t.id]) > -1;
        });
      })
      .filter(function (k) {
        return k.length;
      });
    var show = kinds.map(function () {
      return 1;
    });
    for (var left = EGGS - kinds.length; left > 0; left--) {
      var best = 0;
      kinds.forEach(function (k, i) {
        if (k.length / show[i] > kinds[best].length / show[best]) best = i;
      });
      show[best]++;
    }
    return kinds.reduce(function (out, k, i) {
      return out.concat(k.slice(0, show[i]));
    }, []);
  }
  /* the name of a nest. Short names sit in the bowl. In roomy projects the bowl holds the count, and the name hangs under it on a sign */
  function nestName(q, list, roomy) {
    var d = list.filter(fin).length,
      n = list.length,
      count = n ? d + " of " + n : "";
    return roomy
      ? "<b>" + count + '</b><span class="sk-sign">' + esc(q.name) + '</span><span class="sk-sr">' + (n ? "hatched" : "") + "</span>"
      : '<b class="' +
          long(q.name, 10) +
          '">' +
          esc(q.name) +
          "</b>" +
          (n > EGGS ? '<span class="sk-count-tag">' + count + " done</span>" : '<span class="sk-sr">' + count + " hatched</span>");
  }
  /* how many chicks a nest shows */
  function chicks(list, st) {
    return eggs(list, st).filter(function (t) {
      return st[t.id] === "done";
    }).length;
  }
  /* An egg that hatches: it shakes, cracks, and breaks along the crack. Everything here is invisible unless the animation runs (bundle.css) */
  function hatching(chick, cracked) {
    var id = ++gid,
      half = function (cls, poly) {
        return (
          '<clipPath id="skh' +
          cls +
          id +
          '"><path d="' +
          poly +
          '"/></clipPath><g class="sk-shell-' +
          cls +
          '"><path clip-path="url(#skh' +
          cls +
          id +
          ')" d="' +
          EGG +
          '" fill="#fff" stroke="#000" stroke-width="3"/></g>'
        );
      },
      c = CRACK.slice(7);
    return (
      '<g class="sk-hatch' +
      (cracked ? " is-cracked" : "") +
      '"><g class="sk-born">' +
      chick +
      '</g><g class="sk-shell">' +
      half("low", "M-30 -4L-12 -4" + c + "L30 0V30H-30Z") +
      half("cap", "M-30 -4L-12 -4" + c + "L30 0V-30H-30Z") +
      '<path class="sk-crack" d="' +
      CRACK +
      '" fill="none" stroke="#000" stroke-width="3"/></g></g>'
    );
  }
  /* `born`: how many chicks this nest showed a moment ago, or a list of tasks that were not done then. Those that are new hatch */
  function nest(list, st, on, born) {
    var few = list.length <= EGGS,
      seen = 0;
    list = eggs(list, st);
    var n = list.length,
      gap = Math.min(35, 128 / Math.max(1, n)),
      e = "";
    list.forEach(function (t, i) {
      var s = st[t.id],
        x = 90 + (i - (n - 1) / 2) * gap,
        y = 42 + Math.abs(i - (n - 1) / 2) * 4,
        g;
      if (s === "done")
        g =
          '<path d="M-3 -20L-6 -29L0 -25L5 -30L4 -20" fill="#fff" stroke="#000" stroke-width="3"/><circle cy="-8" r="14" fill="#fff" stroke="#000" stroke-width="3"/><circle cx="-5" cy="-10" r="2.200"/><circle cx="5" cy="-10" r="2.200"/><path d="M-4 -5Q0 -8 4 -5L0 0Z"/><path d="M-15 0L-9 5L-4 0L1 5L6 0L11 5L15 0C15 12 9 18 0 18C-9 18 -15 12 -15 0Z" fill="#fff" stroke="#000" stroke-width="3"/>';
      else
        g =
          '<path d="' +
          EGG +
          '" fill="' +
          (s === "future" ? "#000" : "#fff") +
          '" stroke="' +
          (s === "future" ? "var(--smoke)" : "#000") +
          '" stroke-width="3"' +
          (s === "future" ? ' stroke-dasharray="6 5"' : "") +
          "/>" +
          (s === "doing" || s === "stuck" || t.done ? '<path d="' + CRACK + '" fill="none" stroke="#000" stroke-width="3"/>' : "");
      /* with more than five tasks an egg stands for a share of the work, so there the last chick is the new one */
      var fresh = born && s === "done" && (few ? born.ids[t.id] : ++seen > born.chicks);
      var halo = function (d) {
          return '<g stroke="#fff" stroke-width="8" fill="#fff">' + d + "</g>";
        },
        egg = '<path d="' + EGG + '"/>',
        head = '<circle cy="-8" r="14"/>';
      e +=
        '<g transform="translate(' +
        x +
        " " +
        y +
        ") rotate(" +
        (i - (n - 1) / 2) * 5 +
        ')">' +
        (fresh
          ? halo(egg) + hatching(halo(head) + g, born.ids[t.id] === "doing" || born.ids[t.id] === "stuck")
          : (s === "future" ? "" : halo(egg + (s === "done" ? head : ""))) + g) +
        "</g>";
    });
    var ink = on ? "#000" : "#fff",
      fill = on ? "#fff" : "#000",
      bowl = "M6 61Q90 79 174 61Q177 96 156 113Q146 121 124 121H56Q34 121 24 113Q3 96 6 61Z",
      tw =
        "M-3 66L26 58M4 76L-6 84M10 58L2 50M183 66L154 58M176 76L186 84M170 58L178 50M14 98L3 107M166 98L177 107M40 119L30 127M140 119L150 127M66 121L60 128M112 121L120 128";
    return (
      '<svg viewBox="-8 0 196 132" width="196" height="132" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">' +
      e +
      '<g fill="none"><path d="' +
      tw +
      '" stroke="#000" stroke-width="11"/><path d="' +
      bowl +
      '" stroke="#000" stroke-width="12"/><path d="' +
      tw +
      '" stroke="#fff" stroke-width="4"/></g><path d="' +
      bowl +
      '" fill="' +
      fill +
      '" stroke="#fff" stroke-width="4"/>' +
      '<path d="M12 68Q90 86 168 68M14 75Q24 84 22 96M166 75Q156 84 158 96M20 88L30 104M160 88L150 104M34 112L48 116M146 112L132 116" fill="none" stroke="' +
      ink +
      '" stroke-width="2.600"/></svg>'
    );
  }

  /* The tree starts with roots. One goes to each thing the person gave, with a few thin ones between them. Without any, they just end */
  function rootsAt(x, y, ends) {
    var out = [],
      n = ends.length,
      grow = function (d, a, b, k) {
        var q = track(d),
          l = q.getTotalLength();
        out.push(
          bough(q, 0, l, function (s) {
            var t = s / l;
            return Math.max(b, a + (b - a) * Math.pow(t, 0.62) + Math.sin(s * 0.13 + k * 2) * 1.3 * (1 - t));
          }),
        );
        return [q, l];
      };
    /* one root: it leaves the trunk, bends twice on its way and drops a small side root */
    var one = function (e, i, m, a, b) {
      var o = (i - (m - 1) / 2) * Math.min(8, 30 / m),
        dx = x - e.x,
        dy = e.y - y,
        sway = (i % 2 ? 1 : -1) * (8 + dx * 0.05),
        mx = x - dx * 0.46,
        my = y + dy * 0.62 + sway;
      var g = grow(
        "M" +
          (x + 44) +
          " " +
          (y + o * 0.7) +
          " C" +
          (x + 8) +
          " " +
          (y + o) +
          " " +
          (mx + dx * 0.24) +
          " " +
          (my - dy * 0.3) +
          " " +
          mx +
          " " +
          my +
          " S" +
          (e.x + dx * 0.2) +
          " " +
          (e.y - sway * 0.4) +
          " " +
          e.x +
          " " +
          e.y,
        a,
        b,
        i,
      );
      var p = g[0].getPointAtLength(g[1] * 0.6),
        up = dy < 0 ? -1 : 1;
      if (Math.abs(dy) < 20) up = i % 2 ? 1 : -1;
      grow(
        "M" +
          (p.x + 10) +
          " " +
          p.y +
          " C" +
          (p.x - 6) +
          " " +
          (p.y + up * 5) +
          " " +
          (p.x - 12) +
          " " +
          (p.y + up * 12) +
          " " +
          (p.x - 20 - (i % 3) * 5) +
          " " +
          (p.y + up * (24 + (i % 2) * 7)),
        4.5,
        0.6,
        i + 3,
      );
    };
    ends.forEach(function (e, i) {
      one(e, i, n, 16, 4);
    });
    var thin = n
      ? [
          [-66, -(n * 39 + 20)],
          [-80, n * 39 + 14],
        ]
      : [
          [-88, -92],
          [-124, -44],
          [-108, 6],
          [-128, 52],
          [-80, 98],
        ];
    thin.forEach(function (e, i) {
      one({ x: x + e[0], y: y + e[1] }, i, thin.length, n ? 9 : 15, 0.6);
    });
    return out;
  }

  var LEGS =
    '<svg class="sk-legs" width="40" height="20" viewBox="0 0 40 20" aria-hidden="true"><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M13 0V14M6 17L13 14L18 17M27 0V14M20 17L27 14L34 17" stroke="#000" stroke-width="9"/><path d="M13 0V14M6 17L13 14L18 17M27 0V14M20 17L27 14L34 17" stroke="#fff" stroke-width="3.500"/></g></svg>';
  /* ---------- The whole screen ---------- */
  var NW = 206,
    NH = 80,
    FILES = 5,
    FW = 172,
    FH = 58,
    ROWS = [-1, 1, -2, 2, -3, 3],
    OFF = { "-3": -445, "-2": -325, "-1": -205, 1: 102, 2: 222, 3: 342 },
    WIDE = { "-3": -487, "-2": -351, "-1": -215, 1: 126, 2: 262, 3: 398 },
    NUDGE = [0, 20, 6, 24, 12],
    RISE = [470, 442, 476, 446, 472];
  /* Where everything goes, for any number of nests and tasks. A nest has three rows above the branch and three below.
   `at` picks a row. Tasks without one, or whose place is taken, get the next free one. When the rows are full, a new column starts:
   it sits half a row lower or higher, so its twigs run level between the tasks of the columns before it (see `twig`), and the next nest moves over */
  function layout(p) {
    if (!p.stops || !p.stops.length) p.stops = [{ name: p.name }];
    var last = p.stops.length - 1,
      used = {},
      cols = [],
      place = {},
      xs = [],
      top = -20,
      bot = 944,
      files = p.context || [],
      roots = files.length ? 300 : 80,
      x = 116 + roots;
    /* many nests, full nests or long names get more air */
    var roomy =
        p.stops.length > 6 ||
        p.stops.some(function (q, i) {
          return (
            String(q.name).length > 14 ||
            p.tasks.filter(function (t) {
              return !t.side && t.stop === i;
            }).length > 5
          );
        }),
      off = roomy ? WIDE : OFF,
      DX = roomy ? 384 : 322,
      COL = roomy ? 284 : 250;
    p.stops.forEach(function (q, i) {
      if (typeof q.y !== "number") q.y = RISE[i % 5];
      cols[i] = 0;
    });
    var free = function (stop, at, col) {
        return !used[stop + "/" + at + "/" + col];
      },
      take = function (t, at, col) {
        if (!free(t.stop, at, col)) return false;
        used[t.stop + "/" + at + "/" + col] = 1;
        t.at = at;
        t.col = col;
        place[t.id] = 1;
        cols[t.stop] = Math.max(cols[t.stop], col);
        return true;
      };
    p.tasks.forEach(function (t) {
      if (!Number.isInteger(t.stop) || t.stop < 0 || t.stop > last) t.stop = t.stop < 0 ? 0 : last;
      if (OFF[t.at] && typeof t.at === "number") take(t, t.at, Number.isInteger(t.col) && t.col > 0 && t.col < 40 ? t.col : 0);
    });
    [false, true].forEach(function (side) {
      p.tasks.forEach(function (t) {
        if (!!t.side !== side || place[t.id]) return;
        for (var c = 0; !place[t.id]; c++)
          ROWS.some(function (at) {
            return take(t, at, c);
          });
      });
    });
    var gap = function (i) {
        return DX + cols[i] * COL;
      },
      HALF = roomy ? 68 : 60;
    p.stops.forEach(function (q, i) {
      xs[i] = x;
      x += gap(i);
    });
    p.tasks.forEach(function (t) {
      /* side tasks hang a little further out, unless a main task sits outside them, or in a later column: its twig needs the room */
      var up = t.at < 0 ? -1 : 1,
        out =
          t.side &&
          !p.tasks.some(function (u) {
            return !u.side && u.stop === t.stop && ((u.col === t.col && u.at * up > t.at * up) || u.col > t.col);
          }),
        y = p.stops[t.stop].y + off[t.at] + (out ? 34 * up : 0) + (t.col % 2 ? HALF * up : 0);
      place[t.id] = { x: xs[t.stop] + 34 + NUDGE[(t.at + 5) % 5] + (t.side ? 26 : 0) + t.col * COL, y: y };
      top = Math.min(top, y - 17);
      bot = Math.max(bot, y + NH + 16);
    });
    /* the first few things the person gave, one per root. The rest is behind the last one */
    var few = files.length > FILES ? FILES - 1 : files.length,
      n = few + (files.length > few ? 1 : 0),
      sheets = [];
    for (var i = 0; i < n; i++)
      sheets.push({
        file: i < few ? files[i] : null,
        x: xs[0] - 404 + [10, 0, 6, 2, 12][i % 5],
        y: p.stops[0].y + (i - (n - 1) / 2) * 78 - FH / 2,
      });
    return {
      x: xs,
      place: place,
      free: free,
      top: top,
      bot: bot,
      w: xs[last] + gap(last) - 2,
      roomy: roomy,
      sheets: sheets,
      gap: gap,
      col: COL,
      half: HALF,
    };
  }
  /* The way from the branch to a main task. It bends once, up or down. For a later column it then runs level through the free lane
   between the tasks of each column before it, and changes lane only in the open space between two columns. No line passes behind a task */
  function twig(M, t, x, y) {
    var q = M.place[t.id],
      ny = q.y + NH / 2,
      up = t.at < 0 ? -1 : 1,
      lane = function (c) {
        return ny + ((c % 2 ? 1 : 0) - (t.col % 2 ? 1 : 0)) * M.half * up;
      },
      l = t.col ? lane(1) : ny,
      ex = t.col ? x + 34 : q.x,
      o = { a: [x, y], b: [x + 4, y + (l - y) * 0.62], c: [x - 14, l], e: [ex, l] };
    o.d = "M" + o.a + " C" + o.b + " " + o.c + " " + o.e;
    for (var c = 0; c < t.col; c++) {
      /* behind column c every task is past x+58+NW, and the next column starts at x+34+COL */
      var from = lane(c + 1),
        to = c + 1 < t.col ? lane(c + 2) : ny,
        x0 = x + c * M.col + 62 + NW,
        x1 = x + 34 + (c + 1) * M.col;
      if (from !== to) {
        var m = (x0 + x1) / 2;
        o.d += " H" + x0 + " C" + m + " " + from + " " + m + " " + to + " " + x1 + " " + to;
      }
    }
    if (t.col) o.d += " L" + q.x + " " + ny;
    return o;
  }
  /* opt.save is a name to save under in this browser. Without it nothing is kept */
  function mount(el, project, opt) {
    var p,
      key = opt && opt.save ? "nextlings:" + opt.save : "",
      resetting = false,
      sel = null,
      filter = "all",
      open = null,
      note = "",
      view = { k: 1, x: 0, y: 0 },
      fitted = true,
      n = 0,
      uid = ++gid,
      fresh = {},
      news = false,
      was = null,
      walk = null,
      page = "",
      from = "",
      hint = false,
      paged = null,
      before = null,
      stood = null,
      waiting = false,
      drafts = {},
      shown = "",
      adding = false,
      where = "here",
      roots = [],
      M,
      probe,
      total,
      marks,
      tree,
      last,
      cur = 0;
    function read() {
      try {
        var d = JSON.parse(localStorage.getItem(key));
        return d && d.v === 1 ? d : null;
      } catch (e) {
        return null;
      }
    }
    function sx(i) {
      return M.x[i];
    }
    function pos(t) {
      return M.place[t.id];
    }
    /* the places and the shape of the branch. Needed again only when a task is added or removed */
    function measure() {
      M = layout(p);
      last = p.stops.length - 1;
      var y0 = p.stops[0].y,
        bx = sx(0) - 128,
        road = "M" + bx + " " + (y0 + 6) + " C" + (bx + 50) + " " + (y0 + 4) + " " + (sx(0) - 60) + " " + y0 + " " + sx(0) + " " + y0;
      p.stops.forEach(function (s, i) {
        if (i) {
          var a = p.stops[i - 1],
            half = M.gap(i - 1) / 2;
          road += " C" + (sx(i - 1) + half) + " " + a.y + " " + (sx(i) - half) + " " + s.y + " " + sx(i) + " " + s.y;
        }
      });
      road +=
        " C" +
        (sx(last) + 110) +
        " " +
        p.stops[last].y +
        " " +
        (sx(last) + 180) +
        " " +
        (p.stops[last].y - 6) +
        " " +
        (sx(last) + 262) +
        " " +
        (p.stops[last].y - 26);
      probe = document.createElementNS("http://www.w3.org/2000/svg", "path");
      probe.setAttribute("d", road);
      total = probe.getTotalLength();
      marks = p.stops
        .map(function (s, i) {
          var lo = 0,
            hi = total;
          for (var k = 0; k < 24; k++) {
            var m = (lo + hi) / 2;
            if (probe.getPointAtLength(m).x < sx(i)) lo = m;
            else hi = m;
          }
          return lo;
        })
        .concat(total);
      tree = limb(probe, total, sx(last) + 262);
      roots = rootsAt(
        bx,
        y0 + 6,
        M.sheets.map(function (f) {
          return { x: f.x + FW - 6, y: f.y + FH / 2 };
        }),
      );
    }
    /* start from the project as it is now, then add what was saved */
    function load() {
      p = JSON.parse(JSON.stringify(project || SAMPLE));
      drafts = {};
      n = 0;
      p.view = !!(opt && opt.view);
      p.tasks.forEach(function (t) {
        t.done = !!t.done;
        t.old = t.done;
        t.old_v = !!t.viewed;
      });
      var d = key && read();
      if (d) drafts = unpack(p, d, Date.now());
      p.tasks.forEach(function (t) {
        if (t.added) n = Math.max(n, +t.id.slice(3));
      });
      fresh = changes(p);
      measure();
    }
    load();
    el.classList.add("sk");
    el.innerHTML =
      '<div class="sk-app' +
      (opt && opt.view ? " is-view" : "") +
      '"><section class="sk-next" aria-label="What to do next"><span class="sk-sr" role="status"></span><div class="sk-next-in"></div></section><aside class="sk-rail" aria-label="Your agents">' +
      (opt && opt.home ? '<a class="sk-brand" href="' + esc(opt.home) + '">' : '<div class="sk-brand">') +
      LOGO +
      "Nextlings" +
      (p.sample
        ? '<span class="sk-sample">Sample</span>'
        : opt && opt.view
          ? '<span class="sk-sample">' + esc(opt.view) + "</span>"
          : p.chats
            ? '<span class="sk-sample">Your map</span>'
            : "") +
      (opt && opt.home ? "</a>" : "</div>") +
      '<div class="sk-agents"></div>' +
      '<form class="sk-add"><label class="sk-label" for="sk-in">Add a side task</label><div><input id="sk-in" maxlength="32" autocomplete="off" placeholder="Something small"><button class="sk-btn">Add</button></div><p class="sk-note" role="status"></p><button type="button" class="sk-quiet" data-add="close">Close</button></form>' +
      (key
        ? '<p class="sk-saved"><span role="status"></span>' +
          (p.sample ? '<button type="button" data-reset="ask">Start over</button>' : "") +
          "</p>"
        : "") +
      "</aside>" +
      '<main class="sk-main"><div class="sk-head"><div><h1 class="' +
      long(p.name, 18) +
      '" title="' +
      esc(p.name) +
      '">' +
      esc(p.name) +
      "</h1>" +
      (p.sample ? '<span class="sk-sample">Sample</span>' : "") +
      (key && p.sample ? '<button type="button" class="sk-over" data-reset="ask">Start over</button>' : "") +
      (opt && opt.chats
        ? '<p class="sk-from"><span>' +
          esc(opt.chats.text) +
          '</span><button type="button" class="sk-btn is-ink" data-chats="1">' +
          esc(opt.chats.label || "Add or update a chat") +
          "</button>" +
          (opt.chats.share ? '<button type="button" class="sk-btn is-ink" data-share="1">Share this map</button>' : "") +
          "</p>"
        : "") +
      '</div><div class="sk-filters" role="group" aria-label="Show"></div></div>' +
      '<div class="sk-view"><div class="sk-world"></div><div class="sk-zoom"><button type="button" class="sk-btn is-ink" data-z="out" aria-label="Zoom out">−</button><button type="button" class="sk-btn is-ink" data-z="in" aria-label="Zoom in">+</button><button type="button" class="sk-btn is-ink" data-z="fit">Fit</button><button type="button" class="sk-btn is-ink" data-add="open">Add side task</button></div></div></main></div>';
    var $ = function (q) {
        return el.querySelector(q);
      },
      vp = $(".sk-view"),
      world = $(".sk-world");
    function render() {
      if (open !== paged) {
        page = "";
        hint = false;
        paged = open;
      }
      /* opening a changed task counts as seeing it */
      if (open && open in fresh) {
        was = { id: open, s: fresh[open] };
        delete fresh[open];
      } else if (!was || was.id !== open) was = null;
      /* a result counts as seen once its proof or full message was open, or the task itself if there is no proof */
      var o0 = open && task(open);
      if (o0 && o0.done && (page === "proof" || page === "full" || !(o0.proof && (o0.proof.checks || []).length))) o0.viewed = true;
      var st = statuses(p),
        core = p.tasks.filter(function (t) {
          return !t.side;
        }),
        changed = newsList(p, st, fresh),
        up = next(p, st);
      /* what was finished since the last time the map was drawn. Those eggs hatch. In a window that nobody sees they wait until it is back */
      var born = before && !document.hidden ? { ids: {}, nests: before.nests } : null,
        any = false;
      if (born)
        p.tasks.forEach(function (t) {
          if (before.st[t.id] && before.st[t.id] !== "done" && st[t.id] === "done") {
            born.ids[t.id] = before.st[t.id];
            any = true;
          }
        });
      waiting = !!before && document.hidden;
      if (!waiting)
        before = {
          st: st,
          nests: p.stops.map(function (q, i) {
            return chicks(
              core.filter(function (t) {
                return t.stop === i;
              }),
              st,
            );
          }),
        };
      if (news === "close" ? !up.close.length : news === true ? !changed.length : news === "files" ? !M.sheets.length : news && !file())
        news = false;
      var card = nextHTML(p, up);
      if (card !== shown) {
        shown = card;
        $(".sk-next-in").innerHTML = card;
        $(".sk-next .sk-sr").textContent = (up.now ? "Next: " : "") + $(".sk-next h2").textContent;
      }
      el.querySelector(".sk-app").classList.toggle("is-open", !!(open || news || resetting));
      el.querySelector(".sk-app").classList.toggle("is-adding", adding);
      $(".sk-agents").innerHTML = railHTML(p, sel, st, changed.length);
      $(".sk-note").textContent = note;
      var count = function (f) {
        return p.tasks.filter(function (t) {
          return match(t, f, st);
        }).length;
      };
      $(".sk-filters").innerHTML = [
        ["all", "Everything"],
        ["stuck", "Stuck"],
        ["needs", "Needs you"],
        ["doing", "Working on it"],
        ["todo", "To complete"],
        ["future", "Future"],
        ["side", "Side tasks"],
        ["done", "Done"],
      ]
        .map(function (f) {
          return (
            '<button type="button" class="sk-filter" data-f="' +
            f[0] +
            '" aria-pressed="' +
            (filter === f[0]) +
            '"' +
            (f[0] !== "all" && filter !== f[0] && !count(f[0]) ? " hidden" : "") +
            ">" +
            (f[0] === "all" ? "" : '<i class="sk-key ' + f[0] + '"></i>') +
            f[1] +
            " " +
            count(f[0]) +
            "</button>"
          );
        })
        .join("");
      var lit = function (t) {
        return match(t, filter, st) && (!sel || t.by === sel);
      };
      if (news)
        lit = function (t) {
          return news === "files"
            ? true
            : file()
              ? (file().used || []).indexOf(t.id) > -1
              : (news === "close" ? up.close : changed).indexOf(t) > -1;
        };
      if (open) {
        var o = p.tasks.filter(function (t) {
          return t.id === open;
        })[0];
        lit = function (t) {
          return t === o || (o.needs || []).indexOf(t.id) > -1 || (t.needs || []).indexOf(o.id) > -1;
        };
      }
      /* where the walker stands: past every finished stop, part way into the current one */
      var frac = 0;
      cur = p.stops.length;
      for (var i = 0; i < p.stops.length; i++) {
        var c = core.filter(function (t) {
            return t.stop === i;
          }),
          d = c.filter(fin).length;
        if (d < c.length) {
          cur = i;
          frac = d / c.length;
          break;
        }
      }
      var side = M.roomy ? 176 : 126,
        at =
          cur === p.stops.length
            ? total - 96
            : marks[cur] + Math.max(side, Math.min(marks[cur + 1] - marks[cur] - side, (marks[cur + 1] - marks[cur]) * frac)),
        w = probe.getPointAtLength(at);
      walk = { x: sx(Math.min(cur, last)) - 20, y: w.y - 90, w: 310, h: 100 };
      var end = probe.getPointAtLength(total),
        s = "";
      /* twigs: main tasks grow from the branch, with leaves once they can be worked on */
      p.tasks.forEach(function (t) {
        if (t.side) return;
        var w = twig(M, t, sx(t.stop), p.stops[t.stop].y),
          f = st[t.id] === "future";
        s += '<g class="' + (lit(t) ? "" : "sk-dim") + '"><path class="sk-twig' + (f ? " future" : "") + '" d="' + w.d + '"/>';
        if (!f)
          [
            [0.6, -1],
            [0.8, 1],
          ]
            .slice(0, st[t.id] === "done" ? 2 : 1)
            .forEach(function (l) {
              var m = bez(w.a, w.b, w.c, w.e, l[0]);
              s +=
                '<path class="sk-leaf' +
                (st[t.id] === "done" ? " done" : "") +
                '" transform="translate(' +
                m.x +
                " " +
                m.y +
                ") rotate(" +
                (m.a + l[1] * 48) +
                ') scale(.9)" d="' +
                LEAF +
                '"/>';
            });
        s += "</g>";
      });
      s +=
        '<defs><clipPath id="skc' +
        uid +
        '"><rect x="-1000" y="0" width="' +
        (1000 + w.x) +
        '" height="1000"/></clipPath></defs>' +
        roots
          .map(function (b) {
            return '<path class="sk-limb done" d="' + b.shape + '"/><path class="sk-bark done" d="' + b.bark + '"/>';
          })
          .join("") +
        '<path class="sk-limb" d="' +
        tree.shape +
        '"/><path class="sk-bark" d="' +
        tree.bark +
        '"/><g clip-path="url(#skc' +
        uid +
        ')"><path class="sk-limb done" d="' +
        tree.shape +
        '"/><path class="sk-bark done" d="' +
        tree.bark +
        '"/></g>' +
        [
          [0, -24],
          [-26, -80],
          [-46, 30],
        ]
          .map(function (l) {
            return (
              '<path class="sk-leaf' +
              (cur === p.stops.length ? " done" : "") +
              '" transform="translate(' +
              (end.x + l[0]) +
              " " +
              (end.y - l[0] * 0.18) +
              ") rotate(" +
              l[1] +
              ') scale(1.25)" d="' +
              LEAF +
              '"/>'
            );
          })
          .join("");
      /* worms: side tasks dangle from the task before them */
      p.tasks.forEach(function (t) {
        if (!t.side) return;
        var q = pos(t),
          dir = t.at < 0 ? -1 : 1,
          inner = p.tasks
            .filter(function (u) {
              return u.stop === t.stop && u.col === t.col && u.at * dir > 0 && Math.abs(u.at) < Math.abs(t.at);
            })
            .sort(function (a, b) {
              return Math.abs(b.at) - Math.abs(a.at);
            })[0];
        var I = inner && pos(inner),
          x0 = I ? I.x + 58 : sx(t.stop) + 50,
          y0 = I ? (dir > 0 ? I.y + NH : I.y) : p.stops[t.stop].y + dir * 48,
          x1 = q.x + 64,
          y1 = dir > 0 ? q.y - 7 : q.y + NH + 7,
          beside =
            !I && t.col
              ? p.tasks.filter(function (u) {
                  return u.stop === t.stop && u.col === t.col - 1 && u.at === t.at;
                })[0]
              : 0;
        if (beside) {
          var J = pos(beside);
          x0 = J.x + NW;
          y0 = J.y + NH / 2;
          x1 = q.x - 8;
          y1 = q.y + NH / 2;
        }
        var k = Math.max(3, Math.round(Math.hypot(beside ? x1 - x0 : 0, y1 - y0) / 20)),
          d = "M" + x0 + " " + y0;
        for (var z = 1; z <= k; z++) {
          var T = z / k,
            H = (z - 0.5) / k;
          var bend = z % 2 ? 17 : -17;
          d +=
            " Q" +
            (x0 + (x1 - x0) * H + (beside ? 0 : bend)) +
            " " +
            (y0 + (y1 - y0) * H + (beside ? bend : 0)) +
            " " +
            (x0 + (x1 - x0) * T) +
            " " +
            (y0 + (y1 - y0) * T);
        }
        s +=
          '<g class="' +
          (lit(t) ? "" : "sk-dim") +
          '"><path class="sk-worm-o" d="' +
          d +
          '"/><path class="sk-worm-w" d="' +
          d +
          '"/><path class="sk-worm-r" d="' +
          d +
          '"/><circle class="sk-worm-h" cx="' +
          x1 +
          '" cy="' +
          y1 +
          '" r="10"/><circle cx="' +
          (x1 - 3.5) +
          '" cy="' +
          (y1 - 2) +
          '" r="1.900"/><circle cx="' +
          (x1 + 3.5) +
          '" cy="' +
          (y1 - 2) +
          '" r="1.900"/><path class="sk-worm-m" d="M' +
          (x1 - 3) +
          " " +
          (y1 + 3) +
          'q3 3 6 0"/></g>';
      });
      /* footprints: walk from a task to the one that needs it */
      var byId = {},
        tracks = "";
      p.tasks.forEach(function (t) {
        byId[t.id] = t;
      });
      /* only for the open task. All of them at once are hard to follow */
      p.tasks.forEach(function (t) {
        (t.needs || []).forEach(function (nid) {
          var a = byId[nid];
          if (!a || a.stop === t.stop || !open || (open !== t.id && open !== a.id)) return;
          var A = pos(a),
            B = pos(t),
            on = open && (open === t.id || open === a.id),
            x1 = A.x + NW + 14,
            y1 = A.y + NH / 2 + 14,
            x2 = B.x - 16,
            y2 = B.y + NH / 2 + (t.at < 0 ? -19 : 19),
            v = sx(t.stop) - 34;
          var P = [
              [x1, y1],
              [v + 4, y1],
              [v - 14, y2],
              [x2, y2],
            ],
            L = 0,
            o = P[0],
            n,
            g = "";
          for (n = 1; n <= 20; n++) {
            var m = bez(P[0], P[1], P[2], P[3], n / 20);
            L += Math.hypot(m.x - o[0], m.y - o[1]);
            o = [m.x, m.y];
          }
          n = Math.max(2, Math.round(L / 25));
          for (var i = 0; i <= n; i++) {
            var m = bez(P[0], P[1], P[2], P[3], i / n),
              z = i % 2 ? 5 : -5,
              R = (m.a * Math.PI) / 180;
            g +=
              '<g transform="translate(' +
              (m.x - Math.sin(R) * z).toFixed(1) +
              " " +
              (m.y + Math.cos(R) * z).toFixed(1) +
              ") rotate(" +
              m.a.toFixed(0) +
              ")" +
              (on ? " scale(1.2)" : "") +
              '"><path class="o" d="' +
              FOOT +
              '"/><path d="' +
              FOOT +
              '"/></g>';
          }
          tracks += '<g class="sk-track' + (on ? " on" : "") + (!on && (open || !(lit(a) && lit(t))) ? " sk-dim" : "") + '">' + g + "</g>";
        });
      });
      s += tracks;
      var h = '<svg class="sk-lines" width="' + M.w + '" height="' + M.bot + '" aria-hidden="true">' + s + "</svg>";
      p.stops.forEach(function (q, i) {
        var c = core.filter(function (t) {
          return t.stop === i;
        });
        h +=
          '<div class="sk-stop ' +
          (i <= cur ? "on" : "") +
          '" style="left:' +
          sx(i) +
          "px;top:" +
          q.y +
          'px">' +
          nest(c, st, i <= cur, any && { ids: born.ids, chicks: born.nests[i] }) +
          nestName(q, c, M.roomy) +
          "</div>";
      });
      M.sheets.forEach(function (f) {
        var a = f.file,
          on = a ? news === "file:" + a.id : news === "files",
          dull = news ? !on : open ? (a ? (a.used || []).indexOf(open) < 0 : true) : filter !== "all" || sel;
        h +=
          '<button type="button" class="sk-file' +
          (on ? " is-open" : "") +
          '" data-file="' +
          (a ? esc(a.id) : "") +
          '" style="left:' +
          f.x +
          "px;top:" +
          f.y +
          "px" +
          (dull ? ";filter:brightness(.3)" : "") +
          '">' +
          sheetIcon(38) +
          '<span><span class="t">' +
          (a ? esc(a.name) : p.context.length - FILES + 1 + " more") +
          '</span><span class="s">' +
          (a ? esc(a.kind || "File") : "Show all") +
          "</span></span></button>";
      });
      p.tasks.forEach(function (t) {
        var q = pos(t);
        h += taskHTML(
          t,
          st[t.id],
          'style="left:' + q.x + "px;top:" + q.y + "px" + (lit(t) ? "" : ";filter:brightness(.3)") + '"',
          changed.indexOf(t) > -1 && (fresh[t.id] ? "changed" : "new"),
        ).replace('class="sk-task', 'class="' + (open === t.id ? "is-open " : "") + (any && born.ids[t.id] ? "is-born " : "") + "sk-task");
      });
      h +=
        '<div class="sk-walker" style="left:' +
        w.x +
        "px;top:" +
        (w.y - thick(w.x, end.x)) +
        'px">' +
        sticker("chief", 72) +
        LEGS +
        '</div><div class="sk-here" style="left:' +
        w.x +
        "px;top:" +
        w.y +
        'px">' +
        (cur === p.stops.length ? "We made it" : "You are here") +
        "</div>";
      world.innerHTML = h;
      signs();
      draw();
      place();
      /* when the work moves on, Chief walks there */
      var from = stood,
        feet = $(".sk-walker");
      stood = { x: w.x, y: w.y };
      if (any && from && from.x !== stood.x && feet.animate && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
        var go = [],
          steps = Math.max(4, Math.round(Math.abs(stood.x - from.x) / 34));
        for (var f = 0; f <= steps; f++) {
          var fx = from.x + ((stood.x - from.x) * f) / steps,
            fy = from.y + ((stood.y - from.y) * f) / steps;
          go.push({
            transform:
              "translate(" +
              (fx - stood.x).toFixed(1) +
              "px," +
              (fy - stood.y - (f % 2 ? 6 : 0)).toFixed(1) +
              "px) rotate(" +
              (f === steps ? 0 : f % 2 ? -5 : 5) +
              "deg)",
          });
        }
        feet.animate(go, { duration: Math.min(2600, steps * 150), delay: 1500, fill: "backwards" });
      }
    }
    /* a name on two lines leaves empty room beside it: make the sign as wide as its longest line */
    function signs() {
      var g = world.querySelectorAll(".sk-sign"),
        r = document.createRange();
      var w = Array.prototype.map.call(g, function (x) {
        x.style.width = "";
        r.selectNodeContents(x);
        var k = x.getBoundingClientRect().width / x.offsetWidth || 1,
          m = 0;
        Array.prototype.forEach.call(r.getClientRects(), function (q) {
          m = Math.max(m, q.width);
        });
        return x.offsetHeight > 40 ? Math.ceil(m / k) + 24 : 0;
      });
      w.forEach(function (v, i) {
        if (v) g[i].style.width = v + "px";
      });
    }
    /* readable, for looking at one part of a big map */
    function near() {
      return vp.clientWidth < 820 ? 0.72 : 0.7;
    }
    /* the thing from the person that is open now */
    function file() {
      return typeof news === "string" && news.indexOf("file:") === 0
        ? (p.context || []).filter(function (f) {
            return "file:" + f.id === news;
          })[0]
        : null;
    }
    function task(id) {
      return p.tasks.filter(function (t) {
        return t.id === id;
      })[0];
    }
    function untouched() {
      var d = pack(p, fresh, drafts, 0),
        first = JSON.parse(JSON.stringify(project || SAMPLE));
      return (
        !Object.keys(d.tasks).length &&
        !d.added.length &&
        !Object.keys(d.drafts).length &&
        Object.keys(fresh).length === Object.keys(changes(first)).length
      );
    }
    function save() {
      if (!key) return;
      var ok = true,
        s = $(".sk-saved span");
      try {
        localStorage.setItem(key, JSON.stringify(pack(p, fresh, drafts, Date.now())));
      } catch (e) {
        ok = false;
      }
      var txt = ok ? "Saved in this browser" : "Not saved. This browser blocks it.";
      if (s.textContent !== txt) s.textContent = txt;
      el.querySelector(".sk-app").classList.toggle("is-unsaved", !ok);
    }
    /* the same project changed in another tab: take over what was saved there */
    function adopt() {
      var bare = function (d) {
          d = JSON.parse(JSON.stringify(d));
          delete d.seen.at;
          return JSON.stringify(d);
        },
        d = read();
      if (d && d.seen && bare(d) === bare(pack(p, fresh, drafts, 0))) return;
      load();
      if (open && !task(open)) open = null;
      resetting = false;
      render();
    }
    /* the project itself changed while it is on the screen. What is open, typed or answered stays */
    function update(next, from) {
      if (from && opt.chats) {
        opt.chats = from;
        $(".sk-from span").textContent = from.text;
        $(".sk-from button").textContent = from.label || "Add or update a chat";
      }
      if (!next || JSON.stringify(next) === JSON.stringify(project)) return;
      save();
      var look = function (t) {
          return t && JSON.stringify([t.done, t.state, t.ask && t.ask.q, t.stuck && t.stuck.why, t.full, t.proof]);
        },
        a = document.activeElement,
        k = el.contains(a) && Object.keys(a.dataset)[0],
        at =
          a && a.closest && a.closest(".sk-idea")
            ? ".sk-idea textarea"
            : k
              ? "[data-" + k.replace(/[A-Z]/g, "-$&").toLowerCase() + '="' + a.dataset[k] + '"]'
              : "",
        cut = at === ".sk-idea textarea" && [a.selectionStart, a.selectionEnd],
        before = open && look(task(open));
      project = next;
      load();
      if (open && !task(open)) open = null;
      if (open && look(task(open)) !== before) {
        page = "";
        hint = false;
      }
      var h = $(".sk-head h1");
      h.textContent = h.title = p.name;
      h.className = long(p.name, 18);
      render();
      if (fitted) fit();
      save();
      var f = at && el.querySelector(at);
      if (f) {
        f.focus({ preventScroll: true });
        if (cut) f.setSelectionRange(cut[0], cut[1]);
      }
    }
    /* where the focus goes when a list closes */
    function home() {
      var f = file();
      return news === "close"
        ? "[data-next=close]"
        : f
          ? $('.sk-world [data-file="' + f.id + '"]')
            ? '.sk-world [data-file="' + f.id + '"]'
            : '.sk-world [data-file=""]'
          : news === "files"
            ? '.sk-world [data-file=""]'
            : "[data-agent=chief]";
    }
    /* what the bubble belongs to: the open task or file, or the spot where Chief stands */
    function spot() {
      if (!open && (file() || news === "files")) {
        var f =
          M.sheets.filter(function (x) {
            return x.file === file();
          })[0] || M.sheets[M.sheets.length - 1];
        return { x: f.x, y: f.y, w: FW, h: FH };
      }
      if (!open) return walk;
      var q = pos(
        p.tasks.filter(function (t) {
          return t.id === open;
        })[0],
      );
      return { x: q.x, y: q.y, w: NW, h: NH };
    }
    /* the zoom at which the whole map fits */
    function whole() {
      return Math.min(1.25, vp.clientWidth / M.w, vp.clientHeight / (M.bot - M.top));
    }
    /* too small to read when all of it is shown: then the map opens around the next thing to do */
    function low() {
      return M.roomy ? 0.6 : 0.42;
    }
    function big() {
      return vp.clientWidth < 820 || whole() < low();
    }
    function centre(q, w, h) {
      view.x = w / 2 - (q.x + NW / 2) * view.k;
      view.y = h / 2 - (q.y + NH / 2) * view.k;
      fitted = false;
    }
    /* on a phone or in a low window the bubble lies over the screen. Then the map uses the part that is left */
    function sheet(b) {
      return getComputedStyle(b).position === "fixed";
    }
    /* bring a task and its speech bubble into view when it was opened from somewhere else */
    function reveal() {
      var q = spot(),
        w = vp.clientWidth,
        h = vp.clientHeight,
        b = vp.querySelector(".sk-bubble");
      if (sheet(b)) {
        var B = b.getBoundingClientRect(),
          V = vp.getBoundingClientRect(),
          under = B.width > window.innerWidth * 0.7;
        if (under) h = Math.min(h, B.top - V.top);
        else w = Math.min(w, B.left - V.left);
        if (h > 70 && w > 120) centre(q, w, h);
        place();
        return;
      }
      var k = view.k,
        l = q.x * k + view.x,
        t = q.y * k + view.y,
        cw = q.w * k,
        dx = 0,
        dy = 0;
      if (l < 16 || l + cw > w - 24) dx = (w < 820 ? (w - cw) / 2 : w * 0.35) - l;
      if (t < 40 || t + q.h * k > h - 70) dy = (w < 820 ? 60 : h * 0.35) - t;
      /* leave room for the bubble: beside the task if the window is wide enough, otherwise under it */
      var bw = b.offsetWidth + 34,
        L = l + dx;
      if (w >= cw + bw + 40) {
        if (L + cw + bw >= w && L - bw <= 0) dx = w - cw - bw - 24 - l;
      } else if (t + dy + q.h * k + b.offsetHeight + 42 > h) dy = 36 - t;
      if (dx || dy) {
        view.x += dx;
        view.y += dy;
        fitted = false;
      }
      place();
    }
    /* when none of these tasks is in sight, move to the first one */
    function bring(list) {
      var w = vp.clientWidth,
        h = vp.clientHeight,
        k = view.k;
      if (
        !list.length ||
        list.some(function (t) {
          var q = pos(t),
            l = q.x * k + view.x,
            y = q.y * k + view.y;
          return l > (-NW * k) / 2 && l + (NW * k) / 2 < w && y > (-NH * k) / 2 && y + (NH * k) / 2 < h;
        })
      )
        return;
      centre(pos(list[0]), w, h);
      place();
    }
    function match(t, f, st) {
      return f === "all" || (f === "side" ? !!t.side : st[t.id] === f);
    }
    /* the bubble is built once per change and only moved after that, so typing and scrolling survive a drag or a resize */
    function draw() {
      var old = vp.querySelector(".sk-bubble");
      if (old) old.remove();
      if (!open && !news && !resetting) return;
      var t = p.tasks.filter(function (x) {
          return x.id === open;
        })[0],
        b = document.createElement("section");
      b.className = "sk-bubble" + (t || file() ? "" : " is-list");
      b.setAttribute("role", "dialog");
      b.setAttribute(
        "aria-label",
        t
          ? t.title
          : file()
            ? file().name
            : news === "files"
              ? "What you gave"
              : news === "close"
                ? "Safe to close"
                : "While you were away",
      );
      if (resetting) b.setAttribute("aria-label", "Start over");
      b.innerHTML = resetting
        ? resetHTML(resetting)
        : t
          ? bubbleHTML(p, t, statuses(p), was ? was.s : undefined, page, hint, drafts[open])
          : file()
            ? fileHTML(p, file(), hint)
            : news === "files"
              ? filesHTML(p)
              : news === "close"
                ? closeHTML(p, closable(p, statuses(p)))
                : newsHTML(p, statuses(p), fresh);
      vp.appendChild(b);
    }
    function place() {
      /* a strip of the map always stays in sight, so it cannot get lost */
      var vw = vp.clientWidth,
        vh = vp.clientHeight,
        keep = Math.min(120, vw / 3, vh / 3);
      view.x = Math.max(keep - M.w * view.k, Math.min(vw - keep, view.x));
      view.y = Math.max(keep - M.bot * view.k, Math.min(vh - keep - M.top * view.k, view.y));
      world.style.transform = "translate(" + view.x + "px," + view.y + "px) scale(" + view.k + ")";
      var z = $("[data-z=fit]");
      var here = away();
      z.textContent = here ? "Here" : "Fit";
      z.setAttribute("aria-label", here ? "Here: back to the next thing to do" : "Fit: show the whole map");
      var b = vp.querySelector(".sk-bubble"),
        q = b && spot();
      if (!b) return;
      if (sheet(b)) {
        b.style.left = b.style.top = "";
        return;
      }
      if (resetting) {
        b.style.left = Math.max(12, (vp.clientWidth - b.offsetWidth) / 2) + "px";
        b.style.top = Math.max(12, (vp.clientHeight - b.offsetHeight) / 2) + "px";
        return;
      }
      var r = (q.x + q.w) * view.k + view.x + 22,
        l = q.x * view.k + view.x - b.offsetWidth - 22,
        y = q.y * view.k + view.y - 20;
      /* footprints that only lead on start at the right side of the task. Then the bubble goes left, so it does not hide them */
      var o = open && task(open),
        far = function (u, id) {
          var v = task(id);
          return v && v.stop !== u.stop;
        },
        on =
          o &&
          p.tasks.some(function (u) {
            return (u.needs || []).indexOf(o.id) > -1 && far(u, o.id);
          }) &&
          !(o.needs || []).some(function (id) {
            return far(o, id);
          });
      var R = r + b.offsetWidth < vp.clientWidth - 12,
        x = R && !(on && l > 12) ? r : l > 12 ? l : 0;
      /* no room on either side: go under the task, or above it */
      if (!x) {
        var under = y + 20 + q.h * view.k + 22,
          above = y - 2 - b.offsetHeight;
        x = Math.max(12, (vp.clientWidth - b.offsetWidth) / 2);
        y = under + b.offsetHeight <= vp.clientHeight - 20 || above < 12 ? under : above;
      }
      b.style.left = x + "px";
      b.style.top = Math.max(12, Math.min(y, vp.clientHeight - b.offsetHeight - 20)) + "px";
    }
    /* the whole of a long project is in sight: then the button leads back to the next thing to do */
    function away() {
      return fitted && where === "all" && big();
    }
    function fit() {
      var w = vp.clientWidth,
        h = vp.clientHeight,
        H = M.bot - M.top;
      if (!w || !h) return;
      /* “Fit” always shows the whole map, also when that makes the words small. Then the button says “Here”, and leads back to the next thing to do */
      view.k = whole();
      if (big() && where === "here") view.k = Math.max(near(), Math.min(1, h / H));
      if (M.w * view.k > w + 1) {
        var st = statuses(p),
          up = next(p, st).now,
          t = up
            ? up.task
            : p.tasks.filter(function (t) {
                return st[t.id] === "doing";
              })[0],
          q = t ? pos(t) : { x: walk.x, y: walk.y },
          mid = t ? (q.y + NH / 2 + p.stops[t.stop].y) / 2 : q.y + 90;
        view.x = Math.max(Math.min(0, w - M.w * view.k), Math.min(0, w / 2 - (q.x + NW / 2) * view.k));
        view.y =
          H * view.k <= h
            ? (h - H * view.k) / 2 - M.top * view.k
            : Math.max(h - M.bot * view.k, Math.min(-M.top * view.k, h / 2 - mid * view.k));
      } else {
        view.x = (w - M.w * view.k) / 2;
        view.y = (h - H * view.k) / 2 - M.top * view.k;
      }
      fitted = true;
      place();
    }
    function zoom(f, cx, cy) {
      return zoomTo(view.k * f, cx, cy);
    }
    function zoomTo(k, cx, cy) {
      k = Math.max(Math.min(0.4, whole() * 0.95), Math.min(2, k));
      var f = k / view.k;
      view.x = cx - (cx - view.x) * f;
      view.y = cy - (cy - view.y) * f;
      view.k = k;
      fitted = false;
      place();
    }
    el.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b || moved) return;
      if (b.dataset.chats) {
        opt.chats.go();
        return;
      }
      if (b.dataset.share) {
        opt.chats.share();
        return;
      }
      if (b.closest(".sk-add") && !b.dataset.add) return;
      var back = null,
        show = null,
        look = false,
        t;
      if (!b.dataset.z) adding = false;
      if (!b.dataset.z && b.dataset.reset !== "ask") {
        var asked = resetting;
        resetting = false;
      }
      if (b.dataset.reset) {
        open = null;
        news = false;
        sel = null;
        back = "[data-reset=ask]";
        if (b.dataset.reset === "ask") {
          resetting = untouched() ? "none" : "ask";
          back = ".sk-read";
        } else if (b.dataset.reset === "yes" && asked) {
          try {
            localStorage.removeItem(key);
          } catch (x) {}
          load();
          filter = "all";
          was = null;
          note = "";
          resetting = "done";
          back = ".sk-read";
        }
      } else if (b.dataset.add) {
        adding = b.dataset.add === "open";
        open = null;
        news = false;
        note = "";
        back = adding ? "#sk-in" : "[data-add=open]";
      } else if (b.dataset.next) {
        sel = null;
        filter = "all";
        show = true;
        if (b.dataset.next === "close") {
          open = null;
          news = "close";
        } else {
          open = b.dataset.next;
          news = false;
        }
        back = ".sk-bubble button";
      } else if (b.dataset.closed) {
        task(b.dataset.closed).closed = true;
        back = closable(p, statuses(p)).length ? ".sk-bubble [data-closed]" : ".sk-next button";
      } else if (b.dataset.agent) {
        var on = sel === b.dataset.agent,
          aq = asking(p, b.dataset.agent, statuses(p));
        if (aq && open !== aq.id) {
          sel = b.dataset.agent;
          open = aq.id;
          news = false;
          show = true;
        } else if (!aq && b.dataset.agent === "chief" && news !== true && newsList(p, statuses(p), fresh).length) {
          sel = "chief";
          open = null;
          news = show = true;
        } else {
          sel = on ? null : b.dataset.agent;
          open = null;
          news = false;
          look = !on;
        }
        back = show ? ".sk-bubble button" : '[data-agent="' + b.dataset.agent + '"]';
      } else if (b.dataset.f) {
        filter = b.dataset.f;
        open = null;
        news = false;
        look = true;
        back = '[data-f="' + filter + '"]';
      } else if (b.dataset.file !== undefined) {
        var same = news === "file:" + b.dataset.file;
        hint = false;
        open = null;
        sel = null;
        news = same ? false : b.dataset.file ? "file:" + b.dataset.file : "files";
        show = !!news;
        back = news ? ".sk-bubble button" : '[data-file="' + b.dataset.file + '"]';
      } else if (b.dataset.news) {
        open = b.dataset.news;
        news = false;
        sel = null;
        show = true;
        back = ".sk-bubble button";
      } else if (b.dataset.act && news) {
        if (b.dataset.act === "seen") fresh = {};
        back = home();
        news = false;
        sel = null;
      } else if (b.dataset.task) {
        news = false;
        open = open === b.dataset.task ? null : b.dataset.task;
        back = open ? ".sk-bubble button" : '[data-task="' + b.dataset.task + '"]';
      } else if (b.dataset.page !== undefined) {
        var next = b.dataset.page,
          prev = page;
        hint = false;
        if (next === "back") page = prev === "other" || prev === "more" || prev === "sure" ? from : "";
        else if (next === "check") {
          drafts[open] = clean(drafts[open]);
          hint = !drafts[open];
          page = hint ? "other" : "check";
        } else {
          if (prev !== "check") from = prev;
          page = next;
        }
        back =
          page === "other"
            ? ".sk-bubble textarea"
            : page === "check"
              ? ".sk-said"
              : next !== "back" && ASKING[page]
                ? ".sk-read"
                : next === "back"
                  ? prev === "sure"
                    ? ".sk-bubble [data-act=yes]"
                    : '.sk-bubble [data-page="' + prev + '"]'
                  : ".sk-bubble [data-page=back]";
      } else if (b.dataset.copy) {
        t = task(open);
        copy(page === "send" ? replyText(t) : questionText(p, t), b.closest(".sk-bubble").querySelector(".sk-hint"), t.chat);
        return;
      } else if (b.dataset.sample) {
        hint = true;
        back = file() ? ".sk-bubble [data-act=close]" : ".sk-bubble [data-page=back]";
      }
      /* nothing is deleted or put live after one click */
      else if (b.dataset.act === "remove") {
        if (page !== "remove" || !task(open).added) return;
        var gone = open;
        p.tasks = p.tasks.filter(function (x) {
          return x.id !== gone;
        });
        delete drafts[gone];
        delete fresh[gone];
        open = null;
        page = "";
        note = "Removed.";
        measure();
        back = "#sk-in,[data-add=open]";
      } else if (b.dataset.act === "yes" && page !== "sure" && task(open).ask.sure) {
        from = page;
        page = "sure";
        hint = false;
        back = ".sk-read";
      } else if (b.dataset.act) {
        page = "";
        if (was) was = null;
        back = '[data-task="' + open + '"]';
        t = p.tasks.filter(function (x) {
          return x.id === open;
        })[0];
        var act = b.dataset.act;
        if (act === "toggle") {
          t.done = t.mine = !t.done;
          t.viewed = t.checked = t.closed = false;
        } else if (act === "ok") t.checked = t.viewed = true;
        else if (act === "yes" || act === "later") t.ask.answer = act;
        else if (act === "own") {
          t.ask.answer = act;
          t.ask.idea = drafts[open];
        } else if (act === "fix" || act === "again") t.stuck.answer = act;
        else if (act === "undo") delete (t.stuck && t.stuck.answer ? t.stuck : t.ask).answer;
        var go = act === "yes" || act === "own" || act === "fix" || act === "again";
        if (go && t.chat) {
          page = "send";
          back = ".sk-read";
        } else if (go || act === "undo") back = go ? ".sk-bubble [data-act=close]" : ".sk-bubble button";
        else open = null;
        sel = null;
      } else if (b.dataset.z) {
        if (b.dataset.z === "fit") {
          where = away() ? "here" : "all";
          fit();
        } else zoom(b.dataset.z === "in" ? 1.2 : 1 / 1.2, vp.clientWidth / 2, vp.clientHeight / 2);
        return;
      } else return;
      render();
      if (show) {
        if (view.k < low()) {
          view.k = near();
          centre(spot(), vp.clientWidth, vp.clientHeight);
        }
        reveal();
      } else if (look) {
        var sn = statuses(p);
        bring(
          p.tasks.filter(function (t) {
            return match(t, filter, sn) && (!sel || t.by === sel);
          }),
        );
      }
      save();
      /* your answer is ready to paste right away. If the browser refuses, the button is still there */
      if (page === "send" && b.dataset.act && open) {
        var hintAt = $(".sk-bubble .sk-hint");
        if (hintAt) copy(replyText(task(open)), hintAt, task(open).chat, true);
      }
      var f =
        back &&
        ([].slice.call(el.querySelectorAll(back)).filter(function (x) {
          return x.offsetParent;
        })[0] ||
          $(".sk-bubble button"));
      if (f) f.focus({ preventScroll: true });
    });
    el.addEventListener("input", function (e) {
      if (!e.target.closest(".sk-idea")) return;
      var b = e.target.closest(".sk-bubble");
      drafts[open] = e.target.value;
      save();
      b.querySelector(".sk-count").textContent = countText(e.target.value.length);
      if (hint) {
        hint = false;
        b.querySelector(".sk-hint").textContent = "";
        e.target.removeAttribute("aria-invalid");
      }
    });
    /* Enter goes on to the next step, Shift and Enter makes a new line */
    el.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && !e.shiftKey && !e.isComposing && !e.repeat && e.target.closest(".sk-idea")) {
        e.preventDefault();
        $(".sk-bubble [data-page=check]").click();
      }
    });
    function copy(txt, out, chat, quiet) {
      /* a replay presses the same buttons, but leaves the clipboard of the visitor alone */
      if (opt && opt.replay) {
        out.textContent = "Copied. Now paste it in your chat “" + chat + "”.";
        return;
      }
      var ok = function () {
          out.textContent = chat ? "Copied. Now paste it in your chat “" + chat + "”." : "Copied. Paste it into the AI you use.";
        },
        old = function () {
          var a = document.createElement("textarea"),
            had = document.activeElement,
            done = false;
          a.value = txt;
          a.style.cssText = "position:fixed;opacity:0";
          document.body.appendChild(a);
          a.select();
          try {
            done = document.execCommand("copy");
          } catch (e) {}
          a.remove();
          if (had) had.focus({ preventScroll: true });
          if (done) ok();
          else if (!quiet) out.textContent = "I could not copy it. Select the text above and copy it yourself.";
        };
      if (navigator.clipboard) navigator.clipboard.writeText(txt).then(ok, old);
      else old();
    }
    el.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && adding) {
        adding = false;
        render();
        $("[data-add=open]").focus({ preventScroll: true });
      } else if (e.key === "Escape" && resetting) $("[data-reset=no]").click();
      else if (e.key === "Escape" && news) {
        var to = home();
        news = false;
        sel = null;
        render();
        ($(to) || $("[data-agent=chief]")).focus({ preventScroll: true });
      } else if (e.key === "Escape" && open) {
        var id = open;
        open = null;
        render();
        $('[data-task="' + id + '"]').focus({ preventScroll: true });
      }
    });
    $("form").addEventListener("submit", function (e) {
      e.preventDefault();
      var v = clean($("#sk-in").value).slice(0, 32);
      if (!v) {
        note = "Type a task first.";
        render();
        return;
      }
      /* near where you are: this nest, the next, the one before. If those are full, a new column here */
      var c = Math.min(cur, last),
        spot = null,
        look = function (s, col) {
          return [1, 2, 3, -1, -2, -3].some(function (at) {
            if (p.stops[s] && M.free(s, at, col)) {
              spot = { stop: s, at: at, col: col };
              return true;
            }
          });
        };
      [c, c + 1, c - 1].some(function (s) {
        return look(s, 0);
      });
      for (var k = 1; !spot; k++) look(c, k);
      var made = {
        id: "new" + ++n,
        stop: spot.stop,
        at: spot.at,
        col: spot.col,
        by: sel || "chief",
        side: true,
        title: v,
        say: ADDED,
        added: true,
        old: false,
        done: false,
      };
      p.tasks.push(made);
      measure();
      $("#sk-in").value = "";
      note = "Added to " + p.stops[spot.stop].name + ".";
      open = null;
      news = false;
      resetting = false;
      adding = false;
      filter = "all";
      render();
      if (fitted) {
        where = "here";
        fit();
      }
      bring([made]);
      save();
    });
    /* one finger or the mouse moves the map, two fingers on a screen also zoom it */
    var drag = null,
      pinch = null,
      moved = false,
      down = {};
    var grip = function () {
      var f = Object.keys(down).map(function (i) {
          return down[i];
        }),
        r = vp.getBoundingClientRect();
      drag = pinch = null;
      if (f.length === 1) drag = { x: f[0].x, y: f[0].y, vx: view.x, vy: view.y };
      else if (f.length > 1) {
        var x = (f[0].x + f[1].x) / 2 - r.left,
          y = (f[0].y + f[1].y) / 2 - r.top;
        pinch = {
          d: Math.max(20, Math.hypot(f[0].x - f[1].x, f[0].y - f[1].y)),
          k: view.k,
          wx: (x - view.x) / view.k,
          wy: (y - view.y) / view.k,
        };
      }
    };
    vp.addEventListener("pointerdown", function (e) {
      if (!Object.keys(down).length) moved = false;
      if (e.target.closest(".sk-bubble,.sk-zoom")) return;
      down[e.pointerId] = { x: e.clientX, y: e.clientY };
      grip();
    });
    window.addEventListener("pointermove", function (e) {
      if (!down[e.pointerId]) return;
      down[e.pointerId] = { x: e.clientX, y: e.clientY };
      if (pinch) {
        var f = Object.keys(down).map(function (i) {
            return down[i];
          }),
          r = vp.getBoundingClientRect();
        var X = (f[0].x + f[1].x) / 2 - r.left,
          Y = (f[0].y + f[1].y) / 2 - r.top;
        moved = true;
        zoomTo((pinch.k * Math.hypot(f[0].x - f[1].x, f[0].y - f[1].y)) / pinch.d, X, Y);
        view.x = X - pinch.wx * view.k;
        view.y = Y - pinch.wy * view.k;
        place();
        return;
      }
      if (!drag) return;
      var dx = e.clientX - drag.x,
        dy = e.clientY - drag.y;
      if (!moved && Math.hypot(dx, dy) < 6) return;
      moved = true;
      vp.classList.add("is-drag");
      view.x = drag.vx + dx;
      view.y = drag.vy + dy;
      fitted = false;
      place();
    });
    var end = function (e) {
      if (!down[e.pointerId]) return;
      delete down[e.pointerId];
      grip();
      if (!drag) {
        vp.classList.remove("is-drag");
        setTimeout(function () {
          moved = false;
        }, 0);
      }
    };
    window.addEventListener("pointerup", end);
    window.addEventListener("pointercancel", end);
    /* two fingers on a trackpad, or a mouse wheel, move the map. Pinching, or Ctrl or Cmd with the wheel, zooms. A bubble scrolls by itself */
    vp.addEventListener(
      "wheel",
      function (e) {
        var far = e.ctrlKey || e.metaKey;
        if (!far && e.target.closest(".sk-bubble")) return;
        e.preventDefault();
        var r = vp.getBoundingClientRect(),
          step = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? vp.clientHeight : 1;
        if (far) zoom(Math.exp(-Math.max(-60, Math.min(60, e.deltaY * step)) * 0.006), e.clientX - r.left, e.clientY - r.top);
        else {
          view.x -= e.deltaX * step;
          view.y -= e.deltaY * step;
          fitted = false;
          place();
        }
      },
      { passive: false },
    );
    /* Safari on a Mac reports a trackpad pinch in its own way */
    var from0 = 1;
    vp.addEventListener("gesturestart", function (e) {
      e.preventDefault();
      from0 = 1;
    });
    vp.addEventListener("gesturechange", function (e) {
      e.preventDefault();
      if (Object.keys(down).length > 1) return;
      var r = vp.getBoundingClientRect();
      zoom(e.scale / from0, e.clientX - r.left, e.clientY - r.top);
      from0 = e.scale;
    });
    /* keep the bubble above the keyboard of a phone */
    if (window.visualViewport) {
      var kb = function () {
        var v = window.visualViewport,
          gap = window.innerHeight - v.height - v.offsetTop;
        el.style.setProperty("--kb", (v.scale === 1 && gap > 80 ? Math.round(gap) : 0) + "px");
      };
      window.visualViewport.addEventListener("resize", kb);
      window.visualViewport.addEventListener("scroll", kb);
    }
    render();
    fit();
    save();
    if (key) {
      /* the last visit ends when the page is hidden or closed */
      window.addEventListener("pagehide", save);
      document.addEventListener("visibilitychange", function () {
        if (document.hidden) save();
      });
      window.addEventListener("storage", function (e) {
        if (e.key === key || e.key === null) adopt();
      });
    }
    /* eggs that were finished while nobody looked hatch now */
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden && waiting && !open && !news) render();
    });
    if (window.ResizeObserver)
      new ResizeObserver(function () {
        if (fitted) fit();
        else place();
      }).observe(vp);
    /* stay: keep looking at this part of the map, also when what comes next is somewhere else */
    return {
      update: update,
      stay: function () {
        fitted = false;
      },
    };
  }
  var part = function (fn) {
    return function (el) {
      el.classList.add("sk");
      fn.apply(null, arguments);
    };
  };
  window.Nextlings = {
    logo: LOGO,
    shapes: { egg: EGG, crack: CRACK, foot: FOOT },
    sample: SAMPLE,
    statuses: statuses,
    changes: changes,
    next: next,
    /* the words Chief uses for one entry of next(): what to do, and why */
    nextText: function (p, entry) {
      return { title: nextTitle(p, entry) + ": " + entry.task.title, why: nextWhy(p, entry) };
    },
    Workspace: mount,
    AgentSticker: function (el, id, size) {
      el.innerHTML = sticker(id, size);
    },
    AgentRail: part(function (el, p, sel) {
      p = p || SAMPLE;
      el.innerHTML = '<div class="sk-agents">' + railHTML(p, sel, statuses(p)) + "</div>";
    }),
    RoadmapTask: part(function (el, t, s, fresh) {
      el.innerHTML = taskHTML(t, s, "", fresh);
    }),
    SpeechBubble: part(function (el, id, p) {
      p = p || SAMPLE;
      p.tasks.forEach(function (t) {
        t.old = t.done;
      });
      el.innerHTML =
        '<section class="sk-bubble">' +
        bubbleHTML(
          p,
          p.tasks.filter(function (t) {
            return t.id === id;
          })[0],
          statuses(p),
        ) +
        "</section>";
    }),
    GlyphGround: part(function (el) {
      el.innerHTML = ground();
    }),
  };
})();
