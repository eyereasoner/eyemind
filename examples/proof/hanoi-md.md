# Proof in Logic Markdown

## Answers

### solution(?moves)

- solution(\[\[left, right\], \[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\])

### number(?number)

- number(7)

## Check results

### moves(?n, ?from, ?to, ?spare, ?moves)

- [x] moves(1, left, center, right, \[\[left, center\]\])
- [x] moves(1, left, right, center, \[\[left, right\]\])
- [x] moves(1, center, left, right, \[\[center, left\]\])
- [x] moves(1, center, right, left, \[\[center, right\]\])
- [x] moves(1, right, left, center, \[\[right, left\]\])
- [x] moves(1, right, center, left, \[\[right, center\]\])
- [x] moves(2, left, right, center, \[\[left, center\], \[left, right\], \[center, right\]\])
- [x] moves(2, left, center, right, \[\[left, right\], \[left, center\], \[right, center\]\])
- [x] moves(2, center, right, left, \[\[center, left\], \[center, right\], \[left, right\]\])
- [x] moves(2, center, left, right, \[\[center, right\], \[center, left\], \[right, left\]\])
- [x] moves(2, right, center, left, \[\[right, left\], \[right, center\], \[left, center\]\])
- [x] moves(2, right, left, center, \[\[right, center\], \[right, left\], \[center, left\]\])
- [x] moves(3, left, center, right, \[\[left, center\], \[left, right\], \[center, right\], \[left, center\], \[right, left\], \[right, center\], \[left, center\]\])
- [x] moves(3, left, right, center, \[\[left, right\], \[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\])
- [x] moves(3, center, left, right, \[\[center, left\], \[center, right\], \[left, right\], \[center, left\], \[right, center\], \[right, left\], \[center, left\]\])
- [x] moves(3, center, right, left, \[\[center, right\], \[center, left\], \[right, left\], \[center, right\], \[left, center\], \[left, right\], \[center, right\]\])
- [x] moves(3, right, left, center, \[\[right, left\], \[right, center\], \[left, center\], \[right, left\], \[center, right\], \[center, left\], \[right, left\]\])
- [x] moves(3, right, center, left, \[\[right, center\], \[right, left\], \[center, left\], \[right, center\], \[left, right\], \[left, center\], \[right, center\]\])

### solution(?moves)

- [x] solution(\[\[left, right\], \[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\])

## Steps

### question 1(\[\[left, right\], \[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\])

Clause 10, line 57:

?moves = \[\[left, right\], \[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\]

- solution(\[\[left, right\], \[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\])

### solution(\[\[left, right\], \[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\])

Clause 8, line 45:

?all = 3, ?moves = \[\[left, right\], \[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\]

- disks(3)
- moves(3, left, right, center, \[\[left, right\], \[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\])

### moves(3, left, right, center, \[\[left, right\], \[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\])

Clause 7, line 37:

?n = 2, ?from = left, ?spare = center, ?to = right, ?first = \[\[left, right\], \[left, center\], \[right, center\]\], ?last = \[\[center, left\], \[center, right\], \[left, right\]\], ?all = 3, ?more = 3, `Joined0` = \[\[left, right\], \[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\]

- moves(2, left, center, right, \[\[left, right\], \[left, center\], \[right, center\]\])
- moves(2, center, right, left, \[\[center, left\], \[center, right\], \[left, right\]\])
- disks(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?all must be a number or a date
- 3 \<= 3
- \[\[left, right\], \[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\] = (...\[\[left, right\], \[left, center\], \[right, center\]\], \[left, right\], ...\[\[center, left\], \[center, right\], \[left, right\]\])

### moves(2, left, center, right, \[\[left, right\], \[left, center\], \[right, center\]\])

Clause 7, line 37:

?n = 1, ?from = left, ?spare = right, ?to = center, ?first = \[\[left, right\]\], ?last = \[\[right, center\]\], ?all = 3, ?more = 2, `Joined0` = \[\[left, right\], \[left, center\], \[right, center\]\]

- moves(1, left, right, center, \[\[left, right\]\])
- moves(1, right, center, left, \[\[right, center\]\])
- disks(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?all must be a number or a date
- 2 \<= 3
- \[\[left, right\], \[left, center\], \[right, center\]\] = (...\[\[left, right\]\], \[left, center\], ...\[\[right, center\]\])

### moves(1, left, right, center, \[\[left, right\]\])

Clause 6, line 31:

?from = left, ?to = right, ?spare = center

- pegs(left, right, center)

### pegs(left, right, center)

Clause 5, line 20:

?from = left, ?to = right, ?spare = center

- peg(left)
- peg(right)
- peg(center)
- left \!= right
- left \!= center
- right \!= center

### moves(1, right, center, left, \[\[right, center\]\])

Clause 6, line 31:

?from = right, ?to = center, ?spare = left

- pegs(right, center, left)

### pegs(right, center, left)

Clause 5, line 20:

?from = right, ?to = center, ?spare = left

- peg(right)
- peg(center)
- peg(left)
- right \!= center
- right \!= left
- center \!= left

### moves(2, center, right, left, \[\[center, left\], \[center, right\], \[left, right\]\])

Clause 7, line 37:

?n = 1, ?from = center, ?spare = left, ?to = right, ?first = \[\[center, left\]\], ?last = \[\[left, right\]\], ?all = 3, ?more = 2, `Joined0` = \[\[center, left\], \[center, right\], \[left, right\]\]

- moves(1, center, left, right, \[\[center, left\]\])
- moves(1, left, right, center, \[\[left, right\]\])
- disks(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?all must be a number or a date
- 2 \<= 3
- \[\[center, left\], \[center, right\], \[left, right\]\] = (...\[\[center, left\]\], \[center, right\], ...\[\[left, right\]\])

### moves(1, center, left, right, \[\[center, left\]\])

Clause 6, line 31:

?from = center, ?to = left, ?spare = right

- pegs(center, left, right)

### pegs(center, left, right)

Clause 5, line 20:

?from = center, ?to = left, ?spare = right

- peg(center)
- peg(left)
- peg(right)
- center \!= left
- center \!= right
- left \!= right

### moves(1, left, center, right, \[\[left, center\]\])

Clause 6, line 31:

?from = left, ?to = center, ?spare = right

- pegs(left, center, right)

### pegs(left, center, right)

Clause 5, line 20:

?from = left, ?to = center, ?spare = right

- peg(left)
- peg(center)
- peg(right)
- left \!= center
- left \!= right
- center \!= right

### moves(1, center, right, left, \[\[center, right\]\])

Clause 6, line 31:

?from = center, ?to = right, ?spare = left

- pegs(center, right, left)

### pegs(center, right, left)

Clause 5, line 20:

?from = center, ?to = right, ?spare = left

- peg(center)
- peg(right)
- peg(left)
- center \!= right
- center \!= left
- right \!= left

### moves(1, right, left, center, \[\[right, left\]\])

Clause 6, line 31:

?from = right, ?to = left, ?spare = center

- pegs(right, left, center)

### pegs(right, left, center)

Clause 5, line 20:

?from = right, ?to = left, ?spare = center

- peg(right)
- peg(left)
- peg(center)
- right \!= left
- right \!= center
- left \!= center

### moves(2, left, right, center, \[\[left, center\], \[left, right\], \[center, right\]\])

Clause 7, line 37:

?n = 1, ?from = left, ?spare = center, ?to = right, ?first = \[\[left, center\]\], ?last = \[\[center, right\]\], ?all = 3, ?more = 2, `Joined0` = \[\[left, center\], \[left, right\], \[center, right\]\]

- moves(1, left, center, right, \[\[left, center\]\])
- moves(1, center, right, left, \[\[center, right\]\])
- disks(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?all must be a number or a date
- 2 \<= 3
- \[\[left, center\], \[left, right\], \[center, right\]\] = (...\[\[left, center\]\], \[left, right\], ...\[\[center, right\]\])

### moves(2, center, left, right, \[\[center, right\], \[center, left\], \[right, left\]\])

Clause 7, line 37:

?n = 1, ?from = center, ?spare = right, ?to = left, ?first = \[\[center, right\]\], ?last = \[\[right, left\]\], ?all = 3, ?more = 2, `Joined0` = \[\[center, right\], \[center, left\], \[right, left\]\]

- moves(1, center, right, left, \[\[center, right\]\])
- moves(1, right, left, center, \[\[right, left\]\])
- disks(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?all must be a number or a date
- 2 \<= 3
- \[\[center, right\], \[center, left\], \[right, left\]\] = (...\[\[center, right\]\], \[center, left\], ...\[\[right, left\]\])

### moves(2, right, center, left, \[\[right, left\], \[right, center\], \[left, center\]\])

Clause 7, line 37:

?n = 1, ?from = right, ?spare = left, ?to = center, ?first = \[\[right, left\]\], ?last = \[\[left, center\]\], ?all = 3, ?more = 2, `Joined0` = \[\[right, left\], \[right, center\], \[left, center\]\]

- moves(1, right, left, center, \[\[right, left\]\])
- moves(1, left, center, right, \[\[left, center\]\])
- disks(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?all must be a number or a date
- 2 \<= 3
- \[\[right, left\], \[right, center\], \[left, center\]\] = (...\[\[right, left\]\], \[right, center\], ...\[\[left, center\]\])

### moves(2, right, left, center, \[\[right, center\], \[right, left\], \[center, left\]\])

Clause 7, line 37:

?n = 1, ?from = right, ?spare = center, ?to = left, ?first = \[\[right, center\]\], ?last = \[\[center, left\]\], ?all = 3, ?more = 2, `Joined0` = \[\[right, center\], \[right, left\], \[center, left\]\]

- moves(1, right, center, left, \[\[right, center\]\])
- moves(1, center, left, right, \[\[center, left\]\])
- disks(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?all must be a number or a date
- 2 \<= 3
- \[\[right, center\], \[right, left\], \[center, left\]\] = (...\[\[right, center\]\], \[right, left\], ...\[\[center, left\]\])

### moves(3, left, center, right, \[\[left, center\], \[left, right\], \[center, right\], \[left, center\], \[right, left\], \[right, center\], \[left, center\]\])

Clause 7, line 37:

?n = 2, ?from = left, ?spare = right, ?to = center, ?first = \[\[left, center\], \[left, right\], \[center, right\]\], ?last = \[\[right, left\], \[right, center\], \[left, center\]\], ?all = 3, ?more = 3, `Joined0` = \[\[left, center\], \[left, right\], \[center, right\], \[left, center\], \[right, left\], \[right, center\], \[left, center\]\]

- moves(2, left, right, center, \[\[left, center\], \[left, right\], \[center, right\]\])
- moves(2, right, center, left, \[\[right, left\], \[right, center\], \[left, center\]\])
- disks(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?all must be a number or a date
- 3 \<= 3
- \[\[left, center\], \[left, right\], \[center, right\], \[left, center\], \[right, left\], \[right, center\], \[left, center\]\] = (...\[\[left, center\], \[left, right\], \[center, right\]\], \[left, center\], ...\[\[right, left\], \[right, center\], \[left, center\]\])

### moves(3, center, left, right, \[\[center, left\], \[center, right\], \[left, right\], \[center, left\], \[right, center\], \[right, left\], \[center, left\]\])

Clause 7, line 37:

?n = 2, ?from = center, ?spare = right, ?to = left, ?first = \[\[center, left\], \[center, right\], \[left, right\]\], ?last = \[\[right, center\], \[right, left\], \[center, left\]\], ?all = 3, ?more = 3, `Joined0` = \[\[center, left\], \[center, right\], \[left, right\], \[center, left\], \[right, center\], \[right, left\], \[center, left\]\]

- moves(2, center, right, left, \[\[center, left\], \[center, right\], \[left, right\]\])
- moves(2, right, left, center, \[\[right, center\], \[right, left\], \[center, left\]\])
- disks(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?all must be a number or a date
- 3 \<= 3
- \[\[center, left\], \[center, right\], \[left, right\], \[center, left\], \[right, center\], \[right, left\], \[center, left\]\] = (...\[\[center, left\], \[center, right\], \[left, right\]\], \[center, left\], ...\[\[right, center\], \[right, left\], \[center, left\]\])

### moves(3, center, right, left, \[\[center, right\], \[center, left\], \[right, left\], \[center, right\], \[left, center\], \[left, right\], \[center, right\]\])

Clause 7, line 37:

?n = 2, ?from = center, ?spare = left, ?to = right, ?first = \[\[center, right\], \[center, left\], \[right, left\]\], ?last = \[\[left, center\], \[left, right\], \[center, right\]\], ?all = 3, ?more = 3, `Joined0` = \[\[center, right\], \[center, left\], \[right, left\], \[center, right\], \[left, center\], \[left, right\], \[center, right\]\]

- moves(2, center, left, right, \[\[center, right\], \[center, left\], \[right, left\]\])
- moves(2, left, right, center, \[\[left, center\], \[left, right\], \[center, right\]\])
- disks(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?all must be a number or a date
- 3 \<= 3
- \[\[center, right\], \[center, left\], \[right, left\], \[center, right\], \[left, center\], \[left, right\], \[center, right\]\] = (...\[\[center, right\], \[center, left\], \[right, left\]\], \[center, right\], ...\[\[left, center\], \[left, right\], \[center, right\]\])

### moves(3, right, left, center, \[\[right, left\], \[right, center\], \[left, center\], \[right, left\], \[center, right\], \[center, left\], \[right, left\]\])

Clause 7, line 37:

?n = 2, ?from = right, ?spare = center, ?to = left, ?first = \[\[right, left\], \[right, center\], \[left, center\]\], ?last = \[\[center, right\], \[center, left\], \[right, left\]\], ?all = 3, ?more = 3, `Joined0` = \[\[right, left\], \[right, center\], \[left, center\], \[right, left\], \[center, right\], \[center, left\], \[right, left\]\]

- moves(2, right, center, left, \[\[right, left\], \[right, center\], \[left, center\]\])
- moves(2, center, left, right, \[\[center, right\], \[center, left\], \[right, left\]\])
- disks(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?all must be a number or a date
- 3 \<= 3
- \[\[right, left\], \[right, center\], \[left, center\], \[right, left\], \[center, right\], \[center, left\], \[right, left\]\] = (...\[\[right, left\], \[right, center\], \[left, center\]\], \[right, left\], ...\[\[center, right\], \[center, left\], \[right, left\]\])

### moves(3, right, center, left, \[\[right, center\], \[right, left\], \[center, left\], \[right, center\], \[left, right\], \[left, center\], \[right, center\]\])

Clause 7, line 37:

?n = 2, ?from = right, ?spare = left, ?to = center, ?first = \[\[right, center\], \[right, left\], \[center, left\]\], ?last = \[\[left, right\], \[left, center\], \[right, center\]\], ?all = 3, ?more = 3, `Joined0` = \[\[right, center\], \[right, left\], \[center, left\], \[right, center\], \[left, right\], \[left, center\], \[right, center\]\]

- moves(2, right, left, center, \[\[right, center\], \[right, left\], \[center, left\]\])
- moves(2, left, center, right, \[\[left, right\], \[left, center\], \[right, center\]\])
- disks(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?all must be a number or a date
- 3 \<= 3
- \[\[right, center\], \[right, left\], \[center, left\], \[right, center\], \[left, right\], \[left, center\], \[right, center\]\] = (...\[\[right, center\], \[right, left\], \[center, left\]\], \[right, center\], ...\[\[left, right\], \[left, center\], \[right, center\]\])

### question 2(7)

Clause 12, line 58:

?number = 7

- number(7)

### number(7)

Clause 9, line 50:

?moves = \[\[left, right\], \[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\], ?number = 7

- solution(\[\[left, right\], \[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\])
- 7 = length(\[\[left, right\], \[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\])

### check 1 holds(1, left, center, right, \[\[left, center\]\])

Clause 14, line 64:

?n = 1, ?from = left, ?to = center, ?spare = right, ?moves = \[\[left, center\]\], `Length0` = 1

- moves(1, left, center, right, \[\[left, center\]\])
- pegs(left, center, right)
- 1 = length(\[\[left, center\]\])
- ?n must be a number
- 1 = 2 ^ 1 - 1

### check 1 holds(1, left, right, center, \[\[left, right\]\])

Clause 14, line 64:

?n = 1, ?from = left, ?to = right, ?spare = center, ?moves = \[\[left, right\]\], `Length0` = 1

- moves(1, left, right, center, \[\[left, right\]\])
- pegs(left, right, center)
- 1 = length(\[\[left, right\]\])
- ?n must be a number
- 1 = 2 ^ 1 - 1

### check 1 holds(1, center, left, right, \[\[center, left\]\])

Clause 14, line 64:

?n = 1, ?from = center, ?to = left, ?spare = right, ?moves = \[\[center, left\]\], `Length0` = 1

- moves(1, center, left, right, \[\[center, left\]\])
- pegs(center, left, right)
- 1 = length(\[\[center, left\]\])
- ?n must be a number
- 1 = 2 ^ 1 - 1

### check 1 holds(1, center, right, left, \[\[center, right\]\])

Clause 14, line 64:

?n = 1, ?from = center, ?to = right, ?spare = left, ?moves = \[\[center, right\]\], `Length0` = 1

- moves(1, center, right, left, \[\[center, right\]\])
- pegs(center, right, left)
- 1 = length(\[\[center, right\]\])
- ?n must be a number
- 1 = 2 ^ 1 - 1

### check 1 holds(1, right, left, center, \[\[right, left\]\])

Clause 14, line 64:

?n = 1, ?from = right, ?to = left, ?spare = center, ?moves = \[\[right, left\]\], `Length0` = 1

- moves(1, right, left, center, \[\[right, left\]\])
- pegs(right, left, center)
- 1 = length(\[\[right, left\]\])
- ?n must be a number
- 1 = 2 ^ 1 - 1

### check 1 holds(1, right, center, left, \[\[right, center\]\])

Clause 14, line 64:

?n = 1, ?from = right, ?to = center, ?spare = left, ?moves = \[\[right, center\]\], `Length0` = 1

- moves(1, right, center, left, \[\[right, center\]\])
- pegs(right, center, left)
- 1 = length(\[\[right, center\]\])
- ?n must be a number
- 1 = 2 ^ 1 - 1

### check 1 holds(2, left, right, center, \[\[left, center\], \[left, right\], \[center, right\]\])

Clause 14, line 64:

?n = 2, ?from = left, ?to = right, ?spare = center, ?moves = \[\[left, center\], \[left, right\], \[center, right\]\], `Length0` = 3

- moves(2, left, right, center, \[\[left, center\], \[left, right\], \[center, right\]\])
- pegs(left, right, center)
- 3 = length(\[\[left, center\], \[left, right\], \[center, right\]\])
- ?n must be a number
- 3 = 2 ^ 2 - 1

### check 1 holds(2, left, center, right, \[\[left, right\], \[left, center\], \[right, center\]\])

Clause 14, line 64:

?n = 2, ?from = left, ?to = center, ?spare = right, ?moves = \[\[left, right\], \[left, center\], \[right, center\]\], `Length0` = 3

- moves(2, left, center, right, \[\[left, right\], \[left, center\], \[right, center\]\])
- pegs(left, center, right)
- 3 = length(\[\[left, right\], \[left, center\], \[right, center\]\])
- ?n must be a number
- 3 = 2 ^ 2 - 1

### check 1 holds(2, center, right, left, \[\[center, left\], \[center, right\], \[left, right\]\])

Clause 14, line 64:

?n = 2, ?from = center, ?to = right, ?spare = left, ?moves = \[\[center, left\], \[center, right\], \[left, right\]\], `Length0` = 3

- moves(2, center, right, left, \[\[center, left\], \[center, right\], \[left, right\]\])
- pegs(center, right, left)
- 3 = length(\[\[center, left\], \[center, right\], \[left, right\]\])
- ?n must be a number
- 3 = 2 ^ 2 - 1

### check 1 holds(2, center, left, right, \[\[center, right\], \[center, left\], \[right, left\]\])

Clause 14, line 64:

?n = 2, ?from = center, ?to = left, ?spare = right, ?moves = \[\[center, right\], \[center, left\], \[right, left\]\], `Length0` = 3

- moves(2, center, left, right, \[\[center, right\], \[center, left\], \[right, left\]\])
- pegs(center, left, right)
- 3 = length(\[\[center, right\], \[center, left\], \[right, left\]\])
- ?n must be a number
- 3 = 2 ^ 2 - 1

### check 1 holds(2, right, center, left, \[\[right, left\], \[right, center\], \[left, center\]\])

Clause 14, line 64:

?n = 2, ?from = right, ?to = center, ?spare = left, ?moves = \[\[right, left\], \[right, center\], \[left, center\]\], `Length0` = 3

- moves(2, right, center, left, \[\[right, left\], \[right, center\], \[left, center\]\])
- pegs(right, center, left)
- 3 = length(\[\[right, left\], \[right, center\], \[left, center\]\])
- ?n must be a number
- 3 = 2 ^ 2 - 1

### check 1 holds(2, right, left, center, \[\[right, center\], \[right, left\], \[center, left\]\])

Clause 14, line 64:

?n = 2, ?from = right, ?to = left, ?spare = center, ?moves = \[\[right, center\], \[right, left\], \[center, left\]\], `Length0` = 3

- moves(2, right, left, center, \[\[right, center\], \[right, left\], \[center, left\]\])
- pegs(right, left, center)
- 3 = length(\[\[right, center\], \[right, left\], \[center, left\]\])
- ?n must be a number
- 3 = 2 ^ 2 - 1

### check 1 holds(3, left, center, right, \[\[left, center\], \[left, right\], \[center, right\], \[left, center\], \[right, left\], \[right, center\], \[left, center\]\])

Clause 14, line 64:

?n = 3, ?from = left, ?to = center, ?spare = right, ?moves = \[\[left, center\], \[left, right\], \[center, right\], \[left, center\], \[right, left\], \[right, center\], \[left, center\]\], `Length0` = 7

- moves(3, left, center, right, \[\[left, center\], \[left, right\], \[center, right\], \[left, center\], \[right, left\], \[right, center\], \[left, center\]\])
- pegs(left, center, right)
- 7 = length(\[\[left, center\], \[left, right\], \[center, right\], \[left, center\], \[right, left\], \[right, center\], \[left, center\]\])
- ?n must be a number
- 7 = 2 ^ 3 - 1

### check 1 holds(3, left, right, center, \[\[left, right\], \[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\])

Clause 14, line 64:

?n = 3, ?from = left, ?to = right, ?spare = center, ?moves = \[\[left, right\], \[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\], `Length0` = 7

- moves(3, left, right, center, \[\[left, right\], \[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\])
- pegs(left, right, center)
- 7 = length(\[\[left, right\], \[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\])
- ?n must be a number
- 7 = 2 ^ 3 - 1

### check 1 holds(3, center, left, right, \[\[center, left\], \[center, right\], \[left, right\], \[center, left\], \[right, center\], \[right, left\], \[center, left\]\])

Clause 14, line 64:

?n = 3, ?from = center, ?to = left, ?spare = right, ?moves = \[\[center, left\], \[center, right\], \[left, right\], \[center, left\], \[right, center\], \[right, left\], \[center, left\]\], `Length0` = 7

- moves(3, center, left, right, \[\[center, left\], \[center, right\], \[left, right\], \[center, left\], \[right, center\], \[right, left\], \[center, left\]\])
- pegs(center, left, right)
- 7 = length(\[\[center, left\], \[center, right\], \[left, right\], \[center, left\], \[right, center\], \[right, left\], \[center, left\]\])
- ?n must be a number
- 7 = 2 ^ 3 - 1

### check 1 holds(3, center, right, left, \[\[center, right\], \[center, left\], \[right, left\], \[center, right\], \[left, center\], \[left, right\], \[center, right\]\])

Clause 14, line 64:

?n = 3, ?from = center, ?to = right, ?spare = left, ?moves = \[\[center, right\], \[center, left\], \[right, left\], \[center, right\], \[left, center\], \[left, right\], \[center, right\]\], `Length0` = 7

- moves(3, center, right, left, \[\[center, right\], \[center, left\], \[right, left\], \[center, right\], \[left, center\], \[left, right\], \[center, right\]\])
- pegs(center, right, left)
- 7 = length(\[\[center, right\], \[center, left\], \[right, left\], \[center, right\], \[left, center\], \[left, right\], \[center, right\]\])
- ?n must be a number
- 7 = 2 ^ 3 - 1

### check 1 holds(3, right, left, center, \[\[right, left\], \[right, center\], \[left, center\], \[right, left\], \[center, right\], \[center, left\], \[right, left\]\])

Clause 14, line 64:

?n = 3, ?from = right, ?to = left, ?spare = center, ?moves = \[\[right, left\], \[right, center\], \[left, center\], \[right, left\], \[center, right\], \[center, left\], \[right, left\]\], `Length0` = 7

- moves(3, right, left, center, \[\[right, left\], \[right, center\], \[left, center\], \[right, left\], \[center, right\], \[center, left\], \[right, left\]\])
- pegs(right, left, center)
- 7 = length(\[\[right, left\], \[right, center\], \[left, center\], \[right, left\], \[center, right\], \[center, left\], \[right, left\]\])
- ?n must be a number
- 7 = 2 ^ 3 - 1

### check 1 holds(3, right, center, left, \[\[right, center\], \[right, left\], \[center, left\], \[right, center\], \[left, right\], \[left, center\], \[right, center\]\])

Clause 14, line 64:

?n = 3, ?from = right, ?to = center, ?spare = left, ?moves = \[\[right, center\], \[right, left\], \[center, left\], \[right, center\], \[left, right\], \[left, center\], \[right, center\]\], `Length0` = 7

- moves(3, right, center, left, \[\[right, center\], \[right, left\], \[center, left\], \[right, center\], \[left, right\], \[left, center\], \[right, center\]\])
- pegs(right, center, left)
- 7 = length(\[\[right, center\], \[right, left\], \[center, left\], \[right, center\], \[left, right\], \[left, center\], \[right, center\]\])
- ?n must be a number
- 7 = 2 ^ 3 - 1

### check 2 holds(\[\[left, right\], \[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\])

Clause 18, line 71:

?moves = \[\[left, right\], \[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\], ?all = 3, `Length0` = 7

- solution(\[\[left, right\], \[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\])
- disks(3)
- 7 = length(\[\[left, right\], \[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\])
- ?all must be a number
- 7 = 2 ^ 3 - 1
- \[left, left\] not in \[\[left, right\], \[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\]
- \[left, right\] in \[\[left, right\], \[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\]

## Derived facts

### question 1(?A)

- question 1(\[\[left, right\], \[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\])

### solution(?A)

- solution(\[\[left, right\], \[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\])

### moves(?A, ?B, ?C, ?D, ?E)

- moves(1, left, center, right, \[\[left, center\]\])
- moves(1, left, right, center, \[\[left, right\]\])
- moves(1, center, left, right, \[\[center, left\]\])
- moves(1, center, right, left, \[\[center, right\]\])
- moves(1, right, left, center, \[\[right, left\]\])
- moves(1, right, center, left, \[\[right, center\]\])
- moves(2, left, right, center, \[\[left, center\], \[left, right\], \[center, right\]\])
- moves(2, left, center, right, \[\[left, right\], \[left, center\], \[right, center\]\])
- moves(2, center, right, left, \[\[center, left\], \[center, right\], \[left, right\]\])
- moves(2, center, left, right, \[\[center, right\], \[center, left\], \[right, left\]\])
- moves(2, right, center, left, \[\[right, left\], \[right, center\], \[left, center\]\])
- moves(2, right, left, center, \[\[right, center\], \[right, left\], \[center, left\]\])
- moves(3, left, center, right, \[\[left, center\], \[left, right\], \[center, right\], \[left, center\], \[right, left\], \[right, center\], \[left, center\]\])
- moves(3, left, right, center, \[\[left, right\], \[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\])
- moves(3, center, left, right, \[\[center, left\], \[center, right\], \[left, right\], \[center, left\], \[right, center\], \[right, left\], \[center, left\]\])
- moves(3, center, right, left, \[\[center, right\], \[center, left\], \[right, left\], \[center, right\], \[left, center\], \[left, right\], \[center, right\]\])
- moves(3, right, left, center, \[\[right, left\], \[right, center\], \[left, center\], \[right, left\], \[center, right\], \[center, left\], \[right, left\]\])
- moves(3, right, center, left, \[\[right, center\], \[right, left\], \[center, left\], \[right, center\], \[left, right\], \[left, center\], \[right, center\]\])

### pegs(?A, ?B, ?C)

- pegs(left, center, right)
- pegs(left, right, center)
- pegs(center, left, right)
- pegs(center, right, left)
- pegs(right, left, center)
- pegs(right, center, left)

### question 2(?A)

- question 2(7)

### number(?A)

- number(7)

### check 1 holds(?A, ?B, ?C, ?D, ?E)

- check 1 holds(1, left, center, right, \[\[left, center\]\])
- check 1 holds(1, left, right, center, \[\[left, right\]\])
- check 1 holds(1, center, left, right, \[\[center, left\]\])
- check 1 holds(1, center, right, left, \[\[center, right\]\])
- check 1 holds(1, right, left, center, \[\[right, left\]\])
- check 1 holds(1, right, center, left, \[\[right, center\]\])
- check 1 holds(2, left, right, center, \[\[left, center\], \[left, right\], \[center, right\]\])
- check 1 holds(2, left, center, right, \[\[left, right\], \[left, center\], \[right, center\]\])
- check 1 holds(2, center, right, left, \[\[center, left\], \[center, right\], \[left, right\]\])
- check 1 holds(2, center, left, right, \[\[center, right\], \[center, left\], \[right, left\]\])
- check 1 holds(2, right, center, left, \[\[right, left\], \[right, center\], \[left, center\]\])
- check 1 holds(2, right, left, center, \[\[right, center\], \[right, left\], \[center, left\]\])
- check 1 holds(3, left, center, right, \[\[left, center\], \[left, right\], \[center, right\], \[left, center\], \[right, left\], \[right, center\], \[left, center\]\])
- check 1 holds(3, left, right, center, \[\[left, right\], \[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\])
- check 1 holds(3, center, left, right, \[\[center, left\], \[center, right\], \[left, right\], \[center, left\], \[right, center\], \[right, left\], \[center, left\]\])
- check 1 holds(3, center, right, left, \[\[center, right\], \[center, left\], \[right, left\], \[center, right\], \[left, center\], \[left, right\], \[center, right\]\])
- check 1 holds(3, right, left, center, \[\[right, left\], \[right, center\], \[left, center\], \[right, left\], \[center, right\], \[center, left\], \[right, left\]\])
- check 1 holds(3, right, center, left, \[\[right, center\], \[right, left\], \[center, left\], \[right, center\], \[left, right\], \[left, center\], \[right, center\]\])

### check 1 fails(?A, ?B, ?C, ?D, ?E)

No answers.

### check 2 holds(?A)

- check 2 holds(\[\[left, right\], \[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\])

### check 2 fails(?A)

No answers.

## Calls

### question 1(?A)

- question 1(\[\[left, right\], \[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\])

### solution(?B)

- solution(\[\[left, right\], \[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\])

### moves(3, left, right, center, ?C)

- moves(3, left, right, center, \[\[left, right\], \[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\])

### pegs(?D, ?E, ?F)

- pegs(left, center, right)
- pegs(left, right, center)
- pegs(center, left, right)
- pegs(center, right, left)
- pegs(right, left, center)
- pegs(right, center, left)

### moves(?G, ?H, ?I, ?J, ?K)

- moves(1, left, center, right, \[\[left, center\]\])
- moves(1, left, right, center, \[\[left, right\]\])
- moves(1, center, left, right, \[\[center, left\]\])
- moves(1, center, right, left, \[\[center, right\]\])
- moves(1, right, left, center, \[\[right, left\]\])
- moves(1, right, center, left, \[\[right, center\]\])
- moves(2, left, right, center, \[\[left, center\], \[left, right\], \[center, right\]\])
- moves(2, left, center, right, \[\[left, right\], \[left, center\], \[right, center\]\])
- moves(2, center, right, left, \[\[center, left\], \[center, right\], \[left, right\]\])
- moves(2, center, left, right, \[\[center, right\], \[center, left\], \[right, left\]\])
- moves(2, right, center, left, \[\[right, left\], \[right, center\], \[left, center\]\])
- moves(2, right, left, center, \[\[right, center\], \[right, left\], \[center, left\]\])
- moves(3, left, center, right, \[\[left, center\], \[left, right\], \[center, right\], \[left, center\], \[right, left\], \[right, center\], \[left, center\]\])
- moves(3, left, right, center, \[\[left, right\], \[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\])
- moves(3, center, left, right, \[\[center, left\], \[center, right\], \[left, right\], \[center, left\], \[right, center\], \[right, left\], \[center, left\]\])
- moves(3, center, right, left, \[\[center, right\], \[center, left\], \[right, left\], \[center, right\], \[left, center\], \[left, right\], \[center, right\]\])
- moves(3, right, left, center, \[\[right, left\], \[right, center\], \[left, center\], \[right, left\], \[center, right\], \[center, left\], \[right, left\]\])
- moves(3, right, center, left, \[\[right, center\], \[right, left\], \[center, left\], \[right, center\], \[left, right\], \[left, center\], \[right, center\]\])

### moves(1, center, right, left, ?L)

- moves(1, center, right, left, \[\[center, right\]\])

### md:number(1)

Yes.

### md:is(?M, md:native(`add(1, 1)`, \[1\]))

- md:is(2, md:native(`add(1, 1)`, \[1\]))

### md:eval(md:native(`add(1, 1)`, \[1\]), ?N)

- md:eval(md:native(`add(1, 1)`, \[1\]), 2)

### md:all\_native(\[1\])

Yes.

### md:ordered(3)

Yes.

### md:number(3)

Yes.

### md:compare(le, 2, 3)

Yes.

### md:order(2, 3, ?O)

- md:order(2, 3, "\<")

### md:srl\_compare(2, 3, ?P)

- md:srl\_compare(2, 3, "\<")

### md:join(\[`all([['left', 'center']])`, `one(['left', 'right'])`, `all([['center', 'right']])`\], ?Q)

- md:join(\[`all([['left', 'center']])`, `one(['left', 'right'])`, `all([['center', 'right']])`\], \[\[left, center\], \[left, right\], \[center, right\]\])

### md:list(\[\[left, center\]\])

Yes.

### md:join(\[`one(['left', 'right'])`, `all([['center', 'right']])`\], ?R)

- md:join(\[`one(['left', 'right'])`, `all([['center', 'right']])`\], \[\[left, right\], \[center, right\]\])

### md:join(\[`all([['center', 'right']])`\], ?S)

- md:join(\[`all([['center', 'right']])`\], \[\[center, right\]\])

### md:list(\[\[center, right\]\])

Yes.

### md:join("\[\]", ?T)

- md:join("\[\]", "\[\]")

### md:append(\[\[center, right\]\], "\[\]", ?U)

- md:append(\[\[center, right\]\], "\[\]", \[\[center, right\]\])

### md:append("\[\]", "\[\]", ?V)

- md:append("\[\]", "\[\]", "\[\]")

### md:append(\[\[left, center\]\], \[\[left, right\], \[center, right\]\], ?W)

- md:append(\[\[left, center\]\], \[\[left, right\], \[center, right\]\], \[\[left, center\], \[left, right\], \[center, right\]\])

### md:append("\[\]", \[\[left, right\], \[center, right\]\], ?X)

- md:append("\[\]", \[\[left, right\], \[center, right\]\], \[\[left, right\], \[center, right\]\])

### moves(1, right, center, left, ?L)

- moves(1, right, center, left, \[\[right, center\]\])

### md:join(\[`all([['left', 'right']])`, `one(['left', 'center'])`, `all([['right', 'center']])`\], ?Q)

- md:join(\[`all([['left', 'right']])`, `one(['left', 'center'])`, `all([['right', 'center']])`\], \[\[left, right\], \[left, center\], \[right, center\]\])

### md:list(\[\[left, right\]\])

Yes.

### md:join(\[`one(['left', 'center'])`, `all([['right', 'center']])`\], ?Y)

- md:join(\[`one(['left', 'center'])`, `all([['right', 'center']])`\], \[\[left, center\], \[right, center\]\])

### md:join(\[`all([['right', 'center']])`\], ?Z)

- md:join(\[`all([['right', 'center']])`\], \[\[right, center\]\])

### md:list(\[\[right, center\]\])

Yes.

### md:append(\[\[right, center\]\], "\[\]", ?A1)

- md:append(\[\[right, center\]\], "\[\]", \[\[right, center\]\])

### md:append(\[\[left, right\]\], \[\[left, center\], \[right, center\]\], ?B1)

- md:append(\[\[left, right\]\], \[\[left, center\], \[right, center\]\], \[\[left, right\], \[left, center\], \[right, center\]\])

### md:append("\[\]", \[\[left, center\], \[right, center\]\], ?C1)

- md:append("\[\]", \[\[left, center\], \[right, center\]\], \[\[left, center\], \[right, center\]\])

### moves(1, left, right, center, ?L)

- moves(1, left, right, center, \[\[left, right\]\])

### md:join(\[`all([['center', 'left']])`, `one(['center', 'right'])`, `all([['left', 'right']])`\], ?Q)

- md:join(\[`all([['center', 'left']])`, `one(['center', 'right'])`, `all([['left', 'right']])`\], \[\[center, left\], \[center, right\], \[left, right\]\])

### md:list(\[\[center, left\]\])

Yes.

### md:join(\[`one(['center', 'right'])`, `all([['left', 'right']])`\], ?D1)

- md:join(\[`one(['center', 'right'])`, `all([['left', 'right']])`\], \[\[center, right\], \[left, right\]\])

### md:join(\[`all([['left', 'right']])`\], ?E1)

- md:join(\[`all([['left', 'right']])`\], \[\[left, right\]\])

### md:append(\[\[left, right\]\], "\[\]", ?F1)

- md:append(\[\[left, right\]\], "\[\]", \[\[left, right\]\])

### md:append(\[\[center, left\]\], \[\[center, right\], \[left, right\]\], ?G1)

- md:append(\[\[center, left\]\], \[\[center, right\], \[left, right\]\], \[\[center, left\], \[center, right\], \[left, right\]\])

### md:append("\[\]", \[\[center, right\], \[left, right\]\], ?H1)

- md:append("\[\]", \[\[center, right\], \[left, right\]\], \[\[center, right\], \[left, right\]\])

### moves(1, right, left, center, ?L)

- moves(1, right, left, center, \[\[right, left\]\])

### md:join(\[`all([['center', 'right']])`, `one(['center', 'left'])`, `all([['right', 'left']])`\], ?Q)

- md:join(\[`all([['center', 'right']])`, `one(['center', 'left'])`, `all([['right', 'left']])`\], \[\[center, right\], \[center, left\], \[right, left\]\])

### md:join(\[`one(['center', 'left'])`, `all([['right', 'left']])`\], ?I1)

- md:join(\[`one(['center', 'left'])`, `all([['right', 'left']])`\], \[\[center, left\], \[right, left\]\])

### md:join(\[`all([['right', 'left']])`\], ?J1)

- md:join(\[`all([['right', 'left']])`\], \[\[right, left\]\])

### md:list(\[\[right, left\]\])

Yes.

### md:append(\[\[right, left\]\], "\[\]", ?K1)

- md:append(\[\[right, left\]\], "\[\]", \[\[right, left\]\])

### md:append(\[\[center, right\]\], \[\[center, left\], \[right, left\]\], ?L1)

- md:append(\[\[center, right\]\], \[\[center, left\], \[right, left\]\], \[\[center, right\], \[center, left\], \[right, left\]\])

### md:append("\[\]", \[\[center, left\], \[right, left\]\], ?M1)

- md:append("\[\]", \[\[center, left\], \[right, left\]\], \[\[center, left\], \[right, left\]\])

### moves(1, left, center, right, ?L)

- moves(1, left, center, right, \[\[left, center\]\])

### md:join(\[`all([['right', 'left']])`, `one(['right', 'center'])`, `all([['left', 'center']])`\], ?Q)

- md:join(\[`all([['right', 'left']])`, `one(['right', 'center'])`, `all([['left', 'center']])`\], \[\[right, left\], \[right, center\], \[left, center\]\])

### md:join(\[`one(['right', 'center'])`, `all([['left', 'center']])`\], ?N1)

- md:join(\[`one(['right', 'center'])`, `all([['left', 'center']])`\], \[\[right, center\], \[left, center\]\])

### md:join(\[`all([['left', 'center']])`\], ?O1)

- md:join(\[`all([['left', 'center']])`\], \[\[left, center\]\])

### md:append(\[\[left, center\]\], "\[\]", ?P1)

- md:append(\[\[left, center\]\], "\[\]", \[\[left, center\]\])

### md:append(\[\[right, left\]\], \[\[right, center\], \[left, center\]\], ?Q1)

- md:append(\[\[right, left\]\], \[\[right, center\], \[left, center\]\], \[\[right, left\], \[right, center\], \[left, center\]\])

### md:append("\[\]", \[\[right, center\], \[left, center\]\], ?R1)

- md:append("\[\]", \[\[right, center\], \[left, center\]\], \[\[right, center\], \[left, center\]\])

### moves(1, center, left, right, ?L)

- moves(1, center, left, right, \[\[center, left\]\])

### md:join(\[`all([['right', 'center']])`, `one(['right', 'left'])`, `all([['center', 'left']])`\], ?Q)

- md:join(\[`all([['right', 'center']])`, `one(['right', 'left'])`, `all([['center', 'left']])`\], \[\[right, center\], \[right, left\], \[center, left\]\])

### md:join(\[`one(['right', 'left'])`, `all([['center', 'left']])`\], ?S1)

- md:join(\[`one(['right', 'left'])`, `all([['center', 'left']])`\], \[\[right, left\], \[center, left\]\])

### md:join(\[`all([['center', 'left']])`\], ?T1)

- md:join(\[`all([['center', 'left']])`\], \[\[center, left\]\])

### md:append(\[\[center, left\]\], "\[\]", ?U1)

- md:append(\[\[center, left\]\], "\[\]", \[\[center, left\]\])

### md:append(\[\[right, center\]\], \[\[right, left\], \[center, left\]\], ?V1)

- md:append(\[\[right, center\]\], \[\[right, left\], \[center, left\]\], \[\[right, center\], \[right, left\], \[center, left\]\])

### md:append("\[\]", \[\[right, left\], \[center, left\]\], ?W1)

- md:append("\[\]", \[\[right, left\], \[center, left\]\], \[\[right, left\], \[center, left\]\])

### moves(2, right, center, left, ?L)

- moves(2, right, center, left, \[\[right, left\], \[right, center\], \[left, center\]\])

### md:number(2)

Yes.

### md:is(?M, md:native(`add(2, 1)`, \[2\]))

- md:is(3, md:native(`add(2, 1)`, \[2\]))

### md:eval(md:native(`add(2, 1)`, \[2\]), ?X1)

- md:eval(md:native(`add(2, 1)`, \[2\]), 3)

### md:all\_native(\[2\])

Yes.

### md:compare(le, 3, 3)

Yes.

### md:order(3, 3, ?Y1)

- md:order(3, 3, "=")

### md:srl\_compare(3, 3, ?Z1)

- md:srl\_compare(3, 3, "=")

### md:join(\[`all([['left', 'center'], ['left', 'right'], ['center', 'right']])`, `one(['left', 'center'])`, `all([['right', 'left'], ['right', 'center'], ['left', 'center']])`\], ?Q)

- md:join(\[`all([['left', 'center'], ['left', 'right'], ['center', 'right']])`, `one(['left', 'center'])`, `all([['right', 'left'], ['right', 'center'], ['left', 'center']])`\], \[\[left, center\], \[left, right\], \[center, right\], \[left, center\], \[right, left\], \[right, center\], \[left, center\]\])

### md:list(\[\[left, center\], \[left, right\], \[center, right\]\])

Yes.

### md:join(\[`one(['left', 'center'])`, `all([['right', 'left'], ['right', 'center'], ['left', 'center']])`\], ?A2)

- md:join(\[`one(['left', 'center'])`, `all([['right', 'left'], ['right', 'center'], ['left', 'center']])`\], \[\[left, center\], \[right, left\], \[right, center\], \[left, center\]\])

### md:join(\[`all([['right', 'left'], ['right', 'center'], ['left', 'center']])`\], ?B2)

- md:join(\[`all([['right', 'left'], ['right', 'center'], ['left', 'center']])`\], \[\[right, left\], \[right, center\], \[left, center\]\])

### md:list(\[\[right, left\], \[right, center\], \[left, center\]\])

Yes.

### md:append(\[\[right, left\], \[right, center\], \[left, center\]\], "\[\]", ?C2)

- md:append(\[\[right, left\], \[right, center\], \[left, center\]\], "\[\]", \[\[right, left\], \[right, center\], \[left, center\]\])

### md:append(\[\[right, center\], \[left, center\]\], "\[\]", ?D2)

- md:append(\[\[right, center\], \[left, center\]\], "\[\]", \[\[right, center\], \[left, center\]\])

### md:append(\[\[left, center\], \[left, right\], \[center, right\]\], \[\[left, center\], \[right, left\], \[right, center\], \[left, center\]\], ?E2)

- md:append(\[\[left, center\], \[left, right\], \[center, right\]\], \[\[left, center\], \[right, left\], \[right, center\], \[left, center\]\], \[\[left, center\], \[left, right\], \[center, right\], \[left, center\], \[right, left\], \[right, center\], \[left, center\]\])

### md:append(\[\[left, right\], \[center, right\]\], \[\[left, center\], \[right, left\], \[right, center\], \[left, center\]\], ?F2)

- md:append(\[\[left, right\], \[center, right\]\], \[\[left, center\], \[right, left\], \[right, center\], \[left, center\]\], \[\[left, right\], \[center, right\], \[left, center\], \[right, left\], \[right, center\], \[left, center\]\])

### md:append(\[\[center, right\]\], \[\[left, center\], \[right, left\], \[right, center\], \[left, center\]\], ?G2)

- md:append(\[\[center, right\]\], \[\[left, center\], \[right, left\], \[right, center\], \[left, center\]\], \[\[center, right\], \[left, center\], \[right, left\], \[right, center\], \[left, center\]\])

### md:append("\[\]", \[\[left, center\], \[right, left\], \[right, center\], \[left, center\]\], ?H2)

- md:append("\[\]", \[\[left, center\], \[right, left\], \[right, center\], \[left, center\]\], \[\[left, center\], \[right, left\], \[right, center\], \[left, center\]\])

### moves(2, center, right, left, ?L)

- moves(2, center, right, left, \[\[center, left\], \[center, right\], \[left, right\]\])

### md:join(\[`all([['left', 'right'], ['left', 'center'], ['right', 'center']])`, `one(['left', 'right'])`, `all([['center', 'left'], ['center', 'right'], ['left', 'right']])`\], ?Q)

- md:join(\[`all([['left', 'right'], ['left', 'center'], ['right', 'center']])`, `one(['left', 'right'])`, `all([['center', 'left'], ['center', 'right'], ['left', 'right']])`\], \[\[left, right\], \[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\])

### md:list(\[\[left, right\], \[left, center\], \[right, center\]\])

Yes.

### md:join(\[`one(['left', 'right'])`, `all([['center', 'left'], ['center', 'right'], ['left', 'right']])`\], ?I2)

- md:join(\[`one(['left', 'right'])`, `all([['center', 'left'], ['center', 'right'], ['left', 'right']])`\], \[\[left, right\], \[center, left\], \[center, right\], \[left, right\]\])

### md:join(\[`all([['center', 'left'], ['center', 'right'], ['left', 'right']])`\], ?J2)

- md:join(\[`all([['center', 'left'], ['center', 'right'], ['left', 'right']])`\], \[\[center, left\], \[center, right\], \[left, right\]\])

### md:list(\[\[center, left\], \[center, right\], \[left, right\]\])

Yes.

### md:append(\[\[center, left\], \[center, right\], \[left, right\]\], "\[\]", ?K2)

- md:append(\[\[center, left\], \[center, right\], \[left, right\]\], "\[\]", \[\[center, left\], \[center, right\], \[left, right\]\])

### md:append(\[\[center, right\], \[left, right\]\], "\[\]", ?L2)

- md:append(\[\[center, right\], \[left, right\]\], "\[\]", \[\[center, right\], \[left, right\]\])

### md:append(\[\[left, right\], \[left, center\], \[right, center\]\], \[\[left, right\], \[center, left\], \[center, right\], \[left, right\]\], ?M2)

- md:append(\[\[left, right\], \[left, center\], \[right, center\]\], \[\[left, right\], \[center, left\], \[center, right\], \[left, right\]\], \[\[left, right\], \[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\])

### md:append(\[\[left, center\], \[right, center\]\], \[\[left, right\], \[center, left\], \[center, right\], \[left, right\]\], ?N2)

- md:append(\[\[left, center\], \[right, center\]\], \[\[left, right\], \[center, left\], \[center, right\], \[left, right\]\], \[\[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\])

### md:append(\[\[right, center\]\], \[\[left, right\], \[center, left\], \[center, right\], \[left, right\]\], ?O2)

- md:append(\[\[right, center\]\], \[\[left, right\], \[center, left\], \[center, right\], \[left, right\]\], \[\[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\])

### md:append("\[\]", \[\[left, right\], \[center, left\], \[center, right\], \[left, right\]\], ?P2)

- md:append("\[\]", \[\[left, right\], \[center, left\], \[center, right\], \[left, right\]\], \[\[left, right\], \[center, left\], \[center, right\], \[left, right\]\])

### moves(2, right, left, center, ?L)

- moves(2, right, left, center, \[\[right, center\], \[right, left\], \[center, left\]\])

### md:join(\[`all([['center', 'left'], ['center', 'right'], ['left', 'right']])`, `one(['center', 'left'])`, `all([['right', 'center'], ['right', 'left'], ['center', 'left']])`\], ?Q)

- md:join(\[`all([['center', 'left'], ['center', 'right'], ['left', 'right']])`, `one(['center', 'left'])`, `all([['right', 'center'], ['right', 'left'], ['center', 'left']])`\], \[\[center, left\], \[center, right\], \[left, right\], \[center, left\], \[right, center\], \[right, left\], \[center, left\]\])

### md:join(\[`one(['center', 'left'])`, `all([['right', 'center'], ['right', 'left'], ['center', 'left']])`\], ?Q2)

- md:join(\[`one(['center', 'left'])`, `all([['right', 'center'], ['right', 'left'], ['center', 'left']])`\], \[\[center, left\], \[right, center\], \[right, left\], \[center, left\]\])

### md:join(\[`all([['right', 'center'], ['right', 'left'], ['center', 'left']])`\], ?R2)

- md:join(\[`all([['right', 'center'], ['right', 'left'], ['center', 'left']])`\], \[\[right, center\], \[right, left\], \[center, left\]\])

### md:list(\[\[right, center\], \[right, left\], \[center, left\]\])

Yes.

### md:append(\[\[right, center\], \[right, left\], \[center, left\]\], "\[\]", ?S2)

- md:append(\[\[right, center\], \[right, left\], \[center, left\]\], "\[\]", \[\[right, center\], \[right, left\], \[center, left\]\])

### md:append(\[\[right, left\], \[center, left\]\], "\[\]", ?T2)

- md:append(\[\[right, left\], \[center, left\]\], "\[\]", \[\[right, left\], \[center, left\]\])

### md:append(\[\[center, left\], \[center, right\], \[left, right\]\], \[\[center, left\], \[right, center\], \[right, left\], \[center, left\]\], ?U2)

- md:append(\[\[center, left\], \[center, right\], \[left, right\]\], \[\[center, left\], \[right, center\], \[right, left\], \[center, left\]\], \[\[center, left\], \[center, right\], \[left, right\], \[center, left\], \[right, center\], \[right, left\], \[center, left\]\])

### md:append(\[\[center, right\], \[left, right\]\], \[\[center, left\], \[right, center\], \[right, left\], \[center, left\]\], ?V2)

- md:append(\[\[center, right\], \[left, right\]\], \[\[center, left\], \[right, center\], \[right, left\], \[center, left\]\], \[\[center, right\], \[left, right\], \[center, left\], \[right, center\], \[right, left\], \[center, left\]\])

### md:append(\[\[left, right\]\], \[\[center, left\], \[right, center\], \[right, left\], \[center, left\]\], ?W2)

- md:append(\[\[left, right\]\], \[\[center, left\], \[right, center\], \[right, left\], \[center, left\]\], \[\[left, right\], \[center, left\], \[right, center\], \[right, left\], \[center, left\]\])

### md:append("\[\]", \[\[center, left\], \[right, center\], \[right, left\], \[center, left\]\], ?X2)

- md:append("\[\]", \[\[center, left\], \[right, center\], \[right, left\], \[center, left\]\], \[\[center, left\], \[right, center\], \[right, left\], \[center, left\]\])

### moves(2, left, right, center, ?L)

- moves(2, left, right, center, \[\[left, center\], \[left, right\], \[center, right\]\])

### md:join(\[`all([['center', 'right'], ['center', 'left'], ['right', 'left']])`, `one(['center', 'right'])`, `all([['left', 'center'], ['left', 'right'], ['center', 'right']])`\], ?Q)

- md:join(\[`all([['center', 'right'], ['center', 'left'], ['right', 'left']])`, `one(['center', 'right'])`, `all([['left', 'center'], ['left', 'right'], ['center', 'right']])`\], \[\[center, right\], \[center, left\], \[right, left\], \[center, right\], \[left, center\], \[left, right\], \[center, right\]\])

### md:list(\[\[center, right\], \[center, left\], \[right, left\]\])

Yes.

### md:join(\[`one(['center', 'right'])`, `all([['left', 'center'], ['left', 'right'], ['center', 'right']])`\], ?Y2)

- md:join(\[`one(['center', 'right'])`, `all([['left', 'center'], ['left', 'right'], ['center', 'right']])`\], \[\[center, right\], \[left, center\], \[left, right\], \[center, right\]\])

### md:join(\[`all([['left', 'center'], ['left', 'right'], ['center', 'right']])`\], ?Z2)

- md:join(\[`all([['left', 'center'], ['left', 'right'], ['center', 'right']])`\], \[\[left, center\], \[left, right\], \[center, right\]\])

### md:append(\[\[left, center\], \[left, right\], \[center, right\]\], "\[\]", ?A3)

- md:append(\[\[left, center\], \[left, right\], \[center, right\]\], "\[\]", \[\[left, center\], \[left, right\], \[center, right\]\])

### md:append(\[\[left, right\], \[center, right\]\], "\[\]", ?B3)

- md:append(\[\[left, right\], \[center, right\]\], "\[\]", \[\[left, right\], \[center, right\]\])

### md:append(\[\[center, right\], \[center, left\], \[right, left\]\], \[\[center, right\], \[left, center\], \[left, right\], \[center, right\]\], ?C3)

- md:append(\[\[center, right\], \[center, left\], \[right, left\]\], \[\[center, right\], \[left, center\], \[left, right\], \[center, right\]\], \[\[center, right\], \[center, left\], \[right, left\], \[center, right\], \[left, center\], \[left, right\], \[center, right\]\])

### md:append(\[\[center, left\], \[right, left\]\], \[\[center, right\], \[left, center\], \[left, right\], \[center, right\]\], ?D3)

- md:append(\[\[center, left\], \[right, left\]\], \[\[center, right\], \[left, center\], \[left, right\], \[center, right\]\], \[\[center, left\], \[right, left\], \[center, right\], \[left, center\], \[left, right\], \[center, right\]\])

### md:append(\[\[right, left\]\], \[\[center, right\], \[left, center\], \[left, right\], \[center, right\]\], ?E3)

- md:append(\[\[right, left\]\], \[\[center, right\], \[left, center\], \[left, right\], \[center, right\]\], \[\[right, left\], \[center, right\], \[left, center\], \[left, right\], \[center, right\]\])

### md:append("\[\]", \[\[center, right\], \[left, center\], \[left, right\], \[center, right\]\], ?F3)

- md:append("\[\]", \[\[center, right\], \[left, center\], \[left, right\], \[center, right\]\], \[\[center, right\], \[left, center\], \[left, right\], \[center, right\]\])

### moves(2, center, left, right, ?L)

- moves(2, center, left, right, \[\[center, right\], \[center, left\], \[right, left\]\])

### md:join(\[`all([['right', 'left'], ['right', 'center'], ['left', 'center']])`, `one(['right', 'left'])`, `all([['center', 'right'], ['center', 'left'], ['right', 'left']])`\], ?Q)

- md:join(\[`all([['right', 'left'], ['right', 'center'], ['left', 'center']])`, `one(['right', 'left'])`, `all([['center', 'right'], ['center', 'left'], ['right', 'left']])`\], \[\[right, left\], \[right, center\], \[left, center\], \[right, left\], \[center, right\], \[center, left\], \[right, left\]\])

### md:join(\[`one(['right', 'left'])`, `all([['center', 'right'], ['center', 'left'], ['right', 'left']])`\], ?G3)

- md:join(\[`one(['right', 'left'])`, `all([['center', 'right'], ['center', 'left'], ['right', 'left']])`\], \[\[right, left\], \[center, right\], \[center, left\], \[right, left\]\])

### md:join(\[`all([['center', 'right'], ['center', 'left'], ['right', 'left']])`\], ?H3)

- md:join(\[`all([['center', 'right'], ['center', 'left'], ['right', 'left']])`\], \[\[center, right\], \[center, left\], \[right, left\]\])

### md:append(\[\[center, right\], \[center, left\], \[right, left\]\], "\[\]", ?I3)

- md:append(\[\[center, right\], \[center, left\], \[right, left\]\], "\[\]", \[\[center, right\], \[center, left\], \[right, left\]\])

### md:append(\[\[center, left\], \[right, left\]\], "\[\]", ?J3)

- md:append(\[\[center, left\], \[right, left\]\], "\[\]", \[\[center, left\], \[right, left\]\])

### md:append(\[\[right, left\], \[right, center\], \[left, center\]\], \[\[right, left\], \[center, right\], \[center, left\], \[right, left\]\], ?K3)

- md:append(\[\[right, left\], \[right, center\], \[left, center\]\], \[\[right, left\], \[center, right\], \[center, left\], \[right, left\]\], \[\[right, left\], \[right, center\], \[left, center\], \[right, left\], \[center, right\], \[center, left\], \[right, left\]\])

### md:append(\[\[right, center\], \[left, center\]\], \[\[right, left\], \[center, right\], \[center, left\], \[right, left\]\], ?L3)

- md:append(\[\[right, center\], \[left, center\]\], \[\[right, left\], \[center, right\], \[center, left\], \[right, left\]\], \[\[right, center\], \[left, center\], \[right, left\], \[center, right\], \[center, left\], \[right, left\]\])

### md:append(\[\[left, center\]\], \[\[right, left\], \[center, right\], \[center, left\], \[right, left\]\], ?M3)

- md:append(\[\[left, center\]\], \[\[right, left\], \[center, right\], \[center, left\], \[right, left\]\], \[\[left, center\], \[right, left\], \[center, right\], \[center, left\], \[right, left\]\])

### md:append("\[\]", \[\[right, left\], \[center, right\], \[center, left\], \[right, left\]\], ?N3)

- md:append("\[\]", \[\[right, left\], \[center, right\], \[center, left\], \[right, left\]\], \[\[right, left\], \[center, right\], \[center, left\], \[right, left\]\])

### moves(2, left, center, right, ?L)

- moves(2, left, center, right, \[\[left, right\], \[left, center\], \[right, center\]\])

### md:join(\[`all([['right', 'center'], ['right', 'left'], ['center', 'left']])`, `one(['right', 'center'])`, `all([['left', 'right'], ['left', 'center'], ['right', 'center']])`\], ?Q)

- md:join(\[`all([['right', 'center'], ['right', 'left'], ['center', 'left']])`, `one(['right', 'center'])`, `all([['left', 'right'], ['left', 'center'], ['right', 'center']])`\], \[\[right, center\], \[right, left\], \[center, left\], \[right, center\], \[left, right\], \[left, center\], \[right, center\]\])

### md:join(\[`one(['right', 'center'])`, `all([['left', 'right'], ['left', 'center'], ['right', 'center']])`\], ?O3)

- md:join(\[`one(['right', 'center'])`, `all([['left', 'right'], ['left', 'center'], ['right', 'center']])`\], \[\[right, center\], \[left, right\], \[left, center\], \[right, center\]\])

### md:join(\[`all([['left', 'right'], ['left', 'center'], ['right', 'center']])`\], ?P3)

- md:join(\[`all([['left', 'right'], ['left', 'center'], ['right', 'center']])`\], \[\[left, right\], \[left, center\], \[right, center\]\])

### md:append(\[\[left, right\], \[left, center\], \[right, center\]\], "\[\]", ?Q3)

- md:append(\[\[left, right\], \[left, center\], \[right, center\]\], "\[\]", \[\[left, right\], \[left, center\], \[right, center\]\])

### md:append(\[\[left, center\], \[right, center\]\], "\[\]", ?R3)

- md:append(\[\[left, center\], \[right, center\]\], "\[\]", \[\[left, center\], \[right, center\]\])

### md:append(\[\[right, center\], \[right, left\], \[center, left\]\], \[\[right, center\], \[left, right\], \[left, center\], \[right, center\]\], ?S3)

- md:append(\[\[right, center\], \[right, left\], \[center, left\]\], \[\[right, center\], \[left, right\], \[left, center\], \[right, center\]\], \[\[right, center\], \[right, left\], \[center, left\], \[right, center\], \[left, right\], \[left, center\], \[right, center\]\])

### md:append(\[\[right, left\], \[center, left\]\], \[\[right, center\], \[left, right\], \[left, center\], \[right, center\]\], ?T3)

- md:append(\[\[right, left\], \[center, left\]\], \[\[right, center\], \[left, right\], \[left, center\], \[right, center\]\], \[\[right, left\], \[center, left\], \[right, center\], \[left, right\], \[left, center\], \[right, center\]\])

### md:append(\[\[center, left\]\], \[\[right, center\], \[left, right\], \[left, center\], \[right, center\]\], ?U3)

- md:append(\[\[center, left\]\], \[\[right, center\], \[left, right\], \[left, center\], \[right, center\]\], \[\[center, left\], \[right, center\], \[left, right\], \[left, center\], \[right, center\]\])

### md:append("\[\]", \[\[right, center\], \[left, right\], \[left, center\], \[right, center\]\], ?V3)

- md:append("\[\]", \[\[right, center\], \[left, right\], \[left, center\], \[right, center\]\], \[\[right, center\], \[left, right\], \[left, center\], \[right, center\]\])

### moves(3, center, right, left, ?L)

- moves(3, center, right, left, \[\[center, right\], \[center, left\], \[right, left\], \[center, right\], \[left, center\], \[left, right\], \[center, right\]\])

### md:is(?M, md:native(`add(3, 1)`, \[3\]))

- md:is(4, md:native(`add(3, 1)`, \[3\]))

### md:eval(md:native(`add(3, 1)`, \[3\]), ?W3)

- md:eval(md:native(`add(3, 1)`, \[3\]), 4)

### md:all\_native(\[3\])

Yes.

### md:compare(le, 4, 3)

No.

### md:order(4, 3, ?X3)

- md:order(4, 3, "\>")

### md:srl\_compare(4, 3, ?Y3)

- md:srl\_compare(4, 3, "\>")

### moves(3, right, center, left, ?L)

- moves(3, right, center, left, \[\[right, center\], \[right, left\], \[center, left\], \[right, center\], \[left, right\], \[left, center\], \[right, center\]\])

### moves(3, right, left, center, ?L)

- moves(3, right, left, center, \[\[right, left\], \[right, center\], \[left, center\], \[right, left\], \[center, right\], \[center, left\], \[right, left\]\])

### moves(3, left, center, right, ?L)

- moves(3, left, center, right, \[\[left, center\], \[left, right\], \[center, right\], \[left, center\], \[right, left\], \[right, center\], \[left, center\]\])

### moves(3, center, left, right, ?L)

- moves(3, center, left, right, \[\[center, left\], \[center, right\], \[left, right\], \[center, left\], \[right, center\], \[right, left\], \[center, left\]\])

### question 2(?Z3)

- question 2(7)

### number(?A4)

- number(7)

### md:length(\[\[left, right\], \[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\], ?B4)

- md:length(\[\[left, right\], \[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\], 7)

### md:list(\[\[left, right\], \[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\])

Yes.

### check 1 holds(?C4, ?D4, ?E4, ?F4, ?G4)

- check 1 holds(1, left, center, right, \[\[left, center\]\])
- check 1 holds(1, left, right, center, \[\[left, right\]\])
- check 1 holds(1, center, left, right, \[\[center, left\]\])
- check 1 holds(1, center, right, left, \[\[center, right\]\])
- check 1 holds(1, right, left, center, \[\[right, left\]\])
- check 1 holds(1, right, center, left, \[\[right, center\]\])
- check 1 holds(2, left, right, center, \[\[left, center\], \[left, right\], \[center, right\]\])
- check 1 holds(2, left, center, right, \[\[left, right\], \[left, center\], \[right, center\]\])
- check 1 holds(2, center, right, left, \[\[center, left\], \[center, right\], \[left, right\]\])
- check 1 holds(2, center, left, right, \[\[center, right\], \[center, left\], \[right, left\]\])
- check 1 holds(2, right, center, left, \[\[right, left\], \[right, center\], \[left, center\]\])
- check 1 holds(2, right, left, center, \[\[right, center\], \[right, left\], \[center, left\]\])
- check 1 holds(3, left, center, right, \[\[left, center\], \[left, right\], \[center, right\], \[left, center\], \[right, left\], \[right, center\], \[left, center\]\])
- check 1 holds(3, left, right, center, \[\[left, right\], \[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\])
- check 1 holds(3, center, left, right, \[\[center, left\], \[center, right\], \[left, right\], \[center, left\], \[right, center\], \[right, left\], \[center, left\]\])
- check 1 holds(3, center, right, left, \[\[center, right\], \[center, left\], \[right, left\], \[center, right\], \[left, center\], \[left, right\], \[center, right\]\])
- check 1 holds(3, right, left, center, \[\[right, left\], \[right, center\], \[left, center\], \[right, left\], \[center, right\], \[center, left\], \[right, left\]\])
- check 1 holds(3, right, center, left, \[\[right, center\], \[right, left\], \[center, left\], \[right, center\], \[left, right\], \[left, center\], \[right, center\]\])

### pegs(left, center, right)

Yes.

### md:length(\[\[left, center\]\], ?H4)

- md:length(\[\[left, center\]\], 1)

### md:is(1, `sub(pow(2, 1), 1)`)

Yes.

### md:eval(`sub(pow(2, 1), 1)`, 1)

Yes.

### md:eval\_args(\[`pow(2, 1)`, 1\], ?I4)

- md:eval\_args(\[`pow(2, 1)`, 1\], \[2, 1\])

### md:eval(`pow(2, 1)`, ?J4)

- md:eval(`pow(2, 1)`, 2)

### md:eval\_args(\[2, 1\], ?K4)

- md:eval\_args(\[2, 1\], \[2, 1\])

### md:apply(pow, \[2, 1\], ?L4)

- md:apply(pow, \[2, 1\], 2)

### md:calculate(pow, \[2, 1\], ?M4)

- md:calculate(pow, \[2, 1\], 2)

### md:shortest(2, 0, ?N4)

- md:shortest(2, 0, 2)

### md:apply(sub, \[2, 1\], 1)

Yes.

### md:calculate(sub, \[2, 1\], 1)

Yes.

### md:shortest(1, 0, 1)

Yes.

### pegs(left, right, center)

Yes.

### md:length(\[\[left, right\]\], ?H4)

- md:length(\[\[left, right\]\], 1)

### pegs(center, left, right)

Yes.

### md:length(\[\[center, left\]\], ?H4)

- md:length(\[\[center, left\]\], 1)

### pegs(center, right, left)

Yes.

### md:length(\[\[center, right\]\], ?H4)

- md:length(\[\[center, right\]\], 1)

### pegs(right, left, center)

Yes.

### md:length(\[\[right, left\]\], ?H4)

- md:length(\[\[right, left\]\], 1)

### pegs(right, center, left)

Yes.

### md:length(\[\[right, center\]\], ?H4)

- md:length(\[\[right, center\]\], 1)

### md:length(\[\[left, center\], \[left, right\], \[center, right\]\], ?H4)

- md:length(\[\[left, center\], \[left, right\], \[center, right\]\], 3)

### md:is(3, `sub(pow(2, 2), 1)`)

Yes.

### md:eval(`sub(pow(2, 2), 1)`, 3)

Yes.

### md:eval\_args(\[`pow(2, 2)`, 1\], ?O4)

- md:eval\_args(\[`pow(2, 2)`, 1\], \[4, 1\])

### md:eval(`pow(2, 2)`, ?P4)

- md:eval(`pow(2, 2)`, 4)

### md:eval\_args(\[2, 2\], ?Q4)

- md:eval\_args(\[2, 2\], \[2, 2\])

### md:apply(pow, \[2, 2\], ?R4)

- md:apply(pow, \[2, 2\], 4)

### md:calculate(pow, \[2, 2\], ?S4)

- md:calculate(pow, \[2, 2\], 4)

### md:shortest(4, 0, ?T4)

- md:shortest(4, 0, 4)

### md:apply(sub, \[4, 1\], 3)

Yes.

### md:calculate(sub, \[4, 1\], 3)

Yes.

### md:shortest(3, 0, 3)

Yes.

### md:length(\[\[left, right\], \[left, center\], \[right, center\]\], ?H4)

- md:length(\[\[left, right\], \[left, center\], \[right, center\]\], 3)

### md:length(\[\[center, left\], \[center, right\], \[left, right\]\], ?H4)

- md:length(\[\[center, left\], \[center, right\], \[left, right\]\], 3)

### md:length(\[\[center, right\], \[center, left\], \[right, left\]\], ?H4)

- md:length(\[\[center, right\], \[center, left\], \[right, left\]\], 3)

### md:length(\[\[right, left\], \[right, center\], \[left, center\]\], ?H4)

- md:length(\[\[right, left\], \[right, center\], \[left, center\]\], 3)

### md:length(\[\[right, center\], \[right, left\], \[center, left\]\], ?H4)

- md:length(\[\[right, center\], \[right, left\], \[center, left\]\], 3)

### md:length(\[\[left, center\], \[left, right\], \[center, right\], \[left, center\], \[right, left\], \[right, center\], \[left, center\]\], ?H4)

- md:length(\[\[left, center\], \[left, right\], \[center, right\], \[left, center\], \[right, left\], \[right, center\], \[left, center\]\], 7)

### md:list(\[\[left, center\], \[left, right\], \[center, right\], \[left, center\], \[right, left\], \[right, center\], \[left, center\]\])

Yes.

### md:is(7, `sub(pow(2, 3), 1)`)

Yes.

### md:eval(`sub(pow(2, 3), 1)`, 7)

Yes.

### md:eval\_args(\[`pow(2, 3)`, 1\], ?U4)

- md:eval\_args(\[`pow(2, 3)`, 1\], \[8, 1\])

### md:eval(`pow(2, 3)`, ?V4)

- md:eval(`pow(2, 3)`, 8)

### md:eval\_args(\[2, 3\], ?W4)

- md:eval\_args(\[2, 3\], \[2, 3\])

### md:apply(pow, \[2, 3\], ?X4)

- md:apply(pow, \[2, 3\], 8)

### md:calculate(pow, \[2, 3\], ?Y4)

- md:calculate(pow, \[2, 3\], 8)

### md:shortest(8, 0, ?Z4)

- md:shortest(8, 0, 8)

### md:apply(sub, \[8, 1\], 7)

Yes.

### md:calculate(sub, \[8, 1\], 7)

Yes.

### md:shortest(7, 0, 7)

Yes.

### md:length(\[\[center, left\], \[center, right\], \[left, right\], \[center, left\], \[right, center\], \[right, left\], \[center, left\]\], ?H4)

- md:length(\[\[center, left\], \[center, right\], \[left, right\], \[center, left\], \[right, center\], \[right, left\], \[center, left\]\], 7)

### md:list(\[\[center, left\], \[center, right\], \[left, right\], \[center, left\], \[right, center\], \[right, left\], \[center, left\]\])

Yes.

### md:length(\[\[center, right\], \[center, left\], \[right, left\], \[center, right\], \[left, center\], \[left, right\], \[center, right\]\], ?H4)

- md:length(\[\[center, right\], \[center, left\], \[right, left\], \[center, right\], \[left, center\], \[left, right\], \[center, right\]\], 7)

### md:list(\[\[center, right\], \[center, left\], \[right, left\], \[center, right\], \[left, center\], \[left, right\], \[center, right\]\])

Yes.

### md:length(\[\[right, left\], \[right, center\], \[left, center\], \[right, left\], \[center, right\], \[center, left\], \[right, left\]\], ?H4)

- md:length(\[\[right, left\], \[right, center\], \[left, center\], \[right, left\], \[center, right\], \[center, left\], \[right, left\]\], 7)

### md:list(\[\[right, left\], \[right, center\], \[left, center\], \[right, left\], \[center, right\], \[center, left\], \[right, left\]\])

Yes.

### md:length(\[\[right, center\], \[right, left\], \[center, left\], \[right, center\], \[left, right\], \[left, center\], \[right, center\]\], ?H4)

- md:length(\[\[right, center\], \[right, left\], \[center, left\], \[right, center\], \[left, right\], \[left, center\], \[right, center\]\], 7)

### md:list(\[\[right, center\], \[right, left\], \[center, left\], \[right, center\], \[left, right\], \[left, center\], \[right, center\]\])

Yes.

### check 1 fails(?A5, ?B5, ?C5, ?D5, ?E5)

No answers.

### check 1 holds(1, left, center, right, \[\[left, center\]\])

Yes.

### check 1 holds(1, left, right, center, \[\[left, right\]\])

Yes.

### check 1 holds(1, center, left, right, \[\[center, left\]\])

Yes.

### check 1 holds(1, center, right, left, \[\[center, right\]\])

Yes.

### check 1 holds(1, right, left, center, \[\[right, left\]\])

Yes.

### check 1 holds(1, right, center, left, \[\[right, center\]\])

Yes.

### check 1 holds(2, left, right, center, \[\[left, center\], \[left, right\], \[center, right\]\])

Yes.

### check 1 holds(2, left, center, right, \[\[left, right\], \[left, center\], \[right, center\]\])

Yes.

### check 1 holds(2, center, right, left, \[\[center, left\], \[center, right\], \[left, right\]\])

Yes.

### check 1 holds(2, center, left, right, \[\[center, right\], \[center, left\], \[right, left\]\])

Yes.

### check 1 holds(2, right, center, left, \[\[right, left\], \[right, center\], \[left, center\]\])

Yes.

### check 1 holds(2, right, left, center, \[\[right, center\], \[right, left\], \[center, left\]\])

Yes.

### check 1 holds(3, left, center, right, \[\[left, center\], \[left, right\], \[center, right\], \[left, center\], \[right, left\], \[right, center\], \[left, center\]\])

Yes.

### check 1 holds(3, left, right, center, \[\[left, right\], \[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\])

Yes.

### check 1 holds(3, center, left, right, \[\[center, left\], \[center, right\], \[left, right\], \[center, left\], \[right, center\], \[right, left\], \[center, left\]\])

Yes.

### check 1 holds(3, center, right, left, \[\[center, right\], \[center, left\], \[right, left\], \[center, right\], \[left, center\], \[left, right\], \[center, right\]\])

Yes.

### check 1 holds(3, right, left, center, \[\[right, left\], \[right, center\], \[left, center\], \[right, left\], \[center, right\], \[center, left\], \[right, left\]\])

Yes.

### check 1 holds(3, right, center, left, \[\[right, center\], \[right, left\], \[center, left\], \[right, center\], \[left, right\], \[left, center\], \[right, center\]\])

Yes.

### check 2 holds(?F5)

- check 2 holds(\[\[left, right\], \[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\])

### md:in(\[left, left\], \[\[left, right\], \[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\])

No.

### md:member(\[left, left\], \[\[left, right\], \[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\])

No.

### md:member(\[left, left\], \[\[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\])

No.

### md:member(\[left, left\], \[\[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\])

No.

### md:member(\[left, left\], \[\[left, right\], \[center, left\], \[center, right\], \[left, right\]\])

No.

### md:member(\[left, left\], \[\[center, left\], \[center, right\], \[left, right\]\])

No.

### md:member(\[left, left\], \[\[center, right\], \[left, right\]\])

No.

### md:member(\[left, left\], \[\[left, right\]\])

No.

### md:member(\[left, left\], "\[\]")

No.

### md:in(\[left, right\], \[\[left, right\], \[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\])

Yes.
Yes.
Yes.

### md:member(\[left, right\], \[\[left, right\], \[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\])

Yes.
Yes.
Yes.

### md:member(\[left, right\], \[\[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\])

Yes.
Yes.

### md:member(\[left, right\], \[\[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\])

Yes.
Yes.

### md:member(\[left, right\], \[\[left, right\], \[center, left\], \[center, right\], \[left, right\]\])

Yes.
Yes.

### md:member(\[left, right\], \[\[center, left\], \[center, right\], \[left, right\]\])

Yes.

### md:member(\[left, right\], \[\[center, right\], \[left, right\]\])

Yes.

### md:member(\[left, right\], \[\[left, right\]\])

Yes.

### md:member(\[left, right\], "\[\]")

No.

### check 2 fails(?G5)

No answers.

### check 2 holds(\[\[left, right\], \[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\])

Yes.

### number(7)

Yes.

### solution(\[\[left, right\], \[left, center\], \[right, center\], \[left, right\], \[center, left\], \[center, right\], \[left, right\]\])

Yes.
