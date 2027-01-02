# Proof in Logic Markdown

## Answers

### received(?state, ?outcome, ?values)

- received(zero, 0, \[0\])
- received(zero, 1, \[0\])
- received(zero, 2, \[0\])
- received(zero, 3, \[0\])
- received(one, 0, \[1\])
- received(one, 1, \[1\])
- received(one, 2, \[1\])
- received(one, 3, \[1\])
- received(both, 0, \[0, 1\])
- received(both, 1, \[0, 1\])
- received(both, 2, \[0, 1\])
- received(both, 3, \[0, 1\])

## Check results

### received(?state, ?outcome, ?values)

- [x] received(zero, 0, \[0\])
- [x] received(zero, 1, \[0\])
- [x] received(zero, 2, \[0\])
- [x] received(zero, 3, \[0\])
- [x] received(one, 0, \[1\])
- [x] received(one, 1, \[1\])
- [x] received(one, 2, \[1\])
- [x] received(one, 3, \[1\])
- [x] received(both, 0, \[0, 1\])
- [x] received(both, 1, \[0, 1\])
- [x] received(both, 2, \[0, 1\])
- [x] received(both, 3, \[0, 1\])

## Steps

### question 1(zero, 0, \[0\])

Clause 28, line 85:

?state = zero, ?outcome = 0, ?values = \[0\]

- received(zero, 0, \[0\])

### received(zero, 0, \[0\])

Clause 26, line 70:

?state = zero, ?any = 0, ?outcome = 0, ?a = spread, ?b = flip, ?value = ?A, `List0` = \[0\], ?values = \[0\]

- state(zero, 0)
- outcome(0, spread, flip)
- every ?A for holds(zero, 0, ?A): \[0\]
- \[0\] = list(\[0\])

### question 1(zero, 1, \[0\])

Clause 28, line 85:

?state = zero, ?outcome = 1, ?values = \[0\]

- received(zero, 1, \[0\])

### received(zero, 1, \[0\])

Clause 26, line 70:

?state = zero, ?any = 0, ?outcome = 1, ?a = spread, ?b = keep, ?value = ?A, `List0` = \[0\], ?values = \[0\]

- state(zero, 0)
- outcome(1, spread, keep)
- every ?A for holds(zero, 1, ?A): \[0\]
- \[0\] = list(\[0\])

### question 1(zero, 2, \[0\])

Clause 28, line 85:

?state = zero, ?outcome = 2, ?values = \[0\]

- received(zero, 2, \[0\])

### received(zero, 2, \[0\])

Clause 26, line 70:

?state = zero, ?any = 0, ?outcome = 2, ?a = flip, ?b = keep, ?value = ?A, `List0` = \[0\], ?values = \[0\]

- state(zero, 0)
- outcome(2, flip, keep)
- every ?A for holds(zero, 2, ?A): \[0\]
- \[0\] = list(\[0\])

### question 1(zero, 3, \[0\])

Clause 28, line 85:

?state = zero, ?outcome = 3, ?values = \[0\]

- received(zero, 3, \[0\])

### received(zero, 3, \[0\])

Clause 26, line 70:

?state = zero, ?any = 0, ?outcome = 3, ?a = keep, ?b = keep, ?value = ?A, `List0` = \[0\], ?values = \[0\]

- state(zero, 0)
- outcome(3, keep, keep)
- every ?A for holds(zero, 3, ?A): \[0\]
- \[0\] = list(\[0\])

### question 1(one, 0, \[1\])

Clause 28, line 85:

?state = one, ?outcome = 0, ?values = \[1\]

- received(one, 0, \[1\])

### received(one, 0, \[1\])

Clause 26, line 70:

?state = one, ?any = 1, ?outcome = 0, ?a = spread, ?b = flip, ?value = ?A, `List0` = \[1\], ?values = \[1\]

- state(one, 1)
- outcome(0, spread, flip)
- every ?A for holds(one, 0, ?A): \[1\]
- \[1\] = list(\[1\])

### question 1(one, 1, \[1\])

Clause 28, line 85:

?state = one, ?outcome = 1, ?values = \[1\]

- received(one, 1, \[1\])

### received(one, 1, \[1\])

Clause 26, line 70:

?state = one, ?any = 1, ?outcome = 1, ?a = spread, ?b = keep, ?value = ?A, `List0` = \[1\], ?values = \[1\]

- state(one, 1)
- outcome(1, spread, keep)
- every ?A for holds(one, 1, ?A): \[1\]
- \[1\] = list(\[1\])

### question 1(one, 2, \[1\])

Clause 28, line 85:

?state = one, ?outcome = 2, ?values = \[1\]

- received(one, 2, \[1\])

### received(one, 2, \[1\])

Clause 26, line 70:

?state = one, ?any = 1, ?outcome = 2, ?a = flip, ?b = keep, ?value = ?A, `List0` = \[1\], ?values = \[1\]

- state(one, 1)
- outcome(2, flip, keep)
- every ?A for holds(one, 2, ?A): \[1\]
- \[1\] = list(\[1\])

### question 1(one, 3, \[1\])

Clause 28, line 85:

?state = one, ?outcome = 3, ?values = \[1\]

- received(one, 3, \[1\])

### received(one, 3, \[1\])

Clause 26, line 70:

?state = one, ?any = 1, ?outcome = 3, ?a = keep, ?b = keep, ?value = ?A, `List0` = \[1\], ?values = \[1\]

- state(one, 1)
- outcome(3, keep, keep)
- every ?A for holds(one, 3, ?A): \[1\]
- \[1\] = list(\[1\])

### question 1(both, 0, \[0, 1\])

Clause 28, line 85:

?state = both, ?outcome = 0, ?values = \[0, 1\]

- received(both, 0, \[0, 1\])

### received(both, 0, \[0, 1\])

Clause 26, line 70:

?state = both, ?any = 0, ?outcome = 0, ?a = spread, ?b = flip, ?value = ?A, `List0` = \[0, 1\], ?values = \[0, 1\]

- state(both, 0)
- outcome(0, spread, flip)
- every ?A for holds(both, 0, ?A): \[0, 1\]
- \[0, 1\] = list(\[0, 1\])

### question 1(both, 1, \[0, 1\])

Clause 28, line 85:

?state = both, ?outcome = 1, ?values = \[0, 1\]

- received(both, 1, \[0, 1\])

### received(both, 1, \[0, 1\])

Clause 26, line 70:

?state = both, ?any = 0, ?outcome = 1, ?a = spread, ?b = keep, ?value = ?A, `List0` = \[0, 1\], ?values = \[0, 1\]

- state(both, 0)
- outcome(1, spread, keep)
- every ?A for holds(both, 1, ?A): \[0, 1\]
- \[0, 1\] = list(\[0, 1\])

### question 1(both, 2, \[0, 1\])

Clause 28, line 85:

?state = both, ?outcome = 2, ?values = \[0, 1\]

- received(both, 2, \[0, 1\])

### received(both, 2, \[0, 1\])

Clause 26, line 70:

?state = both, ?any = 0, ?outcome = 2, ?a = flip, ?b = keep, ?value = ?A, `List0` = \[0, 1\], ?values = \[0, 1\]

- state(both, 0)
- outcome(2, flip, keep)
- every ?A for holds(both, 2, ?A): \[0, 1\]
- \[0, 1\] = list(\[0, 1\])

### question 1(both, 3, \[0, 1\])

Clause 28, line 85:

?state = both, ?outcome = 3, ?values = \[0, 1\]

- received(both, 3, \[0, 1\])

### received(both, 3, \[0, 1\])

Clause 26, line 70:

?state = both, ?any = 0, ?outcome = 3, ?a = keep, ?b = keep, ?value = ?A, `List0` = \[0, 1\], ?values = \[0, 1\]

- state(both, 0)
- outcome(3, keep, keep)
- every ?A for holds(both, 3, ?A): \[0, 1\]
- \[0, 1\] = list(\[0, 1\])

### holds(zero, 1, 0)

Clause 25, line 65:

?state = zero, ?outcome = 1, ?result = 0, ?some = \[0, 0, 0\], ?way = ?B, `List0` = \[\[0, 0, 0\]\], `Total0` = 1

- way(zero, 1, 0, \[0, 0, 0\])
- every ?B for way(zero, 1, 0, ?B): \[\[0, 0, 0\]\]
- 1 = count(\[\[0, 0, 0\]\])
- mod(1, 2) = 1

### way(zero, 1, 0, \[0, 0, 0\])

Clause 24, line 56:

?state = zero, ?qubit = 0, ?hers = 0, ?his = 0, ?outcome = 1, ?result = 0

- state(zero, 0)
- pair(0, 0)
- measures(1, 0, 0)
- corrects(1, 0, 0)

### measures(1, 0, 0)

Clause 22, line 42:

?outcome = 1, ?first = spread, ?second = keep, ?qubit = 0, ?between = 0, ?half = 0

- outcome(1, spread, keep)
- makes(spread, 0, 0)
- makes(keep, 0, 0)

### corrects(1, 0, 0)

Clause 23, line 48:

?outcome = 1, ?first = keep, ?second = spread, ?half = 0, ?between = 0, ?result = 0

- correction(1, keep, spread)
- makes(keep, 0, 0)
- makes(spread, 0, 0)

### holds(zero, 3, 0)

Clause 25, line 65:

?state = zero, ?outcome = 3, ?result = 0, ?some = \[0, 0, 0\], ?way = ?B, `List0` = \[\[0, 0, 0\]\], `Total0` = 1

- way(zero, 3, 0, \[0, 0, 0\])
- every ?B for way(zero, 3, 0, ?B): \[\[0, 0, 0\]\]
- 1 = count(\[\[0, 0, 0\]\])
- mod(1, 2) = 1

### way(zero, 3, 0, \[0, 0, 0\])

Clause 24, line 56:

?state = zero, ?qubit = 0, ?hers = 0, ?his = 0, ?outcome = 3, ?result = 0

- state(zero, 0)
- pair(0, 0)
- measures(3, 0, 0)
- corrects(3, 0, 0)

### measures(3, 0, 0)

Clause 22, line 42:

?outcome = 3, ?first = keep, ?second = keep, ?qubit = 0, ?between = 0, ?half = 0

- outcome(3, keep, keep)
- makes(keep, 0, 0)
- makes(keep, 0, 0)

### corrects(3, 0, 0)

Clause 23, line 48:

?outcome = 3, ?first = keep, ?second = keep, ?half = 0, ?between = 0, ?result = 0

- correction(3, keep, keep)
- makes(keep, 0, 0)
- makes(keep, 0, 0)

### holds(zero, 0, 0)

Clause 25, line 65:

?state = zero, ?outcome = 0, ?result = 0, ?some = \[0, 1, 1\], ?way = ?B, `List0` = \[\[0, 1, 1\]\], `Total0` = 1

- way(zero, 0, 0, \[0, 1, 1\])
- every ?B for way(zero, 0, 0, ?B): \[\[0, 1, 1\]\]
- 1 = count(\[\[0, 1, 1\]\])
- mod(1, 2) = 1

### way(zero, 0, 0, \[0, 1, 1\])

Clause 24, line 56:

?state = zero, ?qubit = 0, ?hers = 1, ?his = 1, ?outcome = 0, ?result = 0

- state(zero, 0)
- pair(1, 1)
- measures(0, 0, 1)
- corrects(0, 1, 0)

### measures(0, 0, 1)

Clause 22, line 42:

?outcome = 0, ?first = spread, ?second = flip, ?qubit = 0, ?between = 0, ?half = 1

- outcome(0, spread, flip)
- makes(spread, 0, 0)
- makes(flip, 0, 1)

### corrects(0, 1, 0)

Clause 23, line 48:

?outcome = 0, ?first = flip, ?second = spread, ?half = 1, ?between = 0, ?result = 0

- correction(0, flip, spread)
- makes(flip, 1, 0)
- makes(spread, 0, 0)

### holds(zero, 2, 0)

Clause 25, line 65:

?state = zero, ?outcome = 2, ?result = 0, ?some = \[0, 1, 1\], ?way = ?B, `List0` = \[\[0, 1, 1\]\], `Total0` = 1

- way(zero, 2, 0, \[0, 1, 1\])
- every ?B for way(zero, 2, 0, ?B): \[\[0, 1, 1\]\]
- 1 = count(\[\[0, 1, 1\]\])
- mod(1, 2) = 1

### way(zero, 2, 0, \[0, 1, 1\])

Clause 24, line 56:

?state = zero, ?qubit = 0, ?hers = 1, ?his = 1, ?outcome = 2, ?result = 0

- state(zero, 0)
- pair(1, 1)
- measures(2, 0, 1)
- corrects(2, 1, 0)

### measures(2, 0, 1)

Clause 22, line 42:

?outcome = 2, ?first = flip, ?second = keep, ?qubit = 0, ?between = 1, ?half = 1

- outcome(2, flip, keep)
- makes(flip, 0, 1)
- makes(keep, 1, 1)

### corrects(2, 1, 0)

Clause 23, line 48:

?outcome = 2, ?first = keep, ?second = flip, ?half = 1, ?between = 1, ?result = 0

- correction(2, keep, flip)
- makes(keep, 1, 1)
- makes(flip, 1, 0)

### holds(one, 0, 1)

Clause 25, line 65:

?state = one, ?outcome = 0, ?result = 1, ?some = \[1, 0, 0\], ?way = ?B, `List0` = \[\[1, 0, 0\]\], `Total0` = 1

- way(one, 0, 1, \[1, 0, 0\])
- every ?B for way(one, 0, 1, ?B): \[\[1, 0, 0\]\]
- 1 = count(\[\[1, 0, 0\]\])
- mod(1, 2) = 1

### way(one, 0, 1, \[1, 0, 0\])

Clause 24, line 56:

?state = one, ?qubit = 1, ?hers = 0, ?his = 0, ?outcome = 0, ?result = 1

- state(one, 1)
- pair(0, 0)
- measures(0, 1, 0)
- corrects(0, 0, 1)

### measures(0, 1, 0)

Clause 22, line 42:

?outcome = 0, ?first = spread, ?second = flip, ?qubit = 1, ?between = 1, ?half = 0

- outcome(0, spread, flip)
- makes(spread, 1, 1)
- makes(flip, 1, 0)

### corrects(0, 0, 1)

Clause 23, line 48:

?outcome = 0, ?first = flip, ?second = spread, ?half = 0, ?between = 1, ?result = 1

- correction(0, flip, spread)
- makes(flip, 0, 1)
- makes(spread, 1, 1)

### holds(one, 2, 1)

Clause 25, line 65:

?state = one, ?outcome = 2, ?result = 1, ?some = \[1, 0, 0\], ?way = ?B, `List0` = \[\[1, 0, 0\]\], `Total0` = 1

- way(one, 2, 1, \[1, 0, 0\])
- every ?B for way(one, 2, 1, ?B): \[\[1, 0, 0\]\]
- 1 = count(\[\[1, 0, 0\]\])
- mod(1, 2) = 1

### way(one, 2, 1, \[1, 0, 0\])

Clause 24, line 56:

?state = one, ?qubit = 1, ?hers = 0, ?his = 0, ?outcome = 2, ?result = 1

- state(one, 1)
- pair(0, 0)
- measures(2, 1, 0)
- corrects(2, 0, 1)

### measures(2, 1, 0)

Clause 22, line 42:

?outcome = 2, ?first = flip, ?second = keep, ?qubit = 1, ?between = 0, ?half = 0

- outcome(2, flip, keep)
- makes(flip, 1, 0)
- makes(keep, 0, 0)

### corrects(2, 0, 1)

Clause 23, line 48:

?outcome = 2, ?first = keep, ?second = flip, ?half = 0, ?between = 0, ?result = 1

- correction(2, keep, flip)
- makes(keep, 0, 0)
- makes(flip, 0, 1)

### holds(one, 1, 1)

Clause 25, line 65:

?state = one, ?outcome = 1, ?result = 1, ?some = \[1, 1, 1\], ?way = ?B, `List0` = \[\[1, 1, 1\]\], `Total0` = 1

- way(one, 1, 1, \[1, 1, 1\])
- every ?B for way(one, 1, 1, ?B): \[\[1, 1, 1\]\]
- 1 = count(\[\[1, 1, 1\]\])
- mod(1, 2) = 1

### way(one, 1, 1, \[1, 1, 1\])

Clause 24, line 56:

?state = one, ?qubit = 1, ?hers = 1, ?his = 1, ?outcome = 1, ?result = 1

- state(one, 1)
- pair(1, 1)
- measures(1, 1, 1)
- corrects(1, 1, 1)

### measures(1, 1, 1)

Clause 22, line 42:

?outcome = 1, ?first = spread, ?second = keep, ?qubit = 1, ?between = 1, ?half = 1

- outcome(1, spread, keep)
- makes(spread, 1, 1)
- makes(keep, 1, 1)

### corrects(1, 1, 1)

Clause 23, line 48:

?outcome = 1, ?first = keep, ?second = spread, ?half = 1, ?between = 1, ?result = 1

- correction(1, keep, spread)
- makes(keep, 1, 1)
- makes(spread, 1, 1)

### holds(one, 3, 1)

Clause 25, line 65:

?state = one, ?outcome = 3, ?result = 1, ?some = \[1, 1, 1\], ?way = ?B, `List0` = \[\[1, 1, 1\]\], `Total0` = 1

- way(one, 3, 1, \[1, 1, 1\])
- every ?B for way(one, 3, 1, ?B): \[\[1, 1, 1\]\]
- 1 = count(\[\[1, 1, 1\]\])
- mod(1, 2) = 1

### way(one, 3, 1, \[1, 1, 1\])

Clause 24, line 56:

?state = one, ?qubit = 1, ?hers = 1, ?his = 1, ?outcome = 3, ?result = 1

- state(one, 1)
- pair(1, 1)
- measures(3, 1, 1)
- corrects(3, 1, 1)

### measures(3, 1, 1)

Clause 22, line 42:

?outcome = 3, ?first = keep, ?second = keep, ?qubit = 1, ?between = 1, ?half = 1

- outcome(3, keep, keep)
- makes(keep, 1, 1)
- makes(keep, 1, 1)

### corrects(3, 1, 1)

Clause 23, line 48:

?outcome = 3, ?first = keep, ?second = keep, ?half = 1, ?between = 1, ?result = 1

- correction(3, keep, keep)
- makes(keep, 1, 1)
- makes(keep, 1, 1)

### holds(both, 1, 0)

Clause 25, line 65:

?state = both, ?outcome = 1, ?result = 0, ?some = \[0, 0, 0\], ?way = ?B, `List0` = \[\[0, 0, 0\], \[1, 0, 0\], \[1, 1, 1\]\], `Total0` = 3

- way(both, 1, 0, \[0, 0, 0\])
- every ?B for way(both, 1, 0, ?B): \[\[0, 0, 0\], \[1, 0, 0\], \[1, 1, 1\]\]
- 3 = count(\[\[0, 0, 0\], \[1, 0, 0\], \[1, 1, 1\]\])
- mod(3, 2) = 1

### way(both, 1, 0, \[0, 0, 0\])

Clause 24, line 56:

?state = both, ?qubit = 0, ?hers = 0, ?his = 0, ?outcome = 1, ?result = 0

- state(both, 0)
- pair(0, 0)
- measures(1, 0, 0)
- corrects(1, 0, 0)

### holds(both, 3, 0)

Clause 25, line 65:

?state = both, ?outcome = 3, ?result = 0, ?some = \[0, 0, 0\], ?way = ?B, `List0` = \[\[0, 0, 0\]\], `Total0` = 1

- way(both, 3, 0, \[0, 0, 0\])
- every ?B for way(both, 3, 0, ?B): \[\[0, 0, 0\]\]
- 1 = count(\[\[0, 0, 0\]\])
- mod(1, 2) = 1

### way(both, 3, 0, \[0, 0, 0\])

Clause 24, line 56:

?state = both, ?qubit = 0, ?hers = 0, ?his = 0, ?outcome = 3, ?result = 0

- state(both, 0)
- pair(0, 0)
- measures(3, 0, 0)
- corrects(3, 0, 0)

### holds(both, 0, 0)

Clause 25, line 65:

?state = both, ?outcome = 0, ?result = 0, ?some = \[0, 1, 1\], ?way = ?B, `List0` = \[\[0, 1, 1\], \[1, 0, 0\], \[1, 1, 1\]\], `Total0` = 3

- way(both, 0, 0, \[0, 1, 1\])
- every ?B for way(both, 0, 0, ?B): \[\[0, 1, 1\], \[1, 0, 0\], \[1, 1, 1\]\]
- 3 = count(\[\[0, 1, 1\], \[1, 0, 0\], \[1, 1, 1\]\])
- mod(3, 2) = 1

### way(both, 0, 0, \[0, 1, 1\])

Clause 24, line 56:

?state = both, ?qubit = 0, ?hers = 1, ?his = 1, ?outcome = 0, ?result = 0

- state(both, 0)
- pair(1, 1)
- measures(0, 0, 1)
- corrects(0, 1, 0)

### holds(both, 2, 0)

Clause 25, line 65:

?state = both, ?outcome = 2, ?result = 0, ?some = \[0, 1, 1\], ?way = ?B, `List0` = \[\[0, 1, 1\]\], `Total0` = 1

- way(both, 2, 0, \[0, 1, 1\])
- every ?B for way(both, 2, 0, ?B): \[\[0, 1, 1\]\]
- 1 = count(\[\[0, 1, 1\]\])
- mod(1, 2) = 1

### way(both, 2, 0, \[0, 1, 1\])

Clause 24, line 56:

?state = both, ?qubit = 0, ?hers = 1, ?his = 1, ?outcome = 2, ?result = 0

- state(both, 0)
- pair(1, 1)
- measures(2, 0, 1)
- corrects(2, 1, 0)

### holds(both, 0, 1)

Clause 25, line 65:

?state = both, ?outcome = 0, ?result = 1, ?some = \[1, 0, 0\], ?way = ?B, `List0` = \[\[1, 0, 0\]\], `Total0` = 1

- way(both, 0, 1, \[1, 0, 0\])
- every ?B for way(both, 0, 1, ?B): \[\[1, 0, 0\]\]
- 1 = count(\[\[1, 0, 0\]\])
- mod(1, 2) = 1

### way(both, 0, 1, \[1, 0, 0\])

Clause 24, line 56:

?state = both, ?qubit = 1, ?hers = 0, ?his = 0, ?outcome = 0, ?result = 1

- state(both, 1)
- pair(0, 0)
- measures(0, 1, 0)
- corrects(0, 0, 1)

### holds(both, 2, 1)

Clause 25, line 65:

?state = both, ?outcome = 2, ?result = 1, ?some = \[1, 0, 0\], ?way = ?B, `List0` = \[\[1, 0, 0\]\], `Total0` = 1

- way(both, 2, 1, \[1, 0, 0\])
- every ?B for way(both, 2, 1, ?B): \[\[1, 0, 0\]\]
- 1 = count(\[\[1, 0, 0\]\])
- mod(1, 2) = 1

### way(both, 2, 1, \[1, 0, 0\])

Clause 24, line 56:

?state = both, ?qubit = 1, ?hers = 0, ?his = 0, ?outcome = 2, ?result = 1

- state(both, 1)
- pair(0, 0)
- measures(2, 1, 0)
- corrects(2, 0, 1)

### holds(both, 1, 1)

Clause 25, line 65:

?state = both, ?outcome = 1, ?result = 1, ?some = \[1, 1, 1\], ?way = ?B, `List0` = \[\[1, 1, 1\]\], `Total0` = 1

- way(both, 1, 1, \[1, 1, 1\])
- every ?B for way(both, 1, 1, ?B): \[\[1, 1, 1\]\]
- 1 = count(\[\[1, 1, 1\]\])
- mod(1, 2) = 1

### way(both, 1, 1, \[1, 1, 1\])

Clause 24, line 56:

?state = both, ?qubit = 1, ?hers = 1, ?his = 1, ?outcome = 1, ?result = 1

- state(both, 1)
- pair(1, 1)
- measures(1, 1, 1)
- corrects(1, 1, 1)

### holds(both, 3, 1)

Clause 25, line 65:

?state = both, ?outcome = 3, ?result = 1, ?some = \[1, 1, 1\], ?way = ?B, `List0` = \[\[1, 1, 1\]\], `Total0` = 1

- way(both, 3, 1, \[1, 1, 1\])
- every ?B for way(both, 3, 1, ?B): \[\[1, 1, 1\]\]
- 1 = count(\[\[1, 1, 1\]\])
- mod(1, 2) = 1

### way(both, 3, 1, \[1, 1, 1\])

Clause 24, line 56:

?state = both, ?qubit = 1, ?hers = 1, ?his = 1, ?outcome = 3, ?result = 1

- state(both, 1)
- pair(1, 1)
- measures(3, 1, 1)
- corrects(3, 1, 1)

### way(one, 0, 0, \[1, 0, 0\])

Clause 24, line 56:

?state = one, ?qubit = 1, ?hers = 0, ?his = 0, ?outcome = 0, ?result = 0

- state(one, 1)
- pair(0, 0)
- measures(0, 1, 0)
- corrects(0, 0, 0)

### corrects(0, 0, 0)

Clause 23, line 48:

?outcome = 0, ?first = flip, ?second = spread, ?half = 0, ?between = 1, ?result = 0

- correction(0, flip, spread)
- makes(flip, 0, 1)
- makes(spread, 1, 0)

### way(one, 1, 0, \[1, 0, 0\])

Clause 24, line 56:

?state = one, ?qubit = 1, ?hers = 0, ?his = 0, ?outcome = 1, ?result = 0

- state(one, 1)
- pair(0, 0)
- measures(1, 1, 0)
- corrects(1, 0, 0)

### measures(1, 1, 0)

Clause 22, line 42:

?outcome = 1, ?first = spread, ?second = keep, ?qubit = 1, ?between = 0, ?half = 0

- outcome(1, spread, keep)
- makes(spread, 1, 0)
- makes(keep, 0, 0)

### way(one, 0, 0, \[1, 1, 1\])

Clause 24, line 56:

?state = one, ?qubit = 1, ?hers = 1, ?his = 1, ?outcome = 0, ?result = 0

- state(one, 1)
- pair(1, 1)
- measures(0, 1, 1)
- corrects(0, 1, 0)

### measures(0, 1, 1)

Clause 22, line 42:

?outcome = 0, ?first = spread, ?second = flip, ?qubit = 1, ?between = 0, ?half = 1

- outcome(0, spread, flip)
- makes(spread, 1, 0)
- makes(flip, 0, 1)

### way(one, 1, 0, \[1, 1, 1\])

Clause 24, line 56:

?state = one, ?qubit = 1, ?hers = 1, ?his = 1, ?outcome = 1, ?result = 0

- state(one, 1)
- pair(1, 1)
- measures(1, 1, 1)
- corrects(1, 1, 0)

### corrects(1, 1, 0)

Clause 23, line 48:

?outcome = 1, ?first = keep, ?second = spread, ?half = 1, ?between = 1, ?result = 0

- correction(1, keep, spread)
- makes(keep, 1, 1)
- makes(spread, 1, 0)

### way(both, 0, 0, \[1, 0, 0\])

Clause 24, line 56:

?state = both, ?qubit = 1, ?hers = 0, ?his = 0, ?outcome = 0, ?result = 0

- state(both, 1)
- pair(0, 0)
- measures(0, 1, 0)
- corrects(0, 0, 0)

### way(both, 1, 0, \[1, 0, 0\])

Clause 24, line 56:

?state = both, ?qubit = 1, ?hers = 0, ?his = 0, ?outcome = 1, ?result = 0

- state(both, 1)
- pair(0, 0)
- measures(1, 1, 0)
- corrects(1, 0, 0)

### way(both, 0, 0, \[1, 1, 1\])

Clause 24, line 56:

?state = both, ?qubit = 1, ?hers = 1, ?his = 1, ?outcome = 0, ?result = 0

- state(both, 1)
- pair(1, 1)
- measures(0, 1, 1)
- corrects(0, 1, 0)

### way(both, 1, 0, \[1, 1, 1\])

Clause 24, line 56:

?state = both, ?qubit = 1, ?hers = 1, ?his = 1, ?outcome = 1, ?result = 0

- state(both, 1)
- pair(1, 1)
- measures(1, 1, 1)
- corrects(1, 1, 0)

### check 1 holds(zero, 0, \[0\])

Clause 30, line 91:

?state = zero, ?outcome = 0, ?values = \[0\]

- received(zero, 0, \[0\])
- had(zero, \[0\])

### had(zero, \[0\])

Clause 27, line 78:

?state = zero, ?any = 0, ?value = ?C, `List0` = \[0\], ?values = \[0\]

- state(zero, 0)
- every ?C for state(zero, ?C): \[0\]
- \[0\] = list(\[0\])

### check 1 holds(zero, 1, \[0\])

Clause 30, line 91:

?state = zero, ?outcome = 1, ?values = \[0\]

- received(zero, 1, \[0\])
- had(zero, \[0\])

### check 1 holds(zero, 2, \[0\])

Clause 30, line 91:

?state = zero, ?outcome = 2, ?values = \[0\]

- received(zero, 2, \[0\])
- had(zero, \[0\])

### check 1 holds(zero, 3, \[0\])

Clause 30, line 91:

?state = zero, ?outcome = 3, ?values = \[0\]

- received(zero, 3, \[0\])
- had(zero, \[0\])

### check 1 holds(one, 0, \[1\])

Clause 30, line 91:

?state = one, ?outcome = 0, ?values = \[1\]

- received(one, 0, \[1\])
- had(one, \[1\])

### had(one, \[1\])

Clause 27, line 78:

?state = one, ?any = 1, ?value = ?C, `List0` = \[1\], ?values = \[1\]

- state(one, 1)
- every ?C for state(one, ?C): \[1\]
- \[1\] = list(\[1\])

### check 1 holds(one, 1, \[1\])

Clause 30, line 91:

?state = one, ?outcome = 1, ?values = \[1\]

- received(one, 1, \[1\])
- had(one, \[1\])

### check 1 holds(one, 2, \[1\])

Clause 30, line 91:

?state = one, ?outcome = 2, ?values = \[1\]

- received(one, 2, \[1\])
- had(one, \[1\])

### check 1 holds(one, 3, \[1\])

Clause 30, line 91:

?state = one, ?outcome = 3, ?values = \[1\]

- received(one, 3, \[1\])
- had(one, \[1\])

### check 1 holds(both, 0, \[0, 1\])

Clause 30, line 91:

?state = both, ?outcome = 0, ?values = \[0, 1\]

- received(both, 0, \[0, 1\])
- had(both, \[0, 1\])

### had(both, \[0, 1\])

Clause 27, line 78:

?state = both, ?any = 0, ?value = ?C, `List0` = \[0, 1\], ?values = \[0, 1\]

- state(both, 0)
- every ?C for state(both, ?C): \[0, 1\]
- \[0, 1\] = list(\[0, 1\])

### check 1 holds(both, 1, \[0, 1\])

Clause 30, line 91:

?state = both, ?outcome = 1, ?values = \[0, 1\]

- received(both, 1, \[0, 1\])
- had(both, \[0, 1\])

### check 1 holds(both, 2, \[0, 1\])

Clause 30, line 91:

?state = both, ?outcome = 2, ?values = \[0, 1\]

- received(both, 2, \[0, 1\])
- had(both, \[0, 1\])

### check 1 holds(both, 3, \[0, 1\])

Clause 30, line 91:

?state = both, ?outcome = 3, ?values = \[0, 1\]

- received(both, 3, \[0, 1\])
- had(both, \[0, 1\])

## Derived facts

### question 1(?D, ?E, ?F)

- question 1(zero, 0, \[0\])
- question 1(zero, 1, \[0\])
- question 1(zero, 2, \[0\])
- question 1(zero, 3, \[0\])
- question 1(one, 0, \[1\])
- question 1(one, 1, \[1\])
- question 1(one, 2, \[1\])
- question 1(one, 3, \[1\])
- question 1(both, 0, \[0, 1\])
- question 1(both, 1, \[0, 1\])
- question 1(both, 2, \[0, 1\])
- question 1(both, 3, \[0, 1\])

### received(?D, ?E, ?F)

- received(zero, 0, \[0\])
- received(zero, 1, \[0\])
- received(zero, 2, \[0\])
- received(zero, 3, \[0\])
- received(one, 0, \[1\])
- received(one, 1, \[1\])
- received(one, 2, \[1\])
- received(one, 3, \[1\])
- received(both, 0, \[0, 1\])
- received(both, 1, \[0, 1\])
- received(both, 2, \[0, 1\])
- received(both, 3, \[0, 1\])

### holds(?D, ?E, ?F)

- holds(zero, 1, 0)
- holds(zero, 3, 0)
- holds(zero, 0, 0)
- holds(zero, 2, 0)
- holds(one, 0, 1)
- holds(one, 2, 1)
- holds(one, 1, 1)
- holds(one, 3, 1)
- holds(both, 1, 0)
- holds(both, 3, 0)
- holds(both, 0, 0)
- holds(both, 2, 0)
- holds(both, 0, 1)
- holds(both, 2, 1)
- holds(both, 1, 1)
- holds(both, 3, 1)

### way(?D, ?E, ?F, ?G)

- way(zero, 1, 0, \[0, 0, 0\])
- way(zero, 3, 0, \[0, 0, 0\])
- way(zero, 0, 0, \[0, 1, 1\])
- way(zero, 2, 0, \[0, 1, 1\])
- way(one, 0, 0, \[1, 0, 0\])
- way(one, 0, 1, \[1, 0, 0\])
- way(one, 1, 0, \[1, 0, 0\])
- way(one, 2, 1, \[1, 0, 0\])
- way(one, 0, 0, \[1, 1, 1\])
- way(one, 1, 0, \[1, 1, 1\])
- way(one, 1, 1, \[1, 1, 1\])
- way(one, 3, 1, \[1, 1, 1\])
- way(both, 1, 0, \[0, 0, 0\])
- way(both, 3, 0, \[0, 0, 0\])
- way(both, 0, 0, \[0, 1, 1\])
- way(both, 2, 0, \[0, 1, 1\])
- way(both, 0, 0, \[1, 0, 0\])
- way(both, 0, 1, \[1, 0, 0\])
- way(both, 1, 0, \[1, 0, 0\])
- way(both, 2, 1, \[1, 0, 0\])
- way(both, 0, 0, \[1, 1, 1\])
- way(both, 1, 0, \[1, 1, 1\])
- way(both, 1, 1, \[1, 1, 1\])
- way(both, 3, 1, \[1, 1, 1\])

### measures(?D, ?E, ?F)

- measures(0, 0, 1)
- measures(0, 1, 1)
- measures(0, 1, 0)
- measures(1, 0, 0)
- measures(1, 1, 0)
- measures(1, 1, 1)
- measures(2, 0, 1)
- measures(2, 1, 0)
- measures(3, 0, 0)
- measures(3, 1, 1)

### corrects(?D, ?E, ?F)

- corrects(0, 0, 0)
- corrects(0, 0, 1)
- corrects(0, 1, 0)
- corrects(1, 0, 0)
- corrects(1, 1, 0)
- corrects(1, 1, 1)
- corrects(2, 0, 1)
- corrects(2, 1, 0)
- corrects(3, 0, 0)
- corrects(3, 1, 1)

### check 1 holds(?D, ?E, ?F)

- check 1 holds(zero, 0, \[0\])
- check 1 holds(zero, 1, \[0\])
- check 1 holds(zero, 2, \[0\])
- check 1 holds(zero, 3, \[0\])
- check 1 holds(one, 0, \[1\])
- check 1 holds(one, 1, \[1\])
- check 1 holds(one, 2, \[1\])
- check 1 holds(one, 3, \[1\])
- check 1 holds(both, 0, \[0, 1\])
- check 1 holds(both, 1, \[0, 1\])
- check 1 holds(both, 2, \[0, 1\])
- check 1 holds(both, 3, \[0, 1\])

### had(?D, ?E)

- had(zero, \[0\])
- had(one, \[1\])
- had(both, \[0, 1\])

### check 1 fails(?D, ?E, ?F)

No answers.

## Calls

### question 1(?A, ?B, ?C)

- question 1(zero, 0, \[0\])
- question 1(zero, 1, \[0\])
- question 1(zero, 2, \[0\])
- question 1(zero, 3, \[0\])
- question 1(one, 0, \[1\])
- question 1(one, 1, \[1\])
- question 1(one, 2, \[1\])
- question 1(one, 3, \[1\])
- question 1(both, 0, \[0, 1\])
- question 1(both, 1, \[0, 1\])
- question 1(both, 2, \[0, 1\])
- question 1(both, 3, \[0, 1\])

### received(?D, ?E, ?F)

- received(zero, 0, \[0\])
- received(zero, 1, \[0\])
- received(zero, 2, \[0\])
- received(zero, 3, \[0\])
- received(one, 0, \[1\])
- received(one, 1, \[1\])
- received(one, 2, \[1\])
- received(one, 3, \[1\])
- received(both, 0, \[0, 1\])
- received(both, 1, \[0, 1\])
- received(both, 2, \[0, 1\])
- received(both, 3, \[0, 1\])

### holds(zero, 0, ?G)

- holds(zero, 0, 0)

### md:list(\[0\], ?H)

- md:list(\[0\], \[0\])

### holds(zero, 1, ?G)

- holds(zero, 1, 0)

### holds(zero, 2, ?G)

- holds(zero, 2, 0)

### holds(zero, 3, ?G)

- holds(zero, 3, 0)

### holds(one, 0, ?G)

- holds(one, 0, 1)

### md:list(\[1\], ?H)

- md:list(\[1\], \[1\])

### holds(one, 1, ?G)

- holds(one, 1, 1)

### holds(one, 2, ?G)

- holds(one, 2, 1)

### holds(one, 3, ?G)

- holds(one, 3, 1)

### holds(both, 0, ?G)

- holds(both, 0, 0)
- holds(both, 0, 1)

### md:list(\[0, 1\], ?H)

- md:list(\[0, 1\], \[0, 1\])

### holds(both, 1, ?G)

- holds(both, 1, 0)
- holds(both, 1, 1)

### holds(both, 2, ?G)

- holds(both, 2, 0)
- holds(both, 2, 1)

### holds(both, 3, ?G)

- holds(both, 3, 0)
- holds(both, 3, 1)

### way(?I, ?J, ?K, ?L)

- way(zero, 1, 0, \[0, 0, 0\])
- way(zero, 3, 0, \[0, 0, 0\])
- way(zero, 0, 0, \[0, 1, 1\])
- way(zero, 2, 0, \[0, 1, 1\])
- way(one, 0, 0, \[1, 0, 0\])
- way(one, 0, 1, \[1, 0, 0\])
- way(one, 1, 0, \[1, 0, 0\])
- way(one, 2, 1, \[1, 0, 0\])
- way(one, 0, 0, \[1, 1, 1\])
- way(one, 1, 0, \[1, 1, 1\])
- way(one, 1, 1, \[1, 1, 1\])
- way(one, 3, 1, \[1, 1, 1\])
- way(both, 1, 0, \[0, 0, 0\])
- way(both, 3, 0, \[0, 0, 0\])
- way(both, 0, 0, \[0, 1, 1\])
- way(both, 2, 0, \[0, 1, 1\])
- way(both, 0, 0, \[1, 0, 0\])
- way(both, 0, 1, \[1, 0, 0\])
- way(both, 1, 0, \[1, 0, 0\])
- way(both, 2, 1, \[1, 0, 0\])
- way(both, 0, 0, \[1, 1, 1\])
- way(both, 1, 0, \[1, 1, 1\])
- way(both, 1, 1, \[1, 1, 1\])
- way(both, 3, 1, \[1, 1, 1\])

### way(zero, 1, 0, ?M)

- way(zero, 1, 0, \[0, 0, 0\])

### md:count(\[\[0, 0, 0\]\], ?N)

- md:count(\[\[0, 0, 0\]\], 1)

### way(zero, 3, 0, ?M)

- way(zero, 3, 0, \[0, 0, 0\])

### way(zero, 0, 0, ?M)

- way(zero, 0, 0, \[0, 1, 1\])

### md:count(\[\[0, 1, 1\]\], ?N)

- md:count(\[\[0, 1, 1\]\], 1)

### way(zero, 2, 0, ?M)

- way(zero, 2, 0, \[0, 1, 1\])

### way(one, 0, 0, ?M)

- way(one, 0, 0, \[1, 0, 0\])
- way(one, 0, 0, \[1, 1, 1\])

### md:count(\[\[1, 0, 0\], \[1, 1, 1\]\], ?N)

- md:count(\[\[1, 0, 0\], \[1, 1, 1\]\], 2)

### way(one, 0, 1, ?M)

- way(one, 0, 1, \[1, 0, 0\])

### md:count(\[\[1, 0, 0\]\], ?N)

- md:count(\[\[1, 0, 0\]\], 1)

### way(one, 1, 0, ?M)

- way(one, 1, 0, \[1, 0, 0\])
- way(one, 1, 0, \[1, 1, 1\])

### way(one, 2, 1, ?M)

- way(one, 2, 1, \[1, 0, 0\])

### way(one, 1, 1, ?M)

- way(one, 1, 1, \[1, 1, 1\])

### md:count(\[\[1, 1, 1\]\], ?N)

- md:count(\[\[1, 1, 1\]\], 1)

### way(one, 3, 1, ?M)

- way(one, 3, 1, \[1, 1, 1\])

### way(both, 1, 0, ?M)

- way(both, 1, 0, \[0, 0, 0\])
- way(both, 1, 0, \[1, 0, 0\])
- way(both, 1, 0, \[1, 1, 1\])

### md:count(\[\[0, 0, 0\], \[1, 0, 0\], \[1, 1, 1\]\], ?N)

- md:count(\[\[0, 0, 0\], \[1, 0, 0\], \[1, 1, 1\]\], 3)

### way(both, 3, 0, ?M)

- way(both, 3, 0, \[0, 0, 0\])

### way(both, 0, 0, ?M)

- way(both, 0, 0, \[0, 1, 1\])
- way(both, 0, 0, \[1, 0, 0\])
- way(both, 0, 0, \[1, 1, 1\])

### md:count(\[\[0, 1, 1\], \[1, 0, 0\], \[1, 1, 1\]\], ?N)

- md:count(\[\[0, 1, 1\], \[1, 0, 0\], \[1, 1, 1\]\], 3)

### way(both, 2, 0, ?M)

- way(both, 2, 0, \[0, 1, 1\])

### way(both, 0, 1, ?M)

- way(both, 0, 1, \[1, 0, 0\])

### way(both, 2, 1, ?M)

- way(both, 2, 1, \[1, 0, 0\])

### way(both, 1, 1, ?M)

- way(both, 1, 1, \[1, 1, 1\])

### way(both, 3, 1, ?M)

- way(both, 3, 1, \[1, 1, 1\])

### measures(?O, 0, 0)

- measures(1, 0, 0)
- measures(3, 0, 0)

### corrects(1, 0, ?P)

- corrects(1, 0, 0)

### corrects(3, 0, ?P)

- corrects(3, 0, 0)

### measures(?O, 0, 1)

- measures(0, 0, 1)
- measures(2, 0, 1)

### corrects(0, 1, ?P)

- corrects(0, 1, 0)

### corrects(2, 1, ?P)

- corrects(2, 1, 0)

### measures(?O, 1, 0)

- measures(0, 1, 0)
- measures(1, 1, 0)
- measures(2, 1, 0)

### corrects(0, 0, ?P)

- corrects(0, 0, 0)
- corrects(0, 0, 1)

### corrects(2, 0, ?P)

- corrects(2, 0, 1)

### measures(?O, 1, 1)

- measures(0, 1, 1)
- measures(1, 1, 1)
- measures(3, 1, 1)

### corrects(1, 1, ?P)

- corrects(1, 1, 0)
- corrects(1, 1, 1)

### corrects(3, 1, ?P)

- corrects(3, 1, 1)

### check 1 holds(?Q, ?R, ?S)

- check 1 holds(zero, 0, \[0\])
- check 1 holds(zero, 1, \[0\])
- check 1 holds(zero, 2, \[0\])
- check 1 holds(zero, 3, \[0\])
- check 1 holds(one, 0, \[1\])
- check 1 holds(one, 1, \[1\])
- check 1 holds(one, 2, \[1\])
- check 1 holds(one, 3, \[1\])
- check 1 holds(both, 0, \[0, 1\])
- check 1 holds(both, 1, \[0, 1\])
- check 1 holds(both, 2, \[0, 1\])
- check 1 holds(both, 3, \[0, 1\])

### had(zero, \[0\])

Yes.

### had(one, \[1\])

Yes.

### had(both, \[0, 1\])

Yes.

### check 1 fails(?T, ?U, ?V)

No answers.

### check 1 holds(zero, 0, \[0\])

Yes.

### check 1 holds(zero, 1, \[0\])

Yes.

### check 1 holds(zero, 2, \[0\])

Yes.

### check 1 holds(zero, 3, \[0\])

Yes.

### check 1 holds(one, 0, \[1\])

Yes.

### check 1 holds(one, 1, \[1\])

Yes.

### check 1 holds(one, 2, \[1\])

Yes.

### check 1 holds(one, 3, \[1\])

Yes.

### check 1 holds(both, 0, \[0, 1\])

Yes.

### check 1 holds(both, 1, \[0, 1\])

Yes.

### check 1 holds(both, 2, \[0, 1\])

Yes.

### check 1 holds(both, 3, \[0, 1\])

Yes.

### received(zero, 0, \[0\])

Yes.

### received(one, 2, \[1\])

Yes.

### received(both, 0, \[0, 1\])

Yes.

### received(both, 3, \[0, 1\])

Yes.

### received(zero, 1, \[0, 1\])

No.
