# Beetle in Logic Markdown

*A car is green or blue, and proof by cases shows that the beetle is beautiful.*

[beetle-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-md) · [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/beetle-n3) · [Logical English](https://eyereasoner.github.io/eyemind/examples/deck/beetle-en-le)

## The question

The beetle is a car, and every car is green or blue. Green things are
beautiful, and blue things are beautiful. Is the beetle beautiful?

## Intuitive answer

Yes, whatever its colour. If it is green, it is beautiful. If it is blue, it is beautiful as well. So you need not go
outside to look.

eyemind reasons in the same way. It does not guess a colour. It follows both possibilities and keeps what is true in each of
them. That the car is beautiful is certain, and that it is green is not.

## Historical background

Proof by cases became an explicit inference rule in Gerhard Gentzen's 1935
natural deduction. In this example both colours lead to the same conclusion,
which makes the rule visible in a single split.
[Gentzen, Untersuchungen über das logische Schließen I](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## What we tell eyemind

The rule `green(?car) or blue(?car)` keeps both possibilities open. Each
colour has a rule that makes the car beautiful. The question asks what is
certain without asking which colour the car has.

```markdown
<!-- A car is green or blue, and proof by cases shows that the beetle is
     beautiful.
     See https://en.wikipedia.org/wiki/Disjunction_elimination -->

# Beetle

Green would make the Beetle beautiful. So would blue. Can we prove beauty
and leave the colour open?

## Facts

- car(beetle)

## Rules

One of the two holds, and nobody says which.

### green(?car) or blue(?car) if

- car(?car)

Each colour is enough.

### beautiful(?car) if

- green(?car)

### beautiful(?car) if

- blue(?car)

## Questions

- certain beautiful(?car)
- open green(?car)

## Checks

Every car is beautiful, and no colour is settled. So the proof needs both cases.

### car(?car) only if

- certain beautiful(?car)
- not certain green(?car)
- not certain blue(?car)

## Expectations

- [x] certain beautiful(beetle)
- [ ] certain green(beetle)
- [ ] certain blue(beetle)
```

## What eyemind concludes

```text
### certain beautiful(?car)

- certain beautiful(beetle)

### open green(?car)

- open green(beetle): beautiful(beetle), blue(beetle), never green(beetle)
```

The page also has a check, which looks at the result in a second way:

```text
- [x] car(?car): holds for 1 answer, shares only car
```

## What the proof establishes

Beauty holds in every case. The two empty boxes confirm that neither colour
is certain, and the second answer describes a beautiful car that is not green.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/beetle-md.md
node bin/eyemind.js --explain examples/beetle-md.md
node bin/eyemind.js --prove-and-check --to md examples/beetle-md.md
```

Remove the rule that makes a blue car beautiful. Green alone no longer
covers both cases, so the first expectation fails.
