# Beetle and two finishes in Logic Markdown

*A colour choice implies a new choice between two finishes without settling either one.*

[beetle-propagation-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-propagation-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-propagation-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-propagation-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-propagation-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-propagation-md) · [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/beetle-propagation-n3) · [Logical English](https://eyereasoner.github.io/eyemind/examples/deck/beetle-propagation-en-le) · [Logic Script](https://eyereasoner.github.io/eyemind/examples/deck/beetle-propagation)

## The question

What can we say about the finish if green means matte and blue means glossy?

## Intuitive answer

That there is one, but not which. A green car is matte and a blue one is glossy, so one unknown turns into another.
What both finishes share is certain all the same: the car is varnished.

## Historical background

J. A. Robinson described machine deduction by resolution in 1965.
The survey [Automated Reasoning](https://plato.stanford.edu/entries/reasoning-automated/) explains his rule. Here two implications turn a pair of
colours into a pair of finishes.

## What we tell eyemind

Green implies matte and blue implies glossy. Neither finish is certain, but
one of them must hold. To ask about the two together, give what they have
in common a name. A matte car is varnished and so is a glossy one.

```markdown
<!-- A colour choice implies a new choice between two finishes without
     settling either one. -->

# Beetle and two finishes

If the car is green it has a matte finish. If blue, it is glossy. What can
we say about the finish?

## Facts

- car(beetle)

## Rules

One of the two holds, and nobody says which.

### green(?car) or blue(?car) if

- car(?car)

Each colour comes with its own finish.

### matte(?car) if

- green(?car)

### glossy(?car) if

- blue(?car)

Either finish makes the car varnished.

### varnished(?car) if

- matte(?car)

### varnished(?car) if

- glossy(?car)

## Questions

- certain varnished(?car)
- open matte(?car)
- open glossy(?car)

## Checks

Every car is varnished, and matte can still go either way.

### car(?car) only if

- certain varnished(?car)
- not certain matte(?car)
- not certain never matte(?car)

## Expectations

- [x] certain varnished(beetle)
- [ ] certain matte(beetle)
- [ ] certain glossy(beetle)
- [ ] certain green(beetle)
- [ ] certain blue(beetle)
```

## What eyemind concludes

```text
### certain varnished(?car)

- certain varnished(beetle)

### open matte(?car)

- open matte(beetle): blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle)

### open glossy(?car)

- open glossy(beetle): green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle)
```

The page also has a check, which looks at the result in a second way:

```text
- [x] car(?car): holds for 1 answer, shares only car
```

## What the proof establishes

The car is certainly varnished. Each finish alone is open, and for each the
answer describes a car without it. The matte one is green and the glossy one
is blue.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/beetle-propagation-md.md
node bin/eyemind.js --explain examples/beetle-propagation-md.md
node bin/eyemind.js --prove-and-check --to md examples/beetle-propagation-md.md
```

Add a rule that makes a blue car matte as well. The matte finish is now
certain.

The expectations on the page describe the original, so one of them now
fails and stops the run. Delete that section to see the new answers.
