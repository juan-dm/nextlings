/* "Share this map" on the real website, in Chrome: from the button on your own map to a deleted link. 42 steps.
   node tests/online/sharing.mjs [https://your-own-copy.amplify.app]
   It saves two small maps and deletes them again. */
import { open, wait } from "./browser.mjs";
import { check, database, result, SITE } from "./site.mjs";

const b = await open();
const HOST = new URL((await database()).url).host;
const DAY = [1440, 900];
const press = (name) => b.click(`[data-do=${name}]`);
const text = () => b.ask("document.body.innerText");
const shows = (words) => b.until(`document.body.innerText.toLowerCase().includes(${JSON.stringify(words.toLowerCase())})`);
const fresh = async (url, w = DAY[0], h = DAY[1]) => {
  await b.go("about:blank", w, h);
  await b.go(url, w, h);
};

/* the page itself writes down what it sends, and "asleep" blocks the database in this browser */
await b.send("Page.addScriptToEvaluateOnNewDocument", {
  source: `(() => {
    const real = window.fetch;
    window.fetch = (url, options) => {
      try {
        const calls = JSON.parse(sessionStorage.calls || "[]");
        calls.push([String(url).replace(/^.*(?=\\/rest)/, ""), (options && options.body) || ""]);
        sessionStorage.calls = JSON.stringify(calls);
      } catch (e) {}
      return real(url, options);
    };
  })()`,
});
const calls = async () => JSON.parse(await b.ask("(location.protocol === 'https:' && sessionStorage.calls) || '[]'"));
const asleep = (yes) => b.send("Network.setBlockedURLs", { urls: yes ? [`*${HOST}*`] : [] });
const decoded = (call) => Buffer.from(JSON.parse(call[1]).map_body, "base64").toString();

/* two chats, with things that must never go online and things that look like an attack */
const ONE = `NEXTLINGS MAP 2
PROJECT: Garden <b>shed</b>
GOAL: secret goal
NESTS: Plan | Build | Enjoy
CHAT: Shed talk
MISSING: secret missing
GIVEN: Photos | Pictures | Of the garden | 1
Some odd secret line
TASK 1: Choose the wood
STAGE: Plan
STATUS: done
KIND: plan
NOTE: It is larch. Call Ana at +34 600 123 456.
EVIDENCE: secret quote
RESULT: https://secret.example/bill
CHECKED: Price
TASK 2: Pour the floor
STAGE: Build
STATUS: needs me
KIND: make
AFTER: 1
NOTE: <img src=x onerror=alert(1)> ../../etc/passwd http://127.0.0.1:3000
QUESTION: Concrete or stone?
OPTIONS: Concrete | Stone
SUGGESTION: Stone
BECAUSE: It drains better.
END OF MAP`;
const TWO = ONE.replace("Shed talk", "Paint talk")
  .replace("Choose the wood", "Choose the paint")
  .replace("Pour the floor", "Paint the door")
  .replace("AFTER: 1", "AFTER: 3, A1");
async function start(maps) {
  await b.go(SITE + "your-map.html", ...DAY);
  await b.ask(`(() => {
    localStorage.clear();
    const chats = ${JSON.stringify(maps)}.map((t, i) => NextlingsReader.chat("AB"[i], t, Date.now()));
    localStorage.setItem("nextlings:your-chats", JSON.stringify({ v: 1, chats }));
  })()`);
  await b.go(SITE + "your-map.html", ...DAY);
}

/* from the map to the preview */
await start([ONE, TWO]);
check(
  "the button is on your own map",
  await b.ask("document.querySelectorAll('[data-share]').length === 1 && document.querySelector('[data-share]').textContent === 'Share this map'"),
);
check("it can be pressed", (await b.click("[data-share]")) === "hit");
check("a preview opens", await b.until("!!document.querySelector('#what')"));
const what = await b.ask("document.querySelector('#what').value");
check("nothing private is in it", !/secret|EVIDENCE|RESULT|MISSING|GOAL/i.test(what), what);
check("both chats are in it", what.split("END OF MAP").length === 3 && /TASK 2: Pour the floor/.test(what));
check("it warns about the phone number", await b.ask("document.querySelector('#warn').innerText.includes('+34 600 123 456')"));
check("nothing is sent yet", (await calls()).length === 0);

/* two times yes */
await press("sure");
check("it asks a second time", /Everybody with the link can read this map/.test(await text()) && (await calls()).length === 0);
check(
  "no goes back",
  (await press("no")) === "hit" && (await b.ask("!!document.querySelector('[data-do=sure]') && !document.querySelector('[data-do=send]')")),
);
await b.ask(`(() => {
  const w = document.querySelector("#what");
  w.value = w.value.replace(/ Call Ana at \\+34 600 123 456\\./g, "") + "\\nextra typed secret";
  w.dispatchEvent(new Event("input"));
})()`);
check(
  "without the number that warning goes, and the one for the web address stays",
  await b.ask("((t) => !t.includes('+34') && t.includes('127.0.0.1'))(document.querySelector('#warn').textContent)"),
);

/* the database does not answer */
await asleep(true);
await press("sure");
await press("send");
check("plain words when it fails", await b.until("/did not work|no answer/.test(document.querySelector('#oops').innerText)"), await text());
check("the text is still there", await b.ask("((w) => w.value.length > 300 && !w.readOnly)(document.querySelector('#what'))"));
await asleep(false);

/* share it */
await press("sure");
await press("send");
check("the link is ready", await shows("Your link is ready"), await text());
const sent = (await calls()).filter((c) => c[0].endsWith("/share_map")).slice(1); // the blocked try was written down too
check(
  "sent once, and only what was shown",
  sent.length === 1 && /Pour the floor/.test(decoded(sent[0])) && !/secret|600 123/.test(decoded(sent[0])),
  sent,
);
const link = await b.ask("document.querySelector('.link').href");
const deleteKey = JSON.parse(sent[0][1]).delete_key;
check("the link has no delete key", !link.includes(deleteKey) && /share\.html#v=[0-9a-f-]{36}$/.test(link), link);
check("the map left the address bar", await b.ask("location.hash === ''"));

/* somebody else opens it, on a laptop and on a phone */
const mine = await b.ask("localStorage.getItem('nextlings:shared')");
await b.ask("localStorage.clear()");
for (const [w, h] of [DAY, [390, 844]]) {
  await fresh(link, w, h);
  check(`${w}: the shared map opens`, await b.until("!!document.querySelector('.sk-task')"));
  check(
    `${w}: the label is in sight, and the map has room`,
    await b.ask(`(() => {
      const box = (q) => document.querySelector(q).getBoundingClientRect();
      const label = box(".sk-from span"), button = box(".sk-from button"), map = box(".sk-view");
      return label.width > 90 && label.height > 10 && label.left >= 0 && label.right <= innerWidth && button.right <= innerWidth
        && map.height > Math.min(140, innerHeight * 0.35) && document.documentElement.scrollWidth <= innerWidth;
    })()`),
  );
  check(
    `${w}: it is only to look at`,
    await b.ask(`document.querySelector(".sk-brand .sk-sample").textContent === "Shared map" && document.querySelectorAll("[data-task]").length === 4
      && ![...document.querySelectorAll("[data-add],[data-share]")].some((e) => e.getClientRects().length)`),
  );
  await b.click(".sk-next .sk-btn");
  await wait(300);
  check(
    `${w}: code in a map stays text`,
    await b.ask(`!document.querySelector(".sk-bubble img") && !document.querySelector("h1 b")
      && ![...document.querySelectorAll(".sk-bubble [data-act]")].some((e) => e.dataset.act !== "close")
      && /<img src=x|Concrete/.test(document.querySelector(".sk-bubble").innerText)`),
    await text(),
  );
}
check("nothing is saved for who looks", await b.ask("localStorage.length === 0"));
await asleep(true);
await fresh(link);
check("no answer: it says so", await shows("reach the map right now"));
await asleep(false);
await press("again");
check("try again works", await b.until("!!document.querySelector('.sk-task')"));

/* delete it */
await b.ask(`localStorage.setItem("nextlings:shared", ${JSON.stringify(mine)})`);
await b.go(SITE + "share.html", ...DAY);
await press("remove");
check("delete asks first", /cannot undo/.test(await text()) && !(await calls()).some((c) => c[0].endsWith("unshare_map")));
await press("no");
await press("remove");
await press("remove-yes");
check("deleted", await shows("Deleted"));
await fresh(link);
check("the link is dead", await shows("not here any more"));

/* broken and hostile addresses */
const odd = Buffer.from('{"v":1,"maps":[{"l":"A\\"x","t":"TASK 1: a"}]}').toString("base64url");
for (const [hash, words] of [
  ["v=abc", "not complete"],
  ["v=00000000-0000-4000-8000-000000000000", "not here any more"],
  ["m=", "read this map"],
  ["m=1zzzz", "read this map"],
  ["m=0" + odd, "read this map"],
]) {
  await fresh(SITE + "share.html#" + hash);
  check(`address ${hash.slice(0, 12)}`, await shows(words), await text());
}
check(
  "a small file that unfolds into a huge one is stopped",
  await b.ask(`(async () => {
    const packed = new Blob([new Uint8Array(2e7)]).stream().pipeThrough(new CompressionStream("deflate-raw"));
    let s = "";
    for (const x of new Uint8Array(await new Response(packed).arrayBuffer())) s += String.fromCharCode(x);
    try {
      await NextlingsReader.unzip("1" + btoa(s));
      return false;
    } catch (e) {
      return /too big/.test(e.message);
    }
  })()`),
);

/* only the share page may talk to a server, and only to the database */
const refused = "fetch('https://example.com/').then(() => false, () => true)";
await b.go(SITE + "share.html", ...DAY);
check("the share page may not talk to others", await b.ask(refused));
await b.go(SITE + "your-map.html", ...DAY);
check("your own map talks to nobody", await b.ask(refused));

/* a big map */
const words = () => Array.from({ length: 40 }, () => Math.random().toString(36).slice(2, 9)).join(" ");
const tasks = Array.from(
  { length: 40 },
  (_, i) => `TASK ${i + 1}: Task number ${i + 1} ${Math.random().toString(36)}\nSTAGE: ${i % 2 ? "Build" : "Plan"}\nSTATUS: done\nKIND: make\nNOTE: ${words()}\n`,
);
await start([`NEXTLINGS MAP 2\nPROJECT: Big\nNESTS: Plan | Build\n${tasks.join("")}END OF MAP`]);
await b.click("[data-share]");
check(
  "a big map opens",
  (await b.until("!!document.querySelector('#what')")) && (await b.ask("document.querySelector('#what').value.split('TASK ').length === 41")),
);
await press("sure");
await press("send");
check("the big map is shared", await shows("link is ready"), await text());
await press("remove");
await press("remove-yes");
check("the big map is deleted", await shows("Deleted"));

await b.go(SITE + "your-map.html", 390, 844);
check(
  "the button fits a phone",
  await b.ask("((r) => r.left >= 0 && r.right <= 390 && document.documentElement.scrollWidth <= 390)(document.querySelector('[data-share]').getBoundingClientRect())"),
);
if (b.errors.length) console.log("errors in the pages:", b.errors);
await b.close();
result();
