# Four corners of a Beetle in Logic Markdown

*Two unknown choices make an inspection certain, and a question shows the case that leaves the paint test open.*

[beetle-corners-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-corners-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-corners-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-corners-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-corners-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-corners-md) · [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/beetle-corners-n3) · [Logical English](https://eyereasoner.github.io/eyemind/examples/deck/beetle-corners-en-le) · [Logic Script](https://eyereasoner.github.io/eyemind/examples/deck/beetle-corners)

## The question

A Beetle is green or blue, and matte or glossy. Nobody knows which. What
can we be sure of, and what would we have to look at the car for?

## Intuitive answer

That the car is new and must be inspected. An old car would be rusty, and this one is not, so it is new. And every
combination of colour and finish leads to an inspection. For the paint test we do have to go and look, because a green
and glossy car can do without.

## Historical background

Gerhard Gentzen's natural deduction of 1935 has a rule for reasoning from
"A or B": what follows from each of the two follows from the
disjunction. See the
[Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/natural-deduction/).
In 1961 Martin Davis, George Logemann and Donald Loveland made the search
through such cases practical for a machine. Their
[procedure](https://en.wikipedia.org/wiki/DPLL_algorithm) first follows
every statement that leaves one possibility, and splits the problem in two
only when none is left. This example is decided in the same way.

That a statement can deny as well as assert is the starting point of
[RDF Surfaces](https://w3c-cg.github.io/rdfsurfaces/), which follows
Pat Hayes' 2009 lecture BLOGIC and the existential graphs of Charles
Sanders Peirce. A negative surface there says that what is on it is false.

## What we tell eyemind

A heading with `or` says that at least one of several things holds, and one with
`never` that something is false. The questions `certain` and `open` ask about
all cases together. Every combination of a colour and a finish leads
to an inspection, and two of them through a paint test.

```markdown
<!-- Two unknown choices make an inspection certain, and a question shows the
     case that leaves the paint test open. -->

# Four corners of a Beetle

A Beetle is green or blue, and matte or glossy. Nobody knows which. What
can we be sure of, and what would we have to look at the car for?

## Facts

- car(beetle)

## Rules

One of the two holds, and nobody says which.

### green(?car) or blue(?car) if

- car(?car)

### matte(?car) or glossy(?car) if

- car(?car)

The four corners each need an inspection. Two of them get there by a paint
test.

### paint_test(?car) if

- green(?car)
- matte(?car)

### paint_test(?car) if

- blue(?car)
- glossy(?car)

### inspect(?car) if

- paint_test(?car)

### inspect(?car) if

- green(?car)
- glossy(?car)

### inspect(?car) if

- blue(?car)
- matte(?car)

An old car would be rusty, and this one is not.

### never rusty(beetle)

### rusty(?car) if

- old(?car)

### old(?car) or new(?car) if

- car(?car)

## Questions

- certain inspect(?car)
- certain new(?car)
- certain never old(?car)
- open paint_test(?car)

## Checks

Every car needs an inspection, and the paint test can go either way.

### car(?car) only if

- certain inspect(?car)
- not certain paint_test(?car)
- not certain never paint_test(?car)

A car that is certainly new is certainly not old.

### certain new(?car) only if

- certain never old(?car)

## Expectations

- [x] certain inspect(beetle)
- [x] certain new(beetle)
- [x] certain never old(beetle)
- [x] open paint_test(beetle)
- [ ] certain paint_test(beetle)
- [ ] certain green(beetle)
```

## What eyemind concludes

```text
### certain inspect(?car)

- certain inspect(beetle)

### certain new(?car)

- certain new(beetle)

### certain never old(?car)

- certain never old(beetle)

### open paint\_test(?car)

- open paint\_test(beetle): glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle)
```

The page also has checks, which look at the results in a second way:

```text
- [x] car(?car): holds for 1 answer, shares only car
- [x] certain new(?car): holds for 1 answer, shares the rules of old, rusty and new
```

## What the proof establishes

The inspection is certain, although no single choice explains it. The car is
new, because an old one would be rusty and it is not. The last answer is a
case without a paint test, a green and glossy car. A case that satisfies every
rule shows that the question is open, which is more than failing to find an
answer.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/beetle-corners-md.md
node bin/eyemind.js --explain examples/beetle-corners-md.md
node bin/eyemind.js --prove-and-check --to md examples/beetle-corners-md.md
```

Remove the rule for a blue and matte car. The inspection is no longer
certain. Ask `open inspect(?car)` to see which car escapes it.

The expectations on the page describe the original, so one of them now
fails and stops the run. Delete that section to see the new answers.
