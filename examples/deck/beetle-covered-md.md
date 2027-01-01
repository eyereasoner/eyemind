# Beetle and all four corners in Logic Markdown

*Every combination of colour and finish leads to an inspection, which is certain although both stay open.*

[beetle-covered-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-covered-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-covered-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-covered-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-covered-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-covered-md) · [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/beetle-covered-n3) · [Logical English](https://eyereasoner.github.io/eyemind/examples/deck/beetle-covered-en-le) · [Logic Script](https://eyereasoner.github.io/eyemind/examples/deck/beetle-covered)

## The question

Every combination of colour and finish now requires an inspection. Can we
settle the question without choosing a colour or a finish?

## Intuitive answer

Yes. Try to find a car that escapes: green and matte, green and glossy, blue and matte, blue and glossy. Each of them
has to be inspected, and there is no fifth. So the inspection is certain, and nobody needs to look at the car.

## Historical background

Gentzen’s natural deduction in 1935 gave a rule for reasoning by cases.
A premise common to both cases can remain in force while we examine
each alternative. One can keep the colour fixed while looking at the
two finishes, and then do the same for the other colour.
[Automated Reasoning, Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/reasoning-automated/)

## What we tell eyemind

This is the program of [the missing corner](https://eyereasoner.github.io/eyemind/examples/deck/beetle-limit-md) with one more rule.
Every cell in the table gives the same requirement.

| Colour | Matte | Glossy |
| --- | --- | --- |
| Green | Inspection | Inspection |
| Blue | Inspection | Inspection |

```markdown
<!-- Every combination of colour and finish leads to an inspection, which is
     certain although both stay open. -->

# Beetle and all four corners

The fourth combination now requires an inspection too. Can we settle the
question without looking at the car?

## Facts

- car(beetle)

## Rules

One of the two holds, and nobody says which.

### green(?car) or blue(?car) if

- car(?car)

### matte(?car) or glossy(?car) if

- car(?car)

Every colour and every finish.

### inspect(?car) if

- green(?car)
- matte(?car)

### inspect(?car) if

- green(?car)
- glossy(?car)

### inspect(?car) if

- blue(?car)
- matte(?car)

### inspect(?car) if

- blue(?car)
- glossy(?car)

## Questions

- certain inspect(?car)
- open inspect(?car)
- open green(?car)

## Checks

Every car needs an inspection, and neither choice is settled.

### car(?car) only if

- certain inspect(?car)
- not certain green(?car)
- not certain matte(?car)

## Expectations

- [x] certain inspect(beetle)
- [ ] certain green(beetle)
- [ ] certain matte(beetle)
```

## What eyemind concludes

```text
### certain inspect(?car)

- certain inspect(beetle)

### open inspect(?car)

No answers.

### open green(?car)

- open green(beetle): blue(beetle), never green(beetle)
```

The page also has a check, which looks at the result in a second way:

```text
- [x] car(?car): holds for 1 answer, shares only car
```

## What the proof establishes

The proof supposes that no inspection is needed. With each of the four rules
that excludes one combination of colour and finish. No combination is left,
so the inspection is certain and the second question has no answer. The
colour stays open.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/beetle-covered-md.md
node bin/eyemind.js --explain examples/beetle-covered-md.md
node bin/eyemind.js --prove-and-check --to md examples/beetle-covered-md.md
```

Delete just the rule for a blue and glossy car. That car escapes the
inspection, and the question is open again.

The expectations on the page describe the original, so one of them now
fails and stops the run. Delete that section to see the new answers.
