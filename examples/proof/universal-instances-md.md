# Proof in Logic Markdown

## Answers

### has(stone, weight)

Yes.

### yes(Bob has a mother)

Yes.

### mother(?person, ?mother)

- mother(Bob, some mother(Bob))
- mother(Liz, some mother(Liz))

### share(?one, ?other)

No answers.

## Check results

### mother(?person, ?mother)

- [x] mother(Bob, some mother(Bob))
- [x] mother(Liz, some mother(Liz))

## Steps

### "$answer:0"

Clause 10, line 40:

- has(stone, weight)

### has(stone, weight)

Clause 6, line 19:

?thing = stone

- thing(stone)

### has(Bob, weight)

Clause 6, line 19:

?thing = Bob

- thing(Bob)

### has(Liz, weight)

Clause 6, line 19:

?thing = Liz

- thing(Liz)

### "$answer:1"

Clause 12, line 41:

- yes(Bob has a mother)

### yes(Bob has a mother)

Clause 9, line 34:

?mother = some mother(Bob)

- mother(Bob, some mother(Bob))

### mother(Bob, some mother(Bob))

Clause 7, line 23:

?person = Bob, ?mother = some mother(Bob)

- person(Bob)

### mother(Liz, some mother(Liz))

Clause 7, line 23:

?person = Liz, ?mother = some mother(Liz)

- person(Liz)

### question 3(Bob, some mother(Bob))

Clause 14, line 42:

?person = Bob, ?mother = some mother(Bob)

- mother(Bob, some mother(Bob))

### question 3(Liz, some mother(Liz))

Clause 14, line 42:

?person = Liz, ?mother = some mother(Liz)

- mother(Liz, some mother(Liz))

### check 1 holds(Bob, some mother(Bob))

Clause 18, line 47:

?person = Bob, ?mother = some mother(Bob), ?any = ?A, `List0` = \[some mother(Bob)\], `Total0` = 1, ?any_1 = ?B, `List1` = \[Bob\], `Total1` = 1

- mother(Bob, some mother(Bob))
- person(Bob)
- every ?A for mother(Bob, ?A): \[some mother(Bob)\]
- 1 = count(\[some mother(Bob)\])
- 1 = 1
- every ?B for mother(?B, some mother(Bob)): \[Bob\]
- 1 = count(\[Bob\])
- 1 = 1

### check 1 holds(Liz, some mother(Liz))

Clause 18, line 47:

?person = Liz, ?mother = some mother(Liz), ?any = ?A, `List0` = \[some mother(Liz)\], `Total0` = 1, ?any_1 = ?B, `List1` = \[Liz\], `Total1` = 1

- mother(Liz, some mother(Liz))
- person(Liz)
- every ?A for mother(Liz, ?A): \[some mother(Liz)\]
- 1 = count(\[some mother(Liz)\])
- 1 = 1
- every ?B for mother(?B, some mother(Liz)): \[Liz\]
- 1 = count(\[Liz\])
- 1 = 1

## Derived facts

### "$answer:0"

Yes.

### has(?C, ?D)

- has(stone, weight)
- has(Bob, weight)
- has(Liz, weight)

### "$answer:1"

Yes.

### yes(?C)

- yes(Bob has a mother)

### mother(?C, ?D)

- mother(Bob, some mother(Bob))
- mother(Liz, some mother(Liz))

### question 3(?C, ?D)

- question 3(Bob, some mother(Bob))
- question 3(Liz, some mother(Liz))

### question 4(?C, ?D)

No answers.

### share(?C, ?D)

No answers.

### check 1 holds(?C, ?D)

- check 1 holds(Bob, some mother(Bob))
- check 1 holds(Liz, some mother(Liz))

### check 1 fails(?C, ?D)

No answers.

## Calls

### "$answer:0"

Yes.

### has(stone, weight)

Yes.

### "$answer:1"

Yes.

### yes(Bob has a mother)

Yes.

### mother(Bob, ?A)

- mother(Bob, some mother(Bob))

### question 3(?B, ?C)

- question 3(Bob, some mother(Bob))
- question 3(Liz, some mother(Liz))

### mother(?D, ?E)

- mother(Bob, some mother(Bob))
- mother(Liz, some mother(Liz))

### question 4(?F, ?G)

No answers.

### share(?H, ?I)

No answers.

### mother(?J, some mother(Bob))

- mother(Bob, some mother(Bob))

### mother(?J, some mother(Liz))

- mother(Liz, some mother(Liz))

### check 1 holds(?K, ?L)

- check 1 holds(Bob, some mother(Bob))
- check 1 holds(Liz, some mother(Liz))

### md:count(\[some mother(Bob)\], ?M)

- md:count(\[some mother(Bob)\], 1)

### md:count(\[Bob\], ?N)

- md:count(\[Bob\], 1)

### mother(Liz, ?O)

- mother(Liz, some mother(Liz))

### md:count(\[some mother(Liz)\], ?M)

- md:count(\[some mother(Liz)\], 1)

### md:count(\[Liz\], ?N)

- md:count(\[Liz\], 1)

### check 1 fails(?P, ?Q)

No answers.

### check 1 holds(Bob, some mother(Bob))

Yes.

### check 1 holds(Liz, some mother(Liz))

Yes.

### share(Bob, Bob)

No.

### share(Bob, Liz)

No.
