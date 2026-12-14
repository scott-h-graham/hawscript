#!/usr/bin/env node
/* The HawScript command line. `haw file.haw` runs a file, plain `haw` gies ye a REPL. */
'use strict';
const fs = require('fs');
const path = require('path');
const readline = require('readline');
const Haw = require('../hawscript.js');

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
const host = { out, ask: q => readLine(q + ' ').then(a => (a === null ? '' : a)) };

async function repl() {
  out('HawScript ' + Haw.version + '. Type yer code. "cheerio" tae leave.', 'system');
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
  out('Cheerio.', 'system');
  if (rl && rl !== 'shut') rl.close();
}

async function main() {
  const args = process.argv.slice(2);
  if (args[0] === '--help' || args[0] === '-h') {
    out('Usage:\n  haw file.haw     run a file\n  haw              start the REPL\n  haw --version    whit version is this');
    return;
  }
  if (args[0] === '--version' || args[0] === '-v') { out('HawScript ' + Haw.version); return; }
  if (!args.length) return repl();
  let src;
  try { src = fs.readFileSync(path.resolve(args[0]), 'utf8'); }
  catch (e) { out("Haw! Ah cannae find '" + args[0] + "'. Ye sure that's where ye left it?", 'error'); process.exitCode = 1; return; }
  const ok = await Haw.run(src, host);
  if (rl && rl !== 'shut') rl.close();
  if (!ok) process.exitCode = 1;
}
main();
