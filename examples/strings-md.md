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
