# Proof in Logic Markdown

## Answers

### group(?p, ?r)

- group(nothing, nothing)
- group(swap13, swap13)
- group(swap23, swap23)
- group(nothing, swap12)
- group(swap13, left)
- group(swap23, right)

### lagrange(?all, ?small, ?groups)

- lagrange(6, 2, 3)

### differs(?p, ?r)

- differs(swap13, left)
- differs(swap23, right)
- differs(left, swap13)
- differs(right, swap23)

## Check results

### group(?p, ?r)

- [x] group(nothing, nothing)
- [x] group(swap13, swap13)
- [x] group(swap23, swap23)
- [x] group(nothing, swap12)
- [x] group(swap13, left)
- [x] group(swap23, right)

### differs(?p, ?r)

- [x] differs(swap13, left)
- [x] differs(swap23, right)
- [x] differs(left, swap13)
- [x] differs(right, swap23)

### together(?p, ?q, ?r)

- [x] together(nothing, nothing, nothing)
- [x] together(swap12, nothing, swap12)
- [x] together(swap13, nothing, swap13)
- [x] together(swap23, nothing, swap23)
- [x] together(left, nothing, left)
- [x] together(right, nothing, right)
- [x] together(nothing, swap12, swap12)
- [x] together(swap12, swap12, nothing)
- [x] together(swap13, swap12, left)
- [x] together(swap23, swap12, right)
- [x] together(left, swap12, swap13)
- [x] together(right, swap12, swap23)
- [x] together(nothing, swap13, swap13)
- [x] together(swap12, swap13, right)
- [x] together(swap13, swap13, nothing)
- [x] together(swap23, swap13, left)
- [x] together(left, swap13, swap23)
- [x] together(right, swap13, swap12)
- [x] together(nothing, swap23, swap23)
- [x] together(swap12, swap23, left)
- [x] together(swap13, swap23, right)
- [x] together(swap23, swap23, nothing)
- [x] together(left, swap23, swap12)
- [x] together(right, swap23, swap13)
- [x] together(nothing, left, left)
- [x] together(swap12, left, swap23)
- [x] together(swap13, left, swap12)
- [x] together(swap23, left, swap13)
- [x] together(left, left, right)
- [x] together(right, left, nothing)
- [x] together(nothing, right, right)
- [x] together(swap12, right, swap13)
- [x] together(swap13, right, swap23)
- [x] together(swap23, right, swap12)
- [x] together(left, right, nothing)
- [x] together(right, right, left)

## Steps

### question 1(nothing, nothing)

Clause 18, line 82:

?p = nothing, ?r = nothing

- group(nothing, nothing)

### group(nothing, nothing)

Clause 15, line 60:

?p = nothing, ?r = nothing, ?n = 1, ?list = \[1, 2, 3\], ?m = ?A, ?any = ?B, ?other = ?C, `List0` = \[1, 2\], `Total0` = 1

- after(nothing, nothing)
- move(1, nothing, \[1, 2, 3\])
- every ?A for after(nothing, ?B), move(?A, ?B, ?C), ?m must be a number or a date: \[1, 2\]
- 1 = min(\[1, 2\])
- ?n must be a number
- 1 = 1

### after(nothing, nothing)

Clause 13, line 48:

?h = nothing, ?p = nothing, ?r = nothing

- small(nothing)
- together(nothing, nothing, nothing)

### together(nothing, nothing, nothing)

Clause 12, line 40:

?n = 1, ?q = nothing, ?a = 1, ?b = 2, ?c = 3, ?p = nothing, ?x = 1, ?y = 2, ?z = 3, ?m = 1, ?r = nothing

- move(1, nothing, \[1, 2, 3\])
- goes(nothing, 1, 1)
- goes(nothing, 2, 2)
- goes(nothing, 3, 3)
- move(1, nothing, \[1, 2, 3\])

### goes(nothing, 1, 1)

Clause 9, line 26:

?n = 1, ?move = nothing, ?a = 1, ?b = 2, ?c = 3

- move(1, nothing, \[1, 2, 3\])

### goes(nothing, 2, 2)

Clause 10, line 30:

?n = 1, ?move = nothing, ?a = 1, ?b = 2, ?c = 3

- move(1, nothing, \[1, 2, 3\])

### goes(nothing, 3, 3)

Clause 11, line 34:

?n = 1, ?move = nothing, ?a = 1, ?b = 2, ?c = 3

- move(1, nothing, \[1, 2, 3\])

### 1 = min(\[1, 2\])

Clause 219:

`A` = 1, `As` = \[2\], `V` = 1

- md:furthest(min, \[2\], 1, 1)

### question 1(swap13, swap13)

Clause 18, line 82:

?p = swap13, ?r = swap13

- group(swap13, swap13)

### group(swap13, swap13)

Clause 15, line 60:

?p = swap13, ?r = swap13, ?n = 3, ?list = \[3, 2, 1\], ?m = ?A, ?any = ?B, ?other = ?C, `List0` = \[3, 5\], `Total0` = 3

- after(swap13, swap13)
- move(3, swap13, \[3, 2, 1\])
- every ?A for after(swap13, ?B), move(?A, ?B, ?C), ?m must be a number or a date: \[3, 5\]
- 3 = min(\[3, 5\])
- ?n must be a number
- 3 = 3

### after(swap13, swap13)

Clause 13, line 48:

?h = nothing, ?p = swap13, ?r = swap13

- small(nothing)
- together(swap13, nothing, swap13)

### together(swap13, nothing, swap13)

Clause 12, line 40:

?n = 1, ?q = nothing, ?a = 1, ?b = 2, ?c = 3, ?p = swap13, ?x = 3, ?y = 2, ?z = 1, ?m = 3, ?r = swap13

- move(1, nothing, \[1, 2, 3\])
- goes(swap13, 1, 3)
- goes(swap13, 2, 2)
- goes(swap13, 3, 1)
- move(3, swap13, \[3, 2, 1\])

### goes(swap13, 1, 3)

Clause 9, line 26:

?n = 3, ?move = swap13, ?a = 3, ?b = 2, ?c = 1

- move(3, swap13, \[3, 2, 1\])

### goes(swap13, 2, 2)

Clause 10, line 30:

?n = 3, ?move = swap13, ?a = 3, ?b = 2, ?c = 1

- move(3, swap13, \[3, 2, 1\])

### goes(swap13, 3, 1)

Clause 11, line 34:

?n = 3, ?move = swap13, ?a = 3, ?b = 2, ?c = 1

- move(3, swap13, \[3, 2, 1\])

### 3 = min(\[3, 5\])

Clause 219:

`A` = 3, `As` = \[5\], `V` = 3

- md:furthest(min, \[5\], 3, 3)

### question 1(swap23, swap23)

Clause 18, line 82:

?p = swap23, ?r = swap23

- group(swap23, swap23)

### group(swap23, swap23)

Clause 15, line 60:

?p = swap23, ?r = swap23, ?n = 4, ?list = \[1, 3, 2\], ?m = ?A, ?any = ?B, ?other = ?C, `List0` = \[4, 6\], `Total0` = 4

- after(swap23, swap23)
- move(4, swap23, \[1, 3, 2\])
- every ?A for after(swap23, ?B), move(?A, ?B, ?C), ?m must be a number or a date: \[4, 6\]
- 4 = min(\[4, 6\])
- ?n must be a number
- 4 = 4

### after(swap23, swap23)

Clause 13, line 48:

?h = nothing, ?p = swap23, ?r = swap23

- small(nothing)
- together(swap23, nothing, swap23)

### together(swap23, nothing, swap23)

Clause 12, line 40:

?n = 1, ?q = nothing, ?a = 1, ?b = 2, ?c = 3, ?p = swap23, ?x = 1, ?y = 3, ?z = 2, ?m = 4, ?r = swap23

- move(1, nothing, \[1, 2, 3\])
- goes(swap23, 1, 1)
- goes(swap23, 2, 3)
- goes(swap23, 3, 2)
- move(4, swap23, \[1, 3, 2\])

### goes(swap23, 1, 1)

Clause 9, line 26:

?n = 4, ?move = swap23, ?a = 1, ?b = 3, ?c = 2

- move(4, swap23, \[1, 3, 2\])

### goes(swap23, 2, 3)

Clause 10, line 30:

?n = 4, ?move = swap23, ?a = 1, ?b = 3, ?c = 2

- move(4, swap23, \[1, 3, 2\])

### goes(swap23, 3, 2)

Clause 11, line 34:

?n = 4, ?move = swap23, ?a = 1, ?b = 3, ?c = 2

- move(4, swap23, \[1, 3, 2\])

### 4 = min(\[4, 6\])

Clause 219:

`A` = 4, `As` = \[6\], `V` = 4

- md:furthest(min, \[6\], 4, 4)

### question 1(nothing, swap12)

Clause 18, line 82:

?p = nothing, ?r = swap12

- group(nothing, swap12)

### group(nothing, swap12)

Clause 15, line 60:

?p = nothing, ?r = swap12, ?n = 1, ?list = \[1, 2, 3\], ?m = ?A, ?any = ?B, ?other = ?C, `List0` = \[1, 2\], `Total0` = 1

- after(nothing, swap12)
- move(1, nothing, \[1, 2, 3\])
- every ?A for after(nothing, ?B), move(?A, ?B, ?C), ?m must be a number or a date: \[1, 2\]
- 1 = min(\[1, 2\])
- ?n must be a number
- 1 = 1

### after(nothing, swap12)

Clause 13, line 48:

?h = swap12, ?p = nothing, ?r = swap12

- small(swap12)
- together(nothing, swap12, swap12)

### together(nothing, swap12, swap12)

Clause 12, line 40:

?n = 2, ?q = swap12, ?a = 2, ?b = 1, ?c = 3, ?p = nothing, ?x = 2, ?y = 1, ?z = 3, ?m = 2, ?r = swap12

- move(2, swap12, \[2, 1, 3\])
- goes(nothing, 2, 2)
- goes(nothing, 1, 1)
- goes(nothing, 3, 3)
- move(2, swap12, \[2, 1, 3\])

### question 1(swap13, left)

Clause 18, line 82:

?p = swap13, ?r = left

- group(swap13, left)

### group(swap13, left)

Clause 15, line 60:

?p = swap13, ?r = left, ?n = 3, ?list = \[3, 2, 1\], ?m = ?A, ?any = ?B, ?other = ?C, `List0` = \[3, 5\], `Total0` = 3

- after(swap13, left)
- move(3, swap13, \[3, 2, 1\])
- every ?A for after(swap13, ?B), move(?A, ?B, ?C), ?m must be a number or a date: \[3, 5\]
- 3 = min(\[3, 5\])
- ?n must be a number
- 3 = 3

### after(swap13, left)

Clause 13, line 48:

?h = swap12, ?p = swap13, ?r = left

- small(swap12)
- together(swap13, swap12, left)

### together(swap13, swap12, left)

Clause 12, line 40:

?n = 2, ?q = swap12, ?a = 2, ?b = 1, ?c = 3, ?p = swap13, ?x = 2, ?y = 3, ?z = 1, ?m = 5, ?r = left

- move(2, swap12, \[2, 1, 3\])
- goes(swap13, 2, 2)
- goes(swap13, 1, 3)
- goes(swap13, 3, 1)
- move(5, left, \[2, 3, 1\])

### question 1(swap23, right)

Clause 18, line 82:

?p = swap23, ?r = right

- group(swap23, right)

### group(swap23, right)

Clause 15, line 60:

?p = swap23, ?r = right, ?n = 4, ?list = \[1, 3, 2\], ?m = ?A, ?any = ?B, ?other = ?C, `List0` = \[4, 6\], `Total0` = 4

- after(swap23, right)
- move(4, swap23, \[1, 3, 2\])
- every ?A for after(swap23, ?B), move(?A, ?B, ?C), ?m must be a number or a date: \[4, 6\]
- 4 = min(\[4, 6\])
- ?n must be a number
- 4 = 4

### after(swap23, right)

Clause 13, line 48:

?h = swap12, ?p = swap23, ?r = right

- small(swap12)
- together(swap23, swap12, right)

### together(swap23, swap12, right)

Clause 12, line 40:

?n = 2, ?q = swap12, ?a = 2, ?b = 1, ?c = 3, ?p = swap23, ?x = 3, ?y = 1, ?z = 2, ?m = 6, ?r = right

- move(2, swap12, \[2, 1, 3\])
- goes(swap23, 2, 3)
- goes(swap23, 1, 1)
- goes(swap23, 3, 2)
- move(6, right, \[3, 1, 2\])

### after(swap12, swap12)

Clause 13, line 48:

?h = nothing, ?p = swap12, ?r = swap12

- small(nothing)
- together(swap12, nothing, swap12)

### together(swap12, nothing, swap12)

Clause 12, line 40:

?n = 1, ?q = nothing, ?a = 1, ?b = 2, ?c = 3, ?p = swap12, ?x = 2, ?y = 1, ?z = 3, ?m = 2, ?r = swap12

- move(1, nothing, \[1, 2, 3\])
- goes(swap12, 1, 2)
- goes(swap12, 2, 1)
- goes(swap12, 3, 3)
- move(2, swap12, \[2, 1, 3\])

### goes(swap12, 1, 2)

Clause 9, line 26:

?n = 2, ?move = swap12, ?a = 2, ?b = 1, ?c = 3

- move(2, swap12, \[2, 1, 3\])

### goes(swap12, 2, 1)

Clause 10, line 30:

?n = 2, ?move = swap12, ?a = 2, ?b = 1, ?c = 3

- move(2, swap12, \[2, 1, 3\])

### goes(swap12, 3, 3)

Clause 11, line 34:

?n = 2, ?move = swap12, ?a = 2, ?b = 1, ?c = 3

- move(2, swap12, \[2, 1, 3\])

### after(left, left)

Clause 13, line 48:

?h = nothing, ?p = left, ?r = left

- small(nothing)
- together(left, nothing, left)

### together(left, nothing, left)

Clause 12, line 40:

?n = 1, ?q = nothing, ?a = 1, ?b = 2, ?c = 3, ?p = left, ?x = 2, ?y = 3, ?z = 1, ?m = 5, ?r = left

- move(1, nothing, \[1, 2, 3\])
- goes(left, 1, 2)
- goes(left, 2, 3)
- goes(left, 3, 1)
- move(5, left, \[2, 3, 1\])

### goes(left, 1, 2)

Clause 9, line 26:

?n = 5, ?move = left, ?a = 2, ?b = 3, ?c = 1

- move(5, left, \[2, 3, 1\])

### goes(left, 2, 3)

Clause 10, line 30:

?n = 5, ?move = left, ?a = 2, ?b = 3, ?c = 1

- move(5, left, \[2, 3, 1\])

### goes(left, 3, 1)

Clause 11, line 34:

?n = 5, ?move = left, ?a = 2, ?b = 3, ?c = 1

- move(5, left, \[2, 3, 1\])

### after(right, right)

Clause 13, line 48:

?h = nothing, ?p = right, ?r = right

- small(nothing)
- together(right, nothing, right)

### together(right, nothing, right)

Clause 12, line 40:

?n = 1, ?q = nothing, ?a = 1, ?b = 2, ?c = 3, ?p = right, ?x = 3, ?y = 1, ?z = 2, ?m = 6, ?r = right

- move(1, nothing, \[1, 2, 3\])
- goes(right, 1, 3)
- goes(right, 2, 1)
- goes(right, 3, 2)
- move(6, right, \[3, 1, 2\])

### goes(right, 1, 3)

Clause 9, line 26:

?n = 6, ?move = right, ?a = 3, ?b = 1, ?c = 2

- move(6, right, \[3, 1, 2\])

### goes(right, 2, 1)

Clause 10, line 30:

?n = 6, ?move = right, ?a = 3, ?b = 1, ?c = 2

- move(6, right, \[3, 1, 2\])

### goes(right, 3, 2)

Clause 11, line 34:

?n = 6, ?move = right, ?a = 3, ?b = 1, ?c = 2

- move(6, right, \[3, 1, 2\])

### after(swap12, nothing)

Clause 13, line 48:

?h = swap12, ?p = swap12, ?r = nothing

- small(swap12)
- together(swap12, swap12, nothing)

### together(swap12, swap12, nothing)

Clause 12, line 40:

?n = 2, ?q = swap12, ?a = 2, ?b = 1, ?c = 3, ?p = swap12, ?x = 1, ?y = 2, ?z = 3, ?m = 1, ?r = nothing

- move(2, swap12, \[2, 1, 3\])
- goes(swap12, 2, 1)
- goes(swap12, 1, 2)
- goes(swap12, 3, 3)
- move(1, nothing, \[1, 2, 3\])

### after(left, swap13)

Clause 13, line 48:

?h = swap12, ?p = left, ?r = swap13

- small(swap12)
- together(left, swap12, swap13)

### together(left, swap12, swap13)

Clause 12, line 40:

?n = 2, ?q = swap12, ?a = 2, ?b = 1, ?c = 3, ?p = left, ?x = 3, ?y = 2, ?z = 1, ?m = 3, ?r = swap13

- move(2, swap12, \[2, 1, 3\])
- goes(left, 2, 3)
- goes(left, 1, 2)
- goes(left, 3, 1)
- move(3, swap13, \[3, 2, 1\])

### after(right, swap23)

Clause 13, line 48:

?h = swap12, ?p = right, ?r = swap23

- small(swap12)
- together(right, swap12, swap23)

### together(right, swap12, swap23)

Clause 12, line 40:

?n = 2, ?q = swap12, ?a = 2, ?b = 1, ?c = 3, ?p = right, ?x = 1, ?y = 3, ?z = 2, ?m = 4, ?r = swap23

- move(2, swap12, \[2, 1, 3\])
- goes(right, 2, 1)
- goes(right, 1, 3)
- goes(right, 3, 2)
- move(4, swap23, \[1, 3, 2\])

### together(nothing, swap13, swap13)

Clause 12, line 40:

?n = 3, ?q = swap13, ?a = 3, ?b = 2, ?c = 1, ?p = nothing, ?x = 3, ?y = 2, ?z = 1, ?m = 3, ?r = swap13

- move(3, swap13, \[3, 2, 1\])
- goes(nothing, 3, 3)
- goes(nothing, 2, 2)
- goes(nothing, 1, 1)
- move(3, swap13, \[3, 2, 1\])

### together(swap12, swap13, right)

Clause 12, line 40:

?n = 3, ?q = swap13, ?a = 3, ?b = 2, ?c = 1, ?p = swap12, ?x = 3, ?y = 1, ?z = 2, ?m = 6, ?r = right

- move(3, swap13, \[3, 2, 1\])
- goes(swap12, 3, 3)
- goes(swap12, 2, 1)
- goes(swap12, 1, 2)
- move(6, right, \[3, 1, 2\])

### together(swap13, swap13, nothing)

Clause 12, line 40:

?n = 3, ?q = swap13, ?a = 3, ?b = 2, ?c = 1, ?p = swap13, ?x = 1, ?y = 2, ?z = 3, ?m = 1, ?r = nothing

- move(3, swap13, \[3, 2, 1\])
- goes(swap13, 3, 1)
- goes(swap13, 2, 2)
- goes(swap13, 1, 3)
- move(1, nothing, \[1, 2, 3\])

### together(swap23, swap13, left)

Clause 12, line 40:

?n = 3, ?q = swap13, ?a = 3, ?b = 2, ?c = 1, ?p = swap23, ?x = 2, ?y = 3, ?z = 1, ?m = 5, ?r = left

- move(3, swap13, \[3, 2, 1\])
- goes(swap23, 3, 2)
- goes(swap23, 2, 3)
- goes(swap23, 1, 1)
- move(5, left, \[2, 3, 1\])

### together(left, swap13, swap23)

Clause 12, line 40:

?n = 3, ?q = swap13, ?a = 3, ?b = 2, ?c = 1, ?p = left, ?x = 1, ?y = 3, ?z = 2, ?m = 4, ?r = swap23

- move(3, swap13, \[3, 2, 1\])
- goes(left, 3, 1)
- goes(left, 2, 3)
- goes(left, 1, 2)
- move(4, swap23, \[1, 3, 2\])

### together(right, swap13, swap12)

Clause 12, line 40:

?n = 3, ?q = swap13, ?a = 3, ?b = 2, ?c = 1, ?p = right, ?x = 2, ?y = 1, ?z = 3, ?m = 2, ?r = swap12

- move(3, swap13, \[3, 2, 1\])
- goes(right, 3, 2)
- goes(right, 2, 1)
- goes(right, 1, 3)
- move(2, swap12, \[2, 1, 3\])

### together(nothing, swap23, swap23)

Clause 12, line 40:

?n = 4, ?q = swap23, ?a = 1, ?b = 3, ?c = 2, ?p = nothing, ?x = 1, ?y = 3, ?z = 2, ?m = 4, ?r = swap23

- move(4, swap23, \[1, 3, 2\])
- goes(nothing, 1, 1)
- goes(nothing, 3, 3)
- goes(nothing, 2, 2)
- move(4, swap23, \[1, 3, 2\])

### together(swap12, swap23, left)

Clause 12, line 40:

?n = 4, ?q = swap23, ?a = 1, ?b = 3, ?c = 2, ?p = swap12, ?x = 2, ?y = 3, ?z = 1, ?m = 5, ?r = left

- move(4, swap23, \[1, 3, 2\])
- goes(swap12, 1, 2)
- goes(swap12, 3, 3)
- goes(swap12, 2, 1)
- move(5, left, \[2, 3, 1\])

### together(swap13, swap23, right)

Clause 12, line 40:

?n = 4, ?q = swap23, ?a = 1, ?b = 3, ?c = 2, ?p = swap13, ?x = 3, ?y = 1, ?z = 2, ?m = 6, ?r = right

- move(4, swap23, \[1, 3, 2\])
- goes(swap13, 1, 3)
- goes(swap13, 3, 1)
- goes(swap13, 2, 2)
- move(6, right, \[3, 1, 2\])

### together(swap23, swap23, nothing)

Clause 12, line 40:

?n = 4, ?q = swap23, ?a = 1, ?b = 3, ?c = 2, ?p = swap23, ?x = 1, ?y = 2, ?z = 3, ?m = 1, ?r = nothing

- move(4, swap23, \[1, 3, 2\])
- goes(swap23, 1, 1)
- goes(swap23, 3, 2)
- goes(swap23, 2, 3)
- move(1, nothing, \[1, 2, 3\])

### together(left, swap23, swap12)

Clause 12, line 40:

?n = 4, ?q = swap23, ?a = 1, ?b = 3, ?c = 2, ?p = left, ?x = 2, ?y = 1, ?z = 3, ?m = 2, ?r = swap12

- move(4, swap23, \[1, 3, 2\])
- goes(left, 1, 2)
- goes(left, 3, 1)
- goes(left, 2, 3)
- move(2, swap12, \[2, 1, 3\])

### together(right, swap23, swap13)

Clause 12, line 40:

?n = 4, ?q = swap23, ?a = 1, ?b = 3, ?c = 2, ?p = right, ?x = 3, ?y = 2, ?z = 1, ?m = 3, ?r = swap13

- move(4, swap23, \[1, 3, 2\])
- goes(right, 1, 3)
- goes(right, 3, 2)
- goes(right, 2, 1)
- move(3, swap13, \[3, 2, 1\])

### together(nothing, left, left)

Clause 12, line 40:

?n = 5, ?q = left, ?a = 2, ?b = 3, ?c = 1, ?p = nothing, ?x = 2, ?y = 3, ?z = 1, ?m = 5, ?r = left

- move(5, left, \[2, 3, 1\])
- goes(nothing, 2, 2)
- goes(nothing, 3, 3)
- goes(nothing, 1, 1)
- move(5, left, \[2, 3, 1\])

### together(swap12, left, swap23)

Clause 12, line 40:

?n = 5, ?q = left, ?a = 2, ?b = 3, ?c = 1, ?p = swap12, ?x = 1, ?y = 3, ?z = 2, ?m = 4, ?r = swap23

- move(5, left, \[2, 3, 1\])
- goes(swap12, 2, 1)
- goes(swap12, 3, 3)
- goes(swap12, 1, 2)
- move(4, swap23, \[1, 3, 2\])

### together(swap13, left, swap12)

Clause 12, line 40:

?n = 5, ?q = left, ?a = 2, ?b = 3, ?c = 1, ?p = swap13, ?x = 2, ?y = 1, ?z = 3, ?m = 2, ?r = swap12

- move(5, left, \[2, 3, 1\])
- goes(swap13, 2, 2)
- goes(swap13, 3, 1)
- goes(swap13, 1, 3)
- move(2, swap12, \[2, 1, 3\])

### together(swap23, left, swap13)

Clause 12, line 40:

?n = 5, ?q = left, ?a = 2, ?b = 3, ?c = 1, ?p = swap23, ?x = 3, ?y = 2, ?z = 1, ?m = 3, ?r = swap13

- move(5, left, \[2, 3, 1\])
- goes(swap23, 2, 3)
- goes(swap23, 3, 2)
- goes(swap23, 1, 1)
- move(3, swap13, \[3, 2, 1\])

### together(left, left, right)

Clause 12, line 40:

?n = 5, ?q = left, ?a = 2, ?b = 3, ?c = 1, ?p = left, ?x = 3, ?y = 1, ?z = 2, ?m = 6, ?r = right

- move(5, left, \[2, 3, 1\])
- goes(left, 2, 3)
- goes(left, 3, 1)
- goes(left, 1, 2)
- move(6, right, \[3, 1, 2\])

### together(right, left, nothing)

Clause 12, line 40:

?n = 5, ?q = left, ?a = 2, ?b = 3, ?c = 1, ?p = right, ?x = 1, ?y = 2, ?z = 3, ?m = 1, ?r = nothing

- move(5, left, \[2, 3, 1\])
- goes(right, 2, 1)
- goes(right, 3, 2)
- goes(right, 1, 3)
- move(1, nothing, \[1, 2, 3\])

### together(nothing, right, right)

Clause 12, line 40:

?n = 6, ?q = right, ?a = 3, ?b = 1, ?c = 2, ?p = nothing, ?x = 3, ?y = 1, ?z = 2, ?m = 6, ?r = right

- move(6, right, \[3, 1, 2\])
- goes(nothing, 3, 3)
- goes(nothing, 1, 1)
- goes(nothing, 2, 2)
- move(6, right, \[3, 1, 2\])

### together(swap12, right, swap13)

Clause 12, line 40:

?n = 6, ?q = right, ?a = 3, ?b = 1, ?c = 2, ?p = swap12, ?x = 3, ?y = 2, ?z = 1, ?m = 3, ?r = swap13

- move(6, right, \[3, 1, 2\])
- goes(swap12, 3, 3)
- goes(swap12, 1, 2)
- goes(swap12, 2, 1)
- move(3, swap13, \[3, 2, 1\])

### together(swap13, right, swap23)

Clause 12, line 40:

?n = 6, ?q = right, ?a = 3, ?b = 1, ?c = 2, ?p = swap13, ?x = 1, ?y = 3, ?z = 2, ?m = 4, ?r = swap23

- move(6, right, \[3, 1, 2\])
- goes(swap13, 3, 1)
- goes(swap13, 1, 3)
- goes(swap13, 2, 2)
- move(4, swap23, \[1, 3, 2\])

### together(swap23, right, swap12)

Clause 12, line 40:

?n = 6, ?q = right, ?a = 3, ?b = 1, ?c = 2, ?p = swap23, ?x = 2, ?y = 1, ?z = 3, ?m = 2, ?r = swap12

- move(6, right, \[3, 1, 2\])
- goes(swap23, 3, 2)
- goes(swap23, 1, 1)
- goes(swap23, 2, 3)
- move(2, swap12, \[2, 1, 3\])

### together(left, right, nothing)

Clause 12, line 40:

?n = 6, ?q = right, ?a = 3, ?b = 1, ?c = 2, ?p = left, ?x = 1, ?y = 2, ?z = 3, ?m = 1, ?r = nothing

- move(6, right, \[3, 1, 2\])
- goes(left, 3, 1)
- goes(left, 1, 2)
- goes(left, 2, 3)
- move(1, nothing, \[1, 2, 3\])

### together(right, right, left)

Clause 12, line 40:

?n = 6, ?q = right, ?a = 3, ?b = 1, ?c = 2, ?p = right, ?x = 2, ?y = 3, ?z = 1, ?m = 5, ?r = left

- move(6, right, \[3, 1, 2\])
- goes(right, 3, 2)
- goes(right, 1, 3)
- goes(right, 2, 1)
- move(5, left, \[2, 3, 1\])

### question 2(6, 2, 3)

Clause 20, line 83:

?all = 6, ?small = 2, ?groups = 3

- lagrange(6, 2, 3)

### lagrange(6, 2, 3)

Clause 16, line 66:

?n = ?D, ?move = ?E, ?list = ?F, `List0` = \[\[1, nothing, \[1, 2, 3\]\], \[2, swap12, \[2, 1, 3\]\], \[3, swap13, \[3, 2, 1\]\], \[4, swap23, \[1, 3, 2\]\], \[5, left, \[2, 3, 1\]\], \[6, right, \[3, 1, 2\]\]\], ?all = 6, ?h = ?G, `List1` = \[nothing, swap12\], ?small = 2, ?p = ?H, `List2` = \[nothing, swap13, swap23\], ?groups = 3

- every \[?D, ?E, ?F\] for move(?D, ?E, ?F): \[\[1, nothing, \[1, 2, 3\]\], \[2, swap12, \[2, 1, 3\]\], \[3, swap13, \[3, 2, 1\]\], \[4, swap23, \[1, 3, 2\]\], \[5, left, \[2, 3, 1\]\], \[6, right, \[3, 1, 2\]\]\]
- 6 = count(\[\[1, nothing, \[1, 2, 3\]\], \[2, swap12, \[2, 1, 3\]\], \[3, swap13, \[3, 2, 1\]\], \[4, swap23, \[1, 3, 2\]\], \[5, left, \[2, 3, 1\]\], \[6, right, \[3, 1, 2\]\]\])
- every ?G for small(?G): \[nothing, swap12\]
- 2 = count(\[nothing, swap12\])
- every ?H for group(?H, ?H): \[nothing, swap13, swap23\]
- 3 = count(\[nothing, swap13, swap23\])
- 6 = 2 \* 3

### question 3(swap13, left)

Clause 22, line 84:

?p = swap13, ?r = left

- differs(swap13, left)

### differs(swap13, left)

Clause 17, line 75:

?p = swap13, ?r = left

- after(swap13, left)
- not before(swap13, left)

### question 3(swap23, right)

Clause 22, line 84:

?p = swap23, ?r = right

- differs(swap23, right)

### differs(swap23, right)

Clause 17, line 75:

?p = swap23, ?r = right

- after(swap23, right)
- not before(swap23, right)

### question 3(left, swap13)

Clause 22, line 84:

?p = left, ?r = swap13

- differs(left, swap13)

### differs(left, swap13)

Clause 17, line 75:

?p = left, ?r = swap13

- after(left, swap13)
- not before(left, swap13)

### question 3(right, swap23)

Clause 22, line 84:

?p = right, ?r = swap23

- differs(right, swap23)

### differs(right, swap23)

Clause 17, line 75:

?p = right, ?r = swap23

- after(right, swap23)
- not before(right, swap23)

### before(nothing, nothing)

Clause 14, line 53:

?h = nothing, ?p = nothing, ?r = nothing

- small(nothing)
- together(nothing, nothing, nothing)

### before(swap12, swap12)

Clause 14, line 53:

?h = nothing, ?p = swap12, ?r = swap12

- small(nothing)
- together(nothing, swap12, swap12)

### before(swap13, swap13)

Clause 14, line 53:

?h = nothing, ?p = swap13, ?r = swap13

- small(nothing)
- together(nothing, swap13, swap13)

### before(swap23, swap23)

Clause 14, line 53:

?h = nothing, ?p = swap23, ?r = swap23

- small(nothing)
- together(nothing, swap23, swap23)

### before(left, left)

Clause 14, line 53:

?h = nothing, ?p = left, ?r = left

- small(nothing)
- together(nothing, left, left)

### before(right, right)

Clause 14, line 53:

?h = nothing, ?p = right, ?r = right

- small(nothing)
- together(nothing, right, right)

### before(nothing, swap12)

Clause 14, line 53:

?h = swap12, ?p = nothing, ?r = swap12

- small(swap12)
- together(swap12, nothing, swap12)

### before(swap12, nothing)

Clause 14, line 53:

?h = swap12, ?p = swap12, ?r = nothing

- small(swap12)
- together(swap12, swap12, nothing)

### before(swap13, right)

Clause 14, line 53:

?h = swap12, ?p = swap13, ?r = right

- small(swap12)
- together(swap12, swap13, right)

### before(swap23, left)

Clause 14, line 53:

?h = swap12, ?p = swap23, ?r = left

- small(swap12)
- together(swap12, swap23, left)

### before(left, swap23)

Clause 14, line 53:

?h = swap12, ?p = left, ?r = swap23

- small(swap12)
- together(swap12, left, swap23)

### before(right, swap13)

Clause 14, line 53:

?h = swap12, ?p = right, ?r = swap13

- small(swap12)
- together(swap12, right, swap13)

### check 1 holds(nothing, nothing)

Clause 24, line 90:

?p = nothing, ?r = nothing, ?n = 1, ?list = \[1, 2, 3\], ?any = ?I, `List0` = \[nothing\], `Total0` = 1, ?any_1 = ?J, `List1` = \[nothing, swap12\], `Total1` = 2, ?h = ?K, `List2` = \[nothing, swap12\]

- group(nothing, nothing)
- move(1, nothing, \[1, 2, 3\])
- every ?I for group(?I, nothing): \[nothing\]
- 1 = count(\[nothing\])
- 1 = 1
- every ?J for group(nothing, ?J): \[nothing, swap12\]
- 2 = count(\[nothing, swap12\])
- every ?K for small(?K): \[nothing, swap12\]
- 2 = count(\[nothing, swap12\])

### check 1 holds(swap13, swap13)

Clause 24, line 90:

?p = swap13, ?r = swap13, ?n = 3, ?list = \[3, 2, 1\], ?any = ?I, `List0` = \[swap13\], `Total0` = 1, ?any_1 = ?J, `List1` = \[left, swap13\], `Total1` = 2, ?h = ?K, `List2` = \[nothing, swap12\]

- group(swap13, swap13)
- move(3, swap13, \[3, 2, 1\])
- every ?I for group(?I, swap13): \[swap13\]
- 1 = count(\[swap13\])
- 1 = 1
- every ?J for group(swap13, ?J): \[left, swap13\]
- 2 = count(\[left, swap13\])
- every ?K for small(?K): \[nothing, swap12\]
- 2 = count(\[nothing, swap12\])

### check 1 holds(swap23, swap23)

Clause 24, line 90:

?p = swap23, ?r = swap23, ?n = 4, ?list = \[1, 3, 2\], ?any = ?I, `List0` = \[swap23\], `Total0` = 1, ?any_1 = ?J, `List1` = \[right, swap23\], `Total1` = 2, ?h = ?K, `List2` = \[nothing, swap12\]

- group(swap23, swap23)
- move(4, swap23, \[1, 3, 2\])
- every ?I for group(?I, swap23): \[swap23\]
- 1 = count(\[swap23\])
- 1 = 1
- every ?J for group(swap23, ?J): \[right, swap23\]
- 2 = count(\[right, swap23\])
- every ?K for small(?K): \[nothing, swap12\]
- 2 = count(\[nothing, swap12\])

### check 1 holds(nothing, swap12)

Clause 24, line 90:

?p = nothing, ?r = swap12, ?n = 2, ?list = \[2, 1, 3\], ?any = ?I, `List0` = \[nothing\], `Total0` = 1, ?any_1 = ?J, `List1` = \[nothing, swap12\], `Total1` = 2, ?h = ?K, `List2` = \[nothing, swap12\]

- group(nothing, swap12)
- move(2, swap12, \[2, 1, 3\])
- every ?I for group(?I, swap12): \[nothing\]
- 1 = count(\[nothing\])
- 1 = 1
- every ?J for group(nothing, ?J): \[nothing, swap12\]
- 2 = count(\[nothing, swap12\])
- every ?K for small(?K): \[nothing, swap12\]
- 2 = count(\[nothing, swap12\])

### check 1 holds(swap13, left)

Clause 24, line 90:

?p = swap13, ?r = left, ?n = 5, ?list = \[2, 3, 1\], ?any = ?I, `List0` = \[swap13\], `Total0` = 1, ?any_1 = ?J, `List1` = \[left, swap13\], `Total1` = 2, ?h = ?K, `List2` = \[nothing, swap12\]

- group(swap13, left)
- move(5, left, \[2, 3, 1\])
- every ?I for group(?I, left): \[swap13\]
- 1 = count(\[swap13\])
- 1 = 1
- every ?J for group(swap13, ?J): \[left, swap13\]
- 2 = count(\[left, swap13\])
- every ?K for small(?K): \[nothing, swap12\]
- 2 = count(\[nothing, swap12\])

### check 1 holds(swap23, right)

Clause 24, line 90:

?p = swap23, ?r = right, ?n = 6, ?list = \[3, 1, 2\], ?any = ?I, `List0` = \[swap23\], `Total0` = 1, ?any_1 = ?J, `List1` = \[right, swap23\], `Total1` = 2, ?h = ?K, `List2` = \[nothing, swap12\]

- group(swap23, right)
- move(6, right, \[3, 1, 2\])
- every ?I for group(?I, right): \[swap23\]
- 1 = count(\[swap23\])
- 1 = 1
- every ?J for group(swap23, ?J): \[right, swap23\]
- 2 = count(\[right, swap23\])
- every ?K for small(?K): \[nothing, swap12\]
- 2 = count(\[nothing, swap12\])

### check 2 holds(swap13, left)

Clause 28, line 96:

?p = swap13, ?r = left, ?q = right

- differs(swap13, left)
- together(swap13, swap12, left)
- together(swap12, swap13, right)
- right \!= left

### check 2 holds(swap23, right)

Clause 28, line 96:

?p = swap23, ?r = right, ?q = left

- differs(swap23, right)
- together(swap23, swap12, right)
- together(swap12, swap23, left)
- left \!= right

### check 2 holds(left, swap13)

Clause 28, line 96:

?p = left, ?r = swap13, ?q = swap23

- differs(left, swap13)
- together(left, swap12, swap13)
- together(swap12, left, swap23)
- swap23 \!= swap13

### check 2 holds(right, swap23)

Clause 28, line 96:

?p = right, ?r = swap23, ?q = swap13

- differs(right, swap23)
- together(right, swap12, swap23)
- together(swap12, right, swap13)
- swap13 \!= swap23

### check 3 holds(nothing, nothing, nothing)

Clause 32, line 104:

?p = nothing, ?q = nothing, ?r = nothing, ?s = left, ?t = left

- together(nothing, nothing, nothing)
- together(nothing, left, left)
- together(nothing, left, left)
- together(nothing, left, left)

### check 3 holds(swap12, nothing, swap12)

Clause 32, line 104:

?p = swap12, ?q = nothing, ?r = swap12, ?s = swap23, ?t = left

- together(swap12, nothing, swap12)
- together(swap12, left, swap23)
- together(nothing, left, left)
- together(swap12, left, swap23)

### check 3 holds(swap13, nothing, swap13)

Clause 32, line 104:

?p = swap13, ?q = nothing, ?r = swap13, ?s = swap12, ?t = left

- together(swap13, nothing, swap13)
- together(swap13, left, swap12)
- together(nothing, left, left)
- together(swap13, left, swap12)

### check 3 holds(swap23, nothing, swap23)

Clause 32, line 104:

?p = swap23, ?q = nothing, ?r = swap23, ?s = swap13, ?t = left

- together(swap23, nothing, swap23)
- together(swap23, left, swap13)
- together(nothing, left, left)
- together(swap23, left, swap13)

### check 3 holds(left, nothing, left)

Clause 32, line 104:

?p = left, ?q = nothing, ?r = left, ?s = right, ?t = left

- together(left, nothing, left)
- together(left, left, right)
- together(nothing, left, left)
- together(left, left, right)

### check 3 holds(right, nothing, right)

Clause 32, line 104:

?p = right, ?q = nothing, ?r = right, ?s = nothing, ?t = left

- together(right, nothing, right)
- together(right, left, nothing)
- together(nothing, left, left)
- together(right, left, nothing)

### check 3 holds(nothing, swap12, swap12)

Clause 32, line 104:

?p = nothing, ?q = swap12, ?r = swap12, ?s = swap23, ?t = swap23

- together(nothing, swap12, swap12)
- together(swap12, left, swap23)
- together(swap12, left, swap23)
- together(nothing, swap23, swap23)

### check 3 holds(swap12, swap12, nothing)

Clause 32, line 104:

?p = swap12, ?q = swap12, ?r = nothing, ?s = left, ?t = swap23

- together(swap12, swap12, nothing)
- together(nothing, left, left)
- together(swap12, left, swap23)
- together(swap12, swap23, left)

### check 3 holds(swap13, swap12, left)

Clause 32, line 104:

?p = swap13, ?q = swap12, ?r = left, ?s = right, ?t = swap23

- together(swap13, swap12, left)
- together(left, left, right)
- together(swap12, left, swap23)
- together(swap13, swap23, right)

### check 3 holds(swap23, swap12, right)

Clause 32, line 104:

?p = swap23, ?q = swap12, ?r = right, ?s = nothing, ?t = swap23

- together(swap23, swap12, right)
- together(right, left, nothing)
- together(swap12, left, swap23)
- together(swap23, swap23, nothing)

### check 3 holds(left, swap12, swap13)

Clause 32, line 104:

?p = left, ?q = swap12, ?r = swap13, ?s = swap12, ?t = swap23

- together(left, swap12, swap13)
- together(swap13, left, swap12)
- together(swap12, left, swap23)
- together(left, swap23, swap12)

### check 3 holds(right, swap12, swap23)

Clause 32, line 104:

?p = right, ?q = swap12, ?r = swap23, ?s = swap13, ?t = swap23

- together(right, swap12, swap23)
- together(swap23, left, swap13)
- together(swap12, left, swap23)
- together(right, swap23, swap13)

### check 3 holds(nothing, swap13, swap13)

Clause 32, line 104:

?p = nothing, ?q = swap13, ?r = swap13, ?s = swap12, ?t = swap12

- together(nothing, swap13, swap13)
- together(swap13, left, swap12)
- together(swap13, left, swap12)
- together(nothing, swap12, swap12)

### check 3 holds(swap12, swap13, right)

Clause 32, line 104:

?p = swap12, ?q = swap13, ?r = right, ?s = nothing, ?t = swap12

- together(swap12, swap13, right)
- together(right, left, nothing)
- together(swap13, left, swap12)
- together(swap12, swap12, nothing)

### check 3 holds(swap13, swap13, nothing)

Clause 32, line 104:

?p = swap13, ?q = swap13, ?r = nothing, ?s = left, ?t = swap12

- together(swap13, swap13, nothing)
- together(nothing, left, left)
- together(swap13, left, swap12)
- together(swap13, swap12, left)

### check 3 holds(swap23, swap13, left)

Clause 32, line 104:

?p = swap23, ?q = swap13, ?r = left, ?s = right, ?t = swap12

- together(swap23, swap13, left)
- together(left, left, right)
- together(swap13, left, swap12)
- together(swap23, swap12, right)

### check 3 holds(left, swap13, swap23)

Clause 32, line 104:

?p = left, ?q = swap13, ?r = swap23, ?s = swap13, ?t = swap12

- together(left, swap13, swap23)
- together(swap23, left, swap13)
- together(swap13, left, swap12)
- together(left, swap12, swap13)

### check 3 holds(right, swap13, swap12)

Clause 32, line 104:

?p = right, ?q = swap13, ?r = swap12, ?s = swap23, ?t = swap12

- together(right, swap13, swap12)
- together(swap12, left, swap23)
- together(swap13, left, swap12)
- together(right, swap12, swap23)

### check 3 holds(nothing, swap23, swap23)

Clause 32, line 104:

?p = nothing, ?q = swap23, ?r = swap23, ?s = swap13, ?t = swap13

- together(nothing, swap23, swap23)
- together(swap23, left, swap13)
- together(swap23, left, swap13)
- together(nothing, swap13, swap13)

### check 3 holds(swap12, swap23, left)

Clause 32, line 104:

?p = swap12, ?q = swap23, ?r = left, ?s = right, ?t = swap13

- together(swap12, swap23, left)
- together(left, left, right)
- together(swap23, left, swap13)
- together(swap12, swap13, right)

### check 3 holds(swap13, swap23, right)

Clause 32, line 104:

?p = swap13, ?q = swap23, ?r = right, ?s = nothing, ?t = swap13

- together(swap13, swap23, right)
- together(right, left, nothing)
- together(swap23, left, swap13)
- together(swap13, swap13, nothing)

### check 3 holds(swap23, swap23, nothing)

Clause 32, line 104:

?p = swap23, ?q = swap23, ?r = nothing, ?s = left, ?t = swap13

- together(swap23, swap23, nothing)
- together(nothing, left, left)
- together(swap23, left, swap13)
- together(swap23, swap13, left)

### check 3 holds(left, swap23, swap12)

Clause 32, line 104:

?p = left, ?q = swap23, ?r = swap12, ?s = swap23, ?t = swap13

- together(left, swap23, swap12)
- together(swap12, left, swap23)
- together(swap23, left, swap13)
- together(left, swap13, swap23)

### check 3 holds(right, swap23, swap13)

Clause 32, line 104:

?p = right, ?q = swap23, ?r = swap13, ?s = swap12, ?t = swap13

- together(right, swap23, swap13)
- together(swap13, left, swap12)
- together(swap23, left, swap13)
- together(right, swap13, swap12)

### check 3 holds(nothing, left, left)

Clause 32, line 104:

?p = nothing, ?q = left, ?r = left, ?s = right, ?t = right

- together(nothing, left, left)
- together(left, left, right)
- together(left, left, right)
- together(nothing, right, right)

### check 3 holds(swap12, left, swap23)

Clause 32, line 104:

?p = swap12, ?q = left, ?r = swap23, ?s = swap13, ?t = right

- together(swap12, left, swap23)
- together(swap23, left, swap13)
- together(left, left, right)
- together(swap12, right, swap13)

### check 3 holds(swap13, left, swap12)

Clause 32, line 104:

?p = swap13, ?q = left, ?r = swap12, ?s = swap23, ?t = right

- together(swap13, left, swap12)
- together(swap12, left, swap23)
- together(left, left, right)
- together(swap13, right, swap23)

### check 3 holds(swap23, left, swap13)

Clause 32, line 104:

?p = swap23, ?q = left, ?r = swap13, ?s = swap12, ?t = right

- together(swap23, left, swap13)
- together(swap13, left, swap12)
- together(left, left, right)
- together(swap23, right, swap12)

### check 3 holds(left, left, right)

Clause 32, line 104:

?p = left, ?q = left, ?r = right, ?s = nothing, ?t = right

- together(left, left, right)
- together(right, left, nothing)
- together(left, left, right)
- together(left, right, nothing)

### check 3 holds(right, left, nothing)

Clause 32, line 104:

?p = right, ?q = left, ?r = nothing, ?s = left, ?t = right

- together(right, left, nothing)
- together(nothing, left, left)
- together(left, left, right)
- together(right, right, left)

### check 3 holds(nothing, right, right)

Clause 32, line 104:

?p = nothing, ?q = right, ?r = right, ?s = nothing, ?t = nothing

- together(nothing, right, right)
- together(right, left, nothing)
- together(right, left, nothing)
- together(nothing, nothing, nothing)

### check 3 holds(swap12, right, swap13)

Clause 32, line 104:

?p = swap12, ?q = right, ?r = swap13, ?s = swap12, ?t = nothing

- together(swap12, right, swap13)
- together(swap13, left, swap12)
- together(right, left, nothing)
- together(swap12, nothing, swap12)

### check 3 holds(swap13, right, swap23)

Clause 32, line 104:

?p = swap13, ?q = right, ?r = swap23, ?s = swap13, ?t = nothing

- together(swap13, right, swap23)
- together(swap23, left, swap13)
- together(right, left, nothing)
- together(swap13, nothing, swap13)

### check 3 holds(swap23, right, swap12)

Clause 32, line 104:

?p = swap23, ?q = right, ?r = swap12, ?s = swap23, ?t = nothing

- together(swap23, right, swap12)
- together(swap12, left, swap23)
- together(right, left, nothing)
- together(swap23, nothing, swap23)

### check 3 holds(left, right, nothing)

Clause 32, line 104:

?p = left, ?q = right, ?r = nothing, ?s = left, ?t = nothing

- together(left, right, nothing)
- together(nothing, left, left)
- together(right, left, nothing)
- together(left, nothing, left)

### check 3 holds(right, right, left)

Clause 32, line 104:

?p = right, ?q = right, ?r = left, ?s = right, ?t = nothing

- together(right, right, left)
- together(left, left, right)
- together(right, left, nothing)
- together(right, nothing, right)

## Derived facts

### question 1(?L, ?M)

- question 1(nothing, nothing)
- question 1(swap13, swap13)
- question 1(swap23, swap23)
- question 1(nothing, swap12)
- question 1(swap13, left)
- question 1(swap23, right)

### group(?L, ?M)

- group(nothing, nothing)
- group(swap13, swap13)
- group(swap23, swap23)
- group(nothing, swap12)
- group(swap13, left)
- group(swap23, right)

### after(?L, ?M)

- after(nothing, nothing)
- after(swap12, swap12)
- after(swap13, swap13)
- after(swap23, swap23)
- after(left, left)
- after(right, right)
- after(nothing, swap12)
- after(swap12, nothing)
- after(swap13, left)
- after(swap23, right)
- after(left, swap13)
- after(right, swap23)

### together(?L, ?M, ?N)

- together(nothing, nothing, nothing)
- together(swap12, nothing, swap12)
- together(swap13, nothing, swap13)
- together(swap23, nothing, swap23)
- together(left, nothing, left)
- together(right, nothing, right)
- together(nothing, swap12, swap12)
- together(swap12, swap12, nothing)
- together(swap13, swap12, left)
- together(swap23, swap12, right)
- together(left, swap12, swap13)
- together(right, swap12, swap23)
- together(nothing, swap13, swap13)
- together(swap12, swap13, right)
- together(swap13, swap13, nothing)
- together(swap23, swap13, left)
- together(left, swap13, swap23)
- together(right, swap13, swap12)
- together(nothing, swap23, swap23)
- together(swap12, swap23, left)
- together(swap13, swap23, right)
- together(swap23, swap23, nothing)
- together(left, swap23, swap12)
- together(right, swap23, swap13)
- together(nothing, left, left)
- together(swap12, left, swap23)
- together(swap13, left, swap12)
- together(swap23, left, swap13)
- together(left, left, right)
- together(right, left, nothing)
- together(nothing, right, right)
- together(swap12, right, swap13)
- together(swap13, right, swap23)
- together(swap23, right, swap12)
- together(left, right, nothing)
- together(right, right, left)

### goes(?L, ?M, ?N)

- goes(nothing, 1, 1)
- goes(swap12, 1, 2)
- goes(swap13, 1, 3)
- goes(swap23, 1, 1)
- goes(left, 1, 2)
- goes(right, 1, 3)
- goes(nothing, 2, 2)
- goes(swap12, 2, 1)
- goes(swap13, 2, 2)
- goes(swap23, 2, 3)
- goes(left, 2, 3)
- goes(right, 2, 1)
- goes(nothing, 3, 3)
- goes(swap12, 3, 3)
- goes(swap13, 3, 1)
- goes(swap23, 3, 2)
- goes(left, 3, 1)
- goes(right, 3, 2)

### question 2(?L, ?M, ?N)

- question 2(6, 2, 3)

### lagrange(?L, ?M, ?N)

- lagrange(6, 2, 3)

### question 3(?L, ?M)

- question 3(swap13, left)
- question 3(swap23, right)
- question 3(left, swap13)
- question 3(right, swap23)

### differs(?L, ?M)

- differs(swap13, left)
- differs(swap23, right)
- differs(left, swap13)
- differs(right, swap23)

### before(?L, ?M)

- before(nothing, nothing)
- before(swap12, swap12)
- before(swap13, swap13)
- before(swap23, swap23)
- before(left, left)
- before(right, right)
- before(nothing, swap12)
- before(swap12, nothing)
- before(swap13, right)
- before(swap23, left)
- before(left, swap23)
- before(right, swap13)

### check 1 holds(?L, ?M)

- check 1 holds(nothing, nothing)
- check 1 holds(swap13, swap13)
- check 1 holds(swap23, swap23)
- check 1 holds(nothing, swap12)
- check 1 holds(swap13, left)
- check 1 holds(swap23, right)

### check 1 fails(?L, ?M)

No answers.

### check 2 holds(?L, ?M)

- check 2 holds(swap13, left)
- check 2 holds(swap23, right)
- check 2 holds(left, swap13)
- check 2 holds(right, swap23)

### check 2 fails(?L, ?M)

No answers.

### check 3 holds(?L, ?M, ?N)

- check 3 holds(nothing, nothing, nothing)
- check 3 holds(swap12, nothing, swap12)
- check 3 holds(swap13, nothing, swap13)
- check 3 holds(swap23, nothing, swap23)
- check 3 holds(left, nothing, left)
- check 3 holds(right, nothing, right)
- check 3 holds(nothing, swap12, swap12)
- check 3 holds(swap12, swap12, nothing)
- check 3 holds(swap13, swap12, left)
- check 3 holds(swap23, swap12, right)
- check 3 holds(left, swap12, swap13)
- check 3 holds(right, swap12, swap23)
- check 3 holds(nothing, swap13, swap13)
- check 3 holds(swap12, swap13, right)
- check 3 holds(swap13, swap13, nothing)
- check 3 holds(swap23, swap13, left)
- check 3 holds(left, swap13, swap23)
- check 3 holds(right, swap13, swap12)
- check 3 holds(nothing, swap23, swap23)
- check 3 holds(swap12, swap23, left)
- check 3 holds(swap13, swap23, right)
- check 3 holds(swap23, swap23, nothing)
- check 3 holds(left, swap23, swap12)
- check 3 holds(right, swap23, swap13)
- check 3 holds(nothing, left, left)
- check 3 holds(swap12, left, swap23)
- check 3 holds(swap13, left, swap12)
- check 3 holds(swap23, left, swap13)
- check 3 holds(left, left, right)
- check 3 holds(right, left, nothing)
- check 3 holds(nothing, right, right)
- check 3 holds(swap12, right, swap13)
- check 3 holds(swap13, right, swap23)
- check 3 holds(swap23, right, swap12)
- check 3 holds(left, right, nothing)
- check 3 holds(right, right, left)

### check 3 fails(?L, ?M, ?N)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(nothing, nothing)
- question 1(swap13, swap13)
- question 1(swap23, swap23)
- question 1(nothing, swap12)
- question 1(swap13, left)
- question 1(swap23, right)

### group(?C, ?D)

- group(nothing, nothing)
- group(swap13, swap13)
- group(swap23, swap23)
- group(nothing, swap12)
- group(swap13, left)
- group(swap23, right)

### after(?E, ?F)

- after(nothing, nothing)
- after(swap12, swap12)
- after(swap13, swap13)
- after(swap23, swap23)
- after(left, left)
- after(right, right)
- after(nothing, swap12)
- after(swap12, nothing)
- after(swap13, left)
- after(swap23, right)
- after(left, swap13)
- after(right, swap23)

### after(nothing, ?G)

- after(nothing, nothing)
- after(nothing, swap12)

### md:ordered(1)

Yes.

### md:number(1)

Yes.

### md:ordered(2)

Yes.

### md:number(2)

Yes.

### md:min(\[1, 2\], ?H)

- md:min(\[1, 2\], 1)

### md:compare(eq, 1, 1)

Yes.

### md:order(1, 1, ?I)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?J)

- md:srl\_compare(1, 1, "=")

### after(swap12, ?G)

- after(swap12, swap12)
- after(swap12, nothing)

### md:compare(eq, 2, 1)

No.

### md:order(2, 1, ?K)

- md:order(2, 1, "\>")

### md:srl\_compare(2, 1, ?L)

- md:srl\_compare(2, 1, "\>")

### after(swap13, ?G)

- after(swap13, swap13)
- after(swap13, left)

### md:ordered(3)

Yes.

### md:number(3)

Yes.

### md:ordered(5)

Yes.

### md:number(5)

Yes.

### md:min(\[3, 5\], ?H)

- md:min(\[3, 5\], 3)

### md:compare(eq, 3, 3)

Yes.

### md:order(3, 3, ?M)

- md:order(3, 3, "=")

### md:srl\_compare(3, 3, ?N)

- md:srl\_compare(3, 3, "=")

### after(swap23, ?G)

- after(swap23, swap23)
- after(swap23, right)

### md:ordered(4)

Yes.

### md:number(4)

Yes.

### md:ordered(6)

Yes.

### md:number(6)

Yes.

### md:min(\[4, 6\], ?H)

- md:min(\[4, 6\], 4)

### md:compare(eq, 4, 4)

Yes.

### md:order(4, 4, ?O)

- md:order(4, 4, "=")

### md:srl\_compare(4, 4, ?P)

- md:srl\_compare(4, 4, "=")

### after(left, ?G)

- after(left, left)
- after(left, swap13)

### md:compare(eq, 5, 3)

No.

### md:order(5, 3, ?Q)

- md:order(5, 3, "\>")

### md:srl\_compare(5, 3, ?R)

- md:srl\_compare(5, 3, "\>")

### after(right, ?G)

- after(right, right)
- after(right, swap23)

### md:compare(eq, 6, 4)

No.

### md:order(6, 4, ?S)

- md:order(6, 4, "\>")

### md:srl\_compare(6, 4, ?T)

- md:srl\_compare(6, 4, "\>")

### md:furthest(min, \[6\], 4, ?U)

- md:furthest(min, \[6\], 4, 4)

### md:run(min, \[6\], ?V, ?W)

No answers.

### md:further(min, 6, 4, ?X)

- md:further(min, 6, 4, 4)

### md:apply(min, \[6, 4\], ?Y)

- md:apply(min, \[6, 4\], 4)

### md:calculate(min, \[6, 4\], ?Z)

- md:calculate(min, \[6, 4\], 4)

### md:furthest(min, "\[\]", 4, ?A1)

- md:furthest(min, "\[\]", 4, 4)

### md:furthest(min, \[5\], 3, ?B1)

- md:furthest(min, \[5\], 3, 3)

### md:run(min, \[5\], ?C1, ?D1)

No answers.

### md:further(min, 5, 3, ?E1)

- md:further(min, 5, 3, 3)

### md:apply(min, \[5, 3\], ?F1)

- md:apply(min, \[5, 3\], 3)

### md:calculate(min, \[5, 3\], ?G1)

- md:calculate(min, \[5, 3\], 3)

### md:furthest(min, "\[\]", 3, ?H1)

- md:furthest(min, "\[\]", 3, 3)

### md:furthest(min, \[2\], 1, ?I1)

- md:furthest(min, \[2\], 1, 1)

### md:run(min, \[2\], ?J1, ?K1)

No answers.

### md:further(min, 2, 1, ?L1)

- md:further(min, 2, 1, 1)

### md:apply(min, \[2, 1\], ?M1)

- md:apply(min, \[2, 1\], 1)

### md:calculate(min, \[2, 1\], ?N1)

- md:calculate(min, \[2, 1\], 1)

### md:furthest(min, "\[\]", 1, ?O1)

- md:furthest(min, "\[\]", 1, 1)

### together(?P1, nothing, ?Q1)

- together(nothing, nothing, nothing)
- together(swap12, nothing, swap12)
- together(swap13, nothing, swap13)
- together(swap23, nothing, swap23)
- together(left, nothing, left)
- together(right, nothing, right)

### together(?P1, swap12, ?Q1)

- together(nothing, swap12, swap12)
- together(swap12, swap12, nothing)
- together(swap13, swap12, left)
- together(swap23, swap12, right)
- together(left, swap12, swap13)
- together(right, swap12, swap23)

### goes(?R1, 1, ?S1)

- goes(nothing, 1, 1)
- goes(swap12, 1, 2)
- goes(swap13, 1, 3)
- goes(swap23, 1, 1)
- goes(left, 1, 2)
- goes(right, 1, 3)

### goes(nothing, 2, ?T1)

- goes(nothing, 2, 2)

### goes(nothing, 3, ?U1)

- goes(nothing, 3, 3)

### goes(swap12, 2, ?T1)

- goes(swap12, 2, 1)

### goes(swap12, 3, ?U1)

- goes(swap12, 3, 3)

### goes(swap13, 2, ?T1)

- goes(swap13, 2, 2)

### goes(swap13, 3, ?U1)

- goes(swap13, 3, 1)

### goes(swap23, 2, ?T1)

- goes(swap23, 2, 3)

### goes(swap23, 3, ?U1)

- goes(swap23, 3, 2)

### goes(left, 2, ?T1)

- goes(left, 2, 3)

### goes(left, 3, ?U1)

- goes(left, 3, 1)

### goes(right, 2, ?T1)

- goes(right, 2, 1)

### goes(right, 3, ?U1)

- goes(right, 3, 2)

### goes(?R1, 2, ?S1)

- goes(nothing, 2, 2)
- goes(swap12, 2, 1)
- goes(swap13, 2, 2)
- goes(swap23, 2, 3)
- goes(left, 2, 3)
- goes(right, 2, 1)

### goes(nothing, 1, ?T1)

- goes(nothing, 1, 1)

### goes(swap12, 1, ?T1)

- goes(swap12, 1, 2)

### goes(swap13, 1, ?T1)

- goes(swap13, 1, 3)

### goes(swap23, 1, ?T1)

- goes(swap23, 1, 1)

### goes(left, 1, ?T1)

- goes(left, 1, 2)

### goes(right, 1, ?T1)

- goes(right, 1, 3)

### goes(?R1, 3, ?S1)

- goes(nothing, 3, 3)
- goes(swap12, 3, 3)
- goes(swap13, 3, 1)
- goes(swap23, 3, 2)
- goes(left, 3, 1)
- goes(right, 3, 2)

### question 2(?V1, ?W1, ?X1)

- question 2(6, 2, 3)

### lagrange(?Y1, ?Z1, ?A2)

- lagrange(6, 2, 3)

### md:count(\[\[1, nothing, \[1, 2, 3\]\], \[2, swap12, \[2, 1, 3\]\], \[3, swap13, \[3, 2, 1\]\], \[4, swap23, \[1, 3, 2\]\], \[5, left, \[2, 3, 1\]\], \[6, right, \[3, 1, 2\]\]\], ?B2)

- md:count(\[\[1, nothing, \[1, 2, 3\]\], \[2, swap12, \[2, 1, 3\]\], \[3, swap13, \[3, 2, 1\]\], \[4, swap23, \[1, 3, 2\]\], \[5, left, \[2, 3, 1\]\], \[6, right, \[3, 1, 2\]\]\], 6)

### md:count(\[nothing, swap12\], ?C2)

- md:count(\[nothing, swap12\], 2)

### group(?D2, ?D2)

- group(nothing, nothing)
- group(swap13, swap13)
- group(swap23, swap23)

### md:count(\[nothing, swap13, swap23\], ?E2)

- md:count(\[nothing, swap13, swap23\], 3)

### md:compare(eq, 6, md:native(`mul(2, 3)`, \[2, 3\]))

Yes.

### md:eval(md:native(`mul(2, 3)`, \[2, 3\]), ?F2)

- md:eval(md:native(`mul(2, 3)`, \[2, 3\]), 6)

### md:all\_native(\[2, 3\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:order(6, 6, ?G2)

- md:order(6, 6, "=")

### md:srl\_compare(6, 6, ?H2)

- md:srl\_compare(6, 6, "=")

### question 3(?I2, ?J2)

- question 3(swap13, left)
- question 3(swap23, right)
- question 3(left, swap13)
- question 3(right, swap23)

### differs(?K2, ?L2)

- differs(swap13, left)
- differs(swap23, right)
- differs(left, swap13)
- differs(right, swap23)

### before(nothing, nothing)

Yes.

### before(swap12, swap12)

Yes.

### before(swap13, swap13)

Yes.

### before(swap23, swap23)

Yes.

### before(left, left)

Yes.

### before(right, right)

Yes.

### before(nothing, swap12)

Yes.

### before(swap12, nothing)

Yes.

### before(swap13, left)

No.

### before(swap23, right)

No.

### before(left, swap13)

No.

### before(right, swap23)

No.

### together(nothing, ?M2, ?N2)

- together(nothing, nothing, nothing)
- together(nothing, swap12, swap12)
- together(nothing, swap13, swap13)
- together(nothing, swap23, swap23)
- together(nothing, left, left)
- together(nothing, right, right)

### together(swap12, ?M2, ?N2)

- together(swap12, nothing, swap12)
- together(swap12, swap12, nothing)
- together(swap12, swap13, right)
- together(swap12, swap23, left)
- together(swap12, left, swap23)
- together(swap12, right, swap13)

### check 1 holds(?O2, ?P2)

- check 1 holds(nothing, nothing)
- check 1 holds(swap13, swap13)
- check 1 holds(swap23, swap23)
- check 1 holds(nothing, swap12)
- check 1 holds(swap13, left)
- check 1 holds(swap23, right)

### group(?Q2, nothing)

- group(nothing, nothing)

### md:count(\[nothing\], ?R2)

- md:count(\[nothing\], 1)

### group(nothing, ?S2)

- group(nothing, nothing)
- group(nothing, swap12)

### md:count(\[nothing, swap12\], 2)

Yes.

### group(?Q2, swap13)

- group(swap13, swap13)

### md:count(\[swap13\], ?R2)

- md:count(\[swap13\], 1)

### group(swap13, ?S2)

- group(swap13, swap13)
- group(swap13, left)

### md:count(\[left, swap13\], ?T2)

- md:count(\[left, swap13\], 2)

### group(?Q2, swap23)

- group(swap23, swap23)

### md:count(\[swap23\], ?R2)

- md:count(\[swap23\], 1)

### group(swap23, ?S2)

- group(swap23, swap23)
- group(swap23, right)

### md:count(\[right, swap23\], ?T2)

- md:count(\[right, swap23\], 2)

### group(?Q2, swap12)

- group(nothing, swap12)

### group(?Q2, left)

- group(swap13, left)

### group(?Q2, right)

- group(swap23, right)

### check 1 fails(?U2, ?V2)

No answers.

### check 1 holds(nothing, nothing)

Yes.

### check 1 holds(swap13, swap13)

Yes.

### check 1 holds(swap23, swap23)

Yes.

### check 1 holds(nothing, swap12)

Yes.

### check 1 holds(swap13, left)

Yes.

### check 1 holds(swap23, right)

Yes.

### check 2 holds(?W2, ?X2)

- check 2 holds(swap13, left)
- check 2 holds(swap23, right)
- check 2 holds(left, swap13)
- check 2 holds(right, swap23)

### together(swap13, swap12, left)

Yes.

### together(swap12, swap13, ?Y2)

- together(swap12, swap13, right)

### together(swap23, swap12, right)

Yes.

### together(swap12, swap23, ?Y2)

- together(swap12, swap23, left)

### together(left, swap12, swap13)

Yes.

### together(swap12, left, ?Y2)

- together(swap12, left, swap23)

### together(right, swap12, swap23)

Yes.

### together(swap12, right, ?Y2)

- together(swap12, right, swap13)

### check 2 fails(?Z2, ?A3)

No answers.

### check 2 holds(swap13, left)

Yes.

### check 2 holds(swap23, right)

Yes.

### check 2 holds(left, swap13)

Yes.

### check 2 holds(right, swap23)

Yes.

### check 3 holds(?B3, ?C3, ?D3)

- check 3 holds(nothing, nothing, nothing)
- check 3 holds(swap12, nothing, swap12)
- check 3 holds(swap13, nothing, swap13)
- check 3 holds(swap23, nothing, swap23)
- check 3 holds(left, nothing, left)
- check 3 holds(right, nothing, right)
- check 3 holds(nothing, swap12, swap12)
- check 3 holds(swap12, swap12, nothing)
- check 3 holds(swap13, swap12, left)
- check 3 holds(swap23, swap12, right)
- check 3 holds(left, swap12, swap13)
- check 3 holds(right, swap12, swap23)
- check 3 holds(nothing, swap13, swap13)
- check 3 holds(swap12, swap13, right)
- check 3 holds(swap13, swap13, nothing)
- check 3 holds(swap23, swap13, left)
- check 3 holds(left, swap13, swap23)
- check 3 holds(right, swap13, swap12)
- check 3 holds(nothing, swap23, swap23)
- check 3 holds(swap12, swap23, left)
- check 3 holds(swap13, swap23, right)
- check 3 holds(swap23, swap23, nothing)
- check 3 holds(left, swap23, swap12)
- check 3 holds(right, swap23, swap13)
- check 3 holds(nothing, left, left)
- check 3 holds(swap12, left, swap23)
- check 3 holds(swap13, left, swap12)
- check 3 holds(swap23, left, swap13)
- check 3 holds(left, left, right)
- check 3 holds(right, left, nothing)
- check 3 holds(nothing, right, right)
- check 3 holds(swap12, right, swap13)
- check 3 holds(swap13, right, swap23)
- check 3 holds(swap23, right, swap12)
- check 3 holds(left, right, nothing)
- check 3 holds(right, right, left)

### together(?E3, ?F3, ?G3)

- together(nothing, nothing, nothing)
- together(swap12, nothing, swap12)
- together(swap13, nothing, swap13)
- together(swap23, nothing, swap23)
- together(left, nothing, left)
- together(right, nothing, right)
- together(nothing, swap12, swap12)
- together(swap12, swap12, nothing)
- together(swap13, swap12, left)
- together(swap23, swap12, right)
- together(left, swap12, swap13)
- together(right, swap12, swap23)
- together(nothing, swap13, swap13)
- together(swap12, swap13, right)
- together(swap13, swap13, nothing)
- together(swap23, swap13, left)
- together(left, swap13, swap23)
- together(right, swap13, swap12)
- together(nothing, swap23, swap23)
- together(swap12, swap23, left)
- together(swap13, swap23, right)
- together(swap23, swap23, nothing)
- together(left, swap23, swap12)
- together(right, swap23, swap13)
- together(nothing, left, left)
- together(swap12, left, swap23)
- together(swap13, left, swap12)
- together(swap23, left, swap13)
- together(left, left, right)
- together(right, left, nothing)
- together(nothing, right, right)
- together(swap12, right, swap13)
- together(swap13, right, swap23)
- together(swap23, right, swap12)
- together(left, right, nothing)
- together(right, right, left)

### together(nothing, left, ?H3)

- together(nothing, left, left)

### together(nothing, left, left)

Yes.

### together(swap12, left, swap23)

Yes.

### together(swap13, left, ?H3)

- together(swap13, left, swap12)

### together(swap13, left, swap12)

Yes.

### together(swap23, left, ?H3)

- together(swap23, left, swap13)

### together(swap23, left, swap13)

Yes.

### together(left, left, ?H3)

- together(left, left, right)

### together(left, left, right)

Yes.

### together(right, left, ?H3)

- together(right, left, nothing)

### together(right, left, nothing)

Yes.

### together(nothing, swap23, swap23)

Yes.

### together(swap12, swap23, left)

Yes.

### together(swap13, swap23, right)

Yes.

### together(swap23, swap23, nothing)

Yes.

### together(left, swap23, swap12)

Yes.

### together(right, swap23, swap13)

Yes.

### together(nothing, swap12, swap12)

Yes.

### together(swap12, swap12, nothing)

Yes.

### together(nothing, swap13, swap13)

Yes.

### together(swap12, swap13, right)

Yes.

### together(swap13, swap13, nothing)

Yes.

### together(swap23, swap13, left)

Yes.

### together(left, swap13, swap23)

Yes.

### together(right, swap13, swap12)

Yes.

### together(nothing, right, right)

Yes.

### together(swap12, right, swap13)

Yes.

### together(swap13, right, swap23)

Yes.

### together(swap23, right, swap12)

Yes.

### together(left, right, nothing)

Yes.

### together(right, right, left)

Yes.

### together(nothing, nothing, nothing)

Yes.

### together(swap12, nothing, swap12)

Yes.

### together(swap13, nothing, swap13)

Yes.

### together(swap23, nothing, swap23)

Yes.

### together(left, nothing, left)

Yes.

### together(right, nothing, right)

Yes.

### check 3 fails(?I3, ?J3, ?K3)

No answers.

### check 3 holds(nothing, nothing, nothing)

Yes.

### check 3 holds(swap12, nothing, swap12)

Yes.

### check 3 holds(swap13, nothing, swap13)

Yes.

### check 3 holds(swap23, nothing, swap23)

Yes.

### check 3 holds(left, nothing, left)

Yes.

### check 3 holds(right, nothing, right)

Yes.

### check 3 holds(nothing, swap12, swap12)

Yes.

### check 3 holds(swap12, swap12, nothing)

Yes.

### check 3 holds(swap13, swap12, left)

Yes.

### check 3 holds(swap23, swap12, right)

Yes.

### check 3 holds(left, swap12, swap13)

Yes.

### check 3 holds(right, swap12, swap23)

Yes.

### check 3 holds(nothing, swap13, swap13)

Yes.

### check 3 holds(swap12, swap13, right)

Yes.

### check 3 holds(swap13, swap13, nothing)

Yes.

### check 3 holds(swap23, swap13, left)

Yes.

### check 3 holds(left, swap13, swap23)

Yes.

### check 3 holds(right, swap13, swap12)

Yes.

### check 3 holds(nothing, swap23, swap23)

Yes.

### check 3 holds(swap12, swap23, left)

Yes.

### check 3 holds(swap13, swap23, right)

Yes.

### check 3 holds(swap23, swap23, nothing)

Yes.

### check 3 holds(left, swap23, swap12)

Yes.

### check 3 holds(right, swap23, swap13)

Yes.

### check 3 holds(nothing, left, left)

Yes.

### check 3 holds(swap12, left, swap23)

Yes.

### check 3 holds(swap13, left, swap12)

Yes.

### check 3 holds(swap23, left, swap13)

Yes.

### check 3 holds(left, left, right)

Yes.

### check 3 holds(right, left, nothing)

Yes.

### check 3 holds(nothing, right, right)

Yes.

### check 3 holds(swap12, right, swap13)

Yes.

### check 3 holds(swap13, right, swap23)

Yes.

### check 3 holds(swap23, right, swap12)

Yes.

### check 3 holds(left, right, nothing)

Yes.

### check 3 holds(right, right, left)

Yes.

### lagrange(6, 2, 3)

Yes.

### group(nothing, swap12)

Yes.

### differs(swap13, left)

Yes.

### md:furthest(min, \[6\], 4, 4)

Yes.

### md:furthest(min, "\[\]", 4, 4)

Yes.

### md:furthest(min, \[5\], 3, 3)

Yes.

### md:furthest(min, "\[\]", 3, 3)

Yes.

### md:furthest(min, \[2\], 1, 1)

Yes.

### md:furthest(min, "\[\]", 1, 1)

Yes.
