# HawScript

**A programming language fur Glaswegians.**

Version 1.0 wis a joke a chatbot wrote in 2023 ([the original spec is preserved here](docs/HawScript-1.0.md)). Version 2 is still a joke, but noo it actually runs: a real interpreter wae a lexer, a parser, closures, recursion, error handlin, a built-in chippy an Buckie, plus a package manager, a linter cried yer maw, an "AI" cried Clyde, a language server an a Strict mode. The current release is 2.1, codename **"Wreck the Hoose"**.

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

**In yer browser:** open `index.html`, or host this repo oan GitHub Pages (Settings → Pages → Deploy from a branch → `main`, `/ (root)`). The playground is five static files, nae build step.

**Oan the command line** (needs Node 16 or newer, nae dependencies):

```sh
node bin/haw.js examples/chippy.haw    # run a file
node bin/haw.js                        # REPL
node bin/haw.js maw examples/legacy.haw    # get yer maw tae look at it
node bin/haw.js clyde examples/chippy.haw  # ask Clyde
node bin/haw.js messages list          # see whit packages are in the shop
node bin/haw.js lsp                    # start the Language Server Patter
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
| `let x: number = 5` | `haud x fae number = 5` |
| `import "subway"` | `nip oot fur "subway"` |
| `"use strict"` | `nae messin` |
| `function f(x) { }` | `joab f(x) { }` |
| `return x` | `gie back x` |
| `if` / `else if` / `else` | `see if` / `or if` / `or else` |
| `while (x) { }` | `keep gaun while (x) { }` |
| `while (true) { }` | `keep gaun { }` |
| `for (x of xs) { }` | `fur each (x in xs) { }` |
| repeat 3 times | `dae it 3 times { }` |
| `break` / `continue` | `chuck it` / `never mind` |
| `try` / `catch (e)` / `finally` | `gie it a go` / `but if it's gubbed (e)` / `either wey` |
| `throw "oops"` | `greet "oops"` |
| exit | `cheerio` or `that's me` |

Types: numbers, patter (strings), `aye`/`naw`, `hee_haw`, lists `[1, 2, 3]`, pokes `{ name: "Shug" }` an joabs.

## Built-in joabs

**Talkin:** `say` · `shout` · `mutter` · `ask` · `geez_a_look` · `in_weegie` · `slag` · `compliment`

**Lists an patter:** `hoo_mony` · `add_tae` · `tak_aff` · `has_goat` · `whaur_is` · `chib` · `weld` · `empty` · `sort_oot` · `backwards` · `stick_thegither` · `split_up` · `dae_tae_each` (map) · `pick_oot` (filter) · `boil_doon` (reduce) · `big_yin` · `wee_yin` · `keys_ae` · `loud` · `quiet`

**Numbers:** `roond` · `flair` · `ceilin` · `smackeroonies` · `lucky_dip` · `square_go` · `whits_heavier` · `roughly` · `number_fae` · `patter_fae` · an the constants `hunner`, `thoosan`, `heaps`, `a_bawhair`, `a_fiver` an `a_tenner`

**Life skills:** `the_weather` · `whit_time_is_it` · `whens_the_bus` · `ask_yer_maw` · `ask_yer_da` · `ask_yer_granny` · `swear_doon` · `haud_oan` · `whit_is` · `whaur_fae` · `chippy.order` · `chippy.menu` · `chippy.deep_fry`

**The swally:** `buckie` · `hoo_steamin` · `mad_wae_it` · `sober_up`

## The ecosystem

In 2.0 this wis a list ae things that didnae exist. Noo they aw dae.

### messages, the package manager

```hawscript
nip oot fur "subway"
say(subway.next_stoap("Govan"))       by the way, Partick
```

There's four packages in the shop, aw written in HawScript: `subway`, `piece`, `banter` an `fitba`. The playground has them in awready. Oan the command line ye've tae go an get them, same as any ither package manager:

```sh
haw messages list
haw messages get subway piece     # pits them in ./messages/
haw messages bin piece
```

### maw, the linter

Nae config file an nae appeal. Hit **Ask yer maw** in the playground, or:

```
$ haw maw examples/legacy.haw
Yer maw is lookin at legacy.haw...
  Line 4: 'function'? Listen tae Lady Muck. It's 'joab' in this hoose.
  ...
Yer code's a midden. Yer no gaun oot till it's tidied.
```

She checks fur unused variables, empty blocks, posh words, camelCase, lines that go oan too long, shoutin, leftover `gonnae no`, an hoo mony Buckie ye've hud.

### Clyde, the Clydebuilt AI pair programmer

Reads aw yer code, says "aye, that'll dae", an chynges nothin. Contains nae actual AI. Hit **Ask Clyde**, or `haw clyde file.haw`.

### Language Server Patter

Autocomplete that finishes yer sentences, like yer auntie. In the playground it's the strip under the editor. Fur yer ain editor there's a real LSP server wae nae dependencies (`haw lsp`, or `node lsp/server.js`) that gies ye errors as ye type, yer maw's opinions as warnings, autocomplete an hover. There's a VS Code extension in `editors/vscode` an a Neovim snippet in its README.

### HawScript Strict

Pit `nae messin` oan the first line. Every variable has tae say where it's fae, an it can tell ye who its faither is:

```hawscript
nae messin

haud age fae number = 9

joab birthday(years fae number) {
    haud aulder fae number = years + 1
    say(whaur_fae("aulder"))
    gie back aulder
}

age = birthday(age)
age = "ten"
```

```
'aulder' is fae number. Born oan line 6. Faither: birthday.
Haw, ya tube! Line 12: 'age' is fae number. Ye cannae pit "ten" in it, that's patter.
```

Types are `number`, `patter`, `aye_or_naw`, `list`, `poke`, `joab` an `anythin`. Ye can use `fae` wae-oot Strict an it's still checked. Strict also bans posh words, `mibbe` an `gonnae no`.

## Whit's new

### 2.1 "Wreck the Hoose"

- **Buckie.** Every `buckie()` is anither bottle, an it chynges how `say()` talks: merry, then gallus, then mad wae it, then pure steamin. The fifth bottle is a fatal error an ye cannae catch it. Yer barred.

  ```hawscript
  dae it 3 times { buckie() }
  say("This is a lovely wee language.")
  ```
  ```
  Thish ish a lovely wee language, by the wayyy. *hic*
  ```
- **`mad_wae_it()` is real.** 1.0 hud a variable cried `is_mwi` that naebody ever set. Noo the language keeps track itsel.
- **`chib()`.** Cuts a bit oot ae a list or some patter: `chib("Sauchiehall Street", 0, 10)` is `"Sauchiehall"`. Ye cannae chib a number, an ye cannae chib the polis.
- **`dosh()` is noo `smackeroonies()`.** The auld name still works but ye'll get telt.
- **`dae it 5 times { }`.** Fur when ye don't need tae coont.
- **The chippy disnae sell Buckie.** It's a chippy, no an offy.
- **Three hat tips.** `big_yin()` an `weld()` are fur Billy Connolly, the Big Yin, who wis a welder oan the Clyde afore the comedy. `empty()` is fur Kevin Bridges, who telt the world whit an empty is. `whits_heavier()` is fur Limmy, whose show settled the steel an feathers question. Nane ae them huv anythin tae dae wae this. We're jist fans.
- **The hale roadmap got built.** See the ecosystem, above.

### 2.0 "Taps Aff"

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
index.html        the playground
hawscript.js      the hale interpreter, wan file, nae dependencies
tooling.js        maw, Clyde, an the autocomplete
messages.js       the package shop
examples.js       the playground's example programs
examples/*.haw    the same examples as files
bin/haw.js        command line: run, REPL, maw, clyde, messages, lsp
lsp/server.js     the Language Server Patter
editors/vscode/   VS Code extension (syntax colours an the language server)
test/test.js      the tests
docs/             the original 1.0 spec fae 2023
```

## The roadmap

Nothin. It's aw built. Away hame.

---

An Optima Engineering project. Made wae affection.
