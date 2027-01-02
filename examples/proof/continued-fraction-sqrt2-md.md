# Proof in Logic Markdown

## Answers

### shown(?n, ?p, ?q, ?error)

- shown(10, 8119, 5741, -1)
- shown(15, 665857, 470832, 1)

### tops(?sum)

- tops(13859)

## Check results

### fraction(?n, ?p, ?q)

- [x] fraction(1, 3, 2)
- [x] fraction(0, 1, 1)
- [x] fraction(2, 7, 5)
- [x] fraction(3, 17, 12)
- [x] fraction(4, 41, 29)
- [x] fraction(5, 99, 70)
- [x] fraction(6, 239, 169)
- [x] fraction(7, 577, 408)
- [x] fraction(8, 1393, 985)
- [x] fraction(9, 3363, 2378)
- [x] fraction(10, 8119, 5741)
- [x] fraction(11, 19601, 13860)
- [x] fraction(12, 47321, 33461)
- [x] fraction(13, 114243, 80782)
- [x] fraction(14, 275807, 195025)
- [x] fraction(15, 665857, 470832)

## Steps

### question 1(10, 8119, 5741, -1)

Clause 10, line 52:

?n = 10, ?p = 8119, ?q = 5741, ?error = -1

- shown(10, 8119, 5741, -1)

### shown(10, 8119, 5741, -1)

Clause 7, line 35:

?n = 10, ?p = 8119, ?q = 5741, ?error = -1

- asked(10)
- fraction(10, 8119, 5741)
- ?p must be a number
- ?q must be a number
- -1 = 8119 \* 8119 - 2 \* 5741 \* 5741

### fraction(10, 8119, 5741)

Clause 6, line 31:

?n = 10, ?p = 8119, ?q = 5741, ?newP = 19601, ?newQ = 13860

- step(10, 8119, 5741, 19601, 13860)

### step(10, 8119, 5741, 19601, 13860)

Clause 5, line 22:

?n = 9, ?oldP = 3363, ?oldQ = 2378, ?p = 8119, ?q = 5741, ?last = 15, ?next = 10, ?newP = 19601, ?newQ = 13860

- step(9, 3363, 2378, 8119, 5741)
- last(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 10 = 9 + 1
- ?last must be a number or a date
- 10 \<= 15
- ?p must be a number
- ?oldP must be a number
- 19601 = 2 \* 8119 + 3363
- ?q must be a number
- ?oldQ must be a number
- 13860 = 2 \* 5741 + 2378

### step(9, 3363, 2378, 8119, 5741)

Clause 5, line 22:

?n = 8, ?oldP = 1393, ?oldQ = 985, ?p = 3363, ?q = 2378, ?last = 15, ?next = 9, ?newP = 8119, ?newQ = 5741

- step(8, 1393, 985, 3363, 2378)
- last(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 9 = 8 + 1
- ?last must be a number or a date
- 9 \<= 15
- ?p must be a number
- ?oldP must be a number
- 8119 = 2 \* 3363 + 1393
- ?q must be a number
- ?oldQ must be a number
- 5741 = 2 \* 2378 + 985

### step(8, 1393, 985, 3363, 2378)

Clause 5, line 22:

?n = 7, ?oldP = 577, ?oldQ = 408, ?p = 1393, ?q = 985, ?last = 15, ?next = 8, ?newP = 3363, ?newQ = 2378

- step(7, 577, 408, 1393, 985)
- last(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- ?last must be a number or a date
- 8 \<= 15
- ?p must be a number
- ?oldP must be a number
- 3363 = 2 \* 1393 + 577
- ?q must be a number
- ?oldQ must be a number
- 2378 = 2 \* 985 + 408

### step(7, 577, 408, 1393, 985)

Clause 5, line 22:

?n = 6, ?oldP = 239, ?oldQ = 169, ?p = 577, ?q = 408, ?last = 15, ?next = 7, ?newP = 1393, ?newQ = 985

- step(6, 239, 169, 577, 408)
- last(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- ?last must be a number or a date
- 7 \<= 15
- ?p must be a number
- ?oldP must be a number
- 1393 = 2 \* 577 + 239
- ?q must be a number
- ?oldQ must be a number
- 985 = 2 \* 408 + 169

### step(6, 239, 169, 577, 408)

Clause 5, line 22:

?n = 5, ?oldP = 99, ?oldQ = 70, ?p = 239, ?q = 169, ?last = 15, ?next = 6, ?newP = 577, ?newQ = 408

- step(5, 99, 70, 239, 169)
- last(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- ?last must be a number or a date
- 6 \<= 15
- ?p must be a number
- ?oldP must be a number
- 577 = 2 \* 239 + 99
- ?q must be a number
- ?oldQ must be a number
- 408 = 2 \* 169 + 70

### step(5, 99, 70, 239, 169)

Clause 5, line 22:

?n = 4, ?oldP = 41, ?oldQ = 29, ?p = 99, ?q = 70, ?last = 15, ?next = 5, ?newP = 239, ?newQ = 169

- step(4, 41, 29, 99, 70)
- last(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?last must be a number or a date
- 5 \<= 15
- ?p must be a number
- ?oldP must be a number
- 239 = 2 \* 99 + 41
- ?q must be a number
- ?oldQ must be a number
- 169 = 2 \* 70 + 29

### step(4, 41, 29, 99, 70)

Clause 5, line 22:

?n = 3, ?oldP = 17, ?oldQ = 12, ?p = 41, ?q = 29, ?last = 15, ?next = 4, ?newP = 99, ?newQ = 70

- step(3, 17, 12, 41, 29)
- last(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?last must be a number or a date
- 4 \<= 15
- ?p must be a number
- ?oldP must be a number
- 99 = 2 \* 41 + 17
- ?q must be a number
- ?oldQ must be a number
- 70 = 2 \* 29 + 12

### step(3, 17, 12, 41, 29)

Clause 5, line 22:

?n = 2, ?oldP = 7, ?oldQ = 5, ?p = 17, ?q = 12, ?last = 15, ?next = 3, ?newP = 41, ?newQ = 29

- step(2, 7, 5, 17, 12)
- last(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?last must be a number or a date
- 3 \<= 15
- ?p must be a number
- ?oldP must be a number
- 41 = 2 \* 17 + 7
- ?q must be a number
- ?oldQ must be a number
- 29 = 2 \* 12 + 5

### step(2, 7, 5, 17, 12)

Clause 5, line 22:

?n = 1, ?oldP = 3, ?oldQ = 2, ?p = 7, ?q = 5, ?last = 15, ?next = 2, ?newP = 17, ?newQ = 12

- step(1, 3, 2, 7, 5)
- last(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?last must be a number or a date
- 2 \<= 15
- ?p must be a number
- ?oldP must be a number
- 17 = 2 \* 7 + 3
- ?q must be a number
- ?oldQ must be a number
- 12 = 2 \* 5 + 2

### step(1, 3, 2, 7, 5)

Clause 5, line 22:

?n = 0, ?oldP = 1, ?oldQ = 1, ?p = 3, ?q = 2, ?last = 15, ?next = 1, ?newP = 7, ?newQ = 5

- step(0, 1, 1, 3, 2)
- last(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?last must be a number or a date
- 1 \<= 15
- ?p must be a number
- ?oldP must be a number
- 7 = 2 \* 3 + 1
- ?q must be a number
- ?oldQ must be a number
- 5 = 2 \* 2 + 1

### step(0, 1, 1, 3, 2)

Clause 1, line 12.

### question 1(15, 665857, 470832, 1)

Clause 10, line 52:

?n = 15, ?p = 665857, ?q = 470832, ?error = 1

- shown(15, 665857, 470832, 1)

### shown(15, 665857, 470832, 1)

Clause 7, line 35:

?n = 15, ?p = 665857, ?q = 470832, ?error = 1

- asked(15)
- fraction(15, 665857, 470832)
- ?p must be a number
- ?q must be a number
- 1 = 665857 \* 665857 - 2 \* 470832 \* 470832

### fraction(15, 665857, 470832)

Clause 6, line 31:

?n = 15, ?p = 665857, ?q = 470832, ?newP = 1607521, ?newQ = 1136689

- step(15, 665857, 470832, 1607521, 1136689)

### step(15, 665857, 470832, 1607521, 1136689)

Clause 5, line 22:

?n = 14, ?oldP = 275807, ?oldQ = 195025, ?p = 665857, ?q = 470832, ?last = 15, ?next = 15, ?newP = 1607521, ?newQ = 1136689

- step(14, 275807, 195025, 665857, 470832)
- last(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 15 = 14 + 1
- ?last must be a number or a date
- 15 \<= 15
- ?p must be a number
- ?oldP must be a number
- 1607521 = 2 \* 665857 + 275807
- ?q must be a number
- ?oldQ must be a number
- 1136689 = 2 \* 470832 + 195025

### step(14, 275807, 195025, 665857, 470832)

Clause 5, line 22:

?n = 13, ?oldP = 114243, ?oldQ = 80782, ?p = 275807, ?q = 195025, ?last = 15, ?next = 14, ?newP = 665857, ?newQ = 470832

- step(13, 114243, 80782, 275807, 195025)
- last(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 14 = 13 + 1
- ?last must be a number or a date
- 14 \<= 15
- ?p must be a number
- ?oldP must be a number
- 665857 = 2 \* 275807 + 114243
- ?q must be a number
- ?oldQ must be a number
- 470832 = 2 \* 195025 + 80782

### step(13, 114243, 80782, 275807, 195025)

Clause 5, line 22:

?n = 12, ?oldP = 47321, ?oldQ = 33461, ?p = 114243, ?q = 80782, ?last = 15, ?next = 13, ?newP = 275807, ?newQ = 195025

- step(12, 47321, 33461, 114243, 80782)
- last(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 13 = 12 + 1
- ?last must be a number or a date
- 13 \<= 15
- ?p must be a number
- ?oldP must be a number
- 275807 = 2 \* 114243 + 47321
- ?q must be a number
- ?oldQ must be a number
- 195025 = 2 \* 80782 + 33461

### step(12, 47321, 33461, 114243, 80782)

Clause 5, line 22:

?n = 11, ?oldP = 19601, ?oldQ = 13860, ?p = 47321, ?q = 33461, ?last = 15, ?next = 12, ?newP = 114243, ?newQ = 80782

- step(11, 19601, 13860, 47321, 33461)
- last(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 12 = 11 + 1
- ?last must be a number or a date
- 12 \<= 15
- ?p must be a number
- ?oldP must be a number
- 114243 = 2 \* 47321 + 19601
- ?q must be a number
- ?oldQ must be a number
- 80782 = 2 \* 33461 + 13860

### step(11, 19601, 13860, 47321, 33461)

Clause 5, line 22:

?n = 10, ?oldP = 8119, ?oldQ = 5741, ?p = 19601, ?q = 13860, ?last = 15, ?next = 11, ?newP = 47321, ?newQ = 33461

- step(10, 8119, 5741, 19601, 13860)
- last(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 11 = 10 + 1
- ?last must be a number or a date
- 11 \<= 15
- ?p must be a number
- ?oldP must be a number
- 47321 = 2 \* 19601 + 8119
- ?q must be a number
- ?oldQ must be a number
- 33461 = 2 \* 13860 + 5741

### fraction(1, 3, 2)

Clause 6, line 31:

?n = 1, ?p = 3, ?q = 2, ?newP = 7, ?newQ = 5

- step(1, 3, 2, 7, 5)

### fraction(0, 1, 1)

Clause 6, line 31:

?n = 0, ?p = 1, ?q = 1, ?newP = 3, ?newQ = 2

- step(0, 1, 1, 3, 2)

### fraction(2, 7, 5)

Clause 6, line 31:

?n = 2, ?p = 7, ?q = 5, ?newP = 17, ?newQ = 12

- step(2, 7, 5, 17, 12)

### fraction(3, 17, 12)

Clause 6, line 31:

?n = 3, ?p = 17, ?q = 12, ?newP = 41, ?newQ = 29

- step(3, 17, 12, 41, 29)

### fraction(4, 41, 29)

Clause 6, line 31:

?n = 4, ?p = 41, ?q = 29, ?newP = 99, ?newQ = 70

- step(4, 41, 29, 99, 70)

### fraction(5, 99, 70)

Clause 6, line 31:

?n = 5, ?p = 99, ?q = 70, ?newP = 239, ?newQ = 169

- step(5, 99, 70, 239, 169)

### fraction(6, 239, 169)

Clause 6, line 31:

?n = 6, ?p = 239, ?q = 169, ?newP = 577, ?newQ = 408

- step(6, 239, 169, 577, 408)

### fraction(7, 577, 408)

Clause 6, line 31:

?n = 7, ?p = 577, ?q = 408, ?newP = 1393, ?newQ = 985

- step(7, 577, 408, 1393, 985)

### fraction(8, 1393, 985)

Clause 6, line 31:

?n = 8, ?p = 1393, ?q = 985, ?newP = 3363, ?newQ = 2378

- step(8, 1393, 985, 3363, 2378)

### fraction(9, 3363, 2378)

Clause 6, line 31:

?n = 9, ?p = 3363, ?q = 2378, ?newP = 8119, ?newQ = 5741

- step(9, 3363, 2378, 8119, 5741)

### fraction(11, 19601, 13860)

Clause 6, line 31:

?n = 11, ?p = 19601, ?q = 13860, ?newP = 47321, ?newQ = 33461

- step(11, 19601, 13860, 47321, 33461)

### fraction(12, 47321, 33461)

Clause 6, line 31:

?n = 12, ?p = 47321, ?q = 33461, ?newP = 114243, ?newQ = 80782

- step(12, 47321, 33461, 114243, 80782)

### fraction(13, 114243, 80782)

Clause 6, line 31:

?n = 13, ?p = 114243, ?q = 80782, ?newP = 275807, ?newQ = 195025

- step(13, 114243, 80782, 275807, 195025)

### fraction(14, 275807, 195025)

Clause 6, line 31:

?n = 14, ?p = 275807, ?q = 195025, ?newP = 665857, ?newQ = 470832

- step(14, 275807, 195025, 665857, 470832)

### question 2(13859)

Clause 12, line 53:

?sum = 13859

- tops(13859)

### tops(13859)

Clause 9, line 46:

?p = ?A, ?n = ?B, `List0` = \[1, 3, 7, 17, 41, 99, 239, 577, 1393, 3363, 8119\], ?sum = 13859

- every ?A for early(?B, ?A), ?p must be a number: \[1, 3, 7, 17, 41, 99, 239, 577, 1393, 3363, 8119\]
- 13859 = sum(\[1, 3, 7, 17, 41, 99, 239, 577, 1393, 3363, 8119\])

### 13859 = sum(\[1, 3, 7, 17, 41, 99, 239, 577, 1393, 3363, 8119\])

Clause 201:

`L` = \[1, 3, 7, 17, 41, 99, 239, 577, 1393, 3363, 8119\], `N` = 13859

- md:added(\[1, 3, 7, 17, 41, 99, 239, 577, 1393, 3363, 8119\], 0, none, 13859)

### early(1, 3)

Clause 8, line 41:

?n = 1, ?p = 3, ?q = 2

- fraction(1, 3, 2)
- ?n must be a number or a date
- 1 \<= 10

### early(0, 1)

Clause 8, line 41:

?n = 0, ?p = 1, ?q = 1

- fraction(0, 1, 1)
- ?n must be a number or a date
- 0 \<= 10

### early(2, 7)

Clause 8, line 41:

?n = 2, ?p = 7, ?q = 5

- fraction(2, 7, 5)
- ?n must be a number or a date
- 2 \<= 10

### early(3, 17)

Clause 8, line 41:

?n = 3, ?p = 17, ?q = 12

- fraction(3, 17, 12)
- ?n must be a number or a date
- 3 \<= 10

### early(4, 41)

Clause 8, line 41:

?n = 4, ?p = 41, ?q = 29

- fraction(4, 41, 29)
- ?n must be a number or a date
- 4 \<= 10

### early(5, 99)

Clause 8, line 41:

?n = 5, ?p = 99, ?q = 70

- fraction(5, 99, 70)
- ?n must be a number or a date
- 5 \<= 10

### early(6, 239)

Clause 8, line 41:

?n = 6, ?p = 239, ?q = 169

- fraction(6, 239, 169)
- ?n must be a number or a date
- 6 \<= 10

### early(7, 577)

Clause 8, line 41:

?n = 7, ?p = 577, ?q = 408

- fraction(7, 577, 408)
- ?n must be a number or a date
- 7 \<= 10

### early(8, 1393)

Clause 8, line 41:

?n = 8, ?p = 1393, ?q = 985

- fraction(8, 1393, 985)
- ?n must be a number or a date
- 8 \<= 10

### early(9, 3363)

Clause 8, line 41:

?n = 9, ?p = 3363, ?q = 2378

- fraction(9, 3363, 2378)
- ?n must be a number or a date
- 9 \<= 10

### early(10, 8119)

Clause 8, line 41:

?n = 10, ?p = 8119, ?q = 5741

- fraction(10, 8119, 5741)
- ?n must be a number or a date
- 10 \<= 10

### check 1 holds(1, 3, 2)

Clause 14, line 59:

?n = 1, ?p = 3, ?q = 2, ?last = 15

- fraction(1, 3, 2)
- last(15)
- ?n must be a number or a date
- ?last must be a number or a date
- 1 \<= 15
- ?p must be a number
- ?q must be a number
- ?n must be a number
- 3 \* 3 - 2 \* 2 \* 2 = 2 \* mod(1, 2) - 1

### check 1 holds(0, 1, 1)

Clause 14, line 59:

?n = 0, ?p = 1, ?q = 1, ?last = 15

- fraction(0, 1, 1)
- last(15)
- ?n must be a number or a date
- ?last must be a number or a date
- 0 \<= 15
- ?p must be a number
- ?q must be a number
- ?n must be a number
- 1 \* 1 - 2 \* 1 \* 1 = 2 \* mod(0, 2) - 1

### check 1 holds(2, 7, 5)

Clause 14, line 59:

?n = 2, ?p = 7, ?q = 5, ?last = 15

- fraction(2, 7, 5)
- last(15)
- ?n must be a number or a date
- ?last must be a number or a date
- 2 \<= 15
- ?p must be a number
- ?q must be a number
- ?n must be a number
- 7 \* 7 - 2 \* 5 \* 5 = 2 \* mod(2, 2) - 1

### check 1 holds(3, 17, 12)

Clause 14, line 59:

?n = 3, ?p = 17, ?q = 12, ?last = 15

- fraction(3, 17, 12)
- last(15)
- ?n must be a number or a date
- ?last must be a number or a date
- 3 \<= 15
- ?p must be a number
- ?q must be a number
- ?n must be a number
- 17 \* 17 - 2 \* 12 \* 12 = 2 \* mod(3, 2) - 1

### check 1 holds(4, 41, 29)

Clause 14, line 59:

?n = 4, ?p = 41, ?q = 29, ?last = 15

- fraction(4, 41, 29)
- last(15)
- ?n must be a number or a date
- ?last must be a number or a date
- 4 \<= 15
- ?p must be a number
- ?q must be a number
- ?n must be a number
- 41 \* 41 - 2 \* 29 \* 29 = 2 \* mod(4, 2) - 1

### check 1 holds(5, 99, 70)

Clause 14, line 59:

?n = 5, ?p = 99, ?q = 70, ?last = 15

- fraction(5, 99, 70)
- last(15)
- ?n must be a number or a date
- ?last must be a number or a date
- 5 \<= 15
- ?p must be a number
- ?q must be a number
- ?n must be a number
- 99 \* 99 - 2 \* 70 \* 70 = 2 \* mod(5, 2) - 1

### check 1 holds(6, 239, 169)

Clause 14, line 59:

?n = 6, ?p = 239, ?q = 169, ?last = 15

- fraction(6, 239, 169)
- last(15)
- ?n must be a number or a date
- ?last must be a number or a date
- 6 \<= 15
- ?p must be a number
- ?q must be a number
- ?n must be a number
- 239 \* 239 - 2 \* 169 \* 169 = 2 \* mod(6, 2) - 1

### check 1 holds(7, 577, 408)

Clause 14, line 59:

?n = 7, ?p = 577, ?q = 408, ?last = 15

- fraction(7, 577, 408)
- last(15)
- ?n must be a number or a date
- ?last must be a number or a date
- 7 \<= 15
- ?p must be a number
- ?q must be a number
- ?n must be a number
- 577 \* 577 - 2 \* 408 \* 408 = 2 \* mod(7, 2) - 1

### check 1 holds(8, 1393, 985)

Clause 14, line 59:

?n = 8, ?p = 1393, ?q = 985, ?last = 15

- fraction(8, 1393, 985)
- last(15)
- ?n must be a number or a date
- ?last must be a number or a date
- 8 \<= 15
- ?p must be a number
- ?q must be a number
- ?n must be a number
- 1393 \* 1393 - 2 \* 985 \* 985 = 2 \* mod(8, 2) - 1

### check 1 holds(9, 3363, 2378)

Clause 14, line 59:

?n = 9, ?p = 3363, ?q = 2378, ?last = 15

- fraction(9, 3363, 2378)
- last(15)
- ?n must be a number or a date
- ?last must be a number or a date
- 9 \<= 15
- ?p must be a number
- ?q must be a number
- ?n must be a number
- 3363 \* 3363 - 2 \* 2378 \* 2378 = 2 \* mod(9, 2) - 1

### check 1 holds(10, 8119, 5741)

Clause 14, line 59:

?n = 10, ?p = 8119, ?q = 5741, ?last = 15

- fraction(10, 8119, 5741)
- last(15)
- ?n must be a number or a date
- ?last must be a number or a date
- 10 \<= 15
- ?p must be a number
- ?q must be a number
- ?n must be a number
- 8119 \* 8119 - 2 \* 5741 \* 5741 = 2 \* mod(10, 2) - 1

### check 1 holds(11, 19601, 13860)

Clause 14, line 59:

?n = 11, ?p = 19601, ?q = 13860, ?last = 15

- fraction(11, 19601, 13860)
- last(15)
- ?n must be a number or a date
- ?last must be a number or a date
- 11 \<= 15
- ?p must be a number
- ?q must be a number
- ?n must be a number
- 19601 \* 19601 - 2 \* 13860 \* 13860 = 2 \* mod(11, 2) - 1

### check 1 holds(12, 47321, 33461)

Clause 14, line 59:

?n = 12, ?p = 47321, ?q = 33461, ?last = 15

- fraction(12, 47321, 33461)
- last(15)
- ?n must be a number or a date
- ?last must be a number or a date
- 12 \<= 15
- ?p must be a number
- ?q must be a number
- ?n must be a number
- 47321 \* 47321 - 2 \* 33461 \* 33461 = 2 \* mod(12, 2) - 1

### check 1 holds(13, 114243, 80782)

Clause 14, line 59:

?n = 13, ?p = 114243, ?q = 80782, ?last = 15

- fraction(13, 114243, 80782)
- last(15)
- ?n must be a number or a date
- ?last must be a number or a date
- 13 \<= 15
- ?p must be a number
- ?q must be a number
- ?n must be a number
- 114243 \* 114243 - 2 \* 80782 \* 80782 = 2 \* mod(13, 2) - 1

### check 1 holds(14, 275807, 195025)

Clause 14, line 59:

?n = 14, ?p = 275807, ?q = 195025, ?last = 15

- fraction(14, 275807, 195025)
- last(15)
- ?n must be a number or a date
- ?last must be a number or a date
- 14 \<= 15
- ?p must be a number
- ?q must be a number
- ?n must be a number
- 275807 \* 275807 - 2 \* 195025 \* 195025 = 2 \* mod(14, 2) - 1

### check 1 holds(15, 665857, 470832)

Clause 14, line 59:

?n = 15, ?p = 665857, ?q = 470832, ?last = 15

- fraction(15, 665857, 470832)
- last(15)
- ?n must be a number or a date
- ?last must be a number or a date
- 15 \<= 15
- ?p must be a number
- ?q must be a number
- ?n must be a number
- 665857 \* 665857 - 2 \* 470832 \* 470832 = 2 \* mod(15, 2) - 1

## Derived facts

### question 1(?C, ?D, ?E, ?F)

- question 1(10, 8119, 5741, -1)
- question 1(15, 665857, 470832, 1)

### shown(?C, ?D, ?E, ?F)

- shown(10, 8119, 5741, -1)
- shown(15, 665857, 470832, 1)

### fraction(?C, ?D, ?E)

- fraction(1, 3, 2)
- fraction(0, 1, 1)
- fraction(2, 7, 5)
- fraction(3, 17, 12)
- fraction(4, 41, 29)
- fraction(5, 99, 70)
- fraction(6, 239, 169)
- fraction(7, 577, 408)
- fraction(8, 1393, 985)
- fraction(9, 3363, 2378)
- fraction(10, 8119, 5741)
- fraction(11, 19601, 13860)
- fraction(12, 47321, 33461)
- fraction(13, 114243, 80782)
- fraction(14, 275807, 195025)
- fraction(15, 665857, 470832)

### step(?C, ?D, ?E, ?F, ?G)

- step(1, 3, 2, 7, 5)
- step(2, 7, 5, 17, 12)
- step(3, 17, 12, 41, 29)
- step(4, 41, 29, 99, 70)
- step(5, 99, 70, 239, 169)
- step(6, 239, 169, 577, 408)
- step(7, 577, 408, 1393, 985)
- step(8, 1393, 985, 3363, 2378)
- step(9, 3363, 2378, 8119, 5741)
- step(10, 8119, 5741, 19601, 13860)
- step(11, 19601, 13860, 47321, 33461)
- step(12, 47321, 33461, 114243, 80782)
- step(13, 114243, 80782, 275807, 195025)
- step(14, 275807, 195025, 665857, 470832)
- step(15, 665857, 470832, 1607521, 1136689)

### question 2(?C)

- question 2(13859)

### tops(?C)

- tops(13859)

### early(?C, ?D)

- early(1, 3)
- early(0, 1)
- early(2, 7)
- early(3, 17)
- early(4, 41)
- early(5, 99)
- early(6, 239)
- early(7, 577)
- early(8, 1393)
- early(9, 3363)
- early(10, 8119)

### check 1 holds(?C, ?D, ?E)

- check 1 holds(1, 3, 2)
- check 1 holds(0, 1, 1)
- check 1 holds(2, 7, 5)
- check 1 holds(3, 17, 12)
- check 1 holds(4, 41, 29)
- check 1 holds(5, 99, 70)
- check 1 holds(6, 239, 169)
- check 1 holds(7, 577, 408)
- check 1 holds(8, 1393, 985)
- check 1 holds(9, 3363, 2378)
- check 1 holds(10, 8119, 5741)
- check 1 holds(11, 19601, 13860)
- check 1 holds(12, 47321, 33461)
- check 1 holds(13, 114243, 80782)
- check 1 holds(14, 275807, 195025)
- check 1 holds(15, 665857, 470832)

### check 1 fails(?C, ?D, ?E)

No answers.

## Calls

### question 1(?A, ?B, ?C, ?D)

- question 1(10, 8119, 5741, -1)
- question 1(15, 665857, 470832, 1)

### shown(?E, ?F, ?G, ?H)

- shown(10, 8119, 5741, -1)
- shown(15, 665857, 470832, 1)

### fraction(10, ?I, ?J)

- fraction(10, 8119, 5741)

### md:number(8119)

Yes.

### md:number(5741)

Yes.

### md:is(?K, md:native(`sub(mul(8119, 8119), mul(mul(2, 5741), 5741))`, \[8119, 5741\]))

- md:is(-1, md:native(`sub(mul(8119, 8119), mul(mul(2, 5741), 5741))`, \[8119, 5741\]))

### md:eval(md:native(`sub(mul(8119, 8119), mul(mul(2, 5741), 5741))`, \[8119, 5741\]), ?L)

- md:eval(md:native(`sub(mul(8119, 8119), mul(mul(2, 5741), 5741))`, \[8119, 5741\]), -1)

### md:all\_native(\[8119, 5741\])

Yes.

### md:all\_native("\[\]")

Yes.

### fraction(15, ?I, ?J)

- fraction(15, 665857, 470832)

### md:number(665857)

Yes.

### md:number(470832)

Yes.

### md:is(?K, md:native(`sub(mul(665857, 665857), mul(mul(2, 470832), 470832))`, \[665857, 470832\]))

- md:is(1, md:native(`sub(mul(665857, 665857), mul(mul(2, 470832), 470832))`, \[665857, 470832\]))

### md:eval(md:native(`sub(mul(665857, 665857), mul(mul(2, 470832), 470832))`, \[665857, 470832\]), ?M)

- md:eval(md:native(`sub(mul(665857, 665857), mul(mul(2, 470832), 470832))`, \[665857, 470832\]), 1)

### md:all\_native(\[665857, 470832\])

Yes.

### step(?N, ?O, ?P, ?Q, ?R)

- step(1, 3, 2, 7, 5)
- step(2, 7, 5, 17, 12)
- step(3, 17, 12, 41, 29)
- step(4, 41, 29, 99, 70)
- step(5, 99, 70, 239, 169)
- step(6, 239, 169, 577, 408)
- step(7, 577, 408, 1393, 985)
- step(8, 1393, 985, 3363, 2378)
- step(9, 3363, 2378, 8119, 5741)
- step(10, 8119, 5741, 19601, 13860)
- step(11, 19601, 13860, 47321, 33461)
- step(12, 47321, 33461, 114243, 80782)
- step(13, 114243, 80782, 275807, 195025)
- step(14, 275807, 195025, 665857, 470832)
- step(15, 665857, 470832, 1607521, 1136689)
- step(0, 1, 1, 3, 2)

### md:number(1)

Yes.

### md:is(?S, md:native(`add(1, 1)`, \[1\]))

- md:is(2, md:native(`add(1, 1)`, \[1\]))

### md:eval(md:native(`add(1, 1)`, \[1\]), ?T)

- md:eval(md:native(`add(1, 1)`, \[1\]), 2)

### md:all\_native(\[1\])

Yes.

### md:ordered(15)

Yes.

### md:number(15)

Yes.

### md:compare(le, 2, 15)

Yes.

### md:order(2, 15, ?U)

- md:order(2, 15, "\<")

### md:srl\_compare(2, 15, ?V)

- md:srl\_compare(2, 15, "\<")

### md:number(7)

Yes.

### md:number(3)

Yes.

### md:is(?W, md:native(`add(mul(2, 7), 3)`, \[7, 3\]))

- md:is(17, md:native(`add(mul(2, 7), 3)`, \[7, 3\]))

### md:eval(md:native(`add(mul(2, 7), 3)`, \[7, 3\]), ?X)

- md:eval(md:native(`add(mul(2, 7), 3)`, \[7, 3\]), 17)

### md:all\_native(\[7, 3\])

Yes.

### md:number(5)

Yes.

### md:number(2)

Yes.

### md:is(?Y, md:native(`add(mul(2, 5), 2)`, \[5, 2\]))

- md:is(12, md:native(`add(mul(2, 5), 2)`, \[5, 2\]))

### md:eval(md:native(`add(mul(2, 5), 2)`, \[5, 2\]), ?Z)

- md:eval(md:native(`add(mul(2, 5), 2)`, \[5, 2\]), 12)

### md:all\_native(\[5, 2\])

Yes.

### md:is(?S, md:native(`add(2, 1)`, \[2\]))

- md:is(3, md:native(`add(2, 1)`, \[2\]))

### md:eval(md:native(`add(2, 1)`, \[2\]), ?A1)

- md:eval(md:native(`add(2, 1)`, \[2\]), 3)

### md:all\_native(\[2\])

Yes.

### md:compare(le, 3, 15)

Yes.

### md:order(3, 15, ?B1)

- md:order(3, 15, "\<")

### md:srl\_compare(3, 15, ?C1)

- md:srl\_compare(3, 15, "\<")

### md:number(17)

Yes.

### md:is(?W, md:native(`add(mul(2, 17), 7)`, \[17, 7\]))

- md:is(41, md:native(`add(mul(2, 17), 7)`, \[17, 7\]))

### md:eval(md:native(`add(mul(2, 17), 7)`, \[17, 7\]), ?D1)

- md:eval(md:native(`add(mul(2, 17), 7)`, \[17, 7\]), 41)

### md:all\_native(\[17, 7\])

Yes.

### md:number(12)

Yes.

### md:is(?Y, md:native(`add(mul(2, 12), 5)`, \[12, 5\]))

- md:is(29, md:native(`add(mul(2, 12), 5)`, \[12, 5\]))

### md:eval(md:native(`add(mul(2, 12), 5)`, \[12, 5\]), ?E1)

- md:eval(md:native(`add(mul(2, 12), 5)`, \[12, 5\]), 29)

### md:all\_native(\[12, 5\])

Yes.

### md:is(?S, md:native(`add(3, 1)`, \[3\]))

- md:is(4, md:native(`add(3, 1)`, \[3\]))

### md:eval(md:native(`add(3, 1)`, \[3\]), ?F1)

- md:eval(md:native(`add(3, 1)`, \[3\]), 4)

### md:all\_native(\[3\])

Yes.

### md:compare(le, 4, 15)

Yes.

### md:order(4, 15, ?G1)

- md:order(4, 15, "\<")

### md:srl\_compare(4, 15, ?H1)

- md:srl\_compare(4, 15, "\<")

### md:number(41)

Yes.

### md:is(?W, md:native(`add(mul(2, 41), 17)`, \[41, 17\]))

- md:is(99, md:native(`add(mul(2, 41), 17)`, \[41, 17\]))

### md:eval(md:native(`add(mul(2, 41), 17)`, \[41, 17\]), ?I1)

- md:eval(md:native(`add(mul(2, 41), 17)`, \[41, 17\]), 99)

### md:all\_native(\[41, 17\])

Yes.

### md:number(29)

Yes.

### md:is(?Y, md:native(`add(mul(2, 29), 12)`, \[29, 12\]))

- md:is(70, md:native(`add(mul(2, 29), 12)`, \[29, 12\]))

### md:eval(md:native(`add(mul(2, 29), 12)`, \[29, 12\]), ?J1)

- md:eval(md:native(`add(mul(2, 29), 12)`, \[29, 12\]), 70)

### md:all\_native(\[29, 12\])

Yes.

### md:number(4)

Yes.

### md:is(?S, md:native(`add(4, 1)`, \[4\]))

- md:is(5, md:native(`add(4, 1)`, \[4\]))

### md:eval(md:native(`add(4, 1)`, \[4\]), ?K1)

- md:eval(md:native(`add(4, 1)`, \[4\]), 5)

### md:all\_native(\[4\])

Yes.

### md:compare(le, 5, 15)

Yes.

### md:order(5, 15, ?L1)

- md:order(5, 15, "\<")

### md:srl\_compare(5, 15, ?M1)

- md:srl\_compare(5, 15, "\<")

### md:number(99)

Yes.

### md:is(?W, md:native(`add(mul(2, 99), 41)`, \[99, 41\]))

- md:is(239, md:native(`add(mul(2, 99), 41)`, \[99, 41\]))

### md:eval(md:native(`add(mul(2, 99), 41)`, \[99, 41\]), ?N1)

- md:eval(md:native(`add(mul(2, 99), 41)`, \[99, 41\]), 239)

### md:all\_native(\[99, 41\])

Yes.

### md:number(70)

Yes.

### md:is(?Y, md:native(`add(mul(2, 70), 29)`, \[70, 29\]))

- md:is(169, md:native(`add(mul(2, 70), 29)`, \[70, 29\]))

### md:eval(md:native(`add(mul(2, 70), 29)`, \[70, 29\]), ?O1)

- md:eval(md:native(`add(mul(2, 70), 29)`, \[70, 29\]), 169)

### md:all\_native(\[70, 29\])

Yes.

### md:is(?S, md:native(`add(5, 1)`, \[5\]))

- md:is(6, md:native(`add(5, 1)`, \[5\]))

### md:eval(md:native(`add(5, 1)`, \[5\]), ?P1)

- md:eval(md:native(`add(5, 1)`, \[5\]), 6)

### md:all\_native(\[5\])

Yes.

### md:compare(le, 6, 15)

Yes.

### md:order(6, 15, ?Q1)

- md:order(6, 15, "\<")

### md:srl\_compare(6, 15, ?R1)

- md:srl\_compare(6, 15, "\<")

### md:number(239)

Yes.

### md:is(?W, md:native(`add(mul(2, 239), 99)`, \[239, 99\]))

- md:is(577, md:native(`add(mul(2, 239), 99)`, \[239, 99\]))

### md:eval(md:native(`add(mul(2, 239), 99)`, \[239, 99\]), ?S1)

- md:eval(md:native(`add(mul(2, 239), 99)`, \[239, 99\]), 577)

### md:all\_native(\[239, 99\])

Yes.

### md:number(169)

Yes.

### md:is(?Y, md:native(`add(mul(2, 169), 70)`, \[169, 70\]))

- md:is(408, md:native(`add(mul(2, 169), 70)`, \[169, 70\]))

### md:eval(md:native(`add(mul(2, 169), 70)`, \[169, 70\]), ?T1)

- md:eval(md:native(`add(mul(2, 169), 70)`, \[169, 70\]), 408)

### md:all\_native(\[169, 70\])

Yes.

### md:number(6)

Yes.

### md:is(?S, md:native(`add(6, 1)`, \[6\]))

- md:is(7, md:native(`add(6, 1)`, \[6\]))

### md:eval(md:native(`add(6, 1)`, \[6\]), ?U1)

- md:eval(md:native(`add(6, 1)`, \[6\]), 7)

### md:all\_native(\[6\])

Yes.

### md:compare(le, 7, 15)

Yes.

### md:order(7, 15, ?V1)

- md:order(7, 15, "\<")

### md:srl\_compare(7, 15, ?W1)

- md:srl\_compare(7, 15, "\<")

### md:number(577)

Yes.

### md:is(?W, md:native(`add(mul(2, 577), 239)`, \[577, 239\]))

- md:is(1393, md:native(`add(mul(2, 577), 239)`, \[577, 239\]))

### md:eval(md:native(`add(mul(2, 577), 239)`, \[577, 239\]), ?X1)

- md:eval(md:native(`add(mul(2, 577), 239)`, \[577, 239\]), 1393)

### md:all\_native(\[577, 239\])

Yes.

### md:number(408)

Yes.

### md:is(?Y, md:native(`add(mul(2, 408), 169)`, \[408, 169\]))

- md:is(985, md:native(`add(mul(2, 408), 169)`, \[408, 169\]))

### md:eval(md:native(`add(mul(2, 408), 169)`, \[408, 169\]), ?Y1)

- md:eval(md:native(`add(mul(2, 408), 169)`, \[408, 169\]), 985)

### md:all\_native(\[408, 169\])

Yes.

### md:is(?S, md:native(`add(7, 1)`, \[7\]))

- md:is(8, md:native(`add(7, 1)`, \[7\]))

### md:eval(md:native(`add(7, 1)`, \[7\]), ?Z1)

- md:eval(md:native(`add(7, 1)`, \[7\]), 8)

### md:all\_native(\[7\])

Yes.

### md:compare(le, 8, 15)

Yes.

### md:order(8, 15, ?A2)

- md:order(8, 15, "\<")

### md:srl\_compare(8, 15, ?B2)

- md:srl\_compare(8, 15, "\<")

### md:number(1393)

Yes.

### md:is(?W, md:native(`add(mul(2, 1393), 577)`, \[1393, 577\]))

- md:is(3363, md:native(`add(mul(2, 1393), 577)`, \[1393, 577\]))

### md:eval(md:native(`add(mul(2, 1393), 577)`, \[1393, 577\]), ?C2)

- md:eval(md:native(`add(mul(2, 1393), 577)`, \[1393, 577\]), 3363)

### md:all\_native(\[1393, 577\])

Yes.

### md:number(985)

Yes.

### md:is(?Y, md:native(`add(mul(2, 985), 408)`, \[985, 408\]))

- md:is(2378, md:native(`add(mul(2, 985), 408)`, \[985, 408\]))

### md:eval(md:native(`add(mul(2, 985), 408)`, \[985, 408\]), ?D2)

- md:eval(md:native(`add(mul(2, 985), 408)`, \[985, 408\]), 2378)

### md:all\_native(\[985, 408\])

Yes.

### md:number(8)

Yes.

### md:is(?S, md:native(`add(8, 1)`, \[8\]))

- md:is(9, md:native(`add(8, 1)`, \[8\]))

### md:eval(md:native(`add(8, 1)`, \[8\]), ?E2)

- md:eval(md:native(`add(8, 1)`, \[8\]), 9)

### md:all\_native(\[8\])

Yes.

### md:compare(le, 9, 15)

Yes.

### md:order(9, 15, ?F2)

- md:order(9, 15, "\<")

### md:srl\_compare(9, 15, ?G2)

- md:srl\_compare(9, 15, "\<")

### md:number(3363)

Yes.

### md:is(?W, md:native(`add(mul(2, 3363), 1393)`, \[3363, 1393\]))

- md:is(8119, md:native(`add(mul(2, 3363), 1393)`, \[3363, 1393\]))

### md:eval(md:native(`add(mul(2, 3363), 1393)`, \[3363, 1393\]), ?H2)

- md:eval(md:native(`add(mul(2, 3363), 1393)`, \[3363, 1393\]), 8119)

### md:all\_native(\[3363, 1393\])

Yes.

### md:number(2378)

Yes.

### md:is(?Y, md:native(`add(mul(2, 2378), 985)`, \[2378, 985\]))

- md:is(5741, md:native(`add(mul(2, 2378), 985)`, \[2378, 985\]))

### md:eval(md:native(`add(mul(2, 2378), 985)`, \[2378, 985\]), ?I2)

- md:eval(md:native(`add(mul(2, 2378), 985)`, \[2378, 985\]), 5741)

### md:all\_native(\[2378, 985\])

Yes.

### md:number(9)

Yes.

### md:is(?S, md:native(`add(9, 1)`, \[9\]))

- md:is(10, md:native(`add(9, 1)`, \[9\]))

### md:eval(md:native(`add(9, 1)`, \[9\]), ?J2)

- md:eval(md:native(`add(9, 1)`, \[9\]), 10)

### md:all\_native(\[9\])

Yes.

### md:compare(le, 10, 15)

Yes.

### md:order(10, 15, ?K2)

- md:order(10, 15, "\<")

### md:srl\_compare(10, 15, ?L2)

- md:srl\_compare(10, 15, "\<")

### md:is(?W, md:native(`add(mul(2, 8119), 3363)`, \[8119, 3363\]))

- md:is(19601, md:native(`add(mul(2, 8119), 3363)`, \[8119, 3363\]))

### md:eval(md:native(`add(mul(2, 8119), 3363)`, \[8119, 3363\]), ?M2)

- md:eval(md:native(`add(mul(2, 8119), 3363)`, \[8119, 3363\]), 19601)

### md:all\_native(\[8119, 3363\])

Yes.

### md:is(?Y, md:native(`add(mul(2, 5741), 2378)`, \[5741, 2378\]))

- md:is(13860, md:native(`add(mul(2, 5741), 2378)`, \[5741, 2378\]))

### md:eval(md:native(`add(mul(2, 5741), 2378)`, \[5741, 2378\]), ?N2)

- md:eval(md:native(`add(mul(2, 5741), 2378)`, \[5741, 2378\]), 13860)

### md:all\_native(\[5741, 2378\])

Yes.

### md:number(10)

Yes.

### md:is(?S, md:native(`add(10, 1)`, \[10\]))

- md:is(11, md:native(`add(10, 1)`, \[10\]))

### md:eval(md:native(`add(10, 1)`, \[10\]), ?O2)

- md:eval(md:native(`add(10, 1)`, \[10\]), 11)

### md:all\_native(\[10\])

Yes.

### md:compare(le, 11, 15)

Yes.

### md:order(11, 15, ?P2)

- md:order(11, 15, "\<")

### md:srl\_compare(11, 15, ?Q2)

- md:srl\_compare(11, 15, "\<")

### md:number(19601)

Yes.

### md:is(?W, md:native(`add(mul(2, 19601), 8119)`, \[19601, 8119\]))

- md:is(47321, md:native(`add(mul(2, 19601), 8119)`, \[19601, 8119\]))

### md:eval(md:native(`add(mul(2, 19601), 8119)`, \[19601, 8119\]), ?R2)

- md:eval(md:native(`add(mul(2, 19601), 8119)`, \[19601, 8119\]), 47321)

### md:all\_native(\[19601, 8119\])

Yes.

### md:number(13860)

Yes.

### md:is(?Y, md:native(`add(mul(2, 13860), 5741)`, \[13860, 5741\]))

- md:is(33461, md:native(`add(mul(2, 13860), 5741)`, \[13860, 5741\]))

### md:eval(md:native(`add(mul(2, 13860), 5741)`, \[13860, 5741\]), ?S2)

- md:eval(md:native(`add(mul(2, 13860), 5741)`, \[13860, 5741\]), 33461)

### md:all\_native(\[13860, 5741\])

Yes.

### md:number(11)

Yes.

### md:is(?S, md:native(`add(11, 1)`, \[11\]))

- md:is(12, md:native(`add(11, 1)`, \[11\]))

### md:eval(md:native(`add(11, 1)`, \[11\]), ?T2)

- md:eval(md:native(`add(11, 1)`, \[11\]), 12)

### md:all\_native(\[11\])

Yes.

### md:compare(le, 12, 15)

Yes.

### md:order(12, 15, ?U2)

- md:order(12, 15, "\<")

### md:srl\_compare(12, 15, ?V2)

- md:srl\_compare(12, 15, "\<")

### md:number(47321)

Yes.

### md:is(?W, md:native(`add(mul(2, 47321), 19601)`, \[47321, 19601\]))

- md:is(114243, md:native(`add(mul(2, 47321), 19601)`, \[47321, 19601\]))

### md:eval(md:native(`add(mul(2, 47321), 19601)`, \[47321, 19601\]), ?W2)

- md:eval(md:native(`add(mul(2, 47321), 19601)`, \[47321, 19601\]), 114243)

### md:all\_native(\[47321, 19601\])

Yes.

### md:number(33461)

Yes.

### md:is(?Y, md:native(`add(mul(2, 33461), 13860)`, \[33461, 13860\]))

- md:is(80782, md:native(`add(mul(2, 33461), 13860)`, \[33461, 13860\]))

### md:eval(md:native(`add(mul(2, 33461), 13860)`, \[33461, 13860\]), ?X2)

- md:eval(md:native(`add(mul(2, 33461), 13860)`, \[33461, 13860\]), 80782)

### md:all\_native(\[33461, 13860\])

Yes.

### md:is(?S, md:native(`add(12, 1)`, \[12\]))

- md:is(13, md:native(`add(12, 1)`, \[12\]))

### md:eval(md:native(`add(12, 1)`, \[12\]), ?Y2)

- md:eval(md:native(`add(12, 1)`, \[12\]), 13)

### md:all\_native(\[12\])

Yes.

### md:compare(le, 13, 15)

Yes.

### md:order(13, 15, ?Z2)

- md:order(13, 15, "\<")

### md:srl\_compare(13, 15, ?A3)

- md:srl\_compare(13, 15, "\<")

### md:number(114243)

Yes.

### md:is(?W, md:native(`add(mul(2, 114243), 47321)`, \[114243, 47321\]))

- md:is(275807, md:native(`add(mul(2, 114243), 47321)`, \[114243, 47321\]))

### md:eval(md:native(`add(mul(2, 114243), 47321)`, \[114243, 47321\]), ?B3)

- md:eval(md:native(`add(mul(2, 114243), 47321)`, \[114243, 47321\]), 275807)

### md:all\_native(\[114243, 47321\])

Yes.

### md:number(80782)

Yes.

### md:is(?Y, md:native(`add(mul(2, 80782), 33461)`, \[80782, 33461\]))

- md:is(195025, md:native(`add(mul(2, 80782), 33461)`, \[80782, 33461\]))

### md:eval(md:native(`add(mul(2, 80782), 33461)`, \[80782, 33461\]), ?C3)

- md:eval(md:native(`add(mul(2, 80782), 33461)`, \[80782, 33461\]), 195025)

### md:all\_native(\[80782, 33461\])

Yes.

### md:number(13)

Yes.

### md:is(?S, md:native(`add(13, 1)`, \[13\]))

- md:is(14, md:native(`add(13, 1)`, \[13\]))

### md:eval(md:native(`add(13, 1)`, \[13\]), ?D3)

- md:eval(md:native(`add(13, 1)`, \[13\]), 14)

### md:all\_native(\[13\])

Yes.

### md:compare(le, 14, 15)

Yes.

### md:order(14, 15, ?E3)

- md:order(14, 15, "\<")

### md:srl\_compare(14, 15, ?F3)

- md:srl\_compare(14, 15, "\<")

### md:number(275807)

Yes.

### md:is(?W, md:native(`add(mul(2, 275807), 114243)`, \[275807, 114243\]))

- md:is(665857, md:native(`add(mul(2, 275807), 114243)`, \[275807, 114243\]))

### md:eval(md:native(`add(mul(2, 275807), 114243)`, \[275807, 114243\]), ?G3)

- md:eval(md:native(`add(mul(2, 275807), 114243)`, \[275807, 114243\]), 665857)

### md:all\_native(\[275807, 114243\])

Yes.

### md:number(195025)

Yes.

### md:is(?Y, md:native(`add(mul(2, 195025), 80782)`, \[195025, 80782\]))

- md:is(470832, md:native(`add(mul(2, 195025), 80782)`, \[195025, 80782\]))

### md:eval(md:native(`add(mul(2, 195025), 80782)`, \[195025, 80782\]), ?H3)

- md:eval(md:native(`add(mul(2, 195025), 80782)`, \[195025, 80782\]), 470832)

### md:all\_native(\[195025, 80782\])

Yes.

### md:number(14)

Yes.

### md:is(?S, md:native(`add(14, 1)`, \[14\]))

- md:is(15, md:native(`add(14, 1)`, \[14\]))

### md:eval(md:native(`add(14, 1)`, \[14\]), ?I3)

- md:eval(md:native(`add(14, 1)`, \[14\]), 15)

### md:all\_native(\[14\])

Yes.

### md:compare(le, 15, 15)

Yes.

### md:order(15, 15, ?J3)

- md:order(15, 15, "=")

### md:srl\_compare(15, 15, ?K3)

- md:srl\_compare(15, 15, "=")

### md:is(?W, md:native(`add(mul(2, 665857), 275807)`, \[665857, 275807\]))

- md:is(1607521, md:native(`add(mul(2, 665857), 275807)`, \[665857, 275807\]))

### md:eval(md:native(`add(mul(2, 665857), 275807)`, \[665857, 275807\]), ?L3)

- md:eval(md:native(`add(mul(2, 665857), 275807)`, \[665857, 275807\]), 1607521)

### md:all\_native(\[665857, 275807\])

Yes.

### md:is(?Y, md:native(`add(mul(2, 470832), 195025)`, \[470832, 195025\]))

- md:is(1136689, md:native(`add(mul(2, 470832), 195025)`, \[470832, 195025\]))

### md:eval(md:native(`add(mul(2, 470832), 195025)`, \[470832, 195025\]), ?M3)

- md:eval(md:native(`add(mul(2, 470832), 195025)`, \[470832, 195025\]), 1136689)

### md:all\_native(\[470832, 195025\])

Yes.

### md:is(?S, md:native(`add(15, 1)`, \[15\]))

- md:is(16, md:native(`add(15, 1)`, \[15\]))

### md:eval(md:native(`add(15, 1)`, \[15\]), ?N3)

- md:eval(md:native(`add(15, 1)`, \[15\]), 16)

### md:all\_native(\[15\])

Yes.

### md:compare(le, 16, 15)

No.

### md:order(16, 15, ?O3)

- md:order(16, 15, "\>")

### md:srl\_compare(16, 15, ?P3)

- md:srl\_compare(16, 15, "\>")

### md:number(0)

Yes.

### md:is(?S, md:native(`add(0, 1)`, \[0\]))

- md:is(1, md:native(`add(0, 1)`, \[0\]))

### md:eval(md:native(`add(0, 1)`, \[0\]), ?Q3)

- md:eval(md:native(`add(0, 1)`, \[0\]), 1)

### md:all\_native(\[0\])

Yes.

### md:compare(le, 1, 15)

Yes.

### md:order(1, 15, ?R3)

- md:order(1, 15, "\<")

### md:srl\_compare(1, 15, ?S3)

- md:srl\_compare(1, 15, "\<")

### md:is(?W, md:native(`add(mul(2, 3), 1)`, \[3, 1\]))

- md:is(7, md:native(`add(mul(2, 3), 1)`, \[3, 1\]))

### md:eval(md:native(`add(mul(2, 3), 1)`, \[3, 1\]), ?T3)

- md:eval(md:native(`add(mul(2, 3), 1)`, \[3, 1\]), 7)

### md:all\_native(\[3, 1\])

Yes.

### md:is(?Y, md:native(`add(mul(2, 2), 1)`, \[2, 1\]))

- md:is(5, md:native(`add(mul(2, 2), 1)`, \[2, 1\]))

### md:eval(md:native(`add(mul(2, 2), 1)`, \[2, 1\]), ?U3)

- md:eval(md:native(`add(mul(2, 2), 1)`, \[2, 1\]), 5)

### md:all\_native(\[2, 1\])

Yes.

### question 2(?V3)

- question 2(13859)

### tops(?W3)

- tops(13859)

### early(?X3, ?Y3)

- early(1, 3)
- early(0, 1)
- early(2, 7)
- early(3, 17)
- early(4, 41)
- early(5, 99)
- early(6, 239)
- early(7, 577)
- early(8, 1393)
- early(9, 3363)
- early(10, 8119)

### md:sum(\[1, 3, 7, 17, 41, 99, 239, 577, 1393, 3363, 8119\], ?Z3)

- md:sum(\[1, 3, 7, 17, 41, 99, 239, 577, 1393, 3363, 8119\], 13859)

### md:added(\[1, 3, 7, 17, 41, 99, 239, 577, 1393, 3363, 8119\], 0, none, ?A4)

- md:added(\[1, 3, 7, 17, 41, 99, 239, 577, 1393, 3363, 8119\], 0, none, 13859)

### md:run(sum, \[1, 3, 7, 17, 41, 99, 239, 577, 1393, 3363, 8119\], ?B4, ?C4)

No answers.

### md:exactly(0, 1, ?D4)

- md:exactly(0, 1, 1)

### md:added(\[3, 7, 17, 41, 99, 239, 577, 1393, 3363, 8119\], 1, none, ?E4)

- md:added(\[3, 7, 17, 41, 99, 239, 577, 1393, 3363, 8119\], 1, none, 13859)

### md:run(sum, \[3, 7, 17, 41, 99, 239, 577, 1393, 3363, 8119\], ?F4, ?G4)

No answers.

### md:exactly(1, 3, ?H4)

- md:exactly(1, 3, 4)

### md:added(\[7, 17, 41, 99, 239, 577, 1393, 3363, 8119\], 4, none, ?I4)

- md:added(\[7, 17, 41, 99, 239, 577, 1393, 3363, 8119\], 4, none, 13859)

### md:run(sum, \[7, 17, 41, 99, 239, 577, 1393, 3363, 8119\], ?J4, ?K4)

No answers.

### md:exactly(4, 7, ?L4)

- md:exactly(4, 7, 11)

### md:added(\[17, 41, 99, 239, 577, 1393, 3363, 8119\], 11, none, ?M4)

- md:added(\[17, 41, 99, 239, 577, 1393, 3363, 8119\], 11, none, 13859)

### md:run(sum, \[17, 41, 99, 239, 577, 1393, 3363, 8119\], ?N4, ?O4)

No answers.

### md:exactly(11, 17, ?P4)

- md:exactly(11, 17, 28)

### md:added(\[41, 99, 239, 577, 1393, 3363, 8119\], 28, none, ?Q4)

- md:added(\[41, 99, 239, 577, 1393, 3363, 8119\], 28, none, 13859)

### md:run(sum, \[41, 99, 239, 577, 1393, 3363, 8119\], ?R4, ?S4)

No answers.

### md:exactly(28, 41, ?T4)

- md:exactly(28, 41, 69)

### md:added(\[99, 239, 577, 1393, 3363, 8119\], 69, none, ?U4)

- md:added(\[99, 239, 577, 1393, 3363, 8119\], 69, none, 13859)

### md:run(sum, \[99, 239, 577, 1393, 3363, 8119\], ?V4, ?W4)

No answers.

### md:exactly(69, 99, ?X4)

- md:exactly(69, 99, 168)

### md:added(\[239, 577, 1393, 3363, 8119\], 168, none, ?Y4)

- md:added(\[239, 577, 1393, 3363, 8119\], 168, none, 13859)

### md:run(sum, \[239, 577, 1393, 3363, 8119\], ?Z4, ?A5)

No answers.

### md:exactly(168, 239, ?B5)

- md:exactly(168, 239, 407)

### md:added(\[577, 1393, 3363, 8119\], 407, none, ?C5)

- md:added(\[577, 1393, 3363, 8119\], 407, none, 13859)

### md:run(sum, \[577, 1393, 3363, 8119\], ?D5, ?E5)

No answers.

### md:exactly(407, 577, ?F5)

- md:exactly(407, 577, 984)

### md:added(\[1393, 3363, 8119\], 984, none, ?G5)

- md:added(\[1393, 3363, 8119\], 984, none, 13859)

### md:run(sum, \[1393, 3363, 8119\], ?H5, ?I5)

No answers.

### md:exactly(984, 1393, ?J5)

- md:exactly(984, 1393, 2377)

### md:added(\[3363, 8119\], 2377, none, ?K5)

- md:added(\[3363, 8119\], 2377, none, 13859)

### md:run(sum, \[3363, 8119\], ?L5, ?M5)

No answers.

### md:exactly(2377, 3363, ?N5)

- md:exactly(2377, 3363, 5740)

### md:added(\[8119\], 5740, none, ?O5)

- md:added(\[8119\], 5740, none, 13859)

### md:run(sum, \[8119\], ?P5, ?Q5)

No answers.

### md:exactly(5740, 8119, ?R5)

- md:exactly(5740, 8119, 13859)

### md:added("\[\]", 13859, none, ?S5)

- md:added("\[\]", 13859, none, 13859)

### fraction(?T5, ?U5, ?V5)

- fraction(1, 3, 2)
- fraction(0, 1, 1)
- fraction(2, 7, 5)
- fraction(3, 17, 12)
- fraction(4, 41, 29)
- fraction(5, 99, 70)
- fraction(6, 239, 169)
- fraction(7, 577, 408)
- fraction(8, 1393, 985)
- fraction(9, 3363, 2378)
- fraction(10, 8119, 5741)
- fraction(11, 19601, 13860)
- fraction(12, 47321, 33461)
- fraction(13, 114243, 80782)
- fraction(14, 275807, 195025)
- fraction(15, 665857, 470832)

### md:ordered(1)

Yes.

### md:compare(le, 1, 10)

Yes.

### md:order(1, 10, ?W5)

- md:order(1, 10, "\<")

### md:srl\_compare(1, 10, ?X5)

- md:srl\_compare(1, 10, "\<")

### md:ordered(0)

Yes.

### md:compare(le, 0, 10)

Yes.

### md:order(0, 10, ?Y5)

- md:order(0, 10, "\<")

### md:srl\_compare(0, 10, ?Z5)

- md:srl\_compare(0, 10, "\<")

### md:ordered(2)

Yes.

### md:compare(le, 2, 10)

Yes.

### md:order(2, 10, ?A6)

- md:order(2, 10, "\<")

### md:srl\_compare(2, 10, ?B6)

- md:srl\_compare(2, 10, "\<")

### md:ordered(3)

Yes.

### md:compare(le, 3, 10)

Yes.

### md:order(3, 10, ?C6)

- md:order(3, 10, "\<")

### md:srl\_compare(3, 10, ?D6)

- md:srl\_compare(3, 10, "\<")

### md:ordered(4)

Yes.

### md:compare(le, 4, 10)

Yes.

### md:order(4, 10, ?E6)

- md:order(4, 10, "\<")

### md:srl\_compare(4, 10, ?F6)

- md:srl\_compare(4, 10, "\<")

### md:ordered(5)

Yes.

### md:compare(le, 5, 10)

Yes.

### md:order(5, 10, ?G6)

- md:order(5, 10, "\<")

### md:srl\_compare(5, 10, ?H6)

- md:srl\_compare(5, 10, "\<")

### md:ordered(6)

Yes.

### md:compare(le, 6, 10)

Yes.

### md:order(6, 10, ?I6)

- md:order(6, 10, "\<")

### md:srl\_compare(6, 10, ?J6)

- md:srl\_compare(6, 10, "\<")

### md:ordered(7)

Yes.

### md:compare(le, 7, 10)

Yes.

### md:order(7, 10, ?K6)

- md:order(7, 10, "\<")

### md:srl\_compare(7, 10, ?L6)

- md:srl\_compare(7, 10, "\<")

### md:ordered(8)

Yes.

### md:compare(le, 8, 10)

Yes.

### md:order(8, 10, ?M6)

- md:order(8, 10, "\<")

### md:srl\_compare(8, 10, ?N6)

- md:srl\_compare(8, 10, "\<")

### md:ordered(9)

Yes.

### md:compare(le, 9, 10)

Yes.

### md:order(9, 10, ?O6)

- md:order(9, 10, "\<")

### md:srl\_compare(9, 10, ?P6)

- md:srl\_compare(9, 10, "\<")

### md:ordered(10)

Yes.

### md:compare(le, 10, 10)

Yes.

### md:order(10, 10, ?Q6)

- md:order(10, 10, "=")

### md:srl\_compare(10, 10, ?R6)

- md:srl\_compare(10, 10, "=")

### md:ordered(11)

Yes.

### md:compare(le, 11, 10)

No.

### md:order(11, 10, ?S6)

- md:order(11, 10, "\>")

### md:srl\_compare(11, 10, ?T6)

- md:srl\_compare(11, 10, "\>")

### md:ordered(12)

Yes.

### md:compare(le, 12, 10)

No.

### md:order(12, 10, ?U6)

- md:order(12, 10, "\>")

### md:srl\_compare(12, 10, ?V6)

- md:srl\_compare(12, 10, "\>")

### md:ordered(13)

Yes.

### md:compare(le, 13, 10)

No.

### md:order(13, 10, ?W6)

- md:order(13, 10, "\>")

### md:srl\_compare(13, 10, ?X6)

- md:srl\_compare(13, 10, "\>")

### md:ordered(14)

Yes.

### md:compare(le, 14, 10)

No.

### md:order(14, 10, ?Y6)

- md:order(14, 10, "\>")

### md:srl\_compare(14, 10, ?Z6)

- md:srl\_compare(14, 10, "\>")

### md:compare(le, 15, 10)

No.

### md:order(15, 10, ?A7)

- md:order(15, 10, "\>")

### md:srl\_compare(15, 10, ?B7)

- md:srl\_compare(15, 10, "\>")

### check 1 holds(?C7, ?D7, ?E7)

- check 1 holds(1, 3, 2)
- check 1 holds(0, 1, 1)
- check 1 holds(2, 7, 5)
- check 1 holds(3, 17, 12)
- check 1 holds(4, 41, 29)
- check 1 holds(5, 99, 70)
- check 1 holds(6, 239, 169)
- check 1 holds(7, 577, 408)
- check 1 holds(8, 1393, 985)
- check 1 holds(9, 3363, 2378)
- check 1 holds(10, 8119, 5741)
- check 1 holds(11, 19601, 13860)
- check 1 holds(12, 47321, 33461)
- check 1 holds(13, 114243, 80782)
- check 1 holds(14, 275807, 195025)
- check 1 holds(15, 665857, 470832)

### md:compare(eq, md:native(`sub(mul(3, 3), mul(mul(2, 2), 2))`, \[3, 2\]), md:native(`sub(mul(2, mod(1, 2)), 1)`, \[1\]))

Yes.

### md:eval(md:native(`sub(mul(3, 3), mul(mul(2, 2), 2))`, \[3, 2\]), ?F7)

- md:eval(md:native(`sub(mul(3, 3), mul(mul(2, 2), 2))`, \[3, 2\]), 1)

### md:all\_native(\[3, 2\])

Yes.

### md:eval(md:native(`sub(mul(2, mod(1, 2)), 1)`, \[1\]), ?G7)

- md:eval(md:native(`sub(mul(2, mod(1, 2)), 1)`, \[1\]), 1)

### md:order(1, 1, ?H7)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?I7)

- md:srl\_compare(1, 1, "=")

### md:compare(le, 0, 15)

Yes.

### md:order(0, 15, ?J7)

- md:order(0, 15, "\<")

### md:srl\_compare(0, 15, ?K7)

- md:srl\_compare(0, 15, "\<")

### md:compare(eq, md:native(`sub(mul(1, 1), mul(mul(2, 1), 1))`, \[1, 1\]), md:native(`sub(mul(2, mod(0, 2)), 1)`, \[0\]))

Yes.

### md:eval(md:native(`sub(mul(1, 1), mul(mul(2, 1), 1))`, \[1, 1\]), ?L7)

- md:eval(md:native(`sub(mul(1, 1), mul(mul(2, 1), 1))`, \[1, 1\]), -1)

### md:all\_native(\[1, 1\])

Yes.

### md:eval(md:native(`sub(mul(2, mod(0, 2)), 1)`, \[0\]), ?M7)

- md:eval(md:native(`sub(mul(2, mod(0, 2)), 1)`, \[0\]), -1)

### md:order(-1, -1, ?N7)

- md:order(-1, -1, "=")

### md:srl\_compare(-1, -1, ?O7)

- md:srl\_compare(-1, -1, "=")

### md:compare(eq, md:native(`sub(mul(7, 7), mul(mul(2, 5), 5))`, \[7, 5\]), md:native(`sub(mul(2, mod(2, 2)), 1)`, \[2\]))

Yes.

### md:eval(md:native(`sub(mul(7, 7), mul(mul(2, 5), 5))`, \[7, 5\]), ?P7)

- md:eval(md:native(`sub(mul(7, 7), mul(mul(2, 5), 5))`, \[7, 5\]), -1)

### md:all\_native(\[7, 5\])

Yes.

### md:eval(md:native(`sub(mul(2, mod(2, 2)), 1)`, \[2\]), ?Q7)

- md:eval(md:native(`sub(mul(2, mod(2, 2)), 1)`, \[2\]), -1)

### md:compare(eq, md:native(`sub(mul(17, 17), mul(mul(2, 12), 12))`, \[17, 12\]), md:native(`sub(mul(2, mod(3, 2)), 1)`, \[3\]))

Yes.

### md:eval(md:native(`sub(mul(17, 17), mul(mul(2, 12), 12))`, \[17, 12\]), ?R7)

- md:eval(md:native(`sub(mul(17, 17), mul(mul(2, 12), 12))`, \[17, 12\]), 1)

### md:all\_native(\[17, 12\])

Yes.

### md:eval(md:native(`sub(mul(2, mod(3, 2)), 1)`, \[3\]), ?S7)

- md:eval(md:native(`sub(mul(2, mod(3, 2)), 1)`, \[3\]), 1)

### md:compare(eq, md:native(`sub(mul(41, 41), mul(mul(2, 29), 29))`, \[41, 29\]), md:native(`sub(mul(2, mod(4, 2)), 1)`, \[4\]))

Yes.

### md:eval(md:native(`sub(mul(41, 41), mul(mul(2, 29), 29))`, \[41, 29\]), ?T7)

- md:eval(md:native(`sub(mul(41, 41), mul(mul(2, 29), 29))`, \[41, 29\]), -1)

### md:all\_native(\[41, 29\])

Yes.

### md:eval(md:native(`sub(mul(2, mod(4, 2)), 1)`, \[4\]), ?U7)

- md:eval(md:native(`sub(mul(2, mod(4, 2)), 1)`, \[4\]), -1)

### md:compare(eq, md:native(`sub(mul(99, 99), mul(mul(2, 70), 70))`, \[99, 70\]), md:native(`sub(mul(2, mod(5, 2)), 1)`, \[5\]))

Yes.

### md:eval(md:native(`sub(mul(99, 99), mul(mul(2, 70), 70))`, \[99, 70\]), ?V7)

- md:eval(md:native(`sub(mul(99, 99), mul(mul(2, 70), 70))`, \[99, 70\]), 1)

### md:all\_native(\[99, 70\])

Yes.

### md:eval(md:native(`sub(mul(2, mod(5, 2)), 1)`, \[5\]), ?W7)

- md:eval(md:native(`sub(mul(2, mod(5, 2)), 1)`, \[5\]), 1)

### md:compare(eq, md:native(`sub(mul(239, 239), mul(mul(2, 169), 169))`, \[239, 169\]), md:native(`sub(mul(2, mod(6, 2)), 1)`, \[6\]))

Yes.

### md:eval(md:native(`sub(mul(239, 239), mul(mul(2, 169), 169))`, \[239, 169\]), ?X7)

- md:eval(md:native(`sub(mul(239, 239), mul(mul(2, 169), 169))`, \[239, 169\]), -1)

### md:all\_native(\[239, 169\])

Yes.

### md:eval(md:native(`sub(mul(2, mod(6, 2)), 1)`, \[6\]), ?Y7)

- md:eval(md:native(`sub(mul(2, mod(6, 2)), 1)`, \[6\]), -1)

### md:compare(eq, md:native(`sub(mul(577, 577), mul(mul(2, 408), 408))`, \[577, 408\]), md:native(`sub(mul(2, mod(7, 2)), 1)`, \[7\]))

Yes.

### md:eval(md:native(`sub(mul(577, 577), mul(mul(2, 408), 408))`, \[577, 408\]), ?Z7)

- md:eval(md:native(`sub(mul(577, 577), mul(mul(2, 408), 408))`, \[577, 408\]), 1)

### md:all\_native(\[577, 408\])

Yes.

### md:eval(md:native(`sub(mul(2, mod(7, 2)), 1)`, \[7\]), ?A8)

- md:eval(md:native(`sub(mul(2, mod(7, 2)), 1)`, \[7\]), 1)

### md:compare(eq, md:native(`sub(mul(1393, 1393), mul(mul(2, 985), 985))`, \[1393, 985\]), md:native(`sub(mul(2, mod(8, 2)), 1)`, \[8\]))

Yes.

### md:eval(md:native(`sub(mul(1393, 1393), mul(mul(2, 985), 985))`, \[1393, 985\]), ?B8)

- md:eval(md:native(`sub(mul(1393, 1393), mul(mul(2, 985), 985))`, \[1393, 985\]), -1)

### md:all\_native(\[1393, 985\])

Yes.

### md:eval(md:native(`sub(mul(2, mod(8, 2)), 1)`, \[8\]), ?C8)

- md:eval(md:native(`sub(mul(2, mod(8, 2)), 1)`, \[8\]), -1)

### md:compare(eq, md:native(`sub(mul(3363, 3363), mul(mul(2, 2378), 2378))`, \[3363, 2378\]), md:native(`sub(mul(2, mod(9, 2)), 1)`, \[9\]))

Yes.

### md:eval(md:native(`sub(mul(3363, 3363), mul(mul(2, 2378), 2378))`, \[3363, 2378\]), ?D8)

- md:eval(md:native(`sub(mul(3363, 3363), mul(mul(2, 2378), 2378))`, \[3363, 2378\]), 1)

### md:all\_native(\[3363, 2378\])

Yes.

### md:eval(md:native(`sub(mul(2, mod(9, 2)), 1)`, \[9\]), ?E8)

- md:eval(md:native(`sub(mul(2, mod(9, 2)), 1)`, \[9\]), 1)

### md:compare(eq, md:native(`sub(mul(8119, 8119), mul(mul(2, 5741), 5741))`, \[8119, 5741\]), md:native(`sub(mul(2, mod(10, 2)), 1)`, \[10\]))

Yes.

### md:eval(md:native(`sub(mul(2, mod(10, 2)), 1)`, \[10\]), ?F8)

- md:eval(md:native(`sub(mul(2, mod(10, 2)), 1)`, \[10\]), -1)

### md:compare(eq, md:native(`sub(mul(19601, 19601), mul(mul(2, 13860), 13860))`, \[19601, 13860\]), md:native(`sub(mul(2, mod(11, 2)), 1)`, \[11\]))

Yes.

### md:eval(md:native(`sub(mul(19601, 19601), mul(mul(2, 13860), 13860))`, \[19601, 13860\]), ?G8)

- md:eval(md:native(`sub(mul(19601, 19601), mul(mul(2, 13860), 13860))`, \[19601, 13860\]), 1)

### md:all\_native(\[19601, 13860\])

Yes.

### md:eval(md:native(`sub(mul(2, mod(11, 2)), 1)`, \[11\]), ?H8)

- md:eval(md:native(`sub(mul(2, mod(11, 2)), 1)`, \[11\]), 1)

### md:compare(eq, md:native(`sub(mul(47321, 47321), mul(mul(2, 33461), 33461))`, \[47321, 33461\]), md:native(`sub(mul(2, mod(12, 2)), 1)`, \[12\]))

Yes.

### md:eval(md:native(`sub(mul(47321, 47321), mul(mul(2, 33461), 33461))`, \[47321, 33461\]), ?I8)

- md:eval(md:native(`sub(mul(47321, 47321), mul(mul(2, 33461), 33461))`, \[47321, 33461\]), -1)

### md:all\_native(\[47321, 33461\])

Yes.

### md:eval(md:native(`sub(mul(2, mod(12, 2)), 1)`, \[12\]), ?J8)

- md:eval(md:native(`sub(mul(2, mod(12, 2)), 1)`, \[12\]), -1)

### md:compare(eq, md:native(`sub(mul(114243, 114243), mul(mul(2, 80782), 80782))`, \[114243, 80782\]), md:native(`sub(mul(2, mod(13, 2)), 1)`, \[13\]))

Yes.

### md:eval(md:native(`sub(mul(114243, 114243), mul(mul(2, 80782), 80782))`, \[114243, 80782\]), ?K8)

- md:eval(md:native(`sub(mul(114243, 114243), mul(mul(2, 80782), 80782))`, \[114243, 80782\]), 1)

### md:all\_native(\[114243, 80782\])

Yes.

### md:eval(md:native(`sub(mul(2, mod(13, 2)), 1)`, \[13\]), ?L8)

- md:eval(md:native(`sub(mul(2, mod(13, 2)), 1)`, \[13\]), 1)

### md:compare(eq, md:native(`sub(mul(275807, 275807), mul(mul(2, 195025), 195025))`, \[275807, 195025\]), md:native(`sub(mul(2, mod(14, 2)), 1)`, \[14\]))

Yes.

### md:eval(md:native(`sub(mul(275807, 275807), mul(mul(2, 195025), 195025))`, \[275807, 195025\]), ?M8)

- md:eval(md:native(`sub(mul(275807, 275807), mul(mul(2, 195025), 195025))`, \[275807, 195025\]), -1)

### md:all\_native(\[275807, 195025\])

Yes.

### md:eval(md:native(`sub(mul(2, mod(14, 2)), 1)`, \[14\]), ?N8)

- md:eval(md:native(`sub(mul(2, mod(14, 2)), 1)`, \[14\]), -1)

### md:compare(eq, md:native(`sub(mul(665857, 665857), mul(mul(2, 470832), 470832))`, \[665857, 470832\]), md:native(`sub(mul(2, mod(15, 2)), 1)`, \[15\]))

Yes.

### md:eval(md:native(`sub(mul(2, mod(15, 2)), 1)`, \[15\]), ?O8)

- md:eval(md:native(`sub(mul(2, mod(15, 2)), 1)`, \[15\]), 1)

### check 1 fails(?P8, ?Q8, ?R8)

No answers.

### check 1 holds(1, 3, 2)

Yes.

### check 1 holds(0, 1, 1)

Yes.

### check 1 holds(2, 7, 5)

Yes.

### check 1 holds(3, 17, 12)

Yes.

### check 1 holds(4, 41, 29)

Yes.

### check 1 holds(5, 99, 70)

Yes.

### check 1 holds(6, 239, 169)

Yes.

### check 1 holds(7, 577, 408)

Yes.

### check 1 holds(8, 1393, 985)

Yes.

### check 1 holds(9, 3363, 2378)

Yes.

### check 1 holds(10, 8119, 5741)

Yes.

### check 1 holds(11, 19601, 13860)

Yes.

### check 1 holds(12, 47321, 33461)

Yes.

### check 1 holds(13, 114243, 80782)

Yes.

### check 1 holds(14, 275807, 195025)

Yes.

### check 1 holds(15, 665857, 470832)

Yes.

### shown(10, 8119, 5741, -1)

Yes.

### shown(15, 665857, 470832, 1)

Yes.

### tops(13859)

Yes.

### shown(3, 17, 12, 1)

No.

### shown(0, 1, 1, -1)

No.

### fraction(3, 17, 12)

Yes.

### md:added(\[1, 3, 7, 17, 41, 99, 239, 577, 1393, 3363, 8119\], 0, none, 13859)

Yes.

### md:added(\[3, 7, 17, 41, 99, 239, 577, 1393, 3363, 8119\], 1, none, 13859)

Yes.

### md:added(\[7, 17, 41, 99, 239, 577, 1393, 3363, 8119\], 4, none, 13859)

Yes.

### md:added(\[17, 41, 99, 239, 577, 1393, 3363, 8119\], 11, none, 13859)

Yes.

### md:added(\[41, 99, 239, 577, 1393, 3363, 8119\], 28, none, 13859)

Yes.

### md:added(\[99, 239, 577, 1393, 3363, 8119\], 69, none, 13859)

Yes.

### md:added(\[239, 577, 1393, 3363, 8119\], 168, none, 13859)

Yes.

### md:added(\[577, 1393, 3363, 8119\], 407, none, 13859)

Yes.

### md:added(\[1393, 3363, 8119\], 984, none, 13859)

Yes.

### md:added(\[3363, 8119\], 2377, none, 13859)

Yes.

### md:added(\[8119\], 5740, none, 13859)

Yes.

### md:added("\[\]", 13859, none, 13859)

Yes.
