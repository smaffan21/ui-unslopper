#!/usr/bin/env node
// Build a gallery page for a folder of reference captures, so the user can look through them and mark
// the ones they like. Works on capture-refs.mjs output and on any folder of screenshots.
//
//   node gallery.mjs design/references            writes design/references/index.html
//
// Each site becomes a card (first screen as the cover, every other screen behind a click). Subfolders
// become filters. Clicking Keep marks a pick; picks are saved in the browser, and "Copy picks" puts the
// list on the clipboard to paste back to the agent. Writes one self-contained HTML file; no dependencies.
import { readdirSync, statSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { join, relative, sep, basename, dirname } from 'node:path';

const root = process.argv[2];
if (!root || !existsSync(root)) { console.error('usage: node gallery.mjs <references-folder>'); process.exit(2); }
const IMG = /\.(jpe?g|png|webp)$/i;
const files = [];
(function walk(d) {
  for (const n of readdirSync(d)) {
    const p = join(d, n);
    if (statSync(p).isDirectory()) walk(p);
    else if (IMG.test(n)) files.push(relative(root, p).split(sep).join('/'));
  }
})(root);

// A site is "<folder>/<name>--*" (named captures) or the folder holding the images (capture-refs output).
const sites = new Map();
for (const f of files.sort()) {
  const name = basename(f);
  const dir = dirname(f) === '.' ? '' : dirname(f);
  const key = name.includes('--') ? (dir ? dir + '/' : '') + name.split('--')[0] : dir || name.replace(IMG, '');
  if (!sites.has(key)) sites.set(key, []);
  sites.get(key).push(f);
}
const rank = (f) => (/desktop-fold|desktop-00|^desktop\./.test(basename(f)) ? 0 : /desktop/.test(f) ? 1 : /mobile/.test(f) ? 3 : 2);
const data = [...sites].map(([key, imgs]) => {
  imgs.sort((a, b) => rank(a) - rank(b) || a.localeCompare(b));
  const parts = key.split('/');
  const group = parts.length > 1 ? parts[0] : 'all';
  let url = '';
  const tok = join(root, key, 'tokens.json');
  if (existsSync(tok)) { try { url = JSON.parse(readFileSync(tok, 'utf8')).url || ''; } catch {} }
  return { key, name: parts[parts.length - 1], group, url, imgs };
});
const groups = [...new Set(data.map((d) => d.group))];

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>References · ${basename(root.replace(/[\\/]+$/, '')) || 'gallery'}</title>
<style>
:root{--bg:#f6f6f4;--ink:#161616;--ink2:#5c5c58;--line:#dedcd6;--pick:#0f7b4a}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif}
header{position:sticky;top:0;z-index:2;background:var(--bg);border-bottom:1px solid var(--line);padding:14px 24px;display:flex;gap:12px;align-items:center;flex-wrap:wrap}
h1{font-size:18px;margin:0 16px 0 0}button{font:inherit;border:1px solid var(--line);background:#fff;color:var(--ink);border-radius:8px;padding:6px 12px;cursor:pointer}
button.on{background:var(--ink);color:#fff;border-color:var(--ink)}button:active{transform:scale(.97)}
.count{color:var(--ink2);margin-left:auto}
main{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:20px;padding:24px}
.card{background:#fff;border:1px solid var(--line);border-radius:10px;overflow:hidden;display:flex;flex-direction:column}
.card.picked{outline:3px solid var(--pick);outline-offset:-1px}
.cover{aspect-ratio:16/10;overflow:hidden;cursor:zoom-in;background:#eee}.cover img{width:100%;display:block}
.meta{padding:10px 12px;display:flex;gap:8px;align-items:center}.meta b{font-weight:600;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.meta a{color:var(--ink2);font-size:13px}.meta small{color:var(--ink2)}
.keep.on{background:var(--pick);border-color:var(--pick);color:#fff}
dialog{width:min(1500px,96vw);max-height:94vh;border:0;border-radius:10px;padding:0}dialog::backdrop{background:rgba(0,0,0,.6)}
.dlg-top{position:sticky;top:0;background:#fff;padding:10px 16px;display:flex;gap:10px;align-items:center;border-bottom:1px solid var(--line)}
.dlg-body{padding:16px;display:flex;gap:16px;align-items:flex-start;flex-wrap:wrap}.dlg-body img{max-width:100%;border:1px solid var(--line)}
.dlg-body img.m{max-width:390px}
</style></head><body>
<header><h1>References</h1><span id="filters"></span><button id="only">Picks only</button><button id="copy">Copy picks</button><span class="count" id="count"></span></header>
<main id="grid"></main>
<dialog id="dlg"><div class="dlg-top"><b id="dlg-title"></b><span style="flex:1"></span><button id="dlg-close">Close</button></div><div class="dlg-body" id="dlg-body"></div></dialog>
<script>
const DATA=${JSON.stringify(data)};const GROUPS=${JSON.stringify(groups)};
const KEY='ref-picks:'+location.pathname;let picks=new Set(JSON.parse(localStorage.getItem(KEY)||'[]'));let group='all-groups',only=false;
const save=()=>localStorage.setItem(KEY,JSON.stringify([...picks]));
const f=document.getElementById('filters');
for(const g of ['all-groups',...GROUPS]){if(GROUPS.length<2&&g!=='all-groups')continue;const b=document.createElement('button');b.textContent=g==='all-groups'?'All':g;b.onclick=()=>{group=g;draw()};b.dataset.g=g;f.append(b,' ')}
document.getElementById('only').onclick=e=>{only=!only;e.target.classList.toggle('on',only);draw()};
document.getElementById('copy').onclick=async()=>{const t=DATA.filter(d=>picks.has(d.key)).map(d=>'- '+d.key+(d.url?' ('+d.url+')':'')).join('\\n')||'(no picks yet)';try{await navigator.clipboard.writeText('Picks:\\n'+t)}catch{prompt('Copy:',t)}};
const dlg=document.getElementById('dlg');document.getElementById('dlg-close').onclick=()=>dlg.close();
function open(d){document.getElementById('dlg-title').textContent=d.key;const b=document.getElementById('dlg-body');b.innerHTML='';for(const s of d.imgs){const i=new Image();i.loading='lazy';i.src=s;if(/mobile/.test(s))i.className='m';b.append(i)}dlg.showModal()}
function draw(){const g=document.getElementById('grid');g.innerHTML='';let n=0;
for(const b of f.children)b.classList.toggle('on',b.dataset.g===group);
for(const d of DATA){if(group!=='all-groups'&&d.group!==group)continue;if(only&&!picks.has(d.key))continue;n++;
const c=document.createElement('div');c.className='card'+(picks.has(d.key)?' picked':'');
c.innerHTML='<div class="cover"><img loading="lazy" src="'+d.imgs[0]+'"></div><div class="meta"><b title="'+d.key+'">'+d.name+'</b>'+(d.url?'<a href="'+d.url+'" target="_blank" rel="noopener">site</a>':'')+'<small>'+d.imgs.length+'</small><button class="keep'+(picks.has(d.key)?' on':'')+'">'+(picks.has(d.key)?'Kept':'Keep')+'</button></div>';
c.querySelector('.cover').onclick=()=>open(d);
c.querySelector('.keep').onclick=()=>{picks.has(d.key)?picks.delete(d.key):picks.add(d.key);save();draw()};g.append(c)}
document.getElementById('count').textContent=n+' sites · '+picks.size+' kept'}
draw();
</script></body></html>`;
writeFileSync(join(root, 'index.html'), html);
console.log(`Wrote ${join(root, 'index.html')}: ${data.length} sites in ${groups.length} group(s). Open it in a browser.`);
