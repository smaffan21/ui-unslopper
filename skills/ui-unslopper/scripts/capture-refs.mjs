#!/usr/bin/env node
// Capture reference sites for a design study: full-page screenshots at desktop and mobile, viewport
// slices you can read one at a time, and the computed styles of headings, body, buttons, cards and nav.
//
//   node capture-refs.mjs <out-dir> <url> [<url> ...]
//   node capture-refs.mjs <out-dir> --list sites.txt       (one URL per line, optional "slug url";
//                                                          a "# Group name" line puts the sites below it
//                                                          in their own folder, which the gallery filters by)
//
// Output per site: <out-dir>/<slug>/desktop.jpg, mobile.jpg, desktop-NN.jpg slices, tokens.json
// and <out-dir>/capture-log.txt. Screenshots are third-party material: keep them local (gitignore them)
// and use them to study, never to copy.
//
// Zero dependencies: drives an installed Chrome, Edge or Chromium through the small browser client in
// lib/cdp.mjs (from tasteskill, MIT). Node 22+. Set CHROME_PATH if needed.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { homedir } from 'node:os';

const here = dirname(fileURLToPath(import.meta.url));
const candidates = [
  join(here, 'lib', 'cdp.mjs'),
  join(here, '..', '..', 'design-taste-frontend', 'scripts', 'lib', 'cdp.mjs'),
  join(homedir(), '.claude', 'skills', 'design-taste-frontend', 'scripts', 'lib', 'cdp.mjs'),
  join(homedir(), '.agents', 'skills', 'design-taste-frontend', 'scripts', 'lib', 'cdp.mjs'),
];
const cdpPath = candidates.find(existsSync);
if (!cdpPath) {
  console.error('Browser client lib/cdp.mjs is missing. Looked in:\n' + candidates.join('\n'));
  process.exit(2);
}
const { Browser, sleep } = await import(pathToFileURL(cdpPath).href);

const args = process.argv.slice(2);
if (args.length < 2) {
  console.error('usage: node capture-refs.mjs <out-dir> <url> [<url> ...]\n       node capture-refs.mjs <out-dir> --list refs.txt');
  process.exit(2);
}
const outDir = resolve(args.shift());
let entries = [];
if (args[0] === '--list') {
  let group = '';
  for (const raw of readFileSync(args[1], 'utf8').split(/\r?\n/)) {
    const l = raw.trim();
    if (!l) continue;
    if (l.startsWith('#')) { group = l.replace(/^#+/, '').trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); continue; }
    const p = l.split(/\s+/);
    entries.push(p.length > 1 && !/^https?:/.test(p[0]) ? [p[0], p[1], group] : [null, p[0], group]);
  }
} else {
  entries = args.map((u) => [null, u, '']);
}
const slugOf = (url) => new URL(url).hostname.replace(/^www\./, '').replace(/[^a-z0-9]+/gi, '-').replace(/-+$/, '');
const sites = entries.map(([slug, url, group]) => [(group ? group + '/' : '') + (slug || slugOf(url)), url]);

// Scroll through so lazy images and scroll-triggered sections render before the capture.
async function settle(page) {
  await page.eval(async () => {
    const step = window.innerHeight * 0.8;
    for (let y = 0; y < document.body.scrollHeight && y < 30000; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
  });
  await sleep(800);
}

function readTokens() {
  const pick = (el) => {
    if (!el) return null;
    const s = getComputedStyle(el);
    return {
      text: (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 80),
      font: s.fontFamily, size: s.fontSize, weight: s.fontWeight, lineHeight: s.lineHeight,
      letterSpacing: s.letterSpacing, transform: s.textTransform, color: s.color, bg: s.backgroundColor,
      radius: s.borderRadius, border: s.border, shadow: s.boxShadow, padding: s.padding,
    };
  };
  const all = (sel, n = 4) => [...document.querySelectorAll(sel)].slice(0, n).map(pick);
  const body = getComputedStyle(document.body);
  return {
    title: document.title,
    body: { font: body.fontFamily, size: body.fontSize, lineHeight: body.lineHeight, color: body.color, bg: body.backgroundColor },
    h1: all('h1', 2), h2: all('h2', 4), h3: all('h3', 4), p: all('main p, p', 4),
    buttons: all('button, a[class*="btn"], a[class*="button"], [role="button"]', 8),
    inputs: all('input, textarea, select', 4),
    cards: all('[class*="card"], article', 4),
    nav: pick(document.querySelector('header, nav')),
    footer: pick(document.querySelector('footer')),
    fontsLoaded: [...document.fonts].filter((f) => f.status === 'loaded').map((f) => `${f.family} ${f.weight}`).slice(0, 12),
    pageHeight: document.documentElement.scrollHeight,
  };
}

mkdirSync(outDir, { recursive: true });
const log = [];
const browser = await Browser.launch();
for (const [slug, url] of sites) {
  const dir = join(outDir, slug);
  mkdirSync(dir, { recursive: true });
  for (const [name, width, height, mobile] of [['desktop', 1440, 900, false], ['mobile', 390, 844, true]]) {
    const page = await browser.newPage({ width, height, dsf: 1, mobile });
    try {
      await page.goto(url, { timeoutMs: 45000, settleMs: 1500 });
      await settle(page);
      await page.screenshot({ path: join(dir, `${name}.jpg`), fullPage: true, quality: 70 });
      if (name === 'desktop') {
        writeFileSync(join(dir, 'tokens.json'), JSON.stringify({ url, ...(await page.eval(readTokens)) }, null, 2));
        // One screen at a time, as a visitor scrolls, so each part of a long page can be read at full size.
        const total = Math.min(await page.eval(() => document.documentElement.scrollHeight), 16000);
        for (let i = 0, y = 0; y < total && i < 14; i++, y += height) {
          await page.eval(`window.scrollTo(0, ${y})`);
          await sleep(350);
          await page.screenshot({ path: join(dir, `desktop-${String(i).padStart(2, '0')}.jpg`), quality: 70 });
        }
      }
      log.push(`${slug} ${name} ok`);
    } catch (error) {
      log.push(`${slug} ${name} FAILED: ${String(error.message).split('\n')[0]}`);
    }
    await page.close();
  }
  console.log(log.slice(-2).join('\n'));
}
await browser.close();
writeFileSync(join(outDir, 'capture-log.txt'), log.join('\n') + '\n');
console.log(`\nSaved to ${outDir}. Read the slices, then write ANALYSIS.md (see references/reference-study.md).`);
