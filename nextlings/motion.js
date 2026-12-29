/* What moves on the front page. One egg leaves the title, rolls to Chief and down the line of chats to whatever comes next,
   follows the thread, passes behind the map while it grows, and hatches at the end. Everything follows the scroll, so it also runs backwards. Without this file, or when someone
   asks their computer for less motion, the page simply stands still with everything visible.
   Until the visitor moves for the first time, the page below the first screen is complete too: a picture of the whole page, or a program that reads it, never sees it half empty. */
(function () {
  var N = window.Nextlings,
    $ = function (q) {
      return document.querySelector(q);
    },
    all = function (q, e) {
      return Array.prototype.slice.call((e || document).querySelectorAll(q));
    };
  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches,
    main = $("main"),
    E = N.shapes;
  /* nobody has moved yet. After a reload the browser goes back to where the page was, so then it starts awake */
  var visit = (performance.getEntriesByType("navigation")[0] || {}).type,
    still = !calm && !scrollY && visit !== "reload" && visit !== "back_forward";
  var clamp = function (v, a, b) {
      return Math.max(a, Math.min(b, v));
    },
    part = function (v, a, b) {
      return clamp((v - a) / (b - a), 0, 1);
    },
    soft = function (p) {
      return p * p * (3 - 2 * p);
    };
  var egg = function (cls, d, extra) {
    return (
      '<svg class="' +
      cls +
      '" viewBox="-20 -23 40 46"><g stroke-linejoin="round" stroke-linecap="round">' +
      (d ||
        '<path d="' +
          E.egg +
          '" fill="#fff" stroke="#fff" stroke-width="8"/><path d="' +
          E.egg +
          '" fill="#fff" stroke="#000" stroke-width="3"/>') +
      (extra || "") +
      "</g></svg>"
    );
  };
  $("#egg").innerHTML = egg("wob");
  var stick = $("#stick"),
    hero = $("#hero"),
    run = $("#run"),
    demo = $("#demo"),
    pile = $("#pile"),
    string = document.createElementNS("http://www.w3.org/2000/svg", "svg"),
    egg0 = document.createElement("div");
  string.setAttribute("class", "string");
  string.setAttribute("aria-hidden", "true");
  string.innerHTML = "<path/>";
  egg0.className = "egg";
  egg0.setAttribute("aria-hidden", "true");
  egg0.innerHTML = egg("wob");
  if (!calm) document.documentElement.classList.add("moves");

  /* ---- the tangle: five other threads. `mess` 0 is sorted, 1 is a knot ---- */
  var KNOT = [
    [
      [0.3, 0.2],
      [0.9, 0.32],
      [0.55, 0.6],
      [0.1, 0.36],
      [0.75, 0.74],
      [0.35, 0.9],
    ],
    [
      [0.8, 0.3],
      [0.2, 0.22],
      [0.42, 0.7],
      [0.95, 0.5],
      [0.3, 0.5],
      [0.6, 0.88],
    ],
    [
      [0.1, 0.3],
      [0.62, 0.18],
      [0.85, 0.62],
      [0.3, 0.78],
      [0.5, 0.34],
      [0.15, 0.8],
    ],
    [
      [0.95, 0.2],
      [0.5, 0.45],
      [0.12, 0.6],
      [0.66, 0.86],
      [0.88, 0.36],
      [0.28, 0.66],
    ],
    [
      [0.6, 0.26],
      [0.98, 0.6],
      [0.38, 0.4],
      [0.2, 0.88],
      [0.7, 0.56],
      [0.45, 0.72],
    ],
  ];
  var RAIL = 19;
  function spline(p) {
    for (var d = "M" + p[0], i = 0; i < p.length - 1; i++) {
      var a = p[i - 1] || p[i],
        b = p[i],
        c = p[i + 1],
        e = p[i + 2] || c;
      d +=
        "C" +
        [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6, c[0], c[1]].map(
          function (n) {
            return n.toFixed(1);
          },
        );
    }
    return d;
  }
  function tangle(mess) {
    var s = $("#tangle"),
      w = s.clientWidth,
      h = s.clientHeight;
    if (!s.firstChild)
      s.innerHTML = KNOT.map(function () {
        return "<path/>";
      }).join("");
    all("path", s).forEach(function (p, i) {
      var x0 = RAIL + ((w - RAIL - 6) * (i + 1)) / 5,
        join = h * (0.44 + 0.12 * i),
        pts = [[x0, 0]];
      KNOT[i].forEach(function (k, j) {
        /* sorted: straight down, then one bend into the thread, each a little lower than the one before */
        var t = (j + 1) / 6,
          u = 1 - t,
          nx = x0 * (u * u * u + 3 * u * u * t) + RAIL * (3 * u * t * t + t * t * t),
          ny = join * (3 * u * u * t * 0.75 + 3 * u * t * t * 0.55 + t * t * t);
        pts.push([nx + (k[0] * w - nx) * mess, ny + (k[1] * h - ny) * mess]);
      });
      pts.push([RAIL, h]);
      p.setAttribute("d", spline(pts));
    });
  }

  /* ---- the way the egg goes: measured from the page, so it fits every screen ---- */
  var way = [],
    len = 0,
    segs = [],
    lines = all("#thread path"),
    slot,
    hold = 0,
    pinS = 0,
    pin = $("#pin"),
    live = $(".live"),
    travel = 0,
    growAt = [0, 1];
  function measure() {
    var W = main.clientWidth,
      vh = innerHeight,
      top = main.getBoundingClientRect().top,
      Y = function (e) {
        var r = e.getBoundingClientRect();
        return { l: r.left, r: r.right, t: r.top - top, b: r.bottom - top, w: r.width, h: r.height };
      };
    var text = function (e) {
      var g = document.createRange();
      g.selectNodeContents(e);
      var r = g.getClientRects(),
        z = r[r.length - 1],
        max = 0;
      for (var i = 0; i < r.length; i++) max = Math.max(max, r[i].right);
      return { end: z.right, mid: (z.top + z.bottom) / 2 - top, r: max };
    };
    var small = W <= 620,
      edge = W - (small ? 10 : clamp(W * 0.05, 20, 64) / 2),
      stack = W <= 1080,
      stage = stack ? demo : stick;
    /* the first screen stands still while the chats get in line. On narrow screens only Chief and the chats do */
    if (string.parentNode !== stage) {
      stage.insertBefore(string, stage.firstChild);
      stage.insertBefore(egg0, string.nextSibling);
    }
    pile.fresh();
    if (!calm) {
      hold = still ? 0 : Math.round(vh * 1.5);
      run.style.height = hero.style.height = "";
      stick.style.minHeight = stack || vh > 3000 ? "" : vh + "px";
      var free = vh - stage.offsetHeight;
      stick.style.position = stack ? "" : "sticky";
      demo.style.position = stack ? "sticky" : "";
      stick.style.top = stack ? "" : Math.min(0, free) + "px";
      demo.style.top = stack ? Math.round(free > 0 ? Math.min(free / 2, 70) : free) + "px" : "";
      hero.style.height = stack ? "" : stick.offsetHeight + hold + "px";
      run.style.height = stack ? demo.offsetHeight + hold + "px" : "";
    }
    if (!calm) {
      travel = still ? 0 : Math.round(vh * 0.95);
      live.style.position = "sticky";
      live.style.top = Math.round((vh - live.offsetHeight) / 2) + "px";
      pin.style.height = live.offsetHeight + travel + "px";
    }
    var tg = Y($("#tangle")),
      ol = Y($(".order ol")),
      story = Y($(".story")),
      lead = Y($(".lead")),
      pn = Y(pin),
      say = Y($(".say")),
      pts = Y($(".points")),
      bh = text($(".brood h2")),
      br = Y($(".brood")),
      ul = Y($("#brood"));
    slot = Y($("#brood li i"));
    var rail = tg.l + RAIL,
      g2 = stack ? edge : (say.r + pts.l) / 2 + 4,
      g3 = stack ? edge : Math.max(g2, bh.r + 48);
    /* first the way through the first screen, measured from the part that stands still */
    var h1 = text($(".hero h1")),
      dm = Y(demo),
      st = Y(stage),
      ch = Y($(".chief")),
      pl = Y(pile),
      head0 = top + scrollY,
      x0 = Math.min(h1.end + (small ? 34 : 52), edge),
      hold0 = Y(stack ? run : hero);
    var down = stack ? (small ? edge : dm.r - 16) : dm.l + 18,
      Ln = function (d) {
        probe.setAttribute("d", d);
        return probe.getTotalLength();
      },
      probe = document.createElementNS("http://www.w3.org/2000/svg", "path");
    var cy = ch.t - st.t + ch.h / 2,
      cb = ch.b - st.t - 6,
      y0 = h1.mid - st.t,
      gut = (Y($(".pitch")).r + dm.l) / 2,
      dA,
      lA,
      dB,
      lTop,
      d0 = "",
      l0 = 0;
    if (stack) {
      var lead0 = [
        [x0, h1.mid],
        [down, Y($(".pitch p")).t - (small ? 6 : 0)],
        [down, hold0.t + 4],
      ];
      d0 = "M" + lead0[0] + "C" + [x0, h1.mid + 30, down, lead0[1][1] - 30, down, lead0[1][1]] + "L" + lead0[2];
      l0 = Ln(d0);
      dA = "M" + [down - dm.l, 0] + "L" + [down - dm.l, cb];
    } else {
      x0 = Math.min(x0, gut);
      dA = "M" + [x0, y0] + "C" + [gut, y0, gut, cy, ch.l + 30, cy] + "C" + [ch.l + 60, cy, down, cy + 10, down, cb];
    }
    lTop = Ln(dA);
    dB = dA + "L" + [stack ? down - dm.l : down, st.h];
    lA = Ln(dB);
    pinS = stack ? Math.max(0, hold0.t + head0 - (parseFloat(demo.style.top) || 0)) : Math.max(0, st.h - vh);
    segs = [
      { d: d0, at: 0, len: l0, path: lines[0], egg: $("#egg") },
      { d: dB, at: l0, len: lA, path: string.firstChild, egg: egg0 },
    ];
    string.setAttribute("width", stage.offsetWidth);
    string.setAttribute("height", st.h);
    way = [{ l: 0, s: 0 }];
    if (stack) way.push({ l: l0 * 0.6, s: pinS * 0.6 });
    var stop = function (pp, l) {
        way.push({ l: l0 + l, s: pinS + hold * pp });
      },
      n = pile.steps,
      off = pl.t - st.t - cb;
    stop(0, stack ? 0 : 0);
    stop(IN, lTop);
    for (var j = 0; j <= n; j++) {
      var m = pile.line(j)[j],
        yy = lTop + off + m[0] + m[1] / 2,
        t0 = IN + 0.04 + (STEP * j) / n;
      if (j < n) {
        stop(t0 + 0.02, yy);
        stop(t0 + STEP / n - 0.035, yy);
      } else {
        m = pile.line(n)[5];
        stop(0.93, lTop + off + m[0] + m[1] / 2);
      }
    }
    stop(1, lA);
    len = l0 + lA;
    var P = [[down, hold0.b]];
    if (stack) {
      if (!small) P.push([edge, story.t + 40]);
      P.push([edge, tg.t - 30], [rail, tg.t + 20]);
    } else P.push([rail, tg.t + 10]);
    P.push([rail, ol.b - 8]);
    if (stack) P.push([edge, story.b + 10], [edge, lead.b + 14]);
    else P.push([rail, lead.b + 6]);
    P.push(
      [stack ? 40 : Math.max(46, W * 0.05), pn.t + 2],
      [g2, pn.b - 20],
      [g2, (stack ? br.t : pts.b) - 10],
      [g3, bh.mid - 20],
      [g3, ul.t - 70],
      [slot.l + slot.w / 2, slot.b - 54],
    );
    var d = "M" + P[0],
      l2 = len;
    var max = document.documentElement.scrollHeight - vh,
      headH = top + scrollY;
    for (var i = 1; i < P.length; i++) {
      var a = P[i - 1],
        b = P[i],
        dx = Math.abs(b[0] - a[0]),
        k = Math.max((b[1] - a[1]) * 0.5, Math.min(70, dx * 0.22)),
        seg =
          "C" +
          [a[0], a[1] + k, b[0], b[1] - k, b[0], b[1]].map(function (n) {
            return n.toFixed(1);
          });
      probe.setAttribute("d", "M" + a + seg);
      var L = probe.getTotalLength();
      len += L;
      d += seg;
      var prev = way[way.length - 1].s;
      way.push({
        l: len,
        s: Math.min(
          max - (P.length - i) * 4,
          Math.max(b[1] + headH - vh * (i === P.length - 1 ? 0.62 : 0.5), prev + dx * (i === P.length - 1 ? 0.18 : 0.35)),
        ),
      });
    }
    for (i = way.length - 2; i > 0; i--) way[i].s = Math.min(way[i].s, way[i + 1].s);
    segs.push({ d: d, at: l2, len: len - l2, path: lines[1], egg: $("#egg") });
    segs.forEach(function (g) {
      g.path.setAttribute("d", g.d);
    });
    $("#thread").setAttribute("width", W);
    $("#thread").setAttribute("height", main.offsetHeight);
    growAt = [pn.t + headH - vh * 0.62, pn.t + headH - (vh - live.offsetHeight) / 2 + travel * 0.86];
    tangleAt = [tg.t + headH - vh * 0.8, tg.t + tg.h * 0.8 + headH - vh * 0.5];
  }
  var tangleAt = [0, 1],
    IN = 0.34,
    STEP = 0.52; /* how much of the first stop is spent getting in line, and on the chats */
  function along(s) {
    for (var i = 1; i < way.length; i++)
      if (s < way[i].s) {
        var a = way[i - 1],
          b = way[i];
        return a.l + ((b.l - a.l) * (s - a.s)) / Math.max(1, b.s - a.s);
      }
    return len;
  }

  /* ---- the map grows from the roots, and on small screens the view walks along ---- */
  var nodes = [],
    world,
    view;
  function grow(p) {
    if (!world || !world.isConnected) {
      world = $("#map .sk-world");
      nodes = [];
    }
    if (!nodes.length || !nodes[0].e.isConnected)
      nodes = all(".sk-task,.sk-stop,.sk-file", world).map(function (e) {
        return { e: e, x: parseFloat(e.style.left) + (e.classList.contains("sk-stop") ? 50 : e.classList.contains("sk-file") ? 20 : 60) };
      });
    var m = new DOMMatrix(world.style.transform),
      W = $("#map").clientWidth,
      front = p < 1 ? p * ((W - m.e) / m.a + 40) : 1e5,
      walker = $("#map .sk-walker"),
      here = $("#map .sk-here"),
      home = walker ? parseFloat(walker.style.left) : 0;
    world.style.translate = clamp(W * 0.72 - (m.e + Math.min(front, (W - m.e) / m.a) * m.a), 0, Math.max(0, -m.e)) + "px 0";
    $("#map .sk-lines").style.setProperty("--front", front.toFixed(1) + "px");
    nodes.forEach(function (n) {
      n.e.classList.toggle("not-yet", n.x > front);
    });
    if (walker) {
      var at = Math.min(home, Math.max(230, front - 60));
      walker.style.translate = at - home + "px " + (at < home ? -Math.abs(Math.sin(front * 0.06)) * 7 : 0) + "px";
      walker.classList.toggle("not-yet", front < 300);
      here.classList.toggle("not-yet", at < home);
    }
  }

  /* ---- the eggs at the end ---- */
  var hatched = false,
    li = all("#brood li");
  if (still)
    li.forEach(function (e) {
      e.classList.add("out");
    });
  function lay() {
    var crack = '<path d="' + E.crack + '" fill="none" stroke="#000" stroke-width="3"/>',
      id = 0;
    /* the shell breaks along the crack: the same egg, cut in two */
    var half = function (cls, poly) {
      id++;
      return egg(
        cls + " full",
        '<clipPath id="cut' +
          id +
          '"><path d="' +
          poly +
          '"/></clipPath><g clip-path="url(#cut' +
          id +
          ')"><path d="' +
          E.egg +
          '" fill="#fff" stroke="#fff" stroke-width="8"/><path d="' +
          E.egg +
          '" fill="#fff" stroke="#000" stroke-width="3"/></g>',
      );
    };
    li.forEach(function (e, i) {
      var s = document.createElement("span");
      s.className = "shell";
      var c = E.crack.slice(7);
      s.innerHTML =
        half("low", "M-30 -4L-12 -4" + c + "L30 0V30H-30Z") +
        half("cap", "M-30 -4L-12 -4" + c + "L30 0V-30H-30Z") +
        egg("crack", crack) +
        egg("dash", '<path d="' + E.egg + '" fill="#000" stroke="#8a8a8a" stroke-width="3" stroke-dasharray="6 5"/>');
      e.querySelector("i").appendChild(s);
      e.classList.remove("out");
      if (!i) e.classList.add("empty");
    });
  }
  function hatch() {
    hatched = true;
    li[0].classList.remove("empty");
    $("#egg").style.visibility = "hidden";
    li.forEach(function (e, i) {
      setTimeout(function () {
        e.classList.add("shake");
      }, i * 170);
      setTimeout(
        function () {
          e.classList.remove("shake");
          e.classList.add("out");
        },
        i * 170 + 800,
      );
    });
  }

  /* ---- one frame ---- */
  var now = scrollY,
    ticking = false,
    rules = all(".order li"),
    cue = $("#cue");
  function draw(s) {
    var l = still ? 0 : along(s),
      g = l < segs[1].at ? segs[0] : l < segs[2].at ? segs[1] : segs[2],
      q = g.path.getPointAtLength(l - g.at),
      big = way.length > 1 ? soft(part(l, way[way.length - 2].l, len)) : 0,
      w = innerWidth <= 620 ? 24 : 44;
    segs.forEach(function (e) {
      e.path.style.strokeDasharray = e.len + " " + (e.len + 9);
      e.path.style.strokeDashoffset = (e.len - clamp(l - e.at, 0, e.len)).toFixed(1);
      e.path.style.visibility = l > e.at ? "" : "hidden";
    });
    egg0.style.visibility = g.egg === egg0 ? "" : "hidden";
    $("#egg").style.visibility = g.egg === egg0 || hatched ? "hidden" : "";
    cue.classList.toggle("gone", scrollY > 24);
    var pp = hold ? part(s, pinS, pinS + hold) : 0,
      n = pile.steps;
    pile.show(part(pp, 0, IN), pp < IN + 0.04 ? -1 : Math.min(n, Math.floor(((pp - IN - 0.04) / STEP) * n + 1e-6)));
    g.egg.style.transform =
      "translate(" +
      q.x.toFixed(1) +
      "px," +
      q.y.toFixed(1) +
      "px) rotate(" +
      (l * 0.7 * (1 - big) + Math.round((len * 0.7) / 360) * 360 * big).toFixed(1) +
      "deg) scale(" +
      (1 + big * (84 / w - 1)).toFixed(3) +
      ")";
    tangle(1 - soft(part(s, tangleAt[0], tangleAt[1])));
    var top = main.getBoundingClientRect().top;
    rules.forEach(function (e) {
      e.classList.toggle("on", g === segs[2] && q.y + top > e.getBoundingClientRect().top + 10);
    });
    grow(still ? 1 : part(s, growAt[0], growAt[1]));
    if (!hatched && !still && l >= len - 1) hatch();
  }
  function tick() {
    var d = scrollY - now;
    now = Math.abs(d) < 0.5 || Math.abs(d) > innerHeight * 2 ? scrollY : now + d * 0.2;
    draw(now);
    if (now !== scrollY) requestAnimationFrame(tick);
    else ticking = false;
  }
  function wake() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(tick);
    }
  }
  function start() {
    measure();
    if (calm) {
      tangle(0);
      var f = segs[0].len ? segs[0] : segs[1],
        a = f.path.getPointAtLength(0);
      f.egg.style.transform = "translate(" + a.x + "px," + a.y + "px)";
      (f.egg === egg0 ? $("#egg") : egg0).style.visibility = "hidden";
      f.egg.style.visibility = "";
      pile.show(1, 0);
    } else draw(now);
  }
  start();
  document.fonts && document.fonts.ready.then(start);
  window.addEventListener("load", start);
  window.addEventListener("resize", function () {
    requestAnimationFrame(start);
  });
  if (calm) return;
  window.addEventListener("scroll", wake, { passive: true });

  /* a click on “Scroll to follow the egg” plays the first screen at reading speed. Any move of your own takes over */
  var play = 0,
    halt = function () {
      cancelAnimationFrame(play);
      play = 0;
    };
  ["wheel", "touchstart", "pointerdown", "keydown"].forEach(function (n) {
    window.addEventListener(n, halt, { passive: true });
  });
  cue.addEventListener("click", function (e) {
    e.preventDefault();
    if (still) up();
    halt();
    var from = scrollY,
      to = $("#why").getBoundingClientRect().top + scrollY,
      t0 = 0,
      long = Math.max(5000, (to - from) * 3.4);
    play = requestAnimationFrame(function step(t) {
      t0 = t0 || t;
      var p = clamp((t - t0) / long, 0, 1);
      scrollTo({ top: from + (to - from) * p, behavior: "instant" });
      play = p < 1 ? requestAnimationFrame(step) : 0;
    });
  });

  /* ---- once, when you get there ---- */
  function seen(e, much, f) {
    var o = new IntersectionObserver(
      function (x) {
        if (x[0].isIntersecting) {
          o.disconnect();
          f();
        }
      },
      { threshold: much },
    );
    o.observe(e);
  }
  /* the chats fall in, and keep asking for you until you scroll, or six times */
  var calls = 0,
    chats = all(".chat", pile);
  pile.classList.add("ready");
  setTimeout(function () {
    pile.classList.remove("ready");
  }, 1700);
  chats.forEach(function (e, i) {
    e.style.setProperty("--i", [4, 2, 1, 3, 0, 5][i]);
  });
  var ring = setInterval(function () {
    if (calls > 5) return clearInterval(ring);
    if (scrollY > pinS + 8) return;
    var e = chats[[0, 3, 1, 2][calls++ % 4]];
    e.classList.add("call");
    setTimeout(function () {
      e.classList.remove("call");
    }, 520);
  }, 1900);
  /* the question gets its answer, then comes back */
  var say = $("#say"),
    id2 = say.dataset.task;
  function ready() {
    lay();
    if (!id2) return;
    say.classList.add("wait");
    seen(say, 0.6, function () {
      say.style.minHeight = say.offsetHeight + "px";
      say.classList.remove("wait");
      setTimeout(function () {
        var b = say.querySelector("[data-act=yes]");
        if (b) b.classList.add("press");
      }, 1700);
      setTimeout(function () {
        var p = JSON.parse(JSON.stringify(N.sample));
        p.tasks.forEach(function (t) {
          if (t.id === id2) t.ask.answer = "yes";
        });
        N.SpeechBubble(say, id2, p);
        say.classList.add("said");
      }, 2100);
      setTimeout(function () {
        say.classList.remove("said");
        N.SpeechBubble(say, id2);
      }, 7000);
    });
  }
  var walk = $("#walk");
  N.AgentSticker(walk, "chief", 54);
  walk.innerHTML = "<i>" + walk.innerHTML + "</i>";
  for (var f = 0; f < 26; f++)
    walk.insertAdjacentHTML(
      "beforeend",
      '<svg class="foot" viewBox="-8 -8 16 16" style="--at:' +
        (f / 26 + 0.04).toFixed(3) +
        ";left:" +
        ((f / 26) * 95 + 1).toFixed(1) +
        "%;bottom:" +
        (f % 2 ? 1 : 9) +
        'px"><path d="' +
        E.foot +
        '"/></svg>',
    );
  seen(walk, 1, function () {
    walk.classList.add("off");
  });
  var signs = ["pointermove", "pointerdown", "touchstart", "wheel", "keydown", "scroll"];
  function up() {
    signs.forEach(function (n) {
      window.removeEventListener(n, up);
    });
    still = false;
    now = scrollY;
    ready();
    start();
  }
  if (still) {
    signs.forEach(function (n) {
      window.addEventListener(n, up, { passive: true });
    });
  } else ready();
})();
