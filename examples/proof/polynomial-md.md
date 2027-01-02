# Proof in Logic Markdown

## Answers

### root(?name, ?x, ?y)

- root(real, 1, 0)
- root(real, 2, 0)
- root(real, 3, 0)
- root(real, 4, 0)
- root(complex, 0, 1)
- root(complex, 1, 1)
- root(complex, 3, 2)
- root(complex, 5, 1)

### complete(?name)

- complete(real)
- complete(complex)

## Check results

### root(real, ?x, ?y)

- [x] root(real, 1, 0)
- [x] root(real, 2, 0)
- [x] root(real, 3, 0)
- [x] root(real, 4, 0)

### root(complex, ?x, ?y)

- [x] root(complex, 0, 1)
- [x] root(complex, 1, 1)
- [x] root(complex, 3, 2)
- [x] root(complex, 5, 1)

## Steps

### question 1(real, 1, 0)

Clause 21, line 71:

?name = real, ?x = 1, ?y = 0

- root(real, 1, 0)

### root(real, 1, 0)

Clause 19, line 58:

?name = real, ?x = 1, ?y = 0

- value(4, real, 1, 0, "\[\]", 0, 0)

### value(4, real, 1, 0, "\[\]", 0, 0)

Clause 18, line 50:

?n = 3, ?name = real, ?x = 1, ?y = 0, ?p = 24, ?q = 0, ?rest = "\[\]", ?a = -24, ?b = 0, ?next = 4, ?c = 0, ?d = 0

- value(3, real, 1, 0, \[\[24, 0\]\], -24, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 0 = -24 \* 1 - 0 \* 0 + 24
- ?q must be a number
- 0 = -24 \* 0 + 0 \* 1 + 0

### value(3, real, 1, 0, \[\[24, 0\]\], -24, 0)

Clause 18, line 50:

?n = 2, ?name = real, ?x = 1, ?y = 0, ?p = -50, ?q = 0, ?rest = \[\[24, 0\]\], ?a = 26, ?b = 0, ?next = 3, ?c = -24, ?d = 0

- value(2, real, 1, 0, \[\[-50, 0\], \[24, 0\]\], 26, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -24 = 26 \* 1 - 0 \* 0 + -50
- ?q must be a number
- 0 = 26 \* 0 + 0 \* 1 + 0

### value(2, real, 1, 0, \[\[-50, 0\], \[24, 0\]\], 26, 0)

Clause 18, line 50:

?n = 1, ?name = real, ?x = 1, ?y = 0, ?p = 35, ?q = 0, ?rest = \[\[-50, 0\], \[24, 0\]\], ?a = -9, ?b = 0, ?next = 2, ?c = 26, ?d = 0

- value(1, real, 1, 0, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -9, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 26 = -9 \* 1 - 0 \* 0 + 35
- ?q must be a number
- 0 = -9 \* 0 + 0 \* 1 + 0

### value(1, real, 1, 0, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -9, 0)

Clause 18, line 50:

?n = 0, ?name = real, ?x = 1, ?y = 0, ?p = -10, ?q = 0, ?rest = \[\[35, 0\], \[-50, 0\], \[24, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -9, ?d = 0

- value(0, real, 1, 0, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -9 = 1 \* 1 - 0 \* 0 + -10
- ?q must be a number
- 0 = 1 \* 0 + 0 \* 1 + 0

### value(0, real, 1, 0, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)

Clause 17, line 45:

?name = real, ?x = 1, ?y = 0, ?a = 1, ?b = 0, ?rest = \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\]

- candidate(real, 1, 0)
- equation(real, \[\[1, 0\], \[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\])

### candidate(real, 1, 0)

Clause 16, line 34:

?name = real, ?last = 24, ?x = 1, ?y = 0, ?size = 1

- last(real, 24)
- number(1)
- number(0)
- ?x must be a number
- ?y must be a number
- 1 = 1 \* 1 + 0 \* 0
- 1 \> 0
- ?last must be a number
- mod(24 \* 24, 1) = 0

### question 1(real, 2, 0)

Clause 21, line 71:

?name = real, ?x = 2, ?y = 0

- root(real, 2, 0)

### root(real, 2, 0)

Clause 19, line 58:

?name = real, ?x = 2, ?y = 0

- value(4, real, 2, 0, "\[\]", 0, 0)

### value(4, real, 2, 0, "\[\]", 0, 0)

Clause 18, line 50:

?n = 3, ?name = real, ?x = 2, ?y = 0, ?p = 24, ?q = 0, ?rest = "\[\]", ?a = -12, ?b = 0, ?next = 4, ?c = 0, ?d = 0

- value(3, real, 2, 0, \[\[24, 0\]\], -12, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 0 = -12 \* 2 - 0 \* 0 + 24
- ?q must be a number
- 0 = -12 \* 0 + 0 \* 2 + 0

### value(3, real, 2, 0, \[\[24, 0\]\], -12, 0)

Clause 18, line 50:

?n = 2, ?name = real, ?x = 2, ?y = 0, ?p = -50, ?q = 0, ?rest = \[\[24, 0\]\], ?a = 19, ?b = 0, ?next = 3, ?c = -12, ?d = 0

- value(2, real, 2, 0, \[\[-50, 0\], \[24, 0\]\], 19, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -12 = 19 \* 2 - 0 \* 0 + -50
- ?q must be a number
- 0 = 19 \* 0 + 0 \* 2 + 0

### value(2, real, 2, 0, \[\[-50, 0\], \[24, 0\]\], 19, 0)

Clause 18, line 50:

?n = 1, ?name = real, ?x = 2, ?y = 0, ?p = 35, ?q = 0, ?rest = \[\[-50, 0\], \[24, 0\]\], ?a = -8, ?b = 0, ?next = 2, ?c = 19, ?d = 0

- value(1, real, 2, 0, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -8, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 19 = -8 \* 2 - 0 \* 0 + 35
- ?q must be a number
- 0 = -8 \* 0 + 0 \* 2 + 0

### value(1, real, 2, 0, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -8, 0)

Clause 18, line 50:

?n = 0, ?name = real, ?x = 2, ?y = 0, ?p = -10, ?q = 0, ?rest = \[\[35, 0\], \[-50, 0\], \[24, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -8, ?d = 0

- value(0, real, 2, 0, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -8 = 1 \* 2 - 0 \* 0 + -10
- ?q must be a number
- 0 = 1 \* 0 + 0 \* 2 + 0

### value(0, real, 2, 0, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)

Clause 17, line 45:

?name = real, ?x = 2, ?y = 0, ?a = 1, ?b = 0, ?rest = \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\]

- candidate(real, 2, 0)
- equation(real, \[\[1, 0\], \[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\])

### candidate(real, 2, 0)

Clause 16, line 34:

?name = real, ?last = 24, ?x = 2, ?y = 0, ?size = 4

- last(real, 24)
- number(2)
- number(0)
- ?x must be a number
- ?y must be a number
- 4 = 2 \* 2 + 0 \* 0
- 4 \> 0
- ?last must be a number
- mod(24 \* 24, 4) = 0

### question 1(real, 3, 0)

Clause 21, line 71:

?name = real, ?x = 3, ?y = 0

- root(real, 3, 0)

### root(real, 3, 0)

Clause 19, line 58:

?name = real, ?x = 3, ?y = 0

- value(4, real, 3, 0, "\[\]", 0, 0)

### value(4, real, 3, 0, "\[\]", 0, 0)

Clause 18, line 50:

?n = 3, ?name = real, ?x = 3, ?y = 0, ?p = 24, ?q = 0, ?rest = "\[\]", ?a = -8, ?b = 0, ?next = 4, ?c = 0, ?d = 0

- value(3, real, 3, 0, \[\[24, 0\]\], -8, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 0 = -8 \* 3 - 0 \* 0 + 24
- ?q must be a number
- 0 = -8 \* 0 + 0 \* 3 + 0

### value(3, real, 3, 0, \[\[24, 0\]\], -8, 0)

Clause 18, line 50:

?n = 2, ?name = real, ?x = 3, ?y = 0, ?p = -50, ?q = 0, ?rest = \[\[24, 0\]\], ?a = 14, ?b = 0, ?next = 3, ?c = -8, ?d = 0

- value(2, real, 3, 0, \[\[-50, 0\], \[24, 0\]\], 14, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -8 = 14 \* 3 - 0 \* 0 + -50
- ?q must be a number
- 0 = 14 \* 0 + 0 \* 3 + 0

### value(2, real, 3, 0, \[\[-50, 0\], \[24, 0\]\], 14, 0)

Clause 18, line 50:

?n = 1, ?name = real, ?x = 3, ?y = 0, ?p = 35, ?q = 0, ?rest = \[\[-50, 0\], \[24, 0\]\], ?a = -7, ?b = 0, ?next = 2, ?c = 14, ?d = 0

- value(1, real, 3, 0, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -7, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 14 = -7 \* 3 - 0 \* 0 + 35
- ?q must be a number
- 0 = -7 \* 0 + 0 \* 3 + 0

### value(1, real, 3, 0, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -7, 0)

Clause 18, line 50:

?n = 0, ?name = real, ?x = 3, ?y = 0, ?p = -10, ?q = 0, ?rest = \[\[35, 0\], \[-50, 0\], \[24, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -7, ?d = 0

- value(0, real, 3, 0, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -7 = 1 \* 3 - 0 \* 0 + -10
- ?q must be a number
- 0 = 1 \* 0 + 0 \* 3 + 0

### value(0, real, 3, 0, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)

Clause 17, line 45:

?name = real, ?x = 3, ?y = 0, ?a = 1, ?b = 0, ?rest = \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\]

- candidate(real, 3, 0)
- equation(real, \[\[1, 0\], \[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\])

### candidate(real, 3, 0)

Clause 16, line 34:

?name = real, ?last = 24, ?x = 3, ?y = 0, ?size = 9

- last(real, 24)
- number(3)
- number(0)
- ?x must be a number
- ?y must be a number
- 9 = 3 \* 3 + 0 \* 0
- 9 \> 0
- ?last must be a number
- mod(24 \* 24, 9) = 0

### question 1(real, 4, 0)

Clause 21, line 71:

?name = real, ?x = 4, ?y = 0

- root(real, 4, 0)

### root(real, 4, 0)

Clause 19, line 58:

?name = real, ?x = 4, ?y = 0

- value(4, real, 4, 0, "\[\]", 0, 0)

### value(4, real, 4, 0, "\[\]", 0, 0)

Clause 18, line 50:

?n = 3, ?name = real, ?x = 4, ?y = 0, ?p = 24, ?q = 0, ?rest = "\[\]", ?a = -6, ?b = 0, ?next = 4, ?c = 0, ?d = 0

- value(3, real, 4, 0, \[\[24, 0\]\], -6, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 0 = -6 \* 4 - 0 \* 0 + 24
- ?q must be a number
- 0 = -6 \* 0 + 0 \* 4 + 0

### value(3, real, 4, 0, \[\[24, 0\]\], -6, 0)

Clause 18, line 50:

?n = 2, ?name = real, ?x = 4, ?y = 0, ?p = -50, ?q = 0, ?rest = \[\[24, 0\]\], ?a = 11, ?b = 0, ?next = 3, ?c = -6, ?d = 0

- value(2, real, 4, 0, \[\[-50, 0\], \[24, 0\]\], 11, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -6 = 11 \* 4 - 0 \* 0 + -50
- ?q must be a number
- 0 = 11 \* 0 + 0 \* 4 + 0

### value(2, real, 4, 0, \[\[-50, 0\], \[24, 0\]\], 11, 0)

Clause 18, line 50:

?n = 1, ?name = real, ?x = 4, ?y = 0, ?p = 35, ?q = 0, ?rest = \[\[-50, 0\], \[24, 0\]\], ?a = -6, ?b = 0, ?next = 2, ?c = 11, ?d = 0

- value(1, real, 4, 0, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -6, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 11 = -6 \* 4 - 0 \* 0 + 35
- ?q must be a number
- 0 = -6 \* 0 + 0 \* 4 + 0

### value(1, real, 4, 0, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -6, 0)

Clause 18, line 50:

?n = 0, ?name = real, ?x = 4, ?y = 0, ?p = -10, ?q = 0, ?rest = \[\[35, 0\], \[-50, 0\], \[24, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -6, ?d = 0

- value(0, real, 4, 0, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -6 = 1 \* 4 - 0 \* 0 + -10
- ?q must be a number
- 0 = 1 \* 0 + 0 \* 4 + 0

### value(0, real, 4, 0, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)

Clause 17, line 45:

?name = real, ?x = 4, ?y = 0, ?a = 1, ?b = 0, ?rest = \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\]

- candidate(real, 4, 0)
- equation(real, \[\[1, 0\], \[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\])

### candidate(real, 4, 0)

Clause 16, line 34:

?name = real, ?last = 24, ?x = 4, ?y = 0, ?size = 16

- last(real, 24)
- number(4)
- number(0)
- ?x must be a number
- ?y must be a number
- 16 = 4 \* 4 + 0 \* 0
- 16 \> 0
- ?last must be a number
- mod(24 \* 24, 16) = 0

### question 1(complex, 0, 1)

Clause 21, line 71:

?name = complex, ?x = 0, ?y = 1

- root(complex, 0, 1)

### root(complex, 0, 1)

Clause 19, line 58:

?name = complex, ?x = 0, ?y = 1

- value(4, complex, 0, 1, "\[\]", 0, 0)

### value(4, complex, 0, 1, "\[\]", 0, 0)

Clause 18, line 50:

?n = 3, ?name = complex, ?x = 0, ?y = 1, ?p = -26, ?q = 0, ?rest = "\[\]", ?a = 0, ?b = -26, ?next = 4, ?c = 0, ?d = 0

- value(3, complex, 0, 1, \[\[-26, 0\]\], 0, -26)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 0 = 0 \* 0 - -26 \* 1 + -26
- ?q must be a number
- 0 = 0 \* 1 + -26 \* 0 + 0

### value(3, complex, 0, 1, \[\[-26, 0\]\], 0, -26)

Clause 18, line 50:

?n = 2, ?name = complex, ?x = 0, ?y = 1, ?p = 24, ?q = -44, ?rest = \[\[-26, 0\]\], ?a = 18, ?b = 24, ?next = 3, ?c = 0, ?d = -26

- value(2, complex, 0, 1, \[\[24, -44\], \[-26, 0\]\], 18, 24)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 0 = 18 \* 0 - 24 \* 1 + 24
- ?q must be a number
- -26 = 18 \* 1 + 24 \* 0 + -44

### value(2, complex, 0, 1, \[\[24, -44\], \[-26, 0\]\], 18, 24)

Clause 18, line 50:

?n = 1, ?name = complex, ?x = 0, ?y = 1, ?p = 14, ?q = 33, ?rest = \[\[24, -44\], \[-26, 0\]\], ?a = -9, ?b = -4, ?next = 2, ?c = 18, ?d = 24

- value(1, complex, 0, 1, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -9, -4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 18 = -9 \* 0 - -4 \* 1 + 14
- ?q must be a number
- 24 = -9 \* 1 + -4 \* 0 + 33

### value(1, complex, 0, 1, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -9, -4)

Clause 18, line 50:

?n = 0, ?name = complex, ?x = 0, ?y = 1, ?p = -9, ?q = -5, ?rest = \[\[14, 33\], \[24, -44\], \[-26, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -9, ?d = -4

- value(0, complex, 0, 1, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -9 = 1 \* 0 - 0 \* 1 + -9
- ?q must be a number
- -4 = 1 \* 1 + 0 \* 0 + -5

### value(0, complex, 0, 1, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)

Clause 17, line 45:

?name = complex, ?x = 0, ?y = 1, ?a = 1, ?b = 0, ?rest = \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\]

- candidate(complex, 0, 1)
- equation(complex, \[\[1, 0\], \[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\])

### candidate(complex, 0, 1)

Clause 16, line 34:

?name = complex, ?last = 26, ?x = 0, ?y = 1, ?size = 1

- last(complex, 26)
- number(0)
- number(1)
- ?x must be a number
- ?y must be a number
- 1 = 0 \* 0 + 1 \* 1
- 1 \> 0
- ?last must be a number
- mod(26 \* 26, 1) = 0

### question 1(complex, 1, 1)

Clause 21, line 71:

?name = complex, ?x = 1, ?y = 1

- root(complex, 1, 1)

### root(complex, 1, 1)

Clause 19, line 58:

?name = complex, ?x = 1, ?y = 1

- value(4, complex, 1, 1, "\[\]", 0, 0)

### value(4, complex, 1, 1, "\[\]", 0, 0)

Clause 18, line 50:

?n = 3, ?name = complex, ?x = 1, ?y = 1, ?p = -26, ?q = 0, ?rest = "\[\]", ?a = 13, ?b = -13, ?next = 4, ?c = 0, ?d = 0

- value(3, complex, 1, 1, \[\[-26, 0\]\], 13, -13)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 0 = 13 \* 1 - -13 \* 1 + -26
- ?q must be a number
- 0 = 13 \* 1 + -13 \* 1 + 0

### value(3, complex, 1, 1, \[\[-26, 0\]\], 13, -13)

Clause 18, line 50:

?n = 2, ?name = complex, ?x = 1, ?y = 1, ?p = 24, ?q = -44, ?rest = \[\[-26, 0\]\], ?a = 10, ?b = 21, ?next = 3, ?c = 13, ?d = -13

- value(2, complex, 1, 1, \[\[24, -44\], \[-26, 0\]\], 10, 21)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 13 = 10 \* 1 - 21 \* 1 + 24
- ?q must be a number
- -13 = 10 \* 1 + 21 \* 1 + -44

### value(2, complex, 1, 1, \[\[24, -44\], \[-26, 0\]\], 10, 21)

Clause 18, line 50:

?n = 1, ?name = complex, ?x = 1, ?y = 1, ?p = 14, ?q = 33, ?rest = \[\[24, -44\], \[-26, 0\]\], ?a = -8, ?b = -4, ?next = 2, ?c = 10, ?d = 21

- value(1, complex, 1, 1, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -8, -4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 10 = -8 \* 1 - -4 \* 1 + 14
- ?q must be a number
- 21 = -8 \* 1 + -4 \* 1 + 33

### value(1, complex, 1, 1, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -8, -4)

Clause 18, line 50:

?n = 0, ?name = complex, ?x = 1, ?y = 1, ?p = -9, ?q = -5, ?rest = \[\[14, 33\], \[24, -44\], \[-26, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -8, ?d = -4

- value(0, complex, 1, 1, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -8 = 1 \* 1 - 0 \* 1 + -9
- ?q must be a number
- -4 = 1 \* 1 + 0 \* 1 + -5

### value(0, complex, 1, 1, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)

Clause 17, line 45:

?name = complex, ?x = 1, ?y = 1, ?a = 1, ?b = 0, ?rest = \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\]

- candidate(complex, 1, 1)
- equation(complex, \[\[1, 0\], \[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\])

### candidate(complex, 1, 1)

Clause 16, line 34:

?name = complex, ?last = 26, ?x = 1, ?y = 1, ?size = 2

- last(complex, 26)
- number(1)
- number(1)
- ?x must be a number
- ?y must be a number
- 2 = 1 \* 1 + 1 \* 1
- 2 \> 0
- ?last must be a number
- mod(26 \* 26, 2) = 0

### question 1(complex, 3, 2)

Clause 21, line 71:

?name = complex, ?x = 3, ?y = 2

- root(complex, 3, 2)

### root(complex, 3, 2)

Clause 19, line 58:

?name = complex, ?x = 3, ?y = 2

- value(4, complex, 3, 2, "\[\]", 0, 0)

### value(4, complex, 3, 2, "\[\]", 0, 0)

Clause 18, line 50:

?n = 3, ?name = complex, ?x = 3, ?y = 2, ?p = -26, ?q = 0, ?rest = "\[\]", ?a = 6, ?b = -4, ?next = 4, ?c = 0, ?d = 0

- value(3, complex, 3, 2, \[\[-26, 0\]\], 6, -4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 0 = 6 \* 3 - -4 \* 2 + -26
- ?q must be a number
- 0 = 6 \* 2 + -4 \* 3 + 0

### value(3, complex, 3, 2, \[\[-26, 0\]\], 6, -4)

Clause 18, line 50:

?n = 2, ?name = complex, ?x = 3, ?y = 2, ?p = 24, ?q = -44, ?rest = \[\[-26, 0\]\], ?a = 2, ?b = 12, ?next = 3, ?c = 6, ?d = -4

- value(2, complex, 3, 2, \[\[24, -44\], \[-26, 0\]\], 2, 12)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 6 = 2 \* 3 - 12 \* 2 + 24
- ?q must be a number
- -4 = 2 \* 2 + 12 \* 3 + -44

### value(2, complex, 3, 2, \[\[24, -44\], \[-26, 0\]\], 2, 12)

Clause 18, line 50:

?n = 1, ?name = complex, ?x = 3, ?y = 2, ?p = 14, ?q = 33, ?rest = \[\[24, -44\], \[-26, 0\]\], ?a = -6, ?b = -3, ?next = 2, ?c = 2, ?d = 12

- value(1, complex, 3, 2, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -6, -3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 2 = -6 \* 3 - -3 \* 2 + 14
- ?q must be a number
- 12 = -6 \* 2 + -3 \* 3 + 33

### value(1, complex, 3, 2, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -6, -3)

Clause 18, line 50:

?n = 0, ?name = complex, ?x = 3, ?y = 2, ?p = -9, ?q = -5, ?rest = \[\[14, 33\], \[24, -44\], \[-26, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -6, ?d = -3

- value(0, complex, 3, 2, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -6 = 1 \* 3 - 0 \* 2 + -9
- ?q must be a number
- -3 = 1 \* 2 + 0 \* 3 + -5

### value(0, complex, 3, 2, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)

Clause 17, line 45:

?name = complex, ?x = 3, ?y = 2, ?a = 1, ?b = 0, ?rest = \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\]

- candidate(complex, 3, 2)
- equation(complex, \[\[1, 0\], \[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\])

### candidate(complex, 3, 2)

Clause 16, line 34:

?name = complex, ?last = 26, ?x = 3, ?y = 2, ?size = 13

- last(complex, 26)
- number(3)
- number(2)
- ?x must be a number
- ?y must be a number
- 13 = 3 \* 3 + 2 \* 2
- 13 \> 0
- ?last must be a number
- mod(26 \* 26, 13) = 0

### question 1(complex, 5, 1)

Clause 21, line 71:

?name = complex, ?x = 5, ?y = 1

- root(complex, 5, 1)

### root(complex, 5, 1)

Clause 19, line 58:

?name = complex, ?x = 5, ?y = 1

- value(4, complex, 5, 1, "\[\]", 0, 0)

### value(4, complex, 5, 1, "\[\]", 0, 0)

Clause 18, line 50:

?n = 3, ?name = complex, ?x = 5, ?y = 1, ?p = -26, ?q = 0, ?rest = "\[\]", ?a = 5, ?b = -1, ?next = 4, ?c = 0, ?d = 0

- value(3, complex, 5, 1, \[\[-26, 0\]\], 5, -1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 0 = 5 \* 5 - -1 \* 1 + -26
- ?q must be a number
- 0 = 5 \* 1 + -1 \* 5 + 0

### value(3, complex, 5, 1, \[\[-26, 0\]\], 5, -1)

Clause 18, line 50:

?n = 2, ?name = complex, ?x = 5, ?y = 1, ?p = 24, ?q = -44, ?rest = \[\[-26, 0\]\], ?a = -2, ?b = 9, ?next = 3, ?c = 5, ?d = -1

- value(2, complex, 5, 1, \[\[24, -44\], \[-26, 0\]\], -2, 9)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 5 = -2 \* 5 - 9 \* 1 + 24
- ?q must be a number
- -1 = -2 \* 1 + 9 \* 5 + -44

### value(2, complex, 5, 1, \[\[24, -44\], \[-26, 0\]\], -2, 9)

Clause 18, line 50:

?n = 1, ?name = complex, ?x = 5, ?y = 1, ?p = 14, ?q = 33, ?rest = \[\[24, -44\], \[-26, 0\]\], ?a = -4, ?b = -4, ?next = 2, ?c = -2, ?d = 9

- value(1, complex, 5, 1, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -4, -4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -2 = -4 \* 5 - -4 \* 1 + 14
- ?q must be a number
- 9 = -4 \* 1 + -4 \* 5 + 33

### value(1, complex, 5, 1, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -4, -4)

Clause 18, line 50:

?n = 0, ?name = complex, ?x = 5, ?y = 1, ?p = -9, ?q = -5, ?rest = \[\[14, 33\], \[24, -44\], \[-26, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -4, ?d = -4

- value(0, complex, 5, 1, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -4 = 1 \* 5 - 0 \* 1 + -9
- ?q must be a number
- -4 = 1 \* 1 + 0 \* 5 + -5

### value(0, complex, 5, 1, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)

Clause 17, line 45:

?name = complex, ?x = 5, ?y = 1, ?a = 1, ?b = 0, ?rest = \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\]

- candidate(complex, 5, 1)
- equation(complex, \[\[1, 0\], \[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\])

### candidate(complex, 5, 1)

Clause 16, line 34:

?name = complex, ?last = 26, ?x = 5, ?y = 1, ?size = 26

- last(complex, 26)
- number(5)
- number(1)
- ?x must be a number
- ?y must be a number
- 26 = 5 \* 5 + 1 \* 1
- 26 \> 0
- ?last must be a number
- mod(26 \* 26, 26) = 0

### value(0, real, -4, -4, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)

Clause 17, line 45:

?name = real, ?x = -4, ?y = -4, ?a = 1, ?b = 0, ?rest = \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\]

- candidate(real, -4, -4)
- equation(real, \[\[1, 0\], \[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\])

### candidate(real, -4, -4)

Clause 16, line 34:

?name = real, ?last = 24, ?x = -4, ?y = -4, ?size = 32

- last(real, 24)
- number(-4)
- number(-4)
- ?x must be a number
- ?y must be a number
- 32 = -4 \* -4 + -4 \* -4
- 32 \> 0
- ?last must be a number
- mod(24 \* 24, 32) = 0

### value(0, real, -4, 0, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)

Clause 17, line 45:

?name = real, ?x = -4, ?y = 0, ?a = 1, ?b = 0, ?rest = \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\]

- candidate(real, -4, 0)
- equation(real, \[\[1, 0\], \[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\])

### candidate(real, -4, 0)

Clause 16, line 34:

?name = real, ?last = 24, ?x = -4, ?y = 0, ?size = 16

- last(real, 24)
- number(-4)
- number(0)
- ?x must be a number
- ?y must be a number
- 16 = -4 \* -4 + 0 \* 0
- 16 \> 0
- ?last must be a number
- mod(24 \* 24, 16) = 0

### value(0, real, -4, 4, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)

Clause 17, line 45:

?name = real, ?x = -4, ?y = 4, ?a = 1, ?b = 0, ?rest = \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\]

- candidate(real, -4, 4)
- equation(real, \[\[1, 0\], \[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\])

### candidate(real, -4, 4)

Clause 16, line 34:

?name = real, ?last = 24, ?x = -4, ?y = 4, ?size = 32

- last(real, 24)
- number(-4)
- number(4)
- ?x must be a number
- ?y must be a number
- 32 = -4 \* -4 + 4 \* 4
- 32 \> 0
- ?last must be a number
- mod(24 \* 24, 32) = 0

### value(0, real, -3, -3, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)

Clause 17, line 45:

?name = real, ?x = -3, ?y = -3, ?a = 1, ?b = 0, ?rest = \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\]

- candidate(real, -3, -3)
- equation(real, \[\[1, 0\], \[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\])

### candidate(real, -3, -3)

Clause 16, line 34:

?name = real, ?last = 24, ?x = -3, ?y = -3, ?size = 18

- last(real, 24)
- number(-3)
- number(-3)
- ?x must be a number
- ?y must be a number
- 18 = -3 \* -3 + -3 \* -3
- 18 \> 0
- ?last must be a number
- mod(24 \* 24, 18) = 0

### value(0, real, -3, 0, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)

Clause 17, line 45:

?name = real, ?x = -3, ?y = 0, ?a = 1, ?b = 0, ?rest = \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\]

- candidate(real, -3, 0)
- equation(real, \[\[1, 0\], \[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\])

### candidate(real, -3, 0)

Clause 16, line 34:

?name = real, ?last = 24, ?x = -3, ?y = 0, ?size = 9

- last(real, 24)
- number(-3)
- number(0)
- ?x must be a number
- ?y must be a number
- 9 = -3 \* -3 + 0 \* 0
- 9 \> 0
- ?last must be a number
- mod(24 \* 24, 9) = 0

### value(0, real, -3, 3, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)

Clause 17, line 45:

?name = real, ?x = -3, ?y = 3, ?a = 1, ?b = 0, ?rest = \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\]

- candidate(real, -3, 3)
- equation(real, \[\[1, 0\], \[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\])

### candidate(real, -3, 3)

Clause 16, line 34:

?name = real, ?last = 24, ?x = -3, ?y = 3, ?size = 18

- last(real, 24)
- number(-3)
- number(3)
- ?x must be a number
- ?y must be a number
- 18 = -3 \* -3 + 3 \* 3
- 18 \> 0
- ?last must be a number
- mod(24 \* 24, 18) = 0

### value(0, real, -2, -2, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)

Clause 17, line 45:

?name = real, ?x = -2, ?y = -2, ?a = 1, ?b = 0, ?rest = \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\]

- candidate(real, -2, -2)
- equation(real, \[\[1, 0\], \[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\])

### candidate(real, -2, -2)

Clause 16, line 34:

?name = real, ?last = 24, ?x = -2, ?y = -2, ?size = 8

- last(real, 24)
- number(-2)
- number(-2)
- ?x must be a number
- ?y must be a number
- 8 = -2 \* -2 + -2 \* -2
- 8 \> 0
- ?last must be a number
- mod(24 \* 24, 8) = 0

### value(0, real, -2, 0, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)

Clause 17, line 45:

?name = real, ?x = -2, ?y = 0, ?a = 1, ?b = 0, ?rest = \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\]

- candidate(real, -2, 0)
- equation(real, \[\[1, 0\], \[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\])

### candidate(real, -2, 0)

Clause 16, line 34:

?name = real, ?last = 24, ?x = -2, ?y = 0, ?size = 4

- last(real, 24)
- number(-2)
- number(0)
- ?x must be a number
- ?y must be a number
- 4 = -2 \* -2 + 0 \* 0
- 4 \> 0
- ?last must be a number
- mod(24 \* 24, 4) = 0

### value(0, real, -2, 2, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)

Clause 17, line 45:

?name = real, ?x = -2, ?y = 2, ?a = 1, ?b = 0, ?rest = \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\]

- candidate(real, -2, 2)
- equation(real, \[\[1, 0\], \[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\])

### candidate(real, -2, 2)

Clause 16, line 34:

?name = real, ?last = 24, ?x = -2, ?y = 2, ?size = 8

- last(real, 24)
- number(-2)
- number(2)
- ?x must be a number
- ?y must be a number
- 8 = -2 \* -2 + 2 \* 2
- 8 \> 0
- ?last must be a number
- mod(24 \* 24, 8) = 0

### value(0, real, -1, -1, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)

Clause 17, line 45:

?name = real, ?x = -1, ?y = -1, ?a = 1, ?b = 0, ?rest = \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\]

- candidate(real, -1, -1)
- equation(real, \[\[1, 0\], \[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\])

### candidate(real, -1, -1)

Clause 16, line 34:

?name = real, ?last = 24, ?x = -1, ?y = -1, ?size = 2

- last(real, 24)
- number(-1)
- number(-1)
- ?x must be a number
- ?y must be a number
- 2 = -1 \* -1 + -1 \* -1
- 2 \> 0
- ?last must be a number
- mod(24 \* 24, 2) = 0

### value(0, real, -1, 0, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)

Clause 17, line 45:

?name = real, ?x = -1, ?y = 0, ?a = 1, ?b = 0, ?rest = \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\]

- candidate(real, -1, 0)
- equation(real, \[\[1, 0\], \[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\])

### candidate(real, -1, 0)

Clause 16, line 34:

?name = real, ?last = 24, ?x = -1, ?y = 0, ?size = 1

- last(real, 24)
- number(-1)
- number(0)
- ?x must be a number
- ?y must be a number
- 1 = -1 \* -1 + 0 \* 0
- 1 \> 0
- ?last must be a number
- mod(24 \* 24, 1) = 0

### value(0, real, -1, 1, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)

Clause 17, line 45:

?name = real, ?x = -1, ?y = 1, ?a = 1, ?b = 0, ?rest = \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\]

- candidate(real, -1, 1)
- equation(real, \[\[1, 0\], \[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\])

### candidate(real, -1, 1)

Clause 16, line 34:

?name = real, ?last = 24, ?x = -1, ?y = 1, ?size = 2

- last(real, 24)
- number(-1)
- number(1)
- ?x must be a number
- ?y must be a number
- 2 = -1 \* -1 + 1 \* 1
- 2 \> 0
- ?last must be a number
- mod(24 \* 24, 2) = 0

### value(0, real, 0, -4, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)

Clause 17, line 45:

?name = real, ?x = 0, ?y = -4, ?a = 1, ?b = 0, ?rest = \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\]

- candidate(real, 0, -4)
- equation(real, \[\[1, 0\], \[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\])

### candidate(real, 0, -4)

Clause 16, line 34:

?name = real, ?last = 24, ?x = 0, ?y = -4, ?size = 16

- last(real, 24)
- number(0)
- number(-4)
- ?x must be a number
- ?y must be a number
- 16 = 0 \* 0 + -4 \* -4
- 16 \> 0
- ?last must be a number
- mod(24 \* 24, 16) = 0

### value(0, real, 0, -3, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)

Clause 17, line 45:

?name = real, ?x = 0, ?y = -3, ?a = 1, ?b = 0, ?rest = \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\]

- candidate(real, 0, -3)
- equation(real, \[\[1, 0\], \[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\])

### candidate(real, 0, -3)

Clause 16, line 34:

?name = real, ?last = 24, ?x = 0, ?y = -3, ?size = 9

- last(real, 24)
- number(0)
- number(-3)
- ?x must be a number
- ?y must be a number
- 9 = 0 \* 0 + -3 \* -3
- 9 \> 0
- ?last must be a number
- mod(24 \* 24, 9) = 0

### value(0, real, 0, -2, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)

Clause 17, line 45:

?name = real, ?x = 0, ?y = -2, ?a = 1, ?b = 0, ?rest = \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\]

- candidate(real, 0, -2)
- equation(real, \[\[1, 0\], \[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\])

### candidate(real, 0, -2)

Clause 16, line 34:

?name = real, ?last = 24, ?x = 0, ?y = -2, ?size = 4

- last(real, 24)
- number(0)
- number(-2)
- ?x must be a number
- ?y must be a number
- 4 = 0 \* 0 + -2 \* -2
- 4 \> 0
- ?last must be a number
- mod(24 \* 24, 4) = 0

### value(0, real, 0, -1, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)

Clause 17, line 45:

?name = real, ?x = 0, ?y = -1, ?a = 1, ?b = 0, ?rest = \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\]

- candidate(real, 0, -1)
- equation(real, \[\[1, 0\], \[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\])

### candidate(real, 0, -1)

Clause 16, line 34:

?name = real, ?last = 24, ?x = 0, ?y = -1, ?size = 1

- last(real, 24)
- number(0)
- number(-1)
- ?x must be a number
- ?y must be a number
- 1 = 0 \* 0 + -1 \* -1
- 1 \> 0
- ?last must be a number
- mod(24 \* 24, 1) = 0

### value(0, real, 0, 1, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)

Clause 17, line 45:

?name = real, ?x = 0, ?y = 1, ?a = 1, ?b = 0, ?rest = \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\]

- candidate(real, 0, 1)
- equation(real, \[\[1, 0\], \[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\])

### candidate(real, 0, 1)

Clause 16, line 34:

?name = real, ?last = 24, ?x = 0, ?y = 1, ?size = 1

- last(real, 24)
- number(0)
- number(1)
- ?x must be a number
- ?y must be a number
- 1 = 0 \* 0 + 1 \* 1
- 1 \> 0
- ?last must be a number
- mod(24 \* 24, 1) = 0

### value(0, real, 0, 2, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)

Clause 17, line 45:

?name = real, ?x = 0, ?y = 2, ?a = 1, ?b = 0, ?rest = \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\]

- candidate(real, 0, 2)
- equation(real, \[\[1, 0\], \[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\])

### candidate(real, 0, 2)

Clause 16, line 34:

?name = real, ?last = 24, ?x = 0, ?y = 2, ?size = 4

- last(real, 24)
- number(0)
- number(2)
- ?x must be a number
- ?y must be a number
- 4 = 0 \* 0 + 2 \* 2
- 4 \> 0
- ?last must be a number
- mod(24 \* 24, 4) = 0

### value(0, real, 0, 3, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)

Clause 17, line 45:

?name = real, ?x = 0, ?y = 3, ?a = 1, ?b = 0, ?rest = \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\]

- candidate(real, 0, 3)
- equation(real, \[\[1, 0\], \[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\])

### candidate(real, 0, 3)

Clause 16, line 34:

?name = real, ?last = 24, ?x = 0, ?y = 3, ?size = 9

- last(real, 24)
- number(0)
- number(3)
- ?x must be a number
- ?y must be a number
- 9 = 0 \* 0 + 3 \* 3
- 9 \> 0
- ?last must be a number
- mod(24 \* 24, 9) = 0

### value(0, real, 0, 4, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)

Clause 17, line 45:

?name = real, ?x = 0, ?y = 4, ?a = 1, ?b = 0, ?rest = \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\]

- candidate(real, 0, 4)
- equation(real, \[\[1, 0\], \[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\])

### candidate(real, 0, 4)

Clause 16, line 34:

?name = real, ?last = 24, ?x = 0, ?y = 4, ?size = 16

- last(real, 24)
- number(0)
- number(4)
- ?x must be a number
- ?y must be a number
- 16 = 0 \* 0 + 4 \* 4
- 16 \> 0
- ?last must be a number
- mod(24 \* 24, 16) = 0

### value(0, real, 1, -1, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)

Clause 17, line 45:

?name = real, ?x = 1, ?y = -1, ?a = 1, ?b = 0, ?rest = \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\]

- candidate(real, 1, -1)
- equation(real, \[\[1, 0\], \[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\])

### candidate(real, 1, -1)

Clause 16, line 34:

?name = real, ?last = 24, ?x = 1, ?y = -1, ?size = 2

- last(real, 24)
- number(1)
- number(-1)
- ?x must be a number
- ?y must be a number
- 2 = 1 \* 1 + -1 \* -1
- 2 \> 0
- ?last must be a number
- mod(24 \* 24, 2) = 0

### value(0, real, 1, 1, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)

Clause 17, line 45:

?name = real, ?x = 1, ?y = 1, ?a = 1, ?b = 0, ?rest = \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\]

- candidate(real, 1, 1)
- equation(real, \[\[1, 0\], \[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\])

### candidate(real, 1, 1)

Clause 16, line 34:

?name = real, ?last = 24, ?x = 1, ?y = 1, ?size = 2

- last(real, 24)
- number(1)
- number(1)
- ?x must be a number
- ?y must be a number
- 2 = 1 \* 1 + 1 \* 1
- 2 \> 0
- ?last must be a number
- mod(24 \* 24, 2) = 0

### value(0, real, 2, -2, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)

Clause 17, line 45:

?name = real, ?x = 2, ?y = -2, ?a = 1, ?b = 0, ?rest = \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\]

- candidate(real, 2, -2)
- equation(real, \[\[1, 0\], \[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\])

### candidate(real, 2, -2)

Clause 16, line 34:

?name = real, ?last = 24, ?x = 2, ?y = -2, ?size = 8

- last(real, 24)
- number(2)
- number(-2)
- ?x must be a number
- ?y must be a number
- 8 = 2 \* 2 + -2 \* -2
- 8 \> 0
- ?last must be a number
- mod(24 \* 24, 8) = 0

### value(0, real, 2, 2, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)

Clause 17, line 45:

?name = real, ?x = 2, ?y = 2, ?a = 1, ?b = 0, ?rest = \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\]

- candidate(real, 2, 2)
- equation(real, \[\[1, 0\], \[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\])

### candidate(real, 2, 2)

Clause 16, line 34:

?name = real, ?last = 24, ?x = 2, ?y = 2, ?size = 8

- last(real, 24)
- number(2)
- number(2)
- ?x must be a number
- ?y must be a number
- 8 = 2 \* 2 + 2 \* 2
- 8 \> 0
- ?last must be a number
- mod(24 \* 24, 8) = 0

### value(0, real, 3, -3, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)

Clause 17, line 45:

?name = real, ?x = 3, ?y = -3, ?a = 1, ?b = 0, ?rest = \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\]

- candidate(real, 3, -3)
- equation(real, \[\[1, 0\], \[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\])

### candidate(real, 3, -3)

Clause 16, line 34:

?name = real, ?last = 24, ?x = 3, ?y = -3, ?size = 18

- last(real, 24)
- number(3)
- number(-3)
- ?x must be a number
- ?y must be a number
- 18 = 3 \* 3 + -3 \* -3
- 18 \> 0
- ?last must be a number
- mod(24 \* 24, 18) = 0

### value(0, real, 3, 3, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)

Clause 17, line 45:

?name = real, ?x = 3, ?y = 3, ?a = 1, ?b = 0, ?rest = \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\]

- candidate(real, 3, 3)
- equation(real, \[\[1, 0\], \[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\])

### candidate(real, 3, 3)

Clause 16, line 34:

?name = real, ?last = 24, ?x = 3, ?y = 3, ?size = 18

- last(real, 24)
- number(3)
- number(3)
- ?x must be a number
- ?y must be a number
- 18 = 3 \* 3 + 3 \* 3
- 18 \> 0
- ?last must be a number
- mod(24 \* 24, 18) = 0

### value(0, real, 4, -4, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)

Clause 17, line 45:

?name = real, ?x = 4, ?y = -4, ?a = 1, ?b = 0, ?rest = \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\]

- candidate(real, 4, -4)
- equation(real, \[\[1, 0\], \[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\])

### candidate(real, 4, -4)

Clause 16, line 34:

?name = real, ?last = 24, ?x = 4, ?y = -4, ?size = 32

- last(real, 24)
- number(4)
- number(-4)
- ?x must be a number
- ?y must be a number
- 32 = 4 \* 4 + -4 \* -4
- 32 \> 0
- ?last must be a number
- mod(24 \* 24, 32) = 0

### value(0, real, 4, 4, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)

Clause 17, line 45:

?name = real, ?x = 4, ?y = 4, ?a = 1, ?b = 0, ?rest = \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\]

- candidate(real, 4, 4)
- equation(real, \[\[1, 0\], \[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\])

### candidate(real, 4, 4)

Clause 16, line 34:

?name = real, ?last = 24, ?x = 4, ?y = 4, ?size = 32

- last(real, 24)
- number(4)
- number(4)
- ?x must be a number
- ?y must be a number
- 32 = 4 \* 4 + 4 \* 4
- 32 \> 0
- ?last must be a number
- mod(24 \* 24, 32) = 0

### value(0, complex, -5, -1, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)

Clause 17, line 45:

?name = complex, ?x = -5, ?y = -1, ?a = 1, ?b = 0, ?rest = \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\]

- candidate(complex, -5, -1)
- equation(complex, \[\[1, 0\], \[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\])

### candidate(complex, -5, -1)

Clause 16, line 34:

?name = complex, ?last = 26, ?x = -5, ?y = -1, ?size = 26

- last(complex, 26)
- number(-5)
- number(-1)
- ?x must be a number
- ?y must be a number
- 26 = -5 \* -5 + -1 \* -1
- 26 \> 0
- ?last must be a number
- mod(26 \* 26, 26) = 0

### value(0, complex, -5, 1, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)

Clause 17, line 45:

?name = complex, ?x = -5, ?y = 1, ?a = 1, ?b = 0, ?rest = \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\]

- candidate(complex, -5, 1)
- equation(complex, \[\[1, 0\], \[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\])

### candidate(complex, -5, 1)

Clause 16, line 34:

?name = complex, ?last = 26, ?x = -5, ?y = 1, ?size = 26

- last(complex, 26)
- number(-5)
- number(1)
- ?x must be a number
- ?y must be a number
- 26 = -5 \* -5 + 1 \* 1
- 26 \> 0
- ?last must be a number
- mod(26 \* 26, 26) = 0

### value(0, complex, -3, -2, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)

Clause 17, line 45:

?name = complex, ?x = -3, ?y = -2, ?a = 1, ?b = 0, ?rest = \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\]

- candidate(complex, -3, -2)
- equation(complex, \[\[1, 0\], \[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\])

### candidate(complex, -3, -2)

Clause 16, line 34:

?name = complex, ?last = 26, ?x = -3, ?y = -2, ?size = 13

- last(complex, 26)
- number(-3)
- number(-2)
- ?x must be a number
- ?y must be a number
- 13 = -3 \* -3 + -2 \* -2
- 13 \> 0
- ?last must be a number
- mod(26 \* 26, 13) = 0

### value(0, complex, -3, 2, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)

Clause 17, line 45:

?name = complex, ?x = -3, ?y = 2, ?a = 1, ?b = 0, ?rest = \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\]

- candidate(complex, -3, 2)
- equation(complex, \[\[1, 0\], \[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\])

### candidate(complex, -3, 2)

Clause 16, line 34:

?name = complex, ?last = 26, ?x = -3, ?y = 2, ?size = 13

- last(complex, 26)
- number(-3)
- number(2)
- ?x must be a number
- ?y must be a number
- 13 = -3 \* -3 + 2 \* 2
- 13 \> 0
- ?last must be a number
- mod(26 \* 26, 13) = 0

### value(0, complex, -2, -3, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)

Clause 17, line 45:

?name = complex, ?x = -2, ?y = -3, ?a = 1, ?b = 0, ?rest = \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\]

- candidate(complex, -2, -3)
- equation(complex, \[\[1, 0\], \[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\])

### candidate(complex, -2, -3)

Clause 16, line 34:

?name = complex, ?last = 26, ?x = -2, ?y = -3, ?size = 13

- last(complex, 26)
- number(-2)
- number(-3)
- ?x must be a number
- ?y must be a number
- 13 = -2 \* -2 + -3 \* -3
- 13 \> 0
- ?last must be a number
- mod(26 \* 26, 13) = 0

### value(0, complex, -2, 0, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)

Clause 17, line 45:

?name = complex, ?x = -2, ?y = 0, ?a = 1, ?b = 0, ?rest = \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\]

- candidate(complex, -2, 0)
- equation(complex, \[\[1, 0\], \[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\])

### candidate(complex, -2, 0)

Clause 16, line 34:

?name = complex, ?last = 26, ?x = -2, ?y = 0, ?size = 4

- last(complex, 26)
- number(-2)
- number(0)
- ?x must be a number
- ?y must be a number
- 4 = -2 \* -2 + 0 \* 0
- 4 \> 0
- ?last must be a number
- mod(26 \* 26, 4) = 0

### value(0, complex, -2, 3, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)

Clause 17, line 45:

?name = complex, ?x = -2, ?y = 3, ?a = 1, ?b = 0, ?rest = \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\]

- candidate(complex, -2, 3)
- equation(complex, \[\[1, 0\], \[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\])

### candidate(complex, -2, 3)

Clause 16, line 34:

?name = complex, ?last = 26, ?x = -2, ?y = 3, ?size = 13

- last(complex, 26)
- number(-2)
- number(3)
- ?x must be a number
- ?y must be a number
- 13 = -2 \* -2 + 3 \* 3
- 13 \> 0
- ?last must be a number
- mod(26 \* 26, 13) = 0

### value(0, complex, -1, -5, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)

Clause 17, line 45:

?name = complex, ?x = -1, ?y = -5, ?a = 1, ?b = 0, ?rest = \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\]

- candidate(complex, -1, -5)
- equation(complex, \[\[1, 0\], \[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\])

### candidate(complex, -1, -5)

Clause 16, line 34:

?name = complex, ?last = 26, ?x = -1, ?y = -5, ?size = 26

- last(complex, 26)
- number(-1)
- number(-5)
- ?x must be a number
- ?y must be a number
- 26 = -1 \* -1 + -5 \* -5
- 26 \> 0
- ?last must be a number
- mod(26 \* 26, 26) = 0

### value(0, complex, -1, -1, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)

Clause 17, line 45:

?name = complex, ?x = -1, ?y = -1, ?a = 1, ?b = 0, ?rest = \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\]

- candidate(complex, -1, -1)
- equation(complex, \[\[1, 0\], \[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\])

### candidate(complex, -1, -1)

Clause 16, line 34:

?name = complex, ?last = 26, ?x = -1, ?y = -1, ?size = 2

- last(complex, 26)
- number(-1)
- number(-1)
- ?x must be a number
- ?y must be a number
- 2 = -1 \* -1 + -1 \* -1
- 2 \> 0
- ?last must be a number
- mod(26 \* 26, 2) = 0

### value(0, complex, -1, 0, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)

Clause 17, line 45:

?name = complex, ?x = -1, ?y = 0, ?a = 1, ?b = 0, ?rest = \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\]

- candidate(complex, -1, 0)
- equation(complex, \[\[1, 0\], \[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\])

### candidate(complex, -1, 0)

Clause 16, line 34:

?name = complex, ?last = 26, ?x = -1, ?y = 0, ?size = 1

- last(complex, 26)
- number(-1)
- number(0)
- ?x must be a number
- ?y must be a number
- 1 = -1 \* -1 + 0 \* 0
- 1 \> 0
- ?last must be a number
- mod(26 \* 26, 1) = 0

### value(0, complex, -1, 1, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)

Clause 17, line 45:

?name = complex, ?x = -1, ?y = 1, ?a = 1, ?b = 0, ?rest = \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\]

- candidate(complex, -1, 1)
- equation(complex, \[\[1, 0\], \[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\])

### candidate(complex, -1, 1)

Clause 16, line 34:

?name = complex, ?last = 26, ?x = -1, ?y = 1, ?size = 2

- last(complex, 26)
- number(-1)
- number(1)
- ?x must be a number
- ?y must be a number
- 2 = -1 \* -1 + 1 \* 1
- 2 \> 0
- ?last must be a number
- mod(26 \* 26, 2) = 0

### value(0, complex, -1, 5, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)

Clause 17, line 45:

?name = complex, ?x = -1, ?y = 5, ?a = 1, ?b = 0, ?rest = \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\]

- candidate(complex, -1, 5)
- equation(complex, \[\[1, 0\], \[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\])

### candidate(complex, -1, 5)

Clause 16, line 34:

?name = complex, ?last = 26, ?x = -1, ?y = 5, ?size = 26

- last(complex, 26)
- number(-1)
- number(5)
- ?x must be a number
- ?y must be a number
- 26 = -1 \* -1 + 5 \* 5
- 26 \> 0
- ?last must be a number
- mod(26 \* 26, 26) = 0

### value(0, complex, 0, -2, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)

Clause 17, line 45:

?name = complex, ?x = 0, ?y = -2, ?a = 1, ?b = 0, ?rest = \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\]

- candidate(complex, 0, -2)
- equation(complex, \[\[1, 0\], \[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\])

### candidate(complex, 0, -2)

Clause 16, line 34:

?name = complex, ?last = 26, ?x = 0, ?y = -2, ?size = 4

- last(complex, 26)
- number(0)
- number(-2)
- ?x must be a number
- ?y must be a number
- 4 = 0 \* 0 + -2 \* -2
- 4 \> 0
- ?last must be a number
- mod(26 \* 26, 4) = 0

### value(0, complex, 0, -1, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)

Clause 17, line 45:

?name = complex, ?x = 0, ?y = -1, ?a = 1, ?b = 0, ?rest = \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\]

- candidate(complex, 0, -1)
- equation(complex, \[\[1, 0\], \[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\])

### candidate(complex, 0, -1)

Clause 16, line 34:

?name = complex, ?last = 26, ?x = 0, ?y = -1, ?size = 1

- last(complex, 26)
- number(0)
- number(-1)
- ?x must be a number
- ?y must be a number
- 1 = 0 \* 0 + -1 \* -1
- 1 \> 0
- ?last must be a number
- mod(26 \* 26, 1) = 0

### value(0, complex, 0, 2, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)

Clause 17, line 45:

?name = complex, ?x = 0, ?y = 2, ?a = 1, ?b = 0, ?rest = \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\]

- candidate(complex, 0, 2)
- equation(complex, \[\[1, 0\], \[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\])

### candidate(complex, 0, 2)

Clause 16, line 34:

?name = complex, ?last = 26, ?x = 0, ?y = 2, ?size = 4

- last(complex, 26)
- number(0)
- number(2)
- ?x must be a number
- ?y must be a number
- 4 = 0 \* 0 + 2 \* 2
- 4 \> 0
- ?last must be a number
- mod(26 \* 26, 4) = 0

### value(0, complex, 1, -5, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)

Clause 17, line 45:

?name = complex, ?x = 1, ?y = -5, ?a = 1, ?b = 0, ?rest = \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\]

- candidate(complex, 1, -5)
- equation(complex, \[\[1, 0\], \[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\])

### candidate(complex, 1, -5)

Clause 16, line 34:

?name = complex, ?last = 26, ?x = 1, ?y = -5, ?size = 26

- last(complex, 26)
- number(1)
- number(-5)
- ?x must be a number
- ?y must be a number
- 26 = 1 \* 1 + -5 \* -5
- 26 \> 0
- ?last must be a number
- mod(26 \* 26, 26) = 0

### value(0, complex, 1, -1, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)

Clause 17, line 45:

?name = complex, ?x = 1, ?y = -1, ?a = 1, ?b = 0, ?rest = \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\]

- candidate(complex, 1, -1)
- equation(complex, \[\[1, 0\], \[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\])

### candidate(complex, 1, -1)

Clause 16, line 34:

?name = complex, ?last = 26, ?x = 1, ?y = -1, ?size = 2

- last(complex, 26)
- number(1)
- number(-1)
- ?x must be a number
- ?y must be a number
- 2 = 1 \* 1 + -1 \* -1
- 2 \> 0
- ?last must be a number
- mod(26 \* 26, 2) = 0

### value(0, complex, 1, 0, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)

Clause 17, line 45:

?name = complex, ?x = 1, ?y = 0, ?a = 1, ?b = 0, ?rest = \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\]

- candidate(complex, 1, 0)
- equation(complex, \[\[1, 0\], \[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\])

### candidate(complex, 1, 0)

Clause 16, line 34:

?name = complex, ?last = 26, ?x = 1, ?y = 0, ?size = 1

- last(complex, 26)
- number(1)
- number(0)
- ?x must be a number
- ?y must be a number
- 1 = 1 \* 1 + 0 \* 0
- 1 \> 0
- ?last must be a number
- mod(26 \* 26, 1) = 0

### value(0, complex, 1, 5, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)

Clause 17, line 45:

?name = complex, ?x = 1, ?y = 5, ?a = 1, ?b = 0, ?rest = \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\]

- candidate(complex, 1, 5)
- equation(complex, \[\[1, 0\], \[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\])

### candidate(complex, 1, 5)

Clause 16, line 34:

?name = complex, ?last = 26, ?x = 1, ?y = 5, ?size = 26

- last(complex, 26)
- number(1)
- number(5)
- ?x must be a number
- ?y must be a number
- 26 = 1 \* 1 + 5 \* 5
- 26 \> 0
- ?last must be a number
- mod(26 \* 26, 26) = 0

### value(0, complex, 2, -3, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)

Clause 17, line 45:

?name = complex, ?x = 2, ?y = -3, ?a = 1, ?b = 0, ?rest = \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\]

- candidate(complex, 2, -3)
- equation(complex, \[\[1, 0\], \[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\])

### candidate(complex, 2, -3)

Clause 16, line 34:

?name = complex, ?last = 26, ?x = 2, ?y = -3, ?size = 13

- last(complex, 26)
- number(2)
- number(-3)
- ?x must be a number
- ?y must be a number
- 13 = 2 \* 2 + -3 \* -3
- 13 \> 0
- ?last must be a number
- mod(26 \* 26, 13) = 0

### value(0, complex, 2, 0, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)

Clause 17, line 45:

?name = complex, ?x = 2, ?y = 0, ?a = 1, ?b = 0, ?rest = \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\]

- candidate(complex, 2, 0)
- equation(complex, \[\[1, 0\], \[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\])

### candidate(complex, 2, 0)

Clause 16, line 34:

?name = complex, ?last = 26, ?x = 2, ?y = 0, ?size = 4

- last(complex, 26)
- number(2)
- number(0)
- ?x must be a number
- ?y must be a number
- 4 = 2 \* 2 + 0 \* 0
- 4 \> 0
- ?last must be a number
- mod(26 \* 26, 4) = 0

### value(0, complex, 2, 3, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)

Clause 17, line 45:

?name = complex, ?x = 2, ?y = 3, ?a = 1, ?b = 0, ?rest = \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\]

- candidate(complex, 2, 3)
- equation(complex, \[\[1, 0\], \[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\])

### candidate(complex, 2, 3)

Clause 16, line 34:

?name = complex, ?last = 26, ?x = 2, ?y = 3, ?size = 13

- last(complex, 26)
- number(2)
- number(3)
- ?x must be a number
- ?y must be a number
- 13 = 2 \* 2 + 3 \* 3
- 13 \> 0
- ?last must be a number
- mod(26 \* 26, 13) = 0

### value(0, complex, 3, -2, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)

Clause 17, line 45:

?name = complex, ?x = 3, ?y = -2, ?a = 1, ?b = 0, ?rest = \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\]

- candidate(complex, 3, -2)
- equation(complex, \[\[1, 0\], \[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\])

### candidate(complex, 3, -2)

Clause 16, line 34:

?name = complex, ?last = 26, ?x = 3, ?y = -2, ?size = 13

- last(complex, 26)
- number(3)
- number(-2)
- ?x must be a number
- ?y must be a number
- 13 = 3 \* 3 + -2 \* -2
- 13 \> 0
- ?last must be a number
- mod(26 \* 26, 13) = 0

### value(0, complex, 5, -1, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)

Clause 17, line 45:

?name = complex, ?x = 5, ?y = -1, ?a = 1, ?b = 0, ?rest = \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\]

- candidate(complex, 5, -1)
- equation(complex, \[\[1, 0\], \[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\])

### candidate(complex, 5, -1)

Clause 16, line 34:

?name = complex, ?last = 26, ?x = 5, ?y = -1, ?size = 26

- last(complex, 26)
- number(5)
- number(-1)
- ?x must be a number
- ?y must be a number
- 26 = 5 \* 5 + -1 \* -1
- 26 \> 0
- ?last must be a number
- mod(26 \* 26, 26) = 0

### value(1, real, -4, -4, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -14, -4)

Clause 18, line 50:

?n = 0, ?name = real, ?x = -4, ?y = -4, ?p = -10, ?q = 0, ?rest = \[\[35, 0\], \[-50, 0\], \[24, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -14, ?d = -4

- value(0, real, -4, -4, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -14 = 1 \* -4 - 0 \* -4 + -10
- ?q must be a number
- -4 = 1 \* -4 + 0 \* -4 + 0

### value(1, real, -4, 0, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -14, 0)

Clause 18, line 50:

?n = 0, ?name = real, ?x = -4, ?y = 0, ?p = -10, ?q = 0, ?rest = \[\[35, 0\], \[-50, 0\], \[24, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -14, ?d = 0

- value(0, real, -4, 0, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -14 = 1 \* -4 - 0 \* 0 + -10
- ?q must be a number
- 0 = 1 \* 0 + 0 \* -4 + 0

### value(1, real, -4, 4, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -14, 4)

Clause 18, line 50:

?n = 0, ?name = real, ?x = -4, ?y = 4, ?p = -10, ?q = 0, ?rest = \[\[35, 0\], \[-50, 0\], \[24, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -14, ?d = 4

- value(0, real, -4, 4, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -14 = 1 \* -4 - 0 \* 4 + -10
- ?q must be a number
- 4 = 1 \* 4 + 0 \* -4 + 0

### value(1, real, -3, -3, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -13, -3)

Clause 18, line 50:

?n = 0, ?name = real, ?x = -3, ?y = -3, ?p = -10, ?q = 0, ?rest = \[\[35, 0\], \[-50, 0\], \[24, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -13, ?d = -3

- value(0, real, -3, -3, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -13 = 1 \* -3 - 0 \* -3 + -10
- ?q must be a number
- -3 = 1 \* -3 + 0 \* -3 + 0

### value(1, real, -3, 0, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -13, 0)

Clause 18, line 50:

?n = 0, ?name = real, ?x = -3, ?y = 0, ?p = -10, ?q = 0, ?rest = \[\[35, 0\], \[-50, 0\], \[24, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -13, ?d = 0

- value(0, real, -3, 0, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -13 = 1 \* -3 - 0 \* 0 + -10
- ?q must be a number
- 0 = 1 \* 0 + 0 \* -3 + 0

### value(1, real, -3, 3, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -13, 3)

Clause 18, line 50:

?n = 0, ?name = real, ?x = -3, ?y = 3, ?p = -10, ?q = 0, ?rest = \[\[35, 0\], \[-50, 0\], \[24, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -13, ?d = 3

- value(0, real, -3, 3, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -13 = 1 \* -3 - 0 \* 3 + -10
- ?q must be a number
- 3 = 1 \* 3 + 0 \* -3 + 0

### value(1, real, -2, -2, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -12, -2)

Clause 18, line 50:

?n = 0, ?name = real, ?x = -2, ?y = -2, ?p = -10, ?q = 0, ?rest = \[\[35, 0\], \[-50, 0\], \[24, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -12, ?d = -2

- value(0, real, -2, -2, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -12 = 1 \* -2 - 0 \* -2 + -10
- ?q must be a number
- -2 = 1 \* -2 + 0 \* -2 + 0

### value(1, real, -2, 0, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -12, 0)

Clause 18, line 50:

?n = 0, ?name = real, ?x = -2, ?y = 0, ?p = -10, ?q = 0, ?rest = \[\[35, 0\], \[-50, 0\], \[24, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -12, ?d = 0

- value(0, real, -2, 0, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -12 = 1 \* -2 - 0 \* 0 + -10
- ?q must be a number
- 0 = 1 \* 0 + 0 \* -2 + 0

### value(1, real, -2, 2, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -12, 2)

Clause 18, line 50:

?n = 0, ?name = real, ?x = -2, ?y = 2, ?p = -10, ?q = 0, ?rest = \[\[35, 0\], \[-50, 0\], \[24, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -12, ?d = 2

- value(0, real, -2, 2, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -12 = 1 \* -2 - 0 \* 2 + -10
- ?q must be a number
- 2 = 1 \* 2 + 0 \* -2 + 0

### value(1, real, -1, -1, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -11, -1)

Clause 18, line 50:

?n = 0, ?name = real, ?x = -1, ?y = -1, ?p = -10, ?q = 0, ?rest = \[\[35, 0\], \[-50, 0\], \[24, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -11, ?d = -1

- value(0, real, -1, -1, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -11 = 1 \* -1 - 0 \* -1 + -10
- ?q must be a number
- -1 = 1 \* -1 + 0 \* -1 + 0

### value(1, real, -1, 0, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -11, 0)

Clause 18, line 50:

?n = 0, ?name = real, ?x = -1, ?y = 0, ?p = -10, ?q = 0, ?rest = \[\[35, 0\], \[-50, 0\], \[24, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -11, ?d = 0

- value(0, real, -1, 0, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -11 = 1 \* -1 - 0 \* 0 + -10
- ?q must be a number
- 0 = 1 \* 0 + 0 \* -1 + 0

### value(1, real, -1, 1, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -11, 1)

Clause 18, line 50:

?n = 0, ?name = real, ?x = -1, ?y = 1, ?p = -10, ?q = 0, ?rest = \[\[35, 0\], \[-50, 0\], \[24, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -11, ?d = 1

- value(0, real, -1, 1, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -11 = 1 \* -1 - 0 \* 1 + -10
- ?q must be a number
- 1 = 1 \* 1 + 0 \* -1 + 0

### value(1, real, 0, -4, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -10, -4)

Clause 18, line 50:

?n = 0, ?name = real, ?x = 0, ?y = -4, ?p = -10, ?q = 0, ?rest = \[\[35, 0\], \[-50, 0\], \[24, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -10, ?d = -4

- value(0, real, 0, -4, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -10 = 1 \* 0 - 0 \* -4 + -10
- ?q must be a number
- -4 = 1 \* -4 + 0 \* 0 + 0

### value(1, real, 0, -3, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -10, -3)

Clause 18, line 50:

?n = 0, ?name = real, ?x = 0, ?y = -3, ?p = -10, ?q = 0, ?rest = \[\[35, 0\], \[-50, 0\], \[24, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -10, ?d = -3

- value(0, real, 0, -3, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -10 = 1 \* 0 - 0 \* -3 + -10
- ?q must be a number
- -3 = 1 \* -3 + 0 \* 0 + 0

### value(1, real, 0, -2, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -10, -2)

Clause 18, line 50:

?n = 0, ?name = real, ?x = 0, ?y = -2, ?p = -10, ?q = 0, ?rest = \[\[35, 0\], \[-50, 0\], \[24, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -10, ?d = -2

- value(0, real, 0, -2, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -10 = 1 \* 0 - 0 \* -2 + -10
- ?q must be a number
- -2 = 1 \* -2 + 0 \* 0 + 0

### value(1, real, 0, -1, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -10, -1)

Clause 18, line 50:

?n = 0, ?name = real, ?x = 0, ?y = -1, ?p = -10, ?q = 0, ?rest = \[\[35, 0\], \[-50, 0\], \[24, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -10, ?d = -1

- value(0, real, 0, -1, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -10 = 1 \* 0 - 0 \* -1 + -10
- ?q must be a number
- -1 = 1 \* -1 + 0 \* 0 + 0

### value(1, real, 0, 1, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -10, 1)

Clause 18, line 50:

?n = 0, ?name = real, ?x = 0, ?y = 1, ?p = -10, ?q = 0, ?rest = \[\[35, 0\], \[-50, 0\], \[24, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -10, ?d = 1

- value(0, real, 0, 1, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -10 = 1 \* 0 - 0 \* 1 + -10
- ?q must be a number
- 1 = 1 \* 1 + 0 \* 0 + 0

### value(1, real, 0, 2, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -10, 2)

Clause 18, line 50:

?n = 0, ?name = real, ?x = 0, ?y = 2, ?p = -10, ?q = 0, ?rest = \[\[35, 0\], \[-50, 0\], \[24, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -10, ?d = 2

- value(0, real, 0, 2, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -10 = 1 \* 0 - 0 \* 2 + -10
- ?q must be a number
- 2 = 1 \* 2 + 0 \* 0 + 0

### value(1, real, 0, 3, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -10, 3)

Clause 18, line 50:

?n = 0, ?name = real, ?x = 0, ?y = 3, ?p = -10, ?q = 0, ?rest = \[\[35, 0\], \[-50, 0\], \[24, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -10, ?d = 3

- value(0, real, 0, 3, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -10 = 1 \* 0 - 0 \* 3 + -10
- ?q must be a number
- 3 = 1 \* 3 + 0 \* 0 + 0

### value(1, real, 0, 4, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -10, 4)

Clause 18, line 50:

?n = 0, ?name = real, ?x = 0, ?y = 4, ?p = -10, ?q = 0, ?rest = \[\[35, 0\], \[-50, 0\], \[24, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -10, ?d = 4

- value(0, real, 0, 4, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -10 = 1 \* 0 - 0 \* 4 + -10
- ?q must be a number
- 4 = 1 \* 4 + 0 \* 0 + 0

### value(1, real, 1, -1, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -9, -1)

Clause 18, line 50:

?n = 0, ?name = real, ?x = 1, ?y = -1, ?p = -10, ?q = 0, ?rest = \[\[35, 0\], \[-50, 0\], \[24, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -9, ?d = -1

- value(0, real, 1, -1, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -9 = 1 \* 1 - 0 \* -1 + -10
- ?q must be a number
- -1 = 1 \* -1 + 0 \* 1 + 0

### value(1, real, 1, 1, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -9, 1)

Clause 18, line 50:

?n = 0, ?name = real, ?x = 1, ?y = 1, ?p = -10, ?q = 0, ?rest = \[\[35, 0\], \[-50, 0\], \[24, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -9, ?d = 1

- value(0, real, 1, 1, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -9 = 1 \* 1 - 0 \* 1 + -10
- ?q must be a number
- 1 = 1 \* 1 + 0 \* 1 + 0

### value(1, real, 2, -2, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -8, -2)

Clause 18, line 50:

?n = 0, ?name = real, ?x = 2, ?y = -2, ?p = -10, ?q = 0, ?rest = \[\[35, 0\], \[-50, 0\], \[24, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -8, ?d = -2

- value(0, real, 2, -2, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -8 = 1 \* 2 - 0 \* -2 + -10
- ?q must be a number
- -2 = 1 \* -2 + 0 \* 2 + 0

### value(1, real, 2, 2, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -8, 2)

Clause 18, line 50:

?n = 0, ?name = real, ?x = 2, ?y = 2, ?p = -10, ?q = 0, ?rest = \[\[35, 0\], \[-50, 0\], \[24, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -8, ?d = 2

- value(0, real, 2, 2, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -8 = 1 \* 2 - 0 \* 2 + -10
- ?q must be a number
- 2 = 1 \* 2 + 0 \* 2 + 0

### value(1, real, 3, -3, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -7, -3)

Clause 18, line 50:

?n = 0, ?name = real, ?x = 3, ?y = -3, ?p = -10, ?q = 0, ?rest = \[\[35, 0\], \[-50, 0\], \[24, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -7, ?d = -3

- value(0, real, 3, -3, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -7 = 1 \* 3 - 0 \* -3 + -10
- ?q must be a number
- -3 = 1 \* -3 + 0 \* 3 + 0

### value(1, real, 3, 3, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -7, 3)

Clause 18, line 50:

?n = 0, ?name = real, ?x = 3, ?y = 3, ?p = -10, ?q = 0, ?rest = \[\[35, 0\], \[-50, 0\], \[24, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -7, ?d = 3

- value(0, real, 3, 3, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -7 = 1 \* 3 - 0 \* 3 + -10
- ?q must be a number
- 3 = 1 \* 3 + 0 \* 3 + 0

### value(1, real, 4, -4, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -6, -4)

Clause 18, line 50:

?n = 0, ?name = real, ?x = 4, ?y = -4, ?p = -10, ?q = 0, ?rest = \[\[35, 0\], \[-50, 0\], \[24, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -6, ?d = -4

- value(0, real, 4, -4, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -6 = 1 \* 4 - 0 \* -4 + -10
- ?q must be a number
- -4 = 1 \* -4 + 0 \* 4 + 0

### value(1, real, 4, 4, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -6, 4)

Clause 18, line 50:

?n = 0, ?name = real, ?x = 4, ?y = 4, ?p = -10, ?q = 0, ?rest = \[\[35, 0\], \[-50, 0\], \[24, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -6, ?d = 4

- value(0, real, 4, 4, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -6 = 1 \* 4 - 0 \* 4 + -10
- ?q must be a number
- 4 = 1 \* 4 + 0 \* 4 + 0

### value(1, complex, -5, -1, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -14, -6)

Clause 18, line 50:

?n = 0, ?name = complex, ?x = -5, ?y = -1, ?p = -9, ?q = -5, ?rest = \[\[14, 33\], \[24, -44\], \[-26, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -14, ?d = -6

- value(0, complex, -5, -1, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -14 = 1 \* -5 - 0 \* -1 + -9
- ?q must be a number
- -6 = 1 \* -1 + 0 \* -5 + -5

### value(1, complex, -5, 1, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -14, -4)

Clause 18, line 50:

?n = 0, ?name = complex, ?x = -5, ?y = 1, ?p = -9, ?q = -5, ?rest = \[\[14, 33\], \[24, -44\], \[-26, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -14, ?d = -4

- value(0, complex, -5, 1, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -14 = 1 \* -5 - 0 \* 1 + -9
- ?q must be a number
- -4 = 1 \* 1 + 0 \* -5 + -5

### value(1, complex, -3, -2, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -12, -7)

Clause 18, line 50:

?n = 0, ?name = complex, ?x = -3, ?y = -2, ?p = -9, ?q = -5, ?rest = \[\[14, 33\], \[24, -44\], \[-26, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -12, ?d = -7

- value(0, complex, -3, -2, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -12 = 1 \* -3 - 0 \* -2 + -9
- ?q must be a number
- -7 = 1 \* -2 + 0 \* -3 + -5

### value(1, complex, -3, 2, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -12, -3)

Clause 18, line 50:

?n = 0, ?name = complex, ?x = -3, ?y = 2, ?p = -9, ?q = -5, ?rest = \[\[14, 33\], \[24, -44\], \[-26, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -12, ?d = -3

- value(0, complex, -3, 2, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -12 = 1 \* -3 - 0 \* 2 + -9
- ?q must be a number
- -3 = 1 \* 2 + 0 \* -3 + -5

### value(1, complex, -2, -3, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -11, -8)

Clause 18, line 50:

?n = 0, ?name = complex, ?x = -2, ?y = -3, ?p = -9, ?q = -5, ?rest = \[\[14, 33\], \[24, -44\], \[-26, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -11, ?d = -8

- value(0, complex, -2, -3, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -11 = 1 \* -2 - 0 \* -3 + -9
- ?q must be a number
- -8 = 1 \* -3 + 0 \* -2 + -5

### value(1, complex, -2, 0, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -11, -5)

Clause 18, line 50:

?n = 0, ?name = complex, ?x = -2, ?y = 0, ?p = -9, ?q = -5, ?rest = \[\[14, 33\], \[24, -44\], \[-26, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -11, ?d = -5

- value(0, complex, -2, 0, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -11 = 1 \* -2 - 0 \* 0 + -9
- ?q must be a number
- -5 = 1 \* 0 + 0 \* -2 + -5

### value(1, complex, -2, 3, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -11, -2)

Clause 18, line 50:

?n = 0, ?name = complex, ?x = -2, ?y = 3, ?p = -9, ?q = -5, ?rest = \[\[14, 33\], \[24, -44\], \[-26, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -11, ?d = -2

- value(0, complex, -2, 3, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -11 = 1 \* -2 - 0 \* 3 + -9
- ?q must be a number
- -2 = 1 \* 3 + 0 \* -2 + -5

### value(1, complex, -1, -5, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -10, -10)

Clause 18, line 50:

?n = 0, ?name = complex, ?x = -1, ?y = -5, ?p = -9, ?q = -5, ?rest = \[\[14, 33\], \[24, -44\], \[-26, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -10, ?d = -10

- value(0, complex, -1, -5, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -10 = 1 \* -1 - 0 \* -5 + -9
- ?q must be a number
- -10 = 1 \* -5 + 0 \* -1 + -5

### value(1, complex, -1, -1, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -10, -6)

Clause 18, line 50:

?n = 0, ?name = complex, ?x = -1, ?y = -1, ?p = -9, ?q = -5, ?rest = \[\[14, 33\], \[24, -44\], \[-26, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -10, ?d = -6

- value(0, complex, -1, -1, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -10 = 1 \* -1 - 0 \* -1 + -9
- ?q must be a number
- -6 = 1 \* -1 + 0 \* -1 + -5

### value(1, complex, -1, 0, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -10, -5)

Clause 18, line 50:

?n = 0, ?name = complex, ?x = -1, ?y = 0, ?p = -9, ?q = -5, ?rest = \[\[14, 33\], \[24, -44\], \[-26, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -10, ?d = -5

- value(0, complex, -1, 0, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -10 = 1 \* -1 - 0 \* 0 + -9
- ?q must be a number
- -5 = 1 \* 0 + 0 \* -1 + -5

### value(1, complex, -1, 1, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -10, -4)

Clause 18, line 50:

?n = 0, ?name = complex, ?x = -1, ?y = 1, ?p = -9, ?q = -5, ?rest = \[\[14, 33\], \[24, -44\], \[-26, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -10, ?d = -4

- value(0, complex, -1, 1, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -10 = 1 \* -1 - 0 \* 1 + -9
- ?q must be a number
- -4 = 1 \* 1 + 0 \* -1 + -5

### value(1, complex, -1, 5, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -10, 0)

Clause 18, line 50:

?n = 0, ?name = complex, ?x = -1, ?y = 5, ?p = -9, ?q = -5, ?rest = \[\[14, 33\], \[24, -44\], \[-26, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -10, ?d = 0

- value(0, complex, -1, 5, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -10 = 1 \* -1 - 0 \* 5 + -9
- ?q must be a number
- 0 = 1 \* 5 + 0 \* -1 + -5

### value(1, complex, 0, -2, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -9, -7)

Clause 18, line 50:

?n = 0, ?name = complex, ?x = 0, ?y = -2, ?p = -9, ?q = -5, ?rest = \[\[14, 33\], \[24, -44\], \[-26, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -9, ?d = -7

- value(0, complex, 0, -2, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -9 = 1 \* 0 - 0 \* -2 + -9
- ?q must be a number
- -7 = 1 \* -2 + 0 \* 0 + -5

### value(1, complex, 0, -1, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -9, -6)

Clause 18, line 50:

?n = 0, ?name = complex, ?x = 0, ?y = -1, ?p = -9, ?q = -5, ?rest = \[\[14, 33\], \[24, -44\], \[-26, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -9, ?d = -6

- value(0, complex, 0, -1, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -9 = 1 \* 0 - 0 \* -1 + -9
- ?q must be a number
- -6 = 1 \* -1 + 0 \* 0 + -5

### value(1, complex, 0, 2, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -9, -3)

Clause 18, line 50:

?n = 0, ?name = complex, ?x = 0, ?y = 2, ?p = -9, ?q = -5, ?rest = \[\[14, 33\], \[24, -44\], \[-26, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -9, ?d = -3

- value(0, complex, 0, 2, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -9 = 1 \* 0 - 0 \* 2 + -9
- ?q must be a number
- -3 = 1 \* 2 + 0 \* 0 + -5

### value(1, complex, 1, -5, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -8, -10)

Clause 18, line 50:

?n = 0, ?name = complex, ?x = 1, ?y = -5, ?p = -9, ?q = -5, ?rest = \[\[14, 33\], \[24, -44\], \[-26, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -8, ?d = -10

- value(0, complex, 1, -5, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -8 = 1 \* 1 - 0 \* -5 + -9
- ?q must be a number
- -10 = 1 \* -5 + 0 \* 1 + -5

### value(1, complex, 1, -1, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -8, -6)

Clause 18, line 50:

?n = 0, ?name = complex, ?x = 1, ?y = -1, ?p = -9, ?q = -5, ?rest = \[\[14, 33\], \[24, -44\], \[-26, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -8, ?d = -6

- value(0, complex, 1, -1, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -8 = 1 \* 1 - 0 \* -1 + -9
- ?q must be a number
- -6 = 1 \* -1 + 0 \* 1 + -5

### value(1, complex, 1, 0, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -8, -5)

Clause 18, line 50:

?n = 0, ?name = complex, ?x = 1, ?y = 0, ?p = -9, ?q = -5, ?rest = \[\[14, 33\], \[24, -44\], \[-26, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -8, ?d = -5

- value(0, complex, 1, 0, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -8 = 1 \* 1 - 0 \* 0 + -9
- ?q must be a number
- -5 = 1 \* 0 + 0 \* 1 + -5

### value(1, complex, 1, 5, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -8, 0)

Clause 18, line 50:

?n = 0, ?name = complex, ?x = 1, ?y = 5, ?p = -9, ?q = -5, ?rest = \[\[14, 33\], \[24, -44\], \[-26, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -8, ?d = 0

- value(0, complex, 1, 5, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -8 = 1 \* 1 - 0 \* 5 + -9
- ?q must be a number
- 0 = 1 \* 5 + 0 \* 1 + -5

### value(1, complex, 2, -3, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -7, -8)

Clause 18, line 50:

?n = 0, ?name = complex, ?x = 2, ?y = -3, ?p = -9, ?q = -5, ?rest = \[\[14, 33\], \[24, -44\], \[-26, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -7, ?d = -8

- value(0, complex, 2, -3, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -7 = 1 \* 2 - 0 \* -3 + -9
- ?q must be a number
- -8 = 1 \* -3 + 0 \* 2 + -5

### value(1, complex, 2, 0, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -7, -5)

Clause 18, line 50:

?n = 0, ?name = complex, ?x = 2, ?y = 0, ?p = -9, ?q = -5, ?rest = \[\[14, 33\], \[24, -44\], \[-26, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -7, ?d = -5

- value(0, complex, 2, 0, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -7 = 1 \* 2 - 0 \* 0 + -9
- ?q must be a number
- -5 = 1 \* 0 + 0 \* 2 + -5

### value(1, complex, 2, 3, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -7, -2)

Clause 18, line 50:

?n = 0, ?name = complex, ?x = 2, ?y = 3, ?p = -9, ?q = -5, ?rest = \[\[14, 33\], \[24, -44\], \[-26, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -7, ?d = -2

- value(0, complex, 2, 3, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -7 = 1 \* 2 - 0 \* 3 + -9
- ?q must be a number
- -2 = 1 \* 3 + 0 \* 2 + -5

### value(1, complex, 3, -2, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -6, -7)

Clause 18, line 50:

?n = 0, ?name = complex, ?x = 3, ?y = -2, ?p = -9, ?q = -5, ?rest = \[\[14, 33\], \[24, -44\], \[-26, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -6, ?d = -7

- value(0, complex, 3, -2, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -6 = 1 \* 3 - 0 \* -2 + -9
- ?q must be a number
- -7 = 1 \* -2 + 0 \* 3 + -5

### value(1, complex, 5, -1, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -4, -6)

Clause 18, line 50:

?n = 0, ?name = complex, ?x = 5, ?y = -1, ?p = -9, ?q = -5, ?rest = \[\[14, 33\], \[24, -44\], \[-26, 0\]\], ?a = 1, ?b = 0, ?next = 1, ?c = -4, ?d = -6

- value(0, complex, 5, -1, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -4 = 1 \* 5 - 0 \* -1 + -9
- ?q must be a number
- -6 = 1 \* -1 + 0 \* 5 + -5

### value(2, real, -4, -4, \[\[-50, 0\], \[24, 0\]\], 75, 72)

Clause 18, line 50:

?n = 1, ?name = real, ?x = -4, ?y = -4, ?p = 35, ?q = 0, ?rest = \[\[-50, 0\], \[24, 0\]\], ?a = -14, ?b = -4, ?next = 2, ?c = 75, ?d = 72

- value(1, real, -4, -4, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -14, -4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 75 = -14 \* -4 - -4 \* -4 + 35
- ?q must be a number
- 72 = -14 \* -4 + -4 \* -4 + 0

### value(2, real, -4, 0, \[\[-50, 0\], \[24, 0\]\], 91, 0)

Clause 18, line 50:

?n = 1, ?name = real, ?x = -4, ?y = 0, ?p = 35, ?q = 0, ?rest = \[\[-50, 0\], \[24, 0\]\], ?a = -14, ?b = 0, ?next = 2, ?c = 91, ?d = 0

- value(1, real, -4, 0, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -14, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 91 = -14 \* -4 - 0 \* 0 + 35
- ?q must be a number
- 0 = -14 \* 0 + 0 \* -4 + 0

### value(2, real, -4, 4, \[\[-50, 0\], \[24, 0\]\], 75, -72)

Clause 18, line 50:

?n = 1, ?name = real, ?x = -4, ?y = 4, ?p = 35, ?q = 0, ?rest = \[\[-50, 0\], \[24, 0\]\], ?a = -14, ?b = 4, ?next = 2, ?c = 75, ?d = -72

- value(1, real, -4, 4, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -14, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 75 = -14 \* -4 - 4 \* 4 + 35
- ?q must be a number
- -72 = -14 \* 4 + 4 \* -4 + 0

### value(2, real, -3, -3, \[\[-50, 0\], \[24, 0\]\], 65, 48)

Clause 18, line 50:

?n = 1, ?name = real, ?x = -3, ?y = -3, ?p = 35, ?q = 0, ?rest = \[\[-50, 0\], \[24, 0\]\], ?a = -13, ?b = -3, ?next = 2, ?c = 65, ?d = 48

- value(1, real, -3, -3, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -13, -3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 65 = -13 \* -3 - -3 \* -3 + 35
- ?q must be a number
- 48 = -13 \* -3 + -3 \* -3 + 0

### value(2, real, -3, 0, \[\[-50, 0\], \[24, 0\]\], 74, 0)

Clause 18, line 50:

?n = 1, ?name = real, ?x = -3, ?y = 0, ?p = 35, ?q = 0, ?rest = \[\[-50, 0\], \[24, 0\]\], ?a = -13, ?b = 0, ?next = 2, ?c = 74, ?d = 0

- value(1, real, -3, 0, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -13, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 74 = -13 \* -3 - 0 \* 0 + 35
- ?q must be a number
- 0 = -13 \* 0 + 0 \* -3 + 0

### value(2, real, -3, 3, \[\[-50, 0\], \[24, 0\]\], 65, -48)

Clause 18, line 50:

?n = 1, ?name = real, ?x = -3, ?y = 3, ?p = 35, ?q = 0, ?rest = \[\[-50, 0\], \[24, 0\]\], ?a = -13, ?b = 3, ?next = 2, ?c = 65, ?d = -48

- value(1, real, -3, 3, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -13, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 65 = -13 \* -3 - 3 \* 3 + 35
- ?q must be a number
- -48 = -13 \* 3 + 3 \* -3 + 0

### value(2, real, -2, -2, \[\[-50, 0\], \[24, 0\]\], 55, 28)

Clause 18, line 50:

?n = 1, ?name = real, ?x = -2, ?y = -2, ?p = 35, ?q = 0, ?rest = \[\[-50, 0\], \[24, 0\]\], ?a = -12, ?b = -2, ?next = 2, ?c = 55, ?d = 28

- value(1, real, -2, -2, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -12, -2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 55 = -12 \* -2 - -2 \* -2 + 35
- ?q must be a number
- 28 = -12 \* -2 + -2 \* -2 + 0

### value(2, real, -2, 0, \[\[-50, 0\], \[24, 0\]\], 59, 0)

Clause 18, line 50:

?n = 1, ?name = real, ?x = -2, ?y = 0, ?p = 35, ?q = 0, ?rest = \[\[-50, 0\], \[24, 0\]\], ?a = -12, ?b = 0, ?next = 2, ?c = 59, ?d = 0

- value(1, real, -2, 0, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -12, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 59 = -12 \* -2 - 0 \* 0 + 35
- ?q must be a number
- 0 = -12 \* 0 + 0 \* -2 + 0

### value(2, real, -2, 2, \[\[-50, 0\], \[24, 0\]\], 55, -28)

Clause 18, line 50:

?n = 1, ?name = real, ?x = -2, ?y = 2, ?p = 35, ?q = 0, ?rest = \[\[-50, 0\], \[24, 0\]\], ?a = -12, ?b = 2, ?next = 2, ?c = 55, ?d = -28

- value(1, real, -2, 2, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -12, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 55 = -12 \* -2 - 2 \* 2 + 35
- ?q must be a number
- -28 = -12 \* 2 + 2 \* -2 + 0

### value(2, real, -1, -1, \[\[-50, 0\], \[24, 0\]\], 45, 12)

Clause 18, line 50:

?n = 1, ?name = real, ?x = -1, ?y = -1, ?p = 35, ?q = 0, ?rest = \[\[-50, 0\], \[24, 0\]\], ?a = -11, ?b = -1, ?next = 2, ?c = 45, ?d = 12

- value(1, real, -1, -1, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -11, -1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 45 = -11 \* -1 - -1 \* -1 + 35
- ?q must be a number
- 12 = -11 \* -1 + -1 \* -1 + 0

### value(2, real, -1, 0, \[\[-50, 0\], \[24, 0\]\], 46, 0)

Clause 18, line 50:

?n = 1, ?name = real, ?x = -1, ?y = 0, ?p = 35, ?q = 0, ?rest = \[\[-50, 0\], \[24, 0\]\], ?a = -11, ?b = 0, ?next = 2, ?c = 46, ?d = 0

- value(1, real, -1, 0, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -11, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 46 = -11 \* -1 - 0 \* 0 + 35
- ?q must be a number
- 0 = -11 \* 0 + 0 \* -1 + 0

### value(2, real, -1, 1, \[\[-50, 0\], \[24, 0\]\], 45, -12)

Clause 18, line 50:

?n = 1, ?name = real, ?x = -1, ?y = 1, ?p = 35, ?q = 0, ?rest = \[\[-50, 0\], \[24, 0\]\], ?a = -11, ?b = 1, ?next = 2, ?c = 45, ?d = -12

- value(1, real, -1, 1, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -11, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 45 = -11 \* -1 - 1 \* 1 + 35
- ?q must be a number
- -12 = -11 \* 1 + 1 \* -1 + 0

### value(2, real, 0, -4, \[\[-50, 0\], \[24, 0\]\], 19, 40)

Clause 18, line 50:

?n = 1, ?name = real, ?x = 0, ?y = -4, ?p = 35, ?q = 0, ?rest = \[\[-50, 0\], \[24, 0\]\], ?a = -10, ?b = -4, ?next = 2, ?c = 19, ?d = 40

- value(1, real, 0, -4, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -10, -4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 19 = -10 \* 0 - -4 \* -4 + 35
- ?q must be a number
- 40 = -10 \* -4 + -4 \* 0 + 0

### value(2, real, 0, -3, \[\[-50, 0\], \[24, 0\]\], 26, 30)

Clause 18, line 50:

?n = 1, ?name = real, ?x = 0, ?y = -3, ?p = 35, ?q = 0, ?rest = \[\[-50, 0\], \[24, 0\]\], ?a = -10, ?b = -3, ?next = 2, ?c = 26, ?d = 30

- value(1, real, 0, -3, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -10, -3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 26 = -10 \* 0 - -3 \* -3 + 35
- ?q must be a number
- 30 = -10 \* -3 + -3 \* 0 + 0

### value(2, real, 0, -2, \[\[-50, 0\], \[24, 0\]\], 31, 20)

Clause 18, line 50:

?n = 1, ?name = real, ?x = 0, ?y = -2, ?p = 35, ?q = 0, ?rest = \[\[-50, 0\], \[24, 0\]\], ?a = -10, ?b = -2, ?next = 2, ?c = 31, ?d = 20

- value(1, real, 0, -2, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -10, -2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 31 = -10 \* 0 - -2 \* -2 + 35
- ?q must be a number
- 20 = -10 \* -2 + -2 \* 0 + 0

### value(2, real, 0, -1, \[\[-50, 0\], \[24, 0\]\], 34, 10)

Clause 18, line 50:

?n = 1, ?name = real, ?x = 0, ?y = -1, ?p = 35, ?q = 0, ?rest = \[\[-50, 0\], \[24, 0\]\], ?a = -10, ?b = -1, ?next = 2, ?c = 34, ?d = 10

- value(1, real, 0, -1, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -10, -1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 34 = -10 \* 0 - -1 \* -1 + 35
- ?q must be a number
- 10 = -10 \* -1 + -1 \* 0 + 0

### value(2, real, 0, 1, \[\[-50, 0\], \[24, 0\]\], 34, -10)

Clause 18, line 50:

?n = 1, ?name = real, ?x = 0, ?y = 1, ?p = 35, ?q = 0, ?rest = \[\[-50, 0\], \[24, 0\]\], ?a = -10, ?b = 1, ?next = 2, ?c = 34, ?d = -10

- value(1, real, 0, 1, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -10, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 34 = -10 \* 0 - 1 \* 1 + 35
- ?q must be a number
- -10 = -10 \* 1 + 1 \* 0 + 0

### value(2, real, 0, 2, \[\[-50, 0\], \[24, 0\]\], 31, -20)

Clause 18, line 50:

?n = 1, ?name = real, ?x = 0, ?y = 2, ?p = 35, ?q = 0, ?rest = \[\[-50, 0\], \[24, 0\]\], ?a = -10, ?b = 2, ?next = 2, ?c = 31, ?d = -20

- value(1, real, 0, 2, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -10, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 31 = -10 \* 0 - 2 \* 2 + 35
- ?q must be a number
- -20 = -10 \* 2 + 2 \* 0 + 0

### value(2, real, 0, 3, \[\[-50, 0\], \[24, 0\]\], 26, -30)

Clause 18, line 50:

?n = 1, ?name = real, ?x = 0, ?y = 3, ?p = 35, ?q = 0, ?rest = \[\[-50, 0\], \[24, 0\]\], ?a = -10, ?b = 3, ?next = 2, ?c = 26, ?d = -30

- value(1, real, 0, 3, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -10, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 26 = -10 \* 0 - 3 \* 3 + 35
- ?q must be a number
- -30 = -10 \* 3 + 3 \* 0 + 0

### value(2, real, 0, 4, \[\[-50, 0\], \[24, 0\]\], 19, -40)

Clause 18, line 50:

?n = 1, ?name = real, ?x = 0, ?y = 4, ?p = 35, ?q = 0, ?rest = \[\[-50, 0\], \[24, 0\]\], ?a = -10, ?b = 4, ?next = 2, ?c = 19, ?d = -40

- value(1, real, 0, 4, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -10, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 19 = -10 \* 0 - 4 \* 4 + 35
- ?q must be a number
- -40 = -10 \* 4 + 4 \* 0 + 0

### value(2, real, 1, -1, \[\[-50, 0\], \[24, 0\]\], 25, 8)

Clause 18, line 50:

?n = 1, ?name = real, ?x = 1, ?y = -1, ?p = 35, ?q = 0, ?rest = \[\[-50, 0\], \[24, 0\]\], ?a = -9, ?b = -1, ?next = 2, ?c = 25, ?d = 8

- value(1, real, 1, -1, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -9, -1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 25 = -9 \* 1 - -1 \* -1 + 35
- ?q must be a number
- 8 = -9 \* -1 + -1 \* 1 + 0

### value(2, real, 1, 1, \[\[-50, 0\], \[24, 0\]\], 25, -8)

Clause 18, line 50:

?n = 1, ?name = real, ?x = 1, ?y = 1, ?p = 35, ?q = 0, ?rest = \[\[-50, 0\], \[24, 0\]\], ?a = -9, ?b = 1, ?next = 2, ?c = 25, ?d = -8

- value(1, real, 1, 1, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -9, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 25 = -9 \* 1 - 1 \* 1 + 35
- ?q must be a number
- -8 = -9 \* 1 + 1 \* 1 + 0

### value(2, real, 2, -2, \[\[-50, 0\], \[24, 0\]\], 15, 12)

Clause 18, line 50:

?n = 1, ?name = real, ?x = 2, ?y = -2, ?p = 35, ?q = 0, ?rest = \[\[-50, 0\], \[24, 0\]\], ?a = -8, ?b = -2, ?next = 2, ?c = 15, ?d = 12

- value(1, real, 2, -2, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -8, -2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 15 = -8 \* 2 - -2 \* -2 + 35
- ?q must be a number
- 12 = -8 \* -2 + -2 \* 2 + 0

### value(2, real, 2, 2, \[\[-50, 0\], \[24, 0\]\], 15, -12)

Clause 18, line 50:

?n = 1, ?name = real, ?x = 2, ?y = 2, ?p = 35, ?q = 0, ?rest = \[\[-50, 0\], \[24, 0\]\], ?a = -8, ?b = 2, ?next = 2, ?c = 15, ?d = -12

- value(1, real, 2, 2, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -8, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 15 = -8 \* 2 - 2 \* 2 + 35
- ?q must be a number
- -12 = -8 \* 2 + 2 \* 2 + 0

### value(2, real, 3, -3, \[\[-50, 0\], \[24, 0\]\], 5, 12)

Clause 18, line 50:

?n = 1, ?name = real, ?x = 3, ?y = -3, ?p = 35, ?q = 0, ?rest = \[\[-50, 0\], \[24, 0\]\], ?a = -7, ?b = -3, ?next = 2, ?c = 5, ?d = 12

- value(1, real, 3, -3, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -7, -3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 5 = -7 \* 3 - -3 \* -3 + 35
- ?q must be a number
- 12 = -7 \* -3 + -3 \* 3 + 0

### value(2, real, 3, 3, \[\[-50, 0\], \[24, 0\]\], 5, -12)

Clause 18, line 50:

?n = 1, ?name = real, ?x = 3, ?y = 3, ?p = 35, ?q = 0, ?rest = \[\[-50, 0\], \[24, 0\]\], ?a = -7, ?b = 3, ?next = 2, ?c = 5, ?d = -12

- value(1, real, 3, 3, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -7, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 5 = -7 \* 3 - 3 \* 3 + 35
- ?q must be a number
- -12 = -7 \* 3 + 3 \* 3 + 0

### value(2, real, 4, -4, \[\[-50, 0\], \[24, 0\]\], -5, 8)

Clause 18, line 50:

?n = 1, ?name = real, ?x = 4, ?y = -4, ?p = 35, ?q = 0, ?rest = \[\[-50, 0\], \[24, 0\]\], ?a = -6, ?b = -4, ?next = 2, ?c = -5, ?d = 8

- value(1, real, 4, -4, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -6, -4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -5 = -6 \* 4 - -4 \* -4 + 35
- ?q must be a number
- 8 = -6 \* -4 + -4 \* 4 + 0

### value(2, real, 4, 4, \[\[-50, 0\], \[24, 0\]\], -5, -8)

Clause 18, line 50:

?n = 1, ?name = real, ?x = 4, ?y = 4, ?p = 35, ?q = 0, ?rest = \[\[-50, 0\], \[24, 0\]\], ?a = -6, ?b = 4, ?next = 2, ?c = -5, ?d = -8

- value(1, real, 4, 4, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -6, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -5 = -6 \* 4 - 4 \* 4 + 35
- ?q must be a number
- -8 = -6 \* 4 + 4 \* 4 + 0

### value(2, complex, -5, -1, \[\[24, -44\], \[-26, 0\]\], 78, 77)

Clause 18, line 50:

?n = 1, ?name = complex, ?x = -5, ?y = -1, ?p = 14, ?q = 33, ?rest = \[\[24, -44\], \[-26, 0\]\], ?a = -14, ?b = -6, ?next = 2, ?c = 78, ?d = 77

- value(1, complex, -5, -1, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -14, -6)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 78 = -14 \* -5 - -6 \* -1 + 14
- ?q must be a number
- 77 = -14 \* -1 + -6 \* -5 + 33

### value(2, complex, -5, 1, \[\[24, -44\], \[-26, 0\]\], 88, 39)

Clause 18, line 50:

?n = 1, ?name = complex, ?x = -5, ?y = 1, ?p = 14, ?q = 33, ?rest = \[\[24, -44\], \[-26, 0\]\], ?a = -14, ?b = -4, ?next = 2, ?c = 88, ?d = 39

- value(1, complex, -5, 1, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -14, -4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 88 = -14 \* -5 - -4 \* 1 + 14
- ?q must be a number
- 39 = -14 \* 1 + -4 \* -5 + 33

### value(2, complex, -3, -2, \[\[24, -44\], \[-26, 0\]\], 36, 78)

Clause 18, line 50:

?n = 1, ?name = complex, ?x = -3, ?y = -2, ?p = 14, ?q = 33, ?rest = \[\[24, -44\], \[-26, 0\]\], ?a = -12, ?b = -7, ?next = 2, ?c = 36, ?d = 78

- value(1, complex, -3, -2, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -12, -7)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 36 = -12 \* -3 - -7 \* -2 + 14
- ?q must be a number
- 78 = -12 \* -2 + -7 \* -3 + 33

### value(2, complex, -3, 2, \[\[24, -44\], \[-26, 0\]\], 56, 18)

Clause 18, line 50:

?n = 1, ?name = complex, ?x = -3, ?y = 2, ?p = 14, ?q = 33, ?rest = \[\[24, -44\], \[-26, 0\]\], ?a = -12, ?b = -3, ?next = 2, ?c = 56, ?d = 18

- value(1, complex, -3, 2, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -12, -3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 56 = -12 \* -3 - -3 \* 2 + 14
- ?q must be a number
- 18 = -12 \* 2 + -3 \* -3 + 33

### value(2, complex, -2, -3, \[\[24, -44\], \[-26, 0\]\], 12, 82)

Clause 18, line 50:

?n = 1, ?name = complex, ?x = -2, ?y = -3, ?p = 14, ?q = 33, ?rest = \[\[24, -44\], \[-26, 0\]\], ?a = -11, ?b = -8, ?next = 2, ?c = 12, ?d = 82

- value(1, complex, -2, -3, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -11, -8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 12 = -11 \* -2 - -8 \* -3 + 14
- ?q must be a number
- 82 = -11 \* -3 + -8 \* -2 + 33

### value(2, complex, -2, 0, \[\[24, -44\], \[-26, 0\]\], 36, 43)

Clause 18, line 50:

?n = 1, ?name = complex, ?x = -2, ?y = 0, ?p = 14, ?q = 33, ?rest = \[\[24, -44\], \[-26, 0\]\], ?a = -11, ?b = -5, ?next = 2, ?c = 36, ?d = 43

- value(1, complex, -2, 0, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -11, -5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 36 = -11 \* -2 - -5 \* 0 + 14
- ?q must be a number
- 43 = -11 \* 0 + -5 \* -2 + 33

### value(2, complex, -2, 3, \[\[24, -44\], \[-26, 0\]\], 42, 4)

Clause 18, line 50:

?n = 1, ?name = complex, ?x = -2, ?y = 3, ?p = 14, ?q = 33, ?rest = \[\[24, -44\], \[-26, 0\]\], ?a = -11, ?b = -2, ?next = 2, ?c = 42, ?d = 4

- value(1, complex, -2, 3, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -11, -2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 42 = -11 \* -2 - -2 \* 3 + 14
- ?q must be a number
- 4 = -11 \* 3 + -2 \* -2 + 33

### value(2, complex, -1, -5, \[\[24, -44\], \[-26, 0\]\], -26, 93)

Clause 18, line 50:

?n = 1, ?name = complex, ?x = -1, ?y = -5, ?p = 14, ?q = 33, ?rest = \[\[24, -44\], \[-26, 0\]\], ?a = -10, ?b = -10, ?next = 2, ?c = -26, ?d = 93

- value(1, complex, -1, -5, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -10, -10)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -26 = -10 \* -1 - -10 \* -5 + 14
- ?q must be a number
- 93 = -10 \* -5 + -10 \* -1 + 33

### value(2, complex, -1, -1, \[\[24, -44\], \[-26, 0\]\], 18, 49)

Clause 18, line 50:

?n = 1, ?name = complex, ?x = -1, ?y = -1, ?p = 14, ?q = 33, ?rest = \[\[24, -44\], \[-26, 0\]\], ?a = -10, ?b = -6, ?next = 2, ?c = 18, ?d = 49

- value(1, complex, -1, -1, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -10, -6)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 18 = -10 \* -1 - -6 \* -1 + 14
- ?q must be a number
- 49 = -10 \* -1 + -6 \* -1 + 33

### value(2, complex, -1, 0, \[\[24, -44\], \[-26, 0\]\], 24, 38)

Clause 18, line 50:

?n = 1, ?name = complex, ?x = -1, ?y = 0, ?p = 14, ?q = 33, ?rest = \[\[24, -44\], \[-26, 0\]\], ?a = -10, ?b = -5, ?next = 2, ?c = 24, ?d = 38

- value(1, complex, -1, 0, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -10, -5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 24 = -10 \* -1 - -5 \* 0 + 14
- ?q must be a number
- 38 = -10 \* 0 + -5 \* -1 + 33

### value(2, complex, -1, 1, \[\[24, -44\], \[-26, 0\]\], 28, 27)

Clause 18, line 50:

?n = 1, ?name = complex, ?x = -1, ?y = 1, ?p = 14, ?q = 33, ?rest = \[\[24, -44\], \[-26, 0\]\], ?a = -10, ?b = -4, ?next = 2, ?c = 28, ?d = 27

- value(1, complex, -1, 1, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -10, -4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 28 = -10 \* -1 - -4 \* 1 + 14
- ?q must be a number
- 27 = -10 \* 1 + -4 \* -1 + 33

### value(2, complex, -1, 5, \[\[24, -44\], \[-26, 0\]\], 24, -17)

Clause 18, line 50:

?n = 1, ?name = complex, ?x = -1, ?y = 5, ?p = 14, ?q = 33, ?rest = \[\[24, -44\], \[-26, 0\]\], ?a = -10, ?b = 0, ?next = 2, ?c = 24, ?d = -17

- value(1, complex, -1, 5, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -10, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 24 = -10 \* -1 - 0 \* 5 + 14
- ?q must be a number
- -17 = -10 \* 5 + 0 \* -1 + 33

### value(2, complex, 0, -2, \[\[24, -44\], \[-26, 0\]\], 0, 51)

Clause 18, line 50:

?n = 1, ?name = complex, ?x = 0, ?y = -2, ?p = 14, ?q = 33, ?rest = \[\[24, -44\], \[-26, 0\]\], ?a = -9, ?b = -7, ?next = 2, ?c = 0, ?d = 51

- value(1, complex, 0, -2, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -9, -7)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 0 = -9 \* 0 - -7 \* -2 + 14
- ?q must be a number
- 51 = -9 \* -2 + -7 \* 0 + 33

### value(2, complex, 0, -1, \[\[24, -44\], \[-26, 0\]\], 8, 42)

Clause 18, line 50:

?n = 1, ?name = complex, ?x = 0, ?y = -1, ?p = 14, ?q = 33, ?rest = \[\[24, -44\], \[-26, 0\]\], ?a = -9, ?b = -6, ?next = 2, ?c = 8, ?d = 42

- value(1, complex, 0, -1, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -9, -6)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 8 = -9 \* 0 - -6 \* -1 + 14
- ?q must be a number
- 42 = -9 \* -1 + -6 \* 0 + 33

### value(2, complex, 0, 2, \[\[24, -44\], \[-26, 0\]\], 20, 15)

Clause 18, line 50:

?n = 1, ?name = complex, ?x = 0, ?y = 2, ?p = 14, ?q = 33, ?rest = \[\[24, -44\], \[-26, 0\]\], ?a = -9, ?b = -3, ?next = 2, ?c = 20, ?d = 15

- value(1, complex, 0, 2, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -9, -3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 20 = -9 \* 0 - -3 \* 2 + 14
- ?q must be a number
- 15 = -9 \* 2 + -3 \* 0 + 33

### value(2, complex, 1, -5, \[\[24, -44\], \[-26, 0\]\], -44, 63)

Clause 18, line 50:

?n = 1, ?name = complex, ?x = 1, ?y = -5, ?p = 14, ?q = 33, ?rest = \[\[24, -44\], \[-26, 0\]\], ?a = -8, ?b = -10, ?next = 2, ?c = -44, ?d = 63

- value(1, complex, 1, -5, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -8, -10)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -44 = -8 \* 1 - -10 \* -5 + 14
- ?q must be a number
- 63 = -8 \* -5 + -10 \* 1 + 33

### value(2, complex, 1, -1, \[\[24, -44\], \[-26, 0\]\], 0, 35)

Clause 18, line 50:

?n = 1, ?name = complex, ?x = 1, ?y = -1, ?p = 14, ?q = 33, ?rest = \[\[24, -44\], \[-26, 0\]\], ?a = -8, ?b = -6, ?next = 2, ?c = 0, ?d = 35

- value(1, complex, 1, -1, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -8, -6)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 0 = -8 \* 1 - -6 \* -1 + 14
- ?q must be a number
- 35 = -8 \* -1 + -6 \* 1 + 33

### value(2, complex, 1, 0, \[\[24, -44\], \[-26, 0\]\], 6, 28)

Clause 18, line 50:

?n = 1, ?name = complex, ?x = 1, ?y = 0, ?p = 14, ?q = 33, ?rest = \[\[24, -44\], \[-26, 0\]\], ?a = -8, ?b = -5, ?next = 2, ?c = 6, ?d = 28

- value(1, complex, 1, 0, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -8, -5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 6 = -8 \* 1 - -5 \* 0 + 14
- ?q must be a number
- 28 = -8 \* 0 + -5 \* 1 + 33

### value(2, complex, 1, 5, \[\[24, -44\], \[-26, 0\]\], 6, -7)

Clause 18, line 50:

?n = 1, ?name = complex, ?x = 1, ?y = 5, ?p = 14, ?q = 33, ?rest = \[\[24, -44\], \[-26, 0\]\], ?a = -8, ?b = 0, ?next = 2, ?c = 6, ?d = -7

- value(1, complex, 1, 5, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -8, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 6 = -8 \* 1 - 0 \* 5 + 14
- ?q must be a number
- -7 = -8 \* 5 + 0 \* 1 + 33

### value(2, complex, 2, -3, \[\[24, -44\], \[-26, 0\]\], -24, 38)

Clause 18, line 50:

?n = 1, ?name = complex, ?x = 2, ?y = -3, ?p = 14, ?q = 33, ?rest = \[\[24, -44\], \[-26, 0\]\], ?a = -7, ?b = -8, ?next = 2, ?c = -24, ?d = 38

- value(1, complex, 2, -3, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -7, -8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -24 = -7 \* 2 - -8 \* -3 + 14
- ?q must be a number
- 38 = -7 \* -3 + -8 \* 2 + 33

### value(2, complex, 2, 0, \[\[24, -44\], \[-26, 0\]\], 0, 23)

Clause 18, line 50:

?n = 1, ?name = complex, ?x = 2, ?y = 0, ?p = 14, ?q = 33, ?rest = \[\[24, -44\], \[-26, 0\]\], ?a = -7, ?b = -5, ?next = 2, ?c = 0, ?d = 23

- value(1, complex, 2, 0, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -7, -5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 0 = -7 \* 2 - -5 \* 0 + 14
- ?q must be a number
- 23 = -7 \* 0 + -5 \* 2 + 33

### value(2, complex, 2, 3, \[\[24, -44\], \[-26, 0\]\], 6, 8)

Clause 18, line 50:

?n = 1, ?name = complex, ?x = 2, ?y = 3, ?p = 14, ?q = 33, ?rest = \[\[24, -44\], \[-26, 0\]\], ?a = -7, ?b = -2, ?next = 2, ?c = 6, ?d = 8

- value(1, complex, 2, 3, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -7, -2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 6 = -7 \* 2 - -2 \* 3 + 14
- ?q must be a number
- 8 = -7 \* 3 + -2 \* 2 + 33

### value(2, complex, 3, -2, \[\[24, -44\], \[-26, 0\]\], -18, 24)

Clause 18, line 50:

?n = 1, ?name = complex, ?x = 3, ?y = -2, ?p = 14, ?q = 33, ?rest = \[\[24, -44\], \[-26, 0\]\], ?a = -6, ?b = -7, ?next = 2, ?c = -18, ?d = 24

- value(1, complex, 3, -2, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -6, -7)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -18 = -6 \* 3 - -7 \* -2 + 14
- ?q must be a number
- 24 = -6 \* -2 + -7 \* 3 + 33

### value(2, complex, 5, -1, \[\[24, -44\], \[-26, 0\]\], -12, 7)

Clause 18, line 50:

?n = 1, ?name = complex, ?x = 5, ?y = -1, ?p = 14, ?q = 33, ?rest = \[\[24, -44\], \[-26, 0\]\], ?a = -4, ?b = -6, ?next = 2, ?c = -12, ?d = 7

- value(1, complex, 5, -1, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -4, -6)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -12 = -4 \* 5 - -6 \* -1 + 14
- ?q must be a number
- 7 = -4 \* -1 + -6 \* 5 + 33

### value(3, real, -4, -4, \[\[24, 0\]\], -62, -588)

Clause 18, line 50:

?n = 2, ?name = real, ?x = -4, ?y = -4, ?p = -50, ?q = 0, ?rest = \[\[24, 0\]\], ?a = 75, ?b = 72, ?next = 3, ?c = -62, ?d = -588

- value(2, real, -4, -4, \[\[-50, 0\], \[24, 0\]\], 75, 72)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -62 = 75 \* -4 - 72 \* -4 + -50
- ?q must be a number
- -588 = 75 \* -4 + 72 \* -4 + 0

### value(3, real, -4, 0, \[\[24, 0\]\], -414, 0)

Clause 18, line 50:

?n = 2, ?name = real, ?x = -4, ?y = 0, ?p = -50, ?q = 0, ?rest = \[\[24, 0\]\], ?a = 91, ?b = 0, ?next = 3, ?c = -414, ?d = 0

- value(2, real, -4, 0, \[\[-50, 0\], \[24, 0\]\], 91, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -414 = 91 \* -4 - 0 \* 0 + -50
- ?q must be a number
- 0 = 91 \* 0 + 0 \* -4 + 0

### value(3, real, -4, 4, \[\[24, 0\]\], -62, 588)

Clause 18, line 50:

?n = 2, ?name = real, ?x = -4, ?y = 4, ?p = -50, ?q = 0, ?rest = \[\[24, 0\]\], ?a = 75, ?b = -72, ?next = 3, ?c = -62, ?d = 588

- value(2, real, -4, 4, \[\[-50, 0\], \[24, 0\]\], 75, -72)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -62 = 75 \* -4 - -72 \* 4 + -50
- ?q must be a number
- 588 = 75 \* 4 + -72 \* -4 + 0

### value(3, real, -3, -3, \[\[24, 0\]\], -101, -339)

Clause 18, line 50:

?n = 2, ?name = real, ?x = -3, ?y = -3, ?p = -50, ?q = 0, ?rest = \[\[24, 0\]\], ?a = 65, ?b = 48, ?next = 3, ?c = -101, ?d = -339

- value(2, real, -3, -3, \[\[-50, 0\], \[24, 0\]\], 65, 48)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -101 = 65 \* -3 - 48 \* -3 + -50
- ?q must be a number
- -339 = 65 \* -3 + 48 \* -3 + 0

### value(3, real, -3, 0, \[\[24, 0\]\], -272, 0)

Clause 18, line 50:

?n = 2, ?name = real, ?x = -3, ?y = 0, ?p = -50, ?q = 0, ?rest = \[\[24, 0\]\], ?a = 74, ?b = 0, ?next = 3, ?c = -272, ?d = 0

- value(2, real, -3, 0, \[\[-50, 0\], \[24, 0\]\], 74, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -272 = 74 \* -3 - 0 \* 0 + -50
- ?q must be a number
- 0 = 74 \* 0 + 0 \* -3 + 0

### value(3, real, -3, 3, \[\[24, 0\]\], -101, 339)

Clause 18, line 50:

?n = 2, ?name = real, ?x = -3, ?y = 3, ?p = -50, ?q = 0, ?rest = \[\[24, 0\]\], ?a = 65, ?b = -48, ?next = 3, ?c = -101, ?d = 339

- value(2, real, -3, 3, \[\[-50, 0\], \[24, 0\]\], 65, -48)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -101 = 65 \* -3 - -48 \* 3 + -50
- ?q must be a number
- 339 = 65 \* 3 + -48 \* -3 + 0

### value(3, real, -2, -2, \[\[24, 0\]\], -104, -166)

Clause 18, line 50:

?n = 2, ?name = real, ?x = -2, ?y = -2, ?p = -50, ?q = 0, ?rest = \[\[24, 0\]\], ?a = 55, ?b = 28, ?next = 3, ?c = -104, ?d = -166

- value(2, real, -2, -2, \[\[-50, 0\], \[24, 0\]\], 55, 28)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -104 = 55 \* -2 - 28 \* -2 + -50
- ?q must be a number
- -166 = 55 \* -2 + 28 \* -2 + 0

### value(3, real, -2, 0, \[\[24, 0\]\], -168, 0)

Clause 18, line 50:

?n = 2, ?name = real, ?x = -2, ?y = 0, ?p = -50, ?q = 0, ?rest = \[\[24, 0\]\], ?a = 59, ?b = 0, ?next = 3, ?c = -168, ?d = 0

- value(2, real, -2, 0, \[\[-50, 0\], \[24, 0\]\], 59, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -168 = 59 \* -2 - 0 \* 0 + -50
- ?q must be a number
- 0 = 59 \* 0 + 0 \* -2 + 0

### value(3, real, -2, 2, \[\[24, 0\]\], -104, 166)

Clause 18, line 50:

?n = 2, ?name = real, ?x = -2, ?y = 2, ?p = -50, ?q = 0, ?rest = \[\[24, 0\]\], ?a = 55, ?b = -28, ?next = 3, ?c = -104, ?d = 166

- value(2, real, -2, 2, \[\[-50, 0\], \[24, 0\]\], 55, -28)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -104 = 55 \* -2 - -28 \* 2 + -50
- ?q must be a number
- 166 = 55 \* 2 + -28 \* -2 + 0

### value(3, real, -1, -1, \[\[24, 0\]\], -83, -57)

Clause 18, line 50:

?n = 2, ?name = real, ?x = -1, ?y = -1, ?p = -50, ?q = 0, ?rest = \[\[24, 0\]\], ?a = 45, ?b = 12, ?next = 3, ?c = -83, ?d = -57

- value(2, real, -1, -1, \[\[-50, 0\], \[24, 0\]\], 45, 12)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -83 = 45 \* -1 - 12 \* -1 + -50
- ?q must be a number
- -57 = 45 \* -1 + 12 \* -1 + 0

### value(3, real, -1, 0, \[\[24, 0\]\], -96, 0)

Clause 18, line 50:

?n = 2, ?name = real, ?x = -1, ?y = 0, ?p = -50, ?q = 0, ?rest = \[\[24, 0\]\], ?a = 46, ?b = 0, ?next = 3, ?c = -96, ?d = 0

- value(2, real, -1, 0, \[\[-50, 0\], \[24, 0\]\], 46, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -96 = 46 \* -1 - 0 \* 0 + -50
- ?q must be a number
- 0 = 46 \* 0 + 0 \* -1 + 0

### value(3, real, -1, 1, \[\[24, 0\]\], -83, 57)

Clause 18, line 50:

?n = 2, ?name = real, ?x = -1, ?y = 1, ?p = -50, ?q = 0, ?rest = \[\[24, 0\]\], ?a = 45, ?b = -12, ?next = 3, ?c = -83, ?d = 57

- value(2, real, -1, 1, \[\[-50, 0\], \[24, 0\]\], 45, -12)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -83 = 45 \* -1 - -12 \* 1 + -50
- ?q must be a number
- 57 = 45 \* 1 + -12 \* -1 + 0

### value(3, real, 0, -4, \[\[24, 0\]\], 110, -76)

Clause 18, line 50:

?n = 2, ?name = real, ?x = 0, ?y = -4, ?p = -50, ?q = 0, ?rest = \[\[24, 0\]\], ?a = 19, ?b = 40, ?next = 3, ?c = 110, ?d = -76

- value(2, real, 0, -4, \[\[-50, 0\], \[24, 0\]\], 19, 40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 110 = 19 \* 0 - 40 \* -4 + -50
- ?q must be a number
- -76 = 19 \* -4 + 40 \* 0 + 0

### value(3, real, 0, -3, \[\[24, 0\]\], 40, -78)

Clause 18, line 50:

?n = 2, ?name = real, ?x = 0, ?y = -3, ?p = -50, ?q = 0, ?rest = \[\[24, 0\]\], ?a = 26, ?b = 30, ?next = 3, ?c = 40, ?d = -78

- value(2, real, 0, -3, \[\[-50, 0\], \[24, 0\]\], 26, 30)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 40 = 26 \* 0 - 30 \* -3 + -50
- ?q must be a number
- -78 = 26 \* -3 + 30 \* 0 + 0

### value(3, real, 0, -2, \[\[24, 0\]\], -10, -62)

Clause 18, line 50:

?n = 2, ?name = real, ?x = 0, ?y = -2, ?p = -50, ?q = 0, ?rest = \[\[24, 0\]\], ?a = 31, ?b = 20, ?next = 3, ?c = -10, ?d = -62

- value(2, real, 0, -2, \[\[-50, 0\], \[24, 0\]\], 31, 20)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -10 = 31 \* 0 - 20 \* -2 + -50
- ?q must be a number
- -62 = 31 \* -2 + 20 \* 0 + 0

### value(3, real, 0, -1, \[\[24, 0\]\], -40, -34)

Clause 18, line 50:

?n = 2, ?name = real, ?x = 0, ?y = -1, ?p = -50, ?q = 0, ?rest = \[\[24, 0\]\], ?a = 34, ?b = 10, ?next = 3, ?c = -40, ?d = -34

- value(2, real, 0, -1, \[\[-50, 0\], \[24, 0\]\], 34, 10)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -40 = 34 \* 0 - 10 \* -1 + -50
- ?q must be a number
- -34 = 34 \* -1 + 10 \* 0 + 0

### value(3, real, 0, 1, \[\[24, 0\]\], -40, 34)

Clause 18, line 50:

?n = 2, ?name = real, ?x = 0, ?y = 1, ?p = -50, ?q = 0, ?rest = \[\[24, 0\]\], ?a = 34, ?b = -10, ?next = 3, ?c = -40, ?d = 34

- value(2, real, 0, 1, \[\[-50, 0\], \[24, 0\]\], 34, -10)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -40 = 34 \* 0 - -10 \* 1 + -50
- ?q must be a number
- 34 = 34 \* 1 + -10 \* 0 + 0

### value(3, real, 0, 2, \[\[24, 0\]\], -10, 62)

Clause 18, line 50:

?n = 2, ?name = real, ?x = 0, ?y = 2, ?p = -50, ?q = 0, ?rest = \[\[24, 0\]\], ?a = 31, ?b = -20, ?next = 3, ?c = -10, ?d = 62

- value(2, real, 0, 2, \[\[-50, 0\], \[24, 0\]\], 31, -20)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -10 = 31 \* 0 - -20 \* 2 + -50
- ?q must be a number
- 62 = 31 \* 2 + -20 \* 0 + 0

### value(3, real, 0, 3, \[\[24, 0\]\], 40, 78)

Clause 18, line 50:

?n = 2, ?name = real, ?x = 0, ?y = 3, ?p = -50, ?q = 0, ?rest = \[\[24, 0\]\], ?a = 26, ?b = -30, ?next = 3, ?c = 40, ?d = 78

- value(2, real, 0, 3, \[\[-50, 0\], \[24, 0\]\], 26, -30)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 40 = 26 \* 0 - -30 \* 3 + -50
- ?q must be a number
- 78 = 26 \* 3 + -30 \* 0 + 0

### value(3, real, 0, 4, \[\[24, 0\]\], 110, 76)

Clause 18, line 50:

?n = 2, ?name = real, ?x = 0, ?y = 4, ?p = -50, ?q = 0, ?rest = \[\[24, 0\]\], ?a = 19, ?b = -40, ?next = 3, ?c = 110, ?d = 76

- value(2, real, 0, 4, \[\[-50, 0\], \[24, 0\]\], 19, -40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 110 = 19 \* 0 - -40 \* 4 + -50
- ?q must be a number
- 76 = 19 \* 4 + -40 \* 0 + 0

### value(3, real, 1, -1, \[\[24, 0\]\], -17, -17)

Clause 18, line 50:

?n = 2, ?name = real, ?x = 1, ?y = -1, ?p = -50, ?q = 0, ?rest = \[\[24, 0\]\], ?a = 25, ?b = 8, ?next = 3, ?c = -17, ?d = -17

- value(2, real, 1, -1, \[\[-50, 0\], \[24, 0\]\], 25, 8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -17 = 25 \* 1 - 8 \* -1 + -50
- ?q must be a number
- -17 = 25 \* -1 + 8 \* 1 + 0

### value(3, real, 1, 1, \[\[24, 0\]\], -17, 17)

Clause 18, line 50:

?n = 2, ?name = real, ?x = 1, ?y = 1, ?p = -50, ?q = 0, ?rest = \[\[24, 0\]\], ?a = 25, ?b = -8, ?next = 3, ?c = -17, ?d = 17

- value(2, real, 1, 1, \[\[-50, 0\], \[24, 0\]\], 25, -8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -17 = 25 \* 1 - -8 \* 1 + -50
- ?q must be a number
- 17 = 25 \* 1 + -8 \* 1 + 0

### value(3, real, 2, -2, \[\[24, 0\]\], 4, -6)

Clause 18, line 50:

?n = 2, ?name = real, ?x = 2, ?y = -2, ?p = -50, ?q = 0, ?rest = \[\[24, 0\]\], ?a = 15, ?b = 12, ?next = 3, ?c = 4, ?d = -6

- value(2, real, 2, -2, \[\[-50, 0\], \[24, 0\]\], 15, 12)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 4 = 15 \* 2 - 12 \* -2 + -50
- ?q must be a number
- -6 = 15 \* -2 + 12 \* 2 + 0

### value(3, real, 2, 2, \[\[24, 0\]\], 4, 6)

Clause 18, line 50:

?n = 2, ?name = real, ?x = 2, ?y = 2, ?p = -50, ?q = 0, ?rest = \[\[24, 0\]\], ?a = 15, ?b = -12, ?next = 3, ?c = 4, ?d = 6

- value(2, real, 2, 2, \[\[-50, 0\], \[24, 0\]\], 15, -12)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 4 = 15 \* 2 - -12 \* 2 + -50
- ?q must be a number
- 6 = 15 \* 2 + -12 \* 2 + 0

### value(3, real, 3, -3, \[\[24, 0\]\], 1, 21)

Clause 18, line 50:

?n = 2, ?name = real, ?x = 3, ?y = -3, ?p = -50, ?q = 0, ?rest = \[\[24, 0\]\], ?a = 5, ?b = 12, ?next = 3, ?c = 1, ?d = 21

- value(2, real, 3, -3, \[\[-50, 0\], \[24, 0\]\], 5, 12)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 1 = 5 \* 3 - 12 \* -3 + -50
- ?q must be a number
- 21 = 5 \* -3 + 12 \* 3 + 0

### value(3, real, 3, 3, \[\[24, 0\]\], 1, -21)

Clause 18, line 50:

?n = 2, ?name = real, ?x = 3, ?y = 3, ?p = -50, ?q = 0, ?rest = \[\[24, 0\]\], ?a = 5, ?b = -12, ?next = 3, ?c = 1, ?d = -21

- value(2, real, 3, 3, \[\[-50, 0\], \[24, 0\]\], 5, -12)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 1 = 5 \* 3 - -12 \* 3 + -50
- ?q must be a number
- -21 = 5 \* 3 + -12 \* 3 + 0

### value(3, real, 4, -4, \[\[24, 0\]\], -38, 52)

Clause 18, line 50:

?n = 2, ?name = real, ?x = 4, ?y = -4, ?p = -50, ?q = 0, ?rest = \[\[24, 0\]\], ?a = -5, ?b = 8, ?next = 3, ?c = -38, ?d = 52

- value(2, real, 4, -4, \[\[-50, 0\], \[24, 0\]\], -5, 8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -38 = -5 \* 4 - 8 \* -4 + -50
- ?q must be a number
- 52 = -5 \* -4 + 8 \* 4 + 0

### value(3, real, 4, 4, \[\[24, 0\]\], -38, -52)

Clause 18, line 50:

?n = 2, ?name = real, ?x = 4, ?y = 4, ?p = -50, ?q = 0, ?rest = \[\[24, 0\]\], ?a = -5, ?b = -8, ?next = 3, ?c = -38, ?d = -52

- value(2, real, 4, 4, \[\[-50, 0\], \[24, 0\]\], -5, -8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -38 = -5 \* 4 - -8 \* 4 + -50
- ?q must be a number
- -52 = -5 \* 4 + -8 \* 4 + 0

### value(3, complex, -5, -1, \[\[-26, 0\]\], -289, -507)

Clause 18, line 50:

?n = 2, ?name = complex, ?x = -5, ?y = -1, ?p = 24, ?q = -44, ?rest = \[\[-26, 0\]\], ?a = 78, ?b = 77, ?next = 3, ?c = -289, ?d = -507

- value(2, complex, -5, -1, \[\[24, -44\], \[-26, 0\]\], 78, 77)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -289 = 78 \* -5 - 77 \* -1 + 24
- ?q must be a number
- -507 = 78 \* -1 + 77 \* -5 + -44

### value(3, complex, -5, 1, \[\[-26, 0\]\], -455, -151)

Clause 18, line 50:

?n = 2, ?name = complex, ?x = -5, ?y = 1, ?p = 24, ?q = -44, ?rest = \[\[-26, 0\]\], ?a = 88, ?b = 39, ?next = 3, ?c = -455, ?d = -151

- value(2, complex, -5, 1, \[\[24, -44\], \[-26, 0\]\], 88, 39)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -455 = 88 \* -5 - 39 \* 1 + 24
- ?q must be a number
- -151 = 88 \* 1 + 39 \* -5 + -44

### value(3, complex, -3, -2, \[\[-26, 0\]\], 72, -350)

Clause 18, line 50:

?n = 2, ?name = complex, ?x = -3, ?y = -2, ?p = 24, ?q = -44, ?rest = \[\[-26, 0\]\], ?a = 36, ?b = 78, ?next = 3, ?c = 72, ?d = -350

- value(2, complex, -3, -2, \[\[24, -44\], \[-26, 0\]\], 36, 78)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 72 = 36 \* -3 - 78 \* -2 + 24
- ?q must be a number
- -350 = 36 \* -2 + 78 \* -3 + -44

### value(3, complex, -3, 2, \[\[-26, 0\]\], -180, 14)

Clause 18, line 50:

?n = 2, ?name = complex, ?x = -3, ?y = 2, ?p = 24, ?q = -44, ?rest = \[\[-26, 0\]\], ?a = 56, ?b = 18, ?next = 3, ?c = -180, ?d = 14

- value(2, complex, -3, 2, \[\[24, -44\], \[-26, 0\]\], 56, 18)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -180 = 56 \* -3 - 18 \* 2 + 24
- ?q must be a number
- 14 = 56 \* 2 + 18 \* -3 + -44

### value(3, complex, -2, -3, \[\[-26, 0\]\], 246, -244)

Clause 18, line 50:

?n = 2, ?name = complex, ?x = -2, ?y = -3, ?p = 24, ?q = -44, ?rest = \[\[-26, 0\]\], ?a = 12, ?b = 82, ?next = 3, ?c = 246, ?d = -244

- value(2, complex, -2, -3, \[\[24, -44\], \[-26, 0\]\], 12, 82)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 246 = 12 \* -2 - 82 \* -3 + 24
- ?q must be a number
- -244 = 12 \* -3 + 82 \* -2 + -44

### value(3, complex, -2, 0, \[\[-26, 0\]\], -48, -130)

Clause 18, line 50:

?n = 2, ?name = complex, ?x = -2, ?y = 0, ?p = 24, ?q = -44, ?rest = \[\[-26, 0\]\], ?a = 36, ?b = 43, ?next = 3, ?c = -48, ?d = -130

- value(2, complex, -2, 0, \[\[24, -44\], \[-26, 0\]\], 36, 43)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -48 = 36 \* -2 - 43 \* 0 + 24
- ?q must be a number
- -130 = 36 \* 0 + 43 \* -2 + -44

### value(3, complex, -2, 3, \[\[-26, 0\]\], -72, 74)

Clause 18, line 50:

?n = 2, ?name = complex, ?x = -2, ?y = 3, ?p = 24, ?q = -44, ?rest = \[\[-26, 0\]\], ?a = 42, ?b = 4, ?next = 3, ?c = -72, ?d = 74

- value(2, complex, -2, 3, \[\[24, -44\], \[-26, 0\]\], 42, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -72 = 42 \* -2 - 4 \* 3 + 24
- ?q must be a number
- 74 = 42 \* 3 + 4 \* -2 + -44

### value(3, complex, -1, -5, \[\[-26, 0\]\], 515, -7)

Clause 18, line 50:

?n = 2, ?name = complex, ?x = -1, ?y = -5, ?p = 24, ?q = -44, ?rest = \[\[-26, 0\]\], ?a = -26, ?b = 93, ?next = 3, ?c = 515, ?d = -7

- value(2, complex, -1, -5, \[\[24, -44\], \[-26, 0\]\], -26, 93)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 515 = -26 \* -1 - 93 \* -5 + 24
- ?q must be a number
- -7 = -26 \* -5 + 93 \* -1 + -44

### value(3, complex, -1, -1, \[\[-26, 0\]\], 55, -111)

Clause 18, line 50:

?n = 2, ?name = complex, ?x = -1, ?y = -1, ?p = 24, ?q = -44, ?rest = \[\[-26, 0\]\], ?a = 18, ?b = 49, ?next = 3, ?c = 55, ?d = -111

- value(2, complex, -1, -1, \[\[24, -44\], \[-26, 0\]\], 18, 49)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 55 = 18 \* -1 - 49 \* -1 + 24
- ?q must be a number
- -111 = 18 \* -1 + 49 \* -1 + -44

### value(3, complex, -1, 0, \[\[-26, 0\]\], 0, -82)

Clause 18, line 50:

?n = 2, ?name = complex, ?x = -1, ?y = 0, ?p = 24, ?q = -44, ?rest = \[\[-26, 0\]\], ?a = 24, ?b = 38, ?next = 3, ?c = 0, ?d = -82

- value(2, complex, -1, 0, \[\[24, -44\], \[-26, 0\]\], 24, 38)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 0 = 24 \* -1 - 38 \* 0 + 24
- ?q must be a number
- -82 = 24 \* 0 + 38 \* -1 + -44

### value(3, complex, -1, 1, \[\[-26, 0\]\], -31, -43)

Clause 18, line 50:

?n = 2, ?name = complex, ?x = -1, ?y = 1, ?p = 24, ?q = -44, ?rest = \[\[-26, 0\]\], ?a = 28, ?b = 27, ?next = 3, ?c = -31, ?d = -43

- value(2, complex, -1, 1, \[\[24, -44\], \[-26, 0\]\], 28, 27)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -31 = 28 \* -1 - 27 \* 1 + 24
- ?q must be a number
- -43 = 28 \* 1 + 27 \* -1 + -44

### value(3, complex, -1, 5, \[\[-26, 0\]\], 85, 93)

Clause 18, line 50:

?n = 2, ?name = complex, ?x = -1, ?y = 5, ?p = 24, ?q = -44, ?rest = \[\[-26, 0\]\], ?a = 24, ?b = -17, ?next = 3, ?c = 85, ?d = 93

- value(2, complex, -1, 5, \[\[24, -44\], \[-26, 0\]\], 24, -17)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 85 = 24 \* -1 - -17 \* 5 + 24
- ?q must be a number
- 93 = 24 \* 5 + -17 \* -1 + -44

### value(3, complex, 0, -2, \[\[-26, 0\]\], 126, -44)

Clause 18, line 50:

?n = 2, ?name = complex, ?x = 0, ?y = -2, ?p = 24, ?q = -44, ?rest = \[\[-26, 0\]\], ?a = 0, ?b = 51, ?next = 3, ?c = 126, ?d = -44

- value(2, complex, 0, -2, \[\[24, -44\], \[-26, 0\]\], 0, 51)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 126 = 0 \* 0 - 51 \* -2 + 24
- ?q must be a number
- -44 = 0 \* -2 + 51 \* 0 + -44

### value(3, complex, 0, -1, \[\[-26, 0\]\], 66, -52)

Clause 18, line 50:

?n = 2, ?name = complex, ?x = 0, ?y = -1, ?p = 24, ?q = -44, ?rest = \[\[-26, 0\]\], ?a = 8, ?b = 42, ?next = 3, ?c = 66, ?d = -52

- value(2, complex, 0, -1, \[\[24, -44\], \[-26, 0\]\], 8, 42)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 66 = 8 \* 0 - 42 \* -1 + 24
- ?q must be a number
- -52 = 8 \* -1 + 42 \* 0 + -44

### value(3, complex, 0, 2, \[\[-26, 0\]\], -6, -4)

Clause 18, line 50:

?n = 2, ?name = complex, ?x = 0, ?y = 2, ?p = 24, ?q = -44, ?rest = \[\[-26, 0\]\], ?a = 20, ?b = 15, ?next = 3, ?c = -6, ?d = -4

- value(2, complex, 0, 2, \[\[24, -44\], \[-26, 0\]\], 20, 15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -6 = 20 \* 0 - 15 \* 2 + 24
- ?q must be a number
- -4 = 20 \* 2 + 15 \* 0 + -44

### value(3, complex, 1, -5, \[\[-26, 0\]\], 295, 239)

Clause 18, line 50:

?n = 2, ?name = complex, ?x = 1, ?y = -5, ?p = 24, ?q = -44, ?rest = \[\[-26, 0\]\], ?a = -44, ?b = 63, ?next = 3, ?c = 295, ?d = 239

- value(2, complex, 1, -5, \[\[24, -44\], \[-26, 0\]\], -44, 63)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 295 = -44 \* 1 - 63 \* -5 + 24
- ?q must be a number
- 239 = -44 \* -5 + 63 \* 1 + -44

### value(3, complex, 1, -1, \[\[-26, 0\]\], 59, -9)

Clause 18, line 50:

?n = 2, ?name = complex, ?x = 1, ?y = -1, ?p = 24, ?q = -44, ?rest = \[\[-26, 0\]\], ?a = 0, ?b = 35, ?next = 3, ?c = 59, ?d = -9

- value(2, complex, 1, -1, \[\[24, -44\], \[-26, 0\]\], 0, 35)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 59 = 0 \* 1 - 35 \* -1 + 24
- ?q must be a number
- -9 = 0 \* -1 + 35 \* 1 + -44

### value(3, complex, 1, 0, \[\[-26, 0\]\], 30, -16)

Clause 18, line 50:

?n = 2, ?name = complex, ?x = 1, ?y = 0, ?p = 24, ?q = -44, ?rest = \[\[-26, 0\]\], ?a = 6, ?b = 28, ?next = 3, ?c = 30, ?d = -16

- value(2, complex, 1, 0, \[\[24, -44\], \[-26, 0\]\], 6, 28)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 30 = 6 \* 1 - 28 \* 0 + 24
- ?q must be a number
- -16 = 6 \* 0 + 28 \* 1 + -44

### value(3, complex, 1, 5, \[\[-26, 0\]\], 65, -21)

Clause 18, line 50:

?n = 2, ?name = complex, ?x = 1, ?y = 5, ?p = 24, ?q = -44, ?rest = \[\[-26, 0\]\], ?a = 6, ?b = -7, ?next = 3, ?c = 65, ?d = -21

- value(2, complex, 1, 5, \[\[24, -44\], \[-26, 0\]\], 6, -7)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 65 = 6 \* 1 - -7 \* 5 + 24
- ?q must be a number
- -21 = 6 \* 5 + -7 \* 1 + -44

### value(3, complex, 2, -3, \[\[-26, 0\]\], 90, 104)

Clause 18, line 50:

?n = 2, ?name = complex, ?x = 2, ?y = -3, ?p = 24, ?q = -44, ?rest = \[\[-26, 0\]\], ?a = -24, ?b = 38, ?next = 3, ?c = 90, ?d = 104

- value(2, complex, 2, -3, \[\[24, -44\], \[-26, 0\]\], -24, 38)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 90 = -24 \* 2 - 38 \* -3 + 24
- ?q must be a number
- 104 = -24 \* -3 + 38 \* 2 + -44

### value(3, complex, 2, 0, \[\[-26, 0\]\], 24, 2)

Clause 18, line 50:

?n = 2, ?name = complex, ?x = 2, ?y = 0, ?p = 24, ?q = -44, ?rest = \[\[-26, 0\]\], ?a = 0, ?b = 23, ?next = 3, ?c = 24, ?d = 2

- value(2, complex, 2, 0, \[\[24, -44\], \[-26, 0\]\], 0, 23)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 24 = 0 \* 2 - 23 \* 0 + 24
- ?q must be a number
- 2 = 0 \* 0 + 23 \* 2 + -44

### value(3, complex, 2, 3, \[\[-26, 0\]\], 12, -10)

Clause 18, line 50:

?n = 2, ?name = complex, ?x = 2, ?y = 3, ?p = 24, ?q = -44, ?rest = \[\[-26, 0\]\], ?a = 6, ?b = 8, ?next = 3, ?c = 12, ?d = -10

- value(2, complex, 2, 3, \[\[24, -44\], \[-26, 0\]\], 6, 8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 12 = 6 \* 2 - 8 \* 3 + 24
- ?q must be a number
- -10 = 6 \* 3 + 8 \* 2 + -44

### value(3, complex, 3, -2, \[\[-26, 0\]\], 18, 64)

Clause 18, line 50:

?n = 2, ?name = complex, ?x = 3, ?y = -2, ?p = 24, ?q = -44, ?rest = \[\[-26, 0\]\], ?a = -18, ?b = 24, ?next = 3, ?c = 18, ?d = 64

- value(2, complex, 3, -2, \[\[24, -44\], \[-26, 0\]\], -18, 24)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 18 = -18 \* 3 - 24 \* -2 + 24
- ?q must be a number
- 64 = -18 \* -2 + 24 \* 3 + -44

### value(3, complex, 5, -1, \[\[-26, 0\]\], -29, 3)

Clause 18, line 50:

?n = 2, ?name = complex, ?x = 5, ?y = -1, ?p = 24, ?q = -44, ?rest = \[\[-26, 0\]\], ?a = -12, ?b = 7, ?next = 3, ?c = -29, ?d = 3

- value(2, complex, 5, -1, \[\[24, -44\], \[-26, 0\]\], -12, 7)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -29 = -12 \* 5 - 7 \* -1 + 24
- ?q must be a number
- 3 = -12 \* -1 + 7 \* 5 + -44

### value(4, real, -4, -4, "\[\]", -2080, 2600)

Clause 18, line 50:

?n = 3, ?name = real, ?x = -4, ?y = -4, ?p = 24, ?q = 0, ?rest = "\[\]", ?a = -62, ?b = -588, ?next = 4, ?c = -2080, ?d = 2600

- value(3, real, -4, -4, \[\[24, 0\]\], -62, -588)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -2080 = -62 \* -4 - -588 \* -4 + 24
- ?q must be a number
- 2600 = -62 \* -4 + -588 \* -4 + 0

### value(4, real, -4, 0, "\[\]", 1680, 0)

Clause 18, line 50:

?n = 3, ?name = real, ?x = -4, ?y = 0, ?p = 24, ?q = 0, ?rest = "\[\]", ?a = -414, ?b = 0, ?next = 4, ?c = 1680, ?d = 0

- value(3, real, -4, 0, \[\[24, 0\]\], -414, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 1680 = -414 \* -4 - 0 \* 0 + 24
- ?q must be a number
- 0 = -414 \* 0 + 0 \* -4 + 0

### value(4, real, -4, 4, "\[\]", -2080, -2600)

Clause 18, line 50:

?n = 3, ?name = real, ?x = -4, ?y = 4, ?p = 24, ?q = 0, ?rest = "\[\]", ?a = -62, ?b = 588, ?next = 4, ?c = -2080, ?d = -2600

- value(3, real, -4, 4, \[\[24, 0\]\], -62, 588)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -2080 = -62 \* -4 - 588 \* 4 + 24
- ?q must be a number
- -2600 = -62 \* 4 + 588 \* -4 + 0

### value(4, real, -3, -3, "\[\]", -690, 1320)

Clause 18, line 50:

?n = 3, ?name = real, ?x = -3, ?y = -3, ?p = 24, ?q = 0, ?rest = "\[\]", ?a = -101, ?b = -339, ?next = 4, ?c = -690, ?d = 1320

- value(3, real, -3, -3, \[\[24, 0\]\], -101, -339)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -690 = -101 \* -3 - -339 \* -3 + 24
- ?q must be a number
- 1320 = -101 \* -3 + -339 \* -3 + 0

### value(4, real, -3, 0, "\[\]", 840, 0)

Clause 18, line 50:

?n = 3, ?name = real, ?x = -3, ?y = 0, ?p = 24, ?q = 0, ?rest = "\[\]", ?a = -272, ?b = 0, ?next = 4, ?c = 840, ?d = 0

- value(3, real, -3, 0, \[\[24, 0\]\], -272, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 840 = -272 \* -3 - 0 \* 0 + 24
- ?q must be a number
- 0 = -272 \* 0 + 0 \* -3 + 0

### value(4, real, -3, 3, "\[\]", -690, -1320)

Clause 18, line 50:

?n = 3, ?name = real, ?x = -3, ?y = 3, ?p = 24, ?q = 0, ?rest = "\[\]", ?a = -101, ?b = 339, ?next = 4, ?c = -690, ?d = -1320

- value(3, real, -3, 3, \[\[24, 0\]\], -101, 339)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -690 = -101 \* -3 - 339 \* 3 + 24
- ?q must be a number
- -1320 = -101 \* 3 + 339 \* -3 + 0

### value(4, real, -2, -2, "\[\]", -100, 540)

Clause 18, line 50:

?n = 3, ?name = real, ?x = -2, ?y = -2, ?p = 24, ?q = 0, ?rest = "\[\]", ?a = -104, ?b = -166, ?next = 4, ?c = -100, ?d = 540

- value(3, real, -2, -2, \[\[24, 0\]\], -104, -166)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -100 = -104 \* -2 - -166 \* -2 + 24
- ?q must be a number
- 540 = -104 \* -2 + -166 \* -2 + 0

### value(4, real, -2, 0, "\[\]", 360, 0)

Clause 18, line 50:

?n = 3, ?name = real, ?x = -2, ?y = 0, ?p = 24, ?q = 0, ?rest = "\[\]", ?a = -168, ?b = 0, ?next = 4, ?c = 360, ?d = 0

- value(3, real, -2, 0, \[\[24, 0\]\], -168, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 360 = -168 \* -2 - 0 \* 0 + 24
- ?q must be a number
- 0 = -168 \* 0 + 0 \* -2 + 0

### value(4, real, -2, 2, "\[\]", -100, -540)

Clause 18, line 50:

?n = 3, ?name = real, ?x = -2, ?y = 2, ?p = 24, ?q = 0, ?rest = "\[\]", ?a = -104, ?b = 166, ?next = 4, ?c = -100, ?d = -540

- value(3, real, -2, 2, \[\[24, 0\]\], -104, 166)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -100 = -104 \* -2 - 166 \* 2 + 24
- ?q must be a number
- -540 = -104 \* 2 + 166 \* -2 + 0

### value(4, real, -1, -1, "\[\]", 50, 140)

Clause 18, line 50:

?n = 3, ?name = real, ?x = -1, ?y = -1, ?p = 24, ?q = 0, ?rest = "\[\]", ?a = -83, ?b = -57, ?next = 4, ?c = 50, ?d = 140

- value(3, real, -1, -1, \[\[24, 0\]\], -83, -57)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 50 = -83 \* -1 - -57 \* -1 + 24
- ?q must be a number
- 140 = -83 \* -1 + -57 \* -1 + 0

### value(4, real, -1, 0, "\[\]", 120, 0)

Clause 18, line 50:

?n = 3, ?name = real, ?x = -1, ?y = 0, ?p = 24, ?q = 0, ?rest = "\[\]", ?a = -96, ?b = 0, ?next = 4, ?c = 120, ?d = 0

- value(3, real, -1, 0, \[\[24, 0\]\], -96, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 120 = -96 \* -1 - 0 \* 0 + 24
- ?q must be a number
- 0 = -96 \* 0 + 0 \* -1 + 0

### value(4, real, -1, 1, "\[\]", 50, -140)

Clause 18, line 50:

?n = 3, ?name = real, ?x = -1, ?y = 1, ?p = 24, ?q = 0, ?rest = "\[\]", ?a = -83, ?b = 57, ?next = 4, ?c = 50, ?d = -140

- value(3, real, -1, 1, \[\[24, 0\]\], -83, 57)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 50 = -83 \* -1 - 57 \* 1 + 24
- ?q must be a number
- -140 = -83 \* 1 + 57 \* -1 + 0

### value(4, real, 0, -4, "\[\]", -280, -440)

Clause 18, line 50:

?n = 3, ?name = real, ?x = 0, ?y = -4, ?p = 24, ?q = 0, ?rest = "\[\]", ?a = 110, ?b = -76, ?next = 4, ?c = -280, ?d = -440

- value(3, real, 0, -4, \[\[24, 0\]\], 110, -76)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -280 = 110 \* 0 - -76 \* -4 + 24
- ?q must be a number
- -440 = 110 \* -4 + -76 \* 0 + 0

### value(4, real, 0, -3, "\[\]", -210, -120)

Clause 18, line 50:

?n = 3, ?name = real, ?x = 0, ?y = -3, ?p = 24, ?q = 0, ?rest = "\[\]", ?a = 40, ?b = -78, ?next = 4, ?c = -210, ?d = -120

- value(3, real, 0, -3, \[\[24, 0\]\], 40, -78)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -210 = 40 \* 0 - -78 \* -3 + 24
- ?q must be a number
- -120 = 40 \* -3 + -78 \* 0 + 0

### value(4, real, 0, -2, "\[\]", -100, 20)

Clause 18, line 50:

?n = 3, ?name = real, ?x = 0, ?y = -2, ?p = 24, ?q = 0, ?rest = "\[\]", ?a = -10, ?b = -62, ?next = 4, ?c = -100, ?d = 20

- value(3, real, 0, -2, \[\[24, 0\]\], -10, -62)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -100 = -10 \* 0 - -62 \* -2 + 24
- ?q must be a number
- 20 = -10 \* -2 + -62 \* 0 + 0

### value(4, real, 0, -1, "\[\]", -10, 40)

Clause 18, line 50:

?n = 3, ?name = real, ?x = 0, ?y = -1, ?p = 24, ?q = 0, ?rest = "\[\]", ?a = -40, ?b = -34, ?next = 4, ?c = -10, ?d = 40

- value(3, real, 0, -1, \[\[24, 0\]\], -40, -34)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -10 = -40 \* 0 - -34 \* -1 + 24
- ?q must be a number
- 40 = -40 \* -1 + -34 \* 0 + 0

### value(4, real, 0, 1, "\[\]", -10, -40)

Clause 18, line 50:

?n = 3, ?name = real, ?x = 0, ?y = 1, ?p = 24, ?q = 0, ?rest = "\[\]", ?a = -40, ?b = 34, ?next = 4, ?c = -10, ?d = -40

- value(3, real, 0, 1, \[\[24, 0\]\], -40, 34)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -10 = -40 \* 0 - 34 \* 1 + 24
- ?q must be a number
- -40 = -40 \* 1 + 34 \* 0 + 0

### value(4, real, 0, 2, "\[\]", -100, -20)

Clause 18, line 50:

?n = 3, ?name = real, ?x = 0, ?y = 2, ?p = 24, ?q = 0, ?rest = "\[\]", ?a = -10, ?b = 62, ?next = 4, ?c = -100, ?d = -20

- value(3, real, 0, 2, \[\[24, 0\]\], -10, 62)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -100 = -10 \* 0 - 62 \* 2 + 24
- ?q must be a number
- -20 = -10 \* 2 + 62 \* 0 + 0

### value(4, real, 0, 3, "\[\]", -210, 120)

Clause 18, line 50:

?n = 3, ?name = real, ?x = 0, ?y = 3, ?p = 24, ?q = 0, ?rest = "\[\]", ?a = 40, ?b = 78, ?next = 4, ?c = -210, ?d = 120

- value(3, real, 0, 3, \[\[24, 0\]\], 40, 78)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -210 = 40 \* 0 - 78 \* 3 + 24
- ?q must be a number
- 120 = 40 \* 3 + 78 \* 0 + 0

### value(4, real, 0, 4, "\[\]", -280, 440)

Clause 18, line 50:

?n = 3, ?name = real, ?x = 0, ?y = 4, ?p = 24, ?q = 0, ?rest = "\[\]", ?a = 110, ?b = 76, ?next = 4, ?c = -280, ?d = 440

- value(3, real, 0, 4, \[\[24, 0\]\], 110, 76)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -280 = 110 \* 0 - 76 \* 4 + 24
- ?q must be a number
- 440 = 110 \* 4 + 76 \* 0 + 0

### value(4, real, 1, -1, "\[\]", -10, 0)

Clause 18, line 50:

?n = 3, ?name = real, ?x = 1, ?y = -1, ?p = 24, ?q = 0, ?rest = "\[\]", ?a = -17, ?b = -17, ?next = 4, ?c = -10, ?d = 0

- value(3, real, 1, -1, \[\[24, 0\]\], -17, -17)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -10 = -17 \* 1 - -17 \* -1 + 24
- ?q must be a number
- 0 = -17 \* -1 + -17 \* 1 + 0

### value(4, real, 1, 1, "\[\]", -10, 0)

Clause 18, line 50:

?n = 3, ?name = real, ?x = 1, ?y = 1, ?p = 24, ?q = 0, ?rest = "\[\]", ?a = -17, ?b = 17, ?next = 4, ?c = -10, ?d = 0

- value(3, real, 1, 1, \[\[24, 0\]\], -17, 17)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -10 = -17 \* 1 - 17 \* 1 + 24
- ?q must be a number
- 0 = -17 \* 1 + 17 \* 1 + 0

### value(4, real, 2, -2, "\[\]", 20, -20)

Clause 18, line 50:

?n = 3, ?name = real, ?x = 2, ?y = -2, ?p = 24, ?q = 0, ?rest = "\[\]", ?a = 4, ?b = -6, ?next = 4, ?c = 20, ?d = -20

- value(3, real, 2, -2, \[\[24, 0\]\], 4, -6)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 20 = 4 \* 2 - -6 \* -2 + 24
- ?q must be a number
- -20 = 4 \* -2 + -6 \* 2 + 0

### value(4, real, 2, 2, "\[\]", 20, 20)

Clause 18, line 50:

?n = 3, ?name = real, ?x = 2, ?y = 2, ?p = 24, ?q = 0, ?rest = "\[\]", ?a = 4, ?b = 6, ?next = 4, ?c = 20, ?d = 20

- value(3, real, 2, 2, \[\[24, 0\]\], 4, 6)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 20 = 4 \* 2 - 6 \* 2 + 24
- ?q must be a number
- 20 = 4 \* 2 + 6 \* 2 + 0

### value(4, real, 3, -3, "\[\]", 90, 60)

Clause 18, line 50:

?n = 3, ?name = real, ?x = 3, ?y = -3, ?p = 24, ?q = 0, ?rest = "\[\]", ?a = 1, ?b = 21, ?next = 4, ?c = 90, ?d = 60

- value(3, real, 3, -3, \[\[24, 0\]\], 1, 21)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 90 = 1 \* 3 - 21 \* -3 + 24
- ?q must be a number
- 60 = 1 \* -3 + 21 \* 3 + 0

### value(4, real, 3, 3, "\[\]", 90, -60)

Clause 18, line 50:

?n = 3, ?name = real, ?x = 3, ?y = 3, ?p = 24, ?q = 0, ?rest = "\[\]", ?a = 1, ?b = -21, ?next = 4, ?c = 90, ?d = -60

- value(3, real, 3, 3, \[\[24, 0\]\], 1, -21)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 90 = 1 \* 3 - -21 \* 3 + 24
- ?q must be a number
- -60 = 1 \* 3 + -21 \* 3 + 0

### value(4, real, 4, -4, "\[\]", 80, 360)

Clause 18, line 50:

?n = 3, ?name = real, ?x = 4, ?y = -4, ?p = 24, ?q = 0, ?rest = "\[\]", ?a = -38, ?b = 52, ?next = 4, ?c = 80, ?d = 360

- value(3, real, 4, -4, \[\[24, 0\]\], -38, 52)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 80 = -38 \* 4 - 52 \* -4 + 24
- ?q must be a number
- 360 = -38 \* -4 + 52 \* 4 + 0

### value(4, real, 4, 4, "\[\]", 80, -360)

Clause 18, line 50:

?n = 3, ?name = real, ?x = 4, ?y = 4, ?p = 24, ?q = 0, ?rest = "\[\]", ?a = -38, ?b = -52, ?next = 4, ?c = 80, ?d = -360

- value(3, real, 4, 4, \[\[24, 0\]\], -38, -52)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 80 = -38 \* 4 - -52 \* 4 + 24
- ?q must be a number
- -360 = -38 \* 4 + -52 \* 4 + 0

### value(4, complex, -5, -1, "\[\]", 912, 2824)

Clause 18, line 50:

?n = 3, ?name = complex, ?x = -5, ?y = -1, ?p = -26, ?q = 0, ?rest = "\[\]", ?a = -289, ?b = -507, ?next = 4, ?c = 912, ?d = 2824

- value(3, complex, -5, -1, \[\[-26, 0\]\], -289, -507)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 912 = -289 \* -5 - -507 \* -1 + -26
- ?q must be a number
- 2824 = -289 \* -1 + -507 \* -5 + 0

### value(4, complex, -5, 1, "\[\]", 2400, 300)

Clause 18, line 50:

?n = 3, ?name = complex, ?x = -5, ?y = 1, ?p = -26, ?q = 0, ?rest = "\[\]", ?a = -455, ?b = -151, ?next = 4, ?c = 2400, ?d = 300

- value(3, complex, -5, 1, \[\[-26, 0\]\], -455, -151)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 2400 = -455 \* -5 - -151 \* 1 + -26
- ?q must be a number
- 300 = -455 \* 1 + -151 \* -5 + 0

### value(4, complex, -3, -2, "\[\]", -942, 906)

Clause 18, line 50:

?n = 3, ?name = complex, ?x = -3, ?y = -2, ?p = -26, ?q = 0, ?rest = "\[\]", ?a = 72, ?b = -350, ?next = 4, ?c = -942, ?d = 906

- value(3, complex, -3, -2, \[\[-26, 0\]\], 72, -350)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -942 = 72 \* -3 - -350 \* -2 + -26
- ?q must be a number
- 906 = 72 \* -2 + -350 \* -3 + 0

### value(4, complex, -3, 2, "\[\]", 486, -402)

Clause 18, line 50:

?n = 3, ?name = complex, ?x = -3, ?y = 2, ?p = -26, ?q = 0, ?rest = "\[\]", ?a = -180, ?b = 14, ?next = 4, ?c = 486, ?d = -402

- value(3, complex, -3, 2, \[\[-26, 0\]\], -180, 14)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 486 = -180 \* -3 - 14 \* 2 + -26
- ?q must be a number
- -402 = -180 \* 2 + 14 \* -3 + 0

### value(4, complex, -2, -3, "\[\]", -1250, -250)

Clause 18, line 50:

?n = 3, ?name = complex, ?x = -2, ?y = -3, ?p = -26, ?q = 0, ?rest = "\[\]", ?a = 246, ?b = -244, ?next = 4, ?c = -1250, ?d = -250

- value(3, complex, -2, -3, \[\[-26, 0\]\], 246, -244)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -1250 = 246 \* -2 - -244 \* -3 + -26
- ?q must be a number
- -250 = 246 \* -3 + -244 \* -2 + 0

### value(4, complex, -2, 0, "\[\]", 70, 260)

Clause 18, line 50:

?n = 3, ?name = complex, ?x = -2, ?y = 0, ?p = -26, ?q = 0, ?rest = "\[\]", ?a = -48, ?b = -130, ?next = 4, ?c = 70, ?d = 260

- value(3, complex, -2, 0, \[\[-26, 0\]\], -48, -130)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 70 = -48 \* -2 - -130 \* 0 + -26
- ?q must be a number
- 260 = -48 \* 0 + -130 \* -2 + 0

### value(4, complex, -2, 3, "\[\]", -104, -364)

Clause 18, line 50:

?n = 3, ?name = complex, ?x = -2, ?y = 3, ?p = -26, ?q = 0, ?rest = "\[\]", ?a = -72, ?b = 74, ?next = 4, ?c = -104, ?d = -364

- value(3, complex, -2, 3, \[\[-26, 0\]\], -72, 74)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -104 = -72 \* -2 - 74 \* 3 + -26
- ?q must be a number
- -364 = -72 \* 3 + 74 \* -2 + 0

### value(4, complex, -1, -5, "\[\]", -576, -2568)

Clause 18, line 50:

?n = 3, ?name = complex, ?x = -1, ?y = -5, ?p = -26, ?q = 0, ?rest = "\[\]", ?a = 515, ?b = -7, ?next = 4, ?c = -576, ?d = -2568

- value(3, complex, -1, -5, \[\[-26, 0\]\], 515, -7)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -576 = 515 \* -1 - -7 \* -5 + -26
- ?q must be a number
- -2568 = 515 \* -5 + -7 \* -1 + 0

### value(4, complex, -1, -1, "\[\]", -192, 56)

Clause 18, line 50:

?n = 3, ?name = complex, ?x = -1, ?y = -1, ?p = -26, ?q = 0, ?rest = "\[\]", ?a = 55, ?b = -111, ?next = 4, ?c = -192, ?d = 56

- value(3, complex, -1, -1, \[\[-26, 0\]\], 55, -111)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -192 = 55 \* -1 - -111 \* -1 + -26
- ?q must be a number
- 56 = 55 \* -1 + -111 \* -1 + 0

### value(4, complex, -1, 0, "\[\]", -26, 82)

Clause 18, line 50:

?n = 3, ?name = complex, ?x = -1, ?y = 0, ?p = -26, ?q = 0, ?rest = "\[\]", ?a = 0, ?b = -82, ?next = 4, ?c = -26, ?d = 82

- value(3, complex, -1, 0, \[\[-26, 0\]\], 0, -82)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -26 = 0 \* -1 - -82 \* 0 + -26
- ?q must be a number
- 82 = 0 \* 0 + -82 \* -1 + 0

### value(4, complex, -1, 1, "\[\]", 48, 12)

Clause 18, line 50:

?n = 3, ?name = complex, ?x = -1, ?y = 1, ?p = -26, ?q = 0, ?rest = "\[\]", ?a = -31, ?b = -43, ?next = 4, ?c = 48, ?d = 12

- value(3, complex, -1, 1, \[\[-26, 0\]\], -31, -43)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 48 = -31 \* -1 - -43 \* 1 + -26
- ?q must be a number
- 12 = -31 \* 1 + -43 \* -1 + 0

### value(4, complex, -1, 5, "\[\]", -576, 332)

Clause 18, line 50:

?n = 3, ?name = complex, ?x = -1, ?y = 5, ?p = -26, ?q = 0, ?rest = "\[\]", ?a = 85, ?b = 93, ?next = 4, ?c = -576, ?d = 332

- value(3, complex, -1, 5, \[\[-26, 0\]\], 85, 93)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -576 = 85 \* -1 - 93 \* 5 + -26
- ?q must be a number
- 332 = 85 \* 5 + 93 \* -1 + 0

### value(4, complex, 0, -2, "\[\]", -114, -252)

Clause 18, line 50:

?n = 3, ?name = complex, ?x = 0, ?y = -2, ?p = -26, ?q = 0, ?rest = "\[\]", ?a = 126, ?b = -44, ?next = 4, ?c = -114, ?d = -252

- value(3, complex, 0, -2, \[\[-26, 0\]\], 126, -44)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -114 = 126 \* 0 - -44 \* -2 + -26
- ?q must be a number
- -252 = 126 \* -2 + -44 \* 0 + 0

### value(4, complex, 0, -1, "\[\]", -78, -66)

Clause 18, line 50:

?n = 3, ?name = complex, ?x = 0, ?y = -1, ?p = -26, ?q = 0, ?rest = "\[\]", ?a = 66, ?b = -52, ?next = 4, ?c = -78, ?d = -66

- value(3, complex, 0, -1, \[\[-26, 0\]\], 66, -52)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -78 = 66 \* 0 - -52 \* -1 + -26
- ?q must be a number
- -66 = 66 \* -1 + -52 \* 0 + 0

### value(4, complex, 0, 2, "\[\]", -18, -12)

Clause 18, line 50:

?n = 3, ?name = complex, ?x = 0, ?y = 2, ?p = -26, ?q = 0, ?rest = "\[\]", ?a = -6, ?b = -4, ?next = 4, ?c = -18, ?d = -12

- value(3, complex, 0, 2, \[\[-26, 0\]\], -6, -4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -18 = -6 \* 0 - -4 \* 2 + -26
- ?q must be a number
- -12 = -6 \* 2 + -4 \* 0 + 0

### value(4, complex, 1, -5, "\[\]", 1464, -1236)

Clause 18, line 50:

?n = 3, ?name = complex, ?x = 1, ?y = -5, ?p = -26, ?q = 0, ?rest = "\[\]", ?a = 295, ?b = 239, ?next = 4, ?c = 1464, ?d = -1236

- value(3, complex, 1, -5, \[\[-26, 0\]\], 295, 239)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 1464 = 295 \* 1 - 239 \* -5 + -26
- ?q must be a number
- -1236 = 295 \* -5 + 239 \* 1 + 0

### value(4, complex, 1, -1, "\[\]", 24, -68)

Clause 18, line 50:

?n = 3, ?name = complex, ?x = 1, ?y = -1, ?p = -26, ?q = 0, ?rest = "\[\]", ?a = 59, ?b = -9, ?next = 4, ?c = 24, ?d = -68

- value(3, complex, 1, -1, \[\[-26, 0\]\], 59, -9)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 24 = 59 \* 1 - -9 \* -1 + -26
- ?q must be a number
- -68 = 59 \* -1 + -9 \* 1 + 0

### value(4, complex, 1, 0, "\[\]", 4, -16)

Clause 18, line 50:

?n = 3, ?name = complex, ?x = 1, ?y = 0, ?p = -26, ?q = 0, ?rest = "\[\]", ?a = 30, ?b = -16, ?next = 4, ?c = 4, ?d = -16

- value(3, complex, 1, 0, \[\[-26, 0\]\], 30, -16)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 4 = 30 \* 1 - -16 \* 0 + -26
- ?q must be a number
- -16 = 30 \* 0 + -16 \* 1 + 0

### value(4, complex, 1, 5, "\[\]", 144, 304)

Clause 18, line 50:

?n = 3, ?name = complex, ?x = 1, ?y = 5, ?p = -26, ?q = 0, ?rest = "\[\]", ?a = 65, ?b = -21, ?next = 4, ?c = 144, ?d = 304

- value(3, complex, 1, 5, \[\[-26, 0\]\], 65, -21)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 144 = 65 \* 1 - -21 \* 5 + -26
- ?q must be a number
- 304 = 65 \* 5 + -21 \* 1 + 0

### value(4, complex, 2, -3, "\[\]", 466, -62)

Clause 18, line 50:

?n = 3, ?name = complex, ?x = 2, ?y = -3, ?p = -26, ?q = 0, ?rest = "\[\]", ?a = 90, ?b = 104, ?next = 4, ?c = 466, ?d = -62

- value(3, complex, 2, -3, \[\[-26, 0\]\], 90, 104)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 466 = 90 \* 2 - 104 \* -3 + -26
- ?q must be a number
- -62 = 90 \* -3 + 104 \* 2 + 0

### value(4, complex, 2, 0, "\[\]", 22, 4)

Clause 18, line 50:

?n = 3, ?name = complex, ?x = 2, ?y = 0, ?p = -26, ?q = 0, ?rest = "\[\]", ?a = 24, ?b = 2, ?next = 4, ?c = 22, ?d = 4

- value(3, complex, 2, 0, \[\[-26, 0\]\], 24, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 22 = 24 \* 2 - 2 \* 0 + -26
- ?q must be a number
- 4 = 24 \* 0 + 2 \* 2 + 0

### value(4, complex, 2, 3, "\[\]", 28, 16)

Clause 18, line 50:

?n = 3, ?name = complex, ?x = 2, ?y = 3, ?p = -26, ?q = 0, ?rest = "\[\]", ?a = 12, ?b = -10, ?next = 4, ?c = 28, ?d = 16

- value(3, complex, 2, 3, \[\[-26, 0\]\], 12, -10)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 28 = 12 \* 2 - -10 \* 3 + -26
- ?q must be a number
- 16 = 12 \* 3 + -10 \* 2 + 0

### value(4, complex, 3, -2, "\[\]", 156, 156)

Clause 18, line 50:

?n = 3, ?name = complex, ?x = 3, ?y = -2, ?p = -26, ?q = 0, ?rest = "\[\]", ?a = 18, ?b = 64, ?next = 4, ?c = 156, ?d = 156

- value(3, complex, 3, -2, \[\[-26, 0\]\], 18, 64)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- 156 = 18 \* 3 - 64 \* -2 + -26
- ?q must be a number
- 156 = 18 \* -2 + 64 \* 3 + 0

### value(4, complex, 5, -1, "\[\]", -168, 44)

Clause 18, line 50:

?n = 3, ?name = complex, ?x = 5, ?y = -1, ?p = -26, ?q = 0, ?rest = "\[\]", ?a = -29, ?b = 3, ?next = 4, ?c = -168, ?d = 44

- value(3, complex, 5, -1, \[\[-26, 0\]\], -29, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?p must be a number
- -168 = -29 \* 5 - 3 \* -1 + -26
- ?q must be a number
- 44 = -29 \* -1 + 3 \* 5 + 0

### question 2(real)

Clause 23, line 72:

?name = real

- complete(real)

### complete(real)

Clause 20, line 64:

?name = real, ?coefficients = \[\[1, 0\], \[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], ?x = ?A, ?y = ?B, `List0` = \[\[1, 0\], \[2, 0\], \[3, 0\], \[4, 0\]\], `Total0` = 4

- equation(real, \[\[1, 0\], \[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\])
- every \[?A, ?B\] for root(real, ?A, ?B): \[\[1, 0\], \[2, 0\], \[3, 0\], \[4, 0\]\]
- 4 = count(\[\[1, 0\], \[2, 0\], \[3, 0\], \[4, 0\]\])
- 4 = 4

### question 2(complex)

Clause 23, line 72:

?name = complex

- complete(complex)

### complete(complex)

Clause 20, line 64:

?name = complex, ?coefficients = \[\[1, 0\], \[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], ?x = ?A, ?y = ?B, `List0` = \[\[0, 1\], \[1, 1\], \[3, 2\], \[5, 1\]\], `Total0` = 4

- equation(complex, \[\[1, 0\], \[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\])
- every \[?A, ?B\] for root(complex, ?A, ?B): \[\[0, 1\], \[1, 1\], \[3, 2\], \[5, 1\]\]
- 4 = count(\[\[0, 1\], \[1, 1\], \[3, 2\], \[5, 1\]\])
- 4 = 4

### check 1 holds(1, 0)

Clause 25, line 78:

?x = 1, ?y = 0

- root(real, 1, 0)
- 0 = 0
- ?x must be a number
- 1 ^ 4 - 10 \* 1 ^ 3 + 35 \* 1 ^ 2 - 50 \* 1 + 24 = 0

### check 1 holds(2, 0)

Clause 25, line 78:

?x = 2, ?y = 0

- root(real, 2, 0)
- 0 = 0
- ?x must be a number
- 2 ^ 4 - 10 \* 2 ^ 3 + 35 \* 2 ^ 2 - 50 \* 2 + 24 = 0

### check 1 holds(3, 0)

Clause 25, line 78:

?x = 3, ?y = 0

- root(real, 3, 0)
- 0 = 0
- ?x must be a number
- 3 ^ 4 - 10 \* 3 ^ 3 + 35 \* 3 ^ 2 - 50 \* 3 + 24 = 0

### check 1 holds(4, 0)

Clause 25, line 78:

?x = 4, ?y = 0

- root(real, 4, 0)
- 0 = 0
- ?x must be a number
- 4 ^ 4 - 10 \* 4 ^ 3 + 35 \* 4 ^ 2 - 50 \* 4 + 24 = 0

### check 2 holds(0, 1)

Clause 29, line 85:

?x = 0, ?y = 1

- root(complex, 0, 1)
- ?x must be a number
- ?y must be a number
- mod(26 \* 26, 0 \* 0 + 1 \* 1) = 0
- 0 \>= 0
- 1 \>= 1

### check 2 holds(1, 1)

Clause 29, line 85:

?x = 1, ?y = 1

- root(complex, 1, 1)
- ?x must be a number
- ?y must be a number
- mod(26 \* 26, 1 \* 1 + 1 \* 1) = 0
- 1 \>= 0
- 1 \>= 1

### check 2 holds(3, 2)

Clause 29, line 85:

?x = 3, ?y = 2

- root(complex, 3, 2)
- ?x must be a number
- ?y must be a number
- mod(26 \* 26, 3 \* 3 + 2 \* 2) = 0
- 3 \>= 0
- 2 \>= 1

### check 2 holds(5, 1)

Clause 29, line 85:

?x = 5, ?y = 1

- root(complex, 5, 1)
- ?x must be a number
- ?y must be a number
- mod(26 \* 26, 5 \* 5 + 1 \* 1) = 0
- 5 \>= 0
- 1 \>= 1

## Derived facts

### question 1(?C, ?D, ?E)

- question 1(real, 1, 0)
- question 1(real, 2, 0)
- question 1(real, 3, 0)
- question 1(real, 4, 0)
- question 1(complex, 0, 1)
- question 1(complex, 1, 1)
- question 1(complex, 3, 2)
- question 1(complex, 5, 1)

### root(?C, ?D, ?E)

- root(real, 1, 0)
- root(real, 2, 0)
- root(real, 3, 0)
- root(real, 4, 0)
- root(complex, 0, 1)
- root(complex, 1, 1)
- root(complex, 3, 2)
- root(complex, 5, 1)

### value(?C, ?D, ?E, ?F, ?G, ?H, ?I)

- value(0, real, -4, -4, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, -4, 0, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, -4, 4, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, -3, -3, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, -3, 0, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, -3, 3, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, -2, -2, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, -2, 0, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, -2, 2, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, -1, -1, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, -1, 0, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, -1, 1, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, 0, -4, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, 0, -3, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, 0, -2, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, 0, -1, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, 0, 1, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, 0, 2, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, 0, 3, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, 0, 4, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, 1, -1, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, 1, 0, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, 1, 1, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, 2, -2, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, 2, 0, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, 2, 2, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, 3, -3, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, 3, 0, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, 3, 3, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, 4, -4, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, 4, 0, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, 4, 4, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, complex, -5, -1, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, -5, 1, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, -3, -2, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, -3, 2, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, -2, -3, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, -2, 0, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, -2, 3, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, -1, -5, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, -1, -1, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, -1, 0, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, -1, 1, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, -1, 5, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, 0, -2, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, 0, -1, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, 0, 1, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, 0, 2, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, 1, -5, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, 1, -1, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, 1, 0, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, 1, 1, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, 1, 5, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, 2, -3, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, 2, 0, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, 2, 3, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, 3, -2, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, 3, 2, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, 5, -1, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, 5, 1, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(1, real, -4, -4, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -14, -4)
- value(1, real, -4, 0, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -14, 0)
- value(1, real, -4, 4, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -14, 4)
- value(1, real, -3, -3, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -13, -3)
- value(1, real, -3, 0, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -13, 0)
- value(1, real, -3, 3, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -13, 3)
- value(1, real, -2, -2, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -12, -2)
- value(1, real, -2, 0, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -12, 0)
- value(1, real, -2, 2, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -12, 2)
- value(1, real, -1, -1, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -11, -1)
- value(1, real, -1, 0, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -11, 0)
- value(1, real, -1, 1, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -11, 1)
- value(1, real, 0, -4, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -10, -4)
- value(1, real, 0, -3, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -10, -3)
- value(1, real, 0, -2, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -10, -2)
- value(1, real, 0, -1, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -10, -1)
- value(1, real, 0, 1, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -10, 1)
- value(1, real, 0, 2, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -10, 2)
- value(1, real, 0, 3, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -10, 3)
- value(1, real, 0, 4, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -10, 4)
- value(1, real, 1, -1, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -9, -1)
- value(1, real, 1, 0, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -9, 0)
- value(1, real, 1, 1, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -9, 1)
- value(1, real, 2, -2, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -8, -2)
- value(1, real, 2, 0, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -8, 0)
- value(1, real, 2, 2, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -8, 2)
- value(1, real, 3, -3, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -7, -3)
- value(1, real, 3, 0, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -7, 0)
- value(1, real, 3, 3, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -7, 3)
- value(1, real, 4, -4, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -6, -4)
- value(1, real, 4, 0, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -6, 0)
- value(1, real, 4, 4, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -6, 4)
- value(1, complex, -5, -1, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -14, -6)
- value(1, complex, -5, 1, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -14, -4)
- value(1, complex, -3, -2, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -12, -7)
- value(1, complex, -3, 2, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -12, -3)
- value(1, complex, -2, -3, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -11, -8)
- value(1, complex, -2, 0, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -11, -5)
- value(1, complex, -2, 3, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -11, -2)
- value(1, complex, -1, -5, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -10, -10)
- value(1, complex, -1, -1, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -10, -6)
- value(1, complex, -1, 0, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -10, -5)
- value(1, complex, -1, 1, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -10, -4)
- value(1, complex, -1, 5, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -10, 0)
- value(1, complex, 0, -2, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -9, -7)
- value(1, complex, 0, -1, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -9, -6)
- value(1, complex, 0, 1, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -9, -4)
- value(1, complex, 0, 2, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -9, -3)
- value(1, complex, 1, -5, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -8, -10)
- value(1, complex, 1, -1, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -8, -6)
- value(1, complex, 1, 0, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -8, -5)
- value(1, complex, 1, 1, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -8, -4)
- value(1, complex, 1, 5, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -8, 0)
- value(1, complex, 2, -3, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -7, -8)
- value(1, complex, 2, 0, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -7, -5)
- value(1, complex, 2, 3, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -7, -2)
- value(1, complex, 3, -2, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -6, -7)
- value(1, complex, 3, 2, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -6, -3)
- value(1, complex, 5, -1, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -4, -6)
- value(1, complex, 5, 1, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -4, -4)
- value(2, real, -4, -4, \[\[-50, 0\], \[24, 0\]\], 75, 72)
- value(2, real, -4, 0, \[\[-50, 0\], \[24, 0\]\], 91, 0)
- value(2, real, -4, 4, \[\[-50, 0\], \[24, 0\]\], 75, -72)
- value(2, real, -3, -3, \[\[-50, 0\], \[24, 0\]\], 65, 48)
- value(2, real, -3, 0, \[\[-50, 0\], \[24, 0\]\], 74, 0)
- value(2, real, -3, 3, \[\[-50, 0\], \[24, 0\]\], 65, -48)
- value(2, real, -2, -2, \[\[-50, 0\], \[24, 0\]\], 55, 28)
- value(2, real, -2, 0, \[\[-50, 0\], \[24, 0\]\], 59, 0)
- value(2, real, -2, 2, \[\[-50, 0\], \[24, 0\]\], 55, -28)
- value(2, real, -1, -1, \[\[-50, 0\], \[24, 0\]\], 45, 12)
- value(2, real, -1, 0, \[\[-50, 0\], \[24, 0\]\], 46, 0)
- value(2, real, -1, 1, \[\[-50, 0\], \[24, 0\]\], 45, -12)
- value(2, real, 0, -4, \[\[-50, 0\], \[24, 0\]\], 19, 40)
- value(2, real, 0, -3, \[\[-50, 0\], \[24, 0\]\], 26, 30)
- value(2, real, 0, -2, \[\[-50, 0\], \[24, 0\]\], 31, 20)
- value(2, real, 0, -1, \[\[-50, 0\], \[24, 0\]\], 34, 10)
- value(2, real, 0, 1, \[\[-50, 0\], \[24, 0\]\], 34, -10)
- value(2, real, 0, 2, \[\[-50, 0\], \[24, 0\]\], 31, -20)
- value(2, real, 0, 3, \[\[-50, 0\], \[24, 0\]\], 26, -30)
- value(2, real, 0, 4, \[\[-50, 0\], \[24, 0\]\], 19, -40)
- value(2, real, 1, -1, \[\[-50, 0\], \[24, 0\]\], 25, 8)
- value(2, real, 1, 0, \[\[-50, 0\], \[24, 0\]\], 26, 0)
- value(2, real, 1, 1, \[\[-50, 0\], \[24, 0\]\], 25, -8)
- value(2, real, 2, -2, \[\[-50, 0\], \[24, 0\]\], 15, 12)
- value(2, real, 2, 0, \[\[-50, 0\], \[24, 0\]\], 19, 0)
- value(2, real, 2, 2, \[\[-50, 0\], \[24, 0\]\], 15, -12)
- value(2, real, 3, -3, \[\[-50, 0\], \[24, 0\]\], 5, 12)
- value(2, real, 3, 0, \[\[-50, 0\], \[24, 0\]\], 14, 0)
- value(2, real, 3, 3, \[\[-50, 0\], \[24, 0\]\], 5, -12)
- value(2, real, 4, -4, \[\[-50, 0\], \[24, 0\]\], -5, 8)
- value(2, real, 4, 0, \[\[-50, 0\], \[24, 0\]\], 11, 0)
- value(2, real, 4, 4, \[\[-50, 0\], \[24, 0\]\], -5, -8)
- value(2, complex, -5, -1, \[\[24, -44\], \[-26, 0\]\], 78, 77)
- value(2, complex, -5, 1, \[\[24, -44\], \[-26, 0\]\], 88, 39)
- value(2, complex, -3, -2, \[\[24, -44\], \[-26, 0\]\], 36, 78)
- value(2, complex, -3, 2, \[\[24, -44\], \[-26, 0\]\], 56, 18)
- value(2, complex, -2, -3, \[\[24, -44\], \[-26, 0\]\], 12, 82)
- value(2, complex, -2, 0, \[\[24, -44\], \[-26, 0\]\], 36, 43)
- value(2, complex, -2, 3, \[\[24, -44\], \[-26, 0\]\], 42, 4)
- value(2, complex, -1, -5, \[\[24, -44\], \[-26, 0\]\], -26, 93)
- value(2, complex, -1, -1, \[\[24, -44\], \[-26, 0\]\], 18, 49)
- value(2, complex, -1, 0, \[\[24, -44\], \[-26, 0\]\], 24, 38)
- value(2, complex, -1, 1, \[\[24, -44\], \[-26, 0\]\], 28, 27)
- value(2, complex, -1, 5, \[\[24, -44\], \[-26, 0\]\], 24, -17)
- value(2, complex, 0, -2, \[\[24, -44\], \[-26, 0\]\], 0, 51)
- value(2, complex, 0, -1, \[\[24, -44\], \[-26, 0\]\], 8, 42)
- value(2, complex, 0, 1, \[\[24, -44\], \[-26, 0\]\], 18, 24)
- value(2, complex, 0, 2, \[\[24, -44\], \[-26, 0\]\], 20, 15)
- value(2, complex, 1, -5, \[\[24, -44\], \[-26, 0\]\], -44, 63)
- value(2, complex, 1, -1, \[\[24, -44\], \[-26, 0\]\], 0, 35)
- value(2, complex, 1, 0, \[\[24, -44\], \[-26, 0\]\], 6, 28)
- value(2, complex, 1, 1, \[\[24, -44\], \[-26, 0\]\], 10, 21)
- value(2, complex, 1, 5, \[\[24, -44\], \[-26, 0\]\], 6, -7)
- value(2, complex, 2, -3, \[\[24, -44\], \[-26, 0\]\], -24, 38)
- value(2, complex, 2, 0, \[\[24, -44\], \[-26, 0\]\], 0, 23)
- value(2, complex, 2, 3, \[\[24, -44\], \[-26, 0\]\], 6, 8)
- value(2, complex, 3, -2, \[\[24, -44\], \[-26, 0\]\], -18, 24)
- value(2, complex, 3, 2, \[\[24, -44\], \[-26, 0\]\], 2, 12)
- value(2, complex, 5, -1, \[\[24, -44\], \[-26, 0\]\], -12, 7)
- value(2, complex, 5, 1, \[\[24, -44\], \[-26, 0\]\], -2, 9)
- value(3, real, -4, -4, \[\[24, 0\]\], -62, -588)
- value(3, real, -4, 0, \[\[24, 0\]\], -414, 0)
- value(3, real, -4, 4, \[\[24, 0\]\], -62, 588)
- value(3, real, -3, -3, \[\[24, 0\]\], -101, -339)
- value(3, real, -3, 0, \[\[24, 0\]\], -272, 0)
- value(3, real, -3, 3, \[\[24, 0\]\], -101, 339)
- value(3, real, -2, -2, \[\[24, 0\]\], -104, -166)
- value(3, real, -2, 0, \[\[24, 0\]\], -168, 0)
- value(3, real, -2, 2, \[\[24, 0\]\], -104, 166)
- value(3, real, -1, -1, \[\[24, 0\]\], -83, -57)
- value(3, real, -1, 0, \[\[24, 0\]\], -96, 0)
- value(3, real, -1, 1, \[\[24, 0\]\], -83, 57)
- value(3, real, 0, -4, \[\[24, 0\]\], 110, -76)
- value(3, real, 0, -3, \[\[24, 0\]\], 40, -78)
- value(3, real, 0, -2, \[\[24, 0\]\], -10, -62)
- value(3, real, 0, -1, \[\[24, 0\]\], -40, -34)
- value(3, real, 0, 1, \[\[24, 0\]\], -40, 34)
- value(3, real, 0, 2, \[\[24, 0\]\], -10, 62)
- value(3, real, 0, 3, \[\[24, 0\]\], 40, 78)
- value(3, real, 0, 4, \[\[24, 0\]\], 110, 76)
- value(3, real, 1, -1, \[\[24, 0\]\], -17, -17)
- value(3, real, 1, 0, \[\[24, 0\]\], -24, 0)
- value(3, real, 1, 1, \[\[24, 0\]\], -17, 17)
- value(3, real, 2, -2, \[\[24, 0\]\], 4, -6)
- value(3, real, 2, 0, \[\[24, 0\]\], -12, 0)
- value(3, real, 2, 2, \[\[24, 0\]\], 4, 6)
- value(3, real, 3, -3, \[\[24, 0\]\], 1, 21)
- value(3, real, 3, 0, \[\[24, 0\]\], -8, 0)
- value(3, real, 3, 3, \[\[24, 0\]\], 1, -21)
- value(3, real, 4, -4, \[\[24, 0\]\], -38, 52)
- value(3, real, 4, 0, \[\[24, 0\]\], -6, 0)
- value(3, real, 4, 4, \[\[24, 0\]\], -38, -52)
- value(3, complex, -5, -1, \[\[-26, 0\]\], -289, -507)
- value(3, complex, -5, 1, \[\[-26, 0\]\], -455, -151)
- value(3, complex, -3, -2, \[\[-26, 0\]\], 72, -350)
- value(3, complex, -3, 2, \[\[-26, 0\]\], -180, 14)
- value(3, complex, -2, -3, \[\[-26, 0\]\], 246, -244)
- value(3, complex, -2, 0, \[\[-26, 0\]\], -48, -130)
- value(3, complex, -2, 3, \[\[-26, 0\]\], -72, 74)
- value(3, complex, -1, -5, \[\[-26, 0\]\], 515, -7)
- value(3, complex, -1, -1, \[\[-26, 0\]\], 55, -111)
- value(3, complex, -1, 0, \[\[-26, 0\]\], 0, -82)
- value(3, complex, -1, 1, \[\[-26, 0\]\], -31, -43)
- value(3, complex, -1, 5, \[\[-26, 0\]\], 85, 93)
- value(3, complex, 0, -2, \[\[-26, 0\]\], 126, -44)
- value(3, complex, 0, -1, \[\[-26, 0\]\], 66, -52)
- value(3, complex, 0, 1, \[\[-26, 0\]\], 0, -26)
- value(3, complex, 0, 2, \[\[-26, 0\]\], -6, -4)
- value(3, complex, 1, -5, \[\[-26, 0\]\], 295, 239)
- value(3, complex, 1, -1, \[\[-26, 0\]\], 59, -9)
- value(3, complex, 1, 0, \[\[-26, 0\]\], 30, -16)
- value(3, complex, 1, 1, \[\[-26, 0\]\], 13, -13)
- value(3, complex, 1, 5, \[\[-26, 0\]\], 65, -21)
- value(3, complex, 2, -3, \[\[-26, 0\]\], 90, 104)
- value(3, complex, 2, 0, \[\[-26, 0\]\], 24, 2)
- value(3, complex, 2, 3, \[\[-26, 0\]\], 12, -10)
- value(3, complex, 3, -2, \[\[-26, 0\]\], 18, 64)
- value(3, complex, 3, 2, \[\[-26, 0\]\], 6, -4)
- value(3, complex, 5, -1, \[\[-26, 0\]\], -29, 3)
- value(3, complex, 5, 1, \[\[-26, 0\]\], 5, -1)
- value(4, real, -4, -4, "\[\]", -2080, 2600)
- value(4, real, -4, 0, "\[\]", 1680, 0)
- value(4, real, -4, 4, "\[\]", -2080, -2600)
- value(4, real, -3, -3, "\[\]", -690, 1320)
- value(4, real, -3, 0, "\[\]", 840, 0)
- value(4, real, -3, 3, "\[\]", -690, -1320)
- value(4, real, -2, -2, "\[\]", -100, 540)
- value(4, real, -2, 0, "\[\]", 360, 0)
- value(4, real, -2, 2, "\[\]", -100, -540)
- value(4, real, -1, -1, "\[\]", 50, 140)
- value(4, real, -1, 0, "\[\]", 120, 0)
- value(4, real, -1, 1, "\[\]", 50, -140)
- value(4, real, 0, -4, "\[\]", -280, -440)
- value(4, real, 0, -3, "\[\]", -210, -120)
- value(4, real, 0, -2, "\[\]", -100, 20)
- value(4, real, 0, -1, "\[\]", -10, 40)
- value(4, real, 0, 1, "\[\]", -10, -40)
- value(4, real, 0, 2, "\[\]", -100, -20)
- value(4, real, 0, 3, "\[\]", -210, 120)
- value(4, real, 0, 4, "\[\]", -280, 440)
- value(4, real, 1, -1, "\[\]", -10, 0)
- value(4, real, 1, 0, "\[\]", 0, 0)
- value(4, real, 1, 1, "\[\]", -10, 0)
- value(4, real, 2, -2, "\[\]", 20, -20)
- value(4, real, 2, 0, "\[\]", 0, 0)
- value(4, real, 2, 2, "\[\]", 20, 20)
- value(4, real, 3, -3, "\[\]", 90, 60)
- value(4, real, 3, 0, "\[\]", 0, 0)
- value(4, real, 3, 3, "\[\]", 90, -60)
- value(4, real, 4, -4, "\[\]", 80, 360)
- value(4, real, 4, 0, "\[\]", 0, 0)
- value(4, real, 4, 4, "\[\]", 80, -360)
- value(4, complex, -5, -1, "\[\]", 912, 2824)
- value(4, complex, -5, 1, "\[\]", 2400, 300)
- value(4, complex, -3, -2, "\[\]", -942, 906)
- value(4, complex, -3, 2, "\[\]", 486, -402)
- value(4, complex, -2, -3, "\[\]", -1250, -250)
- value(4, complex, -2, 0, "\[\]", 70, 260)
- value(4, complex, -2, 3, "\[\]", -104, -364)
- value(4, complex, -1, -5, "\[\]", -576, -2568)
- value(4, complex, -1, -1, "\[\]", -192, 56)
- value(4, complex, -1, 0, "\[\]", -26, 82)
- value(4, complex, -1, 1, "\[\]", 48, 12)
- value(4, complex, -1, 5, "\[\]", -576, 332)
- value(4, complex, 0, -2, "\[\]", -114, -252)
- value(4, complex, 0, -1, "\[\]", -78, -66)
- value(4, complex, 0, 1, "\[\]", 0, 0)
- value(4, complex, 0, 2, "\[\]", -18, -12)
- value(4, complex, 1, -5, "\[\]", 1464, -1236)
- value(4, complex, 1, -1, "\[\]", 24, -68)
- value(4, complex, 1, 0, "\[\]", 4, -16)
- value(4, complex, 1, 1, "\[\]", 0, 0)
- value(4, complex, 1, 5, "\[\]", 144, 304)
- value(4, complex, 2, -3, "\[\]", 466, -62)
- value(4, complex, 2, 0, "\[\]", 22, 4)
- value(4, complex, 2, 3, "\[\]", 28, 16)
- value(4, complex, 3, -2, "\[\]", 156, 156)
- value(4, complex, 3, 2, "\[\]", 0, 0)
- value(4, complex, 5, -1, "\[\]", -168, 44)
- value(4, complex, 5, 1, "\[\]", 0, 0)

### candidate(?C, ?D, ?E)

- candidate(real, -4, -4)
- candidate(real, -4, 0)
- candidate(real, -4, 4)
- candidate(real, -3, -3)
- candidate(real, -3, 0)
- candidate(real, -3, 3)
- candidate(real, -2, -2)
- candidate(real, -2, 0)
- candidate(real, -2, 2)
- candidate(real, -1, -1)
- candidate(real, -1, 0)
- candidate(real, -1, 1)
- candidate(real, 0, -4)
- candidate(real, 0, -3)
- candidate(real, 0, -2)
- candidate(real, 0, -1)
- candidate(real, 0, 1)
- candidate(real, 0, 2)
- candidate(real, 0, 3)
- candidate(real, 0, 4)
- candidate(real, 1, -1)
- candidate(real, 1, 0)
- candidate(real, 1, 1)
- candidate(real, 2, -2)
- candidate(real, 2, 0)
- candidate(real, 2, 2)
- candidate(real, 3, -3)
- candidate(real, 3, 0)
- candidate(real, 3, 3)
- candidate(real, 4, -4)
- candidate(real, 4, 0)
- candidate(real, 4, 4)
- candidate(complex, -5, -1)
- candidate(complex, -5, 1)
- candidate(complex, -3, -2)
- candidate(complex, -3, 2)
- candidate(complex, -2, -3)
- candidate(complex, -2, 0)
- candidate(complex, -2, 3)
- candidate(complex, -1, -5)
- candidate(complex, -1, -1)
- candidate(complex, -1, 0)
- candidate(complex, -1, 1)
- candidate(complex, -1, 5)
- candidate(complex, 0, -2)
- candidate(complex, 0, -1)
- candidate(complex, 0, 1)
- candidate(complex, 0, 2)
- candidate(complex, 1, -5)
- candidate(complex, 1, -1)
- candidate(complex, 1, 0)
- candidate(complex, 1, 1)
- candidate(complex, 1, 5)
- candidate(complex, 2, -3)
- candidate(complex, 2, 0)
- candidate(complex, 2, 3)
- candidate(complex, 3, -2)
- candidate(complex, 3, 2)
- candidate(complex, 5, -1)
- candidate(complex, 5, 1)

### question 2(?C)

- question 2(real)
- question 2(complex)

### complete(?C)

- complete(real)
- complete(complex)

### check 1 holds(?C, ?D)

- check 1 holds(1, 0)
- check 1 holds(2, 0)
- check 1 holds(3, 0)
- check 1 holds(4, 0)

### check 1 fails(?C, ?D)

No answers.

### check 2 holds(?C, ?D)

- check 2 holds(0, 1)
- check 2 holds(1, 1)
- check 2 holds(3, 2)
- check 2 holds(5, 1)

### check 2 fails(?C, ?D)

No answers.

## Calls

### question 1(?A, ?B, ?C)

- question 1(real, 1, 0)
- question 1(real, 2, 0)
- question 1(real, 3, 0)
- question 1(real, 4, 0)
- question 1(complex, 0, 1)
- question 1(complex, 1, 1)
- question 1(complex, 3, 2)
- question 1(complex, 5, 1)

### root(?D, ?E, ?F)

- root(real, 1, 0)
- root(real, 2, 0)
- root(real, 3, 0)
- root(real, 4, 0)
- root(complex, 0, 1)
- root(complex, 1, 1)
- root(complex, 3, 2)
- root(complex, 5, 1)

### value(4, ?G, ?H, ?I, "\[\]", 0, 0)

- value(4, real, 1, 0, "\[\]", 0, 0)
- value(4, real, 2, 0, "\[\]", 0, 0)
- value(4, real, 3, 0, "\[\]", 0, 0)
- value(4, real, 4, 0, "\[\]", 0, 0)
- value(4, complex, 0, 1, "\[\]", 0, 0)
- value(4, complex, 1, 1, "\[\]", 0, 0)
- value(4, complex, 3, 2, "\[\]", 0, 0)
- value(4, complex, 5, 1, "\[\]", 0, 0)

### candidate(?J, ?K, ?L)

- candidate(real, -4, -4)
- candidate(real, -4, 0)
- candidate(real, -4, 4)
- candidate(real, -3, -3)
- candidate(real, -3, 0)
- candidate(real, -3, 3)
- candidate(real, -2, -2)
- candidate(real, -2, 0)
- candidate(real, -2, 2)
- candidate(real, -1, -1)
- candidate(real, -1, 0)
- candidate(real, -1, 1)
- candidate(real, 0, -4)
- candidate(real, 0, -3)
- candidate(real, 0, -2)
- candidate(real, 0, -1)
- candidate(real, 0, 1)
- candidate(real, 0, 2)
- candidate(real, 0, 3)
- candidate(real, 0, 4)
- candidate(real, 1, -1)
- candidate(real, 1, 0)
- candidate(real, 1, 1)
- candidate(real, 2, -2)
- candidate(real, 2, 0)
- candidate(real, 2, 2)
- candidate(real, 3, -3)
- candidate(real, 3, 0)
- candidate(real, 3, 3)
- candidate(real, 4, -4)
- candidate(real, 4, 0)
- candidate(real, 4, 4)
- candidate(complex, -5, -1)
- candidate(complex, -5, 1)
- candidate(complex, -3, -2)
- candidate(complex, -3, 2)
- candidate(complex, -2, -3)
- candidate(complex, -2, 0)
- candidate(complex, -2, 3)
- candidate(complex, -1, -5)
- candidate(complex, -1, -1)
- candidate(complex, -1, 0)
- candidate(complex, -1, 1)
- candidate(complex, -1, 5)
- candidate(complex, 0, -2)
- candidate(complex, 0, -1)
- candidate(complex, 0, 1)
- candidate(complex, 0, 2)
- candidate(complex, 1, -5)
- candidate(complex, 1, -1)
- candidate(complex, 1, 0)
- candidate(complex, 1, 1)
- candidate(complex, 1, 5)
- candidate(complex, 2, -3)
- candidate(complex, 2, 0)
- candidate(complex, 2, 3)
- candidate(complex, 3, -2)
- candidate(complex, 3, 2)
- candidate(complex, 5, -1)
- candidate(complex, 5, 1)

### value(?M, ?N, ?O, ?P, `[[Q, R], ...S]`, ?T, ?U)

- value(0, real, -4, -4, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, -4, 0, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, -4, 4, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, -3, -3, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, -3, 0, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, -3, 3, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, -2, -2, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, -2, 0, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, -2, 2, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, -1, -1, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, -1, 0, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, -1, 1, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, 0, -4, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, 0, -3, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, 0, -2, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, 0, -1, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, 0, 1, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, 0, 2, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, 0, 3, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, 0, 4, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, 1, -1, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, 1, 0, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, 1, 1, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, 2, -2, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, 2, 0, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, 2, 2, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, 3, -3, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, 3, 0, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, 3, 3, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, 4, -4, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, 4, 0, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, real, 4, 4, \[\[-10, 0\], \[35, 0\], \[-50, 0\], \[24, 0\]\], 1, 0)
- value(0, complex, -5, -1, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, -5, 1, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, -3, -2, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, -3, 2, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, -2, -3, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, -2, 0, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, -2, 3, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, -1, -5, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, -1, -1, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, -1, 0, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, -1, 1, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, -1, 5, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, 0, -2, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, 0, -1, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, 0, 1, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, 0, 2, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, 1, -5, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, 1, -1, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, 1, 0, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, 1, 1, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, 1, 5, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, 2, -3, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, 2, 0, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, 2, 3, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, 3, -2, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, 3, 2, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, 5, -1, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(0, complex, 5, 1, \[\[-9, -5\], \[14, 33\], \[24, -44\], \[-26, 0\]\], 1, 0)
- value(1, real, -4, -4, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -14, -4)
- value(1, real, -4, 0, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -14, 0)
- value(1, real, -4, 4, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -14, 4)
- value(1, real, -3, -3, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -13, -3)
- value(1, real, -3, 0, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -13, 0)
- value(1, real, -3, 3, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -13, 3)
- value(1, real, -2, -2, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -12, -2)
- value(1, real, -2, 0, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -12, 0)
- value(1, real, -2, 2, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -12, 2)
- value(1, real, -1, -1, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -11, -1)
- value(1, real, -1, 0, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -11, 0)
- value(1, real, -1, 1, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -11, 1)
- value(1, real, 0, -4, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -10, -4)
- value(1, real, 0, -3, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -10, -3)
- value(1, real, 0, -2, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -10, -2)
- value(1, real, 0, -1, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -10, -1)
- value(1, real, 0, 1, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -10, 1)
- value(1, real, 0, 2, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -10, 2)
- value(1, real, 0, 3, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -10, 3)
- value(1, real, 0, 4, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -10, 4)
- value(1, real, 1, -1, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -9, -1)
- value(1, real, 1, 0, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -9, 0)
- value(1, real, 1, 1, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -9, 1)
- value(1, real, 2, -2, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -8, -2)
- value(1, real, 2, 0, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -8, 0)
- value(1, real, 2, 2, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -8, 2)
- value(1, real, 3, -3, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -7, -3)
- value(1, real, 3, 0, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -7, 0)
- value(1, real, 3, 3, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -7, 3)
- value(1, real, 4, -4, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -6, -4)
- value(1, real, 4, 0, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -6, 0)
- value(1, real, 4, 4, \[\[35, 0\], \[-50, 0\], \[24, 0\]\], -6, 4)
- value(1, complex, -5, -1, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -14, -6)
- value(1, complex, -5, 1, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -14, -4)
- value(1, complex, -3, -2, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -12, -7)
- value(1, complex, -3, 2, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -12, -3)
- value(1, complex, -2, -3, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -11, -8)
- value(1, complex, -2, 0, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -11, -5)
- value(1, complex, -2, 3, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -11, -2)
- value(1, complex, -1, -5, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -10, -10)
- value(1, complex, -1, -1, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -10, -6)
- value(1, complex, -1, 0, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -10, -5)
- value(1, complex, -1, 1, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -10, -4)
- value(1, complex, -1, 5, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -10, 0)
- value(1, complex, 0, -2, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -9, -7)
- value(1, complex, 0, -1, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -9, -6)
- value(1, complex, 0, 1, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -9, -4)
- value(1, complex, 0, 2, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -9, -3)
- value(1, complex, 1, -5, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -8, -10)
- value(1, complex, 1, -1, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -8, -6)
- value(1, complex, 1, 0, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -8, -5)
- value(1, complex, 1, 1, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -8, -4)
- value(1, complex, 1, 5, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -8, 0)
- value(1, complex, 2, -3, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -7, -8)
- value(1, complex, 2, 0, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -7, -5)
- value(1, complex, 2, 3, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -7, -2)
- value(1, complex, 3, -2, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -6, -7)
- value(1, complex, 3, 2, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -6, -3)
- value(1, complex, 5, -1, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -4, -6)
- value(1, complex, 5, 1, \[\[14, 33\], \[24, -44\], \[-26, 0\]\], -4, -4)
- value(2, real, -4, -4, \[\[-50, 0\], \[24, 0\]\], 75, 72)
- value(2, real, -4, 0, \[\[-50, 0\], \[24, 0\]\], 91, 0)
- value(2, real, -4, 4, \[\[-50, 0\], \[24, 0\]\], 75, -72)
- value(2, real, -3, -3, \[\[-50, 0\], \[24, 0\]\], 65, 48)
- value(2, real, -3, 0, \[\[-50, 0\], \[24, 0\]\], 74, 0)
- value(2, real, -3, 3, \[\[-50, 0\], \[24, 0\]\], 65, -48)
- value(2, real, -2, -2, \[\[-50, 0\], \[24, 0\]\], 55, 28)
- value(2, real, -2, 0, \[\[-50, 0\], \[24, 0\]\], 59, 0)
- value(2, real, -2, 2, \[\[-50, 0\], \[24, 0\]\], 55, -28)
- value(2, real, -1, -1, \[\[-50, 0\], \[24, 0\]\], 45, 12)
- value(2, real, -1, 0, \[\[-50, 0\], \[24, 0\]\], 46, 0)
- value(2, real, -1, 1, \[\[-50, 0\], \[24, 0\]\], 45, -12)
- value(2, real, 0, -4, \[\[-50, 0\], \[24, 0\]\], 19, 40)
- value(2, real, 0, -3, \[\[-50, 0\], \[24, 0\]\], 26, 30)
- value(2, real, 0, -2, \[\[-50, 0\], \[24, 0\]\], 31, 20)
- value(2, real, 0, -1, \[\[-50, 0\], \[24, 0\]\], 34, 10)
- value(2, real, 0, 1, \[\[-50, 0\], \[24, 0\]\], 34, -10)
- value(2, real, 0, 2, \[\[-50, 0\], \[24, 0\]\], 31, -20)
- value(2, real, 0, 3, \[\[-50, 0\], \[24, 0\]\], 26, -30)
- value(2, real, 0, 4, \[\[-50, 0\], \[24, 0\]\], 19, -40)
- value(2, real, 1, -1, \[\[-50, 0\], \[24, 0\]\], 25, 8)
- value(2, real, 1, 0, \[\[-50, 0\], \[24, 0\]\], 26, 0)
- value(2, real, 1, 1, \[\[-50, 0\], \[24, 0\]\], 25, -8)
- value(2, real, 2, -2, \[\[-50, 0\], \[24, 0\]\], 15, 12)
- value(2, real, 2, 0, \[\[-50, 0\], \[24, 0\]\], 19, 0)
- value(2, real, 2, 2, \[\[-50, 0\], \[24, 0\]\], 15, -12)
- value(2, real, 3, -3, \[\[-50, 0\], \[24, 0\]\], 5, 12)
- value(2, real, 3, 0, \[\[-50, 0\], \[24, 0\]\], 14, 0)
- value(2, real, 3, 3, \[\[-50, 0\], \[24, 0\]\], 5, -12)
- value(2, real, 4, -4, \[\[-50, 0\], \[24, 0\]\], -5, 8)
- value(2, real, 4, 0, \[\[-50, 0\], \[24, 0\]\], 11, 0)
- value(2, real, 4, 4, \[\[-50, 0\], \[24, 0\]\], -5, -8)
- value(2, complex, -5, -1, \[\[24, -44\], \[-26, 0\]\], 78, 77)
- value(2, complex, -5, 1, \[\[24, -44\], \[-26, 0\]\], 88, 39)
- value(2, complex, -3, -2, \[\[24, -44\], \[-26, 0\]\], 36, 78)
- value(2, complex, -3, 2, \[\[24, -44\], \[-26, 0\]\], 56, 18)
- value(2, complex, -2, -3, \[\[24, -44\], \[-26, 0\]\], 12, 82)
- value(2, complex, -2, 0, \[\[24, -44\], \[-26, 0\]\], 36, 43)
- value(2, complex, -2, 3, \[\[24, -44\], \[-26, 0\]\], 42, 4)
- value(2, complex, -1, -5, \[\[24, -44\], \[-26, 0\]\], -26, 93)
- value(2, complex, -1, -1, \[\[24, -44\], \[-26, 0\]\], 18, 49)
- value(2, complex, -1, 0, \[\[24, -44\], \[-26, 0\]\], 24, 38)
- value(2, complex, -1, 1, \[\[24, -44\], \[-26, 0\]\], 28, 27)
- value(2, complex, -1, 5, \[\[24, -44\], \[-26, 0\]\], 24, -17)
- value(2, complex, 0, -2, \[\[24, -44\], \[-26, 0\]\], 0, 51)
- value(2, complex, 0, -1, \[\[24, -44\], \[-26, 0\]\], 8, 42)
- value(2, complex, 0, 1, \[\[24, -44\], \[-26, 0\]\], 18, 24)
- value(2, complex, 0, 2, \[\[24, -44\], \[-26, 0\]\], 20, 15)
- value(2, complex, 1, -5, \[\[24, -44\], \[-26, 0\]\], -44, 63)
- value(2, complex, 1, -1, \[\[24, -44\], \[-26, 0\]\], 0, 35)
- value(2, complex, 1, 0, \[\[24, -44\], \[-26, 0\]\], 6, 28)
- value(2, complex, 1, 1, \[\[24, -44\], \[-26, 0\]\], 10, 21)
- value(2, complex, 1, 5, \[\[24, -44\], \[-26, 0\]\], 6, -7)
- value(2, complex, 2, -3, \[\[24, -44\], \[-26, 0\]\], -24, 38)
- value(2, complex, 2, 0, \[\[24, -44\], \[-26, 0\]\], 0, 23)
- value(2, complex, 2, 3, \[\[24, -44\], \[-26, 0\]\], 6, 8)
- value(2, complex, 3, -2, \[\[24, -44\], \[-26, 0\]\], -18, 24)
- value(2, complex, 3, 2, \[\[24, -44\], \[-26, 0\]\], 2, 12)
- value(2, complex, 5, -1, \[\[24, -44\], \[-26, 0\]\], -12, 7)
- value(2, complex, 5, 1, \[\[24, -44\], \[-26, 0\]\], -2, 9)
- value(3, real, -4, -4, \[\[24, 0\]\], -62, -588)
- value(3, real, -4, 0, \[\[24, 0\]\], -414, 0)
- value(3, real, -4, 4, \[\[24, 0\]\], -62, 588)
- value(3, real, -3, -3, \[\[24, 0\]\], -101, -339)
- value(3, real, -3, 0, \[\[24, 0\]\], -272, 0)
- value(3, real, -3, 3, \[\[24, 0\]\], -101, 339)
- value(3, real, -2, -2, \[\[24, 0\]\], -104, -166)
- value(3, real, -2, 0, \[\[24, 0\]\], -168, 0)
- value(3, real, -2, 2, \[\[24, 0\]\], -104, 166)
- value(3, real, -1, -1, \[\[24, 0\]\], -83, -57)
- value(3, real, -1, 0, \[\[24, 0\]\], -96, 0)
- value(3, real, -1, 1, \[\[24, 0\]\], -83, 57)
- value(3, real, 0, -4, \[\[24, 0\]\], 110, -76)
- value(3, real, 0, -3, \[\[24, 0\]\], 40, -78)
- value(3, real, 0, -2, \[\[24, 0\]\], -10, -62)
- value(3, real, 0, -1, \[\[24, 0\]\], -40, -34)
- value(3, real, 0, 1, \[\[24, 0\]\], -40, 34)
- value(3, real, 0, 2, \[\[24, 0\]\], -10, 62)
- value(3, real, 0, 3, \[\[24, 0\]\], 40, 78)
- value(3, real, 0, 4, \[\[24, 0\]\], 110, 76)
- value(3, real, 1, -1, \[\[24, 0\]\], -17, -17)
- value(3, real, 1, 0, \[\[24, 0\]\], -24, 0)
- value(3, real, 1, 1, \[\[24, 0\]\], -17, 17)
- value(3, real, 2, -2, \[\[24, 0\]\], 4, -6)
- value(3, real, 2, 0, \[\[24, 0\]\], -12, 0)
- value(3, real, 2, 2, \[\[24, 0\]\], 4, 6)
- value(3, real, 3, -3, \[\[24, 0\]\], 1, 21)
- value(3, real, 3, 0, \[\[24, 0\]\], -8, 0)
- value(3, real, 3, 3, \[\[24, 0\]\], 1, -21)
- value(3, real, 4, -4, \[\[24, 0\]\], -38, 52)
- value(3, real, 4, 0, \[\[24, 0\]\], -6, 0)
- value(3, real, 4, 4, \[\[24, 0\]\], -38, -52)
- value(3, complex, -5, -1, \[\[-26, 0\]\], -289, -507)
- value(3, complex, -5, 1, \[\[-26, 0\]\], -455, -151)
- value(3, complex, -3, -2, \[\[-26, 0\]\], 72, -350)
- value(3, complex, -3, 2, \[\[-26, 0\]\], -180, 14)
- value(3, complex, -2, -3, \[\[-26, 0\]\], 246, -244)
- value(3, complex, -2, 0, \[\[-26, 0\]\], -48, -130)
- value(3, complex, -2, 3, \[\[-26, 0\]\], -72, 74)
- value(3, complex, -1, -5, \[\[-26, 0\]\], 515, -7)
- value(3, complex, -1, -1, \[\[-26, 0\]\], 55, -111)
- value(3, complex, -1, 0, \[\[-26, 0\]\], 0, -82)
- value(3, complex, -1, 1, \[\[-26, 0\]\], -31, -43)
- value(3, complex, -1, 5, \[\[-26, 0\]\], 85, 93)
- value(3, complex, 0, -2, \[\[-26, 0\]\], 126, -44)
- value(3, complex, 0, -1, \[\[-26, 0\]\], 66, -52)
- value(3, complex, 0, 1, \[\[-26, 0\]\], 0, -26)
- value(3, complex, 0, 2, \[\[-26, 0\]\], -6, -4)
- value(3, complex, 1, -5, \[\[-26, 0\]\], 295, 239)
- value(3, complex, 1, -1, \[\[-26, 0\]\], 59, -9)
- value(3, complex, 1, 0, \[\[-26, 0\]\], 30, -16)
- value(3, complex, 1, 1, \[\[-26, 0\]\], 13, -13)
- value(3, complex, 1, 5, \[\[-26, 0\]\], 65, -21)
- value(3, complex, 2, -3, \[\[-26, 0\]\], 90, 104)
- value(3, complex, 2, 0, \[\[-26, 0\]\], 24, 2)
- value(3, complex, 2, 3, \[\[-26, 0\]\], 12, -10)
- value(3, complex, 3, -2, \[\[-26, 0\]\], 18, 64)
- value(3, complex, 3, 2, \[\[-26, 0\]\], 6, -4)
- value(3, complex, 5, -1, \[\[-26, 0\]\], -29, 3)
- value(3, complex, 5, 1, \[\[-26, 0\]\], 5, -1)

### question 2(?V)

- question 2(real)
- question 2(complex)

### complete(?W)

- complete(real)
- complete(complex)

### root(real, ?X, ?Y)

- root(real, 1, 0)
- root(real, 2, 0)
- root(real, 3, 0)
- root(real, 4, 0)

### md:count(\[\[1, 0\], \[2, 0\], \[3, 0\], \[4, 0\]\], ?Z)

- md:count(\[\[1, 0\], \[2, 0\], \[3, 0\], \[4, 0\]\], 4)

### root(complex, ?X, ?Y)

- root(complex, 0, 1)
- root(complex, 1, 1)
- root(complex, 3, 2)
- root(complex, 5, 1)

### md:count(\[\[0, 1\], \[1, 1\], \[3, 2\], \[5, 1\]\], ?Z)

- md:count(\[\[0, 1\], \[1, 1\], \[3, 2\], \[5, 1\]\], 4)

### check 1 holds(?A1, ?B1)

- check 1 holds(1, 0)
- check 1 holds(2, 0)
- check 1 holds(3, 0)
- check 1 holds(4, 0)

### check 1 fails(?C1, ?D1)

No answers.

### check 1 holds(1, 0)

Yes.

### check 1 holds(2, 0)

Yes.

### check 1 holds(3, 0)

Yes.

### check 1 holds(4, 0)

Yes.

### check 2 holds(?E1, ?F1)

- check 2 holds(0, 1)
- check 2 holds(1, 1)
- check 2 holds(3, 2)
- check 2 holds(5, 1)

### check 2 fails(?G1, ?H1)

No answers.

### check 2 holds(0, 1)

Yes.

### check 2 holds(1, 1)

Yes.

### check 2 holds(3, 2)

Yes.

### check 2 holds(5, 1)

Yes.

### root(real, 1, 0)

Yes.

### root(real, 2, 0)

Yes.

### root(real, 3, 0)

Yes.

### root(real, 4, 0)

Yes.

### root(complex, 3, 2)

Yes.

### root(complex, 5, 1)

Yes.

### root(complex, 0, 1)

Yes.

### root(complex, 1, 1)

Yes.

### complete(real)

Yes.

### complete(complex)

Yes.

### root(real, 5, 0)

No.
