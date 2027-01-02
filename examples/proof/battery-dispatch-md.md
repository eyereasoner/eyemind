# Proof in Logic Markdown

## Answers

### best(?plan, ?cost)

- best(\[1, -2, 2, -1\], 28)

## Check results

### best((?a, ?b, ?c, ?d), ?cost)

- [x] best(\[1, -2, 2, -1\], 28)

## Steps

### question 1(\[1, -2, 2, -1\], 28)

Clause 17, line 73:

?plan = \[1, -2, 2, -1\], ?cost = 28

- best(\[1, -2, 2, -1\], 28)

### best(\[1, -2, 2, -1\], 28)

Clause 16, line 66:

?plan = \[1, -2, 2, -1\], ?cost = 28

- allowed(\[1, -2, 2, -1\], 28)
- not beaten(28)

### allowed(\[1, -2, 2, -1\], 28)

Clause 14, line 54:

?plan = \[1, -2, 2, -1\], ?charge = 2, ?cost = 28, ?reserve = 1, ?full = 4, ?begin = 2

- schedule(4, \[1, -2, 2, -1\], 2, 28)
- battery(1, 4, 2)
- ?charge must be a number or a date
- ?begin must be a number or a date
- 2 \>= 2

### schedule(4, \[1, -2, 2, -1\], 2, 28)

Clause 13, line 36:

?n = 3, ?plan = \[1, -2, 2\], ?before = 3, ?cost = 14, ?hour = 4, ?load = 3, ?sun = 0, ?price = 7, ?power = -1, ?reserve = 1, ?full = 4, ?begin = 2, ?most = 3, ?next = 4, ?charge = 2, ?grid = 2, ?total = 28, `Joined0` = \[1, -2, 2, -1\]

- schedule(3, \[1, -2, 2\], 3, 14)
- hour(4, 3, 0, 7)
- power(-1)
- battery(1, 4, 2)
- grid(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- 4 = 4
- ?before must be a number
- ?power must be a number
- 2 = 3 + -1
- ?reserve must be a number or a date
- 2 \>= 1
- ?full must be a number or a date
- 2 \<= 4
- ?load must be a number
- ?sun must be a number
- 2 = 3 - 0 + -1
- 2 \>= 0
- ?most must be a number or a date
- 2 \<= 3
- ?cost must be a number
- ?price must be a number
- 28 = 14 + 2 \* 7
- \[1, -2, 2, -1\] = (...\[1, -2, 2\], -1)

### schedule(3, \[1, -2, 2\], 3, 14)

Clause 13, line 36:

?n = 2, ?plan = \[1, -2\], ?before = 1, ?cost = 14, ?hour = 3, ?load = 1, ?sun = 3, ?price = 2, ?power = 2, ?reserve = 1, ?full = 4, ?begin = 2, ?most = 3, ?next = 3, ?charge = 3, ?grid = 0, ?total = 14, `Joined0` = \[1, -2, 2\]

- schedule(2, \[1, -2\], 1, 14)
- hour(3, 1, 3, 2)
- power(2)
- battery(1, 4, 2)
- grid(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- 3 = 3
- ?before must be a number
- ?power must be a number
- 3 = 1 + 2
- ?reserve must be a number or a date
- 3 \>= 1
- ?full must be a number or a date
- 3 \<= 4
- ?load must be a number
- ?sun must be a number
- 0 = 1 - 3 + 2
- 0 \>= 0
- ?most must be a number or a date
- 0 \<= 3
- ?cost must be a number
- ?price must be a number
- 14 = 14 + 0 \* 2
- \[1, -2, 2\] = (...\[1, -2\], 2)

### schedule(2, \[1, -2\], 1, 14)

Clause 13, line 36:

?n = 1, ?plan = \[1\], ?before = 3, ?cost = 6, ?hour = 2, ?load = 4, ?sun = 1, ?price = 8, ?power = -2, ?reserve = 1, ?full = 4, ?begin = 2, ?most = 3, ?next = 2, ?charge = 1, ?grid = 1, ?total = 14, `Joined0` = \[1, -2\]

- schedule(1, \[1\], 3, 6)
- hour(2, 4, 1, 8)
- power(-2)
- battery(1, 4, 2)
- grid(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- 2 = 2
- ?before must be a number
- ?power must be a number
- 1 = 3 + -2
- ?reserve must be a number or a date
- 1 \>= 1
- ?full must be a number or a date
- 1 \<= 4
- ?load must be a number
- ?sun must be a number
- 1 = 4 - 1 + -2
- 1 \>= 0
- ?most must be a number or a date
- 1 \<= 3
- ?cost must be a number
- ?price must be a number
- 14 = 6 + 1 \* 8
- \[1, -2\] = (...\[1\], -2)

### schedule(1, \[1\], 3, 6)

Clause 13, line 36:

?n = 0, ?plan = "\[\]", ?before = 2, ?cost = 0, ?hour = 1, ?load = 2, ?sun = 0, ?price = 2, ?power = 1, ?reserve = 1, ?full = 4, ?begin = 2, ?most = 3, ?next = 1, ?charge = 3, ?grid = 3, ?total = 6, `Joined0` = \[1\]

- schedule(0, "\[\]", 2, 0)
- hour(1, 2, 0, 2)
- power(1)
- battery(1, 4, 2)
- grid(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- 1 = 1
- ?before must be a number
- ?power must be a number
- 3 = 2 + 1
- ?reserve must be a number or a date
- 3 \>= 1
- ?full must be a number or a date
- 3 \<= 4
- ?load must be a number
- ?sun must be a number
- 3 = 2 - 0 + 1
- 3 \>= 0
- ?most must be a number or a date
- 3 \<= 3
- ?cost must be a number
- ?price must be a number
- 6 = 0 + 3 \* 2
- \[1\] = (..."\[\]", 1)

### schedule(0, "\[\]", 2, 0)

Clause 12, line 32:

?reserve = 1, ?full = 4, ?charge = 2

- battery(1, 4, 2)

### allowed(\[-1, 0, 2, -1\], 40)

Clause 14, line 54:

?plan = \[-1, 0, 2, -1\], ?charge = 2, ?cost = 40, ?reserve = 1, ?full = 4, ?begin = 2

- schedule(4, \[-1, 0, 2, -1\], 2, 40)
- battery(1, 4, 2)
- ?charge must be a number or a date
- ?begin must be a number or a date
- 2 \>= 2

### schedule(4, \[-1, 0, 2, -1\], 2, 40)

Clause 13, line 36:

?n = 3, ?plan = \[-1, 0, 2\], ?before = 3, ?cost = 26, ?hour = 4, ?load = 3, ?sun = 0, ?price = 7, ?power = -1, ?reserve = 1, ?full = 4, ?begin = 2, ?most = 3, ?next = 4, ?charge = 2, ?grid = 2, ?total = 40, `Joined0` = \[-1, 0, 2, -1\]

- schedule(3, \[-1, 0, 2\], 3, 26)
- hour(4, 3, 0, 7)
- power(-1)
- battery(1, 4, 2)
- grid(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- 4 = 4
- ?before must be a number
- ?power must be a number
- 2 = 3 + -1
- ?reserve must be a number or a date
- 2 \>= 1
- ?full must be a number or a date
- 2 \<= 4
- ?load must be a number
- ?sun must be a number
- 2 = 3 - 0 + -1
- 2 \>= 0
- ?most must be a number or a date
- 2 \<= 3
- ?cost must be a number
- ?price must be a number
- 40 = 26 + 2 \* 7
- \[-1, 0, 2, -1\] = (...\[-1, 0, 2\], -1)

### schedule(3, \[-1, 0, 2\], 3, 26)

Clause 13, line 36:

?n = 2, ?plan = \[-1, 0\], ?before = 1, ?cost = 26, ?hour = 3, ?load = 1, ?sun = 3, ?price = 2, ?power = 2, ?reserve = 1, ?full = 4, ?begin = 2, ?most = 3, ?next = 3, ?charge = 3, ?grid = 0, ?total = 26, `Joined0` = \[-1, 0, 2\]

- schedule(2, \[-1, 0\], 1, 26)
- hour(3, 1, 3, 2)
- power(2)
- battery(1, 4, 2)
- grid(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- 3 = 3
- ?before must be a number
- ?power must be a number
- 3 = 1 + 2
- ?reserve must be a number or a date
- 3 \>= 1
- ?full must be a number or a date
- 3 \<= 4
- ?load must be a number
- ?sun must be a number
- 0 = 1 - 3 + 2
- 0 \>= 0
- ?most must be a number or a date
- 0 \<= 3
- ?cost must be a number
- ?price must be a number
- 26 = 26 + 0 \* 2
- \[-1, 0, 2\] = (...\[-1, 0\], 2)

### schedule(2, \[-1, 0\], 1, 26)

Clause 13, line 36:

?n = 1, ?plan = \[-1\], ?before = 1, ?cost = 2, ?hour = 2, ?load = 4, ?sun = 1, ?price = 8, ?power = 0, ?reserve = 1, ?full = 4, ?begin = 2, ?most = 3, ?next = 2, ?charge = 1, ?grid = 3, ?total = 26, `Joined0` = \[-1, 0\]

- schedule(1, \[-1\], 1, 2)
- hour(2, 4, 1, 8)
- power(0)
- battery(1, 4, 2)
- grid(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- 2 = 2
- ?before must be a number
- ?power must be a number
- 1 = 1 + 0
- ?reserve must be a number or a date
- 1 \>= 1
- ?full must be a number or a date
- 1 \<= 4
- ?load must be a number
- ?sun must be a number
- 3 = 4 - 1 + 0
- 3 \>= 0
- ?most must be a number or a date
- 3 \<= 3
- ?cost must be a number
- ?price must be a number
- 26 = 2 + 3 \* 8
- \[-1, 0\] = (...\[-1\], 0)

### schedule(1, \[-1\], 1, 2)

Clause 13, line 36:

?n = 0, ?plan = "\[\]", ?before = 2, ?cost = 0, ?hour = 1, ?load = 2, ?sun = 0, ?price = 2, ?power = -1, ?reserve = 1, ?full = 4, ?begin = 2, ?most = 3, ?next = 1, ?charge = 1, ?grid = 1, ?total = 2, `Joined0` = \[-1\]

- schedule(0, "\[\]", 2, 0)
- hour(1, 2, 0, 2)
- power(-1)
- battery(1, 4, 2)
- grid(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- 1 = 1
- ?before must be a number
- ?power must be a number
- 1 = 2 + -1
- ?reserve must be a number or a date
- 1 \>= 1
- ?full must be a number or a date
- 1 \<= 4
- ?load must be a number
- ?sun must be a number
- 1 = 2 - 0 + -1
- 1 \>= 0
- ?most must be a number or a date
- 1 \<= 3
- ?cost must be a number
- ?price must be a number
- 2 = 0 + 1 \* 2
- \[-1\] = (..."\[\]", -1)

### allowed(\[-1, 0, 2, 0\], 47)

Clause 14, line 54:

?plan = \[-1, 0, 2, 0\], ?charge = 3, ?cost = 47, ?reserve = 1, ?full = 4, ?begin = 2

- schedule(4, \[-1, 0, 2, 0\], 3, 47)
- battery(1, 4, 2)
- ?charge must be a number or a date
- ?begin must be a number or a date
- 3 \>= 2

### schedule(4, \[-1, 0, 2, 0\], 3, 47)

Clause 13, line 36:

?n = 3, ?plan = \[-1, 0, 2\], ?before = 3, ?cost = 26, ?hour = 4, ?load = 3, ?sun = 0, ?price = 7, ?power = 0, ?reserve = 1, ?full = 4, ?begin = 2, ?most = 3, ?next = 4, ?charge = 3, ?grid = 3, ?total = 47, `Joined0` = \[-1, 0, 2, 0\]

- schedule(3, \[-1, 0, 2\], 3, 26)
- hour(4, 3, 0, 7)
- power(0)
- battery(1, 4, 2)
- grid(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- 4 = 4
- ?before must be a number
- ?power must be a number
- 3 = 3 + 0
- ?reserve must be a number or a date
- 3 \>= 1
- ?full must be a number or a date
- 3 \<= 4
- ?load must be a number
- ?sun must be a number
- 3 = 3 - 0 + 0
- 3 \>= 0
- ?most must be a number or a date
- 3 \<= 3
- ?cost must be a number
- ?price must be a number
- 47 = 26 + 3 \* 7
- \[-1, 0, 2, 0\] = (...\[-1, 0, 2\], 0)

### allowed(\[0, -1, 2, -1\], 34)

Clause 14, line 54:

?plan = \[0, -1, 2, -1\], ?charge = 2, ?cost = 34, ?reserve = 1, ?full = 4, ?begin = 2

- schedule(4, \[0, -1, 2, -1\], 2, 34)
- battery(1, 4, 2)
- ?charge must be a number or a date
- ?begin must be a number or a date
- 2 \>= 2

### schedule(4, \[0, -1, 2, -1\], 2, 34)

Clause 13, line 36:

?n = 3, ?plan = \[0, -1, 2\], ?before = 3, ?cost = 20, ?hour = 4, ?load = 3, ?sun = 0, ?price = 7, ?power = -1, ?reserve = 1, ?full = 4, ?begin = 2, ?most = 3, ?next = 4, ?charge = 2, ?grid = 2, ?total = 34, `Joined0` = \[0, -1, 2, -1\]

- schedule(3, \[0, -1, 2\], 3, 20)
- hour(4, 3, 0, 7)
- power(-1)
- battery(1, 4, 2)
- grid(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- 4 = 4
- ?before must be a number
- ?power must be a number
- 2 = 3 + -1
- ?reserve must be a number or a date
- 2 \>= 1
- ?full must be a number or a date
- 2 \<= 4
- ?load must be a number
- ?sun must be a number
- 2 = 3 - 0 + -1
- 2 \>= 0
- ?most must be a number or a date
- 2 \<= 3
- ?cost must be a number
- ?price must be a number
- 34 = 20 + 2 \* 7
- \[0, -1, 2, -1\] = (...\[0, -1, 2\], -1)

### schedule(3, \[0, -1, 2\], 3, 20)

Clause 13, line 36:

?n = 2, ?plan = \[0, -1\], ?before = 1, ?cost = 20, ?hour = 3, ?load = 1, ?sun = 3, ?price = 2, ?power = 2, ?reserve = 1, ?full = 4, ?begin = 2, ?most = 3, ?next = 3, ?charge = 3, ?grid = 0, ?total = 20, `Joined0` = \[0, -1, 2\]

- schedule(2, \[0, -1\], 1, 20)
- hour(3, 1, 3, 2)
- power(2)
- battery(1, 4, 2)
- grid(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- 3 = 3
- ?before must be a number
- ?power must be a number
- 3 = 1 + 2
- ?reserve must be a number or a date
- 3 \>= 1
- ?full must be a number or a date
- 3 \<= 4
- ?load must be a number
- ?sun must be a number
- 0 = 1 - 3 + 2
- 0 \>= 0
- ?most must be a number or a date
- 0 \<= 3
- ?cost must be a number
- ?price must be a number
- 20 = 20 + 0 \* 2
- \[0, -1, 2\] = (...\[0, -1\], 2)

### schedule(2, \[0, -1\], 1, 20)

Clause 13, line 36:

?n = 1, ?plan = \[0\], ?before = 2, ?cost = 4, ?hour = 2, ?load = 4, ?sun = 1, ?price = 8, ?power = -1, ?reserve = 1, ?full = 4, ?begin = 2, ?most = 3, ?next = 2, ?charge = 1, ?grid = 2, ?total = 20, `Joined0` = \[0, -1\]

- schedule(1, \[0\], 2, 4)
- hour(2, 4, 1, 8)
- power(-1)
- battery(1, 4, 2)
- grid(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- 2 = 2
- ?before must be a number
- ?power must be a number
- 1 = 2 + -1
- ?reserve must be a number or a date
- 1 \>= 1
- ?full must be a number or a date
- 1 \<= 4
- ?load must be a number
- ?sun must be a number
- 2 = 4 - 1 + -1
- 2 \>= 0
- ?most must be a number or a date
- 2 \<= 3
- ?cost must be a number
- ?price must be a number
- 20 = 4 + 2 \* 8
- \[0, -1\] = (...\[0\], -1)

### schedule(1, \[0\], 2, 4)

Clause 13, line 36:

?n = 0, ?plan = "\[\]", ?before = 2, ?cost = 0, ?hour = 1, ?load = 2, ?sun = 0, ?price = 2, ?power = 0, ?reserve = 1, ?full = 4, ?begin = 2, ?most = 3, ?next = 1, ?charge = 2, ?grid = 2, ?total = 4, `Joined0` = \[0\]

- schedule(0, "\[\]", 2, 0)
- hour(1, 2, 0, 2)
- power(0)
- battery(1, 4, 2)
- grid(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- 1 = 1
- ?before must be a number
- ?power must be a number
- 2 = 2 + 0
- ?reserve must be a number or a date
- 2 \>= 1
- ?full must be a number or a date
- 2 \<= 4
- ?load must be a number
- ?sun must be a number
- 2 = 2 - 0 + 0
- 2 \>= 0
- ?most must be a number or a date
- 2 \<= 3
- ?cost must be a number
- ?price must be a number
- 4 = 0 + 2 \* 2
- \[0\] = (..."\[\]", 0)

### allowed(\[0, -1, 2, 0\], 41)

Clause 14, line 54:

?plan = \[0, -1, 2, 0\], ?charge = 3, ?cost = 41, ?reserve = 1, ?full = 4, ?begin = 2

- schedule(4, \[0, -1, 2, 0\], 3, 41)
- battery(1, 4, 2)
- ?charge must be a number or a date
- ?begin must be a number or a date
- 3 \>= 2

### schedule(4, \[0, -1, 2, 0\], 3, 41)

Clause 13, line 36:

?n = 3, ?plan = \[0, -1, 2\], ?before = 3, ?cost = 20, ?hour = 4, ?load = 3, ?sun = 0, ?price = 7, ?power = 0, ?reserve = 1, ?full = 4, ?begin = 2, ?most = 3, ?next = 4, ?charge = 3, ?grid = 3, ?total = 41, `Joined0` = \[0, -1, 2, 0\]

- schedule(3, \[0, -1, 2\], 3, 20)
- hour(4, 3, 0, 7)
- power(0)
- battery(1, 4, 2)
- grid(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- 4 = 4
- ?before must be a number
- ?power must be a number
- 3 = 3 + 0
- ?reserve must be a number or a date
- 3 \>= 1
- ?full must be a number or a date
- 3 \<= 4
- ?load must be a number
- ?sun must be a number
- 3 = 3 - 0 + 0
- 3 \>= 0
- ?most must be a number or a date
- 3 \<= 3
- ?cost must be a number
- ?price must be a number
- 41 = 20 + 3 \* 7
- \[0, -1, 2, 0\] = (...\[0, -1, 2\], 0)

### allowed(\[0, 0, 2, -2\], 35)

Clause 14, line 54:

?plan = \[0, 0, 2, -2\], ?charge = 2, ?cost = 35, ?reserve = 1, ?full = 4, ?begin = 2

- schedule(4, \[0, 0, 2, -2\], 2, 35)
- battery(1, 4, 2)
- ?charge must be a number or a date
- ?begin must be a number or a date
- 2 \>= 2

### schedule(4, \[0, 0, 2, -2\], 2, 35)

Clause 13, line 36:

?n = 3, ?plan = \[0, 0, 2\], ?before = 4, ?cost = 28, ?hour = 4, ?load = 3, ?sun = 0, ?price = 7, ?power = -2, ?reserve = 1, ?full = 4, ?begin = 2, ?most = 3, ?next = 4, ?charge = 2, ?grid = 1, ?total = 35, `Joined0` = \[0, 0, 2, -2\]

- schedule(3, \[0, 0, 2\], 4, 28)
- hour(4, 3, 0, 7)
- power(-2)
- battery(1, 4, 2)
- grid(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- 4 = 4
- ?before must be a number
- ?power must be a number
- 2 = 4 + -2
- ?reserve must be a number or a date
- 2 \>= 1
- ?full must be a number or a date
- 2 \<= 4
- ?load must be a number
- ?sun must be a number
- 1 = 3 - 0 + -2
- 1 \>= 0
- ?most must be a number or a date
- 1 \<= 3
- ?cost must be a number
- ?price must be a number
- 35 = 28 + 1 \* 7
- \[0, 0, 2, -2\] = (...\[0, 0, 2\], -2)

### schedule(3, \[0, 0, 2\], 4, 28)

Clause 13, line 36:

?n = 2, ?plan = \[0, 0\], ?before = 2, ?cost = 28, ?hour = 3, ?load = 1, ?sun = 3, ?price = 2, ?power = 2, ?reserve = 1, ?full = 4, ?begin = 2, ?most = 3, ?next = 3, ?charge = 4, ?grid = 0, ?total = 28, `Joined0` = \[0, 0, 2\]

- schedule(2, \[0, 0\], 2, 28)
- hour(3, 1, 3, 2)
- power(2)
- battery(1, 4, 2)
- grid(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- 3 = 3
- ?before must be a number
- ?power must be a number
- 4 = 2 + 2
- ?reserve must be a number or a date
- 4 \>= 1
- ?full must be a number or a date
- 4 \<= 4
- ?load must be a number
- ?sun must be a number
- 0 = 1 - 3 + 2
- 0 \>= 0
- ?most must be a number or a date
- 0 \<= 3
- ?cost must be a number
- ?price must be a number
- 28 = 28 + 0 \* 2
- \[0, 0, 2\] = (...\[0, 0\], 2)

### schedule(2, \[0, 0\], 2, 28)

Clause 13, line 36:

?n = 1, ?plan = \[0\], ?before = 2, ?cost = 4, ?hour = 2, ?load = 4, ?sun = 1, ?price = 8, ?power = 0, ?reserve = 1, ?full = 4, ?begin = 2, ?most = 3, ?next = 2, ?charge = 2, ?grid = 3, ?total = 28, `Joined0` = \[0, 0\]

- schedule(1, \[0\], 2, 4)
- hour(2, 4, 1, 8)
- power(0)
- battery(1, 4, 2)
- grid(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- 2 = 2
- ?before must be a number
- ?power must be a number
- 2 = 2 + 0
- ?reserve must be a number or a date
- 2 \>= 1
- ?full must be a number or a date
- 2 \<= 4
- ?load must be a number
- ?sun must be a number
- 3 = 4 - 1 + 0
- 3 \>= 0
- ?most must be a number or a date
- 3 \<= 3
- ?cost must be a number
- ?price must be a number
- 28 = 4 + 3 \* 8
- \[0, 0\] = (...\[0\], 0)

### allowed(\[0, 0, 2, -1\], 42)

Clause 14, line 54:

?plan = \[0, 0, 2, -1\], ?charge = 3, ?cost = 42, ?reserve = 1, ?full = 4, ?begin = 2

- schedule(4, \[0, 0, 2, -1\], 3, 42)
- battery(1, 4, 2)
- ?charge must be a number or a date
- ?begin must be a number or a date
- 3 \>= 2

### schedule(4, \[0, 0, 2, -1\], 3, 42)

Clause 13, line 36:

?n = 3, ?plan = \[0, 0, 2\], ?before = 4, ?cost = 28, ?hour = 4, ?load = 3, ?sun = 0, ?price = 7, ?power = -1, ?reserve = 1, ?full = 4, ?begin = 2, ?most = 3, ?next = 4, ?charge = 3, ?grid = 2, ?total = 42, `Joined0` = \[0, 0, 2, -1\]

- schedule(3, \[0, 0, 2\], 4, 28)
- hour(4, 3, 0, 7)
- power(-1)
- battery(1, 4, 2)
- grid(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- 4 = 4
- ?before must be a number
- ?power must be a number
- 3 = 4 + -1
- ?reserve must be a number or a date
- 3 \>= 1
- ?full must be a number or a date
- 3 \<= 4
- ?load must be a number
- ?sun must be a number
- 2 = 3 - 0 + -1
- 2 \>= 0
- ?most must be a number or a date
- 2 \<= 3
- ?cost must be a number
- ?price must be a number
- 42 = 28 + 2 \* 7
- \[0, 0, 2, -1\] = (...\[0, 0, 2\], -1)

### allowed(\[0, 0, 2, 0\], 49)

Clause 14, line 54:

?plan = \[0, 0, 2, 0\], ?charge = 4, ?cost = 49, ?reserve = 1, ?full = 4, ?begin = 2

- schedule(4, \[0, 0, 2, 0\], 4, 49)
- battery(1, 4, 2)
- ?charge must be a number or a date
- ?begin must be a number or a date
- 4 \>= 2

### schedule(4, \[0, 0, 2, 0\], 4, 49)

Clause 13, line 36:

?n = 3, ?plan = \[0, 0, 2\], ?before = 4, ?cost = 28, ?hour = 4, ?load = 3, ?sun = 0, ?price = 7, ?power = 0, ?reserve = 1, ?full = 4, ?begin = 2, ?most = 3, ?next = 4, ?charge = 4, ?grid = 3, ?total = 49, `Joined0` = \[0, 0, 2, 0\]

- schedule(3, \[0, 0, 2\], 4, 28)
- hour(4, 3, 0, 7)
- power(0)
- battery(1, 4, 2)
- grid(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- 4 = 4
- ?before must be a number
- ?power must be a number
- 4 = 4 + 0
- ?reserve must be a number or a date
- 4 \>= 1
- ?full must be a number or a date
- 4 \<= 4
- ?load must be a number
- ?sun must be a number
- 3 = 3 - 0 + 0
- 3 \>= 0
- ?most must be a number or a date
- 3 \<= 3
- ?cost must be a number
- ?price must be a number
- 49 = 28 + 3 \* 7
- \[0, 0, 2, 0\] = (...\[0, 0, 2\], 0)

### allowed(\[1, -2, 2, 0\], 35)

Clause 14, line 54:

?plan = \[1, -2, 2, 0\], ?charge = 3, ?cost = 35, ?reserve = 1, ?full = 4, ?begin = 2

- schedule(4, \[1, -2, 2, 0\], 3, 35)
- battery(1, 4, 2)
- ?charge must be a number or a date
- ?begin must be a number or a date
- 3 \>= 2

### schedule(4, \[1, -2, 2, 0\], 3, 35)

Clause 13, line 36:

?n = 3, ?plan = \[1, -2, 2\], ?before = 3, ?cost = 14, ?hour = 4, ?load = 3, ?sun = 0, ?price = 7, ?power = 0, ?reserve = 1, ?full = 4, ?begin = 2, ?most = 3, ?next = 4, ?charge = 3, ?grid = 3, ?total = 35, `Joined0` = \[1, -2, 2, 0\]

- schedule(3, \[1, -2, 2\], 3, 14)
- hour(4, 3, 0, 7)
- power(0)
- battery(1, 4, 2)
- grid(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- 4 = 4
- ?before must be a number
- ?power must be a number
- 3 = 3 + 0
- ?reserve must be a number or a date
- 3 \>= 1
- ?full must be a number or a date
- 3 \<= 4
- ?load must be a number
- ?sun must be a number
- 3 = 3 - 0 + 0
- 3 \>= 0
- ?most must be a number or a date
- 3 \<= 3
- ?cost must be a number
- ?price must be a number
- 35 = 14 + 3 \* 7
- \[1, -2, 2, 0\] = (...\[1, -2, 2\], 0)

### allowed(\[1, -1, 2, -2\], 29)

Clause 14, line 54:

?plan = \[1, -1, 2, -2\], ?charge = 2, ?cost = 29, ?reserve = 1, ?full = 4, ?begin = 2

- schedule(4, \[1, -1, 2, -2\], 2, 29)
- battery(1, 4, 2)
- ?charge must be a number or a date
- ?begin must be a number or a date
- 2 \>= 2

### schedule(4, \[1, -1, 2, -2\], 2, 29)

Clause 13, line 36:

?n = 3, ?plan = \[1, -1, 2\], ?before = 4, ?cost = 22, ?hour = 4, ?load = 3, ?sun = 0, ?price = 7, ?power = -2, ?reserve = 1, ?full = 4, ?begin = 2, ?most = 3, ?next = 4, ?charge = 2, ?grid = 1, ?total = 29, `Joined0` = \[1, -1, 2, -2\]

- schedule(3, \[1, -1, 2\], 4, 22)
- hour(4, 3, 0, 7)
- power(-2)
- battery(1, 4, 2)
- grid(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- 4 = 4
- ?before must be a number
- ?power must be a number
- 2 = 4 + -2
- ?reserve must be a number or a date
- 2 \>= 1
- ?full must be a number or a date
- 2 \<= 4
- ?load must be a number
- ?sun must be a number
- 1 = 3 - 0 + -2
- 1 \>= 0
- ?most must be a number or a date
- 1 \<= 3
- ?cost must be a number
- ?price must be a number
- 29 = 22 + 1 \* 7
- \[1, -1, 2, -2\] = (...\[1, -1, 2\], -2)

### schedule(3, \[1, -1, 2\], 4, 22)

Clause 13, line 36:

?n = 2, ?plan = \[1, -1\], ?before = 2, ?cost = 22, ?hour = 3, ?load = 1, ?sun = 3, ?price = 2, ?power = 2, ?reserve = 1, ?full = 4, ?begin = 2, ?most = 3, ?next = 3, ?charge = 4, ?grid = 0, ?total = 22, `Joined0` = \[1, -1, 2\]

- schedule(2, \[1, -1\], 2, 22)
- hour(3, 1, 3, 2)
- power(2)
- battery(1, 4, 2)
- grid(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- 3 = 3
- ?before must be a number
- ?power must be a number
- 4 = 2 + 2
- ?reserve must be a number or a date
- 4 \>= 1
- ?full must be a number or a date
- 4 \<= 4
- ?load must be a number
- ?sun must be a number
- 0 = 1 - 3 + 2
- 0 \>= 0
- ?most must be a number or a date
- 0 \<= 3
- ?cost must be a number
- ?price must be a number
- 22 = 22 + 0 \* 2
- \[1, -1, 2\] = (...\[1, -1\], 2)

### schedule(2, \[1, -1\], 2, 22)

Clause 13, line 36:

?n = 1, ?plan = \[1\], ?before = 3, ?cost = 6, ?hour = 2, ?load = 4, ?sun = 1, ?price = 8, ?power = -1, ?reserve = 1, ?full = 4, ?begin = 2, ?most = 3, ?next = 2, ?charge = 2, ?grid = 2, ?total = 22, `Joined0` = \[1, -1\]

- schedule(1, \[1\], 3, 6)
- hour(2, 4, 1, 8)
- power(-1)
- battery(1, 4, 2)
- grid(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- 2 = 2
- ?before must be a number
- ?power must be a number
- 2 = 3 + -1
- ?reserve must be a number or a date
- 2 \>= 1
- ?full must be a number or a date
- 2 \<= 4
- ?load must be a number
- ?sun must be a number
- 2 = 4 - 1 + -1
- 2 \>= 0
- ?most must be a number or a date
- 2 \<= 3
- ?cost must be a number
- ?price must be a number
- 22 = 6 + 2 \* 8
- \[1, -1\] = (...\[1\], -1)

### allowed(\[1, -1, 2, -1\], 36)

Clause 14, line 54:

?plan = \[1, -1, 2, -1\], ?charge = 3, ?cost = 36, ?reserve = 1, ?full = 4, ?begin = 2

- schedule(4, \[1, -1, 2, -1\], 3, 36)
- battery(1, 4, 2)
- ?charge must be a number or a date
- ?begin must be a number or a date
- 3 \>= 2

### schedule(4, \[1, -1, 2, -1\], 3, 36)

Clause 13, line 36:

?n = 3, ?plan = \[1, -1, 2\], ?before = 4, ?cost = 22, ?hour = 4, ?load = 3, ?sun = 0, ?price = 7, ?power = -1, ?reserve = 1, ?full = 4, ?begin = 2, ?most = 3, ?next = 4, ?charge = 3, ?grid = 2, ?total = 36, `Joined0` = \[1, -1, 2, -1\]

- schedule(3, \[1, -1, 2\], 4, 22)
- hour(4, 3, 0, 7)
- power(-1)
- battery(1, 4, 2)
- grid(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- 4 = 4
- ?before must be a number
- ?power must be a number
- 3 = 4 + -1
- ?reserve must be a number or a date
- 3 \>= 1
- ?full must be a number or a date
- 3 \<= 4
- ?load must be a number
- ?sun must be a number
- 2 = 3 - 0 + -1
- 2 \>= 0
- ?most must be a number or a date
- 2 \<= 3
- ?cost must be a number
- ?price must be a number
- 36 = 22 + 2 \* 7
- \[1, -1, 2, -1\] = (...\[1, -1, 2\], -1)

### allowed(\[1, -1, 2, 0\], 43)

Clause 14, line 54:

?plan = \[1, -1, 2, 0\], ?charge = 4, ?cost = 43, ?reserve = 1, ?full = 4, ?begin = 2

- schedule(4, \[1, -1, 2, 0\], 4, 43)
- battery(1, 4, 2)
- ?charge must be a number or a date
- ?begin must be a number or a date
- 4 \>= 2

### schedule(4, \[1, -1, 2, 0\], 4, 43)

Clause 13, line 36:

?n = 3, ?plan = \[1, -1, 2\], ?before = 4, ?cost = 22, ?hour = 4, ?load = 3, ?sun = 0, ?price = 7, ?power = 0, ?reserve = 1, ?full = 4, ?begin = 2, ?most = 3, ?next = 4, ?charge = 4, ?grid = 3, ?total = 43, `Joined0` = \[1, -1, 2, 0\]

- schedule(3, \[1, -1, 2\], 4, 22)
- hour(4, 3, 0, 7)
- power(0)
- battery(1, 4, 2)
- grid(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- 4 = 4
- ?before must be a number
- ?power must be a number
- 4 = 4 + 0
- ?reserve must be a number or a date
- 4 \>= 1
- ?full must be a number or a date
- 4 \<= 4
- ?load must be a number
- ?sun must be a number
- 3 = 3 - 0 + 0
- 3 \>= 0
- ?most must be a number or a date
- 3 \<= 3
- ?cost must be a number
- ?price must be a number
- 43 = 22 + 3 \* 7
- \[1, -1, 2, 0\] = (...\[1, -1, 2\], 0)

### beaten(40)

Clause 15, line 60:

?plan = \[-1, 0, 2, -1\], ?cost = 40, ?other = \[0, -1, 2, -1\], ?less = 34

- allowed(\[-1, 0, 2, -1\], 40)
- allowed(\[0, -1, 2, -1\], 34)
- ?less must be a number or a date
- ?cost must be a number or a date
- 34 \< 40

### beaten(47)

Clause 15, line 60:

?plan = \[-1, 0, 2, 0\], ?cost = 47, ?other = \[-1, 0, 2, -1\], ?less = 40

- allowed(\[-1, 0, 2, 0\], 47)
- allowed(\[-1, 0, 2, -1\], 40)
- ?less must be a number or a date
- ?cost must be a number or a date
- 40 \< 47

### beaten(34)

Clause 15, line 60:

?plan = \[0, -1, 2, -1\], ?cost = 34, ?other = \[1, -2, 2, -1\], ?less = 28

- allowed(\[0, -1, 2, -1\], 34)
- allowed(\[1, -2, 2, -1\], 28)
- ?less must be a number or a date
- ?cost must be a number or a date
- 28 \< 34

### beaten(41)

Clause 15, line 60:

?plan = \[0, -1, 2, 0\], ?cost = 41, ?other = \[-1, 0, 2, -1\], ?less = 40

- allowed(\[0, -1, 2, 0\], 41)
- allowed(\[-1, 0, 2, -1\], 40)
- ?less must be a number or a date
- ?cost must be a number or a date
- 40 \< 41

### beaten(35)

Clause 15, line 60:

?plan = \[0, 0, 2, -2\], ?cost = 35, ?other = \[0, -1, 2, -1\], ?less = 34

- allowed(\[0, 0, 2, -2\], 35)
- allowed(\[0, -1, 2, -1\], 34)
- ?less must be a number or a date
- ?cost must be a number or a date
- 34 \< 35

### beaten(42)

Clause 15, line 60:

?plan = \[0, 0, 2, -1\], ?cost = 42, ?other = \[-1, 0, 2, -1\], ?less = 40

- allowed(\[0, 0, 2, -1\], 42)
- allowed(\[-1, 0, 2, -1\], 40)
- ?less must be a number or a date
- ?cost must be a number or a date
- 40 \< 42

### beaten(49)

Clause 15, line 60:

?plan = \[0, 0, 2, 0\], ?cost = 49, ?other = \[-1, 0, 2, -1\], ?less = 40

- allowed(\[0, 0, 2, 0\], 49)
- allowed(\[-1, 0, 2, -1\], 40)
- ?less must be a number or a date
- ?cost must be a number or a date
- 40 \< 49

### beaten(29)

Clause 15, line 60:

?plan = \[1, -1, 2, -2\], ?cost = 29, ?other = \[1, -2, 2, -1\], ?less = 28

- allowed(\[1, -1, 2, -2\], 29)
- allowed(\[1, -2, 2, -1\], 28)
- ?less must be a number or a date
- ?cost must be a number or a date
- 28 \< 29

### beaten(36)

Clause 15, line 60:

?plan = \[1, -1, 2, -1\], ?cost = 36, ?other = \[0, -1, 2, -1\], ?less = 34

- allowed(\[1, -1, 2, -1\], 36)
- allowed(\[0, -1, 2, -1\], 34)
- ?less must be a number or a date
- ?cost must be a number or a date
- 34 \< 36

### beaten(43)

Clause 15, line 60:

?plan = \[1, -1, 2, 0\], ?cost = 43, ?other = \[-1, 0, 2, -1\], ?less = 40

- allowed(\[1, -1, 2, 0\], 43)
- allowed(\[-1, 0, 2, -1\], 40)
- ?less must be a number or a date
- ?cost must be a number or a date
- 40 \< 43

### schedule(2, \[1, 0\], 3, 30)

Clause 13, line 36:

?n = 1, ?plan = \[1\], ?before = 3, ?cost = 6, ?hour = 2, ?load = 4, ?sun = 1, ?price = 8, ?power = 0, ?reserve = 1, ?full = 4, ?begin = 2, ?most = 3, ?next = 2, ?charge = 3, ?grid = 3, ?total = 30, `Joined0` = \[1, 0\]

- schedule(1, \[1\], 3, 6)
- hour(2, 4, 1, 8)
- power(0)
- battery(1, 4, 2)
- grid(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- 2 = 2
- ?before must be a number
- ?power must be a number
- 3 = 3 + 0
- ?reserve must be a number or a date
- 3 \>= 1
- ?full must be a number or a date
- 3 \<= 4
- ?load must be a number
- ?sun must be a number
- 3 = 4 - 1 + 0
- 3 \>= 0
- ?most must be a number or a date
- 3 \<= 3
- ?cost must be a number
- ?price must be a number
- 30 = 6 + 3 \* 8
- \[1, 0\] = (...\[1\], 0)

### schedule(4, \[-1, 0, 2, -2\], 1, 33)

Clause 13, line 36:

?n = 3, ?plan = \[-1, 0, 2\], ?before = 3, ?cost = 26, ?hour = 4, ?load = 3, ?sun = 0, ?price = 7, ?power = -2, ?reserve = 1, ?full = 4, ?begin = 2, ?most = 3, ?next = 4, ?charge = 1, ?grid = 1, ?total = 33, `Joined0` = \[-1, 0, 2, -2\]

- schedule(3, \[-1, 0, 2\], 3, 26)
- hour(4, 3, 0, 7)
- power(-2)
- battery(1, 4, 2)
- grid(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- 4 = 4
- ?before must be a number
- ?power must be a number
- 1 = 3 + -2
- ?reserve must be a number or a date
- 1 \>= 1
- ?full must be a number or a date
- 1 \<= 4
- ?load must be a number
- ?sun must be a number
- 1 = 3 - 0 + -2
- 1 \>= 0
- ?most must be a number or a date
- 1 \<= 3
- ?cost must be a number
- ?price must be a number
- 33 = 26 + 1 \* 7
- \[-1, 0, 2, -2\] = (...\[-1, 0, 2\], -2)

### schedule(4, \[0, -1, 2, -2\], 1, 27)

Clause 13, line 36:

?n = 3, ?plan = \[0, -1, 2\], ?before = 3, ?cost = 20, ?hour = 4, ?load = 3, ?sun = 0, ?price = 7, ?power = -2, ?reserve = 1, ?full = 4, ?begin = 2, ?most = 3, ?next = 4, ?charge = 1, ?grid = 1, ?total = 27, `Joined0` = \[0, -1, 2, -2\]

- schedule(3, \[0, -1, 2\], 3, 20)
- hour(4, 3, 0, 7)
- power(-2)
- battery(1, 4, 2)
- grid(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- 4 = 4
- ?before must be a number
- ?power must be a number
- 1 = 3 + -2
- ?reserve must be a number or a date
- 1 \>= 1
- ?full must be a number or a date
- 1 \<= 4
- ?load must be a number
- ?sun must be a number
- 1 = 3 - 0 + -2
- 1 \>= 0
- ?most must be a number or a date
- 1 \<= 3
- ?cost must be a number
- ?price must be a number
- 27 = 20 + 1 \* 7
- \[0, -1, 2, -2\] = (...\[0, -1, 2\], -2)

### schedule(4, \[1, -2, 2, -2\], 1, 21)

Clause 13, line 36:

?n = 3, ?plan = \[1, -2, 2\], ?before = 3, ?cost = 14, ?hour = 4, ?load = 3, ?sun = 0, ?price = 7, ?power = -2, ?reserve = 1, ?full = 4, ?begin = 2, ?most = 3, ?next = 4, ?charge = 1, ?grid = 1, ?total = 21, `Joined0` = \[1, -2, 2, -2\]

- schedule(3, \[1, -2, 2\], 3, 14)
- hour(4, 3, 0, 7)
- power(-2)
- battery(1, 4, 2)
- grid(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- 4 = 4
- ?before must be a number
- ?power must be a number
- 1 = 3 + -2
- ?reserve must be a number or a date
- 1 \>= 1
- ?full must be a number or a date
- 1 \<= 4
- ?load must be a number
- ?sun must be a number
- 1 = 3 - 0 + -2
- 1 \>= 0
- ?most must be a number or a date
- 1 \<= 3
- ?cost must be a number
- ?price must be a number
- 21 = 14 + 1 \* 7
- \[1, -2, 2, -2\] = (...\[1, -2, 2\], -2)

### check 1 holds(1, -2, 2, -1, 28)

Clause 19, line 79:

?a = 1, ?b = -2, ?c = 2, ?d = -1, ?cost = 28, `List0` = "\[\]", `Total0` = 0

- best(\[1, -2, 2, -1\], 28)
- ?cost must be a number
- ?a must be a number
- ?b must be a number
- ?c must be a number
- ?d must be a number
- 28 = 2 \* (2 + 1) + 8 \* (3 + -2) + 2 \* (2 - 2) + 7 \* (3 + -1)
- 1 + -2 + 2 + -1 \>= 0
- every "\[\]" for beaten(28): \[\]
- 0 = count(\[\])
- 0 = 0

## Derived facts

### question 1(?A, ?B)

- question 1(\[1, -2, 2, -1\], 28)

### best(?A, ?B)

- best(\[1, -2, 2, -1\], 28)

### allowed(?A, ?B)

- allowed(\[-1, 0, 2, -1\], 40)
- allowed(\[-1, 0, 2, 0\], 47)
- allowed(\[0, -1, 2, -1\], 34)
- allowed(\[0, -1, 2, 0\], 41)
- allowed(\[0, 0, 2, -2\], 35)
- allowed(\[0, 0, 2, -1\], 42)
- allowed(\[0, 0, 2, 0\], 49)
- allowed(\[1, -2, 2, -1\], 28)
- allowed(\[1, -2, 2, 0\], 35)
- allowed(\[1, -1, 2, -2\], 29)
- allowed(\[1, -1, 2, -1\], 36)
- allowed(\[1, -1, 2, 0\], 43)

### beaten(?A)

- beaten(40)
- beaten(47)
- beaten(34)
- beaten(41)
- beaten(35)
- beaten(42)
- beaten(49)
- beaten(29)
- beaten(36)
- beaten(43)

### schedule(?A, ?B, ?C, ?D)

- schedule(0, "\[\]", 2, 0)
- schedule(1, \[-1\], 1, 2)
- schedule(1, \[0\], 2, 4)
- schedule(1, \[1\], 3, 6)
- schedule(2, \[-1, 0\], 1, 26)
- schedule(2, \[0, -1\], 1, 20)
- schedule(2, \[0, 0\], 2, 28)
- schedule(2, \[1, -2\], 1, 14)
- schedule(2, \[1, -1\], 2, 22)
- schedule(2, \[1, 0\], 3, 30)
- schedule(3, \[-1, 0, 2\], 3, 26)
- schedule(3, \[0, -1, 2\], 3, 20)
- schedule(3, \[0, 0, 2\], 4, 28)
- schedule(3, \[1, -2, 2\], 3, 14)
- schedule(3, \[1, -1, 2\], 4, 22)
- schedule(4, \[-1, 0, 2, -2\], 1, 33)
- schedule(4, \[-1, 0, 2, -1\], 2, 40)
- schedule(4, \[-1, 0, 2, 0\], 3, 47)
- schedule(4, \[0, -1, 2, -2\], 1, 27)
- schedule(4, \[0, -1, 2, -1\], 2, 34)
- schedule(4, \[0, -1, 2, 0\], 3, 41)
- schedule(4, \[0, 0, 2, -2\], 2, 35)
- schedule(4, \[0, 0, 2, -1\], 3, 42)
- schedule(4, \[0, 0, 2, 0\], 4, 49)
- schedule(4, \[1, -2, 2, -2\], 1, 21)
- schedule(4, \[1, -2, 2, -1\], 2, 28)
- schedule(4, \[1, -2, 2, 0\], 3, 35)
- schedule(4, \[1, -1, 2, -2\], 2, 29)
- schedule(4, \[1, -1, 2, -1\], 3, 36)
- schedule(4, \[1, -1, 2, 0\], 4, 43)

### check 1 holds(?A, ?B, ?C, ?D, ?E)

- check 1 holds(1, -2, 2, -1, 28)

### check 1 fails(?A, ?B, ?C, ?D, ?E)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(\[1, -2, 2, -1\], 28)

### best(?C, ?D)

- best(\[1, -2, 2, -1\], 28)

### allowed(?E, ?F)

- allowed(\[-1, 0, 2, -1\], 40)
- allowed(\[-1, 0, 2, 0\], 47)
- allowed(\[0, -1, 2, -1\], 34)
- allowed(\[0, -1, 2, 0\], 41)
- allowed(\[0, 0, 2, -2\], 35)
- allowed(\[0, 0, 2, -1\], 42)
- allowed(\[0, 0, 2, 0\], 49)
- allowed(\[1, -2, 2, -1\], 28)
- allowed(\[1, -2, 2, 0\], 35)
- allowed(\[1, -1, 2, -2\], 29)
- allowed(\[1, -1, 2, -1\], 36)
- allowed(\[1, -1, 2, 0\], 43)

### beaten(40)

Yes.

### beaten(47)

Yes.

### beaten(34)

Yes.

### beaten(41)

Yes.

### beaten(35)

Yes.

### beaten(42)

Yes.

### beaten(49)

Yes.

### beaten(28)

No.

### beaten(29)

Yes.

### beaten(36)

Yes.

### beaten(43)

Yes.

### schedule(4, ?G, ?H, ?I)

- schedule(4, \[-1, 0, 2, -2\], 1, 33)
- schedule(4, \[-1, 0, 2, -1\], 2, 40)
- schedule(4, \[-1, 0, 2, 0\], 3, 47)
- schedule(4, \[0, -1, 2, -2\], 1, 27)
- schedule(4, \[0, -1, 2, -1\], 2, 34)
- schedule(4, \[0, -1, 2, 0\], 3, 41)
- schedule(4, \[0, 0, 2, -2\], 2, 35)
- schedule(4, \[0, 0, 2, -1\], 3, 42)
- schedule(4, \[0, 0, 2, 0\], 4, 49)
- schedule(4, \[1, -2, 2, -2\], 1, 21)
- schedule(4, \[1, -2, 2, -1\], 2, 28)
- schedule(4, \[1, -2, 2, 0\], 3, 35)
- schedule(4, \[1, -1, 2, -2\], 2, 29)
- schedule(4, \[1, -1, 2, -1\], 3, 36)
- schedule(4, \[1, -1, 2, 0\], 4, 43)

### schedule(?J, ?K, ?L, ?M)

- schedule(0, "\[\]", 2, 0)
- schedule(1, \[-1\], 1, 2)
- schedule(1, \[0\], 2, 4)
- schedule(1, \[1\], 3, 6)
- schedule(2, \[-1, 0\], 1, 26)
- schedule(2, \[0, -1\], 1, 20)
- schedule(2, \[0, 0\], 2, 28)
- schedule(2, \[1, -2\], 1, 14)
- schedule(2, \[1, -1\], 2, 22)
- schedule(2, \[1, 0\], 3, 30)
- schedule(3, \[-1, 0, 2\], 3, 26)
- schedule(3, \[0, -1, 2\], 3, 20)
- schedule(3, \[0, 0, 2\], 4, 28)
- schedule(3, \[1, -2, 2\], 3, 14)
- schedule(3, \[1, -1, 2\], 4, 22)
- schedule(4, \[-1, 0, 2, -2\], 1, 33)
- schedule(4, \[-1, 0, 2, -1\], 2, 40)
- schedule(4, \[-1, 0, 2, 0\], 3, 47)
- schedule(4, \[0, -1, 2, -2\], 1, 27)
- schedule(4, \[0, -1, 2, -1\], 2, 34)
- schedule(4, \[0, -1, 2, 0\], 3, 41)
- schedule(4, \[0, 0, 2, -2\], 2, 35)
- schedule(4, \[0, 0, 2, -1\], 3, 42)
- schedule(4, \[0, 0, 2, 0\], 4, 49)
- schedule(4, \[1, -2, 2, -2\], 1, 21)
- schedule(4, \[1, -2, 2, -1\], 2, 28)
- schedule(4, \[1, -2, 2, 0\], 3, 35)
- schedule(4, \[1, -1, 2, -2\], 2, 29)
- schedule(4, \[1, -1, 2, -1\], 3, 36)
- schedule(4, \[1, -1, 2, 0\], 4, 43)

### md:join(\[`all([])`, `one(-1)`\], ?N)

- md:join(\[`all([])`, `one(-1)`\], \[-1\])

### md:list("\[\]")

Yes.

### md:join(\[`one(-1)`\], ?O)

- md:join(\[`one(-1)`\], \[-1\])

### md:join("\[\]", ?P)

- md:join("\[\]", "\[\]")

### md:append("\[\]", \[-1\], ?Q)

- md:append("\[\]", \[-1\], \[-1\])

### md:join(\[`all([])`, `one(0)`\], ?N)

- md:join(\[`all([])`, `one(0)`\], \[0\])

### md:join(\[`one(0)`\], ?R)

- md:join(\[`one(0)`\], \[0\])

### md:append("\[\]", \[0\], ?S)

- md:append("\[\]", \[0\], \[0\])

### md:join(\[`all([])`, `one(1)`\], ?N)

- md:join(\[`all([])`, `one(1)`\], \[1\])

### md:join(\[`one(1)`\], ?T)

- md:join(\[`one(1)`\], \[1\])

### md:append("\[\]", \[1\], ?U)

- md:append("\[\]", \[1\], \[1\])

### md:join(\[`all([-1])`, `one(0)`\], ?N)

- md:join(\[`all([-1])`, `one(0)`\], \[-1, 0\])

### md:list(\[-1\])

Yes.

### md:append(\[-1\], \[0\], ?V)

- md:append(\[-1\], \[0\], \[-1, 0\])

### md:join(\[`all([0])`, `one(-1)`\], ?N)

- md:join(\[`all([0])`, `one(-1)`\], \[0, -1\])

### md:list(\[0\])

Yes.

### md:append(\[0\], \[-1\], ?W)

- md:append(\[0\], \[-1\], \[0, -1\])

### md:join(\[`all([0])`, `one(0)`\], ?N)

- md:join(\[`all([0])`, `one(0)`\], \[0, 0\])

### md:append(\[0\], \[0\], ?X)

- md:append(\[0\], \[0\], \[0, 0\])

### md:join(\[`all([1])`, `one(-2)`\], ?N)

- md:join(\[`all([1])`, `one(-2)`\], \[1, -2\])

### md:list(\[1\])

Yes.

### md:join(\[`one(-2)`\], ?Y)

- md:join(\[`one(-2)`\], \[-2\])

### md:append(\[1\], \[-2\], ?Z)

- md:append(\[1\], \[-2\], \[1, -2\])

### md:append("\[\]", \[-2\], ?A1)

- md:append("\[\]", \[-2\], \[-2\])

### md:join(\[`all([1])`, `one(-1)`\], ?N)

- md:join(\[`all([1])`, `one(-1)`\], \[1, -1\])

### md:append(\[1\], \[-1\], ?B1)

- md:append(\[1\], \[-1\], \[1, -1\])

### md:join(\[`all([1])`, `one(0)`\], ?N)

- md:join(\[`all([1])`, `one(0)`\], \[1, 0\])

### md:append(\[1\], \[0\], ?C1)

- md:append(\[1\], \[0\], \[1, 0\])

### md:join(\[`all([-1, 0])`, `one(2)`\], ?N)

- md:join(\[`all([-1, 0])`, `one(2)`\], \[-1, 0, 2\])

### md:list(\[-1, 0\])

Yes.

### md:join(\[`one(2)`\], ?D1)

- md:join(\[`one(2)`\], \[2\])

### md:append(\[-1, 0\], \[2\], ?E1)

- md:append(\[-1, 0\], \[2\], \[-1, 0, 2\])

### md:append(\[0\], \[2\], ?F1)

- md:append(\[0\], \[2\], \[0, 2\])

### md:append("\[\]", \[2\], ?G1)

- md:append("\[\]", \[2\], \[2\])

### md:join(\[`all([0, -1])`, `one(2)`\], ?N)

- md:join(\[`all([0, -1])`, `one(2)`\], \[0, -1, 2\])

### md:list(\[0, -1\])

Yes.

### md:append(\[0, -1\], \[2\], ?H1)

- md:append(\[0, -1\], \[2\], \[0, -1, 2\])

### md:append(\[-1\], \[2\], ?I1)

- md:append(\[-1\], \[2\], \[-1, 2\])

### md:join(\[`all([0, 0])`, `one(2)`\], ?N)

- md:join(\[`all([0, 0])`, `one(2)`\], \[0, 0, 2\])

### md:list(\[0, 0\])

Yes.

### md:append(\[0, 0\], \[2\], ?J1)

- md:append(\[0, 0\], \[2\], \[0, 0, 2\])

### md:join(\[`all([1, -2])`, `one(2)`\], ?N)

- md:join(\[`all([1, -2])`, `one(2)`\], \[1, -2, 2\])

### md:list(\[1, -2\])

Yes.

### md:append(\[1, -2\], \[2\], ?K1)

- md:append(\[1, -2\], \[2\], \[1, -2, 2\])

### md:append(\[-2\], \[2\], ?L1)

- md:append(\[-2\], \[2\], \[-2, 2\])

### md:join(\[`all([1, -1])`, `one(2)`\], ?N)

- md:join(\[`all([1, -1])`, `one(2)`\], \[1, -1, 2\])

### md:list(\[1, -1\])

Yes.

### md:append(\[1, -1\], \[2\], ?M1)

- md:append(\[1, -1\], \[2\], \[1, -1, 2\])

### md:join(\[`all([-1, 0, 2])`, `one(-2)`\], ?N)

- md:join(\[`all([-1, 0, 2])`, `one(-2)`\], \[-1, 0, 2, -2\])

### md:list(\[-1, 0, 2\])

Yes.

### md:append(\[-1, 0, 2\], \[-2\], ?N1)

- md:append(\[-1, 0, 2\], \[-2\], \[-1, 0, 2, -2\])

### md:append(\[0, 2\], \[-2\], ?O1)

- md:append(\[0, 2\], \[-2\], \[0, 2, -2\])

### md:append(\[2\], \[-2\], ?P1)

- md:append(\[2\], \[-2\], \[2, -2\])

### md:join(\[`all([-1, 0, 2])`, `one(-1)`\], ?N)

- md:join(\[`all([-1, 0, 2])`, `one(-1)`\], \[-1, 0, 2, -1\])

### md:append(\[-1, 0, 2\], \[-1\], ?Q1)

- md:append(\[-1, 0, 2\], \[-1\], \[-1, 0, 2, -1\])

### md:append(\[0, 2\], \[-1\], ?R1)

- md:append(\[0, 2\], \[-1\], \[0, 2, -1\])

### md:append(\[2\], \[-1\], ?S1)

- md:append(\[2\], \[-1\], \[2, -1\])

### md:join(\[`all([-1, 0, 2])`, `one(0)`\], ?N)

- md:join(\[`all([-1, 0, 2])`, `one(0)`\], \[-1, 0, 2, 0\])

### md:append(\[-1, 0, 2\], \[0\], ?T1)

- md:append(\[-1, 0, 2\], \[0\], \[-1, 0, 2, 0\])

### md:append(\[0, 2\], \[0\], ?U1)

- md:append(\[0, 2\], \[0\], \[0, 2, 0\])

### md:append(\[2\], \[0\], ?V1)

- md:append(\[2\], \[0\], \[2, 0\])

### md:join(\[`all([0, -1, 2])`, `one(-2)`\], ?N)

- md:join(\[`all([0, -1, 2])`, `one(-2)`\], \[0, -1, 2, -2\])

### md:list(\[0, -1, 2\])

Yes.

### md:append(\[0, -1, 2\], \[-2\], ?W1)

- md:append(\[0, -1, 2\], \[-2\], \[0, -1, 2, -2\])

### md:append(\[-1, 2\], \[-2\], ?X1)

- md:append(\[-1, 2\], \[-2\], \[-1, 2, -2\])

### md:join(\[`all([0, -1, 2])`, `one(-1)`\], ?N)

- md:join(\[`all([0, -1, 2])`, `one(-1)`\], \[0, -1, 2, -1\])

### md:append(\[0, -1, 2\], \[-1\], ?Y1)

- md:append(\[0, -1, 2\], \[-1\], \[0, -1, 2, -1\])

### md:append(\[-1, 2\], \[-1\], ?Z1)

- md:append(\[-1, 2\], \[-1\], \[-1, 2, -1\])

### md:join(\[`all([0, -1, 2])`, `one(0)`\], ?N)

- md:join(\[`all([0, -1, 2])`, `one(0)`\], \[0, -1, 2, 0\])

### md:append(\[0, -1, 2\], \[0\], ?A2)

- md:append(\[0, -1, 2\], \[0\], \[0, -1, 2, 0\])

### md:append(\[-1, 2\], \[0\], ?B2)

- md:append(\[-1, 2\], \[0\], \[-1, 2, 0\])

### md:join(\[`all([0, 0, 2])`, `one(-2)`\], ?N)

- md:join(\[`all([0, 0, 2])`, `one(-2)`\], \[0, 0, 2, -2\])

### md:list(\[0, 0, 2\])

Yes.

### md:append(\[0, 0, 2\], \[-2\], ?C2)

- md:append(\[0, 0, 2\], \[-2\], \[0, 0, 2, -2\])

### md:join(\[`all([0, 0, 2])`, `one(-1)`\], ?N)

- md:join(\[`all([0, 0, 2])`, `one(-1)`\], \[0, 0, 2, -1\])

### md:append(\[0, 0, 2\], \[-1\], ?D2)

- md:append(\[0, 0, 2\], \[-1\], \[0, 0, 2, -1\])

### md:join(\[`all([0, 0, 2])`, `one(0)`\], ?N)

- md:join(\[`all([0, 0, 2])`, `one(0)`\], \[0, 0, 2, 0\])

### md:append(\[0, 0, 2\], \[0\], ?E2)

- md:append(\[0, 0, 2\], \[0\], \[0, 0, 2, 0\])

### md:join(\[`all([1, -2, 2])`, `one(-2)`\], ?N)

- md:join(\[`all([1, -2, 2])`, `one(-2)`\], \[1, -2, 2, -2\])

### md:list(\[1, -2, 2\])

Yes.

### md:append(\[1, -2, 2\], \[-2\], ?F2)

- md:append(\[1, -2, 2\], \[-2\], \[1, -2, 2, -2\])

### md:append(\[-2, 2\], \[-2\], ?G2)

- md:append(\[-2, 2\], \[-2\], \[-2, 2, -2\])

### md:join(\[`all([1, -2, 2])`, `one(-1)`\], ?N)

- md:join(\[`all([1, -2, 2])`, `one(-1)`\], \[1, -2, 2, -1\])

### md:append(\[1, -2, 2\], \[-1\], ?H2)

- md:append(\[1, -2, 2\], \[-1\], \[1, -2, 2, -1\])

### md:append(\[-2, 2\], \[-1\], ?I2)

- md:append(\[-2, 2\], \[-1\], \[-2, 2, -1\])

### md:join(\[`all([1, -2, 2])`, `one(0)`\], ?N)

- md:join(\[`all([1, -2, 2])`, `one(0)`\], \[1, -2, 2, 0\])

### md:append(\[1, -2, 2\], \[0\], ?J2)

- md:append(\[1, -2, 2\], \[0\], \[1, -2, 2, 0\])

### md:append(\[-2, 2\], \[0\], ?K2)

- md:append(\[-2, 2\], \[0\], \[-2, 2, 0\])

### md:join(\[`all([1, -1, 2])`, `one(-2)`\], ?N)

- md:join(\[`all([1, -1, 2])`, `one(-2)`\], \[1, -1, 2, -2\])

### md:list(\[1, -1, 2\])

Yes.

### md:append(\[1, -1, 2\], \[-2\], ?L2)

- md:append(\[1, -1, 2\], \[-2\], \[1, -1, 2, -2\])

### md:join(\[`all([1, -1, 2])`, `one(-1)`\], ?N)

- md:join(\[`all([1, -1, 2])`, `one(-1)`\], \[1, -1, 2, -1\])

### md:append(\[1, -1, 2\], \[-1\], ?M2)

- md:append(\[1, -1, 2\], \[-1\], \[1, -1, 2, -1\])

### md:join(\[`all([1, -1, 2])`, `one(0)`\], ?N)

- md:join(\[`all([1, -1, 2])`, `one(0)`\], \[1, -1, 2, 0\])

### md:append(\[1, -1, 2\], \[0\], ?N2)

- md:append(\[1, -1, 2\], \[0\], \[1, -1, 2, 0\])

### check 1 holds(?O2, ?P2, ?Q2, ?R2, ?S2)

- check 1 holds(1, -2, 2, -1, 28)

### best(\[?T2, ?U2, ?V2, ?W2\], ?X2)

- best(\[1, -2, 2, -1\], 28)

### md:count("\[\]", ?Y2)

- md:count("\[\]", 0)

### check 1 fails(?Z2, ?A3, ?B3, ?C3, ?D3)

No answers.

### check 1 holds(1, -2, 2, -1, 28)

Yes.

### best(\[1, -2, 2, -1\], 28)

Yes.

### allowed(\[2, -2, 2, -2\], 23)

No.
