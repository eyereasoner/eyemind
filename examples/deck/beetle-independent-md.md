# Beetle and 256 cars in Logic Markdown

*Each of 256 cars needs inspection regardless of its colour, with a separate pair per car.*

[beetle-independent-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-independent-md.md) · [binary-cases.md](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/binary-cases.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-independent-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-independent-md.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-independent-md.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-independent-md) · [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/beetle-independent-n3)

## The question

How much work is recorded when the same uncertainty occurs on 256 cars?

## Historical background

[Krom’s 1967 procedure](https://en.wikipedia.org/wiki/2-satisfiability) showed how binary clauses can be processed by combining
pairs. This fleet illustrates a further simplification. Facts about
different cars have no common proposition on which to resolve.

## What we tell eyemind

The shared document [binary-cases.md](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/binary-cases.md) holds the general rules.
The table lists 256 cars. Three rules give every car the same choice and
the same two consequences. The excerpt leaves out most rows.

```markdown
<!-- Each of 256 cars needs inspection regardless of its colour, with a
     separate pair per car.
     Run with shared/binary-cases.md. -->

# Beetle and 256 cars

Can we issue inspection orders for the whole fleet without recording a
single colour? Each number identifies one car.

## Facts

### car

| Vehicle |
| --- |
| 1 |
| 2 |
| 3 |
…
| 256 |

## Rules

### either(?car, green, blue)

- car(?car)

### leads(?car, green, inspect)

- car(?car)

### leads(?car, blue, inspect)

- car(?car)

## Questions

- holds(?vehicle, ?property)

## Expectations

- [x] holds(1, inspect)
- [x] holds(256, inspect)
- [ ] holds(1, blue)
- [ ] holds(256, green)
```

## What eyemind concludes

These are the first three rows of the answer and the last one.

```text
### holds(?vehicle, ?property)

| vehicle | property |
| --- | --- |
| 1 | inspect |
| 2 | inspect |
| 3 | inspect |
| 256 | inspect |
```

## What the proof establishes

The verdict is **checked**. The check report counts 2,816 steps, which is
eleven per car. Every rule keeps the same car throughout, so no step
combines two cars.

## Try it

```sh
node bin/eyemind.js examples/beetle-independent-md.md examples/shared/binary-cases.md
node bin/eyemind.js --explain examples/beetle-independent-md.md examples/shared/binary-cases.md
node bin/eyemind.js --prove-and-check examples/beetle-independent-md.md examples/shared/binary-cases.md
```

Keep only the first three rows of the table and delete the two
expectations for car 256. The answer has three inspections and no colours.
