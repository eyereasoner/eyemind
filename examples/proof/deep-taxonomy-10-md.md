# Proof in Logic Markdown

## Answers

### type(?thing, n10)

- type(ind, n10)

### categories(?thing, ?number)

- categories(ind, 31)

## Check results

### type(?thing, n10)

- [x] type(ind, n10)

### categories(?thing, ?number)

- [x] categories(ind, 31)

## Steps

### question 1(ind)

Clause 34, line 68:

?thing = ind

- type(ind, n10)

### type(ind, n10)

Clause 32, line 56:

?thing = ind, ?category = n9, ?wide = n10

- type(ind, n9)
- wider(n9, n10)

### type(ind, n9)

Clause 32, line 56:

?thing = ind, ?category = n8, ?wide = n9

- type(ind, n8)
- wider(n8, n9)

### type(ind, n8)

Clause 32, line 56:

?thing = ind, ?category = n7, ?wide = n8

- type(ind, n7)
- wider(n7, n8)

### type(ind, n7)

Clause 32, line 56:

?thing = ind, ?category = n6, ?wide = n7

- type(ind, n6)
- wider(n6, n7)

### type(ind, n6)

Clause 32, line 56:

?thing = ind, ?category = n5, ?wide = n6

- type(ind, n5)
- wider(n5, n6)

### type(ind, n5)

Clause 32, line 56:

?thing = ind, ?category = n4, ?wide = n5

- type(ind, n4)
- wider(n4, n5)

### type(ind, n4)

Clause 32, line 56:

?thing = ind, ?category = n3, ?wide = n4

- type(ind, n3)
- wider(n3, n4)

### type(ind, n3)

Clause 32, line 56:

?thing = ind, ?category = n2, ?wide = n3

- type(ind, n2)
- wider(n2, n3)

### type(ind, n2)

Clause 32, line 56:

?thing = ind, ?category = n1, ?wide = n2

- type(ind, n1)
- wider(n1, n2)

### type(ind, n1)

Clause 32, line 56:

?thing = ind, ?category = n0, ?wide = n1

- type(ind, n0)
- wider(n0, n1)

### type(ind, n0)

Clause 1, line 10.

### type(ind, i1)

Clause 32, line 56:

?thing = ind, ?category = n0, ?wide = i1

- type(ind, n0)
- wider(n0, i1)

### type(ind, j1)

Clause 32, line 56:

?thing = ind, ?category = n0, ?wide = j1

- type(ind, n0)
- wider(n0, j1)

### type(ind, i2)

Clause 32, line 56:

?thing = ind, ?category = n1, ?wide = i2

- type(ind, n1)
- wider(n1, i2)

### type(ind, j2)

Clause 32, line 56:

?thing = ind, ?category = n1, ?wide = j2

- type(ind, n1)
- wider(n1, j2)

### type(ind, i3)

Clause 32, line 56:

?thing = ind, ?category = n2, ?wide = i3

- type(ind, n2)
- wider(n2, i3)

### type(ind, j3)

Clause 32, line 56:

?thing = ind, ?category = n2, ?wide = j3

- type(ind, n2)
- wider(n2, j3)

### type(ind, i4)

Clause 32, line 56:

?thing = ind, ?category = n3, ?wide = i4

- type(ind, n3)
- wider(n3, i4)

### type(ind, j4)

Clause 32, line 56:

?thing = ind, ?category = n3, ?wide = j4

- type(ind, n3)
- wider(n3, j4)

### type(ind, i5)

Clause 32, line 56:

?thing = ind, ?category = n4, ?wide = i5

- type(ind, n4)
- wider(n4, i5)

### type(ind, j5)

Clause 32, line 56:

?thing = ind, ?category = n4, ?wide = j5

- type(ind, n4)
- wider(n4, j5)

### type(ind, i6)

Clause 32, line 56:

?thing = ind, ?category = n5, ?wide = i6

- type(ind, n5)
- wider(n5, i6)

### type(ind, j6)

Clause 32, line 56:

?thing = ind, ?category = n5, ?wide = j6

- type(ind, n5)
- wider(n5, j6)

### type(ind, i7)

Clause 32, line 56:

?thing = ind, ?category = n6, ?wide = i7

- type(ind, n6)
- wider(n6, i7)

### type(ind, j7)

Clause 32, line 56:

?thing = ind, ?category = n6, ?wide = j7

- type(ind, n6)
- wider(n6, j7)

### type(ind, i8)

Clause 32, line 56:

?thing = ind, ?category = n7, ?wide = i8

- type(ind, n7)
- wider(n7, i8)

### type(ind, j8)

Clause 32, line 56:

?thing = ind, ?category = n7, ?wide = j8

- type(ind, n7)
- wider(n7, j8)

### type(ind, i9)

Clause 32, line 56:

?thing = ind, ?category = n8, ?wide = i9

- type(ind, n8)
- wider(n8, i9)

### type(ind, j9)

Clause 32, line 56:

?thing = ind, ?category = n8, ?wide = j9

- type(ind, n8)
- wider(n8, j9)

### type(ind, i10)

Clause 32, line 56:

?thing = ind, ?category = n9, ?wide = i10

- type(ind, n9)
- wider(n9, i10)

### type(ind, j10)

Clause 32, line 56:

?thing = ind, ?category = n9, ?wide = j10

- type(ind, n9)
- wider(n9, j10)

### question 2(ind, 31)

Clause 36, line 69:

?thing = ind, ?number = 31

- categories(ind, 31)

### categories(ind, 31)

Clause 33, line 61:

?thing = ind, ?category = ?A, `List0` = \[i1, i10, i2, i3, i4, i5, i6, i7, i8, i9, j1, j10, j2, j3, j4, j5, j6, j7, j8, j9, n0, n1, n10, n2, n3, n4, n5, n6, n7, n8, n9\], ?number = 31

- type(ind, n0)
- every ?A for type(ind, ?A): \[i1, i10, i2, i3, i4, i5, i6, i7, i8, i9, j1, j10, j2, j3, j4, j5, j6, j7, j8, j9, n0, n1, n10, n2, n3, n4, n5, n6, n7, n8, n9\]
- 31 = count(\[i1, i10, i2, i3, i4, i5, i6, i7, i8, i9, j1, j10, j2, j3, j4, j5, j6, j7, j8, j9, n0, n1, n10, n2, n3, n4, n5, n6, n7, n8, n9\])

### check 1 holds(ind)

Clause 38, line 75:

?thing = ind

- type(ind, n10)
- type(ind, n9)
- type(ind, n0)

### check 2 holds(ind, 31)

Clause 42, line 82:

?thing = ind, ?number = 31

- categories(ind, 31)
- ?number must be a number
- 31 = 3 \* 10 + 1

## Derived facts

### question 1(?B)

- question 1(ind)

### type(?B, ?C)

- type(ind, n1)
- type(ind, i1)
- type(ind, j1)
- type(ind, n2)
- type(ind, i2)
- type(ind, j2)
- type(ind, n3)
- type(ind, i3)
- type(ind, j3)
- type(ind, n4)
- type(ind, i4)
- type(ind, j4)
- type(ind, n5)
- type(ind, i5)
- type(ind, j5)
- type(ind, n6)
- type(ind, i6)
- type(ind, j6)
- type(ind, n7)
- type(ind, i7)
- type(ind, j7)
- type(ind, n8)
- type(ind, i8)
- type(ind, j8)
- type(ind, n9)
- type(ind, i9)
- type(ind, j9)
- type(ind, n10)
- type(ind, i10)
- type(ind, j10)

### question 2(?B, ?C)

- question 2(ind, 31)

### categories(?B, ?C)

- categories(ind, 31)

### check 1 holds(?B)

- check 1 holds(ind)

### check 1 fails(?B)

No answers.

### check 2 holds(?B, ?C)

- check 2 holds(ind, 31)

### check 2 fails(?B, ?C)

No answers.

## Calls

### question 1(?A)

- question 1(ind)

### type(?B, n10)

- type(ind, n10)

### type(?C, ?D)

- type(ind, n1)
- type(ind, i1)
- type(ind, j1)
- type(ind, n2)
- type(ind, i2)
- type(ind, j2)
- type(ind, n3)
- type(ind, i3)
- type(ind, j3)
- type(ind, n4)
- type(ind, i4)
- type(ind, j4)
- type(ind, n5)
- type(ind, i5)
- type(ind, j5)
- type(ind, n6)
- type(ind, i6)
- type(ind, j6)
- type(ind, n7)
- type(ind, i7)
- type(ind, j7)
- type(ind, n8)
- type(ind, i8)
- type(ind, j8)
- type(ind, n9)
- type(ind, i9)
- type(ind, j9)
- type(ind, n10)
- type(ind, i10)
- type(ind, j10)
- type(ind, n0)

### question 2(?E, ?F)

- question 2(ind, 31)

### categories(?G, ?H)

- categories(ind, 31)

### type(?I, n0)

- type(ind, n0)

### type(ind, ?J)

- type(ind, n1)
- type(ind, i1)
- type(ind, j1)
- type(ind, n2)
- type(ind, i2)
- type(ind, j2)
- type(ind, n3)
- type(ind, i3)
- type(ind, j3)
- type(ind, n4)
- type(ind, i4)
- type(ind, j4)
- type(ind, n5)
- type(ind, i5)
- type(ind, j5)
- type(ind, n6)
- type(ind, i6)
- type(ind, j6)
- type(ind, n7)
- type(ind, i7)
- type(ind, j7)
- type(ind, n8)
- type(ind, i8)
- type(ind, j8)
- type(ind, n9)
- type(ind, i9)
- type(ind, j9)
- type(ind, n10)
- type(ind, i10)
- type(ind, j10)
- type(ind, n0)

### md:count(\[i1, i10, i2, i3, i4, i5, i6, i7, i8, i9, j1, j10, j2, j3, j4, j5, j6, j7, j8, j9, n0, n1, n10, n2, n3, n4, n5, n6, n7, n8, n9\], ?K)

- md:count(\[i1, i10, i2, i3, i4, i5, i6, i7, i8, i9, j1, j10, j2, j3, j4, j5, j6, j7, j8, j9, n0, n1, n10, n2, n3, n4, n5, n6, n7, n8, n9\], 31)

### check 1 holds(?L)

- check 1 holds(ind)

### type(ind, n9)

Yes.

### type(ind, n0)

Yes.

### check 1 fails(?M)

No answers.

### check 1 holds(ind)

Yes.

### check 2 holds(?N, ?O)

- check 2 holds(ind, 31)

### check 2 fails(?P, ?Q)

No answers.

### check 2 holds(ind, 31)

Yes.

### type(ind, n10)

Yes.

### categories(ind, 31)

Yes.

### type(n0, n10)

No.
