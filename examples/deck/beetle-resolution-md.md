# Beetle and explicit exclusions in Logic Markdown

*An explicit exclusion eliminates blue and then pretty, leaving green and nice.*

[beetle-resolution-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-resolution-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-resolution-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-resolution-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-resolution-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-resolution-md) · [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/beetle-resolution-n3) · [Logical English](https://eyereasoner.github.io/eyemind/examples/deck/beetle-resolution-en-le) · [Logic Script](https://eyereasoner.github.io/eyemind/examples/deck/beetle-resolution)

## The question

How does ruling out beauty settle two successive choices?

## Intuitive answer

By crossing things out, as a detective does. The car is not beautiful. Blue cars are, so it is not blue, and then it
must be green. A green car is nice or pretty. Pretty cars are beautiful too, so it is not pretty, and then it must be
nice. One "no" settles both choices.

## Historical background

The resolution principle described by Robinson in 1965 also works
when one premise contains a single literal. The account in [Automated Reasoning](https://plato.stanford.edu/entries/reasoning-automated/)
explains why removing the complementary pair leaves a valid conclusion.
Here that step applies to colours and then to qualities.

## What we tell eyemind

Blue and pretty each imply beautiful, and a statement with `never` says that
the Beetle is not beautiful. That is more than leaving beauty out. It rules
out whatever would lead there. A green car is nice or pretty.

```markdown
<!-- An explicit exclusion eliminates blue and then pretty, leaving green and
     nice. -->

# Beetle and explicit exclusions

This car is never beautiful. Which other properties does that rule out, and
which does it establish?

## Facts

- car(beetle)

## Rules

One of the two holds, and nobody says which.

### green(?car) or blue(?car) if

- car(?car)

### nice(?car) or pretty(?car) if

- green(?car)

Two properties would make the car beautiful, and it is not.

### beautiful(?car) if

- blue(?car)

### beautiful(?car) if

- pretty(?car)

### never beautiful(beetle)

## Questions

- certain green(?car)
- certain nice(?car)
- certain never blue(?car)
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

- [x] certain green(beetle)
- [x] certain nice(beetle)
- [x] certain never blue(beetle)
- [x] certain never pretty(beetle)
- [ ] certain beautiful(beetle)
- [ ] certain pretty(beetle)
- [ ] certain blue(beetle)
```

## What eyemind concludes

```text
### certain green(?car)

- certain green(beetle)

### certain nice(?car)

- certain nice(beetle)

### certain never blue(?car)

- certain never blue(beetle)

### certain never pretty(?car)

- certain never pretty(beetle)
```

The page also has a check, which looks at the result in a second way:

```text
- [x] car(?car): holds for 1 answer, shares only car
```

## What the proof establishes

Blue and pretty would both make the car beautiful, so neither holds. Not blue
leaves green, and green without pretty leaves nice. Without the denial, the
lack of a proof of beauty would rule out nothing.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/beetle-resolution-md.md
node bin/eyemind.js --explain examples/beetle-resolution-md.md
node bin/eyemind.js --prove-and-check --to md examples/beetle-resolution-md.md
```

Delete the statement with `never`. The colour and the quality are both open
again.

The expectations on the page describe the original, so one of them now
fails and stops the run. Delete that section to see the new answers.
