# Beetle and two guarantees in Logic Markdown

*Both colours guarantee beauty and visibility through different chains of properties.*

[beetle-general-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-general-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-general-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-general-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-general-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-general-md) · [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/beetle-general-n3) · [Logical English](https://eyereasoner.github.io/eyemind/examples/deck/beetle-general-en-le) · [Logic Script](https://eyereasoner.github.io/eyemind/examples/deck/beetle-general)

## The question

Can we tell whether the Beetle is beautiful and visible without knowing its colour?

## Intuitive answer

Yes, both. Whichever colour it has, the road leads to beautiful and to visible. Only the roads differ. It is like two
paths up the same hill: you need not know which one somebody took to know where they arrive. "Nice" is another matter,
because only the green path passes there.

## Historical background

Gentzen’s natural deduction in 1935 gave disjunction an elimination
rule. A conclusion reached from both alternatives survives the split.
The survey [Automated Reasoning](https://plato.stanford.edu/entries/reasoning-automated/) describes these rules. Here the two routes to beauty
even have different lengths.

## What we tell eyemind

One rule says that every car is green or blue. Green implies nice, which
implies beautiful. Blue implies beautiful directly, and both colours imply
visible. The question `certain` asks what holds whichever colour it is.

```markdown
<!-- Both colours guarantee beauty and visibility through different chains of
     properties. -->

# Beetle and two guarantees

Does every colour lead to the same two properties, even if one route takes
an extra step?

## Facts

- car(beetle)

## Rules

One of the two holds, and nobody says which.

### green(?car) or blue(?car) if

- car(?car)

Green reaches beauty through nice, and blue reaches it directly.

### nice(?car) if

- green(?car)

### beautiful(?car) if

- nice(?car)

### beautiful(?car) if

- blue(?car)

### visible(?car) if

- green(?car)

### visible(?car) if

- blue(?car)

## Questions

- certain beautiful(?car)
- certain visible(?car)
- open nice(?car)

## Checks

Every car has both properties, and the step in between stays open.

### car(?car) only if

- certain beautiful(?car)
- certain visible(?car)
- not certain nice(?car)

## Expectations

- [x] certain beautiful(beetle)
- [x] certain visible(beetle)
- [ ] certain nice(beetle)
- [ ] certain green(beetle)
- [ ] certain blue(beetle)
```

## What eyemind concludes

```text
### certain beautiful(?car)

- certain beautiful(beetle)

### certain visible(?car)

- certain visible(beetle)

### open nice(?car)

- open nice(beetle): beautiful(beetle), blue(beetle), visible(beetle), never green(beetle), never nice(beetle)
```

The page also has a check, which looks at the result in a second way:

```text
- [x] car(?car): holds for 1 answer, shares only car
```

## What the proof establishes

Both routes end at beautiful, and both colours lead to visible. Nice needs
green, so it stays open, and the last answer shows why. A blue car is
beautiful and visible without being nice.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/beetle-general-md.md
node bin/eyemind.js --explain examples/beetle-general-md.md
node bin/eyemind.js --prove-and-check --to md examples/beetle-general-md.md
```

Remove the rule from nice to beautiful. Visibility is still certain, and
beauty no longer is.

The expectations on the page describe the original, so one of them now
fails and stops the run. Delete that section to see the new answers.
