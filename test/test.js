/* Run wae: npm test */
'use strict';
const assert = require('assert');
const Haw = require('../hawscript.js');
const EXAMPLES = require('../examples.js');
const SHOP = require('../messages.js');
const Tools = require('../tooling.js');

function rng(seed) { let s = seed; return () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; }; }
async function run(src, extra) {
  const lines = [];
  const ok = await Haw.run(src, Object.assign({ out: (t, k) => lines.push(k === 'say' ? t : '[' + k + '] ' + t), random: rng(42), sleep: async () => {}, quiet: true, loadPackage: async n => (SHOP[n] ? SHOP[n].code : null) }, extra || {}));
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
  ['smackeroonies', 'say(smackeroonies(9.5), a_tenner - a_fiver)', '£9.50 5'],
  ['dosh still works but ye get telt', 'say(dosh(1))\nsay(dosh(2))', /^\[warn\].*smackeroonies\(\) noo.*\n£1.00\n£2.00$/],
  ['chib a list', 'say(chib([1, 2, 3, 4, 5], 1, 3), chib([1, 2, 3], -1), chib([1, 2, 3], 1))', '[2, 3, 4] [3] [2, 3]'],
  ['chib some patter', 'say(chib("Sauchiehall Street", 0, 10))', 'Sauchiehall'],
  ['ye cannae chib a number', 'chib(42, 0, 1)', /Pit that doon/],
  ['ye cannae chib the polis', 'chib("the polis", 0, 2)', /gettin the jail/],
  ['wan Buckie', 'buckie()\nsay("Awright pal.")', 'Awright pal, by the way.'],
  ['two Buckie', 'dae it 2 times { buckie() }\nsay("Awright pal")', 'AWRIGHT PAL, BY THE WAY.'],
  ['three Buckie', 'dae it 3 times { buckie() }\nsay("This is fine.", mad_wae_it(), hoo_steamin())', 'Thish ish fine. aye mad wae it, by the wayyy. *hic*'],
  ['sober_up', 'dae it 4 times { buckie() }\nsober_up()\nsay("Fine.", mad_wae_it())', 'Fine. naw'],
  ['five Buckie an yer barred, nae catchin it', 'gie it a go { dae it 5 times { buckie() } } but if it\'s gubbed (e) { say("caught") }', /Yer barred/],
  ['the chippy is no an offy', 'chippy.order("Buckie")', /no an offy/],
  ['dae it N times', 'haud n = 0\ndae it 4 times { n += 1 }\nsay(n)', '4'],
  ['fae: types', 'haud n fae number = 5\nn = n + 1\nsay(n)', '6'],
  ['fae: wrang type', 'haud n fae number = 5\nn = "six"', /is fae number/],
  ['fae: parameters', 'joab f(a fae patter) { gie back a }\nf(1)', /tae be fae patter/],
  ['fae: naewhere', 'haud n fae wales = 5', /Fae whaur/],
  ['Strict: has tae say where it is fae', 'nae messin\nhaud n = 5', /has tae say where it's fae/],
  ['Strict: nae posh words', 'nae messin\nhaud n fae aye_or_naw = true', /nae posh words/],
  ['Strict: nae mibbes', 'nae messin\nhaud n fae aye_or_naw = mibbe', /Nae mibbes/],
  ['Strict: ye huv tae say haud', 'nae messin\nn = 5', /never said 'haud'/],
  ['whaur_fae', 'joab f() {\n haud wean fae number = 1\n gie back whaur_fae("wean")\n}\nsay(f())\nsay(whaur_fae("say"))', "'wean' is fae number. Born up the Rottenrow, line 2. Faither: f.\n'say' wis here afore ye were born."],
  ['wan o they wans', 'say(wan o they wans, two o they wans, three o they wans, 7 o they wans, wan o they wans + two o they wans)', '1 2 3 7 3'],
  ['two o they pies', 'say(two o they "pie", three o they [1], hoo_mony(hunner o they aye))', '["pie", "pie"] [[1], [1], [1]] 100'],
  ['dae it two o they wans times', 'dae it two o they wans times { say("x") }', 'x\nx'],
  ["gie's", 'say(gie\'s two o they "roll")\nsay(chippy.order(gie\'s two o they "fish supper"))', '["roll", "roll"]\n19'],
  ['eleven o they wans', 'say(eleven o they wans)', /could ye repeat that/],
  ['wan is still a name', 'haud wan = 5\nsay(wan)', '5'],
  ['aye right', 'say(aye right, aye, no aye right)', 'naw aye aye'],
  ["Glesga's miles better", 'say("Glesga" mair than "Edinburgh", "Edinburgh" mair than "Glasgow", square_go("Embra", "Glesga"))', 'aye naw Glesga'],
  ['gie it laldy', 'gie it laldy { say("here we go") }\nsay("calm")', '[shout] HERE WE GO!\ncalm'],
  ['the morra never comes', 'dae it the morra { say("tidy") }\nsay(1)', "1\n[mutter] (ye've 1 thing still tae dae the morra. the morra never comes.)"],
  ['bolt, ya rocket', 'say(1)\nbolt, ya rocket\nsay(2)', '1'],
  ['haud the bus', 'haud the bus\nsay(1)', '[mutter] (haudin the bus...)\n1'],
  ['wheesht', 'wheesht()\nsay(1)\nspeak_up()\nsay(2)', '2'],
  ['heid an bahookie', 'say(heid([1, 2, 3]), bahookie([1, 2, 3]), heid("Govan"))', '1 3 G'],
  ['shoogle keeps everythin', 'say(sort_oot(shoogle([3, 1, 2])))', '[1, 2, 3]'],
  ['chappy runs awa', 'chappy(joab() { greet "x" })\nsay("still here")', 'still here'],
  ['eleven', 'number_fae("eleven")', /could ye repeat that/],
  ['the Tower is shut', 'say(is_the_tower_open(), whits_it_called(), kelvin(0))', 'naw Cumbernauld 273.15'],
  ['hoo dae ye say Milngavie', 'say(hoo_dae_ye_say("Milngavie"), hoo_dae_ye_say("Sauchiehall Street"))', 'Mull-guy Socky-hall'],
  ['a fresh Rolex', 'say(set_ye_back("a fresh Rolex"), set_ye_back("fish supper"), set_ye_back("a yacht"))', "An hour. £9.50 Mair than it's worth."],
  ['good morning glasgow', 'good morning glasgow\nGood Morning Glasgow\ngood_morning_glasgow()', 'Mornin!\nMornin!\nMornin!'],
  ['nae hoistin', 'say(f())\njoab f() { gie back 1 }', /Finnieston Cran husnae lifted/],
  ['the cran', 'say(finnieston_cran("x"))', 'The Finnieston Cran looked at "x" an left it where it wis.'],
  ['it is cran, no crane', 'finnieston_crane()', /it's 'cran'/],
  ['away tae Yoker', 'say(away_tae_yoker(5))', "[mutter] (5 is away tae yoker. ye only know it fae the front ae the bus. naebody's come back tae say whit it's like.)\nhee-haw"],
  ['jacqueline mccafferty: turned its life roon', 'haud x = "a"\nx = 1\nsay(jacqueline_mccafferty("x"))', /used tae be patter. It's a number noo.*turned its life roon/],
  ['jacqueline mccafferty: stoap starin', 'haud x = 1\nx = 2\nsay(jacqueline_mccafferty("x"))', "'x' has ayeways been a number. Is that a problem? Naw? Then stoap starin."],
  ['messages: Yoker is no oan the Subway', 'nip oot fur "subway"\nsubway.next_stoap("Yoker")', /front ae a bus/],
  ['frank, get the door', 'frank_get_the_door()\nsay(2)', '[shout] FRANK, GET THE DOOR!'],
  ['fatal errors: there has been a murder', 'keep gaun { }', /There's been a murder/],
  ['yer granny', 'ask_yer_granny = 1', /shovin yer granny/],
  ['a string is a vest', 'haud x fae string = "a"', /string in Govan is a vest/],
  ['nae bevvyin in Strict', 'nae messin\nbuckie()', /Nae bevvyin/],
  ['mince', 'say(heaps - heaps)', 'mince'],
  ['the chippy: glesga salad', 'say(chippy.order("glesga salad"))', '3.2'],
  ['the chippy: tikka masala', 'chippy.order("chicken tikka masala")', /We did invent it/],
  ['messages: glesga', 'nip oot fur "glesga"\nsay(glesga.also_cried("chips"), hoo_mony(glesga.facts))', 'a Glesga salad 11'],
  ['messages: last train oan a Sunday', 'nip oot fur "subway"\nsay(subway.last_train("Sunday"))', /Aboot six/],
  ['messages: brioche', 'nip oot fur "piece"\npiece.roll("brioche")', /Finnieston/],
  ['whaur_is', 'say(whaur_is(["a", "b"], "b"), whaur_is("Glesga", "z"))', '1 -1'],
  ['messages: subway', 'nip oot fur "subway"\nsay(subway.next_stoap("Kelvinhall"), subway.hoo_mony_stoaps("Govan", "Partick"), hoo_mony(subway.stoaps))', 'Hillhead 1 15'],
  ['messages: no oan the Subway', 'nip oot fur "subway"\nsubway.next_stoap("Edinburgh Waverley")', /thinkin ae a bus/],
  ['messages: piece', 'nip oot fur "piece"\nsay(piece.make("jam"))', 'A jeely piece. Yer granny wid be proud.'],
  ['messages: the shop has not goat it', 'nip oot fur "waitrose"', /shop's no goat 'waitrose'/],
  ['messages: packages huv a cone oan them', 'nip oot fur "piece"\npiece = 1', /goat a cone oan it/],
  ['weld (fur Billy Connolly)', 'say(weld([1, 2], [3]), weld("Clyde", "built"))', '[1, 2, 3] Clydebuilt'],
  ['empty (fur Kevin Bridges)', 'say(empty([]), empty("x"), empty(hee_haw))', 'aye naw aye'],
  ['whits_heavier (fur Limmy)', 'say(whits_heavier("a kilogram ae steel", "a kilogram ae feathers"), whits_heavier("feathers", "steel"), whits_heavier(2, 9))', 'a kilogram ae steel steel 9'],
  ['whits_heavier needs scales', 'whits_heavier("a piano", "a coo")', /set ae scales/],
  ['compliment', 'say(compliment("Senga"))', 'No bad, Senga. No bad.'],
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
    const fine = ex.id === 'errors' ? /Coont them/.test(text) : ex.id === 'buckie' ? /Yer barred/.test(text) : ok;
    if (ex.id === 'glesga' && !/FRANK, GET THE DOOR/.test(text)) { failed++; console.log('  NAW  Pure Glesga never goat tae Frank\n' + text); }   // thae two are meant tae end in tears
    if (fine) console.log('  aye  example: ' + ex.name); else { failed++; console.log('  NAW  example: ' + ex.name + '\n' + text); }
  }
  const check = (name, fine, got) => { if (fine) console.log('  aye  ' + name); else { failed++; console.log('  NAW  ' + name + '\n' + JSON.stringify(got)); } };
  let r = Tools.maw('say("Haw")');
  check('maw: tidy code', r.ok && r.verdict === 'No bad. Ye can go oot.', r);
  r = Tools.maw('haud myVar = 5\nfunction f() { }\ngonnae no say(1)\ndae it 6 times { buckie() }');
  check('maw: a midden', !r.ok && /midden/.test(r.verdict) && r.notes.some(n => /camelCase/.test(n.msg)) && r.notes.some(n => /never played wae it/.test(n.msg)) && r.notes.some(n => /Lady Muck/.test(n.msg)) && r.notes.some(n => /6 Buckie/.test(n.msg)), r);
  r = Tools.maw('haud = 5');
  check('maw: cannae even read it', r.syntax && r.notes[0].line === 1, r);
  const midden = 'haud x=5\nsee if (x is 5){\n  say("a=b, c",x+1,2)\n}\n';
  r = Tools.formatting(midden);
  check('maw: spots poor formattin', r.midden && r.notes.length === 5 && r.notes[0].line === 1 && /squashed in/.test(r.notes[0].msg), r);
  check('maw: leaves yer patter alane', !Tools.formatting('say("a=b,c+d;")\n').notes.length, Tools.formatting('say("a=b,c+d;")\n'));
  check('maw: tidies up', Tools.tidy(midden) === 'haud x = 5\nsee if (x is 5) {\n    say("a=b, c", x + 1, 2)\n}\n', Tools.tidy(midden));
  check('maw: tidied code still runs the same', (await run(Tools.tidy(midden))).text === 'a=b, c 6 2', await run(Tools.tidy(midden)));
  r = Tools.inspect(midden);
  check('maw: will not run a midden', r.block && /^DISGUSTANG! Ah'm no runnin that/.test(r.lines[r.lines.length - 1].text), r);
  r = Tools.inspect("by the way, ah'll tidy it later\n" + midden);
  check('maw: ye said that last time', !r.block && /last time/.test(r.lines[r.lines.length - 1].text), r);
  r = Tools.inspect('haud x=5\nsay(x)\n');
  check('maw: lets wan thing go', !r.block && /this wance/.test(r.lines[r.lines.length - 1].text), r);
  for (const ex of EXAMPLES) check('maw: example is tidy: ' + ex.name, !Tools.formatting(ex.code).notes.length && Tools.tidy(ex.code) === ex.code, Tools.formatting(ex.code).notes);
  for (const k of Object.keys(SHOP)) check('maw: package is tidy: ' + k, !Tools.formatting(SHOP[k].code).notes.length && Tools.tidy(SHOP[k].code) === SHOP[k].code, Tools.formatting(SHOP[k].code).notes);
  r = Tools.clyde('say(1)\njoab f() { }');
  check('Clyde: aye, that will dae', r[r.length - 1] === "Aye, that'll dae." && r.includes('Suggested chynges: nane.'), r);
  r = Tools.complete('  gie');
  check('patter: finishes yer sentences', r.some(c => c.insert === 'gie it a go {') && r.every(c => c.replace === 3), r);
  r = Tools.complete('chippy.d');
  check('patter: knows the chippy', r.length === 1 && r[0].insert === 'deep_fry(', r);
  r = Tools.complete('say("Awright');
  check('patter: yer auntie', r.some(c => c.insert === ', so it is'), r);
  check('patter: hover', /Cuts a bit oot/.test(Tools.hover('chib')), Tools.hover('chib'));
  for (const name of Object.keys(Tools.DOCS)) {
    const res = await run('say(whit_is(' + name + '))');
    if (res.text !== 'joab') check('docs: ' + name + ' is a real joab', false, res.text);
  }
  console.log(failed ? '\n' + failed + ' gubbed. Have a can ae ginger an try again.' : '\nAw good. Nae bother.');
  process.exitCode = failed ? 1 : 0;
})();
