# Beetle and a loop in Logic Markdown

*A loop passes on a guarantee while an unrelated loop establishes no property.*

[beetle-cycle-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-cycle-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-cycle-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-cycle-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-cycle-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-cycle-md) · [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/beetle-cycle-n3) · [Logical English](https://eyereasoner.github.io/eyemind/examples/deck/beetle-cycle-en-le) · [Logic Script](https://eyereasoner.github.io/eyemind/examples/deck/beetle-cycle)

## The question

Can circular implications manufacture a fact?

## Intuitive answer

No. "It is large because it is heavy, and heavy because it is large" gives no reason for either. Two people who only
vouch for each other do not convince anyone. A chain that starts at something known does work: green or blue, the car
ends up visible.

## Historical background

[Krom’s 1967 procedure](https://en.wikipedia.org/wiki/2-satisfiability) for binary clauses repeatedly combines implications.
It stops when no new clause is available. The two loops here illustrate
why revisiting a link need not add a new fact.

## What we tell eyemind

Green implies bright and bright implies green. Bright and blue each imply
visible. A second loop connects large and heavy, and nothing else leads to
either one.

```markdown
<!-- A loop passes on a guarantee while an unrelated loop establishes no
     property. -->

# Beetle and a loop

Green leads back to itself through bright. Large and heavy also imply each
other. Which loop has evidence behind it?

## Facts

- car(beetle)

## Rules

One of the two holds, and nobody says which.

### green(?car) or blue(?car) if

- car(?car)

This loop is reached from a colour.

### bright(?car) if

- green(?car)

### green(?car) if

- bright(?car)

### visible(?car) if

- bright(?car)

### visible(?car) if

- blue(?car)

Nothing leads into this loop.

### heavy(?car) if

- large(?car)

### large(?car) if

- heavy(?car)

## Questions

- certain visible(?car)
- certain heavy(?car)
- open bright(?car)

## Checks

Every car is visible, and the loop without evidence settles nothing.

### car(?car) only if

- certain visible(?car)
- not certain large(?car)
- not certain heavy(?car)

## Expectations

- [x] certain visible(beetle)
- [ ] certain bright(beetle)
- [ ] certain green(beetle)
- [ ] certain large(beetle)
- [ ] certain heavy(beetle)
```

## What eyemind concludes

```text
### certain visible(?car)

- certain visible(beetle)

### certain heavy(?car)

No answers.

### open bright(?car)

- open bright(beetle): blue(beetle), visible(beetle), never bright(beetle), never green(beetle)
```

The page also has a check, which looks at the result in a second way:

```text
- [x] car(?car): holds for 1 answer, shares only car
```

## What the proof establishes

Green reaches visible through bright and blue reaches it directly. Large
and heavy support only each other. No rule can establish either one, so
`certain` has no answer about them. Bright is open, since a blue
car need not be bright.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/beetle-cycle-md.md
node bin/eyemind.js --explain examples/beetle-cycle-md.md
node bin/eyemind.js --prove-and-check --to md examples/beetle-cycle-md.md
```

Remove the rule from bright to visible. The loop cannot replace that
missing link, and visible is no longer certain.

The expectations on the page describe the original, so one of them now
fails and stops the run. Delete that section to see the new answers.
