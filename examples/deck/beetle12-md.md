# Beetle with nested alternatives in Logic Markdown

*Recursive proof by cases covers blue and all eight leaves of the green branch to show that the beetle is beautiful.*

[beetle12-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle12-md.md) · [binary-cases.md](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/binary-cases.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle12-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle12-md.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle12-md.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle12-md) · [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/beetle12-n3)

## The question

The beetle is a car, so it is green or blue. Blue entails beauty. Green
leads to nice or pretty, and each of those branches twice more. Does every
possible case entail beauty?

## Historical background

Gentzen's natural deduction made proof by cases an explicit rule. The
subproofs under each case can themselves use that rule. The beetle example
builds this nesting into its data and checks the conclusion down to the
terminal alternatives.
[Gentzen, Untersuchungen über das logische Schließen I](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## What we tell eyemind

The shared document [binary-cases.md](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/binary-cases.md) holds the general rules.
Each row of `fork` gives a condition and its two possible consequences.
A guarantee moves up a fork when both children have it.

```markdown
<!-- Recursive proof by cases covers blue and all eight leaves of the green
     branch to show that the beetle is beautiful.
     See https://en.wikipedia.org/wiki/Disjunction_elimination
     Run with shared/binary-cases.md. -->

# Beetle with nested alternatives

Blue leads straight to beauty. Green opens a tree of choices. Does every
path lead to beauty?

## Facts

### car

| Vehicle |
| --- |
| beetle |

### fork

| Vehicle | If | First alternative | Second alternative |
| --- | --- | --- | --- |
| beetle | green | nice | pretty |
| beetle | pretty | pretty1 | pretty2 |
| beetle | nice | nice1 | nice2 |
| beetle | pretty1 | pretty11 | pretty12 |
| beetle | pretty2 | pretty21 | pretty22 |
| beetle | nice1 | nice11 | nice12 |
| beetle | nice2 | nice21 | nice22 |

### leads

| Vehicle | If | Then |
| --- | --- | --- |
| beetle | pretty11 | beautiful |
| beetle | pretty12 | beautiful |
| beetle | pretty21 | beautiful |
| beetle | pretty22 | beautiful |
| beetle | nice11 | beautiful |
| beetle | nice12 | beautiful |
| beetle | nice21 | beautiful |
| beetle | nice22 | beautiful |
| beetle | blue | beautiful |

## Rules

### either(?car, green, blue)

- car(?car)

## Questions

- holds(?vehicle, ?property)

## Expectations

- [x] holds(beetle, beautiful)
- [ ] holds(beetle, green)
- [ ] holds(beetle, nice)
- [ ] holds(beetle, pretty)
```

## What eyemind concludes

```text
### holds(?vehicle, ?property)

| vehicle | property |
| --- | --- |
| beetle | beautiful |
```

## What the proof establishes

The verdict is **checked**. Seven forks carry the guarantee from eight
leaves back to green, and blue leads to beauty directly. No colour or
intermediate quality is established along the way.

## Try it

```sh
node bin/eyemind.js examples/beetle12-md.md examples/shared/binary-cases.md
node bin/eyemind.js --explain examples/beetle12-md.md examples/shared/binary-cases.md
node bin/eyemind.js --prove-and-check examples/beetle12-md.md examples/shared/binary-cases.md
```

Delete the row that leads from nice22 to beautiful. Its sibling still
leads to beauty, but their parent loses the guarantee and the first
expectation fails.
