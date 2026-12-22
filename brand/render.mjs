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

const html = readFileSync(join(here, 'index.html'));
const server = createServer((req, res) => { res.setHeader('content-type', 'text/html; charset=utf-8'); res.end(html); }).listen(0, '127.0.0.1');
await new Promise((r) => server.once('listening', r));
const url = `http://127.0.0.1:${server.address().port}/`;

const frames = [
  ['banner', 'banner.png'], ['before-after', 'before-after.png'], ['social', 'social-preview.png'],
  ['mark-tile', 'mark.png'], ['mark-dark', 'mark-dark.png'], ['wordmark', 'wordmark.png'], ['wordmark-dark', 'wordmark-dark.png'],
];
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
  await page.screenshot({ path: join(root, 'assets', file), format: 'png', clip: box });
  console.log('assets/' + file);
}
await browser.close();
server.close();
