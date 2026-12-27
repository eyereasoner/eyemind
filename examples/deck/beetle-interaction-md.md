# Beetle and a shared alternative in Logic Markdown

*Two alternatives share green, so the car must be green or eligible for an inspection.*

[beetle-interaction-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-interaction-md.md) · [binary-cases.md](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/binary-cases.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-interaction-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-interaction-md.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-interaction-md.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-interaction-md) · [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/beetle-interaction-n3)

## The question

Can two alternatives together imply a third pair?

## Historical background

The case analysis found in Gentzen’s 1935 natural deduction is
described in [Automated Reasoning](https://plato.stanford.edu/entries/reasoning-automated/). Here the same case occurs in two premises, which
allows a short argument without listing combinations of colours and patterns.

## What we tell eyemind

The shared document [binary-cases.md](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/binary-cases.md) holds the general rules.
Both rows of `either` mention green. The row of `joint` needs blue
and striped together.

```markdown
<!-- Two alternatives share green, so the car must be green or eligible for an
     inspection.
     Run with shared/binary-cases.md. -->

# Beetle and a shared alternative

If the car is not green, what must the two rows agree on? Read the answer
as an inclusive choice.

## Facts

### either

| Vehicle | First alternative | Second alternative |
| --- | --- | --- |
| beetle | green | blue |
| beetle | green | striped |

### joint

| Vehicle | If | And | Then |
| --- | --- | --- | --- |
| beetle | blue | striped | inspect |

## Questions

- either(beetle, green, inspect)
- holds(?vehicle, ?property)

## Expectations

- [ ] holds(beetle, green)
- [ ] holds(beetle, inspect)
- [ ] holds(beetle, striped)
- [x] either(beetle, green, inspect)
```

## What eyemind concludes

```text
### either(beetle, green, inspect)

Yes.

### holds(?vehicle, ?property)

No answers.
```

## What the proof establishes

The verdict is **checked**. If the car is not green, it is both blue and
striped, which calls for an inspection. The answer is a pair. Neither
half of it is established alone.

## Try it

```sh
node bin/eyemind.js examples/beetle-interaction-md.md examples/shared/binary-cases.md
node bin/eyemind.js --explain examples/beetle-interaction-md.md examples/shared/binary-cases.md
node bin/eyemind.js --prove-and-check examples/beetle-interaction-md.md examples/shared/binary-cases.md
```

Delete the row with striped from `either`. The remaining pair cannot
establish the first answer, and its expectation fails.
