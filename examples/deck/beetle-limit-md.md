# Beetle and the missing conclusion in Logic Markdown

*Two independent choices cover all four routes to inspection but binary propagation misses the conclusion.*

[beetle-limit-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-limit-md.md) · [binary-cases.md](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/binary-cases.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-limit-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-limit-md.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-limit-md.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-limit-md) · [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/beetle-limit-n3)

## The question

What happens when the reasoner needs two independent choices at once?

## Historical background

The survey [Automated Reasoning](https://plato.stanford.edu/entries/reasoning-automated/) discusses the trade-off between the power of
an inference system and its cost. Robinson’s resolution rule can
produce longer clauses. Here the shared theory deliberately keeps
only single literals and pairs as new conclusions.

## What we tell eyemind

The shared document [binary-cases.md](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/binary-cases.md) holds the general rules.
The rule for `unresolved` uses `not` twice. It reports that inspection
was neither established nor denied.

```markdown
<!-- Two independent choices cover all four routes to inspection but binary
     propagation misses the conclusion.
     Run with shared/binary-cases.md. -->

# Beetle and the missing conclusion

All four combinations require inspection. Can the basic rules put the four
rows together?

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

- [ ] holds(beetle, inspect)
- [ ] holds(beetle, green)
- [ ] holds(beetle, matte)
- [x] unresolved(beetle, inspect)
- [ ] denied(beetle, inspect)
```

## What eyemind concludes

```text
### unresolved(beetle, inspect)

Yes.

### holds(?vehicle, ?property)

No answers.
```

## What the proof establishes

The verdict is **checked**. It certifies what these rules can and cannot
derive. All four combinations still require inspection. The rules keep
only pairs and single properties, so they cannot join the four rows.

## Try it

```sh
node bin/eyemind.js examples/beetle-limit-md.md examples/shared/binary-cases.md
node bin/eyemind.js --explain examples/beetle-limit-md.md examples/shared/binary-cases.md
node bin/eyemind.js --prove-and-check examples/beetle-limit-md.md examples/shared/binary-cases.md
```

Add `examples/shared/covered-cases.md` to the command. The conclusion
appears and the expectations for the open question fail. The deck on the
[recovered conclusion](https://eyereasoner.github.io/eyemind/examples/deck/beetle-covered-md) uses that file.
