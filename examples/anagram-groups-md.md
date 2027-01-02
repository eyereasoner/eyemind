<!-- Fourteen words, as lists of letters. Shows lists that are taken apart letter by letter, and `list`, which puts what it
     collects in order and keeps doubles. -->

# Which words have the same letters?

Put the letters of `listen` in alphabetical order, and those of `silent`. Both give **e i l n s t**.

## Facts

- word((l, i, s, t, e, n))
- word((s, i, l, e, n, t))
- word((e, n, l, i, s, t))
- word((s, t, o, n, e))
- word((t, o, n, e, s))
- word((n, o, t, e, s))
- word((o, n, s, e, t))
- word((a, p, p, l, e))
- word((b, e, l, o, w))
- word((e, l, b, o, w))
- word((b, o, w, e, l))
- word((n, i, g, h, t))
- word((t, h, i, n, g))
- word((t, a, b, l, e))

## Rules

### rest(?word, ?word) if

- word(?word)

### rest(?word, ?letters) if

- rest(?word, (?first, ...?letters))

How many letters come after it tells the place of a letter. So two equal letters stay two.

### letter(?word, ?after, ?letter) if

- rest(?word, (?letter, ...?letters))
- ?after = length(?letters)

### key(?word, ?key) if

- word(?word)
- ?key = list(?letter for letter(?word, ?after, ?letter))

### group(?key, ?words) if

- key(?any, ?key)
- ?words = list(?word for key(?word, ?key))
- length(?words) > 1

## Questions

- group(?key, ?words)

## Checks

Every letter of the key is in every word of its group, and the words are as long as the key.

### group(?key, ?words) only if

- key(?word, ?key)
- ?word in ?words
- length(?word) = length(?key)
- length(?words) = count(key(?other, ?key))

### key(?word, ?key) only if

- word(?word)
- length(?key) = length(?word)

## Expectations

- [x] key((a, p, p, l, e), (a, e, l, p, p))
- [x] group((e, i, l, n, s, t), ((e, n, l, i, s, t), (l, i, s, t, e, n), (s, i, l, e, n, t)))
- [x] group((g, h, i, n, t), ((n, i, g, h, t), (t, h, i, n, g)))
- [ ] group((a, b, e, l, t), ((t, a, b, l, e)))
