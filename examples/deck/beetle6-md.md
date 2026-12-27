# Beetle with impossible alternatives in Logic Markdown

*Ruling out beautiful cars eliminates blue and pretty in succession, so the beetle must be green and nice.*

[beetle6-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle6-md.md) · [binary-cases.md](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/binary-cases.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle6-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle6-md.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle6-md.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle6-md) · [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/beetle6-n3)

## The question

Every car is green or blue. Green things are nice or pretty, and blue and
pretty things are beautiful. Cars cannot be beautiful. Does it follow that
the beetle is nice? Which properties does the beetle have?

## Historical background

The disjunctive syllogism is a classical inference pattern. Modern natural
deduction can express it by examining the alternatives and ruling out an
inconsistent one. Here an impossibility travels back through a chain of
consequences before the program eliminates either alternative.
[Gentzen, Untersuchungen über das logische Schließen I](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## What we tell eyemind

The shared document [binary-cases.md](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/binary-cases.md) holds the general rules.
Here one rule says that every car is green or blue and another
that no car is beautiful. The relation `denied` records what is ruled out.
A missing row would not be enough to rule anything out.

```markdown
<!-- Ruling out beautiful cars eliminates blue and pretty in succession, so the
     beetle must be green and nice.
     See https://en.wikipedia.org/wiki/Disjunctive_syllogism
     Run with shared/binary-cases.md. -->

# Beetle with impossible alternatives

A car cannot be beautiful here. Can we use that information twice, first
to settle the colour and then to settle a property of that colour?

## Facts

### car

| Vehicle |
| --- |
| beetle |

### fork

| Vehicle | If | First alternative | Second alternative |
| --- | --- | --- | --- |
| beetle | green | nice | pretty |

### leads

| Vehicle | If | Then |
| --- | --- | --- |
| beetle | blue | beautiful |
| beetle | pretty | beautiful |

## Rules

### either(?car, green, blue)

- car(?car)

### denied(?car, beautiful)

- car(?car)

## Questions

- holds(beetle, nice)
- holds(?vehicle, ?property)

## Expectations

- [x] holds(beetle, nice)
- [x] holds(beetle, green)
- [ ] holds(beetle, blue)
- [ ] holds(beetle, pretty)
```

## What eyemind concludes

```text
### holds(beetle, nice)

Yes.

### holds(?vehicle, ?property)

| vehicle | property |
| --- | --- |
| beetle | green |
| beetle | nice |
```

## What the proof establishes

The verdict is **checked**. Denying beauty rules out blue, so the Beetle
is green. Green opens the choice between nice and pretty, and the same
denial rules out pretty. Nice remains.

## Try it

```sh
node bin/eyemind.js examples/beetle6-md.md examples/shared/binary-cases.md
node bin/eyemind.js --explain examples/beetle6-md.md examples/shared/binary-cases.md
node bin/eyemind.js --prove-and-check examples/beetle6-md.md examples/shared/binary-cases.md
```

Remove the rule for `denied`. Neither elimination can start, and the
expectations for nice and green fail.
