# Beetle and the missing corner in Logic Markdown

*Three of the four combinations lead to an inspection, and the open case names the car that escapes.*

[beetle-limit-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-limit-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-limit-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-limit-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-limit-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-limit-md) · [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/beetle-limit-n3) · [Logical English](https://eyereasoner.github.io/eyemind/examples/deck/beetle-limit-en-le) · [Logic Script](https://eyereasoner.github.io/eyemind/examples/deck/beetle-limit)

## The question

Three of the four combinations of colour and finish require an inspection.
Must we inspect the car now? If not, which car would escape?

## Intuitive answer

No, we need not. Three doors lead to the inspection, but there is a fourth: a blue and glossy car walks past. One such
car is enough to say that the inspection is not certain, and eyemind shows it to us.

## Historical background

The survey [Automated Reasoning](https://plato.stanford.edu/entries/reasoning-automated/) describes how a program can look for a proof and
for a counterexample. The [procedure](https://en.wikipedia.org/wiki/DPLL_algorithm) that Martin Davis, George Logemann and
Donald Loveland introduced in 1961 settles one property at a time. When it ends
without a contradiction, the properties it settled describe an example.
Here that example is the car we were missing.

## What we tell eyemind

There are two colours and two finishes, and nobody says which this car has.
Three rules require an inspection. No rule mentions a car that is both blue
and glossy. We ask whether the inspection is certain, and also for a case
in which it is not needed.

```markdown
<!-- Three of the four combinations lead to an inspection, and the open case
     names the car that escapes. -->

# Beetle and the missing corner

Three of the four combinations of colour and finish require an inspection.
Is that enough to require one now?

## Facts

- car(beetle)

## Rules

One of the two holds, and nobody says which.

### green(?car) or blue(?car) if

- car(?car)

### matte(?car) or glossy(?car) if

- car(?car)

There is no rule for a blue and glossy car.

### inspect(?car) if

- green(?car)
- matte(?car)

### inspect(?car) if

- green(?car)
- glossy(?car)

### inspect(?car) if

- blue(?car)
- matte(?car)

## Questions

- certain inspect(?car)
- open inspect(?car)

## Checks

The inspection can go either way, so it is neither certain nor ruled out.

### car(?car) only if

- not certain inspect(?car)
- not certain never inspect(?car)

## Expectations

- [x] open inspect(beetle)
- [ ] certain inspect(beetle)
- [ ] certain green(beetle)
- [ ] certain matte(beetle)
```

## What eyemind concludes

```text
### certain inspect(?car)

No answers.

### open inspect(?car)

- open inspect(beetle): blue(beetle), glossy(beetle), never green(beetle), never inspect(beetle), never matte(beetle)
```

The page also has a check, which looks at the result in a second way:

```text
- [x] car(?car): holds for 1 answer, shares only car
```

## What the proof establishes

The inspection is open. The answer is a car that satisfies every rule and
needs no inspection, blue and glossy. That says more than the lack of a
proof, because the checker has followed the rules for that very car.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/beetle-limit-md.md
node bin/eyemind.js --explain examples/beetle-limit-md.md
node bin/eyemind.js --prove-and-check --to md examples/beetle-limit-md.md
```

Add the fourth rule, for a blue and glossy car. The inspection becomes
certain, as in
[all four corners](https://eyereasoner.github.io/eyemind/examples/deck/beetle-covered-md).

The expectations on the page describe the original, so one of them now
fails and stops the run. Delete that section to see the new answers.
