/* A map to look at, not to work on: the real map of Nextlings (our-map.html).
   maps is a list of {letter, text, folder}: what the AI wrote. A map of a whole folder names the chat of each task itself. Everything in it is read and escaped the same way as on your own map */
window.NextlingsView = function (el, maps, o) {
  var N = window.Nextlings,
    R = window.NextlingsReader,
    chats = maps.map(function (m) {
      var c = R.chat(m.letter, m.text, o.at || 0);
      if (m.folder) c.folder = m.folder;
      return c;
    }),
    p = R.people(chats, N.sample.agents);
  if (!p.tasks.length) return null;
  N.Workspace(el, p, { view: o.tag, home: o.home, chats: { text: o.text, label: o.label, go: o.go } });
  document.title = "Nextlings: " + p.name;
  return p;
};
