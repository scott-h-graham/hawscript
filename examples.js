(function (root) {
const EXAMPLES = [
{ id: 'haw-world', name: 'Haw, World', code: `by the way, anythin efter "by the way" is a comment. Same as real life.

say("Haw, World!")

haud name = "Senga"
haud teas = 3
say("Awright {name}, that's {teas + 1} cups ae tea ye've hud.")

ayeways toon = "Glesga"    by the way, 'ayeways' pits a cone oan it. Naebody's shiftin that.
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

haud order = ["fish supper", "pizza crunch", "chips n cheese", "can ae ginger"]
haud total = 0

fur each (item in order) {
    haud price = chippy.order(item)
    say("{item}: {dosh(price)}")
    total += price
}
say("That's {dosh(total)} aw in.")

see if (total is mair than 20) {
    mutter("Twenty quid fur a chippy. Ah remember when it wis aw fields.")
}

gie it a go {
    chippy.order("fish supper", "salt n sauce")
} but if it's gubbed (whit_happened) {
    say("Wummin behind the counter: {whit_happened}")
}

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
say("Pocket money aw in: {dosh(total)} a week")

haud auldest = big_yin(dae_tae_each(weans, joab(w) { gie back w.age }))
say("The auldest is {auldest}.")

by the way, joabs remember where they came fae (closures, if yer bein fancy)
joab swear_jar() {
    haud pennies = 0
    gie back joab(word) {
        pennies += 20
        gie back "'{word}'? That's {dosh(pennies / 100)} in the jar."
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
say("Ten generations back ye've goat {grannies(10)} ancestors. Maist ae them fae Partick.")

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
say("Square go, 7 against 12: {square_go(7, 12)} wins.")
say("Is 0.1 + 0.2 the same as 0.3? {0.1 + 0.2 is 0.3}. Within a bawhair, anyway.")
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
