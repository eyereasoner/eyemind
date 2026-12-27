# Beetle and two guarantees in Logic Markdown

*Both colours guarantee beauty and visibility through different chains of properties.*

[beetle-general-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-general-md.md) · [binary-cases.md](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/binary-cases.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-general-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-general-md.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-general-md.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-general-md) · [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/beetle-general-n3)

## The question

Can we tell whether the Beetle is beautiful and visible without knowing its colour?

## Historical background

Gentzen’s natural deduction in 1935 gave disjunction an elimination
rule. A conclusion reached from both alternatives survives the split.
The survey [Automated Reasoning](https://plato.stanford.edu/entries/reasoning-automated/) describes these rules. Here the two routes to beauty
even have different lengths.

## What we tell eyemind

The shared document [binary-cases.md](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/binary-cases.md) holds the general rules.
This page needs only tables and a question. Green reaches beauty
through nice, and blue reaches it directly.

```markdown
<!-- Both colours guarantee beauty and visibility through different chains of
     properties.
     Run with shared/binary-cases.md. -->

# Beetle and two guarantees

Does every colour lead to the same two properties, even if one route takes
an extra step?

## Facts

### either

| Vehicle | First alternative | Second alternative |
| --- | --- | --- |
| beetle | green | blue |

### leads

| Vehicle | If | Then |
| --- | --- | --- |
| beetle | green | nice |
| beetle | nice | beautiful |
| beetle | blue | beautiful |
| beetle | green | visible |
| beetle | blue | visible |

## Questions

- holds(?vehicle, ?property)

## Expectations

- [x] holds(beetle, beautiful)
- [x] holds(beetle, visible)
- [ ] holds(beetle, nice)
- [ ] holds(beetle, green)
- [ ] holds(beetle, blue)
```

## What eyemind concludes

```text
### holds(?vehicle, ?property)

| vehicle | property |
| --- | --- |
| beetle | beautiful |
| beetle | visible |
```

## What the proof establishes

The verdict is **checked**. Beauty and visibility hold for either colour.
Nice holds only if the car is green, so it stays out of the answer.

## Try it

```sh
node bin/eyemind.js examples/beetle-general-md.md examples/shared/binary-cases.md
node bin/eyemind.js --explain examples/beetle-general-md.md examples/shared/binary-cases.md
node bin/eyemind.js --prove-and-check examples/beetle-general-md.md examples/shared/binary-cases.md
```

Remove the row that leads from nice to beautiful. Visibility survives,
and the expectation for beauty fails.
