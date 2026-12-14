# HawScript 1.0 (2023)

The original spec, as written by a chatbot in 2023 an preserved here fur posterity. It never ran. It did say "ken" an "innit", which HawScript 2.0 has since made illegal.

---

## Introduction

HawScript is a programming language designed tae let ye write code in a language ye might actually use doon the boozer. It's built tae be simple and easy tae understand, even if yer brain's in need of some "refreshment."

## Data Types

Wee man, we've goat a few types tae work wae. Here's whit ye need tae know:

- A number's a number, nae fancy words needed. Eg: `5`, `10`, `-3.5`
- A string's jist a bunch of letters, innit? Put them in quotes. Eg: `"Hello, mate!"`
- A boolean is either true or false. Keep it simple, eh? Eg: `true`, `false`
- An array is a list o' things. Put them in square brackets, separated by commas. Eg: `[1, 2, 3]`, `["Gonnae no dae that", "Pure dead brilliant", "Get it right up ye"]`

## Operators

Whit are operators? They're jist fancy words for stuff that does things, ken? Here are some operators we've goat:

- `+` adds two things together. Eg: `2 + 2` is `4`
- `-` takes one thing away from another. Eg: `5 - 3` is `2`
- `*` multiplies two things. Eg: `3 * 4` is `12`
- `/` divides one thing by another. Eg: `10 / 2` is `5`
- `%` gives ye the remainder when ye divide one thing by another. Eg: `7 % 3` is `1`
- `=` checks if two things are equal. Eg: `5 = 5` is true
- `!=` checks if two things are not equal. Eg: `5 != 4` is true
- `>` checks if one thing is greater than another. Eg: `10 > 5` is true
- `<` checks if one thing is less than another. Eg: `3 < 6` is true
- `>=` checks if one thing is greater than or equal to another. Eg: `3 >= 3` is true
- `<=` checks if one thing is less than or equal to another. Eg: `2 <= 3` is true

## Functions

Aye, functions are where it gets a bit mair complicated, ken? Here's how ye create a function:

```
get_mwi = function() {
    say("Haw, how's it gaun?")
    return "Pure steamin', mate!"
}
```

This function's called get_mwi, and it jist says hello and returns a string. Ye can call it like this:

```
result = get_mwi()
say(result)
```

This will print out:

```
Haw, how's it gaun?
Pure steamin', mate!
```

## Control Flow

Aye, we cannae forget about control flow. This is how we tell our code whit tae dae depending on certain conditions.

```
if (is_mwi) {
    say("Yasss! This is gonnae be some night.")
} else {
    say("Naw, cannae be arsed. Maybe another time.")
}
```

This checks if is_mwi is true, and if it is, it says one thing.

---

Aw ae the code above runs in 2.0. See `examples/legacy.haw`.
