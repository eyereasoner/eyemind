# Beetle with nested alternatives in Logic Markdown

*Recursive proof by cases covers blue and all eight leaves of the green branch to show that the beetle is beautiful.*

[beetle12-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle12-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle12-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle12-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle12-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle12-md) · [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/beetle12-n3) · [Logical English](https://eyereasoner.github.io/eyemind/examples/deck/beetle12-en-le)

## The question

The beetle is a car, so it is green or blue. Blue entails beauty. Green
leads to nice or pretty, and each of those branches twice more. Does every
possible case entail beauty?

## Intuitive answer

Yes. Picture a path that forks again and again. Blue leads to beautiful at once. The green side splits three times and
ends in eight places, and every one of them is called beautiful. Whichever way you turn, you end up there. So you need
not know the way to know the end.

## Historical background

Gentzen's natural deduction made proof by cases an explicit rule. The
subproofs under each case can themselves use that rule. The beetle example
builds this nesting into its rules and checks the conclusion down to the
terminal alternatives.
[Gentzen, Untersuchungen über das logische Schließen I](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## What we tell eyemind

A rule with `or` can itself start from an alternative. A green car is nice or
pretty, and each of these splits twice more. The eight ends of the tree
each have a rule for beauty, and so does blue.

```markdown
<!-- Recursive proof by cases covers blue and all eight leaves of the green
     branch to show that the beetle is beautiful.
     See https://en.wikipedia.org/wiki/Disjunction_elimination -->

# Beetle with nested alternatives

Blue leads straight to beauty. Green opens a tree of choices. Does every
path lead to beauty?

## Facts

- car(beetle)

## Rules

One of the two holds, and nobody says which.

### green(?car) or blue(?car) if

- car(?car)

Green splits in two, each half splits again, and so on.

### nice(?car) or pretty(?car) if

- green(?car)

### nice1(?car) or nice2(?car) if

- nice(?car)

### nice11(?car) or nice12(?car) if

- nice1(?car)

### nice21(?car) or nice22(?car) if

- nice2(?car)

### pretty1(?car) or pretty2(?car) if

- pretty(?car)

### pretty11(?car) or pretty12(?car) if

- pretty1(?car)

### pretty21(?car) or pretty22(?car) if

- pretty2(?car)

Every end of the tree is beautiful, and so is blue.

### beautiful(?car) if

- nice11(?car)

### beautiful(?car) if

- nice12(?car)

### beautiful(?car) if

- nice21(?car)

### beautiful(?car) if

- nice22(?car)

### beautiful(?car) if

- pretty11(?car)

### beautiful(?car) if

- pretty12(?car)

### beautiful(?car) if

- pretty21(?car)

### beautiful(?car) if

- pretty22(?car)

### beautiful(?car) if

- blue(?car)

## Questions

- certain beautiful(?car)
- open nice(?car)

## Checks

Every car is beautiful, and neither the first choice nor the second is settled.

### car(?car) only if

- certain beautiful(?car)
- not certain green(?car)
- not certain nice(?car)

## Expectations

- [x] certain beautiful(beetle)
- [ ] certain green(beetle)
- [ ] certain nice(beetle)
- [ ] certain pretty(beetle)
```

## What eyemind concludes

```text
### certain beautiful(?car)

- certain beautiful(beetle)

### open nice(?car)

- open nice(beetle): beautiful(beetle), green(beetle), pretty(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle), never nice(beetle)
```

The page also has a check, which looks at the result in a second way:

```text
- [x] car(?car): holds for 1 answer, shares only car
```

## What the proof establishes

The proof supposes a car that is not beautiful. That rules out blue and all
eight ends, and then every branch up to green. No colour is left. The second
answer describes a green car that is not nice.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/beetle12-md.md
node bin/eyemind.js --explain examples/beetle12-md.md
node bin/eyemind.js --prove-and-check --to md examples/beetle12-md.md
```

Delete the rule that makes a nice22 car beautiful. Its sibling still leads
to beauty, but one case is now left open and the first expectation fails.
