/* Temporary navbar verification harness (resilient: writes incrementally). */
const { spawn } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9661;
const BASE = "http://localhost:8082";
const ROOT = "C:\\Users\\User\\Desktop\\Projects\\VYRA\\.tmp-verify";
const PROFILE = path.join(ROOT, "profile3");
const OUT = path.join(ROOT, "shots");
fs.mkdirSync(OUT, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const getJSON = async (u) => (await fetch(u)).json();
const withTimeout = (p, ms, label) =>
  Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error("timeout " + label)), ms))]);

class CDP {
  constructor(ws) {
    this.ws = ws; this.id = 0; this.pending = new Map();
    ws.addEventListener("message", (ev) => {
      const m = JSON.parse(ev.data);
      if (m.id && this.pending.has(m.id)) {
        const { resolve, reject } = this.pending.get(m.id);
        this.pending.delete(m.id);
        m.error ? reject(new Error(JSON.stringify(m.error))) : resolve(m.result);
      }
    });
  }
  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((res, rej) => { this.pending.set(id, { resolve: res, reject: rej }); this.ws.send(JSON.stringify({ id, method, params })); });
  }
  async evaluate(expression) {
    const r = await this.send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails));
    return r.result.value;
  }
}

const PAGES = [
  { name: "home", url: "/" },
  { name: "details", url: "/game/elden-ring" },
  { name: "playstation", url: "/playstation" },
  { name: "offers", url: "/offers" },
  { name: "wishlist", url: "/wishlist" },
  { name: "cart", url: "/cart" },
  { name: "contact", url: "/contact" },
];
const VIEWPORTS = [
  { name: "desktop", width: 1440, height: 900, dsf: 1, mobile: false },
  { name: "mobile", width: 390, height: 844, dsf: 2, mobile: true },
];
const MEASURE = `(() => {
  const h = document.querySelector('.site-header');
  const brand = document.querySelector('.brand');
  const cs = getComputedStyle(h);
  return {
    cls: h.className,
    top: cs.top,
    bg: cs.backgroundColor,
    color: cs.color,
    blur: cs.backdropFilter,
    brand: getComputedStyle(brand).color,
    navCount: document.querySelectorAll('.site-header').length,
    scrollY: Math.round(window.scrollY),
    overflowX: document.documentElement.scrollWidth > window.innerWidth,
  };
})()`;

const OUTJSON = path.join(ROOT, "navbar-verify.json");
fs.writeFileSync(OUTJSON, "[]");

(async () => {
  try { fs.rmSync(PROFILE, { recursive: true, force: true }); } catch {}
  const chrome = spawn(CHROME, ["--headless=new", `--remote-debugging-port=${PORT}`, `--user-data-dir=${PROFILE}`,
    "--no-first-run", "--no-default-browser-check", "--disable-gpu", "--disable-dev-shm-usage", "--hide-scrollbars",
    "--force-color-profile=srgb", "about:blank"],
    { stdio: "ignore", detached: true, env: { ...process.env, TMP: ROOT, TEMP: ROOT } });
  chrome.unref();
  process.on("exit", () => { try { process.kill(chrome.pid); } catch {} });

  let v = null;
  for (let i = 0; i < 80; i++) { try { v = await getJSON(`http://127.0.0.1:${PORT}/json/version`); break; } catch { await sleep(250); } }
  if (!v) throw new Error("no devtools");
  const t = (await getJSON(`http://127.0.0.1:${PORT}/json/list`)).find((x) => x.type === "page");
  const ws = new WebSocket(t.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.addEventListener("open", res); ws.addEventListener("error", rej); });
  const cdp = new CDP(ws);
  await cdp.send("Page.enable"); await cdp.send("Runtime.enable");

  // Warm-up: first hit to a route makes Vite compile it (cold start). Do it once
  // so the very first measured case isn't racing a late HMR remount.
  await cdp.send("Page.navigate", { url: BASE + "/" });
  await sleep(4000);

  const results = [];
  for (const vp of VIEWPORTS) {
    for (const theme of ["dark", "light"]) {
      for (const page of PAGES) {
        const label = `${vp.name}/${theme}/${page.name}`;
        try {
          await withTimeout(cdp.send("Emulation.setDeviceMetricsOverride", { width: vp.width, height: vp.height, deviceScaleFactor: vp.dsf, mobile: vp.mobile }), 8000, "metrics");
          await withTimeout(cdp.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: theme }] }), 8000, "media");
          await cdp.evaluate(`(()=>{try{localStorage.clear()}catch(e){}})()`);
          await withTimeout(cdp.send("Page.navigate", { url: BASE + page.url }), 15000, "nav");
          await sleep(2400);
          await cdp.evaluate(`window.scrollTo(0,0)`); await sleep(400);
          const atTop = await cdp.evaluate(MEASURE);
          const shotTop = await cdp.send("Page.captureScreenshot", { format: "png" });
          fs.writeFileSync(path.join(OUT, `${vp.name}-${theme}-${page.name}-top.png`), Buffer.from(shotTop.data, "base64"));
          await cdp.evaluate(`window.scrollTo(0,700)`); await sleep(700);
          await cdp.evaluate(`window.scrollTo(0,600)`); await sleep(400);
          await cdp.evaluate(`window.scrollTo(0,700)`); await sleep(700);
          const scrolled = await cdp.evaluate(MEASURE);
          const shotSc = await cdp.send("Page.captureScreenshot", { format: "png" });
          fs.writeFileSync(path.join(OUT, `${vp.name}-${theme}-${page.name}-scrolled.png`), Buffer.from(shotSc.data, "base64"));
          results.push({ viewport: vp.name, theme, page: page.name, atTop, scrolled });
          console.error(`ok  ${label}  TOP ${atTop.cls} top=${atTop.top} bg=${atTop.bg} color=${atTop.color} | SCROLL ${scrolled.cls} top=${scrolled.top} bg=${scrolled.bg}`);
        } catch (e) {
          console.error(`ERR ${label}: ${e.message}`);
          results.push({ viewport: vp.name, theme, page: page.name, error: e.message });
        }
        fs.writeFileSync(OUTJSON, JSON.stringify(results, null, 2));
      }
    }
  }
  console.error("DONE " + results.length);
  try { ws.close(); } catch {}
  process.exit(0);
})().catch((e) => { console.error("FATAL", e.stack || e); process.exit(1); });
