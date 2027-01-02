# Proof in Logic Markdown

## Answers

### delivery(?order, ?record)

- delivery(order1, some record(order1))
- delivery(order2, some record(order2))

### ready(?record)

- ready(some record(order1))
- ready(some record(order2))

### records(?number)

- records(2)

## Check results

### delivery(?order, ?record)

- [x] delivery(order1, some record(order1))
- [x] delivery(order2, some record(order2))

## Steps

### question 1(order1, some record(order1))

Clause 7, line 31:

?order = order1, ?record = some record(order1)

- delivery(order1, some record(order1))

### delivery(order1, some record(order1))

Clause 4, line 16:

?order = order1, ?record = some record(order1)

- status(order1, paid)

### question 1(order2, some record(order2))

Clause 7, line 31:

?order = order2, ?record = some record(order2)

- delivery(order2, some record(order2))

### delivery(order2, some record(order2))

Clause 4, line 16:

?order = order2, ?record = some record(order2)

- status(order2, paid)

### question 2(some record(order1))

Clause 9, line 32:

?record = some record(order1)

- ready(some record(order1))

### ready(some record(order1))

Clause 5, line 21:

?order = order1, ?record = some record(order1)

- delivery(order1, some record(order1))

### question 2(some record(order2))

Clause 9, line 32:

?record = some record(order2)

- ready(some record(order2))

### ready(some record(order2))

Clause 5, line 21:

?order = order2, ?record = some record(order2)

- delivery(order2, some record(order2))

### question 3(2)

Clause 11, line 33:

?number = 2

- records(2)

### records(2)

Clause 6, line 25:

?record = ?A, `List0` = \[some record(order1), some record(order2)\], ?number = 2

- every ?A for ready(?A): \[some record(order1), some record(order2)\]
- 2 = count(\[some record(order1), some record(order2)\])

### check 1 holds(order1, some record(order1))

Clause 13, line 39:

?order = order1, ?record = some record(order1), ?other = ?B, `List0` = \[order1\], `Total0` = 1

- delivery(order1, some record(order1))
- status(order1, paid)
- ready(some record(order1))
- every ?B for delivery(?B, some record(order1)): \[order1\]
- 1 = count(\[order1\])
- 1 = 1

### check 1 holds(order2, some record(order2))

Clause 13, line 39:

?order = order2, ?record = some record(order2), ?other = ?B, `List0` = \[order2\], `Total0` = 1

- delivery(order2, some record(order2))
- status(order2, paid)
- ready(some record(order2))
- every ?B for delivery(?B, some record(order2)): \[order2\]
- 1 = count(\[order2\])
- 1 = 1

## Derived facts

### question 1(?C, ?D)

- question 1(order1, some record(order1))
- question 1(order2, some record(order2))

### delivery(?C, ?D)

- delivery(order1, some record(order1))
- delivery(order2, some record(order2))

### question 2(?C)

- question 2(some record(order1))
- question 2(some record(order2))

### ready(?C)

- ready(some record(order1))
- ready(some record(order2))

### question 3(?C)

- question 3(2)

### records(?C)

- records(2)

### check 1 holds(?C, ?D)

- check 1 holds(order1, some record(order1))
- check 1 holds(order2, some record(order2))

### check 1 fails(?C, ?D)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(order1, some record(order1))
- question 1(order2, some record(order2))

### delivery(?C, ?D)

- delivery(order1, some record(order1))
- delivery(order2, some record(order2))

### question 2(?E)

- question 2(some record(order1))
- question 2(some record(order2))

### ready(?F)

- ready(some record(order1))
- ready(some record(order2))

### question 3(?G)

- question 3(2)

### records(?H)

- records(2)

### md:count(\[some record(order1), some record(order2)\], ?I)

- md:count(\[some record(order1), some record(order2)\], 2)

### check 1 holds(?J, ?K)

- check 1 holds(order1, some record(order1))
- check 1 holds(order2, some record(order2))

### ready(some record(order1))

Yes.

### delivery(?L, some record(order1))

- delivery(order1, some record(order1))

### md:count(\[order1\], ?M)

- md:count(\[order1\], 1)

### ready(some record(order2))

Yes.

### delivery(?L, some record(order2))

- delivery(order2, some record(order2))

### md:count(\[order2\], ?M)

- md:count(\[order2\], 1)

### check 1 fails(?N, ?O)

No answers.

### check 1 holds(order1, some record(order1))

Yes.

### check 1 holds(order2, some record(order2))

Yes.

### records(2)

Yes.
