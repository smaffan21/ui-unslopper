#!/usr/bin/env node
// ui-unslopper installer.
// Installs the ui-unslopper skill into each coding agent's global skills folder, then fetches the design
// skills it calls from their authors' own repositories (a shallow, sparse git clone of just the skill folder).
//
//   node install.mjs                  install for every agent found (Claude Code, Codex)
//   node install.mjs --claude         Claude Code only   (--codex for Codex only)
//   node install.mjs --no-deps        only ui-unslopper, no companion skills
//   node install.mjs --update-deps    refresh companion skills this installer added before
//   node install.mjs --rules          also add a short UI rule to the agent's global instructions file
//   node install.mjs --dry-run        show what would happen
//   node install.mjs --uninstall      remove what this installer added
//
// It never overwrites a skill folder it did not create: an existing skill with the same name is left alone.
import { existsSync, mkdirSync, readFileSync, writeFileSync, cpSync, rmSync, chmodSync, mkdtempSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { homedir, tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const HOME = homedir();
const args = new Set(process.argv.slice(2));
const dry = args.has('--dry-run');
const MARK = '.ui-unslopper';
const START = '<!-- ui-unslopper:start -->';
const END = '<!-- ui-unslopper:end -->';

const DEPS = [
  { name: 'emil-design-eng', repo: 'emilkowalski/skill', path: 'skills/emil-design-eng' },
  { name: 'design-taste-frontend', repo: 'Leonxlnx/taste-skill', path: 'skills/taste-skill' },
  { name: 'impeccable', repo: 'pbakaus/impeccable', path: '.claude/skills/impeccable' },
  { name: 'frontend-design', repo: 'anthropics/skills', path: 'skills/frontend-design' },
  { name: 'web-design-guidelines', repo: 'vercel-labs/agent-skills', path: 'skills/web-design-guidelines' },
  { name: 'ux-copy', repo: 'anthropics/knowledge-work-plugins', path: 'design/skills/ux-copy' },
  { name: 'stop-slop', repo: 'hardikpandya/stop-slop', path: '' },
];

const agents = [
  { id: 'claude', name: 'Claude Code', home: join(HOME, '.claude'), skills: join(HOME, '.claude', 'skills'), rules: join(HOME, '.claude', 'CLAUDE.md') },
  { id: 'codex', name: 'Codex', home: join(HOME, '.codex'), skills: join(HOME, '.agents', 'skills'), rules: join(HOME, '.codex', 'AGENTS.md') },
];
const picked = agents.filter((a) => args.has('--' + a.id));
const targets = picked.length ? picked : agents.filter((a) => existsSync(a.home));
const say = (s) => console.log((dry ? '[dry run] ' : '') + s);
const ours = (dir) => existsSync(join(dir, MARK));

if (!targets.length) {
  console.log('No Claude Code (~/.claude) or Codex (~/.codex) folder found. Use --claude or --codex to install anyway,');
  console.log('or copy skills/ui-unslopper into your agent\'s skills folder by hand (see README).');
  process.exit(0);
}
if (Number(process.versions.node.split('.')[0]) < 22) console.warn(`Note: Node ${process.versions.node}. The screenshot and capture scripts need Node 22 or newer.`);

function place(src, dest, label) {
  if (existsSync(dest) && !ours(dest)) { say(`  skip ${label}: ${dest} exists and was not installed by ui-unslopper`); return; }
  say(`  install ${label} -> ${dest}`);
  if (dry) return;
  rmSync(dest, { recursive: true, force: true });
  mkdirSync(dirname(dest), { recursive: true });
  cpSync(src, dest, { recursive: true });
  rmSync(join(dest, '.git'), { recursive: true, force: true });
  writeFileSync(join(dest, MARK), 'Installed by ui-unslopper. Reinstalling replaces this folder.\n');
}

// Fetch each dependency once (shallow, sparse), then copy it to every target.
const fetched = new Map();
function fetchDep(dep) {
  if (fetched.has(dep.name)) return fetched.get(dep.name);
  const dir = mkdtempSync(join(tmpdir(), 'ui-unslopper-'));
  const git = (...a) => spawnSync('git', a, { cwd: dir, stdio: 'pipe', encoding: 'utf8' });
  let r = git('clone', '--depth', '1', '--filter=blob:none', '--sparse', `https://github.com/${dep.repo}.git`, 'repo');
  if (r.status === 0 && dep.path) r = spawnSync('git', ['sparse-checkout', 'set', dep.path], { cwd: join(dir, 'repo'), stdio: 'pipe', encoding: 'utf8' });
  if (r.status === 0 && !dep.path) r = spawnSync('git', ['sparse-checkout', 'disable'], { cwd: join(dir, 'repo'), stdio: 'pipe', encoding: 'utf8' });
  const src = join(dir, 'repo', dep.path);
  const ok = r.status === 0 && existsSync(join(src, 'SKILL.md'));
  if (!ok) console.warn(`  could not fetch ${dep.name} from github.com/${dep.repo} (${(r.stderr || 'no SKILL.md at ' + dep.path).trim().split('\n')[0]})`);
  fetched.set(dep.name, ok ? src : null);
  return ok ? src : null;
}

const needGit = !args.has('--no-deps') && !args.has('--uninstall');
if (needGit && spawnSync('git', ['--version']).status !== 0) {
  console.error('git is needed to fetch the companion skills. Install git, or run with --no-deps.');
  process.exit(1);
}

for (const a of targets) {
  console.log(`\n${a.name}`);
  const own = join(a.skills, 'ui-unslopper');
  if (args.has('--uninstall')) {
    for (const n of ['ui-unslopper', ...DEPS.map((d) => d.name)]) {
      const d = join(a.skills, n);
      if (ours(d)) { say(`  remove ${d}`); if (!dry) rmSync(d, { recursive: true, force: true }); }
    }
  } else {
    place(join(HERE, 'skills', 'ui-unslopper'), own, 'ui-unslopper');
    if (!args.has('--no-deps')) {
      for (const dep of DEPS) {
        const dest = join(a.skills, dep.name);
        if (existsSync(dest) && ours(dest) && !args.has('--update-deps')) { say(`  keep ${dep.name} (already installed; --update-deps refreshes it)`); continue; }
        if (existsSync(dest) && !ours(dest)) { say(`  keep your own ${dep.name}`); continue; }
        if (dry) { say(`  fetch ${dep.name} from github.com/${dep.repo} -> ${dest}`); continue; }
        const src = fetchDep(dep);
        if (src) place(src, dest, `${dep.name} (github.com/${dep.repo})`);
      }
      const launcher = join(a.skills, 'impeccable', 'scripts', 'impeccable');
      if (!dry && process.platform !== 'win32' && existsSync(launcher)) chmodSync(launcher, 0o755);
    }
  }

  const old = existsSync(a.rules) ? readFileSync(a.rules, 'utf8') : '';
  const re = new RegExp(`${START}[\\s\\S]*?${END}`);
  if (args.has('--uninstall') && re.test(old)) {
    say(`  remove the rule block from ${a.rules}`);
    if (!dry) writeFileSync(a.rules, old.replace(re, '').replace(/\n{3,}$/, '\n'));
  } else if (args.has('--rules') && !args.has('--uninstall')) {
    const block = `${START}\n${readFileSync(join(HERE, 'RULES.md'), 'utf8').replaceAll('{{SKILLS}}', a.skills.replace(/\\/g, '/')).trim()}\n${END}`;
    const next = re.test(old) ? old.replace(re, block) : (old.trim() ? old.replace(/\s*$/, '\n\n') : '') + block + '\n';
    say(`  write the rule block to ${a.rules}`);
    if (!dry) { mkdirSync(dirname(a.rules), { recursive: true }); writeFileSync(a.rules, next); }
  }
}

for (const p of fetched.values()) if (p) { try { rmSync(join(p, '..', '..'), { recursive: true, force: true }); } catch {} }
if (!args.has('--uninstall')) {
  console.log('\nDone. Start a new agent session, then try: "unslop my homepage" or "set up the UI for this app with ui-unslopper".');
  if (!args.has('--rules')) console.log('Optional: node install.mjs --rules adds a short rule so every UI task goes through ui-unslopper.');
}
