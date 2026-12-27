# Proof in Logic Markdown

## Answers

### increase(?garden, ?bird, ?before, ?after)

| garden | bird | before | after |
| --- | --- | --- | --- |
| Orchard | Blue tit | 2 | 5 |
| Courtyard | Robin | 1 | 4 |

### increase(Orchard, Robin, ?before, ?after)

No answers.

## Steps

### question 1(Orchard, Blue tit, 2, 5)

Clause 9, line 33:

| ?garden | ?bird | ?before | ?after |
| --- | --- | --- | --- |
| Orchard | Blue tit | 2 | 5 |

- increase(Orchard, Blue tit, 2, 5)

### increase(Orchard, Blue tit, 2, 5)

Clause 8, line 25:

| ?garden | ?bird | ?before | ?after |
| --- | --- | --- | --- |
| Orchard | Blue tit | 2 | 5 |

- sighting(Orchard, Blue tit, Saturday, 2)
- sighting(Orchard, Blue tit, Sunday, 5)
- ?after must be a number or a date
- ?before must be a number or a date
- 5 \> 2

### question 1(Courtyard, Robin, 1, 4)

Clause 9, line 33:

| ?garden | ?bird | ?before | ?after |
| --- | --- | --- | --- |
| Courtyard | Robin | 1 | 4 |

- increase(Courtyard, Robin, 1, 4)

### increase(Courtyard, Robin, 1, 4)

Clause 8, line 25:

| ?garden | ?bird | ?before | ?after |
| --- | --- | --- | --- |
| Courtyard | Robin | 1 | 4 |

- sighting(Courtyard, Robin, Saturday, 1)
- sighting(Courtyard, Robin, Sunday, 4)
- ?after must be a number or a date
- ?before must be a number or a date
- 4 \> 1

## Derived facts

### question 1(?A, ?B, ?C, ?D)

| ?A | ?B | ?C | ?D |
| --- | --- | --- | --- |
| Orchard | Blue tit | 2 | 5 |
| Courtyard | Robin | 1 | 4 |

### increase(?A, ?B, ?C, ?D)

| ?A | ?B | ?C | ?D |
| --- | --- | --- | --- |
| Orchard | Blue tit | 2 | 5 |
| Courtyard | Robin | 1 | 4 |

### question 2(?A, ?B)

No answers.

## Calls

### question 1(?A, ?B, ?C, ?D)

| ?A | ?B | ?C | ?D |
| --- | --- | --- | --- |
| Orchard | Blue tit | 2 | 5 |
| Courtyard | Robin | 1 | 4 |

### increase(?E, ?F, ?G, ?H)

| ?E | ?F | ?G | ?H |
| --- | --- | --- | --- |
| Orchard | Blue tit | 2 | 5 |
| Courtyard | Robin | 1 | 4 |

### question 2(?I, ?J)

No answers.

### increase(Orchard, Robin, ?K, ?L)

No answers.

### increase(Orchard, Blue tit, 2, 5)

Yes.

### increase(Courtyard, Robin, 1, 4)

Yes.

### increase(Orchard, Robin, 3, 1)

No.
