# Anagram groups in Logic Markdown

*Put the letters of each word in order, and words with the same letters meet.*

[anagram-groups-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/anagram-groups-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/anagram-groups-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/anagram-groups-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/anagram-groups-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=anagram-groups-md)

## The question

Among fourteen words, which are anagrams of one another, made of the same
letters in another order?

## Intuitive answer

There are four groups, such as *listen*, *silent* and *enlist*. Put the letters of each word in alphabetical order.
All three become *eilnst*. So you need not compare every word with every other. Words with the same sorted letters
belong together, like keys that fit the same lock.

## Historical background

Anagrams can be traced back to the ancient Greeks. They are said to date
back at least to the poet Lycophron in the third century BCE, though that
rests on an account written by John Tzetzes in the twelfth century. Two
words are anagrams exactly when they have the same letters, so sorting the
letters of each word gives a key that anagrams share. The sorting has to keep double
letters, as in *apple*.
[Anagram](https://en.wikipedia.org/wiki/Anagram)

## What we tell eyemind

A word is a list of letters. `list` collects the letters in order, and a second `list` collects the words that share a key.

```markdown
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
```

## What eyemind concludes

```text
### group(?key, ?words)

- group((b, e, l, o, w), ((b, e, l, o, w), (b, o, w, e, l), (e, l, b, o, w)))
- group((e, i, l, n, s, t), ((e, n, l, i, s, t), (l, i, s, t, e, n), (s, i, l, e, n, t)))
- group((e, n, o, s, t), ((n, o, t, e, s), (o, n, s, e, t), (s, t, o, n, e), (t, o, n, e, s)))
- group((g, h, i, n, t), ((n, i, g, h, t), (t, h, i, n, g)))
```

There are four groups. `apple` and `table` have no anagram among these words, so they are not in the answer.

## What the proof establishes

The verdict is **checked**. The checker confirms that each list of letters and each group is complete.

## Try it

```sh
node bin/eyemind.js examples/anagram-groups-md.md
node bin/eyemind.js --prove-and-check --to md examples/anagram-groups-md.md
```

Add `- word((i, n, l, e, t, s))`. The first group now has four words.
