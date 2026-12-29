/* What a stranger can and cannot do with the online database.
   node tests/online/strangers.mjs [https://your-own-copy.amplify.app]
   It saves one small map and deletes it again. */
import { check, database, result } from "./site.mjs";

const { url, key } = await database();
const KEY = "0123456789abcdef".repeat(2);
const encode = (text) => Buffer.from(text).toString("base64");
const MAP = JSON.stringify({
  v: 1,
  maps: [{ l: "A", f: 0, t: "TASK 1: Cloud test é\nNOTE: <img src=x onerror=alert(1)> ../../etc/passwd http://127.0.0.1:3000 <script>" }],
});

async function call(path, options = {}, apikey = key) {
  const headers = { "content-type": "application/json", prefer: "return=representation" };
  if (apikey) headers.apikey = apikey;
  const answer = await fetch(url + path, { ...options, headers });
  const text = await answer.text();
  let body = text;
  try {
    body = JSON.parse(text);
  } catch {}
  return { status: answer.status, body };
}
const run = (name, args, apikey) => call("/rest/rpc/" + name, { method: "POST", body: JSON.stringify(args) }, apikey);

const unknown = await run("shared_map", { map_id: crypto.randomUUID() });
check("an unknown map gives nothing", unknown.status === 200 && unknown.body.length === 0, unknown);

// the table itself is closed
const TABLE = [
  ["read", "/rest/shared_maps"],
  ["read one column", "/rest/shared_maps?select=id"],
  ["write", "/rest/shared_maps", { method: "POST", body: '{"body":"x","key_hash":"\\\\x00"}' }],
  ["change", "/rest/shared_maps?id=not.is.null", { method: "PATCH", body: '{"body":"x"}' }],
  ["delete", "/rest/shared_maps?id=not.is.null", { method: "DELETE" }],
];
for (const [name, path, options] of TABLE) {
  const r = await call(path, options);
  check(`the table refuses: ${name}`, [401, 403].includes(r.status) && r.body.code === "42501", r);
}

// the three functions
const saved = await run("share_map", { map_body: encode(MAP), delete_key: KEY });
check("saves a map", saved.status === 200 && /^[0-9a-f-]{36}$/.test(saved.body), saved);
const id = saved.body;
const read = async () => (await run("shared_map", { map_id: id })).body;
const given = await read();
check(
  "gives the map back, without its delete key",
  given[0]?.body === MAP && Object.keys(given[0]).sort().join() === "body,created_at,expires_at",
  given,
);
const wrong = await run("unshare_map", { map_id: id, delete_key: "f".repeat(32) });
check("a wrong key does not delete", wrong.body === false && (await read()).length === 1, wrong);
const right = await run("unshare_map", { map_id: id, delete_key: KEY });
check("the right key deletes", right.body === true && (await read()).length === 0, right);

for (const [name, text, message] of [
  ["nonsense", "x", "bad_map"],
  ["a map that is too big", JSON.stringify({ v: 1, maps: ["a".repeat(120001)] }), "too_big"],
]) {
  const r = await run("share_map", { map_body: encode(text), delete_key: KEY });
  check(`refuses ${name}`, r.status >= 400 && r.body.message === message, r);
}
const strange = await run("shared_map", { map_id: "abc" });
check("refuses a strange id", strange.status === 400 && /uuid/.test(strange.body.message), strange);

const none = await run("shared_map", { map_id: id }, "");
check("refuses without the public key", none.status === 401, none);
const other = await run("shared_map", { map_id: id }, "wrong");
check("refuses with a wrong public key", other.status === 401, other);

const account = await call("/auth/sign-up/email", {
  method: "POST",
  body: JSON.stringify({ email: "nobody@example.com", password: "long-enough-123", name: "x" }),
});
check("nobody can make an account", account.status >= 400, account);

result();
