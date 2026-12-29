# Proof in Logic Markdown

## Answers

### affordable(?outing, ?total, ?left)

- affordable(Science museum, 492, 8)
- affordable(City farm, 422, 78)

### tooExpensive(?outing, ?missing)

- tooExpensive(Planetarium, 72)

## Steps

### question 1(Science museum, 492, 8)

Clause 8, line 48:

?outing = Science museum, ?total = 492, ?left = 8

- affordable(Science museum, 492, 8)

### affordable(Science museum, 492, 8)

Clause 6, line 32:

?outing = Science museum, ?total = 492, ?children = 28, ?budget = 500, ?left = 8

- cost(Science museum, 492)
- group(28, 500)
- ?budget must be a number
- ?total must be a number
- 8 = 500 - 492
- 8 \>= 0

### cost(Science museum, 492)

Clause 5, line 26:

?outing = Science museum, ?coach = 240, ?ticket = 9, ?children = 28, ?budget = 500, ?total = 492

- outing(Science museum, 240, 9)
- group(28, 500)
- ?coach must be a number
- ?ticket must be a number
- ?children must be a number
- 492 = 240 + 9 \* 28

### question 1(City farm, 422, 78)

Clause 8, line 48:

?outing = City farm, ?total = 422, ?left = 78

- affordable(City farm, 422, 78)

### affordable(City farm, 422, 78)

Clause 6, line 32:

?outing = City farm, ?total = 422, ?children = 28, ?budget = 500, ?left = 78

- cost(City farm, 422)
- group(28, 500)
- ?budget must be a number
- ?total must be a number
- 78 = 500 - 422
- 78 \>= 0

### cost(City farm, 422)

Clause 5, line 26:

?outing = City farm, ?coach = 310, ?ticket = 4, ?children = 28, ?budget = 500, ?total = 422

- outing(City farm, 310, 4)
- group(28, 500)
- ?coach must be a number
- ?ticket must be a number
- ?children must be a number
- 422 = 310 + 4 \* 28

### cost(Planetarium, 572)

Clause 5, line 26:

?outing = Planetarium, ?coach = 180, ?ticket = 14, ?children = 28, ?budget = 500, ?total = 572

- outing(Planetarium, 180, 14)
- group(28, 500)
- ?coach must be a number
- ?ticket must be a number
- ?children must be a number
- 572 = 180 + 14 \* 28

### question 2(Planetarium, 72)

Clause 10, line 49:

?outing = Planetarium, ?missing = 72

- tooExpensive(Planetarium, 72)

### tooExpensive(Planetarium, 72)

Clause 7, line 39:

?outing = Planetarium, ?total = 572, ?children = 28, ?budget = 500, ?missing = 72

- cost(Planetarium, 572)
- group(28, 500)
- ?total must be a number
- ?budget must be a number
- 72 = 572 - 500
- 72 \> 0

## Derived facts

### question 1(?A, ?B, ?C)

- question 1(Science museum, 492, 8)
- question 1(City farm, 422, 78)

### affordable(?A, ?B, ?C)

- affordable(Science museum, 492, 8)
- affordable(City farm, 422, 78)

### cost(?A, ?B)

- cost(Science museum, 492)
- cost(City farm, 422)
- cost(Planetarium, 572)

### question 2(?A, ?B)

- question 2(Planetarium, 72)

### tooExpensive(?A, ?B)

- tooExpensive(Planetarium, 72)

## Calls

### question 1(?A, ?B, ?C)

- question 1(Science museum, 492, 8)
- question 1(City farm, 422, 78)

### affordable(?D, ?E, ?F)

- affordable(Science museum, 492, 8)
- affordable(City farm, 422, 78)

### cost(?G, ?H)

- cost(Science museum, 492)
- cost(City farm, 422)
- cost(Planetarium, 572)

### question 2(?I, ?J)

- question 2(Planetarium, 72)

### tooExpensive(?K, ?L)

- tooExpensive(Planetarium, 72)

### affordable(City farm, 422, 78)

Yes.

### affordable(Science museum, 492, 8)

Yes.

### tooExpensive(Planetarium, 72)

Yes.
