# Beetle and a loop in Logic Markdown

*A loop passes on a guarantee while an unrelated loop establishes no property.*

[beetle-cycle-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-cycle-md.md) · [binary-cases.md](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/binary-cases.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-cycle-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-cycle-md.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-cycle-md.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-cycle-md) · [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/beetle-cycle-n3)

## The question

Can circular implications manufacture a fact?

## Historical background

[Krom’s 1967 procedure](https://en.wikipedia.org/wiki/2-satisfiability) for binary clauses repeatedly combines implications.
It stops when no new clause is available. The two loops here illustrate
why revisiting a link need not add a new fact.

## What we tell eyemind

The shared document [binary-cases.md](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/binary-cases.md) holds the general rules.
Two loops occur in the table `leads`. Green and bright imply each other,
and so do large and heavy. Only the first loop is reached from a colour.

```markdown
<!-- A loop passes on a guarantee while an unrelated loop establishes no
     property.
     Run with shared/binary-cases.md. -->

# Beetle and a loop

Green leads back to itself through bright. Large and heavy also imply each
other. Which loop has evidence behind it?

## Facts

### either

| Vehicle | First alternative | Second alternative |
| --- | --- | --- |
| beetle | green | blue |

### leads

| Vehicle | If | Then |
| --- | --- | --- |
| beetle | green | bright |
| beetle | bright | green |
| beetle | bright | visible |
| beetle | blue | visible |
| beetle | large | heavy |
| beetle | heavy | large |

## Questions

- holds(?vehicle, ?property)

## Expectations

- [x] holds(beetle, visible)
- [ ] holds(beetle, bright)
- [ ] holds(beetle, green)
- [ ] holds(beetle, large)
- [ ] holds(beetle, heavy)
```

## What eyemind concludes

```text
### holds(?vehicle, ?property)

| vehicle | property |
| --- | --- |
| beetle | visible |
```

## What the proof establishes

The verdict is **checked**. Green reaches visible through bright and blue
reaches it directly. Large and heavy support only each other, which
establishes neither.

## Try it

```sh
node bin/eyemind.js examples/beetle-cycle-md.md examples/shared/binary-cases.md
node bin/eyemind.js --explain examples/beetle-cycle-md.md examples/shared/binary-cases.md
node bin/eyemind.js --prove-and-check examples/beetle-cycle-md.md examples/shared/binary-cases.md
```

Add a table `holds` with the row `| beetle | large |`. The second loop
now has a starting fact and heavy follows. The boxes for large and heavy fail.
