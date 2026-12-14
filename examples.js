(function (root) {
const EXAMPLES = [
{ id: 'haw-world', name: 'Haw, World', code: `by the way, anythin efter "by the way" is a comment. Same as real life.

say("Haw, World!")

haud name = "Senga"
haud teas = 3
say("Awright {name}, that's {teas + 1} cups ae tea ye've hud.")

ayeways toon = "Glesga"    by the way, 'ayeways' pits a cone oan it
shout("{toon} is pure dead brilliant")
mutter("(Edinburgh's awright tae, ah suppose)")

gonnae say("Ye can be polite if ye want.")
gonnae no say("This line never runs. Gonnae no dae that.")

say("The weather: {the_weather()}. It's {whit_time_is_it()}.")
` },
{ id: 'irn-bru', name: 'IrnBru (FizzBuzz)', code: `by the way, FizzBuzz, but made in Scotland fae girders.

fur each (n in 1 tae 30) {
    see if (n % 15 is 0) {
        shout("IrnBru")
    } or if (n % 3 is 0) {
        say("Irn")
    } or if (n % 5 is 0) {
        say("Bru")
    } or else {
        say(n)
    }
}
` },
{ id: 'chippy', name: 'The chippy', code: `by the way, the chippy comes built in. Course it does.

by the way, pointin at the counter: wan o they, two o they, three o they
haud order = weld(wan o they "fish supper", two o they "pizza crunch",
    three o they "pickled onion", wan o they "can ae ginger")
say("That's {hoo_mony(order)} things. Wan o they wans is {wan o they wans}.")
haud total = 0

fur each (item in order) {
    haud price = chippy.order(item)
    say("{item}: {smackeroonies(price)}")
    total += price
}
say("That's {smackeroonies(total)} aw in.")

see if (total is mair than 20) {
    mutter("Twenty quid fur a chippy. Ah remember when it wis aw fields.")
}

gie it a go {
    chippy.order("fish supper", "salt n sauce")
} but if it's gubbed (whit_happened) {
    say("Wummin behind the counter: {whit_happened}")
}

by the way, or jist haun ower the hale list
say("Same again: {smackeroonies(chippy.order(gie's two o they order))}")

say(chippy.deep_fry("mars bar"))
say(chippy.deep_fry(order))
say(chippy.deep_fry(42))

gie it a go {
    chippy.deep_fry(chippy.deep_fry("pizza"))
} but if it's gubbed (whit_happened) {
    say(whit_happened)
} either wey {
    say("Cheers, pal. Mind yer change.")
}
` },
{ id: 'guess', name: 'Guess the number', code: `by the way, this wan asks ye questions. Type yer answer in the box.

haud secret = lucky_dip(1, 20)
haud goes = 0
say("Ah'm thinkin ae a number between 1 an 20.")

keep gaun {
    haud guess = number_fae(ask("Whit's yer guess?"))
    see if (guess is hee_haw) {
        say("That's no even a number. Try again.")
        never mind
    }
    goes += 1
    see if (guess is secret) {
        shout("Yaldi! Goat it in {goes}")
        chuck it
    } or if (guess less than secret) {
        say("Higher, ya dafty.")
    } or else {
        say("Lower. Calm doon.")
    }
}

see if (goes is 1) {
    say("First go? Ya jammy dodger.")
} or if (goes mair than 5) {
    say("Took ye long enough.")
}
` },
{ id: 'subway', name: 'Roon the Subway', code: `by the way, the Subway is a circle. If ye miss yer stoap, jist stay oan.

ayeways stoaps = ["Hillhead", "Kelvinbridge", "St George's Cross", "Cowcaddens",
    "Buchanan Street", "St Enoch", "Bridge Street", "West Street", "Shields Road",
    "Kinning Park", "Cessnock", "Ibrox", "Govan", "Partick", "Kelvinhall"]

haud ma_stoap = "Partick"
haud here = 0
haud laps = 0

keep gaun {
    haud station = stoaps[here % hoo_mony(stoaps)]
    see if (station is ma_stoap) {
        see if (mibbe) {
            say("{station}. That's me.")
            chuck it
        }
        mutter("({station}... fell asleep. Nae bother, it's a circle.)")
        laps += 1
    } or else {
        say(station)
    }
    here += 1
}

say("Goat aff efter {here + 1} stoaps an {laps} extra laps.")
` },
{ id: 'buckie', name: 'The Buckie', code: `by the way, Buckie: made by monks in Devon, perfected in Lanarkshire.
by the way, every buckie() is anither bottle. Watch whit it does tae say().

joab chat() {
    say("Ah'm fine. This is a lovely wee language.")
}

chat()

fur each (bottle in 1 tae 4) {
    buckie()
    mutter("(bottle {bottle}: {hoo_steamin()})")
    chat()
}

say("Mad wae it? {mad_wae_it()}")
say("Whit time is it? {whit_time_is_it()}")
shout("Wreck the hoose")

mutter(sober_up())
chat()

by the way, ye get four. Naebody gets five.
dae it 5 times {
    say("Bottle {buckie()}, nae bother")
}
say("Ye'll never see this line.")
` },
{ id: 'glesga', name: 'Pure Glesga', code: `by the way, a tour ae the mair obscure corners ae the language.

good morning glasgow

by the way, two positives make a negative. Only here.
say("Aye right: {aye right}")

by the way, Glesga's miles better. This is hard-coded.
say("Glesga mair than Edinburgh? {'Glesga' mair than 'Edinburgh'}")

by the way, heid, bahookie an a shoogle
haud stoaps = ["Govan", "Partick", "Kelvinhall", "Hillhead"]
say("Heid: {heid(stoaps)}. Bahookie: {bahookie(stoaps)}.")
say("Gie it a shoogle: {shoogle(stoaps)}")

by the way, laldy means everythin gets shouted
gie it laldy {
    say("Here we go")
}

by the way, the morra never comes
dae it the morra {
    say("Tidy ma room")
}

by the way, clype tells oan a value. wheesht shuts everybody up.
haud answer = clype(40 + 2)
wheesht()
say("Naebody will ever hear that the answer is {answer}")
speak_up()

say("Is the Tower open? {is_the_tower_open()}")
say("Whit's it called? {whits_it_called()}")
say("Hoo dae ye say Milngavie? {hoo_dae_ye_say('Milngavie')}")
say("Zero degrees is {kelvin(0)} Kelvin. He worked that oot up at the Uni.")
say(chocolate_experience())
say(barras("designer watch"))
say("Hoo much did that fresh Rolex set ye back? {set_ye_back('a fresh Rolex')}")
say(finnieston_cran("the Rolex"))

by the way, three fur Limmy: the Cran, Yoker, an Jacqueline McCafferty
say(finnieston_cran())
haud giro = "a giro"
giro = 42
say(jacqueline_mccafferty("giro"))
away_tae_yoker(giro)
say("St Mungo: {stick_thegither(st_mungo(), ', ')}.")

gie it a go {
    number_fae("eleven")
} but if it's gubbed (whit_happened) {
    say(whit_happened)
}

by the way, chappy chaps the door an runs awa, errors an aw
chappy(joab() { greet "Ye'll never catch me" })

nip oot fur "glesga"
nip oot fur "steamie"
say(glesga.fact())
say("Chips are also cried {glesga.also_cried('chips')}.")
say(steamie.talk())

haud the bus
say(whits_the_hampden())
frank_get_the_door()
say("Naebody gets here.")
` },
{ id: 'weans', name: 'Lists, pokes an joabs', code: `by the way, a poke is a bag ae things wae labels oan them.

haud weans = [
    { name: "Shug", age: 9, pocket_money: 5 },
    { name: "Senga", age: 13, pocket_money: 8 },
    { name: "Wee Tam", age: 4, pocket_money: 1.5 },
    { name: "Big Tam", age: 15, pocket_money: 12 }
]

haud names = dae_tae_each(weans, joab(w) { gie back w.name })
say("The weans: {stick_thegither(names, ', ')}")

haud teenagers = pick_oot(weans, joab(w) { gie back w.age is mair than 12 })
say("Teenagers: {hoo_mony(teenagers)}. God help us.")

haud total = boil_doon(weans, joab(sum, w) { gie back sum + w.pocket_money }, 0)
say("Pocket money aw in: {smackeroonies(total)} a week")

haud auldest = big_yin(dae_tae_each(weans, joab(w) { gie back w.age }))
say("The auldest is {auldest}.")

by the way, chib cuts a bit oot ae a list or some patter
say("The first two: {chib(names, 0, 1)}")
say("The last wan: {chib(names, -1)}")
say(chib("Sauchiehall Street", 0, 10))

by the way, joabs remember where they came fae (closures, if yer bein fancy)
joab swear_jar() {
    haud pennies = 0
    gie back joab(word) {
        pennies += 20
        gie back "'{word}'? That's {smackeroonies(pennies / 100)} in the jar."
    }
}

haud jar = swear_jar()
say(jar("bampot"))
say(jar("eejit"))
say(jar("numpty"))

by the way, an joabs can cry themsels
joab grannies(generations) {
    see if (generations is 0) { gie back 1 }
    gie back 2 * grannies(generations - 1)
}
say("Ten generations back ye've goat {grannies(10)} ancestors.")
say("Maist ae them fae Partick.")

say("0.1 + 0.2 is {0.1 + 0.2}. Nae arguments.")
` },
{ id: 'family', name: 'Ask yer maw', code: `by the way, the standard library has everythin ye need.

haud question = "Can ah get a tenner?"
say("Da: {ask_yer_da(question)}")
say("Maw: {ask_yer_maw(question)}")
say("Da: {ask_yer_da(question)}")
say("Granny: {ask_yer_granny(question)}")

say("")
say("This week's forecast fur Glesga:")
fur each (day in ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]) {
    say("  {day}: {the_weather()}")
}
say("  Edinburgh: {the_weather('Edinburgh')}")
say("  Tenerife: {the_weather('Tenerife')}")

say("")
say(in_weegie("Hello my friend. I do not know what you are talking about."))
say(in_weegie("I am going to the football with my mother and the children."))
say(in_weegie("Give me a small sandwich, I can't think about anything else."))

say("")
say("Whens the bus? {whens_the_bus()}.")
say(slag("Shug"))
say(compliment("Senga"))
say("Square go, 7 against 12: {square_go(7, 12)} wins.")

by the way, three hat tips: Billy Connolly, Kevin Bridges an Limmy
say(weld("Clyde", "built"), weld(["banjo"], ["welly boots"]))
say("Naebody in? {empty([])}. Then it's an empty.")
haud steel = "a kilogram ae steel"
haud feathers = "a kilogram ae feathers"
say("Whit's heavier? {whits_heavier(steel, feathers)}. Obviously.")
say("Is 0.1 + 0.2 the same as 0.3? {0.1 + 0.2 is 0.3}. Within a bawhair, anyway.")
` },
{ id: 'messages', name: 'The messages', code: `by the way, 'nip oot fur' gets ye a package fae the shop.
by the way, every package is written in HawScript. There's four in.

nip oot fur "subway"
nip oot fur "piece"
nip oot fur "banter"
nip oot fur "fitba"

say("Efter Govan it's {subway.next_stoap('Govan')}.")
haud hoo_far = subway.hoo_mony_stoaps("Hillhead", "St Enoch")
haud circle = subway.whit_circle("Hillhead", "St Enoch")
say("Hillhead tae St Enoch: {hoo_far} stoaps, {circle} circle.")

say(piece.make("square sausage"))
say(piece.make("jam"))
say(piece.double_decker("crisps", "cheese"))

say(banter.gie_us_wan())
say(fitba.score("Partick Thistle", "Queen's Park"))

gie it a go {
    piece.make("avocado")
} but if it's gubbed (whit_happened) {
    say(whit_happened)
}

gie it a go {
    fitba.score("Celtic", "Rangers")
} but if it's gubbed (whit_happened) {
    say(whit_happened)
}

gie it a go {
    nip oot fur "waitrose"
} but if it's gubbed (whit_happened) {
    say(whit_happened)
}
` },
{ id: 'strict', name: 'Nae messin (Strict)', code: `nae messin

by the way, that first line turns oan HawScript Strict.
by the way, noo every variable has tae say where it's fae.

haud age fae number = 9
haud name fae patter = "Shug"
ayeways pals fae list = ["Senga", "Tam"]

joab birthday(years fae number) {
    haud aulder fae number = years + 1
    say(whaur_fae("aulder"))
    gie back aulder
}

age = birthday(age)
say("{name} is {age} an has {hoo_mony(pals)} pals.")

by the way, an it can tell ye who its faither is
say(whaur_fae("age"))
say(whaur_fae("birthday"))
say(whaur_fae("say"))

gie it a go {
    age = "ten"
} but if it's gubbed (whit_happened) {
    say(whit_happened)
}

gie it a go {
    birthday("nine")
} but if it's gubbed (whit_happened) {
    say(whit_happened)
}

by the way, noo try takin 'fae number' aff a variable, or addin 'mibbe' or 'true'.
by the way, Strict willnae even start.
` },
{ id: 'errors', name: 'When it aw goes wrang', code: `by the way, every error message is written in the mither tongue.
by the way, delete the 'gie it a go' roon any ae these tae see the full treatment.

joab try_it(label, risky) {
    gie it a go {
        risky()
        say("{label}: fine, somehow")
    } but if it's gubbed (whit_happened) {
        say("{label}: {whit_happened}")
    }
}

try_it("Wrang city", joab() { ken x = 5 })
try_it("Wrang country", joab() { say("Nice weather"), innit })
try_it("Dividin by zero", joab() { gie back 1 / 0 })
try_it("Strangers", joab() { say(big_tam) })
try_it("The cone", joab() {
    ayeways duke = "cone oan heid"
    duke = "nae cone"
})
try_it("Fitba", joab() { gie back "Celtic" mair than "Rangers" })
try_it("Wrang shop", joab() { chippy.order("sushi") })
try_it("Wrang shop again", joab() { chippy.order("Buckie") })
try_it("Chibbin", joab() { chib(42, 0, 1) })
try_it("Chibbin the polis", joab() { chib("the polis", 0, 2) })
try_it("Maths", joab() { gie back "chips" - 1 })
try_it("Countin", joab() { gie back [1, 2, 3][7] })
try_it("Promises", joab() { swear_doon(2 + 2 is 5) })
try_it("Greetin", joab() { greet "Ah've drapped ma chips" })
try_it("Stingy", joab() { try_it("jist the wan thing") })

say("")
say("An noo wan we don't catch:")
haud pals = ["Shug", "Senga"]
say(pals[2])
` },
{ id: 'legacy', name: 'HawScript 1.0 (2023)', code: `by the way, this is the original 2023 code, word fur word.
by the way, it still runs, but 2.0 thinks it's awfy posh.

get_mwi = function() {
    say("Haw, how's it gaun?")
    return "Pure steamin', mate!"
}

result = get_mwi()
say(result)

is_mwi = true

if (is_mwi) {
    say("Yasss! This is gonnae be some night.")
} else {
    say("Naw, cannae be arsed. Maybe another time.")
}

by the way, an the original operators, as documented:
say(2 + 2, 5 - 3, 3 * 4, 10 / 2, 7 % 3)
say(5 = 5, 5 != 4, 10 > 5, 3 < 6, 3 >= 3, 2 <= 3)
say(["Gonnae no dae that", "Pure dead brilliant", "Get it right up ye"])
` }
];
if (typeof module !== 'undefined' && module.exports) module.exports = EXAMPLES; else root.HAW_EXAMPLES = EXAMPLES;
})(typeof window !== 'undefined' ? window : globalThis);
