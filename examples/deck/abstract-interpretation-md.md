# Finding possible division by zero in Logic Markdown

*Follow only the signs of a value, and see where a program could divide by zero.*

[abstract-interpretation-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/abstract-interpretation-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/abstract-interpretation-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/abstract-interpretation-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/abstract-interpretation-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=abstract-interpretation-md)

## The question

Two small programs divide by a value read from input. The countdown program
subtracts one in a loop while its value is positive, then divides; the guarded
program divides only when its value is positive. Tracking only whether the
value is negative, zero or positive, can either program divide by zero?

## Intuitive answer

The countdown program can, and the guarded one cannot. You need not know the exact number. It is enough to know its
sign. Take one from a positive number, and the result is positive or zero. The loop stops at zero, and then it
divides. The guarded program lets only positive numbers through, so zero never gets there.

## Historical background

Patrick Cousot and Radhia Cousot introduced abstract interpretation in
"Abstract interpretation: a unified lattice model for static analysis of
programs by construction or approximation of fixpoints" at POPL 1977: a
program is run over abstract values, such as signs, and the analysis is the
fixpoint of that run. Here the fixpoint is the least set of signs at each
program point that the recursive rule for `abs_state/3` reaches.
[Abstract interpretation](https://en.wikipedia.org/wiki/Abstract_interpretation)

## What we tell eyemind

One rule follows every step of both programs, with signs instead of numbers. The loop goes round until it brings nothing new.

```markdown
<!-- Two small programs divide by a value that they read. A sign analysis follows only whether the value
     can be negative, zero or positive. Shows recursion that ends when no new sign appears, and `not`
     on the finished result. Only whole numbers without overflow are modeled. -->

# Can this program divide by zero?

Nobody can try all numbers. But there are only **three signs**: negative, zero and positive.

One program counts down and then divides. The other one divides only when its value is positive.

## Facts

- sign(negative)
- sign(zero)
- sign(positive)

From here, to there, under which condition, and what happens to the value.

- step(countdown, start, left, "if negative", negate)
- step(countdown, start, right, "if not negative", keep)
- step(countdown, left, loop, always, keep)
- step(countdown, right, loop, always, keep)
- step(countdown, loop, body, "if positive", decrease)
- step(countdown, body, loop, always, keep)
- step(countdown, loop, divide, "if not positive", keep)

- step(guarded, start, left, "if negative", negate)
- step(guarded, start, right, "if not negative", keep)
- step(guarded, left, test, always, keep)
- step(guarded, right, test, always, keep)
- step(guarded, test, divide, "if positive", keep)
- step(guarded, test, stop, "if not positive", keep)

- passes(always, negative)
- passes(always, zero)
- passes(always, positive)
- passes("if negative", negative)
- passes("if not negative", zero)
- passes("if not negative", positive)
- passes("if positive", positive)
- passes("if not positive", negative)
- passes("if not positive", zero)

- makes(negate, negative, positive)
- makes(negate, zero, zero)
- makes(negate, positive, negative)

One less than a positive number is zero or still positive.

- makes(decrease, negative, negative)
- makes(decrease, zero, negative)
- makes(decrease, positive, zero)
- makes(decrease, positive, positive)

## Rules

### makes(keep, ?sign, ?sign) if

- sign(?sign)

Anything can come in.

### has(?program, start, ?sign) if

- step(?program, start, ?to, ?when, ?what)
- sign(?sign)

### has(?program, ?to, ?new) if

- has(?program, ?from, ?sign)
- step(?program, ?from, ?to, ?when, ?what)
- passes(?when, ?sign)
- makes(?what, ?sign, ?new)

### warning(?program) if

- has(?program, divide, zero)

### safe(?program) if

- has(?program, divide, ?sign)
- not has(?program, divide, zero)

## Questions

- has(?program, ?point, ?sign)
- warning(?program)
- safe(?program)

## Checks

Who gets to the division came through a condition that lets the sign pass.

### has(?program, divide, ?sign) only if

- step(?program, ?from, divide, ?when, keep)
- passes(?when, ?sign)
- has(?program, ?from, ?sign)

## Expectations

- [x] warning(countdown)
- [x] safe(guarded)
- [ ] safe(countdown)
- [ ] has(countdown, divide, positive)
- [ ] has(guarded, divide, negative)
- [ ] has(countdown, loop, negative)
- [x] has(guarded, stop, zero)
```

## What eyemind concludes

```text
### has(?program, ?point, ?sign)

- has(countdown, body, positive)
- has(countdown, body, zero)
- has(countdown, divide, zero)
- has(countdown, left, positive)
- has(countdown, loop, positive)
- has(countdown, loop, zero)
- has(countdown, right, positive)
- has(countdown, right, zero)
- has(countdown, start, negative)
- has(countdown, start, positive)
- has(countdown, start, zero)
- has(guarded, divide, positive)
- has(guarded, left, positive)
- has(guarded, right, positive)
- has(guarded, right, zero)
- has(guarded, start, negative)
- has(guarded, start, positive)
- has(guarded, start, zero)
- has(guarded, stop, zero)
- has(guarded, test, positive)
- has(guarded, test, zero)

### warning(?program)

- warning(countdown)

### safe(?program)

- safe(guarded)
```

The countdown can end at zero and then divides by it. In the guarded program only a positive value gets to the division.

## What the proof establishes

The verdict is **checked**. The checker confirms that the list of signs is complete, so *safe* rests on all runs of the model. A warning only says that the signs allow a zero.

## Try it

```sh
node bin/eyemind.js examples/abstract-interpretation-md.md
node bin/eyemind.js --prove-and-check --to md examples/abstract-interpretation-md.md
```

Change the condition of the guarded division to `"if not negative"`. Now zero passes as well, and the program gets a warning.
