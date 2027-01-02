# Proof in Logic Markdown

## Answers

### father(?child, ?father)

- father(Jo, Bob)
- father(Ann, some father(Ann))

### man(?father)

- man(Bob)
- man(some father(Ann))

### alarm(?child)

No answers.

## Check results

### father(?child, ?father)

- [x] father(Jo, Bob)
- [x] father(Ann, some father(Ann))

### man(?father)

- [x] man(Bob)
- [x] man(some father(Ann))

## Steps

### question 1(Jo, Bob)

Clause 9, line 48:

?child = Jo, ?father = Bob

- father(Jo, Bob)

### father(Jo, Bob)

Clause 4, line 18:

?child = Jo, ?father = Bob

- known(Jo, Bob)

### question 1(Ann, some father(Ann))

Clause 9, line 48:

?child = Ann, ?father = some father(Ann)

- father(Ann, some father(Ann))

### father(Ann, some father(Ann))

Clause 6, line 28:

?child = Ann, ?father = some father(Ann)

- human(Ann)
- not named(Ann)

### named(Jo)

Clause 5, line 22:

?child = Jo, ?father = Bob

- known(Jo, Bob)

### question 2(Bob)

Clause 11, line 49:

?father = Bob

- man(Bob)

### man(Bob)

Clause 7, line 34:

?child = Jo, ?father = Bob

- father(Jo, Bob)

### question 2(some father(Ann))

Clause 11, line 49:

?father = some father(Ann)

- man(some father(Ann))

### man(some father(Ann))

Clause 7, line 34:

?child = Ann, ?father = some father(Ann)

- father(Ann, some father(Ann))

### check 1 holds(Jo, Bob)

Clause 15, line 56:

?child = Jo, ?father = Bob, ?any = ?A, `List0` = \[Bob\], `Total0` = 1

- father(Jo, Bob)
- human(Jo)
- man(Bob)
- every ?A for father(Jo, ?A): \[Bob\]
- 1 = count(\[Bob\])
- 1 = 1

### check 1 holds(Ann, some father(Ann))

Clause 15, line 56:

?child = Ann, ?father = some father(Ann), ?any = ?A, `List0` = \[some father(Ann)\], `Total0` = 1

- father(Ann, some father(Ann))
- human(Ann)
- man(some father(Ann))
- every ?A for father(Ann, ?A): \[some father(Ann)\]
- 1 = count(\[some father(Ann)\])
- 1 = 1

### check 2 holds(Bob)

Clause 19, line 62:

?father = Bob, ?child = Jo, ?any = ?B, `List0` = \[Bob, some father(Ann)\], `Total0` = 2

- man(Bob)
- father(Jo, Bob)
- every ?B for man(?B): \[Bob, some father(Ann)\]
- 2 = count(\[Bob, some father(Ann)\])
- 2 = 2

### check 2 holds(some father(Ann))

Clause 19, line 62:

?father = some father(Ann), ?child = Ann, ?any = ?B, `List0` = \[Bob, some father(Ann)\], `Total0` = 2

- man(some father(Ann))
- father(Ann, some father(Ann))
- every ?B for man(?B): \[Bob, some father(Ann)\]
- 2 = count(\[Bob, some father(Ann)\])
- 2 = 2

## Derived facts

### question 1(?C, ?D)

- question 1(Jo, Bob)
- question 1(Ann, some father(Ann))

### father(?C, ?D)

- father(Jo, Bob)
- father(Ann, some father(Ann))

### named(?C)

- named(Jo)

### question 2(?C)

- question 2(Bob)
- question 2(some father(Ann))

### man(?C)

- man(Bob)
- man(some father(Ann))

### question 3(?C)

No answers.

### alarm(?C)

No answers.

### check 1 holds(?C, ?D)

- check 1 holds(Jo, Bob)
- check 1 holds(Ann, some father(Ann))

### check 1 fails(?C, ?D)

No answers.

### check 2 holds(?C)

- check 2 holds(Bob)
- check 2 holds(some father(Ann))

### check 2 fails(?C)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(Jo, Bob)
- question 1(Ann, some father(Ann))

### father(?C, ?D)

- father(Jo, Bob)
- father(Ann, some father(Ann))

### named(Jo)

Yes.

### named(Ann)

No.

### question 2(?E)

- question 2(Bob)
- question 2(some father(Ann))

### man(?F)

- man(Bob)
- man(some father(Ann))

### question 3(?G)

No answers.

### alarm(?H)

No answers.

### father(Jo, ?I)

- father(Jo, Bob)

### father(Ann, ?I)

- father(Ann, some father(Ann))

### check 1 holds(?J, ?K)

- check 1 holds(Jo, Bob)
- check 1 holds(Ann, some father(Ann))

### man(Bob)

Yes.

### md:count(\[Bob\], ?L)

- md:count(\[Bob\], 1)

### man(some father(Ann))

Yes.

### md:count(\[some father(Ann)\], ?L)

- md:count(\[some father(Ann)\], 1)

### check 1 fails(?M, ?N)

No answers.

### check 1 holds(Jo, Bob)

Yes.

### check 1 holds(Ann, some father(Ann))

Yes.

### check 2 holds(?O)

- check 2 holds(Bob)
- check 2 holds(some father(Ann))

### father(?P, Bob)

- father(Jo, Bob)

### md:count(\[Bob, some father(Ann)\], ?Q)

- md:count(\[Bob, some father(Ann)\], 2)

### father(?P, some father(Ann))

- father(Ann, some father(Ann))

### check 2 fails(?R)

No answers.

### check 2 holds(Bob)

Yes.

### check 2 holds(some father(Ann))

Yes.

### father(Jo, Bob)

Yes.

### alarm(Jo)

No.
