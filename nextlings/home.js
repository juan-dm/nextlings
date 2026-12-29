/* The front page uses the real chicks, the real map and the real order from the sample */
(function () {
  var N = window.Nextlings,
    $ = function (q) {
      return document.querySelector(q);
    },
    all = function (q) {
      return Array.prototype.slice.call(document.querySelectorAll(q));
    };
  var S = N.sample,
    name = function (id) {
      return S.agents.filter(function (a) {
        return a.id === id;
      })[0].name;
    };
  all("[data-logo]").forEach(function (e) {
    e.innerHTML = N.logo;
  });
  all("[data-chick]").forEach(function (e) {
    N.AgentSticker(e, e.dataset.chick, +e.dataset.size);
  });
  all("[data-ground]").forEach(function (e) {
    N.GlyphGround(e);
  });
  $("#brood").innerHTML = S.agents
    .map(function (a) {
      return "<li><i></i><b>" + a.name + "</b><span>" + a.job + "</span></li>";
    })
    .join("");
  all("#brood i").forEach(function (e, i) {
    N.AgentSticker(e, S.agents[i].id, 132);
  });
  N.Workspace($("#map"));

  /* the order: answer what comes first, ask the app again, until nothing is left */
  var p = JSON.parse(JSON.stringify(S)),
    steps = [],
    n,
    CHECK = "Done, check it";
  while ((n = N.next(p)).now && steps.length < 9) {
    var t = n.now.task,
      text = N.nextText(p, n.now),
      st = N.statuses(p)[t.id];
    steps.push({
      id: t.id,
      ask: !!t.ask && !t.ask.answer,
      by: t.by,
      title: text.title,
      why: text.why,
      tag: { stuck: "Stuck", needs: "Needs you" }[st] || CHECK,
      say: t.stuck ? t.stuck.why : t.ask ? t.ask.q : t.say,
    });
    if (t.stuck && !t.stuck.answer) t.stuck.answer = "fix";
    else if (t.ask && !t.ask.answer) t.ask.answer = "yes";
    else t.checked = t.viewed = true;
  }
  var free = n.close.length,
    q = steps.filter(function (s) {
      return s.ask;
    })[0];
  if (q) {
    N.SpeechBubble($("#say"), q.id);
    $("#say").dataset.task = q.id;
  }
  /* two chats that need nothing: one is busy, one waits for other work */
  var st0 = N.statuses(S),
    rest = ["doing", "future"].map(function (k) {
      var t = S.tasks.filter(function (t) {
        return st0[t.id] === k;
      })[0];
      return { by: t.by, tag: k === "doing" ? "Working on it" : "Waiting", say: t.say };
    });
  var chats = steps.concat(rest),
    pile = $("#pile"),
    at = -1;
  pile.innerHTML = chats
    .map(function () {
      return '<li class="chat"><i></i><div><b></b><span class="sk-tag"></span><p></p></div></li>';
    })
    .join("");
  all(".chat").forEach(function (e, i) {
    N.AgentSticker(e.querySelector("i"), chats[i].by, 54);
    e.querySelector("b").textContent = name(chats[i].by);
    e.querySelector(".sk-tag").textContent = chats[i].tag;
    e.querySelector("p").textContent = chats[i].say;
  });
  /* where the chats lie before anyone sorts them: [across, down, turn, on top] */
  var MESS = [
    [0.03, 0.4, -5, 3],
    [0.98, 0.27, 4, 5],
    [0.12, 0.98, 3, 4],
    [0.93, 0.76, -4, 6],
    [0.1, 0.02, 3, 1],
    [1, -0.02, -3, 2],
  ];
  var items = all(".chat"),
    size,
    said;
  function part(v, a, b) {
    v = Math.max(0, Math.min(1, (v - a) / (b - a)));
    return v * v * (3 - 2 * v);
  }
  /* how big each chat is: lying around, open, and as one line */
  function sizes() {
    var W = pile.clientWidth;
    if (size && size.W === W) return size;
    size = { W: W, row: innerWidth <= 620 ? 42 : 52, gap: innerWidth <= 620 ? 7 : 10, H: pile.clientHeight };
    size.lie = items.map(function (e) {
      e.className = "chat";
      e.style.width = e.style.height = "";
      return [e.offsetWidth, e.offsetHeight];
    });
    size.open = items.map(function (e) {
      e.className = "chat now";
      e.style.width = W + "px";
      return e.offsetHeight;
    });
    /* Chief's card is as tall as its longest text, so nothing below it ever jumps */
    var card = $(".chief"),
      tall = 0;
    card.style.height = "";
    ["mess", "line"]
      .concat(
        steps.map(function (s, i) {
          return i;
        }),
        steps.length,
      )
      .forEach(function (k) {
        tell(k);
        tall = Math.max(tall, card.offsetHeight);
      });
    card.style.height = tall + "px";
    said = null;
    return size;
  }
  function line(at) {
    var z = sizes(),
      y = 0;
    return items.map(function (e, i) {
      var o = i === at && i < steps.length,
        h = o ? z.open[i] : z.row,
        r = [y, h];
      y += h + (o ? 18 : z.gap);
      return r;
    });
  }
  /* mix: 0 is the mess, 1 is one line in the right order. at: the chat that comes next, -1 before the first */
  function show(mix, at) {
    var z = sizes(),
      to = line(at),
      n = steps.length;
    pile.classList.toggle("free", mix < 1);
    items.forEach(function (e, i) {
      var k = part(mix, i * 0.08, i * 0.08 + 0.6),
        M = MESS[i],
        w = z.lie[i],
        o = i === at && i < n,
        c = "chat",
        mid = function (a, b) {
          return a + (b - a) * k;
        };
      if (o) c += " now";
      else if (k > 0.5) c += " row" + (i >= n || i < at ? " quiet" : at >= 0 && at < n ? " later" : "");
      if (k > 0.98) c += " held";
      if (e.className.replace(" call", "") !== c) e.className = c;
      e.style.width = mid(w[0], z.W).toFixed(1) + "px";
      e.style.height = mid(w[1], to[i][1]).toFixed(1) + "px";
      e.style.zIndex = o ? 9 : k > 0.9 ? 1 : M[3];
      e.style.transform =
        "translate(" +
        mid((z.W - w[0]) * M[0], 0).toFixed(1) +
        "px," +
        mid((z.H - w[1] - 14) * M[1], to[i][0]).toFixed(1) +
        "px) rotate(" +
        mid(M[2], 0).toFixed(2) +
        "deg)";
      var tag = i < at && i < n ? (chats[i].tag === CHECK ? "Checked" : "Answered") : chats[i].tag,
        t = e.querySelector(".sk-tag");
      if (t.textContent !== tag) t.textContent = tag;
    });
    var key = at < 0 ? (mix < 0.55 ? "mess" : "line") : Math.min(at, n);
    if (key !== said) {
      said = key;
      tell(key);
    }
  }
  function tell(key) {
    var s = steps[key],
      t =
        key === "mess"
          ? ["Six chats, one project", "Four of them need you. I’ll show you what comes next."]
          : key === "line"
            ? ["Now they are in order", "The answer that frees the most work comes first."]
            : s
              ? [s.title, s.why]
              : [
                  "Nothing needs you right now",
                  name(rest[0].by) +
                    " is still working and " +
                    name(rest[1].by) +
                    " is waiting. You can close the chats of " +
                    free +
                    " finished tasks.",
                ];
    $(".chief h2").textContent = t[0];
    $(".chief p").textContent = t[1];
  }
  /* motion.js plays this with the scroll. Without it, the chats simply stand in line with the first one open */
  pile.show = show;
  pile.line = line;
  pile.steps = steps.length;
  pile.fresh = function () {
    size = null;
  };
  show(1, 0);

  /* the symbols of the background show around the pointer, wherever the page is black */
  var peek = $("#peek"),
    sheet = peek.firstChild,
    mx = -1,
    my = 0,
    stick = $("#stick"),
    bar = $(".top");
  N.GlyphGround(sheet);
  function look() {
    if (mx < 0) return;
    var r = stick.getBoundingClientRect(),
      inHero = my < r.bottom,
      ox = inHero ? r.left : 0,
      oy = inHero ? r.top : -scrollY,
      wrap = function (v, m) {
        return ((v % m) + m) % m;
      };
    peek.classList.toggle("on", my > bar.getBoundingClientRect().bottom);
    peek.style.transform = "translate(" + mx + "px," + my + "px)";
    sheet.style.transform = "translate(" + -wrap(mx - 140 - ox, 560) + "px," + -wrap(my - 140 - oy, 460) + "px)";
  }
  if (matchMedia("(hover:hover)").matches) {
    window.addEventListener(
      "pointermove",
      function (e) {
        if (e.pointerType === "touch") return;
        mx = e.clientX;
        my = e.clientY;
        look();
      },
      { passive: true },
    );
    window.addEventListener("scroll", look, { passive: true });
    document.documentElement.addEventListener("pointerleave", function () {
      mx = -1;
      peek.classList.remove("on");
    });
  }
})();
