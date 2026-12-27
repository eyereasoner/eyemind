# Beetle and explicit exclusions in Logic Markdown

*An explicit exclusion eliminates blue and then pretty, leaving green and nice.*

[beetle-resolution-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-resolution-md.md) · [binary-cases.md](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/binary-cases.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-resolution-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-resolution-md.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-resolution-md.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-resolution-md) · [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/beetle-resolution-n3)

## The question

How does ruling out beauty settle two successive choices?

## Historical background

The resolution principle described by Robinson in 1965 also works
when one premise contains a single literal. The account in [Automated Reasoning](https://plato.stanford.edu/entries/reasoning-automated/)
explains why removing the complementary pair leaves a valid conclusion.
Here that step applies to colours and then to qualities.

## What we tell eyemind

The shared document [binary-cases.md](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/binary-cases.md) holds the general rules.
The table `denied` rules out beauty. This is a statement in its own
right, separate from the absence of a row.

```markdown
<!-- An explicit exclusion eliminates blue and then pretty, leaving green and
     nice.
     Run with shared/binary-cases.md. -->

# Beetle and explicit exclusions

The last table explicitly rules out beauty. Which other properties does
that rule out, and which does it establish?

## Facts

### either

| Vehicle | First alternative | Second alternative |
| --- | --- | --- |
| beetle | green | blue |

### fork

| Vehicle | If | First alternative | Second alternative |
| --- | --- | --- | --- |
| beetle | green | nice | pretty |

### leads

| Vehicle | If | Then |
| --- | --- | --- |
| beetle | blue | beautiful |
| beetle | pretty | beautiful |

### denied

| Vehicle | Ruled out |
| --- | --- |
| beetle | beautiful |

## Questions

- holds(?vehicle, ?property)
- denied(?vehicle, ?property)

## Expectations

- [x] holds(beetle, green)
- [x] holds(beetle, nice)
- [ ] holds(beetle, beautiful)
- [ ] holds(beetle, pretty)
- [ ] holds(beetle, blue)
- [x] denied(beetle, blue)
- [x] denied(beetle, pretty)
```

## What eyemind concludes

```text
### holds(?vehicle, ?property)

| vehicle | property |
| --- | --- |
| beetle | green |
| beetle | nice |

### denied(?vehicle, ?property)

| vehicle | property |
| --- | --- |
| beetle | beautiful |
| beetle | blue |
| beetle | pretty |
```

## What the proof establishes

The verdict is **checked**. Blue and pretty would both imply beauty, so
both are denied. That leaves green, and then nice.

## Try it

```sh
node bin/eyemind.js examples/beetle-resolution-md.md examples/shared/binary-cases.md
node bin/eyemind.js --explain examples/beetle-resolution-md.md examples/shared/binary-cases.md
node bin/eyemind.js --prove-and-check examples/beetle-resolution-md.md examples/shared/binary-cases.md
```

Delete the row of `denied` and keep its header. The colour and the quality
are both open again, and the first expectation fails.
