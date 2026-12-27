# Beetle and a recovered conclusion in Logic Markdown

*Each colour guarantees inspection across both finishes, resolving the original open question.*

[beetle-covered-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-covered-md.md) · [binary-cases.md](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/binary-cases.md) · [covered-cases.md](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/covered-cases.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-covered-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-covered-md.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-covered-md.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-covered-md) · [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/beetle-covered-n3)

## The question

Can we recover the missing conclusion without choosing a colour or a finish?

## Historical background

Gentzen’s natural deduction in 1935 gave a rule for reasoning by cases.
A premise common to both cases can remain in force while we examine
each alternative. Here we keep the colour fixed as we consider the
two finishes, then use the resulting implication for each colour.
[Automated Reasoning, Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/reasoning-automated/)

## What we tell eyemind

The shared document [binary-cases.md](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/binary-cases.md) holds the general rules.
A second document, [covered-cases.md](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/covered-cases.md), keeps one
colour fixed while it compares the finishes. Markdown files given
together form one program.

```markdown
<!-- Each colour guarantees inspection across both finishes, resolving the
     original open question.
     Run with shared/binary-cases.md shared/covered-cases.md. -->

# Beetle and a recovered conclusion

Keep one colour fixed while checking both finishes. Repeat for the other
colour. Can we now settle the inspection question?

## Facts

### either

| Vehicle | First alternative | Second alternative |
| --- | --- | --- |
| beetle | green | blue |
| beetle | matte | glossy |

### joint

| Vehicle | If | And | Then |
| --- | --- | --- | --- |
| beetle | green | matte | inspect |
| beetle | green | glossy | inspect |
| beetle | blue | matte | inspect |
| beetle | blue | glossy | inspect |

## Rules

### unresolved(?car, inspect)

- either(?car, green, blue)
- not holds(?car, inspect)
- not denied(?car, inspect)

## Questions

- unresolved(beetle, inspect)
- holds(?vehicle, ?property)

## Expectations

- [x] holds(beetle, inspect)
- [ ] holds(beetle, green)
- [ ] holds(beetle, matte)
- [ ] unresolved(beetle, inspect)
- [ ] denied(beetle, inspect)
```

## What eyemind concludes

```text
### unresolved(beetle, inspect)

No.

### holds(?vehicle, ?property)

| vehicle | property |
| --- | --- |
| beetle | inspect |
```

## What the proof establishes

The verdict is **checked**. Green requires inspection for either finish,
and so does blue. Inspection follows with the colour and the finish
both open.

## Try it

```sh
node bin/eyemind.js examples/beetle-covered-md.md examples/shared/binary-cases.md examples/shared/covered-cases.md
node bin/eyemind.js --explain examples/beetle-covered-md.md examples/shared/binary-cases.md examples/shared/covered-cases.md
node bin/eyemind.js --prove-and-check examples/beetle-covered-md.md examples/shared/binary-cases.md examples/shared/covered-cases.md
```

Leave out `examples/shared/covered-cases.md`. The question is open again,
and the expectations report it.
