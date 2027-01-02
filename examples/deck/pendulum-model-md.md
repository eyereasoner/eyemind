# The swing of a pendulum in Logic Markdown

*One meter of string swings in two seconds, if you are not too strict.*

[pendulum-model-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/pendulum-model-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/pendulum-model-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/pendulum-model-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/pendulum-model-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=pendulum-model-md)

## The question

A pendulum is 100 cm long and swings through a small angle. With an
acceleration of `9.81 m/s^2`, how close is its period to two seconds?

## Intuitive answer

Within about 6 thousandths of a second. So it passes the test of a hundredth and fails that of a thousandth. First
turn 100 centimetres into 1 metre, because the formula wants metres. Then fill in the length and the gravity. Whether
it is "good enough" depends on how strict you are, and not on the pendulum.

## Historical background

Christiaan Huygens's *Horologium Oscillatorium* (1673) describes a pendulum
clock for astronomical work and discusses sea trials. For a clock whose
timing would hold even when the size of the swing changed, he shaped the
pendulum's path into a cycloid. The quantity model here takes the familiar
small-angle approximation for a simple pendulum and asks how much its
computed period differs from a target.
[Huygens's preface, with the original scan](https://sourcelibrary.org/book/horologium-oscillatorium-1673-huygens/page/6953e59077f38f6761bf0ddc)

## What we tell eyemind

A table turns centimeters into meters before the formula uses them. `sqrt` gives a float, and so does everything after it.

```markdown
<!-- A small swing takes 2 pi sqrt(L / g) seconds. Shows a unit that is converted with a table, floats, and a result held against two
     tolerances. Historical background: Christiaan Huygens, Horologium Oscillatorium (1673). -->

# Does it swing in two seconds?

The string is 100 centimeters long. The formula wants **meters**.

## Facts

- length(bench, 100, cm)
- length(clock, 0.25, m)

- meters(m, 1)
- meters(cm, 0.01)

- gravity(9.81)

What we hope for, in seconds, and how far off it may be.

- target(bench, 2, 0.01)
- target(bench, 2, 0.001)

## Rules

### long(?what, ?meters) if

- length(?what, ?number, ?unit)
- meters(?unit, ?factor)
- ?meters = ?number * ?factor

### period(?what, ?seconds) if

- long(?what, ?meters)
- gravity(?g)
- ?meters > 0
- ?seconds = 2 * pi * sqrt(?meters / ?g)

### off(?what, ?target, ?error) if

- target(?what, ?target, ?most)
- period(?what, ?seconds)
- ?error = abs(?seconds - ?target)

### test(?what, ?target, ?most, passed) if

- target(?what, ?target, ?most)
- off(?what, ?target, ?error)
- ?error < ?most

### test(?what, ?target, ?most, failed) if

- target(?what, ?target, ?most)
- off(?what, ?target, ?error)
- ?error >= ?most

## Questions

- period(?what, ?seconds)
- off(?what, ?target, ?error)
- test(?what, ?target, ?most, ?result)

## Checks

From the period you can find the length again.

### period(?what, ?seconds) only if

- long(?what, ?meters)
- abs(9.81 * (?seconds / (2 * pi)) ^ 2 - ?meters) < 0.000001

### test(?what, ?target, ?most, ?result) only if

- count(test(?what, ?target, ?most, ?any)) = 1

### off(?what, ?target, ?error) only if

- ?error > 0

## Expectations

- [x] long(bench, 1.00)
- [x] test(bench, 2, 0.01, passed)
- [x] test(bench, 2, 0.001, failed)
```

## What eyemind concludes

```text
### period(?what, ?seconds)

- period(bench, 2.0060666807106475e0)
- period(clock, 1.0030333403553238e0)

### off(?what, ?target, ?error)

- off(bench, 2, 0.006066680710647532e0)

### test(?what, ?target, ?most, ?result)

- test(bench, 2, 0.001, failed)
- test(bench, 2, 0.01, passed)
```

The string of one meter takes 2.00607 seconds. That is within a hundredth of two seconds, and not within a thousandth. A quarter of the length swings in half the time.

## What the proof establishes

The verdict is **checked**. The checker calculates the root again. The formula itself is right only for small swings, and the page cannot see how far yours goes.

## Try it

```sh
node bin/eyemind.js examples/pendulum-model-md.md
node bin/eyemind.js --prove-and-check --to md examples/pendulum-model-md.md
```

Change the 100 centimeters to 99.4 and remove the expectations. The string then passes the strict test as well.
