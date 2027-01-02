# Proof in Logic Markdown

## Answers

### accepted(?request, ?policy)

- accepted(test 1, PolicyX)

### passes(test 1, ?demand)

- passes(test 1, any of)
- passes(test 1, none of)
- passes(test 1, all of)

## Check results

### accepted(?request, ?policy)

- [x] accepted(test 1, PolicyX)

## Steps

### question 1(test 1, PolicyX)

Clause 16, line 67:

?request = test 1, ?policy = PolicyX

- accepted(test 1, PolicyX)

### accepted(test 1, PolicyX)

Clause 15, line 58:

?request = test 1, ?policy = PolicyX

- asks(test 1, PolicyX)
- passes(test 1, all of)
- passes(test 1, any of)
- passes(test 1, none of)

### passes(test 1, all of)

Clause 12, line 42:

?request = test 1, ?policy = PolicyX

- asks(test 1, PolicyX)
- not incomplete(test 1)

### passes(test 1, any of)

Clause 13, line 47:

?request = test 1, ?policy = PolicyX, ?attribute = C

- asks(test 1, PolicyX)
- anyOf(PolicyX, C)
- has(test 1, C)

### passes(test 1, none of)

Clause 14, line 53:

?request = test 1, ?policy = PolicyX

- asks(test 1, PolicyX)
- not forbidden(test 1)

### question 2(any of)

Clause 18, line 68:

?demand = any of

- passes(test 1, any of)

### question 2(none of)

Clause 18, line 68:

?demand = none of

- passes(test 1, none of)

### question 2(all of)

Clause 18, line 68:

?demand = all of

- passes(test 1, all of)

### check 1 holds(test 1, PolicyX)

Clause 20, line 74:

?request = test 1, ?policy = PolicyX, ?a = ?A, `List0` = \[A, B\], `Total0` = 2, ?a_1 = ?B, `List1` = \[A, B\], ?a_2 = ?C, `List2` = "\[\]", `Total2` = 0

- accepted(test 1, PolicyX)
- asks(test 1, PolicyX)
- every ?A for allOf(PolicyX, ?A), has(test 1, ?A): \[A, B\]
- 2 = count(\[A, B\])
- every ?B for allOf(PolicyX, ?B): \[A, B\]
- 2 = count(\[A, B\])
- every ?C for noneOf(PolicyX, ?C), has(test 1, ?C): \[\]
- 0 = count(\[\])
- 0 = 0

## Derived facts

### question 1(?D, ?E)

- question 1(test 1, PolicyX)

### accepted(?D, ?E)

- accepted(test 1, PolicyX)

### passes(?D, ?E)

- passes(test 1, any of)
- passes(test 1, none of)
- passes(test 1, all of)

### incomplete(?D)

No answers.

### forbidden(?D)

No answers.

### missing(?D, ?E)

No answers.

### question 2(?D)

- question 2(any of)
- question 2(none of)
- question 2(all of)

### check 1 holds(?D, ?E)

- check 1 holds(test 1, PolicyX)

### check 1 fails(?D, ?E)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(test 1, PolicyX)

### accepted(?C, ?D)

- accepted(test 1, PolicyX)

### passes(test 1, all of)

Yes.

### passes(test 1, any of)

Yes.

### passes(test 1, none of)

Yes.

### incomplete(test 1)

No.

### forbidden(test 1)

No.

### missing(?E, ?F)

No answers.

### question 2(?G)

- question 2(any of)
- question 2(none of)
- question 2(all of)

### passes(test 1, ?H)

- passes(test 1, any of)
- passes(test 1, none of)
- passes(test 1, all of)

### check 1 holds(?I, ?J)

- check 1 holds(test 1, PolicyX)

### md:count(\[A, B\], ?K)

- md:count(\[A, B\], 2)

### md:count(\[A, B\], 2)

Yes.

### md:count("\[\]", ?L)

- md:count("\[\]", 0)

### check 1 fails(?M, ?N)

No answers.

### check 1 holds(test 1, PolicyX)

Yes.

### accepted(test 1, PolicyX)

Yes.
