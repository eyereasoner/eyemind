# Proof in Logic Markdown

## Answers

### affordable(?outing, ?total, ?left)

| outing | total | left |
| --- | --- | --- |
| Science museum | 492 | 8 |
| City farm | 422 | 78 |

### tooExpensive(?outing, ?missing)

| outing | missing |
| --- | --- |
| Planetarium | 72 |

## Steps

### question 1(Science museum, 492, 8)

Clause 8, line 54:

| ?outing | ?total | ?left |
| --- | --- | --- |
| Science museum | 492 | 8 |

- affordable(Science museum, 492, 8)

### affordable(Science museum, 492, 8)

Clause 6, line 38:

| ?outing | ?total | ?children | ?budget | ?left |
| --- | --- | --- | --- | --- |
| Science museum | 492 | 28 | 500 | 8 |

- cost(Science museum, 492)
- group(28, 500)
- ?budget must be a number
- ?total must be a number
- 8 = 500 - 492
- 8 \>= 0

### cost(Science museum, 492)

Clause 5, line 32:

| ?outing | ?coach | ?ticket | ?children | ?budget | ?total |
| --- | --- | --- | --- | --- | --- |
| Science museum | 240 | 9 | 28 | 500 | 492 |

- outing(Science museum, 240, 9)
- group(28, 500)
- ?coach must be a number
- ?ticket must be a number
- ?children must be a number
- 492 = 240 + 9 \* 28

### question 1(City farm, 422, 78)

Clause 8, line 54:

| ?outing | ?total | ?left |
| --- | --- | --- |
| City farm | 422 | 78 |

- affordable(City farm, 422, 78)

### affordable(City farm, 422, 78)

Clause 6, line 38:

| ?outing | ?total | ?children | ?budget | ?left |
| --- | --- | --- | --- | --- |
| City farm | 422 | 28 | 500 | 78 |

- cost(City farm, 422)
- group(28, 500)
- ?budget must be a number
- ?total must be a number
- 78 = 500 - 422
- 78 \>= 0

### cost(City farm, 422)

Clause 5, line 32:

| ?outing | ?coach | ?ticket | ?children | ?budget | ?total |
| --- | --- | --- | --- | --- | --- |
| City farm | 310 | 4 | 28 | 500 | 422 |

- outing(City farm, 310, 4)
- group(28, 500)
- ?coach must be a number
- ?ticket must be a number
- ?children must be a number
- 422 = 310 + 4 \* 28

### cost(Planetarium, 572)

Clause 5, line 32:

| ?outing | ?coach | ?ticket | ?children | ?budget | ?total |
| --- | --- | --- | --- | --- | --- |
| Planetarium | 180 | 14 | 28 | 500 | 572 |

- outing(Planetarium, 180, 14)
- group(28, 500)
- ?coach must be a number
- ?ticket must be a number
- ?children must be a number
- 572 = 180 + 14 \* 28

### question 2(Planetarium, 72)

Clause 10, line 55:

| ?outing | ?missing |
| --- | --- |
| Planetarium | 72 |

- tooExpensive(Planetarium, 72)

### tooExpensive(Planetarium, 72)

Clause 7, line 45:

| ?outing | ?total | ?children | ?budget | ?missing |
| --- | --- | --- | --- | --- |
| Planetarium | 572 | 28 | 500 | 72 |

- cost(Planetarium, 572)
- group(28, 500)
- ?total must be a number
- ?budget must be a number
- 72 = 572 - 500
- 72 \> 0

## Derived facts

### question 1(?A, ?B, ?C)

| ?A | ?B | ?C |
| --- | --- | --- |
| Science museum | 492 | 8 |
| City farm | 422 | 78 |

### affordable(?A, ?B, ?C)

| ?A | ?B | ?C |
| --- | --- | --- |
| Science museum | 492 | 8 |
| City farm | 422 | 78 |

### cost(?A, ?B)

| ?A | ?B |
| --- | --- |
| Science museum | 492 |
| City farm | 422 |
| Planetarium | 572 |

### question 2(?A, ?B)

| ?A | ?B |
| --- | --- |
| Planetarium | 72 |

### tooExpensive(?A, ?B)

| ?A | ?B |
| --- | --- |
| Planetarium | 72 |

## Calls

### question 1(?A, ?B, ?C)

| ?A | ?B | ?C |
| --- | --- | --- |
| Science museum | 492 | 8 |
| City farm | 422 | 78 |

### affordable(?D, ?E, ?F)

| ?D | ?E | ?F |
| --- | --- | --- |
| Science museum | 492 | 8 |
| City farm | 422 | 78 |

### cost(?G, ?H)

| ?G | ?H |
| --- | --- |
| Science museum | 492 |
| City farm | 422 |
| Planetarium | 572 |

### question 2(?I, ?J)

| ?I | ?J |
| --- | --- |
| Planetarium | 72 |

### tooExpensive(?K, ?L)

| ?K | ?L |
| --- | --- |
| Planetarium | 72 |

### affordable(City farm, 422, 78)

Yes.

### affordable(Science museum, 492, 8)

Yes.

### tooExpensive(Planetarium, 72)

Yes.
