#!/usr/bin/env node
// Render each brand frame in brand/index.html to a PNG in assets/.
//   node brand/render.mjs
import { createServer } from 'node:http';
import { readFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const { Browser, sleep } = await import(pathToFileURL(join(root, 'skills/ui-unslopper/scripts/lib/cdp.mjs')).href);

// Usage: node brand/render.mjs                         (the brand frames in index.html -> assets/)
//        node brand/render.mjs <file.html> id:out.png ...  (any frames of any page in brand/)
const argv = process.argv.slice(2);
const page_file = argv[0] && argv[0].endsWith('.html') ? argv.shift() : 'index.html';
const html = readFileSync(join(here, page_file.replace(/^brand[\\/]/, '')));
const server = createServer((req, res) => { res.setHeader('content-type', 'text/html; charset=utf-8'); res.end(html); }).listen(0, '127.0.0.1');
await new Promise((r) => server.once('listening', r));
const url = `http://127.0.0.1:${server.address().port}/?all`;

const custom = argv.map((a) => a.split(':'));
const defaults = [
  ['banner', 'banner.png'], ['before-after', 'before-after.png'], ['social', 'social-preview.png'],
  ['mark', 'mark.png'], ['mark-dark', 'mark-dark.png'], ['wordmark', 'wordmark.png'], ['wordmark-dark', 'wordmark-dark.png'],
];
const frames = custom.length ? custom : defaults;
mkdirSync(join(root, 'assets'), { recursive: true });
const browser = await Browser.launch({ width: 1800, height: 1200 });
const page = await browser.newPage({ width: 1800, height: 1200, dsf: 1 });
await page.goto(url, { settleMs: 2500 });
await page.eval(() => document.fonts.ready.then(() => true));
// One tall viewport, no scrolling, so element boxes are the screenshot's coordinates.
const full = await page.eval('Math.ceil(document.documentElement.scrollHeight)');
await page.setViewport({ width: 1800, height: full, dsf: 1 });
await sleep(400);
for (const [id, file] of frames) {
  const box = await page.eval(`(() => { const r = document.getElementById('${id}').getBoundingClientRect(); return { x: r.left, y: r.top, width: r.width, height: r.height }; })()`);
  const outPath = custom.length ? join(here, file) : join(root, 'assets', file);
  mkdirSync(dirname(outPath), { recursive: true });
  await page.screenshot({ path: outPath, format: 'png', clip: box });
  console.log(outPath);
}
await browser.close();
server.close();
