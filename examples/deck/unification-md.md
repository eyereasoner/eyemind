# Fitting patterns in Logic Markdown

*Split a list in every way, compare the two halves of a pair, and take off a first value.*

[unification-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/unification-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/unification-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/unification-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/unification-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=unification-md)

## The question

Think of a form with blanks, held against a filled-in copy: you can read off what goes in each blank, or see that the two cannot match. Three
small puzzles show it at work:

- In which ways can the list `(a, b)` be split into a front part and a back part?
- Do the two values of a pair have to be equal to fit the pattern "the same value twice"?
- What is the first value of `(a, b, c)`, and what is the rest?

## Intuitive answer

The list splits in three ways, one of the two pairs fits, and the first value is `a` with the rest behind it. Hold the form against the filled-in
copy and fill in each blank. A blank that occurs twice must get the same value both times. And when the blanks can be filled in several ways, you
get them all.

## Historical background

J. Alan Robinson made unification a central operation in his 1965 presentation
of resolution for automated deduction. Terms are matched by finding
substitutions that work on both sides. These list and pair examples use the
same operation to fill variables or detect that no substitution can fit.
[Robinson, A Machine-Oriented Logic Based on the Resolution Principle](https://web.stanford.edu/class/linguist289/robinson65.pdf)

## What we tell eyemind

Each pattern stands in a condition. `pair(?name, ?value, ?value)` has one blank in two places, so both places must have the same value.

```markdown
<!-- Three small puzzles with patterns: split a list in all ways, see whether a pair has two equal values, and take a
     list apart. Shows how a pattern gives its variables a value, and that one variable has one value. -->

# What goes into the blanks?

Hold a form with blanks against a filled-in one. You can read off what belongs in **each blank**, or see that they do not fit.

## Facts

- list(letters, (a, b))
- list(longer, (a, b, c))

- most(10)

- pair(first, same, same)
- pair(second, left, right)

## Rules

Everything may still be in the back part. Then move one value after the other to the front.

### move(?name, 0, (), ?list) if

- list(?name, ?list)

### move(?name, ?next, (...?front, ?value), ?back) if

- move(?name, ?n, ?front, (?value, ...?back))
- most(?most)
- ?next = ?n + 1
- ?next <= ?most

### split(?name, ?front, ?back) if

- move(?name, ?n, ?front, ?back)

### equal(?name) if

- pair(?name, ?value, ?value)

### parts(?name, ?first, ?rest) if

- list(?name, (?first, ...?rest))

## Questions

- split(letters, ?front, ?back)
- equal(?name)
- parts(longer, ?first, ?rest)

## Checks

Front and back have all values together.

### split(?name, ?front, ?back) only if

- list(?name, ?list)
- length(?front) + length(?back) = length(?list)

### equal(?name) only if

- pair(?name, ?one, ?other)
- ?one = ?other

## Expectations

- [x] split(letters, (), (a, b))
- [x] split(letters, (a), (b))
- [x] split(letters, (a, b), ())
- [ ] split(letters, (b), (a))
- [x] equal(first)
- [ ] equal(second)
- [x] parts(longer, a, (b, c))
```

## What eyemind concludes

```text
### split(letters, ?front, ?back)

- split(letters, (), (a, b))
- split(letters, (a), (b))
- split(letters, (a, b), ())

### equal(?name)

- equal(first)

### parts(longer, ?first, ?rest)

- parts(longer, a, (b, c))
```

There are three ways to split the list. Only the first pair has two equal values.

## What the proof establishes

The verdict is **checked**. The checker fits every pattern again, and the first check counts that no letter was lost.

## Try it

```sh
node bin/eyemind.js examples/unification-md.md
node bin/eyemind.js --prove-and-check --to md examples/unification-md.md
```

Ask `split(longer, ?front, ?back)`. Three letters split in four ways.
