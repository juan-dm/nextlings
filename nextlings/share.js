/* Share a map. #m=… is a map that somebody wants to share: it is shown first, and saved only after two yeses. #v=… is a link that somebody got.
   The database gives and takes one map at a time. The key to delete a map stays in the browser that made the link */
(function () {
  var N = window.Nextlings,
    R = window.NextlingsReader,
    C = window.NextlingsShare,
    page = document.getElementById("page"),
    KEY = "nextlings:shared",
    HERE = location.href.replace(/#.*$/, "");
  function $(q) {
    return page.querySelector(q);
  }
  function esc(v) {
    return String(v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function day(t) {
    var d = new Date(t);
    return (
      d.getDate() +
      " " +
      ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][
        d.getMonth()
      ]
    );
  }
  function links() {
    try {
      var l = JSON.parse(localStorage.getItem(KEY));
      return Array.isArray(l)
        ? l.filter(function (x) {
            return x && /^[0-9a-f-]{36}$/.test(x.id) && /^[0-9a-f]{32}$/.test(x.key);
          })
        : [];
    } catch (e) {
      return [];
    }
  }
  function keep(l) {
    try {
      if (l.length) localStorage.setItem(KEY, JSON.stringify(l));
      else localStorage.removeItem(KEY);
      return true;
    } catch (e) {
      return false;
    }
  }
  /* the project you came from, when this browser holds more than one (your-map.js) */
  function back() {
    var id = "";
    try {
      id = sessionStorage.getItem("nextlings:back") || "";
    } catch (e) {}
    return /^[a-z0-9]{8}$/.test(id) ? "?map=" + id : "";
  }
  function ask(what, args) {
    var stop = new AbortController(),
      t = setTimeout(function () {
        stop.abort();
      }, 20000);
    return fetch(C.url + "/rest/rpc/" + what, {
      method: "POST",
      headers: { apikey: C.key, "content-type": "application/json" },
      body: JSON.stringify(args),
      signal: stop.signal,
      credentials: "omit",
      referrerPolicy: "no-referrer",
    })
      .then(function (r) {
        return r
          .json()
          .catch(function () {
            return null;
          })
          .then(function (d) {
            if (!r.ok) throw { said: (d && d.message) || "" };
            return d;
          });
      })
      .finally(function () {
        clearTimeout(t);
      });
  }
  function head(html) {
    document.body.className = "sk";
    page.innerHTML =
      '<header class="top"><div class="ground" aria-hidden="true"></div><a class="brand" href="index.html" style="color:inherit;text-decoration:none"><span>' +
      N.logo +
      '</span>Nextlings</a><a class="go" href="sample.html">Try the sample</a></header><main class="wrap mk">' +
      html +
      "</main>";
    N.GlyphGround($(".ground"));
  }
  function button(what, txt, alt) {
    return '<button type="button" class="sk-btn' + (alt ? "" : " is-ink") + '" data-do="' + what + '">' + txt + "</button>";
  }
  /* a map from an address or from the database is a stranger's: only this form is let in, and the reader takes it from there */
  function maps(text) {
    var d = JSON.parse(text),
      seen = {};
    if (!d || d.v !== 1 || !Array.isArray(d.maps) || !d.maps.length || d.maps.length > 12) throw 0;
    return d.maps.map(function (m) {
      if (!m || !/^[A-Z]$/.test(m.l) || seen[m.l] || typeof m.t !== "string") throw 0;
      seen[m.l] = 1;
      return { letter: m.l, folder: m.f ? "Shared map" : "", text: m.t };
    });
  }

  /* ---- making a link ---- */
  var letters = [],
    folder = {};
  /* what is typed in the box is read and written once more, so it is exactly what others will get */
  function typed() {
    var parts = $("#what")
      .value.split(/^END OF MAP.*$/m)
      .filter(function (x) {
        return R.read(x).tasks.length;
      });
    /* a whole chat was taken out: then the codes of its tasks mean nothing any more */
    if (parts.length < letters.length)
      parts = parts.map(function (t) {
        return t.replace(/^(?:AFTER|SAME AS):.*[A-Z]\d.*$/gm, "");
      });
    if (!parts.length || parts.length > letters.length) return null;
    var out = parts.map(function (t, i) {
      t += "\nEND OF MAP";
      return { l: letters[i], f: folder[letters[i]] ? 1 : 0, t: R.outline(R.chat(letters[i], t, 0)) };
    });
    return out.some(function (m) {
      return !R.read(m.t).tasks.length;
    })
      ? null
      : JSON.stringify({ v: 1, maps: out });
  }
  var LOOKS = [
    [/[\w.+-]+@[\w-]+\.[\w.]+/g, "an email address"],
    [/(?:\+|\b00)?\d[\d ()-]{7,}\d/g, "a phone number or another long number"],
    [/\/(?:Users|home)\/[^\s/]+|[A-Z]:\\Users\\[^\s\\]+/g, "a folder with a name in it"],
    [/\b(?:sk|pk|ghp|gho|xox[bp])[-_][\w-]{12,}|\bAKIA[A-Z0-9]{12,}|\beyJ[\w-]{20,}/g, "a password or key"],
    [/https?:\/\/\S+/g, "a web address"],
  ];
  function warn() {
    var v = $("#what").value,
      l = LOOKS.map(function (x) {
        var m = v.match(x[0]);
        return (
          m &&
          "<b>This looks like " + x[1] + "</b>" + esc(m.slice(0, 3).join(", ")) + (m.length > 3 ? " and " + (m.length - 3) + " more" : "")
        );
      }).filter(Boolean);
    $("#warn").innerHTML = l.join("");
  }
  function make(list) {
    letters = list.map(function (m) {
      return m.letter;
    });
    list.forEach(function (m) {
      folder[m.letter] = m.folder;
    });
    document.title = "Nextlings: share your map";
    head(
      '<h1>Share this map</h1><p class="intro">You get a link. Everybody who has it can look at your map, but not change it.</p>' +
        '<div class="two"><section class="card"><header><i aria-hidden="true">1</i><h2><label for="what">Read what others will see</label></h2></header><p>Exactly this goes online, and nothing else. You can change it or delete lines here. Quotes from your chats and links to results are left out already.</p><textarea class="box" id="what" spellcheck="false" autocomplete="off"></textarea><div class="hint" id="warn" role="status"></div></section>' +
        '<section class="card"><header><i aria-hidden="true">2</i><h2>Make the link</h2></header><ul class="facts"><li>Your map is saved in our database on AWS Amplify.</li><li>It is a copy of now. It does not follow your project.</li><li>You can delete it here, in this browser. After 90 days it is gone by itself.</li><li>Your map on your own computer stays as it is.</li></ul><div class="oops" id="oops" role="status"></div><footer id="act"></footer></section></div>',
    );
    $("#what").value = list
      .map(function (m) {
        return R.outline(R.chat(m.letter, m.text, 0));
      })
      .join("\n\n");
    $("#what").addEventListener("input", function () {
      warn();
      first();
    });
    warn();
    first();
  }
  function first() {
    $("#act").innerHTML = '<button type="button" class="go big" data-do="sure">Make a link</button>';
  }
  function oops(title, text) {
    var o = $("#oops");
    o.innerHTML = title ? "<span></span><div><b>" + esc(title) + "</b><p>" + esc(text) + "</p></div>" : "";
    if (title) {
      N.AgentSticker(o.firstChild, "chief", 64);
      o.scrollIntoView({ block: "nearest" });
    }
  }
  function why(e) {
    return (
      {
        too_big: ["This map is too big to share", "Delete some tasks or details on the left and try again."],
        busy: ["Too many maps are being shared right now", "Nothing was saved. Please try again in an hour."],
        bad_map: ["I can’t share this map", "Nothing was saved. Check that every task on the left still starts with TASK."],
      }[e && e.said] ||
      (e && e.said !== undefined
        ? ["That did not work", "Nothing was saved. Please try again in a minute."]
        : ["I got no answer", "You have no link, so nobody can find your map. Please try again in a minute."])
    );
  }
  /* Amplify's firewall refuses plain text that looks like an attack, such as ../ or 127.0.0.1, and a map of software can hold that */
  function base64(text) {
    for (var u = new TextEncoder().encode(text), s = "", i = 0; i < u.length; i += 8192)
      s += String.fromCharCode.apply(null, u.subarray(i, i + 8192));
    return btoa(s);
  }
  function send() {
    var body = typed(),
      key = Array.prototype.map
        .call(crypto.getRandomValues(new Uint8Array(16)), function (b) {
          return (b < 16 ? "0" : "") + b.toString(16);
        })
        .join("");
    if (!body) return (first(), oops.apply(null, why({ said: "bad_map" })));
    if (new Blob([body]).size > 120000) return (first(), oops.apply(null, why({ said: "too_big" })));
    oops();
    $("#what").readOnly = true;
    $("#act").innerHTML = "<small>Making your link…</small>";
    ask("share_map", { map_body: base64(body), delete_key: key }).then(
      function (id) {
        if (!/^[0-9a-f-]{36}$/.test(id)) throw { said: "" };
        var name = R.project(
            maps(body).map(function (m) {
              return R.chat(m.letter, m.text, 0);
            }),
            [],
          ).name,
          kept = keep(links().concat({ id: id, key: key, name: name, at: Date.now() }));
        /* the map is out of the address now, so it is not in the history of this browser either */
        history.replaceState(null, "", HERE);
        list(id, kept ? "" : key);
      },
      function (e) {
        $("#what").readOnly = false;
        first();
        oops.apply(null, why(e));
      },
    );
  }

  /* ---- the links made in this browser ---- */
  var loose = null;
  function list(fresh, key) {
    var l = links();
    if (key) loose = { id: fresh, key: key, name: "Your map", at: Date.now() };
    if (loose) l = l.concat(loose);
    document.title = "Nextlings: maps you share";
    head(
      "<h1>" +
        (fresh ? "Your link is ready" : "Maps you share") +
        '</h1><p class="intro">' +
        (fresh
          ? "Send it to the people who may see your map."
          : l.length
            ? "Only this browser can delete these links."
            : "You share nothing from this browser. Open your own map and press “Share this map”.") +
        "</p>" +
        (key
          ? '<p class="hint" style="border-color:currentColor">This browser can’t remember your link. Copy it now. You can delete it only while this page is open.</p>'
          : "") +
        (l.length
          ? '<div class="two" style="grid-template-columns:minmax(0,1fr)"><section class="card"><ul class="mine">' +
            l
              .reverse()
              .map(function (x) {
                return (
                  '<li data-id="' +
                  x.id +
                  '"><b>' +
                  esc(x.name) +
                  "</b>, shared on " +
                  day(x.at) +
                  '<a class="link" href="' +
                  esc(HERE) +
                  "#v=" +
                  x.id +
                  '" target="_blank" rel="noopener">' +
                  esc(HERE) +
                  "#v=" +
                  x.id +
                  "</a><div>" +
                  button("copy", "Copy the link") +
                  button("remove", "Delete this link", 1) +
                  '<small role="status"></small></div></li>'
                );
              })
              .join("") +
            "</ul></section></div>"
          : "") +
        '<p class="promise"><a href="your-map.html' +
        back() +
        '" style="color:inherit">Go to your own map</a></p>',
    );
    if (fresh) $("[data-do=copy]").focus({ preventScroll: true });
  }

  /* ---- looking at a map that somebody shared ---- */
  function gone(title, text, again) {
    document.title = "Nextlings: shared map";
    head(
      "<h1>" +
        title +
        '</h1><p class="intro">' +
        text +
        '</p><p class="promise" style="display:flex;gap:16px;flex-wrap:wrap">' +
        (again ? '<button type="button" class="go big" data-do="again">Try again</button>' : "") +
        '<a class="go big" href="sample.html">Try the sample</a></p>',
    );
  }
  function show(id) {
    document.title = "Nextlings: shared map";
    head('<h1>One moment</h1><p class="intro" role="status">I am getting the map.</p>');
    ask("shared_map", { map_id: id }).then(
      function (d) {
        var row = Array.isArray(d) ? d[0] : d;
        if (!row) return gone("This map is not here any more", "Its owner deleted it, or its 90 days are over.");
        var m, ok;
        try {
          m = maps(row.body);
          document.body.className = "sk is-map";
          page.innerHTML = '<div class="own"></div>';
          ok = window.NextlingsView(page.firstChild, m, {
            tag: "Shared map",
            home: "index.html",
            text: "Shared on " + day(row.created_at) + ". We did not check it. “You” is the person who shared it.",
            label: "Map your own project",
            go: function () {
              location.href = "your-map.html";
            },
          });
        } catch (e) {}
        if (!ok) gone("I can’t read this map", "The link works, but there is no map behind it.");
      },
      function (e) {
        if (e && e.said !== undefined && /uuid/.test(e.said)) gone("This link is not complete", "Ask for it once more.");
        else gone("I can’t reach the map right now", "It may still be there. Please try again in a minute.", 1);
      },
    );
  }

  page.addEventListener("click", function (e) {
    var b = e.target.closest("[data-do]");
    if (!b) return;
    var act = b.dataset.do,
      li = b.closest("[data-id]"),
      id = li && li.dataset.id,
      x =
        id &&
        links()
          .concat(loose || [])
          .filter(function (l) {
            return l.id === id;
          })[0],
      say = li && li.querySelector("small");
    if (act === "sure") {
      $("#act").innerHTML =
        '<small style="flex-basis:100%">Everybody with the link can read this map. Put it online?</small>' +
        button("send", "Yes, put it online") +
        button("no", "No, go back", 1);
      $("[data-do=no]").focus({ preventScroll: true });
    } else if (act === "send") send();
    else if (act === "no") {
      if (li) list();
      else {
        first();
        $("[data-do=sure]").focus({ preventScroll: true });
      }
    } else if (act === "again") start();
    else if (act === "copy") {
      var a = li.querySelector(".link"),
        old = function () {
          getSelection().selectAllChildren(a);
          say.textContent = "I could not copy it. It is selected now, so you can copy it yourself.";
        };
      if (navigator.clipboard)
        navigator.clipboard.writeText(a.href).then(function () {
          say.textContent = "Copied.";
        }, old);
      else old();
    } else if (act === "remove") {
      b.parentNode.innerHTML =
        "<span>The link stops working for everybody. You cannot undo this.</span>" +
        button("remove-yes", "Yes, delete it") +
        button("no", "No, keep it", 1) +
        '<small role="status"></small>';
      li.querySelector("[data-do=no]").focus({ preventScroll: true });
    } else if (act === "remove-yes") {
      say.textContent = "Deleting…";
      ask("unshare_map", { map_id: id, delete_key: x.key })
        .then(function (done) {
          /* false: it was gone already, by its age. Either way it is not online any more */
          if (typeof done !== "boolean") throw { said: "" };
          keep(
            links().filter(function (l) {
              return l.id !== id;
            }),
          );
          if (loose && loose.id === id) loose = null;
          list();
          $(".intro").textContent = "Deleted. The link does not work any more.";
        })
        .catch(function () {
          say.textContent = "That did not work, so the link may still be online. Please try again in a minute.";
        });
    }
  });
  function start() {
    var h = location.hash,
      v = h.match(/^#v=(.*)$/);
    if (v)
      return /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(v[1])
        ? show(v[1])
        : gone("This link is not complete", "Ask for it once more.");
    if (!/^#m=/.test(h)) return list();
    Promise.resolve()
      .then(function () {
        return R.unzip(h.slice(3));
      })
      .then(maps)
      .then(make)
      .catch(function () {
        gone("I can’t read this map", "Go back to your own map and press “Share this map” again.");
      });
  }
  window.addEventListener("hashchange", start);
  start();
})();
