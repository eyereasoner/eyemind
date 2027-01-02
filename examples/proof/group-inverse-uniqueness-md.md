# Proof in Logic Markdown

## Answers

### same(?x, ?one, ?other)

- same(x, i, j)
- same(x, j, i)

## Check results

### same(?x, ?one, ?other)

- [x] same(x, i, j)
- [x] same(x, j, i)

### equal(?one, ?other)

- [x] equal(e, e)
- [x] equal(x, x)
- [x] equal(i, i)
- [x] equal(j, j)
- [x] equal(j, i)
- [x] equal(i, j)

## Steps

### question 1(x, i, j)

Clause 13, line 58:

?x = x, ?one = i, ?other = j

- same(x, i, j)

### same(x, i, j)

Clause 12, line 49:

?one = i, ?x = x, ?other = j

- undoes(i, x)
- undoes(j, x)
- equal(i, j)
- i \!= j

### equal(i, j)

Clause 11, line 42:

?a = j, ?b = x, ?ab = e, ?c = i, ?left = i, ?bc = e, ?right = j

- product(j, x, e)
- product(e, i, i)
- product(x, i, e)
- product(j, e, j)

### product(j, x, e)

Clause 10, line 36:

?b = j, ?a = x

- undoes(j, x)

### product(e, i, i)

Clause 7, line 22:

?a = i

- element(i)

### product(x, i, e)

Clause 9, line 32:

?b = i, ?a = x

- undoes(i, x)

### product(j, e, j)

Clause 8, line 26:

?a = j

- element(j)

### question 1(x, j, i)

Clause 13, line 58:

?x = x, ?one = j, ?other = i

- same(x, j, i)

### same(x, j, i)

Clause 12, line 49:

?one = j, ?x = x, ?other = i

- undoes(j, x)
- undoes(i, x)
- equal(j, i)
- j \!= i

### equal(j, i)

Clause 11, line 42:

?a = i, ?b = x, ?ab = e, ?c = j, ?left = j, ?bc = e, ?right = i

- product(i, x, e)
- product(e, j, j)
- product(x, j, e)
- product(i, e, i)

### product(i, x, e)

Clause 10, line 36:

?b = i, ?a = x

- undoes(i, x)

### product(e, j, j)

Clause 7, line 22:

?a = j

- element(j)

### product(x, j, e)

Clause 9, line 32:

?b = j, ?a = x

- undoes(j, x)

### product(i, e, i)

Clause 8, line 26:

?a = i

- element(i)

### equal(e, e)

Clause 11, line 42:

?a = e, ?b = e, ?ab = e, ?c = e, ?left = e, ?bc = e, ?right = e

- product(e, e, e)
- product(e, e, e)
- product(e, e, e)
- product(e, e, e)

### product(e, e, e)

Clause 7, line 22:

?a = e

- element(e)

### equal(x, x)

Clause 11, line 42:

?a = e, ?b = e, ?ab = e, ?c = x, ?left = x, ?bc = x, ?right = x

- product(e, e, e)
- product(e, x, x)
- product(e, x, x)
- product(e, x, x)

### product(e, x, x)

Clause 7, line 22:

?a = x

- element(x)

### equal(i, i)

Clause 11, line 42:

?a = e, ?b = e, ?ab = e, ?c = i, ?left = i, ?bc = i, ?right = i

- product(e, e, e)
- product(e, i, i)
- product(e, i, i)
- product(e, i, i)

### equal(j, j)

Clause 11, line 42:

?a = e, ?b = e, ?ab = e, ?c = j, ?left = j, ?bc = j, ?right = j

- product(e, e, e)
- product(e, j, j)
- product(e, j, j)
- product(e, j, j)

### product(x, e, x)

Clause 8, line 26:

?a = x

- element(x)

### check 1 holds(x, i, j)

Clause 15, line 64:

?x = x, ?one = i, ?other = j

- same(x, i, j)
- same(x, j, i)
- undoes(i, x)

### check 1 holds(x, j, i)

Clause 15, line 64:

?x = x, ?one = j, ?other = i

- same(x, j, i)
- same(x, i, j)
- undoes(j, x)

### check 2 holds(e, e)

Clause 19, line 69:

?one = e, ?other = e, ?any = ?A, `List0` = \[x\], `Total0` = 1, ?thing = ?B, `List1` = \[e\], `Total1` = 1

- equal(e, e)
- equal(e, e)
- every ?A for equal(x, ?A): \[x\]
- 1 = count(\[x\])
- 1 = 1
- every ?B for equal(e, ?B): \[e\]
- 1 = count(\[e\])
- 1 = 1

### check 2 holds(x, x)

Clause 19, line 69:

?one = x, ?other = x, ?any = ?A, `List0` = \[x\], `Total0` = 1, ?thing = ?B, `List1` = \[e\], `Total1` = 1

- equal(x, x)
- equal(x, x)
- every ?A for equal(x, ?A): \[x\]
- 1 = count(\[x\])
- 1 = 1
- every ?B for equal(e, ?B): \[e\]
- 1 = count(\[e\])
- 1 = 1

### check 2 holds(i, i)

Clause 19, line 69:

?one = i, ?other = i, ?any = ?A, `List0` = \[x\], `Total0` = 1, ?thing = ?B, `List1` = \[e\], `Total1` = 1

- equal(i, i)
- equal(i, i)
- every ?A for equal(x, ?A): \[x\]
- 1 = count(\[x\])
- 1 = 1
- every ?B for equal(e, ?B): \[e\]
- 1 = count(\[e\])
- 1 = 1

### check 2 holds(j, j)

Clause 19, line 69:

?one = j, ?other = j, ?any = ?A, `List0` = \[x\], `Total0` = 1, ?thing = ?B, `List1` = \[e\], `Total1` = 1

- equal(j, j)
- equal(j, j)
- every ?A for equal(x, ?A): \[x\]
- 1 = count(\[x\])
- 1 = 1
- every ?B for equal(e, ?B): \[e\]
- 1 = count(\[e\])
- 1 = 1

### check 2 holds(j, i)

Clause 19, line 69:

?one = j, ?other = i, ?any = ?A, `List0` = \[x\], `Total0` = 1, ?thing = ?B, `List1` = \[e\], `Total1` = 1

- equal(j, i)
- equal(i, j)
- every ?A for equal(x, ?A): \[x\]
- 1 = count(\[x\])
- 1 = 1
- every ?B for equal(e, ?B): \[e\]
- 1 = count(\[e\])
- 1 = 1

### check 2 holds(i, j)

Clause 19, line 69:

?one = i, ?other = j, ?any = ?A, `List0` = \[x\], `Total0` = 1, ?thing = ?B, `List1` = \[e\], `Total1` = 1

- equal(i, j)
- equal(j, i)
- every ?A for equal(x, ?A): \[x\]
- 1 = count(\[x\])
- 1 = 1
- every ?B for equal(e, ?B): \[e\]
- 1 = count(\[e\])
- 1 = 1

## Derived facts

### question 1(?C, ?D, ?E)

- question 1(x, i, j)
- question 1(x, j, i)

### same(?C, ?D, ?E)

- same(x, i, j)
- same(x, j, i)

### equal(?C, ?D)

- equal(e, e)
- equal(x, x)
- equal(i, i)
- equal(j, j)
- equal(j, i)
- equal(i, j)

### product(?C, ?D, ?E)

- product(e, e, e)
- product(e, x, x)
- product(e, i, i)
- product(e, j, j)
- product(x, e, x)
- product(i, e, i)
- product(j, e, j)
- product(x, i, e)
- product(x, j, e)
- product(i, x, e)
- product(j, x, e)

### check 1 holds(?C, ?D, ?E)

- check 1 holds(x, i, j)
- check 1 holds(x, j, i)

### check 1 fails(?C, ?D, ?E)

No answers.

### check 2 holds(?C, ?D)

- check 2 holds(e, e)
- check 2 holds(x, x)
- check 2 holds(i, i)
- check 2 holds(j, j)
- check 2 holds(j, i)
- check 2 holds(i, j)

### check 2 fails(?C, ?D)

No answers.

## Calls

### question 1(?A, ?B, ?C)

- question 1(x, i, j)
- question 1(x, j, i)

### same(?D, ?E, ?F)

- same(x, i, j)
- same(x, j, i)

### equal(i, i)

Yes.

### equal(i, j)

Yes.

### equal(j, i)

Yes.

### equal(j, j)

Yes.

### product(?G, ?H, ?I)

- product(e, e, e)
- product(e, x, x)
- product(e, i, i)
- product(e, j, j)
- product(x, e, x)
- product(i, e, i)
- product(j, e, j)
- product(x, i, e)
- product(x, j, e)
- product(i, x, e)
- product(j, x, e)

### product(e, ?J, ?K)

- product(e, e, e)
- product(e, x, x)
- product(e, i, i)
- product(e, j, j)

### product(e, e, ?L)

- product(e, e, e)

### product(e, x, ?L)

- product(e, x, x)

### product(e, i, ?L)

- product(e, i, i)

### product(e, j, ?L)

- product(e, j, j)

### product(x, ?J, ?K)

- product(x, e, x)
- product(x, i, e)
- product(x, j, e)

### product(x, e, ?L)

- product(x, e, x)

### product(x, i, ?L)

- product(x, i, e)

### product(x, j, ?L)

- product(x, j, e)

### product(i, ?J, ?K)

- product(i, e, i)
- product(i, x, e)

### product(i, e, ?L)

- product(i, e, i)

### product(i, x, ?L)

- product(i, x, e)

### product(j, ?J, ?K)

- product(j, e, j)
- product(j, x, e)

### product(j, e, ?L)

- product(j, e, j)

### product(j, x, ?L)

- product(j, x, e)

### product(i, i, ?L)

No answers.

### product(i, j, ?L)

No answers.

### product(j, i, ?L)

No answers.

### product(j, j, ?L)

No answers.

### product(x, x, ?L)

No answers.

### check 1 holds(?M, ?N, ?O)

- check 1 holds(x, i, j)
- check 1 holds(x, j, i)

### same(x, j, i)

Yes.

### same(x, i, j)

Yes.

### check 1 fails(?P, ?Q, ?R)

No answers.

### check 1 holds(x, i, j)

Yes.

### check 1 holds(x, j, i)

Yes.

### check 2 holds(?S, ?T)

- check 2 holds(e, e)
- check 2 holds(x, x)
- check 2 holds(i, i)
- check 2 holds(j, j)
- check 2 holds(j, i)
- check 2 holds(i, j)

### equal(?U, ?V)

- equal(e, e)
- equal(x, x)
- equal(i, i)
- equal(j, j)
- equal(j, i)
- equal(i, j)

### equal(e, e)

Yes.

### equal(x, ?W)

- equal(x, x)

### md:count(\[x\], ?X)

- md:count(\[x\], 1)

### equal(e, ?Y)

- equal(e, e)

### md:count(\[e\], ?Z)

- md:count(\[e\], 1)

### equal(x, x)

Yes.

### check 2 fails(?A1, ?B1)

No answers.

### check 2 holds(e, e)

Yes.

### check 2 holds(x, x)

Yes.

### check 2 holds(i, i)

Yes.

### check 2 holds(j, j)

Yes.

### check 2 holds(j, i)

Yes.

### check 2 holds(i, j)

Yes.

### equal(x, i)

No.

### same(x, i, i)

No.
