# Parsing a tiny command language in Logic Markdown

*Two small sentences become commands, and the words that are left over are shown.*

[grammar-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/grammar-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/grammar-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/grammar-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/grammar-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=grammar-md)

## The question

A command is a verb, `open` or `close`, followed by a noun, `door` or
`window`. What command do the words "open door" make, and what do
"close window please" make, with which words left over? Which word lists
are not complete commands?

## Intuitive answer

"Open door" is a complete command, and in "close window please" the word "please" is left over. Read from left to
right and take off one word at a time: first a verb, then a noun. What you have not used is the rest. "Open" alone has
no noun, and "paint" is not a verb it knows.

## Historical background

Alain Colmerauer designed Prolog in Marseille in the early 1970s for
processing natural language, and Fernando Pereira and David Warren described
definite clause grammars in "Definite Clause Grammars for Language Analysis"
(*Artificial Intelligence* 13, 1980). A grammar rule there becomes a clause
that takes a word list and returns the rest of it, as `verb/3`, `noun/3` and
`sentence/3` do here, written out by hand.
[Prolog, Wikipedia](https://en.wikipedia.org/wiki/Prolog) · [Definite clause grammar, Wikipedia](https://en.wikipedia.org/wiki/Definite_clause_grammar)

## What we tell eyemind

Each rule reads one word and hands the others on. A full command has nothing left.

```markdown
<!-- A grammar of two verbs and two nouns reads sentences as lists of words. Shows lists that lose their
     first value at each step, and a list that says what a sentence means. -->

# What does the sentence ask?

`open door` is a command. In `close window please`, one polite word is **left over**.

## Facts

- said(1, (open, door))
- said(2, (close, window, please))
- said(3, (door, open))

- verb(open)
- verb(close)

- noun(door)
- noun(window)

## Rules

A sentence starts with a verb. What comes after it is for the next rule.

### begins(?n, ?verb, ?rest) if

- said(?n, (?verb, ...?rest))
- verb(?verb)

### means(?n, (?verb, ?noun), ?rest) if

- begins(?n, ?verb, (?noun, ...?rest))
- noun(?noun)

### command(?n, ?meaning) if

- means(?n, ?meaning, ())

### puzzling(?n, ?words) if

- said(?n, ?words)
- not understood(?n)

### understood(?n) if

- means(?n, ?meaning, ?rest)

## Questions

- means(?n, ?meaning, ?rest)
- command(?n, ?meaning)
- puzzling(?n, ?words)

## Checks

Put the meaning and the rest together again: that is the sentence.

### means(?n, (?verb, ?noun), ?rest) only if

- said(?n, (?verb, ?noun, ...?rest))
- verb(?verb)
- noun(?noun)

### command(?n, ?meaning) only if

- said(?n, ?meaning)

## Expectations

- [x] command(1, (open, door))
- [x] means(2, (close, window), (please))
- [ ] command(2, (close, window))
- [x] puzzling(3, (door, open))
- [ ] puzzling(1, (open, door))
```

## What eyemind concludes

```text
### means(?n, ?meaning, ?rest)

- means(1, (open, door), ())
- means(2, (close, window), (please))

### command(?n, ?meaning)

- command(1, (open, door))

### puzzling(?n, ?words)

- puzzling(3, (door, open))
```

The first sentence is a command. The second one means the same kind of thing, with `please` left over. The third has its words in the wrong order.

## What the proof establishes

The verdict is **checked**. The checker follows each word, and the check puts every sentence together again.

## Try it

```sh
node bin/eyemind.js examples/grammar-md.md
node bin/eyemind.js --prove-and-check --to md examples/grammar-md.md
```

Add `- noun(gate)` and `- said(4, (open, gate))`. One new word is enough.
