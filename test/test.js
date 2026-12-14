/* Run wae: npm test */
'use strict';
const assert = require('assert');
const Haw = require('../hawscript.js');
const EXAMPLES = require('../examples.js');

function rng(seed) { let s = seed; return () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; }; }
async function run(src, extra) {
  const lines = [];
  const ok = await Haw.run(src, Object.assign({ out: (t, k) => lines.push(k === 'say' ? t : '[' + k + '] ' + t), random: rng(42), sleep: async () => {}, quiet: true }, extra || {}));
  return { ok, text: lines.join('\n') };
}

const CASES = [
  ['says things', 'say("Haw, World!")', 'Haw, World!'],
  ['sums', 'say(2 + 2, 7 % 3, 10 / 4)', '4 1 2.5'],
  ['floatin point is fixed', 'say(0.1 + 0.2, 0.1 + 0.2 is 0.3)', '0.3 aye'],
  ['aye an naw', 'say(aye an naw, naw or aye, no aye)', 'naw aye naw'],
  ['patter wae variables in it', 'haud n = 3\nsay("{n} an {n * 2}")', '3 an 6'],
  ['see if / or if / or else', 'haud n = 2\nsee if (n is 1) { say("a") } or if (n is 2) { say("b") } or else { say("c") }', 'b'],
  ['mair than, less than', 'say(5 mair than 3, 5 is less than 3, 5 isnae 5)', 'aye naw naw'],
  ['tae', 'say(1 tae 5, 3 tae 1)', '[1, 2, 3, 4, 5] [3, 2, 1]'],
  ['keep gaun while', 'haud i = 0\nkeep gaun while (i < 3) { i += 1 }\nsay(i)', '3'],
  ['chuck it an never mind', 'fur each (i in 1 tae 6) {\n see if (i is 2) { never mind }\n see if (i is 5) { chuck it }\n say(i)\n}', '1\n3\n4'],
  ['joabs an closures', 'joab tally() {\n haud n = 0\n gie back joab() { n += 1\n gie back n }\n}\nhaud t = tally()\nt()\nsay(t())', '2'],
  ['recursion', 'joab f(n) { see if (n < 2) { gie back n }\n gie back f(n - 1) + f(n - 2) }\nsay(f(15))', '610'],
  ['pokes an lists', 'haud p = { a: 1 }\np.b = [1, 2]\np.b[-1] = 9\nsay(p, hoo_mony(p))', '{a: 1, b: [1, 9]} 2'],
  ['dae_tae_each, pick_oot, boil_doon', 'haud l = 1 tae 5\nsay(dae_tae_each(l, joab(x) { gie back x * x }))\nsay(pick_oot(l, joab(x) { gie back x % 2 is 0 }))\nsay(boil_doon(l, joab(a, x) { gie back a + x }, 0))', '[1, 4, 9, 16, 25]\n[2, 4]\n15'],
  ['gie it a go', 'gie it a go { greet "oops" } but if it\'s gubbed (e) { say("goat: " + e) } either wey { say("done") }', 'goat: oops\ndone'],
  ['the cone', 'ayeways x = 1\nx = 2', /goat a cone oan it/],
  ['gonnae no', 'gonnae say(1)\ngonnae no say(2)', '1'],
  ['by the way', 'say(1) by the way this is a comment\nsay("by the way")', '1\nby the way'],
  ['ken is an Edinburgh word', 'ken x = 5', /fae Edinburgh/],
  ['innit is a London word', 'say("x"), innit', /Wrang city/],
  ['the Auld Firm guard', 'say("Celtic" is "Rangers")', /Partick Thistle/],
  ['dividin by hee-haw', 'say(1 / 0)', /Lord Kelvin/],
  ['strangers', 'say(big_tam)', /Never heard ae him/],
  ['salt n sauce', 'chippy.order("fish supper", "salt n sauce")', /isnae Edinburgh/],
  ['deep fry', 'say(chippy.deep_fry("mars bar"))', 'deep-fried mars bar'],
  ['dosh', 'say(dosh(9.5))', '£9.50'],
  ['1.0 code still runs, posh', 'f = function() { return true }\nif (f()) { say("aye") } else { say("naw") }', /Awfy posh[\s\S]*\naye$/],
  ['1.0 equals', 'say(5 = 5, 5 != 4)', 'aye aye'],
  ['infinite loops get caught', 'keep gaun { }', /Subway/],
  ['runaway recursion gets caught', 'joab f() { gie back f() }\nf()', /cryin itsel/],
  ['cheerio', 'say(1)\ncheerio\nsay(2)', '1'],
  ['in_weegie', 'say(in_weegie("I do not know what you are talking about"))', "Ah don't know whit yer talkin aboot"],
  ['whit_time_is_it', 'say(whit_time_is_it())', 'hauf six', { now: () => new Date(2026, 0, 1, 18, 30) }],
];

(async () => {
  let failed = 0;
  for (const [name, src, want, extra] of CASES) {
    const { text } = await run(src, extra);
    try {
      if (want instanceof RegExp) assert.ok(want.test(text), 'goat:\n' + text);
      else assert.strictEqual(text, want);
      console.log('  aye  ' + name);
    } catch (e) { failed++; console.log('  NAW  ' + name + '\n' + e.message); }
  }
  for (const ex of EXAMPLES) {
    const answers = ['banana', '10', '5', '15', '3', '18', '1', '2', '4', '6', '7', '8', '9', '11', '12', '13', '14', '16', '17', '19', '20'];
    const { ok, text } = await run(ex.code, { ask: async () => answers.shift() || '1' });
    const fine = ex.id === 'errors' ? /Coont them/.test(text) : ok;   // the errors example is meant tae end in tears
    if (fine) console.log('  aye  example: ' + ex.name); else { failed++; console.log('  NAW  example: ' + ex.name + '\n' + text); }
  }
  console.log(failed ? '\n' + failed + ' gubbed. Have a can ae ginger an try again.' : '\nAw good. Nae bother.');
  process.exitCode = failed ? 1 : 0;
})();
