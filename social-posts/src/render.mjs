// Renders the social post visuals (PNG + PDF carousels) with headless Chrome.
// Usage: node social-posts/src/render.mjs [set]   (needs Google Chrome installed)
import { spawn } from 'node:child_process';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
// Optional argument picks the set: `node render.mjs fable` renders slides-fable.mjs into visuals-fable/.
const SET = process.argv[2];
const { slides } = await import(SET ? `./slides-${SET}.mjs` : './slides.mjs');

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', SET ? `visuals-${SET}` : 'visuals');
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const port = 9350;
const profile = mkdtempSync(join(tmpdir(), 'pb-social-'));
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let ws;
for (let i = 0; i < 60 && !ws; i++) {
  await sleep(250);
  try {
    const t = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
    const u = t.find((x) => x.type === 'page')?.webSocketDebuggerUrl;
    if (u) ws = new WebSocket(u);
  } catch {}
}
await new Promise((r) => ws.addEventListener('open', r));
let id = 0;
const pending = new Map();
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } });
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });

async function load(html, w, h) {
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: false });
  const f = join(profile, 'page.html');
  writeFileSync(f, html);
  await send('Page.navigate', { url: 'file://' + f });
  await sleep(400);
  await send('Runtime.evaluate', { expression: 'document.fonts.ready', awaitPromise: true });
  await sleep(250);
}

for (const set of slides) {
  const { name, w, h, pages, pdf } = set;
  const multi = pages.length > 1;
  const dir = multi ? join(ROOT, name) : ROOT;
  mkdirSync(dir, { recursive: true });
  for (let i = 0; i < pages.length; i++) {
    await load(pages[i], w, h);
    const shot = await send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: w, height: h, scale: 1 } });
    const file = multi ? join(dir, String(i + 1).padStart(2, '0') + '.png') : join(dir, name + '.png');
    writeFileSync(file, Buffer.from(shot.result.data, 'base64'));
  }
  if (pdf) {
    const body = pages.map((p) => p.replace(/^[\s\S]*<body[^>]*>/, '').replace(/<\/body>[\s\S]*$/, '')).join('');
    const head = pages[0].match(/<head>[\s\S]*<\/head>/)[0].replace('</head>', `<style>@page{size:${w}px ${h}px;margin:0}.slide{page-break-after:always;break-after:page}</style></head>`);
    await load(`<!doctype html><html>${head}<body>${body}</body></html>`, w, h);
    const out = await send('Page.printToPDF', { paperWidth: w / 96, paperHeight: h / 96, marginTop: 0, marginBottom: 0, marginLeft: 0, marginRight: 0, printBackground: true, preferCSSPageSize: true });
    writeFileSync(join(ROOT, name + '.pdf'), Buffer.from(out.result.data, 'base64'));
  }
  console.log('rendered', name, pages.length);
}
ws.close();
chrome.kill();
