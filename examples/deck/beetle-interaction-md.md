# Beetle and a shared alternative in Logic Markdown

*Two alternatives share green, so the car must be green or eligible for an inspection.*

[beetle-interaction-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-interaction-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-interaction-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-interaction-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-interaction-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-interaction-md) · [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/beetle-interaction-n3) · [Logical English](https://eyereasoner.github.io/eyemind/examples/deck/beetle-interaction-en-le) · [Logic Script](https://eyereasoner.github.io/eyemind/examples/deck/beetle-interaction)

## The question

Can two alternatives together imply a third pair?

## Intuitive answer

Yes. Picture the car without green. The first choice then makes it blue and the second one makes it striped, and blue
with stripes means an inspection. So the car is green, or it is inspected. Neither of the two is certain by itself,
but the pair is.

## Historical background

The case analysis found in Gentzen’s 1935 natural deduction is
described in [Automated Reasoning](https://plato.stanford.edu/entries/reasoning-automated/). Here the same case occurs in two premises,
which allows a short argument about colours and patterns.

## What we tell eyemind

The car is green or blue, and green or striped. Blue and striped together
require an inspection. We call a car accounted for when it is green or
inspected, and ask whether this one is.

```markdown
<!-- Two alternatives share green, so the car must be green or eligible for an
     inspection. -->

# Beetle and a shared alternative

If the car is not green, what must the two choices agree on? Read each of
them as an inclusive choice.

## Facts

- car(beetle)

## Rules

One of the two holds, and nobody says which.

### green(?car) or blue(?car) if

- car(?car)

### green(?car) or striped(?car) if

- car(?car)

A blue car with stripes needs an inspection.

### inspect(?car) if

- blue(?car)
- striped(?car)

A green car and an inspected one are both accounted for.

### accounted_for(?car) if

- green(?car)

### accounted_for(?car) if

- inspect(?car)

## Questions

- certain accounted_for(?car)
- open green(?car)
- open inspect(?car)

## Checks

Every car is accounted for, and neither reason is settled.

### car(?car) only if

- certain accounted_for(?car)
- not certain green(?car)
- not certain inspect(?car)

## Expectations

- [x] certain accounted_for(beetle)
- [ ] certain green(beetle)
- [ ] certain inspect(beetle)
- [ ] certain striped(beetle)
```

## What eyemind concludes

```text
### certain accounted\_for(?car)

- certain accounted\_for(beetle)

### open green(?car)

- open green(beetle): accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle)

### open inspect(?car)

- open inspect(beetle): accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle)
```

The page also has a check, which looks at the result in a second way:

```text
- [x] car(?car): holds for 1 answer, shares only car
```

## What the proof establishes

The car is accounted for either way. If it is not green, it is both blue and
striped, and the inspection follows. The inspection alone stays open, because a
green car can satisfy both choices without stripes.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/beetle-interaction-md.md
node bin/eyemind.js --explain examples/beetle-interaction-md.md
node bin/eyemind.js --prove-and-check --to md examples/beetle-interaction-md.md
```

Let the second choice be red or striped instead of green or striped. The
two choices lose their common alternative, and nothing is certain about the
inspection or its account.

The expectations on the page describe the original, so one of them now
fails and stops the run. Delete that section to see the new answers.
