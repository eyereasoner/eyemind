# Proof in Logic Markdown

## Answers

### points(?name, ?object)

- points(x, a)
- points(z, b)
- points(y, a)
- points(q, b)
- points(r, b)

### holds(?object, ?value)

- holds(a, b)

### same(x, ?other, ?object)

- same(x, y, a)

## Check results

### points(?name, ?object)

- [x] points(x, a)
- [x] points(z, b)
- [x] points(y, a)
- [x] points(q, b)
- [x] points(r, b)

### same(?one, ?other, ?object)

- [x] same(x, y, a)
- [x] same(z, q, b)
- [x] same(y, x, a)
- [x] same(q, z, b)
- [x] same(z, r, b)
- [x] same(q, r, b)
- [x] same(r, z, b)
- [x] same(r, q, b)

## Steps

### question 1(x, a)

Clause 12, line 53:

?name = x, ?object = a

- points(x, a)

### points(x, a)

Clause 7, line 20:

?name = x, ?object = a

- address(x, a)

### question 1(z, b)

Clause 12, line 53:

?name = z, ?object = b

- points(z, b)

### points(z, b)

Clause 7, line 20:

?name = z, ?object = b

- address(z, b)

### question 1(y, a)

Clause 12, line 53:

?name = y, ?object = a

- points(y, a)

### points(y, a)

Clause 8, line 24:

?to = y, ?from = x, ?object = a

- copy(y, x)
- points(x, a)

### question 1(q, b)

Clause 12, line 53:

?name = q, ?object = b

- points(q, b)

### points(q, b)

Clause 10, line 37:

?to = q, ?pointer = x, ?object = a, ?value = b

- load(q, x)
- points(x, a)
- holds(a, b)

### holds(a, b)

Clause 9, line 31:

?pointer = y, ?name = z, ?object = a, ?value = b

- store(y, z)
- points(y, a)
- points(z, b)

### question 1(r, b)

Clause 12, line 53:

?name = r, ?object = b

- points(r, b)

### points(r, b)

Clause 8, line 24:

?to = r, ?from = q, ?object = b

- copy(r, q)
- points(q, b)

### question 2(a, b)

Clause 14, line 54:

?object = a, ?value = b

- holds(a, b)

### question 3(y, a)

Clause 16, line 55:

?other = y, ?object = a

- same(x, y, a)

### same(x, y, a)

Clause 11, line 45:

?one = x, ?object = a, ?other = y

- points(x, a)
- points(y, a)
- x \!= y

### same(z, q, b)

Clause 11, line 45:

?one = z, ?object = b, ?other = q

- points(z, b)
- points(q, b)
- z \!= q

### same(y, x, a)

Clause 11, line 45:

?one = y, ?object = a, ?other = x

- points(y, a)
- points(x, a)
- y \!= x

### same(q, z, b)

Clause 11, line 45:

?one = q, ?object = b, ?other = z

- points(q, b)
- points(z, b)
- q \!= z

### same(z, r, b)

Clause 11, line 45:

?one = z, ?object = b, ?other = r

- points(z, b)
- points(r, b)
- z \!= r

### same(q, r, b)

Clause 11, line 45:

?one = q, ?object = b, ?other = r

- points(q, b)
- points(r, b)
- q \!= r

### same(r, z, b)

Clause 11, line 45:

?one = r, ?object = b, ?other = z

- points(r, b)
- points(z, b)
- r \!= z

### same(r, q, b)

Clause 11, line 45:

?one = r, ?object = b, ?other = q

- points(r, b)
- points(q, b)
- r \!= q

### check 1 holds(x, a)

Clause 18, line 61:

?name = x, ?object = a, ?any = x

- points(x, a)
- address(x, a)

### check 1 holds(z, b)

Clause 18, line 61:

?name = z, ?object = b, ?any = z

- points(z, b)
- address(z, b)

### check 1 holds(y, a)

Clause 18, line 61:

?name = y, ?object = a, ?any = x

- points(y, a)
- address(x, a)

### check 1 holds(q, b)

Clause 18, line 61:

?name = q, ?object = b, ?any = z

- points(q, b)
- address(z, b)

### check 1 holds(r, b)

Clause 18, line 61:

?name = r, ?object = b, ?any = z

- points(r, b)
- address(z, b)

### check 2 holds(x, y, a)

Clause 22, line 65:

?one = x, ?other = y, ?object = a

- same(x, y, a)
- points(y, a)
- same(y, x, a)

### check 2 holds(z, q, b)

Clause 22, line 65:

?one = z, ?other = q, ?object = b

- same(z, q, b)
- points(q, b)
- same(q, z, b)

### check 2 holds(y, x, a)

Clause 22, line 65:

?one = y, ?other = x, ?object = a

- same(y, x, a)
- points(x, a)
- same(x, y, a)

### check 2 holds(q, z, b)

Clause 22, line 65:

?one = q, ?other = z, ?object = b

- same(q, z, b)
- points(z, b)
- same(z, q, b)

### check 2 holds(z, r, b)

Clause 22, line 65:

?one = z, ?other = r, ?object = b

- same(z, r, b)
- points(r, b)
- same(r, z, b)

### check 2 holds(q, r, b)

Clause 22, line 65:

?one = q, ?other = r, ?object = b

- same(q, r, b)
- points(r, b)
- same(r, q, b)

### check 2 holds(r, z, b)

Clause 22, line 65:

?one = r, ?other = z, ?object = b

- same(r, z, b)
- points(z, b)
- same(z, r, b)

### check 2 holds(r, q, b)

Clause 22, line 65:

?one = r, ?other = q, ?object = b

- same(r, q, b)
- points(q, b)
- same(q, r, b)

## Derived facts

### question 1(?A, ?B)

- question 1(x, a)
- question 1(z, b)
- question 1(y, a)
- question 1(q, b)
- question 1(r, b)

### points(?A, ?B)

- points(x, a)
- points(z, b)
- points(y, a)
- points(q, b)
- points(r, b)

### holds(?A, ?B)

- holds(a, b)

### question 2(?A, ?B)

- question 2(a, b)

### question 3(?A, ?B)

- question 3(y, a)

### same(?A, ?B, ?C)

- same(x, y, a)
- same(z, q, b)
- same(y, x, a)
- same(q, z, b)
- same(z, r, b)
- same(q, r, b)
- same(r, z, b)
- same(r, q, b)

### check 1 holds(?A, ?B)

- check 1 holds(x, a)
- check 1 holds(z, b)
- check 1 holds(y, a)
- check 1 holds(q, b)
- check 1 holds(r, b)

### check 1 fails(?A, ?B)

No answers.

### check 2 holds(?A, ?B, ?C)

- check 2 holds(x, y, a)
- check 2 holds(z, q, b)
- check 2 holds(y, x, a)
- check 2 holds(q, z, b)
- check 2 holds(z, r, b)
- check 2 holds(q, r, b)
- check 2 holds(r, z, b)
- check 2 holds(r, q, b)

### check 2 fails(?A, ?B, ?C)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(x, a)
- question 1(z, b)
- question 1(y, a)
- question 1(q, b)
- question 1(r, b)

### points(?C, ?D)

- points(x, a)
- points(z, b)
- points(y, a)
- points(q, b)
- points(r, b)

### points(x, ?E)

- points(x, a)

### points(q, ?E)

- points(q, b)

### holds(a, ?F)

- holds(a, b)

### points(y, ?G)

- points(y, a)

### points(z, ?H)

- points(z, b)

### question 2(?I, ?J)

- question 2(a, b)

### holds(?K, ?L)

- holds(a, b)

### question 3(?M, ?N)

- question 3(y, a)

### same(x, ?O, ?P)

- same(x, y, a)

### points(?Q, a)

- points(x, a)
- points(y, a)

### points(?Q, b)

- points(z, b)
- points(q, b)
- points(r, b)

### check 1 holds(?R, ?S)

- check 1 holds(x, a)
- check 1 holds(z, b)
- check 1 holds(y, a)
- check 1 holds(q, b)
- check 1 holds(r, b)

### check 1 fails(?T, ?U)

No answers.

### check 1 holds(x, a)

Yes.

### check 1 holds(z, b)

Yes.

### check 1 holds(y, a)

Yes.

### check 1 holds(q, b)

Yes.

### check 1 holds(r, b)

Yes.

### check 2 holds(?V, ?W, ?X)

- check 2 holds(x, y, a)
- check 2 holds(z, q, b)
- check 2 holds(y, x, a)
- check 2 holds(q, z, b)
- check 2 holds(z, r, b)
- check 2 holds(q, r, b)
- check 2 holds(r, z, b)
- check 2 holds(r, q, b)

### same(?Y, ?Z, ?A1)

- same(x, y, a)
- same(z, q, b)
- same(y, x, a)
- same(q, z, b)
- same(z, r, b)
- same(q, r, b)
- same(r, z, b)
- same(r, q, b)

### points(y, a)

Yes.

### same(y, x, a)

Yes.

### points(q, b)

Yes.

### same(q, z, b)

Yes.

### points(x, a)

Yes.

### same(x, y, a)

Yes.

### points(z, b)

Yes.

### same(z, q, b)

Yes.

### points(r, b)

Yes.

### same(r, z, b)

Yes.

### same(r, q, b)

Yes.

### same(z, r, b)

Yes.

### same(q, r, b)

Yes.

### check 2 fails(?B1, ?C1, ?D1)

No answers.

### check 2 holds(x, y, a)

Yes.

### check 2 holds(z, q, b)

Yes.

### check 2 holds(y, x, a)

Yes.

### check 2 holds(q, z, b)

Yes.

### check 2 holds(z, r, b)

Yes.

### check 2 holds(q, r, b)

Yes.

### check 2 holds(r, z, b)

Yes.

### check 2 holds(r, q, b)

Yes.

### holds(a, b)

Yes.

### same(x, x, a)

No.

### points(x, b)

No.

### points(q, a)

No.
