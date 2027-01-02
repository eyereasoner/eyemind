# Proof in Logic Markdown

## Answers

### record(?order, ?record)

- record(first, some record(first))
- record(second, some record(second))

### recorded(?record, ?who, ?day)

- recorded(some record(first), Alice, 2026-11-12)
- recorded(some record(second), Alice, 2026-11-12)

## Check results

### recorded(?record, ?who, ?day)

- [x] recorded(some record(first), Alice, 2026-11-12)
- [x] recorded(some record(second), Alice, 2026-11-12)

## Steps

### question 1(first, some record(first))

Clause 7, line 34:

?order = first, ?record = some record(first)

- record(first, some record(first))

### record(first, some record(first))

Clause 4, line 16:

?who = Alice, ?order = first, ?record = some record(first)

- order(Alice, first)

### question 1(second, some record(second))

Clause 7, line 34:

?order = second, ?record = some record(second)

- record(second, some record(second))

### record(second, some record(second))

Clause 4, line 16:

?who = Alice, ?order = second, ?record = some record(second)

- order(Alice, second)

### question 2(some record(first), Alice, 2026-11-12)

Clause 9, line 35:

?record = some record(first), ?who = Alice, ?day = 2026-11-12

- recorded(some record(first), Alice, 2026-11-12)

### recorded(some record(first), Alice, 2026-11-12)

Clause 5, line 21:

?order = first, ?record = some record(first), ?who = Alice, ?day = 2026-11-12

- record(first, some record(first))
- order(Alice, first)
- now(2026-11-12)

### question 2(some record(second), Alice, 2026-11-12)

Clause 9, line 35:

?record = some record(second), ?who = Alice, ?day = 2026-11-12

- recorded(some record(second), Alice, 2026-11-12)

### recorded(some record(second), Alice, 2026-11-12)

Clause 5, line 21:

?order = second, ?record = some record(second), ?who = Alice, ?day = 2026-11-12

- record(second, some record(second))
- order(Alice, second)
- now(2026-11-12)

### check 1 holds(some record(first), Alice, 2026-11-12)

Clause 11, line 41:

?record = some record(first), ?who = Alice, ?day = 2026-11-12, ?order = ?A, `List0` = \[first\], `Total0` = 1, ?any = ?B, `List1` = \[some record(first), some record(second)\], `Total1` = 2, ?order_2 = ?C, `List2` = \[first, second\]

- recorded(some record(first), Alice, 2026-11-12)
- now(2026-11-12)
- every ?A for record(?A, some record(first)): \[first\]
- 1 = count(\[first\])
- 1 = 1
- every ?B for recorded(?B, Alice, 2026-11-12): \[some record(first), some record(second)\]
- 2 = count(\[some record(first), some record(second)\])
- every ?C for order(Alice, ?C): \[first, second\]
- 2 = count(\[first, second\])

### check 1 holds(some record(second), Alice, 2026-11-12)

Clause 11, line 41:

?record = some record(second), ?who = Alice, ?day = 2026-11-12, ?order = ?A, `List0` = \[second\], `Total0` = 1, ?any = ?B, `List1` = \[some record(first), some record(second)\], `Total1` = 2, ?order_2 = ?C, `List2` = \[first, second\]

- recorded(some record(second), Alice, 2026-11-12)
- now(2026-11-12)
- every ?A for record(?A, some record(second)): \[second\]
- 1 = count(\[second\])
- 1 = 1
- every ?B for recorded(?B, Alice, 2026-11-12): \[some record(first), some record(second)\]
- 2 = count(\[some record(first), some record(second)\])
- every ?C for order(Alice, ?C): \[first, second\]
- 2 = count(\[first, second\])

### times(2)

Clause 6, line 27:

?some = some record(first), ?who = Alice, ?today = 2026-11-12, ?record = ?D, ?any = ?E, ?day = ?F, `List0` = \[\[some record(first), Alice, 2026-11-12\], \[some record(second), Alice, 2026-11-12\]\], ?number = 2

- recorded(some record(first), Alice, 2026-11-12)
- every \[?D, ?E, ?F\] for recorded(?D, ?E, ?F): \[\[some record(first), Alice, 2026-11-12\], \[some record(second), Alice, 2026-11-12\]\]
- 2 = count(\[\[some record(first), Alice, 2026-11-12\], \[some record(second), Alice, 2026-11-12\]\])

## Derived facts

### question 1(?G, ?H)

- question 1(first, some record(first))
- question 1(second, some record(second))

### record(?G, ?H)

- record(first, some record(first))
- record(second, some record(second))

### question 2(?G, ?H, ?I)

- question 2(some record(first), Alice, 2026-11-12)
- question 2(some record(second), Alice, 2026-11-12)

### recorded(?G, ?H, ?I)

- recorded(some record(first), Alice, 2026-11-12)
- recorded(some record(second), Alice, 2026-11-12)

### check 1 holds(?G, ?H, ?I)

- check 1 holds(some record(first), Alice, 2026-11-12)
- check 1 holds(some record(second), Alice, 2026-11-12)

### check 1 fails(?G, ?H, ?I)

No answers.

### times(?G)

- times(2)

## Calls

### question 1(?A, ?B)

- question 1(first, some record(first))
- question 1(second, some record(second))

### record(?C, ?D)

- record(first, some record(first))
- record(second, some record(second))

### question 2(?E, ?F, ?G)

- question 2(some record(first), Alice, 2026-11-12)
- question 2(some record(second), Alice, 2026-11-12)

### recorded(?H, ?I, ?J)

- recorded(some record(first), Alice, 2026-11-12)
- recorded(some record(second), Alice, 2026-11-12)

### check 1 holds(?K, ?L, ?M)

- check 1 holds(some record(first), Alice, 2026-11-12)
- check 1 holds(some record(second), Alice, 2026-11-12)

### record(?N, some record(first))

- record(first, some record(first))

### md:count(\[first\], ?O)

- md:count(\[first\], 1)

### md:compare(eq, 1, 1)

Yes.

### md:order(1, 1, ?P)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?Q)

- md:srl\_compare(1, 1, "=")

### recorded(?R, Alice, 2026-11-12)

- recorded(some record(first), Alice, 2026-11-12)
- recorded(some record(second), Alice, 2026-11-12)

### md:count(\[some record(first), some record(second)\], ?S)

- md:count(\[some record(first), some record(second)\], 2)

### md:count(\[first, second\], 2)

Yes.

### record(?N, some record(second))

- record(second, some record(second))

### md:count(\[second\], ?O)

- md:count(\[second\], 1)

### check 1 fails(?T, ?U, ?V)

No answers.

### check 1 holds(some record(first), Alice, 2026-11-12)

Yes.

### check 1 holds(some record(second), Alice, 2026-11-12)

Yes.

### times(2)

Yes.

### md:count(\[\[some record(first), Alice, 2026-11-12\], \[some record(second), Alice, 2026-11-12\]\], ?W)

- md:count(\[\[some record(first), Alice, 2026-11-12\], \[some record(second), Alice, 2026-11-12\]\], 2)
