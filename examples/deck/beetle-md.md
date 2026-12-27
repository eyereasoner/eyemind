# Beetle in Logic Markdown

*A car is green or blue, and proof by cases shows that the beetle is beautiful.*

[beetle-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-md.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-md.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-md) · [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/beetle-n3)

## The question

The beetle is a car, and every car is green or blue. Green things are
beautiful, and blue things are beautiful. Is the beetle beautiful?

## Historical background

Proof by cases became an explicit inference rule in Gerhard Gentzen's 1935
natural deduction. In this example both colours lead to the same conclusion,
which makes the rule visible in a single split.
[Gentzen, Untersuchungen über das logische Schließen I](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## What we tell eyemind

The car gets one row per colour in the table `leads`. The rule for
`holds` asks both alternatives to lead to the same property. It never
asks which colour the car has.

```markdown
<!-- A car is green or blue, and proof by cases shows that the beetle is
     beautiful.
     See https://en.wikipedia.org/wiki/Disjunction_elimination -->

# Beetle

Green would make the Beetle beautiful. So would blue. Can we prove beauty
and leave the colour open?

## Facts

### car

| Vehicle |
| --- |
| beetle |

### leads

| Vehicle | If | Then |
| --- | --- | --- |
| beetle | green | beautiful |
| beetle | blue | beautiful |

## Rules

### either(?car, green, blue)

- car(?car)

### holds(?car, ?property)

- either(?car, ?first, ?second)
- leads(?car, ?first, ?property)
- leads(?car, ?second, ?property)

## Questions

- holds(?vehicle, ?property)

## Expectations

- [x] holds(beetle, beautiful)
- [ ] holds(beetle, green)
- [ ] holds(beetle, blue)
```

## What eyemind concludes

```text
### holds(?vehicle, ?property)

| vehicle | property |
| --- | --- |
| beetle | beautiful |
```

## What the proof establishes

The verdict is **checked**. Beauty follows from the choice and both rows
of `leads`. The two empty boxes confirm that neither colour was derived.

## Try it

```sh
node bin/eyemind.js examples/beetle-md.md
node bin/eyemind.js --explain examples/beetle-md.md
node bin/eyemind.js --prove-and-check examples/beetle-md.md
```

Remove the row that leads from blue to beautiful. Green alone no longer
covers both cases, so the first expectation fails.
