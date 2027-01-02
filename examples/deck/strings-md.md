# A name directory in Logic Markdown

*Spell a name letter by letter, and write its surname in capitals.*

[strings-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/strings-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/strings-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/strings-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/strings-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=strings-md)

## The question

A directory lists people by their surname in capitals, with their initial, and
keeps the length of a name in another script. What do the rules make of Ada
Lovelace, Alan Turing and Ἀριστοτέλης?

## Intuitive answer

LOVELACE and TURING, each with the initial A, and a Greek name of 11 letters. The rules do what you would do by hand:
go through the surname letter by letter and write down the capital of each. The first letter of the given name is the
initial. And to know how long the Greek name is, you only count.

## Historical background

The first volumes of the Unicode Standard appeared in 1991 and 1992. Since
then a letter in any script has a number of its own, and a program can work
with all of them in the same way. This directory has two names in Latin
letters and one in Greek.
[Unicode Consortium, publication history](https://www.unicode.org/history/publicationdates.html)

## What we tell eyemind

A name is a list of letters. Each step takes the first small letter off and puts its capital at the end of the new list.

```markdown
<!-- Three names for a directory, spelled as lists of letters: surnames in capitals, initials, and the length of a Greek
     name. Shows lists that are read at the front and built at the end, with a counter for the letters. -->

# How do you list a name?

Put the surname in capitals. A page does it as a child does: **letter by letter**.

## Facts

- person(1, (A, d, a), (L, o, v, e, l, a, c, e))
- person(2, (A, l, a, n), (T, u, r, i, n, g))

- name(3, Greek, (Ἀ, ρ, ι, σ, τ, ο, τ, έ, λ, η, ς))

- capital(a, A)
- capital(c, C)
- capital(e, E)
- capital(g, G)
- capital(i, I)
- capital(l, L)
- capital(n, N)
- capital(o, O)
- capital(r, R)
- capital(u, U)
- capital(v, V)

- longest(40)

## Rules

The first letter of a surname is a capital already.

### writing(?n, 1, ?rest, (?first)) if

- person(?n, ?given, (?first, ...?rest))

### writing(?n, ?next, ?rest, (...?done, ?large)) if

- writing(?n, ?place, (?small, ...?rest), ?done)
- capital(?small, ?large)
- longest(?most)
- ?next = ?place + 1
- ?next <= ?most

### listing(?n, ?surname, ?initial) if

- writing(?n, ?place, (), ?surname)
- person(?n, (?initial, ...?rest), ?family)

### letters(?n, ?script, ?number) if

- name(?n, ?script, ?letters)
- ?number = length(?letters)

## Questions

- listing(?n, ?surname, ?initial)
- letters(?n, ?script, ?number)

## Checks

The surname has as many letters as before, and none of them is small.

### listing(?n, ?surname, ?initial) only if

- person(?n, ?given, ?family)
- length(?surname) = length(?family)
- ?initial in ?given
- a not in ?surname
- n not in ?surname

## Expectations

- [x] listing(1, (L, O, V, E, L, A, C, E), A)
- [x] listing(2, (T, U, R, I, N, G), A)
- [x] letters(3, Greek, 11)
```

## What eyemind concludes

```text
### listing(?n, ?surname, ?initial)

- listing(1, (L, O, V, E, L, A, C, E), A)
- listing(2, (T, U, R, I, N, G), A)

### letters(?n, ?script, ?number)

- letters(3, Greek, 11)
```

The directory has LOVELACE and TURING, both with the initial A, and a Greek name of 11 letters.

## What the proof establishes

The verdict is **checked**. The checker writes each name again, letter by letter, and counts the Greek letters.

## Try it

```sh
node bin/eyemind.js examples/strings-md.md
node bin/eyemind.js --prove-and-check --to md examples/strings-md.md
```

Add `- person(4, (G, r, a, c, e), (H, o, p, p, e, r))`. There is no answer for Hopper, until you also add `- capital(p, P)`.
