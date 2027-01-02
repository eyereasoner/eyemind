# Proof in Logic Markdown

## Answers

### solution(?crossings, ?passengers)

- solution(7, \[goat, nothing, wolf, goat, cabbage, nothing, goat\])
- solution(7, \[goat, nothing, cabbage, goat, wolf, nothing, goat\])

## Check results

### solution(?crossings, ?passengers)

- [x] solution(7, \[goat, nothing, wolf, goat, cabbage, nothing, goat\])
- [x] solution(7, \[goat, nothing, cabbage, goat, wolf, nothing, goat\])

## Steps

### question 1(7, \[goat, nothing, wolf, goat, cabbage, nothing, goat\])

Clause 15, line 88:

?crossings = 7, ?passengers = \[goat, nothing, wolf, goat, cabbage, nothing, goat\]

- solution(7, \[goat, nothing, wolf, goat, cabbage, nothing, goat\])

### solution(7, \[goat, nothing, wolf, goat, cabbage, nothing, goat\])

Clause 14, line 81:

?crossings = 7, ?seen = \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\], \[east, east, east, east\]\], ?passengers = \[goat, nothing, wolf, goat, cabbage, nothing, goat\], ?n = ?A, ?any = ?B, ?others = ?C, `List0` = \[7, 7\], `Total0` = 7

- plan(7, \[east, east, east, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\], \[east, east, east, east\]\], \[goat, nothing, wolf, goat, cabbage, nothing, goat\])
- every ?A for plan(?A, \[east, east, east, east\], ?B, ?C), ?n must be a number or a date: \[7, 7\]
- 7 = min(\[7, 7\])
- ?crossings must be a number
- 7 = 7

### plan(7, \[east, east, east, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\], \[east, east, east, east\]\], \[goat, nothing, wolf, goat, cabbage, nothing, goat\])

Clause 13, line 71:

?n = 6, ?from = \[west, east, west, east\], ?seen = \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\]\], ?taken = \[goat, nothing, wolf, goat, cabbage, nothing\], ?to = \[east, east, east, east\], ?passenger = goat, ?most = 8, ?next = 7, `Joined0` = \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\], \[east, east, east, east\]\], `Joined1` = \[goat, nothing, wolf, goat, cabbage, nothing, goat\]

- plan(6, \[west, east, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\]\], \[goat, nothing, wolf, goat, cabbage, nothing\])
- cross(\[west, east, west, east\], \[east, east, east, east\], goat)
- safe(\[east, east, east, east\])
- most(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- ?most must be a number or a date
- 7 \<= 8
- \[east, east, east, east\] not in \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\]\]
- \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\], \[east, east, east, east\]\] = (...\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\]\], \[east, east, east, east\])
- \[goat, nothing, wolf, goat, cabbage, nothing, goat\] = (...\[goat, nothing, wolf, goat, cabbage, nothing\], goat)

### plan(6, \[west, east, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\]\], \[goat, nothing, wolf, goat, cabbage, nothing\])

Clause 13, line 71:

?n = 5, ?from = \[east, east, west, east\], ?seen = \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\], ?taken = \[goat, nothing, wolf, goat, cabbage\], ?to = \[west, east, west, east\], ?passenger = nothing, ?most = 8, ?next = 6, `Joined0` = \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\]\], `Joined1` = \[goat, nothing, wolf, goat, cabbage, nothing\]

- plan(5, \[east, east, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\], \[goat, nothing, wolf, goat, cabbage\])
- cross(\[east, east, west, east\], \[west, east, west, east\], nothing)
- safe(\[west, east, west, east\])
- most(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 8
- \[west, east, west, east\] not in \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\]
- \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\]\] = (...\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\], \[west, east, west, east\])
- \[goat, nothing, wolf, goat, cabbage, nothing\] = (...\[goat, nothing, wolf, goat, cabbage\], nothing)

### plan(5, \[east, east, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\], \[goat, nothing, wolf, goat, cabbage\])

Clause 13, line 71:

?n = 4, ?from = \[west, east, west, west\], ?seen = \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\]\], ?taken = \[goat, nothing, wolf, goat\], ?to = \[east, east, west, east\], ?passenger = cabbage, ?most = 8, ?next = 5, `Joined0` = \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\], `Joined1` = \[goat, nothing, wolf, goat, cabbage\]

- plan(4, \[west, east, west, west\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\]\], \[goat, nothing, wolf, goat\])
- cross(\[west, east, west, west\], \[east, east, west, east\], cabbage)
- safe(\[east, east, west, east\])
- most(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 8
- \[east, east, west, east\] not in \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\]\]
- \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\] = (...\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\]\], \[east, east, west, east\])
- \[goat, nothing, wolf, goat, cabbage\] = (...\[goat, nothing, wolf, goat\], cabbage)

### plan(4, \[west, east, west, west\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\]\], \[goat, nothing, wolf, goat\])

Clause 13, line 71:

?n = 3, ?from = \[east, east, east, west\], ?seen = \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\]\], ?taken = \[goat, nothing, wolf\], ?to = \[west, east, west, west\], ?passenger = goat, ?most = 8, ?next = 4, `Joined0` = \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\]\], `Joined1` = \[goat, nothing, wolf, goat\]

- plan(3, \[east, east, east, west\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\]\], \[goat, nothing, wolf\])
- cross(\[east, east, east, west\], \[west, east, west, west\], goat)
- safe(\[west, east, west, west\])
- most(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 8
- \[west, east, west, west\] not in \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\]\]
- \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\]\] = (...\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\]\], \[west, east, west, west\])
- \[goat, nothing, wolf, goat\] = (...\[goat, nothing, wolf\], goat)

### plan(3, \[east, east, east, west\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\]\], \[goat, nothing, wolf\])

Clause 13, line 71:

?n = 2, ?from = \[west, west, east, west\], ?seen = \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\]\], ?taken = \[goat, nothing\], ?to = \[east, east, east, west\], ?passenger = wolf, ?most = 8, ?next = 3, `Joined0` = \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\]\], `Joined1` = \[goat, nothing, wolf\]

- plan(2, \[west, west, east, west\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\]\], \[goat, nothing\])
- cross(\[west, west, east, west\], \[east, east, east, west\], wolf)
- safe(\[east, east, east, west\])
- most(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 8
- \[east, east, east, west\] not in \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\]\]
- \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\]\] = (...\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\]\], \[east, east, east, west\])
- \[goat, nothing, wolf\] = (...\[goat, nothing\], wolf)

### plan(2, \[west, west, east, west\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\]\], \[goat, nothing\])

Clause 13, line 71:

?n = 1, ?from = \[east, west, east, west\], ?seen = \[\[west, west, west, west\], \[east, west, east, west\]\], ?taken = \[goat\], ?to = \[west, west, east, west\], ?passenger = nothing, ?most = 8, ?next = 2, `Joined0` = \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\]\], `Joined1` = \[goat, nothing\]

- plan(1, \[east, west, east, west\], \[\[west, west, west, west\], \[east, west, east, west\]\], \[goat\])
- cross(\[east, west, east, west\], \[west, west, east, west\], nothing)
- safe(\[west, west, east, west\])
- most(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 8
- \[west, west, east, west\] not in \[\[west, west, west, west\], \[east, west, east, west\]\]
- \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\]\] = (...\[\[west, west, west, west\], \[east, west, east, west\]\], \[west, west, east, west\])
- \[goat, nothing\] = (...\[goat\], nothing)

### plan(1, \[east, west, east, west\], \[\[west, west, west, west\], \[east, west, east, west\]\], \[goat\])

Clause 13, line 71:

?n = 0, ?from = \[west, west, west, west\], ?seen = \[\[west, west, west, west\]\], ?taken = "\[\]", ?to = \[east, west, east, west\], ?passenger = goat, ?most = 8, ?next = 1, `Joined0` = \[\[west, west, west, west\], \[east, west, east, west\]\], `Joined1` = \[goat\]

- plan(0, \[west, west, west, west\], \[\[west, west, west, west\]\], "\[\]")
- cross(\[west, west, west, west\], \[east, west, east, west\], goat)
- safe(\[east, west, east, west\])
- most(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 8
- \[east, west, east, west\] not in \[\[west, west, west, west\]\]
- \[\[west, west, west, west\], \[east, west, east, west\]\] = (...\[\[west, west, west, west\]\], \[east, west, east, west\])
- \[goat\] = (..."\[\]", goat)

### plan(0, \[west, west, west, west\], \[\[west, west, west, west\]\], "\[\]")

Clause 12, line 67:

?most = 8

- most(8)

### cross(\[west, west, west, west\], \[east, west, east, west\], goat)

Clause 10, line 55:

?a = west, ?b = east, ?w = west, ?c = west

- other(west, east)
- bank(west)
- bank(west)

### safe(\[east, west, east, west\])

Clause 6, line 27:

?farmer = east, ?wolf = west, ?cabbage = west

- bank(east)
- bank(west)
- bank(west)

### cross(\[east, west, east, west\], \[west, west, east, west\], nothing)

Clause 8, line 42:

?a = east, ?b = west, ?w = west, ?g = east, ?c = west

- other(east, west)
- bank(west)
- bank(east)
- bank(west)

### safe(\[west, west, east, west\])

Clause 7, line 35:

?farmer = west, ?goat = east

- bank(west)
- bank(east)

### cross(\[west, west, east, west\], \[east, east, east, west\], wolf)

Clause 9, line 49:

?a = west, ?b = east, ?g = east, ?c = west

- other(west, east)
- bank(east)
- bank(west)

### safe(\[east, east, east, west\])

Clause 6, line 27:

?farmer = east, ?wolf = east, ?cabbage = west

- bank(east)
- bank(east)
- bank(west)

### cross(\[east, east, east, west\], \[west, east, west, west\], goat)

Clause 10, line 55:

?a = east, ?b = west, ?w = east, ?c = west

- other(east, west)
- bank(east)
- bank(west)

### safe(\[west, east, west, west\])

Clause 6, line 27:

?farmer = west, ?wolf = east, ?cabbage = west

- bank(west)
- bank(east)
- bank(west)

### cross(\[west, east, west, west\], \[east, east, west, east\], cabbage)

Clause 11, line 61:

?a = west, ?b = east, ?w = east, ?g = west

- other(west, east)
- bank(east)
- bank(west)

### safe(\[east, east, west, east\])

Clause 7, line 35:

?farmer = east, ?goat = west

- bank(east)
- bank(west)

### cross(\[east, east, west, east\], \[west, east, west, east\], nothing)

Clause 8, line 42:

?a = east, ?b = west, ?w = east, ?g = west, ?c = east

- other(east, west)
- bank(east)
- bank(west)
- bank(east)

### safe(\[west, east, west, east\])

Clause 6, line 27:

?farmer = west, ?wolf = east, ?cabbage = east

- bank(west)
- bank(east)
- bank(east)

### cross(\[west, east, west, east\], \[east, east, east, east\], goat)

Clause 10, line 55:

?a = west, ?b = east, ?w = east, ?c = east

- other(west, east)
- bank(east)
- bank(east)

### safe(\[east, east, east, east\])

Clause 6, line 27:

?farmer = east, ?wolf = east, ?cabbage = east

- bank(east)
- bank(east)
- bank(east)

### 7 = min(\[7, 7\])

Clause 206:

`A` = 7, `As` = \[7\], `V` = 7

- md:furthest(min, \[7\], 7, 7)

### question 1(7, \[goat, nothing, cabbage, goat, wolf, nothing, goat\])

Clause 15, line 88:

?crossings = 7, ?passengers = \[goat, nothing, cabbage, goat, wolf, nothing, goat\]

- solution(7, \[goat, nothing, cabbage, goat, wolf, nothing, goat\])

### solution(7, \[goat, nothing, cabbage, goat, wolf, nothing, goat\])

Clause 14, line 81:

?crossings = 7, ?seen = \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\], \[east, east, east, east\]\], ?passengers = \[goat, nothing, cabbage, goat, wolf, nothing, goat\], ?n = ?A, ?any = ?B, ?others = ?C, `List0` = \[7, 7\], `Total0` = 7

- plan(7, \[east, east, east, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\], \[east, east, east, east\]\], \[goat, nothing, cabbage, goat, wolf, nothing, goat\])
- every ?A for plan(?A, \[east, east, east, east\], ?B, ?C), ?n must be a number or a date: \[7, 7\]
- 7 = min(\[7, 7\])
- ?crossings must be a number
- 7 = 7

### plan(7, \[east, east, east, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\], \[east, east, east, east\]\], \[goat, nothing, cabbage, goat, wolf, nothing, goat\])

Clause 13, line 71:

?n = 6, ?from = \[west, east, west, east\], ?seen = \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\]\], ?taken = \[goat, nothing, cabbage, goat, wolf, nothing\], ?to = \[east, east, east, east\], ?passenger = goat, ?most = 8, ?next = 7, `Joined0` = \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\], \[east, east, east, east\]\], `Joined1` = \[goat, nothing, cabbage, goat, wolf, nothing, goat\]

- plan(6, \[west, east, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\]\], \[goat, nothing, cabbage, goat, wolf, nothing\])
- cross(\[west, east, west, east\], \[east, east, east, east\], goat)
- safe(\[east, east, east, east\])
- most(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- ?most must be a number or a date
- 7 \<= 8
- \[east, east, east, east\] not in \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\]\]
- \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\], \[east, east, east, east\]\] = (...\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\]\], \[east, east, east, east\])
- \[goat, nothing, cabbage, goat, wolf, nothing, goat\] = (...\[goat, nothing, cabbage, goat, wolf, nothing\], goat)

### plan(6, \[west, east, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\]\], \[goat, nothing, cabbage, goat, wolf, nothing\])

Clause 13, line 71:

?n = 5, ?from = \[east, east, west, east\], ?seen = \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\], ?taken = \[goat, nothing, cabbage, goat, wolf\], ?to = \[west, east, west, east\], ?passenger = nothing, ?most = 8, ?next = 6, `Joined0` = \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\]\], `Joined1` = \[goat, nothing, cabbage, goat, wolf, nothing\]

- plan(5, \[east, east, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\], \[goat, nothing, cabbage, goat, wolf\])
- cross(\[east, east, west, east\], \[west, east, west, east\], nothing)
- safe(\[west, east, west, east\])
- most(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 8
- \[west, east, west, east\] not in \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\]
- \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\]\] = (...\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\], \[west, east, west, east\])
- \[goat, nothing, cabbage, goat, wolf, nothing\] = (...\[goat, nothing, cabbage, goat, wolf\], nothing)

### plan(5, \[east, east, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\], \[goat, nothing, cabbage, goat, wolf\])

Clause 13, line 71:

?n = 4, ?from = \[west, west, west, east\], ?seen = \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\]\], ?taken = \[goat, nothing, cabbage, goat\], ?to = \[east, east, west, east\], ?passenger = wolf, ?most = 8, ?next = 5, `Joined0` = \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\], `Joined1` = \[goat, nothing, cabbage, goat, wolf\]

- plan(4, \[west, west, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\]\], \[goat, nothing, cabbage, goat\])
- cross(\[west, west, west, east\], \[east, east, west, east\], wolf)
- safe(\[east, east, west, east\])
- most(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 8
- \[east, east, west, east\] not in \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\]\]
- \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\] = (...\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\]\], \[east, east, west, east\])
- \[goat, nothing, cabbage, goat, wolf\] = (...\[goat, nothing, cabbage, goat\], wolf)

### plan(4, \[west, west, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\]\], \[goat, nothing, cabbage, goat\])

Clause 13, line 71:

?n = 3, ?from = \[east, west, east, east\], ?seen = \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\]\], ?taken = \[goat, nothing, cabbage\], ?to = \[west, west, west, east\], ?passenger = goat, ?most = 8, ?next = 4, `Joined0` = \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\]\], `Joined1` = \[goat, nothing, cabbage, goat\]

- plan(3, \[east, west, east, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\]\], \[goat, nothing, cabbage\])
- cross(\[east, west, east, east\], \[west, west, west, east\], goat)
- safe(\[west, west, west, east\])
- most(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 8
- \[west, west, west, east\] not in \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\]\]
- \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\]\] = (...\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\]\], \[west, west, west, east\])
- \[goat, nothing, cabbage, goat\] = (...\[goat, nothing, cabbage\], goat)

### plan(3, \[east, west, east, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\]\], \[goat, nothing, cabbage\])

Clause 13, line 71:

?n = 2, ?from = \[west, west, east, west\], ?seen = \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\]\], ?taken = \[goat, nothing\], ?to = \[east, west, east, east\], ?passenger = cabbage, ?most = 8, ?next = 3, `Joined0` = \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\]\], `Joined1` = \[goat, nothing, cabbage\]

- plan(2, \[west, west, east, west\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\]\], \[goat, nothing\])
- cross(\[west, west, east, west\], \[east, west, east, east\], cabbage)
- safe(\[east, west, east, east\])
- most(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 8
- \[east, west, east, east\] not in \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\]\]
- \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\]\] = (...\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\]\], \[east, west, east, east\])
- \[goat, nothing, cabbage\] = (...\[goat, nothing\], cabbage)

### cross(\[west, west, east, west\], \[east, west, east, east\], cabbage)

Clause 11, line 61:

?a = west, ?b = east, ?w = west, ?g = east

- other(west, east)
- bank(west)
- bank(east)

### safe(\[east, west, east, east\])

Clause 6, line 27:

?farmer = east, ?wolf = west, ?cabbage = east

- bank(east)
- bank(west)
- bank(east)

### cross(\[east, west, east, east\], \[west, west, west, east\], goat)

Clause 10, line 55:

?a = east, ?b = west, ?w = west, ?c = east

- other(east, west)
- bank(west)
- bank(east)

### safe(\[west, west, west, east\])

Clause 6, line 27:

?farmer = west, ?wolf = west, ?cabbage = east

- bank(west)
- bank(west)
- bank(east)

### cross(\[west, west, west, east\], \[east, east, west, east\], wolf)

Clause 9, line 49:

?a = west, ?b = east, ?g = west, ?c = east

- other(west, east)
- bank(west)
- bank(east)

### plan(6, \[west, west, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\]\], \[goat, nothing, wolf, goat, cabbage, wolf\])

Clause 13, line 71:

?n = 5, ?from = \[east, east, west, east\], ?seen = \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\], ?taken = \[goat, nothing, wolf, goat, cabbage\], ?to = \[west, west, west, east\], ?passenger = wolf, ?most = 8, ?next = 6, `Joined0` = \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\]\], `Joined1` = \[goat, nothing, wolf, goat, cabbage, wolf\]

- plan(5, \[east, east, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\], \[goat, nothing, wolf, goat, cabbage\])
- cross(\[east, east, west, east\], \[west, west, west, east\], wolf)
- safe(\[west, west, west, east\])
- most(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 8
- \[west, west, west, east\] not in \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\]
- \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\]\] = (...\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\], \[west, west, west, east\])
- \[goat, nothing, wolf, goat, cabbage, wolf\] = (...\[goat, nothing, wolf, goat, cabbage\], wolf)

### cross(\[east, east, west, east\], \[west, west, west, east\], wolf)

Clause 9, line 49:

?a = east, ?b = west, ?g = west, ?c = east

- other(east, west)
- bank(west)
- bank(east)

### plan(6, \[west, east, west, west\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\]\], \[goat, nothing, cabbage, goat, wolf, cabbage\])

Clause 13, line 71:

?n = 5, ?from = \[east, east, west, east\], ?seen = \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\], ?taken = \[goat, nothing, cabbage, goat, wolf\], ?to = \[west, east, west, west\], ?passenger = cabbage, ?most = 8, ?next = 6, `Joined0` = \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\]\], `Joined1` = \[goat, nothing, cabbage, goat, wolf, cabbage\]

- plan(5, \[east, east, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\], \[goat, nothing, cabbage, goat, wolf\])
- cross(\[east, east, west, east\], \[west, east, west, west\], cabbage)
- safe(\[west, east, west, west\])
- most(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 8
- \[west, east, west, west\] not in \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\]
- \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\]\] = (...\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\], \[west, east, west, west\])
- \[goat, nothing, cabbage, goat, wolf, cabbage\] = (...\[goat, nothing, cabbage, goat, wolf\], cabbage)

### cross(\[east, east, west, east\], \[west, east, west, west\], cabbage)

Clause 11, line 61:

?a = east, ?b = west, ?w = east, ?g = west

- other(east, west)
- bank(east)
- bank(west)

### plan(7, \[east, west, east, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\], \[east, west, east, east\]\], \[goat, nothing, wolf, goat, cabbage, wolf, goat\])

Clause 13, line 71:

?n = 6, ?from = \[west, west, west, east\], ?seen = \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\]\], ?taken = \[goat, nothing, wolf, goat, cabbage, wolf\], ?to = \[east, west, east, east\], ?passenger = goat, ?most = 8, ?next = 7, `Joined0` = \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\], \[east, west, east, east\]\], `Joined1` = \[goat, nothing, wolf, goat, cabbage, wolf, goat\]

- plan(6, \[west, west, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\]\], \[goat, nothing, wolf, goat, cabbage, wolf\])
- cross(\[west, west, west, east\], \[east, west, east, east\], goat)
- safe(\[east, west, east, east\])
- most(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- ?most must be a number or a date
- 7 \<= 8
- \[east, west, east, east\] not in \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\]\]
- \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\], \[east, west, east, east\]\] = (...\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\]\], \[east, west, east, east\])
- \[goat, nothing, wolf, goat, cabbage, wolf, goat\] = (...\[goat, nothing, wolf, goat, cabbage, wolf\], goat)

### cross(\[west, west, west, east\], \[east, west, east, east\], goat)

Clause 10, line 55:

?a = west, ?b = east, ?w = west, ?c = east

- other(west, east)
- bank(west)
- bank(east)

### plan(7, \[east, east, east, west\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\], \[east, east, east, west\]\], \[goat, nothing, cabbage, goat, wolf, cabbage, goat\])

Clause 13, line 71:

?n = 6, ?from = \[west, east, west, west\], ?seen = \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\]\], ?taken = \[goat, nothing, cabbage, goat, wolf, cabbage\], ?to = \[east, east, east, west\], ?passenger = goat, ?most = 8, ?next = 7, `Joined0` = \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\], \[east, east, east, west\]\], `Joined1` = \[goat, nothing, cabbage, goat, wolf, cabbage, goat\]

- plan(6, \[west, east, west, west\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\]\], \[goat, nothing, cabbage, goat, wolf, cabbage\])
- cross(\[west, east, west, west\], \[east, east, east, west\], goat)
- safe(\[east, east, east, west\])
- most(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- ?most must be a number or a date
- 7 \<= 8
- \[east, east, east, west\] not in \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\]\]
- \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\], \[east, east, east, west\]\] = (...\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\]\], \[east, east, east, west\])
- \[goat, nothing, cabbage, goat, wolf, cabbage, goat\] = (...\[goat, nothing, cabbage, goat, wolf, cabbage\], goat)

### cross(\[west, east, west, west\], \[east, east, east, west\], goat)

Clause 10, line 55:

?a = west, ?b = east, ?w = east, ?c = west

- other(west, east)
- bank(east)
- bank(west)

### cross(\[west, west, west, west\], \[east, west, west, west\], nothing)

Clause 8, line 42:

?a = west, ?b = east, ?w = west, ?g = west, ?c = west

- other(west, east)
- bank(west)
- bank(west)
- bank(west)

### cross(\[west, west, west, east\], \[east, west, west, east\], nothing)

Clause 8, line 42:

?a = west, ?b = east, ?w = west, ?g = west, ?c = east

- other(west, east)
- bank(west)
- bank(west)
- bank(east)

### cross(\[west, west, east, west\], \[east, west, east, west\], nothing)

Clause 8, line 42:

?a = west, ?b = east, ?w = west, ?g = east, ?c = west

- other(west, east)
- bank(west)
- bank(east)
- bank(west)

### cross(\[west, west, east, east\], \[east, west, east, east\], nothing)

Clause 8, line 42:

?a = west, ?b = east, ?w = west, ?g = east, ?c = east

- other(west, east)
- bank(west)
- bank(east)
- bank(east)

### cross(\[west, east, west, west\], \[east, east, west, west\], nothing)

Clause 8, line 42:

?a = west, ?b = east, ?w = east, ?g = west, ?c = west

- other(west, east)
- bank(east)
- bank(west)
- bank(west)

### cross(\[west, east, west, east\], \[east, east, west, east\], nothing)

Clause 8, line 42:

?a = west, ?b = east, ?w = east, ?g = west, ?c = east

- other(west, east)
- bank(east)
- bank(west)
- bank(east)

### cross(\[west, east, east, west\], \[east, east, east, west\], nothing)

Clause 8, line 42:

?a = west, ?b = east, ?w = east, ?g = east, ?c = west

- other(west, east)
- bank(east)
- bank(east)
- bank(west)

### cross(\[west, east, east, east\], \[east, east, east, east\], nothing)

Clause 8, line 42:

?a = west, ?b = east, ?w = east, ?g = east, ?c = east

- other(west, east)
- bank(east)
- bank(east)
- bank(east)

### cross(\[east, west, west, west\], \[west, west, west, west\], nothing)

Clause 8, line 42:

?a = east, ?b = west, ?w = west, ?g = west, ?c = west

- other(east, west)
- bank(west)
- bank(west)
- bank(west)

### cross(\[east, west, west, east\], \[west, west, west, east\], nothing)

Clause 8, line 42:

?a = east, ?b = west, ?w = west, ?g = west, ?c = east

- other(east, west)
- bank(west)
- bank(west)
- bank(east)

### cross(\[east, west, east, east\], \[west, west, east, east\], nothing)

Clause 8, line 42:

?a = east, ?b = west, ?w = west, ?g = east, ?c = east

- other(east, west)
- bank(west)
- bank(east)
- bank(east)

### cross(\[east, east, west, west\], \[west, east, west, west\], nothing)

Clause 8, line 42:

?a = east, ?b = west, ?w = east, ?g = west, ?c = west

- other(east, west)
- bank(east)
- bank(west)
- bank(west)

### cross(\[east, east, east, west\], \[west, east, east, west\], nothing)

Clause 8, line 42:

?a = east, ?b = west, ?w = east, ?g = east, ?c = west

- other(east, west)
- bank(east)
- bank(east)
- bank(west)

### cross(\[east, east, east, east\], \[west, east, east, east\], nothing)

Clause 8, line 42:

?a = east, ?b = west, ?w = east, ?g = east, ?c = east

- other(east, west)
- bank(east)
- bank(east)
- bank(east)

### cross(\[west, west, west, west\], \[east, east, west, west\], wolf)

Clause 9, line 49:

?a = west, ?b = east, ?g = west, ?c = west

- other(west, east)
- bank(west)
- bank(west)

### cross(\[west, west, east, east\], \[east, east, east, east\], wolf)

Clause 9, line 49:

?a = west, ?b = east, ?g = east, ?c = east

- other(west, east)
- bank(east)
- bank(east)

### cross(\[east, east, west, west\], \[west, west, west, west\], wolf)

Clause 9, line 49:

?a = east, ?b = west, ?g = west, ?c = west

- other(east, west)
- bank(west)
- bank(west)

### cross(\[east, east, east, west\], \[west, west, east, west\], wolf)

Clause 9, line 49:

?a = east, ?b = west, ?g = east, ?c = west

- other(east, west)
- bank(east)
- bank(west)

### cross(\[east, east, east, east\], \[west, west, east, east\], wolf)

Clause 9, line 49:

?a = east, ?b = west, ?g = east, ?c = east

- other(east, west)
- bank(east)
- bank(east)

### cross(\[east, west, east, west\], \[west, west, west, west\], goat)

Clause 10, line 55:

?a = east, ?b = west, ?w = west, ?c = west

- other(east, west)
- bank(west)
- bank(west)

### cross(\[east, east, east, east\], \[west, east, west, east\], goat)

Clause 10, line 55:

?a = east, ?b = west, ?w = east, ?c = east

- other(east, west)
- bank(east)
- bank(east)

### cross(\[west, west, west, west\], \[east, west, west, east\], cabbage)

Clause 11, line 61:

?a = west, ?b = east, ?w = west, ?g = west

- other(west, east)
- bank(west)
- bank(west)

### cross(\[west, east, east, west\], \[east, east, east, east\], cabbage)

Clause 11, line 61:

?a = west, ?b = east, ?w = east, ?g = east

- other(west, east)
- bank(east)
- bank(east)

### cross(\[east, west, west, east\], \[west, west, west, west\], cabbage)

Clause 11, line 61:

?a = east, ?b = west, ?w = west, ?g = west

- other(east, west)
- bank(west)
- bank(west)

### cross(\[east, west, east, east\], \[west, west, east, west\], cabbage)

Clause 11, line 61:

?a = east, ?b = west, ?w = west, ?g = east

- other(east, west)
- bank(west)
- bank(east)

### cross(\[east, east, east, east\], \[west, east, east, west\], cabbage)

Clause 11, line 61:

?a = east, ?b = west, ?w = east, ?g = east

- other(east, west)
- bank(east)
- bank(east)

### safe(\[west, west, west, west\])

Clause 6, line 27:

?farmer = west, ?wolf = west, ?cabbage = west

- bank(west)
- bank(west)
- bank(west)

### check 1 holds(7, \[goat, nothing, wolf, goat, cabbage, nothing, goat\])

Clause 17, line 94:

?crossings = 7, ?passengers = \[goat, nothing, wolf, goat, cabbage, nothing, goat\], ?most = 8, `Length0` = 7

- solution(7, \[goat, nothing, wolf, goat, cabbage, nothing, goat\])
- most(8)
- ?crossings must be a number
- mod(7, 2) = 1
- 7 = length(\[goat, nothing, wolf, goat, cabbage, nothing, goat\])
- 7 = 7
- wolf in \[goat, nothing, wolf, goat, cabbage, nothing, goat\]
- cabbage in \[goat, nothing, wolf, goat, cabbage, nothing, goat\]
- goat in \[goat, nothing, wolf, goat, cabbage, nothing, goat\]

### check 1 holds(7, \[goat, nothing, cabbage, goat, wolf, nothing, goat\])

Clause 17, line 94:

?crossings = 7, ?passengers = \[goat, nothing, cabbage, goat, wolf, nothing, goat\], ?most = 8, `Length0` = 7

- solution(7, \[goat, nothing, cabbage, goat, wolf, nothing, goat\])
- most(8)
- ?crossings must be a number
- mod(7, 2) = 1
- 7 = length(\[goat, nothing, cabbage, goat, wolf, nothing, goat\])
- 7 = 7
- wolf in \[goat, nothing, cabbage, goat, wolf, nothing, goat\]
- cabbage in \[goat, nothing, cabbage, goat, wolf, nothing, goat\]
- goat in \[goat, nothing, cabbage, goat, wolf, nothing, goat\]

## Derived facts

### question 1(?D, ?E)

- question 1(7, \[goat, nothing, wolf, goat, cabbage, nothing, goat\])
- question 1(7, \[goat, nothing, cabbage, goat, wolf, nothing, goat\])

### solution(?D, ?E)

- solution(7, \[goat, nothing, wolf, goat, cabbage, nothing, goat\])
- solution(7, \[goat, nothing, cabbage, goat, wolf, nothing, goat\])

### plan(?D, ?E, ?F, ?G)

- plan(0, \[west, west, west, west\], \[\[west, west, west, west\]\], "\[\]")
- plan(1, \[east, west, east, west\], \[\[west, west, west, west\], \[east, west, east, west\]\], \[goat\])
- plan(2, \[west, west, east, west\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\]\], \[goat, nothing\])
- plan(3, \[east, east, east, west\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\]\], \[goat, nothing, wolf\])
- plan(3, \[east, west, east, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\]\], \[goat, nothing, cabbage\])
- plan(4, \[west, east, west, west\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\]\], \[goat, nothing, wolf, goat\])
- plan(4, \[west, west, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\]\], \[goat, nothing, cabbage, goat\])
- plan(5, \[east, east, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\], \[goat, nothing, wolf, goat, cabbage\])
- plan(5, \[east, east, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\], \[goat, nothing, cabbage, goat, wolf\])
- plan(6, \[west, east, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\]\], \[goat, nothing, wolf, goat, cabbage, nothing\])
- plan(6, \[west, west, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\]\], \[goat, nothing, wolf, goat, cabbage, wolf\])
- plan(6, \[west, east, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\]\], \[goat, nothing, cabbage, goat, wolf, nothing\])
- plan(6, \[west, east, west, west\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\]\], \[goat, nothing, cabbage, goat, wolf, cabbage\])
- plan(7, \[east, east, east, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\], \[east, east, east, east\]\], \[goat, nothing, wolf, goat, cabbage, nothing, goat\])
- plan(7, \[east, west, east, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\], \[east, west, east, east\]\], \[goat, nothing, wolf, goat, cabbage, wolf, goat\])
- plan(7, \[east, east, east, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\], \[east, east, east, east\]\], \[goat, nothing, cabbage, goat, wolf, nothing, goat\])
- plan(7, \[east, east, east, west\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\], \[east, east, east, west\]\], \[goat, nothing, cabbage, goat, wolf, cabbage, goat\])

### cross(?D, ?E, ?F)

- cross(\[west, west, west, west\], \[east, west, west, west\], nothing)
- cross(\[west, west, west, east\], \[east, west, west, east\], nothing)
- cross(\[west, west, east, west\], \[east, west, east, west\], nothing)
- cross(\[west, west, east, east\], \[east, west, east, east\], nothing)
- cross(\[west, east, west, west\], \[east, east, west, west\], nothing)
- cross(\[west, east, west, east\], \[east, east, west, east\], nothing)
- cross(\[west, east, east, west\], \[east, east, east, west\], nothing)
- cross(\[west, east, east, east\], \[east, east, east, east\], nothing)
- cross(\[east, west, west, west\], \[west, west, west, west\], nothing)
- cross(\[east, west, west, east\], \[west, west, west, east\], nothing)
- cross(\[east, west, east, west\], \[west, west, east, west\], nothing)
- cross(\[east, west, east, east\], \[west, west, east, east\], nothing)
- cross(\[east, east, west, west\], \[west, east, west, west\], nothing)
- cross(\[east, east, west, east\], \[west, east, west, east\], nothing)
- cross(\[east, east, east, west\], \[west, east, east, west\], nothing)
- cross(\[east, east, east, east\], \[west, east, east, east\], nothing)
- cross(\[west, west, west, west\], \[east, east, west, west\], wolf)
- cross(\[west, west, west, east\], \[east, east, west, east\], wolf)
- cross(\[west, west, east, west\], \[east, east, east, west\], wolf)
- cross(\[west, west, east, east\], \[east, east, east, east\], wolf)
- cross(\[east, east, west, west\], \[west, west, west, west\], wolf)
- cross(\[east, east, west, east\], \[west, west, west, east\], wolf)
- cross(\[east, east, east, west\], \[west, west, east, west\], wolf)
- cross(\[east, east, east, east\], \[west, west, east, east\], wolf)
- cross(\[west, west, west, west\], \[east, west, east, west\], goat)
- cross(\[west, west, west, east\], \[east, west, east, east\], goat)
- cross(\[west, east, west, west\], \[east, east, east, west\], goat)
- cross(\[west, east, west, east\], \[east, east, east, east\], goat)
- cross(\[east, west, east, west\], \[west, west, west, west\], goat)
- cross(\[east, west, east, east\], \[west, west, west, east\], goat)
- cross(\[east, east, east, west\], \[west, east, west, west\], goat)
- cross(\[east, east, east, east\], \[west, east, west, east\], goat)
- cross(\[west, west, west, west\], \[east, west, west, east\], cabbage)
- cross(\[west, west, east, west\], \[east, west, east, east\], cabbage)
- cross(\[west, east, west, west\], \[east, east, west, east\], cabbage)
- cross(\[west, east, east, west\], \[east, east, east, east\], cabbage)
- cross(\[east, west, west, east\], \[west, west, west, west\], cabbage)
- cross(\[east, west, east, east\], \[west, west, east, west\], cabbage)
- cross(\[east, east, west, east\], \[west, east, west, west\], cabbage)
- cross(\[east, east, east, east\], \[west, east, east, west\], cabbage)

### safe(?D)

- safe(\[west, west, west, west\])
- safe(\[west, west, west, east\])
- safe(\[west, east, west, west\])
- safe(\[west, east, west, east\])
- safe(\[east, west, east, west\])
- safe(\[east, west, east, east\])
- safe(\[east, east, east, west\])
- safe(\[east, east, east, east\])
- safe(\[west, west, east, west\])
- safe(\[east, east, west, east\])

### check 1 holds(?D, ?E)

- check 1 holds(7, \[goat, nothing, wolf, goat, cabbage, nothing, goat\])
- check 1 holds(7, \[goat, nothing, cabbage, goat, wolf, nothing, goat\])

### check 1 fails(?D, ?E)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(7, \[goat, nothing, wolf, goat, cabbage, nothing, goat\])
- question 1(7, \[goat, nothing, cabbage, goat, wolf, nothing, goat\])

### solution(?C, ?D)

- solution(7, \[goat, nothing, wolf, goat, cabbage, nothing, goat\])
- solution(7, \[goat, nothing, cabbage, goat, wolf, nothing, goat\])

### plan(?E, \[east, east, east, east\], ?F, ?G)

- plan(7, \[east, east, east, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\], \[east, east, east, east\]\], \[goat, nothing, wolf, goat, cabbage, nothing, goat\])
- plan(7, \[east, east, east, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\], \[east, east, east, east\]\], \[goat, nothing, cabbage, goat, wolf, nothing, goat\])

### md:ordered(7)

Yes.

### md:number(7)

Yes.

### md:min(\[7, 7\], ?H)

- md:min(\[7, 7\], 7)

### md:compare(eq, 7, 7)

Yes.

### md:order(7, 7, ?I)

- md:order(7, 7, "=")

### md:srl\_compare(7, 7, ?J)

- md:srl\_compare(7, 7, "=")

### md:furthest(min, \[7\], 7, ?K)

- md:furthest(min, \[7\], 7, 7)

### md:run(min, \[7\], ?L, ?M)

No answers.

### md:further(min, 7, 7, ?N)

- md:further(min, 7, 7, 7)

### md:apply(min, \[7, 7\], ?O)

- md:apply(min, \[7, 7\], 7)

### md:calculate(min, \[7, 7\], ?P)

- md:calculate(min, \[7, 7\], 7)

### md:furthest(min, "\[\]", 7, ?Q)

- md:furthest(min, "\[\]", 7, 7)

### plan(?R, ?S, ?T, ?U)

- plan(0, \[west, west, west, west\], \[\[west, west, west, west\]\], "\[\]")
- plan(1, \[east, west, east, west\], \[\[west, west, west, west\], \[east, west, east, west\]\], \[goat\])
- plan(2, \[west, west, east, west\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\]\], \[goat, nothing\])
- plan(3, \[east, east, east, west\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\]\], \[goat, nothing, wolf\])
- plan(3, \[east, west, east, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\]\], \[goat, nothing, cabbage\])
- plan(4, \[west, east, west, west\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\]\], \[goat, nothing, wolf, goat\])
- plan(4, \[west, west, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\]\], \[goat, nothing, cabbage, goat\])
- plan(5, \[east, east, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\], \[goat, nothing, wolf, goat, cabbage\])
- plan(5, \[east, east, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\], \[goat, nothing, cabbage, goat, wolf\])
- plan(6, \[west, east, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\]\], \[goat, nothing, wolf, goat, cabbage, nothing\])
- plan(6, \[west, west, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\]\], \[goat, nothing, wolf, goat, cabbage, wolf\])
- plan(6, \[west, east, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\]\], \[goat, nothing, cabbage, goat, wolf, nothing\])
- plan(6, \[west, east, west, west\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\]\], \[goat, nothing, cabbage, goat, wolf, cabbage\])
- plan(7, \[east, east, east, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\], \[east, east, east, east\]\], \[goat, nothing, wolf, goat, cabbage, nothing, goat\])
- plan(7, \[east, west, east, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\], \[east, west, east, east\]\], \[goat, nothing, wolf, goat, cabbage, wolf, goat\])
- plan(7, \[east, east, east, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\], \[east, east, east, east\]\], \[goat, nothing, cabbage, goat, wolf, nothing, goat\])
- plan(7, \[east, east, east, west\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\], \[east, east, east, west\]\], \[goat, nothing, cabbage, goat, wolf, cabbage, goat\])

### cross(\[west, west, west, west\], ?V, ?W)

- cross(\[west, west, west, west\], \[east, west, west, west\], nothing)
- cross(\[west, west, west, west\], \[east, east, west, west\], wolf)
- cross(\[west, west, west, west\], \[east, west, east, west\], goat)
- cross(\[west, west, west, west\], \[east, west, west, east\], cabbage)

### safe(\[east, west, west, west\])

No.

### safe(\[east, east, west, west\])

No.

### safe(\[east, west, east, west\])

Yes.

### md:number(0)

Yes.

### md:is(?X, md:native(`add(0, 1)`, \[0\]))

- md:is(1, md:native(`add(0, 1)`, \[0\]))

### md:eval(md:native(`add(0, 1)`, \[0\]), ?Y)

- md:eval(md:native(`add(0, 1)`, \[0\]), 1)

### md:all\_native(\[0\])

Yes.

### md:ordered(8)

Yes.

### md:number(8)

Yes.

### md:compare(le, 1, 8)

Yes.

### md:order(1, 8, ?Z)

- md:order(1, 8, "\<")

### md:srl\_compare(1, 8, ?A1)

- md:srl\_compare(1, 8, "\<")

### md:in(\[east, west, east, west\], \[\[west, west, west, west\]\])

No.

### md:list(\[\[west, west, west, west\]\])

Yes.

### md:member(\[east, west, east, west\], \[\[west, west, west, west\]\])

No.

### md:member(\[east, west, east, west\], "\[\]")

No.

### md:join(\[`all([['west', 'west', 'west', 'west']])`, `one(['east', 'west', 'east', 'west'])`\], ?B1)

- md:join(\[`all([['west', 'west', 'west', 'west']])`, `one(['east', 'west', 'east', 'west'])`\], \[\[west, west, west, west\], \[east, west, east, west\]\])

### md:join(\[`one(['east', 'west', 'east', 'west'])`\], ?C1)

- md:join(\[`one(['east', 'west', 'east', 'west'])`\], \[\[east, west, east, west\]\])

### md:join("\[\]", ?D1)

- md:join("\[\]", "\[\]")

### md:append(\[\[west, west, west, west\]\], \[\[east, west, east, west\]\], ?E1)

- md:append(\[\[west, west, west, west\]\], \[\[east, west, east, west\]\], \[\[west, west, west, west\], \[east, west, east, west\]\])

### md:append("\[\]", \[\[east, west, east, west\]\], ?F1)

- md:append("\[\]", \[\[east, west, east, west\]\], \[\[east, west, east, west\]\])

### md:join(\[`all([])`, `one('goat')`\], ?G1)

- md:join(\[`all([])`, `one('goat')`\], \[goat\])

### md:list("\[\]")

Yes.

### md:join(\[`one('goat')`\], ?H1)

- md:join(\[`one('goat')`\], \[goat\])

### md:append("\[\]", \[goat\], ?I1)

- md:append("\[\]", \[goat\], \[goat\])

### safe(\[east, west, west, east\])

No.

### cross(\[east, west, east, west\], ?V, ?W)

- cross(\[east, west, east, west\], \[west, west, east, west\], nothing)
- cross(\[east, west, east, west\], \[west, west, west, west\], goat)

### safe(\[west, west, east, west\])

Yes.

### md:number(1)

Yes.

### md:is(?X, md:native(`add(1, 1)`, \[1\]))

- md:is(2, md:native(`add(1, 1)`, \[1\]))

### md:eval(md:native(`add(1, 1)`, \[1\]), ?J1)

- md:eval(md:native(`add(1, 1)`, \[1\]), 2)

### md:all\_native(\[1\])

Yes.

### md:compare(le, 2, 8)

Yes.

### md:order(2, 8, ?K1)

- md:order(2, 8, "\<")

### md:srl\_compare(2, 8, ?L1)

- md:srl\_compare(2, 8, "\<")

### md:in(\[west, west, east, west\], \[\[west, west, west, west\], \[east, west, east, west\]\])

No.

### md:list(\[\[west, west, west, west\], \[east, west, east, west\]\])

Yes.

### md:member(\[west, west, east, west\], \[\[west, west, west, west\], \[east, west, east, west\]\])

No.

### md:member(\[west, west, east, west\], \[\[east, west, east, west\]\])

No.

### md:member(\[west, west, east, west\], "\[\]")

No.

### md:join(\[`all([['west', 'west', 'west', 'west'], ['east', 'west', 'east', 'west']])`, `one(['west', 'west', 'east', 'west'])`\], ?B1)

- md:join(\[`all([['west', 'west', 'west', 'west'], ['east', 'west', 'east', 'west']])`, `one(['west', 'west', 'east', 'west'])`\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\]\])

### md:join(\[`one(['west', 'west', 'east', 'west'])`\], ?M1)

- md:join(\[`one(['west', 'west', 'east', 'west'])`\], \[\[west, west, east, west\]\])

### md:append(\[\[west, west, west, west\], \[east, west, east, west\]\], \[\[west, west, east, west\]\], ?N1)

- md:append(\[\[west, west, west, west\], \[east, west, east, west\]\], \[\[west, west, east, west\]\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\]\])

### md:append(\[\[east, west, east, west\]\], \[\[west, west, east, west\]\], ?O1)

- md:append(\[\[east, west, east, west\]\], \[\[west, west, east, west\]\], \[\[east, west, east, west\], \[west, west, east, west\]\])

### md:append("\[\]", \[\[west, west, east, west\]\], ?P1)

- md:append("\[\]", \[\[west, west, east, west\]\], \[\[west, west, east, west\]\])

### md:join(\[`all(['goat'])`, `one('nothing')`\], ?G1)

- md:join(\[`all(['goat'])`, `one('nothing')`\], \[goat, nothing\])

### md:list(\[goat\])

Yes.

### md:join(\[`one('nothing')`\], ?Q1)

- md:join(\[`one('nothing')`\], \[nothing\])

### md:append(\[goat\], \[nothing\], ?R1)

- md:append(\[goat\], \[nothing\], \[goat, nothing\])

### md:append("\[\]", \[nothing\], ?S1)

- md:append("\[\]", \[nothing\], \[nothing\])

### safe(\[west, west, west, west\])

Yes.

### md:in(\[west, west, west, west\], \[\[west, west, west, west\], \[east, west, east, west\]\])

Yes.

### md:member(\[west, west, west, west\], \[\[west, west, west, west\], \[east, west, east, west\]\])

Yes.

### md:member(\[west, west, west, west\], \[\[east, west, east, west\]\])

No.

### md:member(\[west, west, west, west\], "\[\]")

No.

### cross(\[west, west, east, west\], ?V, ?W)

- cross(\[west, west, east, west\], \[east, west, east, west\], nothing)
- cross(\[west, west, east, west\], \[east, east, east, west\], wolf)
- cross(\[west, west, east, west\], \[east, west, east, east\], cabbage)

### md:number(2)

Yes.

### md:is(?X, md:native(`add(2, 1)`, \[2\]))

- md:is(3, md:native(`add(2, 1)`, \[2\]))

### md:eval(md:native(`add(2, 1)`, \[2\]), ?T1)

- md:eval(md:native(`add(2, 1)`, \[2\]), 3)

### md:all\_native(\[2\])

Yes.

### md:compare(le, 3, 8)

Yes.

### md:order(3, 8, ?U1)

- md:order(3, 8, "\<")

### md:srl\_compare(3, 8, ?V1)

- md:srl\_compare(3, 8, "\<")

### md:in(\[east, west, east, west\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\]\])

Yes.

### md:list(\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\]\])

Yes.

### md:member(\[east, west, east, west\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\]\])

Yes.

### md:member(\[east, west, east, west\], \[\[east, west, east, west\], \[west, west, east, west\]\])

Yes.

### md:member(\[east, west, east, west\], \[\[west, west, east, west\]\])

No.

### safe(\[east, east, east, west\])

Yes.

### md:in(\[east, east, east, west\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\]\])

No.

### md:member(\[east, east, east, west\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\]\])

No.

### md:member(\[east, east, east, west\], \[\[east, west, east, west\], \[west, west, east, west\]\])

No.

### md:member(\[east, east, east, west\], \[\[west, west, east, west\]\])

No.

### md:member(\[east, east, east, west\], "\[\]")

No.

### md:join(\[`all([['west', 'west', 'west', 'west'], ['east', 'west', 'east', 'west'], ['west', 'west', 'east', 'west']])`, `one(['east', 'east', 'east', 'west'])`\], ?B1)

- md:join(\[`all([['west', 'west', 'west', 'west'], ['east', 'west', 'east', 'west'], ['west', 'west', 'east', 'west']])`, `one(['east', 'east', 'east', 'west'])`\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\]\])

### md:join(\[`one(['east', 'east', 'east', 'west'])`\], ?W1)

- md:join(\[`one(['east', 'east', 'east', 'west'])`\], \[\[east, east, east, west\]\])

### md:append(\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\]\], \[\[east, east, east, west\]\], ?X1)

- md:append(\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\]\], \[\[east, east, east, west\]\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\]\])

### md:append(\[\[east, west, east, west\], \[west, west, east, west\]\], \[\[east, east, east, west\]\], ?Y1)

- md:append(\[\[east, west, east, west\], \[west, west, east, west\]\], \[\[east, east, east, west\]\], \[\[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\]\])

### md:append(\[\[west, west, east, west\]\], \[\[east, east, east, west\]\], ?Z1)

- md:append(\[\[west, west, east, west\]\], \[\[east, east, east, west\]\], \[\[west, west, east, west\], \[east, east, east, west\]\])

### md:append("\[\]", \[\[east, east, east, west\]\], ?A2)

- md:append("\[\]", \[\[east, east, east, west\]\], \[\[east, east, east, west\]\])

### md:join(\[`all(['goat', 'nothing'])`, `one('wolf')`\], ?G1)

- md:join(\[`all(['goat', 'nothing'])`, `one('wolf')`\], \[goat, nothing, wolf\])

### md:list(\[goat, nothing\])

Yes.

### md:join(\[`one('wolf')`\], ?B2)

- md:join(\[`one('wolf')`\], \[wolf\])

### md:append(\[goat, nothing\], \[wolf\], ?C2)

- md:append(\[goat, nothing\], \[wolf\], \[goat, nothing, wolf\])

### md:append(\[nothing\], \[wolf\], ?D2)

- md:append(\[nothing\], \[wolf\], \[nothing, wolf\])

### md:append("\[\]", \[wolf\], ?E2)

- md:append("\[\]", \[wolf\], \[wolf\])

### safe(\[east, west, east, east\])

Yes.

### md:in(\[east, west, east, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\]\])

No.

### md:member(\[east, west, east, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\]\])

No.

### md:member(\[east, west, east, east\], \[\[east, west, east, west\], \[west, west, east, west\]\])

No.

### md:member(\[east, west, east, east\], \[\[west, west, east, west\]\])

No.

### md:member(\[east, west, east, east\], "\[\]")

No.

### md:join(\[`all([['west', 'west', 'west', 'west'], ['east', 'west', 'east', 'west'], ['west', 'west', 'east', 'west']])`, `one(['east', 'west', 'east', 'east'])`\], ?B1)

- md:join(\[`all([['west', 'west', 'west', 'west'], ['east', 'west', 'east', 'west'], ['west', 'west', 'east', 'west']])`, `one(['east', 'west', 'east', 'east'])`\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\]\])

### md:join(\[`one(['east', 'west', 'east', 'east'])`\], ?F2)

- md:join(\[`one(['east', 'west', 'east', 'east'])`\], \[\[east, west, east, east\]\])

### md:append(\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\]\], \[\[east, west, east, east\]\], ?G2)

- md:append(\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\]\], \[\[east, west, east, east\]\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\]\])

### md:append(\[\[east, west, east, west\], \[west, west, east, west\]\], \[\[east, west, east, east\]\], ?H2)

- md:append(\[\[east, west, east, west\], \[west, west, east, west\]\], \[\[east, west, east, east\]\], \[\[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\]\])

### md:append(\[\[west, west, east, west\]\], \[\[east, west, east, east\]\], ?I2)

- md:append(\[\[west, west, east, west\]\], \[\[east, west, east, east\]\], \[\[west, west, east, west\], \[east, west, east, east\]\])

### md:append("\[\]", \[\[east, west, east, east\]\], ?J2)

- md:append("\[\]", \[\[east, west, east, east\]\], \[\[east, west, east, east\]\])

### md:join(\[`all(['goat', 'nothing'])`, `one('cabbage')`\], ?G1)

- md:join(\[`all(['goat', 'nothing'])`, `one('cabbage')`\], \[goat, nothing, cabbage\])

### md:join(\[`one('cabbage')`\], ?K2)

- md:join(\[`one('cabbage')`\], \[cabbage\])

### md:append(\[goat, nothing\], \[cabbage\], ?L2)

- md:append(\[goat, nothing\], \[cabbage\], \[goat, nothing, cabbage\])

### md:append(\[nothing\], \[cabbage\], ?M2)

- md:append(\[nothing\], \[cabbage\], \[nothing, cabbage\])

### md:append("\[\]", \[cabbage\], ?N2)

- md:append("\[\]", \[cabbage\], \[cabbage\])

### cross(\[east, east, east, west\], ?V, ?W)

- cross(\[east, east, east, west\], \[west, east, east, west\], nothing)
- cross(\[east, east, east, west\], \[west, west, east, west\], wolf)
- cross(\[east, east, east, west\], \[west, east, west, west\], goat)

### safe(\[west, east, east, west\])

No.

### md:number(3)

Yes.

### md:is(?X, md:native(`add(3, 1)`, \[3\]))

- md:is(4, md:native(`add(3, 1)`, \[3\]))

### md:eval(md:native(`add(3, 1)`, \[3\]), ?O2)

- md:eval(md:native(`add(3, 1)`, \[3\]), 4)

### md:all\_native(\[3\])

Yes.

### md:compare(le, 4, 8)

Yes.

### md:order(4, 8, ?P2)

- md:order(4, 8, "\<")

### md:srl\_compare(4, 8, ?Q2)

- md:srl\_compare(4, 8, "\<")

### md:in(\[west, west, east, west\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\]\])

Yes.

### md:list(\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\]\])

Yes.

### md:member(\[west, west, east, west\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\]\])

Yes.

### md:member(\[west, west, east, west\], \[\[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\]\])

Yes.

### md:member(\[west, west, east, west\], \[\[west, west, east, west\], \[east, east, east, west\]\])

Yes.

### md:member(\[west, west, east, west\], \[\[east, east, east, west\]\])

No.

### safe(\[west, east, west, west\])

Yes.

### md:in(\[west, east, west, west\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\]\])

No.

### md:member(\[west, east, west, west\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\]\])

No.

### md:member(\[west, east, west, west\], \[\[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\]\])

No.

### md:member(\[west, east, west, west\], \[\[west, west, east, west\], \[east, east, east, west\]\])

No.

### md:member(\[west, east, west, west\], \[\[east, east, east, west\]\])

No.

### md:member(\[west, east, west, west\], "\[\]")

No.

### md:join(\[`all([['west', 'west', 'west', 'west'], ['east', 'west', 'east', 'west'], ['west', 'west', 'east', 'west'], ['east', 'east', 'east', 'west']])`, `one(['west', 'east', 'west', 'west'])`\], ?B1)

- md:join(\[`all([['west', 'west', 'west', 'west'], ['east', 'west', 'east', 'west'], ['west', 'west', 'east', 'west'], ['east', 'east', 'east', 'west']])`, `one(['west', 'east', 'west', 'west'])`\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\]\])

### md:join(\[`one(['west', 'east', 'west', 'west'])`\], ?R2)

- md:join(\[`one(['west', 'east', 'west', 'west'])`\], \[\[west, east, west, west\]\])

### md:append(\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\]\], \[\[west, east, west, west\]\], ?S2)

- md:append(\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\]\], \[\[west, east, west, west\]\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\]\])

### md:append(\[\[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\]\], \[\[west, east, west, west\]\], ?T2)

- md:append(\[\[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\]\], \[\[west, east, west, west\]\], \[\[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\]\])

### md:append(\[\[west, west, east, west\], \[east, east, east, west\]\], \[\[west, east, west, west\]\], ?U2)

- md:append(\[\[west, west, east, west\], \[east, east, east, west\]\], \[\[west, east, west, west\]\], \[\[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\]\])

### md:append(\[\[east, east, east, west\]\], \[\[west, east, west, west\]\], ?V2)

- md:append(\[\[east, east, east, west\]\], \[\[west, east, west, west\]\], \[\[east, east, east, west\], \[west, east, west, west\]\])

### md:append("\[\]", \[\[west, east, west, west\]\], ?W2)

- md:append("\[\]", \[\[west, east, west, west\]\], \[\[west, east, west, west\]\])

### md:join(\[`all(['goat', 'nothing', 'wolf'])`, `one('goat')`\], ?G1)

- md:join(\[`all(['goat', 'nothing', 'wolf'])`, `one('goat')`\], \[goat, nothing, wolf, goat\])

### md:list(\[goat, nothing, wolf\])

Yes.

### md:append(\[goat, nothing, wolf\], \[goat\], ?X2)

- md:append(\[goat, nothing, wolf\], \[goat\], \[goat, nothing, wolf, goat\])

### md:append(\[nothing, wolf\], \[goat\], ?Y2)

- md:append(\[nothing, wolf\], \[goat\], \[nothing, wolf, goat\])

### md:append(\[wolf\], \[goat\], ?Z2)

- md:append(\[wolf\], \[goat\], \[wolf, goat\])

### cross(\[east, west, east, east\], ?V, ?W)

- cross(\[east, west, east, east\], \[west, west, east, east\], nothing)
- cross(\[east, west, east, east\], \[west, west, west, east\], goat)
- cross(\[east, west, east, east\], \[west, west, east, west\], cabbage)

### safe(\[west, west, east, east\])

No.

### safe(\[west, west, west, east\])

Yes.

### md:in(\[west, west, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\]\])

No.

### md:list(\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\]\])

Yes.

### md:member(\[west, west, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\]\])

No.

### md:member(\[west, west, west, east\], \[\[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\]\])

No.

### md:member(\[west, west, west, east\], \[\[west, west, east, west\], \[east, west, east, east\]\])

No.

### md:member(\[west, west, west, east\], \[\[east, west, east, east\]\])

No.

### md:member(\[west, west, west, east\], "\[\]")

No.

### md:join(\[`all([['west', 'west', 'west', 'west'], ['east', 'west', 'east', 'west'], ['west', 'west', 'east', 'west'], ['east', 'west', 'east', 'east']])`, `one(['west', 'west', 'west', 'east'])`\], ?B1)

- md:join(\[`all([['west', 'west', 'west', 'west'], ['east', 'west', 'east', 'west'], ['west', 'west', 'east', 'west'], ['east', 'west', 'east', 'east']])`, `one(['west', 'west', 'west', 'east'])`\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\]\])

### md:join(\[`one(['west', 'west', 'west', 'east'])`\], ?A3)

- md:join(\[`one(['west', 'west', 'west', 'east'])`\], \[\[west, west, west, east\]\])

### md:append(\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\]\], \[\[west, west, west, east\]\], ?B3)

- md:append(\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\]\], \[\[west, west, west, east\]\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\]\])

### md:append(\[\[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\]\], \[\[west, west, west, east\]\], ?C3)

- md:append(\[\[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\]\], \[\[west, west, west, east\]\], \[\[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\]\])

### md:append(\[\[west, west, east, west\], \[east, west, east, east\]\], \[\[west, west, west, east\]\], ?D3)

- md:append(\[\[west, west, east, west\], \[east, west, east, east\]\], \[\[west, west, west, east\]\], \[\[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\]\])

### md:append(\[\[east, west, east, east\]\], \[\[west, west, west, east\]\], ?E3)

- md:append(\[\[east, west, east, east\]\], \[\[west, west, west, east\]\], \[\[east, west, east, east\], \[west, west, west, east\]\])

### md:append("\[\]", \[\[west, west, west, east\]\], ?F3)

- md:append("\[\]", \[\[west, west, west, east\]\], \[\[west, west, west, east\]\])

### md:join(\[`all(['goat', 'nothing', 'cabbage'])`, `one('goat')`\], ?G1)

- md:join(\[`all(['goat', 'nothing', 'cabbage'])`, `one('goat')`\], \[goat, nothing, cabbage, goat\])

### md:list(\[goat, nothing, cabbage\])

Yes.

### md:append(\[goat, nothing, cabbage\], \[goat\], ?G3)

- md:append(\[goat, nothing, cabbage\], \[goat\], \[goat, nothing, cabbage, goat\])

### md:append(\[nothing, cabbage\], \[goat\], ?H3)

- md:append(\[nothing, cabbage\], \[goat\], \[nothing, cabbage, goat\])

### md:append(\[cabbage\], \[goat\], ?I3)

- md:append(\[cabbage\], \[goat\], \[cabbage, goat\])

### md:in(\[west, west, east, west\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\]\])

Yes.

### md:member(\[west, west, east, west\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\]\])

Yes.

### md:member(\[west, west, east, west\], \[\[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\]\])

Yes.

### md:member(\[west, west, east, west\], \[\[west, west, east, west\], \[east, west, east, east\]\])

Yes.

### md:member(\[west, west, east, west\], \[\[east, west, east, east\]\])

No.

### cross(\[west, east, west, west\], ?V, ?W)

- cross(\[west, east, west, west\], \[east, east, west, west\], nothing)
- cross(\[west, east, west, west\], \[east, east, east, west\], goat)
- cross(\[west, east, west, west\], \[east, east, west, east\], cabbage)

### md:number(4)

Yes.

### md:is(?X, md:native(`add(4, 1)`, \[4\]))

- md:is(5, md:native(`add(4, 1)`, \[4\]))

### md:eval(md:native(`add(4, 1)`, \[4\]), ?J3)

- md:eval(md:native(`add(4, 1)`, \[4\]), 5)

### md:all\_native(\[4\])

Yes.

### md:compare(le, 5, 8)

Yes.

### md:order(5, 8, ?K3)

- md:order(5, 8, "\<")

### md:srl\_compare(5, 8, ?L3)

- md:srl\_compare(5, 8, "\<")

### md:in(\[east, east, east, west\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\]\])

Yes.

### md:list(\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\]\])

Yes.

### md:member(\[east, east, east, west\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\]\])

Yes.

### md:member(\[east, east, east, west\], \[\[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\]\])

Yes.

### md:member(\[east, east, east, west\], \[\[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\]\])

Yes.

### md:member(\[east, east, east, west\], \[\[east, east, east, west\], \[west, east, west, west\]\])

Yes.

### md:member(\[east, east, east, west\], \[\[west, east, west, west\]\])

No.

### safe(\[east, east, west, east\])

Yes.

### md:in(\[east, east, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\]\])

No.

### md:member(\[east, east, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\]\])

No.

### md:member(\[east, east, west, east\], \[\[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\]\])

No.

### md:member(\[east, east, west, east\], \[\[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\]\])

No.

### md:member(\[east, east, west, east\], \[\[east, east, east, west\], \[west, east, west, west\]\])

No.

### md:member(\[east, east, west, east\], \[\[west, east, west, west\]\])

No.

### md:member(\[east, east, west, east\], "\[\]")

No.

### md:join(\[`all([['west', 'west', 'west', 'west'], ['east', 'west', 'east', 'west'], ['west', 'west', 'east', 'west'], ['east', 'east', 'east', 'west'], ['west', 'east', 'west', 'west']])`, `one(['east', 'east', 'west', 'east'])`\], ?B1)

- md:join(\[`all([['west', 'west', 'west', 'west'], ['east', 'west', 'east', 'west'], ['west', 'west', 'east', 'west'], ['east', 'east', 'east', 'west'], ['west', 'east', 'west', 'west']])`, `one(['east', 'east', 'west', 'east'])`\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\])

### md:join(\[`one(['east', 'east', 'west', 'east'])`\], ?M3)

- md:join(\[`one(['east', 'east', 'west', 'east'])`\], \[\[east, east, west, east\]\])

### md:append(\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\]\], \[\[east, east, west, east\]\], ?N3)

- md:append(\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\]\], \[\[east, east, west, east\]\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\])

### md:append(\[\[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\]\], \[\[east, east, west, east\]\], ?O3)

- md:append(\[\[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\]\], \[\[east, east, west, east\]\], \[\[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\])

### md:append(\[\[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\]\], \[\[east, east, west, east\]\], ?P3)

- md:append(\[\[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\]\], \[\[east, east, west, east\]\], \[\[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\])

### md:append(\[\[east, east, east, west\], \[west, east, west, west\]\], \[\[east, east, west, east\]\], ?Q3)

- md:append(\[\[east, east, east, west\], \[west, east, west, west\]\], \[\[east, east, west, east\]\], \[\[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\])

### md:append(\[\[west, east, west, west\]\], \[\[east, east, west, east\]\], ?R3)

- md:append(\[\[west, east, west, west\]\], \[\[east, east, west, east\]\], \[\[west, east, west, west\], \[east, east, west, east\]\])

### md:append("\[\]", \[\[east, east, west, east\]\], ?S3)

- md:append("\[\]", \[\[east, east, west, east\]\], \[\[east, east, west, east\]\])

### md:join(\[`all(['goat', 'nothing', 'wolf', 'goat'])`, `one('cabbage')`\], ?G1)

- md:join(\[`all(['goat', 'nothing', 'wolf', 'goat'])`, `one('cabbage')`\], \[goat, nothing, wolf, goat, cabbage\])

### md:list(\[goat, nothing, wolf, goat\])

Yes.

### md:append(\[goat, nothing, wolf, goat\], \[cabbage\], ?T3)

- md:append(\[goat, nothing, wolf, goat\], \[cabbage\], \[goat, nothing, wolf, goat, cabbage\])

### md:append(\[nothing, wolf, goat\], \[cabbage\], ?U3)

- md:append(\[nothing, wolf, goat\], \[cabbage\], \[nothing, wolf, goat, cabbage\])

### md:append(\[wolf, goat\], \[cabbage\], ?V3)

- md:append(\[wolf, goat\], \[cabbage\], \[wolf, goat, cabbage\])

### md:append(\[goat\], \[cabbage\], ?W3)

- md:append(\[goat\], \[cabbage\], \[goat, cabbage\])

### cross(\[west, west, west, east\], ?V, ?W)

- cross(\[west, west, west, east\], \[east, west, west, east\], nothing)
- cross(\[west, west, west, east\], \[east, east, west, east\], wolf)
- cross(\[west, west, west, east\], \[east, west, east, east\], goat)

### md:in(\[east, east, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\]\])

No.

### md:list(\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\]\])

Yes.

### md:member(\[east, east, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\]\])

No.

### md:member(\[east, east, west, east\], \[\[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\]\])

No.

### md:member(\[east, east, west, east\], \[\[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\]\])

No.

### md:member(\[east, east, west, east\], \[\[east, west, east, east\], \[west, west, west, east\]\])

No.

### md:member(\[east, east, west, east\], \[\[west, west, west, east\]\])

No.

### md:join(\[`all([['west', 'west', 'west', 'west'], ['east', 'west', 'east', 'west'], ['west', 'west', 'east', 'west'], ['east', 'west', 'east', 'east'], ['west', 'west', 'west', 'east']])`, `one(['east', 'east', 'west', 'east'])`\], ?B1)

- md:join(\[`all([['west', 'west', 'west', 'west'], ['east', 'west', 'east', 'west'], ['west', 'west', 'east', 'west'], ['east', 'west', 'east', 'east'], ['west', 'west', 'west', 'east']])`, `one(['east', 'east', 'west', 'east'])`\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\])

### md:append(\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\]\], \[\[east, east, west, east\]\], ?X3)

- md:append(\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\]\], \[\[east, east, west, east\]\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\])

### md:append(\[\[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\]\], \[\[east, east, west, east\]\], ?Y3)

- md:append(\[\[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\]\], \[\[east, east, west, east\]\], \[\[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\])

### md:append(\[\[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\]\], \[\[east, east, west, east\]\], ?Z3)

- md:append(\[\[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\]\], \[\[east, east, west, east\]\], \[\[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\])

### md:append(\[\[east, west, east, east\], \[west, west, west, east\]\], \[\[east, east, west, east\]\], ?A4)

- md:append(\[\[east, west, east, east\], \[west, west, west, east\]\], \[\[east, east, west, east\]\], \[\[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\])

### md:append(\[\[west, west, west, east\]\], \[\[east, east, west, east\]\], ?B4)

- md:append(\[\[west, west, west, east\]\], \[\[east, east, west, east\]\], \[\[west, west, west, east\], \[east, east, west, east\]\])

### md:join(\[`all(['goat', 'nothing', 'cabbage', 'goat'])`, `one('wolf')`\], ?G1)

- md:join(\[`all(['goat', 'nothing', 'cabbage', 'goat'])`, `one('wolf')`\], \[goat, nothing, cabbage, goat, wolf\])

### md:list(\[goat, nothing, cabbage, goat\])

Yes.

### md:append(\[goat, nothing, cabbage, goat\], \[wolf\], ?C4)

- md:append(\[goat, nothing, cabbage, goat\], \[wolf\], \[goat, nothing, cabbage, goat, wolf\])

### md:append(\[nothing, cabbage, goat\], \[wolf\], ?D4)

- md:append(\[nothing, cabbage, goat\], \[wolf\], \[nothing, cabbage, goat, wolf\])

### md:append(\[cabbage, goat\], \[wolf\], ?E4)

- md:append(\[cabbage, goat\], \[wolf\], \[cabbage, goat, wolf\])

### md:append(\[goat\], \[wolf\], ?F4)

- md:append(\[goat\], \[wolf\], \[goat, wolf\])

### md:in(\[east, west, east, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\]\])

Yes.

### md:member(\[east, west, east, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\]\])

Yes.

### md:member(\[east, west, east, east\], \[\[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\]\])

Yes.

### md:member(\[east, west, east, east\], \[\[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\]\])

Yes.

### md:member(\[east, west, east, east\], \[\[east, west, east, east\], \[west, west, west, east\]\])

Yes.

### md:member(\[east, west, east, east\], \[\[west, west, west, east\]\])

No.

### cross(\[east, east, west, east\], ?V, ?W)

- cross(\[east, east, west, east\], \[west, east, west, east\], nothing)
- cross(\[east, east, west, east\], \[west, west, west, east\], wolf)
- cross(\[east, east, west, east\], \[west, east, west, west\], cabbage)

### safe(\[west, east, west, east\])

Yes.

### md:number(5)

Yes.

### md:is(?X, md:native(`add(5, 1)`, \[5\]))

- md:is(6, md:native(`add(5, 1)`, \[5\]))

### md:eval(md:native(`add(5, 1)`, \[5\]), ?G4)

- md:eval(md:native(`add(5, 1)`, \[5\]), 6)

### md:all\_native(\[5\])

Yes.

### md:compare(le, 6, 8)

Yes.

### md:order(6, 8, ?H4)

- md:order(6, 8, "\<")

### md:srl\_compare(6, 8, ?I4)

- md:srl\_compare(6, 8, "\<")

### md:in(\[west, east, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\])

No.

### md:list(\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\])

Yes.

### md:member(\[west, east, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\])

No.

### md:member(\[west, east, west, east\], \[\[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\])

No.

### md:member(\[west, east, west, east\], \[\[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\])

No.

### md:member(\[west, east, west, east\], \[\[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\])

No.

### md:member(\[west, east, west, east\], \[\[west, east, west, west\], \[east, east, west, east\]\])

No.

### md:member(\[west, east, west, east\], \[\[east, east, west, east\]\])

No.

### md:member(\[west, east, west, east\], "\[\]")

No.

### md:join(\[`all([['west', 'west', 'west', 'west'], ['east', 'west', 'east', 'west'], ['west', 'west', 'east', 'west'], ['east', 'east', 'east', 'west'], ['west', 'east', 'west', 'west'], ['east', 'east', 'west', 'east']])`, `one(['west', 'east', 'west', 'east'])`\], ?B1)

- md:join(\[`all([['west', 'west', 'west', 'west'], ['east', 'west', 'east', 'west'], ['west', 'west', 'east', 'west'], ['east', 'east', 'east', 'west'], ['west', 'east', 'west', 'west'], ['east', 'east', 'west', 'east']])`, `one(['west', 'east', 'west', 'east'])`\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\]\])

### md:join(\[`one(['west', 'east', 'west', 'east'])`\], ?J4)

- md:join(\[`one(['west', 'east', 'west', 'east'])`\], \[\[west, east, west, east\]\])

### md:append(\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\], \[\[west, east, west, east\]\], ?K4)

- md:append(\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\], \[\[west, east, west, east\]\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\]\])

### md:append(\[\[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\], \[\[west, east, west, east\]\], ?L4)

- md:append(\[\[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\], \[\[west, east, west, east\]\], \[\[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\]\])

### md:append(\[\[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\], \[\[west, east, west, east\]\], ?M4)

- md:append(\[\[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\], \[\[west, east, west, east\]\], \[\[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\]\])

### md:append(\[\[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\], \[\[west, east, west, east\]\], ?N4)

- md:append(\[\[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\], \[\[west, east, west, east\]\], \[\[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\]\])

### md:append(\[\[west, east, west, west\], \[east, east, west, east\]\], \[\[west, east, west, east\]\], ?O4)

- md:append(\[\[west, east, west, west\], \[east, east, west, east\]\], \[\[west, east, west, east\]\], \[\[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\]\])

### md:append(\[\[east, east, west, east\]\], \[\[west, east, west, east\]\], ?P4)

- md:append(\[\[east, east, west, east\]\], \[\[west, east, west, east\]\], \[\[east, east, west, east\], \[west, east, west, east\]\])

### md:append("\[\]", \[\[west, east, west, east\]\], ?Q4)

- md:append("\[\]", \[\[west, east, west, east\]\], \[\[west, east, west, east\]\])

### md:join(\[`all(['goat', 'nothing', 'wolf', 'goat', 'cabbage'])`, `one('nothing')`\], ?G1)

- md:join(\[`all(['goat', 'nothing', 'wolf', 'goat', 'cabbage'])`, `one('nothing')`\], \[goat, nothing, wolf, goat, cabbage, nothing\])

### md:list(\[goat, nothing, wolf, goat, cabbage\])

Yes.

### md:append(\[goat, nothing, wolf, goat, cabbage\], \[nothing\], ?R4)

- md:append(\[goat, nothing, wolf, goat, cabbage\], \[nothing\], \[goat, nothing, wolf, goat, cabbage, nothing\])

### md:append(\[nothing, wolf, goat, cabbage\], \[nothing\], ?S4)

- md:append(\[nothing, wolf, goat, cabbage\], \[nothing\], \[nothing, wolf, goat, cabbage, nothing\])

### md:append(\[wolf, goat, cabbage\], \[nothing\], ?T4)

- md:append(\[wolf, goat, cabbage\], \[nothing\], \[wolf, goat, cabbage, nothing\])

### md:append(\[goat, cabbage\], \[nothing\], ?U4)

- md:append(\[goat, cabbage\], \[nothing\], \[goat, cabbage, nothing\])

### md:append(\[cabbage\], \[nothing\], ?V4)

- md:append(\[cabbage\], \[nothing\], \[cabbage, nothing\])

### md:in(\[west, west, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\])

No.

### md:member(\[west, west, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\])

No.

### md:member(\[west, west, west, east\], \[\[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\])

No.

### md:member(\[west, west, west, east\], \[\[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\])

No.

### md:member(\[west, west, west, east\], \[\[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\])

No.

### md:member(\[west, west, west, east\], \[\[west, east, west, west\], \[east, east, west, east\]\])

No.

### md:member(\[west, west, west, east\], \[\[east, east, west, east\]\])

No.

### md:join(\[`all([['west', 'west', 'west', 'west'], ['east', 'west', 'east', 'west'], ['west', 'west', 'east', 'west'], ['east', 'east', 'east', 'west'], ['west', 'east', 'west', 'west'], ['east', 'east', 'west', 'east']])`, `one(['west', 'west', 'west', 'east'])`\], ?B1)

- md:join(\[`all([['west', 'west', 'west', 'west'], ['east', 'west', 'east', 'west'], ['west', 'west', 'east', 'west'], ['east', 'east', 'east', 'west'], ['west', 'east', 'west', 'west'], ['east', 'east', 'west', 'east']])`, `one(['west', 'west', 'west', 'east'])`\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\]\])

### md:append(\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\], \[\[west, west, west, east\]\], ?W4)

- md:append(\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\], \[\[west, west, west, east\]\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\]\])

### md:append(\[\[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\], \[\[west, west, west, east\]\], ?X4)

- md:append(\[\[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\], \[\[west, west, west, east\]\], \[\[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\]\])

### md:append(\[\[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\], \[\[west, west, west, east\]\], ?Y4)

- md:append(\[\[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\], \[\[west, west, west, east\]\], \[\[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\]\])

### md:append(\[\[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\], \[\[west, west, west, east\]\], ?Z4)

- md:append(\[\[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\], \[\[west, west, west, east\]\], \[\[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\]\])

### md:append(\[\[west, east, west, west\], \[east, east, west, east\]\], \[\[west, west, west, east\]\], ?A5)

- md:append(\[\[west, east, west, west\], \[east, east, west, east\]\], \[\[west, west, west, east\]\], \[\[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\]\])

### md:append(\[\[east, east, west, east\]\], \[\[west, west, west, east\]\], ?B5)

- md:append(\[\[east, east, west, east\]\], \[\[west, west, west, east\]\], \[\[east, east, west, east\], \[west, west, west, east\]\])

### md:join(\[`all(['goat', 'nothing', 'wolf', 'goat', 'cabbage'])`, `one('wolf')`\], ?G1)

- md:join(\[`all(['goat', 'nothing', 'wolf', 'goat', 'cabbage'])`, `one('wolf')`\], \[goat, nothing, wolf, goat, cabbage, wolf\])

### md:append(\[goat, nothing, wolf, goat, cabbage\], \[wolf\], ?C5)

- md:append(\[goat, nothing, wolf, goat, cabbage\], \[wolf\], \[goat, nothing, wolf, goat, cabbage, wolf\])

### md:append(\[nothing, wolf, goat, cabbage\], \[wolf\], ?D5)

- md:append(\[nothing, wolf, goat, cabbage\], \[wolf\], \[nothing, wolf, goat, cabbage, wolf\])

### md:append(\[wolf, goat, cabbage\], \[wolf\], ?E5)

- md:append(\[wolf, goat, cabbage\], \[wolf\], \[wolf, goat, cabbage, wolf\])

### md:append(\[goat, cabbage\], \[wolf\], ?F5)

- md:append(\[goat, cabbage\], \[wolf\], \[goat, cabbage, wolf\])

### md:append(\[cabbage\], \[wolf\], ?G5)

- md:append(\[cabbage\], \[wolf\], \[cabbage, wolf\])

### md:in(\[west, east, west, west\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\])

Yes.

### md:member(\[west, east, west, west\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\])

Yes.

### md:member(\[west, east, west, west\], \[\[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\])

Yes.

### md:member(\[west, east, west, west\], \[\[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\])

Yes.

### md:member(\[west, east, west, west\], \[\[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\]\])

Yes.

### md:member(\[west, east, west, west\], \[\[west, east, west, west\], \[east, east, west, east\]\])

Yes.

### md:member(\[west, east, west, west\], \[\[east, east, west, east\]\])

No.

### md:in(\[west, east, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\])

No.

### md:list(\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\])

Yes.

### md:member(\[west, east, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\])

No.

### md:member(\[west, east, west, east\], \[\[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\])

No.

### md:member(\[west, east, west, east\], \[\[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\])

No.

### md:member(\[west, east, west, east\], \[\[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\])

No.

### md:member(\[west, east, west, east\], \[\[west, west, west, east\], \[east, east, west, east\]\])

No.

### md:join(\[`all([['west', 'west', 'west', 'west'], ['east', 'west', 'east', 'west'], ['west', 'west', 'east', 'west'], ['east', 'west', 'east', 'east'], ['west', 'west', 'west', 'east'], ['east', 'east', 'west', 'east']])`, `one(['west', 'east', 'west', 'east'])`\], ?B1)

- md:join(\[`all([['west', 'west', 'west', 'west'], ['east', 'west', 'east', 'west'], ['west', 'west', 'east', 'west'], ['east', 'west', 'east', 'east'], ['west', 'west', 'west', 'east'], ['east', 'east', 'west', 'east']])`, `one(['west', 'east', 'west', 'east'])`\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\]\])

### md:append(\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\], \[\[west, east, west, east\]\], ?H5)

- md:append(\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\], \[\[west, east, west, east\]\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\]\])

### md:append(\[\[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\], \[\[west, east, west, east\]\], ?I5)

- md:append(\[\[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\], \[\[west, east, west, east\]\], \[\[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\]\])

### md:append(\[\[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\], \[\[west, east, west, east\]\], ?J5)

- md:append(\[\[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\], \[\[west, east, west, east\]\], \[\[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\]\])

### md:append(\[\[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\], \[\[west, east, west, east\]\], ?K5)

- md:append(\[\[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\], \[\[west, east, west, east\]\], \[\[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\]\])

### md:append(\[\[west, west, west, east\], \[east, east, west, east\]\], \[\[west, east, west, east\]\], ?L5)

- md:append(\[\[west, west, west, east\], \[east, east, west, east\]\], \[\[west, east, west, east\]\], \[\[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\]\])

### md:join(\[`all(['goat', 'nothing', 'cabbage', 'goat', 'wolf'])`, `one('nothing')`\], ?G1)

- md:join(\[`all(['goat', 'nothing', 'cabbage', 'goat', 'wolf'])`, `one('nothing')`\], \[goat, nothing, cabbage, goat, wolf, nothing\])

### md:list(\[goat, nothing, cabbage, goat, wolf\])

Yes.

### md:append(\[goat, nothing, cabbage, goat, wolf\], \[nothing\], ?M5)

- md:append(\[goat, nothing, cabbage, goat, wolf\], \[nothing\], \[goat, nothing, cabbage, goat, wolf, nothing\])

### md:append(\[nothing, cabbage, goat, wolf\], \[nothing\], ?N5)

- md:append(\[nothing, cabbage, goat, wolf\], \[nothing\], \[nothing, cabbage, goat, wolf, nothing\])

### md:append(\[cabbage, goat, wolf\], \[nothing\], ?O5)

- md:append(\[cabbage, goat, wolf\], \[nothing\], \[cabbage, goat, wolf, nothing\])

### md:append(\[goat, wolf\], \[nothing\], ?P5)

- md:append(\[goat, wolf\], \[nothing\], \[goat, wolf, nothing\])

### md:append(\[wolf\], \[nothing\], ?Q5)

- md:append(\[wolf\], \[nothing\], \[wolf, nothing\])

### md:in(\[west, west, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\])

Yes.

### md:member(\[west, west, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\])

Yes.

### md:member(\[west, west, west, east\], \[\[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\])

Yes.

### md:member(\[west, west, west, east\], \[\[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\])

Yes.

### md:member(\[west, west, west, east\], \[\[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\])

Yes.

### md:member(\[west, west, west, east\], \[\[west, west, west, east\], \[east, east, west, east\]\])

Yes.

### md:in(\[west, east, west, west\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\])

No.

### md:member(\[west, east, west, west\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\])

No.

### md:member(\[west, east, west, west\], \[\[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\])

No.

### md:member(\[west, east, west, west\], \[\[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\])

No.

### md:member(\[west, east, west, west\], \[\[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\])

No.

### md:member(\[west, east, west, west\], \[\[west, west, west, east\], \[east, east, west, east\]\])

No.

### md:join(\[`all([['west', 'west', 'west', 'west'], ['east', 'west', 'east', 'west'], ['west', 'west', 'east', 'west'], ['east', 'west', 'east', 'east'], ['west', 'west', 'west', 'east'], ['east', 'east', 'west', 'east']])`, `one(['west', 'east', 'west', 'west'])`\], ?B1)

- md:join(\[`all([['west', 'west', 'west', 'west'], ['east', 'west', 'east', 'west'], ['west', 'west', 'east', 'west'], ['east', 'west', 'east', 'east'], ['west', 'west', 'west', 'east'], ['east', 'east', 'west', 'east']])`, `one(['west', 'east', 'west', 'west'])`\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\]\])

### md:append(\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\], \[\[west, east, west, west\]\], ?R5)

- md:append(\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\], \[\[west, east, west, west\]\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\]\])

### md:append(\[\[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\], \[\[west, east, west, west\]\], ?S5)

- md:append(\[\[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\], \[\[west, east, west, west\]\], \[\[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\]\])

### md:append(\[\[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\], \[\[west, east, west, west\]\], ?T5)

- md:append(\[\[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\], \[\[west, east, west, west\]\], \[\[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\]\])

### md:append(\[\[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\], \[\[west, east, west, west\]\], ?U5)

- md:append(\[\[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\]\], \[\[west, east, west, west\]\], \[\[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\]\])

### md:append(\[\[west, west, west, east\], \[east, east, west, east\]\], \[\[west, east, west, west\]\], ?V5)

- md:append(\[\[west, west, west, east\], \[east, east, west, east\]\], \[\[west, east, west, west\]\], \[\[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\]\])

### md:append(\[\[east, east, west, east\]\], \[\[west, east, west, west\]\], ?W5)

- md:append(\[\[east, east, west, east\]\], \[\[west, east, west, west\]\], \[\[east, east, west, east\], \[west, east, west, west\]\])

### md:join(\[`all(['goat', 'nothing', 'cabbage', 'goat', 'wolf'])`, `one('cabbage')`\], ?G1)

- md:join(\[`all(['goat', 'nothing', 'cabbage', 'goat', 'wolf'])`, `one('cabbage')`\], \[goat, nothing, cabbage, goat, wolf, cabbage\])

### md:append(\[goat, nothing, cabbage, goat, wolf\], \[cabbage\], ?X5)

- md:append(\[goat, nothing, cabbage, goat, wolf\], \[cabbage\], \[goat, nothing, cabbage, goat, wolf, cabbage\])

### md:append(\[nothing, cabbage, goat, wolf\], \[cabbage\], ?Y5)

- md:append(\[nothing, cabbage, goat, wolf\], \[cabbage\], \[nothing, cabbage, goat, wolf, cabbage\])

### md:append(\[cabbage, goat, wolf\], \[cabbage\], ?Z5)

- md:append(\[cabbage, goat, wolf\], \[cabbage\], \[cabbage, goat, wolf, cabbage\])

### md:append(\[goat, wolf\], \[cabbage\], ?A6)

- md:append(\[goat, wolf\], \[cabbage\], \[goat, wolf, cabbage\])

### md:append(\[wolf\], \[cabbage\], ?B6)

- md:append(\[wolf\], \[cabbage\], \[wolf, cabbage\])

### cross(\[west, east, west, east\], ?V, ?W)

- cross(\[west, east, west, east\], \[east, east, west, east\], nothing)
- cross(\[west, east, west, east\], \[east, east, east, east\], goat)

### md:number(6)

Yes.

### md:is(?X, md:native(`add(6, 1)`, \[6\]))

- md:is(7, md:native(`add(6, 1)`, \[6\]))

### md:eval(md:native(`add(6, 1)`, \[6\]), ?C6)

- md:eval(md:native(`add(6, 1)`, \[6\]), 7)

### md:all\_native(\[6\])

Yes.

### md:compare(le, 7, 8)

Yes.

### md:order(7, 8, ?D6)

- md:order(7, 8, "\<")

### md:srl\_compare(7, 8, ?E6)

- md:srl\_compare(7, 8, "\<")

### md:in(\[east, east, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\]\])

Yes.

### md:list(\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\]\])

Yes.

### md:member(\[east, east, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\]\])

Yes.

### md:member(\[east, east, west, east\], \[\[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\]\])

Yes.

### md:member(\[east, east, west, east\], \[\[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\]\])

Yes.

### md:member(\[east, east, west, east\], \[\[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\]\])

Yes.

### md:member(\[east, east, west, east\], \[\[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\]\])

Yes.

### md:member(\[east, east, west, east\], \[\[east, east, west, east\], \[west, east, west, east\]\])

Yes.

### md:member(\[east, east, west, east\], \[\[west, east, west, east\]\])

No.

### safe(\[east, east, east, east\])

Yes.

### md:in(\[east, east, east, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\]\])

No.

### md:member(\[east, east, east, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\]\])

No.

### md:member(\[east, east, east, east\], \[\[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\]\])

No.

### md:member(\[east, east, east, east\], \[\[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\]\])

No.

### md:member(\[east, east, east, east\], \[\[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\]\])

No.

### md:member(\[east, east, east, east\], \[\[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\]\])

No.

### md:member(\[east, east, east, east\], \[\[east, east, west, east\], \[west, east, west, east\]\])

No.

### md:member(\[east, east, east, east\], \[\[west, east, west, east\]\])

No.

### md:member(\[east, east, east, east\], "\[\]")

No.

### md:join(\[`all([['west', 'west', 'west', 'west'], ['east', 'west', 'east', 'west'], ['west', 'west', 'east', 'west'], ['east', 'east', 'east', 'west'], ['west', 'east', 'west', 'west'], ['east', 'east', 'west', 'east'], ['west', 'east', 'west', 'east']])`, `one(['east', 'east', 'east', 'east'])`\], ?B1)

- md:join(\[`all([['west', 'west', 'west', 'west'], ['east', 'west', 'east', 'west'], ['west', 'west', 'east', 'west'], ['east', 'east', 'east', 'west'], ['west', 'east', 'west', 'west'], ['east', 'east', 'west', 'east'], ['west', 'east', 'west', 'east']])`, `one(['east', 'east', 'east', 'east'])`\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\], \[east, east, east, east\]\])

### md:join(\[`one(['east', 'east', 'east', 'east'])`\], ?F6)

- md:join(\[`one(['east', 'east', 'east', 'east'])`\], \[\[east, east, east, east\]\])

### md:append(\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\]\], \[\[east, east, east, east\]\], ?G6)

- md:append(\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\]\], \[\[east, east, east, east\]\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\], \[east, east, east, east\]\])

### md:append(\[\[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\]\], \[\[east, east, east, east\]\], ?H6)

- md:append(\[\[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\]\], \[\[east, east, east, east\]\], \[\[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\], \[east, east, east, east\]\])

### md:append(\[\[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\]\], \[\[east, east, east, east\]\], ?I6)

- md:append(\[\[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\]\], \[\[east, east, east, east\]\], \[\[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\], \[east, east, east, east\]\])

### md:append(\[\[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\]\], \[\[east, east, east, east\]\], ?J6)

- md:append(\[\[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\]\], \[\[east, east, east, east\]\], \[\[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\], \[east, east, east, east\]\])

### md:append(\[\[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\]\], \[\[east, east, east, east\]\], ?K6)

- md:append(\[\[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\]\], \[\[east, east, east, east\]\], \[\[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\], \[east, east, east, east\]\])

### md:append(\[\[east, east, west, east\], \[west, east, west, east\]\], \[\[east, east, east, east\]\], ?L6)

- md:append(\[\[east, east, west, east\], \[west, east, west, east\]\], \[\[east, east, east, east\]\], \[\[east, east, west, east\], \[west, east, west, east\], \[east, east, east, east\]\])

### md:append(\[\[west, east, west, east\]\], \[\[east, east, east, east\]\], ?M6)

- md:append(\[\[west, east, west, east\]\], \[\[east, east, east, east\]\], \[\[west, east, west, east\], \[east, east, east, east\]\])

### md:append("\[\]", \[\[east, east, east, east\]\], ?N6)

- md:append("\[\]", \[\[east, east, east, east\]\], \[\[east, east, east, east\]\])

### md:join(\[`all(['goat', 'nothing', 'wolf', 'goat', 'cabbage', 'nothing'])`, `one('goat')`\], ?G1)

- md:join(\[`all(['goat', 'nothing', 'wolf', 'goat', 'cabbage', 'nothing'])`, `one('goat')`\], \[goat, nothing, wolf, goat, cabbage, nothing, goat\])

### md:list(\[goat, nothing, wolf, goat, cabbage, nothing\])

Yes.

### md:append(\[goat, nothing, wolf, goat, cabbage, nothing\], \[goat\], ?O6)

- md:append(\[goat, nothing, wolf, goat, cabbage, nothing\], \[goat\], \[goat, nothing, wolf, goat, cabbage, nothing, goat\])

### md:append(\[nothing, wolf, goat, cabbage, nothing\], \[goat\], ?P6)

- md:append(\[nothing, wolf, goat, cabbage, nothing\], \[goat\], \[nothing, wolf, goat, cabbage, nothing, goat\])

### md:append(\[wolf, goat, cabbage, nothing\], \[goat\], ?Q6)

- md:append(\[wolf, goat, cabbage, nothing\], \[goat\], \[wolf, goat, cabbage, nothing, goat\])

### md:append(\[goat, cabbage, nothing\], \[goat\], ?R6)

- md:append(\[goat, cabbage, nothing\], \[goat\], \[goat, cabbage, nothing, goat\])

### md:append(\[cabbage, nothing\], \[goat\], ?S6)

- md:append(\[cabbage, nothing\], \[goat\], \[cabbage, nothing, goat\])

### md:append(\[nothing\], \[goat\], ?T6)

- md:append(\[nothing\], \[goat\], \[nothing, goat\])

### md:in(\[east, east, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\]\])

Yes.

### md:list(\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\]\])

Yes.

### md:member(\[east, east, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\]\])

Yes.

### md:member(\[east, east, west, east\], \[\[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\]\])

Yes.

### md:member(\[east, east, west, east\], \[\[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\]\])

Yes.

### md:member(\[east, east, west, east\], \[\[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\]\])

Yes.

### md:member(\[east, east, west, east\], \[\[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\]\])

Yes.

### md:member(\[east, east, west, east\], \[\[east, east, west, east\], \[west, west, west, east\]\])

Yes.

### md:in(\[east, west, east, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\]\])

No.

### md:member(\[east, west, east, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\]\])

No.

### md:member(\[east, west, east, east\], \[\[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\]\])

No.

### md:member(\[east, west, east, east\], \[\[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\]\])

No.

### md:member(\[east, west, east, east\], \[\[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\]\])

No.

### md:member(\[east, west, east, east\], \[\[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\]\])

No.

### md:member(\[east, west, east, east\], \[\[east, east, west, east\], \[west, west, west, east\]\])

No.

### md:join(\[`all([['west', 'west', 'west', 'west'], ['east', 'west', 'east', 'west'], ['west', 'west', 'east', 'west'], ['east', 'east', 'east', 'west'], ['west', 'east', 'west', 'west'], ['east', 'east', 'west', 'east'], ['west', 'west', 'west', 'east']])`, `one(['east', 'west', 'east', 'east'])`\], ?B1)

- md:join(\[`all([['west', 'west', 'west', 'west'], ['east', 'west', 'east', 'west'], ['west', 'west', 'east', 'west'], ['east', 'east', 'east', 'west'], ['west', 'east', 'west', 'west'], ['east', 'east', 'west', 'east'], ['west', 'west', 'west', 'east']])`, `one(['east', 'west', 'east', 'east'])`\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\], \[east, west, east, east\]\])

### md:append(\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\]\], \[\[east, west, east, east\]\], ?U6)

- md:append(\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\]\], \[\[east, west, east, east\]\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\], \[east, west, east, east\]\])

### md:append(\[\[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\]\], \[\[east, west, east, east\]\], ?V6)

- md:append(\[\[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\]\], \[\[east, west, east, east\]\], \[\[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\], \[east, west, east, east\]\])

### md:append(\[\[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\]\], \[\[east, west, east, east\]\], ?W6)

- md:append(\[\[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\]\], \[\[east, west, east, east\]\], \[\[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\], \[east, west, east, east\]\])

### md:append(\[\[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\]\], \[\[east, west, east, east\]\], ?X6)

- md:append(\[\[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\]\], \[\[east, west, east, east\]\], \[\[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\], \[east, west, east, east\]\])

### md:append(\[\[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\]\], \[\[east, west, east, east\]\], ?Y6)

- md:append(\[\[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\]\], \[\[east, west, east, east\]\], \[\[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\], \[east, west, east, east\]\])

### md:append(\[\[east, east, west, east\], \[west, west, west, east\]\], \[\[east, west, east, east\]\], ?Z6)

- md:append(\[\[east, east, west, east\], \[west, west, west, east\]\], \[\[east, west, east, east\]\], \[\[east, east, west, east\], \[west, west, west, east\], \[east, west, east, east\]\])

### md:append(\[\[west, west, west, east\]\], \[\[east, west, east, east\]\], ?A7)

- md:append(\[\[west, west, west, east\]\], \[\[east, west, east, east\]\], \[\[west, west, west, east\], \[east, west, east, east\]\])

### md:join(\[`all(['goat', 'nothing', 'wolf', 'goat', 'cabbage', 'wolf'])`, `one('goat')`\], ?G1)

- md:join(\[`all(['goat', 'nothing', 'wolf', 'goat', 'cabbage', 'wolf'])`, `one('goat')`\], \[goat, nothing, wolf, goat, cabbage, wolf, goat\])

### md:list(\[goat, nothing, wolf, goat, cabbage, wolf\])

Yes.

### md:append(\[goat, nothing, wolf, goat, cabbage, wolf\], \[goat\], ?B7)

- md:append(\[goat, nothing, wolf, goat, cabbage, wolf\], \[goat\], \[goat, nothing, wolf, goat, cabbage, wolf, goat\])

### md:append(\[nothing, wolf, goat, cabbage, wolf\], \[goat\], ?C7)

- md:append(\[nothing, wolf, goat, cabbage, wolf\], \[goat\], \[nothing, wolf, goat, cabbage, wolf, goat\])

### md:append(\[wolf, goat, cabbage, wolf\], \[goat\], ?D7)

- md:append(\[wolf, goat, cabbage, wolf\], \[goat\], \[wolf, goat, cabbage, wolf, goat\])

### md:append(\[goat, cabbage, wolf\], \[goat\], ?E7)

- md:append(\[goat, cabbage, wolf\], \[goat\], \[goat, cabbage, wolf, goat\])

### md:append(\[cabbage, wolf\], \[goat\], ?F7)

- md:append(\[cabbage, wolf\], \[goat\], \[cabbage, wolf, goat\])

### md:in(\[east, east, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\]\])

Yes.

### md:list(\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\]\])

Yes.

### md:member(\[east, east, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\]\])

Yes.

### md:member(\[east, east, west, east\], \[\[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\]\])

Yes.

### md:member(\[east, east, west, east\], \[\[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\]\])

Yes.

### md:member(\[east, east, west, east\], \[\[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\]\])

Yes.

### md:member(\[east, east, west, east\], \[\[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\]\])

Yes.

### md:in(\[east, east, east, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\]\])

No.

### md:member(\[east, east, east, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\]\])

No.

### md:member(\[east, east, east, east\], \[\[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\]\])

No.

### md:member(\[east, east, east, east\], \[\[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\]\])

No.

### md:member(\[east, east, east, east\], \[\[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\]\])

No.

### md:member(\[east, east, east, east\], \[\[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\]\])

No.

### md:join(\[`all([['west', 'west', 'west', 'west'], ['east', 'west', 'east', 'west'], ['west', 'west', 'east', 'west'], ['east', 'west', 'east', 'east'], ['west', 'west', 'west', 'east'], ['east', 'east', 'west', 'east'], ['west', 'east', 'west', 'east']])`, `one(['east', 'east', 'east', 'east'])`\], ?B1)

- md:join(\[`all([['west', 'west', 'west', 'west'], ['east', 'west', 'east', 'west'], ['west', 'west', 'east', 'west'], ['east', 'west', 'east', 'east'], ['west', 'west', 'west', 'east'], ['east', 'east', 'west', 'east'], ['west', 'east', 'west', 'east']])`, `one(['east', 'east', 'east', 'east'])`\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\], \[east, east, east, east\]\])

### md:append(\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\]\], \[\[east, east, east, east\]\], ?G7)

- md:append(\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\]\], \[\[east, east, east, east\]\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\], \[east, east, east, east\]\])

### md:append(\[\[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\]\], \[\[east, east, east, east\]\], ?H7)

- md:append(\[\[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\]\], \[\[east, east, east, east\]\], \[\[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\], \[east, east, east, east\]\])

### md:append(\[\[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\]\], \[\[east, east, east, east\]\], ?I7)

- md:append(\[\[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\]\], \[\[east, east, east, east\]\], \[\[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\], \[east, east, east, east\]\])

### md:append(\[\[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\]\], \[\[east, east, east, east\]\], ?J7)

- md:append(\[\[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\]\], \[\[east, east, east, east\]\], \[\[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\], \[east, east, east, east\]\])

### md:append(\[\[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\]\], \[\[east, east, east, east\]\], ?K7)

- md:append(\[\[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\]\], \[\[east, east, east, east\]\], \[\[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\], \[east, east, east, east\]\])

### md:join(\[`all(['goat', 'nothing', 'cabbage', 'goat', 'wolf', 'nothing'])`, `one('goat')`\], ?G1)

- md:join(\[`all(['goat', 'nothing', 'cabbage', 'goat', 'wolf', 'nothing'])`, `one('goat')`\], \[goat, nothing, cabbage, goat, wolf, nothing, goat\])

### md:list(\[goat, nothing, cabbage, goat, wolf, nothing\])

Yes.

### md:append(\[goat, nothing, cabbage, goat, wolf, nothing\], \[goat\], ?L7)

- md:append(\[goat, nothing, cabbage, goat, wolf, nothing\], \[goat\], \[goat, nothing, cabbage, goat, wolf, nothing, goat\])

### md:append(\[nothing, cabbage, goat, wolf, nothing\], \[goat\], ?M7)

- md:append(\[nothing, cabbage, goat, wolf, nothing\], \[goat\], \[nothing, cabbage, goat, wolf, nothing, goat\])

### md:append(\[cabbage, goat, wolf, nothing\], \[goat\], ?N7)

- md:append(\[cabbage, goat, wolf, nothing\], \[goat\], \[cabbage, goat, wolf, nothing, goat\])

### md:append(\[goat, wolf, nothing\], \[goat\], ?O7)

- md:append(\[goat, wolf, nothing\], \[goat\], \[goat, wolf, nothing, goat\])

### md:append(\[wolf, nothing\], \[goat\], ?P7)

- md:append(\[wolf, nothing\], \[goat\], \[wolf, nothing, goat\])

### md:in(\[east, east, east, west\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\]\])

No.

### md:list(\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\]\])

Yes.

### md:member(\[east, east, east, west\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\]\])

No.

### md:member(\[east, east, east, west\], \[\[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\]\])

No.

### md:member(\[east, east, east, west\], \[\[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\]\])

No.

### md:member(\[east, east, east, west\], \[\[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\]\])

No.

### md:member(\[east, east, east, west\], \[\[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\]\])

No.

### md:member(\[east, east, east, west\], \[\[east, east, west, east\], \[west, east, west, west\]\])

No.

### md:join(\[`all([['west', 'west', 'west', 'west'], ['east', 'west', 'east', 'west'], ['west', 'west', 'east', 'west'], ['east', 'west', 'east', 'east'], ['west', 'west', 'west', 'east'], ['east', 'east', 'west', 'east'], ['west', 'east', 'west', 'west']])`, `one(['east', 'east', 'east', 'west'])`\], ?B1)

- md:join(\[`all([['west', 'west', 'west', 'west'], ['east', 'west', 'east', 'west'], ['west', 'west', 'east', 'west'], ['east', 'west', 'east', 'east'], ['west', 'west', 'west', 'east'], ['east', 'east', 'west', 'east'], ['west', 'east', 'west', 'west']])`, `one(['east', 'east', 'east', 'west'])`\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\], \[east, east, east, west\]\])

### md:append(\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\]\], \[\[east, east, east, west\]\], ?Q7)

- md:append(\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\]\], \[\[east, east, east, west\]\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\], \[east, east, east, west\]\])

### md:append(\[\[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\]\], \[\[east, east, east, west\]\], ?R7)

- md:append(\[\[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\]\], \[\[east, east, east, west\]\], \[\[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\], \[east, east, east, west\]\])

### md:append(\[\[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\]\], \[\[east, east, east, west\]\], ?S7)

- md:append(\[\[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\]\], \[\[east, east, east, west\]\], \[\[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\], \[east, east, east, west\]\])

### md:append(\[\[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\]\], \[\[east, east, east, west\]\], ?T7)

- md:append(\[\[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\]\], \[\[east, east, east, west\]\], \[\[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\], \[east, east, east, west\]\])

### md:append(\[\[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\]\], \[\[east, east, east, west\]\], ?U7)

- md:append(\[\[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\]\], \[\[east, east, east, west\]\], \[\[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\], \[east, east, east, west\]\])

### md:append(\[\[east, east, west, east\], \[west, east, west, west\]\], \[\[east, east, east, west\]\], ?V7)

- md:append(\[\[east, east, west, east\], \[west, east, west, west\]\], \[\[east, east, east, west\]\], \[\[east, east, west, east\], \[west, east, west, west\], \[east, east, east, west\]\])

### md:append(\[\[west, east, west, west\]\], \[\[east, east, east, west\]\], ?W7)

- md:append(\[\[west, east, west, west\]\], \[\[east, east, east, west\]\], \[\[west, east, west, west\], \[east, east, east, west\]\])

### md:join(\[`all(['goat', 'nothing', 'cabbage', 'goat', 'wolf', 'cabbage'])`, `one('goat')`\], ?G1)

- md:join(\[`all(['goat', 'nothing', 'cabbage', 'goat', 'wolf', 'cabbage'])`, `one('goat')`\], \[goat, nothing, cabbage, goat, wolf, cabbage, goat\])

### md:list(\[goat, nothing, cabbage, goat, wolf, cabbage\])

Yes.

### md:append(\[goat, nothing, cabbage, goat, wolf, cabbage\], \[goat\], ?X7)

- md:append(\[goat, nothing, cabbage, goat, wolf, cabbage\], \[goat\], \[goat, nothing, cabbage, goat, wolf, cabbage, goat\])

### md:append(\[nothing, cabbage, goat, wolf, cabbage\], \[goat\], ?Y7)

- md:append(\[nothing, cabbage, goat, wolf, cabbage\], \[goat\], \[nothing, cabbage, goat, wolf, cabbage, goat\])

### md:append(\[cabbage, goat, wolf, cabbage\], \[goat\], ?Z7)

- md:append(\[cabbage, goat, wolf, cabbage\], \[goat\], \[cabbage, goat, wolf, cabbage, goat\])

### md:append(\[goat, wolf, cabbage\], \[goat\], ?A8)

- md:append(\[goat, wolf, cabbage\], \[goat\], \[goat, wolf, cabbage, goat\])

### md:append(\[wolf, cabbage\], \[goat\], ?B8)

- md:append(\[wolf, cabbage\], \[goat\], \[wolf, cabbage, goat\])

### md:in(\[east, east, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\]\])

Yes.

### md:member(\[east, east, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\]\])

Yes.

### md:member(\[east, east, west, east\], \[\[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\]\])

Yes.

### md:member(\[east, east, west, east\], \[\[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\]\])

Yes.

### md:member(\[east, east, west, east\], \[\[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\]\])

Yes.

### md:member(\[east, east, west, east\], \[\[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\]\])

Yes.

### md:member(\[east, east, west, east\], \[\[east, east, west, east\], \[west, east, west, west\]\])

Yes.

### cross(\[east, east, east, east\], ?V, ?W)

- cross(\[east, east, east, east\], \[west, east, east, east\], nothing)
- cross(\[east, east, east, east\], \[west, west, east, east\], wolf)
- cross(\[east, east, east, east\], \[west, east, west, east\], goat)
- cross(\[east, east, east, east\], \[west, east, east, west\], cabbage)

### safe(\[west, east, east, east\])

No.

### md:is(?X, md:native(`add(7, 1)`, \[7\]))

- md:is(8, md:native(`add(7, 1)`, \[7\]))

### md:eval(md:native(`add(7, 1)`, \[7\]), ?C8)

- md:eval(md:native(`add(7, 1)`, \[7\]), 8)

### md:all\_native(\[7\])

Yes.

### md:compare(le, 8, 8)

Yes.

### md:order(8, 8, ?D8)

- md:order(8, 8, "=")

### md:srl\_compare(8, 8, ?E8)

- md:srl\_compare(8, 8, "=")

### md:in(\[west, east, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\], \[east, east, east, east\]\])

Yes.

### md:list(\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\], \[east, east, east, east\]\])

Yes.

### md:member(\[west, east, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\], \[east, east, east, east\]\])

Yes.

### md:member(\[west, east, west, east\], \[\[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\], \[east, east, east, east\]\])

Yes.

### md:member(\[west, east, west, east\], \[\[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\], \[east, east, east, east\]\])

Yes.

### md:member(\[west, east, west, east\], \[\[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\], \[east, east, east, east\]\])

Yes.

### md:member(\[west, east, west, east\], \[\[west, east, west, west\], \[east, east, west, east\], \[west, east, west, east\], \[east, east, east, east\]\])

Yes.

### md:member(\[west, east, west, east\], \[\[east, east, west, east\], \[west, east, west, east\], \[east, east, east, east\]\])

Yes.

### md:member(\[west, east, west, east\], \[\[west, east, west, east\], \[east, east, east, east\]\])

Yes.

### md:member(\[west, east, west, east\], \[\[east, east, east, east\]\])

No.

### md:in(\[west, west, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\], \[east, west, east, east\]\])

Yes.

### md:list(\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\], \[east, west, east, east\]\])

Yes.

### md:member(\[west, west, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\], \[east, west, east, east\]\])

Yes.

### md:member(\[west, west, west, east\], \[\[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\], \[east, west, east, east\]\])

Yes.

### md:member(\[west, west, west, east\], \[\[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\], \[east, west, east, east\]\])

Yes.

### md:member(\[west, west, west, east\], \[\[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\], \[east, west, east, east\]\])

Yes.

### md:member(\[west, west, west, east\], \[\[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\], \[east, west, east, east\]\])

Yes.

### md:member(\[west, west, west, east\], \[\[east, east, west, east\], \[west, west, west, east\], \[east, west, east, east\]\])

Yes.

### md:member(\[west, west, west, east\], \[\[west, west, west, east\], \[east, west, east, east\]\])

Yes.

### md:in(\[west, west, east, west\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\], \[east, west, east, east\]\])

Yes.

### md:member(\[west, west, east, west\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\], \[east, west, east, east\]\])

Yes.

### md:member(\[west, west, east, west\], \[\[east, west, east, west\], \[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\], \[east, west, east, east\]\])

Yes.

### md:member(\[west, west, east, west\], \[\[west, west, east, west\], \[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\], \[east, west, east, east\]\])

Yes.

### md:member(\[west, west, east, west\], \[\[east, east, east, west\], \[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\], \[east, west, east, east\]\])

No.

### md:member(\[west, west, east, west\], \[\[west, east, west, west\], \[east, east, west, east\], \[west, west, west, east\], \[east, west, east, east\]\])

No.

### md:member(\[west, west, east, west\], \[\[east, east, west, east\], \[west, west, west, east\], \[east, west, east, east\]\])

No.

### md:member(\[west, west, east, west\], \[\[west, west, west, east\], \[east, west, east, east\]\])

No.

### md:in(\[west, east, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\], \[east, east, east, east\]\])

Yes.

### md:list(\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\], \[east, east, east, east\]\])

Yes.

### md:member(\[west, east, west, east\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\], \[east, east, east, east\]\])

Yes.

### md:member(\[west, east, west, east\], \[\[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\], \[east, east, east, east\]\])

Yes.

### md:member(\[west, east, west, east\], \[\[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\], \[east, east, east, east\]\])

Yes.

### md:member(\[west, east, west, east\], \[\[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\], \[east, east, east, east\]\])

Yes.

### md:member(\[west, east, west, east\], \[\[west, west, west, east\], \[east, east, west, east\], \[west, east, west, east\], \[east, east, east, east\]\])

Yes.

### md:in(\[west, west, east, west\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\], \[east, east, east, west\]\])

Yes.

### md:list(\[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\], \[east, east, east, west\]\])

Yes.

### md:member(\[west, west, east, west\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\], \[east, east, east, west\]\])

Yes.

### md:member(\[west, west, east, west\], \[\[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\], \[east, east, east, west\]\])

Yes.

### md:member(\[west, west, east, west\], \[\[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\], \[east, east, east, west\]\])

Yes.

### md:member(\[west, west, east, west\], \[\[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\], \[east, east, east, west\]\])

No.

### md:member(\[west, west, east, west\], \[\[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\], \[east, east, east, west\]\])

No.

### md:member(\[west, west, east, west\], \[\[east, east, west, east\], \[west, east, west, west\], \[east, east, east, west\]\])

No.

### md:member(\[west, west, east, west\], \[\[west, east, west, west\], \[east, east, east, west\]\])

No.

### md:in(\[west, east, west, west\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\], \[east, east, east, west\]\])

Yes.

### md:member(\[west, east, west, west\], \[\[west, west, west, west\], \[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\], \[east, east, east, west\]\])

Yes.

### md:member(\[west, east, west, west\], \[\[east, west, east, west\], \[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\], \[east, east, east, west\]\])

Yes.

### md:member(\[west, east, west, west\], \[\[west, west, east, west\], \[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\], \[east, east, east, west\]\])

Yes.

### md:member(\[west, east, west, west\], \[\[east, west, east, east\], \[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\], \[east, east, east, west\]\])

Yes.

### md:member(\[west, east, west, west\], \[\[west, west, west, east\], \[east, east, west, east\], \[west, east, west, west\], \[east, east, east, west\]\])

Yes.

### md:member(\[west, east, west, west\], \[\[east, east, west, east\], \[west, east, west, west\], \[east, east, east, west\]\])

Yes.

### md:member(\[west, east, west, west\], \[\[west, east, west, west\], \[east, east, east, west\]\])

Yes.

### check 1 holds(?F8, ?G8)

- check 1 holds(7, \[goat, nothing, wolf, goat, cabbage, nothing, goat\])
- check 1 holds(7, \[goat, nothing, cabbage, goat, wolf, nothing, goat\])

### md:compare(eq, md:native(`mod(7, 2)`, \[7\]), 1)

Yes.

### md:eval(md:native(`mod(7, 2)`, \[7\]), ?H8)

- md:eval(md:native(`mod(7, 2)`, \[7\]), 1)

### md:order(1, 1, ?I8)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?J8)

- md:srl\_compare(1, 1, "=")

### md:length(\[goat, nothing, wolf, goat, cabbage, nothing, goat\], ?K8)

- md:length(\[goat, nothing, wolf, goat, cabbage, nothing, goat\], 7)

### md:list(\[goat, nothing, wolf, goat, cabbage, nothing, goat\])

Yes.

### md:in(wolf, \[goat, nothing, wolf, goat, cabbage, nothing, goat\])

Yes.

### md:member(wolf, \[goat, nothing, wolf, goat, cabbage, nothing, goat\])

Yes.

### md:member(wolf, \[nothing, wolf, goat, cabbage, nothing, goat\])

Yes.

### md:member(wolf, \[wolf, goat, cabbage, nothing, goat\])

Yes.

### md:member(wolf, \[goat, cabbage, nothing, goat\])

No.

### md:member(wolf, \[cabbage, nothing, goat\])

No.

### md:member(wolf, \[nothing, goat\])

No.

### md:member(wolf, \[goat\])

No.

### md:member(wolf, "\[\]")

No.

### md:in(cabbage, \[goat, nothing, wolf, goat, cabbage, nothing, goat\])

Yes.

### md:member(cabbage, \[goat, nothing, wolf, goat, cabbage, nothing, goat\])

Yes.

### md:member(cabbage, \[nothing, wolf, goat, cabbage, nothing, goat\])

Yes.

### md:member(cabbage, \[wolf, goat, cabbage, nothing, goat\])

Yes.

### md:member(cabbage, \[goat, cabbage, nothing, goat\])

Yes.

### md:member(cabbage, \[cabbage, nothing, goat\])

Yes.

### md:member(cabbage, \[nothing, goat\])

No.

### md:member(cabbage, \[goat\])

No.

### md:member(cabbage, "\[\]")

No.

### md:in(goat, \[goat, nothing, wolf, goat, cabbage, nothing, goat\])

Yes.
Yes.
Yes.

### md:member(goat, \[goat, nothing, wolf, goat, cabbage, nothing, goat\])

Yes.
Yes.
Yes.

### md:member(goat, \[nothing, wolf, goat, cabbage, nothing, goat\])

Yes.
Yes.

### md:member(goat, \[wolf, goat, cabbage, nothing, goat\])

Yes.
Yes.

### md:member(goat, \[goat, cabbage, nothing, goat\])

Yes.
Yes.

### md:member(goat, \[cabbage, nothing, goat\])

Yes.

### md:member(goat, \[nothing, goat\])

Yes.

### md:member(goat, \[goat\])

Yes.

### md:member(goat, "\[\]")

No.

### md:length(\[goat, nothing, cabbage, goat, wolf, nothing, goat\], ?K8)

- md:length(\[goat, nothing, cabbage, goat, wolf, nothing, goat\], 7)

### md:list(\[goat, nothing, cabbage, goat, wolf, nothing, goat\])

Yes.

### md:in(wolf, \[goat, nothing, cabbage, goat, wolf, nothing, goat\])

Yes.

### md:member(wolf, \[goat, nothing, cabbage, goat, wolf, nothing, goat\])

Yes.

### md:member(wolf, \[nothing, cabbage, goat, wolf, nothing, goat\])

Yes.

### md:member(wolf, \[cabbage, goat, wolf, nothing, goat\])

Yes.

### md:member(wolf, \[goat, wolf, nothing, goat\])

Yes.

### md:member(wolf, \[wolf, nothing, goat\])

Yes.

### md:in(cabbage, \[goat, nothing, cabbage, goat, wolf, nothing, goat\])

Yes.

### md:member(cabbage, \[goat, nothing, cabbage, goat, wolf, nothing, goat\])

Yes.

### md:member(cabbage, \[nothing, cabbage, goat, wolf, nothing, goat\])

Yes.

### md:member(cabbage, \[cabbage, goat, wolf, nothing, goat\])

Yes.

### md:member(cabbage, \[goat, wolf, nothing, goat\])

No.

### md:member(cabbage, \[wolf, nothing, goat\])

No.

### md:in(goat, \[goat, nothing, cabbage, goat, wolf, nothing, goat\])

Yes.
Yes.
Yes.

### md:member(goat, \[goat, nothing, cabbage, goat, wolf, nothing, goat\])

Yes.
Yes.
Yes.

### md:member(goat, \[nothing, cabbage, goat, wolf, nothing, goat\])

Yes.
Yes.

### md:member(goat, \[cabbage, goat, wolf, nothing, goat\])

Yes.
Yes.

### md:member(goat, \[goat, wolf, nothing, goat\])

Yes.
Yes.

### md:member(goat, \[wolf, nothing, goat\])

Yes.

### check 1 fails(?L8, ?M8)

No answers.

### check 1 holds(7, \[goat, nothing, wolf, goat, cabbage, nothing, goat\])

Yes.

### check 1 holds(7, \[goat, nothing, cabbage, goat, wolf, nothing, goat\])

Yes.

### solution(7, \[goat, nothing, wolf, goat, cabbage, nothing, goat\])

Yes.

### solution(7, \[goat, nothing, cabbage, goat, wolf, nothing, goat\])

Yes.

### md:furthest(min, \[7\], 7, 7)

Yes.

### md:furthest(min, "\[\]", 7, 7)

Yes.
