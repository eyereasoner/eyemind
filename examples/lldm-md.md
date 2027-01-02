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
