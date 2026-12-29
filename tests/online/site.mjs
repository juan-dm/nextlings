/* What the online checks share: the address of the website, its database, and one line for each check */
export const SITE = (process.argv[2] || "https://nextlings.amplify.app").replace(/\/$/, "") + "/";

// the address and the public key of the database are on the website itself, for every visitor
export async function database() {
  const text = await (await fetch(SITE + "share-config.js")).text();
  return JSON.parse(text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1));
}

const count = { ok: 0, bad: 0 };
export function check(name, good, seen = "") {
  count[good === true ? "ok" : "bad"]++;
  console.log(good === true ? "ok " : "BAD", name, good === true ? "" : JSON.stringify([good, seen]).slice(0, 600));
}
export function result() {
  console.log(`\n${count.ok} of ${count.ok + count.bad} checks passed on ${SITE}`);
  if (count.bad) process.exitCode = 1;
}
