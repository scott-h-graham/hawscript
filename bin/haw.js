#!/usr/bin/env node
/* The HawScript command line.
     haw file.haw              run a file
     haw                       REPL
     haw maw file.haw          get yer maw tae look at yer code (the linter)
     haw tidy file.haw         get her tae tidy it fur ye (rewrites the file)
     haw clyde file.haw        Clyde, the Clydebuilt "AI" pair programmer
     haw messages list|get|bin the package manager
     haw lsp                   start the Language Server Patter */
'use strict';
const fs = require('fs');
const path = require('path');
const readline = require('readline');
const Haw = require('../hawscript.js');
const Tools = require('../tooling.js');
const SHOP = require('../messages.js');

process.stdout.on('error', e => { if (e && e.code === 'EPIPE') process.exit(0); });
const tty = process.stdout.isTTY;
const paint = (code, s) => (tty ? '\x1b[' + code + 'm' + s + '\x1b[0m' : s);
const STYLE = { shout: '1;33', mutter: '2;3', warn: '33', error: '1;31', system: '2' };

function out(text, kind) {
  const s = STYLE[kind] ? paint(STYLE[kind], text) : text;
  (kind === 'error' ? process.stderr : process.stdout).write(s + '\n');
}

let rl = null;
const queue = [], waiters = [];
function lines() {
  if (rl) return;
  rl = readline.createInterface({ input: process.stdin });
  rl.on('line', l => (waiters.length ? waiters.shift()(l) : queue.push(l)));
  rl.on('close', () => { while (waiters.length) waiters.shift()(null); rl = 'shut'; });
}
function readLine(prompt) {
  lines();
  process.stdout.write(prompt);
  if (queue.length) return Promise.resolve(queue.shift());
  if (rl === 'shut') return Promise.resolve(null);
  return new Promise(r => waiters.push(r));
}
let pkgDirs = [path.join(process.cwd(), 'messages')];
async function loadPackage(name) {
  for (const dir of pkgDirs) {
    const f = path.join(dir, name + '.haw');
    if (fs.existsSync(f)) return fs.readFileSync(f, 'utf8');
  }
  if (SHOP[name]) throw new Error("Ye've no goat '" + name + "' in. Nip oot fur it first: haw messages get " + name);
  throw new Error("The shop's no goat '" + name + "'. See whit's in: haw messages list");
}
const host = { out, loadPackage, ask: q => readLine(q + ' ').then(a => (a === null ? '' : a)) };

function readFile(file) {
  if (!file) { out('Haw! Which file? Ye never said.', 'error'); process.exitCode = 1; return null; }
  try { return fs.readFileSync(path.resolve(file), 'utf8'); }
  catch (e) { out("Haw! Ah cannae find '" + file + "'. Ye sure that's where ye left it?", 'error'); process.exitCode = 1; return null; }
}
function runMaw(file) {
  const src = readFile(file); if (src === null) return;
  const r = Tools.maw(src);
  out('Yer maw is lookin at ' + path.basename(file) + '...', 'system');
  for (const n of r.notes) out('  Line ' + n.line + ': ' + n.msg, r.syntax ? 'error' : 'warn');
  out(r.verdict, r.ok ? 'shout' : 'say');
  if (!r.ok) process.exitCode = 1;
}
function runTidy(file) {
  const src = readFile(file); if (src === null) return;
  const neat = Tools.tidy(src);
  if (neat !== src) fs.writeFileSync(path.resolve(file), neat);
  out(neat !== src ? "Yer maw's been through " + path.basename(file) + " wae the hoover." : 'Nothin tae tidy in ' + path.basename(file) + '.', 'system');
  const left = Tools.formatting(neat).notes;
  for (const n of left) out('  Line ' + n.line + ': ' + n.msg, 'warn');
  out(left.length ? "Ah've tidied whit ah can. The rest is oan you." : 'No bad.', left.length ? 'say' : 'shout');
}
function runClyde(file) {
  const src = readFile(file); if (src === null) return;
  const lines = Tools.clyde(src);
  lines.forEach((l, i) => out(l, i === lines.length - 1 ? 'shout' : 'system'));
}
function runMessages(args) {
  const dir = path.join(process.cwd(), 'messages');
  const cmd = args[0], names = args.slice(1);
  if (cmd === 'list' || !cmd) {
    out("Whit's in the shop:");
    for (const k of Object.keys(SHOP)) out('  ' + k.padEnd(8) + (fs.existsSync(path.join(dir, k + '.haw')) ? '[goat it] ' : '          ') + SHOP[k].blurb);
    out('\nGet wan wae: haw messages get <name>', 'system');
    return;
  }
  if (cmd === 'get') {
    if (!names.length) { out("Get whit? Ye never said. Try: haw messages list", 'error'); process.exitCode = 1; return; }
    out("Ah'm away fur the messages...", 'system');
    for (const n of names) {
      if (!SHOP[n]) { out("  The shop's no goat '" + n + "'.", 'error'); process.exitCode = 1; continue; }
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, n + '.haw'), SHOP[n].code);
      out('  goat ' + n + '  ->  messages/' + n + '.haw');
    }
    out("That's me back.", 'system');
    return;
  }
  if (cmd === 'bin') {
    for (const n of names) {
      const f = path.join(dir, n + '.haw');
      if (fs.existsSync(f)) { fs.unlinkSync(f); out("  binned " + n + ". The cooncil will be roon fur it eventually."); }
      else out("  Ye never hud '" + n + "' in the first place.", 'warn');
    }
    return;
  }
  out("Ah don't know 'messages " + cmd + "'. It's list, get or bin.", 'error'); process.exitCode = 1;
}

async function repl() {
  out('Hullawrerr! HawScript ' + Haw.version + '. Type yer code. "cheerio" tae leave.', 'system');
  const interp = new Haw.Interp(Object.assign({ quiet: true }, host));
  for (;;) {
    let src = await readLine(paint('33', 'haw> '));
    if (src === null || src.trim() === 'cheerio' || src.trim() === "that's me") break;
    // keep readin while brackets are still open
    const open = s => (s.match(/[{(\[]/g) || []).length - (s.match(/[})\]]/g) || []).length;
    while (open(src) > 0) { const more = await readLine(paint('2', '...  ')); if (more === null) break; src += '\n' + more; }
    if (!src.trim()) continue;
    await interp.run(src);
    if (interp.last !== null && interp.last !== undefined) out('=> ' + Haw.show(interp.last, true), 'mutter');
  }
  out('Haste ye back.', 'system');
  if (rl && rl !== 'shut') rl.close();
}

async function main() {
  const args = process.argv.slice(2);
  if (args[0] === '--help' || args[0] === '-h') {
    out(['Usage:', '  haw file.haw                 run a file', '  haw                          start the REPL',
      '  haw maw file.haw             get yer maw tae look at yer code', '  haw tidy file.haw            get her tae tidy it fur ye (rewrites the file)', '  haw clyde file.haw           Clyde, the Clydebuilt "AI" pair programmer',
      '  haw messages list            see whit packages are in the shop', '  haw messages get <name>      nip oot fur a package',
      '  haw messages bin <name>      bin a package', '  haw lsp                      start the Language Server Patter',
      '  haw --version                whit version is this'].join('\n'));
    return;
  }
  if (args[0] === '--version' || args[0] === '-v') { out('HawScript ' + Haw.version); return; }
  if (!args.length) return repl();
  if (args[0] === 'maw') return runMaw(args[1]);
  if (args[0] === 'clyde') return runClyde(args[1]);
  if (args[0] === 'tidy') return runTidy(args[1]);
  if (args[0] === 'messages') return runMessages(args.slice(1));
  if (args[0] === 'lsp') { require('../lsp/server.js'); return; }
  const src = readFile(args[0]); if (src === null) return;
  pkgDirs = [path.join(path.dirname(path.resolve(args[0])), 'messages'), path.join(process.cwd(), 'messages')];
  const look = Tools.inspect(src);
  for (const l of look.lines) out((l.kind === 'maw' ? '  ' : '') + l.text, l.kind === 'maw' ? 'warn' : l.kind === 'verdict' ? 'shout' : l.kind);
  if (look.block) { out('(Try: haw tidy ' + args[0] + ')', 'system'); process.exitCode = 1; return; }
  if (look.lines.length) out('');
  const ok = await Haw.run(src, host);
  if (rl && rl !== 'shut') rl.close();
  if (!ok) process.exitCode = 1;
}
main();
