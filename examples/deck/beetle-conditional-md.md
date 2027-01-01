# Beetle and conditional choices in Logic Markdown

*Three vehicles need inspection, even when two checks must be combined within a single case.*

[beetle-conditional-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-conditional-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-conditional-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-conditional-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-conditional-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-conditional-md) · [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/beetle-conditional-n3) · [Logical English](https://eyereasoner.github.io/eyemind/examples/deck/beetle-conditional-en-le) · [Logic Script](https://eyereasoner.github.io/eyemind/examples/deck/beetle-conditional)

## The question

Does the Beetle need inspection when its colour determines the test?
What about a van whose test depends on both colour and finish?
And what if a truck needs two checks together?

## Intuitive answer

All three vehicles need an inspection, although we cannot say which test it will be. Whatever the Beetle's colour is,
some test follows. For the van every combination of colour and finish leads to a test. The truck needs two checks at
once, and in every combination both of them arrive together.

## Historical background

Gentzen’s 1935 account of natural deduction lets an argument use
a temporary assumption and retain an implication when the assumption
is discharged. Here green is the condition under which we can reason
about matte and glossy. It stays in the conclusion of that argument
as the premise of an implication.
[Automated Reasoning, Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/reasoning-automated/)

## What we tell eyemind

Every vehicle is green or blue. The Beetle is a compact car, and its colour
decides which finishes there are and which test it needs. Each test calls
for an inspection.

For the van, the two tests alternate. Read across either row or down
either column and you will find both tests.

| Van | Matte | Glossy |
| --- | --- | --- |
| Green | Paint test | Coating test |
| Blue | Coating test | Paint test |

A blue truck always needs inspection. A green truck can be matte or
glossy. Matte calls for texture and thickness checks, glossy for shine
and adhesion checks. Each complete pair requires inspection. Neither
check alone suffices.

```markdown
<!-- Three vehicles need inspection, even when two checks must be combined
     within a single case. -->

# Beetle and conditional choices

The compact Beetle needs one test per colour. The van needs different tests
in adjacent cells of its colour and finish table. The truck needs two
checks together. Which vehicles must we inspect?

## Facts

- kind(beetle, compact)
- kind(van, van)
- kind(truck, truck)

## Rules

One of the two holds, and nobody says which.

### green(?vehicle) or blue(?vehicle) if

- kind(?vehicle, ?kind)

### matte(?vehicle) or glossy(?vehicle) if

- kind(?vehicle, van)

The finishes of a compact car depend on its colour, and so does the test.

### matte(?vehicle) or glossy(?vehicle) if

- kind(?vehicle, compact)
- green(?vehicle)

### metallic(?vehicle) or pearl(?vehicle) if

- kind(?vehicle, compact)
- blue(?vehicle)

### paint_test(?vehicle) if

- kind(?vehicle, compact)
- green(?vehicle)
- matte(?vehicle)

### paint_test(?vehicle) if

- kind(?vehicle, compact)
- green(?vehicle)
- glossy(?vehicle)

### coating_test(?vehicle) if

- kind(?vehicle, compact)
- blue(?vehicle)
- metallic(?vehicle)

### coating_test(?vehicle) if

- kind(?vehicle, compact)
- blue(?vehicle)
- pearl(?vehicle)

For a van the two tests alternate.

### paint_test(?vehicle) if

- kind(?vehicle, van)
- green(?vehicle)
- matte(?vehicle)

### coating_test(?vehicle) if

- kind(?vehicle, van)
- green(?vehicle)
- glossy(?vehicle)

### coating_test(?vehicle) if

- kind(?vehicle, van)
- blue(?vehicle)
- matte(?vehicle)

### paint_test(?vehicle) if

- kind(?vehicle, van)
- blue(?vehicle)
- glossy(?vehicle)

Each of these tests calls for an inspection.

### inspect(?vehicle) if

- paint_test(?vehicle)

### inspect(?vehicle) if

- coating_test(?vehicle)

A truck needs two checks at once, unless it is blue.

### inspect(?vehicle) if

- kind(?vehicle, truck)
- blue(?vehicle)

### matte(?vehicle) or glossy(?vehicle) if

- kind(?vehicle, truck)
- green(?vehicle)

### texture(?vehicle) if

- kind(?vehicle, truck)
- green(?vehicle)
- matte(?vehicle)

### thickness(?vehicle) if

- kind(?vehicle, truck)
- green(?vehicle)
- matte(?vehicle)

### inspect(?vehicle) if

- texture(?vehicle)
- thickness(?vehicle)

### shine(?vehicle) if

- kind(?vehicle, truck)
- green(?vehicle)
- glossy(?vehicle)

### adhesion(?vehicle) if

- kind(?vehicle, truck)
- green(?vehicle)
- glossy(?vehicle)

### inspect(?vehicle) if

- shine(?vehicle)
- adhesion(?vehicle)

## Questions

- certain inspect(?vehicle)
- open coating_test(?vehicle)

## Checks

No vehicle of any kind is forgotten, and no colour is settled.

### kind(?vehicle, ?kind) only if

- certain inspect(?vehicle)
- not certain green(?vehicle)
- not certain blue(?vehicle)

## Expectations

- [x] certain inspect(beetle)
- [x] certain inspect(van)
- [x] certain inspect(truck)
- [ ] certain paint_test(beetle)
- [ ] certain coating_test(beetle)
- [ ] certain texture(truck)
- [ ] certain coating_test(van)
- [ ] open coating_test(truck)
```

## What eyemind concludes

```text
### certain inspect(?vehicle)

- certain inspect(beetle)
- certain inspect(truck)
- certain inspect(van)

### open coating\_test(?vehicle)

- open coating\_test(beetle): green(beetle), inspect(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never coating\_test(beetle)
- open coating\_test(van): green(van), inspect(van), matte(van), paint\_test(van), never blue(van), never coating\_test(van), never glossy(van)
```

The page also has a check, which looks at the result in a second way:

```text
- [x] kind(?vehicle, ?kind): holds for 3 answers, shares only kind
```

## What the proof establishes

All three inspections are certain. Naming a specific test would go beyond
the evidence. A green and matte car needs no coating test, whether it is the
Beetle or the van. The truck has no coating test in any rule, so it does
not appear there.

For the truck, both checks of a pair follow from the same colour and finish.
In every case with a green truck one complete pair is present.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/beetle-conditional-md.md
node bin/eyemind.js --explain examples/beetle-conditional-md.md
node bin/eyemind.js --prove-and-check --to md examples/beetle-conditional-md.md
```

Swap thickness and adhesion between the two finishes of the truck. Each
finish still calls for two checks, but neither gives a complete pair. Only
the truck’s inspection is no longer certain.

The expectations on the page describe the original, so one of them now
fails and stops the run. Delete that section to see the new answers.
