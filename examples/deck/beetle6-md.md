# Beetle with impossible alternatives in Logic Markdown

*Ruling out beautiful cars eliminates blue and pretty in succession, so the beetle must be green and nice.*

[beetle6-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle6-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle6-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle6-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle6-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle6-md) · [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/beetle6-n3) · [Logical English](https://eyereasoner.github.io/eyemind/examples/deck/beetle6-en-le)

## The question

Every car is green or blue. Green things are nice or pretty, and blue and
pretty things are beautiful. Cars cannot be beautiful. Does it follow that
the beetle is nice? Which properties does the beetle have?

## Intuitive answer

Yes. It is green and nice, and not pretty. Cross things out, as a detective does. Cars are not beautiful. Blue would
make it beautiful, so it is not blue, and then it is green. A green one is nice or pretty. Pretty would make it
beautiful too, so it is nice.

## Historical background

The disjunctive syllogism is a classical inference pattern. Modern natural
deduction can express it by examining the alternatives and ruling out an
inconsistent one. Here an impossibility travels back through a chain of
consequences before the program eliminates either alternative.
[Gentzen, Untersuchungen über das logische Schließen I](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## What we tell eyemind

A heading with `never` says that something is false. No car is beautiful, so
whatever would make it beautiful is false as well. A missing fact would not
be enough to rule anything out.

```markdown
<!-- Ruling out beautiful cars eliminates blue and pretty in succession, so
     the beetle must be green and nice.
     See https://en.wikipedia.org/wiki/Disjunctive_syllogism -->

# Beetle with impossible alternatives

A car is never beautiful here. Can we use that information twice, first to
settle the colour and then to settle a property of that colour?

## Facts

- car(beetle)

## Rules

One of the two holds, and nobody says which.

### green(?car) or blue(?car) if

- car(?car)

### nice(?car) or pretty(?car) if

- green(?car)

Two properties would make a car beautiful, and no car is.

### beautiful(?car) if

- blue(?car)

### beautiful(?car) if

- pretty(?car)

### never beautiful(?car) if

- car(?car)

## Questions

- certain nice(?car)
- certain green(?car)
- certain never pretty(?car)

## Checks

Nothing stays open. Every car has one colour and one property, and the other
two are ruled out.

### car(?car) only if

- certain green(?car)
- certain never blue(?car)
- certain nice(?car)
- certain never pretty(?car)

## Expectations

- [x] certain nice(beetle)
- [x] certain green(beetle)
- [x] certain never pretty(beetle)
- [ ] certain blue(beetle)
- [ ] certain pretty(beetle)
```

## What eyemind concludes

```text
### certain nice(?car)

- certain nice(beetle)

### certain green(?car)

- certain green(beetle)

### certain never pretty(?car)

- certain never pretty(beetle)
```

The page also has a check, which looks at the result in a second way:

```text
- [x] car(?car): holds for 1 answer, shares only car
```

## What the proof establishes

Denying beauty rules out blue, so the Beetle is green. Green opens the choice
between nice and pretty, and the same denial rules out pretty. Nice remains.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/beetle6-md.md
node bin/eyemind.js --explain examples/beetle6-md.md
node bin/eyemind.js --prove-and-check --to md examples/beetle6-md.md
```

Remove the rule with `never`. Neither elimination can start, and the
expectations for nice and green fail.
