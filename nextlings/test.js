/* The timed test. Nothing leaves this page. On the website (data-visit) anyone can try it: the page picks the order and shows the times at the end.
   In the file for a round with invited people (tests/timed/) everybody gets a number, answers a few questions and copies a result with a code */
/* A short code over the whole result. If a number or a word changes on the way, the code no longer fits */
function resultCode(text) {
  var t = String(text).replace(/\s+/g, ""),
    a = 0xdeadbeef,
    b = 0x41c6ce57;
  for (var i = 0; i < t.length; i++) {
    var c = t.charCodeAt(i);
    a = Math.imul(a ^ c, 2654435761);
    b = Math.imul(b ^ c, 1597334677);
  }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return ((b >>> 0).toString(36) + (a >>> 0).toString(36)).toUpperCase();
}
(function () {
  var N = window.Nextlings,
    R = window.NextlingsReader,
    D = window.TEST,
    main = document.getElementById("main"),
    visit = main.hasAttribute("data-visit"),
    S = { number: +location.hash.slice(1) || 0, used: "", ai: "", parts: [], left: 0, away: 0, id: Math.random().toString(36).slice(2, 8) },
    part = 0,
    gone = 0;
  var esc = function (t) {
      return String(t).replace(/[&<>"]/g, function (c) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
      });
    },
    $ = function (q) {
      return main.querySelector(q);
    },
    all = function (q) {
      return [].slice.call(main.querySelectorAll(q));
    };
  if (!D.groups[S.number]) S.number = 0;
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      if (S.running) {
        S.left++;
        gone = Date.now();
      }
    } else if (gone) {
      var s = Math.round((Date.now() - gone) / 1000),
        r = S.parts[S.parts.length - 1];
      S.away += s;
      if (S.running && r) r.away[r.times.length] = (r.away[r.times.length] || 0) + s;
      gone = 0;
    }
  });
  function card(html) {
    S.running = false;
    main.innerHTML = '<main class="card">' + html + "</main>";
    var h = $("h1");
    h.tabIndex = -1;
    h.style.outline = "none";
    h.focus();
  }
  function choice(name, list) {
    return (
      '<div class="pick" role="group" data-name="' +
      name +
      '">' +
      list
        .map(function (x) {
          return (
            '<button type="button" aria-pressed="' + (String(S[name]) === String(x[0])) + '" data-v="' + x[0] + '">' + x[1] + "</button>"
          );
        })
        .join("") +
      "</div>"
    );
  }
  function choices(done) {
    all(".pick").forEach(function (g) {
      g.addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (!b) return;
        S[g.dataset.name] = g.dataset.name === "number" ? +b.dataset.v : b.dataset.v;
        [].forEach.call(g.children, function (c) {
          c.setAttribute("aria-pressed", c === b);
        });
        done();
      });
    });
  }
  function start() {
    if (visit) {
      S.number = 1 + Math.floor(Math.random() * 4);
      card(
        '<h1>Chats or a map?</h1><p>Find your next step twice: once in six AI chats, once on a map. You get two made-up projects and four questions about each. The page keeps the time. It takes about 3 minutes and works best on a computer.</p><p>Nothing is saved or sent. Which one comes first is chosen by chance.</p><button type="button" class="big">Go on</button><p style="margin-top:16px"><a href="index.html">Back to Nextlings</a></p>',
      );
      $(".big").onclick = before;
      return;
    }
    card(
      "<h1>A small test, about 5 minutes</h1><p>You get two made-up projects. In each one an AI has worked in six chats. Once you see the chats, and once you see a map of the project.</p><p>Each time you answer the same four kinds of questions. The page keeps the time. Work at your normal speed, in one go, and stay on this page until the end. A wrong answer is fine: the test is about the page, not about you.</p>" +
        "<h2>Which number did you get?</h2>" +
        choice("number", [
          [1, "1"],
          [2, "2"],
          [3, "3"],
          [4, "4"],
        ]) +
        "<h2>Have you used Nextlings before?</h2>" +
        choice("used", [
          ["no", "No"],
          ["yes", "Yes"],
        ]) +
        "<h2>How often do you work with AI chats?</h2>" +
        choice("ai", [
          ["every week", "Every week"],
          ["sometimes", "Sometimes"],
          ["never", "Never"],
        ]) +
        '<button type="button" class="big" disabled>Go on</button>',
    );
    var go = $(".big"),
      ready = function () {
        go.disabled = !(S.number && S.used && S.ai);
      };
    choices(ready);
    ready();
    go.onclick = before;
  }
  function before() {
    var g = D.groups[S.number][part],
      p = D[g[1]],
      map = g[0] === "map";
    card(
      "<h1>" +
        (part ? "Part two" : "Part one") +
        ": " +
        (map ? "a map" : "six chats") +
        "</h1><p>The project is called <b>" +
        esc(p.name) +
        "</b>. You started it, and you come back after a break.</p>" +
        (map
          ? "<p>You see a map of the whole project. At the top is what comes next. Every box is one piece of work. Click on one to read more, and drag the map to move it.</p>"
          : "<p>You see the six chats of the project, as in any AI app. Click on a chat to read it. The newest message is at the bottom.</p>") +
        '<p>The question is at the top, with four answers. Look until you are sure, then click your answer. There are four questions.</p><p><b>The time starts when you click.</b></p><button type="button" class="big">Start</button>',
    );
    $(".big").onclick = function () {
      run(g[0], p);
    };
  }
  function run(way, p) {
    var q = 0,
      r = { way: way, project: p.name, times: [], right: [], picked: [], away: [0, 0, 0, 0] },
      t0;
    S.parts.push(r);
    S.running = true;
    if (!S.from) S.from = Date.now();
    main.innerHTML =
      '<section class="ask" aria-label="Question"><div><b></b><p></p></div><div class="pick"></div></section><div class="work"><div></div></div>';
    var box = $(".work>div");
    if (way === "map") {
      var c = R.chat("A", p.map, Date.now());
      c.folder = p.name;
      N.Workspace(box, R.people([c], N.sample.agents), { replay: true });
    } else {
      box.className = "chats";
      box.innerHTML =
        '<nav aria-label="Chats"><h1>' +
        esc(p.name) +
        "</h1>" +
        p.chats
          .map(function (c, i) {
            return '<button type="button" data-c="' + i + '">' + esc(c[0]) + "</button>";
          })
          .join("") +
        '</nav><main class="log" tabindex="0" aria-label="The chat"></main>';
      var show = function (i) {
        all("nav button").forEach(function (b, k) {
          b.setAttribute("aria-pressed", k === i);
        });
        var l = $(".log");
        l.innerHTML =
          "<div>" +
          p.chats[i][1]
            .map(function (m) {
              return '<p class="' + m[0] + '">' + esc(m[1]) + "</p>";
            })
            .join("") +
          "</div>";
        l.scrollTop = l.scrollHeight;
      };
      $("nav").addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (b) show(+b.dataset.c);
      });
      show(0);
    }
    var next = function () {
      var x = p.questions[q];
      $(".ask b").textContent = "Question " + (q + 1) + " of " + p.questions.length;
      $(".ask p").textContent = x[0];
      $(".ask .pick").innerHTML = x[1]
        .map(function (a, i) {
          return '<button type="button" data-v="' + i + '">' + esc(a) + "</button>";
        })
        .join("");
      t0 = performance.now();
    };
    $(".ask .pick").addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      var v = +b.dataset.v,
        x = p.questions[q];
      r.times.push(Math.round((performance.now() - t0) / 100) / 10);
      r.right.push(v === x[2] ? 1 : 0);
      r.picked.push(v + 1);
      if (++q < p.questions.length) next();
      else if (++part < 2) before();
      else {
        S.to = Date.now();
        if (visit) own();
        else last();
      }
    });
    next();
  }
  function last() {
    card(
      "<h1>Two last questions</h1><h2>Which one was easier for you?</h2>" +
        choice("easier", [
          ["the chats", "The chats"],
          ["the map", "The map"],
          ["no difference", "No difference"],
        ]) +
        '<h2><label for="words">When did the map help you, or annoy you?</label></h2><textarea id="words" maxlength="900" placeholder="A sentence is enough"></textarea>' +
        "<h2>May a sentence of yours be used in an article, without your name?</h2>" +
        choice("quote", [
          ["yes", "Yes"],
          ["no", "No"],
        ]) +
        '<button type="button" class="big" disabled>Show my result</button>',
    );
    var go = $(".big");
    choices(function () {
      go.disabled = !(S.easier && S.quote);
    });
    go.onclick = function () {
      S.words = $("#words").value.trim().replace(/\s+/g, " ");
      end();
    };
  }
  function own() {
    var row = function (w, n, all8) {
      var x = S.parts.filter(function (q) {
        return q.way === w;
      })[0];
      return (
        '<tr><th scope="row">' +
        n +
        "</th><td>" +
        sum(x.times) +
        " seconds</td><td>" +
        sum(x.right) +
        " of 4</td><td>" +
        all8 +
        "</td></tr>"
      );
    };
    card(
      '<h1>Your times</h1><table><thead><tr><td></td><th scope="col">You</th><th scope="col">Right</th><th scope="col">Eight people</th></tr></thead><tbody>' +
        row("chats", "Six chats", "94.6 seconds") +
        row("map", "The map", "47.9 seconds") +
        '</tbody></table><p>The last column is the average of a small round on 29 December 2026. <a href="https://github.com/juan-dm/nextlings/tree/main/tests/timed">All eight results</a></p><p>You may be faster in the second part, because you know the questions by then. That is why half of the eight people started with the map.</p><p><a href="your-map.html">Map your own project</a> &nbsp; <a href="index.html">Back to Nextlings</a></p>',
    );
  }
  function sum(l) {
    return (
      Math.round(
        l.reduce(function (a, b) {
          return a + b;
        }, 0) * 10,
      ) / 10
    );
  }
  function result() {
    var line = function (r) {
      return (
        (r.way === "map" ? "Map" : "Chats") +
        " (" +
        r.project +
        "): " +
        sum(r.right) +
        " of " +
        r.right.length +
        " right, " +
        sum(r.times) +
        " seconds"
      );
    };
    var t =
      "NEXTLINGS TEST\n" +
      S.parts.map(line).join("\n") +
      "\nEasier: " +
      S.easier +
      "\nWords: " +
      (S.words || "none") +
      "\n\nDATA " +
      JSON.stringify({
        v: 2,
        id: S.id,
        from: new Date(S.from).toISOString().slice(0, 19),
        to: new Date(S.to).toISOString().slice(0, 19),
        number: S.number,
        used: S.used,
        ai: S.ai,
        easier: S.easier,
        quote: S.quote,
        left: S.left,
        away: S.away,
        wide: innerWidth,
        parts: S.parts,
        words: S.words,
      }) +
      " END";
    return t + "\nCODE " + resultCode(t);
  }
  function end() {
    card(
      '<h1>Thank you!</h1><p>This is your result. It has no name in it, and nothing was sent. Copy it and send it to the person who gave you this test.</p><p>Please send the whole text just as it is. The code at the end shows if something in it was changed.</p><textarea id="out" readonly></textarea><button type="button" class="big">Copy my result</button><p id="said" role="status" style="margin-top:10px"></p>',
    );
    var o = $("#out");
    o.value = result();
    $(".big").onclick = function () {
      var ok = function () {
          $("#said").textContent = "Copied. Now paste it in a message.";
        },
        old = function () {
          o.focus();
          o.select();
          if (document.execCommand("copy")) ok();
          else $("#said").textContent = "I could not copy it. Select the text and copy it yourself.";
        };
      if (navigator.clipboard) navigator.clipboard.writeText(o.value).then(ok, old);
      else old();
    };
  }
  start();
})();
