# Proof in Logic Markdown

## Answers

### means(?n, ?meaning, ?rest)

- means(1, \[open, door\], "\[\]")
- means(2, \[close, window\], \[please\])

### command(?n, ?meaning)

- command(1, \[open, door\])

### puzzling(?n, ?words)

- puzzling(3, \[door, open\])

## Check results

### means(?n, (?verb, ?noun), ?rest)

- [x] means(1, \[open, door\], "\[\]")
- [x] means(2, \[close, window\], \[please\])

### command(?n, ?meaning)

- [x] command(1, \[open, door\])

## Steps

### question 1(1, \[open, door\], "\[\]")

Clause 13, line 49:

?n = 1, ?meaning = \[open, door\], ?rest = "\[\]"

- means(1, \[open, door\], "\[\]")

### means(1, \[open, door\], "\[\]")

Clause 9, line 29:

?n = 1, ?verb = open, ?noun = door, ?rest = "\[\]"

- begins(1, open, \[door\])
- noun(door)

### begins(1, open, \[door\])

Clause 8, line 24:

?n = 1, ?verb = open, ?rest = \[door\]

- said(1, \[open, door\])
- verb(open)

### question 1(2, \[close, window\], \[please\])

Clause 13, line 49:

?n = 2, ?meaning = \[close, window\], ?rest = \[please\]

- means(2, \[close, window\], \[please\])

### means(2, \[close, window\], \[please\])

Clause 9, line 29:

?n = 2, ?verb = close, ?noun = window, ?rest = \[please\]

- begins(2, close, \[window, please\])
- noun(window)

### begins(2, close, \[window, please\])

Clause 8, line 24:

?n = 2, ?verb = close, ?rest = \[window, please\]

- said(2, \[close, window, please\])
- verb(close)

### question 2(1, \[open, door\])

Clause 15, line 50:

?n = 1, ?meaning = \[open, door\]

- command(1, \[open, door\])

### command(1, \[open, door\])

Clause 10, line 34:

?n = 1, ?meaning = \[open, door\]

- means(1, \[open, door\], "\[\]")

### question 3(3, \[door, open\])

Clause 17, line 51:

?n = 3, ?words = \[door, open\]

- puzzling(3, \[door, open\])

### puzzling(3, \[door, open\])

Clause 11, line 38:

?n = 3, ?words = \[door, open\]

- said(3, \[door, open\])
- not understood(3)

### understood(1)

Clause 12, line 43:

?n = 1, ?meaning = \[open, door\], ?rest = "\[\]"

- means(1, \[open, door\], "\[\]")

### understood(2)

Clause 12, line 43:

?n = 2, ?meaning = \[close, window\], ?rest = \[please\]

- means(2, \[close, window\], \[please\])

### check 1 holds(1, open, door, "\[\]")

Clause 19, line 57:

?n = 1, ?verb = open, ?noun = door, ?rest = "\[\]"

- means(1, \[open, door\], "\[\]")
- said(1, \[open, door\])
- verb(open)
- noun(door)

### check 1 holds(2, close, window, \[please\])

Clause 19, line 57:

?n = 2, ?verb = close, ?noun = window, ?rest = \[please\]

- means(2, \[close, window\], \[please\])
- said(2, \[close, window, please\])
- verb(close)
- noun(window)

### check 2 holds(1, \[open, door\])

Clause 23, line 63:

?n = 1, ?meaning = \[open, door\]

- command(1, \[open, door\])
- said(1, \[open, door\])

## Derived facts

### question 1(?A, ?B, ?C)

- question 1(1, \[open, door\], "\[\]")
- question 1(2, \[close, window\], \[please\])

### means(?A, ?B, ?C)

- means(1, \[open, door\], "\[\]")
- means(2, \[close, window\], \[please\])

### begins(?A, ?B, ?C)

- begins(1, open, \[door\])
- begins(2, close, \[window, please\])

### question 2(?A, ?B)

- question 2(1, \[open, door\])

### command(?A, ?B)

- command(1, \[open, door\])

### question 3(?A, ?B)

- question 3(3, \[door, open\])

### puzzling(?A, ?B)

- puzzling(3, \[door, open\])

### understood(?A)

- understood(1)
- understood(2)

### check 1 holds(?A, ?B, ?C, ?D)

- check 1 holds(1, open, door, "\[\]")
- check 1 holds(2, close, window, \[please\])

### check 1 fails(?A, ?B, ?C, ?D)

No answers.

### check 2 holds(?A, ?B)

- check 2 holds(1, \[open, door\])

### check 2 fails(?A, ?B)

No answers.

## Calls

### question 1(?A, ?B, ?C)

- question 1(1, \[open, door\], "\[\]")
- question 1(2, \[close, window\], \[please\])

### means(?D, ?E, ?F)

- means(1, \[open, door\], "\[\]")
- means(2, \[close, window\], \[please\])

### begins(?G, ?H, `[I, ...J]`)

- begins(1, open, \[door\])
- begins(2, close, \[window, please\])

### question 2(?K, ?L)

- question 2(1, \[open, door\])

### command(?M, ?N)

- command(1, \[open, door\])

### means(?O, ?P, "\[\]")

- means(1, \[open, door\], "\[\]")

### question 3(?Q, ?R)

- question 3(3, \[door, open\])

### puzzling(?S, ?T)

- puzzling(3, \[door, open\])

### understood(1)

Yes.

### understood(2)

Yes.

### understood(3)

No.

### check 1 holds(?U, ?V, ?W, ?X)

- check 1 holds(1, open, door, "\[\]")
- check 1 holds(2, close, window, \[please\])

### means(?Y, \[?Z, ?A1\], ?B1)

- means(1, \[open, door\], "\[\]")
- means(2, \[close, window\], \[please\])

### check 1 fails(?C1, ?D1, ?E1, ?F1)

No answers.

### check 1 holds(1, open, door, "\[\]")

Yes.

### check 1 holds(2, close, window, \[please\])

Yes.

### check 2 holds(?G1, ?H1)

- check 2 holds(1, \[open, door\])

### check 2 fails(?I1, ?J1)

No answers.

### check 2 holds(1, \[open, door\])

Yes.

### command(1, \[open, door\])

Yes.

### means(2, \[close, window\], \[please\])

Yes.

### command(2, \[close, window\])

No.

### puzzling(3, \[door, open\])

Yes.

### puzzling(1, \[open, door\])

No.
