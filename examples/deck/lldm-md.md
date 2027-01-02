# Leg length discrepancy in Logic Markdown

*Measure two legs on a picture, and warn when they differ too much.*

[lldm-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/lldm-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/lldm-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/lldm-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/lldm-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=lldm-md)

## The question

When one leg is noticeably longer than the other, doctors want to know by
how much. One way is to mark points, *landmarks*, on an X-ray image and
measure between them.

This example takes one measurement, `meas47`, with four landmarks, and asks:

**How long is each leg, how big is the difference, and is it beyond the
1.25 cm threshold?** If an alarm goes off, it should say *why*.

*(An illustration of reasoning, not a clinical tool.)*

## Intuitive answer

The left leg is about 21.55 cm and the right one 23.46 cm. That is 1.91 cm apart, which is more than 1.25, so the
alarm goes off. Each pair of landmarks gives a length, as with a ruler on a map. Subtract the two, compare with the
limit, and say which side of it you are on.

## Historical background

Radiography made it possible to measure and compare bone lengths from images.
A published example is Pugh and Winkler's 1966 work on scanography, which used
a technique intended to keep projection consistent along the length being
measured. The rule example starts with coordinates already marked on an image
and illustrates the geometry of comparing them.
[Pugh and Winkler, Scanography for Leg-Length Measurement](https://doi.org/10.1148/87.1.130)

## What we tell eyemind

The rule `part` finds the point where the right angle stands. From there it is Pythagoras: two sides squared, added, and the root.

```markdown
<!-- Four landmarks on a picture, in centimetres. Shows geometry with fractions and roots: where a right angle meets a line, and how
     long the legs are. The data are an example, not a real patient. -->

# Is one leg shorter than the other?

Draw a line through points 1 and 2. Then drop a **right angle** from point 3 and from point 4 onto that line. Those are the legs.

## Facts

Measurement, landmark, and the two distances from the corner of the picture.

- landmark(meas47, 1, 10.1, 7.8)
- landmark(meas47, 2, 45.1, 5.6)
- landmark(meas47, 3, 3.6, 29.8)
- landmark(meas47, 4, 54.7, 28.5)

The left leg begins at point 3, and the right one at point 4.

- leg(left, 3)
- leg(right, 4)

- threshold(1.25)

## Rules

The direction of the line: so much to the side, and so much up.

### line(?m, ?x, ?y, ?dx, ?dy) if

- landmark(?m, 1, ?x, ?y)
- landmark(?m, 2, ?x2, ?y2)
- ?dx = ?x2 - ?x
- ?dy = ?y2 - ?y

Where does the right angle meet the line? This far along it, as a part of the distance from point 1 to point 2.

### part(?m, ?leg, ?part) if

- line(?m, ?x, ?y, ?dx, ?dy)
- leg(?leg, ?number)
- landmark(?m, ?number, ?px, ?py)
- ?part = ((?px - ?x) * ?dx + (?py - ?y) * ?dy) / (?dx * ?dx + ?dy * ?dy)

### foot(?m, ?leg, ?fx, ?fy) if

- part(?m, ?leg, ?part)
- line(?m, ?x, ?y, ?dx, ?dy)
- ?fx = ?x + ?part * ?dx
- ?fy = ?y + ?part * ?dy

### long(?m, ?leg, ?length) if

- foot(?m, ?leg, ?fx, ?fy)
- leg(?leg, ?number)
- landmark(?m, ?number, ?px, ?py)
- ?length = sqrt((?px - ?fx) ^ 2 + (?py - ?fy) ^ 2)

Show millionths of a centimetre, which is far more than anyone can measure.

### length_of(?m, ?leg, ?cm) if

- long(?m, ?leg, ?length)
- ?cm = round(1000000 * ?length) / 1000000

### difference(?m, ?cm) if

- long(?m, left, ?left)
- long(?m, right, ?right)
- ?cm = round(1000000 * (?left - ?right)) / 1000000

### alarm(?m, "left leg shorter") if

- difference(?m, ?cm)
- threshold(?most)
- ?cm < 0 - ?most

### alarm(?m, "right leg shorter") if

- difference(?m, ?cm)
- threshold(?most)
- ?cm > ?most

## Questions

- alarm(?m, ?reason)
- length_of(?m, ?leg, ?cm)
- difference(?m, ?cm)

## Checks

Another way to the same length: the area between three points, divided by the line.

### length_of(?m, ?leg, ?cm) only if

- line(?m, ?x, ?y, ?dx, ?dy)
- leg(?leg, ?number)
- landmark(?m, ?number, ?px, ?py)
- abs(abs(?dx * (?py - ?y) - ?dy * (?px - ?x)) / sqrt(?dx * ?dx + ?dy * ?dy) - ?cm) < 0.000001

## Expectations

- [x] alarm(meas47, "left leg shorter")
- [ ] alarm(meas47, "right leg shorter")
- [x] length_of(meas47, left, 21.5489)
- [x] length_of(meas47, right, 23.457134)
- [x] difference(meas47, -1.908234)
```

## What eyemind concludes

```text
### alarm(?m, ?reason)

- alarm(meas47, left leg shorter)

### length\_of(?m, ?leg, ?cm)

- length\_of(meas47, left, 21.5489)
- length\_of(meas47, right, 23.457134)

### difference(?m, ?cm)

- difference(meas47, -1.908234)
```

The left leg is 21.55 cm and the right one 23.46 cm. They differ by 1.91 cm, and that is more than 1.25. So there is an alarm.

## What the proof establishes

The verdict is **checked**. The check finds both lengths in another way, without the foot of the right angle.

## Try it

```sh
node bin/eyemind.js examples/lldm-md.md
node bin/eyemind.js --prove-and-check --to md examples/lldm-md.md
```

Change the threshold to 2 and remove the expectations. There is no alarm any more.
