/* HawScript 2.2 — "People Make Bugs". A programming language fur Glaswegians. */
(function (root) {
'use strict';

const INSULTS = ['ya rocket', 'ya tube', 'ya numpty', 'ya dafty', 'ya balloon', 'ya plum',
  'ya eejit', 'ya bampot', 'ya clown', 'ya diddy', 'ya roaster', 'ya melt', 'ya daft tattie',
  'ya nugget', 'ya weapon', 'ya chancer', 'ya big dreep', 'ya rank bajin', 'ya mad rocket'];
const POSH_WAYS = ['Awfy posh', 'Awfy pan loaf', 'Whit is this, Bearsden?', 'Very Byres Road', 'Is that hoo they talk in Milngavie?'];
const SAY_IT = { milngavie: 'Mull-guy', strathaven: 'Stray-ven', sauchiehall: 'Socky-hall', glasgow: 'Glesga', edinburgh: 'Embra',
  'finnieston crane': 'Finnieston Cran. Ask Dee Dee', yoker: 'Quietly. Naebody really knows whit goes oan there',
  kirkintilloch: 'Kirky', polmadie: 'Polma-DEE', auchenshuggle: "Exactly hoo it looks. An aye, it's a real place" };
const MUNGO = ['the bird that never flew', 'the tree that never grew', 'the bell that never rang', 'the fish that never swam'];
const SIGN_OFFS = ['Nae bother.', "That's yer lot.", "Job's a good yin.", 'Sorted.',
  'Done. Away an pit the kettle oan.', 'Pure dead brilliant.', 'Easy peasy.', 'Sorted. Crack open the Buckie.',
  "Yer tea's oot.", 'Belter.', 'Ya dancer!', "That's a stoater.", 'Lang may yer lum reek.', 'See ye Oscar Slater.',
  'People Make Glesga. You made this.'];
const HINTS = ['Have a can ae ginger an try again.', 'Have a can ae ginger an try again.',
  'Away an hae a wee Buckie an think aboot whit ye did.', 'Whit a riddy.', 'Jeezo.',
  "The travelator's aff as well, if that helps.", "Even Kingsley's lookin at ye funny.", "Yer jaiket's oan a shoogly peg."];
const STEAMIN = ['stone cold sober', 'merry', 'gallus', 'mad wae it', 'pure steamin'];
const BUSES = ['Due', 'Due', '2 mins', "2 mins (it's said that fur 10 minutes)", "There's three ae them comin at wance",
  "It's away. Ye jist missed it", 'Cancelled', 'Due', "It's here, but the driver disnae gie change",
  "Aw ae them are gaun tae Yoker"];
const WEATHER = ['Pishin doon', 'Bucketin doon', 'Stoatin aff the pavement', 'Dreich', 'Drizzlin',
  'Smirr', 'Blowin a hoolie', 'Baltic', 'Wet', 'Sideways rain', 'Four seasons afore lunch', 'Drookit',
  'Hurricane Bawbag. Tie doon yer trampoline', 'Rainin. Travis wrote a song aboot it', "Stay under the Hielanman's Umbrella"];
const GRANNY = ["Whit's fur ye'll no go by ye.", "Mony a mickle maks a muckle.",
  "Yer bum's oot the windae.", "Ye'll get yer heid in yer hauns tae play wae.",
  "Ah'll gie ye somethin tae greet aboot.", "Away an bile yer heid.",
  "Is the cat deid? Yer troosers are at hauf mast.", "Ye make a better door than a windae.",
  "If ye fell in the Clyde ye'd come oot wae a fish supper.", "Keep the heid.",
  "Yer no gaun oot dressed like that. Ye'll catch yer death.", "Yer patter's like watter.",
  "Ye couldnae run a menage.", "Yer face is trippin ye.", "The secret tae good mince? Galloway's.",
  "Ye'll huv hud yer tea? Naw, that's Edinburgh. Sit doon, ah'll pit somethin oan."];
const HOURS = ['twelve', 'wan', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven'];
const POSH = {
  'function': 'joab', 'if': 'see if', 'else': 'or else', 'while': 'keep gaun while',
  'return': 'gie back', 'true': 'aye', 'false': 'naw', 'null': 'hee_haw', 'break': 'chuck it',
  'continue': 'never mind', 'let': 'haud', 'var': 'haud', 'const': 'ayeways', 'and': 'an',
  'not': 'no', 'throw': 'greet', 'try': 'gie it a go', 'catch': "but if it's gubbed",
  'finally': 'either wey'
};
const RESERVED = new Set(['aye', 'naw', 'hee_haw', 'mibbe', 'an', 'or', 'no', 'is', 'isnae', 'tae',
  'in', 'mair', 'less', 'haud', 'ayeways', 'joab', 'see', 'gie', 'keep', 'chuck', 'never', 'fur',
  'gonnae', 'greet', 'cheerio', 'ken', 'innit', 'wee', 'dae', 'fae', 'nip', 'bolt']);
const COUNT = { wan: 1, two: 2, twa: 2, three: 3, four: 4, fower: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, dozen: 12, hunner: 100 };
const TYPES = ['number', 'patter', 'aye_or_naw', 'list', 'poke', 'joab', 'anythin'];
const WEEGIE_PHRASES = [
  [/\bgoing to (?=(?:the|a|an|my|our|your|his|her|their)\b)/gi, 'gaun tae '], [/\bgoing to\b/gi, 'gonnae'],
  [/\bgive me\b/gi, 'geez'], [/\bisn't it\b/gi, 'int it'], [/\bdo not\b/gi, "don't"],
  [/\bfizzy drink\b/gi, 'ginger'], [/\bvery good\b/gi, 'pure dead brilliant'],
  [/\byou are\b/gi, 'yer'], [/\bi am\b/gi, "ah'm"], [/\bi'm\b/gi, "ah'm"], [/\bi've\b/gi, "ah've"],
  [/\bi'll\b/gi, "ah'll"], [/\bi'd\b/gi, "ah'd"]
];
const WEEGIE = {
  i: 'ah', my: 'ma', you: 'ye', your: 'yer', "you're": 'yer', to: 'tae', 'do': 'dae', not: 'no',
  of: 'ae', 'with': 'wae', from: 'fae', have: 'huv', yes: 'aye', no: 'naw', "can't": 'cannae',
  cannot: 'cannae', "won't": 'willnae', "didn't": 'didnae', "doesn't": 'disnae', "isn't": 'isnae',
  "wasn't": 'wisnae', "wouldn't": 'widnae', "couldn't": 'couldnae', "shouldn't": 'shouldnae',
  "aren't": 'urnae', "haven't": 'huvnae', what: 'whit', was: 'wis', going: 'gaun', home: 'hame',
  house: 'hoose', down: 'doon', town: 'toon', about: 'aboot', out: 'oot', our: 'oor', now: 'noo',
  small: 'wee', little: 'wee', child: 'wean', children: 'weans', baby: 'wean', girl: 'lassie',
  give: 'gie', all: 'aw', football: 'fitba', old: 'auld', cold: 'cauld', more: 'mair', very: 'pure',
  really: 'pure', hello: 'awright', hi: 'awright', friend: 'pal', mate: 'pal', head: 'heid',
  dead: 'deid', off: 'aff', on: 'oan', over: 'ower', one: 'wan', just: 'jist', stupid: 'daft',
  dirty: 'manky', potatoes: 'tatties', potato: 'tattie', soda: 'ginger', crying: 'greetin',
  cry: 'greet', rubbish: 'mince', nothing: 'hee-haw', anything: 'anyhin', something: 'suhin',
  everything: 'everyhin', thing: 'hing', think: 'hink', talking: 'talkin', know: 'know',
  mother: 'maw', mum: 'maw', mom: 'maw', father: 'da', dad: 'da', grandmother: 'granny',
  are: 'ur', am: 'um', would: 'wid', will: 'wull', could: 'could', who: 'wha', where: 'whaur',
  floor: 'flair', door: 'door', window: 'windae', trousers: 'troosers', shirt: 'tap', hot: 'roastin',
  freezing: 'baltic', drunk: 'steamin', tired: 'knackered', great: 'brilliant', good: 'braw',
  after: 'efter', before: 'afore', always: 'ayeways', away: 'awa', into: 'intae', told: 'telt',
  doing: 'daein', mouse: 'moose', round: 'roon', around: 'aroon', sandwich: 'piece', idiot: 'eejit',
  party: 'perty', water: 'watter', hand: 'haun', hands: 'hauns', stand: 'staun', and: 'an',
  jump: 'jamp', yourself: 'yersel', myself: 'masel', himself: 'hissel', police: 'polis',
  bin: 'bucket', money: 'smackeroonies', pounds: 'smackeroonies', wine: 'Buckie', turnip: 'neep', dinner: 'tea', lunch: 'dinner', does: 'diz'
};

class HawError extends Error {
  constructor(msg, line, opts) {
    super(msg);
    this.haw = true; this.line = line || 0;
    this.value = opts && ('value' in opts) ? opts.value : msg;
    this.fatal = !!(opts && opts.fatal);
    this.user = !!(opts && opts.user);
  }
}
class BreakSig {} class ContinueSig {} class HaltSig {} class StopSig {}
class ReturnSig { constructor(v) { this.value = v; } }

/* ---------------- Lexer ---------------- */
function lex(src, startLine) {
  const toks = []; let i = 0, line = startLine || 1; const stack = [];
  const push = (type, value, extra) => toks.push(Object.assign({ type, value, line }, extra || {}));
  const idStart = c => c !== undefined && /[A-Za-z_]/.test(c);
  const idChar = c => c !== undefined && /[A-Za-z0-9_]/.test(c);
  const OPS2 = ['==', '!=', '<=', '>=', '&&', '||', '+=', '-=', '*=', '/='];
  while (i < src.length) {
    const c = src[i];
    if (c === '\n') { if (!stack.length || stack[stack.length - 1] === '{') push('nl', '\n'); line++; i++; continue; }
    if (c === ' ' || c === '\t' || c === '\r') { i++; continue; }
    if (c === ';') { push('nl', ';'); i++; continue; }
    if (c === '#' || (c === '/' && src[i + 1] === '/')) { while (i < src.length && src[i] !== '\n') i++; continue; }
    if (/[0-9]/.test(c) || (c === '.' && /[0-9]/.test(src[i + 1] || ''))) {
      let j = i; while (/[0-9]/.test(src[j] || '')) j++;
      if (src[j] === '.' && /[0-9]/.test(src[j + 1] || '')) { j++; while (/[0-9]/.test(src[j] || '')) j++; }
      push('num', parseFloat(src.slice(i, j))); i = j; continue;
    }
    if (c === '"' || c === "'") {
      const q = c; let j = i + 1; const parts = []; let buf = '';
      for (;;) {
        const d = src[j];
        if (d === undefined || d === '\n') throw new HawError("Ye opened yer mooth an never shut it. Close yer quotes", line);
        if (d === q) { j++; break; }
        if (d === '\\') {
          const e = src[j + 1];
          buf += e === 'n' ? '\n' : e === 't' ? '\t' : (e === undefined ? '' : e);
          j += 2; continue;
        }
        if (d === '{') {
          let depth = 1, k = j + 1;
          while (k < src.length && depth > 0 && src[k] !== '\n') { if (src[k] === '{') depth++; else if (src[k] === '}') depth--; k++; }
          if (depth !== 0) throw new HawError("Ye opened a { in yer patter an never shut it. Use \\{ if ye jist want a curly bracket", line);
          if (buf) { parts.push({ t: 'lit', v: buf }); buf = ''; }
          parts.push({ t: 'expr', src: src.slice(j + 1, k - 1), line });
          j = k; continue;
        }
        buf += d; j++;
      }
      if (buf || !parts.length) parts.push({ t: 'lit', v: buf });
      push('str', null, { parts }); i = j; continue;
    }
    if (idStart(c)) {
      let j = i + 1;
      while (j < src.length && (idChar(src[j]) || (src[j] === "'" && idStart(src[j + 1])))) j++;
      const word = src.slice(i, j);
      if (word === 'by' && /^[ \t]+the[ \t]+way\b/.test(src.slice(j, j + 40))) {
        while (i < src.length && src[i] !== '\n') i++; continue;
      }
      push('id', word); i = j; continue;
    }
    const two = src.slice(i, i + 2);
    if (OPS2.includes(two)) { push('op', two); i += 2; continue; }
    if ('+-*/%=<>!()[]{},.:'.includes(c)) {
      if (c === '(' || c === '[' || c === '{') stack.push(c);
      if (c === ')' || c === ']' || c === '}') stack.pop();
      push('op', c); i++; continue;
    }
    throw new HawError("Whit's '" + c + "' meant tae be? Ah don't know that wan", line);
  }
  push('nl', '\n'); push('eof', null);
  return toks;
}

/* ---------------- Parser ---------------- */
class Parser {
  constructor(toks, warnings) { this.t = toks; this.p = 0; this.warnings = warnings || []; this.eqOK = true; }
  peek(k) { return this.t[Math.min(this.p + (k || 0), this.t.length - 1)]; }
  isId(w, k) { const t = this.peek(k); return t.type === 'id' && (w === undefined || t.value === w); }
  isOp(v, k) { const t = this.peek(k); return t.type === 'op' && t.value === v; }
  next() { return this.t[this.p++]; }
  skipNl() { while (this.peek().type === 'nl') this.p++; }
  describe(t) {
    if (t.type === 'eof') return 'the end';
    if (t.type === 'nl') return 'the end ae the line';
    if (t.type === 'str') return 'some patter';
    return "'" + t.value + "'";
  }
  fail(msg, t) { throw new HawError(msg, (t || this.peek()).line); }
  expectOp(v, why) {
    if (!this.isOp(v)) this.fail("Ah wis expectin '" + v + "' " + (why || 'here') + " but goat " + this.describe(this.peek()));
    return this.next();
  }
  expectId(w, why) {
    if (!this.isId(w)) this.fail("Ah wis expectin " + (w ? "'" + w + "'" : 'a name') + ' ' + (why || 'here') + " but goat " + this.describe(this.peek()));
    return this.next();
  }
  posh(word, line) {
    if (this.strict) throw new HawError("Nae messin means nae posh words. '" + word + "' is '" + POSH[word] + "' roon here", line);
    if (this.warnings.some(w => w.word === word)) return;
    const way = POSH_WAYS[this.warnings.length % POSH_WAYS.length];
    this.warnings.push({ word, line, msg: way + (/\?$/.test(way) ? ' Line ' : ', line ') + line + ": '" + word + "'? We say '" + POSH[word] + "' roon here." });
  }
  name(why) {
    const t = this.expectId(undefined, why);
    if (t.value === 'greet') this.fail("'greet' means tae cry, no tae say hello. Cry yer thing somethin else", t);
    if (RESERVED.has(t.value)) this.fail("Ye cannae cry somethin '" + t.value + "'. That word's taken", t);
    return t.value;
  }

  faeType() {
    if (!this.isId('fae')) return null;
    this.next();
    const t = this.expectId(undefined, "efter 'fae'");
    if (t.value === 'string') this.fail("A string? The only string in Govan is a vest. It's 'patter'", t);
    if (!TYPES.includes(t.value)) this.fail("Fae whaur? Ah've never heard ae '" + t.value + "'. It's wan ae: " + TYPES.join(', '), t);
    return t.value;
  }
  program() {
    const body = []; this.skipNl();
    if (this.isId('nae') && this.isId('messin', 1)) { this.p += 2; this.strict = true; this.endStmt(); this.skipNl(); }
    while (this.peek().type !== 'eof') { body.push(this.statement()); this.endStmt(); this.skipNl(); }
    return { type: 'Program', body, strict: !!this.strict, joabs: this.joabs || [] };
  }
  endStmt() {
    const t = this.peek();
    if (t.type === 'nl') { this.next(); return; }
    if (t.type === 'eof' || (t.type === 'op' && t.value === '}')) return;
    this.fail("Ah wis followin ye right up tae " + this.describe(t) + ", then ye loast me");
  }
  block() {
    this.skipNl();
    this.expectOp('{', 'tae start the block');
    const body = []; this.skipNl();
    while (!this.isOp('}')) {
      if (this.peek().type === 'eof') this.fail("Ye opened a { an never shut it. Wur ye born in a barn?");
      body.push(this.statement()); this.endStmt(); this.skipNl();
    }
    this.next();
    return { type: 'Block', body };
  }
  radge(msg, line) {
    while (this.peek().type !== 'nl' && this.peek().type !== 'eof' && !this.isOp('}')) this.next();
    return { type: 'Radge', msg, line };
  }

  statement() {
    const t = this.peek(), line = t.line;
    if (t.type === 'id') {
      const v = t.value;
      if (v === 'gonnae') {
        this.next();
        if (this.isId('no')) {
          if (this.strict) this.fail("Nae messin: either dae it or don't. Nae 'gonnae no' in Strict");
          this.next(); this.statement(); return { type: 'Nowt', line };
        }
        return this.statement();
      }
      if (v === 'please') {
        this.next();
        if (!this.warnings.some(w => w.word === 'please')) this.warnings.push({ word: 'please', line, msg: "'please'? Whit ye efter? Jist say 'gonnae'." });
        return this.statement();
      }
      if (v === 'ken') return this.radge("Ken? KEN? Dae ah look like ah'm fae Edinburgh? Use 'haud'", line);
      if (v === 'innit') return this.radge("'innit'? Wrang city, pal. Yer aboot 400 mile oot", line);
      if (v === 'haud' && this.isId('the', 1) && this.isId('bus', 2)) { this.p += 3; return { type: 'Bus', line }; }
      if (v.toLowerCase() === 'good' && this.isId(undefined, 1) && /^mornin(g|nn)?$/i.test(this.peek(1).value) && this.isId(undefined, 2) && /^(glasgow|glesga)$/i.test(this.peek(2).value)) {
        this.p += 3;
        return { type: 'ExprStmt', expr: { type: 'Call', callee: { type: 'Ident', name: 'good_morning_glasgow', line }, args: [], line }, line };
      }
      if (v === 'bolt') {
        this.next();
        if (this.isOp(',') && this.isId('ya', 1)) this.next();
        if (this.isId('ya')) { this.next(); if (this.isId()) this.next(); }
        return { type: 'Halt', line };
      }
      if (v === 'gie' && this.isId('it', 1) && this.isId('laldy', 2)) { this.p += 3; return { type: 'Laldy', body: this.block(), line }; }
      if (v === 'dae' && this.isId('it', 1) && this.isId('the', 2) && this.isId('morra', 3)) {
        if (this.strict) this.fail("Nae messin: dae it the day. There's nae 'the morra' in Strict");
        this.p += 4; return { type: 'Morra', body: this.block(), line };
      }
      if (v === 'haud' || v === 'let' || v === 'var' || v === 'ayeways' || v === 'const') {
        this.next(); if (POSH[v]) this.posh(v, line);
        const coned = v === 'ayeways' || v === 'const';
        const name = this.name('fur the variable');
        const fae = this.faeType();
        if (this.strict && !fae) this.fail("Nae messin: '" + name + "' has tae say where it's fae. Like this: " + v + " " + name + " fae number = 5");
        let init = { type: 'Lit', value: null, line };
        if (this.isOp('=')) { this.next(); init = this.expr(); }
        else if (coned) this.fail("'" + name + "' is meant tae be ayeways somethin. Ayeways whit?");
        return { type: 'VarDecl', name, init, coned, fae, line };
      }
      if (v === 'nip' && this.isId('oot', 1) && this.isId('fur', 2)) {
        this.p += 3;
        const t2 = this.next();
        let pkg;
        if (t2.type === 'str' && t2.parts.length === 1 && t2.parts[0].t === 'lit') pkg = t2.parts[0].v;
        else if (t2.type === 'id') pkg = t2.value;
        else this.fail("Nip oot fur whit? Like this: nip oot fur \"subway\"", t2);
        return { type: 'Messages', name: pkg, line };
      }
      if (v === 'wee' && this.isId('joab', 1)) { this.next(); return this.statement(); }
      if ((v === 'joab' || v === 'function') && this.isId(undefined, 1) && this.isOp('(', 2)) {
        this.next(); if (POSH[v]) this.posh(v, line);
        const name = this.name('fur the joab');
        (this.joabs = this.joabs || []).push(name);
        const fn = this.funcRest(name, line);
        return { type: 'VarDecl', name, init: fn, coned: false, fae: 'joab', line };
      }
      if ((v === 'see' && this.isId('if', 1)) || v === 'if') {
        if (v === 'if') this.posh('if', line); else this.next();
        this.next();
        return this.ifRest(line);
      }
      if ((v === 'keep' && this.isId('gaun', 1)) || v === 'while') {
        let cond = null;
        if (v === 'while') { this.posh('while', line); this.next(); cond = this.expr(); }
        else { this.next(); this.next(); if (this.isId('while')) { this.next(); cond = this.expr(); } }
        return { type: 'While', cond, body: this.block(), line };
      }
      if (v === 'fur' && this.isId('each', 1)) {
        this.next(); this.next();
        const paren = this.isOp('('); if (paren) this.next();
        const name = this.name('fur each thing');
        this.expectId('in', "efter '" + name + "'");
        const iter = this.expr();
        if (paren) this.expectOp(')', "tae finish the 'fur each'");
        return { type: 'ForEach', name, iter, body: this.block(), line };
      }
      if (v === 'dae' && this.isId('it', 1)) {
        this.next(); this.next();
        const count = this.expr();
        if (!this.isId('times') && !this.isId('time')) this.fail("Dae it hoo mony times? Like this: dae it 3 times { ... }");
        this.next();
        return { type: 'Times', count, body: this.block(), line };
      }
      if (v === 'for') this.fail("'for'? We dae 'fur each (thing in things)' here");
      if ((v === 'gie' && this.isId('back', 1)) || v === 'return') {
        if (v === 'return') this.posh('return', line); else this.next();
        this.next();
        let arg = null;
        if (this.peek().type !== 'nl' && this.peek().type !== 'eof' && !this.isOp('}')) arg = this.expr();
        return { type: 'Return', arg, line };
      }
      if ((v === 'gie' && this.isId('it', 1) && this.isId('a', 2) && this.isId('go', 3)) || v === 'try') {
        if (v === 'try') { this.posh('try', line); this.next(); } else { this.p += 4; }
        return this.tryRest(line);
      }
      if (v === 'greet' || v === 'throw') {
        this.next(); if (v === 'throw') this.posh('throw', line);
        if (this.peek().type === 'nl') this.fail("Greetin aboot whit? Gie's a reason");
        return { type: 'Throw', arg: this.expr(), line };
      }
      if ((v === 'chuck' && this.isId('it', 1)) || v === 'break') {
        if (v === 'break') this.posh('break', line); else this.next();
        this.next(); return { type: 'Break', line };
      }
      if ((v === 'never' && this.isId('mind', 1)) || v === 'continue') {
        if (v === 'continue') this.posh('continue', line); else this.next();
        this.next(); return { type: 'Continue', line };
      }
      if (v === 'cheerio') { this.next(); return { type: 'Halt', line }; }
      if (v === "that's" && this.isId('me', 1)) { this.next(); this.next(); return { type: 'Halt', line }; }
    }
    // expression or assignment
    const saved = this.eqOK; this.eqOK = false;
    let e; try { e = this.expr(); } finally { this.eqOK = saved; }
    const o = this.peek();
    if (o.type === 'op' && ['=', '+=', '-=', '*=', '/='].includes(o.value)) {
      if (!['Ident', 'Index', 'Member'].includes(e.type)) this.fail("Ye cannae assign tae that. It's no a variable");
      this.next();
      return { type: 'Assign', target: e, op: o.value, value: this.expr(), line };
    }
    if (this.isOp(',') && this.isId('innit', 1)) return this.radge("'innit'? Wrang city, pal. Yer aboot 400 mile oot", line);
    return { type: 'ExprStmt', expr: e, line };
  }

  ifRest(line) {
    const cond = this.expr();
    const then = this.block();
    let other = null;
    let k = 0; while (this.peek(k).type === 'nl') k++;
    const a = this.peek(k), b = this.peek(k + 1);
    if (a.type === 'id' && a.value === 'or' && b.type === 'id' && (b.value === 'if' || b.value === 'else')) {
      this.p += k + 2;
      other = b.value === 'if' ? this.ifRest(a.line) : this.block();
    } else if (a.type === 'id' && a.value === 'else') {
      this.p += k + 1; this.posh('else', a.line);
      if (this.isId('if')) { this.next(); other = this.ifRest(a.line); } else other = this.block();
    }
    return { type: 'If', cond, then, other, line };
  }
  tryRest(line) {
    const body = this.block();
    let handler = null, param = null, fin = null;
    let k = 0; while (this.peek(k).type === 'nl') k++;
    const w = j => { const t = this.peek(k + j); return t.type === 'id' ? t.value : null; };
    let got = false;
    if (w(0) === 'but' && w(1) === 'if' && (w(2) === "it's" || w(2) === 'its') && w(3) === 'gubbed') { this.p += k + 4; got = true; }
    else if (w(0) === 'catch') { this.posh('catch', this.peek(k).line); this.p += k + 1; got = true; }
    if (got) {
      if (this.isOp('(')) { this.next(); param = this.name('fur whit went wrang'); this.expectOp(')'); }
      handler = this.block();
      k = 0; while (this.peek(k).type === 'nl') k++;
    }
    if (w(0) === 'either' && w(1) === 'wey') { this.p += k + 2; fin = this.block(); }
    else if (w(0) === 'finally') { this.posh('finally', this.peek(k).line); this.p += k + 1; fin = this.block(); }
    if (!handler && !fin) this.fail("Ye gied it a go, but whit if it's gubbed? Add: but if it's gubbed (whit_happened) { ... }");
    return { type: 'Try', body, param, handler, fin, line };
  }
  funcRest(name, line) {
    this.expectOp('(', 'efter the joab name');
    const params = [];
    while (!this.isOp(')')) {
      const pn = this.name('fur a parameter'), pf = this.faeType();
      if (this.strict && !pf) this.fail("Nae messin: '" + pn + "' has tae say where it's fae. Like this: " + pn + " fae number");
      params.push({ name: pn, fae: pf });
      if (this.isOp(',')) this.next(); else break;
    }
    this.expectOp(')', 'efter the parameters');
    const body = this.block();
    return { type: 'Func', name, params, body, line };
  }

  expr() { return this.orExpr(); }
  orExpr() {
    let l = this.andExpr();
    for (;;) {
      if ((this.isId('or') && !this.isId('if', 1) && !this.isId('else', 1)) || this.isOp('||')) {
        const t = this.next(); l = { type: 'Logic', op: 'or', left: l, right: this.andExpr(), line: t.line };
      } else return l;
    }
  }
  andExpr() {
    let l = this.notExpr();
    for (;;) {
      if (this.isId('an') || this.isId('and') || this.isOp('&&')) {
        const t = this.next(); if (t.value === 'and') this.posh('and', t.line);
        l = { type: 'Logic', op: 'an', left: l, right: this.notExpr(), line: t.line };
      } else return l;
    }
  }
  notExpr() {
    if (this.isId('no') || this.isId('not') || this.isOp('!')) {
      const t = this.next(); if (t.value === 'not') this.posh('not', t.line);
      return { type: 'Not', arg: this.notExpr(), line: t.line };
    }
    return this.eqExpr();
  }
  eqExpr() {
    let l = this.cmpExpr();
    for (;;) {
      const t = this.peek();
      if (this.isId('is')) {
        if ((this.isId('mair', 1) || this.isId('less', 1)) && this.isId('than', 2)) {
          const op = this.peek(1).value === 'mair' ? '>' : '<'; this.p += 3;
          l = { type: 'Bin', op, left: l, right: this.rangeExpr(), line: t.line }; continue;
        }
        this.next(); l = { type: 'Bin', op: '==', left: l, right: this.cmpExpr(), line: t.line };
      } else if (this.isId('isnae')) {
        this.next(); l = { type: 'Bin', op: '!=', left: l, right: this.cmpExpr(), line: t.line };
      } else if (this.isOp('==') || this.isOp('!=') || (this.eqOK && this.isOp('='))) {
        this.next(); l = { type: 'Bin', op: t.value === '!=' ? '!=' : '==', left: l, right: this.cmpExpr(), line: t.line };
      } else return l;
    }
  }
  cmpExpr() {
    let l = this.rangeExpr();
    for (;;) {
      const t = this.peek();
      if (t.type === 'op' && ['<', '>', '<=', '>='].includes(t.value)) {
        this.next(); l = { type: 'Bin', op: t.value, left: l, right: this.rangeExpr(), line: t.line };
      } else if ((this.isId('mair') || this.isId('less')) && this.isId('than', 1)) {
        this.p += 2; l = { type: 'Bin', op: t.value === 'mair' ? '>' : '<', left: l, right: this.rangeExpr(), line: t.line };
      } else return l;
    }
  }
  rangeExpr() {
    const l = this.addExpr();
    if (this.isId('tae')) { const t = this.next(); return { type: 'Range', from: l, to: this.addExpr(), line: t.line }; }
    return l;
  }
  addExpr() {
    let l = this.mulExpr();
    while (this.isOp('+') || this.isOp('-')) { const t = this.next(); l = { type: 'Bin', op: t.value, left: l, right: this.mulExpr(), line: t.line }; }
    return l;
  }
  mulExpr() {
    let l = this.unary();
    while (this.isOp('*') || this.isOp('/') || this.isOp('%')) { const t = this.next(); l = { type: 'Bin', op: t.value, left: l, right: this.unary(), line: t.line }; }
    return l;
  }
  unary() {
    if (this.isOp('-')) { const t = this.next(); return { type: 'Neg', arg: this.unary(), line: t.line }; }
    return this.postfix();
  }
  postfix() {
    let e = this.primary();
    for (;;) {
      const t = this.peek();
      if (this.isOp('(')) {
        this.next(); const saved = this.eqOK; this.eqOK = true; const args = [];
        while (!this.isOp(')')) { args.push(this.expr()); if (this.isOp(',')) this.next(); else break; }
        this.expectOp(')', 'tae finish the call'); this.eqOK = saved;
        e = { type: 'Call', callee: e, args, line: t.line };
      } else if (this.isOp('[')) {
        this.next(); const saved = this.eqOK; this.eqOK = true;
        const idx = this.expr(); this.expectOp(']'); this.eqOK = saved;
        e = { type: 'Index', obj: e, idx, line: t.line };
      } else if (this.isOp('.')) {
        this.next(); const n = this.expectId(undefined, "efter the '.'");
        e = { type: 'Member', obj: e, key: n.value, line: t.line };
      } else return e;
    }
  }
  // "wan o they wans" is 1. "two o they x" is a list ae two x.
  oThey(n, line) {
    if (!(this.isId('o') && this.isId('they', 1))) return { type: 'Lit', value: n, line };
    this.p += 2;
    if (this.isId('wans') || this.isId('wan')) { this.next(); return { type: 'Lit', value: n, line }; }
    return { type: 'Copies', count: n, thing: this.postfix(), line };
  }
  primary() {
    const t = this.next(), line = t.line;
    if (t.type === 'num') return this.oThey(t.value, line);
    if (t.type === 'id' && t.value === "gie's") return this.unary();
    if (t.type === 'id' && this.isId('o') && this.isId('they', 1)) {
      if (Object.prototype.hasOwnProperty.call(COUNT, t.value)) return this.oThey(COUNT[t.value], line);
      if (t.value === 'eleven') { this.p += 2; if (this.isId()) this.next(); return { type: 'Radge', msg: "Eleven o they whit? Ah'm sorry, could ye repeat that? (Voice recognition disnae dae Scottish. Try 11)", line }; }
    }
    if (t.type === 'str') {
      if (t.parts.length === 1 && t.parts[0].t === 'lit') return { type: 'Lit', value: t.parts[0].v, line };
      const parts = t.parts.map(p => {
        if (p.t === 'lit') return { type: 'Lit', value: p.v, line };
        const sub = new Parser(lex(p.src, p.line), this.warnings); sub.strict = this.strict;
        sub.skipNl(); const e = sub.expr(); sub.skipNl();
        if (sub.peek().type !== 'eof') sub.fail("Whit's aw that inside the { } in yer patter?");
        return e;
      });
      return { type: 'Interp', parts, line };
    }
    if (t.type === 'id') {
      const v = t.value;
      if (v === 'aye' && this.isId('right')) { this.next(); return { type: 'Lit', value: false, line }; }
      if (v === 'aye' || v === 'true') { if (v === 'true') this.posh(v, line); return { type: 'Lit', value: true, line }; }
      if (v === 'naw' || v === 'false') { if (v === 'false') this.posh(v, line); return { type: 'Lit', value: false, line }; }
      if (v === 'hee_haw' || v === 'null') { if (v === 'null') this.posh(v, line); return { type: 'Lit', value: null, line }; }
      if (v === 'mibbe') { if (this.strict) this.fail("Nae mibbes in Strict. It's aye or it's naw", t); return { type: 'Mibbe', line }; }
      if (v === 'ken') return { type: 'Radge', msg: "Ken? KEN? Dae ah look like ah'm fae Edinburgh?", line };
      if (v === 'innit') return { type: 'Radge', msg: "'innit'? Wrang city, pal. Yer aboot 400 mile oot", line };
      if ((v === 'joab' || v === 'function') && this.isOp('(')) {
        if (v === 'function') this.posh(v, line);
        const saved = this.eqOK; this.eqOK = true;
        const f = this.funcRest(null, line); this.eqOK = saved; return f;
      }
      return { type: 'Ident', name: v, line };
    }
    if (t.type === 'op' && t.value === '(') {
      const saved = this.eqOK; this.eqOK = true;
      const e = this.expr(); this.expectOp(')', 'tae shut the brackets'); this.eqOK = saved; return e;
    }
    if (t.type === 'op' && t.value === '[') {
      const saved = this.eqOK; this.eqOK = true; const items = [];
      while (!this.isOp(']')) { items.push(this.expr()); if (this.isOp(',')) this.next(); else break; }
      this.expectOp(']', 'tae shut the list'); this.eqOK = saved;
      return { type: 'List', items, line };
    }
    if (t.type === 'op' && t.value === '{') {
      const saved = this.eqOK; this.eqOK = true; const entries = [];
      this.skipNl();
      while (!this.isOp('}')) {
        const k = this.next();
        let key;
        if (k.type === 'id') key = k.value;
        else if (k.type === 'str' && k.parts.length === 1 && k.parts[0].t === 'lit') key = k.parts[0].v;
        else this.fail("That's no a proper label fur somethin in a poke", k);
        this.expectOp(':', "efter '" + key + "' in the poke");
        entries.push({ key, value: this.expr() });
        this.skipNl(); if (this.isOp(',')) this.next(); this.skipNl();
      }
      this.next(); this.eqOK = saved;
      return { type: 'Poke', entries, line };
    }
    this.p--;
    this.fail("Ah wisnae expectin " + this.describe(t) + " there");
  }
}

/* ---------------- Values ---------------- */
function fmtNum(n) {
  if (n !== n) return 'mince';
  if (!isFinite(n)) return n > 0 ? 'heaps' : 'minus heaps';
  return String(parseFloat(n.toPrecision(12)));
}
function isPoke(v) { return v !== null && typeof v === 'object' && !Array.isArray(v) && !v.__joab; }
function isJoab(v) { return v !== null && typeof v === 'object' && v.__joab === true; }
function show(v, nested) {
  if (v === null || v === undefined) return 'hee-haw';
  if (typeof v === 'number') return fmtNum(v);
  if (typeof v === 'boolean') return v ? 'aye' : 'naw';
  if (typeof v === 'string') return nested ? JSON.stringify(v) : v;
  if (Array.isArray(v)) return '[' + v.map(x => show(x, true)).join(', ') + ']';
  if (isJoab(v)) return '<joab ' + (v.name || 'wae nae name') + '>';
  return '{' + Object.keys(v).map(k => k + ': ' + show(v[k], true)).join(', ') + '}';
}
function whitIs(v) {
  if (v === null || v === undefined) return 'hee-haw';
  if (typeof v === 'number') return 'number';
  if (typeof v === 'boolean') return 'aye-or-naw';
  if (typeof v === 'string') return 'patter';
  if (Array.isArray(v)) return 'list';
  if (isJoab(v)) return 'joab';
  return 'poke';
}
function fits(type, v) { return !type || type === 'anythin' || v === null || v === undefined || whitIs(v).replace(/-/g, '_') === type; }
function truthy(v) { return !(v === false || v === null || v === undefined || v === 0 || v === ''); }
const BAWHAIR = 1e-9;

class Env {
  constructor(parent) { this.vars = new Map(); this.parent = parent || null; }
  find(name) { for (let e = this; e; e = e.parent) if (e.vars.has(name)) return e.vars.get(name); return null; }
  declare(name, value, coned, meta) {
    this.vars.set(name, { value, coned: !!coned, fae: (meta && meta.fae) || null, line: (meta && meta.line) || 0, faither: (meta && meta.faither) || null });
  }
}

/* ---------------- Interpreter ---------------- */
class Interp {
  constructor(host) {
    this.host = Object.assign({
      out() {}, ask: async () => '', sleep: ms => new Promise(r => setTimeout(r, ms)),
      random: Math.random, now: () => new Date(), stopped: () => false, loadPackage: async () => null,
      pause: () => new Promise(r => setTimeout(r, 0))
    }, host || {});
    this.laldy = 0; this.morra = 0; this.hush = false;
    this.bottles = 0; this.warned = new Set(); this.frames = []; this.packages = new Map(); this.strict = false;
    this.steps = 0; this.depth = 0; this.maxSteps = (host && host.maxSteps) || 400000;
    this.globals = new Env(); this.installBuiltins();
  }
  bevvy(s) {
    const n = this.bottles;
    if (n < 1 || !s.trim()) return s;
    const m = s.match(/^([\s\S]*?)([.!?]*)$/);
    let body = m[1];
    if (n >= 3) body = body.replace(/s+(?!h)/gi, x => (x[0] === 'S' ? 'Sh' : 'sh'));
    let out = body + (n >= 3 ? ', by the wayyy' : ', by the way') + (m[2] || '.');
    if (n >= 3) out += ' *hic*';
    if (n === 2 || n >= 4) out = out.toUpperCase();
    if (n >= 4) out += ' AH LOVE YE, MAN.';
    return out;
  }
  signOff() {
    const d = this.host.now(), m = d.getMonth(), day = d.getDate();
    if (this.host.random() < 0.4) {
      if (m === 11 && day >= 10) return 'Aw the best when it comes.';
      if (m === 0 && day <= 2) return 'Happy New Year. Ye bring a lump ae coal?';
      if (m === 6 && day >= 15) return "It's the Fair. Whit ye daein programmin? Get doon the watter.";
    }
    return this.pick(SIGN_OFFS);
  }
  emit(text, kind) {
    if (this.hush) return;
    if (this.laldy > 0 && kind === 'say') { this.host.out(text.toUpperCase().replace(/[.!]*$/, '') + '!', 'shout'); return; }
    this.host.out(text, kind);
  }
  milesBetter(a, b) {
    if (typeof a !== 'string' || typeof b !== 'string') return 0;
    const g = s => /^(glasgow|glesga|glasgae)$/.test(s.trim().toLowerCase()), e = s => /^(edinburgh|embra)$/.test(s.trim().toLowerCase());
    return g(a) && e(b) ? 1 : e(a) && g(b) ? -1 : 0;
  }
  rnd(n) { return Math.floor(this.host.random() * n); }
  pick(list) { return list[this.rnd(list.length)]; }
  err(msg, line, opts) { return new HawError(msg, line, opts); }
  async tick(line) {
    this.steps++;
    if (this.steps > this.maxSteps) throw this.err("Ah've been roon this that mony times ah'm dizzy. It's like the Subway: roon an roon an never gets anywhere new. Check yer loop", line, { fatal: true });
    if (this.steps % 1500 === 0) { await this.host.pause(); }
    if (this.host.stopped()) throw new StopSig();
  }

  async run(src) {
    const out = this.host.out;
    let ok = false; this.steps = 0; this.depth = 0; this.last = null; this.morra = 0;
    try {
      const warnings = [];
      const ast = new Parser(lex(src), warnings).program();
      if (ast.strict) this.strict = true;
      this.later = new Set(ast.joabs);
      for (const w of warnings) out(w.msg, 'warn');
      try {
        await this.execBody(ast.body, this.globals);
      } catch (s) {
        if (s instanceof HaltSig) { /* cheerio */ }
        else if (s instanceof BreakSig) throw this.err("Chuck whit? Yer no even in a loop", 0);
        else if (s instanceof ContinueSig) throw this.err("Never mind whit? Yer no even in a loop", 0);
        else if (s instanceof ReturnSig) throw this.err("Gie back tae who? Yer no inside a joab", 0);
        else throw s;
      }
      ok = true;
      if (this.morra) out("(ye've " + this.morra + " thing" + (this.morra === 1 ? '' : 's') + " still tae dae the morra. the morra never comes.)", 'mutter');
      if (!this.host.quiet) out(this.signOff(), 'system');
    } catch (e) {
      if (e instanceof StopSig) { out("Awright, awright, ah've stoapped.", 'system'); }
      else if (e && e.haw) {
        const where = e.line ? 'Line ' + e.line + ': ' : '';
        if (e.user) out("Somebody's greetin! " + where + show(e.value), 'error');
        else out((e.fatal ? "There's been a murder, " : 'Haw, ') + this.pick(INSULTS) + '! ' + where + e.message + (/[.?!]$/.test(e.message) ? '' : '.'), 'error');
        if (!this.host.quiet) out(e.fatal ? "Yer program's pan breid." : this.pick(HINTS), 'system');
      } else if (e instanceof RangeError) {
        out("Haw! Yer joab's cried itsel that mony times it's disappeared up its ain erse. Check yer recursion.", 'error');
      } else {
        out("Haw! Somethin's gubbed inside HawScript itsel. That's oan us: " + (e && e.message), 'error');
      }
    }
    return ok;
  }

  async execBody(body, env) { for (const s of body) await this.exec(s, env); }
  async execBlock(block, env) { await this.execBody(block.body, new Env(env)); }

  async exec(n, env) {
    await this.tick(n.line);
    switch (n.type) {
      case 'ExprStmt': this.last = await this.eval(n.expr, env); return;
      case 'VarDecl': {
        const v = await this.eval(n.init, env);
        if (isJoab(v) && !v.name) v.name = n.name;
        this.checkFae(n.name, n.fae, v, n.line);
        env.declare(n.name, v, n.coned, { fae: n.fae, line: n.line, faither: this.frames[this.frames.length - 1] }); return;
      }
      case 'Assign': return this.assign(n, env);
      case 'If':
        if (truthy(await this.eval(n.cond, env))) await this.execBlock(n.then, env);
        else if (n.other) { if (n.other.type === 'If') await this.exec(n.other, env); else await this.execBlock(n.other, env); }
        return;
      case 'While':
        for (;;) {
          if (n.cond && !truthy(await this.eval(n.cond, env))) break;
          await this.tick(n.line);
          try { await this.execBlock(n.body, env); }
          catch (s) { if (s instanceof BreakSig) break; if (s instanceof ContinueSig) continue; throw s; }
        }
        return;
      case 'ForEach': {
        let it = await this.eval(n.iter, env);
        if (typeof it === 'string') it = Array.from(it);
        else if (isPoke(it)) it = Object.keys(it);
        else if (typeof it === 'number') it = this.range(1, it, n.line);
        if (!Array.isArray(it)) throw this.err("Ye cannae go through each thing in " + show(it, true) + ". It's no a list", n.line);
        for (const item of it.slice()) {
          const scope = new Env(env); scope.declare(n.name, item);
          try { await this.execBody(n.body.body, scope); }
          catch (s) { if (s instanceof BreakSig) break; if (s instanceof ContinueSig) continue; throw s; }
          await this.tick(n.line);
        }
        return;
      }
      case 'Times': {
        const c = await this.eval(n.count, env);
        if (typeof c !== 'number') throw this.err("Dae it " + show(c, true) + " times? That's no a number", n.line);
        for (let i = 0; i < c; i++) {
          await this.tick(n.line);
          try { await this.execBlock(n.body, env); }
          catch (s) { if (s instanceof BreakSig) break; if (s instanceof ContinueSig) continue; throw s; }
        }
        return;
      }
      case 'Messages': {
        let pkg = this.packages.get(n.name);
        if (!pkg) {
          let src;
          try { src = await this.host.loadPackage(n.name); }
          catch (e) { throw this.err(e && e.message ? e.message : String(e), n.line); }
          if (typeof src !== 'string') throw this.err("The shop's no goat '" + n.name + "'. Check the spellin", n.line);
          let ast;
          try { ast = new Parser(lex(src), []).program(); }
          catch (e) { if (e && e.haw) throw this.err("The '" + n.name + "' messages are aff (line " + e.line + "): " + e.message, n.line); throw e; }
          const penv = new Env(this.globals);
          this.frames.push(n.name);
          try { await this.execBody(ast.body, penv); } finally { this.frames.pop(); }
          pkg = {}; penv.vars.forEach((slot, k) => { if (k[0] !== '_') pkg[k] = slot.value; });
          Object.freeze(pkg); this.packages.set(n.name, pkg);
        }
        env.declare(n.name.replace(/[^A-Za-z0-9_]/g, '_'), pkg, true, { line: n.line, faither: 'the shops' });
        return;
      }
      case 'Laldy': this.laldy++; try { await this.execBlock(n.body, env); } finally { this.laldy--; } return;
      case 'Morra': this.morra++; return;
      case 'Bus': this.emit('(haudin the bus...)', 'mutter'); await this.host.sleep(1000); if (this.host.stopped()) throw new StopSig(); return;
      case 'Return': throw new ReturnSig(n.arg ? await this.eval(n.arg, env) : null);
      case 'Break': throw new BreakSig();
      case 'Continue': throw new ContinueSig();
      case 'Halt': throw new HaltSig();
      case 'Nowt': return;
      case 'Radge': throw this.err(n.msg, n.line);
      case 'Throw': {
        const v = await this.eval(n.arg, env);
        throw this.err(show(v), n.line, { value: v, user: true });
      }
      case 'Try':
        try {
          try { await this.execBlock(n.body, env); }
          catch (e) {
            if (!(e && e.haw) || e.fatal || !n.handler) throw e;
            const scope = new Env(env);
            if (n.param) scope.declare(n.param, e.value);
            await this.execBody(n.handler.body, scope);
          }
        } finally { if (n.fin) await this.execBlock(n.fin, env); }
        return;
      default: throw this.err("Ah don't know how tae dae a '" + n.type + "'", n.line);
    }
  }

  checkFae(name, fae, v, line) {
    if (!fits(fae, v)) throw this.err("'" + name + "' is fae " + fae + ". Ye cannae pit " + show(v, true) + " in it, that's " + (whitIs(v) === 'patter' ? '' : 'a ') + whitIs(v), line);
  }
  range(a, b, line) {
    if (typeof a !== 'number' || typeof b !== 'number') throw this.err("'tae' needs a number oan baith sides, like 1 tae 10", line);
    if (Math.abs(b - a) > 100000) throw this.err("Fae " + fmtNum(a) + " tae " + fmtNum(b) + "? Ah've no goat aw day", line);
    const out = []; if (a <= b) for (let i = a; i <= b; i++) out.push(i); else for (let i = a; i >= b; i--) out.push(i);
    return out;
  }

  async assign(n, env) {
    let v = await this.eval(n.value, env);
    const t = n.target;
    const combine = async (old) => n.op === '=' ? v : this.binop(n.op[0], old, v, n.line);
    if (t.type === 'Ident') {
      const slot = env.find(t.name);
      if (!slot) {
        if (n.op !== '=') throw this.err("Who's '" + t.name + "'? Never heard ae him", n.line);
        if (RESERVED.has(t.name)) throw this.err("Ye cannae cry somethin '" + t.name + "'. That word's taken", n.line);
        if (this.strict) throw this.err("Nae messin: ye never said 'haud' fur '" + t.name + "'", n.line);
        if (isJoab(v) && !v.name) v.name = t.name;
        env.declare(t.name, v, false, { line: n.line, faither: this.frames[this.frames.length - 1] }); return;
      }
      if (slot.coned && t.name === 'ask_yer_granny') throw this.err("Naw. Yer no shovin yer granny aff anythin", n.line);
      if (slot.coned) throw this.err("'" + t.name + "' has goat a cone oan it. The cooncil cannae shift it an neither can you", n.line);
      const nv = await combine(slot.value);
      this.checkFae(t.name, slot.fae, nv, n.line);
      if (whitIs(nv) !== whitIs(slot.value)) slot.was = whitIs(slot.value);
      slot.value = nv; return;
    }
    const obj = await this.eval(t.obj, env);
    if (t.type === 'Member') {
      if (!isPoke(obj)) throw this.err("Ye can only pit '." + t.key + "' oan a poke, an that's a " + whitIs(obj), n.line);
      if (Object.isFrozen(obj)) throw this.err("Hauns aff. That's no yours tae chynge", n.line);
      obj[t.key] = await combine(t.key in obj ? obj[t.key] : null); return;
    }
    const idx = await this.eval(t.idx, env);
    if (Array.isArray(obj)) {
      const i = this.listIndex(obj, idx, n.line);
      obj[i] = await combine(obj[i]); return;
    }
    if (isPoke(obj)) {
      if (Object.isFrozen(obj)) throw this.err("Hauns aff. That's no yours tae chynge", n.line);
      const k = show(idx); obj[k] = await combine(k in obj ? obj[k] : null); return;
    }
    throw this.err("Ye cannae pit things intae a " + whitIs(obj), n.line);
  }
  listIndex(list, idx, line) {
    if (typeof idx !== 'number' || idx !== Math.floor(idx)) throw this.err("Lists are numbered. " + show(idx, true) + " isnae a whole number", line);
    const i = idx < 0 ? list.length + idx : idx;
    if (i < 0 || i >= list.length) throw this.err("There's only " + list.length + " thing" + (list.length === 1 ? '' : 's') + " in there an ye asked fur number " + idx + ". Coont them (an we start at 0)", line);
    return i;
  }

  async eval(n, env) {
    switch (n.type) {
      case 'Lit': return n.value;
      case 'Ident': {
        const slot = env.find(n.name);
        if (!slot) {
          if (POSH[n.name]) throw this.err("'" + n.name + "'? We say '" + POSH[n.name] + "' roon here", n.line);
          if (this.later && this.later.has(n.name)) throw this.err("'" + n.name + "' isnae built yet, it's further doon the page. There's nae hoistin in HawScript: the Finnieston Cran husnae lifted a thing in years", n.line);
          throw this.err("Who's '" + n.name + "'? Never heard ae him", n.line);
        }
        return slot.value;
      }
      case 'Interp': { let s = ''; for (const p of n.parts) s += show(await this.eval(p, env)); return s; }
      case 'Mibbe': return this.host.random() < 0.5;
      case 'Radge': throw this.err(n.msg, n.line);
      case 'List': { const a = []; for (const i of n.items) a.push(await this.eval(i, env)); return a; }
      case 'Poke': { const o = {}; for (const e of n.entries) o[e.key] = await this.eval(e.value, env); return o; }
      case 'Func': return { __joab: true, name: n.name, params: n.params, body: n.body, env, line: n.line };
      case 'Copies': {
        if (n.count > 1000 || n.count < 0 || n.count !== Math.floor(n.count)) throw this.err(fmtNum(n.count) + " o they? We've no goat that mony. Calm doon", n.line);
        const thing = await this.eval(n.thing, env);
        return Array.from({ length: n.count }, () => thing);
      }
      case 'Range': return this.range(await this.eval(n.from, env), await this.eval(n.to, env), n.line);
      case 'Not': return !truthy(await this.eval(n.arg, env));
      case 'Neg': {
        const v = await this.eval(n.arg, env);
        if (typeof v !== 'number') throw this.err("Ye cannae pit a minus in front ae " + show(v, true), n.line);
        return -v;
      }
      case 'Logic': {
        const l = await this.eval(n.left, env);
        if (n.op === 'or') return truthy(l) ? l : this.eval(n.right, env);
        return truthy(l) ? this.eval(n.right, env) : l;
      }
      case 'Bin': return this.binop(n.op, await this.eval(n.left, env), await this.eval(n.right, env), n.line);
      case 'Member': {
        const o = await this.eval(n.obj, env);
        if (!isPoke(o)) throw this.err("Ye can only dae '." + n.key + "' oan a poke, an that's a " + whitIs(o), n.line);
        return n.key in o ? o[n.key] : null;
      }
      case 'Index': {
        const o = await this.eval(n.obj, env), i = await this.eval(n.idx, env);
        if (Array.isArray(o)) return o[this.listIndex(o, i, n.line)];
        if (typeof o === 'string') return Array.from(o)[this.listIndex(Array.from(o), i, n.line)];
        if (isPoke(o)) { const k = show(i); return k in o ? o[k] : null; }
        throw this.err("Ye cannae look inside a " + whitIs(o) + " wae [ ]", n.line);
      }
      case 'Call': {
        const f = await this.eval(n.callee, env);
        const args = []; for (const a of n.args) args.push(await this.eval(a, env));
        return this.call(f, args, n.line, env);
      }
      default: throw this.err("Ah don't know whit a '" + n.type + "' is", n.line);
    }
  }

  auldFirm(a, b, line) {
    if (typeof a !== 'string' || typeof b !== 'string') return;
    const x = a.trim().toLowerCase(), y = b.trim().toLowerCase();
    if ((x === 'celtic' && y === 'rangers') || (x === 'rangers' && y === 'celtic'))
      throw this.err("Naw. Ah'm no gettin intae that. Ask me aboot Partick Thistle", line);
  }
  equal(a, b) {
    if (typeof a === 'number' && typeof b === 'number') return a === b || Math.abs(a - b) < BAWHAIR;
    if (a === undefined) a = null; if (b === undefined) b = null;
    return a === b;
  }
  binop(op, a, b, line) {
    const ta = whitIs(a), tb = whitIs(b);
    switch (op) {
      case '==': this.auldFirm(a, b, line); return this.equal(a, b);
      case '!=': this.auldFirm(a, b, line); return !this.equal(a, b);
      case '<': case '>': case '<=': case '>=': {
        this.auldFirm(a, b, line);
        const mb = this.milesBetter(a, b);
        if (mb) return (op === '>' || op === '>=') ? mb > 0 : mb < 0;   // Glesga's miles better. This is hard-coded.
        if (!((ta === 'number' && tb === 'number') || (ta === 'patter' && tb === 'patter')))
          throw this.err("Ye cannae compare " + show(a, true) + " wae " + show(b, true) + ". That's tatties an neeps", line);
        if (op === '<') return a < b; if (op === '>') return a > b;
        if (op === '<=') return a < b || this.equal(a, b); return a > b || this.equal(a, b);
      }
      case '+':
        if (ta === 'number' && tb === 'number') return a + b;
        if (ta === 'patter' || tb === 'patter') return show(a) + show(b);
        if (ta === 'list' && tb === 'list') return a.concat(b);
        throw this.err("Ye cannae add a " + ta + " tae a " + tb, line);
      case '*':
        if (ta === 'patter' && tb === 'number') return a.repeat(Math.max(0, Math.min(1000, Math.floor(b))));
        if (ta === 'number' && tb === 'patter') return b.repeat(Math.max(0, Math.min(1000, Math.floor(a))));
      // falls through
      case '-': case '/': case '%': {
        if (ta !== 'number' || tb !== 'number') {
          const verb = { '-': 'take ' + show(b, true) + ' awa fae ' + show(a, true), '*': 'multiply ' + show(a, true) + ' by ' + show(b, true), '/': 'divide ' + show(a, true) + ' by ' + show(b, true), '%': 'get a remainder oot ae ' + show(a, true) }[op];
          throw this.err("Ye cannae " + verb + ". Maths is fur numbers", line);
        }
        if ((op === '/' || op === '%') && b === 0) throw this.err("Ye cannae divide by hee-haw. Lord Kelvin couldnae dae it an neither can you", line);
        return op === '-' ? a - b : op === '*' ? a * b : op === '/' ? a / b : a % b;
      }
    }
    throw this.err("Ah don't know the '" + op + "' operator", line);
  }

  async call(f, args, line, env) {
    if (!isJoab(f)) throw this.err(show(f, true) + " isnae a joab. Ye cannae cry it", line);
    await this.tick(line);
    if (f.native) return f.native.call(this, args, line, env || this.globals);
    if (args.length < f.params.length) throw this.err("'" + (f.name || 'that joab') + "' wants " + f.params.length + " thing" + (f.params.length === 1 ? '' : 's') + " an ye gied it " + args.length + ". Stingy", line);
    if (args.length > f.params.length) throw this.err("'" + (f.name || 'that joab') + "' only wants " + f.params.length + " thing" + (f.params.length === 1 ? '' : 's') + " an ye gied it " + args.length + ". Calm doon", line);
    if (this.depth >= 200) throw this.err("'" + (f.name || 'That joab') + "' keeps cryin itsel. It's disappeared up its ain erse. Check yer recursion", line, { fatal: true });
    const scope = new Env(f.env);
    f.params.forEach((p, i) => {
      if (!fits(p.fae, args[i])) throw this.err("'" + (f.name || 'that joab') + "' wants '" + p.name + "' tae be fae " + p.fae + ", an ye gied it " + show(args[i], true), line);
      scope.declare(p.name, args[i], false, { fae: p.fae, line: f.line || line, faither: f.name });
    });
    this.depth++; this.frames.push(f.name || 'a joab wae nae name');
    try { await this.execBody(f.body.body, scope); }
    catch (s) {
      if (s instanceof ReturnSig) return s.value;
      if (s instanceof BreakSig) throw this.err("Chuck whit? Yer no even in a loop", line);
      if (s instanceof ContinueSig) throw this.err("Never mind whit? Yer no even in a loop", line);
      throw s;
    } finally { this.depth--; this.frames.pop(); }
    return null;
  }

  installBuiltins() {
    const I = this, G = this.globals;
    const def = (name, fn) => G.declare(name, { __joab: true, name, native: fn }, true);
    const need = (args, n, name, line) => { if (args.length < n) throw I.err("'" + name + "' wants " + n + " thing" + (n === 1 ? '' : 's') + " an ye gied it " + args.length + ". Stingy", line); };
    const num = (v, name, line) => { if (typeof v !== 'number') throw I.err("'" + name + "' wants a number, no " + show(v, true), line); return v; };
    const list = (v, name, line) => { if (!Array.isArray(v)) throw I.err("'" + name + "' wants a list, no " + show(v, true), line); return v; };
    const str = (v, name, line) => { if (typeof v !== 'string') throw I.err("'" + name + "' wants some patter, no " + show(v, true), line); return v; };
    const joab = (v, name, line) => { if (!isJoab(v)) throw I.err("'" + name + "' wants a joab tae dae the work, no " + show(v, true), line); return v; };
    const text = args => args.map(a => show(a)).join(' ');

    def('say', a => { I.emit(I.bevvy(text(a)), 'say'); return null; });
    def('shout', a => { I.emit(I.bevvy(text(a)).toUpperCase().replace(/[.!]*$/, '') + '!', 'shout'); return null; });
    def('mutter', a => { I.emit(text(a).toLowerCase(), 'mutter'); return null; });

    // ---- Pure Glesga ----
    def('wheesht', () => { I.hush = true; return null; });
    def('speak_up', () => { I.hush = false; return null; });
    def('clype', (a, l) => { need(a, 1, 'clype', l); I.host.out('clype, line ' + l + ': ' + show(a[0], true) + ' (' + whitIs(a[0]) + ')', 'system'); return a[0]; });
    def('shoogle', (a, l) => {
      need(a, 1, 'shoogle', l); const v = list(a[0], 'shoogle', l).slice();
      for (let i = v.length - 1; i > 0; i--) { const j = I.rnd(i + 1); const t = v[i]; v[i] = v[j]; v[j] = t; }
      return v;
    });
    const end = (name, pick) => def(name, (a, l) => {
      need(a, 1, name, l); const v = typeof a[0] === 'string' ? Array.from(a[0]) : list(a[0], name, l);
      if (!v.length) throw I.err("There's nae " + name + " oan that. It's an empty", l);
      return pick(v);
    });
    end('heid', v => v[0]); end('bahookie', v => v[v.length - 1]);
    def('chappy', async (a, l) => {
      need(a, 1, 'chappy', l); joab(a[0], 'chappy', l);
      try { await I.call(a[0], [], l); } catch (e) { if (!(e && e.haw) || e.fatal) throw e; }
      return null;
    });
    def('oscar_slater', async (a, l) => { need(a, 1, 'oscar_slater', l); await I.host.sleep(Math.max(0, Math.min(5000, num(a[0], 'oscar_slater', l)))); return null; });
    def('the_noo', () => I.host.now().getTime());
    def('kelvin', (a, l) => { need(a, 1, 'kelvin', l); return num(a[0], 'kelvin', l) + 273.15; });
    def('whits_the_hampden', () => 'The Hampden: ' + I.steps + ' steps run, ' + I.bottles + ' Buckie hud, ' + I.morra + ' pit aff tae the morra.');
    def('whits_it_called', () => 'Cumbernauld');
    def('is_the_tower_open', () => false);
    def('bridge_tae_naewhere', (a, l) => { I.host.out("(line " + l + ": this bit's no built yet. it's a bridge tae naewhere.)", 'mutter'); return null; });
    def('chocolate_experience', () => "Ye paid £35. Ye goat wan jelly bean, a hauf cup ae lemonade, an a man in a mask hidin behind a mirror.");
    def('hoo_dae_ye_say', (a, l) => { need(a, 1, 'hoo_dae_ye_say', l); const k = show(a[0]).trim().toLowerCase().replace(/ street$/, ''); return SAY_IT[k] || 'Nae idea. Jist say it wae confidence'; });
    def('st_mungo', () => MUNGO.slice());
    def('barras', (a, l) => { need(a, 1, 'barras', l); return 'Wan genuine ' + show(a[0]) + '. Nae box, nae receipt, nae questions.'; });
    // Limmy's Show: Dee Dee phones his da aboot a party up the Finnieston Cran, an takes a bus tae Yoker.
    def('finnieston_cran', a => (a.length ? "The Finnieston Cran looked at " + show(a[0], true) + " an left it where it wis" : 'Still staunin. Still no liftin anythin. Wis there ever a party up it? Phone yer da an ask') + '.');
    def('finnieston_crane', (a, l) => { throw I.err("It's no 'crane', it's 'cran'. finnieston_cran(). Ask Dee Dee", l); });
    def('away_tae_yoker', a => { I.emit("(" + (a.length ? show(a[0], true) + " is" : "it's") + " away tae yoker. ye only know it fae the front ae the bus. naebody's come back tae say whit it's like.)", 'mutter'); return null; });
    def('jacqueline_mccafferty', (a, l, env) => {
      need(a, 1, 'jacqueline_mccafferty', l); const name = str(a[0], 'jacqueline_mccafferty', l);
      const slot = env.find(name);
      if (!slot) throw I.err("Who's '" + name + "'? Never heard ae him. (Gie it the name in quotes)", l);
      const noo = whitIs(slot.value), an = t => (t === 'patter' || t === 'hee-haw' ? t : 'a ' + t);
      if (slot.was && slot.was !== noo) return "'" + name + "' used tae be " + an(slot.was) + ". It's " + an(noo) + " noo. It's been through the programme an it's turned its life roon. Whit ye lookin at it like that fur?";
      return "'" + name + "' has ayeways been " + an(noo) + ". Is that a problem? Naw? Then stoap starin.";
    });
    def('set_ye_back', (a, l) => {
      need(a, 1, 'set_ye_back', l); const thing = show(a[0]).trim().toLowerCase();
      if (/rolex/.test(thing)) return 'An hour.';
      const menu = G.find('chippy').value.menu;
      if (thing in menu) return '£' + menu[thing].toFixed(2);
      return "Mair than it's worth.";
    });
    def('good_morning_glasgow', () => { I.emit('Mornin!', 'say'); return null; });
    def('frank_get_the_door', () => { I.emit('FRANK, GET THE DOOR!', 'shout'); throw new HaltSig(); });
    def('print', a => { I.host.out("('print'? We jist say() things here.)", 'warn'); I.host.out(text(a), 'say'); return null; });
    def('geez_a_look', a => { I.host.out(a.map(v => show(v, true) + '  <- a ' + whitIs(v)).join('\n'), 'mutter'); return a.length ? a[0] : null; });
    G.declare('console', Object.freeze({ log: { __joab: true, name: 'console.log', native: a => { I.host.out("(console.log? This isnae a console, it's a conversation. Use say().)", 'warn'); I.host.out(text(a), 'say'); return null; } } }), true);

    def('ask', async a => { const r = await I.host.ask(a.length ? text(a) : 'Aye?'); if (I.host.stopped()) throw new StopSig(); return r === null || r === undefined ? '' : String(r); });
    def('haud_oan', async (a, l) => { need(a, 1, 'haud_oan', l); await I.host.sleep(Math.max(0, Math.min(5000, num(a[0], 'haud_oan', l)))); return null; });

    def('whit_is', (a, l) => { need(a, 1, 'whit_is', l); return whitIs(a[0]); });
    def('patter_fae', (a, l) => { need(a, 1, 'patter_fae', l); return show(a[0]); });
    def('number_fae', (a, l) => {
      need(a, 1, 'number_fae', l);
      if (typeof a[0] === 'number') return a[0];
      if (typeof a[0] !== 'string' || !a[0].trim()) return null;
      if (typeof a[0] === 'string' && a[0].trim().toLowerCase() === 'eleven') throw I.err("Ah'm sorry, could ye repeat that? (Voice recognition disnae dae Scottish. Try 11)", l);
      const words = { 'hee-haw': 0, 'hee haw': 0, nane: 0, wan: 1, twa: 2, a_couple: 2, 'a couple': 2, hunner: 100, 'a hunner': 100, thoosan: 1000 };
      const s = a[0].trim().toLowerCase();
      if (s in words) return words[s];
      const n = Number(s); return n === n ? n : null;
    });
    def('hoo_mony', (a, l) => {
      need(a, 1, 'hoo_mony', l); const v = a[0];
      if (typeof v === 'string') return Array.from(v).length;
      if (Array.isArray(v)) return v.length;
      if (isPoke(v)) return Object.keys(v).length;
      throw I.err("Ye cannae coont a " + whitIs(v), l);
    });
    def('add_tae', (a, l) => { need(a, 2, 'add_tae', l); list(a[0], 'add_tae', l).push(...a.slice(1)); return a[0]; });
    def('tak_aff', (a, l) => {
      need(a, 1, 'tak_aff', l); const v = list(a[0], 'tak_aff', l);
      if (!v.length) throw I.err("There's hee-haw left tae tak aff. The list's empty", l);
      return v.pop();
    });
    def('has_goat', (a, l) => {
      need(a, 2, 'has_goat', l); const v = a[0];
      if (typeof v === 'string') return v.includes(show(a[1]));
      if (Array.isArray(v)) return v.some(x => I.equal(x, a[1]));
      if (isPoke(v)) return show(a[1]) in v;
      throw I.err("Ye cannae rummage aboot in a " + whitIs(v), l);
    });
    def('whaur_is', (a, l) => {
      need(a, 2, 'whaur_is', l); const v = a[0];
      if (typeof v === 'string') return v.indexOf(show(a[1]));
      return list(v, 'whaur_is', l).findIndex(x => I.equal(x, a[1]));
    });
    def('whaur_fae', (a, l, env) => {
      need(a, 1, 'whaur_fae', l); const name = str(a[0], 'whaur_fae', l);
      const slot = env.find(name);
      if (!slot) throw I.err("Who's '" + name + "'? Never heard ae him. (Gie whaur_fae the name in quotes)", l);
      if (!slot.line) return "'" + name + "' wis here afore ye were born.";
      return "'" + name + "' is fae " + (slot.fae || whitIs(slot.value) + " (naebody said, but ye can tell)") + ". Born up the Rottenrow, line " + slot.line +
        ". Faither: " + (slot.faither || 'naebody, it jist turned up at the tap ae the file') + '.';
    });
    def('keys_ae', (a, l) => { need(a, 1, 'keys_ae', l); if (!isPoke(a[0])) throw I.err("'keys_ae' wants a poke, no " + show(a[0], true), l); return Object.keys(a[0]); });
    def('sort_oot', (a, l) => {
      need(a, 1, 'sort_oot', l); const v = list(a[0], 'sort_oot', l).slice();
      const lows = v.filter(x => typeof x === 'string').map(x => x.trim().toLowerCase());
      if (lows.includes('celtic') && lows.includes('rangers')) throw I.err("Ah'm no pittin thae two in order. Ah've goat tae live here", l);
      return v.sort((x, y) => (typeof x === 'number' && typeof y === 'number') ? x - y : show(x).localeCompare(show(y)));
    });
    def('backwards', (a, l) => {
      need(a, 1, 'backwards', l);
      if (typeof a[0] === 'string') return Array.from(a[0]).reverse().join('');
      return list(a[0], 'backwards', l).slice().reverse();
    });
    def('stick_thegither', (a, l) => { need(a, 1, 'stick_thegither', l); return list(a[0], 'stick_thegither', l).map(x => show(x)).join(a.length > 1 ? show(a[1]) : ''); });
    def('split_up', (a, l) => { need(a, 1, 'split_up', l); const s = str(a[0], 'split_up', l); return a.length > 1 && a[1] !== '' ? s.split(show(a[1])) : Array.from(s); });
    def('dae_tae_each', async (a, l) => {
      need(a, 2, 'dae_tae_each', l); const v = list(a[0], 'dae_tae_each', l), f = joab(a[1], 'dae_tae_each', l);
      const out = []; for (const x of v.slice()) out.push(await I.call(f, [x], l)); return out;
    });
    def('pick_oot', async (a, l) => {
      need(a, 2, 'pick_oot', l); const v = list(a[0], 'pick_oot', l), f = joab(a[1], 'pick_oot', l);
      const out = []; for (const x of v.slice()) if (truthy(await I.call(f, [x], l))) out.push(x); return out;
    });
    def('boil_doon', async (a, l) => {
      need(a, 3, 'boil_doon', l); const v = list(a[0], 'boil_doon', l), f = joab(a[1], 'boil_doon', l);
      let acc = a[2]; for (const x of v.slice()) acc = await I.call(f, [acc, x], l); return acc;
    });
    const extreme = (name, dir) => def(name, (a, l) => {
      const v = a.length === 1 && Array.isArray(a[0]) ? a[0] : a;
      if (!v.length) throw I.err("The " + name.replace('_', ' ') + " ae whit? Ye gied me hee-haw", l);
      let best = v[0];
      for (const x of v.slice(1)) { if (truthy(I.binop(dir, x, best, l))) best = x; }
      return best;
    });
    extreme('big_yin', '>'); extreme('wee_yin', '<');
    def('square_go', (a, l) => { need(a, 2, 'square_go', l); return truthy(I.binop('>=', a[0], a[1], l)) ? a[0] : a[1]; });

    def('loud', (a, l) => { need(a, 1, 'loud', l); return show(a[0]).toUpperCase(); });
    def('quiet', (a, l) => { need(a, 1, 'quiet', l); return show(a[0]).toLowerCase(); });
    def('in_weegie', (a, l) => {
      need(a, 1, 'in_weegie', l); let s = str(a[0], 'in_weegie', l);
      const keepCase = (from, to, off, whole) => {
        if (from[0] === from[0].toLowerCase()) return to;
        if (/^i\b/i.test(from) && !/(^|[.!?]\s*)$/.test(whole.slice(0, off))) return to;
        return to[0].toUpperCase() + to.slice(1);
      };
      for (const [re, to] of WEEGIE_PHRASES) s = s.replace(re, (m, off, whole) => keepCase(m, to, off, whole));
      s = s.replace(/[A-Za-z]+(?:'[A-Za-z]+)?/g, (w, off, whole) => {
        const k = w.toLowerCase();
        if (Object.prototype.hasOwnProperty.call(WEEGIE, k)) return keepCase(w, WEEGIE[k], off, whole);
        if (/[a-z]{3,}ing$/.test(k) && k !== 'string' && k !== 'spring') return w.slice(0, -1);
        return w;
      });
      return s;
    });

    def('roond', (a, l) => { need(a, 1, 'roond', l); const p = Math.pow(10, a.length > 1 ? num(a[1], 'roond', l) : 0); return Math.round(num(a[0], 'roond', l) * p) / p; });
    def('flair', (a, l) => { need(a, 1, 'flair', l); return Math.floor(num(a[0], 'flair', l)); });
    def('ceilin', (a, l) => { need(a, 1, 'ceilin', l); return Math.ceil(num(a[0], 'ceilin', l)); });
    def('roughly', (a, l) => { need(a, 2, 'roughly', l); return Math.abs(num(a[0], 'roughly', l) - num(a[1], 'roughly', l)) <= (a.length > 2 ? num(a[2], 'roughly', l) : BAWHAIR); });
    const money = (a, l) => { need(a, 1, 'smackeroonies', l); const n = num(a[0], 'smackeroonies', l); return (n < 0 ? '-' : '') + '£' + Math.abs(n).toFixed(2); };
    def('smackeroonies', money);
    def('dosh', (a, l) => {
      if (!I.warned.has('dosh')) { I.warned.add('dosh'); I.host.out("('dosh'? Naebody's said dosh since 2023. It's smackeroonies() noo.)", 'warn'); }
      return money(a, l);
    });
    G.declare('a_fiver', 5, true); G.declare('a_tenner', 10, true);

    def('chib', (a, l) => {
      need(a, 2, 'chib', l); const v = a[0];
      if (typeof v === 'string' && /polis/i.test(v)) throw I.err("Ye want tae chib the polis? Ah'm no gettin the jail fur you", l);
      if (typeof v !== 'string' && !Array.isArray(v)) throw I.err("Ye cannae chib " + show(v, true) + ". Pit that doon afore somebody gets hurt", l);
      const items = typeof v === 'string' ? Array.from(v) : v, n = items.length;
      let from = num(a[1], 'chib', l), to = a.length > 2 ? num(a[2], 'chib', l) : n - 1;
      if (from < 0) from += n; if (to < 0) to += n;
      const cut = items.slice(Math.max(0, from), Math.min(n - 1, to) + 1);
      return typeof v === 'string' ? cut.join('') : cut;
    });

    // Hat tips. Billy Connolly served his time as a welder oan the Clyde; Kevin Bridges telt the world whit
    // an empty is; an Limmy's Show settled the steel an feathers question. Nane ae them are involved in this.
    def('weld', (a, l) => {
      need(a, 2, 'weld', l);
      if (a.every(x => Array.isArray(x))) return [].concat(...a);
      if (a.some(x => Array.isArray(x) || isPoke(x) || isJoab(x))) throw I.err("Ye cannae weld " + show(a.find(x => typeof x !== 'string'), true) + " tae that. Lists tae lists, patter tae patter", l);
      return a.map(x => show(x)).join('');
    });
    def('empty', (a, l) => {
      need(a, 1, 'empty', l); const v = a[0];
      if (v === null || v === undefined) return true;
      if (typeof v === 'string') return v.length === 0;
      if (Array.isArray(v)) return v.length === 0;
      if (isPoke(v)) return Object.keys(v).length === 0;
      throw I.err("Ye cannae hae an empty in " + show(v, true), l);
    });
    def('whits_heavier', (a, l) => {
      need(a, 2, 'whits_heavier', l);
      const steel = a.find(x => typeof x === 'string' && /steel/i.test(x));
      if (steel !== undefined) return steel;
      if (typeof a[0] === 'number' && typeof a[1] === 'number') return a[0] >= a[1] ? a[0] : a[1];
      throw I.err("Ah cannae tell whit's heavier wae-oot a set ae scales. Unless wan ae them's steel", l);
    });

    def('buckie', (a, l) => {
      if (I.strict) throw I.err("Nae bevvyin in Strict. Jimmy Reid said it first", l);
      if (I.bottles >= 4) throw I.err("That's five bottles ae Buckie. Yer barred. Away hame tae yer bed", l, { fatal: true });
      return ++I.bottles;
    });
    def('hoo_steamin', () => STEAMIN[Math.min(I.bottles, STEAMIN.length - 1)]);
    def('mad_wae_it', () => I.bottles >= 3);
    def('sober_up', () => { I.bottles = 0; return 'A roll n sausage an a pint ae cooncil juice. Good as new.'; });
    def('slag', a => (a.length ? show(a[0]) + ', ' : '') + (a.length ? I.pick(INSULTS) : I.pick(INSULTS).replace(/^y/, 'Y')));
    def('compliment', a => 'No bad' + (a.length ? ', ' + show(a[0]) : '') + '. No bad.');
    def('whens_the_bus', () => I.pick(BUSES));
    def('lucky_dip', (a, l) => {
      need(a, 1, 'lucky_dip', l);
      if (Array.isArray(a[0])) { if (!a[0].length) throw I.err("Ye cannae hae a lucky dip in an empty poke", l); return I.pick(a[0]); }
      need(a, 2, 'lucky_dip', l);
      const lo = Math.ceil(num(a[0], 'lucky_dip', l)), hi = Math.floor(num(a[1], 'lucky_dip', l));
      if (hi < lo) throw I.err("A lucky dip fae " + lo + " tae " + hi + "? That's backwards", l);
      return lo + I.rnd(hi - lo + 1);
    });
    G.declare('hunner', 100, true); G.declare('thoosan', 1000, true);
    G.declare('a_bawhair', BAWHAIR, true); G.declare('heaps', Infinity, true);

    def('swear_doon', (a, l) => {
      need(a, 1, 'swear_doon', l);
      if (!truthy(a[0])) throw I.err(a.length > 1 ? "Ye swore doon: " + show(a[1]) + ". It wisnae true" : "Ye swore doon that wis true an it wisnae. Liar", l);
      return true;
    });

    def('the_weather', a => {
      if (I.bottles >= 3) return 'Cannae feel it';
      if (a.length && typeof a[0] === 'string') {
        const p = a[0].trim().toLowerCase();
        if (p === 'edinburgh') return "Nae idea, an ah'm no gaun through tae check";
        if (!['glesga', 'glasgow', 'here'].includes(p)) return 'Better than here, probably';
      }
      return I.host.random() < 0.06 ? 'TAPS AFF! The sun is oot' : I.pick(WEATHER);
    });
    def('whit_time_is_it', () => {
      if (I.bottles >= 3) return 'nae idea. Is it still Tuesday?';
      const d = I.host.now(); let h = d.getHours(); const m = d.getMinutes();
      const nm = x => HOURS[((x % 12) + 12) % 12];
      if (m < 4) return 'bang oan ' + nm(h);
      if (m < 24) return 'the back ae ' + nm(h);
      if (m < 37) return 'hauf ' + nm(h);
      if (m < 52) return 'comin up fur ' + nm(h + 1);
      return 'near enough ' + nm(h + 1);
    });
    def('ask_yer_maw', () => 'Ask yer da.');
    def('ask_yer_da', () => 'Ask yer maw.');
    def('ask_yer_granny', () => I.pick(GRANNY));

    const MENU = { 'fish supper': 9.5, 'sausage supper': 7.2, 'pizza crunch': 6.8, 'haggis supper': 7.5,
      'king rib supper': 7.8, 'chips n cheese': 4.5, 'roll n chips': 3.2, 'glesga salad': 3.2, 'munchy box': 11,
      'pickled onion': 0.6, 'can ae ginger': 1.3 };
    const chippy = {
      menu: Object.freeze(Object.assign({}, MENU)),
      order: { __joab: true, name: 'chippy.order', native: (a, l) => {
        need(a, 1, 'chippy.order', l);
        if (Array.isArray(a[0])) return a[0].reduce((sum, x) => sum + chippy.order.native([x].concat(a.slice(1)), l), 0);
        const item = show(a[0]).trim().toLowerCase();
        if (a.length > 1 && /sa[u]?ce/.test(show(a[1]).toLowerCase())) throw I.err("Salt n SAUCE? This isnae Edinburgh. It's salt n vinegar or it's nothin", l);
        if (/tikka masala/.test(item)) throw I.err("Wrang shop. We did invent it, mind", l);
        if (item === 'salad') throw I.err("The only salad in here is a Glesga salad. That's chips", l);
        if (/buck(ie|fast)|tonic wine/.test(item)) throw I.err("We don't dae Buckie. This is a chippy, no an offy", l);
        if (!(item in MENU)) throw I.err("We don't dae '" + show(a[0]) + "'. This is a chippy", l);
        return MENU[item];
      } },
      deep_fry: { __joab: true, name: 'chippy.deep_fry', native: (a, l) => {
        need(a, 1, 'chippy.deep_fry', l);
        const fry = v => {
          if (Array.isArray(v)) return v.map(fry);
          const s = show(v);
          if (/^(deep-fried|battered) /.test(s)) throw I.err("That's been fried awready. Even we've goat limits", l);
          return (typeof v === 'number' ? 'battered ' : 'deep-fried ') + s;
        };
        return fry(a[0]);
      } }
    };
    G.declare('chippy', Object.freeze(chippy), true);
  }
}

const api = {
  version: '2.2 "People Make Bugs"',
  run(src, host) { return new Interp(host).run(src); },
  lex, Parser, Interp, show, HawError, POSH, TYPES
};
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.HawScript = api;
})(typeof window !== 'undefined' ? window : globalThis);
