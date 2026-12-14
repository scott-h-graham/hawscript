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
  buckie: ['buckie()', 'Anither bottle. Chynges how yer program talks. Ye get four.'], hoo_steamin: ['hoo_steamin()', "Whit state yer program's in."],
  mad_wae_it: ['mad_wae_it()', 'aye efter three Buckie.'], sober_up: ['sober_up()', 'A roll n sausage an a can ae ginger.']
};
const MEMBERS = {
  chippy: ['order(', 'menu', 'deep_fry('], console: ['log('],
  subway: ['stoaps', 'next_stoap(', 'hoo_mony_stoaps(', 'whit_circle('], piece: ['fillins', 'make(', 'double_decker('],
  banter: ['patter', 'gie_us_wan(', 'heckle('], fitba: ['score(', 'thistle(']
};
const PHRASES = [
  ['haud ', 'a variable'], ['ayeways ', 'a variable wae a cone oan it'], ['joab ', 'a function'], ['gie back ', 'return'],
  ['gie it a go {', 'try'], ["but if it's gubbed (whit_happened) {", 'catch'], ['either wey {', 'finally'],
  ['see if (', 'if'], ['or if (', 'else if'], ['or else {', 'else'], ['keep gaun while (', 'while'], ['keep gaun {', 'forever'],
  ['fur each (', 'for each'], ['dae it 3 times {', 'repeat'], ['chuck it', 'break'], ['never mind', 'continue'],
  ['gonnae ', 'politeness'], ['gonnae no ', 'skip this line'], ['greet "', 'throw'], ['cheerio', 'stoap the program'], ["that's me", 'stoap the program'],
  ['by the way, ', 'a comment'], ['nip oot fur "', 'get a package'], ['nae messin', 'Strict mode. First line only'],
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
  const long = lines.findIndex(l => l.length > 90);
  if (long >= 0) note(long + 1, "This line goes oan longer than yer uncle at a weddin. Break it up.");
  const tab = lines.findIndex(l => /^\s*\t/.test(l)), sp = lines.findIndex(l => /^ +\S/.test(l));
  if (tab >= 0 && sp >= 0) note(tab + 1, "Tabs AN spaces? Pick wan. Wur ye raised in a barn?");
  const trail = lines.findIndex(l => /\S[ \t]+$/.test(l));
  if (trail >= 0) note(trail + 1, "There's spaces hingin aff the end ae this line. Ah'm no pickin up efter ye.");
  const real = lines.filter(l => l.trim()).length;
  if (real > 12 && !/\bby the way\b|\/\/|#/.test(src)) note(1, real + " lines an no wan 'by the way'. How's anybody meant tae follow this?");
  notes.sort((a, b) => a.line - b.line);
  const n = notes.length;
  const verdict = n === 0 ? 'No bad. Ye can go oot.' : n <= 2 ? "Tidy that up an we'll say nae mair aboot it." : "Yer code's a midden. Yer no gaun oot till it's tidied.";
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
    'Line ' + k + ": ah don't understaun it, so it's probably fine."
  ][h % 7]);
  out.push('Suggested chynges: nane.', 'Confidence: 100%.', "Aye, that'll dae.");
  return out;
}

const api = { DOCS, PHRASES, MEMBERS, complete, hover, maw, clyde };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.HawTools = api;
})(typeof window !== 'undefined' ? window : globalThis);
