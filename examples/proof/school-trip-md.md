# Proof in Logic Markdown

## Answers

### affordable(?outing, ?total, ?left)

- affordable(Science museum, 492, 8)
- affordable(City farm, 422, 78)

### tooExpensive(?outing, ?missing)

- tooExpensive(Planetarium, 72)

## Check results

### affordable(?outing, ?total, ?left)

- [x] affordable(Science museum, 492, 8)
- [x] affordable(City farm, 422, 78)

### tooExpensive(?outing, ?missing)

- [x] tooExpensive(Planetarium, 72)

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

### check 1 holds(Science museum, 492, 8)

Clause 12, line 57:

?outing = Science museum, ?total = 492, ?left = 8, ?coach = 240, ?ticket = 9, ?children = 28, ?budget = 500

- affordable(Science museum, 492, 8)
- outing(Science museum, 240, 9)
- group(28, 500)
- ?coach must be a number
- ?ticket must be a number
- ?children must be a number
- ?left must be a number
- ?budget must be a number
- 240 + 9 \* 28 + 8 = 500

### check 1 holds(City farm, 422, 78)

Clause 12, line 57:

?outing = City farm, ?total = 422, ?left = 78, ?coach = 310, ?ticket = 4, ?children = 28, ?budget = 500

- affordable(City farm, 422, 78)
- outing(City farm, 310, 4)
- group(28, 500)
- ?coach must be a number
- ?ticket must be a number
- ?children must be a number
- ?left must be a number
- ?budget must be a number
- 310 + 4 \* 28 + 78 = 500

### check 2 holds(Planetarium, 72)

Clause 16, line 63:

?outing = Planetarium, ?missing = 72, ?coach = 180, ?ticket = 14, ?children = 28, ?budget = 500, ?total = ?A, ?left = ?B, `List0` = "\[\]", `Total0` = 0

- tooExpensive(Planetarium, 72)
- outing(Planetarium, 180, 14)
- group(28, 500)
- ?coach must be a number
- ?ticket must be a number
- ?children must be a number
- ?budget must be a number
- ?missing must be a number
- 180 + 14 \* 28 = 500 + 72
- every \[?A, ?B\] for affordable(Planetarium, ?A, ?B): \[\]
- 0 = count(\[\])
- 0 = 0

## Derived facts

### question 1(?C, ?D, ?E)

- question 1(Science museum, 492, 8)
- question 1(City farm, 422, 78)

### affordable(?C, ?D, ?E)

- affordable(Science museum, 492, 8)
- affordable(City farm, 422, 78)

### cost(?C, ?D)

- cost(Science museum, 492)
- cost(City farm, 422)
- cost(Planetarium, 572)

### question 2(?C, ?D)

- question 2(Planetarium, 72)

### tooExpensive(?C, ?D)

- tooExpensive(Planetarium, 72)

### check 1 holds(?C, ?D, ?E)

- check 1 holds(Science museum, 492, 8)
- check 1 holds(City farm, 422, 78)

### check 1 fails(?C, ?D, ?E)

No answers.

### check 2 holds(?C, ?D)

- check 2 holds(Planetarium, 72)

### check 2 fails(?C, ?D)

No answers.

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

### check 1 holds(?M, ?N, ?O)

- check 1 holds(Science museum, 492, 8)
- check 1 holds(City farm, 422, 78)

### check 1 fails(?P, ?Q, ?R)

No answers.

### check 1 holds(Science museum, 492, 8)

Yes.

### check 1 holds(City farm, 422, 78)

Yes.

### check 2 holds(?S, ?T)

- check 2 holds(Planetarium, 72)

### affordable(Planetarium, ?U, ?V)

No answers.

### md:count("\[\]", ?W)

- md:count("\[\]", 0)

### check 2 fails(?X, ?Y)

No answers.

### check 2 holds(Planetarium, 72)

Yes.

### affordable(City farm, 422, 78)

Yes.

### affordable(Science museum, 492, 8)

Yes.

### tooExpensive(Planetarium, 72)

Yes.
