# HawScript

**A programming language fur Glaswegians.**

Version 1.0 wis a joke a chatbot wrote in 2023 ([the original spec is preserved here](docs/HawScript-1.0.md)). Version 2.0, codename **"Taps Aff"**, is still a joke, but noo it actually runs: a real interpreter wae a lexer, a parser, closures, recursion, error handlin an a built-in chippy.

```hawscript
by the way, anythin efter "by the way" is a comment. Same as real life.

haud name = "Senga"
ayeways toon = "Glesga"        by the way, 'ayeways' pits a cone oan it

joab hello(pal) {
    gie back "Awright {pal}, welcome tae {toon}"
}

fur each (n in 1 tae 3) {
    see if (n is 3) {
        shout(hello(name))
    } or else {
        say("{n}...")
    }
}

gie it a go {
    chippy.order("fish supper", "salt n sauce")
} but if it's gubbed (whit_happened) {
    say(whit_happened)
}
```

```
1...
2...
AWRIGHT SENGA, WELCOME TAE GLESGA!
Salt n SAUCE? This isnae Edinburgh. It's salt n vinegar or it's nothin
```

## Gie it a go

**In yer browser:** open `index.html`, or host this repo oan GitHub Pages (Settings → Pages → Deploy from a branch → `main`, `/ (root)`). The playground is three static files, nae build step.

**Oan the command line** (needs Node 16 or newer, nae dependencies):

```sh
node bin/haw.js examples/chippy.haw    # run a file
node bin/haw.js                        # REPL
npm test                               # check nothin's gubbed
```

**In yer ain JavaScript:**

```js
const Haw = require('./hawscript.js');
await Haw.run('say("Haw, World!")', { out: (text, kind) => console.log(text) });
```

## The patter

| In posh languages | In HawScript |
| --- | --- |
| `let x = 5` | `haud x = 5` |
| `const x = 5` | `ayeways x = 5` (pits a cone oan it) |
| `true` / `false` | `aye` / `naw` |
| `null` | `hee_haw` |
| coin flip | `mibbe` |
| `// comment` | `by the way ...` |
| comment oot a line | `gonnae no say("hi")` |
| `&&` `\|\|` `!` | `an` `or` `no` |
| `==` `!=` | `is` `isnae` |
| `>` `<` | `mair than` `less than` |
| range | `1 tae 10` |
| `` `hi ${name}` `` | `"hi {name}"` |
| `function f(x) { }` | `joab f(x) { }` |
| `return x` | `gie back x` |
| `if` / `else if` / `else` | `see if` / `or if` / `or else` |
| `while (x) { }` | `keep gaun while (x) { }` |
| `while (true) { }` | `keep gaun { }` |
| `for (x of xs) { }` | `fur each (x in xs) { }` |
| `break` / `continue` | `chuck it` / `never mind` |
| `try` / `catch (e)` / `finally` | `gie it a go` / `but if it's gubbed (e)` / `either wey` |
| `throw "oops"` | `greet "oops"` |
| exit | `cheerio` or `that's me` |

Types: numbers, patter (strings), `aye`/`naw`, `hee_haw`, lists `[1, 2, 3]`, pokes `{ name: "Shug" }` an joabs.

## Built-in joabs

**Talkin:** `say` · `shout` · `mutter` · `ask` · `geez_a_look` · `in_weegie`

**Lists an patter:** `hoo_mony` · `add_tae` · `tak_aff` · `has_goat` · `sort_oot` · `backwards` · `stick_thegither` · `split_up` · `dae_tae_each` (map) · `pick_oot` (filter) · `boil_doon` (reduce) · `big_yin` · `wee_yin` · `keys_ae` · `loud` · `quiet`

**Numbers:** `roond` · `flair` · `ceilin` · `dosh` · `lucky_dip` · `square_go` · `roughly` · `number_fae` · `patter_fae` · an the constants `hunner`, `thoosan`, `heaps` an `a_bawhair`

**Life skills:** `the_weather` · `whit_time_is_it` · `ask_yer_maw` · `ask_yer_da` · `ask_yer_granny` · `swear_doon` · `haud_oan` · `whit_is` · `chippy.order` · `chippy.menu` · `chippy.deep_fry`

## Whit's new since 1.0

- **It runs.** 1.0 wis a document.
- **Removed `ken` an `innit`.** Naebody in Glesga says "ken". That wis Edinburgh talkin, an the 2023 chatbot has been spoken tae. Baith are noo runtime errors.
- **1.0 code still runs.** But say `function` or `true` an the interpreter will tell ye yer bein awfy posh.
- **Constants are done wae a traffic cone.** Wance it's oan, the cooncil cannae shift it an neither can you.
- **Floatin point is fixed.** `0.1 + 0.2 is 0.3`. Any two numbers within a bawhair ae each ither are equal.
- **`gonnae no`** in front ae any line stoaps it runnin. Plain `gonnae` is jist good manners. `please` is deprecated: it makes folk suspicious.
- **The Auld Firm guard.** Comparin "Celtic" wae "Rangers" is an error. The language has tae live here.
- **`greet` means cry.** It throws an error. If ye want a joab that says hello, cry it somethin else.
- **Infinite loops get caught**, an compared unfavourably tae the Subway.
- **Every error message** is in the mither tongue, an comes wae a free insult.

## Whit's in the box

```
index.html       the playground
hawscript.js     the hale interpreter, wan file, nae dependencies
examples.js      the playground's example programs
examples/*.haw   the same examples as files
bin/haw.js       command line runner an REPL
test/test.js     the tests
docs/            the original 1.0 spec fae 2023
```

## The roadmap

None ae this exists. Yet.

- **messages**, the package manager. `messages get chippy`. "Ah'm away fur the messages."
- **maw**, the linter. Nae config file. "Yer code's a midden. Yer no gaun oot till it's tidied."
- **HawPilot**, the AI pair programmer. Reads aw yer code, says "aye, that'll dae", chynges nothin.
- **Language Server Patter.** Autocomplete that finishes yer sentences, like yer auntie.

---

An Optima Engineering project. Made wae affection.
