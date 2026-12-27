# Beetle and conditional choices in Logic Markdown

*Three vehicles need inspection, even when two checks must be combined within a single case.*

[beetle-conditional-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-conditional-md.md) · [binary-cases.md](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/binary-cases.md) · [covered-cases.md](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/covered-cases.md) · [joint-effects.md](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/joint-effects.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-conditional-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-conditional-md.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-conditional-md.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-conditional-md) · [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/beetle-conditional-n3)

## The question

Does the Beetle need inspection when its colour determines the test?
What about a van whose test depends on both colour and finish?
And what if a truck needs two checks together?

## Historical background

Gentzen’s 1935 account of natural deduction lets an argument use
a temporary assumption and retain an implication when the assumption
is discharged. Here green is the condition under which we can reason
about matte and glossy. It stays in the conclusion of that argument
as the premise of an implication.
[Automated Reasoning, Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/reasoning-automated/)

## What we tell eyemind

The shared document [binary-cases.md](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/binary-cases.md) holds the general rules.
Two more documents compare the finishes for one colour
([covered-cases.md](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/covered-cases.md)) and combine intermediate results
([joint-effects.md](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/joint-effects.md)). The table `caseTarget` names the
result to look for. A cell such as `paint test` is ordinary text.

```markdown
<!-- Three vehicles need inspection, even when two checks must be combined
     within a single case.
     Run with shared/binary-cases.md shared/covered-cases.md shared/joint-effects.md. -->

# Beetle and conditional choices

The Beetle needs one test per colour. The van needs different tests in
adjacent cells of its colour and finish table. The truck needs two checks
together. Which vehicles must we inspect?

## Facts

### either

| Vehicle | First alternative | Second alternative |
| --- | --- | --- |
| beetle | green | blue |
| van | green | blue |
| van | matte | glossy |
| truck | green | blue |

### fork

| Vehicle | If | First alternative | Second alternative |
| --- | --- | --- | --- |
| beetle | green | matte | glossy |
| beetle | blue | metallic | pearl |
| truck | green | matte | glossy |

### joint

| Vehicle | If | And | Then |
| --- | --- | --- | --- |
| beetle | green | matte | paint test |
| beetle | glossy | green | paint test |
| beetle | blue | metallic | coating test |
| beetle | blue | pearl | coating test |
| van | green | matte | paint test |
| van | green | glossy | coating test |
| van | blue | matte | coating test |
| van | blue | glossy | paint test |
| truck | green | matte | texture |
| truck | matte | green | thickness |
| truck | texture | thickness | inspect |
| truck | green | glossy | shine |
| truck | glossy | green | adhesion |
| truck | shine | adhesion | inspect |

### leads

| Vehicle | If | Then |
| --- | --- | --- |
| beetle | paint test | inspect |
| beetle | coating test | inspect |
| van | paint test | inspect |
| van | coating test | inspect |
| truck | blue | inspect |

### caseTarget

| Vehicle | Target |
| --- | --- |
| van | inspect |
| truck | inspect |

## Questions

- leads(beetle, green, paint test)
- leads(beetle, blue, coating test)
- holds(?vehicle, ?property)

## Expectations

- [x] holds(beetle, inspect)
- [ ] holds(beetle, paint test)
- [ ] holds(beetle, coating test)
- [x] holds(van, inspect)
- [x] holds(truck, inspect)
- [ ] holds(truck, texture)
- [ ] holds(van, coating test)
```

## What eyemind concludes

```text
### leads(beetle, green, paint test)

Yes.

### leads(beetle, blue, coating test)

Yes.

### holds(?vehicle, ?property)

| vehicle | property |
| --- | --- |
| beetle | inspect |
| truck | inspect |
| van | inspect |
```

## What the proof establishes

The verdict is **checked**. The Beetle has one test per colour. The van's
test changes with colour and finish, and every combination has one. The
truck needs two checks at once, and both occur under the same conditions.

## Try it

```sh
node bin/eyemind.js examples/beetle-conditional-md.md examples/shared/binary-cases.md examples/shared/covered-cases.md examples/shared/joint-effects.md
node bin/eyemind.js --explain examples/beetle-conditional-md.md examples/shared/binary-cases.md examples/shared/covered-cases.md examples/shared/joint-effects.md
node bin/eyemind.js --prove-and-check examples/beetle-conditional-md.md examples/shared/binary-cases.md examples/shared/covered-cases.md examples/shared/joint-effects.md
```

Delete the row that gives the truck thickness for matte and green. Only
the truck loses its inspection guarantee, and its expectation fails.
