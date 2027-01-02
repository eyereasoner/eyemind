# Proof in Logic Markdown

## Answers

### result(?tape, ?out)

- result("\[\]", \[1, "#"\])
- result(\[1, 0, 1, 0, 0, 1\], \[1, 0, 1, 0, 1, 0, "#"\])
- result(\[1, 0, 1, 1, 1, 1\], \[1, 1, 0, 0, 0, 0, "#"\])
- result(\[1, 1, 1, 1, 1, 1\], \[1, 0, 0, 0, 0, 0, 0, "#"\])

### moves(?tape, ?n)

- moves("\[\]", 2)
- moves(\[1, 0, 1, 0, 0, 1\], 9)
- moves(\[1, 0, 1, 1, 1, 1\], 12)
- moves(\[1, 1, 1, 1, 1, 1\], 14)

## Check results

### result(?tape, ?out)

- [x] result("\[\]", \[1, "#"\])
- [x] result(\[1, 0, 1, 0, 0, 1\], \[1, 0, 1, 0, 1, 0, "#"\])
- [x] result(\[1, 0, 1, 1, 1, 1\], \[1, 1, 0, 0, 0, 0, "#"\])
- [x] result(\[1, 1, 1, 1, 1, 1\], \[1, 0, 0, 0, 0, 0, 0, "#"\])

### result((?a, ?b, ?c, ?d, ?e, ?f), (?u, ?v, ?w, ?x, ?y, ?z, "#"))

- [x] result(\[1, 0, 1, 0, 0, 1\], \[1, 0, 1, 0, 1, 0, "#"\])
- [x] result(\[1, 0, 1, 1, 1, 1\], \[1, 1, 0, 0, 0, 0, "#"\])

## Steps

### question 1("\[\]", \[1, "#"\])

Clause 24, line 109:

?tape = "\[\]", ?out = \[1, "#"\]

- result("\[\]", \[1, "#"\])

### result("\[\]", \[1, "#"\])

Clause 22, line 99:

?tape = "\[\]", ?n = 2, ?out = \[1, "#"\]

- rewind("\[\]", 2, "\[\]", \[1, "#"\])

### rewind("\[\]", 2, "\[\]", \[1, "#"\])

Clause 20, line 88:

?tape = "\[\]", ?n = 2, ?left = "\[\]", ?cell = 1, ?right = \["#"\]

- run("\[\]", 2, halt, "\[\]", 1, \["#"\])

### run("\[\]", 2, halt, "\[\]", 1, \["#"\])

Clause 15, line 49:

?tape = "\[\]", ?n = 1, ?then = halt, ?left = "\[\]", ?new = 1, ?right = \["#"\], ?most = 40, ?next = 2

- wrote("\[\]", 1, halt, "\[\]", 1, \["#"\], stay)
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 40

### wrote("\[\]", 1, halt, "\[\]", 1, \["#"\], stay)

Clause 14, line 44:

?tape = "\[\]", ?n = 1, ?state = add, ?left = "\[\]", ?cell = "#", ?right = \["#"\], ?new = 1, ?move = stay, ?then = halt

- run("\[\]", 1, add, "\[\]", "#", \["#"\])
- rule(add, "#", 1, stay, halt)

### run("\[\]", 1, add, "\[\]", "#", \["#"\])

Clause 19, line 79:

?tape = "\[\]", ?n = 0, ?then = add, ?new = "#", ?right = "\[\]", ?most = 40, ?next = 1

- wrote("\[\]", 0, add, "\[\]", "#", "\[\]", left)
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 40

### wrote("\[\]", 0, add, "\[\]", "#", "\[\]", left)

Clause 14, line 44:

?tape = "\[\]", ?n = 0, ?state = walk, ?left = "\[\]", ?cell = "#", ?right = "\[\]", ?new = "#", ?move = left, ?then = add

- run("\[\]", 0, walk, "\[\]", "#", "\[\]")
- rule(walk, "#", "#", left, add)

### run("\[\]", 0, walk, "\[\]", "#", "\[\]")

Clause 13, line 38:

- tape("\[\]")

### question 1(\[1, 0, 1, 0, 0, 1\], \[1, 0, 1, 0, 1, 0, "#"\])

Clause 24, line 109:

?tape = \[1, 0, 1, 0, 0, 1\], ?out = \[1, 0, 1, 0, 1, 0, "#"\]

- result(\[1, 0, 1, 0, 0, 1\], \[1, 0, 1, 0, 1, 0, "#"\])

### result(\[1, 0, 1, 0, 0, 1\], \[1, 0, 1, 0, 1, 0, "#"\])

Clause 22, line 99:

?tape = \[1, 0, 1, 0, 0, 1\], ?n = 13, ?out = \[1, 0, 1, 0, 1, 0, "#"\]

- rewind(\[1, 0, 1, 0, 0, 1\], 13, "\[\]", \[1, 0, 1, 0, 1, 0, "#"\])

### rewind(\[1, 0, 1, 0, 0, 1\], 13, "\[\]", \[1, 0, 1, 0, 1, 0, "#"\])

Clause 21, line 92:

?tape = \[1, 0, 1, 0, 0, 1\], ?n = 12, ?cell = 1, ?left = "\[\]", ?right = \[0, 1, 0, 1, 0, "#"\], ?most = 40, ?next = 13

- rewind(\[1, 0, 1, 0, 0, 1\], 12, \[1\], \[0, 1, 0, 1, 0, "#"\])
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 13 = 12 + 1
- ?most must be a number or a date
- 13 \<= 40

### rewind(\[1, 0, 1, 0, 0, 1\], 12, \[1\], \[0, 1, 0, 1, 0, "#"\])

Clause 21, line 92:

?tape = \[1, 0, 1, 0, 0, 1\], ?n = 11, ?cell = 0, ?left = \[1\], ?right = \[1, 0, 1, 0, "#"\], ?most = 40, ?next = 12

- rewind(\[1, 0, 1, 0, 0, 1\], 11, \[0, 1\], \[1, 0, 1, 0, "#"\])
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 12 = 11 + 1
- ?most must be a number or a date
- 12 \<= 40

### rewind(\[1, 0, 1, 0, 0, 1\], 11, \[0, 1\], \[1, 0, 1, 0, "#"\])

Clause 21, line 92:

?tape = \[1, 0, 1, 0, 0, 1\], ?n = 10, ?cell = 1, ?left = \[0, 1\], ?right = \[0, 1, 0, "#"\], ?most = 40, ?next = 11

- rewind(\[1, 0, 1, 0, 0, 1\], 10, \[1, 0, 1\], \[0, 1, 0, "#"\])
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 11 = 10 + 1
- ?most must be a number or a date
- 11 \<= 40

### rewind(\[1, 0, 1, 0, 0, 1\], 10, \[1, 0, 1\], \[0, 1, 0, "#"\])

Clause 21, line 92:

?tape = \[1, 0, 1, 0, 0, 1\], ?n = 9, ?cell = 0, ?left = \[1, 0, 1\], ?right = \[1, 0, "#"\], ?most = 40, ?next = 10

- rewind(\[1, 0, 1, 0, 0, 1\], 9, \[0, 1, 0, 1\], \[1, 0, "#"\])
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 10 = 9 + 1
- ?most must be a number or a date
- 10 \<= 40

### rewind(\[1, 0, 1, 0, 0, 1\], 9, \[0, 1, 0, 1\], \[1, 0, "#"\])

Clause 20, line 88:

?tape = \[1, 0, 1, 0, 0, 1\], ?n = 9, ?left = \[0, 1, 0, 1\], ?cell = 1, ?right = \[0, "#"\]

- run(\[1, 0, 1, 0, 0, 1\], 9, halt, \[0, 1, 0, 1\], 1, \[0, "#"\])

### run(\[1, 0, 1, 0, 0, 1\], 9, halt, \[0, 1, 0, 1\], 1, \[0, "#"\])

Clause 15, line 49:

?tape = \[1, 0, 1, 0, 0, 1\], ?n = 8, ?then = halt, ?left = \[0, 1, 0, 1\], ?new = 1, ?right = \[0, "#"\], ?most = 40, ?next = 9

- wrote(\[1, 0, 1, 0, 0, 1\], 8, halt, \[0, 1, 0, 1\], 1, \[0, "#"\], stay)
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 9 = 8 + 1
- ?most must be a number or a date
- 9 \<= 40

### wrote(\[1, 0, 1, 0, 0, 1\], 8, halt, \[0, 1, 0, 1\], 1, \[0, "#"\], stay)

Clause 14, line 44:

?tape = \[1, 0, 1, 0, 0, 1\], ?n = 8, ?state = add, ?left = \[0, 1, 0, 1\], ?cell = 0, ?right = \[0, "#"\], ?new = 1, ?move = stay, ?then = halt

- run(\[1, 0, 1, 0, 0, 1\], 8, add, \[0, 1, 0, 1\], 0, \[0, "#"\])
- rule(add, 0, 1, stay, halt)

### run(\[1, 0, 1, 0, 0, 1\], 8, add, \[0, 1, 0, 1\], 0, \[0, "#"\])

Clause 17, line 63:

?tape = \[1, 0, 1, 0, 0, 1\], ?n = 7, ?then = add, ?cell = 0, ?left = \[0, 1, 0, 1\], ?new = 0, ?right = \["#"\], ?most = 40, ?next = 8

- wrote(\[1, 0, 1, 0, 0, 1\], 7, add, \[0, 0, 1, 0, 1\], 0, \["#"\], left)
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- ?most must be a number or a date
- 8 \<= 40

### wrote(\[1, 0, 1, 0, 0, 1\], 7, add, \[0, 0, 1, 0, 1\], 0, \["#"\], left)

Clause 14, line 44:

?tape = \[1, 0, 1, 0, 0, 1\], ?n = 7, ?state = add, ?left = \[0, 0, 1, 0, 1\], ?cell = 1, ?right = \["#"\], ?new = 0, ?move = left, ?then = add

- run(\[1, 0, 1, 0, 0, 1\], 7, add, \[0, 0, 1, 0, 1\], 1, \["#"\])
- rule(add, 1, 0, left, add)

### run(\[1, 0, 1, 0, 0, 1\], 7, add, \[0, 0, 1, 0, 1\], 1, \["#"\])

Clause 17, line 63:

?tape = \[1, 0, 1, 0, 0, 1\], ?n = 6, ?then = add, ?cell = 1, ?left = \[0, 0, 1, 0, 1\], ?new = "#", ?right = "\[\]", ?most = 40, ?next = 7

- wrote(\[1, 0, 1, 0, 0, 1\], 6, add, \[1, 0, 0, 1, 0, 1\], "#", "\[\]", left)
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- ?most must be a number or a date
- 7 \<= 40

### wrote(\[1, 0, 1, 0, 0, 1\], 6, add, \[1, 0, 0, 1, 0, 1\], "#", "\[\]", left)

Clause 14, line 44:

?tape = \[1, 0, 1, 0, 0, 1\], ?n = 6, ?state = walk, ?left = \[1, 0, 0, 1, 0, 1\], ?cell = "#", ?right = "\[\]", ?new = "#", ?move = left, ?then = add

- run(\[1, 0, 1, 0, 0, 1\], 6, walk, \[1, 0, 0, 1, 0, 1\], "#", "\[\]")
- rule(walk, "#", "#", left, add)

### run(\[1, 0, 1, 0, 0, 1\], 6, walk, \[1, 0, 0, 1, 0, 1\], "#", "\[\]")

Clause 18, line 72:

?tape = \[1, 0, 1, 0, 0, 1\], ?n = 5, ?then = walk, ?left = \[0, 0, 1, 0, 1\], ?new = 1, ?most = 40, ?next = 6

- wrote(\[1, 0, 1, 0, 0, 1\], 5, walk, \[0, 0, 1, 0, 1\], 1, "\[\]", right)
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 40

### wrote(\[1, 0, 1, 0, 0, 1\], 5, walk, \[0, 0, 1, 0, 1\], 1, "\[\]", right)

Clause 14, line 44:

?tape = \[1, 0, 1, 0, 0, 1\], ?n = 5, ?state = walk, ?left = \[0, 0, 1, 0, 1\], ?cell = 1, ?right = "\[\]", ?new = 1, ?move = right, ?then = walk

- run(\[1, 0, 1, 0, 0, 1\], 5, walk, \[0, 0, 1, 0, 1\], 1, "\[\]")
- rule(walk, 1, 1, right, walk)

### run(\[1, 0, 1, 0, 0, 1\], 5, walk, \[0, 0, 1, 0, 1\], 1, "\[\]")

Clause 16, line 56:

?tape = \[1, 0, 1, 0, 0, 1\], ?n = 4, ?then = walk, ?left = \[0, 1, 0, 1\], ?new = 0, ?cell = 1, ?right = "\[\]", ?most = 40, ?next = 5

- wrote(\[1, 0, 1, 0, 0, 1\], 4, walk, \[0, 1, 0, 1\], 0, \[1\], right)
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 40

### wrote(\[1, 0, 1, 0, 0, 1\], 4, walk, \[0, 1, 0, 1\], 0, \[1\], right)

Clause 14, line 44:

?tape = \[1, 0, 1, 0, 0, 1\], ?n = 4, ?state = walk, ?left = \[0, 1, 0, 1\], ?cell = 0, ?right = \[1\], ?new = 0, ?move = right, ?then = walk

- run(\[1, 0, 1, 0, 0, 1\], 4, walk, \[0, 1, 0, 1\], 0, \[1\])
- rule(walk, 0, 0, right, walk)

### run(\[1, 0, 1, 0, 0, 1\], 4, walk, \[0, 1, 0, 1\], 0, \[1\])

Clause 16, line 56:

?tape = \[1, 0, 1, 0, 0, 1\], ?n = 3, ?then = walk, ?left = \[1, 0, 1\], ?new = 0, ?cell = 0, ?right = \[1\], ?most = 40, ?next = 4

- wrote(\[1, 0, 1, 0, 0, 1\], 3, walk, \[1, 0, 1\], 0, \[0, 1\], right)
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 40

### wrote(\[1, 0, 1, 0, 0, 1\], 3, walk, \[1, 0, 1\], 0, \[0, 1\], right)

Clause 14, line 44:

?tape = \[1, 0, 1, 0, 0, 1\], ?n = 3, ?state = walk, ?left = \[1, 0, 1\], ?cell = 0, ?right = \[0, 1\], ?new = 0, ?move = right, ?then = walk

- run(\[1, 0, 1, 0, 0, 1\], 3, walk, \[1, 0, 1\], 0, \[0, 1\])
- rule(walk, 0, 0, right, walk)

### run(\[1, 0, 1, 0, 0, 1\], 3, walk, \[1, 0, 1\], 0, \[0, 1\])

Clause 16, line 56:

?tape = \[1, 0, 1, 0, 0, 1\], ?n = 2, ?then = walk, ?left = \[0, 1\], ?new = 1, ?cell = 0, ?right = \[0, 1\], ?most = 40, ?next = 3

- wrote(\[1, 0, 1, 0, 0, 1\], 2, walk, \[0, 1\], 1, \[0, 0, 1\], right)
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 40

### wrote(\[1, 0, 1, 0, 0, 1\], 2, walk, \[0, 1\], 1, \[0, 0, 1\], right)

Clause 14, line 44:

?tape = \[1, 0, 1, 0, 0, 1\], ?n = 2, ?state = walk, ?left = \[0, 1\], ?cell = 1, ?right = \[0, 0, 1\], ?new = 1, ?move = right, ?then = walk

- run(\[1, 0, 1, 0, 0, 1\], 2, walk, \[0, 1\], 1, \[0, 0, 1\])
- rule(walk, 1, 1, right, walk)

### run(\[1, 0, 1, 0, 0, 1\], 2, walk, \[0, 1\], 1, \[0, 0, 1\])

Clause 16, line 56:

?tape = \[1, 0, 1, 0, 0, 1\], ?n = 1, ?then = walk, ?left = \[1\], ?new = 0, ?cell = 1, ?right = \[0, 0, 1\], ?most = 40, ?next = 2

- wrote(\[1, 0, 1, 0, 0, 1\], 1, walk, \[1\], 0, \[1, 0, 0, 1\], right)
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 40

### wrote(\[1, 0, 1, 0, 0, 1\], 1, walk, \[1\], 0, \[1, 0, 0, 1\], right)

Clause 14, line 44:

?tape = \[1, 0, 1, 0, 0, 1\], ?n = 1, ?state = walk, ?left = \[1\], ?cell = 0, ?right = \[1, 0, 0, 1\], ?new = 0, ?move = right, ?then = walk

- run(\[1, 0, 1, 0, 0, 1\], 1, walk, \[1\], 0, \[1, 0, 0, 1\])
- rule(walk, 0, 0, right, walk)

### run(\[1, 0, 1, 0, 0, 1\], 1, walk, \[1\], 0, \[1, 0, 0, 1\])

Clause 16, line 56:

?tape = \[1, 0, 1, 0, 0, 1\], ?n = 0, ?then = walk, ?left = "\[\]", ?new = 1, ?cell = 0, ?right = \[1, 0, 0, 1\], ?most = 40, ?next = 1

- wrote(\[1, 0, 1, 0, 0, 1\], 0, walk, "\[\]", 1, \[0, 1, 0, 0, 1\], right)
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 40

### wrote(\[1, 0, 1, 0, 0, 1\], 0, walk, "\[\]", 1, \[0, 1, 0, 0, 1\], right)

Clause 14, line 44:

?tape = \[1, 0, 1, 0, 0, 1\], ?n = 0, ?state = walk, ?left = "\[\]", ?cell = 1, ?right = \[0, 1, 0, 0, 1\], ?new = 1, ?move = right, ?then = walk

- run(\[1, 0, 1, 0, 0, 1\], 0, walk, "\[\]", 1, \[0, 1, 0, 0, 1\])
- rule(walk, 1, 1, right, walk)

### run(\[1, 0, 1, 0, 0, 1\], 0, walk, "\[\]", 1, \[0, 1, 0, 0, 1\])

Clause 12, line 34:

?cell = 1, ?right = \[0, 1, 0, 0, 1\]

- tape(\[1, 0, 1, 0, 0, 1\])

### question 1(\[1, 0, 1, 1, 1, 1\], \[1, 1, 0, 0, 0, 0, "#"\])

Clause 24, line 109:

?tape = \[1, 0, 1, 1, 1, 1\], ?out = \[1, 1, 0, 0, 0, 0, "#"\]

- result(\[1, 0, 1, 1, 1, 1\], \[1, 1, 0, 0, 0, 0, "#"\])

### result(\[1, 0, 1, 1, 1, 1\], \[1, 1, 0, 0, 0, 0, "#"\])

Clause 22, line 99:

?tape = \[1, 0, 1, 1, 1, 1\], ?n = 13, ?out = \[1, 1, 0, 0, 0, 0, "#"\]

- rewind(\[1, 0, 1, 1, 1, 1\], 13, "\[\]", \[1, 1, 0, 0, 0, 0, "#"\])

### rewind(\[1, 0, 1, 1, 1, 1\], 13, "\[\]", \[1, 1, 0, 0, 0, 0, "#"\])

Clause 21, line 92:

?tape = \[1, 0, 1, 1, 1, 1\], ?n = 12, ?cell = 1, ?left = "\[\]", ?right = \[1, 0, 0, 0, 0, "#"\], ?most = 40, ?next = 13

- rewind(\[1, 0, 1, 1, 1, 1\], 12, \[1\], \[1, 0, 0, 0, 0, "#"\])
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 13 = 12 + 1
- ?most must be a number or a date
- 13 \<= 40

### rewind(\[1, 0, 1, 1, 1, 1\], 12, \[1\], \[1, 0, 0, 0, 0, "#"\])

Clause 20, line 88:

?tape = \[1, 0, 1, 1, 1, 1\], ?n = 12, ?left = \[1\], ?cell = 1, ?right = \[0, 0, 0, 0, "#"\]

- run(\[1, 0, 1, 1, 1, 1\], 12, halt, \[1\], 1, \[0, 0, 0, 0, "#"\])

### run(\[1, 0, 1, 1, 1, 1\], 12, halt, \[1\], 1, \[0, 0, 0, 0, "#"\])

Clause 15, line 49:

?tape = \[1, 0, 1, 1, 1, 1\], ?n = 11, ?then = halt, ?left = \[1\], ?new = 1, ?right = \[0, 0, 0, 0, "#"\], ?most = 40, ?next = 12

- wrote(\[1, 0, 1, 1, 1, 1\], 11, halt, \[1\], 1, \[0, 0, 0, 0, "#"\], stay)
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 12 = 11 + 1
- ?most must be a number or a date
- 12 \<= 40

### wrote(\[1, 0, 1, 1, 1, 1\], 11, halt, \[1\], 1, \[0, 0, 0, 0, "#"\], stay)

Clause 14, line 44:

?tape = \[1, 0, 1, 1, 1, 1\], ?n = 11, ?state = add, ?left = \[1\], ?cell = 0, ?right = \[0, 0, 0, 0, "#"\], ?new = 1, ?move = stay, ?then = halt

- run(\[1, 0, 1, 1, 1, 1\], 11, add, \[1\], 0, \[0, 0, 0, 0, "#"\])
- rule(add, 0, 1, stay, halt)

### run(\[1, 0, 1, 1, 1, 1\], 11, add, \[1\], 0, \[0, 0, 0, 0, "#"\])

Clause 17, line 63:

?tape = \[1, 0, 1, 1, 1, 1\], ?n = 10, ?then = add, ?cell = 0, ?left = \[1\], ?new = 0, ?right = \[0, 0, 0, "#"\], ?most = 40, ?next = 11

- wrote(\[1, 0, 1, 1, 1, 1\], 10, add, \[0, 1\], 0, \[0, 0, 0, "#"\], left)
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 11 = 10 + 1
- ?most must be a number or a date
- 11 \<= 40

### wrote(\[1, 0, 1, 1, 1, 1\], 10, add, \[0, 1\], 0, \[0, 0, 0, "#"\], left)

Clause 14, line 44:

?tape = \[1, 0, 1, 1, 1, 1\], ?n = 10, ?state = add, ?left = \[0, 1\], ?cell = 1, ?right = \[0, 0, 0, "#"\], ?new = 0, ?move = left, ?then = add

- run(\[1, 0, 1, 1, 1, 1\], 10, add, \[0, 1\], 1, \[0, 0, 0, "#"\])
- rule(add, 1, 0, left, add)

### run(\[1, 0, 1, 1, 1, 1\], 10, add, \[0, 1\], 1, \[0, 0, 0, "#"\])

Clause 17, line 63:

?tape = \[1, 0, 1, 1, 1, 1\], ?n = 9, ?then = add, ?cell = 1, ?left = \[0, 1\], ?new = 0, ?right = \[0, 0, "#"\], ?most = 40, ?next = 10

- wrote(\[1, 0, 1, 1, 1, 1\], 9, add, \[1, 0, 1\], 0, \[0, 0, "#"\], left)
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 10 = 9 + 1
- ?most must be a number or a date
- 10 \<= 40

### wrote(\[1, 0, 1, 1, 1, 1\], 9, add, \[1, 0, 1\], 0, \[0, 0, "#"\], left)

Clause 14, line 44:

?tape = \[1, 0, 1, 1, 1, 1\], ?n = 9, ?state = add, ?left = \[1, 0, 1\], ?cell = 1, ?right = \[0, 0, "#"\], ?new = 0, ?move = left, ?then = add

- run(\[1, 0, 1, 1, 1, 1\], 9, add, \[1, 0, 1\], 1, \[0, 0, "#"\])
- rule(add, 1, 0, left, add)

### run(\[1, 0, 1, 1, 1, 1\], 9, add, \[1, 0, 1\], 1, \[0, 0, "#"\])

Clause 17, line 63:

?tape = \[1, 0, 1, 1, 1, 1\], ?n = 8, ?then = add, ?cell = 1, ?left = \[1, 0, 1\], ?new = 0, ?right = \[0, "#"\], ?most = 40, ?next = 9

- wrote(\[1, 0, 1, 1, 1, 1\], 8, add, \[1, 1, 0, 1\], 0, \[0, "#"\], left)
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 9 = 8 + 1
- ?most must be a number or a date
- 9 \<= 40

### wrote(\[1, 0, 1, 1, 1, 1\], 8, add, \[1, 1, 0, 1\], 0, \[0, "#"\], left)

Clause 14, line 44:

?tape = \[1, 0, 1, 1, 1, 1\], ?n = 8, ?state = add, ?left = \[1, 1, 0, 1\], ?cell = 1, ?right = \[0, "#"\], ?new = 0, ?move = left, ?then = add

- run(\[1, 0, 1, 1, 1, 1\], 8, add, \[1, 1, 0, 1\], 1, \[0, "#"\])
- rule(add, 1, 0, left, add)

### run(\[1, 0, 1, 1, 1, 1\], 8, add, \[1, 1, 0, 1\], 1, \[0, "#"\])

Clause 17, line 63:

?tape = \[1, 0, 1, 1, 1, 1\], ?n = 7, ?then = add, ?cell = 1, ?left = \[1, 1, 0, 1\], ?new = 0, ?right = \["#"\], ?most = 40, ?next = 8

- wrote(\[1, 0, 1, 1, 1, 1\], 7, add, \[1, 1, 1, 0, 1\], 0, \["#"\], left)
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- ?most must be a number or a date
- 8 \<= 40

### wrote(\[1, 0, 1, 1, 1, 1\], 7, add, \[1, 1, 1, 0, 1\], 0, \["#"\], left)

Clause 14, line 44:

?tape = \[1, 0, 1, 1, 1, 1\], ?n = 7, ?state = add, ?left = \[1, 1, 1, 0, 1\], ?cell = 1, ?right = \["#"\], ?new = 0, ?move = left, ?then = add

- run(\[1, 0, 1, 1, 1, 1\], 7, add, \[1, 1, 1, 0, 1\], 1, \["#"\])
- rule(add, 1, 0, left, add)

### run(\[1, 0, 1, 1, 1, 1\], 7, add, \[1, 1, 1, 0, 1\], 1, \["#"\])

Clause 17, line 63:

?tape = \[1, 0, 1, 1, 1, 1\], ?n = 6, ?then = add, ?cell = 1, ?left = \[1, 1, 1, 0, 1\], ?new = "#", ?right = "\[\]", ?most = 40, ?next = 7

- wrote(\[1, 0, 1, 1, 1, 1\], 6, add, \[1, 1, 1, 1, 0, 1\], "#", "\[\]", left)
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- ?most must be a number or a date
- 7 \<= 40

### wrote(\[1, 0, 1, 1, 1, 1\], 6, add, \[1, 1, 1, 1, 0, 1\], "#", "\[\]", left)

Clause 14, line 44:

?tape = \[1, 0, 1, 1, 1, 1\], ?n = 6, ?state = walk, ?left = \[1, 1, 1, 1, 0, 1\], ?cell = "#", ?right = "\[\]", ?new = "#", ?move = left, ?then = add

- run(\[1, 0, 1, 1, 1, 1\], 6, walk, \[1, 1, 1, 1, 0, 1\], "#", "\[\]")
- rule(walk, "#", "#", left, add)

### run(\[1, 0, 1, 1, 1, 1\], 6, walk, \[1, 1, 1, 1, 0, 1\], "#", "\[\]")

Clause 18, line 72:

?tape = \[1, 0, 1, 1, 1, 1\], ?n = 5, ?then = walk, ?left = \[1, 1, 1, 0, 1\], ?new = 1, ?most = 40, ?next = 6

- wrote(\[1, 0, 1, 1, 1, 1\], 5, walk, \[1, 1, 1, 0, 1\], 1, "\[\]", right)
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 40

### wrote(\[1, 0, 1, 1, 1, 1\], 5, walk, \[1, 1, 1, 0, 1\], 1, "\[\]", right)

Clause 14, line 44:

?tape = \[1, 0, 1, 1, 1, 1\], ?n = 5, ?state = walk, ?left = \[1, 1, 1, 0, 1\], ?cell = 1, ?right = "\[\]", ?new = 1, ?move = right, ?then = walk

- run(\[1, 0, 1, 1, 1, 1\], 5, walk, \[1, 1, 1, 0, 1\], 1, "\[\]")
- rule(walk, 1, 1, right, walk)

### run(\[1, 0, 1, 1, 1, 1\], 5, walk, \[1, 1, 1, 0, 1\], 1, "\[\]")

Clause 16, line 56:

?tape = \[1, 0, 1, 1, 1, 1\], ?n = 4, ?then = walk, ?left = \[1, 1, 0, 1\], ?new = 1, ?cell = 1, ?right = "\[\]", ?most = 40, ?next = 5

- wrote(\[1, 0, 1, 1, 1, 1\], 4, walk, \[1, 1, 0, 1\], 1, \[1\], right)
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 40

### wrote(\[1, 0, 1, 1, 1, 1\], 4, walk, \[1, 1, 0, 1\], 1, \[1\], right)

Clause 14, line 44:

?tape = \[1, 0, 1, 1, 1, 1\], ?n = 4, ?state = walk, ?left = \[1, 1, 0, 1\], ?cell = 1, ?right = \[1\], ?new = 1, ?move = right, ?then = walk

- run(\[1, 0, 1, 1, 1, 1\], 4, walk, \[1, 1, 0, 1\], 1, \[1\])
- rule(walk, 1, 1, right, walk)

### run(\[1, 0, 1, 1, 1, 1\], 4, walk, \[1, 1, 0, 1\], 1, \[1\])

Clause 16, line 56:

?tape = \[1, 0, 1, 1, 1, 1\], ?n = 3, ?then = walk, ?left = \[1, 0, 1\], ?new = 1, ?cell = 1, ?right = \[1\], ?most = 40, ?next = 4

- wrote(\[1, 0, 1, 1, 1, 1\], 3, walk, \[1, 0, 1\], 1, \[1, 1\], right)
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 40

### wrote(\[1, 0, 1, 1, 1, 1\], 3, walk, \[1, 0, 1\], 1, \[1, 1\], right)

Clause 14, line 44:

?tape = \[1, 0, 1, 1, 1, 1\], ?n = 3, ?state = walk, ?left = \[1, 0, 1\], ?cell = 1, ?right = \[1, 1\], ?new = 1, ?move = right, ?then = walk

- run(\[1, 0, 1, 1, 1, 1\], 3, walk, \[1, 0, 1\], 1, \[1, 1\])
- rule(walk, 1, 1, right, walk)

### run(\[1, 0, 1, 1, 1, 1\], 3, walk, \[1, 0, 1\], 1, \[1, 1\])

Clause 16, line 56:

?tape = \[1, 0, 1, 1, 1, 1\], ?n = 2, ?then = walk, ?left = \[0, 1\], ?new = 1, ?cell = 1, ?right = \[1, 1\], ?most = 40, ?next = 3

- wrote(\[1, 0, 1, 1, 1, 1\], 2, walk, \[0, 1\], 1, \[1, 1, 1\], right)
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 40

### wrote(\[1, 0, 1, 1, 1, 1\], 2, walk, \[0, 1\], 1, \[1, 1, 1\], right)

Clause 14, line 44:

?tape = \[1, 0, 1, 1, 1, 1\], ?n = 2, ?state = walk, ?left = \[0, 1\], ?cell = 1, ?right = \[1, 1, 1\], ?new = 1, ?move = right, ?then = walk

- run(\[1, 0, 1, 1, 1, 1\], 2, walk, \[0, 1\], 1, \[1, 1, 1\])
- rule(walk, 1, 1, right, walk)

### run(\[1, 0, 1, 1, 1, 1\], 2, walk, \[0, 1\], 1, \[1, 1, 1\])

Clause 16, line 56:

?tape = \[1, 0, 1, 1, 1, 1\], ?n = 1, ?then = walk, ?left = \[1\], ?new = 0, ?cell = 1, ?right = \[1, 1, 1\], ?most = 40, ?next = 2

- wrote(\[1, 0, 1, 1, 1, 1\], 1, walk, \[1\], 0, \[1, 1, 1, 1\], right)
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 40

### wrote(\[1, 0, 1, 1, 1, 1\], 1, walk, \[1\], 0, \[1, 1, 1, 1\], right)

Clause 14, line 44:

?tape = \[1, 0, 1, 1, 1, 1\], ?n = 1, ?state = walk, ?left = \[1\], ?cell = 0, ?right = \[1, 1, 1, 1\], ?new = 0, ?move = right, ?then = walk

- run(\[1, 0, 1, 1, 1, 1\], 1, walk, \[1\], 0, \[1, 1, 1, 1\])
- rule(walk, 0, 0, right, walk)

### run(\[1, 0, 1, 1, 1, 1\], 1, walk, \[1\], 0, \[1, 1, 1, 1\])

Clause 16, line 56:

?tape = \[1, 0, 1, 1, 1, 1\], ?n = 0, ?then = walk, ?left = "\[\]", ?new = 1, ?cell = 0, ?right = \[1, 1, 1, 1\], ?most = 40, ?next = 1

- wrote(\[1, 0, 1, 1, 1, 1\], 0, walk, "\[\]", 1, \[0, 1, 1, 1, 1\], right)
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 40

### wrote(\[1, 0, 1, 1, 1, 1\], 0, walk, "\[\]", 1, \[0, 1, 1, 1, 1\], right)

Clause 14, line 44:

?tape = \[1, 0, 1, 1, 1, 1\], ?n = 0, ?state = walk, ?left = "\[\]", ?cell = 1, ?right = \[0, 1, 1, 1, 1\], ?new = 1, ?move = right, ?then = walk

- run(\[1, 0, 1, 1, 1, 1\], 0, walk, "\[\]", 1, \[0, 1, 1, 1, 1\])
- rule(walk, 1, 1, right, walk)

### run(\[1, 0, 1, 1, 1, 1\], 0, walk, "\[\]", 1, \[0, 1, 1, 1, 1\])

Clause 12, line 34:

?cell = 1, ?right = \[0, 1, 1, 1, 1\]

- tape(\[1, 0, 1, 1, 1, 1\])

### question 1(\[1, 1, 1, 1, 1, 1\], \[1, 0, 0, 0, 0, 0, 0, "#"\])

Clause 24, line 109:

?tape = \[1, 1, 1, 1, 1, 1\], ?out = \[1, 0, 0, 0, 0, 0, 0, "#"\]

- result(\[1, 1, 1, 1, 1, 1\], \[1, 0, 0, 0, 0, 0, 0, "#"\])

### result(\[1, 1, 1, 1, 1, 1\], \[1, 0, 0, 0, 0, 0, 0, "#"\])

Clause 22, line 99:

?tape = \[1, 1, 1, 1, 1, 1\], ?n = 14, ?out = \[1, 0, 0, 0, 0, 0, 0, "#"\]

- rewind(\[1, 1, 1, 1, 1, 1\], 14, "\[\]", \[1, 0, 0, 0, 0, 0, 0, "#"\])

### rewind(\[1, 1, 1, 1, 1, 1\], 14, "\[\]", \[1, 0, 0, 0, 0, 0, 0, "#"\])

Clause 20, line 88:

?tape = \[1, 1, 1, 1, 1, 1\], ?n = 14, ?left = "\[\]", ?cell = 1, ?right = \[0, 0, 0, 0, 0, 0, "#"\]

- run(\[1, 1, 1, 1, 1, 1\], 14, halt, "\[\]", 1, \[0, 0, 0, 0, 0, 0, "#"\])

### run(\[1, 1, 1, 1, 1, 1\], 14, halt, "\[\]", 1, \[0, 0, 0, 0, 0, 0, "#"\])

Clause 15, line 49:

?tape = \[1, 1, 1, 1, 1, 1\], ?n = 13, ?then = halt, ?left = "\[\]", ?new = 1, ?right = \[0, 0, 0, 0, 0, 0, "#"\], ?most = 40, ?next = 14

- wrote(\[1, 1, 1, 1, 1, 1\], 13, halt, "\[\]", 1, \[0, 0, 0, 0, 0, 0, "#"\], stay)
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 14 = 13 + 1
- ?most must be a number or a date
- 14 \<= 40

### wrote(\[1, 1, 1, 1, 1, 1\], 13, halt, "\[\]", 1, \[0, 0, 0, 0, 0, 0, "#"\], stay)

Clause 14, line 44:

?tape = \[1, 1, 1, 1, 1, 1\], ?n = 13, ?state = add, ?left = "\[\]", ?cell = "#", ?right = \[0, 0, 0, 0, 0, 0, "#"\], ?new = 1, ?move = stay, ?then = halt

- run(\[1, 1, 1, 1, 1, 1\], 13, add, "\[\]", "#", \[0, 0, 0, 0, 0, 0, "#"\])
- rule(add, "#", 1, stay, halt)

### run(\[1, 1, 1, 1, 1, 1\], 13, add, "\[\]", "#", \[0, 0, 0, 0, 0, 0, "#"\])

Clause 19, line 79:

?tape = \[1, 1, 1, 1, 1, 1\], ?n = 12, ?then = add, ?new = 0, ?right = \[0, 0, 0, 0, 0, "#"\], ?most = 40, ?next = 13

- wrote(\[1, 1, 1, 1, 1, 1\], 12, add, "\[\]", 0, \[0, 0, 0, 0, 0, "#"\], left)
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 13 = 12 + 1
- ?most must be a number or a date
- 13 \<= 40

### wrote(\[1, 1, 1, 1, 1, 1\], 12, add, "\[\]", 0, \[0, 0, 0, 0, 0, "#"\], left)

Clause 14, line 44:

?tape = \[1, 1, 1, 1, 1, 1\], ?n = 12, ?state = add, ?left = "\[\]", ?cell = 1, ?right = \[0, 0, 0, 0, 0, "#"\], ?new = 0, ?move = left, ?then = add

- run(\[1, 1, 1, 1, 1, 1\], 12, add, "\[\]", 1, \[0, 0, 0, 0, 0, "#"\])
- rule(add, 1, 0, left, add)

### run(\[1, 1, 1, 1, 1, 1\], 12, add, "\[\]", 1, \[0, 0, 0, 0, 0, "#"\])

Clause 17, line 63:

?tape = \[1, 1, 1, 1, 1, 1\], ?n = 11, ?then = add, ?cell = 1, ?left = "\[\]", ?new = 0, ?right = \[0, 0, 0, 0, "#"\], ?most = 40, ?next = 12

- wrote(\[1, 1, 1, 1, 1, 1\], 11, add, \[1\], 0, \[0, 0, 0, 0, "#"\], left)
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 12 = 11 + 1
- ?most must be a number or a date
- 12 \<= 40

### wrote(\[1, 1, 1, 1, 1, 1\], 11, add, \[1\], 0, \[0, 0, 0, 0, "#"\], left)

Clause 14, line 44:

?tape = \[1, 1, 1, 1, 1, 1\], ?n = 11, ?state = add, ?left = \[1\], ?cell = 1, ?right = \[0, 0, 0, 0, "#"\], ?new = 0, ?move = left, ?then = add

- run(\[1, 1, 1, 1, 1, 1\], 11, add, \[1\], 1, \[0, 0, 0, 0, "#"\])
- rule(add, 1, 0, left, add)

### run(\[1, 1, 1, 1, 1, 1\], 11, add, \[1\], 1, \[0, 0, 0, 0, "#"\])

Clause 17, line 63:

?tape = \[1, 1, 1, 1, 1, 1\], ?n = 10, ?then = add, ?cell = 1, ?left = \[1\], ?new = 0, ?right = \[0, 0, 0, "#"\], ?most = 40, ?next = 11

- wrote(\[1, 1, 1, 1, 1, 1\], 10, add, \[1, 1\], 0, \[0, 0, 0, "#"\], left)
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 11 = 10 + 1
- ?most must be a number or a date
- 11 \<= 40

### wrote(\[1, 1, 1, 1, 1, 1\], 10, add, \[1, 1\], 0, \[0, 0, 0, "#"\], left)

Clause 14, line 44:

?tape = \[1, 1, 1, 1, 1, 1\], ?n = 10, ?state = add, ?left = \[1, 1\], ?cell = 1, ?right = \[0, 0, 0, "#"\], ?new = 0, ?move = left, ?then = add

- run(\[1, 1, 1, 1, 1, 1\], 10, add, \[1, 1\], 1, \[0, 0, 0, "#"\])
- rule(add, 1, 0, left, add)

### run(\[1, 1, 1, 1, 1, 1\], 10, add, \[1, 1\], 1, \[0, 0, 0, "#"\])

Clause 17, line 63:

?tape = \[1, 1, 1, 1, 1, 1\], ?n = 9, ?then = add, ?cell = 1, ?left = \[1, 1\], ?new = 0, ?right = \[0, 0, "#"\], ?most = 40, ?next = 10

- wrote(\[1, 1, 1, 1, 1, 1\], 9, add, \[1, 1, 1\], 0, \[0, 0, "#"\], left)
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 10 = 9 + 1
- ?most must be a number or a date
- 10 \<= 40

### wrote(\[1, 1, 1, 1, 1, 1\], 9, add, \[1, 1, 1\], 0, \[0, 0, "#"\], left)

Clause 14, line 44:

?tape = \[1, 1, 1, 1, 1, 1\], ?n = 9, ?state = add, ?left = \[1, 1, 1\], ?cell = 1, ?right = \[0, 0, "#"\], ?new = 0, ?move = left, ?then = add

- run(\[1, 1, 1, 1, 1, 1\], 9, add, \[1, 1, 1\], 1, \[0, 0, "#"\])
- rule(add, 1, 0, left, add)

### run(\[1, 1, 1, 1, 1, 1\], 9, add, \[1, 1, 1\], 1, \[0, 0, "#"\])

Clause 17, line 63:

?tape = \[1, 1, 1, 1, 1, 1\], ?n = 8, ?then = add, ?cell = 1, ?left = \[1, 1, 1\], ?new = 0, ?right = \[0, "#"\], ?most = 40, ?next = 9

- wrote(\[1, 1, 1, 1, 1, 1\], 8, add, \[1, 1, 1, 1\], 0, \[0, "#"\], left)
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 9 = 8 + 1
- ?most must be a number or a date
- 9 \<= 40

### wrote(\[1, 1, 1, 1, 1, 1\], 8, add, \[1, 1, 1, 1\], 0, \[0, "#"\], left)

Clause 14, line 44:

?tape = \[1, 1, 1, 1, 1, 1\], ?n = 8, ?state = add, ?left = \[1, 1, 1, 1\], ?cell = 1, ?right = \[0, "#"\], ?new = 0, ?move = left, ?then = add

- run(\[1, 1, 1, 1, 1, 1\], 8, add, \[1, 1, 1, 1\], 1, \[0, "#"\])
- rule(add, 1, 0, left, add)

### run(\[1, 1, 1, 1, 1, 1\], 8, add, \[1, 1, 1, 1\], 1, \[0, "#"\])

Clause 17, line 63:

?tape = \[1, 1, 1, 1, 1, 1\], ?n = 7, ?then = add, ?cell = 1, ?left = \[1, 1, 1, 1\], ?new = 0, ?right = \["#"\], ?most = 40, ?next = 8

- wrote(\[1, 1, 1, 1, 1, 1\], 7, add, \[1, 1, 1, 1, 1\], 0, \["#"\], left)
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- ?most must be a number or a date
- 8 \<= 40

### wrote(\[1, 1, 1, 1, 1, 1\], 7, add, \[1, 1, 1, 1, 1\], 0, \["#"\], left)

Clause 14, line 44:

?tape = \[1, 1, 1, 1, 1, 1\], ?n = 7, ?state = add, ?left = \[1, 1, 1, 1, 1\], ?cell = 1, ?right = \["#"\], ?new = 0, ?move = left, ?then = add

- run(\[1, 1, 1, 1, 1, 1\], 7, add, \[1, 1, 1, 1, 1\], 1, \["#"\])
- rule(add, 1, 0, left, add)

### run(\[1, 1, 1, 1, 1, 1\], 7, add, \[1, 1, 1, 1, 1\], 1, \["#"\])

Clause 17, line 63:

?tape = \[1, 1, 1, 1, 1, 1\], ?n = 6, ?then = add, ?cell = 1, ?left = \[1, 1, 1, 1, 1\], ?new = "#", ?right = "\[\]", ?most = 40, ?next = 7

- wrote(\[1, 1, 1, 1, 1, 1\], 6, add, \[1, 1, 1, 1, 1, 1\], "#", "\[\]", left)
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- ?most must be a number or a date
- 7 \<= 40

### wrote(\[1, 1, 1, 1, 1, 1\], 6, add, \[1, 1, 1, 1, 1, 1\], "#", "\[\]", left)

Clause 14, line 44:

?tape = \[1, 1, 1, 1, 1, 1\], ?n = 6, ?state = walk, ?left = \[1, 1, 1, 1, 1, 1\], ?cell = "#", ?right = "\[\]", ?new = "#", ?move = left, ?then = add

- run(\[1, 1, 1, 1, 1, 1\], 6, walk, \[1, 1, 1, 1, 1, 1\], "#", "\[\]")
- rule(walk, "#", "#", left, add)

### run(\[1, 1, 1, 1, 1, 1\], 6, walk, \[1, 1, 1, 1, 1, 1\], "#", "\[\]")

Clause 18, line 72:

?tape = \[1, 1, 1, 1, 1, 1\], ?n = 5, ?then = walk, ?left = \[1, 1, 1, 1, 1\], ?new = 1, ?most = 40, ?next = 6

- wrote(\[1, 1, 1, 1, 1, 1\], 5, walk, \[1, 1, 1, 1, 1\], 1, "\[\]", right)
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 40

### wrote(\[1, 1, 1, 1, 1, 1\], 5, walk, \[1, 1, 1, 1, 1\], 1, "\[\]", right)

Clause 14, line 44:

?tape = \[1, 1, 1, 1, 1, 1\], ?n = 5, ?state = walk, ?left = \[1, 1, 1, 1, 1\], ?cell = 1, ?right = "\[\]", ?new = 1, ?move = right, ?then = walk

- run(\[1, 1, 1, 1, 1, 1\], 5, walk, \[1, 1, 1, 1, 1\], 1, "\[\]")
- rule(walk, 1, 1, right, walk)

### run(\[1, 1, 1, 1, 1, 1\], 5, walk, \[1, 1, 1, 1, 1\], 1, "\[\]")

Clause 16, line 56:

?tape = \[1, 1, 1, 1, 1, 1\], ?n = 4, ?then = walk, ?left = \[1, 1, 1, 1\], ?new = 1, ?cell = 1, ?right = "\[\]", ?most = 40, ?next = 5

- wrote(\[1, 1, 1, 1, 1, 1\], 4, walk, \[1, 1, 1, 1\], 1, \[1\], right)
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 40

### wrote(\[1, 1, 1, 1, 1, 1\], 4, walk, \[1, 1, 1, 1\], 1, \[1\], right)

Clause 14, line 44:

?tape = \[1, 1, 1, 1, 1, 1\], ?n = 4, ?state = walk, ?left = \[1, 1, 1, 1\], ?cell = 1, ?right = \[1\], ?new = 1, ?move = right, ?then = walk

- run(\[1, 1, 1, 1, 1, 1\], 4, walk, \[1, 1, 1, 1\], 1, \[1\])
- rule(walk, 1, 1, right, walk)

### run(\[1, 1, 1, 1, 1, 1\], 4, walk, \[1, 1, 1, 1\], 1, \[1\])

Clause 16, line 56:

?tape = \[1, 1, 1, 1, 1, 1\], ?n = 3, ?then = walk, ?left = \[1, 1, 1\], ?new = 1, ?cell = 1, ?right = \[1\], ?most = 40, ?next = 4

- wrote(\[1, 1, 1, 1, 1, 1\], 3, walk, \[1, 1, 1\], 1, \[1, 1\], right)
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 40

### wrote(\[1, 1, 1, 1, 1, 1\], 3, walk, \[1, 1, 1\], 1, \[1, 1\], right)

Clause 14, line 44:

?tape = \[1, 1, 1, 1, 1, 1\], ?n = 3, ?state = walk, ?left = \[1, 1, 1\], ?cell = 1, ?right = \[1, 1\], ?new = 1, ?move = right, ?then = walk

- run(\[1, 1, 1, 1, 1, 1\], 3, walk, \[1, 1, 1\], 1, \[1, 1\])
- rule(walk, 1, 1, right, walk)

### run(\[1, 1, 1, 1, 1, 1\], 3, walk, \[1, 1, 1\], 1, \[1, 1\])

Clause 16, line 56:

?tape = \[1, 1, 1, 1, 1, 1\], ?n = 2, ?then = walk, ?left = \[1, 1\], ?new = 1, ?cell = 1, ?right = \[1, 1\], ?most = 40, ?next = 3

- wrote(\[1, 1, 1, 1, 1, 1\], 2, walk, \[1, 1\], 1, \[1, 1, 1\], right)
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 40

### wrote(\[1, 1, 1, 1, 1, 1\], 2, walk, \[1, 1\], 1, \[1, 1, 1\], right)

Clause 14, line 44:

?tape = \[1, 1, 1, 1, 1, 1\], ?n = 2, ?state = walk, ?left = \[1, 1\], ?cell = 1, ?right = \[1, 1, 1\], ?new = 1, ?move = right, ?then = walk

- run(\[1, 1, 1, 1, 1, 1\], 2, walk, \[1, 1\], 1, \[1, 1, 1\])
- rule(walk, 1, 1, right, walk)

### run(\[1, 1, 1, 1, 1, 1\], 2, walk, \[1, 1\], 1, \[1, 1, 1\])

Clause 16, line 56:

?tape = \[1, 1, 1, 1, 1, 1\], ?n = 1, ?then = walk, ?left = \[1\], ?new = 1, ?cell = 1, ?right = \[1, 1, 1\], ?most = 40, ?next = 2

- wrote(\[1, 1, 1, 1, 1, 1\], 1, walk, \[1\], 1, \[1, 1, 1, 1\], right)
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 40

### wrote(\[1, 1, 1, 1, 1, 1\], 1, walk, \[1\], 1, \[1, 1, 1, 1\], right)

Clause 14, line 44:

?tape = \[1, 1, 1, 1, 1, 1\], ?n = 1, ?state = walk, ?left = \[1\], ?cell = 1, ?right = \[1, 1, 1, 1\], ?new = 1, ?move = right, ?then = walk

- run(\[1, 1, 1, 1, 1, 1\], 1, walk, \[1\], 1, \[1, 1, 1, 1\])
- rule(walk, 1, 1, right, walk)

### run(\[1, 1, 1, 1, 1, 1\], 1, walk, \[1\], 1, \[1, 1, 1, 1\])

Clause 16, line 56:

?tape = \[1, 1, 1, 1, 1, 1\], ?n = 0, ?then = walk, ?left = "\[\]", ?new = 1, ?cell = 1, ?right = \[1, 1, 1, 1\], ?most = 40, ?next = 1

- wrote(\[1, 1, 1, 1, 1, 1\], 0, walk, "\[\]", 1, \[1, 1, 1, 1, 1\], right)
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 40

### wrote(\[1, 1, 1, 1, 1, 1\], 0, walk, "\[\]", 1, \[1, 1, 1, 1, 1\], right)

Clause 14, line 44:

?tape = \[1, 1, 1, 1, 1, 1\], ?n = 0, ?state = walk, ?left = "\[\]", ?cell = 1, ?right = \[1, 1, 1, 1, 1\], ?new = 1, ?move = right, ?then = walk

- run(\[1, 1, 1, 1, 1, 1\], 0, walk, "\[\]", 1, \[1, 1, 1, 1, 1\])
- rule(walk, 1, 1, right, walk)

### run(\[1, 1, 1, 1, 1, 1\], 0, walk, "\[\]", 1, \[1, 1, 1, 1, 1\])

Clause 12, line 34:

?cell = 1, ?right = \[1, 1, 1, 1, 1\]

- tape(\[1, 1, 1, 1, 1, 1\])

### question 2("\[\]", 2)

Clause 26, line 110:

?tape = "\[\]", ?n = 2

- moves("\[\]", 2)

### moves("\[\]", 2)

Clause 23, line 103:

?tape = "\[\]", ?n = 2, ?left = "\[\]", ?cell = 1, ?right = \["#"\]

- run("\[\]", 2, halt, "\[\]", 1, \["#"\])

### question 2(\[1, 0, 1, 0, 0, 1\], 9)

Clause 26, line 110:

?tape = \[1, 0, 1, 0, 0, 1\], ?n = 9

- moves(\[1, 0, 1, 0, 0, 1\], 9)

### moves(\[1, 0, 1, 0, 0, 1\], 9)

Clause 23, line 103:

?tape = \[1, 0, 1, 0, 0, 1\], ?n = 9, ?left = \[0, 1, 0, 1\], ?cell = 1, ?right = \[0, "#"\]

- run(\[1, 0, 1, 0, 0, 1\], 9, halt, \[0, 1, 0, 1\], 1, \[0, "#"\])

### question 2(\[1, 0, 1, 1, 1, 1\], 12)

Clause 26, line 110:

?tape = \[1, 0, 1, 1, 1, 1\], ?n = 12

- moves(\[1, 0, 1, 1, 1, 1\], 12)

### moves(\[1, 0, 1, 1, 1, 1\], 12)

Clause 23, line 103:

?tape = \[1, 0, 1, 1, 1, 1\], ?n = 12, ?left = \[1\], ?cell = 1, ?right = \[0, 0, 0, 0, "#"\]

- run(\[1, 0, 1, 1, 1, 1\], 12, halt, \[1\], 1, \[0, 0, 0, 0, "#"\])

### question 2(\[1, 1, 1, 1, 1, 1\], 14)

Clause 26, line 110:

?tape = \[1, 1, 1, 1, 1, 1\], ?n = 14

- moves(\[1, 1, 1, 1, 1, 1\], 14)

### moves(\[1, 1, 1, 1, 1, 1\], 14)

Clause 23, line 103:

?tape = \[1, 1, 1, 1, 1, 1\], ?n = 14, ?left = "\[\]", ?cell = 1, ?right = \[0, 0, 0, 0, 0, 0, "#"\]

- run(\[1, 1, 1, 1, 1, 1\], 14, halt, "\[\]", 1, \[0, 0, 0, 0, 0, 0, "#"\])

### check 1 holds("\[\]", \[1, "#"\])

Clause 28, line 116:

?tape = "\[\]", ?out = \[1, "#"\], `Length0` = 2, `Length1` = 0, `Length2` = 2, `Length3` = 0

- result("\[\]", \[1, "#"\])
- tape("\[\]")
- 2 = length(\[1, "#"\])
- 0 = length("\[\]")
- 2 \>= 0 + 1
- 2 = length(\[1, "#"\])
- 0 = length("\[\]")
- 2 \<= 0 + 2

### check 1 holds(\[1, 0, 1, 0, 0, 1\], \[1, 0, 1, 0, 1, 0, "#"\])

Clause 28, line 116:

?tape = \[1, 0, 1, 0, 0, 1\], ?out = \[1, 0, 1, 0, 1, 0, "#"\], `Length0` = 7, `Length1` = 6, `Length2` = 7, `Length3` = 6

- result(\[1, 0, 1, 0, 0, 1\], \[1, 0, 1, 0, 1, 0, "#"\])
- tape(\[1, 0, 1, 0, 0, 1\])
- 7 = length(\[1, 0, 1, 0, 1, 0, "#"\])
- 6 = length(\[1, 0, 1, 0, 0, 1\])
- 7 \>= 6 + 1
- 7 = length(\[1, 0, 1, 0, 1, 0, "#"\])
- 6 = length(\[1, 0, 1, 0, 0, 1\])
- 7 \<= 6 + 2

### check 1 holds(\[1, 0, 1, 1, 1, 1\], \[1, 1, 0, 0, 0, 0, "#"\])

Clause 28, line 116:

?tape = \[1, 0, 1, 1, 1, 1\], ?out = \[1, 1, 0, 0, 0, 0, "#"\], `Length0` = 7, `Length1` = 6, `Length2` = 7, `Length3` = 6

- result(\[1, 0, 1, 1, 1, 1\], \[1, 1, 0, 0, 0, 0, "#"\])
- tape(\[1, 0, 1, 1, 1, 1\])
- 7 = length(\[1, 1, 0, 0, 0, 0, "#"\])
- 6 = length(\[1, 0, 1, 1, 1, 1\])
- 7 \>= 6 + 1
- 7 = length(\[1, 1, 0, 0, 0, 0, "#"\])
- 6 = length(\[1, 0, 1, 1, 1, 1\])
- 7 \<= 6 + 2

### check 1 holds(\[1, 1, 1, 1, 1, 1\], \[1, 0, 0, 0, 0, 0, 0, "#"\])

Clause 28, line 116:

?tape = \[1, 1, 1, 1, 1, 1\], ?out = \[1, 0, 0, 0, 0, 0, 0, "#"\], `Length0` = 8, `Length1` = 6, `Length2` = 8, `Length3` = 6

- result(\[1, 1, 1, 1, 1, 1\], \[1, 0, 0, 0, 0, 0, 0, "#"\])
- tape(\[1, 1, 1, 1, 1, 1\])
- 8 = length(\[1, 0, 0, 0, 0, 0, 0, "#"\])
- 6 = length(\[1, 1, 1, 1, 1, 1\])
- 8 \>= 6 + 1
- 8 = length(\[1, 0, 0, 0, 0, 0, 0, "#"\])
- 6 = length(\[1, 1, 1, 1, 1, 1\])
- 8 \<= 6 + 2

### check 2 holds(1, 0, 1, 0, 0, 1, 1, 0, 1, 0, 1, 0)

Clause 32, line 124:

?a = 1, ?b = 0, ?c = 1, ?d = 0, ?e = 0, ?f = 1, ?u = 1, ?v = 0, ?w = 1, ?x = 0, ?y = 1, ?z = 0, ?before = 41, ?after = 42

- result(\[1, 0, 1, 0, 0, 1\], \[1, 0, 1, 0, 1, 0, "#"\])
- ?a must be a number
- ?b must be a number
- ?c must be a number
- ?d must be a number
- ?e must be a number
- ?f must be a number
- 41 = 32 \* 1 + 16 \* 0 + 8 \* 1 + 4 \* 0 + 2 \* 0 + 1
- ?u must be a number
- ?v must be a number
- ?w must be a number
- ?x must be a number
- ?y must be a number
- ?z must be a number
- 42 = 32 \* 1 + 16 \* 0 + 8 \* 1 + 4 \* 0 + 2 \* 1 + 0
- 42 = 41 + 1

### check 2 holds(1, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0)

Clause 32, line 124:

?a = 1, ?b = 0, ?c = 1, ?d = 1, ?e = 1, ?f = 1, ?u = 1, ?v = 1, ?w = 0, ?x = 0, ?y = 0, ?z = 0, ?before = 47, ?after = 48

- result(\[1, 0, 1, 1, 1, 1\], \[1, 1, 0, 0, 0, 0, "#"\])
- ?a must be a number
- ?b must be a number
- ?c must be a number
- ?d must be a number
- ?e must be a number
- ?f must be a number
- 47 = 32 \* 1 + 16 \* 0 + 8 \* 1 + 4 \* 1 + 2 \* 1 + 1
- ?u must be a number
- ?v must be a number
- ?w must be a number
- ?x must be a number
- ?y must be a number
- ?z must be a number
- 48 = 32 \* 1 + 16 \* 1 + 8 \* 0 + 4 \* 0 + 2 \* 0 + 0
- 48 = 47 + 1

## Derived facts

### question 1(?A, ?B)

- question 1("\[\]", \[1, "#"\])
- question 1(\[1, 0, 1, 0, 0, 1\], \[1, 0, 1, 0, 1, 0, "#"\])
- question 1(\[1, 0, 1, 1, 1, 1\], \[1, 1, 0, 0, 0, 0, "#"\])
- question 1(\[1, 1, 1, 1, 1, 1\], \[1, 0, 0, 0, 0, 0, 0, "#"\])

### result(?A, ?B)

- result("\[\]", \[1, "#"\])
- result(\[1, 0, 1, 0, 0, 1\], \[1, 0, 1, 0, 1, 0, "#"\])
- result(\[1, 0, 1, 1, 1, 1\], \[1, 1, 0, 0, 0, 0, "#"\])
- result(\[1, 1, 1, 1, 1, 1\], \[1, 0, 0, 0, 0, 0, 0, "#"\])

### rewind(?A, ?B, ?C, ?D)

- rewind("\[\]", 2, "\[\]", \[1, "#"\])
- rewind(\[1, 0, 1, 0, 0, 1\], 9, \[0, 1, 0, 1\], \[1, 0, "#"\])
- rewind(\[1, 0, 1, 0, 0, 1\], 10, \[1, 0, 1\], \[0, 1, 0, "#"\])
- rewind(\[1, 0, 1, 0, 0, 1\], 11, \[0, 1\], \[1, 0, 1, 0, "#"\])
- rewind(\[1, 0, 1, 0, 0, 1\], 12, \[1\], \[0, 1, 0, 1, 0, "#"\])
- rewind(\[1, 0, 1, 1, 1, 1\], 12, \[1\], \[1, 0, 0, 0, 0, "#"\])
- rewind(\[1, 0, 1, 0, 0, 1\], 13, "\[\]", \[1, 0, 1, 0, 1, 0, "#"\])
- rewind(\[1, 0, 1, 1, 1, 1\], 13, "\[\]", \[1, 1, 0, 0, 0, 0, "#"\])
- rewind(\[1, 1, 1, 1, 1, 1\], 14, "\[\]", \[1, 0, 0, 0, 0, 0, 0, "#"\])

### run(?A, ?B, ?C, ?D, ?E, ?F)

- run(\[1, 0, 1, 0, 0, 1\], 0, walk, "\[\]", 1, \[0, 1, 0, 0, 1\])
- run(\[1, 0, 1, 1, 1, 1\], 0, walk, "\[\]", 1, \[0, 1, 1, 1, 1\])
- run(\[1, 1, 1, 1, 1, 1\], 0, walk, "\[\]", 1, \[1, 1, 1, 1, 1\])
- run("\[\]", 0, walk, "\[\]", "#", "\[\]")
- run(\[1, 0, 1, 0, 0, 1\], 1, walk, \[1\], 0, \[1, 0, 0, 1\])
- run(\[1, 0, 1, 1, 1, 1\], 1, walk, \[1\], 0, \[1, 1, 1, 1\])
- run(\[1, 1, 1, 1, 1, 1\], 1, walk, \[1\], 1, \[1, 1, 1, 1\])
- run("\[\]", 1, add, "\[\]", "#", \["#"\])
- run("\[\]", 2, halt, "\[\]", 1, \["#"\])
- run(\[1, 0, 1, 0, 0, 1\], 2, walk, \[0, 1\], 1, \[0, 0, 1\])
- run(\[1, 0, 1, 1, 1, 1\], 2, walk, \[0, 1\], 1, \[1, 1, 1\])
- run(\[1, 1, 1, 1, 1, 1\], 2, walk, \[1, 1\], 1, \[1, 1, 1\])
- run(\[1, 0, 1, 0, 0, 1\], 3, walk, \[1, 0, 1\], 0, \[0, 1\])
- run(\[1, 0, 1, 1, 1, 1\], 3, walk, \[1, 0, 1\], 1, \[1, 1\])
- run(\[1, 1, 1, 1, 1, 1\], 3, walk, \[1, 1, 1\], 1, \[1, 1\])
- run(\[1, 0, 1, 0, 0, 1\], 4, walk, \[0, 1, 0, 1\], 0, \[1\])
- run(\[1, 0, 1, 1, 1, 1\], 4, walk, \[1, 1, 0, 1\], 1, \[1\])
- run(\[1, 1, 1, 1, 1, 1\], 4, walk, \[1, 1, 1, 1\], 1, \[1\])
- run(\[1, 0, 1, 0, 0, 1\], 5, walk, \[0, 0, 1, 0, 1\], 1, "\[\]")
- run(\[1, 0, 1, 1, 1, 1\], 5, walk, \[1, 1, 1, 0, 1\], 1, "\[\]")
- run(\[1, 1, 1, 1, 1, 1\], 5, walk, \[1, 1, 1, 1, 1\], 1, "\[\]")
- run(\[1, 0, 1, 0, 0, 1\], 6, walk, \[1, 0, 0, 1, 0, 1\], "#", "\[\]")
- run(\[1, 0, 1, 1, 1, 1\], 6, walk, \[1, 1, 1, 1, 0, 1\], "#", "\[\]")
- run(\[1, 1, 1, 1, 1, 1\], 6, walk, \[1, 1, 1, 1, 1, 1\], "#", "\[\]")
- run(\[1, 0, 1, 0, 0, 1\], 7, add, \[0, 0, 1, 0, 1\], 1, \["#"\])
- run(\[1, 0, 1, 1, 1, 1\], 7, add, \[1, 1, 1, 0, 1\], 1, \["#"\])
- run(\[1, 1, 1, 1, 1, 1\], 7, add, \[1, 1, 1, 1, 1\], 1, \["#"\])
- run(\[1, 0, 1, 0, 0, 1\], 8, add, \[0, 1, 0, 1\], 0, \[0, "#"\])
- run(\[1, 0, 1, 1, 1, 1\], 8, add, \[1, 1, 0, 1\], 1, \[0, "#"\])
- run(\[1, 1, 1, 1, 1, 1\], 8, add, \[1, 1, 1, 1\], 1, \[0, "#"\])
- run(\[1, 0, 1, 0, 0, 1\], 9, halt, \[0, 1, 0, 1\], 1, \[0, "#"\])
- run(\[1, 0, 1, 1, 1, 1\], 9, add, \[1, 0, 1\], 1, \[0, 0, "#"\])
- run(\[1, 1, 1, 1, 1, 1\], 9, add, \[1, 1, 1\], 1, \[0, 0, "#"\])
- run(\[1, 0, 1, 1, 1, 1\], 10, add, \[0, 1\], 1, \[0, 0, 0, "#"\])
- run(\[1, 1, 1, 1, 1, 1\], 10, add, \[1, 1\], 1, \[0, 0, 0, "#"\])
- run(\[1, 0, 1, 1, 1, 1\], 11, add, \[1\], 0, \[0, 0, 0, 0, "#"\])
- run(\[1, 1, 1, 1, 1, 1\], 11, add, \[1\], 1, \[0, 0, 0, 0, "#"\])
- run(\[1, 0, 1, 1, 1, 1\], 12, halt, \[1\], 1, \[0, 0, 0, 0, "#"\])
- run(\[1, 1, 1, 1, 1, 1\], 12, add, "\[\]", 1, \[0, 0, 0, 0, 0, "#"\])
- run(\[1, 1, 1, 1, 1, 1\], 13, add, "\[\]", "#", \[0, 0, 0, 0, 0, 0, "#"\])
- run(\[1, 1, 1, 1, 1, 1\], 14, halt, "\[\]", 1, \[0, 0, 0, 0, 0, 0, "#"\])

### wrote(?A, ?B, ?C, ?D, ?E, ?F, ?G)

- wrote(\[1, 0, 1, 0, 0, 1\], 0, walk, "\[\]", 1, \[0, 1, 0, 0, 1\], right)
- wrote(\[1, 0, 1, 1, 1, 1\], 0, walk, "\[\]", 1, \[0, 1, 1, 1, 1\], right)
- wrote(\[1, 1, 1, 1, 1, 1\], 0, walk, "\[\]", 1, \[1, 1, 1, 1, 1\], right)
- wrote("\[\]", 0, add, "\[\]", "#", "\[\]", left)
- wrote(\[1, 0, 1, 0, 0, 1\], 1, walk, \[1\], 0, \[1, 0, 0, 1\], right)
- wrote(\[1, 0, 1, 1, 1, 1\], 1, walk, \[1\], 0, \[1, 1, 1, 1\], right)
- wrote(\[1, 1, 1, 1, 1, 1\], 1, walk, \[1\], 1, \[1, 1, 1, 1\], right)
- wrote("\[\]", 1, halt, "\[\]", 1, \["#"\], stay)
- wrote(\[1, 0, 1, 0, 0, 1\], 2, walk, \[0, 1\], 1, \[0, 0, 1\], right)
- wrote(\[1, 0, 1, 1, 1, 1\], 2, walk, \[0, 1\], 1, \[1, 1, 1\], right)
- wrote(\[1, 1, 1, 1, 1, 1\], 2, walk, \[1, 1\], 1, \[1, 1, 1\], right)
- wrote(\[1, 0, 1, 0, 0, 1\], 3, walk, \[1, 0, 1\], 0, \[0, 1\], right)
- wrote(\[1, 0, 1, 1, 1, 1\], 3, walk, \[1, 0, 1\], 1, \[1, 1\], right)
- wrote(\[1, 1, 1, 1, 1, 1\], 3, walk, \[1, 1, 1\], 1, \[1, 1\], right)
- wrote(\[1, 0, 1, 0, 0, 1\], 4, walk, \[0, 1, 0, 1\], 0, \[1\], right)
- wrote(\[1, 0, 1, 1, 1, 1\], 4, walk, \[1, 1, 0, 1\], 1, \[1\], right)
- wrote(\[1, 1, 1, 1, 1, 1\], 4, walk, \[1, 1, 1, 1\], 1, \[1\], right)
- wrote(\[1, 0, 1, 0, 0, 1\], 5, walk, \[0, 0, 1, 0, 1\], 1, "\[\]", right)
- wrote(\[1, 0, 1, 1, 1, 1\], 5, walk, \[1, 1, 1, 0, 1\], 1, "\[\]", right)
- wrote(\[1, 1, 1, 1, 1, 1\], 5, walk, \[1, 1, 1, 1, 1\], 1, "\[\]", right)
- wrote(\[1, 0, 1, 0, 0, 1\], 6, add, \[1, 0, 0, 1, 0, 1\], "#", "\[\]", left)
- wrote(\[1, 0, 1, 1, 1, 1\], 6, add, \[1, 1, 1, 1, 0, 1\], "#", "\[\]", left)
- wrote(\[1, 1, 1, 1, 1, 1\], 6, add, \[1, 1, 1, 1, 1, 1\], "#", "\[\]", left)
- wrote(\[1, 0, 1, 0, 0, 1\], 7, add, \[0, 0, 1, 0, 1\], 0, \["#"\], left)
- wrote(\[1, 0, 1, 1, 1, 1\], 7, add, \[1, 1, 1, 0, 1\], 0, \["#"\], left)
- wrote(\[1, 1, 1, 1, 1, 1\], 7, add, \[1, 1, 1, 1, 1\], 0, \["#"\], left)
- wrote(\[1, 0, 1, 0, 0, 1\], 8, halt, \[0, 1, 0, 1\], 1, \[0, "#"\], stay)
- wrote(\[1, 0, 1, 1, 1, 1\], 8, add, \[1, 1, 0, 1\], 0, \[0, "#"\], left)
- wrote(\[1, 1, 1, 1, 1, 1\], 8, add, \[1, 1, 1, 1\], 0, \[0, "#"\], left)
- wrote(\[1, 0, 1, 1, 1, 1\], 9, add, \[1, 0, 1\], 0, \[0, 0, "#"\], left)
- wrote(\[1, 1, 1, 1, 1, 1\], 9, add, \[1, 1, 1\], 0, \[0, 0, "#"\], left)
- wrote(\[1, 0, 1, 1, 1, 1\], 10, add, \[0, 1\], 0, \[0, 0, 0, "#"\], left)
- wrote(\[1, 1, 1, 1, 1, 1\], 10, add, \[1, 1\], 0, \[0, 0, 0, "#"\], left)
- wrote(\[1, 0, 1, 1, 1, 1\], 11, halt, \[1\], 1, \[0, 0, 0, 0, "#"\], stay)
- wrote(\[1, 1, 1, 1, 1, 1\], 11, add, \[1\], 0, \[0, 0, 0, 0, "#"\], left)
- wrote(\[1, 1, 1, 1, 1, 1\], 12, add, "\[\]", 0, \[0, 0, 0, 0, 0, "#"\], left)
- wrote(\[1, 1, 1, 1, 1, 1\], 13, halt, "\[\]", 1, \[0, 0, 0, 0, 0, 0, "#"\], stay)

### question 2(?A, ?B)

- question 2("\[\]", 2)
- question 2(\[1, 0, 1, 0, 0, 1\], 9)
- question 2(\[1, 0, 1, 1, 1, 1\], 12)
- question 2(\[1, 1, 1, 1, 1, 1\], 14)

### moves(?A, ?B)

- moves("\[\]", 2)
- moves(\[1, 0, 1, 0, 0, 1\], 9)
- moves(\[1, 0, 1, 1, 1, 1\], 12)
- moves(\[1, 1, 1, 1, 1, 1\], 14)

### check 1 holds(?A, ?B)

- check 1 holds("\[\]", \[1, "#"\])
- check 1 holds(\[1, 0, 1, 0, 0, 1\], \[1, 0, 1, 0, 1, 0, "#"\])
- check 1 holds(\[1, 0, 1, 1, 1, 1\], \[1, 1, 0, 0, 0, 0, "#"\])
- check 1 holds(\[1, 1, 1, 1, 1, 1\], \[1, 0, 0, 0, 0, 0, 0, "#"\])

### check 1 fails(?A, ?B)

No answers.

### check 2 holds(?A, ?B, ?C, ?D, ?E, ?F, ?G, ?H, ?I, ?J, ?K, ?L)

- check 2 holds(1, 0, 1, 0, 0, 1, 1, 0, 1, 0, 1, 0)
- check 2 holds(1, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0)

### check 2 fails(?A, ?B, ?C, ?D, ?E, ?F, ?G, ?H, ?I, ?J, ?K, ?L)

No answers.

## Calls

### question 1(?A, ?B)

- question 1("\[\]", \[1, "#"\])
- question 1(\[1, 0, 1, 0, 0, 1\], \[1, 0, 1, 0, 1, 0, "#"\])
- question 1(\[1, 0, 1, 1, 1, 1\], \[1, 1, 0, 0, 0, 0, "#"\])
- question 1(\[1, 1, 1, 1, 1, 1\], \[1, 0, 0, 0, 0, 0, 0, "#"\])

### result(?C, ?D)

- result("\[\]", \[1, "#"\])
- result(\[1, 0, 1, 0, 0, 1\], \[1, 0, 1, 0, 1, 0, "#"\])
- result(\[1, 0, 1, 1, 1, 1\], \[1, 1, 0, 0, 0, 0, "#"\])
- result(\[1, 1, 1, 1, 1, 1\], \[1, 0, 0, 0, 0, 0, 0, "#"\])

### rewind(?E, ?F, "\[\]", ?G)

- rewind("\[\]", 2, "\[\]", \[1, "#"\])
- rewind(\[1, 0, 1, 0, 0, 1\], 13, "\[\]", \[1, 0, 1, 0, 1, 0, "#"\])
- rewind(\[1, 0, 1, 1, 1, 1\], 13, "\[\]", \[1, 1, 0, 0, 0, 0, "#"\])
- rewind(\[1, 1, 1, 1, 1, 1\], 14, "\[\]", \[1, 0, 0, 0, 0, 0, 0, "#"\])

### run(?H, ?I, halt, ?J, ?K, ?L)

- run("\[\]", 2, halt, "\[\]", 1, \["#"\])
- run(\[1, 0, 1, 0, 0, 1\], 9, halt, \[0, 1, 0, 1\], 1, \[0, "#"\])
- run(\[1, 0, 1, 1, 1, 1\], 12, halt, \[1\], 1, \[0, 0, 0, 0, "#"\])
- run(\[1, 1, 1, 1, 1, 1\], 14, halt, "\[\]", 1, \[0, 0, 0, 0, 0, 0, "#"\])

### rewind(?M, ?N, `[O, ...P]`, ?Q)

- rewind(\[1, 0, 1, 0, 0, 1\], 9, \[0, 1, 0, 1\], \[1, 0, "#"\])
- rewind(\[1, 0, 1, 0, 0, 1\], 10, \[1, 0, 1\], \[0, 1, 0, "#"\])
- rewind(\[1, 0, 1, 0, 0, 1\], 11, \[0, 1\], \[1, 0, 1, 0, "#"\])
- rewind(\[1, 0, 1, 0, 0, 1\], 12, \[1\], \[0, 1, 0, 1, 0, "#"\])
- rewind(\[1, 0, 1, 1, 1, 1\], 12, \[1\], \[1, 0, 0, 0, 0, "#"\])

### wrote(?R, ?S, ?T, ?U, ?V, ?W, stay)

- wrote("\[\]", 1, halt, "\[\]", 1, \["#"\], stay)
- wrote(\[1, 0, 1, 0, 0, 1\], 8, halt, \[0, 1, 0, 1\], 1, \[0, "#"\], stay)
- wrote(\[1, 0, 1, 1, 1, 1\], 11, halt, \[1\], 1, \[0, 0, 0, 0, "#"\], stay)
- wrote(\[1, 1, 1, 1, 1, 1\], 13, halt, "\[\]", 1, \[0, 0, 0, 0, 0, 0, "#"\], stay)

### wrote(?X, ?Y, ?Z, ?A1, ?B1, `[C1, ...D1]`, right)

- wrote(\[1, 0, 1, 0, 0, 1\], 0, walk, "\[\]", 1, \[0, 1, 0, 0, 1\], right)
- wrote(\[1, 0, 1, 1, 1, 1\], 0, walk, "\[\]", 1, \[0, 1, 1, 1, 1\], right)
- wrote(\[1, 1, 1, 1, 1, 1\], 0, walk, "\[\]", 1, \[1, 1, 1, 1, 1\], right)
- wrote(\[1, 0, 1, 0, 0, 1\], 1, walk, \[1\], 0, \[1, 0, 0, 1\], right)
- wrote(\[1, 0, 1, 1, 1, 1\], 1, walk, \[1\], 0, \[1, 1, 1, 1\], right)
- wrote(\[1, 1, 1, 1, 1, 1\], 1, walk, \[1\], 1, \[1, 1, 1, 1\], right)
- wrote(\[1, 0, 1, 0, 0, 1\], 2, walk, \[0, 1\], 1, \[0, 0, 1\], right)
- wrote(\[1, 0, 1, 1, 1, 1\], 2, walk, \[0, 1\], 1, \[1, 1, 1\], right)
- wrote(\[1, 1, 1, 1, 1, 1\], 2, walk, \[1, 1\], 1, \[1, 1, 1\], right)
- wrote(\[1, 0, 1, 0, 0, 1\], 3, walk, \[1, 0, 1\], 0, \[0, 1\], right)
- wrote(\[1, 0, 1, 1, 1, 1\], 3, walk, \[1, 0, 1\], 1, \[1, 1\], right)
- wrote(\[1, 1, 1, 1, 1, 1\], 3, walk, \[1, 1, 1\], 1, \[1, 1\], right)
- wrote(\[1, 0, 1, 0, 0, 1\], 4, walk, \[0, 1, 0, 1\], 0, \[1\], right)
- wrote(\[1, 0, 1, 1, 1, 1\], 4, walk, \[1, 1, 0, 1\], 1, \[1\], right)
- wrote(\[1, 1, 1, 1, 1, 1\], 4, walk, \[1, 1, 1, 1\], 1, \[1\], right)

### wrote(?E1, ?F1, ?G1, `[H1, ...I1]`, ?J1, ?K1, left)

- wrote(\[1, 0, 1, 0, 0, 1\], 6, add, \[1, 0, 0, 1, 0, 1\], "#", "\[\]", left)
- wrote(\[1, 0, 1, 1, 1, 1\], 6, add, \[1, 1, 1, 1, 0, 1\], "#", "\[\]", left)
- wrote(\[1, 1, 1, 1, 1, 1\], 6, add, \[1, 1, 1, 1, 1, 1\], "#", "\[\]", left)
- wrote(\[1, 0, 1, 0, 0, 1\], 7, add, \[0, 0, 1, 0, 1\], 0, \["#"\], left)
- wrote(\[1, 0, 1, 1, 1, 1\], 7, add, \[1, 1, 1, 0, 1\], 0, \["#"\], left)
- wrote(\[1, 1, 1, 1, 1, 1\], 7, add, \[1, 1, 1, 1, 1\], 0, \["#"\], left)
- wrote(\[1, 0, 1, 1, 1, 1\], 8, add, \[1, 1, 0, 1\], 0, \[0, "#"\], left)
- wrote(\[1, 1, 1, 1, 1, 1\], 8, add, \[1, 1, 1, 1\], 0, \[0, "#"\], left)
- wrote(\[1, 0, 1, 1, 1, 1\], 9, add, \[1, 0, 1\], 0, \[0, 0, "#"\], left)
- wrote(\[1, 1, 1, 1, 1, 1\], 9, add, \[1, 1, 1\], 0, \[0, 0, "#"\], left)
- wrote(\[1, 0, 1, 1, 1, 1\], 10, add, \[0, 1\], 0, \[0, 0, 0, "#"\], left)
- wrote(\[1, 1, 1, 1, 1, 1\], 10, add, \[1, 1\], 0, \[0, 0, 0, "#"\], left)
- wrote(\[1, 1, 1, 1, 1, 1\], 11, add, \[1\], 0, \[0, 0, 0, 0, "#"\], left)

### wrote(?L1, ?M1, ?N1, ?O1, ?P1, "\[\]", right)

- wrote(\[1, 0, 1, 0, 0, 1\], 5, walk, \[0, 0, 1, 0, 1\], 1, "\[\]", right)
- wrote(\[1, 0, 1, 1, 1, 1\], 5, walk, \[1, 1, 1, 0, 1\], 1, "\[\]", right)
- wrote(\[1, 1, 1, 1, 1, 1\], 5, walk, \[1, 1, 1, 1, 1\], 1, "\[\]", right)

### wrote(?Q1, ?R1, ?S1, "\[\]", ?T1, ?U1, left)

- wrote("\[\]", 0, add, "\[\]", "#", "\[\]", left)
- wrote(\[1, 1, 1, 1, 1, 1\], 12, add, "\[\]", 0, \[0, 0, 0, 0, 0, "#"\], left)

### run(?V1, ?W1, ?X1, ?Y1, ?Z1, ?A2)

- run(\[1, 0, 1, 0, 0, 1\], 0, walk, "\[\]", 1, \[0, 1, 0, 0, 1\])
- run(\[1, 0, 1, 1, 1, 1\], 0, walk, "\[\]", 1, \[0, 1, 1, 1, 1\])
- run(\[1, 1, 1, 1, 1, 1\], 0, walk, "\[\]", 1, \[1, 1, 1, 1, 1\])
- run("\[\]", 0, walk, "\[\]", "#", "\[\]")
- run(\[1, 0, 1, 0, 0, 1\], 1, walk, \[1\], 0, \[1, 0, 0, 1\])
- run(\[1, 0, 1, 1, 1, 1\], 1, walk, \[1\], 0, \[1, 1, 1, 1\])
- run(\[1, 1, 1, 1, 1, 1\], 1, walk, \[1\], 1, \[1, 1, 1, 1\])
- run("\[\]", 1, add, "\[\]", "#", \["#"\])
- run("\[\]", 2, halt, "\[\]", 1, \["#"\])
- run(\[1, 0, 1, 0, 0, 1\], 2, walk, \[0, 1\], 1, \[0, 0, 1\])
- run(\[1, 0, 1, 1, 1, 1\], 2, walk, \[0, 1\], 1, \[1, 1, 1\])
- run(\[1, 1, 1, 1, 1, 1\], 2, walk, \[1, 1\], 1, \[1, 1, 1\])
- run(\[1, 0, 1, 0, 0, 1\], 3, walk, \[1, 0, 1\], 0, \[0, 1\])
- run(\[1, 0, 1, 1, 1, 1\], 3, walk, \[1, 0, 1\], 1, \[1, 1\])
- run(\[1, 1, 1, 1, 1, 1\], 3, walk, \[1, 1, 1\], 1, \[1, 1\])
- run(\[1, 0, 1, 0, 0, 1\], 4, walk, \[0, 1, 0, 1\], 0, \[1\])
- run(\[1, 0, 1, 1, 1, 1\], 4, walk, \[1, 1, 0, 1\], 1, \[1\])
- run(\[1, 1, 1, 1, 1, 1\], 4, walk, \[1, 1, 1, 1\], 1, \[1\])
- run(\[1, 0, 1, 0, 0, 1\], 5, walk, \[0, 0, 1, 0, 1\], 1, "\[\]")
- run(\[1, 0, 1, 1, 1, 1\], 5, walk, \[1, 1, 1, 0, 1\], 1, "\[\]")
- run(\[1, 1, 1, 1, 1, 1\], 5, walk, \[1, 1, 1, 1, 1\], 1, "\[\]")
- run(\[1, 0, 1, 0, 0, 1\], 6, walk, \[1, 0, 0, 1, 0, 1\], "#", "\[\]")
- run(\[1, 0, 1, 1, 1, 1\], 6, walk, \[1, 1, 1, 1, 0, 1\], "#", "\[\]")
- run(\[1, 1, 1, 1, 1, 1\], 6, walk, \[1, 1, 1, 1, 1, 1\], "#", "\[\]")
- run(\[1, 0, 1, 0, 0, 1\], 7, add, \[0, 0, 1, 0, 1\], 1, \["#"\])
- run(\[1, 0, 1, 1, 1, 1\], 7, add, \[1, 1, 1, 0, 1\], 1, \["#"\])
- run(\[1, 1, 1, 1, 1, 1\], 7, add, \[1, 1, 1, 1, 1\], 1, \["#"\])
- run(\[1, 0, 1, 0, 0, 1\], 8, add, \[0, 1, 0, 1\], 0, \[0, "#"\])
- run(\[1, 0, 1, 1, 1, 1\], 8, add, \[1, 1, 0, 1\], 1, \[0, "#"\])
- run(\[1, 1, 1, 1, 1, 1\], 8, add, \[1, 1, 1, 1\], 1, \[0, "#"\])
- run(\[1, 0, 1, 0, 0, 1\], 9, halt, \[0, 1, 0, 1\], 1, \[0, "#"\])
- run(\[1, 0, 1, 1, 1, 1\], 9, add, \[1, 0, 1\], 1, \[0, 0, "#"\])
- run(\[1, 1, 1, 1, 1, 1\], 9, add, \[1, 1, 1\], 1, \[0, 0, "#"\])
- run(\[1, 0, 1, 1, 1, 1\], 10, add, \[0, 1\], 1, \[0, 0, 0, "#"\])
- run(\[1, 1, 1, 1, 1, 1\], 10, add, \[1, 1\], 1, \[0, 0, 0, "#"\])
- run(\[1, 0, 1, 1, 1, 1\], 11, add, \[1\], 0, \[0, 0, 0, 0, "#"\])
- run(\[1, 1, 1, 1, 1, 1\], 11, add, \[1\], 1, \[0, 0, 0, 0, "#"\])
- run(\[1, 0, 1, 1, 1, 1\], 12, halt, \[1\], 1, \[0, 0, 0, 0, "#"\])
- run(\[1, 1, 1, 1, 1, 1\], 12, add, "\[\]", 1, \[0, 0, 0, 0, 0, "#"\])
- run(\[1, 1, 1, 1, 1, 1\], 13, add, "\[\]", "#", \[0, 0, 0, 0, 0, 0, "#"\])
- run(\[1, 1, 1, 1, 1, 1\], 14, halt, "\[\]", 1, \[0, 0, 0, 0, 0, 0, "#"\])

### question 2(?B2, ?C2)

- question 2("\[\]", 2)
- question 2(\[1, 0, 1, 0, 0, 1\], 9)
- question 2(\[1, 0, 1, 1, 1, 1\], 12)
- question 2(\[1, 1, 1, 1, 1, 1\], 14)

### moves(?D2, ?E2)

- moves("\[\]", 2)
- moves(\[1, 0, 1, 0, 0, 1\], 9)
- moves(\[1, 0, 1, 1, 1, 1\], 12)
- moves(\[1, 1, 1, 1, 1, 1\], 14)

### check 1 holds(?F2, ?G2)

- check 1 holds("\[\]", \[1, "#"\])
- check 1 holds(\[1, 0, 1, 0, 0, 1\], \[1, 0, 1, 0, 1, 0, "#"\])
- check 1 holds(\[1, 0, 1, 1, 1, 1\], \[1, 1, 0, 0, 0, 0, "#"\])
- check 1 holds(\[1, 1, 1, 1, 1, 1\], \[1, 0, 0, 0, 0, 0, 0, "#"\])

### md:length(\[1, "#"\], ?H2)

- md:length(\[1, "#"\], 2)

### md:list(\[1, "#"\])

Yes.

### md:length("\[\]", ?I2)

- md:length("\[\]", 0)

### md:list("\[\]")

Yes.

### md:length(\[1, 0, 1, 0, 1, 0, "#"\], ?H2)

- md:length(\[1, 0, 1, 0, 1, 0, "#"\], 7)

### md:list(\[1, 0, 1, 0, 1, 0, "#"\])

Yes.

### md:length(\[1, 0, 1, 0, 0, 1\], ?I2)

- md:length(\[1, 0, 1, 0, 0, 1\], 6)

### md:list(\[1, 0, 1, 0, 0, 1\])

Yes.

### md:length(\[1, 1, 0, 0, 0, 0, "#"\], ?H2)

- md:length(\[1, 1, 0, 0, 0, 0, "#"\], 7)

### md:list(\[1, 1, 0, 0, 0, 0, "#"\])

Yes.

### md:length(\[1, 0, 1, 1, 1, 1\], ?I2)

- md:length(\[1, 0, 1, 1, 1, 1\], 6)

### md:list(\[1, 0, 1, 1, 1, 1\])

Yes.

### md:length(\[1, 0, 0, 0, 0, 0, 0, "#"\], ?H2)

- md:length(\[1, 0, 0, 0, 0, 0, 0, "#"\], 8)

### md:list(\[1, 0, 0, 0, 0, 0, 0, "#"\])

Yes.

### md:length(\[1, 1, 1, 1, 1, 1\], ?I2)

- md:length(\[1, 1, 1, 1, 1, 1\], 6)

### md:list(\[1, 1, 1, 1, 1, 1\])

Yes.

### check 1 fails(?J2, ?K2)

No answers.

### check 1 holds("\[\]", \[1, "#"\])

Yes.

### check 1 holds(\[1, 0, 1, 0, 0, 1\], \[1, 0, 1, 0, 1, 0, "#"\])

Yes.

### check 1 holds(\[1, 0, 1, 1, 1, 1\], \[1, 1, 0, 0, 0, 0, "#"\])

Yes.

### check 1 holds(\[1, 1, 1, 1, 1, 1\], \[1, 0, 0, 0, 0, 0, 0, "#"\])

Yes.

### check 2 holds(?L2, ?M2, ?N2, ?O2, ?P2, ?Q2, ?R2, ?S2, ?T2, ?U2, ?V2, ?W2)

- check 2 holds(1, 0, 1, 0, 0, 1, 1, 0, 1, 0, 1, 0)
- check 2 holds(1, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0)

### result(\[?X2, ?Y2, ?Z2, ?A3, ?B3, ?C3\], \[?D3, ?E3, ?F3, ?G3, ?H3, ?I3, "#"\])

- result(\[1, 0, 1, 0, 0, 1\], \[1, 0, 1, 0, 1, 0, "#"\])
- result(\[1, 0, 1, 1, 1, 1\], \[1, 1, 0, 0, 0, 0, "#"\])

### check 2 fails(?J3, ?K3, ?L3, ?M3, ?N3, ?O3, ?P3, ?Q3, ?R3, ?S3, ?T3, ?U3)

No answers.

### check 2 holds(1, 0, 1, 0, 0, 1, 1, 0, 1, 0, 1, 0)

Yes.

### check 2 holds(1, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0)

Yes.

### result(\[1, 0, 1, 0, 0, 1\], \[1, 0, 1, 0, 1, 0, "#"\])

Yes.

### result(\[1, 0, 1, 1, 1, 1\], \[1, 1, 0, 0, 0, 0, "#"\])

Yes.

### result(\[1, 1, 1, 1, 1, 1\], \[1, 0, 0, 0, 0, 0, 0, "#"\])

Yes.

### result("\[\]", \[1, "#"\])

Yes.

### moves("\[\]", 2)

Yes.
