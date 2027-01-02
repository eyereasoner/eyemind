# Proof in Logic Markdown

## Answers

### loves(?person, ?someone)

- loves(Bob, [someone])
- loves(Liz, [someone])

### favourite(?person, ?own)

- favourite(Bob, some own(Bob))
- favourite(Liz, some own(Liz))

### same(?how, ?one, ?other)

- same(loves, Bob, Liz)
- same(loves, Liz, Bob)

## Check results

### loves(?person, ?someone)

- [x] loves(Bob, [someone])
- [x] loves(Liz, [someone])

### favourite(?person, ?own)

- [x] favourite(Bob, some own(Bob))
- [x] favourite(Liz, some own(Liz))

## Steps

### question 1(Bob, [someone])

Clause 8, line 47:

?person = Bob, ?someone = [someone]

- loves(Bob, [someone])

### loves(Bob, [someone])

Clause 4, line 21:

?person = Bob, ?someone = [someone]

- person(Bob)
- special([someone])

### question 1(Liz, [someone])

Clause 8, line 47:

?person = Liz, ?someone = [someone]

- loves(Liz, [someone])

### loves(Liz, [someone])

Clause 4, line 21:

?person = Liz, ?someone = [someone]

- person(Liz)
- special([someone])

### question 2(Bob, some own(Bob))

Clause 10, line 48:

?person = Bob, ?own = some own(Bob)

- favourite(Bob, some own(Bob))

### favourite(Bob, some own(Bob))

Clause 5, line 28:

?person = Bob, ?own = some own(Bob)

- person(Bob)

### question 2(Liz, some own(Liz))

Clause 10, line 48:

?person = Liz, ?own = some own(Liz)

- favourite(Liz, some own(Liz))

### favourite(Liz, some own(Liz))

Clause 5, line 28:

?person = Liz, ?own = some own(Liz)

- person(Liz)

### question 3(loves, Bob, Liz)

Clause 12, line 49:

?how = loves, ?one = Bob, ?other = Liz

- same(loves, Bob, Liz)

### same(loves, Bob, Liz)

Clause 6, line 33:

?one = Bob, ?someone = [someone], ?other = Liz

- loves(Bob, [someone])
- loves(Liz, [someone])
- Bob \!= Liz

### question 3(loves, Liz, Bob)

Clause 12, line 49:

?how = loves, ?one = Liz, ?other = Bob

- same(loves, Liz, Bob)

### same(loves, Liz, Bob)

Clause 6, line 33:

?one = Liz, ?someone = [someone], ?other = Bob

- loves(Liz, [someone])
- loves(Bob, [someone])
- Liz \!= Bob

### check 1 holds(Bob, [someone])

Clause 14, line 55:

?person = Bob, ?someone = [someone], ?any = ?A, `List0` = \[Bob, Liz\], `Total0` = 2, ?all = ?B, `List1` = \[Bob, Liz\]

- loves(Bob, [someone])
- every ?A for loves(?A, [someone]): \[Bob, Liz\]
- 2 = count(\[Bob, Liz\])
- every ?B for person(?B): \[Bob, Liz\]
- 2 = count(\[Bob, Liz\])

### check 1 holds(Liz, [someone])

Clause 14, line 55:

?person = Liz, ?someone = [someone], ?any = ?A, `List0` = \[Bob, Liz\], `Total0` = 2, ?all = ?B, `List1` = \[Bob, Liz\]

- loves(Liz, [someone])
- every ?A for loves(?A, [someone]): \[Bob, Liz\]
- 2 = count(\[Bob, Liz\])
- every ?B for person(?B): \[Bob, Liz\]
- 2 = count(\[Bob, Liz\])

### check 2 holds(Bob, some own(Bob))

Clause 18, line 59:

?person = Bob, ?own = some own(Bob), ?any = ?C, `List0` = \[Bob\], `Total0` = 1

- favourite(Bob, some own(Bob))
- every ?C for favourite(?C, some own(Bob)): \[Bob\]
- 1 = count(\[Bob\])
- 1 = 1

### check 2 holds(Liz, some own(Liz))

Clause 18, line 59:

?person = Liz, ?own = some own(Liz), ?any = ?C, `List0` = \[Liz\], `Total0` = 1

- favourite(Liz, some own(Liz))
- every ?C for favourite(?C, some own(Liz)): \[Liz\]
- 1 = count(\[Liz\])
- 1 = 1

## Derived facts

### question 1(?D, ?E)

- question 1(Bob, [someone])
- question 1(Liz, [someone])

### loves(?D, ?E)

- loves(Bob, [someone])
- loves(Liz, [someone])

### question 2(?D, ?E)

- question 2(Bob, some own(Bob))
- question 2(Liz, some own(Liz))

### favourite(?D, ?E)

- favourite(Bob, some own(Bob))
- favourite(Liz, some own(Liz))

### question 3(?D, ?E, ?F)

- question 3(loves, Bob, Liz)
- question 3(loves, Liz, Bob)

### same(?D, ?E, ?F)

- same(loves, Bob, Liz)
- same(loves, Liz, Bob)

### check 1 holds(?D, ?E)

- check 1 holds(Bob, [someone])
- check 1 holds(Liz, [someone])

### check 1 fails(?D, ?E)

No answers.

### check 2 holds(?D, ?E)

- check 2 holds(Bob, some own(Bob))
- check 2 holds(Liz, some own(Liz))

### check 2 fails(?D, ?E)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(Bob, [someone])
- question 1(Liz, [someone])

### loves(?C, ?D)

- loves(Bob, [someone])
- loves(Liz, [someone])

### question 2(?E, ?F)

- question 2(Bob, some own(Bob))
- question 2(Liz, some own(Liz))

### favourite(?G, ?H)

- favourite(Bob, some own(Bob))
- favourite(Liz, some own(Liz))

### question 3(?I, ?J, ?K)

- question 3(loves, Bob, Liz)
- question 3(loves, Liz, Bob)

### same(?L, ?M, ?N)

- same(loves, Bob, Liz)
- same(loves, Liz, Bob)

### loves(?O, [someone])

- loves(Bob, [someone])
- loves(Liz, [someone])

### favourite(?P, some own(Bob))

- favourite(Bob, some own(Bob))

### favourite(?P, some own(Liz))

- favourite(Liz, some own(Liz))

### check 1 holds(?Q, ?R)

- check 1 holds(Bob, [someone])
- check 1 holds(Liz, [someone])

### md:count(\[Bob, Liz\], ?S)

- md:count(\[Bob, Liz\], 2)

### md:count(\[Bob, Liz\], 2)

Yes.

### check 1 fails(?T, ?U)

No answers.

### check 1 holds(Bob, [someone])

Yes.

### check 1 holds(Liz, [someone])

Yes.

### check 2 holds(?V, ?W)

- check 2 holds(Bob, some own(Bob))
- check 2 holds(Liz, some own(Liz))

### md:count(\[Bob\], ?X)

- md:count(\[Bob\], 1)

### md:count(\[Liz\], ?X)

- md:count(\[Liz\], 1)

### check 2 fails(?Y, ?Z)

No answers.

### check 2 holds(Bob, some own(Bob))

Yes.

### check 2 holds(Liz, some own(Liz))

Yes.

### same(favourite, Bob, Bob)

No.

### same(loves, Bob, Liz)

Yes.

### same(favourite, Bob, Liz)

No.

### same(loves, Bob, Bob)

No.

[someone]: #beloved
