/* HawScript tooling: maw (the linter), Clyde (the "AI"), an the patter behind the Language Server. */
(function (root) {
'use strict';
const Haw = (typeof module !== 'undefined' && module.exports) ? require('./hawscript.js') : root.HawScript;

/* ---- whit everythin does: used fur autocomplete an hover ---- */
const DOCS = {
  say: ['say(x, ...)', 'Says it.'], shout: ['shout(x)', 'SAYS IT!'], mutter: ['mutter(x)', 'says it under its breath.'],
  ask: ['ask(question)', 'Asks ye somethin an waits fur an answer.'],
  geez_a_look: ['geez_a_look(x)', 'Shows ye whit a thing really is. Fur debuggin.'],
  in_weegie: ['in_weegie(patter)', 'Translates fae English.'],
  slag: ['slag(name)', 'An insult.'], compliment: ['compliment(name)', 'The highest praise we\'ve goat: "No bad."'],
  hoo_mony: ['hoo_mony(x)', 'Coonts it.'], add_tae: ['add_tae(list, x)', 'Sticks wan oan the end.'], tak_aff: ['tak_aff(list)', 'Taks the last wan aff.'],
  has_goat: ['has_goat(x, thing)', 'Is it in there?'], whaur_is: ['whaur_is(x, thing)', 'Whaur in the list is it? -1 if it isnae.'],
  chib: ['chib(x, fae, tae)', 'Cuts a bit oot ae a list or some patter.'],
  sort_oot: ['sort_oot(list)', 'Pits them in order.'], backwards: ['backwards(x)', 'The ither wey roon.'],
  stick_thegither: ['stick_thegither(list, wae)', 'Joins a list intae patter.'], split_up: ['split_up(patter, at)', 'Splits patter intae a list.'],
  dae_tae_each: ['dae_tae_each(list, joab)', 'Map, fur the posh.'], pick_oot: ['pick_oot(list, joab)', 'Filter.'], boil_doon: ['boil_doon(list, joab, start)', 'Reduce.'],
  big_yin: ['big_yin(list)', 'The biggest. Named efter Billy Connolly, the Big Yin.'], wee_yin: ['wee_yin(list)', 'The weest.'], keys_ae: ['keys_ae(poke)', 'The labels oan a poke.'],
  weld: ['weld(a, b)', 'Joins two lists or two bits ae patter. Billy Connolly wis a welder oan the Clyde afore the comedy.'],
  empty: ['empty(x)', "Is there hee-haw in it? Kevin Bridges telt the world whit an empty is."],
  whits_heavier: ['whits_heavier(a, b)', "Efter Limmy's Show. It's the steel. It's ayeways the steel."],
  loud: ['loud(x)', 'IN CAPITALS.'], quiet: ['quiet(x)', 'in wee letters.'],
  roond: ['roond(n, places)', 'Roonds it.'], flair: ['flair(n)', 'Doon tae the flair.'], ceilin: ['ceilin(n)', 'Up tae the ceilin.'],
  smackeroonies: ['smackeroonies(n)', 'Makes a number look like money: £9.50.'], lucky_dip: ['lucky_dip(a, b)', 'A random number. Or gie it a list.'],
  square_go: ['square_go(a, b)', 'Settles it. The bigger wan wins.'], roughly: ['roughly(a, b)', 'Are they within a bawhair ae each ither?'],
  number_fae: ['number_fae(x)', 'Makes a number oot ae patter. hee_haw if it cannae.'], patter_fae: ['patter_fae(x)', 'Makes patter oot ae anythin.'],
  the_weather: ['the_weather()', 'Checks the weather. Ye already know.'], whit_time_is_it: ['whit_time_is_it()', '"The back ae nine." Close enough.'],
  whens_the_bus: ['whens_the_bus()', '"Due."'], ask_yer_maw: ['ask_yer_maw(q)', 'Ask yer da.'], ask_yer_da: ['ask_yer_da(q)', 'Ask yer maw.'],
  ask_yer_granny: ['ask_yer_granny(q)', 'Wisdom. No necessarily relevant.'], swear_doon: ['swear_doon(x)', 'An assertion. Lyin is an error.'],
  haud_oan: ['haud_oan(ms)', 'Waits.'], whit_is: ['whit_is(x)', 'Whit kind ae thing is it?'],
  whaur_fae: ['whaur_fae("name")', "Where a variable's fae, whit line it wis born oan, an who its faither is."],
  wheesht: ['wheesht()', 'Haud yer wheesht. Naebody says anythin till ye speak_up().'], speak_up: ['speak_up()', 'Undoes a wheesht.'],
  clype: ['clype(x)', 'Tells oan a value: prints it wae its line number, then hauns it back.'],
  shoogle: ['shoogle(list)', 'Gies it a shoogle. A shuffle, fur the posh.'],
  heid: ['heid(x)', 'The first wan.'], bahookie: ['bahookie(x)', 'The last wan.'],
  chappy: ['chappy(joab)', 'Chaps the door an runs awa: cries the joab an ignores whitever happens.'],
  oscar_slater: ['oscar_slater(ms)', 'See ye Oscar Slater. Waits. Rhymin slang fur later.'],
  the_noo: ['the_noo()', 'The time right noo, in milliseconds.'], kelvin: ['kelvin(celsius)', 'Celsius tae Kelvin. Lord Kelvin wis a Glesga Uni man.'],
  whits_the_hampden: ['whits_the_hampden()', "Whit's the score? Hampden Roar. Hoo yer program's gettin oan."],
  whits_it_called: ['whits_it_called()', 'Cumbernauld.'], is_the_tower_open: ['is_the_tower_open()', "naw. It's been shut maist ae its life."],
  bridge_tae_naewhere: ['bridge_tae_naewhere()', "Fur bits ye huvnae built yet. Like the wans ower the M8."],
  chocolate_experience: ['chocolate_experience()', 'February 2024. Never forget.'],
  hoo_dae_ye_say: ['hoo_dae_ye_say(place)', 'Milngavie an the rest.'], st_mungo: ['st_mungo()', 'The bird, the tree, the bell an the fish.'],
  set_ye_back: ['set_ye_back(thing)', 'Hoo much did it set ye back? Try a fresh Rolex.'],
  good_morning_glasgow: ['good_morning_glasgow()', 'Gets a simple "Mornin!" back. Ye can also jist write: good morning glasgow'],
  finnieston_cran: ['finnieston_cran(x)', "Lifts hee-haw. That's how there's nae hoistin. It's cran, no crane."],
  away_tae_yoker: ['away_tae_yoker(x)', 'Sends a value tae Yoker. Ye only know it fae the front ae the bus.'],
  jacqueline_mccafferty: ['jacqueline_mccafferty("x")', "Tells ye whit a variable used tae be, an no tae judge it."],
  barras: ['barras(thing)', 'Gets ye wan. Nae questions.'], frank_get_the_door: ['frank_get_the_door()', 'Ends the program. Fur Janey Godley.'],
  buckie: ['buckie()', 'Anither bottle. Chynges how yer program talks. Ye get four.'], hoo_steamin: ['hoo_steamin()', "Whit state yer program's in."],
  mad_wae_it: ['mad_wae_it()', 'aye efter three Buckie.'], sober_up: ['sober_up()', 'A roll n sausage an a can ae ginger.']
};
const MEMBERS = {
  chippy: ['order(', 'menu', 'deep_fry('], console: ['log('],
  subway: ['stoaps', 'next_stoap(', 'hoo_mony_stoaps(', 'whit_circle(', 'last_train('], piece: ['fillins', 'make(', 'roll(', 'double_decker('],
  glesga: ['facts', 'nicknames', 'fact(', 'also_cried('], steamie: ['talk('],
  banter: ['patter', 'gie_us_wan(', 'heckle('], fitba: ['score(', 'thistle(']
};
const PHRASES = [
  ['haud ', 'a variable'], ['ayeways ', 'a variable wae a cone oan it'], ['joab ', 'a function'], ['gie back ', 'return'],
  ['gie it a go {', 'try'], ["but if it's gubbed (whit_happened) {", 'catch'], ['either wey {', 'finally'],
  ['see if (', 'if'], ['or if (', 'else if'], ['or else {', 'else'], ['keep gaun while (', 'while'], ['keep gaun {', 'forever'],
  ['fur each (', 'for each'], ['dae it 3 times {', 'repeat'], ['chuck it', 'break'], ['never mind', 'continue'],
  ['gonnae ', 'politeness'], ['gonnae no ', 'skip this line'], ['greet "', 'throw'], ['cheerio', 'stoap the program'], ["that's me", 'stoap the program'],
  ['by the way, ', 'a comment'], ['nip oot fur "', 'get a package'], ['nae messin', 'Strict mode. First line only'],
  ['good morning glasgow', 'gets a simple "Mornin!" back'], ['wan o they wans', '1'], ['two o they wans', '2'], ['three o they wans', '3'],
  ["gie's ", 'politeness, fur orderin'], ['aye right', 'naw. Two positives make a negative'], ['bolt', 'stoap the program'], ['gie it laldy {', 'everythin in here gets shouted'],
  ['dae it the morra {', 'never runs. The morra never comes'], ['haud the bus', 'wait a second'],
  ['aye', 'true'], ['naw', 'false'], ['hee_haw', 'nothin'], ['mibbe', 'aye or naw, at random'], ['isnae ', 'not equal'],
  ['is mair than ', 'greater than'], ['is less than ', 'less than'], ['mair than ', 'greater than'], ['less than ', 'less than'],
  ['fae number', 'a type'], ['fae patter', 'a type'], ['fae aye_or_naw', 'a type'], ['fae list', 'a type'], ['fae poke', 'a type'], ['fae joab', 'a type'],
  ['hunner', '100'], ['thoosan', '1000'], ['heaps', 'infinity'], ['a_bawhair', '0.000000001'], ['a_fiver', '5'], ['a_tenner', '10'],
  ['chippy.', 'the chippy']
].concat(Object.keys(DOCS).map(k => [k + '(', DOCS[k][1]]));
const AUNTIE = [', so it is', ', by the way', ', pal', ' an that', ', know whit ah mean?', ', nae bother'];

/* Autocomplete that finishes yer sentences, like yer auntie. Gie it the line up tae the cursor. */
function complete(before) {
  const line = before.slice(before.lastIndexOf('\n') + 1);
  const quotes = (line.replace(/\\./g, '').match(/"/g) || []).length;
  if (quotes % 2 === 1) return /[A-Za-z!?.]$/.test(line) ? AUNTIE.map(a => ({ label: '…' + a.trim(), insert: a, replace: 0, detail: 'yer auntie finishin yer sentence' })) : [];
  const mem = line.match(/([A-Za-z_]+)\.([A-Za-z_]*)$/);
  if (mem && MEMBERS[mem[1]]) {
    return MEMBERS[mem[1]].filter(m => m.startsWith(mem[2]) && m !== mem[2])
      .map(m => ({ label: mem[1] + '.' + m, insert: m, replace: mem[2].length, detail: mem[1] }));
  }
  const words = line.match(/[A-Za-z_']+[ ]?/g) || [];
  const tailEnd = line.match(/[A-Za-z_']+ ?$/);
  if (!tailEnd) return [];
  for (let k = Math.min(4, words.length); k >= 1; k--) {
    const m = line.match(new RegExp("((?:[A-Za-z_']+ ){" + (k - 1) + "}[A-Za-z_']+ ?)$"));
    if (!m) continue;
    const tail = m[1], low = tail.toLowerCase();
    if (k === 1 && tail.trim().length < 2) return [];
    const hits = PHRASES.filter(p => p[0].toLowerCase().startsWith(low) && p[0].length > tail.length);
    if (hits.length) return hits.slice(0, 7).map(p => ({ label: p[0].trim(), insert: p[0], replace: tail.length, detail: p[1] }));
  }
  return [];
}
function hover(word) {
  if (DOCS[word]) return '`' + DOCS[word][0] + '`\n\n' + DOCS[word][1];
  const p = PHRASES.find(x => x[0].trim() === word || x[0].trim().split(/[ (]/)[0] === word);
  if (p && !DOCS[word]) return '`' + p[0].trim() + '`\n\n' + p[1];
  if (Haw.POSH[word]) return "Awfy posh. We say `" + Haw.POSH[word] + "` roon here.";
  if (word === 'ken') return 'Dae ah look like ah\'m fae Edinburgh?';
  return null;
}

/* ---- formattin: whit yer maw looks at afore she'll let yer code run ---- */
// Splits a line intae code, patter (strings) an comment, so we never touch whit's inside quotes.
function segments(line) {
  const segs = []; let buf = '', i = 0;
  const flush = () => { if (buf) { segs.push({ text: buf, kind: 'code' }); buf = ''; } };
  while (i < line.length) {
    const c = line[i], prev = i ? line[i - 1] : '';
    const wordBefore = /[A-Za-z0-9_]/.test(prev);
    if (c === '#' || (c === '/' && line[i + 1] === '/') || (!wordBefore && /^by[ \t]+the[ \t]+way\b/.test(line.slice(i)))) {
      flush(); segs.push({ text: line.slice(i), kind: 'comment' }); return segs;
    }
    if (c === '"' || (c === "'" && !wordBefore)) {
      let j = i + 1;
      while (j < line.length && line[j] !== c) j += line[j] === '\\' ? 2 : 1;
      flush(); segs.push({ text: line.slice(i, Math.min(j + 1, line.length)), kind: 'patter' }); i = j + 1; continue;
    }
    buf += c; i++;
  }
  flush(); return segs;
}
const bare = line => segments(line).map(s => (s.kind === 'code' ? s.text : s.kind === 'patter' ? '""' : '')).join('');
// Hoo far in each line should be: wan step fur every line that opened a bracket that's still open.
function depths(src) {
  const toks = Haw.lex(src), n = src.split('\n').length;
  const byLine = Array.from({ length: n + 2 }, () => []);
  for (const t of toks) if (t.type === 'op' && '()[]{}'.includes(t.value) && t.value.length === 1) byLine[t.line].push(t.value);
  const coded = new Set(toks.filter(t => t.type !== 'nl' && t.type !== 'eof').map(t => t.line));
  const stack = [], out = [];
  for (let L = 1; L <= n; L++) {
    const ops = byLine[L]; let i = 0;
    const first = toks.find(t => t.line === L && t.type !== 'nl');
    if (first && first.type === 'op' && ')]}'.includes(first.value)) while (i < ops.length && ')]}'.includes(ops[i])) { stack.pop(); i++; }
    out.push({ depth: new Set(stack).size, code: coded.has(L) });
    for (; i < ops.length; i++) { if ('([{'.includes(ops[i])) stack.push(L); else stack.pop(); }
  }
  return out;
}
const OPS = /\s*(==|!=|<=|>=|\+=|-=|\*=|\/=|=)\s*/g;
function formatting(src) {
  const notes = []; const note = (line, msg) => notes.push({ line, msg, fmt: true });
  const lines = src.split('\n');
  let info;
  try { info = depths(src); } catch (e) { if (e && e.haw) return { notes, midden: false, excused: false }; throw e; }
  const squint = [];
  lines.forEach((l, i) => {
    if (!info[i].code) return;
    const lead = l.match(/^[ \t]*/)[0];
    if (!lead.includes('\t') && lead.length !== info[i].depth * 4) squint.push({ line: i + 1, got: lead.length, want: info[i].depth * 4 });
  });
  if (squint.length) note(squint[0].line, 'This line is ' + squint[0].got + ' space' + (squint[0].got === 1 ? '' : 's') + ' in an it should be ' + squint[0].want + '.' +
    (squint.length > 1 ? ' An ' + (squint.length - 1) + ' mair like it.' : '') + " It's squinter than the Squinty Bridge.");
  const first = (test) => lines.findIndex((l, i) => test(l, i));
  const hit = (i, msg) => { if (i >= 0) note(i + 1, msg); };
  hit(first(l => /^\s*\t/.test(l)), "Tabs? It's fower spaces in this hoose. Wur ye raised in a barn?");
  hit(first(l => /\S[ \t]+$/.test(l)), "There's spaces hingin aff the end ae this line. Ah'm no pickin up efter ye.");
  hit(first(l => l.length > 90), 'This line goes oan longer than yer uncle at a weddin. Break it up.');
  hit(first(l => { const b = bare(l); let m; OPS.lastIndex = 0; const re = /==|!=|<=|>=|\+=|-=|\*=|\/=|=/g; while ((m = re.exec(b))) { if (b[m.index - 1] !== ' ' || b[m.index + m[0].length] !== ' ') return true; } return false; }),
    "That '=' is squashed in like the last bus hame. Gie it a space either side.");
  hit(first(l => /[A-Za-z0-9_)\]][+*\/%][A-Za-z0-9_(\[]/.test(bare(l))), "Yer sums are aw squashed thegither. Pit spaces roon the + an the *.");
  hit(first(l => /,[^\s]/.test(bare(l))), 'Efter a comma ye tak a breath. Pit a space in.');
  hit(first(l => /\)\{/.test(bare(l))), "There's nae space afore that {. It's no gonnae bite ye.");
  hit(first(l => bare(l).includes(';')), 'Two things oan the wan line? Wan at a time, this isnae a buffet.');
  hit(first(l => bare(l).trim() === '{'), "That { is staunin oan its ain like a wean at a school disco. Pit it at the end ae the line above.");
  hit(first((l, i) => i >= 2 && !l.trim() && !lines[i - 1].trim() && !lines[i - 2].trim() && lines.slice(i).some(x => x.trim())), 'Ye could park a bus in that gap. Wan empty line is plenty.');
  notes.sort((a, b) => a.line - b.line);
  return { notes, midden: notes.length >= 3, excused: /ah'll tidy it later/i.test(src) };
}
/* Tidies whit can be tidied: the indentin, the spaces, the gaps. The rest is oan you. */
function tidy(src) {
  let info;
  try { info = depths(src); } catch (e) { if (e && e.haw) return src; throw e; }
  const out = [];
  src.split('\n').forEach((l, i) => {
    const t = l.trim();
    if (!t) { if (out.length < 2 || out[out.length - 1] !== '' ) out.push(''); return; }
    const fixed = segments(t).map(s => (s.kind !== 'code' ? s.text : s.text
      .replace(OPS, ' $1 ').replace(/([A-Za-z0-9_)\]])([+*\/%])(?=[A-Za-z0-9_(\[])/g, '$1 $2 ')
      .replace(/,(?=\S)/g, ', ').replace(/\)\{/g, ') {'))).join('').replace(/,$/, ',').trim();
    out.push(' '.repeat(info[i].depth * 4) + fixed);
  });
  while (out.length && out[out.length - 1] === '') out.pop();
  return out.join('\n') + '\n';
}

/* Whit yer maw says when ye try tae run somethin. If it's a midden she'll no let ye (block: true). */
function inspect(src) {
  const f = formatting(src), lines = [];
  if (!f.notes.length) return { lines, block: false };
  lines.push({ text: "Yer maw's seen the state ae this:", kind: 'system' });
  f.notes.slice(0, 4).forEach(n => lines.push({ text: 'Line ' + n.line + ': ' + n.msg, kind: 'maw' }));
  if (f.notes.length > 4) lines.push({ text: '...an ' + (f.notes.length - 4) + ' ither thing' + (f.notes.length === 5 ? '' : 's') + '.', kind: 'maw' });
  const block = f.midden && !f.excused;
  lines.push({ kind: 'verdict', text: f.excused ? "\"Ah'll tidy it later.\" Aye, ye said that last time. Oan ye go then."
    : block ? "DISGUSTANG! Ah'm no runnin that. It's a midden. Tidy it up first." : "Ah'll let it go this wance." });
  return { lines, block };
}

/* ---- maw: the linter. Nae config. ---- */
function walk(node, fn, parent) {
  if (!node || typeof node !== 'object') return;
  if (Array.isArray(node)) { node.forEach(n => walk(n, fn, parent)); return; }
  if (node.type) fn(node, parent);
  for (const k of Object.keys(node)) { if (k !== 'line' && k !== 'type') walk(node[k], fn, node.type ? node : parent); }
}
function maw(src) {
  const notes = []; const note = (line, msg) => notes.push({ line: line || 1, msg });
  const lines = src.split('\n');
  let ast = null, parser = null, broken = null;
  try { parser = new Haw.Parser(Haw.lex(src), []); ast = parser.program(); }
  catch (e) { if (!(e && e.haw)) throw e; broken = e; }
  if (broken) {
    note(broken.line, "Ah cannae even read this. " + broken.message + (/[.?!]$/.test(broken.message) ? '' : '.'));
    return { notes, verdict: "Sort that oot first, then we'll talk aboot the state ae the rest ae it.", ok: false, syntax: true };
  }
  for (const w of parser.warnings) note(w.line, "'" + w.word + "'? Listen tae Lady Muck. It's '" + (Haw.POSH[w.word] || 'gonnae') + "' in this hoose.");
  const declared = new Map(), used = new Set();
  let shouts = 0, bottles = 0;
  walk(ast, (n, parent) => {
    if (n.type === 'VarDecl') {
      if (!declared.has(n.name)) declared.set(n.name, n.line);
      if (/[a-z][A-Z]/.test(n.name)) note(n.line, "'" + n.name + "'? Is that camelCase? We use_underscores in this hoose. This isnae Java.");
    }
    if (n.type === 'Ident') used.add(n.name);
    if (n.type === 'Assign' && n.target.type === 'Ident' && n.op !== '=') used.add(n.target.name);
    if (n.type === 'Block' && n.body.length === 0) note((parent && parent.line), "An empty block. Wur ye gonnae finish that, or is it jist fur show?");
    if (n.type === 'Nowt') note(n.line, "Ye've left a 'gonnae no' lyin aboot. Either dae it or bin it.");
    if (n.type === 'Radge') note(n.line, "Ah heard that. We don't use that word in this hoose.");
    if (n.type === 'Func') {
      let size = 0; walk(n.body, m => { if (/^(ExprStmt|VarDecl|Assign|If|While|ForEach|Times|Return|Try|Throw)$/.test(m.type)) size++; });
      if (size > 20) note(n.line, "The joab '" + (n.name || 'wae nae name') + "' has " + size + " things in it. That's no a joab, that's a career. Split it up.");
    }
    if (n.type === 'Call' && n.callee.type === 'Ident') {
      if (n.callee.name === 'shout') shouts++;
      if (n.callee.name === 'dosh') note(n.line, "'dosh'? It's smackeroonies noo. Ah'm no tellin ye again.");
    }
  });
  (function swally(n, mult) {
    if (!n || typeof n !== 'object') return;
    if (Array.isArray(n)) { n.forEach(x => swally(x, mult)); return; }
    if (n.type === 'Call' && n.callee.type === 'Ident' && n.callee.name === 'buckie') bottles += mult;
    const m = (n.type === 'Times' && n.count.type === 'Lit' && typeof n.count.value === 'number') ? mult * n.count.value : mult;
    for (const k of Object.keys(n)) if (k !== 'line' && k !== 'type') swally(n[k], m);
  })(ast, 1);
  declared.forEach((line, name) => { if (!used.has(name) && name[0] !== '_') note(line, "Ye goat '" + name + "' oot an never played wae it. Pit it away."); });
  if (shouts > 3) note(1, "That's " + shouts + " shouts. Ah'm staunin right here. Ah can hear ye fine.");
  if (bottles > 4) note(1, "Ah coonted " + bottles + " Buckie in there. No in this hoose, an no oan a school night.");
  for (const f of formatting(src).notes) notes.push(f);
  const real = lines.filter(l => l.trim()).length;
  if (real > 12 && !/\bby the way\b|\/\/|#/.test(src)) note(1, real + " lines an no wan 'by the way'. How's anybody meant tae follow this?");
  notes.sort((a, b) => a.line - b.line);
  const n = notes.length;
  const verdict = n === 0 ? 'No bad. Ye can go oot.' : n <= 2 ? "Tidy that up an we'll say nae mair aboot it." : "DISGUSTANG! Yer code's a midden. Yer no gaun oot till it's tidied.";
  return { notes, verdict, ok: n === 0, syntax: false };
}

/* ---- Clyde, the Clydebuilt AI pair programmer: reads aw yer code, says "aye, that'll dae", chynges nothin. Nae actual AI is involved. ---- */
function clyde(src) {
  const lines = src.split('\n'), real = lines.filter(l => l.trim()).length;
  let h = 7; for (let i = 0; i < src.length; i++) h = (h * 31 + src.charCodeAt(i)) >>> 0;
  const joabs = (src.match(/\b(joab|function)\b/g) || []).length;
  const comments = (src.match(/\bby the way\b|\/\/|#/g) || []).length;
  const k = real ? (h % lines.length) + 1 : 1;
  const out = ['Clyde is readin yer code...'];
  if (!real) { out.push("There's hee-haw here.", 'Suggested chynges: nane.', "Aye, that'll dae."); return out; }
  out.push('Read ' + real + ' line' + (real === 1 ? '' : 's') + ', ' + joabs + ' joab' + (joabs === 1 ? '' : 's') + ', ' + comments + ' comment' + (comments === 1 ? '' : 's') + '.');
  let broken = null;
  try { new Haw.Parser(Haw.lex(src), []).program(); } catch (e) { if (e && e.haw) broken = e; else throw e; }
  if (broken) out.push("Ah think there's somethin wrang aboot line " + broken.line + ". Ah couldnae tell ye whit.");
  else out.push([
    'Line ' + k + ' is daein a lot ae heavy liftin.',
    "Ah'd huv done it different. Ah'm no sayin how.",
    'Bold choice oan line ' + k + '.',
    'Huv ye tried turnin it aff an oan again?',
    "Ah've seen worse. No often, but ah huv.",
    'Ah wis gonnae rewrite the hale thing in Rust, but it\'s nearly ma break.',
    'The Clyde made Glesga, an Glesga made me. Ah made nae chynges.',
    'Ah showed it tae the boys at the yard. They said "aye".',
    "Ye could launch that doon the slipway. Ah widnae staun under it, but ye could.",
    'Line ' + k + ": ah don't understaun it, so it's probably fine."
  ][h % 10]);
  out.push('Suggested chynges: nane.', 'Confidence: 100%.', "Aye, that'll dae.");
  return out;
}

const api = { DOCS, PHRASES, MEMBERS, complete, hover, maw, formatting, inspect, tidy, clyde };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.HawTools = api;
})(typeof window !== 'undefined' ? window : globalThis);
