/* Your own map: the messages people copy, reading what their AI wrote, and putting several chats on one map.
   The map comes from a file in the project folder that the AI keeps up to date (setup), or from a pasted answer (MESSAGE).
   Plain text in, plain data out. Nothing in a pasted answer is ever run, and every text is escaped where it is shown (bundle.js) */
(function (root) {
  /* the nests. The AI names the ones that fit the project (NESTS). These five are for apps and websites, and for maps without that line */
  var STAGES = ["Plan", "Design", "Build", "Test", "Launch"],
    /* `make` was called `code` until the nests could be anything. Older maps still say it */
    WHO = { plan: "planner", design: "designer", make: "builder", code: "builder", check: "checker", people: "scout" },
    STATUS = ["done", "working", "needs me", "stuck", "not started", "later"],
    /* how far along a task is, for when two chats say something else about it (see pick) */
    RANK = { done: 5, stuck: 4, "needs me": 4, working: 3, "not started": 2, later: 1 },
    TOP = ["PROJECT", "GOAL", "NESTS", "CHAT", "MISSING"],
    ONE = [
      "STAGE",
      "STATUS",
      "KIND",
      "SAME AS",
      "AFTER",
      "NOTE",
      "DETAILS",
      "EVIDENCE",
      "RESULT",
      "QUESTION",
      "OPTIONS",
      "WHY",
      "SUGGESTION",
      "BECAUSE",
      "CAREFUL",
      "PROBLEM",
      "TRIED",
      "WAY OUT",
    ],
    MANY = ["CHECKED", "NOT CHECKED"],
    MAX = { text: 100000, tasks: 40, chats: 12, nests: 8 };

  var MESSAGE = [
    "Please turn this chat into a map of my project. I will paste your answer into Nextlings, a small app that shows me what is done, what is happening, what is waiting for me, and the one thing to do next. The app reads your answer line by line, so the exact form matters.",
    "",
    "Only write the summary now. Do not continue the work, use tools or change any files.",
    "",
    "HOW TO WORK",
    "1. Go through the whole chat, from the first message to the last. If something changed along the way, use the latest version. Leave out ideas we dropped.",
    "2. Write down every real piece of work: finished, going on, waiting, stuck, still to come, or put off for later.",
    "3. For each one, find the place in the chat that shows its status.",
    "4. Work out which tasks really have to wait for other tasks.",
    "5. Fill in the form below. Before you answer, compare it once with the chat: is every status still true, is any open question missing, and does every task that needs me have a question?",
    "",
    "WHAT MAKES A GOOD MAP",
    '- A task is one result I would recognise and tick off, such as "Build the sign-in page". Small steps such as "read a file" or "fixed a typo" belong inside a task.',
    "- Most chats give 6 to 20 tasks. Use fewer for a short chat, and never more than 30. Never add tasks to fill the map.",
    "- Include the work that still has to happen, if we talked about it. A map with only finished tasks does not help me.",
    '- Be specific. Use the real names, numbers, choices and results from this chat. "Three of five testers could not find the save button" is good. "Testing went well" is not.',
    "- I may not be a programmer. Write short, plain sentences and explain any technical word you need.",
    "- Every open decision that needs me now gets its own task, with one clear question.",
    "- Keep one problem in one task. If something was built but does not work yet, it is one stuck task, not a done task plus a repair task. If the way out needs my yes, put it in WAY OUT and do not add a second task for that choice.",
    '- Each task must make sense on its own. Do not write "as said above" or "see task 3".',
    "",
    "BE HONEST",
    "- Use only what is in this chat. If you do not know something, leave that line out. A missing line is better than a guess.",
    "- If you can no longer see the start of this chat, say so in the MISSING line.",
    '- "done" means the chat shows it was finished. If you only planned it or said you would do it, it is not done.',
    "- Only list a check under CHECKED if it really happened. Say what was not checked.",
    "- Never include passwords, keys, home or email addresses, phone numbers, or private details about people. The web addresses of my project are fine.",
    "",
    "WHAT THE WORDS MEAN",
    "NESTS are the big steps of this project, from start to finish. The map draws one nest for each, and every task goes in one.",
    "  For an app, a website or other software, always use these five: Plan | Design | Build | Test | Launch",
    "  Plan = deciding what to make. Design = how it looks and works. Build = making it. Test = trying and checking it. Launch = putting it out and telling people.",
    '  For anything else, such as a trip, a book, a course or an event, choose 3 to 6 steps that fit this project, in the order they happen. Use words I would use myself, in our language, 1 or 2 short words each, 12 letters at most. A nest is a step in time, not a topic, and its name says what happens there. "Book" is good. "Prepare" and "Finish" say nothing.',
    "  The last nest is the moment it was all for, such as the journey, the party or the day the book is given. Keep that one, even if it has no task yet. Leave out any other step that has no work in it. If one step would hold far more tasks than the others, split it in two.",
    "STAGE, pick one: a name from your NESTS line, spelled the same.",
    "  A question belongs to the nest of the work that waits for the answer. A choice about the launch is Launch, not Plan.",
    "STATUS, pick one:",
    "  done = finished.",
    "  working = started, and you can go on without me.",
    "  needs me = I can answer, choose, try or approve this right now, and the work waits for that. If other work must be finished first, it is not started.",
    "  stuck = started, but something is broken or blocked and the usual way did not work.",
    "  not started = agreed or clearly needed, but nobody has begun.",
    "  later = a nice extra, or something I said can wait.",
    "KIND, pick one:",
    "  plan = deciding and writing. design = how it looks. make = building, writing code, or doing the work itself. check = testing and finding mistakes. people = asking, booking with or telling people.",
    "",
    "THE FORM",
    "Answer with one code block and nothing before or after it. Write every label exactly as shown, in English, with each value on one line. Write the values in the language we use in this chat. Put an empty line between tasks. Number the tasks 1, 2, 3 in the order they happen.",
    "",
    "NEXTLINGS MAP 2",
    "PROJECT: the name of the project, 4 words at most",
    "GOAL: what I want in the end, in one sentence",
    "NESTS: the big steps in order, with | between them",
    "CHAT: a name for this chat that I would recognise, 4 words at most",
    "MISSING: what you could not see or are unsure about (leave this line out if there is nothing)",
    "GIVEN: name | kind | what it is, in one sentence | numbers of the tasks that use it",
    "(one GIVEN line for each file, link, note, picture or list I gave you, 5 at most)",
    "",
    "TASK 1: a name that starts with a verb, 5 words at most",
    "STAGE: one name from the NESTS line",
    "STATUS: from the list",
    "KIND: one word from the list",
    "AFTER: numbers of the tasks that must be finished before this one can start (leave out if none)",
    "NOTE: the most useful thing to know now, in one sentence of 20 words at most",
    "DETAILS: 2 to 4 sentences on what was done or decided, why, and the result",
    "EVIDENCE: 5 to 15 words that show the status, copied exactly and in one piece from one message in this chat",
    "",
    "Add these only to a task that is done:",
    "RESULT: a web address where I can see it, only if one is in this chat",
    "CHECKED: one thing that was really checked, and how it went (repeat the line for more)",
    "NOT CHECKED: one thing nobody checked yet (repeat the line for more)",
    "",
    "Add these only to a task that needs me:",
    "QUESTION: one question I can answer without reading the chat again",
    "OPTIONS: the real choices, with | between them",
    "WHY: what my answer changes, in one sentence",
    'SUGGESTION: the option you would pick, written as a short answer such as "Yes, use the blue one"',
    "BECAUSE: your reason and the main downside, in one or two sentences",
    "CAREFUL: exactly what would happen, only if my yes deletes something, undoes work, costs money, or makes something public",
    "",
    "Add these only to a task that is stuck:",
    "PROBLEM: what went wrong, in plain words",
    "TRIED: what was already tried, and what happened",
    "WAY OUT: the next thing you would try, in 6 words at most",
    "",
    "END OF MAP",
    "",
    "EXAMPLE",
    "This example is made up. Copy its form, never its content.",
    "",
    "NEXTLINGS MAP 2",
    "PROJECT: Corner Bakery",
    "GOAL: Neighbours can order bread online and pick it up the next morning.",
    "NESTS: Plan | Design | Build | Test | Launch",
    "CHAT: Order page",
    "GIVEN: Price list | File | The prices of all 14 breads. | 1, 2",
    "",
    "TASK 1: Build the order page",
    "STAGE: Build",
    "STATUS: done",
    "KIND: code",
    "NOTE: Customers can pick bread and a pick-up time.",
    "DETAILS: The page shows all 14 breads with their prices. People choose a time between 7:00 and 11:00. We left out delivery because you have no driver.",
    "EVIDENCE: the order page works, I placed three test orders",
    "CHECKED: Three test orders arrived with the right total.",
    "NOT CHECKED: Ordering on a phone.",
    "",
    "TASK 2: Choose how people pay",
    "STAGE: Build",
    "STATUS: needs me",
    "KIND: plan",
    "AFTER: 1",
    "NOTE: The order page is ready, but nobody can pay yet.",
    "DETAILS: We compared paying online with paying in the shop. Paying online needs an account with a payment company, which takes about two days.",
    "EVIDENCE: do you want online payment or pay at pick-up?",
    "QUESTION: Should people pay online, or when they pick up their bread?",
    "OPTIONS: Pay at pick-up | Pay online | Offer both",
    "WHY: It decides whether the shop can open this week.",
    "SUGGESTION: Pay at pick-up",
    "BECAUSE: It works today and costs nothing. The downside is that some people may not come for their order.",
    "",
    "TASK 3: Send order emails",
    "STAGE: Build",
    "STATUS: stuck",
    "KIND: code",
    "AFTER: 1",
    "NOTE: The emails are written, but they do not arrive.",
    "DETAILS: Every order should send an email with the pick-up time. The text is finished. The email service refuses to send it.",
    "EVIDENCE: still error 550, the sender address is not verified",
    "PROBLEM: The email service does not trust the shop's address yet.",
    "TRIED: Sending again and using a new key. Both gave the same error.",
    "WAY OUT: Verify the shop's address",
    "",
    "END OF MAP",
    "",
    "Now write the map of our chat, in one code block, from NEXTLINGS MAP 2 to END OF MAP.",
  ].join("\n");

  /* for a project in a folder: sent once. The AI saves the rules next to the map, and from then on keeps the map true by itself */
  var part = function (a, b) {
      return MESSAGE.slice(MESSAGE.indexOf(a), MESSAGE.indexOf(b));
    },
    RULES = [
      "NEXTLINGS RULES",
      "The file .nextlings/map.js is a map of this project. The Nextlings page reads it live and shows me what is done, what is happening, what is waiting for me, and the one thing to do next. It reads the file line by line, so the exact form matters.",
      "",
      "THE FILE",
      "The first line is exactly nextlings(function(){/* and the last line is exactly */}) with the map in plain text between them. Never change those two lines, and never write */ inside the map.",
      "",
      "WHEN AND HOW TO UPDATE IT",
      "- Update the file in every turn in which something was finished, started, found, broken, decided, asked or dropped. Do it just before your final reply, and do not talk about it in that reply.",
      "- Before work that will take you more than about two minutes, first set its task to working, so I can see it. In a long turn, also update the file as soon as one task is finished or stuck, and not only at the end.",
      "- Be quick: put all changes in one edit, change nothing that is still true, and do not check the file again afterwards.",
      "- If your reply asks me something the work waits for, that task needs me, with the question in it. If I answered a question, that task no longer needs me.",
      "- Read the file again right before you change it, because other chats write in it too. Then change only the lines that are no longer true. Do not write the whole file again.",
      "- Keep the number and the name of a task, also when its status changes. Put a new task at the end, just above END OF MAP, with the next free number. Take a task out only if I dropped it.",
      "- When the status of a task changes, also update its NOTE, DETAILS and EVIDENCE, and take out the lines that belong to the old status.",
      "- Keep the NESTS line as it is. Change it only if the project itself changed so much that a step is missing or wrong. Then also correct the STAGE of every task that used the old name.",
      "- Leave the tasks of other chats alone, unless you worked on them or know that they changed.",
      "- Never more than 30 tasks. If there are more, join old finished ones. Setting up or updating this map is never a task.",
      '- CHAT NAMES: every chat has its own name, so I can find it. Name this chat after the work in it, such as "Contact page", never after this map, and keep that name. A name that is already in the file belongs to another chat, unless you gave it yourself earlier in this chat. If this chat takes over a task, put its name there.',
      "- There is one map, in the main folder of the project. Use that one, also when you work in a copy or a worktree.",
      "",
      part("WHAT MAKES A GOOD MAP", "THE FORM") + "THE FORM",
      "Write every label exactly as shown, in English, with each value on one line. Write the values in the language we use in our chat. Put an empty line between tasks.",
      "",
      part("NEXTLINGS MAP 2", "EXAMPLE")
        .replace(/CHAT: a name[^\n]*\n/, "")
        .replace("STAGE: one name", "CHAT: a name for the chat that works on it, 4 words at most. See CHAT NAMES\nSTAGE: one name")
        .trim(),
    ].join("\n"),
    /* while the app is only on this computer, it is copied into the project. A page may not load files from another folder everywhere */
    APP = [
      "live.js",
      "reader.js",
      "your-map.js",
      "your-map.css",
      "home.css",
      "favicon.svg",
      "design-system/tokens.css",
      "design-system/fonts/BebasNeue-Regular.woff2",
      "design-system/fonts/CourierPrime-Regular.woff2",
      "design-system/fonts/CourierPrime-Bold.woff2",
      "design-system/components/bundle.js",
      "design-system/components/bundle.css",
    ],
    setup = function (base) {
      var here = /^file:/.test(base) ? decodeURIComponent(base.replace(/^file:\/\//, "")) : "";
      return [
        "Please set up a live map of this project. I follow it in Nextlings, a small page that reads one file in this folder. From now on you keep that file true, so I never have to explain again where we are.",
        "",
        "Do these six things and nothing else:",
        "1. Save the text between the two lines of ===== word for word as .nextlings/rules.md in the main folder of this project.",
        "2. Write .nextlings/map.js as those rules say. Use this whole chat, and the plans, notes and to-do lists in the folder. If there is hardly anything yet, a map with one or two tasks is fine. If this chat has only just begun, write the values and the nests in the language of my notes.",
        "3. " +
          (here ? "Copy these files from " + here + " to .nextlings/app, in the same folders: " + APP.join(", ") + ". Then save" : "Save") +
          " these lines word for word as .nextlings/map.html:",
        "<!doctype html>",
        '<meta charset="utf-8">',
        "<meta http-equiv=\"Content-Security-Policy\" content=\"connect-src 'none'; form-action 'none'\">",
        "<title>Nextlings</title>",
        '<script src="' + (here ? "app/" : base) + 'live.js"></script>',
        "<body>Loading your map. If it stays like this, check your internet connection, or open this page in your web browser.",
        "4. Add the line below to the instruction file that you read by yourself at the start of every chat in this project. If there are such files for other AI apps too, add it there as well. If there is none, create the one your app reads. Keep everything else that is in it.",
        "Nextlings: keep the map in .nextlings/map.js (main project folder) true, as .nextlings/rules.md says. Before you start work that takes more than about two minutes, first set its task to working. When one of several tasks is finished or stuck, update the map right then, before you go on. And just before every final reply, if anything was finished, started, found, decided or asked. Do not mention it in the reply.",
        "5. If this project uses git, add .nextlings/ to .gitignore, so my map is not published with the code.",
        "6. Open .nextlings/map.html in my browser, if you can.",
        "",
        "Follow the line from step 4 in this chat too. When you are done, tell me in one sentence that the map is ready, and give me the full path of .nextlings/map.html on its own line, so I can open it.",
        "",
        "=====",
        RULES,
        "=====",
      ].join("\n");
    };

  function plain(v, n) {
    return String(v || "")
      .replace(/[\u0000-\u001F\u007F-\u009F\u2028\u2029]+/g, " ")
      .replace(/[\u200E\u200F\u202A-\u202E\u2066-\u2069]/g, "")
      .replace(/ +/g, " ")
      .trim()
      .slice(0, n || 600)
      .replace(/[\uD800-\uDBFF]$/, "");
  }
  function bare(v) {
    return String(v || "")
      .toLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu, " ")
      .trim();
  }
  function alike(a, b) {
    var x = bare(a).split(" "),
      y = bare(b).split(" "),
      n = x.filter(function (w) {
        return y.indexOf(w) > -1;
      }).length;
    return n / Math.max(x.length, y.length) >= 0.5;
  }
  function code(id) {
    return id.toUpperCase();
  }

  /* the names of the nests, from the line, or else from the tasks. Never fewer than two: then it is no path */
  function nests(line, tasks) {
    var clear = function (l) {
        return l
          .map(function (x) {
            return plain(x, 24).replace(/^\d+[.)]\s*/, "");
          })
          .filter(function (x, i, a) {
            return bare(x) && a.map(bare).indexOf(bare(x)) === i;
          })
          .slice(0, MAX.nests);
      },
      l = clear(String(line || "").split(/\||→|->|>/)),
      own;
    if (l.length < 2) {
      own = clear(
        tasks.map(function (t) {
          return t.STAGE || "";
        }),
      );
      l =
        own.length > 1 &&
        tasks.filter(function (t) {
          return find(STAGES, t.STAGE) < 0;
        }).length >
          tasks.length / 2
          ? own
          : STAGES;
    }
    return l.map(bare).join() === STAGES.map(bare).join() ? STAGES : l;
  }
  /* which nest a task means: the same name, or the same first word (“Build phase”) */
  function same(list, v) {
    return list.map(bare).indexOf(bare(v));
  }
  function find(list, v) {
    var a = list.map(bare),
      b = bare(v),
      i = same(list, v);
    return i > -1 || !b
      ? i
      : a
          .map(function (x) {
            return x.split(" ")[0];
          })
          .indexOf(b.split(" ")[0]);
  }
  /* several chats, one row of nests. The folder leads, else the first chat. A nest that only another chat has joins it when it holds a task,
    right after the one that comes before it in that chat */
  function join(list) {
    var out = list[0].nests.slice();
    list.slice(1).forEach(function (r) {
      r.nests.forEach(function (n, i) {
        if (
          same(out, n) > -1 ||
          !r.tasks.some(function (t) {
            return t.stage === i;
          }) ||
          out.length >= MAX.nests
        )
          return;
        for (var k = i - 1, at = -1; k >= 0 && at < 0; k--) at = same(out, r.nests[k]);
        out.splice(at + 1, 0, n);
      });
    });
    return out;
  }

  /* the form and the made-up bakery from our own message are nobody's project. People paste them along with the answer.
    They go out as a whole map, because their numbers would mix with the real ones */
  function ours(l) {
    var t = l.filter(function (x) {
        return /^TASK\b/i.test(x);
      }),
      n = l.filter(function (x) {
        return /^NOTE\s*:/i.test(x);
      });
    return (
      t.length > 0 &&
      t.length === n.length &&
      t.concat(n).every(function (x) {
        return MESSAGE.indexOf("\n" + x + "\n") > -1;
      })
    );
  }
  function lines(text) {
    var out = [],
      map = [],
      end = function () {
        if (!ours(map)) out = out.concat(map);
        map = [];
      };
    String(text || "")
      .slice(0, MAX.text)
      .split(/\r?\n/)
      .forEach(function (l) {
        l = l
          .replace(/^[\s>*`#•-]+/, "")
          .replace(/\*\*|`+$/g, "")
          .trim();
        map.push(l);
        if (/^END OF MAP/i.test(l)) end();
      });
    end();
    return out;
  }
  /* one answer -> what it says, line by line. Unknown lines are counted, never guessed */
  function read(text) {
    var out = { tasks: [], given: [], odd: 0, ended: false, isMessage: /WHAT MAKES A GOOD MAP/.test(text) && /HOW TO WORK/.test(text) },
      t = null,
      byN = {};
    lines(text).forEach(function (l) {
      if (!l || /^(NEXTLINGS MAP|text$|plaintext$|markdown$)/i.test(l)) return;
      if (/^END OF MAP/i.test(l)) {
        out.ended = true;
        t = null;
        return;
      }
      var m = l.match(/^TASK(?:\s+[A-Z]?(\d{1,3}))?\s*[:.]\s*(.+)$/i),
        k,
        v;
      if (m) {
        out.ended = false;
        t = { n: m[1] ? +m[1] : out.tasks.length + 1, title: plain(m[2], 90), checked: [], unchecked: [] };
        /* an AI that was cut off often repeats its last task when it goes on: the last version counts.
       But two chats that write at the same moment can pick the same number for different tasks: then both stay */
        if (byN[t.n] && !alike(byN[t.n].title, t.title)) {
          while (byN[t.n]) t.n++;
        }
        if (byN[t.n]) out.tasks[out.tasks.indexOf(byN[t.n])] = t;
        else if (out.tasks.length < MAX.tasks) out.tasks.push(t);
        else {
          out.odd++;
          t = null;
          return;
        }
        byN[t.n] = t;
        return;
      }
      m = l.match(/^([A-Za-z][A-Za-z ]{2,14}?)\s*:\s*(.*)$/);
      k = m && m[1].toUpperCase();
      if (!m || TOP.concat(ONE, MANY, "GIVEN").indexOf(k) < 0) {
        if (t || out.tasks.length) out.odd++;
        return;
      }
      v = plain(m[2], k === "DETAILS" ? 1500 : 600);
      if (!v || /^(none|n\/a|unknown|nothing|-)\.?$/i.test(v)) return;
      if (k === "GIVEN") {
        var g = v.split("|");
        out.given.push({
          name: plain(g[0], 80),
          kind: plain(g[1], 30) || "File",
          say: plain(g[2], 300),
          used: ((g[3] || "").match(/\b\d+\b/g) || []).map(Number),
        });
      } else if (TOP.indexOf(k) > -1) {
        if (!t) out[k] = v;
        else if (k === "CHAT") t.CHAT = v;
      } else if (!t) out.odd++;
      else if (k === "CHECKED") t.checked.push(v);
      else if (k === "NOT CHECKED") t.unchecked.push(v);
      else t[k] = v;
    });
    out.nests = nests(out.NESTS, out.tasks);
    out.tasks.forEach(function (t, i) {
      t.stage = find(out.nests, t.STAGE);
      /* a step that is not on the list: next to the task before it, and counted */
      if (t.stage < 0) {
        t.stage = out.nests === STAGES ? 2 : i ? out.tasks[i - 1].stage : 0;
        out.odd++;
      }
      var s = (t.STATUS || "").toLowerCase().replace(/[.\s]+$/, "");
      t.status =
        STATUS.filter(function (x) {
          return s === x || s.indexOf(x) === 0;
        })[0] || (/^needs/.test(s) ? "needs me" : /^(in progress|started)/.test(s) ? "working" : "");
      if (!t.status) {
        t.status = "not started";
        out.odd++;
      }
      t.by = WHO[bare(t.KIND).split(" ")[0]] || "planner";
      /* AFTER: 2, B4 -> own numbers, and codes of tasks from other chats */
      t.after = (t.AFTER || "").match(/\b[A-Za-z]?\d{1,3}\b/g) || [];
      t.same = ((t["SAME AS"] || "").match(/\b[A-Za-z]\d{1,3}\b/) || [""])[0].toLowerCase();
    });
    return out;
  }

  /* the same task keeps its id when a chat is read again. So answers stay with their question, and "Changed" works */
  function name(letter, tasks, old) {
    var left = (old || []).slice(),
      ids = [],
      top = left.reduce(function (m, o) {
        return Math.max(m, +o.id.slice(1));
      }, 0),
      low = letter.toLowerCase(),
      take = function (i, f) {
        var o =
          !ids[i] &&
          left.filter(function (o) {
            return f(o, tasks[i]);
          })[0];
        if (o) {
          ids[i] = o.id;
          left.splice(left.indexOf(o), 1);
        }
      },
      close = alike;
    [
      function (o, t) {
        return bare(o.title) === bare(t.title);
      },
      function (o, t) {
        return +o.id.slice(1) === t.n && close(o.title, t.title);
      },
      function (o, t) {
        return close(o.title, t.title);
      },
    ].forEach(function (f) {
      tasks.forEach(function (t, i) {
        take(i, f);
      });
    });
    var used = {};
    ids.forEach(function (x) {
      if (x) used[x] = 1;
    });
    (old || []).forEach(function (o) {
      used[o.id] = 1;
    });
    tasks.forEach(function (t, i) {
      if (ids[i]) return;
      var n = t.n;
      if (used[low + n]) n = ++top;
      while (used[low + n]) n++;
      ids[i] = low + n;
      used[ids[i]] = 1;
      top = Math.max(top, n);
    });
    return ids;
  }
  /* chat: {letter, at, text, ids}. Gives the chat back with ids for every task */
  function chat(letter, text, at, before) {
    var r = read(text),
      old = before
        ? read(before.text).tasks.map(function (t, i) {
            return { id: before.ids[i], title: t.title };
          })
        : [];
    return { letter: letter, at: at, text: String(text).slice(0, MAX.text), ids: name(letter, r.tasks, old) };
  }
  function letter(chats) {
    for (var i = 0; i < 26; i++) {
      var l = String.fromCharCode(65 + i);
      if (
        !chats.some(function (c) {
          return c.letter === l;
        })
      )
        return l;
    }
  }

  /* all chats -> one project for the map */
  function project(chats, agents) {
    var all = [],
      by = {},
      files = [],
      info = [],
      said = chats
        .map(function (c) {
          return { folder: c.folder, r: read(c.text) };
        })
        .filter(function (x) {
          return x.r.tasks.length;
        })
        .sort(function (a, b) {
          return !!b.folder - !!a.folder;
        })
        .map(function (x) {
          return x.r;
        }),
      stops = said.length ? join(said) : STAGES;
    chats.forEach(function (c) {
      var r = read(c.text),
        own = {},
        label = c.folder ? plain(c.folder, 40) : plain(r.CHAT, 40) || "Chat " + c.letter;
      info.push({
        letter: c.letter,
        name: label,
        live: !!c.folder,
        at: c.at,
        count: r.tasks.length,
        odd: r.odd,
        ended: r.ended,
        missing: r.MISSING || "",
        goal: r.GOAL || "",
        project: plain(r.PROJECT, 40),
      });
      r.tasks.forEach(function (t, i) {
        own[t.n] = c.ids[i];
        /* with too many nests, a task goes to the nearest one before it that is there */
        for (var k = t.stage, at = -1; k >= 0 && at < 0; k--) at = same(stops, r.nests[k]);
        t.stage = Math.max(0, at);
      });
      r.tasks.forEach(function (t, i) {
        t.id = c.ids[i];
        t.chat = (c.folder && plain(t.CHAT, 40)) || label;
        t.live = !!c.folder;
        t.at = c.at;
        t.needs = t.after
          .map(function (a) {
            return /^\d/.test(a) ? own[a] : a.toLowerCase();
          })
          .filter(Boolean);
        by[t.id] = t;
        all.push(t);
      });
      r.given.forEach(function (g) {
        var f = files.filter(function (f) {
            return bare(f.name) === bare(g.name);
          })[0],
          u = g.used
            .map(function (n) {
              return own[n];
            })
            .filter(Boolean);
        if (f) f.used = f.used.concat(u);
        else files.push({ id: "g" + files.length, name: g.name, kind: g.kind, say: g.say, used: u });
      });
    });
    /* the same piece of work in two chats is one task. Either the AI said so (SAME AS), or it has the very same name */
    var root = {},
      first = {};
    function top(id) {
      var seen = {};
      while (root[id] && !seen[id]) {
        seen[id] = 1;
        id = root[id];
      }
      return id;
    }
    all.forEach(function (t) {
      var k = bare(t.title),
        to = t.same && by[t.same] && t.same[0] !== t.id[0] ? t.same : first[k] && first[k][0] !== t.id[0] ? first[k] : "";
      if (to && top(to) !== t.id) root[t.id] = to;
      else if (!first[k]) first[k] = t.id;
    });
    /* the newest reading counts, because that AI saw what was on the map. But a chat that never heard the news does not undo it:
     "not started" and "later" never win from more, and "working" never wins from "done". What needs the person is never hidden */
    function pick(g) {
      var n = g.slice().sort(function (a, b) {
          return b.at - a.at;
        }),
        far = n.slice().sort(function (a, b) {
          return RANK[b.status] - RANK[a.status];
        })[0],
        w = n[0];
      return w.status === "not started" || w.status === "later" || (w.status === "working" && far.status === "done") ? far : w;
    }
    var groups = {},
      order = [];
    all.forEach(function (t) {
      var r = top(t.id);
      if (!groups[r]) {
        groups[r] = [];
        order.push(r);
      }
      groups[r].push(t);
    });
    var tasks = order.map(function (id) {
        var g = groups[id],
          w = pick(g),
          needs = [];
        g.forEach(function (t) {
          t.needs.forEach(function (n) {
            n = by[n] ? top(n) : "";
            if (n && n !== id && needs.indexOf(n) < 0) needs.push(n);
          });
        });
        return { id: id, w: w, g: g, needs: needs };
      }),
      node = {};
    tasks.forEach(function (t) {
      node[t.id] = t;
    });
    tasks.forEach(function (t) {
      /* the chat says it can go on or needs you now. Then an unfinished task before it does not hold it up */
      if (t.w.status !== "not started" && t.w.status !== "later")
        t.needs = t.needs.filter(function (n) {
          return node[n].w.status === "done";
        });
      /* something put off for later does not hold up the plan */
      t.needs = t.needs.filter(function (n) {
        return node[n].w.status !== "later";
      });
    });
    /* two tasks that wait for each other would both wait for ever: let go of the link that closes the circle */
    var state = {};
    (function () {
      function go(t) {
        state[t.id] = 1;
        t.needs = t.needs.filter(function (n) {
          if (state[n] === 1) return false;
          if (!state[n]) go(node[n]);
          return true;
        });
        state[t.id] = 2;
      }
      tasks.forEach(function (t) {
        if (!state[t.id]) go(t);
      });
    })();
    return {
      name:
        info
          .slice()
          .sort(function (a, b) {
            return b.at - a.at;
          })
          .map(function (c) {
            return c.project;
          })
          .filter(Boolean)[0] || "My project",
      agents: agents,
      chats: info,
      software: STAGES.every(function (n) {
        return same(stops, n) > -1;
      }),
      stops: stops.map(function (n) {
        return { name: n };
      }),
      context: files.map(function (f) {
        f.used = f.used.map(top).filter(function (x, i, a) {
          return a.indexOf(x) === i;
        });
        return f;
      }),
      tasks: tasks.map(function (x) {
        return make(x.id, x.w, x.g, x.needs);
      }),
    };
  }
  /* the chicks of the sample, for any project: they do more than software here, so they describe their work in general words.
    Designer and Builder sound like software. In any other project they are called Artist and Maker */
  var JOB = {
      planner: "plans the work",
      designer: "shapes the look",
      builder: "makes things",
      checker: "finds mistakes",
      scout: "talks to people",
    },
    NAME = { designer: "Artist", builder: "Maker" };
  function people(chats, agents) {
    var p = project(chats, []);
    p.agents = agents.map(function (a) {
      return { id: a.id, name: (!p.software && NAME[a.id]) || a.name, job: JOB[a.id] || a.job };
    });
    return p;
  }
  function make(id, t, g, needs) {
    var s = t.status,
      o = {
        id: id,
        stop: t.stage,
        by: t.by,
        title: t.title,
        say: t.NOTE || t.DETAILS || "Your AI wrote no note for this task.",
        state: s,
        needs: needs,
        chat: t.chat,
        live: t.live,
        thread: "chat:" + t.chat,
      },
      more = [];
    if (t.DETAILS) more.push(t.DETAILS);
    if (t.QUESTION && s !== "needs me") more.push("Open question: " + t.QUESTION);
    if (t.EVIDENCE) more.push("From the chat: “" + t.EVIDENCE.replace(/^["“']+|["”']+$/g, "") + "”");
    if (g.length > 1)
      more.push(
        g.some(function (x) {
          return x.status !== s;
        })
          ? "Your chats do not agree: " +
              g
                .map(function (x) {
                  return "“" + x.chat + "” says " + x.status;
                })
                .join(", ") +
              ". The map shows “" +
              s +
              "”."
          : "Also in: " +
              g
                .filter(function (x) {
                  return x !== t;
                })
                .map(function (x) {
                  return "“" + x.chat + "”";
                })
                .join(", ") +
              ".",
      );
    if (more.length) o.full = more.join("\n\n");
    if (s === "done") {
      o.done = true;
      o.viewed = true;
      if (t.checked.length || t.unchecked.length || t.RESULT)
        o.proof = {
          result: t.RESULT,
          checks: t.checked.map(function (c) {
            return { what: c, by: t.by };
          }),
          not: t.unchecked,
        };
    }
    if (s === "later") o.side = true;
    if (s === "needs me") {
      var list = (t.OPTIONS || "")
          .split("|")
          .map(function (x) {
            return plain(x, 120);
          })
          .filter(Boolean),
        yes = plain(t.SUGGESTION, 120) || list[0] || "Yes, go ahead",
        other = list.filter(function (x) {
          return bare(yes).indexOf(bare(x)) < 0 && bare(x).indexOf(bare(yes)) < 0;
        })[0];
      o.ask = {
        q: t.QUESTION || t.NOTE || "This needs you. Open the chat to see what it is.",
        yes: yes,
        then: "Paste your answer in the chat, then I can go on.",
        eg: other ? other.charAt(0).toLowerCase() + other.slice(1) : undefined,
      };
      if (t.WHY || t.BECAUSE || list.length > 1)
        o.ask.explain = {
          what: list.length > 1 ? "You can choose: " + list.join(" / ") + "." : "",
          why: t.WHY,
          pick: yes.replace(/\.$/, "") + "." + (t.BECAUSE ? " " + t.BECAUSE : ""),
        };
      if (t.CAREFUL) o.ask.sure = { text: t.CAREFUL, yes: "Yes, I am sure", own: "Careful: " + t.CAREFUL };
    }
    if (s === "stuck")
      o.stuck = {
        why: t.PROBLEM || t.NOTE || "I cannot go on.",
        tried: t.TRIED,
        fix: plain(t["WAY OUT"] || t.SUGGESTION, 80) || "Try another way",
        then: "Paste your answer in the chat, then I can go on.",
      };
    return o;
  }

  /* the message to copy. With chats on the map, it tells the AI what is there already. `again` is the letter of a chat that is read once more */
  function message(chats, again) {
    chats = chats || [];
    if (!chats.length) return MESSAGE;
    var p = project(chats, []),
      mine =
        again &&
        chats.filter(function (c) {
          return c.letter === again;
        })[0],
      add = "",
      word = function (t) {
        return t.state;
      };
    if (mine) {
      var r = read(mine.text);
      add +=
        "THIS CHAT IS ALREADY ON MY MAP\nThis is what you wrote last time:\n" +
        r.tasks
          .map(function (t, i) {
            var now = p.tasks.filter(function (x) {
              return x.id === mine.ids[i];
            })[0];
            return (
              mine.ids[i].slice(1) +
              " | " +
              t.status +
              " | " +
              t.title +
              (now && now.state !== t.status && now.chat !== plain(r.CHAT, 40)
                ? ' | my chat "' + now.chat + '" now says: ' + now.state
                : "")
            );
          })
          .join("\n") +
        "\n- Write the whole map of this chat again, with the status as it is now.\n- Keep the same number and the same name for the same task, also when its status changed.\n- Give a new task a new number that is not in this list. Leave out a task only if we dropped it.\n\n";
    }
    var rest = p.tasks.filter(function (t) {
      return !mine || t.id.charAt(0).toUpperCase() !== again;
    });
    if (rest.length)
      add +=
        "ALREADY ON MY MAP FROM MY OTHER CHATS\n" +
        rest
          .map(function (t) {
            return code(t.id) + " | " + word(t) + " | " + p.stops[t.stop].name + " | " + t.title;
          })
          .join("\n") +
        "\n- If this chat says nothing about a task in this list, leave that task out. It stays on my map by itself.\n- If this chat worked on the same piece of work, write the task and add this line under STATUS, with the right code: SAME AS: " +
        code(rest[0].id) +
        '\n- If the list already knows more than this chat, for example "done" while this chat still waits for it, leave the task out.\n- It is only the same when finishing one also finishes the other. A task that is only related, or a part of it, is a new task.\n- In AFTER you can also use these codes, if a task in this chat really has to wait for one of them.\n\n';
    add +=
      "Use these nests, so all my chats fit on one map. Add one only if a task fits in none of them: " +
      p.stops
        .map(function (s) {
          return s.name;
        })
        .join(" | ") +
      "\n";
    add += "Use this name for the project, unless I gave it a new name in this chat: " + p.name + "\n\n";
    var cut = MESSAGE.lastIndexOf("Now write the map");
    return MESSAGE.slice(0, cut) + add + MESSAGE.slice(cut);
  }
  /* ---- sharing a map. SHARE is the page that makes the link. publish.sh puts another address here in a test version. Empty: no button shows ---- */
  var SHARE = "https://nextlings.amplify.app/share.html";
  /* what may leave this computer: written again from what the map shows, so nothing else can come along.
    Left out: quotes from the chat, links to results, the goal, and what the AI was not sure of */
  var SHOW = ["NOTE", "DETAILS", "QUESTION", "OPTIONS", "WHY", "SUGGESTION", "BECAUSE", "CAREFUL", "PROBLEM", "TRIED", "WAY OUT"];
  function outline(c) {
    var r = read(c.text),
      own = {},
      l = ["NEXTLINGS MAP 2"],
      put = function (k, v) {
        if (v) l.push(k + ": " + v);
      };
    r.tasks.forEach(function (t, i) {
      own[t.n] = c.ids[i].slice(1);
    });
    put("PROJECT", plain(r.PROJECT, 40));
    put("NESTS", r.nests.join(" | "));
    put("CHAT", plain(r.CHAT, 40));
    r.given.forEach(function (g) {
      put(
        "GIVEN",
        [
          g.name,
          g.kind,
          g.say,
          g.used
            .map(function (n) {
              return own[n];
            })
            .filter(Boolean)
            .join(", "),
        ]
          .map(function (x) {
            return String(x).replace(/\|/g, "/");
          })
          .join(" | "),
      );
    });
    r.tasks.forEach(function (t, i) {
      l.push("");
      put("TASK " + c.ids[i].slice(1), t.title);
      put("CHAT", plain(t.CHAT, 40));
      put("STAGE", r.nests[t.stage]);
      put("STATUS", t.status);
      put(
        "KIND",
        Object.keys(WHO).filter(function (k) {
          return WHO[k] === t.by;
        })[0],
      );
      put("SAME AS", t.same.toUpperCase());
      put(
        "AFTER",
        t.after
          .map(function (a) {
            return /^\d/.test(a) ? own[a] : a.toUpperCase();
          })
          .filter(Boolean)
          .join(", "),
      );
      SHOW.forEach(function (k) {
        put(k, t[k]);
      });
      t.checked.forEach(function (v) {
        put("CHECKED", v);
      });
      t.unchecked.forEach(function (v) {
        put("NOT CHECKED", v);
      });
    });
    return l.concat("", "END OF MAP").join("\n");
  }
  /* the map travels to the page that makes the link behind the # of its address. Browsers never send that part to a website */
  function b64(u) {
    for (var s = "", i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192));
    return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function zip(text) {
    var u = new TextEncoder().encode(text);
    if (!root.CompressionStream) return Promise.resolve("0" + b64(u));
    return new Response(new Blob([u]).stream().pipeThrough(new CompressionStream("deflate-raw"))).arrayBuffer().then(function (a) {
      return "1" + b64(new Uint8Array(a));
    });
  }
  function unzip(s) {
    var u = Uint8Array.from(atob(s.slice(1).replace(/-/g, "+").replace(/_/g, "/")), function (c) {
      return c.charCodeAt(0);
    });
    if (s[0] === "0") return Promise.resolve(new TextDecoder().decode(u));
    /* a small address can unfold into something huge: stop when it is more than any map */
    var get = new Blob([u]).stream().pipeThrough(new DecompressionStream("deflate-raw")).getReader(),
      all = [],
      n = 0;
    return (function next() {
      return get.read().then(function (x) {
        if (x.done) return new Blob(all).text();
        n += x.value.length;
        if (n > 5e5) {
          get.cancel();
          throw new Error("too big");
        }
        all.push(x.value);
        return next();
      });
    })();
  }
  root.NextlingsReader = {
    SHARE: SHARE,
    outline: outline,
    zip: zip,
    unzip: unzip,
    setup: setup,
    APP: APP,
    short: function (v) {
      return plain(v, 40);
    },
    read: read,
    chat: chat,
    letter: letter,
    project: project,
    people: people,
    message: message,
    STATUS: STATUS,
    STAGES: STAGES,
    MAX: MAX,
  };
})(typeof window === "undefined" ? globalThis : window);
