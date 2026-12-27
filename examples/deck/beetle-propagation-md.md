# Beetle and two finishes in Logic Markdown

*A colour choice implies a new choice between two finishes without settling either one.*

[beetle-propagation-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-propagation-md.md) · [binary-cases.md](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/binary-cases.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-propagation-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-propagation-md.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-propagation-md.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-propagation-md) · [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/beetle-propagation-n3)

## The question

What can we say about the finish if green means matte and blue means glossy?

## Historical background

J. A. Robinson described machine deduction by resolution in 1965.
The example uses the ground rule in [Automated Reasoning](https://plato.stanford.edu/entries/reasoning-automated/) twice, passing from a pair
of colours to a pair of finishes.

## What we tell eyemind

The shared document [binary-cases.md](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/binary-cases.md) holds the general rules.
Each colour leads to its own finish. The rules replace one alternative
at a time, which turns the pair of colours into a pair of finishes.

```markdown
<!-- A colour choice implies a new choice between two finishes without settling
     either one.
     Run with shared/binary-cases.md. -->

# Beetle and two finishes

If the car is green it has a matte finish. If blue, it is glossy. What can
we say about the finish?

## Facts

### either

| Vehicle | First alternative | Second alternative |
| --- | --- | --- |
| beetle | green | blue |

### leads

| Vehicle | If | Then |
| --- | --- | --- |
| beetle | green | matte |
| beetle | blue | glossy |

## Questions

- either(beetle, matte, glossy)
- holds(?vehicle, ?property)

## Expectations

- [ ] holds(beetle, matte)
- [ ] holds(beetle, glossy)
- [ ] holds(beetle, green)
- [ ] holds(beetle, blue)
- [x] either(beetle, matte, glossy)
```

## What eyemind concludes

```text
### either(beetle, matte, glossy)

Yes.

### holds(?vehicle, ?property)

No answers.
```

## What the proof establishes

The verdict is **checked**. The finish is matte or glossy. The empty boxes
confirm that the rules settled neither finish and neither colour.

## Try it

```sh
node bin/eyemind.js examples/beetle-propagation-md.md examples/shared/binary-cases.md
node bin/eyemind.js --explain examples/beetle-propagation-md.md examples/shared/binary-cases.md
node bin/eyemind.js --prove-and-check examples/beetle-propagation-md.md examples/shared/binary-cases.md
```

Add a table `holds` with the row `| beetle | green |`. The answer now
lists green and matte. The two boxes that expected neither fail until
you check them.
