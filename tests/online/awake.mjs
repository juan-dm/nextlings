/* Opens the website and one shared test map, like a visitor. It only reads.
   GitHub runs this once a day (.github/workflows/daily.yml): on the free plan, Amplify switches a database off after 7 days without use.
   node tests/online/awake.mjs [https://your-own-copy.amplify.app ID-OF-A-SHARED-MAP] */
import { check, database, result, SITE } from "./site.mjs";

const TEST_MAP = process.argv[3] || "7541e9db-6406-4cb4-ab02-4c8188d4a5b6";

for (const page of ["", "sample.html", "our-map.html", "your-map.html", "share.html"]) {
  const answer = await fetch(SITE + page);
  check(`page ${page || "front"}`, answer.status === 200 && /Nextlings/.test(await answer.text()), answer.status);
}

const { url, key } = await database();
// the first visit after a quiet time can be slow, so it gets three tries
let seen;
for (let i = 0; i < 3 && !seen?.length; i++) {
  if (i) await new Promise((done) => setTimeout(done, 20000));
  try {
    const answer = await fetch(url + "/rest/rpc/shared_map", {
      method: "POST",
      headers: { "content-type": "application/json", apikey: key },
      body: JSON.stringify({ map_id: TEST_MAP }),
      signal: AbortSignal.timeout(40000),
    });
    seen = await answer.json();
  } catch (error) {
    seen = String(error);
  }
}
check("the database gives the shared test map", Array.isArray(seen) && /TASK 1/.test(seen[0]?.body), seen);
if (seen[0]?.expires_at) console.log("    the test map stays until", seen[0].expires_at.slice(0, 10));

result();
