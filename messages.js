/* The messages: HawScript's package shop. Every package is written in HawScript.
   In code:  nip oot fur "subway"      Oan the command line:  haw messages get subway */
(function (root) {
const MESSAGES = {
subway: { blurb: 'The Glesga Subway. 15 stoaps, wan circle, nae excuses.', code: `by the way, the Glesga Subway. 15 stoaps, wan circle, nae excuses.

ayeways stoaps = ["Hillhead", "Kelvinbridge", "St George's Cross", "Cowcaddens",
    "Buchanan Street", "St Enoch", "Bridge Street", "West Street", "Shields Road",
    "Kinning Park", "Cessnock", "Ibrox", "Govan", "Partick", "Kelvinhall"]

joab _find(stoap) {
    see if (stoap is "Yoker") {
        greet "Yoker's no oan the Subway. It's oan the front ae a bus"
    }
    haud i = whaur_is(stoaps, stoap)
    see if (i less than 0) {
        greet "'{stoap}' isnae oan the Subway. Yer thinkin ae a bus"
    }
    gie back i
}

by the way, the next stoap gaun roon the Outer circle
joab next_stoap(stoap) {
    gie back stoaps[(_find(stoap) + 1) % hoo_mony(stoaps)]
}

by the way, hoo mony stoaps the short wey roon
joab hoo_mony_stoaps(a, b) {
    haud roon = (_find(b) - _find(a) + 15) % 15
    gie back wee_yin(roon, 15 - roon)
}

by the way, when's the last train
joab last_train(day) {
    see if (day is "Sunday") {
        gie back "Aboot six. At night, aye. They keep sayin that'll chynge."
    }
    gie back "Hauf eleven. Run."
}

by the way, which circle gets ye there quickest
joab whit_circle(a, b) {
    haud roon = (_find(b) - _find(a) + 15) % 15
    see if (roon <= 15 - roon) { gie back "Outer" }
    gie back "Inner"
}
` },
piece: { blurb: 'Makes ye a piece. Approved fillins only.', code: `by the way, a piece is a sandwich. This makes ye wan.

ayeways fillins = ["square sausage", "tattie scone", "crisps", "jam",
    "cheese", "chips", "banana"]

joab make(fillin) {
    see if (fillin is "jam") { gie back "A jeely piece. Yer granny wid be proud." }
    see if (fillin is "banana") { gie back "A piece n banana. Each tae their ain." }
    see if (no has_goat(fillins, fillin)) {
        greet "A piece n {fillin}? Naw. Whit's wrang wae ye"
    }
    gie back "A piece n {fillin}. Magic."
}

by the way, the roll matters
joab roll(kind) {
    see if (kind is "well-fired") {
        gie back "A well-fired roll. Burnt oan tap, as God intended."
    }
    see if (kind is "brioche") { greet "Brioche? Away back tae Finnieston" }
    gie back "A {kind} roll. It'll dae."
}

joab double_decker(a, b) {
    gie back "A piece n {a} n {b}. Ye'll need a lie doon efter that."
}
` },
banter: { blurb: 'Patter oan demand. Quality no guaranteed.', code: `by the way, patter oan demand. Quality no guaranteed.

ayeways patter = [
    "Ah'm no sayin it rains a lot, but the ducks huv started complainin.",
    "The Subway's the only railway where ye can miss yer stoap an still be oan time.",
    "Ah asked fur a salad at the chippy. They deep-fried it oot ae spite.",
    "Glesga has two seasons: winter, an the 14th ae July.",
    "Ah'm no late. The bus said 2 mins, an it said it twenty minutes ago.",
    "Ma code works first time, every time. This is the fourth time."
]

joab gie_us_wan() {
    gie back lucky_dip(patter)
}

joab heckle(name) {
    gie back "{slag(name)}. An that's me bein nice."
}
` },
glesga: { blurb: 'Things aboot Glesga that are true. Maistly.', code: `by the way, things aboot Glesga that are true. Maistly.

ayeways facts = [
    "The Subway opened in 1896. Only London an Budapest huv an aulder wan.",
    "The Duke ae Wellington ootside GoMA has worn a cone since the 1980s.",
    "The first international fitba match wis in Partick in 1872. Nil-nil.",
    "Stan Laurel did his first turn at the Britannia Panopticon in 1906.",
    "The Glesga Tower is the tallest fully rotatin tower there is.",
    "The Glesga Tower has been shut fur maist ae its life.",
    "The Subway shuts aboot six oan a Sunday.",
    "The motto is Let Glasgow Flourish. The unofficial wan is taps aff.",
    "They say chicken tikka masala wis invented here. We're no arguin.",
    "Glesga means the dear green place. It's maistly grey.",
    "The Finnieston Crane husnae lifted a thing in years. Naebody's telt it."
]

ayeways nicknames = {
    "Castlemilk": "Chateau Lait",
    "the Subway": "the Clockwork Orange",
    "the Clyde Arc": "the Squinty Bridge",
    "the Tradeston bridge": "the Squiggly Bridge",
    "the SEC": "the Armadillo",
    "East Kilbride": "Polo Mint City",
    "Billy Connolly": "the Big Yin",
    "chips": "a Glesga salad",
    "tap watter": "cooncil juice",
    "Buckfast": "wreck the hoose juice"
}

joab fact() {
    gie back lucky_dip(facts)
}

joab also_cried(thing) {
    see if (has_goat(nicknames, thing)) { gie back nicknames[thing] }
    gie back "jist {thing}"
}
` },
steamie: { blurb: 'The talk ae the steamie. Aw made up. Probably.', code: `by the way, the steamie wis the public wash hoose. It's where ye heard everythin.

ayeways _wha = ["Senga", "Big Tam", "wee Shug", "her at number 12", "him wae the dug"]
ayeways _whit = [
    "wis seen comin oot the bookies wae a face like fizz",
    "has goat a new couch, an no oan tick either",
    "telt the factor where tae go",
    "is away doon the watter fur the Fair",
    "hud a wally dug in the windae an noo it's away",
    "wis up the dancin till aw hours"
]

joab talk() {
    gie back "Ah'm no wan tae gossip, but {lucky_dip(_wha)} {lucky_dip(_whit)}."
}
` },
fitba: { blurb: 'Fitba scores. Will not discuss the Auld Firm.', code: `by the way, fitba scores. Will not discuss the Auld Firm.

joab score(hame, awa) {
    see if (hame is awa) { greet "{hame} cannae play themsels. They'd still drap points" }
    gie back "{hame} {lucky_dip(0, 4)}, {awa} {lucky_dip(0, 4)}"
}

joab thistle() {
    gie back "Partick Thistle {lucky_dip(0, 2)}. It's the hope that gets ye."
}
` }
};
if (typeof module !== 'undefined' && module.exports) module.exports = MESSAGES; else root.HAW_MESSAGES = MESSAGES;
})(typeof window !== 'undefined' ? window : globalThis);
