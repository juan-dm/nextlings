/* A small remote control for Chrome, so the online checks need no packages.
   CHROME is the path of the browser. FLAGS are extra settings for it, separated by commas after "--". */
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const PATHS = [
  process.env.CHROME,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
];
export const wait = (ms) => new Promise((done) => setTimeout(done, ms));

export async function open() {
  const chrome = PATHS.find((p) => p && fs.existsSync(p));
  if (!chrome) throw Error("Chrome was not found. Put its path in CHROME.");
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "nextlings-check-"));
  const flags = process.env.FLAGS ? process.env.FLAGS.split(/,(?=--)/) : [];
  const child = spawn(
    chrome,
    ["--headless=new", "--remote-debugging-port=0", "--user-data-dir=" + profile, "--hide-scrollbars", ...flags, "about:blank"],
    { stdio: "ignore" },
  );
  // Chrome writes the port it chose in its profile folder
  let port;
  for (let i = 0; i < 100 && !port; i++) {
    await wait(100);
    try {
      port = fs.readFileSync(path.join(profile, "DevToolsActivePort"), "utf8").split("\n")[0];
    } catch {}
  }
  const pages = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
  const socket = new WebSocket(pages.find((p) => p.type === "page").webSocketDebuggerUrl);
  await new Promise((done) => (socket.onopen = done));

  const waiting = {};
  const errors = [];
  let count = 0;
  socket.onmessage = (event) => {
    const m = JSON.parse(event.data);
    if (m.id) waiting[m.id](m.result || m.error);
    else if (m.method === "Runtime.exceptionThrown") errors.push(m.params.exceptionDetails.exception?.description?.split("\n")[0]);
  };
  const send = (method, params = {}) =>
    new Promise((done) => {
      waiting[++count] = done;
      socket.send(JSON.stringify({ id: count, method, params }));
    });

  // run something in the page and get the answer back
  const ask = async (expression) => {
    const r = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
    return r.result?.value ?? r.exceptionDetails?.exception?.description?.split("\n")[0];
  };
  const go = async (url, width = 1440, height = 900) => {
    const mobile = width < 500;
    await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile });
    await send("Emulation.setTouchEmulationEnabled", { enabled: mobile, maxTouchPoints: 5 });
    await send("Page.navigate", { url });
    await wait(700);
    await ask("document.fonts.ready.then(() => 1)");
  };
  // press a button with the mouse, and say so when something else lies on top of it
  const click = async (selector) => {
    const spot = await ask(`(() => {
      const b = [...document.querySelectorAll(${JSON.stringify(selector)})].find((x) => x.getClientRects().length);
      if (!b) return null;
      const r = b.getBoundingClientRect(), x = r.x + r.width / 2, y = r.y + r.height / 2, t = document.elementFromPoint(x, y);
      return [x, y, !!t && (t === b || b.contains(t))];
    })()`);
    if (!spot) return "missing " + selector;
    for (const type of ["mouseMoved", "mousePressed", "mouseReleased"])
      await send("Input.dispatchMouseEvent", { type, x: spot[0], y: spot[1], button: "left", clickCount: 1 });
    await wait(150);
    return spot[2] ? "hit" : "covered " + selector;
  };
  const until = async (expression) => {
    for (let i = 0; i < 80; i++) {
      if ((await ask(expression)) === true) return true;
      await wait(100);
    }
    return false;
  };
  const close = async () => {
    socket.close();
    child.kill();
    await wait(400);
    fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  };
  await send("Page.enable");
  await send("Runtime.enable");
  await send("Network.enable");
  return { send, ask, go, click, until, close, errors };
}
