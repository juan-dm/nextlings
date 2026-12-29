/* A real run, played again. The words of the map and of the chat come from a recording of 27 December 2026: a real AI got one answer,
   and kept the map file of a copy of this project while it worked. The same app as everywhere draws it. Only the waiting is shorter,
   the chat is drawn, and one side task has a clearer name. Nothing here is saved, copied or sent */
(function () {
  var N = window.Nextlings,
    R = window.NextlingsReader,
    $ = function (q) {
      return document.querySelector(q);
    };
  var MAP =
    'NEXTLINGS MAP 2\nPROJECT: Nextlings\nGOAL: Make a map that is useful for people who build with AI.\nNESTS: Plan | Design | Build | Test | Launch\nGIVEN: Contest rules | Link | What the entry needs: live site, public code, video and article. | 9, 12, 13, 14\nGIVEN: Build plan | Note | The tasks in order, approved on 26 December. | 1, 9, 12, 13, 14\n\nTASK 1: Choose the idea and name\nCHAT: Design the chicks\nSTAGE: Plan\nSTATUS: done\nKIND: plan\nNOTE: The name is Nextlings, and the map with "Next" leads.\nDETAILS: You chose one living map that shows what is done, what is happening and what comes next. The website and the sample come first, the desktop app later.\n\nTASK 2: Build the sample\nCHAT: Design the chicks\nSTAGE: Build\nSTATUS: done\nKIND: code\nNOTE: The sample works, with "Next", big projects and phones.\nDETAILS: Chief shows the one thing to do first and which chats are safe to close. The sample also handles long names, side tasks and big projects.\nCHECKED: 10 of 10 agreed situations for "Next" were right.\nNOT CHECKED: A real phone.\n\nTASK 3: Build the front page\nCHAT: Website and launch\nSTAGE: Build\nSTATUS: done\nKIND: design\nAFTER: 2\nNOTE: The top of the front page plays while you scroll.\nDETAILS: One egg follows the scroll and hatches at the end. You rejected the version you had to click, and you kept this one.\n\n@TASK 4@\n\nTASK 5: Choose the chicks\' accessories\nCHAT: Chick variations\nSTAGE: Design\nSTATUS: done\nKIND: design\nNOTE: The chicks stay as they are for now.\nDETAILS: Three simple versions with other accessories and eyes were ready. You decided to keep the current chicks.\n\nTASK 6: Map your own project\nCHAT: Website and launch\nSTAGE: Build\nSTATUS: done\nKIND: code\nAFTER: 2\nNOTE: The map follows a project folder by itself.\nDETAILS: At first the page did not open for you, because the app was in another folder. Now everything it needs is next to the map. The AI also shows its progress during long work, and your answers are copied with one click.\nCHECKED: The map opens for you, in Chrome, and in Safari\'s engine.\nCHECKED: Two AI tools kept a map of 28 tasks right, also during one long turn.\nNOT CHECKED: Firefox, a real phone, and a project of many weeks.\n\nTASK 7: Choose the cover picture\nCHAT: Website and launch\nSTAGE: Launch\nSTATUS: later\nKIND: design\nAFTER: 4, 5\nNOTE: Three covers are ready, but they show the old map.\nDETAILS: The pictures need to be made again once the look of the map is final.\n\nTASK 9: Put the site online\nCHAT: Website and launch\nSTAGE: Launch\nSTATUS: done\nKIND: code\nAFTER: 6\nNOTE: The website is live on AWS Amplify.\nDETAILS: It went to a test address first and then to the real one.\nRESULT: https://nextlings.amplify.app\nCHECKED: All 20 files online were the same as on the Mac.\nCHECKED: The front page, the sample and a map in a project folder work at the real address.\nNOT CHECKED: A real phone, and other browsers than Chrome.\n\nTASK 12: Make the code public\nCHAT: Website and launch\nSTAGE: Launch\nSTATUS: not started\nKIND: check\nAFTER: 13\nNOTE: The contest asks for this, so it comes right before you submit.\n\nTASK 13: Make the video\nCHAT: Website and launch\nSTAGE: Launch\nSTATUS: working\nKIND: design\nAFTER: 9\nNOTE: The script comes first, then the recording.\nDETAILS: It is a story with a real demo. It must be under 3 minutes and show the product working.\n\nTASK 14: Write the article and submit\nSTAGE: Launch\nSTATUS: not started\nKIND: plan\nAFTER: 12, 13\nNOTE: Submit before 16 January 2027.\nDETAILS: The article links to the site, the code and the video.\n\nTASK 15: Build the desktop app\nSTAGE: Build\nSTATUS: later\nKIND: code\nNOTE: Comes after the website. The floating chick already passed its test.\n\nTASK 16: Fit other kinds of projects\nCHAT: Website and launch\nSTAGE: Build\nSTATUS: done\nKIND: code\nAFTER: 6\nNOTE: The AI now picks 3 to 6 nests that fit the project.\nDETAILS: A trip got Plan, Book and Pack. A cookbook got Recipes, Photos, Print and Gift. Apps and websites keep the same five nests, and old maps still work.\nCHECKED: Two AI tools made good maps of a trip, a wedding, a cookbook and a website.\nCHECKED: All old checks and 29 new ones pass.\nNOT CHECKED: A project that runs for weeks.\n\nTASK 17: Publish the flexible nests\nCHAT: Website and launch\nSTAGE: Launch\nSTATUS: done\nKIND: code\nAFTER: 9, 16\nNOTE: The new version is on the website.\nDETAILS: First the weak points were fixed. The last nest is now the moment it was all for, such as Travel. Designer and Builder are called Artist and Maker when the project is not software.\nRESULT: https://nextlings.amplify.app\nCHECKED: All 25 checks pass at the real address.\nCHECKED: A wedding with 20 tasks and a house move stayed right over several chats.\nNOT CHECKED: A real phone, and a project that runs for weeks.\n\nTASK 18: Update the website text\nCHAT: Website and launch\nSTAGE: Launch\nSTATUS: done\nKIND: make\nAFTER: 17\nNOTE: The new text is on the website.\nDETAILS: The text now says that the steps fit any project, and that on your own map you still paste your answer in the chat. The design did not change.\nRESULT: https://nextlings.amplify.app\nCHECKED: All 25 checks pass at the real address.\n\nTASK 19: Test a share button\nCHAT: Share and show the map\nSTAGE: Build\nSTATUS: working\nKIND: make\nAFTER: 22\nNOTE: A button that gives you a link to show your map to someone else.\nDETAILS: Nothing is saved online unless you press it and say yes twice. If the test fails, the button is dropped.\n\nTASK 20: Let other people try it\nCHAT: Share and show the map\nSTAGE: Test\nSTATUS: later\nKIND: people\nAFTER: 9\nNOTE: They map a project of their own and say what worked and what did not.\n\nTASK 22: Show the real map online\nCHAT: Share and show the map\nSTAGE: Build\nSTATUS: done\nKIND: make\nAFTER: 9\nNOTE: You are looking at it.\nDETAILS: The sample is made up. This page shows the map that the AI kept while it built Nextlings. Private details were taken out first.\n\nEND OF MAP';
  /* the one task that changed in the map file: before, during and after the work */
  var ASKS =
      "TASK 4: Make the map look calmer\nCHAT: Map page polish\nSTAGE: Design\nSTATUS: needs me\nKIND: design\nAFTER: 2\nNOTE: The map has a plain font and less decoration, and waits for your opinion.\nDETAILS: You found the map page not clean enough. The tree and chicks stayed the same. The font is plain, the symbols behind the map are gone, and only tasks that need you are white.\nQUESTION: Is the calmer look of the map right?\nOPTIONS: Yes, keep it | Change something | Go back to the old look\nWHY: The cover and the scroll film need new pictures once the look is final.\nSUGGESTION: Yes, keep it\nBECAUSE: It is easier to read. The downside is that it looks less like the comic front page.",
    WORKS =
      "TASK 4: Make the map look calmer\nCHAT: Map page polish\nSTAGE: Design\nSTATUS: working\nKIND: design\nAFTER: 2\nNOTE: You approved the calmer look, and it is being checked in five window sizes.\nDETAILS: You found the map page not clean enough. The tree and chicks stayed the same. The font is plain, the symbols behind the map are gone, and only tasks that need you are white. You chose to keep it.",
    DONE =
      "TASK 4: Make the map look calmer\nCHAT: Map page polish\nSTAGE: Design\nSTATUS: done\nKIND: design\nAFTER: 2\nNOTE: You kept the calmer look, and it passed the check in five window sizes.\nDETAILS: You found the map page not clean enough. The tree and chicks stayed the same. The font is plain, the symbols behind the map are gone, and only tasks that need you are white. You chose to keep it.\nEVIDENCE: My answer: Yes, keep it\nCHECKED: In five window sizes no cards overlapped and the page was not too wide.\nNOT CHECKED: A real phone.";
  var project = function (task) {
    var c = R.chat("A", MAP.replace("@TASK 4@", task), Date.UTC(2026, 11, 27, 12));
    c.folder = "Nextlings";
    return R.people([c], N.sample.agents);
  };

  /* what happens: [second on this page, real second since the answer was pasted, what]. The real times come from the recording */
  var ANSWER =
    "About “Make the map look calmer”.\nYou asked: Is the calmer look of the map right?\n\nMy answer: Yes, keep it\n\nPlease go on with this.";
  var PLAY = [
      [
        0,
        null,
        function () {
          say("ai", "Is the calmer map look right, yes or no?");
        },
      ],
      [
        1.4,
        null,
        function () {
          press("[data-next]");
        },
      ],
      [
        3.7,
        null,
        function () {
          press("[data-act=yes]");
        },
      ],
      [
        5.6,
        null,
        function () {
          press("[data-copy]");
        },
      ],
      [
        6.7,
        0,
        function () {
          shut();
          say("me", ANSWER);
        },
      ],
      [
        7.7,
        8,
        function () {
          step("Writes in the map file: working on it");
          change(WORKS);
        },
      ],
      [
        9.1,
        8.5,
        function () {
          step("Checks the map in five window sizes");
        },
      ],
      [
        10.9,
        23.7,
        function () {
          step("Looks at the five pictures");
        },
      ],
      [
        12.4,
        31.3,
        function () {
          step("Writes in the map file: done, and what was checked");
          change(DONE);
        },
      ],
      [
        15.2,
        38.8,
        function () {
          say("ai", "The calmer look passed in all five sizes, but no real phone was tried.");
        },
      ],
      [
        16.6,
        null,
        function () {
          end();
        },
      ],
    ],
    LAST = PLAY[PLAY.length - 1][0],
    calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  var chat = $("#chat"),
    box = $("#map"),
    hand = $("#hand"),
    clock = $("#clock"),
    go = $("#go"),
    screen,
    at,
    next,
    running = false,
    last = 0,
    frame = 0,
    late = [];
  function add(cls, text) {
    var e = document.createElement("p");
    e.className = cls;
    e.textContent = text;
    chat.appendChild(e);
    chat.scrollTop = chat.scrollHeight;
  }
  function say(who, text) {
    add(who, text);
  }
  function step(text) {
    add("step", text);
  }
  function find(q) {
    return [].slice.call(box.querySelectorAll(q)).filter(function (e) {
      return e.offsetParent;
    })[0];
  }
  /* the hand goes to a button of the real map and presses it */
  function press(q) {
    var e = find(q);
    if (!e) return;
    var b = e.getBoundingClientRect(),
      o = box.getBoundingClientRect();
    hand.style.transform = "translate(" + (b.left - o.left + b.width * 0.6) + "px," + (b.top - o.top + b.height * 0.6) + "px)";
    hand.classList.add("on");
    late.push(
      setTimeout(function () {
        hand.classList.add("down");
      }, 620),
      setTimeout(function () {
        hand.classList.remove("down");
        e.click();
        screen.stay();
      }, 820),
    );
  }
  function shut() {
    hand.classList.remove("on");
    box.firstChild.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
  }
  function change(task) {
    screen.stay();
    screen.update(project(task));
  }
  function end() {
    running = false;
    hand.classList.remove("on");
    $("#end").hidden = false;
    chat.scrollTop = chat.scrollHeight;
    label();
  }
  function label() {
    go.textContent = running ? "Pause" : at >= LAST ? "Play again" : at > 0 ? "Go on" : "Play";
  }
  function time() {
    /* between two moments the real clock runs evenly */
    var a = null,
      b = null;
    PLAY.forEach(function (m) {
      if (m[1] === null) return;
      if (m[0] <= at) a = m;
      else if (!b) b = m;
    });
    var s = !a ? 0 : !b ? a[1] : a[1] + ((b[1] - a[1]) * (at - a[0])) / (b[0] - a[0]);
    clock.textContent = "Real time 0:" + (s < 10 ? "0" : "") + Math.floor(s);
  }
  function reset() {
    late.forEach(clearTimeout);
    late = [];
    at = 0;
    next = 0;
    chat.innerHTML = "";
    $("#end").hidden = true;
    hand.className = "hand";
    hand.style.transform = "";
    box.innerHTML = "";
    var e = document.createElement("div");
    box.appendChild(e);
    screen = N.Workspace(e, project(ASKS), { replay: true });
    time();
  }
  function tick(t) {
    if (!running) return;
    /* a window that was away does not jump ahead */
    at += Math.min(0.1, (t - last) / 1000);
    last = t;
    while (next < PLAY.length && PLAY[next][0] <= at) PLAY[next++][2]();
    time();
    frame = requestAnimationFrame(tick);
  }
  function play() {
    running = true;
    last = performance.now();
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(tick);
    label();
  }
  go.addEventListener("click", function () {
    if (running) {
      running = false;
      label();
    } else {
      if (at >= LAST) reset();
      play();
    }
  });
  $("#again").addEventListener("click", function () {
    reset();
    play();
    go.focus({ preventScroll: true });
  });
  document.querySelector("[data-logo]").innerHTML = N.logo;
  reset();
  label();
  /* whoever asks for less movement starts it by hand */
  if (!calm) document.fonts.ready.then(play);
  else PLAY[next++][2]();
})();
