/* node tests/timed/build.mjs : makes tests/timed/nextlings-test.html, the test as one file to give to people. It works without internet */
import fs from "node:fs";
const N = new URL("../../nextlings/", import.meta.url);
const read = (file) => fs.readFileSync(new URL(file, N), "utf8");
const script = (file) => `<script>${read(file).replace(/<\/script/gi, "<\\/script")}</script>`;
const fonts = read("design-system/tokens.css").replace(/url\("(fonts\/[^"]+)"\)/g, (_, file) => {
  const data = fs.readFileSync(new URL("design-system/" + file, N)).toString("base64");
  return `url("data:font/woff2;base64,${data}")`;
});
const page = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; font-src data:; connect-src 'none'; form-action 'none'; base-uri 'none'">
<title>A small test, about 5 minutes</title>
<style>${fonts}\n${read("design-system/components/bundle.css")}\n${read("test.css")}</style></head>
<body class="sk"><div id="main" style="display:contents"></div>
${["design-system/components/bundle.js", "reader.js", "test-projects.js", "test.js"].map(script).join("\n")}</body></html>
`;
fs.writeFileSync(new URL("nextlings-test.html", import.meta.url), page);
console.log("tests/timed/nextlings-test.html", Math.round(page.length / 1024), "KB");
