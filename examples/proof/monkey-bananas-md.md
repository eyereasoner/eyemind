# Proof in Logic Markdown

## Answers

### success(?moves)

- success(\[\[walk, 3\], \[push, 1\], climb on, grab\])
- success(\[\[walk, 3\], \[push, 1\], climb on, grab, climb off\])
- success(\[\[walk, 3\], \[push, 2\], \[push, 1\], climb on, grab\])
- success(\[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on, grab\])

## Check results

### success(?moves)

- [x] success(\[\[walk, 3\], \[push, 1\], climb on, grab\])
- [x] success(\[\[walk, 3\], \[push, 1\], climb on, grab, climb off\])
- [x] success(\[\[walk, 3\], \[push, 2\], \[push, 1\], climb on, grab\])
- [x] success(\[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on, grab\])

## Steps

### question 1(\[\[walk, 3\], \[push, 1\], climb on, grab\])

Clause 13, line 80:

?moves = \[\[walk, 3\], \[push, 1\], climb on, grab\]

- success(\[\[walk, 3\], \[push, 1\], climb on, grab\])

### success(\[\[walk, 3\], \[push, 1\], climb on, grab\])

Clause 12, line 74:

?n = 4, ?monkey = 1, ?box = 1, ?height = box, ?moves = \[\[walk, 3\], \[push, 1\], climb on, grab\]

- plan(4, \[1, 1, box, bananas\], \[\[walk, 3\], \[push, 1\], climb on, grab\])

### plan(4, \[1, 1, box, bananas\], \[\[walk, 3\], \[push, 1\], climb on, grab\])

Clause 11, line 66:

?n = 3, ?at = 1, ?moves = \[\[walk, 3\], \[push, 1\], climb on\], ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], \[push, 1\], climb on, grab\]

- plan(3, \[1, 1, box, nothing\], \[\[walk, 3\], \[push, 1\], climb on\])
- bananas(1)
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], \[push, 1\], climb on, grab\] = (...\[\[walk, 3\], \[push, 1\], climb on\], grab)

### plan(3, \[1, 1, box, nothing\], \[\[walk, 3\], \[push, 1\], climb on\])

Clause 9, line 50:

?n = 2, ?at = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\]\], ?most = 5, ?next = 3, `Joined0` = \[\[walk, 3\], \[push, 1\], climb on\]

- plan(2, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\]\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 5
- \[\[walk, 3\], \[push, 1\], climb on\] = (...\[\[walk, 3\], \[push, 1\]\], climb on)

### plan(2, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\]\])

Clause 8, line 39:

?n = 1, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 3\]\], ?to = 1, ?most = 5, ?next = 2, `Joined0` = \[\[walk, 3\], \[push, 1\]\]

- plan(1, \[3, 3, floor, nothing\], \[\[walk, 3\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 3
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 5
- \[\[walk, 3\], \[push, 1\]\] = (...\[\[walk, 3\]\], \[push, 1\])

### plan(1, \[3, 3, floor, nothing\], \[\[walk, 3\]\])

Clause 7, line 28:

?n = 0, ?at = 2, ?box = 3, ?holds = nothing, ?moves = "\[\]", ?to = 3, ?most = 5, ?next = 1, `Joined0` = \[\[walk, 3\]\]

- plan(0, \[2, 3, floor, nothing\], "\[\]")
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 2
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 5
- \[\[walk, 3\]\] = (..."\[\]", \[walk, 3\])

### plan(0, \[2, 3, floor, nothing\], "\[\]")

Clause 6, line 22:

?most = 5

- most(5)

### question 1(\[\[walk, 3\], \[push, 1\], climb on, grab, climb off\])

Clause 13, line 80:

?moves = \[\[walk, 3\], \[push, 1\], climb on, grab, climb off\]

- success(\[\[walk, 3\], \[push, 1\], climb on, grab, climb off\])

### success(\[\[walk, 3\], \[push, 1\], climb on, grab, climb off\])

Clause 12, line 74:

?n = 5, ?monkey = 1, ?box = 1, ?height = floor, ?moves = \[\[walk, 3\], \[push, 1\], climb on, grab, climb off\]

- plan(5, \[1, 1, floor, bananas\], \[\[walk, 3\], \[push, 1\], climb on, grab, climb off\])

### plan(5, \[1, 1, floor, bananas\], \[\[walk, 3\], \[push, 1\], climb on, grab, climb off\])

Clause 10, line 57:

?n = 4, ?at = 1, ?holds = bananas, ?moves = \[\[walk, 3\], \[push, 1\], climb on, grab\], ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], climb on, grab, climb off\]

- plan(4, \[1, 1, box, bananas\], \[\[walk, 3\], \[push, 1\], climb on, grab\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], climb on, grab, climb off\] = (...\[\[walk, 3\], \[push, 1\], climb on, grab\], climb off)

### question 1(\[\[walk, 3\], \[push, 2\], \[push, 1\], climb on, grab\])

Clause 13, line 80:

?moves = \[\[walk, 3\], \[push, 2\], \[push, 1\], climb on, grab\]

- success(\[\[walk, 3\], \[push, 2\], \[push, 1\], climb on, grab\])

### success(\[\[walk, 3\], \[push, 2\], \[push, 1\], climb on, grab\])

Clause 12, line 74:

?n = 5, ?monkey = 1, ?box = 1, ?height = box, ?moves = \[\[walk, 3\], \[push, 2\], \[push, 1\], climb on, grab\]

- plan(5, \[1, 1, box, bananas\], \[\[walk, 3\], \[push, 2\], \[push, 1\], climb on, grab\])

### plan(5, \[1, 1, box, bananas\], \[\[walk, 3\], \[push, 2\], \[push, 1\], climb on, grab\])

Clause 11, line 66:

?n = 4, ?at = 1, ?moves = \[\[walk, 3\], \[push, 2\], \[push, 1\], climb on\], ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], \[push, 1\], climb on, grab\]

- plan(4, \[1, 1, box, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], climb on\])
- bananas(1)
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], \[push, 1\], climb on, grab\] = (...\[\[walk, 3\], \[push, 2\], \[push, 1\], climb on\], grab)

### plan(4, \[1, 1, box, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], climb on\])

Clause 9, line 50:

?n = 3, ?at = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[push, 1\]\], ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], \[push, 2\], \[push, 1\], climb on\]

- plan(3, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\]\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], \[push, 2\], \[push, 1\], climb on\] = (...\[\[walk, 3\], \[push, 2\], \[push, 1\]\], climb on)

### plan(3, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\]\])

Clause 8, line 39:

?n = 2, ?at = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\]\], ?to = 1, ?most = 5, ?next = 3, `Joined0` = \[\[walk, 3\], \[push, 2\], \[push, 1\]\]

- plan(2, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 2
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 5
- \[\[walk, 3\], \[push, 2\], \[push, 1\]\] = (...\[\[walk, 3\], \[push, 2\]\], \[push, 1\])

### plan(2, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\]\])

Clause 8, line 39:

?n = 1, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 3\]\], ?to = 2, ?most = 5, ?next = 2, `Joined0` = \[\[walk, 3\], \[push, 2\]\]

- plan(1, \[3, 3, floor, nothing\], \[\[walk, 3\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 3
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 5
- \[\[walk, 3\], \[push, 2\]\] = (...\[\[walk, 3\]\], \[push, 2\])

### question 1(\[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on, grab\])

Clause 13, line 80:

?moves = \[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on, grab\]

- success(\[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on, grab\])

### success(\[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on, grab\])

Clause 12, line 74:

?n = 5, ?monkey = 1, ?box = 1, ?height = box, ?moves = \[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on, grab\]

- plan(5, \[1, 1, box, bananas\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on, grab\])

### plan(5, \[1, 1, box, bananas\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on, grab\])

Clause 11, line 66:

?n = 4, ?at = 1, ?moves = \[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on\], ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on, grab\]

- plan(4, \[1, 1, box, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on\])
- bananas(1)
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on, grab\] = (...\[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on\], grab)

### plan(4, \[1, 1, box, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on\])

Clause 9, line 50:

?n = 3, ?at = 1, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[push, 1\]\], ?most = 5, ?next = 4, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on\]

- plan(3, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\]\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on\] = (...\[\[walk, 1\], \[walk, 3\], \[push, 1\]\], climb on)

### plan(3, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\]\])

Clause 8, line 39:

?n = 2, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\]\], ?to = 1, ?most = 5, ?next = 3, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[push, 1\]\]

- plan(2, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 3
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[push, 1\]\] = (...\[\[walk, 1\], \[walk, 3\]\], \[push, 1\])

### plan(2, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\]\])

Clause 7, line 28:

?n = 1, ?at = 1, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 1\]\], ?to = 3, ?most = 5, ?next = 2, `Joined0` = \[\[walk, 1\], \[walk, 3\]\]

- plan(1, \[1, 3, floor, nothing\], \[\[walk, 1\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 1
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 5
- \[\[walk, 1\], \[walk, 3\]\] = (...\[\[walk, 1\]\], \[walk, 3\])

### plan(1, \[1, 3, floor, nothing\], \[\[walk, 1\]\])

Clause 7, line 28:

?n = 0, ?at = 2, ?box = 3, ?holds = nothing, ?moves = "\[\]", ?to = 1, ?most = 5, ?next = 1, `Joined0` = \[\[walk, 1\]\]

- plan(0, \[2, 3, floor, nothing\], "\[\]")
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 2
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 5
- \[\[walk, 1\]\] = (..."\[\]", \[walk, 1\])

### plan(2, \[3, 3, box, nothing\], \[\[walk, 3\], climb on\])

Clause 9, line 50:

?n = 1, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 3\]\], ?most = 5, ?next = 2, `Joined0` = \[\[walk, 3\], climb on\]

- plan(1, \[3, 3, floor, nothing\], \[\[walk, 3\]\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 5
- \[\[walk, 3\], climb on\] = (...\[\[walk, 3\]\], climb on)

### plan(3, \[2, 2, box, nothing\], \[\[walk, 3\], \[push, 2\], climb on\])

Clause 9, line 50:

?n = 2, ?at = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\]\], ?most = 5, ?next = 3, `Joined0` = \[\[walk, 3\], \[push, 2\], climb on\]

- plan(2, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\]\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 5
- \[\[walk, 3\], \[push, 2\], climb on\] = (...\[\[walk, 3\], \[push, 2\]\], climb on)

### plan(3, \[3, 3, floor, nothing\], \[\[walk, 3\], climb on, climb off\])

Clause 10, line 57:

?n = 2, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 3\], climb on\], ?most = 5, ?next = 3, `Joined0` = \[\[walk, 3\], climb on, climb off\]

- plan(2, \[3, 3, box, nothing\], \[\[walk, 3\], climb on\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 5
- \[\[walk, 3\], climb on, climb off\] = (...\[\[walk, 3\], climb on\], climb off)

### plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], climb on, climb off\])

Clause 10, line 57:

?n = 3, ?at = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], climb on\], ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], \[push, 1\], climb on, climb off\]

- plan(3, \[1, 1, box, nothing\], \[\[walk, 3\], \[push, 1\], climb on\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], \[push, 1\], climb on, climb off\] = (...\[\[walk, 3\], \[push, 1\], climb on\], climb off)

### plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], climb on, climb off\])

Clause 10, line 57:

?n = 3, ?at = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], climb on\], ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], \[push, 2\], climb on, climb off\]

- plan(3, \[2, 2, box, nothing\], \[\[walk, 3\], \[push, 2\], climb on\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], \[push, 2\], climb on, climb off\] = (...\[\[walk, 3\], \[push, 2\], climb on\], climb off)

### plan(2, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\]\])

Clause 7, line 28:

?n = 1, ?at = 1, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 1\]\], ?to = 2, ?most = 5, ?next = 2, `Joined0` = \[\[walk, 1\], \[walk, 2\]\]

- plan(1, \[1, 3, floor, nothing\], \[\[walk, 1\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 1
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 5
- \[\[walk, 1\], \[walk, 2\]\] = (...\[\[walk, 1\]\], \[walk, 2\])

### plan(2, \[1, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\]\])

Clause 7, line 28:

?n = 1, ?at = 3, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\]\], ?to = 1, ?most = 5, ?next = 2, `Joined0` = \[\[walk, 3\], \[walk, 1\]\]

- plan(1, \[3, 3, floor, nothing\], \[\[walk, 3\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 3
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 5
- \[\[walk, 3\], \[walk, 1\]\] = (...\[\[walk, 3\]\], \[walk, 1\])

### plan(2, \[2, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\]\])

Clause 7, line 28:

?n = 1, ?at = 3, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\]\], ?to = 2, ?most = 5, ?next = 2, `Joined0` = \[\[walk, 3\], \[walk, 2\]\]

- plan(1, \[3, 3, floor, nothing\], \[\[walk, 3\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 3
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 5
- \[\[walk, 3\], \[walk, 2\]\] = (...\[\[walk, 3\]\], \[walk, 2\])

### plan(3, \[2, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 2\]\])

Clause 7, line 28:

?n = 2, ?at = 1, ?box = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\]\], ?to = 2, ?most = 5, ?next = 3, `Joined0` = \[\[walk, 3\], \[push, 1\], \[walk, 2\]\]

- plan(2, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 1
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 5
- \[\[walk, 3\], \[push, 1\], \[walk, 2\]\] = (...\[\[walk, 3\], \[push, 1\]\], \[walk, 2\])

### plan(3, \[3, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 3\]\])

Clause 7, line 28:

?n = 2, ?at = 1, ?box = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\]\], ?to = 3, ?most = 5, ?next = 3, `Joined0` = \[\[walk, 3\], \[push, 1\], \[walk, 3\]\]

- plan(2, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 1
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 5
- \[\[walk, 3\], \[push, 1\], \[walk, 3\]\] = (...\[\[walk, 3\], \[push, 1\]\], \[walk, 3\])

### plan(3, \[1, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 1\]\])

Clause 7, line 28:

?n = 2, ?at = 2, ?box = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\]\], ?to = 1, ?most = 5, ?next = 3, `Joined0` = \[\[walk, 3\], \[push, 2\], \[walk, 1\]\]

- plan(2, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 2
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 5
- \[\[walk, 3\], \[push, 2\], \[walk, 1\]\] = (...\[\[walk, 3\], \[push, 2\]\], \[walk, 1\])

### plan(3, \[3, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 3\]\])

Clause 7, line 28:

?n = 2, ?at = 2, ?box = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\]\], ?to = 3, ?most = 5, ?next = 3, `Joined0` = \[\[walk, 3\], \[push, 2\], \[walk, 3\]\]

- plan(2, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 2
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 5
- \[\[walk, 3\], \[push, 2\], \[walk, 3\]\] = (...\[\[walk, 3\], \[push, 2\]\], \[walk, 3\])

### plan(4, \[1, 3, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[walk, 1\]\])

Clause 7, line 28:

?n = 3, ?at = 3, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], climb on, climb off\], ?to = 1, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], climb on, climb off, \[walk, 1\]\]

- plan(3, \[3, 3, floor, nothing\], \[\[walk, 3\], climb on, climb off\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 3
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], climb on, climb off, \[walk, 1\]\] = (...\[\[walk, 3\], climb on, climb off\], \[walk, 1\])

### plan(4, \[2, 3, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[walk, 2\]\])

Clause 7, line 28:

?n = 3, ?at = 3, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], climb on, climb off\], ?to = 2, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], climb on, climb off, \[walk, 2\]\]

- plan(3, \[3, 3, floor, nothing\], \[\[walk, 3\], climb on, climb off\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 3
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], climb on, climb off, \[walk, 2\]\] = (...\[\[walk, 3\], climb on, climb off\], \[walk, 2\])

### plan(5, \[2, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], climb on, climb off, \[walk, 2\]\])

Clause 7, line 28:

?n = 4, ?at = 1, ?box = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], climb on, climb off\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], climb on, climb off, \[walk, 2\]\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], climb on, climb off\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], climb on, climb off, \[walk, 2\]\] = (...\[\[walk, 3\], \[push, 1\], climb on, climb off\], \[walk, 2\])

### plan(5, \[3, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], climb on, climb off, \[walk, 3\]\])

Clause 7, line 28:

?n = 4, ?at = 1, ?box = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], climb on, climb off\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], climb on, climb off, \[walk, 3\]\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], climb on, climb off\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], climb on, climb off, \[walk, 3\]\] = (...\[\[walk, 3\], \[push, 1\], climb on, climb off\], \[walk, 3\])

### plan(5, \[1, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], climb on, climb off, \[walk, 1\]\])

Clause 7, line 28:

?n = 4, ?at = 2, ?box = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], climb on, climb off\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], climb on, climb off, \[walk, 1\]\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], climb on, climb off\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], climb on, climb off, \[walk, 1\]\] = (...\[\[walk, 3\], \[push, 2\], climb on, climb off\], \[walk, 1\])

### plan(5, \[3, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], climb on, climb off, \[walk, 3\]\])

Clause 7, line 28:

?n = 4, ?at = 2, ?box = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], climb on, climb off\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], climb on, climb off, \[walk, 3\]\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], climb on, climb off\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], climb on, climb off, \[walk, 3\]\] = (...\[\[walk, 3\], \[push, 2\], climb on, climb off\], \[walk, 3\])

### plan(3, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\]\])

Clause 8, line 39:

?n = 2, ?at = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\]\], ?to = 2, ?most = 5, ?next = 3, `Joined0` = \[\[walk, 3\], \[push, 1\], \[push, 2\]\]

- plan(2, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 1
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 5
- \[\[walk, 3\], \[push, 1\], \[push, 2\]\] = (...\[\[walk, 3\], \[push, 1\]\], \[push, 2\])

### plan(3, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\]\])

Clause 8, line 39:

?n = 2, ?at = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\]\], ?to = 3, ?most = 5, ?next = 3, `Joined0` = \[\[walk, 3\], \[push, 1\], \[push, 3\]\]

- plan(2, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 1
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 5
- \[\[walk, 3\], \[push, 1\], \[push, 3\]\] = (...\[\[walk, 3\], \[push, 1\]\], \[push, 3\])

### plan(3, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\]\])

Clause 8, line 39:

?n = 2, ?at = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\]\], ?to = 3, ?most = 5, ?next = 3, `Joined0` = \[\[walk, 3\], \[push, 2\], \[push, 3\]\]

- plan(2, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 2
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 5
- \[\[walk, 3\], \[push, 2\], \[push, 3\]\] = (...\[\[walk, 3\], \[push, 2\]\], \[push, 3\])

### plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 1\]\])

Clause 8, line 39:

?n = 3, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 3\], climb on, climb off\], ?to = 1, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], climb on, climb off, \[push, 1\]\]

- plan(3, \[3, 3, floor, nothing\], \[\[walk, 3\], climb on, climb off\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 3
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], climb on, climb off, \[push, 1\]\] = (...\[\[walk, 3\], climb on, climb off\], \[push, 1\])

### plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 2\]\])

Clause 8, line 39:

?n = 3, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 3\], climb on, climb off\], ?to = 2, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], climb on, climb off, \[push, 2\]\]

- plan(3, \[3, 3, floor, nothing\], \[\[walk, 3\], climb on, climb off\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 3
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], climb on, climb off, \[push, 2\]\] = (...\[\[walk, 3\], climb on, climb off\], \[push, 2\])

### plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], climb on, climb off, \[push, 2\]\])

Clause 8, line 39:

?n = 4, ?at = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], climb on, climb off\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], climb on, climb off, \[push, 2\]\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], climb on, climb off\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], climb on, climb off, \[push, 2\]\] = (...\[\[walk, 3\], \[push, 1\], climb on, climb off\], \[push, 2\])

### plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], climb on, climb off, \[push, 3\]\])

Clause 8, line 39:

?n = 4, ?at = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], climb on, climb off\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], climb on, climb off, \[push, 3\]\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], climb on, climb off\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], climb on, climb off, \[push, 3\]\] = (...\[\[walk, 3\], \[push, 1\], climb on, climb off\], \[push, 3\])

### plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], climb on, climb off, \[push, 1\]\])

Clause 8, line 39:

?n = 4, ?at = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], climb on, climb off\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], climb on, climb off, \[push, 1\]\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], climb on, climb off\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], climb on, climb off, \[push, 1\]\] = (...\[\[walk, 3\], \[push, 2\], climb on, climb off\], \[push, 1\])

### plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], climb on, climb off, \[push, 3\]\])

Clause 8, line 39:

?n = 4, ?at = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], climb on, climb off\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], climb on, climb off, \[push, 3\]\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], climb on, climb off\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], climb on, climb off, \[push, 3\]\] = (...\[\[walk, 3\], \[push, 2\], climb on, climb off\], \[push, 3\])

### plan(3, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\]\])

Clause 8, line 39:

?n = 2, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\]\], ?to = 2, ?most = 5, ?next = 3, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[push, 2\]\]

- plan(2, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 3
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[push, 2\]\] = (...\[\[walk, 1\], \[walk, 3\]\], \[push, 2\])

### plan(4, \[3, 3, box, nothing\], \[\[walk, 3\], climb on, climb off, climb on\])

Clause 9, line 50:

?n = 3, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 3\], climb on, climb off\], ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], climb on, climb off, climb on\]

- plan(3, \[3, 3, floor, nothing\], \[\[walk, 3\], climb on, climb off\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], climb on, climb off, climb on\] = (...\[\[walk, 3\], climb on, climb off\], climb on)

### plan(5, \[1, 1, box, nothing\], \[\[walk, 3\], \[push, 1\], climb on, climb off, climb on\])

Clause 9, line 50:

?n = 4, ?at = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], climb on, climb off\], ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], climb on, climb off, climb on\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], climb on, climb off\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], climb on, climb off, climb on\] = (...\[\[walk, 3\], \[push, 1\], climb on, climb off\], climb on)

### plan(5, \[2, 2, box, nothing\], \[\[walk, 3\], \[push, 2\], climb on, climb off, climb on\])

Clause 9, line 50:

?n = 4, ?at = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], climb on, climb off\], ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], climb on, climb off, climb on\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], climb on, climb off\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], climb on, climb off, climb on\] = (...\[\[walk, 3\], \[push, 2\], climb on, climb off\], climb on)

### plan(3, \[3, 3, box, nothing\], \[\[walk, 1\], \[walk, 3\], climb on\])

Clause 9, line 50:

?n = 2, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\]\], ?most = 5, ?next = 3, `Joined0` = \[\[walk, 1\], \[walk, 3\], climb on\]

- plan(2, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\]\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 5
- \[\[walk, 1\], \[walk, 3\], climb on\] = (...\[\[walk, 1\], \[walk, 3\]\], climb on)

### plan(4, \[2, 2, box, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], climb on\])

Clause 9, line 50:

?n = 3, ?at = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[push, 2\]\], ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], \[push, 1\], \[push, 2\], climb on\]

- plan(3, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\]\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], \[push, 1\], \[push, 2\], climb on\] = (...\[\[walk, 3\], \[push, 1\], \[push, 2\]\], climb on)

### plan(4, \[3, 3, box, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], climb on\])

Clause 9, line 50:

?n = 3, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[push, 3\]\], ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], \[push, 1\], \[push, 3\], climb on\]

- plan(3, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\]\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], \[push, 1\], \[push, 3\], climb on\] = (...\[\[walk, 3\], \[push, 1\], \[push, 3\]\], climb on)

### plan(4, \[3, 3, box, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], climb on\])

Clause 9, line 50:

?n = 3, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[push, 3\]\], ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], \[push, 2\], \[push, 3\], climb on\]

- plan(3, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\]\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], \[push, 2\], \[push, 3\], climb on\] = (...\[\[walk, 3\], \[push, 2\], \[push, 3\]\], climb on)

### plan(5, \[1, 1, box, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 1\], climb on\])

Clause 9, line 50:

?n = 4, ?at = 1, ?holds = nothing, ?moves = \[\[walk, 3\], climb on, climb off, \[push, 1\]\], ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], climb on, climb off, \[push, 1\], climb on\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 1\]\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], climb on, climb off, \[push, 1\], climb on\] = (...\[\[walk, 3\], climb on, climb off, \[push, 1\]\], climb on)

### plan(5, \[2, 2, box, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 2\], climb on\])

Clause 9, line 50:

?n = 4, ?at = 2, ?holds = nothing, ?moves = \[\[walk, 3\], climb on, climb off, \[push, 2\]\], ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], climb on, climb off, \[push, 2\], climb on\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 2\]\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], climb on, climb off, \[push, 2\], climb on\] = (...\[\[walk, 3\], climb on, climb off, \[push, 2\]\], climb on)

### plan(4, \[2, 2, box, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], climb on\])

Clause 9, line 50:

?n = 3, ?at = 2, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[push, 2\]\], ?most = 5, ?next = 4, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[push, 2\], climb on\]

- plan(3, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\]\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[push, 2\], climb on\] = (...\[\[walk, 1\], \[walk, 3\], \[push, 2\]\], climb on)

### plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], climb on, climb off, climb on, climb off\])

Clause 10, line 57:

?n = 4, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 3\], climb on, climb off, climb on\], ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], climb on, climb off, climb on, climb off\]

- plan(4, \[3, 3, box, nothing\], \[\[walk, 3\], climb on, climb off, climb on\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], climb on, climb off, climb on, climb off\] = (...\[\[walk, 3\], climb on, climb off, climb on\], climb off)

### plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], climb on, climb off\])

Clause 10, line 57:

?n = 3, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], climb on\], ?most = 5, ?next = 4, `Joined0` = \[\[walk, 1\], \[walk, 3\], climb on, climb off\]

- plan(3, \[3, 3, box, nothing\], \[\[walk, 1\], \[walk, 3\], climb on\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 1\], \[walk, 3\], climb on, climb off\] = (...\[\[walk, 1\], \[walk, 3\], climb on\], climb off)

### plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], climb on, climb off\])

Clause 10, line 57:

?n = 4, ?at = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[push, 2\], climb on\], ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], \[push, 2\], climb on, climb off\]

- plan(4, \[2, 2, box, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], climb on\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], \[push, 2\], climb on, climb off\] = (...\[\[walk, 3\], \[push, 1\], \[push, 2\], climb on\], climb off)

### plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], climb on, climb off\])

Clause 10, line 57:

?n = 4, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[push, 3\], climb on\], ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], \[push, 3\], climb on, climb off\]

- plan(4, \[3, 3, box, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], climb on\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], \[push, 3\], climb on, climb off\] = (...\[\[walk, 3\], \[push, 1\], \[push, 3\], climb on\], climb off)

### plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], climb on, climb off\])

Clause 10, line 57:

?n = 4, ?at = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[push, 1\], climb on\], ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], \[push, 1\], climb on, climb off\]

- plan(4, \[1, 1, box, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], climb on\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], \[push, 1\], climb on, climb off\] = (...\[\[walk, 3\], \[push, 2\], \[push, 1\], climb on\], climb off)

### plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], climb on, climb off\])

Clause 10, line 57:

?n = 4, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[push, 3\], climb on\], ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], \[push, 3\], climb on, climb off\]

- plan(4, \[3, 3, box, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], climb on\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], \[push, 3\], climb on, climb off\] = (...\[\[walk, 3\], \[push, 2\], \[push, 3\], climb on\], climb off)

### plan(5, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on, climb off\])

Clause 10, line 57:

?n = 4, ?at = 1, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on\], ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on, climb off\]

- plan(4, \[1, 1, box, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on, climb off\] = (...\[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on\], climb off)

### plan(5, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], climb on, climb off\])

Clause 10, line 57:

?n = 4, ?at = 2, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[push, 2\], climb on\], ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[push, 2\], climb on, climb off\]

- plan(4, \[2, 2, box, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], climb on\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[push, 2\], climb on, climb off\] = (...\[\[walk, 1\], \[walk, 3\], \[push, 2\], climb on\], climb off)

### plan(3, \[1, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\]\])

Clause 7, line 28:

?n = 2, ?at = 2, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 2\]\], ?to = 1, ?most = 5, ?next = 3, `Joined0` = \[\[walk, 1\], \[walk, 2\], \[walk, 1\]\]

- plan(2, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 2
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 5
- \[\[walk, 1\], \[walk, 2\], \[walk, 1\]\] = (...\[\[walk, 1\], \[walk, 2\]\], \[walk, 1\])

### plan(3, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\]\])

Clause 7, line 28:

?n = 2, ?at = 2, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 2\]\], ?to = 3, ?most = 5, ?next = 3, `Joined0` = \[\[walk, 1\], \[walk, 2\], \[walk, 3\]\]

- plan(2, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 2
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 5
- \[\[walk, 1\], \[walk, 2\], \[walk, 3\]\] = (...\[\[walk, 1\], \[walk, 2\]\], \[walk, 3\])

### plan(3, \[1, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\]\])

Clause 7, line 28:

?n = 2, ?at = 3, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\]\], ?to = 1, ?most = 5, ?next = 3, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[walk, 1\]\]

- plan(2, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 3
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[walk, 1\]\] = (...\[\[walk, 1\], \[walk, 3\]\], \[walk, 1\])

### plan(3, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\]\])

Clause 7, line 28:

?n = 2, ?at = 3, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\]\], ?to = 2, ?most = 5, ?next = 3, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[walk, 2\]\]

- plan(2, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 3
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[walk, 2\]\] = (...\[\[walk, 1\], \[walk, 3\]\], \[walk, 2\])

### plan(3, \[2, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\]\])

Clause 7, line 28:

?n = 2, ?at = 1, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 1\]\], ?to = 2, ?most = 5, ?next = 3, `Joined0` = \[\[walk, 3\], \[walk, 1\], \[walk, 2\]\]

- plan(2, \[1, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 1
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 5
- \[\[walk, 3\], \[walk, 1\], \[walk, 2\]\] = (...\[\[walk, 3\], \[walk, 1\]\], \[walk, 2\])

### plan(3, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\]\])

Clause 7, line 28:

?n = 2, ?at = 1, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 1\]\], ?to = 3, ?most = 5, ?next = 3, `Joined0` = \[\[walk, 3\], \[walk, 1\], \[walk, 3\]\]

- plan(2, \[1, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 1
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 5
- \[\[walk, 3\], \[walk, 1\], \[walk, 3\]\] = (...\[\[walk, 3\], \[walk, 1\]\], \[walk, 3\])

### plan(3, \[1, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\]\])

Clause 7, line 28:

?n = 2, ?at = 2, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 2\]\], ?to = 1, ?most = 5, ?next = 3, `Joined0` = \[\[walk, 3\], \[walk, 2\], \[walk, 1\]\]

- plan(2, \[2, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 2
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 5
- \[\[walk, 3\], \[walk, 2\], \[walk, 1\]\] = (...\[\[walk, 3\], \[walk, 2\]\], \[walk, 1\])

### plan(3, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\]\])

Clause 7, line 28:

?n = 2, ?at = 2, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 2\]\], ?to = 3, ?most = 5, ?next = 3, `Joined0` = \[\[walk, 3\], \[walk, 2\], \[walk, 3\]\]

- plan(2, \[2, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 2
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 5
- \[\[walk, 3\], \[walk, 2\], \[walk, 3\]\] = (...\[\[walk, 3\], \[walk, 2\]\], \[walk, 3\])

### plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\]\])

Clause 7, line 28:

?n = 3, ?at = 2, ?box = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[walk, 2\]\], ?to = 1, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\]\]

- plan(3, \[2, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 2\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 2
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\]\] = (...\[\[walk, 3\], \[push, 1\], \[walk, 2\]\], \[walk, 1\])

### plan(4, \[3, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 3\]\])

Clause 7, line 28:

?n = 3, ?at = 2, ?box = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[walk, 2\]\], ?to = 3, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 3\]\]

- plan(3, \[2, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 2\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 2
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 3\]\] = (...\[\[walk, 3\], \[push, 1\], \[walk, 2\]\], \[walk, 3\])

### plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\]\])

Clause 7, line 28:

?n = 3, ?at = 3, ?box = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[walk, 3\]\], ?to = 1, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\]\]

- plan(3, \[3, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 3\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 3
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\]\] = (...\[\[walk, 3\], \[push, 1\], \[walk, 3\]\], \[walk, 1\])

### plan(4, \[2, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 2\]\])

Clause 7, line 28:

?n = 3, ?at = 3, ?box = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[walk, 3\]\], ?to = 2, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 2\]\]

- plan(3, \[3, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 3\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 3
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 2\]\] = (...\[\[walk, 3\], \[push, 1\], \[walk, 3\]\], \[walk, 2\])

### plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\]\])

Clause 7, line 28:

?n = 3, ?at = 1, ?box = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[walk, 1\]\], ?to = 2, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\]\]

- plan(3, \[1, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 1\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 1
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\]\] = (...\[\[walk, 3\], \[push, 2\], \[walk, 1\]\], \[walk, 2\])

### plan(4, \[3, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 3\]\])

Clause 7, line 28:

?n = 3, ?at = 1, ?box = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[walk, 1\]\], ?to = 3, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 3\]\]

- plan(3, \[1, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 1\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 1
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 3\]\] = (...\[\[walk, 3\], \[push, 2\], \[walk, 1\]\], \[walk, 3\])

### plan(4, \[1, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 1\]\])

Clause 7, line 28:

?n = 3, ?at = 3, ?box = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[walk, 3\]\], ?to = 1, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 1\]\]

- plan(3, \[3, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 3\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 3
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 1\]\] = (...\[\[walk, 3\], \[push, 2\], \[walk, 3\]\], \[walk, 1\])

### plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\]\])

Clause 7, line 28:

?n = 3, ?at = 3, ?box = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[walk, 3\]\], ?to = 2, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\]\]

- plan(3, \[3, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 3\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 3
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\]\] = (...\[\[walk, 3\], \[push, 2\], \[walk, 3\]\], \[walk, 2\])

### plan(5, \[2, 3, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[walk, 1\], \[walk, 2\]\])

Clause 7, line 28:

?n = 4, ?at = 1, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], climb on, climb off, \[walk, 1\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], climb on, climb off, \[walk, 1\], \[walk, 2\]\]

- plan(4, \[1, 3, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[walk, 1\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], climb on, climb off, \[walk, 1\], \[walk, 2\]\] = (...\[\[walk, 3\], climb on, climb off, \[walk, 1\]\], \[walk, 2\])

### plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[walk, 1\], \[walk, 3\]\])

Clause 7, line 28:

?n = 4, ?at = 1, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], climb on, climb off, \[walk, 1\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], climb on, climb off, \[walk, 1\], \[walk, 3\]\]

- plan(4, \[1, 3, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[walk, 1\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], climb on, climb off, \[walk, 1\], \[walk, 3\]\] = (...\[\[walk, 3\], climb on, climb off, \[walk, 1\]\], \[walk, 3\])

### plan(5, \[1, 3, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[walk, 2\], \[walk, 1\]\])

Clause 7, line 28:

?n = 4, ?at = 2, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], climb on, climb off, \[walk, 2\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], climb on, climb off, \[walk, 2\], \[walk, 1\]\]

- plan(4, \[2, 3, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[walk, 2\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], climb on, climb off, \[walk, 2\], \[walk, 1\]\] = (...\[\[walk, 3\], climb on, climb off, \[walk, 2\]\], \[walk, 1\])

### plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[walk, 2\], \[walk, 3\]\])

Clause 7, line 28:

?n = 4, ?at = 2, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], climb on, climb off, \[walk, 2\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], climb on, climb off, \[walk, 2\], \[walk, 3\]\]

- plan(4, \[2, 3, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[walk, 2\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], climb on, climb off, \[walk, 2\], \[walk, 3\]\] = (...\[\[walk, 3\], climb on, climb off, \[walk, 2\]\], \[walk, 3\])

### plan(4, \[1, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 1\]\])

Clause 7, line 28:

?n = 3, ?at = 2, ?box = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[push, 2\]\], ?to = 1, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 1\]\]

- plan(3, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 2
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 1\]\] = (...\[\[walk, 3\], \[push, 1\], \[push, 2\]\], \[walk, 1\])

### plan(4, \[3, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 3\]\])

Clause 7, line 28:

?n = 3, ?at = 2, ?box = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[push, 2\]\], ?to = 3, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 3\]\]

- plan(3, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 2
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 3\]\] = (...\[\[walk, 3\], \[push, 1\], \[push, 2\]\], \[walk, 3\])

### plan(4, \[1, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 1\]\])

Clause 7, line 28:

?n = 3, ?at = 3, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[push, 3\]\], ?to = 1, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 1\]\]

- plan(3, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 3
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 1\]\] = (...\[\[walk, 3\], \[push, 1\], \[push, 3\]\], \[walk, 1\])

### plan(4, \[2, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 2\]\])

Clause 7, line 28:

?n = 3, ?at = 3, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[push, 3\]\], ?to = 2, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 2\]\]

- plan(3, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 3
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 2\]\] = (...\[\[walk, 3\], \[push, 1\], \[push, 3\]\], \[walk, 2\])

### plan(4, \[2, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 2\]\])

Clause 7, line 28:

?n = 3, ?at = 1, ?box = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[push, 1\]\], ?to = 2, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 2\]\]

- plan(3, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 1
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 2\]\] = (...\[\[walk, 3\], \[push, 2\], \[push, 1\]\], \[walk, 2\])

### plan(4, \[3, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 3\]\])

Clause 7, line 28:

?n = 3, ?at = 1, ?box = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[push, 1\]\], ?to = 3, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 3\]\]

- plan(3, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 1
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 3\]\] = (...\[\[walk, 3\], \[push, 2\], \[push, 1\]\], \[walk, 3\])

### plan(4, \[1, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 1\]\])

Clause 7, line 28:

?n = 3, ?at = 3, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[push, 3\]\], ?to = 1, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 1\]\]

- plan(3, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 3
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 1\]\] = (...\[\[walk, 3\], \[push, 2\], \[push, 3\]\], \[walk, 1\])

### plan(4, \[2, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 2\]\])

Clause 7, line 28:

?n = 3, ?at = 3, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[push, 3\]\], ?to = 2, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 2\]\]

- plan(3, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 3
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 2\]\] = (...\[\[walk, 3\], \[push, 2\], \[push, 3\]\], \[walk, 2\])

### plan(5, \[2, 1, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 1\], \[walk, 2\]\])

Clause 7, line 28:

?n = 4, ?at = 1, ?box = 1, ?holds = nothing, ?moves = \[\[walk, 3\], climb on, climb off, \[push, 1\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], climb on, climb off, \[push, 1\], \[walk, 2\]\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 1\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], climb on, climb off, \[push, 1\], \[walk, 2\]\] = (...\[\[walk, 3\], climb on, climb off, \[push, 1\]\], \[walk, 2\])

### plan(5, \[3, 1, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 1\], \[walk, 3\]\])

Clause 7, line 28:

?n = 4, ?at = 1, ?box = 1, ?holds = nothing, ?moves = \[\[walk, 3\], climb on, climb off, \[push, 1\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], climb on, climb off, \[push, 1\], \[walk, 3\]\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 1\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], climb on, climb off, \[push, 1\], \[walk, 3\]\] = (...\[\[walk, 3\], climb on, climb off, \[push, 1\]\], \[walk, 3\])

### plan(5, \[1, 2, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 2\], \[walk, 1\]\])

Clause 7, line 28:

?n = 4, ?at = 2, ?box = 2, ?holds = nothing, ?moves = \[\[walk, 3\], climb on, climb off, \[push, 2\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], climb on, climb off, \[push, 2\], \[walk, 1\]\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 2\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], climb on, climb off, \[push, 2\], \[walk, 1\]\] = (...\[\[walk, 3\], climb on, climb off, \[push, 2\]\], \[walk, 1\])

### plan(5, \[3, 2, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 2\], \[walk, 3\]\])

Clause 7, line 28:

?n = 4, ?at = 2, ?box = 2, ?holds = nothing, ?moves = \[\[walk, 3\], climb on, climb off, \[push, 2\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], climb on, climb off, \[push, 2\], \[walk, 3\]\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 2\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], climb on, climb off, \[push, 2\], \[walk, 3\]\] = (...\[\[walk, 3\], climb on, climb off, \[push, 2\]\], \[walk, 3\])

### plan(4, \[2, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 2\]\])

Clause 7, line 28:

?n = 3, ?at = 1, ?box = 1, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[push, 1\]\], ?to = 2, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 2\]\]

- plan(3, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 1
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 2\]\] = (...\[\[walk, 1\], \[walk, 3\], \[push, 1\]\], \[walk, 2\])

### plan(4, \[3, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 3\]\])

Clause 7, line 28:

?n = 3, ?at = 1, ?box = 1, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[push, 1\]\], ?to = 3, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 3\]\]

- plan(3, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 1
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 3\]\] = (...\[\[walk, 1\], \[walk, 3\], \[push, 1\]\], \[walk, 3\])

### plan(4, \[1, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 1\]\])

Clause 7, line 28:

?n = 3, ?at = 2, ?box = 2, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[push, 2\]\], ?to = 1, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 1\]\]

- plan(3, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 2
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 1\]\] = (...\[\[walk, 1\], \[walk, 3\], \[push, 2\]\], \[walk, 1\])

### plan(4, \[3, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 3\]\])

Clause 7, line 28:

?n = 3, ?at = 2, ?box = 2, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[push, 2\]\], ?to = 3, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 3\]\]

- plan(3, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 2
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 3\]\] = (...\[\[walk, 1\], \[walk, 3\], \[push, 2\]\], \[walk, 3\])

### plan(5, \[1, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], climb on, climb off, \[walk, 1\]\])

Clause 7, line 28:

?n = 4, ?at = 3, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], climb on, climb off\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], climb on, climb off, \[walk, 1\]\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], climb on, climb off\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], climb on, climb off, \[walk, 1\]\] = (...\[\[walk, 1\], \[walk, 3\], climb on, climb off\], \[walk, 1\])

### plan(5, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], climb on, climb off, \[walk, 2\]\])

Clause 7, line 28:

?n = 4, ?at = 3, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], climb on, climb off\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], climb on, climb off, \[walk, 2\]\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], climb on, climb off\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], climb on, climb off, \[walk, 2\]\] = (...\[\[walk, 1\], \[walk, 3\], climb on, climb off\], \[walk, 2\])

### plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\]\])

Clause 8, line 39:

?n = 3, ?at = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[push, 2\]\], ?to = 1, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\]\]

- plan(3, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 2
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\]\] = (...\[\[walk, 3\], \[push, 1\], \[push, 2\]\], \[push, 1\])

### plan(4, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\]\])

Clause 8, line 39:

?n = 3, ?at = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[push, 2\]\], ?to = 3, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\]\]

- plan(3, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 2
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\]\] = (...\[\[walk, 3\], \[push, 1\], \[push, 2\]\], \[push, 3\])

### plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\]\])

Clause 8, line 39:

?n = 3, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[push, 3\]\], ?to = 1, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\]\]

- plan(3, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 3
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\]\] = (...\[\[walk, 3\], \[push, 1\], \[push, 3\]\], \[push, 1\])

### plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\]\])

Clause 8, line 39:

?n = 3, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[push, 3\]\], ?to = 2, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\]\]

- plan(3, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 3
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\]\] = (...\[\[walk, 3\], \[push, 1\], \[push, 3\]\], \[push, 2\])

### plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\]\])

Clause 8, line 39:

?n = 3, ?at = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[push, 1\]\], ?to = 2, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\]\]

- plan(3, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 1
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\]\] = (...\[\[walk, 3\], \[push, 2\], \[push, 1\]\], \[push, 2\])

### plan(4, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\]\])

Clause 8, line 39:

?n = 3, ?at = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[push, 1\]\], ?to = 3, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\]\]

- plan(3, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 1
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\]\] = (...\[\[walk, 3\], \[push, 2\], \[push, 1\]\], \[push, 3\])

### plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\]\])

Clause 8, line 39:

?n = 3, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[push, 3\]\], ?to = 1, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\]\]

- plan(3, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 3
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\]\] = (...\[\[walk, 3\], \[push, 2\], \[push, 3\]\], \[push, 1\])

### plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\]\])

Clause 8, line 39:

?n = 3, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[push, 3\]\], ?to = 2, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\]\]

- plan(3, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 3
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\]\] = (...\[\[walk, 3\], \[push, 2\], \[push, 3\]\], \[push, 2\])

### plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 1\], \[push, 2\]\])

Clause 8, line 39:

?n = 4, ?at = 1, ?holds = nothing, ?moves = \[\[walk, 3\], climb on, climb off, \[push, 1\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], climb on, climb off, \[push, 1\], \[push, 2\]\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 1\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], climb on, climb off, \[push, 1\], \[push, 2\]\] = (...\[\[walk, 3\], climb on, climb off, \[push, 1\]\], \[push, 2\])

### plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 1\], \[push, 3\]\])

Clause 8, line 39:

?n = 4, ?at = 1, ?holds = nothing, ?moves = \[\[walk, 3\], climb on, climb off, \[push, 1\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], climb on, climb off, \[push, 1\], \[push, 3\]\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 1\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], climb on, climb off, \[push, 1\], \[push, 3\]\] = (...\[\[walk, 3\], climb on, climb off, \[push, 1\]\], \[push, 3\])

### plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 2\], \[push, 1\]\])

Clause 8, line 39:

?n = 4, ?at = 2, ?holds = nothing, ?moves = \[\[walk, 3\], climb on, climb off, \[push, 2\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], climb on, climb off, \[push, 2\], \[push, 1\]\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 2\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], climb on, climb off, \[push, 2\], \[push, 1\]\] = (...\[\[walk, 3\], climb on, climb off, \[push, 2\]\], \[push, 1\])

### plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 2\], \[push, 3\]\])

Clause 8, line 39:

?n = 4, ?at = 2, ?holds = nothing, ?moves = \[\[walk, 3\], climb on, climb off, \[push, 2\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], climb on, climb off, \[push, 2\], \[push, 3\]\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 2\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], climb on, climb off, \[push, 2\], \[push, 3\]\] = (...\[\[walk, 3\], climb on, climb off, \[push, 2\]\], \[push, 3\])

### plan(4, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\]\])

Clause 8, line 39:

?n = 3, ?at = 1, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[push, 1\]\], ?to = 2, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\]\]

- plan(3, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 1
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\]\] = (...\[\[walk, 1\], \[walk, 3\], \[push, 1\]\], \[push, 2\])

### plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\]\])

Clause 8, line 39:

?n = 3, ?at = 1, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[push, 1\]\], ?to = 3, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\]\]

- plan(3, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 1
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\]\] = (...\[\[walk, 1\], \[walk, 3\], \[push, 1\]\], \[push, 3\])

### plan(4, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\]\])

Clause 8, line 39:

?n = 3, ?at = 2, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[push, 2\]\], ?to = 1, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\]\]

- plan(3, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 2
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\]\] = (...\[\[walk, 1\], \[walk, 3\], \[push, 2\]\], \[push, 1\])

### plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\]\])

Clause 8, line 39:

?n = 3, ?at = 2, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[push, 2\]\], ?to = 3, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\]\]

- plan(3, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 2
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\]\] = (...\[\[walk, 1\], \[walk, 3\], \[push, 2\]\], \[push, 3\])

### plan(5, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], climb on, climb off, \[push, 1\]\])

Clause 8, line 39:

?n = 4, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], climb on, climb off\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], climb on, climb off, \[push, 1\]\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], climb on, climb off\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], climb on, climb off, \[push, 1\]\] = (...\[\[walk, 1\], \[walk, 3\], climb on, climb off\], \[push, 1\])

### plan(5, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], climb on, climb off, \[push, 2\]\])

Clause 8, line 39:

?n = 4, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], climb on, climb off\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], climb on, climb off, \[push, 2\]\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], climb on, climb off\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], climb on, climb off, \[push, 2\]\] = (...\[\[walk, 1\], \[walk, 3\], climb on, climb off\], \[push, 2\])

### plan(4, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\]\])

Clause 8, line 39:

?n = 3, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 2\], \[walk, 3\]\], ?to = 1, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\]\]

- plan(3, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 3
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\]\] = (...\[\[walk, 1\], \[walk, 2\], \[walk, 3\]\], \[push, 1\])

### plan(4, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\]\])

Clause 8, line 39:

?n = 3, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 2\], \[walk, 3\]\], ?to = 2, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\]\]

- plan(3, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 3
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\]\] = (...\[\[walk, 1\], \[walk, 2\], \[walk, 3\]\], \[push, 2\])

### plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\]\])

Clause 8, line 39:

?n = 3, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 1\], \[walk, 3\]\], ?to = 1, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\]\]

- plan(3, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 3
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\]\] = (...\[\[walk, 3\], \[walk, 1\], \[walk, 3\]\], \[push, 1\])

### plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\]\])

Clause 8, line 39:

?n = 3, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 1\], \[walk, 3\]\], ?to = 2, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\]\]

- plan(3, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 3
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\]\] = (...\[\[walk, 3\], \[walk, 1\], \[walk, 3\]\], \[push, 2\])

### plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\]\])

Clause 8, line 39:

?n = 3, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 2\], \[walk, 3\]\], ?to = 1, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\]\]

- plan(3, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 3
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\]\] = (...\[\[walk, 3\], \[walk, 2\], \[walk, 3\]\], \[push, 1\])

### plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\]\])

Clause 8, line 39:

?n = 3, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 2\], \[walk, 3\]\], ?to = 2, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\]\]

- plan(3, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 3
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\]\] = (...\[\[walk, 3\], \[walk, 2\], \[walk, 3\]\], \[push, 2\])

### plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\], \[push, 2\]\])

Clause 8, line 39:

?n = 4, ?at = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\], \[push, 2\]\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\], \[push, 2\]\] = (...\[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\]\], \[push, 2\])

### plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\], \[push, 3\]\])

Clause 8, line 39:

?n = 4, ?at = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\], \[push, 3\]\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\], \[push, 3\]\] = (...\[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\]\], \[push, 3\])

### plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\], \[push, 2\]\])

Clause 8, line 39:

?n = 4, ?at = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\], \[push, 2\]\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\], \[push, 2\]\] = (...\[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\]\], \[push, 2\])

### plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\], \[push, 3\]\])

Clause 8, line 39:

?n = 4, ?at = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\], \[push, 3\]\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\], \[push, 3\]\] = (...\[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\]\], \[push, 3\])

### plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\], \[push, 1\]\])

Clause 8, line 39:

?n = 4, ?at = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\], \[push, 1\]\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\], \[push, 1\]\] = (...\[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\]\], \[push, 1\])

### plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\], \[push, 3\]\])

Clause 8, line 39:

?n = 4, ?at = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\], \[push, 3\]\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\], \[push, 3\]\] = (...\[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\]\], \[push, 3\])

### plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\], \[push, 1\]\])

Clause 8, line 39:

?n = 4, ?at = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\], \[push, 1\]\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\], \[push, 1\]\] = (...\[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\]\], \[push, 1\])

### plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\], \[push, 3\]\])

Clause 8, line 39:

?n = 4, ?at = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\], \[push, 3\]\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\], \[push, 3\]\] = (...\[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\]\], \[push, 3\])

### plan(5, \[3, 3, box, nothing\], \[\[walk, 1\], \[walk, 3\], climb on, climb off, climb on\])

Clause 9, line 50:

?n = 4, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], climb on, climb off\], ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], climb on, climb off, climb on\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], climb on, climb off\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], climb on, climb off, climb on\] = (...\[\[walk, 1\], \[walk, 3\], climb on, climb off\], climb on)

### plan(4, \[3, 3, box, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], climb on\])

Clause 9, line 50:

?n = 3, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 2\], \[walk, 3\]\], ?most = 5, ?next = 4, `Joined0` = \[\[walk, 1\], \[walk, 2\], \[walk, 3\], climb on\]

- plan(3, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\]\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 1\], \[walk, 2\], \[walk, 3\], climb on\] = (...\[\[walk, 1\], \[walk, 2\], \[walk, 3\]\], climb on)

### plan(4, \[3, 3, box, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], climb on\])

Clause 9, line 50:

?n = 3, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 1\], \[walk, 3\]\], ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], \[walk, 1\], \[walk, 3\], climb on\]

- plan(3, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\]\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], \[walk, 1\], \[walk, 3\], climb on\] = (...\[\[walk, 3\], \[walk, 1\], \[walk, 3\]\], climb on)

### plan(4, \[3, 3, box, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], climb on\])

Clause 9, line 50:

?n = 3, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 2\], \[walk, 3\]\], ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], \[walk, 2\], \[walk, 3\], climb on\]

- plan(3, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\]\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], \[walk, 2\], \[walk, 3\], climb on\] = (...\[\[walk, 3\], \[walk, 2\], \[walk, 3\]\], climb on)

### plan(5, \[1, 1, box, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\], climb on\])

Clause 9, line 50:

?n = 4, ?at = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\]\], ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\], climb on\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\]\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\], climb on\] = (...\[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\]\], climb on)

### plan(5, \[1, 1, box, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\], climb on\])

Clause 9, line 50:

?n = 4, ?at = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\]\], ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\], climb on\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\]\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\], climb on\] = (...\[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\]\], climb on)

### plan(5, \[2, 2, box, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\], climb on\])

Clause 9, line 50:

?n = 4, ?at = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\]\], ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\], climb on\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\]\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\], climb on\] = (...\[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\]\], climb on)

### plan(5, \[2, 2, box, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\], climb on\])

Clause 9, line 50:

?n = 4, ?at = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\]\], ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\], climb on\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\]\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\], climb on\] = (...\[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\]\], climb on)

### plan(5, \[1, 1, box, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\], climb on\])

Clause 9, line 50:

?n = 4, ?at = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\]\], ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\], climb on\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\]\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\], climb on\] = (...\[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\]\], climb on)

### plan(5, \[3, 3, box, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\], climb on\])

Clause 9, line 50:

?n = 4, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\]\], ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\], climb on\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\]\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\], climb on\] = (...\[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\]\], climb on)

### plan(5, \[1, 1, box, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\], climb on\])

Clause 9, line 50:

?n = 4, ?at = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\]\], ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\], climb on\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\]\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\], climb on\] = (...\[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\]\], climb on)

### plan(5, \[2, 2, box, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\], climb on\])

Clause 9, line 50:

?n = 4, ?at = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\]\], ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\], climb on\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\]\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\], climb on\] = (...\[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\]\], climb on)

### plan(5, \[2, 2, box, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\], climb on\])

Clause 9, line 50:

?n = 4, ?at = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\]\], ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\], climb on\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\]\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\], climb on\] = (...\[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\]\], climb on)

### plan(5, \[3, 3, box, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\], climb on\])

Clause 9, line 50:

?n = 4, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\]\], ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\], climb on\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\]\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\], climb on\] = (...\[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\]\], climb on)

### plan(5, \[1, 1, box, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\], climb on\])

Clause 9, line 50:

?n = 4, ?at = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\]\], ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\], climb on\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\]\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\], climb on\] = (...\[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\]\], climb on)

### plan(5, \[2, 2, box, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\], climb on\])

Clause 9, line 50:

?n = 4, ?at = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\]\], ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\], climb on\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\]\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\], climb on\] = (...\[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\]\], climb on)

### plan(5, \[2, 2, box, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\], climb on\])

Clause 9, line 50:

?n = 4, ?at = 2, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\]\], ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\], climb on\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\]\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\], climb on\] = (...\[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\]\], climb on)

### plan(5, \[3, 3, box, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\], climb on\])

Clause 9, line 50:

?n = 4, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\]\], ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\], climb on\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\]\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\], climb on\] = (...\[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\]\], climb on)

### plan(5, \[1, 1, box, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\], climb on\])

Clause 9, line 50:

?n = 4, ?at = 1, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\]\], ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\], climb on\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\]\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\], climb on\] = (...\[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\]\], climb on)

### plan(5, \[3, 3, box, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\], climb on\])

Clause 9, line 50:

?n = 4, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\]\], ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\], climb on\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\]\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\], climb on\] = (...\[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\]\], climb on)

### plan(5, \[1, 1, box, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\], climb on\])

Clause 9, line 50:

?n = 4, ?at = 1, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\]\], ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\], climb on\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\]\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\], climb on\] = (...\[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\]\], climb on)

### plan(5, \[2, 2, box, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\], climb on\])

Clause 9, line 50:

?n = 4, ?at = 2, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\]\], ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\], climb on\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\]\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\], climb on\] = (...\[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\]\], climb on)

### plan(5, \[1, 1, box, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\], climb on\])

Clause 9, line 50:

?n = 4, ?at = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\]\], ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\], climb on\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\]\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\], climb on\] = (...\[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\]\], climb on)

### plan(5, \[2, 2, box, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\], climb on\])

Clause 9, line 50:

?n = 4, ?at = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\]\], ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\], climb on\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\]\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\], climb on\] = (...\[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\]\], climb on)

### plan(5, \[1, 1, box, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\], climb on\])

Clause 9, line 50:

?n = 4, ?at = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\]\], ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\], climb on\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\]\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\], climb on\] = (...\[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\]\], climb on)

### plan(5, \[2, 2, box, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\], climb on\])

Clause 9, line 50:

?n = 4, ?at = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\]\], ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\], climb on\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\]\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\], climb on\] = (...\[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\]\], climb on)

### plan(5, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], climb on, climb off\])

Clause 10, line 57:

?n = 4, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 2\], \[walk, 3\], climb on\], ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 2\], \[walk, 3\], climb on, climb off\]

- plan(4, \[3, 3, box, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], climb on\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 2\], \[walk, 3\], climb on, climb off\] = (...\[\[walk, 1\], \[walk, 2\], \[walk, 3\], climb on\], climb off)

### plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], climb on, climb off\])

Clause 10, line 57:

?n = 4, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 1\], \[walk, 3\], climb on\], ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[walk, 1\], \[walk, 3\], climb on, climb off\]

- plan(4, \[3, 3, box, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], climb on\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[walk, 1\], \[walk, 3\], climb on, climb off\] = (...\[\[walk, 3\], \[walk, 1\], \[walk, 3\], climb on\], climb off)

### plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], climb on, climb off\])

Clause 10, line 57:

?n = 4, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 2\], \[walk, 3\], climb on\], ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[walk, 2\], \[walk, 3\], climb on, climb off\]

- plan(4, \[3, 3, box, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], climb on\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[walk, 2\], \[walk, 3\], climb on, climb off\] = (...\[\[walk, 3\], \[walk, 2\], \[walk, 3\], climb on\], climb off)

### plan(4, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\])

Clause 7, line 28:

?n = 3, ?at = 1, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 2\], \[walk, 1\]\], ?to = 2, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\]

- plan(3, \[1, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 1
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\] = (...\[\[walk, 1\], \[walk, 2\], \[walk, 1\]\], \[walk, 2\])

### plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\])

Clause 7, line 28:

?n = 3, ?at = 1, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 2\], \[walk, 1\]\], ?to = 3, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\]

- plan(3, \[1, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 1
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\] = (...\[\[walk, 1\], \[walk, 2\], \[walk, 1\]\], \[walk, 3\])

### plan(4, \[1, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\])

Clause 7, line 28:

?n = 3, ?at = 3, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 2\], \[walk, 3\]\], ?to = 1, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\]

- plan(3, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 3
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\] = (...\[\[walk, 1\], \[walk, 2\], \[walk, 3\]\], \[walk, 1\])

### plan(4, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\])

Clause 7, line 28:

?n = 3, ?at = 3, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 2\], \[walk, 3\]\], ?to = 2, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\]

- plan(3, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 3
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\] = (...\[\[walk, 1\], \[walk, 2\], \[walk, 3\]\], \[walk, 2\])

### plan(4, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\])

Clause 7, line 28:

?n = 3, ?at = 1, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[walk, 1\]\], ?to = 2, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\]

- plan(3, \[1, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 1
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\] = (...\[\[walk, 1\], \[walk, 3\], \[walk, 1\]\], \[walk, 2\])

### plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\])

Clause 7, line 28:

?n = 3, ?at = 1, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[walk, 1\]\], ?to = 3, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\]

- plan(3, \[1, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 1
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\] = (...\[\[walk, 1\], \[walk, 3\], \[walk, 1\]\], \[walk, 3\])

### plan(4, \[1, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\])

Clause 7, line 28:

?n = 3, ?at = 2, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[walk, 2\]\], ?to = 1, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\]

- plan(3, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 2
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\] = (...\[\[walk, 1\], \[walk, 3\], \[walk, 2\]\], \[walk, 1\])

### plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\])

Clause 7, line 28:

?n = 3, ?at = 2, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[walk, 2\]\], ?to = 3, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\]

- plan(3, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 2
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\] = (...\[\[walk, 1\], \[walk, 3\], \[walk, 2\]\], \[walk, 3\])

### plan(4, \[1, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 1\]\])

Clause 7, line 28:

?n = 3, ?at = 2, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 1\], \[walk, 2\]\], ?to = 1, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 1\]\]

- plan(3, \[2, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 2
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 1\]\] = (...\[\[walk, 3\], \[walk, 1\], \[walk, 2\]\], \[walk, 1\])

### plan(4, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\])

Clause 7, line 28:

?n = 3, ?at = 2, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 1\], \[walk, 2\]\], ?to = 3, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\]

- plan(3, \[2, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 2
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\] = (...\[\[walk, 3\], \[walk, 1\], \[walk, 2\]\], \[walk, 3\])

### plan(4, \[1, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 1\]\])

Clause 7, line 28:

?n = 3, ?at = 3, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 1\], \[walk, 3\]\], ?to = 1, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 1\]\]

- plan(3, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 3
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 1\]\] = (...\[\[walk, 3\], \[walk, 1\], \[walk, 3\]\], \[walk, 1\])

### plan(4, \[2, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\])

Clause 7, line 28:

?n = 3, ?at = 3, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 1\], \[walk, 3\]\], ?to = 2, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\]

- plan(3, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 3
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\] = (...\[\[walk, 3\], \[walk, 1\], \[walk, 3\]\], \[walk, 2\])

### plan(4, \[2, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\])

Clause 7, line 28:

?n = 3, ?at = 1, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 2\], \[walk, 1\]\], ?to = 2, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\]

- plan(3, \[1, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 1
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\] = (...\[\[walk, 3\], \[walk, 2\], \[walk, 1\]\], \[walk, 2\])

### plan(4, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\])

Clause 7, line 28:

?n = 3, ?at = 1, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 2\], \[walk, 1\]\], ?to = 3, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\]

- plan(3, \[1, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 1
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\] = (...\[\[walk, 3\], \[walk, 2\], \[walk, 1\]\], \[walk, 3\])

### plan(4, \[1, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\])

Clause 7, line 28:

?n = 3, ?at = 3, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 2\], \[walk, 3\]\], ?to = 1, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\]

- plan(3, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 3
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\] = (...\[\[walk, 3\], \[walk, 2\], \[walk, 3\]\], \[walk, 1\])

### plan(4, \[2, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\])

Clause 7, line 28:

?n = 3, ?at = 3, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 2\], \[walk, 3\]\], ?to = 2, ?most = 5, ?next = 4, `Joined0` = \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\]

- plan(3, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 3
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5
- \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\] = (...\[\[walk, 3\], \[walk, 2\], \[walk, 3\]\], \[walk, 2\])

### plan(5, \[2, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\])

Clause 7, line 28:

?n = 4, ?at = 1, ?box = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\] = (...\[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\]\], \[walk, 2\])

### plan(5, \[3, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\])

Clause 7, line 28:

?n = 4, ?at = 1, ?box = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\] = (...\[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\]\], \[walk, 3\])

### plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\])

Clause 7, line 28:

?n = 4, ?at = 3, ?box = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 3\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\]

- plan(4, \[3, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 3\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\] = (...\[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 3\]\], \[walk, 1\])

### plan(5, \[2, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\])

Clause 7, line 28:

?n = 4, ?at = 3, ?box = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 3\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\]

- plan(4, \[3, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 3\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\] = (...\[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 3\]\], \[walk, 2\])

### plan(5, \[2, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\])

Clause 7, line 28:

?n = 4, ?at = 1, ?box = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\] = (...\[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\]\], \[walk, 2\])

### plan(5, \[3, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\])

Clause 7, line 28:

?n = 4, ?at = 1, ?box = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\] = (...\[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\]\], \[walk, 3\])

### plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\])

Clause 7, line 28:

?n = 4, ?at = 2, ?box = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 2\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\]

- plan(4, \[2, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 2\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\] = (...\[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 2\]\], \[walk, 1\])

### plan(5, \[3, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\])

Clause 7, line 28:

?n = 4, ?at = 2, ?box = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 2\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\]

- plan(4, \[2, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 2\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\] = (...\[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 2\]\], \[walk, 3\])

### plan(5, \[1, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\], \[walk, 1\]\])

Clause 7, line 28:

?n = 4, ?at = 2, ?box = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\], \[walk, 1\]\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\], \[walk, 1\]\] = (...\[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\]\], \[walk, 1\])

### plan(5, \[3, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\])

Clause 7, line 28:

?n = 4, ?at = 2, ?box = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\] = (...\[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\]\], \[walk, 3\])

### plan(5, \[1, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 3\], \[walk, 1\]\])

Clause 7, line 28:

?n = 4, ?at = 3, ?box = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 3\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 3\], \[walk, 1\]\]

- plan(4, \[3, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 3\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 3\], \[walk, 1\]\] = (...\[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 3\]\], \[walk, 1\])

### plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\])

Clause 7, line 28:

?n = 4, ?at = 3, ?box = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 3\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\]

- plan(4, \[3, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 3\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\] = (...\[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 3\]\], \[walk, 2\])

### plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\])

Clause 7, line 28:

?n = 4, ?at = 1, ?box = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 1\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\]

- plan(4, \[1, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 1\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\] = (...\[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 1\]\], \[walk, 2\])

### plan(5, \[3, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\])

Clause 7, line 28:

?n = 4, ?at = 1, ?box = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 1\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\]

- plan(4, \[1, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 1\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\] = (...\[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 1\]\], \[walk, 3\])

### plan(5, \[1, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\])

Clause 7, line 28:

?n = 4, ?at = 2, ?box = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\] = (...\[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\]\], \[walk, 1\])

### plan(5, \[3, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\])

Clause 7, line 28:

?n = 4, ?at = 2, ?box = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\] = (...\[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\]\], \[walk, 3\])

### plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 1\], \[walk, 2\]\])

Clause 7, line 28:

?n = 4, ?at = 1, ?box = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 1\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 1\], \[walk, 2\]\]

- plan(4, \[1, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 1\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 1\], \[walk, 2\]\] = (...\[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 1\]\], \[walk, 2\])

### plan(5, \[3, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 1\], \[walk, 3\]\])

Clause 7, line 28:

?n = 4, ?at = 1, ?box = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 1\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 1\], \[walk, 3\]\]

- plan(4, \[1, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 1\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 1\], \[walk, 3\]\] = (...\[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 1\]\], \[walk, 3\])

### plan(5, \[1, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 3\], \[walk, 1\]\])

Clause 7, line 28:

?n = 4, ?at = 3, ?box = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 3\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 3\], \[walk, 1\]\]

- plan(4, \[3, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 3\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 3\], \[walk, 1\]\] = (...\[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 3\]\], \[walk, 1\])

### plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 3\], \[walk, 2\]\])

Clause 7, line 28:

?n = 4, ?at = 3, ?box = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 3\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 3\], \[walk, 2\]\]

- plan(4, \[3, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 3\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 3\], \[walk, 2\]\] = (...\[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 3\]\], \[walk, 2\])

### plan(5, \[2, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 1\], \[walk, 2\]\])

Clause 7, line 28:

?n = 4, ?at = 1, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 1\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 1\], \[walk, 2\]\]

- plan(4, \[1, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 1\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 1\], \[walk, 2\]\] = (...\[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 1\]\], \[walk, 2\])

### plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 1\], \[walk, 3\]\])

Clause 7, line 28:

?n = 4, ?at = 1, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 1\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 1\], \[walk, 3\]\]

- plan(4, \[1, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 1\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 1\], \[walk, 3\]\] = (...\[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 1\]\], \[walk, 3\])

### plan(5, \[1, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 2\], \[walk, 1\]\])

Clause 7, line 28:

?n = 4, ?at = 2, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 2\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 2\], \[walk, 1\]\]

- plan(4, \[2, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 2\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 2\], \[walk, 1\]\] = (...\[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 2\]\], \[walk, 1\])

### plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 2\], \[walk, 3\]\])

Clause 7, line 28:

?n = 4, ?at = 2, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 2\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 2\], \[walk, 3\]\]

- plan(4, \[2, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 2\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 2\], \[walk, 3\]\] = (...\[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 2\]\], \[walk, 3\])

### plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 2\], \[walk, 1\]\])

Clause 7, line 28:

?n = 4, ?at = 2, ?box = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 2\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 2\], \[walk, 1\]\]

- plan(4, \[2, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 2\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 2\], \[walk, 1\]\] = (...\[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 2\]\], \[walk, 1\])

### plan(5, \[3, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 2\], \[walk, 3\]\])

Clause 7, line 28:

?n = 4, ?at = 2, ?box = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 2\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 2\], \[walk, 3\]\]

- plan(4, \[2, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 2\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 2\], \[walk, 3\]\] = (...\[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 2\]\], \[walk, 3\])

### plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 3\], \[walk, 1\]\])

Clause 7, line 28:

?n = 4, ?at = 3, ?box = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 3\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 3\], \[walk, 1\]\]

- plan(4, \[3, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 3\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 3\], \[walk, 1\]\] = (...\[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 3\]\], \[walk, 1\])

### plan(5, \[2, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 3\], \[walk, 2\]\])

Clause 7, line 28:

?n = 4, ?at = 3, ?box = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 3\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 3\], \[walk, 2\]\]

- plan(4, \[3, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 3\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 3\], \[walk, 2\]\] = (...\[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 3\]\], \[walk, 2\])

### plan(5, \[2, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 1\], \[walk, 2\]\])

Clause 7, line 28:

?n = 4, ?at = 1, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 1\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 1\], \[walk, 2\]\]

- plan(4, \[1, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 1\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 1\], \[walk, 2\]\] = (...\[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 1\]\], \[walk, 2\])

### plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 1\], \[walk, 3\]\])

Clause 7, line 28:

?n = 4, ?at = 1, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 1\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 1\], \[walk, 3\]\]

- plan(4, \[1, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 1\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 1\], \[walk, 3\]\] = (...\[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 1\]\], \[walk, 3\])

### plan(5, \[1, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 2\], \[walk, 1\]\])

Clause 7, line 28:

?n = 4, ?at = 2, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 2\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 2\], \[walk, 1\]\]

- plan(4, \[2, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 2\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 2\], \[walk, 1\]\] = (...\[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 2\]\], \[walk, 1\])

### plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 2\], \[walk, 3\]\])

Clause 7, line 28:

?n = 4, ?at = 2, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 2\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 2\], \[walk, 3\]\]

- plan(4, \[2, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 2\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 2\], \[walk, 3\]\] = (...\[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 2\]\], \[walk, 3\])

### plan(5, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\]\])

Clause 7, line 28:

?n = 4, ?at = 2, ?box = 1, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 2\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\]\]

- plan(4, \[2, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 2\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\]\] = (...\[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 2\]\], \[walk, 1\])

### plan(5, \[3, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 3\]\])

Clause 7, line 28:

?n = 4, ?at = 2, ?box = 1, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 2\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 3\]\]

- plan(4, \[2, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 2\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 3\]\] = (...\[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 2\]\], \[walk, 3\])

### plan(5, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\]\])

Clause 7, line 28:

?n = 4, ?at = 3, ?box = 1, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 3\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\]\]

- plan(4, \[3, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 3\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\]\] = (...\[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 3\]\], \[walk, 1\])

### plan(5, \[2, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 2\]\])

Clause 7, line 28:

?n = 4, ?at = 3, ?box = 1, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 3\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 2\]\]

- plan(4, \[3, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 3\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 2\]\] = (...\[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 3\]\], \[walk, 2\])

### plan(5, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\]\])

Clause 7, line 28:

?n = 4, ?at = 1, ?box = 2, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 1\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\]\]

- plan(4, \[1, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 1\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\]\] = (...\[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 1\]\], \[walk, 2\])

### plan(5, \[3, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 3\]\])

Clause 7, line 28:

?n = 4, ?at = 1, ?box = 2, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 1\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 3\]\]

- plan(4, \[1, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 1\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 3\]\] = (...\[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 1\]\], \[walk, 3\])

### plan(5, \[1, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 1\]\])

Clause 7, line 28:

?n = 4, ?at = 3, ?box = 2, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 3\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 1\]\]

- plan(4, \[3, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 3\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 1\]\] = (...\[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 3\]\], \[walk, 1\])

### plan(5, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\]\])

Clause 7, line 28:

?n = 4, ?at = 3, ?box = 2, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 3\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\]\]

- plan(4, \[3, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 3\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\]\] = (...\[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 3\]\], \[walk, 2\])

### plan(5, \[2, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\], \[walk, 2\]\])

Clause 7, line 28:

?n = 4, ?at = 1, ?box = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\], \[walk, 2\]\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\], \[walk, 2\]\] = (...\[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\]\], \[walk, 2\])

### plan(5, \[3, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\], \[walk, 3\]\])

Clause 7, line 28:

?n = 4, ?at = 1, ?box = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\], \[walk, 3\]\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\], \[walk, 3\]\] = (...\[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\]\], \[walk, 3\])

### plan(5, \[1, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\], \[walk, 1\]\])

Clause 7, line 28:

?n = 4, ?at = 3, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\], \[walk, 1\]\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\], \[walk, 1\]\] = (...\[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\]\], \[walk, 1\])

### plan(5, \[2, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\], \[walk, 2\]\])

Clause 7, line 28:

?n = 4, ?at = 3, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\], \[walk, 2\]\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\], \[walk, 2\]\] = (...\[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\]\], \[walk, 2\])

### plan(5, \[2, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\], \[walk, 2\]\])

Clause 7, line 28:

?n = 4, ?at = 1, ?box = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\], \[walk, 2\]\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\], \[walk, 2\]\] = (...\[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\]\], \[walk, 2\])

### plan(5, \[3, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\], \[walk, 3\]\])

Clause 7, line 28:

?n = 4, ?at = 1, ?box = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\], \[walk, 3\]\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\], \[walk, 3\]\] = (...\[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\]\], \[walk, 3\])

### plan(5, \[1, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\], \[walk, 1\]\])

Clause 7, line 28:

?n = 4, ?at = 2, ?box = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\], \[walk, 1\]\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\], \[walk, 1\]\] = (...\[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\]\], \[walk, 1\])

### plan(5, \[3, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\], \[walk, 3\]\])

Clause 7, line 28:

?n = 4, ?at = 2, ?box = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\], \[walk, 3\]\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\], \[walk, 3\]\] = (...\[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\]\], \[walk, 3\])

### plan(5, \[1, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\], \[walk, 1\]\])

Clause 7, line 28:

?n = 4, ?at = 2, ?box = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\], \[walk, 1\]\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\], \[walk, 1\]\] = (...\[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\]\], \[walk, 1\])

### plan(5, \[3, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\], \[walk, 3\]\])

Clause 7, line 28:

?n = 4, ?at = 2, ?box = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\], \[walk, 3\]\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\], \[walk, 3\]\] = (...\[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\]\], \[walk, 3\])

### plan(5, \[1, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\], \[walk, 1\]\])

Clause 7, line 28:

?n = 4, ?at = 3, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\], \[walk, 1\]\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\], \[walk, 1\]\] = (...\[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\]\], \[walk, 1\])

### plan(5, \[2, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\], \[walk, 2\]\])

Clause 7, line 28:

?n = 4, ?at = 3, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\], \[walk, 2\]\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\], \[walk, 2\]\] = (...\[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\]\], \[walk, 2\])

### plan(5, \[2, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\], \[walk, 2\]\])

Clause 7, line 28:

?n = 4, ?at = 1, ?box = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\], \[walk, 2\]\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\], \[walk, 2\]\] = (...\[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\]\], \[walk, 2\])

### plan(5, \[3, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\], \[walk, 3\]\])

Clause 7, line 28:

?n = 4, ?at = 1, ?box = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\], \[walk, 3\]\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\], \[walk, 3\]\] = (...\[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\]\], \[walk, 3\])

### plan(5, \[1, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\], \[walk, 1\]\])

Clause 7, line 28:

?n = 4, ?at = 2, ?box = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\], \[walk, 1\]\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\], \[walk, 1\]\] = (...\[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\]\], \[walk, 1\])

### plan(5, \[3, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\], \[walk, 3\]\])

Clause 7, line 28:

?n = 4, ?at = 2, ?box = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\], \[walk, 3\]\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\], \[walk, 3\]\] = (...\[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\]\], \[walk, 3\])

### plan(5, \[1, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 1\]\])

Clause 7, line 28:

?n = 4, ?at = 2, ?box = 2, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 1\]\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 1\]\] = (...\[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\]\], \[walk, 1\])

### plan(5, \[3, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 3\]\])

Clause 7, line 28:

?n = 4, ?at = 2, ?box = 2, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 3\]\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 3\]\] = (...\[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\]\], \[walk, 3\])

### plan(5, \[1, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 1\]\])

Clause 7, line 28:

?n = 4, ?at = 3, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 1\]\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 1\]\] = (...\[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\]\], \[walk, 1\])

### plan(5, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 2\]\])

Clause 7, line 28:

?n = 4, ?at = 3, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 2\]\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 2\]\] = (...\[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\]\], \[walk, 2\])

### plan(5, \[2, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 2\]\])

Clause 7, line 28:

?n = 4, ?at = 1, ?box = 1, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 2\]\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 2\]\] = (...\[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\]\], \[walk, 2\])

### plan(5, \[3, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 3\]\])

Clause 7, line 28:

?n = 4, ?at = 1, ?box = 1, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 3\]\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 3\]\] = (...\[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\]\], \[walk, 3\])

### plan(5, \[1, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 1\]\])

Clause 7, line 28:

?n = 4, ?at = 3, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 1\]\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 1\]\] = (...\[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\]\], \[walk, 1\])

### plan(5, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 2\]\])

Clause 7, line 28:

?n = 4, ?at = 3, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 2\]\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 2\]\] = (...\[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\]\], \[walk, 2\])

### plan(5, \[2, 1, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[walk, 2\]\])

Clause 7, line 28:

?n = 4, ?at = 1, ?box = 1, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[walk, 2\]\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[walk, 2\]\] = (...\[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\]\], \[walk, 2\])

### plan(5, \[3, 1, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[walk, 3\]\])

Clause 7, line 28:

?n = 4, ?at = 1, ?box = 1, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[walk, 3\]\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[walk, 3\]\] = (...\[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\]\], \[walk, 3\])

### plan(5, \[1, 2, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[walk, 1\]\])

Clause 7, line 28:

?n = 4, ?at = 2, ?box = 2, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[walk, 1\]\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[walk, 1\]\] = (...\[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\]\], \[walk, 1\])

### plan(5, \[3, 2, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[walk, 3\]\])

Clause 7, line 28:

?n = 4, ?at = 2, ?box = 2, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[walk, 3\]\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[walk, 3\]\] = (...\[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\]\], \[walk, 3\])

### plan(5, \[2, 1, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 2\]\])

Clause 7, line 28:

?n = 4, ?at = 1, ?box = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 2\]\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 2\]\] = (...\[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\]\], \[walk, 2\])

### plan(5, \[3, 1, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 3\]\])

Clause 7, line 28:

?n = 4, ?at = 1, ?box = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 3\]\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 3\]\] = (...\[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\]\], \[walk, 3\])

### plan(5, \[1, 2, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 1\]\])

Clause 7, line 28:

?n = 4, ?at = 2, ?box = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 1\]\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 1\]\] = (...\[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\]\], \[walk, 1\])

### plan(5, \[3, 2, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 3\]\])

Clause 7, line 28:

?n = 4, ?at = 2, ?box = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 3\]\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 3\]\] = (...\[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\]\], \[walk, 3\])

### plan(5, \[2, 1, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[walk, 2\]\])

Clause 7, line 28:

?n = 4, ?at = 1, ?box = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[walk, 2\]\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[walk, 2\]\] = (...\[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\]\], \[walk, 2\])

### plan(5, \[3, 1, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[walk, 3\]\])

Clause 7, line 28:

?n = 4, ?at = 1, ?box = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[walk, 3\]\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[walk, 3\]\] = (...\[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\]\], \[walk, 3\])

### plan(5, \[1, 2, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[walk, 1\]\])

Clause 7, line 28:

?n = 4, ?at = 2, ?box = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[walk, 1\]\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[walk, 1\]\] = (...\[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\]\], \[walk, 1\])

### plan(5, \[3, 2, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[walk, 3\]\])

Clause 7, line 28:

?n = 4, ?at = 2, ?box = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[walk, 3\]\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[walk, 3\]\] = (...\[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\]\], \[walk, 3\])

### plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\], \[push, 2\]\])

Clause 8, line 39:

?n = 4, ?at = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\], \[push, 2\]\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\], \[push, 2\]\] = (...\[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\]\], \[push, 2\])

### plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\], \[push, 3\]\])

Clause 8, line 39:

?n = 4, ?at = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\], \[push, 3\]\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\], \[push, 3\]\] = (...\[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\]\], \[push, 3\])

### plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\], \[push, 1\]\])

Clause 8, line 39:

?n = 4, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\], \[push, 1\]\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\], \[push, 1\]\] = (...\[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\]\], \[push, 1\])

### plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\], \[push, 2\]\])

Clause 8, line 39:

?n = 4, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\], \[push, 2\]\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\], \[push, 2\]\] = (...\[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\]\], \[push, 2\])

### plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\], \[push, 2\]\])

Clause 8, line 39:

?n = 4, ?at = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\], \[push, 2\]\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\], \[push, 2\]\] = (...\[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\]\], \[push, 2\])

### plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\], \[push, 3\]\])

Clause 8, line 39:

?n = 4, ?at = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\], \[push, 3\]\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\], \[push, 3\]\] = (...\[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\]\], \[push, 3\])

### plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\], \[push, 1\]\])

Clause 8, line 39:

?n = 4, ?at = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\], \[push, 1\]\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\], \[push, 1\]\] = (...\[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\]\], \[push, 1\])

### plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\], \[push, 3\]\])

Clause 8, line 39:

?n = 4, ?at = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\], \[push, 3\]\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\], \[push, 3\]\] = (...\[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\]\], \[push, 3\])

### plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\], \[push, 1\]\])

Clause 8, line 39:

?n = 4, ?at = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\], \[push, 1\]\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\], \[push, 1\]\] = (...\[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\]\], \[push, 1\])

### plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\], \[push, 3\]\])

Clause 8, line 39:

?n = 4, ?at = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\], \[push, 3\]\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\], \[push, 3\]\] = (...\[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\]\], \[push, 3\])

### plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\], \[push, 1\]\])

Clause 8, line 39:

?n = 4, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\], \[push, 1\]\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\], \[push, 1\]\] = (...\[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\]\], \[push, 1\])

### plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\], \[push, 2\]\])

Clause 8, line 39:

?n = 4, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\], \[push, 2\]\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\], \[push, 2\]\] = (...\[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\]\], \[push, 2\])

### plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\], \[push, 2\]\])

Clause 8, line 39:

?n = 4, ?at = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\], \[push, 2\]\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\], \[push, 2\]\] = (...\[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\]\], \[push, 2\])

### plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\], \[push, 3\]\])

Clause 8, line 39:

?n = 4, ?at = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\], \[push, 3\]\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\], \[push, 3\]\] = (...\[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\]\], \[push, 3\])

### plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\], \[push, 1\]\])

Clause 8, line 39:

?n = 4, ?at = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\], \[push, 1\]\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\], \[push, 1\]\] = (...\[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\]\], \[push, 1\])

### plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\], \[push, 3\]\])

Clause 8, line 39:

?n = 4, ?at = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\], \[push, 3\]\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\], \[push, 3\]\] = (...\[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\]\], \[push, 3\])

### plan(5, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\]\])

Clause 8, line 39:

?n = 4, ?at = 2, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\]\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\]\] = (...\[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\]\], \[push, 1\])

### plan(5, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\]\])

Clause 8, line 39:

?n = 4, ?at = 2, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\]\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\]\] = (...\[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\]\], \[push, 3\])

### plan(5, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\]\])

Clause 8, line 39:

?n = 4, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\]\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\]\] = (...\[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\]\], \[push, 1\])

### plan(5, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\]\])

Clause 8, line 39:

?n = 4, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\]\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\]\] = (...\[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\]\], \[push, 2\])

### plan(5, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\]\])

Clause 8, line 39:

?n = 4, ?at = 1, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\]\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\]\] = (...\[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\]\], \[push, 2\])

### plan(5, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\]\])

Clause 8, line 39:

?n = 4, ?at = 1, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\]\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\]\] = (...\[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\]\], \[push, 3\])

### plan(5, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\]\])

Clause 8, line 39:

?n = 4, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\]\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\]\] = (...\[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\]\], \[push, 1\])

### plan(5, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\]\])

Clause 8, line 39:

?n = 4, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\]\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\]\] = (...\[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\]\], \[push, 2\])

### plan(5, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[push, 2\]\])

Clause 8, line 39:

?n = 4, ?at = 1, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[push, 2\]\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[push, 2\]\] = (...\[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\]\], \[push, 2\])

### plan(5, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[push, 3\]\])

Clause 8, line 39:

?n = 4, ?at = 1, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[push, 3\]\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[push, 3\]\] = (...\[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\]\], \[push, 3\])

### plan(5, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[push, 1\]\])

Clause 8, line 39:

?n = 4, ?at = 2, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[push, 1\]\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[push, 1\]\] = (...\[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\]\], \[push, 1\])

### plan(5, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[push, 3\]\])

Clause 8, line 39:

?n = 4, ?at = 2, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[push, 3\]\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[push, 3\]\] = (...\[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\]\], \[push, 3\])

### plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\]\])

Clause 8, line 39:

?n = 4, ?at = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\]\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\]\] = (...\[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\]\], \[push, 2\])

### plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\]\])

Clause 8, line 39:

?n = 4, ?at = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\]\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\]\] = (...\[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\]\], \[push, 3\])

### plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\]\])

Clause 8, line 39:

?n = 4, ?at = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\]\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\]\] = (...\[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\]\], \[push, 1\])

### plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\]\])

Clause 8, line 39:

?n = 4, ?at = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\]\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\]\] = (...\[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\]\], \[push, 3\])

### plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[push, 2\]\])

Clause 8, line 39:

?n = 4, ?at = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[push, 2\]\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[push, 2\]\] = (...\[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\]\], \[push, 2\])

### plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[push, 3\]\])

Clause 8, line 39:

?n = 4, ?at = 1, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[push, 3\]\]

- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[push, 3\]\] = (...\[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\]\], \[push, 3\])

### plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[push, 1\]\])

Clause 8, line 39:

?n = 4, ?at = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[push, 1\]\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[push, 1\]\] = (...\[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\]\], \[push, 1\])

### plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[push, 3\]\])

Clause 8, line 39:

?n = 4, ?at = 2, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[push, 3\]\]

- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[push, 3\]\] = (...\[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\]\], \[push, 3\])

### plan(5, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[push, 1\]\])

Clause 8, line 39:

?n = 4, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[push, 1\]\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[push, 1\]\] = (...\[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\], \[push, 1\])

### plan(5, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[push, 2\]\])

Clause 8, line 39:

?n = 4, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[push, 2\]\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[push, 2\]\] = (...\[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\], \[push, 2\])

### plan(5, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\]\])

Clause 8, line 39:

?n = 4, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\]\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\]\] = (...\[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\], \[push, 1\])

### plan(5, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\]\])

Clause 8, line 39:

?n = 4, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\]\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\]\] = (...\[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\], \[push, 2\])

### plan(5, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\]\])

Clause 8, line 39:

?n = 4, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\]\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\]\] = (...\[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\], \[push, 1\])

### plan(5, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\]\])

Clause 8, line 39:

?n = 4, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\]\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\]\] = (...\[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\], \[push, 2\])

### plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\]\])

Clause 8, line 39:

?n = 4, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\]\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\]\] = (...\[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\], \[push, 1\])

### plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\]\])

Clause 8, line 39:

?n = 4, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\]\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\]\] = (...\[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\], \[push, 2\])

### plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[push, 1\]\])

Clause 8, line 39:

?n = 4, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[push, 1\]\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[push, 1\]\] = (...\[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\], \[push, 1\])

### plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[push, 2\]\])

Clause 8, line 39:

?n = 4, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[push, 2\]\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[push, 2\]\] = (...\[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\], \[push, 2\])

### plan(5, \[3, 3, box, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\], climb on\])

Clause 9, line 50:

?n = 4, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\], ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\], climb on\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\], climb on\] = (...\[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\], climb on)

### plan(5, \[3, 3, box, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\], climb on\])

Clause 9, line 50:

?n = 4, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\], ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\], climb on\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\], climb on\] = (...\[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\], climb on)

### plan(5, \[3, 3, box, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\], climb on\])

Clause 9, line 50:

?n = 4, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\], ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\], climb on\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\], climb on\] = (...\[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\], climb on)

### plan(5, \[3, 3, box, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\], climb on\])

Clause 9, line 50:

?n = 4, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\], ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\], climb on\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\], climb on\] = (...\[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\], climb on)

### plan(5, \[3, 3, box, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\], climb on\])

Clause 9, line 50:

?n = 4, ?at = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\], ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\], climb on\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\])
- most(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\], climb on\] = (...\[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\], climb on)

### plan(5, \[1, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 2\], \[walk, 1\]\])

Clause 7, line 28:

?n = 4, ?at = 2, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 2\], \[walk, 1\]\]

- plan(4, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 2\], \[walk, 1\]\] = (...\[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\], \[walk, 1\])

### plan(5, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\])

Clause 7, line 28:

?n = 4, ?at = 2, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\]

- plan(4, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\] = (...\[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\], \[walk, 3\])

### plan(5, \[1, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[walk, 1\]\])

Clause 7, line 28:

?n = 4, ?at = 3, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[walk, 1\]\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[walk, 1\]\] = (...\[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\], \[walk, 1\])

### plan(5, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\])

Clause 7, line 28:

?n = 4, ?at = 3, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\] = (...\[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\], \[walk, 2\])

### plan(5, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\])

Clause 7, line 28:

?n = 4, ?at = 1, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\]

- plan(4, \[1, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\] = (...\[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\], \[walk, 2\])

### plan(5, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\])

Clause 7, line 28:

?n = 4, ?at = 1, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\]

- plan(4, \[1, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\] = (...\[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\], \[walk, 3\])

### plan(5, \[1, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\])

Clause 7, line 28:

?n = 4, ?at = 2, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\]

- plan(4, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\] = (...\[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\], \[walk, 1\])

### plan(5, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\])

Clause 7, line 28:

?n = 4, ?at = 2, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\]

- plan(4, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\] = (...\[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\], \[walk, 3\])

### plan(5, \[1, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 1\]\])

Clause 7, line 28:

?n = 4, ?at = 2, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 1\]\]

- plan(4, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 1\]\] = (...\[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\], \[walk, 1\])

### plan(5, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\])

Clause 7, line 28:

?n = 4, ?at = 2, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\]

- plan(4, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\] = (...\[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\], \[walk, 3\])

### plan(5, \[1, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 1\]\])

Clause 7, line 28:

?n = 4, ?at = 3, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 1\]\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 1\]\] = (...\[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\], \[walk, 1\])

### plan(5, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\])

Clause 7, line 28:

?n = 4, ?at = 3, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\] = (...\[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\], \[walk, 2\])

### plan(5, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\])

Clause 7, line 28:

?n = 4, ?at = 1, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\]

- plan(4, \[1, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\] = (...\[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\], \[walk, 2\])

### plan(5, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\])

Clause 7, line 28:

?n = 4, ?at = 1, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\]

- plan(4, \[1, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\] = (...\[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\], \[walk, 3\])

### plan(5, \[1, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\])

Clause 7, line 28:

?n = 4, ?at = 3, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\] = (...\[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\], \[walk, 1\])

### plan(5, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\])

Clause 7, line 28:

?n = 4, ?at = 3, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\] = (...\[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\], \[walk, 2\])

### plan(5, \[2, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\])

Clause 7, line 28:

?n = 4, ?at = 1, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 1\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\]

- plan(4, \[1, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 1\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\] = (...\[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 1\]\], \[walk, 2\])

### plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\])

Clause 7, line 28:

?n = 4, ?at = 1, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 1\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\]

- plan(4, \[1, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 1\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\] = (...\[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 1\]\], \[walk, 3\])

### plan(5, \[1, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\])

Clause 7, line 28:

?n = 4, ?at = 3, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\] = (...\[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\], \[walk, 1\])

### plan(5, \[2, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\])

Clause 7, line 28:

?n = 4, ?at = 3, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\] = (...\[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\], \[walk, 2\])

### plan(5, \[2, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\])

Clause 7, line 28:

?n = 4, ?at = 1, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 1\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\]

- plan(4, \[1, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 1\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\] = (...\[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 1\]\], \[walk, 2\])

### plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\])

Clause 7, line 28:

?n = 4, ?at = 1, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 1\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\]

- plan(4, \[1, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 1\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\] = (...\[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 1\]\], \[walk, 3\])

### plan(5, \[1, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\])

Clause 7, line 28:

?n = 4, ?at = 2, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\]

- plan(4, \[2, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\] = (...\[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\], \[walk, 1\])

### plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\])

Clause 7, line 28:

?n = 4, ?at = 2, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\]

- plan(4, \[2, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\] = (...\[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\], \[walk, 3\])

### plan(5, \[1, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 2\], \[walk, 1\]\])

Clause 7, line 28:

?n = 4, ?at = 2, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 2\], \[walk, 1\]\]

- plan(4, \[2, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 2\], \[walk, 1\]\] = (...\[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\], \[walk, 1\])

### plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\])

Clause 7, line 28:

?n = 4, ?at = 2, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\]

- plan(4, \[2, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\] = (...\[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\], \[walk, 3\])

### plan(5, \[1, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[walk, 1\]\])

Clause 7, line 28:

?n = 4, ?at = 3, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[walk, 1\]\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[walk, 1\]\] = (...\[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\], \[walk, 1\])

### plan(5, \[2, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\])

Clause 7, line 28:

?n = 4, ?at = 3, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\]

- plan(4, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 3
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\] = (...\[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\], \[walk, 2\])

### plan(5, \[2, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\])

Clause 7, line 28:

?n = 4, ?at = 1, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\], ?to = 2, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\]

- plan(4, \[1, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\])
- place(2)
- most(5)
- ?n must be a whole number, because it counts
- 2 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\] = (...\[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\], \[walk, 2\])

### plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\])

Clause 7, line 28:

?n = 4, ?at = 1, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\]

- plan(4, \[1, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\] = (...\[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\], \[walk, 3\])

### plan(5, \[1, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\])

Clause 7, line 28:

?n = 4, ?at = 2, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\], ?to = 1, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\]

- plan(4, \[2, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\])
- place(1)
- most(5)
- ?n must be a whole number, because it counts
- 1 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\] = (...\[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\], \[walk, 1\])

### plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\])

Clause 7, line 28:

?n = 4, ?at = 2, ?box = 3, ?holds = nothing, ?moves = \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\], ?to = 3, ?most = 5, ?next = 5, `Joined0` = \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\]

- plan(4, \[2, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\])
- place(3)
- most(5)
- ?n must be a whole number, because it counts
- 3 \!= 2
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5
- \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\] = (...\[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\], \[walk, 3\])

### check 1 holds(\[\[walk, 3\], \[push, 1\], climb on, grab\])

Clause 15, line 86:

?moves = \[\[walk, 3\], \[push, 1\], climb on, grab\], `Length0` = 4

- success(\[\[walk, 3\], \[push, 1\], climb on, grab\])
- \[push, 1\] in \[\[walk, 3\], \[push, 1\], climb on, grab\]
- climb on in \[\[walk, 3\], \[push, 1\], climb on, grab\]
- grab in \[\[walk, 3\], \[push, 1\], climb on, grab\]
- 4 = length(\[\[walk, 3\], \[push, 1\], climb on, grab\])
- 4 \>= 4

### check 1 holds(\[\[walk, 3\], \[push, 1\], climb on, grab, climb off\])

Clause 15, line 86:

?moves = \[\[walk, 3\], \[push, 1\], climb on, grab, climb off\], `Length0` = 5

- success(\[\[walk, 3\], \[push, 1\], climb on, grab, climb off\])
- \[push, 1\] in \[\[walk, 3\], \[push, 1\], climb on, grab, climb off\]
- climb on in \[\[walk, 3\], \[push, 1\], climb on, grab, climb off\]
- grab in \[\[walk, 3\], \[push, 1\], climb on, grab, climb off\]
- 5 = length(\[\[walk, 3\], \[push, 1\], climb on, grab, climb off\])
- 5 \>= 4

### check 1 holds(\[\[walk, 3\], \[push, 2\], \[push, 1\], climb on, grab\])

Clause 15, line 86:

?moves = \[\[walk, 3\], \[push, 2\], \[push, 1\], climb on, grab\], `Length0` = 5

- success(\[\[walk, 3\], \[push, 2\], \[push, 1\], climb on, grab\])
- \[push, 1\] in \[\[walk, 3\], \[push, 2\], \[push, 1\], climb on, grab\]
- climb on in \[\[walk, 3\], \[push, 2\], \[push, 1\], climb on, grab\]
- grab in \[\[walk, 3\], \[push, 2\], \[push, 1\], climb on, grab\]
- 5 = length(\[\[walk, 3\], \[push, 2\], \[push, 1\], climb on, grab\])
- 5 \>= 4

### check 1 holds(\[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on, grab\])

Clause 15, line 86:

?moves = \[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on, grab\], `Length0` = 5

- success(\[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on, grab\])
- \[push, 1\] in \[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on, grab\]
- climb on in \[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on, grab\]
- grab in \[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on, grab\]
- 5 = length(\[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on, grab\])
- 5 \>= 4

## Derived facts

### question 1(?A)

- question 1(\[\[walk, 3\], \[push, 1\], climb on, grab\])
- question 1(\[\[walk, 3\], \[push, 1\], climb on, grab, climb off\])
- question 1(\[\[walk, 3\], \[push, 2\], \[push, 1\], climb on, grab\])
- question 1(\[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on, grab\])

### success(?A)

- success(\[\[walk, 3\], \[push, 1\], climb on, grab\])
- success(\[\[walk, 3\], \[push, 1\], climb on, grab, climb off\])
- success(\[\[walk, 3\], \[push, 2\], \[push, 1\], climb on, grab\])
- success(\[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on, grab\])

### plan(?A, ?B, ?C)

- plan(0, \[2, 3, floor, nothing\], "\[\]")
- plan(1, \[1, 3, floor, nothing\], \[\[walk, 1\]\])
- plan(1, \[3, 3, floor, nothing\], \[\[walk, 3\]\])
- plan(2, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\]\])
- plan(2, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\]\])
- plan(2, \[3, 3, box, nothing\], \[\[walk, 3\], climb on\])
- plan(3, \[1, 1, box, nothing\], \[\[walk, 3\], \[push, 1\], climb on\])
- plan(3, \[2, 2, box, nothing\], \[\[walk, 3\], \[push, 2\], climb on\])
- plan(3, \[3, 3, floor, nothing\], \[\[walk, 3\], climb on, climb off\])
- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], climb on, climb off\])
- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], climb on, climb off\])
- plan(4, \[1, 1, box, bananas\], \[\[walk, 3\], \[push, 1\], climb on, grab\])
- plan(2, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\]\])
- plan(2, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\]\])
- plan(2, \[1, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\]\])
- plan(2, \[2, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\]\])
- plan(3, \[2, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 2\]\])
- plan(3, \[3, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 3\]\])
- plan(3, \[1, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 1\]\])
- plan(3, \[3, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 3\]\])
- plan(4, \[1, 3, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[walk, 1\]\])
- plan(4, \[2, 3, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[walk, 2\]\])
- plan(5, \[2, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], climb on, climb off, \[walk, 2\]\])
- plan(5, \[3, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], climb on, climb off, \[walk, 3\]\])
- plan(5, \[1, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], climb on, climb off, \[walk, 1\]\])
- plan(5, \[3, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], climb on, climb off, \[walk, 3\]\])
- plan(3, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\]\])
- plan(3, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\]\])
- plan(3, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\]\])
- plan(3, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\]\])
- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 1\]\])
- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 2\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], climb on, climb off, \[push, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], climb on, climb off, \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], climb on, climb off, \[push, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], climb on, climb off, \[push, 3\]\])
- plan(3, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\]\])
- plan(3, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\]\])
- plan(4, \[3, 3, box, nothing\], \[\[walk, 3\], climb on, climb off, climb on\])
- plan(5, \[1, 1, box, nothing\], \[\[walk, 3\], \[push, 1\], climb on, climb off, climb on\])
- plan(5, \[2, 2, box, nothing\], \[\[walk, 3\], \[push, 2\], climb on, climb off, climb on\])
- plan(3, \[3, 3, box, nothing\], \[\[walk, 1\], \[walk, 3\], climb on\])
- plan(4, \[2, 2, box, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], climb on\])
- plan(4, \[3, 3, box, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], climb on\])
- plan(4, \[1, 1, box, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], climb on\])
- plan(4, \[3, 3, box, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], climb on\])
- plan(5, \[1, 1, box, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 1\], climb on\])
- plan(5, \[2, 2, box, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 2\], climb on\])
- plan(4, \[1, 1, box, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on\])
- plan(4, \[2, 2, box, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], climb on\])
- plan(5, \[1, 1, floor, bananas\], \[\[walk, 3\], \[push, 1\], climb on, grab, climb off\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], climb on, climb off, climb on, climb off\])
- plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], climb on, climb off\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], climb on, climb off\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], climb on, climb off\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], climb on, climb off\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], climb on, climb off\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on, climb off\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], climb on, climb off\])
- plan(5, \[1, 1, box, bananas\], \[\[walk, 3\], \[push, 2\], \[push, 1\], climb on, grab\])
- plan(5, \[1, 1, box, bananas\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on, grab\])
- plan(3, \[1, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\]\])
- plan(3, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\]\])
- plan(3, \[1, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\]\])
- plan(3, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\]\])
- plan(3, \[2, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\]\])
- plan(3, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\]\])
- plan(3, \[1, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\]\])
- plan(3, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\]\])
- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\]\])
- plan(4, \[3, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 3\]\])
- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\]\])
- plan(4, \[2, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 2\]\])
- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\]\])
- plan(4, \[3, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 3\]\])
- plan(4, \[1, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 1\]\])
- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\]\])
- plan(5, \[2, 3, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[walk, 1\], \[walk, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[walk, 1\], \[walk, 3\]\])
- plan(5, \[1, 3, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[walk, 2\], \[walk, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[walk, 2\], \[walk, 3\]\])
- plan(4, \[1, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 1\]\])
- plan(4, \[3, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 3\]\])
- plan(4, \[1, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 1\]\])
- plan(4, \[2, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 2\]\])
- plan(4, \[2, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 2\]\])
- plan(4, \[3, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 3\]\])
- plan(4, \[1, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 1\]\])
- plan(4, \[2, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 2\]\])
- plan(5, \[2, 1, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 1\], \[walk, 2\]\])
- plan(5, \[3, 1, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 1\], \[walk, 3\]\])
- plan(5, \[1, 2, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 2\], \[walk, 1\]\])
- plan(5, \[3, 2, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 2\], \[walk, 3\]\])
- plan(4, \[2, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 2\]\])
- plan(4, \[3, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 3\]\])
- plan(4, \[1, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 1\]\])
- plan(4, \[3, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 3\]\])
- plan(5, \[1, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], climb on, climb off, \[walk, 1\]\])
- plan(5, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], climb on, climb off, \[walk, 2\]\])
- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\]\])
- plan(4, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\]\])
- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\]\])
- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\]\])
- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\]\])
- plan(4, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\]\])
- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\]\])
- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 1\], \[push, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 1\], \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 2\], \[push, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 2\], \[push, 3\]\])
- plan(4, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\]\])
- plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\]\])
- plan(4, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\]\])
- plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], climb on, climb off, \[push, 1\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], climb on, climb off, \[push, 2\]\])
- plan(4, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\]\])
- plan(4, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\]\])
- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\]\])
- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\]\])
- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\]\])
- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\], \[push, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\], \[push, 3\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\], \[push, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\], \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\], \[push, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\], \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\], \[push, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\], \[push, 3\]\])
- plan(5, \[3, 3, box, nothing\], \[\[walk, 1\], \[walk, 3\], climb on, climb off, climb on\])
- plan(4, \[3, 3, box, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], climb on\])
- plan(4, \[3, 3, box, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], climb on\])
- plan(4, \[3, 3, box, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], climb on\])
- plan(5, \[1, 1, box, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\], climb on\])
- plan(5, \[1, 1, box, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\], climb on\])
- plan(5, \[2, 2, box, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\], climb on\])
- plan(5, \[2, 2, box, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\], climb on\])
- plan(5, \[1, 1, box, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\], climb on\])
- plan(5, \[3, 3, box, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\], climb on\])
- plan(5, \[1, 1, box, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\], climb on\])
- plan(5, \[2, 2, box, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\], climb on\])
- plan(5, \[2, 2, box, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\], climb on\])
- plan(5, \[3, 3, box, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\], climb on\])
- plan(5, \[1, 1, box, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\], climb on\])
- plan(5, \[2, 2, box, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\], climb on\])
- plan(5, \[2, 2, box, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\], climb on\])
- plan(5, \[3, 3, box, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\], climb on\])
- plan(5, \[1, 1, box, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\], climb on\])
- plan(5, \[3, 3, box, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\], climb on\])
- plan(5, \[1, 1, box, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\], climb on\])
- plan(5, \[2, 2, box, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\], climb on\])
- plan(5, \[1, 1, box, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\], climb on\])
- plan(5, \[2, 2, box, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\], climb on\])
- plan(5, \[1, 1, box, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\], climb on\])
- plan(5, \[2, 2, box, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\], climb on\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], climb on, climb off\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], climb on, climb off\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], climb on, climb off\])
- plan(4, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\])
- plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\])
- plan(4, \[1, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\])
- plan(4, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\])
- plan(4, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\])
- plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\])
- plan(4, \[1, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\])
- plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\])
- plan(4, \[1, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 1\]\])
- plan(4, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\])
- plan(4, \[1, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 1\]\])
- plan(4, \[2, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\])
- plan(4, \[2, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\])
- plan(4, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\])
- plan(4, \[1, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\])
- plan(4, \[2, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\])
- plan(5, \[2, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\])
- plan(5, \[3, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\])
- plan(5, \[2, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\])
- plan(5, \[2, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\])
- plan(5, \[3, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\])
- plan(5, \[3, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\])
- plan(5, \[1, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\], \[walk, 1\]\])
- plan(5, \[3, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\])
- plan(5, \[1, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 3\], \[walk, 1\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\])
- plan(5, \[3, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\])
- plan(5, \[1, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\])
- plan(5, \[3, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 1\], \[walk, 2\]\])
- plan(5, \[3, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 1\], \[walk, 3\]\])
- plan(5, \[1, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 3\], \[walk, 1\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 3\], \[walk, 2\]\])
- plan(5, \[2, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 1\], \[walk, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 1\], \[walk, 3\]\])
- plan(5, \[1, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 2\], \[walk, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 2\], \[walk, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 2\], \[walk, 1\]\])
- plan(5, \[3, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 2\], \[walk, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 3\], \[walk, 1\]\])
- plan(5, \[2, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 3\], \[walk, 2\]\])
- plan(5, \[2, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 1\], \[walk, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 1\], \[walk, 3\]\])
- plan(5, \[1, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 2\], \[walk, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 2\], \[walk, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\]\])
- plan(5, \[3, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\]\])
- plan(5, \[2, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 2\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\]\])
- plan(5, \[3, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 3\]\])
- plan(5, \[1, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 1\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\]\])
- plan(5, \[2, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\], \[walk, 2\]\])
- plan(5, \[3, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\], \[walk, 3\]\])
- plan(5, \[1, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\], \[walk, 1\]\])
- plan(5, \[2, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\], \[walk, 2\]\])
- plan(5, \[2, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\], \[walk, 2\]\])
- plan(5, \[3, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\], \[walk, 3\]\])
- plan(5, \[1, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\], \[walk, 1\]\])
- plan(5, \[3, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\], \[walk, 3\]\])
- plan(5, \[1, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\], \[walk, 1\]\])
- plan(5, \[3, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\], \[walk, 3\]\])
- plan(5, \[1, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\], \[walk, 1\]\])
- plan(5, \[2, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\], \[walk, 2\]\])
- plan(5, \[2, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\], \[walk, 2\]\])
- plan(5, \[3, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\], \[walk, 3\]\])
- plan(5, \[1, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\], \[walk, 1\]\])
- plan(5, \[3, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\], \[walk, 3\]\])
- plan(5, \[1, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 1\]\])
- plan(5, \[3, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 3\]\])
- plan(5, \[1, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 1\]\])
- plan(5, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 2\]\])
- plan(5, \[2, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 2\]\])
- plan(5, \[3, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 3\]\])
- plan(5, \[1, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 1\]\])
- plan(5, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 2\]\])
- plan(5, \[2, 1, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[walk, 2\]\])
- plan(5, \[3, 1, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[walk, 3\]\])
- plan(5, \[1, 2, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[walk, 1\]\])
- plan(5, \[3, 2, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[walk, 3\]\])
- plan(5, \[2, 1, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 2\]\])
- plan(5, \[3, 1, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 3\]\])
- plan(5, \[1, 2, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 1\]\])
- plan(5, \[3, 2, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 3\]\])
- plan(5, \[2, 1, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[walk, 2\]\])
- plan(5, \[3, 1, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[walk, 3\]\])
- plan(5, \[1, 2, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[walk, 1\]\])
- plan(5, \[3, 2, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[walk, 3\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\], \[push, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\], \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\], \[push, 1\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\], \[push, 2\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\], \[push, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\], \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\], \[push, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\], \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\], \[push, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\], \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\], \[push, 1\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\], \[push, 2\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\], \[push, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\], \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\], \[push, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\], \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[push, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[push, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[push, 3\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[push, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[push, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[push, 1\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[push, 2\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[push, 1\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[push, 2\]\])
- plan(5, \[3, 3, box, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\], climb on\])
- plan(5, \[3, 3, box, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\], climb on\])
- plan(5, \[3, 3, box, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\], climb on\])
- plan(5, \[3, 3, box, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\], climb on\])
- plan(5, \[3, 3, box, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\], climb on\])
- plan(5, \[1, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 2\], \[walk, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\])
- plan(5, \[1, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[walk, 1\]\])
- plan(5, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\])
- plan(5, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\])
- plan(5, \[1, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\])
- plan(5, \[1, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\])
- plan(5, \[1, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 1\]\])
- plan(5, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\])
- plan(5, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\])
- plan(5, \[1, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\])
- plan(5, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\])
- plan(5, \[2, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\])
- plan(5, \[1, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\])
- plan(5, \[2, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\])
- plan(5, \[2, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\])
- plan(5, \[1, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\])
- plan(5, \[1, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 2\], \[walk, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\])
- plan(5, \[1, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[walk, 1\]\])
- plan(5, \[2, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\])
- plan(5, \[2, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\])
- plan(5, \[1, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\])

### check 1 holds(?A)

- check 1 holds(\[\[walk, 3\], \[push, 1\], climb on, grab\])
- check 1 holds(\[\[walk, 3\], \[push, 1\], climb on, grab, climb off\])
- check 1 holds(\[\[walk, 3\], \[push, 2\], \[push, 1\], climb on, grab\])
- check 1 holds(\[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on, grab\])

### check 1 fails(?A)

No answers.

## Calls

### question 1(?A)

- question 1(\[\[walk, 3\], \[push, 1\], climb on, grab\])
- question 1(\[\[walk, 3\], \[push, 1\], climb on, grab, climb off\])
- question 1(\[\[walk, 3\], \[push, 2\], \[push, 1\], climb on, grab\])
- question 1(\[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on, grab\])

### success(?B)

- success(\[\[walk, 3\], \[push, 1\], climb on, grab\])
- success(\[\[walk, 3\], \[push, 1\], climb on, grab, climb off\])
- success(\[\[walk, 3\], \[push, 2\], \[push, 1\], climb on, grab\])
- success(\[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on, grab\])

### plan(?C, \[?D, ?E, ?F, bananas\], ?G)

- plan(4, \[1, 1, box, bananas\], \[\[walk, 3\], \[push, 1\], climb on, grab\])
- plan(5, \[1, 1, floor, bananas\], \[\[walk, 3\], \[push, 1\], climb on, grab, climb off\])
- plan(5, \[1, 1, box, bananas\], \[\[walk, 3\], \[push, 2\], \[push, 1\], climb on, grab\])
- plan(5, \[1, 1, box, bananas\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on, grab\])

### plan(?H, \[?I, ?J, floor, ?K\], ?L)

- plan(0, \[2, 3, floor, nothing\], "\[\]")
- plan(1, \[1, 3, floor, nothing\], \[\[walk, 1\]\])
- plan(1, \[3, 3, floor, nothing\], \[\[walk, 3\]\])
- plan(2, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\]\])
- plan(2, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\]\])
- plan(3, \[3, 3, floor, nothing\], \[\[walk, 3\], climb on, climb off\])
- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], climb on, climb off\])
- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], climb on, climb off\])
- plan(2, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\]\])
- plan(2, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\]\])
- plan(2, \[1, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\]\])
- plan(2, \[2, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\]\])
- plan(3, \[2, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 2\]\])
- plan(3, \[3, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 3\]\])
- plan(3, \[1, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 1\]\])
- plan(3, \[3, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 3\]\])
- plan(4, \[1, 3, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[walk, 1\]\])
- plan(4, \[2, 3, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[walk, 2\]\])
- plan(5, \[2, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], climb on, climb off, \[walk, 2\]\])
- plan(5, \[3, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], climb on, climb off, \[walk, 3\]\])
- plan(5, \[1, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], climb on, climb off, \[walk, 1\]\])
- plan(5, \[3, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], climb on, climb off, \[walk, 3\]\])
- plan(3, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\]\])
- plan(3, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\]\])
- plan(3, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\]\])
- plan(3, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\]\])
- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 1\]\])
- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 2\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], climb on, climb off, \[push, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], climb on, climb off, \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], climb on, climb off, \[push, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], climb on, climb off, \[push, 3\]\])
- plan(3, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\]\])
- plan(3, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\]\])
- plan(5, \[1, 1, floor, bananas\], \[\[walk, 3\], \[push, 1\], climb on, grab, climb off\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], climb on, climb off, climb on, climb off\])
- plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], climb on, climb off\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], climb on, climb off\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], climb on, climb off\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], climb on, climb off\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], climb on, climb off\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on, climb off\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], climb on, climb off\])
- plan(3, \[1, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\]\])
- plan(3, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\]\])
- plan(3, \[1, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\]\])
- plan(3, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\]\])
- plan(3, \[2, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\]\])
- plan(3, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\]\])
- plan(3, \[1, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\]\])
- plan(3, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\]\])
- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\]\])
- plan(4, \[3, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 3\]\])
- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\]\])
- plan(4, \[2, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 2\]\])
- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\]\])
- plan(4, \[3, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 3\]\])
- plan(4, \[1, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 1\]\])
- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\]\])
- plan(5, \[2, 3, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[walk, 1\], \[walk, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[walk, 1\], \[walk, 3\]\])
- plan(5, \[1, 3, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[walk, 2\], \[walk, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[walk, 2\], \[walk, 3\]\])
- plan(4, \[1, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 1\]\])
- plan(4, \[3, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 3\]\])
- plan(4, \[1, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 1\]\])
- plan(4, \[2, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 2\]\])
- plan(4, \[2, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 2\]\])
- plan(4, \[3, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 3\]\])
- plan(4, \[1, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 1\]\])
- plan(4, \[2, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 2\]\])
- plan(5, \[2, 1, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 1\], \[walk, 2\]\])
- plan(5, \[3, 1, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 1\], \[walk, 3\]\])
- plan(5, \[1, 2, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 2\], \[walk, 1\]\])
- plan(5, \[3, 2, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 2\], \[walk, 3\]\])
- plan(4, \[2, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 2\]\])
- plan(4, \[3, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 3\]\])
- plan(4, \[1, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 1\]\])
- plan(4, \[3, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 3\]\])
- plan(5, \[1, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], climb on, climb off, \[walk, 1\]\])
- plan(5, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], climb on, climb off, \[walk, 2\]\])
- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\]\])
- plan(4, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\]\])
- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\]\])
- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\]\])
- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\]\])
- plan(4, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\]\])
- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\]\])
- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 1\], \[push, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 1\], \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 2\], \[push, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 2\], \[push, 3\]\])
- plan(4, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\]\])
- plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\]\])
- plan(4, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\]\])
- plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], climb on, climb off, \[push, 1\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], climb on, climb off, \[push, 2\]\])
- plan(4, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\]\])
- plan(4, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\]\])
- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\]\])
- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\]\])
- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\]\])
- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\], \[push, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\], \[push, 3\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\], \[push, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\], \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\], \[push, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\], \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\], \[push, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\], \[push, 3\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], climb on, climb off\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], climb on, climb off\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], climb on, climb off\])
- plan(4, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\])
- plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\])
- plan(4, \[1, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\])
- plan(4, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\])
- plan(4, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\])
- plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\])
- plan(4, \[1, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\])
- plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\])
- plan(4, \[1, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 1\]\])
- plan(4, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\])
- plan(4, \[1, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 1\]\])
- plan(4, \[2, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\])
- plan(4, \[2, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\])
- plan(4, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\])
- plan(4, \[1, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\])
- plan(4, \[2, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\])
- plan(5, \[2, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\])
- plan(5, \[3, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\])
- plan(5, \[2, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\])
- plan(5, \[2, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\])
- plan(5, \[3, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\])
- plan(5, \[3, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\])
- plan(5, \[1, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\], \[walk, 1\]\])
- plan(5, \[3, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\])
- plan(5, \[1, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 3\], \[walk, 1\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\])
- plan(5, \[3, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\])
- plan(5, \[1, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\])
- plan(5, \[3, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 1\], \[walk, 2\]\])
- plan(5, \[3, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 1\], \[walk, 3\]\])
- plan(5, \[1, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 3\], \[walk, 1\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 3\], \[walk, 2\]\])
- plan(5, \[2, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 1\], \[walk, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 1\], \[walk, 3\]\])
- plan(5, \[1, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 2\], \[walk, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 2\], \[walk, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 2\], \[walk, 1\]\])
- plan(5, \[3, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 2\], \[walk, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 3\], \[walk, 1\]\])
- plan(5, \[2, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 3\], \[walk, 2\]\])
- plan(5, \[2, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 1\], \[walk, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 1\], \[walk, 3\]\])
- plan(5, \[1, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 2\], \[walk, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 2\], \[walk, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\]\])
- plan(5, \[3, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\]\])
- plan(5, \[2, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 2\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\]\])
- plan(5, \[3, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 3\]\])
- plan(5, \[1, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 1\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\]\])
- plan(5, \[2, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\], \[walk, 2\]\])
- plan(5, \[3, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\], \[walk, 3\]\])
- plan(5, \[1, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\], \[walk, 1\]\])
- plan(5, \[2, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\], \[walk, 2\]\])
- plan(5, \[2, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\], \[walk, 2\]\])
- plan(5, \[3, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\], \[walk, 3\]\])
- plan(5, \[1, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\], \[walk, 1\]\])
- plan(5, \[3, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\], \[walk, 3\]\])
- plan(5, \[1, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\], \[walk, 1\]\])
- plan(5, \[3, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\], \[walk, 3\]\])
- plan(5, \[1, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\], \[walk, 1\]\])
- plan(5, \[2, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\], \[walk, 2\]\])
- plan(5, \[2, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\], \[walk, 2\]\])
- plan(5, \[3, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\], \[walk, 3\]\])
- plan(5, \[1, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\], \[walk, 1\]\])
- plan(5, \[3, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\], \[walk, 3\]\])
- plan(5, \[1, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 1\]\])
- plan(5, \[3, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 3\]\])
- plan(5, \[1, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 1\]\])
- plan(5, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 2\]\])
- plan(5, \[2, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 2\]\])
- plan(5, \[3, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 3\]\])
- plan(5, \[1, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 1\]\])
- plan(5, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 2\]\])
- plan(5, \[2, 1, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[walk, 2\]\])
- plan(5, \[3, 1, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[walk, 3\]\])
- plan(5, \[1, 2, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[walk, 1\]\])
- plan(5, \[3, 2, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[walk, 3\]\])
- plan(5, \[2, 1, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 2\]\])
- plan(5, \[3, 1, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 3\]\])
- plan(5, \[1, 2, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 1\]\])
- plan(5, \[3, 2, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 3\]\])
- plan(5, \[2, 1, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[walk, 2\]\])
- plan(5, \[3, 1, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[walk, 3\]\])
- plan(5, \[1, 2, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[walk, 1\]\])
- plan(5, \[3, 2, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[walk, 3\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\], \[push, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\], \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\], \[push, 1\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\], \[push, 2\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\], \[push, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\], \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\], \[push, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\], \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\], \[push, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\], \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\], \[push, 1\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\], \[push, 2\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\], \[push, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\], \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\], \[push, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\], \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[push, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[push, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[push, 3\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[push, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[push, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[push, 1\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[push, 2\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[push, 1\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[push, 2\]\])
- plan(5, \[1, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 2\], \[walk, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\])
- plan(5, \[1, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[walk, 1\]\])
- plan(5, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\])
- plan(5, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\])
- plan(5, \[1, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\])
- plan(5, \[1, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\])
- plan(5, \[1, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 1\]\])
- plan(5, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\])
- plan(5, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\])
- plan(5, \[1, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\])
- plan(5, \[2, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\])
- plan(5, \[2, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\])
- plan(5, \[1, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\])
- plan(5, \[2, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\])
- plan(5, \[2, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\])
- plan(5, \[1, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\])
- plan(5, \[1, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 2\], \[walk, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\])
- plan(5, \[1, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[walk, 1\]\])
- plan(5, \[2, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\])
- plan(5, \[2, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\])
- plan(5, \[1, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\])

### md:join(\[`all([])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([])`, `one(['walk', 1])`\], \[\[walk, 1\]\])

### md:list("\[\]")

Yes.

### md:join(\[`one(['walk', 1])`\], ?N)

- md:join(\[`one(['walk', 1])`\], \[\[walk, 1\]\])

### md:join("\[\]", ?O)

- md:join("\[\]", "\[\]")

### md:append("\[\]", \[\[walk, 1\]\], ?P)

- md:append("\[\]", \[\[walk, 1\]\], \[\[walk, 1\]\])

### md:join(\[`all([])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([])`, `one(['walk', 3])`\], \[\[walk, 3\]\])

### md:join(\[`one(['walk', 3])`\], ?Q)

- md:join(\[`one(['walk', 3])`\], \[\[walk, 3\]\])

### md:append("\[\]", \[\[walk, 3\]\], ?R)

- md:append("\[\]", \[\[walk, 3\]\], \[\[walk, 3\]\])

### md:join(\[`all([['walk', 1]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 1]])`, `one(['walk', 2])`\], \[\[walk, 1\], \[walk, 2\]\])

### md:list(\[\[walk, 1\]\])

Yes.

### md:join(\[`one(['walk', 2])`\], ?S)

- md:join(\[`one(['walk', 2])`\], \[\[walk, 2\]\])

### md:append(\[\[walk, 1\]\], \[\[walk, 2\]\], ?T)

- md:append(\[\[walk, 1\]\], \[\[walk, 2\]\], \[\[walk, 1\], \[walk, 2\]\])

### md:append("\[\]", \[\[walk, 2\]\], ?U)

- md:append("\[\]", \[\[walk, 2\]\], \[\[walk, 2\]\])

### md:join(\[`all([['walk', 1]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 1]])`, `one(['walk', 3])`\], \[\[walk, 1\], \[walk, 3\]\])

### md:append(\[\[walk, 1\]\], \[\[walk, 3\]\], ?V)

- md:append(\[\[walk, 1\]\], \[\[walk, 3\]\], \[\[walk, 1\], \[walk, 3\]\])

### md:join(\[`all([['walk', 3]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 3]])`, `one(['walk', 1])`\], \[\[walk, 3\], \[walk, 1\]\])

### md:list(\[\[walk, 3\]\])

Yes.

### md:append(\[\[walk, 3\]\], \[\[walk, 1\]\], ?W)

- md:append(\[\[walk, 3\]\], \[\[walk, 1\]\], \[\[walk, 3\], \[walk, 1\]\])

### md:join(\[`all([['walk', 3]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 3]])`, `one(['walk', 2])`\], \[\[walk, 3\], \[walk, 2\]\])

### md:append(\[\[walk, 3\]\], \[\[walk, 2\]\], ?X)

- md:append(\[\[walk, 3\]\], \[\[walk, 2\]\], \[\[walk, 3\], \[walk, 2\]\])

### md:join(\[`all([['walk', 3], ['push', 1]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 1]])`, `one(['walk', 2])`\], \[\[walk, 3\], \[push, 1\], \[walk, 2\]\])

### md:list(\[\[walk, 3\], \[push, 1\]\])

Yes.

### md:append(\[\[walk, 3\], \[push, 1\]\], \[\[walk, 2\]\], ?Y)

- md:append(\[\[walk, 3\], \[push, 1\]\], \[\[walk, 2\]\], \[\[walk, 3\], \[push, 1\], \[walk, 2\]\])

### md:append(\[\[push, 1\]\], \[\[walk, 2\]\], ?Z)

- md:append(\[\[push, 1\]\], \[\[walk, 2\]\], \[\[push, 1\], \[walk, 2\]\])

### md:join(\[`all([['walk', 3], ['push', 1]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 1]])`, `one(['walk', 3])`\], \[\[walk, 3\], \[push, 1\], \[walk, 3\]\])

### md:append(\[\[walk, 3\], \[push, 1\]\], \[\[walk, 3\]\], ?A1)

- md:append(\[\[walk, 3\], \[push, 1\]\], \[\[walk, 3\]\], \[\[walk, 3\], \[push, 1\], \[walk, 3\]\])

### md:append(\[\[push, 1\]\], \[\[walk, 3\]\], ?B1)

- md:append(\[\[push, 1\]\], \[\[walk, 3\]\], \[\[push, 1\], \[walk, 3\]\])

### md:join(\[`all([['walk', 3], ['push', 2]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 2]])`, `one(['walk', 1])`\], \[\[walk, 3\], \[push, 2\], \[walk, 1\]\])

### md:list(\[\[walk, 3\], \[push, 2\]\])

Yes.

### md:append(\[\[walk, 3\], \[push, 2\]\], \[\[walk, 1\]\], ?C1)

- md:append(\[\[walk, 3\], \[push, 2\]\], \[\[walk, 1\]\], \[\[walk, 3\], \[push, 2\], \[walk, 1\]\])

### md:append(\[\[push, 2\]\], \[\[walk, 1\]\], ?D1)

- md:append(\[\[push, 2\]\], \[\[walk, 1\]\], \[\[push, 2\], \[walk, 1\]\])

### md:join(\[`all([['walk', 3], ['push', 2]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 2]])`, `one(['walk', 3])`\], \[\[walk, 3\], \[push, 2\], \[walk, 3\]\])

### md:append(\[\[walk, 3\], \[push, 2\]\], \[\[walk, 3\]\], ?E1)

- md:append(\[\[walk, 3\], \[push, 2\]\], \[\[walk, 3\]\], \[\[walk, 3\], \[push, 2\], \[walk, 3\]\])

### md:append(\[\[push, 2\]\], \[\[walk, 3\]\], ?F1)

- md:append(\[\[push, 2\]\], \[\[walk, 3\]\], \[\[push, 2\], \[walk, 3\]\])

### md:join(\[`all([['walk', 3], 'climb on', 'climb off'])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 3], 'climb on', 'climb off'])`, `one(['walk', 1])`\], \[\[walk, 3\], climb on, climb off, \[walk, 1\]\])

### md:list(\[\[walk, 3\], climb on, climb off\])

Yes.

### md:append(\[\[walk, 3\], climb on, climb off\], \[\[walk, 1\]\], ?G1)

- md:append(\[\[walk, 3\], climb on, climb off\], \[\[walk, 1\]\], \[\[walk, 3\], climb on, climb off, \[walk, 1\]\])

### md:append(\[climb on, climb off\], \[\[walk, 1\]\], ?H1)

- md:append(\[climb on, climb off\], \[\[walk, 1\]\], \[climb on, climb off, \[walk, 1\]\])

### md:append(\[climb off\], \[\[walk, 1\]\], ?I1)

- md:append(\[climb off\], \[\[walk, 1\]\], \[climb off, \[walk, 1\]\])

### md:join(\[`all([['walk', 3], 'climb on', 'climb off'])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 3], 'climb on', 'climb off'])`, `one(['walk', 2])`\], \[\[walk, 3\], climb on, climb off, \[walk, 2\]\])

### md:append(\[\[walk, 3\], climb on, climb off\], \[\[walk, 2\]\], ?J1)

- md:append(\[\[walk, 3\], climb on, climb off\], \[\[walk, 2\]\], \[\[walk, 3\], climb on, climb off, \[walk, 2\]\])

### md:append(\[climb on, climb off\], \[\[walk, 2\]\], ?K1)

- md:append(\[climb on, climb off\], \[\[walk, 2\]\], \[climb on, climb off, \[walk, 2\]\])

### md:append(\[climb off\], \[\[walk, 2\]\], ?L1)

- md:append(\[climb off\], \[\[walk, 2\]\], \[climb off, \[walk, 2\]\])

### md:join(\[`all([['walk', 3], ['push', 1], 'climb on', 'climb off'])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 1], 'climb on', 'climb off'])`, `one(['walk', 2])`\], \[\[walk, 3\], \[push, 1\], climb on, climb off, \[walk, 2\]\])

### md:list(\[\[walk, 3\], \[push, 1\], climb on, climb off\])

Yes.

### md:append(\[\[walk, 3\], \[push, 1\], climb on, climb off\], \[\[walk, 2\]\], ?M1)

- md:append(\[\[walk, 3\], \[push, 1\], climb on, climb off\], \[\[walk, 2\]\], \[\[walk, 3\], \[push, 1\], climb on, climb off, \[walk, 2\]\])

### md:append(\[\[push, 1\], climb on, climb off\], \[\[walk, 2\]\], ?N1)

- md:append(\[\[push, 1\], climb on, climb off\], \[\[walk, 2\]\], \[\[push, 1\], climb on, climb off, \[walk, 2\]\])

### md:join(\[`all([['walk', 3], ['push', 1], 'climb on', 'climb off'])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 1], 'climb on', 'climb off'])`, `one(['walk', 3])`\], \[\[walk, 3\], \[push, 1\], climb on, climb off, \[walk, 3\]\])

### md:append(\[\[walk, 3\], \[push, 1\], climb on, climb off\], \[\[walk, 3\]\], ?O1)

- md:append(\[\[walk, 3\], \[push, 1\], climb on, climb off\], \[\[walk, 3\]\], \[\[walk, 3\], \[push, 1\], climb on, climb off, \[walk, 3\]\])

### md:append(\[\[push, 1\], climb on, climb off\], \[\[walk, 3\]\], ?P1)

- md:append(\[\[push, 1\], climb on, climb off\], \[\[walk, 3\]\], \[\[push, 1\], climb on, climb off, \[walk, 3\]\])

### md:append(\[climb on, climb off\], \[\[walk, 3\]\], ?Q1)

- md:append(\[climb on, climb off\], \[\[walk, 3\]\], \[climb on, climb off, \[walk, 3\]\])

### md:append(\[climb off\], \[\[walk, 3\]\], ?R1)

- md:append(\[climb off\], \[\[walk, 3\]\], \[climb off, \[walk, 3\]\])

### md:join(\[`all([['walk', 3], ['push', 2], 'climb on', 'climb off'])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 2], 'climb on', 'climb off'])`, `one(['walk', 1])`\], \[\[walk, 3\], \[push, 2\], climb on, climb off, \[walk, 1\]\])

### md:list(\[\[walk, 3\], \[push, 2\], climb on, climb off\])

Yes.

### md:append(\[\[walk, 3\], \[push, 2\], climb on, climb off\], \[\[walk, 1\]\], ?S1)

- md:append(\[\[walk, 3\], \[push, 2\], climb on, climb off\], \[\[walk, 1\]\], \[\[walk, 3\], \[push, 2\], climb on, climb off, \[walk, 1\]\])

### md:append(\[\[push, 2\], climb on, climb off\], \[\[walk, 1\]\], ?T1)

- md:append(\[\[push, 2\], climb on, climb off\], \[\[walk, 1\]\], \[\[push, 2\], climb on, climb off, \[walk, 1\]\])

### md:join(\[`all([['walk', 3], ['push', 2], 'climb on', 'climb off'])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 2], 'climb on', 'climb off'])`, `one(['walk', 3])`\], \[\[walk, 3\], \[push, 2\], climb on, climb off, \[walk, 3\]\])

### md:append(\[\[walk, 3\], \[push, 2\], climb on, climb off\], \[\[walk, 3\]\], ?U1)

- md:append(\[\[walk, 3\], \[push, 2\], climb on, climb off\], \[\[walk, 3\]\], \[\[walk, 3\], \[push, 2\], climb on, climb off, \[walk, 3\]\])

### md:append(\[\[push, 2\], climb on, climb off\], \[\[walk, 3\]\], ?V1)

- md:append(\[\[push, 2\], climb on, climb off\], \[\[walk, 3\]\], \[\[push, 2\], climb on, climb off, \[walk, 3\]\])

### md:join(\[`all([['walk', 1], ['walk', 2]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 2]])`, `one(['walk', 1])`\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\]\])

### md:list(\[\[walk, 1\], \[walk, 2\]\])

Yes.

### md:append(\[\[walk, 1\], \[walk, 2\]\], \[\[walk, 1\]\], ?W1)

- md:append(\[\[walk, 1\], \[walk, 2\]\], \[\[walk, 1\]\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\]\])

### md:append(\[\[walk, 2\]\], \[\[walk, 1\]\], ?X1)

- md:append(\[\[walk, 2\]\], \[\[walk, 1\]\], \[\[walk, 2\], \[walk, 1\]\])

### md:join(\[`all([['walk', 1], ['walk', 2]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 2]])`, `one(['walk', 3])`\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\]\])

### md:append(\[\[walk, 1\], \[walk, 2\]\], \[\[walk, 3\]\], ?Y1)

- md:append(\[\[walk, 1\], \[walk, 2\]\], \[\[walk, 3\]\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\]\])

### md:append(\[\[walk, 2\]\], \[\[walk, 3\]\], ?Z1)

- md:append(\[\[walk, 2\]\], \[\[walk, 3\]\], \[\[walk, 2\], \[walk, 3\]\])

### md:join(\[`all([['walk', 1], ['walk', 3]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 3]])`, `one(['walk', 1])`\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\]\])

### md:list(\[\[walk, 1\], \[walk, 3\]\])

Yes.

### md:append(\[\[walk, 1\], \[walk, 3\]\], \[\[walk, 1\]\], ?A2)

- md:append(\[\[walk, 1\], \[walk, 3\]\], \[\[walk, 1\]\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\]\])

### md:join(\[`all([['walk', 1], ['walk', 3]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 3]])`, `one(['walk', 2])`\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\]\])

### md:append(\[\[walk, 1\], \[walk, 3\]\], \[\[walk, 2\]\], ?B2)

- md:append(\[\[walk, 1\], \[walk, 3\]\], \[\[walk, 2\]\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\]\])

### md:join(\[`all([['walk', 3], ['walk', 1]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 3], ['walk', 1]])`, `one(['walk', 2])`\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\]\])

### md:list(\[\[walk, 3\], \[walk, 1\]\])

Yes.

### md:append(\[\[walk, 3\], \[walk, 1\]\], \[\[walk, 2\]\], ?C2)

- md:append(\[\[walk, 3\], \[walk, 1\]\], \[\[walk, 2\]\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\]\])

### md:join(\[`all([['walk', 3], ['walk', 1]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 3], ['walk', 1]])`, `one(['walk', 3])`\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\]\])

### md:append(\[\[walk, 3\], \[walk, 1\]\], \[\[walk, 3\]\], ?D2)

- md:append(\[\[walk, 3\], \[walk, 1\]\], \[\[walk, 3\]\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\]\])

### md:join(\[`all([['walk', 3], ['walk', 2]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 3], ['walk', 2]])`, `one(['walk', 1])`\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\]\])

### md:list(\[\[walk, 3\], \[walk, 2\]\])

Yes.

### md:append(\[\[walk, 3\], \[walk, 2\]\], \[\[walk, 1\]\], ?E2)

- md:append(\[\[walk, 3\], \[walk, 2\]\], \[\[walk, 1\]\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\]\])

### md:join(\[`all([['walk', 3], ['walk', 2]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 3], ['walk', 2]])`, `one(['walk', 3])`\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\]\])

### md:append(\[\[walk, 3\], \[walk, 2\]\], \[\[walk, 3\]\], ?F2)

- md:append(\[\[walk, 3\], \[walk, 2\]\], \[\[walk, 3\]\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\]\])

### md:join(\[`all([['walk', 3], ['push', 1], ['walk', 2]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 1], ['walk', 2]])`, `one(['walk', 1])`\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\]\])

### md:list(\[\[walk, 3\], \[push, 1\], \[walk, 2\]\])

Yes.

### md:append(\[\[walk, 3\], \[push, 1\], \[walk, 2\]\], \[\[walk, 1\]\], ?G2)

- md:append(\[\[walk, 3\], \[push, 1\], \[walk, 2\]\], \[\[walk, 1\]\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\]\])

### md:append(\[\[push, 1\], \[walk, 2\]\], \[\[walk, 1\]\], ?H2)

- md:append(\[\[push, 1\], \[walk, 2\]\], \[\[walk, 1\]\], \[\[push, 1\], \[walk, 2\], \[walk, 1\]\])

### md:join(\[`all([['walk', 3], ['push', 1], ['walk', 2]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 1], ['walk', 2]])`, `one(['walk', 3])`\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 3\]\])

### md:append(\[\[walk, 3\], \[push, 1\], \[walk, 2\]\], \[\[walk, 3\]\], ?I2)

- md:append(\[\[walk, 3\], \[push, 1\], \[walk, 2\]\], \[\[walk, 3\]\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 3\]\])

### md:append(\[\[push, 1\], \[walk, 2\]\], \[\[walk, 3\]\], ?J2)

- md:append(\[\[push, 1\], \[walk, 2\]\], \[\[walk, 3\]\], \[\[push, 1\], \[walk, 2\], \[walk, 3\]\])

### md:join(\[`all([['walk', 3], ['push', 1], ['walk', 3]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 1], ['walk', 3]])`, `one(['walk', 1])`\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\]\])

### md:list(\[\[walk, 3\], \[push, 1\], \[walk, 3\]\])

Yes.

### md:append(\[\[walk, 3\], \[push, 1\], \[walk, 3\]\], \[\[walk, 1\]\], ?K2)

- md:append(\[\[walk, 3\], \[push, 1\], \[walk, 3\]\], \[\[walk, 1\]\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\]\])

### md:append(\[\[push, 1\], \[walk, 3\]\], \[\[walk, 1\]\], ?L2)

- md:append(\[\[push, 1\], \[walk, 3\]\], \[\[walk, 1\]\], \[\[push, 1\], \[walk, 3\], \[walk, 1\]\])

### md:join(\[`all([['walk', 3], ['push', 1], ['walk', 3]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 1], ['walk', 3]])`, `one(['walk', 2])`\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 2\]\])

### md:append(\[\[walk, 3\], \[push, 1\], \[walk, 3\]\], \[\[walk, 2\]\], ?M2)

- md:append(\[\[walk, 3\], \[push, 1\], \[walk, 3\]\], \[\[walk, 2\]\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 2\]\])

### md:append(\[\[push, 1\], \[walk, 3\]\], \[\[walk, 2\]\], ?N2)

- md:append(\[\[push, 1\], \[walk, 3\]\], \[\[walk, 2\]\], \[\[push, 1\], \[walk, 3\], \[walk, 2\]\])

### md:join(\[`all([['walk', 3], ['push', 2], ['walk', 1]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 2], ['walk', 1]])`, `one(['walk', 2])`\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\]\])

### md:list(\[\[walk, 3\], \[push, 2\], \[walk, 1\]\])

Yes.

### md:append(\[\[walk, 3\], \[push, 2\], \[walk, 1\]\], \[\[walk, 2\]\], ?O2)

- md:append(\[\[walk, 3\], \[push, 2\], \[walk, 1\]\], \[\[walk, 2\]\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\]\])

### md:append(\[\[push, 2\], \[walk, 1\]\], \[\[walk, 2\]\], ?P2)

- md:append(\[\[push, 2\], \[walk, 1\]\], \[\[walk, 2\]\], \[\[push, 2\], \[walk, 1\], \[walk, 2\]\])

### md:join(\[`all([['walk', 3], ['push', 2], ['walk', 1]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 2], ['walk', 1]])`, `one(['walk', 3])`\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 3\]\])

### md:append(\[\[walk, 3\], \[push, 2\], \[walk, 1\]\], \[\[walk, 3\]\], ?Q2)

- md:append(\[\[walk, 3\], \[push, 2\], \[walk, 1\]\], \[\[walk, 3\]\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 3\]\])

### md:append(\[\[push, 2\], \[walk, 1\]\], \[\[walk, 3\]\], ?R2)

- md:append(\[\[push, 2\], \[walk, 1\]\], \[\[walk, 3\]\], \[\[push, 2\], \[walk, 1\], \[walk, 3\]\])

### md:join(\[`all([['walk', 3], ['push', 2], ['walk', 3]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 2], ['walk', 3]])`, `one(['walk', 1])`\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 1\]\])

### md:list(\[\[walk, 3\], \[push, 2\], \[walk, 3\]\])

Yes.

### md:append(\[\[walk, 3\], \[push, 2\], \[walk, 3\]\], \[\[walk, 1\]\], ?S2)

- md:append(\[\[walk, 3\], \[push, 2\], \[walk, 3\]\], \[\[walk, 1\]\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 1\]\])

### md:append(\[\[push, 2\], \[walk, 3\]\], \[\[walk, 1\]\], ?T2)

- md:append(\[\[push, 2\], \[walk, 3\]\], \[\[walk, 1\]\], \[\[push, 2\], \[walk, 3\], \[walk, 1\]\])

### md:join(\[`all([['walk', 3], ['push', 2], ['walk', 3]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 2], ['walk', 3]])`, `one(['walk', 2])`\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\]\])

### md:append(\[\[walk, 3\], \[push, 2\], \[walk, 3\]\], \[\[walk, 2\]\], ?U2)

- md:append(\[\[walk, 3\], \[push, 2\], \[walk, 3\]\], \[\[walk, 2\]\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\]\])

### md:append(\[\[push, 2\], \[walk, 3\]\], \[\[walk, 2\]\], ?V2)

- md:append(\[\[push, 2\], \[walk, 3\]\], \[\[walk, 2\]\], \[\[push, 2\], \[walk, 3\], \[walk, 2\]\])

### md:join(\[`all([['walk', 3], 'climb on', 'climb off', ['walk', 1]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 3], 'climb on', 'climb off', ['walk', 1]])`, `one(['walk', 2])`\], \[\[walk, 3\], climb on, climb off, \[walk, 1\], \[walk, 2\]\])

### md:list(\[\[walk, 3\], climb on, climb off, \[walk, 1\]\])

Yes.

### md:append(\[\[walk, 3\], climb on, climb off, \[walk, 1\]\], \[\[walk, 2\]\], ?W2)

- md:append(\[\[walk, 3\], climb on, climb off, \[walk, 1\]\], \[\[walk, 2\]\], \[\[walk, 3\], climb on, climb off, \[walk, 1\], \[walk, 2\]\])

### md:append(\[climb on, climb off, \[walk, 1\]\], \[\[walk, 2\]\], ?X2)

- md:append(\[climb on, climb off, \[walk, 1\]\], \[\[walk, 2\]\], \[climb on, climb off, \[walk, 1\], \[walk, 2\]\])

### md:append(\[climb off, \[walk, 1\]\], \[\[walk, 2\]\], ?Y2)

- md:append(\[climb off, \[walk, 1\]\], \[\[walk, 2\]\], \[climb off, \[walk, 1\], \[walk, 2\]\])

### md:join(\[`all([['walk', 3], 'climb on', 'climb off', ['walk', 1]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 3], 'climb on', 'climb off', ['walk', 1]])`, `one(['walk', 3])`\], \[\[walk, 3\], climb on, climb off, \[walk, 1\], \[walk, 3\]\])

### md:append(\[\[walk, 3\], climb on, climb off, \[walk, 1\]\], \[\[walk, 3\]\], ?Z2)

- md:append(\[\[walk, 3\], climb on, climb off, \[walk, 1\]\], \[\[walk, 3\]\], \[\[walk, 3\], climb on, climb off, \[walk, 1\], \[walk, 3\]\])

### md:append(\[climb on, climb off, \[walk, 1\]\], \[\[walk, 3\]\], ?A3)

- md:append(\[climb on, climb off, \[walk, 1\]\], \[\[walk, 3\]\], \[climb on, climb off, \[walk, 1\], \[walk, 3\]\])

### md:append(\[climb off, \[walk, 1\]\], \[\[walk, 3\]\], ?B3)

- md:append(\[climb off, \[walk, 1\]\], \[\[walk, 3\]\], \[climb off, \[walk, 1\], \[walk, 3\]\])

### md:join(\[`all([['walk', 3], 'climb on', 'climb off', ['walk', 2]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 3], 'climb on', 'climb off', ['walk', 2]])`, `one(['walk', 1])`\], \[\[walk, 3\], climb on, climb off, \[walk, 2\], \[walk, 1\]\])

### md:list(\[\[walk, 3\], climb on, climb off, \[walk, 2\]\])

Yes.

### md:append(\[\[walk, 3\], climb on, climb off, \[walk, 2\]\], \[\[walk, 1\]\], ?C3)

- md:append(\[\[walk, 3\], climb on, climb off, \[walk, 2\]\], \[\[walk, 1\]\], \[\[walk, 3\], climb on, climb off, \[walk, 2\], \[walk, 1\]\])

### md:append(\[climb on, climb off, \[walk, 2\]\], \[\[walk, 1\]\], ?D3)

- md:append(\[climb on, climb off, \[walk, 2\]\], \[\[walk, 1\]\], \[climb on, climb off, \[walk, 2\], \[walk, 1\]\])

### md:append(\[climb off, \[walk, 2\]\], \[\[walk, 1\]\], ?E3)

- md:append(\[climb off, \[walk, 2\]\], \[\[walk, 1\]\], \[climb off, \[walk, 2\], \[walk, 1\]\])

### md:join(\[`all([['walk', 3], 'climb on', 'climb off', ['walk', 2]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 3], 'climb on', 'climb off', ['walk', 2]])`, `one(['walk', 3])`\], \[\[walk, 3\], climb on, climb off, \[walk, 2\], \[walk, 3\]\])

### md:append(\[\[walk, 3\], climb on, climb off, \[walk, 2\]\], \[\[walk, 3\]\], ?F3)

- md:append(\[\[walk, 3\], climb on, climb off, \[walk, 2\]\], \[\[walk, 3\]\], \[\[walk, 3\], climb on, climb off, \[walk, 2\], \[walk, 3\]\])

### md:append(\[climb on, climb off, \[walk, 2\]\], \[\[walk, 3\]\], ?G3)

- md:append(\[climb on, climb off, \[walk, 2\]\], \[\[walk, 3\]\], \[climb on, climb off, \[walk, 2\], \[walk, 3\]\])

### md:append(\[climb off, \[walk, 2\]\], \[\[walk, 3\]\], ?H3)

- md:append(\[climb off, \[walk, 2\]\], \[\[walk, 3\]\], \[climb off, \[walk, 2\], \[walk, 3\]\])

### md:join(\[`all([['walk', 3], ['push', 1], ['push', 2]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 1], ['push', 2]])`, `one(['walk', 1])`\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 1\]\])

### md:list(\[\[walk, 3\], \[push, 1\], \[push, 2\]\])

Yes.

### md:append(\[\[walk, 3\], \[push, 1\], \[push, 2\]\], \[\[walk, 1\]\], ?I3)

- md:append(\[\[walk, 3\], \[push, 1\], \[push, 2\]\], \[\[walk, 1\]\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 1\]\])

### md:append(\[\[push, 1\], \[push, 2\]\], \[\[walk, 1\]\], ?J3)

- md:append(\[\[push, 1\], \[push, 2\]\], \[\[walk, 1\]\], \[\[push, 1\], \[push, 2\], \[walk, 1\]\])

### md:join(\[`all([['walk', 3], ['push', 1], ['push', 2]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 1], ['push', 2]])`, `one(['walk', 3])`\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 3\]\])

### md:append(\[\[walk, 3\], \[push, 1\], \[push, 2\]\], \[\[walk, 3\]\], ?K3)

- md:append(\[\[walk, 3\], \[push, 1\], \[push, 2\]\], \[\[walk, 3\]\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 3\]\])

### md:append(\[\[push, 1\], \[push, 2\]\], \[\[walk, 3\]\], ?L3)

- md:append(\[\[push, 1\], \[push, 2\]\], \[\[walk, 3\]\], \[\[push, 1\], \[push, 2\], \[walk, 3\]\])

### md:join(\[`all([['walk', 3], ['push', 1], ['push', 3]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 1], ['push', 3]])`, `one(['walk', 1])`\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 1\]\])

### md:list(\[\[walk, 3\], \[push, 1\], \[push, 3\]\])

Yes.

### md:append(\[\[walk, 3\], \[push, 1\], \[push, 3\]\], \[\[walk, 1\]\], ?M3)

- md:append(\[\[walk, 3\], \[push, 1\], \[push, 3\]\], \[\[walk, 1\]\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 1\]\])

### md:append(\[\[push, 1\], \[push, 3\]\], \[\[walk, 1\]\], ?N3)

- md:append(\[\[push, 1\], \[push, 3\]\], \[\[walk, 1\]\], \[\[push, 1\], \[push, 3\], \[walk, 1\]\])

### md:append(\[\[push, 3\]\], \[\[walk, 1\]\], ?O3)

- md:append(\[\[push, 3\]\], \[\[walk, 1\]\], \[\[push, 3\], \[walk, 1\]\])

### md:join(\[`all([['walk', 3], ['push', 1], ['push', 3]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 1], ['push', 3]])`, `one(['walk', 2])`\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 2\]\])

### md:append(\[\[walk, 3\], \[push, 1\], \[push, 3\]\], \[\[walk, 2\]\], ?P3)

- md:append(\[\[walk, 3\], \[push, 1\], \[push, 3\]\], \[\[walk, 2\]\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 2\]\])

### md:append(\[\[push, 1\], \[push, 3\]\], \[\[walk, 2\]\], ?Q3)

- md:append(\[\[push, 1\], \[push, 3\]\], \[\[walk, 2\]\], \[\[push, 1\], \[push, 3\], \[walk, 2\]\])

### md:append(\[\[push, 3\]\], \[\[walk, 2\]\], ?R3)

- md:append(\[\[push, 3\]\], \[\[walk, 2\]\], \[\[push, 3\], \[walk, 2\]\])

### md:join(\[`all([['walk', 3], ['push', 2], ['push', 1]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 2], ['push', 1]])`, `one(['walk', 2])`\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 2\]\])

### md:list(\[\[walk, 3\], \[push, 2\], \[push, 1\]\])

Yes.

### md:append(\[\[walk, 3\], \[push, 2\], \[push, 1\]\], \[\[walk, 2\]\], ?S3)

- md:append(\[\[walk, 3\], \[push, 2\], \[push, 1\]\], \[\[walk, 2\]\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 2\]\])

### md:append(\[\[push, 2\], \[push, 1\]\], \[\[walk, 2\]\], ?T3)

- md:append(\[\[push, 2\], \[push, 1\]\], \[\[walk, 2\]\], \[\[push, 2\], \[push, 1\], \[walk, 2\]\])

### md:join(\[`all([['walk', 3], ['push', 2], ['push', 1]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 2], ['push', 1]])`, `one(['walk', 3])`\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 3\]\])

### md:append(\[\[walk, 3\], \[push, 2\], \[push, 1\]\], \[\[walk, 3\]\], ?U3)

- md:append(\[\[walk, 3\], \[push, 2\], \[push, 1\]\], \[\[walk, 3\]\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 3\]\])

### md:append(\[\[push, 2\], \[push, 1\]\], \[\[walk, 3\]\], ?V3)

- md:append(\[\[push, 2\], \[push, 1\]\], \[\[walk, 3\]\], \[\[push, 2\], \[push, 1\], \[walk, 3\]\])

### md:join(\[`all([['walk', 3], ['push', 2], ['push', 3]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 2], ['push', 3]])`, `one(['walk', 1])`\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 1\]\])

### md:list(\[\[walk, 3\], \[push, 2\], \[push, 3\]\])

Yes.

### md:append(\[\[walk, 3\], \[push, 2\], \[push, 3\]\], \[\[walk, 1\]\], ?W3)

- md:append(\[\[walk, 3\], \[push, 2\], \[push, 3\]\], \[\[walk, 1\]\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 1\]\])

### md:append(\[\[push, 2\], \[push, 3\]\], \[\[walk, 1\]\], ?X3)

- md:append(\[\[push, 2\], \[push, 3\]\], \[\[walk, 1\]\], \[\[push, 2\], \[push, 3\], \[walk, 1\]\])

### md:join(\[`all([['walk', 3], ['push', 2], ['push', 3]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 2], ['push', 3]])`, `one(['walk', 2])`\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 2\]\])

### md:append(\[\[walk, 3\], \[push, 2\], \[push, 3\]\], \[\[walk, 2\]\], ?Y3)

- md:append(\[\[walk, 3\], \[push, 2\], \[push, 3\]\], \[\[walk, 2\]\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 2\]\])

### md:append(\[\[push, 2\], \[push, 3\]\], \[\[walk, 2\]\], ?Z3)

- md:append(\[\[push, 2\], \[push, 3\]\], \[\[walk, 2\]\], \[\[push, 2\], \[push, 3\], \[walk, 2\]\])

### md:join(\[`all([['walk', 3], 'climb on', 'climb off', ['push', 1]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 3], 'climb on', 'climb off', ['push', 1]])`, `one(['walk', 2])`\], \[\[walk, 3\], climb on, climb off, \[push, 1\], \[walk, 2\]\])

### md:list(\[\[walk, 3\], climb on, climb off, \[push, 1\]\])

Yes.

### md:append(\[\[walk, 3\], climb on, climb off, \[push, 1\]\], \[\[walk, 2\]\], ?A4)

- md:append(\[\[walk, 3\], climb on, climb off, \[push, 1\]\], \[\[walk, 2\]\], \[\[walk, 3\], climb on, climb off, \[push, 1\], \[walk, 2\]\])

### md:append(\[climb on, climb off, \[push, 1\]\], \[\[walk, 2\]\], ?B4)

- md:append(\[climb on, climb off, \[push, 1\]\], \[\[walk, 2\]\], \[climb on, climb off, \[push, 1\], \[walk, 2\]\])

### md:append(\[climb off, \[push, 1\]\], \[\[walk, 2\]\], ?C4)

- md:append(\[climb off, \[push, 1\]\], \[\[walk, 2\]\], \[climb off, \[push, 1\], \[walk, 2\]\])

### md:join(\[`all([['walk', 3], 'climb on', 'climb off', ['push', 1]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 3], 'climb on', 'climb off', ['push', 1]])`, `one(['walk', 3])`\], \[\[walk, 3\], climb on, climb off, \[push, 1\], \[walk, 3\]\])

### md:append(\[\[walk, 3\], climb on, climb off, \[push, 1\]\], \[\[walk, 3\]\], ?D4)

- md:append(\[\[walk, 3\], climb on, climb off, \[push, 1\]\], \[\[walk, 3\]\], \[\[walk, 3\], climb on, climb off, \[push, 1\], \[walk, 3\]\])

### md:append(\[climb on, climb off, \[push, 1\]\], \[\[walk, 3\]\], ?E4)

- md:append(\[climb on, climb off, \[push, 1\]\], \[\[walk, 3\]\], \[climb on, climb off, \[push, 1\], \[walk, 3\]\])

### md:append(\[climb off, \[push, 1\]\], \[\[walk, 3\]\], ?F4)

- md:append(\[climb off, \[push, 1\]\], \[\[walk, 3\]\], \[climb off, \[push, 1\], \[walk, 3\]\])

### md:join(\[`all([['walk', 3], 'climb on', 'climb off', ['push', 2]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 3], 'climb on', 'climb off', ['push', 2]])`, `one(['walk', 1])`\], \[\[walk, 3\], climb on, climb off, \[push, 2\], \[walk, 1\]\])

### md:list(\[\[walk, 3\], climb on, climb off, \[push, 2\]\])

Yes.

### md:append(\[\[walk, 3\], climb on, climb off, \[push, 2\]\], \[\[walk, 1\]\], ?G4)

- md:append(\[\[walk, 3\], climb on, climb off, \[push, 2\]\], \[\[walk, 1\]\], \[\[walk, 3\], climb on, climb off, \[push, 2\], \[walk, 1\]\])

### md:append(\[climb on, climb off, \[push, 2\]\], \[\[walk, 1\]\], ?H4)

- md:append(\[climb on, climb off, \[push, 2\]\], \[\[walk, 1\]\], \[climb on, climb off, \[push, 2\], \[walk, 1\]\])

### md:append(\[climb off, \[push, 2\]\], \[\[walk, 1\]\], ?I4)

- md:append(\[climb off, \[push, 2\]\], \[\[walk, 1\]\], \[climb off, \[push, 2\], \[walk, 1\]\])

### md:join(\[`all([['walk', 3], 'climb on', 'climb off', ['push', 2]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 3], 'climb on', 'climb off', ['push', 2]])`, `one(['walk', 3])`\], \[\[walk, 3\], climb on, climb off, \[push, 2\], \[walk, 3\]\])

### md:append(\[\[walk, 3\], climb on, climb off, \[push, 2\]\], \[\[walk, 3\]\], ?J4)

- md:append(\[\[walk, 3\], climb on, climb off, \[push, 2\]\], \[\[walk, 3\]\], \[\[walk, 3\], climb on, climb off, \[push, 2\], \[walk, 3\]\])

### md:append(\[climb on, climb off, \[push, 2\]\], \[\[walk, 3\]\], ?K4)

- md:append(\[climb on, climb off, \[push, 2\]\], \[\[walk, 3\]\], \[climb on, climb off, \[push, 2\], \[walk, 3\]\])

### md:append(\[climb off, \[push, 2\]\], \[\[walk, 3\]\], ?L4)

- md:append(\[climb off, \[push, 2\]\], \[\[walk, 3\]\], \[climb off, \[push, 2\], \[walk, 3\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['push', 1]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 3], ['push', 1]])`, `one(['walk', 2])`\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 2\]\])

### md:list(\[\[walk, 1\], \[walk, 3\], \[push, 1\]\])

Yes.

### md:append(\[\[walk, 1\], \[walk, 3\], \[push, 1\]\], \[\[walk, 2\]\], ?M4)

- md:append(\[\[walk, 1\], \[walk, 3\], \[push, 1\]\], \[\[walk, 2\]\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 2\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['push', 1]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 3], ['push', 1]])`, `one(['walk', 3])`\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 3\]\])

### md:append(\[\[walk, 1\], \[walk, 3\], \[push, 1\]\], \[\[walk, 3\]\], ?N4)

- md:append(\[\[walk, 1\], \[walk, 3\], \[push, 1\]\], \[\[walk, 3\]\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 3\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['push', 2]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 3], ['push', 2]])`, `one(['walk', 1])`\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 1\]\])

### md:list(\[\[walk, 1\], \[walk, 3\], \[push, 2\]\])

Yes.

### md:append(\[\[walk, 1\], \[walk, 3\], \[push, 2\]\], \[\[walk, 1\]\], ?O4)

- md:append(\[\[walk, 1\], \[walk, 3\], \[push, 2\]\], \[\[walk, 1\]\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 1\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['push', 2]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 3], ['push', 2]])`, `one(['walk', 3])`\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 3\]\])

### md:append(\[\[walk, 1\], \[walk, 3\], \[push, 2\]\], \[\[walk, 3\]\], ?P4)

- md:append(\[\[walk, 1\], \[walk, 3\], \[push, 2\]\], \[\[walk, 3\]\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 3\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], 'climb on', 'climb off'])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 3], 'climb on', 'climb off'])`, `one(['walk', 1])`\], \[\[walk, 1\], \[walk, 3\], climb on, climb off, \[walk, 1\]\])

### md:list(\[\[walk, 1\], \[walk, 3\], climb on, climb off\])

Yes.

### md:append(\[\[walk, 1\], \[walk, 3\], climb on, climb off\], \[\[walk, 1\]\], ?Q4)

- md:append(\[\[walk, 1\], \[walk, 3\], climb on, climb off\], \[\[walk, 1\]\], \[\[walk, 1\], \[walk, 3\], climb on, climb off, \[walk, 1\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], 'climb on', 'climb off'])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 3], 'climb on', 'climb off'])`, `one(['walk', 2])`\], \[\[walk, 1\], \[walk, 3\], climb on, climb off, \[walk, 2\]\])

### md:append(\[\[walk, 1\], \[walk, 3\], climb on, climb off\], \[\[walk, 2\]\], ?R4)

- md:append(\[\[walk, 1\], \[walk, 3\], climb on, climb off\], \[\[walk, 2\]\], \[\[walk, 1\], \[walk, 3\], climb on, climb off, \[walk, 2\]\])

### md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 1]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 1]])`, `one(['walk', 2])`\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\])

### md:list(\[\[walk, 1\], \[walk, 2\], \[walk, 1\]\])

Yes.

### md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 1\]\], \[\[walk, 2\]\], ?S4)

- md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 1\]\], \[\[walk, 2\]\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\])

### md:append(\[\[walk, 2\], \[walk, 1\]\], \[\[walk, 2\]\], ?T4)

- md:append(\[\[walk, 2\], \[walk, 1\]\], \[\[walk, 2\]\], \[\[walk, 2\], \[walk, 1\], \[walk, 2\]\])

### md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 1]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 1]])`, `one(['walk', 3])`\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\])

### md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 1\]\], \[\[walk, 3\]\], ?U4)

- md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 1\]\], \[\[walk, 3\]\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\])

### md:append(\[\[walk, 2\], \[walk, 1\]\], \[\[walk, 3\]\], ?V4)

- md:append(\[\[walk, 2\], \[walk, 1\]\], \[\[walk, 3\]\], \[\[walk, 2\], \[walk, 1\], \[walk, 3\]\])

### md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 3]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 3]])`, `one(['walk', 1])`\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\])

### md:list(\[\[walk, 1\], \[walk, 2\], \[walk, 3\]\])

Yes.

### md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 3\]\], \[\[walk, 1\]\], ?W4)

- md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 3\]\], \[\[walk, 1\]\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\])

### md:append(\[\[walk, 2\], \[walk, 3\]\], \[\[walk, 1\]\], ?X4)

- md:append(\[\[walk, 2\], \[walk, 3\]\], \[\[walk, 1\]\], \[\[walk, 2\], \[walk, 3\], \[walk, 1\]\])

### md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 3]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 3]])`, `one(['walk', 2])`\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\])

### md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 3\]\], \[\[walk, 2\]\], ?Y4)

- md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 3\]\], \[\[walk, 2\]\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\])

### md:append(\[\[walk, 2\], \[walk, 3\]\], \[\[walk, 2\]\], ?Z4)

- md:append(\[\[walk, 2\], \[walk, 3\]\], \[\[walk, 2\]\], \[\[walk, 2\], \[walk, 3\], \[walk, 2\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['walk', 1]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 3], ['walk', 1]])`, `one(['walk', 2])`\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\])

### md:list(\[\[walk, 1\], \[walk, 3\], \[walk, 1\]\])

Yes.

### md:append(\[\[walk, 1\], \[walk, 3\], \[walk, 1\]\], \[\[walk, 2\]\], ?A5)

- md:append(\[\[walk, 1\], \[walk, 3\], \[walk, 1\]\], \[\[walk, 2\]\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['walk', 1]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 3], ['walk', 1]])`, `one(['walk', 3])`\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\])

### md:append(\[\[walk, 1\], \[walk, 3\], \[walk, 1\]\], \[\[walk, 3\]\], ?B5)

- md:append(\[\[walk, 1\], \[walk, 3\], \[walk, 1\]\], \[\[walk, 3\]\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['walk', 2]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 3], ['walk', 2]])`, `one(['walk', 1])`\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\])

### md:list(\[\[walk, 1\], \[walk, 3\], \[walk, 2\]\])

Yes.

### md:append(\[\[walk, 1\], \[walk, 3\], \[walk, 2\]\], \[\[walk, 1\]\], ?C5)

- md:append(\[\[walk, 1\], \[walk, 3\], \[walk, 2\]\], \[\[walk, 1\]\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['walk', 2]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 3], ['walk', 2]])`, `one(['walk', 3])`\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\])

### md:append(\[\[walk, 1\], \[walk, 3\], \[walk, 2\]\], \[\[walk, 3\]\], ?D5)

- md:append(\[\[walk, 1\], \[walk, 3\], \[walk, 2\]\], \[\[walk, 3\]\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\])

### md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 2]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 2]])`, `one(['walk', 1])`\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 1\]\])

### md:list(\[\[walk, 3\], \[walk, 1\], \[walk, 2\]\])

Yes.

### md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 2\]\], \[\[walk, 1\]\], ?E5)

- md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 2\]\], \[\[walk, 1\]\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 1\]\])

### md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 2]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 2]])`, `one(['walk', 3])`\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\])

### md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 2\]\], \[\[walk, 3\]\], ?F5)

- md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 2\]\], \[\[walk, 3\]\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\])

### md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 3]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 3]])`, `one(['walk', 1])`\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 1\]\])

### md:list(\[\[walk, 3\], \[walk, 1\], \[walk, 3\]\])

Yes.

### md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 3\]\], \[\[walk, 1\]\], ?G5)

- md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 3\]\], \[\[walk, 1\]\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 1\]\])

### md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 3]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 3]])`, `one(['walk', 2])`\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\])

### md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 3\]\], \[\[walk, 2\]\], ?H5)

- md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 3\]\], \[\[walk, 2\]\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\])

### md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 1]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 1]])`, `one(['walk', 2])`\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\])

### md:list(\[\[walk, 3\], \[walk, 2\], \[walk, 1\]\])

Yes.

### md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 1\]\], \[\[walk, 2\]\], ?I5)

- md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 1\]\], \[\[walk, 2\]\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\])

### md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 1]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 1]])`, `one(['walk', 3])`\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\])

### md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 1\]\], \[\[walk, 3\]\], ?J5)

- md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 1\]\], \[\[walk, 3\]\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\])

### md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 3]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 3]])`, `one(['walk', 1])`\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\])

### md:list(\[\[walk, 3\], \[walk, 2\], \[walk, 3\]\])

Yes.

### md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 3\]\], \[\[walk, 1\]\], ?K5)

- md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 3\]\], \[\[walk, 1\]\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\])

### md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 3]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 3]])`, `one(['walk', 2])`\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\])

### md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 3\]\], \[\[walk, 2\]\], ?L5)

- md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 3\]\], \[\[walk, 2\]\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\])

### md:join(\[`all([['walk', 3], ['push', 1], ['walk', 2], ['walk', 1]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 1], ['walk', 2], ['walk', 1]])`, `one(['walk', 2])`\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\])

### md:list(\[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\]\])

Yes.

### md:append(\[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\]\], \[\[walk, 2\]\], ?M5)

- md:append(\[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\]\], \[\[walk, 2\]\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\])

### md:append(\[\[push, 1\], \[walk, 2\], \[walk, 1\]\], \[\[walk, 2\]\], ?N5)

- md:append(\[\[push, 1\], \[walk, 2\], \[walk, 1\]\], \[\[walk, 2\]\], \[\[push, 1\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\])

### md:join(\[`all([['walk', 3], ['push', 1], ['walk', 2], ['walk', 1]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 1], ['walk', 2], ['walk', 1]])`, `one(['walk', 3])`\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\])

### md:append(\[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\]\], \[\[walk, 3\]\], ?O5)

- md:append(\[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\]\], \[\[walk, 3\]\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\])

### md:append(\[\[push, 1\], \[walk, 2\], \[walk, 1\]\], \[\[walk, 3\]\], ?P5)

- md:append(\[\[push, 1\], \[walk, 2\], \[walk, 1\]\], \[\[walk, 3\]\], \[\[push, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\])

### md:join(\[`all([['walk', 3], ['push', 1], ['walk', 2], ['walk', 3]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 1], ['walk', 2], ['walk', 3]])`, `one(['walk', 1])`\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\])

### md:list(\[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 3\]\])

Yes.

### md:append(\[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 3\]\], \[\[walk, 1\]\], ?Q5)

- md:append(\[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 3\]\], \[\[walk, 1\]\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\])

### md:append(\[\[push, 1\], \[walk, 2\], \[walk, 3\]\], \[\[walk, 1\]\], ?R5)

- md:append(\[\[push, 1\], \[walk, 2\], \[walk, 3\]\], \[\[walk, 1\]\], \[\[push, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\])

### md:join(\[`all([['walk', 3], ['push', 1], ['walk', 2], ['walk', 3]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 1], ['walk', 2], ['walk', 3]])`, `one(['walk', 2])`\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\])

### md:append(\[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 3\]\], \[\[walk, 2\]\], ?S5)

- md:append(\[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 3\]\], \[\[walk, 2\]\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\])

### md:append(\[\[push, 1\], \[walk, 2\], \[walk, 3\]\], \[\[walk, 2\]\], ?T5)

- md:append(\[\[push, 1\], \[walk, 2\], \[walk, 3\]\], \[\[walk, 2\]\], \[\[push, 1\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\])

### md:join(\[`all([['walk', 3], ['push', 1], ['walk', 3], ['walk', 1]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 1], ['walk', 3], ['walk', 1]])`, `one(['walk', 2])`\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\])

### md:list(\[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\]\])

Yes.

### md:append(\[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\]\], \[\[walk, 2\]\], ?U5)

- md:append(\[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\]\], \[\[walk, 2\]\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\])

### md:append(\[\[push, 1\], \[walk, 3\], \[walk, 1\]\], \[\[walk, 2\]\], ?V5)

- md:append(\[\[push, 1\], \[walk, 3\], \[walk, 1\]\], \[\[walk, 2\]\], \[\[push, 1\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\])

### md:join(\[`all([['walk', 3], ['push', 1], ['walk', 3], ['walk', 1]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 1], ['walk', 3], ['walk', 1]])`, `one(['walk', 3])`\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\])

### md:append(\[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\]\], \[\[walk, 3\]\], ?W5)

- md:append(\[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\]\], \[\[walk, 3\]\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\])

### md:append(\[\[push, 1\], \[walk, 3\], \[walk, 1\]\], \[\[walk, 3\]\], ?X5)

- md:append(\[\[push, 1\], \[walk, 3\], \[walk, 1\]\], \[\[walk, 3\]\], \[\[push, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\])

### md:join(\[`all([['walk', 3], ['push', 1], ['walk', 3], ['walk', 2]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 1], ['walk', 3], ['walk', 2]])`, `one(['walk', 1])`\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\])

### md:list(\[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 2\]\])

Yes.

### md:append(\[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 2\]\], \[\[walk, 1\]\], ?Y5)

- md:append(\[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 2\]\], \[\[walk, 1\]\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\])

### md:append(\[\[push, 1\], \[walk, 3\], \[walk, 2\]\], \[\[walk, 1\]\], ?Z5)

- md:append(\[\[push, 1\], \[walk, 3\], \[walk, 2\]\], \[\[walk, 1\]\], \[\[push, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\])

### md:join(\[`all([['walk', 3], ['push', 1], ['walk', 3], ['walk', 2]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 1], ['walk', 3], ['walk', 2]])`, `one(['walk', 3])`\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\])

### md:append(\[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 2\]\], \[\[walk, 3\]\], ?A6)

- md:append(\[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 2\]\], \[\[walk, 3\]\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\])

### md:append(\[\[push, 1\], \[walk, 3\], \[walk, 2\]\], \[\[walk, 3\]\], ?B6)

- md:append(\[\[push, 1\], \[walk, 3\], \[walk, 2\]\], \[\[walk, 3\]\], \[\[push, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\])

### md:join(\[`all([['walk', 3], ['push', 2], ['walk', 1], ['walk', 2]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 2], ['walk', 1], ['walk', 2]])`, `one(['walk', 1])`\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\], \[walk, 1\]\])

### md:list(\[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\]\])

Yes.

### md:append(\[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\]\], \[\[walk, 1\]\], ?C6)

- md:append(\[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\]\], \[\[walk, 1\]\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\], \[walk, 1\]\])

### md:append(\[\[push, 2\], \[walk, 1\], \[walk, 2\]\], \[\[walk, 1\]\], ?D6)

- md:append(\[\[push, 2\], \[walk, 1\], \[walk, 2\]\], \[\[walk, 1\]\], \[\[push, 2\], \[walk, 1\], \[walk, 2\], \[walk, 1\]\])

### md:join(\[`all([['walk', 3], ['push', 2], ['walk', 1], ['walk', 2]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 2], ['walk', 1], ['walk', 2]])`, `one(['walk', 3])`\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\])

### md:append(\[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\]\], \[\[walk, 3\]\], ?E6)

- md:append(\[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\]\], \[\[walk, 3\]\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\])

### md:append(\[\[push, 2\], \[walk, 1\], \[walk, 2\]\], \[\[walk, 3\]\], ?F6)

- md:append(\[\[push, 2\], \[walk, 1\], \[walk, 2\]\], \[\[walk, 3\]\], \[\[push, 2\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\])

### md:join(\[`all([['walk', 3], ['push', 2], ['walk', 1], ['walk', 3]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 2], ['walk', 1], ['walk', 3]])`, `one(['walk', 1])`\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 3\], \[walk, 1\]\])

### md:list(\[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 3\]\])

Yes.

### md:append(\[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 3\]\], \[\[walk, 1\]\], ?G6)

- md:append(\[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 3\]\], \[\[walk, 1\]\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 3\], \[walk, 1\]\])

### md:append(\[\[push, 2\], \[walk, 1\], \[walk, 3\]\], \[\[walk, 1\]\], ?H6)

- md:append(\[\[push, 2\], \[walk, 1\], \[walk, 3\]\], \[\[walk, 1\]\], \[\[push, 2\], \[walk, 1\], \[walk, 3\], \[walk, 1\]\])

### md:join(\[`all([['walk', 3], ['push', 2], ['walk', 1], ['walk', 3]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 2], ['walk', 1], ['walk', 3]])`, `one(['walk', 2])`\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\])

### md:append(\[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 3\]\], \[\[walk, 2\]\], ?I6)

- md:append(\[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 3\]\], \[\[walk, 2\]\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\])

### md:append(\[\[push, 2\], \[walk, 1\], \[walk, 3\]\], \[\[walk, 2\]\], ?J6)

- md:append(\[\[push, 2\], \[walk, 1\], \[walk, 3\]\], \[\[walk, 2\]\], \[\[push, 2\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\])

### md:join(\[`all([['walk', 3], ['push', 2], ['walk', 3], ['walk', 1]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 2], ['walk', 3], ['walk', 1]])`, `one(['walk', 2])`\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\])

### md:list(\[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 1\]\])

Yes.

### md:append(\[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 1\]\], \[\[walk, 2\]\], ?K6)

- md:append(\[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 1\]\], \[\[walk, 2\]\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\])

### md:append(\[\[push, 2\], \[walk, 3\], \[walk, 1\]\], \[\[walk, 2\]\], ?L6)

- md:append(\[\[push, 2\], \[walk, 3\], \[walk, 1\]\], \[\[walk, 2\]\], \[\[push, 2\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\])

### md:join(\[`all([['walk', 3], ['push', 2], ['walk', 3], ['walk', 1]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 2], ['walk', 3], ['walk', 1]])`, `one(['walk', 3])`\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\])

### md:append(\[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 1\]\], \[\[walk, 3\]\], ?M6)

- md:append(\[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 1\]\], \[\[walk, 3\]\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\])

### md:append(\[\[push, 2\], \[walk, 3\], \[walk, 1\]\], \[\[walk, 3\]\], ?N6)

- md:append(\[\[push, 2\], \[walk, 3\], \[walk, 1\]\], \[\[walk, 3\]\], \[\[push, 2\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\])

### md:join(\[`all([['walk', 3], ['push', 2], ['walk', 3], ['walk', 2]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 2], ['walk', 3], ['walk', 2]])`, `one(['walk', 1])`\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\])

### md:list(\[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\]\])

Yes.

### md:append(\[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\]\], \[\[walk, 1\]\], ?O6)

- md:append(\[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\]\], \[\[walk, 1\]\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\])

### md:append(\[\[push, 2\], \[walk, 3\], \[walk, 2\]\], \[\[walk, 1\]\], ?P6)

- md:append(\[\[push, 2\], \[walk, 3\], \[walk, 2\]\], \[\[walk, 1\]\], \[\[push, 2\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\])

### md:join(\[`all([['walk', 3], ['push', 2], ['walk', 3], ['walk', 2]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 2], ['walk', 3], ['walk', 2]])`, `one(['walk', 3])`\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\])

### md:append(\[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\]\], \[\[walk, 3\]\], ?Q6)

- md:append(\[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\]\], \[\[walk, 3\]\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\])

### md:append(\[\[push, 2\], \[walk, 3\], \[walk, 2\]\], \[\[walk, 3\]\], ?R6)

- md:append(\[\[push, 2\], \[walk, 3\], \[walk, 2\]\], \[\[walk, 3\]\], \[\[push, 2\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\])

### md:join(\[`all([['walk', 3], ['push', 1], ['push', 2], ['walk', 1]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 1], ['push', 2], ['walk', 1]])`, `one(['walk', 2])`\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 1\], \[walk, 2\]\])

### md:list(\[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 1\]\])

Yes.

### md:append(\[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 1\]\], \[\[walk, 2\]\], ?S6)

- md:append(\[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 1\]\], \[\[walk, 2\]\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 1\], \[walk, 2\]\])

### md:append(\[\[push, 1\], \[push, 2\], \[walk, 1\]\], \[\[walk, 2\]\], ?T6)

- md:append(\[\[push, 1\], \[push, 2\], \[walk, 1\]\], \[\[walk, 2\]\], \[\[push, 1\], \[push, 2\], \[walk, 1\], \[walk, 2\]\])

### md:join(\[`all([['walk', 3], ['push', 1], ['push', 2], ['walk', 1]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 1], ['push', 2], ['walk', 1]])`, `one(['walk', 3])`\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 1\], \[walk, 3\]\])

### md:append(\[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 1\]\], \[\[walk, 3\]\], ?U6)

- md:append(\[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 1\]\], \[\[walk, 3\]\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 1\], \[walk, 3\]\])

### md:append(\[\[push, 1\], \[push, 2\], \[walk, 1\]\], \[\[walk, 3\]\], ?V6)

- md:append(\[\[push, 1\], \[push, 2\], \[walk, 1\]\], \[\[walk, 3\]\], \[\[push, 1\], \[push, 2\], \[walk, 1\], \[walk, 3\]\])

### md:join(\[`all([['walk', 3], ['push', 1], ['push', 2], ['walk', 3]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 1], ['push', 2], ['walk', 3]])`, `one(['walk', 1])`\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 3\], \[walk, 1\]\])

### md:list(\[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 3\]\])

Yes.

### md:append(\[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 3\]\], \[\[walk, 1\]\], ?W6)

- md:append(\[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 3\]\], \[\[walk, 1\]\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 3\], \[walk, 1\]\])

### md:append(\[\[push, 1\], \[push, 2\], \[walk, 3\]\], \[\[walk, 1\]\], ?X6)

- md:append(\[\[push, 1\], \[push, 2\], \[walk, 3\]\], \[\[walk, 1\]\], \[\[push, 1\], \[push, 2\], \[walk, 3\], \[walk, 1\]\])

### md:join(\[`all([['walk', 3], ['push', 1], ['push', 2], ['walk', 3]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 1], ['push', 2], ['walk', 3]])`, `one(['walk', 2])`\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 3\], \[walk, 2\]\])

### md:append(\[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 3\]\], \[\[walk, 2\]\], ?Y6)

- md:append(\[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 3\]\], \[\[walk, 2\]\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 3\], \[walk, 2\]\])

### md:append(\[\[push, 1\], \[push, 2\], \[walk, 3\]\], \[\[walk, 2\]\], ?Z6)

- md:append(\[\[push, 1\], \[push, 2\], \[walk, 3\]\], \[\[walk, 2\]\], \[\[push, 1\], \[push, 2\], \[walk, 3\], \[walk, 2\]\])

### md:join(\[`all([['walk', 3], ['push', 1], ['push', 3], ['walk', 1]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 1], ['push', 3], ['walk', 1]])`, `one(['walk', 2])`\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 1\], \[walk, 2\]\])

### md:list(\[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 1\]\])

Yes.

### md:append(\[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 1\]\], \[\[walk, 2\]\], ?A7)

- md:append(\[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 1\]\], \[\[walk, 2\]\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 1\], \[walk, 2\]\])

### md:append(\[\[push, 1\], \[push, 3\], \[walk, 1\]\], \[\[walk, 2\]\], ?B7)

- md:append(\[\[push, 1\], \[push, 3\], \[walk, 1\]\], \[\[walk, 2\]\], \[\[push, 1\], \[push, 3\], \[walk, 1\], \[walk, 2\]\])

### md:append(\[\[push, 3\], \[walk, 1\]\], \[\[walk, 2\]\], ?C7)

- md:append(\[\[push, 3\], \[walk, 1\]\], \[\[walk, 2\]\], \[\[push, 3\], \[walk, 1\], \[walk, 2\]\])

### md:join(\[`all([['walk', 3], ['push', 1], ['push', 3], ['walk', 1]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 1], ['push', 3], ['walk', 1]])`, `one(['walk', 3])`\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 1\], \[walk, 3\]\])

### md:append(\[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 1\]\], \[\[walk, 3\]\], ?D7)

- md:append(\[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 1\]\], \[\[walk, 3\]\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 1\], \[walk, 3\]\])

### md:append(\[\[push, 1\], \[push, 3\], \[walk, 1\]\], \[\[walk, 3\]\], ?E7)

- md:append(\[\[push, 1\], \[push, 3\], \[walk, 1\]\], \[\[walk, 3\]\], \[\[push, 1\], \[push, 3\], \[walk, 1\], \[walk, 3\]\])

### md:append(\[\[push, 3\], \[walk, 1\]\], \[\[walk, 3\]\], ?F7)

- md:append(\[\[push, 3\], \[walk, 1\]\], \[\[walk, 3\]\], \[\[push, 3\], \[walk, 1\], \[walk, 3\]\])

### md:join(\[`all([['walk', 3], ['push', 1], ['push', 3], ['walk', 2]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 1], ['push', 3], ['walk', 2]])`, `one(['walk', 1])`\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 2\], \[walk, 1\]\])

### md:list(\[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 2\]\])

Yes.

### md:append(\[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 2\]\], \[\[walk, 1\]\], ?G7)

- md:append(\[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 2\]\], \[\[walk, 1\]\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 2\], \[walk, 1\]\])

### md:append(\[\[push, 1\], \[push, 3\], \[walk, 2\]\], \[\[walk, 1\]\], ?H7)

- md:append(\[\[push, 1\], \[push, 3\], \[walk, 2\]\], \[\[walk, 1\]\], \[\[push, 1\], \[push, 3\], \[walk, 2\], \[walk, 1\]\])

### md:append(\[\[push, 3\], \[walk, 2\]\], \[\[walk, 1\]\], ?I7)

- md:append(\[\[push, 3\], \[walk, 2\]\], \[\[walk, 1\]\], \[\[push, 3\], \[walk, 2\], \[walk, 1\]\])

### md:join(\[`all([['walk', 3], ['push', 1], ['push', 3], ['walk', 2]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 1], ['push', 3], ['walk', 2]])`, `one(['walk', 3])`\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 2\], \[walk, 3\]\])

### md:append(\[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 2\]\], \[\[walk, 3\]\], ?J7)

- md:append(\[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 2\]\], \[\[walk, 3\]\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 2\], \[walk, 3\]\])

### md:append(\[\[push, 1\], \[push, 3\], \[walk, 2\]\], \[\[walk, 3\]\], ?K7)

- md:append(\[\[push, 1\], \[push, 3\], \[walk, 2\]\], \[\[walk, 3\]\], \[\[push, 1\], \[push, 3\], \[walk, 2\], \[walk, 3\]\])

### md:append(\[\[push, 3\], \[walk, 2\]\], \[\[walk, 3\]\], ?L7)

- md:append(\[\[push, 3\], \[walk, 2\]\], \[\[walk, 3\]\], \[\[push, 3\], \[walk, 2\], \[walk, 3\]\])

### md:join(\[`all([['walk', 3], ['push', 2], ['push', 1], ['walk', 2]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 2], ['push', 1], ['walk', 2]])`, `one(['walk', 1])`\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 2\], \[walk, 1\]\])

### md:list(\[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 2\]\])

Yes.

### md:append(\[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 2\]\], \[\[walk, 1\]\], ?M7)

- md:append(\[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 2\]\], \[\[walk, 1\]\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 2\], \[walk, 1\]\])

### md:append(\[\[push, 2\], \[push, 1\], \[walk, 2\]\], \[\[walk, 1\]\], ?N7)

- md:append(\[\[push, 2\], \[push, 1\], \[walk, 2\]\], \[\[walk, 1\]\], \[\[push, 2\], \[push, 1\], \[walk, 2\], \[walk, 1\]\])

### md:join(\[`all([['walk', 3], ['push', 2], ['push', 1], ['walk', 2]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 2], ['push', 1], ['walk', 2]])`, `one(['walk', 3])`\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 2\], \[walk, 3\]\])

### md:append(\[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 2\]\], \[\[walk, 3\]\], ?O7)

- md:append(\[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 2\]\], \[\[walk, 3\]\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 2\], \[walk, 3\]\])

### md:append(\[\[push, 2\], \[push, 1\], \[walk, 2\]\], \[\[walk, 3\]\], ?P7)

- md:append(\[\[push, 2\], \[push, 1\], \[walk, 2\]\], \[\[walk, 3\]\], \[\[push, 2\], \[push, 1\], \[walk, 2\], \[walk, 3\]\])

### md:join(\[`all([['walk', 3], ['push', 2], ['push', 1], ['walk', 3]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 2], ['push', 1], ['walk', 3]])`, `one(['walk', 1])`\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 3\], \[walk, 1\]\])

### md:list(\[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 3\]\])

Yes.

### md:append(\[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 3\]\], \[\[walk, 1\]\], ?Q7)

- md:append(\[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 3\]\], \[\[walk, 1\]\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 3\], \[walk, 1\]\])

### md:append(\[\[push, 2\], \[push, 1\], \[walk, 3\]\], \[\[walk, 1\]\], ?R7)

- md:append(\[\[push, 2\], \[push, 1\], \[walk, 3\]\], \[\[walk, 1\]\], \[\[push, 2\], \[push, 1\], \[walk, 3\], \[walk, 1\]\])

### md:join(\[`all([['walk', 3], ['push', 2], ['push', 1], ['walk', 3]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 2], ['push', 1], ['walk', 3]])`, `one(['walk', 2])`\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 3\], \[walk, 2\]\])

### md:append(\[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 3\]\], \[\[walk, 2\]\], ?S7)

- md:append(\[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 3\]\], \[\[walk, 2\]\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 3\], \[walk, 2\]\])

### md:append(\[\[push, 2\], \[push, 1\], \[walk, 3\]\], \[\[walk, 2\]\], ?T7)

- md:append(\[\[push, 2\], \[push, 1\], \[walk, 3\]\], \[\[walk, 2\]\], \[\[push, 2\], \[push, 1\], \[walk, 3\], \[walk, 2\]\])

### md:join(\[`all([['walk', 3], ['push', 2], ['push', 3], ['walk', 1]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 2], ['push', 3], ['walk', 1]])`, `one(['walk', 2])`\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 1\], \[walk, 2\]\])

### md:list(\[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 1\]\])

Yes.

### md:append(\[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 1\]\], \[\[walk, 2\]\], ?U7)

- md:append(\[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 1\]\], \[\[walk, 2\]\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 1\], \[walk, 2\]\])

### md:append(\[\[push, 2\], \[push, 3\], \[walk, 1\]\], \[\[walk, 2\]\], ?V7)

- md:append(\[\[push, 2\], \[push, 3\], \[walk, 1\]\], \[\[walk, 2\]\], \[\[push, 2\], \[push, 3\], \[walk, 1\], \[walk, 2\]\])

### md:join(\[`all([['walk', 3], ['push', 2], ['push', 3], ['walk', 1]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 2], ['push', 3], ['walk', 1]])`, `one(['walk', 3])`\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 1\], \[walk, 3\]\])

### md:append(\[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 1\]\], \[\[walk, 3\]\], ?W7)

- md:append(\[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 1\]\], \[\[walk, 3\]\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 1\], \[walk, 3\]\])

### md:append(\[\[push, 2\], \[push, 3\], \[walk, 1\]\], \[\[walk, 3\]\], ?X7)

- md:append(\[\[push, 2\], \[push, 3\], \[walk, 1\]\], \[\[walk, 3\]\], \[\[push, 2\], \[push, 3\], \[walk, 1\], \[walk, 3\]\])

### md:join(\[`all([['walk', 3], ['push', 2], ['push', 3], ['walk', 2]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 2], ['push', 3], ['walk', 2]])`, `one(['walk', 1])`\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 2\], \[walk, 1\]\])

### md:list(\[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 2\]\])

Yes.

### md:append(\[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 2\]\], \[\[walk, 1\]\], ?Y7)

- md:append(\[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 2\]\], \[\[walk, 1\]\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 2\], \[walk, 1\]\])

### md:append(\[\[push, 2\], \[push, 3\], \[walk, 2\]\], \[\[walk, 1\]\], ?Z7)

- md:append(\[\[push, 2\], \[push, 3\], \[walk, 2\]\], \[\[walk, 1\]\], \[\[push, 2\], \[push, 3\], \[walk, 2\], \[walk, 1\]\])

### md:join(\[`all([['walk', 3], ['push', 2], ['push', 3], ['walk', 2]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 2], ['push', 3], ['walk', 2]])`, `one(['walk', 3])`\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 2\], \[walk, 3\]\])

### md:append(\[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 2\]\], \[\[walk, 3\]\], ?A8)

- md:append(\[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 2\]\], \[\[walk, 3\]\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 2\], \[walk, 3\]\])

### md:append(\[\[push, 2\], \[push, 3\], \[walk, 2\]\], \[\[walk, 3\]\], ?B8)

- md:append(\[\[push, 2\], \[push, 3\], \[walk, 2\]\], \[\[walk, 3\]\], \[\[push, 2\], \[push, 3\], \[walk, 2\], \[walk, 3\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['push', 1], ['walk', 2]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 3], ['push', 1], ['walk', 2]])`, `one(['walk', 1])`\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\]\])

### md:list(\[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 2\]\])

Yes.

### md:append(\[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 2\]\], \[\[walk, 1\]\], ?C8)

- md:append(\[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 2\]\], \[\[walk, 1\]\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['push', 1], ['walk', 2]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 3], ['push', 1], ['walk', 2]])`, `one(['walk', 3])`\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 3\]\])

### md:append(\[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 2\]\], \[\[walk, 3\]\], ?D8)

- md:append(\[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 2\]\], \[\[walk, 3\]\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 3\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['push', 1], ['walk', 3]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 3], ['push', 1], ['walk', 3]])`, `one(['walk', 1])`\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\]\])

### md:list(\[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 3\]\])

Yes.

### md:append(\[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 3\]\], \[\[walk, 1\]\], ?E8)

- md:append(\[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 3\]\], \[\[walk, 1\]\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['push', 1], ['walk', 3]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 3], ['push', 1], ['walk', 3]])`, `one(['walk', 2])`\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 2\]\])

### md:append(\[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 3\]\], \[\[walk, 2\]\], ?F8)

- md:append(\[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 3\]\], \[\[walk, 2\]\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 2\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['push', 2], ['walk', 1]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 3], ['push', 2], ['walk', 1]])`, `one(['walk', 2])`\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\]\])

### md:list(\[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 1\]\])

Yes.

### md:append(\[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 1\]\], \[\[walk, 2\]\], ?G8)

- md:append(\[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 1\]\], \[\[walk, 2\]\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['push', 2], ['walk', 1]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 3], ['push', 2], ['walk', 1]])`, `one(['walk', 3])`\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 3\]\])

### md:append(\[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 1\]\], \[\[walk, 3\]\], ?H8)

- md:append(\[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 1\]\], \[\[walk, 3\]\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 3\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['push', 2], ['walk', 3]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 3], ['push', 2], ['walk', 3]])`, `one(['walk', 1])`\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 1\]\])

### md:list(\[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 3\]\])

Yes.

### md:append(\[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 3\]\], \[\[walk, 1\]\], ?I8)

- md:append(\[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 3\]\], \[\[walk, 1\]\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 1\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['push', 2], ['walk', 3]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 3], ['push', 2], ['walk', 3]])`, `one(['walk', 2])`\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\]\])

### md:append(\[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 3\]\], \[\[walk, 2\]\], ?J8)

- md:append(\[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 3\]\], \[\[walk, 2\]\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\]\])

### md:join(\[`all([['walk', 3], ['push', 1], ['push', 2], ['push', 1]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 1], ['push', 2], ['push', 1]])`, `one(['walk', 2])`\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\], \[walk, 2\]\])

### md:list(\[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\]\])

Yes.

### md:append(\[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\]\], \[\[walk, 2\]\], ?K8)

- md:append(\[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\]\], \[\[walk, 2\]\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\], \[walk, 2\]\])

### md:append(\[\[push, 1\], \[push, 2\], \[push, 1\]\], \[\[walk, 2\]\], ?L8)

- md:append(\[\[push, 1\], \[push, 2\], \[push, 1\]\], \[\[walk, 2\]\], \[\[push, 1\], \[push, 2\], \[push, 1\], \[walk, 2\]\])

### md:join(\[`all([['walk', 3], ['push', 1], ['push', 2], ['push', 1]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 1], ['push', 2], ['push', 1]])`, `one(['walk', 3])`\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\], \[walk, 3\]\])

### md:append(\[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\]\], \[\[walk, 3\]\], ?M8)

- md:append(\[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\]\], \[\[walk, 3\]\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\], \[walk, 3\]\])

### md:append(\[\[push, 1\], \[push, 2\], \[push, 1\]\], \[\[walk, 3\]\], ?N8)

- md:append(\[\[push, 1\], \[push, 2\], \[push, 1\]\], \[\[walk, 3\]\], \[\[push, 1\], \[push, 2\], \[push, 1\], \[walk, 3\]\])

### md:join(\[`all([['walk', 3], ['push', 1], ['push', 2], ['push', 3]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 1], ['push', 2], ['push', 3]])`, `one(['walk', 1])`\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\], \[walk, 1\]\])

### md:list(\[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\]\])

Yes.

### md:append(\[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\]\], \[\[walk, 1\]\], ?O8)

- md:append(\[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\]\], \[\[walk, 1\]\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\], \[walk, 1\]\])

### md:append(\[\[push, 1\], \[push, 2\], \[push, 3\]\], \[\[walk, 1\]\], ?P8)

- md:append(\[\[push, 1\], \[push, 2\], \[push, 3\]\], \[\[walk, 1\]\], \[\[push, 1\], \[push, 2\], \[push, 3\], \[walk, 1\]\])

### md:join(\[`all([['walk', 3], ['push', 1], ['push', 2], ['push', 3]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 1], ['push', 2], ['push', 3]])`, `one(['walk', 2])`\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\], \[walk, 2\]\])

### md:append(\[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\]\], \[\[walk, 2\]\], ?Q8)

- md:append(\[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\]\], \[\[walk, 2\]\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\], \[walk, 2\]\])

### md:append(\[\[push, 1\], \[push, 2\], \[push, 3\]\], \[\[walk, 2\]\], ?R8)

- md:append(\[\[push, 1\], \[push, 2\], \[push, 3\]\], \[\[walk, 2\]\], \[\[push, 1\], \[push, 2\], \[push, 3\], \[walk, 2\]\])

### md:join(\[`all([['walk', 3], ['push', 1], ['push', 3], ['push', 1]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 1], ['push', 3], ['push', 1]])`, `one(['walk', 2])`\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\], \[walk, 2\]\])

### md:list(\[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\]\])

Yes.

### md:append(\[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\]\], \[\[walk, 2\]\], ?S8)

- md:append(\[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\]\], \[\[walk, 2\]\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\], \[walk, 2\]\])

### md:append(\[\[push, 1\], \[push, 3\], \[push, 1\]\], \[\[walk, 2\]\], ?T8)

- md:append(\[\[push, 1\], \[push, 3\], \[push, 1\]\], \[\[walk, 2\]\], \[\[push, 1\], \[push, 3\], \[push, 1\], \[walk, 2\]\])

### md:append(\[\[push, 3\], \[push, 1\]\], \[\[walk, 2\]\], ?U8)

- md:append(\[\[push, 3\], \[push, 1\]\], \[\[walk, 2\]\], \[\[push, 3\], \[push, 1\], \[walk, 2\]\])

### md:join(\[`all([['walk', 3], ['push', 1], ['push', 3], ['push', 1]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 1], ['push', 3], ['push', 1]])`, `one(['walk', 3])`\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\], \[walk, 3\]\])

### md:append(\[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\]\], \[\[walk, 3\]\], ?V8)

- md:append(\[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\]\], \[\[walk, 3\]\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\], \[walk, 3\]\])

### md:append(\[\[push, 1\], \[push, 3\], \[push, 1\]\], \[\[walk, 3\]\], ?W8)

- md:append(\[\[push, 1\], \[push, 3\], \[push, 1\]\], \[\[walk, 3\]\], \[\[push, 1\], \[push, 3\], \[push, 1\], \[walk, 3\]\])

### md:append(\[\[push, 3\], \[push, 1\]\], \[\[walk, 3\]\], ?X8)

- md:append(\[\[push, 3\], \[push, 1\]\], \[\[walk, 3\]\], \[\[push, 3\], \[push, 1\], \[walk, 3\]\])

### md:join(\[`all([['walk', 3], ['push', 1], ['push', 3], ['push', 2]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 1], ['push', 3], ['push', 2]])`, `one(['walk', 1])`\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\], \[walk, 1\]\])

### md:list(\[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\]\])

Yes.

### md:append(\[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\]\], \[\[walk, 1\]\], ?Y8)

- md:append(\[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\]\], \[\[walk, 1\]\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\], \[walk, 1\]\])

### md:append(\[\[push, 1\], \[push, 3\], \[push, 2\]\], \[\[walk, 1\]\], ?Z8)

- md:append(\[\[push, 1\], \[push, 3\], \[push, 2\]\], \[\[walk, 1\]\], \[\[push, 1\], \[push, 3\], \[push, 2\], \[walk, 1\]\])

### md:append(\[\[push, 3\], \[push, 2\]\], \[\[walk, 1\]\], ?A9)

- md:append(\[\[push, 3\], \[push, 2\]\], \[\[walk, 1\]\], \[\[push, 3\], \[push, 2\], \[walk, 1\]\])

### md:join(\[`all([['walk', 3], ['push', 1], ['push', 3], ['push', 2]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 1], ['push', 3], ['push', 2]])`, `one(['walk', 3])`\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\], \[walk, 3\]\])

### md:append(\[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\]\], \[\[walk, 3\]\], ?B9)

- md:append(\[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\]\], \[\[walk, 3\]\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\], \[walk, 3\]\])

### md:append(\[\[push, 1\], \[push, 3\], \[push, 2\]\], \[\[walk, 3\]\], ?C9)

- md:append(\[\[push, 1\], \[push, 3\], \[push, 2\]\], \[\[walk, 3\]\], \[\[push, 1\], \[push, 3\], \[push, 2\], \[walk, 3\]\])

### md:append(\[\[push, 3\], \[push, 2\]\], \[\[walk, 3\]\], ?D9)

- md:append(\[\[push, 3\], \[push, 2\]\], \[\[walk, 3\]\], \[\[push, 3\], \[push, 2\], \[walk, 3\]\])

### md:join(\[`all([['walk', 3], ['push', 2], ['push', 1], ['push', 2]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 2], ['push', 1], ['push', 2]])`, `one(['walk', 1])`\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\], \[walk, 1\]\])

### md:list(\[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\]\])

Yes.

### md:append(\[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\]\], \[\[walk, 1\]\], ?E9)

- md:append(\[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\]\], \[\[walk, 1\]\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\], \[walk, 1\]\])

### md:append(\[\[push, 2\], \[push, 1\], \[push, 2\]\], \[\[walk, 1\]\], ?F9)

- md:append(\[\[push, 2\], \[push, 1\], \[push, 2\]\], \[\[walk, 1\]\], \[\[push, 2\], \[push, 1\], \[push, 2\], \[walk, 1\]\])

### md:join(\[`all([['walk', 3], ['push', 2], ['push', 1], ['push', 2]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 2], ['push', 1], ['push', 2]])`, `one(['walk', 3])`\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\], \[walk, 3\]\])

### md:append(\[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\]\], \[\[walk, 3\]\], ?G9)

- md:append(\[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\]\], \[\[walk, 3\]\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\], \[walk, 3\]\])

### md:append(\[\[push, 2\], \[push, 1\], \[push, 2\]\], \[\[walk, 3\]\], ?H9)

- md:append(\[\[push, 2\], \[push, 1\], \[push, 2\]\], \[\[walk, 3\]\], \[\[push, 2\], \[push, 1\], \[push, 2\], \[walk, 3\]\])

### md:join(\[`all([['walk', 3], ['push', 2], ['push', 1], ['push', 3]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 2], ['push', 1], ['push', 3]])`, `one(['walk', 1])`\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\], \[walk, 1\]\])

### md:list(\[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\]\])

Yes.

### md:append(\[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\]\], \[\[walk, 1\]\], ?I9)

- md:append(\[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\]\], \[\[walk, 1\]\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\], \[walk, 1\]\])

### md:append(\[\[push, 2\], \[push, 1\], \[push, 3\]\], \[\[walk, 1\]\], ?J9)

- md:append(\[\[push, 2\], \[push, 1\], \[push, 3\]\], \[\[walk, 1\]\], \[\[push, 2\], \[push, 1\], \[push, 3\], \[walk, 1\]\])

### md:join(\[`all([['walk', 3], ['push', 2], ['push', 1], ['push', 3]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 2], ['push', 1], ['push', 3]])`, `one(['walk', 2])`\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\], \[walk, 2\]\])

### md:append(\[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\]\], \[\[walk, 2\]\], ?K9)

- md:append(\[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\]\], \[\[walk, 2\]\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\], \[walk, 2\]\])

### md:append(\[\[push, 2\], \[push, 1\], \[push, 3\]\], \[\[walk, 2\]\], ?L9)

- md:append(\[\[push, 2\], \[push, 1\], \[push, 3\]\], \[\[walk, 2\]\], \[\[push, 2\], \[push, 1\], \[push, 3\], \[walk, 2\]\])

### md:join(\[`all([['walk', 3], ['push', 2], ['push', 3], ['push', 1]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 2], ['push', 3], ['push', 1]])`, `one(['walk', 2])`\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\], \[walk, 2\]\])

### md:list(\[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\]\])

Yes.

### md:append(\[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\]\], \[\[walk, 2\]\], ?M9)

- md:append(\[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\]\], \[\[walk, 2\]\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\], \[walk, 2\]\])

### md:append(\[\[push, 2\], \[push, 3\], \[push, 1\]\], \[\[walk, 2\]\], ?N9)

- md:append(\[\[push, 2\], \[push, 3\], \[push, 1\]\], \[\[walk, 2\]\], \[\[push, 2\], \[push, 3\], \[push, 1\], \[walk, 2\]\])

### md:join(\[`all([['walk', 3], ['push', 2], ['push', 3], ['push', 1]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 2], ['push', 3], ['push', 1]])`, `one(['walk', 3])`\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\], \[walk, 3\]\])

### md:append(\[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\]\], \[\[walk, 3\]\], ?O9)

- md:append(\[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\]\], \[\[walk, 3\]\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\], \[walk, 3\]\])

### md:append(\[\[push, 2\], \[push, 3\], \[push, 1\]\], \[\[walk, 3\]\], ?P9)

- md:append(\[\[push, 2\], \[push, 3\], \[push, 1\]\], \[\[walk, 3\]\], \[\[push, 2\], \[push, 3\], \[push, 1\], \[walk, 3\]\])

### md:join(\[`all([['walk', 3], ['push', 2], ['push', 3], ['push', 2]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 2], ['push', 3], ['push', 2]])`, `one(['walk', 1])`\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\], \[walk, 1\]\])

### md:list(\[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\]\])

Yes.

### md:append(\[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\]\], \[\[walk, 1\]\], ?Q9)

- md:append(\[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\]\], \[\[walk, 1\]\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\], \[walk, 1\]\])

### md:append(\[\[push, 2\], \[push, 3\], \[push, 2\]\], \[\[walk, 1\]\], ?R9)

- md:append(\[\[push, 2\], \[push, 3\], \[push, 2\]\], \[\[walk, 1\]\], \[\[push, 2\], \[push, 3\], \[push, 2\], \[walk, 1\]\])

### md:join(\[`all([['walk', 3], ['push', 2], ['push', 3], ['push', 2]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 3], ['push', 2], ['push', 3], ['push', 2]])`, `one(['walk', 3])`\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\], \[walk, 3\]\])

### md:append(\[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\]\], \[\[walk, 3\]\], ?S9)

- md:append(\[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\]\], \[\[walk, 3\]\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\], \[walk, 3\]\])

### md:append(\[\[push, 2\], \[push, 3\], \[push, 2\]\], \[\[walk, 3\]\], ?T9)

- md:append(\[\[push, 2\], \[push, 3\], \[push, 2\]\], \[\[walk, 3\]\], \[\[push, 2\], \[push, 3\], \[push, 2\], \[walk, 3\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['push', 1], ['push', 2]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 3], ['push', 1], ['push', 2]])`, `one(['walk', 1])`\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 1\]\])

### md:list(\[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\]\])

Yes.

### md:append(\[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\]\], \[\[walk, 1\]\], ?U9)

- md:append(\[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\]\], \[\[walk, 1\]\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 1\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['push', 1], ['push', 2]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 3], ['push', 1], ['push', 2]])`, `one(['walk', 3])`\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 3\]\])

### md:append(\[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\]\], \[\[walk, 3\]\], ?V9)

- md:append(\[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\]\], \[\[walk, 3\]\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 3\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['push', 1], ['push', 3]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 3], ['push', 1], ['push', 3]])`, `one(['walk', 1])`\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 1\]\])

### md:list(\[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\]\])

Yes.

### md:append(\[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\]\], \[\[walk, 1\]\], ?W9)

- md:append(\[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\]\], \[\[walk, 1\]\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 1\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['push', 1], ['push', 3]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 3], ['push', 1], ['push', 3]])`, `one(['walk', 2])`\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 2\]\])

### md:append(\[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\]\], \[\[walk, 2\]\], ?X9)

- md:append(\[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\]\], \[\[walk, 2\]\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 2\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['push', 2], ['push', 1]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 3], ['push', 2], ['push', 1]])`, `one(['walk', 2])`\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 2\]\])

### md:list(\[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\]\])

Yes.

### md:append(\[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\]\], \[\[walk, 2\]\], ?Y9)

- md:append(\[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\]\], \[\[walk, 2\]\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 2\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['push', 2], ['push', 1]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 3], ['push', 2], ['push', 1]])`, `one(['walk', 3])`\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 3\]\])

### md:append(\[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\]\], \[\[walk, 3\]\], ?Z9)

- md:append(\[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\]\], \[\[walk, 3\]\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 3\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['push', 2], ['push', 3]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 3], ['push', 2], ['push', 3]])`, `one(['walk', 1])`\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 1\]\])

### md:list(\[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\]\])

Yes.

### md:append(\[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\]\], \[\[walk, 1\]\], ?A10)

- md:append(\[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\]\], \[\[walk, 1\]\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 1\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['push', 2], ['push', 3]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 3], ['push', 2], ['push', 3]])`, `one(['walk', 2])`\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 2\]\])

### md:append(\[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\]\], \[\[walk, 2\]\], ?B10)

- md:append(\[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\]\], \[\[walk, 2\]\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 2\]\])

### md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 3], ['push', 1]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 3], ['push', 1]])`, `one(['walk', 2])`\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[walk, 2\]\])

### md:list(\[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\]\])

Yes.

### md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\]\], \[\[walk, 2\]\], ?C10)

- md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\]\], \[\[walk, 2\]\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[walk, 2\]\])

### md:append(\[\[walk, 2\], \[walk, 3\], \[push, 1\]\], \[\[walk, 2\]\], ?D10)

- md:append(\[\[walk, 2\], \[walk, 3\], \[push, 1\]\], \[\[walk, 2\]\], \[\[walk, 2\], \[walk, 3\], \[push, 1\], \[walk, 2\]\])

### md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 3], ['push', 1]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 3], ['push', 1]])`, `one(['walk', 3])`\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[walk, 3\]\])

### md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\]\], \[\[walk, 3\]\], ?E10)

- md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\]\], \[\[walk, 3\]\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[walk, 3\]\])

### md:append(\[\[walk, 2\], \[walk, 3\], \[push, 1\]\], \[\[walk, 3\]\], ?F10)

- md:append(\[\[walk, 2\], \[walk, 3\], \[push, 1\]\], \[\[walk, 3\]\], \[\[walk, 2\], \[walk, 3\], \[push, 1\], \[walk, 3\]\])

### md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 3], ['push', 2]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 3], ['push', 2]])`, `one(['walk', 1])`\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[walk, 1\]\])

### md:list(\[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\]\])

Yes.

### md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\]\], \[\[walk, 1\]\], ?G10)

- md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\]\], \[\[walk, 1\]\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[walk, 1\]\])

### md:append(\[\[walk, 2\], \[walk, 3\], \[push, 2\]\], \[\[walk, 1\]\], ?H10)

- md:append(\[\[walk, 2\], \[walk, 3\], \[push, 2\]\], \[\[walk, 1\]\], \[\[walk, 2\], \[walk, 3\], \[push, 2\], \[walk, 1\]\])

### md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 3], ['push', 2]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 3], ['push', 2]])`, `one(['walk', 3])`\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[walk, 3\]\])

### md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\]\], \[\[walk, 3\]\], ?I10)

- md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\]\], \[\[walk, 3\]\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[walk, 3\]\])

### md:append(\[\[walk, 2\], \[walk, 3\], \[push, 2\]\], \[\[walk, 3\]\], ?J10)

- md:append(\[\[walk, 2\], \[walk, 3\], \[push, 2\]\], \[\[walk, 3\]\], \[\[walk, 2\], \[walk, 3\], \[push, 2\], \[walk, 3\]\])

### md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 3], ['push', 1]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 3], ['push', 1]])`, `one(['walk', 2])`\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 2\]\])

### md:list(\[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\]\])

Yes.

### md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\]\], \[\[walk, 2\]\], ?K10)

- md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\]\], \[\[walk, 2\]\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 2\]\])

### md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 3], ['push', 1]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 3], ['push', 1]])`, `one(['walk', 3])`\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 3\]\])

### md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\]\], \[\[walk, 3\]\], ?L10)

- md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\]\], \[\[walk, 3\]\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 3\]\])

### md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 3], ['push', 2]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 3], ['push', 2]])`, `one(['walk', 1])`\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 1\]\])

### md:list(\[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\]\])

Yes.

### md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\]\], \[\[walk, 1\]\], ?M10)

- md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\]\], \[\[walk, 1\]\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 1\]\])

### md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 3], ['push', 2]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 3], ['push', 2]])`, `one(['walk', 3])`\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 3\]\])

### md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\]\], \[\[walk, 3\]\], ?N10)

- md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\]\], \[\[walk, 3\]\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 3\]\])

### md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 3], ['push', 1]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 3], ['push', 1]])`, `one(['walk', 2])`\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[walk, 2\]\])

### md:list(\[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\]\])

Yes.

### md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\]\], \[\[walk, 2\]\], ?O10)

- md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\]\], \[\[walk, 2\]\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[walk, 2\]\])

### md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 3], ['push', 1]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 3], ['push', 1]])`, `one(['walk', 3])`\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[walk, 3\]\])

### md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\]\], \[\[walk, 3\]\], ?P10)

- md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\]\], \[\[walk, 3\]\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[walk, 3\]\])

### md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 3], ['push', 2]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 3], ['push', 2]])`, `one(['walk', 1])`\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[walk, 1\]\])

### md:list(\[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\]\])

Yes.

### md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\]\], \[\[walk, 1\]\], ?Q10)

- md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\]\], \[\[walk, 1\]\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[walk, 1\]\])

### md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 3], ['push', 2]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 3], ['push', 2]])`, `one(['walk', 3])`\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[walk, 3\]\])

### md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\]\], \[\[walk, 3\]\], ?R10)

- md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\]\], \[\[walk, 3\]\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[walk, 3\]\])

### md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 1], ['walk', 2]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 1], ['walk', 2]])`, `one(['walk', 1])`\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 2\], \[walk, 1\]\])

### md:list(\[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\])

Yes.

### md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\], \[\[walk, 1\]\], ?S10)

- md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\], \[\[walk, 1\]\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 2\], \[walk, 1\]\])

### md:append(\[\[walk, 2\], \[walk, 1\], \[walk, 2\]\], \[\[walk, 1\]\], ?T10)

- md:append(\[\[walk, 2\], \[walk, 1\], \[walk, 2\]\], \[\[walk, 1\]\], \[\[walk, 2\], \[walk, 1\], \[walk, 2\], \[walk, 1\]\])

### md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 1], ['walk', 2]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 1], ['walk', 2]])`, `one(['walk', 3])`\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\])

### md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\], \[\[walk, 3\]\], ?U10)

- md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\], \[\[walk, 3\]\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\])

### md:append(\[\[walk, 2\], \[walk, 1\], \[walk, 2\]\], \[\[walk, 3\]\], ?V10)

- md:append(\[\[walk, 2\], \[walk, 1\], \[walk, 2\]\], \[\[walk, 3\]\], \[\[walk, 2\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\])

### md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 1], ['walk', 3]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 1], ['walk', 3]])`, `one(['walk', 1])`\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[walk, 1\]\])

### md:list(\[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\])

Yes.

### md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\], \[\[walk, 1\]\], ?W10)

- md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\], \[\[walk, 1\]\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[walk, 1\]\])

### md:append(\[\[walk, 2\], \[walk, 1\], \[walk, 3\]\], \[\[walk, 1\]\], ?X10)

- md:append(\[\[walk, 2\], \[walk, 1\], \[walk, 3\]\], \[\[walk, 1\]\], \[\[walk, 2\], \[walk, 1\], \[walk, 3\], \[walk, 1\]\])

### md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 1], ['walk', 3]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 1], ['walk', 3]])`, `one(['walk', 2])`\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\])

### md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\], \[\[walk, 2\]\], ?Y10)

- md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\], \[\[walk, 2\]\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\])

### md:append(\[\[walk, 2\], \[walk, 1\], \[walk, 3\]\], \[\[walk, 2\]\], ?Z10)

- md:append(\[\[walk, 2\], \[walk, 1\], \[walk, 3\]\], \[\[walk, 2\]\], \[\[walk, 2\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\])

### md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 3], ['walk', 1]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 3], ['walk', 1]])`, `one(['walk', 2])`\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\])

### md:list(\[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\])

Yes.

### md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\], \[\[walk, 2\]\], ?A11)

- md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\], \[\[walk, 2\]\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\])

### md:append(\[\[walk, 2\], \[walk, 3\], \[walk, 1\]\], \[\[walk, 2\]\], ?B11)

- md:append(\[\[walk, 2\], \[walk, 3\], \[walk, 1\]\], \[\[walk, 2\]\], \[\[walk, 2\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\])

### md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 3], ['walk', 1]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 3], ['walk', 1]])`, `one(['walk', 3])`\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\])

### md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\], \[\[walk, 3\]\], ?C11)

- md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\], \[\[walk, 3\]\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\])

### md:append(\[\[walk, 2\], \[walk, 3\], \[walk, 1\]\], \[\[walk, 3\]\], ?D11)

- md:append(\[\[walk, 2\], \[walk, 3\], \[walk, 1\]\], \[\[walk, 3\]\], \[\[walk, 2\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\])

### md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 3], ['walk', 2]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 3], ['walk', 2]])`, `one(['walk', 1])`\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\])

### md:list(\[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\])

Yes.

### md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\], \[\[walk, 1\]\], ?E11)

- md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\], \[\[walk, 1\]\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\])

### md:append(\[\[walk, 2\], \[walk, 3\], \[walk, 2\]\], \[\[walk, 1\]\], ?F11)

- md:append(\[\[walk, 2\], \[walk, 3\], \[walk, 2\]\], \[\[walk, 1\]\], \[\[walk, 2\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\])

### md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 3], ['walk', 2]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 3], ['walk', 2]])`, `one(['walk', 3])`\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\])

### md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\], \[\[walk, 3\]\], ?G11)

- md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\], \[\[walk, 3\]\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\])

### md:append(\[\[walk, 2\], \[walk, 3\], \[walk, 2\]\], \[\[walk, 3\]\], ?H11)

- md:append(\[\[walk, 2\], \[walk, 3\], \[walk, 2\]\], \[\[walk, 3\]\], \[\[walk, 2\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['walk', 1], ['walk', 2]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 3], ['walk', 1], ['walk', 2]])`, `one(['walk', 1])`\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 1\]\])

### md:list(\[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\])

Yes.

### md:append(\[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\], \[\[walk, 1\]\], ?I11)

- md:append(\[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\], \[\[walk, 1\]\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 1\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['walk', 1], ['walk', 2]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 3], ['walk', 1], ['walk', 2]])`, `one(['walk', 3])`\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\])

### md:append(\[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\], \[\[walk, 3\]\], ?J11)

- md:append(\[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\], \[\[walk, 3\]\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['walk', 1], ['walk', 3]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 3], ['walk', 1], ['walk', 3]])`, `one(['walk', 1])`\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 1\]\])

### md:list(\[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\])

Yes.

### md:append(\[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\], \[\[walk, 1\]\], ?K11)

- md:append(\[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\], \[\[walk, 1\]\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 1\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['walk', 1], ['walk', 3]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 3], ['walk', 1], ['walk', 3]])`, `one(['walk', 2])`\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\])

### md:append(\[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\], \[\[walk, 2\]\], ?L11)

- md:append(\[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\], \[\[walk, 2\]\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['walk', 2], ['walk', 1]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 3], ['walk', 2], ['walk', 1]])`, `one(['walk', 2])`\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\])

### md:list(\[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\])

Yes.

### md:append(\[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\], \[\[walk, 2\]\], ?M11)

- md:append(\[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\], \[\[walk, 2\]\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['walk', 2], ['walk', 1]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 3], ['walk', 2], ['walk', 1]])`, `one(['walk', 3])`\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\])

### md:append(\[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\], \[\[walk, 3\]\], ?N11)

- md:append(\[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\], \[\[walk, 3\]\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['walk', 2], ['walk', 3]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 3], ['walk', 2], ['walk', 3]])`, `one(['walk', 1])`\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\])

### md:list(\[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\])

Yes.

### md:append(\[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\], \[\[walk, 1\]\], ?O11)

- md:append(\[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\], \[\[walk, 1\]\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['walk', 2], ['walk', 3]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 1], ['walk', 3], ['walk', 2], ['walk', 3]])`, `one(['walk', 2])`\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\])

### md:append(\[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\], \[\[walk, 2\]\], ?P11)

- md:append(\[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\], \[\[walk, 2\]\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\])

### md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 2], ['walk', 1]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 2], ['walk', 1]])`, `one(['walk', 2])`\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\])

### md:list(\[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 1\]\])

Yes.

### md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 1\]\], \[\[walk, 2\]\], ?Q11)

- md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 1\]\], \[\[walk, 2\]\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\])

### md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 2], ['walk', 1]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 2], ['walk', 1]])`, `one(['walk', 3])`\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\])

### md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 1\]\], \[\[walk, 3\]\], ?R11)

- md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 1\]\], \[\[walk, 3\]\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\])

### md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 2], ['walk', 3]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 2], ['walk', 3]])`, `one(['walk', 1])`\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\])

### md:list(\[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\])

Yes.

### md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\], \[\[walk, 1\]\], ?S11)

- md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\], \[\[walk, 1\]\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\])

### md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 2], ['walk', 3]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 2], ['walk', 3]])`, `one(['walk', 2])`\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\])

### md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\], \[\[walk, 2\]\], ?T11)

- md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\], \[\[walk, 2\]\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\])

### md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 3], ['walk', 1]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 3], ['walk', 1]])`, `one(['walk', 2])`\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\])

### md:list(\[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 1\]\])

Yes.

### md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 1\]\], \[\[walk, 2\]\], ?U11)

- md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 1\]\], \[\[walk, 2\]\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\])

### md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 3], ['walk', 1]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 3], ['walk', 1]])`, `one(['walk', 3])`\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\])

### md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 1\]\], \[\[walk, 3\]\], ?V11)

- md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 1\]\], \[\[walk, 3\]\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\])

### md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 3], ['walk', 2]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 3], ['walk', 2]])`, `one(['walk', 1])`\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\])

### md:list(\[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\])

Yes.

### md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\], \[\[walk, 1\]\], ?W11)

- md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\], \[\[walk, 1\]\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\])

### md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 3], ['walk', 2]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 3], ['walk', 2]])`, `one(['walk', 3])`\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\])

### md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\], \[\[walk, 3\]\], ?X11)

- md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\], \[\[walk, 3\]\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\])

### md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 1], ['walk', 2]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 1], ['walk', 2]])`, `one(['walk', 1])`\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 2\], \[walk, 1\]\])

### md:list(\[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\])

Yes.

### md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\], \[\[walk, 1\]\], ?Y11)

- md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\], \[\[walk, 1\]\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 2\], \[walk, 1\]\])

### md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 1], ['walk', 2]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 1], ['walk', 2]])`, `one(['walk', 3])`\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\])

### md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\], \[\[walk, 3\]\], ?Z11)

- md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 2\]\], \[\[walk, 3\]\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\])

### md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 1], ['walk', 3]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 1], ['walk', 3]])`, `one(['walk', 1])`\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[walk, 1\]\])

### md:list(\[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\])

Yes.

### md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\], \[\[walk, 1\]\], ?A12)

- md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\], \[\[walk, 1\]\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[walk, 1\]\])

### md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 1], ['walk', 3]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 1], ['walk', 3]])`, `one(['walk', 2])`\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\])

### md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\], \[\[walk, 2\]\], ?B12)

- md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\], \[\[walk, 2\]\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\])

### md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 3], ['walk', 1]])`, `one(['walk', 2])`\], ?M)

- md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 3], ['walk', 1]])`, `one(['walk', 2])`\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\])

### md:list(\[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\])

Yes.

### md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\], \[\[walk, 2\]\], ?C12)

- md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\], \[\[walk, 2\]\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\])

### md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 3], ['walk', 1]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 3], ['walk', 1]])`, `one(['walk', 3])`\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\])

### md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\], \[\[walk, 3\]\], ?D12)

- md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\], \[\[walk, 3\]\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\])

### md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 3], ['walk', 2]])`, `one(['walk', 1])`\], ?M)

- md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 3], ['walk', 2]])`, `one(['walk', 1])`\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\])

### md:list(\[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\])

Yes.

### md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\], \[\[walk, 1\]\], ?E12)

- md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\], \[\[walk, 1\]\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\])

### md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 3], ['walk', 2]])`, `one(['walk', 3])`\], ?M)

- md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 3], ['walk', 2]])`, `one(['walk', 3])`\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\])

### md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\], \[\[walk, 3\]\], ?F12)

- md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 2\]\], \[\[walk, 3\]\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\])

### plan(?G12, \[?H12, ?H12, floor, ?I12\], ?J12)

- plan(1, \[3, 3, floor, nothing\], \[\[walk, 3\]\])
- plan(2, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\]\])
- plan(2, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\]\])
- plan(3, \[3, 3, floor, nothing\], \[\[walk, 3\], climb on, climb off\])
- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], climb on, climb off\])
- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], climb on, climb off\])
- plan(2, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\]\])
- plan(3, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\]\])
- plan(3, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\]\])
- plan(3, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\]\])
- plan(3, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\]\])
- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 1\]\])
- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 2\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], climb on, climb off, \[push, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], climb on, climb off, \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], climb on, climb off, \[push, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], climb on, climb off, \[push, 3\]\])
- plan(3, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\]\])
- plan(3, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\]\])
- plan(5, \[1, 1, floor, bananas\], \[\[walk, 3\], \[push, 1\], climb on, grab, climb off\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], climb on, climb off, climb on, climb off\])
- plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], climb on, climb off\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], climb on, climb off\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], climb on, climb off\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], climb on, climb off\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], climb on, climb off\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on, climb off\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], climb on, climb off\])
- plan(3, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\]\])
- plan(3, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\]\])
- plan(3, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\]\])
- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\]\])
- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\]\])
- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\]\])
- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[walk, 1\], \[walk, 3\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[walk, 2\], \[walk, 3\]\])
- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\]\])
- plan(4, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\]\])
- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\]\])
- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\]\])
- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\]\])
- plan(4, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\]\])
- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\]\])
- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 1\], \[push, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 1\], \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 2\], \[push, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 2\], \[push, 3\]\])
- plan(4, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\]\])
- plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\]\])
- plan(4, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\]\])
- plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], climb on, climb off, \[push, 1\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], climb on, climb off, \[push, 2\]\])
- plan(4, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\]\])
- plan(4, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\]\])
- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\]\])
- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\]\])
- plan(4, \[1, 1, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\]\])
- plan(4, \[2, 2, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\], \[push, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\], \[push, 3\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\], \[push, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\], \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\], \[push, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\], \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\], \[push, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\], \[push, 3\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], climb on, climb off\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], climb on, climb off\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], climb on, climb off\])
- plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\])
- plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\])
- plan(4, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\])
- plan(4, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\])
- plan(4, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 3\], \[walk, 2\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 1\], \[walk, 2\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 1\], \[walk, 2\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[walk, 3\], \[walk, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 1\], \[walk, 3\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[walk, 2\], \[walk, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 2\], \[walk, 1\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[walk, 3\], \[walk, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 1\], \[walk, 3\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[walk, 2\], \[walk, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\], \[push, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\], \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\], \[push, 1\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\], \[push, 2\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\], \[push, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\], \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\], \[push, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\], \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\], \[push, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\], \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\], \[push, 1\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\], \[push, 2\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\], \[push, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\], \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\], \[push, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\], \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[push, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[push, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[push, 3\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[push, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[push, 1\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[push, 3\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[push, 1\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[push, 2\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\]\])
- plan(5, \[1, 1, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[push, 1\]\])
- plan(5, \[2, 2, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[push, 2\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\])
- plan(5, \[3, 3, floor, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\])

### md:join(\[`all([['walk', 3]])`, `one(['push', 1])`\], ?K12)

- md:join(\[`all([['walk', 3]])`, `one(['push', 1])`\], \[\[walk, 3\], \[push, 1\]\])

### md:join(\[`one(['push', 1])`\], ?L12)

- md:join(\[`one(['push', 1])`\], \[\[push, 1\]\])

### md:append(\[\[walk, 3\]\], \[\[push, 1\]\], ?M12)

- md:append(\[\[walk, 3\]\], \[\[push, 1\]\], \[\[walk, 3\], \[push, 1\]\])

### md:append("\[\]", \[\[push, 1\]\], ?N12)

- md:append("\[\]", \[\[push, 1\]\], \[\[push, 1\]\])

### md:join(\[`all([['walk', 3]])`, `one(['push', 2])`\], ?K12)

- md:join(\[`all([['walk', 3]])`, `one(['push', 2])`\], \[\[walk, 3\], \[push, 2\]\])

### md:join(\[`one(['push', 2])`\], ?O12)

- md:join(\[`one(['push', 2])`\], \[\[push, 2\]\])

### md:append(\[\[walk, 3\]\], \[\[push, 2\]\], ?P12)

- md:append(\[\[walk, 3\]\], \[\[push, 2\]\], \[\[walk, 3\], \[push, 2\]\])

### md:append("\[\]", \[\[push, 2\]\], ?Q12)

- md:append("\[\]", \[\[push, 2\]\], \[\[push, 2\]\])

### md:join(\[`all([['walk', 3], ['push', 1]])`, `one(['push', 2])`\], ?K12)

- md:join(\[`all([['walk', 3], ['push', 1]])`, `one(['push', 2])`\], \[\[walk, 3\], \[push, 1\], \[push, 2\]\])

### md:append(\[\[walk, 3\], \[push, 1\]\], \[\[push, 2\]\], ?R12)

- md:append(\[\[walk, 3\], \[push, 1\]\], \[\[push, 2\]\], \[\[walk, 3\], \[push, 1\], \[push, 2\]\])

### md:append(\[\[push, 1\]\], \[\[push, 2\]\], ?S12)

- md:append(\[\[push, 1\]\], \[\[push, 2\]\], \[\[push, 1\], \[push, 2\]\])

### md:join(\[`all([['walk', 3], ['push', 1]])`, `one(['push', 3])`\], ?K12)

- md:join(\[`all([['walk', 3], ['push', 1]])`, `one(['push', 3])`\], \[\[walk, 3\], \[push, 1\], \[push, 3\]\])

### md:join(\[`one(['push', 3])`\], ?T12)

- md:join(\[`one(['push', 3])`\], \[\[push, 3\]\])

### md:append(\[\[walk, 3\], \[push, 1\]\], \[\[push, 3\]\], ?U12)

- md:append(\[\[walk, 3\], \[push, 1\]\], \[\[push, 3\]\], \[\[walk, 3\], \[push, 1\], \[push, 3\]\])

### md:append(\[\[push, 1\]\], \[\[push, 3\]\], ?V12)

- md:append(\[\[push, 1\]\], \[\[push, 3\]\], \[\[push, 1\], \[push, 3\]\])

### md:append("\[\]", \[\[push, 3\]\], ?W12)

- md:append("\[\]", \[\[push, 3\]\], \[\[push, 3\]\])

### md:join(\[`all([['walk', 3], ['push', 2]])`, `one(['push', 1])`\], ?K12)

- md:join(\[`all([['walk', 3], ['push', 2]])`, `one(['push', 1])`\], \[\[walk, 3\], \[push, 2\], \[push, 1\]\])

### md:append(\[\[walk, 3\], \[push, 2\]\], \[\[push, 1\]\], ?X12)

- md:append(\[\[walk, 3\], \[push, 2\]\], \[\[push, 1\]\], \[\[walk, 3\], \[push, 2\], \[push, 1\]\])

### md:append(\[\[push, 2\]\], \[\[push, 1\]\], ?Y12)

- md:append(\[\[push, 2\]\], \[\[push, 1\]\], \[\[push, 2\], \[push, 1\]\])

### md:join(\[`all([['walk', 3], ['push', 2]])`, `one(['push', 3])`\], ?K12)

- md:join(\[`all([['walk', 3], ['push', 2]])`, `one(['push', 3])`\], \[\[walk, 3\], \[push, 2\], \[push, 3\]\])

### md:append(\[\[walk, 3\], \[push, 2\]\], \[\[push, 3\]\], ?Z12)

- md:append(\[\[walk, 3\], \[push, 2\]\], \[\[push, 3\]\], \[\[walk, 3\], \[push, 2\], \[push, 3\]\])

### md:append(\[\[push, 2\]\], \[\[push, 3\]\], ?A13)

- md:append(\[\[push, 2\]\], \[\[push, 3\]\], \[\[push, 2\], \[push, 3\]\])

### md:join(\[`all([['walk', 3], 'climb on', 'climb off'])`, `one(['push', 1])`\], ?K12)

- md:join(\[`all([['walk', 3], 'climb on', 'climb off'])`, `one(['push', 1])`\], \[\[walk, 3\], climb on, climb off, \[push, 1\]\])

### md:append(\[\[walk, 3\], climb on, climb off\], \[\[push, 1\]\], ?B13)

- md:append(\[\[walk, 3\], climb on, climb off\], \[\[push, 1\]\], \[\[walk, 3\], climb on, climb off, \[push, 1\]\])

### md:append(\[climb on, climb off\], \[\[push, 1\]\], ?C13)

- md:append(\[climb on, climb off\], \[\[push, 1\]\], \[climb on, climb off, \[push, 1\]\])

### md:append(\[climb off\], \[\[push, 1\]\], ?D13)

- md:append(\[climb off\], \[\[push, 1\]\], \[climb off, \[push, 1\]\])

### md:join(\[`all([['walk', 3], 'climb on', 'climb off'])`, `one(['push', 2])`\], ?K12)

- md:join(\[`all([['walk', 3], 'climb on', 'climb off'])`, `one(['push', 2])`\], \[\[walk, 3\], climb on, climb off, \[push, 2\]\])

### md:append(\[\[walk, 3\], climb on, climb off\], \[\[push, 2\]\], ?E13)

- md:append(\[\[walk, 3\], climb on, climb off\], \[\[push, 2\]\], \[\[walk, 3\], climb on, climb off, \[push, 2\]\])

### md:append(\[climb on, climb off\], \[\[push, 2\]\], ?F13)

- md:append(\[climb on, climb off\], \[\[push, 2\]\], \[climb on, climb off, \[push, 2\]\])

### md:append(\[climb off\], \[\[push, 2\]\], ?G13)

- md:append(\[climb off\], \[\[push, 2\]\], \[climb off, \[push, 2\]\])

### md:join(\[`all([['walk', 3], ['push', 1], 'climb on', 'climb off'])`, `one(['push', 2])`\], ?K12)

- md:join(\[`all([['walk', 3], ['push', 1], 'climb on', 'climb off'])`, `one(['push', 2])`\], \[\[walk, 3\], \[push, 1\], climb on, climb off, \[push, 2\]\])

### md:append(\[\[walk, 3\], \[push, 1\], climb on, climb off\], \[\[push, 2\]\], ?H13)

- md:append(\[\[walk, 3\], \[push, 1\], climb on, climb off\], \[\[push, 2\]\], \[\[walk, 3\], \[push, 1\], climb on, climb off, \[push, 2\]\])

### md:append(\[\[push, 1\], climb on, climb off\], \[\[push, 2\]\], ?I13)

- md:append(\[\[push, 1\], climb on, climb off\], \[\[push, 2\]\], \[\[push, 1\], climb on, climb off, \[push, 2\]\])

### md:join(\[`all([['walk', 3], ['push', 1], 'climb on', 'climb off'])`, `one(['push', 3])`\], ?K12)

- md:join(\[`all([['walk', 3], ['push', 1], 'climb on', 'climb off'])`, `one(['push', 3])`\], \[\[walk, 3\], \[push, 1\], climb on, climb off, \[push, 3\]\])

### md:append(\[\[walk, 3\], \[push, 1\], climb on, climb off\], \[\[push, 3\]\], ?J13)

- md:append(\[\[walk, 3\], \[push, 1\], climb on, climb off\], \[\[push, 3\]\], \[\[walk, 3\], \[push, 1\], climb on, climb off, \[push, 3\]\])

### md:append(\[\[push, 1\], climb on, climb off\], \[\[push, 3\]\], ?K13)

- md:append(\[\[push, 1\], climb on, climb off\], \[\[push, 3\]\], \[\[push, 1\], climb on, climb off, \[push, 3\]\])

### md:append(\[climb on, climb off\], \[\[push, 3\]\], ?L13)

- md:append(\[climb on, climb off\], \[\[push, 3\]\], \[climb on, climb off, \[push, 3\]\])

### md:append(\[climb off\], \[\[push, 3\]\], ?M13)

- md:append(\[climb off\], \[\[push, 3\]\], \[climb off, \[push, 3\]\])

### md:join(\[`all([['walk', 3], ['push', 2], 'climb on', 'climb off'])`, `one(['push', 1])`\], ?K12)

- md:join(\[`all([['walk', 3], ['push', 2], 'climb on', 'climb off'])`, `one(['push', 1])`\], \[\[walk, 3\], \[push, 2\], climb on, climb off, \[push, 1\]\])

### md:append(\[\[walk, 3\], \[push, 2\], climb on, climb off\], \[\[push, 1\]\], ?N13)

- md:append(\[\[walk, 3\], \[push, 2\], climb on, climb off\], \[\[push, 1\]\], \[\[walk, 3\], \[push, 2\], climb on, climb off, \[push, 1\]\])

### md:append(\[\[push, 2\], climb on, climb off\], \[\[push, 1\]\], ?O13)

- md:append(\[\[push, 2\], climb on, climb off\], \[\[push, 1\]\], \[\[push, 2\], climb on, climb off, \[push, 1\]\])

### md:join(\[`all([['walk', 3], ['push', 2], 'climb on', 'climb off'])`, `one(['push', 3])`\], ?K12)

- md:join(\[`all([['walk', 3], ['push', 2], 'climb on', 'climb off'])`, `one(['push', 3])`\], \[\[walk, 3\], \[push, 2\], climb on, climb off, \[push, 3\]\])

### md:append(\[\[walk, 3\], \[push, 2\], climb on, climb off\], \[\[push, 3\]\], ?P13)

- md:append(\[\[walk, 3\], \[push, 2\], climb on, climb off\], \[\[push, 3\]\], \[\[walk, 3\], \[push, 2\], climb on, climb off, \[push, 3\]\])

### md:append(\[\[push, 2\], climb on, climb off\], \[\[push, 3\]\], ?Q13)

- md:append(\[\[push, 2\], climb on, climb off\], \[\[push, 3\]\], \[\[push, 2\], climb on, climb off, \[push, 3\]\])

### md:join(\[`all([['walk', 1], ['walk', 3]])`, `one(['push', 1])`\], ?K12)

- md:join(\[`all([['walk', 1], ['walk', 3]])`, `one(['push', 1])`\], \[\[walk, 1\], \[walk, 3\], \[push, 1\]\])

### md:append(\[\[walk, 1\], \[walk, 3\]\], \[\[push, 1\]\], ?R13)

- md:append(\[\[walk, 1\], \[walk, 3\]\], \[\[push, 1\]\], \[\[walk, 1\], \[walk, 3\], \[push, 1\]\])

### md:join(\[`all([['walk', 1], ['walk', 3]])`, `one(['push', 2])`\], ?K12)

- md:join(\[`all([['walk', 1], ['walk', 3]])`, `one(['push', 2])`\], \[\[walk, 1\], \[walk, 3\], \[push, 2\]\])

### md:append(\[\[walk, 1\], \[walk, 3\]\], \[\[push, 2\]\], ?S13)

- md:append(\[\[walk, 1\], \[walk, 3\]\], \[\[push, 2\]\], \[\[walk, 1\], \[walk, 3\], \[push, 2\]\])

### md:join(\[`all([['walk', 3], ['push', 1], ['push', 2]])`, `one(['push', 1])`\], ?K12)

- md:join(\[`all([['walk', 3], ['push', 1], ['push', 2]])`, `one(['push', 1])`\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\]\])

### md:append(\[\[walk, 3\], \[push, 1\], \[push, 2\]\], \[\[push, 1\]\], ?T13)

- md:append(\[\[walk, 3\], \[push, 1\], \[push, 2\]\], \[\[push, 1\]\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\]\])

### md:append(\[\[push, 1\], \[push, 2\]\], \[\[push, 1\]\], ?U13)

- md:append(\[\[push, 1\], \[push, 2\]\], \[\[push, 1\]\], \[\[push, 1\], \[push, 2\], \[push, 1\]\])

### md:join(\[`all([['walk', 3], ['push', 1], ['push', 2]])`, `one(['push', 3])`\], ?K12)

- md:join(\[`all([['walk', 3], ['push', 1], ['push', 2]])`, `one(['push', 3])`\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\]\])

### md:append(\[\[walk, 3\], \[push, 1\], \[push, 2\]\], \[\[push, 3\]\], ?V13)

- md:append(\[\[walk, 3\], \[push, 1\], \[push, 2\]\], \[\[push, 3\]\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\]\])

### md:append(\[\[push, 1\], \[push, 2\]\], \[\[push, 3\]\], ?W13)

- md:append(\[\[push, 1\], \[push, 2\]\], \[\[push, 3\]\], \[\[push, 1\], \[push, 2\], \[push, 3\]\])

### md:join(\[`all([['walk', 3], ['push', 1], ['push', 3]])`, `one(['push', 1])`\], ?K12)

- md:join(\[`all([['walk', 3], ['push', 1], ['push', 3]])`, `one(['push', 1])`\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\]\])

### md:append(\[\[walk, 3\], \[push, 1\], \[push, 3\]\], \[\[push, 1\]\], ?X13)

- md:append(\[\[walk, 3\], \[push, 1\], \[push, 3\]\], \[\[push, 1\]\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\]\])

### md:append(\[\[push, 1\], \[push, 3\]\], \[\[push, 1\]\], ?Y13)

- md:append(\[\[push, 1\], \[push, 3\]\], \[\[push, 1\]\], \[\[push, 1\], \[push, 3\], \[push, 1\]\])

### md:append(\[\[push, 3\]\], \[\[push, 1\]\], ?Z13)

- md:append(\[\[push, 3\]\], \[\[push, 1\]\], \[\[push, 3\], \[push, 1\]\])

### md:join(\[`all([['walk', 3], ['push', 1], ['push', 3]])`, `one(['push', 2])`\], ?K12)

- md:join(\[`all([['walk', 3], ['push', 1], ['push', 3]])`, `one(['push', 2])`\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\]\])

### md:append(\[\[walk, 3\], \[push, 1\], \[push, 3\]\], \[\[push, 2\]\], ?A14)

- md:append(\[\[walk, 3\], \[push, 1\], \[push, 3\]\], \[\[push, 2\]\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\]\])

### md:append(\[\[push, 1\], \[push, 3\]\], \[\[push, 2\]\], ?B14)

- md:append(\[\[push, 1\], \[push, 3\]\], \[\[push, 2\]\], \[\[push, 1\], \[push, 3\], \[push, 2\]\])

### md:append(\[\[push, 3\]\], \[\[push, 2\]\], ?C14)

- md:append(\[\[push, 3\]\], \[\[push, 2\]\], \[\[push, 3\], \[push, 2\]\])

### md:join(\[`all([['walk', 3], ['push', 2], ['push', 1]])`, `one(['push', 2])`\], ?K12)

- md:join(\[`all([['walk', 3], ['push', 2], ['push', 1]])`, `one(['push', 2])`\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\]\])

### md:append(\[\[walk, 3\], \[push, 2\], \[push, 1\]\], \[\[push, 2\]\], ?D14)

- md:append(\[\[walk, 3\], \[push, 2\], \[push, 1\]\], \[\[push, 2\]\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\]\])

### md:append(\[\[push, 2\], \[push, 1\]\], \[\[push, 2\]\], ?E14)

- md:append(\[\[push, 2\], \[push, 1\]\], \[\[push, 2\]\], \[\[push, 2\], \[push, 1\], \[push, 2\]\])

### md:join(\[`all([['walk', 3], ['push', 2], ['push', 1]])`, `one(['push', 3])`\], ?K12)

- md:join(\[`all([['walk', 3], ['push', 2], ['push', 1]])`, `one(['push', 3])`\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\]\])

### md:append(\[\[walk, 3\], \[push, 2\], \[push, 1\]\], \[\[push, 3\]\], ?F14)

- md:append(\[\[walk, 3\], \[push, 2\], \[push, 1\]\], \[\[push, 3\]\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\]\])

### md:append(\[\[push, 2\], \[push, 1\]\], \[\[push, 3\]\], ?G14)

- md:append(\[\[push, 2\], \[push, 1\]\], \[\[push, 3\]\], \[\[push, 2\], \[push, 1\], \[push, 3\]\])

### md:join(\[`all([['walk', 3], ['push', 2], ['push', 3]])`, `one(['push', 1])`\], ?K12)

- md:join(\[`all([['walk', 3], ['push', 2], ['push', 3]])`, `one(['push', 1])`\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\]\])

### md:append(\[\[walk, 3\], \[push, 2\], \[push, 3\]\], \[\[push, 1\]\], ?H14)

- md:append(\[\[walk, 3\], \[push, 2\], \[push, 3\]\], \[\[push, 1\]\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\]\])

### md:append(\[\[push, 2\], \[push, 3\]\], \[\[push, 1\]\], ?I14)

- md:append(\[\[push, 2\], \[push, 3\]\], \[\[push, 1\]\], \[\[push, 2\], \[push, 3\], \[push, 1\]\])

### md:join(\[`all([['walk', 3], ['push', 2], ['push', 3]])`, `one(['push', 2])`\], ?K12)

- md:join(\[`all([['walk', 3], ['push', 2], ['push', 3]])`, `one(['push', 2])`\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\]\])

### md:append(\[\[walk, 3\], \[push, 2\], \[push, 3\]\], \[\[push, 2\]\], ?J14)

- md:append(\[\[walk, 3\], \[push, 2\], \[push, 3\]\], \[\[push, 2\]\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\]\])

### md:append(\[\[push, 2\], \[push, 3\]\], \[\[push, 2\]\], ?K14)

- md:append(\[\[push, 2\], \[push, 3\]\], \[\[push, 2\]\], \[\[push, 2\], \[push, 3\], \[push, 2\]\])

### md:join(\[`all([['walk', 3], 'climb on', 'climb off', ['push', 1]])`, `one(['push', 2])`\], ?K12)

- md:join(\[`all([['walk', 3], 'climb on', 'climb off', ['push', 1]])`, `one(['push', 2])`\], \[\[walk, 3\], climb on, climb off, \[push, 1\], \[push, 2\]\])

### md:append(\[\[walk, 3\], climb on, climb off, \[push, 1\]\], \[\[push, 2\]\], ?L14)

- md:append(\[\[walk, 3\], climb on, climb off, \[push, 1\]\], \[\[push, 2\]\], \[\[walk, 3\], climb on, climb off, \[push, 1\], \[push, 2\]\])

### md:append(\[climb on, climb off, \[push, 1\]\], \[\[push, 2\]\], ?M14)

- md:append(\[climb on, climb off, \[push, 1\]\], \[\[push, 2\]\], \[climb on, climb off, \[push, 1\], \[push, 2\]\])

### md:append(\[climb off, \[push, 1\]\], \[\[push, 2\]\], ?N14)

- md:append(\[climb off, \[push, 1\]\], \[\[push, 2\]\], \[climb off, \[push, 1\], \[push, 2\]\])

### md:join(\[`all([['walk', 3], 'climb on', 'climb off', ['push', 1]])`, `one(['push', 3])`\], ?K12)

- md:join(\[`all([['walk', 3], 'climb on', 'climb off', ['push', 1]])`, `one(['push', 3])`\], \[\[walk, 3\], climb on, climb off, \[push, 1\], \[push, 3\]\])

### md:append(\[\[walk, 3\], climb on, climb off, \[push, 1\]\], \[\[push, 3\]\], ?O14)

- md:append(\[\[walk, 3\], climb on, climb off, \[push, 1\]\], \[\[push, 3\]\], \[\[walk, 3\], climb on, climb off, \[push, 1\], \[push, 3\]\])

### md:append(\[climb on, climb off, \[push, 1\]\], \[\[push, 3\]\], ?P14)

- md:append(\[climb on, climb off, \[push, 1\]\], \[\[push, 3\]\], \[climb on, climb off, \[push, 1\], \[push, 3\]\])

### md:append(\[climb off, \[push, 1\]\], \[\[push, 3\]\], ?Q14)

- md:append(\[climb off, \[push, 1\]\], \[\[push, 3\]\], \[climb off, \[push, 1\], \[push, 3\]\])

### md:join(\[`all([['walk', 3], 'climb on', 'climb off', ['push', 2]])`, `one(['push', 1])`\], ?K12)

- md:join(\[`all([['walk', 3], 'climb on', 'climb off', ['push', 2]])`, `one(['push', 1])`\], \[\[walk, 3\], climb on, climb off, \[push, 2\], \[push, 1\]\])

### md:append(\[\[walk, 3\], climb on, climb off, \[push, 2\]\], \[\[push, 1\]\], ?R14)

- md:append(\[\[walk, 3\], climb on, climb off, \[push, 2\]\], \[\[push, 1\]\], \[\[walk, 3\], climb on, climb off, \[push, 2\], \[push, 1\]\])

### md:append(\[climb on, climb off, \[push, 2\]\], \[\[push, 1\]\], ?S14)

- md:append(\[climb on, climb off, \[push, 2\]\], \[\[push, 1\]\], \[climb on, climb off, \[push, 2\], \[push, 1\]\])

### md:append(\[climb off, \[push, 2\]\], \[\[push, 1\]\], ?T14)

- md:append(\[climb off, \[push, 2\]\], \[\[push, 1\]\], \[climb off, \[push, 2\], \[push, 1\]\])

### md:join(\[`all([['walk', 3], 'climb on', 'climb off', ['push', 2]])`, `one(['push', 3])`\], ?K12)

- md:join(\[`all([['walk', 3], 'climb on', 'climb off', ['push', 2]])`, `one(['push', 3])`\], \[\[walk, 3\], climb on, climb off, \[push, 2\], \[push, 3\]\])

### md:append(\[\[walk, 3\], climb on, climb off, \[push, 2\]\], \[\[push, 3\]\], ?U14)

- md:append(\[\[walk, 3\], climb on, climb off, \[push, 2\]\], \[\[push, 3\]\], \[\[walk, 3\], climb on, climb off, \[push, 2\], \[push, 3\]\])

### md:append(\[climb on, climb off, \[push, 2\]\], \[\[push, 3\]\], ?V14)

- md:append(\[climb on, climb off, \[push, 2\]\], \[\[push, 3\]\], \[climb on, climb off, \[push, 2\], \[push, 3\]\])

### md:append(\[climb off, \[push, 2\]\], \[\[push, 3\]\], ?W14)

- md:append(\[climb off, \[push, 2\]\], \[\[push, 3\]\], \[climb off, \[push, 2\], \[push, 3\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['push', 1]])`, `one(['push', 2])`\], ?K12)

- md:join(\[`all([['walk', 1], ['walk', 3], ['push', 1]])`, `one(['push', 2])`\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\]\])

### md:append(\[\[walk, 1\], \[walk, 3\], \[push, 1\]\], \[\[push, 2\]\], ?X14)

- md:append(\[\[walk, 1\], \[walk, 3\], \[push, 1\]\], \[\[push, 2\]\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['push', 1]])`, `one(['push', 3])`\], ?K12)

- md:join(\[`all([['walk', 1], ['walk', 3], ['push', 1]])`, `one(['push', 3])`\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\]\])

### md:append(\[\[walk, 1\], \[walk, 3\], \[push, 1\]\], \[\[push, 3\]\], ?Y14)

- md:append(\[\[walk, 1\], \[walk, 3\], \[push, 1\]\], \[\[push, 3\]\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['push', 2]])`, `one(['push', 1])`\], ?K12)

- md:join(\[`all([['walk', 1], ['walk', 3], ['push', 2]])`, `one(['push', 1])`\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\]\])

### md:append(\[\[walk, 1\], \[walk, 3\], \[push, 2\]\], \[\[push, 1\]\], ?Z14)

- md:append(\[\[walk, 1\], \[walk, 3\], \[push, 2\]\], \[\[push, 1\]\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['push', 2]])`, `one(['push', 3])`\], ?K12)

- md:join(\[`all([['walk', 1], ['walk', 3], ['push', 2]])`, `one(['push', 3])`\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\]\])

### md:append(\[\[walk, 1\], \[walk, 3\], \[push, 2\]\], \[\[push, 3\]\], ?A15)

- md:append(\[\[walk, 1\], \[walk, 3\], \[push, 2\]\], \[\[push, 3\]\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], 'climb on', 'climb off'])`, `one(['push', 1])`\], ?K12)

- md:join(\[`all([['walk', 1], ['walk', 3], 'climb on', 'climb off'])`, `one(['push', 1])`\], \[\[walk, 1\], \[walk, 3\], climb on, climb off, \[push, 1\]\])

### md:append(\[\[walk, 1\], \[walk, 3\], climb on, climb off\], \[\[push, 1\]\], ?B15)

- md:append(\[\[walk, 1\], \[walk, 3\], climb on, climb off\], \[\[push, 1\]\], \[\[walk, 1\], \[walk, 3\], climb on, climb off, \[push, 1\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], 'climb on', 'climb off'])`, `one(['push', 2])`\], ?K12)

- md:join(\[`all([['walk', 1], ['walk', 3], 'climb on', 'climb off'])`, `one(['push', 2])`\], \[\[walk, 1\], \[walk, 3\], climb on, climb off, \[push, 2\]\])

### md:append(\[\[walk, 1\], \[walk, 3\], climb on, climb off\], \[\[push, 2\]\], ?C15)

- md:append(\[\[walk, 1\], \[walk, 3\], climb on, climb off\], \[\[push, 2\]\], \[\[walk, 1\], \[walk, 3\], climb on, climb off, \[push, 2\]\])

### md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 3]])`, `one(['push', 1])`\], ?K12)

- md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 3]])`, `one(['push', 1])`\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\]\])

### md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 3\]\], \[\[push, 1\]\], ?D15)

- md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 3\]\], \[\[push, 1\]\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\]\])

### md:append(\[\[walk, 2\], \[walk, 3\]\], \[\[push, 1\]\], ?E15)

- md:append(\[\[walk, 2\], \[walk, 3\]\], \[\[push, 1\]\], \[\[walk, 2\], \[walk, 3\], \[push, 1\]\])

### md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 3]])`, `one(['push', 2])`\], ?K12)

- md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 3]])`, `one(['push', 2])`\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\]\])

### md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 3\]\], \[\[push, 2\]\], ?F15)

- md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 3\]\], \[\[push, 2\]\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\]\])

### md:append(\[\[walk, 2\], \[walk, 3\]\], \[\[push, 2\]\], ?G15)

- md:append(\[\[walk, 2\], \[walk, 3\]\], \[\[push, 2\]\], \[\[walk, 2\], \[walk, 3\], \[push, 2\]\])

### md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 3]])`, `one(['push', 1])`\], ?K12)

- md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 3]])`, `one(['push', 1])`\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\]\])

### md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 3\]\], \[\[push, 1\]\], ?H15)

- md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 3\]\], \[\[push, 1\]\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\]\])

### md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 3]])`, `one(['push', 2])`\], ?K12)

- md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 3]])`, `one(['push', 2])`\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\]\])

### md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 3\]\], \[\[push, 2\]\], ?I15)

- md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 3\]\], \[\[push, 2\]\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\]\])

### md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 3]])`, `one(['push', 1])`\], ?K12)

- md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 3]])`, `one(['push', 1])`\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\]\])

### md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 3\]\], \[\[push, 1\]\], ?J15)

- md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 3\]\], \[\[push, 1\]\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\]\])

### md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 3]])`, `one(['push', 2])`\], ?K12)

- md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 3]])`, `one(['push', 2])`\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\]\])

### md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 3\]\], \[\[push, 2\]\], ?K15)

- md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 3\]\], \[\[push, 2\]\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\]\])

### md:join(\[`all([['walk', 3], ['push', 1], ['walk', 2], ['walk', 1]])`, `one(['push', 2])`\], ?K12)

- md:join(\[`all([['walk', 3], ['push', 1], ['walk', 2], ['walk', 1]])`, `one(['push', 2])`\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\], \[push, 2\]\])

### md:append(\[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\]\], \[\[push, 2\]\], ?L15)

- md:append(\[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\]\], \[\[push, 2\]\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\], \[push, 2\]\])

### md:append(\[\[push, 1\], \[walk, 2\], \[walk, 1\]\], \[\[push, 2\]\], ?M15)

- md:append(\[\[push, 1\], \[walk, 2\], \[walk, 1\]\], \[\[push, 2\]\], \[\[push, 1\], \[walk, 2\], \[walk, 1\], \[push, 2\]\])

### md:append(\[\[walk, 2\], \[walk, 1\]\], \[\[push, 2\]\], ?N15)

- md:append(\[\[walk, 2\], \[walk, 1\]\], \[\[push, 2\]\], \[\[walk, 2\], \[walk, 1\], \[push, 2\]\])

### md:append(\[\[walk, 1\]\], \[\[push, 2\]\], ?O15)

- md:append(\[\[walk, 1\]\], \[\[push, 2\]\], \[\[walk, 1\], \[push, 2\]\])

### md:join(\[`all([['walk', 3], ['push', 1], ['walk', 2], ['walk', 1]])`, `one(['push', 3])`\], ?K12)

- md:join(\[`all([['walk', 3], ['push', 1], ['walk', 2], ['walk', 1]])`, `one(['push', 3])`\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\], \[push, 3\]\])

### md:append(\[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\]\], \[\[push, 3\]\], ?P15)

- md:append(\[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\]\], \[\[push, 3\]\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\], \[push, 3\]\])

### md:append(\[\[push, 1\], \[walk, 2\], \[walk, 1\]\], \[\[push, 3\]\], ?Q15)

- md:append(\[\[push, 1\], \[walk, 2\], \[walk, 1\]\], \[\[push, 3\]\], \[\[push, 1\], \[walk, 2\], \[walk, 1\], \[push, 3\]\])

### md:append(\[\[walk, 2\], \[walk, 1\]\], \[\[push, 3\]\], ?R15)

- md:append(\[\[walk, 2\], \[walk, 1\]\], \[\[push, 3\]\], \[\[walk, 2\], \[walk, 1\], \[push, 3\]\])

### md:append(\[\[walk, 1\]\], \[\[push, 3\]\], ?S15)

- md:append(\[\[walk, 1\]\], \[\[push, 3\]\], \[\[walk, 1\], \[push, 3\]\])

### md:join(\[`all([['walk', 3], ['push', 1], ['walk', 3], ['walk', 1]])`, `one(['push', 2])`\], ?K12)

- md:join(\[`all([['walk', 3], ['push', 1], ['walk', 3], ['walk', 1]])`, `one(['push', 2])`\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\], \[push, 2\]\])

### md:append(\[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\]\], \[\[push, 2\]\], ?T15)

- md:append(\[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\]\], \[\[push, 2\]\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\], \[push, 2\]\])

### md:append(\[\[push, 1\], \[walk, 3\], \[walk, 1\]\], \[\[push, 2\]\], ?U15)

- md:append(\[\[push, 1\], \[walk, 3\], \[walk, 1\]\], \[\[push, 2\]\], \[\[push, 1\], \[walk, 3\], \[walk, 1\], \[push, 2\]\])

### md:append(\[\[walk, 3\], \[walk, 1\]\], \[\[push, 2\]\], ?V15)

- md:append(\[\[walk, 3\], \[walk, 1\]\], \[\[push, 2\]\], \[\[walk, 3\], \[walk, 1\], \[push, 2\]\])

### md:join(\[`all([['walk', 3], ['push', 1], ['walk', 3], ['walk', 1]])`, `one(['push', 3])`\], ?K12)

- md:join(\[`all([['walk', 3], ['push', 1], ['walk', 3], ['walk', 1]])`, `one(['push', 3])`\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\], \[push, 3\]\])

### md:append(\[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\]\], \[\[push, 3\]\], ?W15)

- md:append(\[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\]\], \[\[push, 3\]\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\], \[push, 3\]\])

### md:append(\[\[push, 1\], \[walk, 3\], \[walk, 1\]\], \[\[push, 3\]\], ?X15)

- md:append(\[\[push, 1\], \[walk, 3\], \[walk, 1\]\], \[\[push, 3\]\], \[\[push, 1\], \[walk, 3\], \[walk, 1\], \[push, 3\]\])

### md:append(\[\[walk, 3\], \[walk, 1\]\], \[\[push, 3\]\], ?Y15)

- md:append(\[\[walk, 3\], \[walk, 1\]\], \[\[push, 3\]\], \[\[walk, 3\], \[walk, 1\], \[push, 3\]\])

### md:join(\[`all([['walk', 3], ['push', 2], ['walk', 1], ['walk', 2]])`, `one(['push', 1])`\], ?K12)

- md:join(\[`all([['walk', 3], ['push', 2], ['walk', 1], ['walk', 2]])`, `one(['push', 1])`\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\], \[push, 1\]\])

### md:append(\[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\]\], \[\[push, 1\]\], ?Z15)

- md:append(\[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\]\], \[\[push, 1\]\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\], \[push, 1\]\])

### md:append(\[\[push, 2\], \[walk, 1\], \[walk, 2\]\], \[\[push, 1\]\], ?A16)

- md:append(\[\[push, 2\], \[walk, 1\], \[walk, 2\]\], \[\[push, 1\]\], \[\[push, 2\], \[walk, 1\], \[walk, 2\], \[push, 1\]\])

### md:append(\[\[walk, 1\], \[walk, 2\]\], \[\[push, 1\]\], ?B16)

- md:append(\[\[walk, 1\], \[walk, 2\]\], \[\[push, 1\]\], \[\[walk, 1\], \[walk, 2\], \[push, 1\]\])

### md:append(\[\[walk, 2\]\], \[\[push, 1\]\], ?C16)

- md:append(\[\[walk, 2\]\], \[\[push, 1\]\], \[\[walk, 2\], \[push, 1\]\])

### md:join(\[`all([['walk', 3], ['push', 2], ['walk', 1], ['walk', 2]])`, `one(['push', 3])`\], ?K12)

- md:join(\[`all([['walk', 3], ['push', 2], ['walk', 1], ['walk', 2]])`, `one(['push', 3])`\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\], \[push, 3\]\])

### md:append(\[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\]\], \[\[push, 3\]\], ?D16)

- md:append(\[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\]\], \[\[push, 3\]\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\], \[push, 3\]\])

### md:append(\[\[push, 2\], \[walk, 1\], \[walk, 2\]\], \[\[push, 3\]\], ?E16)

- md:append(\[\[push, 2\], \[walk, 1\], \[walk, 2\]\], \[\[push, 3\]\], \[\[push, 2\], \[walk, 1\], \[walk, 2\], \[push, 3\]\])

### md:append(\[\[walk, 1\], \[walk, 2\]\], \[\[push, 3\]\], ?F16)

- md:append(\[\[walk, 1\], \[walk, 2\]\], \[\[push, 3\]\], \[\[walk, 1\], \[walk, 2\], \[push, 3\]\])

### md:append(\[\[walk, 2\]\], \[\[push, 3\]\], ?G16)

- md:append(\[\[walk, 2\]\], \[\[push, 3\]\], \[\[walk, 2\], \[push, 3\]\])

### md:join(\[`all([['walk', 3], ['push', 2], ['walk', 3], ['walk', 2]])`, `one(['push', 1])`\], ?K12)

- md:join(\[`all([['walk', 3], ['push', 2], ['walk', 3], ['walk', 2]])`, `one(['push', 1])`\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\], \[push, 1\]\])

### md:append(\[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\]\], \[\[push, 1\]\], ?H16)

- md:append(\[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\]\], \[\[push, 1\]\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\], \[push, 1\]\])

### md:append(\[\[push, 2\], \[walk, 3\], \[walk, 2\]\], \[\[push, 1\]\], ?I16)

- md:append(\[\[push, 2\], \[walk, 3\], \[walk, 2\]\], \[\[push, 1\]\], \[\[push, 2\], \[walk, 3\], \[walk, 2\], \[push, 1\]\])

### md:append(\[\[walk, 3\], \[walk, 2\]\], \[\[push, 1\]\], ?J16)

- md:append(\[\[walk, 3\], \[walk, 2\]\], \[\[push, 1\]\], \[\[walk, 3\], \[walk, 2\], \[push, 1\]\])

### md:join(\[`all([['walk', 3], ['push', 2], ['walk', 3], ['walk', 2]])`, `one(['push', 3])`\], ?K12)

- md:join(\[`all([['walk', 3], ['push', 2], ['walk', 3], ['walk', 2]])`, `one(['push', 3])`\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\], \[push, 3\]\])

### md:append(\[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\]\], \[\[push, 3\]\], ?K16)

- md:append(\[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\]\], \[\[push, 3\]\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\], \[push, 3\]\])

### md:append(\[\[push, 2\], \[walk, 3\], \[walk, 2\]\], \[\[push, 3\]\], ?L16)

- md:append(\[\[push, 2\], \[walk, 3\], \[walk, 2\]\], \[\[push, 3\]\], \[\[push, 2\], \[walk, 3\], \[walk, 2\], \[push, 3\]\])

### md:append(\[\[walk, 3\], \[walk, 2\]\], \[\[push, 3\]\], ?M16)

- md:append(\[\[walk, 3\], \[walk, 2\]\], \[\[push, 3\]\], \[\[walk, 3\], \[walk, 2\], \[push, 3\]\])

### md:join(\[`all([['walk', 3], ['push', 1], ['push', 2], ['push', 1]])`, `one(['push', 2])`\], ?K12)

- md:join(\[`all([['walk', 3], ['push', 1], ['push', 2], ['push', 1]])`, `one(['push', 2])`\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\], \[push, 2\]\])

### md:append(\[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\]\], \[\[push, 2\]\], ?N16)

- md:append(\[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\]\], \[\[push, 2\]\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\], \[push, 2\]\])

### md:append(\[\[push, 1\], \[push, 2\], \[push, 1\]\], \[\[push, 2\]\], ?O16)

- md:append(\[\[push, 1\], \[push, 2\], \[push, 1\]\], \[\[push, 2\]\], \[\[push, 1\], \[push, 2\], \[push, 1\], \[push, 2\]\])

### md:join(\[`all([['walk', 3], ['push', 1], ['push', 2], ['push', 1]])`, `one(['push', 3])`\], ?K12)

- md:join(\[`all([['walk', 3], ['push', 1], ['push', 2], ['push', 1]])`, `one(['push', 3])`\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\], \[push, 3\]\])

### md:append(\[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\]\], \[\[push, 3\]\], ?P16)

- md:append(\[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\]\], \[\[push, 3\]\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\], \[push, 3\]\])

### md:append(\[\[push, 1\], \[push, 2\], \[push, 1\]\], \[\[push, 3\]\], ?Q16)

- md:append(\[\[push, 1\], \[push, 2\], \[push, 1\]\], \[\[push, 3\]\], \[\[push, 1\], \[push, 2\], \[push, 1\], \[push, 3\]\])

### md:join(\[`all([['walk', 3], ['push', 1], ['push', 2], ['push', 3]])`, `one(['push', 1])`\], ?K12)

- md:join(\[`all([['walk', 3], ['push', 1], ['push', 2], ['push', 3]])`, `one(['push', 1])`\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\], \[push, 1\]\])

### md:append(\[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\]\], \[\[push, 1\]\], ?R16)

- md:append(\[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\]\], \[\[push, 1\]\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\], \[push, 1\]\])

### md:append(\[\[push, 1\], \[push, 2\], \[push, 3\]\], \[\[push, 1\]\], ?S16)

- md:append(\[\[push, 1\], \[push, 2\], \[push, 3\]\], \[\[push, 1\]\], \[\[push, 1\], \[push, 2\], \[push, 3\], \[push, 1\]\])

### md:join(\[`all([['walk', 3], ['push', 1], ['push', 2], ['push', 3]])`, `one(['push', 2])`\], ?K12)

- md:join(\[`all([['walk', 3], ['push', 1], ['push', 2], ['push', 3]])`, `one(['push', 2])`\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\], \[push, 2\]\])

### md:append(\[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\]\], \[\[push, 2\]\], ?T16)

- md:append(\[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\]\], \[\[push, 2\]\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\], \[push, 2\]\])

### md:append(\[\[push, 1\], \[push, 2\], \[push, 3\]\], \[\[push, 2\]\], ?U16)

- md:append(\[\[push, 1\], \[push, 2\], \[push, 3\]\], \[\[push, 2\]\], \[\[push, 1\], \[push, 2\], \[push, 3\], \[push, 2\]\])

### md:join(\[`all([['walk', 3], ['push', 1], ['push', 3], ['push', 1]])`, `one(['push', 2])`\], ?K12)

- md:join(\[`all([['walk', 3], ['push', 1], ['push', 3], ['push', 1]])`, `one(['push', 2])`\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\], \[push, 2\]\])

### md:append(\[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\]\], \[\[push, 2\]\], ?V16)

- md:append(\[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\]\], \[\[push, 2\]\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\], \[push, 2\]\])

### md:append(\[\[push, 1\], \[push, 3\], \[push, 1\]\], \[\[push, 2\]\], ?W16)

- md:append(\[\[push, 1\], \[push, 3\], \[push, 1\]\], \[\[push, 2\]\], \[\[push, 1\], \[push, 3\], \[push, 1\], \[push, 2\]\])

### md:append(\[\[push, 3\], \[push, 1\]\], \[\[push, 2\]\], ?X16)

- md:append(\[\[push, 3\], \[push, 1\]\], \[\[push, 2\]\], \[\[push, 3\], \[push, 1\], \[push, 2\]\])

### md:join(\[`all([['walk', 3], ['push', 1], ['push', 3], ['push', 1]])`, `one(['push', 3])`\], ?K12)

- md:join(\[`all([['walk', 3], ['push', 1], ['push', 3], ['push', 1]])`, `one(['push', 3])`\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\], \[push, 3\]\])

### md:append(\[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\]\], \[\[push, 3\]\], ?Y16)

- md:append(\[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\]\], \[\[push, 3\]\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\], \[push, 3\]\])

### md:append(\[\[push, 1\], \[push, 3\], \[push, 1\]\], \[\[push, 3\]\], ?Z16)

- md:append(\[\[push, 1\], \[push, 3\], \[push, 1\]\], \[\[push, 3\]\], \[\[push, 1\], \[push, 3\], \[push, 1\], \[push, 3\]\])

### md:append(\[\[push, 3\], \[push, 1\]\], \[\[push, 3\]\], ?A17)

- md:append(\[\[push, 3\], \[push, 1\]\], \[\[push, 3\]\], \[\[push, 3\], \[push, 1\], \[push, 3\]\])

### md:join(\[`all([['walk', 3], ['push', 1], ['push', 3], ['push', 2]])`, `one(['push', 1])`\], ?K12)

- md:join(\[`all([['walk', 3], ['push', 1], ['push', 3], ['push', 2]])`, `one(['push', 1])`\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\], \[push, 1\]\])

### md:append(\[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\]\], \[\[push, 1\]\], ?B17)

- md:append(\[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\]\], \[\[push, 1\]\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\], \[push, 1\]\])

### md:append(\[\[push, 1\], \[push, 3\], \[push, 2\]\], \[\[push, 1\]\], ?C17)

- md:append(\[\[push, 1\], \[push, 3\], \[push, 2\]\], \[\[push, 1\]\], \[\[push, 1\], \[push, 3\], \[push, 2\], \[push, 1\]\])

### md:append(\[\[push, 3\], \[push, 2\]\], \[\[push, 1\]\], ?D17)

- md:append(\[\[push, 3\], \[push, 2\]\], \[\[push, 1\]\], \[\[push, 3\], \[push, 2\], \[push, 1\]\])

### md:join(\[`all([['walk', 3], ['push', 1], ['push', 3], ['push', 2]])`, `one(['push', 3])`\], ?K12)

- md:join(\[`all([['walk', 3], ['push', 1], ['push', 3], ['push', 2]])`, `one(['push', 3])`\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\], \[push, 3\]\])

### md:append(\[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\]\], \[\[push, 3\]\], ?E17)

- md:append(\[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\]\], \[\[push, 3\]\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\], \[push, 3\]\])

### md:append(\[\[push, 1\], \[push, 3\], \[push, 2\]\], \[\[push, 3\]\], ?F17)

- md:append(\[\[push, 1\], \[push, 3\], \[push, 2\]\], \[\[push, 3\]\], \[\[push, 1\], \[push, 3\], \[push, 2\], \[push, 3\]\])

### md:append(\[\[push, 3\], \[push, 2\]\], \[\[push, 3\]\], ?G17)

- md:append(\[\[push, 3\], \[push, 2\]\], \[\[push, 3\]\], \[\[push, 3\], \[push, 2\], \[push, 3\]\])

### md:join(\[`all([['walk', 3], ['push', 2], ['push', 1], ['push', 2]])`, `one(['push', 1])`\], ?K12)

- md:join(\[`all([['walk', 3], ['push', 2], ['push', 1], ['push', 2]])`, `one(['push', 1])`\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\], \[push, 1\]\])

### md:append(\[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\]\], \[\[push, 1\]\], ?H17)

- md:append(\[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\]\], \[\[push, 1\]\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\], \[push, 1\]\])

### md:append(\[\[push, 2\], \[push, 1\], \[push, 2\]\], \[\[push, 1\]\], ?I17)

- md:append(\[\[push, 2\], \[push, 1\], \[push, 2\]\], \[\[push, 1\]\], \[\[push, 2\], \[push, 1\], \[push, 2\], \[push, 1\]\])

### md:join(\[`all([['walk', 3], ['push', 2], ['push', 1], ['push', 2]])`, `one(['push', 3])`\], ?K12)

- md:join(\[`all([['walk', 3], ['push', 2], ['push', 1], ['push', 2]])`, `one(['push', 3])`\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\], \[push, 3\]\])

### md:append(\[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\]\], \[\[push, 3\]\], ?J17)

- md:append(\[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\]\], \[\[push, 3\]\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\], \[push, 3\]\])

### md:append(\[\[push, 2\], \[push, 1\], \[push, 2\]\], \[\[push, 3\]\], ?K17)

- md:append(\[\[push, 2\], \[push, 1\], \[push, 2\]\], \[\[push, 3\]\], \[\[push, 2\], \[push, 1\], \[push, 2\], \[push, 3\]\])

### md:join(\[`all([['walk', 3], ['push', 2], ['push', 1], ['push', 3]])`, `one(['push', 1])`\], ?K12)

- md:join(\[`all([['walk', 3], ['push', 2], ['push', 1], ['push', 3]])`, `one(['push', 1])`\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\], \[push, 1\]\])

### md:append(\[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\]\], \[\[push, 1\]\], ?L17)

- md:append(\[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\]\], \[\[push, 1\]\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\], \[push, 1\]\])

### md:append(\[\[push, 2\], \[push, 1\], \[push, 3\]\], \[\[push, 1\]\], ?M17)

- md:append(\[\[push, 2\], \[push, 1\], \[push, 3\]\], \[\[push, 1\]\], \[\[push, 2\], \[push, 1\], \[push, 3\], \[push, 1\]\])

### md:join(\[`all([['walk', 3], ['push', 2], ['push', 1], ['push', 3]])`, `one(['push', 2])`\], ?K12)

- md:join(\[`all([['walk', 3], ['push', 2], ['push', 1], ['push', 3]])`, `one(['push', 2])`\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\], \[push, 2\]\])

### md:append(\[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\]\], \[\[push, 2\]\], ?N17)

- md:append(\[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\]\], \[\[push, 2\]\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\], \[push, 2\]\])

### md:append(\[\[push, 2\], \[push, 1\], \[push, 3\]\], \[\[push, 2\]\], ?O17)

- md:append(\[\[push, 2\], \[push, 1\], \[push, 3\]\], \[\[push, 2\]\], \[\[push, 2\], \[push, 1\], \[push, 3\], \[push, 2\]\])

### md:join(\[`all([['walk', 3], ['push', 2], ['push', 3], ['push', 1]])`, `one(['push', 2])`\], ?K12)

- md:join(\[`all([['walk', 3], ['push', 2], ['push', 3], ['push', 1]])`, `one(['push', 2])`\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\], \[push, 2\]\])

### md:append(\[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\]\], \[\[push, 2\]\], ?P17)

- md:append(\[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\]\], \[\[push, 2\]\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\], \[push, 2\]\])

### md:append(\[\[push, 2\], \[push, 3\], \[push, 1\]\], \[\[push, 2\]\], ?Q17)

- md:append(\[\[push, 2\], \[push, 3\], \[push, 1\]\], \[\[push, 2\]\], \[\[push, 2\], \[push, 3\], \[push, 1\], \[push, 2\]\])

### md:join(\[`all([['walk', 3], ['push', 2], ['push', 3], ['push', 1]])`, `one(['push', 3])`\], ?K12)

- md:join(\[`all([['walk', 3], ['push', 2], ['push', 3], ['push', 1]])`, `one(['push', 3])`\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\], \[push, 3\]\])

### md:append(\[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\]\], \[\[push, 3\]\], ?R17)

- md:append(\[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\]\], \[\[push, 3\]\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\], \[push, 3\]\])

### md:append(\[\[push, 2\], \[push, 3\], \[push, 1\]\], \[\[push, 3\]\], ?S17)

- md:append(\[\[push, 2\], \[push, 3\], \[push, 1\]\], \[\[push, 3\]\], \[\[push, 2\], \[push, 3\], \[push, 1\], \[push, 3\]\])

### md:join(\[`all([['walk', 3], ['push', 2], ['push', 3], ['push', 2]])`, `one(['push', 1])`\], ?K12)

- md:join(\[`all([['walk', 3], ['push', 2], ['push', 3], ['push', 2]])`, `one(['push', 1])`\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\], \[push, 1\]\])

### md:append(\[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\]\], \[\[push, 1\]\], ?T17)

- md:append(\[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\]\], \[\[push, 1\]\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\], \[push, 1\]\])

### md:append(\[\[push, 2\], \[push, 3\], \[push, 2\]\], \[\[push, 1\]\], ?U17)

- md:append(\[\[push, 2\], \[push, 3\], \[push, 2\]\], \[\[push, 1\]\], \[\[push, 2\], \[push, 3\], \[push, 2\], \[push, 1\]\])

### md:join(\[`all([['walk', 3], ['push', 2], ['push', 3], ['push', 2]])`, `one(['push', 3])`\], ?K12)

- md:join(\[`all([['walk', 3], ['push', 2], ['push', 3], ['push', 2]])`, `one(['push', 3])`\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\], \[push, 3\]\])

### md:append(\[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\]\], \[\[push, 3\]\], ?V17)

- md:append(\[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\]\], \[\[push, 3\]\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\], \[push, 3\]\])

### md:append(\[\[push, 2\], \[push, 3\], \[push, 2\]\], \[\[push, 3\]\], ?W17)

- md:append(\[\[push, 2\], \[push, 3\], \[push, 2\]\], \[\[push, 3\]\], \[\[push, 2\], \[push, 3\], \[push, 2\], \[push, 3\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['push', 1], ['push', 2]])`, `one(['push', 1])`\], ?K12)

- md:join(\[`all([['walk', 1], ['walk', 3], ['push', 1], ['push', 2]])`, `one(['push', 1])`\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\]\])

### md:append(\[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\]\], \[\[push, 1\]\], ?X17)

- md:append(\[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\]\], \[\[push, 1\]\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['push', 1], ['push', 2]])`, `one(['push', 3])`\], ?K12)

- md:join(\[`all([['walk', 1], ['walk', 3], ['push', 1], ['push', 2]])`, `one(['push', 3])`\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\]\])

### md:append(\[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\]\], \[\[push, 3\]\], ?Y17)

- md:append(\[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\]\], \[\[push, 3\]\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['push', 1], ['push', 3]])`, `one(['push', 1])`\], ?K12)

- md:join(\[`all([['walk', 1], ['walk', 3], ['push', 1], ['push', 3]])`, `one(['push', 1])`\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\]\])

### md:append(\[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\]\], \[\[push, 1\]\], ?Z17)

- md:append(\[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\]\], \[\[push, 1\]\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['push', 1], ['push', 3]])`, `one(['push', 2])`\], ?K12)

- md:join(\[`all([['walk', 1], ['walk', 3], ['push', 1], ['push', 3]])`, `one(['push', 2])`\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\]\])

### md:append(\[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\]\], \[\[push, 2\]\], ?A18)

- md:append(\[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\]\], \[\[push, 2\]\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['push', 2], ['push', 1]])`, `one(['push', 2])`\], ?K12)

- md:join(\[`all([['walk', 1], ['walk', 3], ['push', 2], ['push', 1]])`, `one(['push', 2])`\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\]\])

### md:append(\[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\]\], \[\[push, 2\]\], ?B18)

- md:append(\[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\]\], \[\[push, 2\]\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['push', 2], ['push', 1]])`, `one(['push', 3])`\], ?K12)

- md:join(\[`all([['walk', 1], ['walk', 3], ['push', 2], ['push', 1]])`, `one(['push', 3])`\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\]\])

### md:append(\[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\]\], \[\[push, 3\]\], ?C18)

- md:append(\[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\]\], \[\[push, 3\]\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['push', 2], ['push', 3]])`, `one(['push', 1])`\], ?K12)

- md:join(\[`all([['walk', 1], ['walk', 3], ['push', 2], ['push', 3]])`, `one(['push', 1])`\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\]\])

### md:append(\[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\]\], \[\[push, 1\]\], ?D18)

- md:append(\[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\]\], \[\[push, 1\]\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['push', 2], ['push', 3]])`, `one(['push', 2])`\], ?K12)

- md:join(\[`all([['walk', 1], ['walk', 3], ['push', 2], ['push', 3]])`, `one(['push', 2])`\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\]\])

### md:append(\[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\]\], \[\[push, 2\]\], ?E18)

- md:append(\[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\]\], \[\[push, 2\]\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\]\])

### md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 3], ['push', 1]])`, `one(['push', 2])`\], ?K12)

- md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 3], ['push', 1]])`, `one(['push', 2])`\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[push, 2\]\])

### md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\]\], \[\[push, 2\]\], ?F18)

- md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\]\], \[\[push, 2\]\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[push, 2\]\])

### md:append(\[\[walk, 2\], \[walk, 3\], \[push, 1\]\], \[\[push, 2\]\], ?G18)

- md:append(\[\[walk, 2\], \[walk, 3\], \[push, 1\]\], \[\[push, 2\]\], \[\[walk, 2\], \[walk, 3\], \[push, 1\], \[push, 2\]\])

### md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 3], ['push', 1]])`, `one(['push', 3])`\], ?K12)

- md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 3], ['push', 1]])`, `one(['push', 3])`\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[push, 3\]\])

### md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\]\], \[\[push, 3\]\], ?H18)

- md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\]\], \[\[push, 3\]\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[push, 3\]\])

### md:append(\[\[walk, 2\], \[walk, 3\], \[push, 1\]\], \[\[push, 3\]\], ?I18)

- md:append(\[\[walk, 2\], \[walk, 3\], \[push, 1\]\], \[\[push, 3\]\], \[\[walk, 2\], \[walk, 3\], \[push, 1\], \[push, 3\]\])

### md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 3], ['push', 2]])`, `one(['push', 1])`\], ?K12)

- md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 3], ['push', 2]])`, `one(['push', 1])`\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[push, 1\]\])

### md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\]\], \[\[push, 1\]\], ?J18)

- md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\]\], \[\[push, 1\]\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[push, 1\]\])

### md:append(\[\[walk, 2\], \[walk, 3\], \[push, 2\]\], \[\[push, 1\]\], ?K18)

- md:append(\[\[walk, 2\], \[walk, 3\], \[push, 2\]\], \[\[push, 1\]\], \[\[walk, 2\], \[walk, 3\], \[push, 2\], \[push, 1\]\])

### md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 3], ['push', 2]])`, `one(['push', 3])`\], ?K12)

- md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 3], ['push', 2]])`, `one(['push', 3])`\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[push, 3\]\])

### md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\]\], \[\[push, 3\]\], ?L18)

- md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\]\], \[\[push, 3\]\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[push, 3\]\])

### md:append(\[\[walk, 2\], \[walk, 3\], \[push, 2\]\], \[\[push, 3\]\], ?M18)

- md:append(\[\[walk, 2\], \[walk, 3\], \[push, 2\]\], \[\[push, 3\]\], \[\[walk, 2\], \[walk, 3\], \[push, 2\], \[push, 3\]\])

### md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 3], ['push', 1]])`, `one(['push', 2])`\], ?K12)

- md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 3], ['push', 1]])`, `one(['push', 2])`\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\]\])

### md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\]\], \[\[push, 2\]\], ?N18)

- md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\]\], \[\[push, 2\]\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\]\])

### md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 3], ['push', 1]])`, `one(['push', 3])`\], ?K12)

- md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 3], ['push', 1]])`, `one(['push', 3])`\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\]\])

### md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\]\], \[\[push, 3\]\], ?O18)

- md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\]\], \[\[push, 3\]\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\]\])

### md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 3], ['push', 2]])`, `one(['push', 1])`\], ?K12)

- md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 3], ['push', 2]])`, `one(['push', 1])`\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\]\])

### md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\]\], \[\[push, 1\]\], ?P18)

- md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\]\], \[\[push, 1\]\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\]\])

### md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 3], ['push', 2]])`, `one(['push', 3])`\], ?K12)

- md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 3], ['push', 2]])`, `one(['push', 3])`\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\]\])

### md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\]\], \[\[push, 3\]\], ?Q18)

- md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\]\], \[\[push, 3\]\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\]\])

### md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 3], ['push', 1]])`, `one(['push', 2])`\], ?K12)

- md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 3], ['push', 1]])`, `one(['push', 2])`\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[push, 2\]\])

### md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\]\], \[\[push, 2\]\], ?R18)

- md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\]\], \[\[push, 2\]\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[push, 2\]\])

### md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 3], ['push', 1]])`, `one(['push', 3])`\], ?K12)

- md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 3], ['push', 1]])`, `one(['push', 3])`\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[push, 3\]\])

### md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\]\], \[\[push, 3\]\], ?S18)

- md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\]\], \[\[push, 3\]\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\], \[push, 3\]\])

### md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 3], ['push', 2]])`, `one(['push', 1])`\], ?K12)

- md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 3], ['push', 2]])`, `one(['push', 1])`\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[push, 1\]\])

### md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\]\], \[\[push, 1\]\], ?T18)

- md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\]\], \[\[push, 1\]\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[push, 1\]\])

### md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 3], ['push', 2]])`, `one(['push', 3])`\], ?K12)

- md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 3], ['push', 2]])`, `one(['push', 3])`\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[push, 3\]\])

### md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\]\], \[\[push, 3\]\], ?U18)

- md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\]\], \[\[push, 3\]\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\], \[push, 3\]\])

### md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 1], ['walk', 3]])`, `one(['push', 1])`\], ?K12)

- md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 1], ['walk', 3]])`, `one(['push', 1])`\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[push, 1\]\])

### md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\], \[\[push, 1\]\], ?V18)

- md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\], \[\[push, 1\]\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[push, 1\]\])

### md:append(\[\[walk, 2\], \[walk, 1\], \[walk, 3\]\], \[\[push, 1\]\], ?W18)

- md:append(\[\[walk, 2\], \[walk, 1\], \[walk, 3\]\], \[\[push, 1\]\], \[\[walk, 2\], \[walk, 1\], \[walk, 3\], \[push, 1\]\])

### md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 1], ['walk', 3]])`, `one(['push', 2])`\], ?K12)

- md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 1], ['walk', 3]])`, `one(['push', 2])`\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[push, 2\]\])

### md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\], \[\[push, 2\]\], ?X18)

- md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\], \[\[push, 2\]\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[push, 2\]\])

### md:append(\[\[walk, 2\], \[walk, 1\], \[walk, 3\]\], \[\[push, 2\]\], ?Y18)

- md:append(\[\[walk, 2\], \[walk, 1\], \[walk, 3\]\], \[\[push, 2\]\], \[\[walk, 2\], \[walk, 1\], \[walk, 3\], \[push, 2\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['walk', 1], ['walk', 3]])`, `one(['push', 1])`\], ?K12)

- md:join(\[`all([['walk', 1], ['walk', 3], ['walk', 1], ['walk', 3]])`, `one(['push', 1])`\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\]\])

### md:append(\[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\], \[\[push, 1\]\], ?Z18)

- md:append(\[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\], \[\[push, 1\]\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['walk', 1], ['walk', 3]])`, `one(['push', 2])`\], ?K12)

- md:join(\[`all([['walk', 1], ['walk', 3], ['walk', 1], ['walk', 3]])`, `one(['push', 2])`\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\]\])

### md:append(\[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\], \[\[push, 2\]\], ?A19)

- md:append(\[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\], \[\[push, 2\]\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['walk', 2], ['walk', 3]])`, `one(['push', 1])`\], ?K12)

- md:join(\[`all([['walk', 1], ['walk', 3], ['walk', 2], ['walk', 3]])`, `one(['push', 1])`\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\]\])

### md:append(\[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\], \[\[push, 1\]\], ?B19)

- md:append(\[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\], \[\[push, 1\]\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\]\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['walk', 2], ['walk', 3]])`, `one(['push', 2])`\], ?K12)

- md:join(\[`all([['walk', 1], ['walk', 3], ['walk', 2], ['walk', 3]])`, `one(['push', 2])`\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\]\])

### md:append(\[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\], \[\[push, 2\]\], ?C19)

- md:append(\[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\], \[\[push, 2\]\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\]\])

### md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 2], ['walk', 3]])`, `one(['push', 1])`\], ?K12)

- md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 2], ['walk', 3]])`, `one(['push', 1])`\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\]\])

### md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\], \[\[push, 1\]\], ?D19)

- md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\], \[\[push, 1\]\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\]\])

### md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 2], ['walk', 3]])`, `one(['push', 2])`\], ?K12)

- md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 2], ['walk', 3]])`, `one(['push', 2])`\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\]\])

### md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\], \[\[push, 2\]\], ?E19)

- md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\], \[\[push, 2\]\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\]\])

### md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 1], ['walk', 3]])`, `one(['push', 1])`\], ?K12)

- md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 1], ['walk', 3]])`, `one(['push', 1])`\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[push, 1\]\])

### md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\], \[\[push, 1\]\], ?F19)

- md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\], \[\[push, 1\]\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[push, 1\]\])

### md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 1], ['walk', 3]])`, `one(['push', 2])`\], ?K12)

- md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 1], ['walk', 3]])`, `one(['push', 2])`\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[push, 2\]\])

### md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\], \[\[push, 2\]\], ?G19)

- md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\], \[\[push, 2\]\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\], \[push, 2\]\])

### md:join(\[`all([['walk', 3]])`, `one('climb on')`\], ?H19)

- md:join(\[`all([['walk', 3]])`, `one('climb on')`\], \[\[walk, 3\], climb on\])

### md:join(\[`one('climb on')`\], ?I19)

- md:join(\[`one('climb on')`\], \[climb on\])

### md:append(\[\[walk, 3\]\], \[climb on\], ?J19)

- md:append(\[\[walk, 3\]\], \[climb on\], \[\[walk, 3\], climb on\])

### md:append("\[\]", \[climb on\], ?K19)

- md:append("\[\]", \[climb on\], \[climb on\])

### md:join(\[`all([['walk', 3], ['push', 1]])`, `one('climb on')`\], ?H19)

- md:join(\[`all([['walk', 3], ['push', 1]])`, `one('climb on')`\], \[\[walk, 3\], \[push, 1\], climb on\])

### md:append(\[\[walk, 3\], \[push, 1\]\], \[climb on\], ?L19)

- md:append(\[\[walk, 3\], \[push, 1\]\], \[climb on\], \[\[walk, 3\], \[push, 1\], climb on\])

### md:append(\[\[push, 1\]\], \[climb on\], ?M19)

- md:append(\[\[push, 1\]\], \[climb on\], \[\[push, 1\], climb on\])

### md:join(\[`all([['walk', 3], ['push', 2]])`, `one('climb on')`\], ?H19)

- md:join(\[`all([['walk', 3], ['push', 2]])`, `one('climb on')`\], \[\[walk, 3\], \[push, 2\], climb on\])

### md:append(\[\[walk, 3\], \[push, 2\]\], \[climb on\], ?N19)

- md:append(\[\[walk, 3\], \[push, 2\]\], \[climb on\], \[\[walk, 3\], \[push, 2\], climb on\])

### md:append(\[\[push, 2\]\], \[climb on\], ?O19)

- md:append(\[\[push, 2\]\], \[climb on\], \[\[push, 2\], climb on\])

### md:join(\[`all([['walk', 3], 'climb on', 'climb off'])`, `one('climb on')`\], ?H19)

- md:join(\[`all([['walk', 3], 'climb on', 'climb off'])`, `one('climb on')`\], \[\[walk, 3\], climb on, climb off, climb on\])

### md:append(\[\[walk, 3\], climb on, climb off\], \[climb on\], ?P19)

- md:append(\[\[walk, 3\], climb on, climb off\], \[climb on\], \[\[walk, 3\], climb on, climb off, climb on\])

### md:append(\[climb on, climb off\], \[climb on\], ?Q19)

- md:append(\[climb on, climb off\], \[climb on\], \[climb on, climb off, climb on\])

### md:append(\[climb off\], \[climb on\], ?R19)

- md:append(\[climb off\], \[climb on\], \[climb off, climb on\])

### md:join(\[`all([['walk', 3], ['push', 1], 'climb on', 'climb off'])`, `one('climb on')`\], ?H19)

- md:join(\[`all([['walk', 3], ['push', 1], 'climb on', 'climb off'])`, `one('climb on')`\], \[\[walk, 3\], \[push, 1\], climb on, climb off, climb on\])

### md:append(\[\[walk, 3\], \[push, 1\], climb on, climb off\], \[climb on\], ?S19)

- md:append(\[\[walk, 3\], \[push, 1\], climb on, climb off\], \[climb on\], \[\[walk, 3\], \[push, 1\], climb on, climb off, climb on\])

### md:append(\[\[push, 1\], climb on, climb off\], \[climb on\], ?T19)

- md:append(\[\[push, 1\], climb on, climb off\], \[climb on\], \[\[push, 1\], climb on, climb off, climb on\])

### md:join(\[`all([['walk', 3], ['push', 2], 'climb on', 'climb off'])`, `one('climb on')`\], ?H19)

- md:join(\[`all([['walk', 3], ['push', 2], 'climb on', 'climb off'])`, `one('climb on')`\], \[\[walk, 3\], \[push, 2\], climb on, climb off, climb on\])

### md:append(\[\[walk, 3\], \[push, 2\], climb on, climb off\], \[climb on\], ?U19)

- md:append(\[\[walk, 3\], \[push, 2\], climb on, climb off\], \[climb on\], \[\[walk, 3\], \[push, 2\], climb on, climb off, climb on\])

### md:append(\[\[push, 2\], climb on, climb off\], \[climb on\], ?V19)

- md:append(\[\[push, 2\], climb on, climb off\], \[climb on\], \[\[push, 2\], climb on, climb off, climb on\])

### md:join(\[`all([['walk', 1], ['walk', 3]])`, `one('climb on')`\], ?H19)

- md:join(\[`all([['walk', 1], ['walk', 3]])`, `one('climb on')`\], \[\[walk, 1\], \[walk, 3\], climb on\])

### md:append(\[\[walk, 1\], \[walk, 3\]\], \[climb on\], ?W19)

- md:append(\[\[walk, 1\], \[walk, 3\]\], \[climb on\], \[\[walk, 1\], \[walk, 3\], climb on\])

### md:join(\[`all([['walk', 3], ['push', 1], ['push', 2]])`, `one('climb on')`\], ?H19)

- md:join(\[`all([['walk', 3], ['push', 1], ['push', 2]])`, `one('climb on')`\], \[\[walk, 3\], \[push, 1\], \[push, 2\], climb on\])

### md:append(\[\[walk, 3\], \[push, 1\], \[push, 2\]\], \[climb on\], ?X19)

- md:append(\[\[walk, 3\], \[push, 1\], \[push, 2\]\], \[climb on\], \[\[walk, 3\], \[push, 1\], \[push, 2\], climb on\])

### md:append(\[\[push, 1\], \[push, 2\]\], \[climb on\], ?Y19)

- md:append(\[\[push, 1\], \[push, 2\]\], \[climb on\], \[\[push, 1\], \[push, 2\], climb on\])

### md:join(\[`all([['walk', 3], ['push', 1], ['push', 3]])`, `one('climb on')`\], ?H19)

- md:join(\[`all([['walk', 3], ['push', 1], ['push', 3]])`, `one('climb on')`\], \[\[walk, 3\], \[push, 1\], \[push, 3\], climb on\])

### md:append(\[\[walk, 3\], \[push, 1\], \[push, 3\]\], \[climb on\], ?Z19)

- md:append(\[\[walk, 3\], \[push, 1\], \[push, 3\]\], \[climb on\], \[\[walk, 3\], \[push, 1\], \[push, 3\], climb on\])

### md:append(\[\[push, 1\], \[push, 3\]\], \[climb on\], ?A20)

- md:append(\[\[push, 1\], \[push, 3\]\], \[climb on\], \[\[push, 1\], \[push, 3\], climb on\])

### md:append(\[\[push, 3\]\], \[climb on\], ?B20)

- md:append(\[\[push, 3\]\], \[climb on\], \[\[push, 3\], climb on\])

### md:join(\[`all([['walk', 3], ['push', 2], ['push', 1]])`, `one('climb on')`\], ?H19)

- md:join(\[`all([['walk', 3], ['push', 2], ['push', 1]])`, `one('climb on')`\], \[\[walk, 3\], \[push, 2\], \[push, 1\], climb on\])

### md:append(\[\[walk, 3\], \[push, 2\], \[push, 1\]\], \[climb on\], ?C20)

- md:append(\[\[walk, 3\], \[push, 2\], \[push, 1\]\], \[climb on\], \[\[walk, 3\], \[push, 2\], \[push, 1\], climb on\])

### md:append(\[\[push, 2\], \[push, 1\]\], \[climb on\], ?D20)

- md:append(\[\[push, 2\], \[push, 1\]\], \[climb on\], \[\[push, 2\], \[push, 1\], climb on\])

### md:join(\[`all([['walk', 3], ['push', 2], ['push', 3]])`, `one('climb on')`\], ?H19)

- md:join(\[`all([['walk', 3], ['push', 2], ['push', 3]])`, `one('climb on')`\], \[\[walk, 3\], \[push, 2\], \[push, 3\], climb on\])

### md:append(\[\[walk, 3\], \[push, 2\], \[push, 3\]\], \[climb on\], ?E20)

- md:append(\[\[walk, 3\], \[push, 2\], \[push, 3\]\], \[climb on\], \[\[walk, 3\], \[push, 2\], \[push, 3\], climb on\])

### md:append(\[\[push, 2\], \[push, 3\]\], \[climb on\], ?F20)

- md:append(\[\[push, 2\], \[push, 3\]\], \[climb on\], \[\[push, 2\], \[push, 3\], climb on\])

### md:join(\[`all([['walk', 3], 'climb on', 'climb off', ['push', 1]])`, `one('climb on')`\], ?H19)

- md:join(\[`all([['walk', 3], 'climb on', 'climb off', ['push', 1]])`, `one('climb on')`\], \[\[walk, 3\], climb on, climb off, \[push, 1\], climb on\])

### md:append(\[\[walk, 3\], climb on, climb off, \[push, 1\]\], \[climb on\], ?G20)

- md:append(\[\[walk, 3\], climb on, climb off, \[push, 1\]\], \[climb on\], \[\[walk, 3\], climb on, climb off, \[push, 1\], climb on\])

### md:append(\[climb on, climb off, \[push, 1\]\], \[climb on\], ?H20)

- md:append(\[climb on, climb off, \[push, 1\]\], \[climb on\], \[climb on, climb off, \[push, 1\], climb on\])

### md:append(\[climb off, \[push, 1\]\], \[climb on\], ?I20)

- md:append(\[climb off, \[push, 1\]\], \[climb on\], \[climb off, \[push, 1\], climb on\])

### md:join(\[`all([['walk', 3], 'climb on', 'climb off', ['push', 2]])`, `one('climb on')`\], ?H19)

- md:join(\[`all([['walk', 3], 'climb on', 'climb off', ['push', 2]])`, `one('climb on')`\], \[\[walk, 3\], climb on, climb off, \[push, 2\], climb on\])

### md:append(\[\[walk, 3\], climb on, climb off, \[push, 2\]\], \[climb on\], ?J20)

- md:append(\[\[walk, 3\], climb on, climb off, \[push, 2\]\], \[climb on\], \[\[walk, 3\], climb on, climb off, \[push, 2\], climb on\])

### md:append(\[climb on, climb off, \[push, 2\]\], \[climb on\], ?K20)

- md:append(\[climb on, climb off, \[push, 2\]\], \[climb on\], \[climb on, climb off, \[push, 2\], climb on\])

### md:append(\[climb off, \[push, 2\]\], \[climb on\], ?L20)

- md:append(\[climb off, \[push, 2\]\], \[climb on\], \[climb off, \[push, 2\], climb on\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['push', 1]])`, `one('climb on')`\], ?H19)

- md:join(\[`all([['walk', 1], ['walk', 3], ['push', 1]])`, `one('climb on')`\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on\])

### md:append(\[\[walk, 1\], \[walk, 3\], \[push, 1\]\], \[climb on\], ?M20)

- md:append(\[\[walk, 1\], \[walk, 3\], \[push, 1\]\], \[climb on\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['push', 2]])`, `one('climb on')`\], ?H19)

- md:join(\[`all([['walk', 1], ['walk', 3], ['push', 2]])`, `one('climb on')`\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], climb on\])

### md:append(\[\[walk, 1\], \[walk, 3\], \[push, 2\]\], \[climb on\], ?N20)

- md:append(\[\[walk, 1\], \[walk, 3\], \[push, 2\]\], \[climb on\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], climb on\])

### md:join(\[`all([['walk', 1], ['walk', 3], 'climb on', 'climb off'])`, `one('climb on')`\], ?H19)

- md:join(\[`all([['walk', 1], ['walk', 3], 'climb on', 'climb off'])`, `one('climb on')`\], \[\[walk, 1\], \[walk, 3\], climb on, climb off, climb on\])

### md:append(\[\[walk, 1\], \[walk, 3\], climb on, climb off\], \[climb on\], ?O20)

- md:append(\[\[walk, 1\], \[walk, 3\], climb on, climb off\], \[climb on\], \[\[walk, 1\], \[walk, 3\], climb on, climb off, climb on\])

### md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 3]])`, `one('climb on')`\], ?H19)

- md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 3]])`, `one('climb on')`\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], climb on\])

### md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 3\]\], \[climb on\], ?P20)

- md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 3\]\], \[climb on\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], climb on\])

### md:append(\[\[walk, 2\], \[walk, 3\]\], \[climb on\], ?Q20)

- md:append(\[\[walk, 2\], \[walk, 3\]\], \[climb on\], \[\[walk, 2\], \[walk, 3\], climb on\])

### md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 3]])`, `one('climb on')`\], ?H19)

- md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 3]])`, `one('climb on')`\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], climb on\])

### md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 3\]\], \[climb on\], ?R20)

- md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 3\]\], \[climb on\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], climb on\])

### md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 3]])`, `one('climb on')`\], ?H19)

- md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 3]])`, `one('climb on')`\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], climb on\])

### md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 3\]\], \[climb on\], ?S20)

- md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 3\]\], \[climb on\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], climb on\])

### md:join(\[`all([['walk', 3], ['push', 1], ['walk', 2], ['walk', 1]])`, `one('climb on')`\], ?H19)

- md:join(\[`all([['walk', 3], ['push', 1], ['walk', 2], ['walk', 1]])`, `one('climb on')`\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\], climb on\])

### md:append(\[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\]\], \[climb on\], ?T20)

- md:append(\[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\]\], \[climb on\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\], climb on\])

### md:append(\[\[push, 1\], \[walk, 2\], \[walk, 1\]\], \[climb on\], ?U20)

- md:append(\[\[push, 1\], \[walk, 2\], \[walk, 1\]\], \[climb on\], \[\[push, 1\], \[walk, 2\], \[walk, 1\], climb on\])

### md:append(\[\[walk, 2\], \[walk, 1\]\], \[climb on\], ?V20)

- md:append(\[\[walk, 2\], \[walk, 1\]\], \[climb on\], \[\[walk, 2\], \[walk, 1\], climb on\])

### md:append(\[\[walk, 1\]\], \[climb on\], ?W20)

- md:append(\[\[walk, 1\]\], \[climb on\], \[\[walk, 1\], climb on\])

### md:join(\[`all([['walk', 3], ['push', 1], ['walk', 3], ['walk', 1]])`, `one('climb on')`\], ?H19)

- md:join(\[`all([['walk', 3], ['push', 1], ['walk', 3], ['walk', 1]])`, `one('climb on')`\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\], climb on\])

### md:append(\[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\]\], \[climb on\], ?X20)

- md:append(\[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\]\], \[climb on\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\], climb on\])

### md:append(\[\[push, 1\], \[walk, 3\], \[walk, 1\]\], \[climb on\], ?Y20)

- md:append(\[\[push, 1\], \[walk, 3\], \[walk, 1\]\], \[climb on\], \[\[push, 1\], \[walk, 3\], \[walk, 1\], climb on\])

### md:append(\[\[walk, 3\], \[walk, 1\]\], \[climb on\], ?Z20)

- md:append(\[\[walk, 3\], \[walk, 1\]\], \[climb on\], \[\[walk, 3\], \[walk, 1\], climb on\])

### md:join(\[`all([['walk', 3], ['push', 2], ['walk', 1], ['walk', 2]])`, `one('climb on')`\], ?H19)

- md:join(\[`all([['walk', 3], ['push', 2], ['walk', 1], ['walk', 2]])`, `one('climb on')`\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\], climb on\])

### md:append(\[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\]\], \[climb on\], ?A21)

- md:append(\[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\]\], \[climb on\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\], climb on\])

### md:append(\[\[push, 2\], \[walk, 1\], \[walk, 2\]\], \[climb on\], ?B21)

- md:append(\[\[push, 2\], \[walk, 1\], \[walk, 2\]\], \[climb on\], \[\[push, 2\], \[walk, 1\], \[walk, 2\], climb on\])

### md:append(\[\[walk, 1\], \[walk, 2\]\], \[climb on\], ?C21)

- md:append(\[\[walk, 1\], \[walk, 2\]\], \[climb on\], \[\[walk, 1\], \[walk, 2\], climb on\])

### md:append(\[\[walk, 2\]\], \[climb on\], ?D21)

- md:append(\[\[walk, 2\]\], \[climb on\], \[\[walk, 2\], climb on\])

### md:join(\[`all([['walk', 3], ['push', 2], ['walk', 3], ['walk', 2]])`, `one('climb on')`\], ?H19)

- md:join(\[`all([['walk', 3], ['push', 2], ['walk', 3], ['walk', 2]])`, `one('climb on')`\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\], climb on\])

### md:append(\[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\]\], \[climb on\], ?E21)

- md:append(\[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\]\], \[climb on\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\], climb on\])

### md:append(\[\[push, 2\], \[walk, 3\], \[walk, 2\]\], \[climb on\], ?F21)

- md:append(\[\[push, 2\], \[walk, 3\], \[walk, 2\]\], \[climb on\], \[\[push, 2\], \[walk, 3\], \[walk, 2\], climb on\])

### md:append(\[\[walk, 3\], \[walk, 2\]\], \[climb on\], ?G21)

- md:append(\[\[walk, 3\], \[walk, 2\]\], \[climb on\], \[\[walk, 3\], \[walk, 2\], climb on\])

### md:join(\[`all([['walk', 3], ['push', 1], ['push', 2], ['push', 1]])`, `one('climb on')`\], ?H19)

- md:join(\[`all([['walk', 3], ['push', 1], ['push', 2], ['push', 1]])`, `one('climb on')`\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\], climb on\])

### md:append(\[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\]\], \[climb on\], ?H21)

- md:append(\[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\]\], \[climb on\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\], climb on\])

### md:append(\[\[push, 1\], \[push, 2\], \[push, 1\]\], \[climb on\], ?I21)

- md:append(\[\[push, 1\], \[push, 2\], \[push, 1\]\], \[climb on\], \[\[push, 1\], \[push, 2\], \[push, 1\], climb on\])

### md:join(\[`all([['walk', 3], ['push', 1], ['push', 2], ['push', 3]])`, `one('climb on')`\], ?H19)

- md:join(\[`all([['walk', 3], ['push', 1], ['push', 2], ['push', 3]])`, `one('climb on')`\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\], climb on\])

### md:append(\[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\]\], \[climb on\], ?J21)

- md:append(\[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\]\], \[climb on\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\], climb on\])

### md:append(\[\[push, 1\], \[push, 2\], \[push, 3\]\], \[climb on\], ?K21)

- md:append(\[\[push, 1\], \[push, 2\], \[push, 3\]\], \[climb on\], \[\[push, 1\], \[push, 2\], \[push, 3\], climb on\])

### md:join(\[`all([['walk', 3], ['push', 1], ['push', 3], ['push', 1]])`, `one('climb on')`\], ?H19)

- md:join(\[`all([['walk', 3], ['push', 1], ['push', 3], ['push', 1]])`, `one('climb on')`\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\], climb on\])

### md:append(\[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\]\], \[climb on\], ?L21)

- md:append(\[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\]\], \[climb on\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\], climb on\])

### md:append(\[\[push, 1\], \[push, 3\], \[push, 1\]\], \[climb on\], ?M21)

- md:append(\[\[push, 1\], \[push, 3\], \[push, 1\]\], \[climb on\], \[\[push, 1\], \[push, 3\], \[push, 1\], climb on\])

### md:append(\[\[push, 3\], \[push, 1\]\], \[climb on\], ?N21)

- md:append(\[\[push, 3\], \[push, 1\]\], \[climb on\], \[\[push, 3\], \[push, 1\], climb on\])

### md:join(\[`all([['walk', 3], ['push', 1], ['push', 3], ['push', 2]])`, `one('climb on')`\], ?H19)

- md:join(\[`all([['walk', 3], ['push', 1], ['push', 3], ['push', 2]])`, `one('climb on')`\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\], climb on\])

### md:append(\[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\]\], \[climb on\], ?O21)

- md:append(\[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\]\], \[climb on\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\], climb on\])

### md:append(\[\[push, 1\], \[push, 3\], \[push, 2\]\], \[climb on\], ?P21)

- md:append(\[\[push, 1\], \[push, 3\], \[push, 2\]\], \[climb on\], \[\[push, 1\], \[push, 3\], \[push, 2\], climb on\])

### md:append(\[\[push, 3\], \[push, 2\]\], \[climb on\], ?Q21)

- md:append(\[\[push, 3\], \[push, 2\]\], \[climb on\], \[\[push, 3\], \[push, 2\], climb on\])

### md:join(\[`all([['walk', 3], ['push', 2], ['push', 1], ['push', 2]])`, `one('climb on')`\], ?H19)

- md:join(\[`all([['walk', 3], ['push', 2], ['push', 1], ['push', 2]])`, `one('climb on')`\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\], climb on\])

### md:append(\[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\]\], \[climb on\], ?R21)

- md:append(\[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\]\], \[climb on\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\], climb on\])

### md:append(\[\[push, 2\], \[push, 1\], \[push, 2\]\], \[climb on\], ?S21)

- md:append(\[\[push, 2\], \[push, 1\], \[push, 2\]\], \[climb on\], \[\[push, 2\], \[push, 1\], \[push, 2\], climb on\])

### md:join(\[`all([['walk', 3], ['push', 2], ['push', 1], ['push', 3]])`, `one('climb on')`\], ?H19)

- md:join(\[`all([['walk', 3], ['push', 2], ['push', 1], ['push', 3]])`, `one('climb on')`\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\], climb on\])

### md:append(\[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\]\], \[climb on\], ?T21)

- md:append(\[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\]\], \[climb on\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\], climb on\])

### md:append(\[\[push, 2\], \[push, 1\], \[push, 3\]\], \[climb on\], ?U21)

- md:append(\[\[push, 2\], \[push, 1\], \[push, 3\]\], \[climb on\], \[\[push, 2\], \[push, 1\], \[push, 3\], climb on\])

### md:join(\[`all([['walk', 3], ['push', 2], ['push', 3], ['push', 1]])`, `one('climb on')`\], ?H19)

- md:join(\[`all([['walk', 3], ['push', 2], ['push', 3], ['push', 1]])`, `one('climb on')`\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\], climb on\])

### md:append(\[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\]\], \[climb on\], ?V21)

- md:append(\[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\]\], \[climb on\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\], climb on\])

### md:append(\[\[push, 2\], \[push, 3\], \[push, 1\]\], \[climb on\], ?W21)

- md:append(\[\[push, 2\], \[push, 3\], \[push, 1\]\], \[climb on\], \[\[push, 2\], \[push, 3\], \[push, 1\], climb on\])

### md:join(\[`all([['walk', 3], ['push', 2], ['push', 3], ['push', 2]])`, `one('climb on')`\], ?H19)

- md:join(\[`all([['walk', 3], ['push', 2], ['push', 3], ['push', 2]])`, `one('climb on')`\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\], climb on\])

### md:append(\[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\]\], \[climb on\], ?X21)

- md:append(\[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\]\], \[climb on\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\], climb on\])

### md:append(\[\[push, 2\], \[push, 3\], \[push, 2\]\], \[climb on\], ?Y21)

- md:append(\[\[push, 2\], \[push, 3\], \[push, 2\]\], \[climb on\], \[\[push, 2\], \[push, 3\], \[push, 2\], climb on\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['push', 1], ['push', 2]])`, `one('climb on')`\], ?H19)

- md:join(\[`all([['walk', 1], ['walk', 3], ['push', 1], ['push', 2]])`, `one('climb on')`\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\], climb on\])

### md:append(\[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\]\], \[climb on\], ?Z21)

- md:append(\[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\]\], \[climb on\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\], climb on\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['push', 1], ['push', 3]])`, `one('climb on')`\], ?H19)

- md:join(\[`all([['walk', 1], ['walk', 3], ['push', 1], ['push', 3]])`, `one('climb on')`\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\], climb on\])

### md:append(\[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\]\], \[climb on\], ?A22)

- md:append(\[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\]\], \[climb on\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\], climb on\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['push', 2], ['push', 1]])`, `one('climb on')`\], ?H19)

- md:join(\[`all([['walk', 1], ['walk', 3], ['push', 2], ['push', 1]])`, `one('climb on')`\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\], climb on\])

### md:append(\[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\]\], \[climb on\], ?B22)

- md:append(\[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\]\], \[climb on\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\], climb on\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['push', 2], ['push', 3]])`, `one('climb on')`\], ?H19)

- md:join(\[`all([['walk', 1], ['walk', 3], ['push', 2], ['push', 3]])`, `one('climb on')`\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\], climb on\])

### md:append(\[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\]\], \[climb on\], ?C22)

- md:append(\[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\]\], \[climb on\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\], climb on\])

### md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 3], ['push', 1]])`, `one('climb on')`\], ?H19)

- md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 3], ['push', 1]])`, `one('climb on')`\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\], climb on\])

### md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\]\], \[climb on\], ?D22)

- md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\]\], \[climb on\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\], climb on\])

### md:append(\[\[walk, 2\], \[walk, 3\], \[push, 1\]\], \[climb on\], ?E22)

- md:append(\[\[walk, 2\], \[walk, 3\], \[push, 1\]\], \[climb on\], \[\[walk, 2\], \[walk, 3\], \[push, 1\], climb on\])

### md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 3], ['push', 2]])`, `one('climb on')`\], ?H19)

- md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 3], ['push', 2]])`, `one('climb on')`\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\], climb on\])

### md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\]\], \[climb on\], ?F22)

- md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\]\], \[climb on\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\], climb on\])

### md:append(\[\[walk, 2\], \[walk, 3\], \[push, 2\]\], \[climb on\], ?G22)

- md:append(\[\[walk, 2\], \[walk, 3\], \[push, 2\]\], \[climb on\], \[\[walk, 2\], \[walk, 3\], \[push, 2\], climb on\])

### md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 3], ['push', 1]])`, `one('climb on')`\], ?H19)

- md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 3], ['push', 1]])`, `one('climb on')`\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\], climb on\])

### md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\]\], \[climb on\], ?H22)

- md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\]\], \[climb on\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\], climb on\])

### md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 3], ['push', 2]])`, `one('climb on')`\], ?H19)

- md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 3], ['push', 2]])`, `one('climb on')`\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\], climb on\])

### md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\]\], \[climb on\], ?I22)

- md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\]\], \[climb on\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\], climb on\])

### md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 3], ['push', 1]])`, `one('climb on')`\], ?H19)

- md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 3], ['push', 1]])`, `one('climb on')`\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\], climb on\])

### md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\]\], \[climb on\], ?J22)

- md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\]\], \[climb on\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\], climb on\])

### md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 3], ['push', 2]])`, `one('climb on')`\], ?H19)

- md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 3], ['push', 2]])`, `one('climb on')`\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\], climb on\])

### md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\]\], \[climb on\], ?K22)

- md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\]\], \[climb on\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\], climb on\])

### md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 1], ['walk', 3]])`, `one('climb on')`\], ?H19)

- md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 1], ['walk', 3]])`, `one('climb on')`\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\], climb on\])

### md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\], \[climb on\], ?L22)

- md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\], \[climb on\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\], climb on\])

### md:append(\[\[walk, 2\], \[walk, 1\], \[walk, 3\]\], \[climb on\], ?M22)

- md:append(\[\[walk, 2\], \[walk, 1\], \[walk, 3\]\], \[climb on\], \[\[walk, 2\], \[walk, 1\], \[walk, 3\], climb on\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['walk', 1], ['walk', 3]])`, `one('climb on')`\], ?H19)

- md:join(\[`all([['walk', 1], ['walk', 3], ['walk', 1], ['walk', 3]])`, `one('climb on')`\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\], climb on\])

### md:append(\[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\], \[climb on\], ?N22)

- md:append(\[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\]\], \[climb on\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\], climb on\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['walk', 2], ['walk', 3]])`, `one('climb on')`\], ?H19)

- md:join(\[`all([['walk', 1], ['walk', 3], ['walk', 2], ['walk', 3]])`, `one('climb on')`\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\], climb on\])

### md:append(\[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\], \[climb on\], ?O22)

- md:append(\[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\]\], \[climb on\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\], climb on\])

### md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 2], ['walk', 3]])`, `one('climb on')`\], ?H19)

- md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 2], ['walk', 3]])`, `one('climb on')`\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\], climb on\])

### md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\], \[climb on\], ?P22)

- md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\]\], \[climb on\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\], climb on\])

### md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 1], ['walk', 3]])`, `one('climb on')`\], ?H19)

- md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 1], ['walk', 3]])`, `one('climb on')`\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\], climb on\])

### md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\], \[climb on\], ?Q22)

- md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\]\], \[climb on\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\], climb on\])

### plan(?R22, \[?S22, ?S22, box, ?T22\], ?U22)

- plan(2, \[3, 3, box, nothing\], \[\[walk, 3\], climb on\])
- plan(3, \[1, 1, box, nothing\], \[\[walk, 3\], \[push, 1\], climb on\])
- plan(3, \[2, 2, box, nothing\], \[\[walk, 3\], \[push, 2\], climb on\])
- plan(4, \[1, 1, box, bananas\], \[\[walk, 3\], \[push, 1\], climb on, grab\])
- plan(4, \[3, 3, box, nothing\], \[\[walk, 3\], climb on, climb off, climb on\])
- plan(5, \[1, 1, box, nothing\], \[\[walk, 3\], \[push, 1\], climb on, climb off, climb on\])
- plan(5, \[2, 2, box, nothing\], \[\[walk, 3\], \[push, 2\], climb on, climb off, climb on\])
- plan(3, \[3, 3, box, nothing\], \[\[walk, 1\], \[walk, 3\], climb on\])
- plan(4, \[2, 2, box, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], climb on\])
- plan(4, \[3, 3, box, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], climb on\])
- plan(4, \[1, 1, box, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], climb on\])
- plan(4, \[3, 3, box, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], climb on\])
- plan(5, \[1, 1, box, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 1\], climb on\])
- plan(5, \[2, 2, box, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 2\], climb on\])
- plan(4, \[1, 1, box, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on\])
- plan(4, \[2, 2, box, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], climb on\])
- plan(5, \[1, 1, box, bananas\], \[\[walk, 3\], \[push, 2\], \[push, 1\], climb on, grab\])
- plan(5, \[1, 1, box, bananas\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on, grab\])
- plan(5, \[3, 3, box, nothing\], \[\[walk, 1\], \[walk, 3\], climb on, climb off, climb on\])
- plan(4, \[3, 3, box, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], climb on\])
- plan(4, \[3, 3, box, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], climb on\])
- plan(4, \[3, 3, box, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], climb on\])
- plan(5, \[1, 1, box, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\], climb on\])
- plan(5, \[1, 1, box, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\], climb on\])
- plan(5, \[2, 2, box, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\], climb on\])
- plan(5, \[2, 2, box, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\], climb on\])
- plan(5, \[1, 1, box, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\], climb on\])
- plan(5, \[3, 3, box, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\], climb on\])
- plan(5, \[1, 1, box, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\], climb on\])
- plan(5, \[2, 2, box, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\], climb on\])
- plan(5, \[2, 2, box, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\], climb on\])
- plan(5, \[3, 3, box, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\], climb on\])
- plan(5, \[1, 1, box, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\], climb on\])
- plan(5, \[2, 2, box, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\], climb on\])
- plan(5, \[2, 2, box, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\], climb on\])
- plan(5, \[3, 3, box, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\], climb on\])
- plan(5, \[1, 1, box, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\], climb on\])
- plan(5, \[3, 3, box, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\], climb on\])
- plan(5, \[1, 1, box, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\], climb on\])
- plan(5, \[2, 2, box, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\], climb on\])
- plan(5, \[1, 1, box, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\], climb on\])
- plan(5, \[2, 2, box, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\], climb on\])
- plan(5, \[1, 1, box, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\], climb on\])
- plan(5, \[2, 2, box, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\], climb on\])
- plan(5, \[3, 3, box, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\], climb on\])
- plan(5, \[3, 3, box, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\], climb on\])
- plan(5, \[3, 3, box, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\], climb on\])
- plan(5, \[3, 3, box, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\], climb on\])
- plan(5, \[3, 3, box, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\], climb on\])

### md:join(\[`all([['walk', 3], 'climb on'])`, `one('climb off')`\], ?V22)

- md:join(\[`all([['walk', 3], 'climb on'])`, `one('climb off')`\], \[\[walk, 3\], climb on, climb off\])

### md:list(\[\[walk, 3\], climb on\])

Yes.

### md:join(\[`one('climb off')`\], ?W22)

- md:join(\[`one('climb off')`\], \[climb off\])

### md:append(\[\[walk, 3\], climb on\], \[climb off\], ?X22)

- md:append(\[\[walk, 3\], climb on\], \[climb off\], \[\[walk, 3\], climb on, climb off\])

### md:append(\[climb on\], \[climb off\], ?Y22)

- md:append(\[climb on\], \[climb off\], \[climb on, climb off\])

### md:append("\[\]", \[climb off\], ?Z22)

- md:append("\[\]", \[climb off\], \[climb off\])

### md:join(\[`all([['walk', 3], ['push', 1], 'climb on'])`, `one('climb off')`\], ?V22)

- md:join(\[`all([['walk', 3], ['push', 1], 'climb on'])`, `one('climb off')`\], \[\[walk, 3\], \[push, 1\], climb on, climb off\])

### md:list(\[\[walk, 3\], \[push, 1\], climb on\])

Yes.

### md:append(\[\[walk, 3\], \[push, 1\], climb on\], \[climb off\], ?A23)

- md:append(\[\[walk, 3\], \[push, 1\], climb on\], \[climb off\], \[\[walk, 3\], \[push, 1\], climb on, climb off\])

### md:append(\[\[push, 1\], climb on\], \[climb off\], ?B23)

- md:append(\[\[push, 1\], climb on\], \[climb off\], \[\[push, 1\], climb on, climb off\])

### md:join(\[`all([['walk', 3], ['push', 2], 'climb on'])`, `one('climb off')`\], ?V22)

- md:join(\[`all([['walk', 3], ['push', 2], 'climb on'])`, `one('climb off')`\], \[\[walk, 3\], \[push, 2\], climb on, climb off\])

### md:list(\[\[walk, 3\], \[push, 2\], climb on\])

Yes.

### md:append(\[\[walk, 3\], \[push, 2\], climb on\], \[climb off\], ?C23)

- md:append(\[\[walk, 3\], \[push, 2\], climb on\], \[climb off\], \[\[walk, 3\], \[push, 2\], climb on, climb off\])

### md:append(\[\[push, 2\], climb on\], \[climb off\], ?D23)

- md:append(\[\[push, 2\], climb on\], \[climb off\], \[\[push, 2\], climb on, climb off\])

### md:join(\[`all([['walk', 3], ['push', 1], 'climb on', 'grab'])`, `one('climb off')`\], ?V22)

- md:join(\[`all([['walk', 3], ['push', 1], 'climb on', 'grab'])`, `one('climb off')`\], \[\[walk, 3\], \[push, 1\], climb on, grab, climb off\])

### md:list(\[\[walk, 3\], \[push, 1\], climb on, grab\])

Yes.

### md:append(\[\[walk, 3\], \[push, 1\], climb on, grab\], \[climb off\], ?E23)

- md:append(\[\[walk, 3\], \[push, 1\], climb on, grab\], \[climb off\], \[\[walk, 3\], \[push, 1\], climb on, grab, climb off\])

### md:append(\[\[push, 1\], climb on, grab\], \[climb off\], ?F23)

- md:append(\[\[push, 1\], climb on, grab\], \[climb off\], \[\[push, 1\], climb on, grab, climb off\])

### md:append(\[climb on, grab\], \[climb off\], ?G23)

- md:append(\[climb on, grab\], \[climb off\], \[climb on, grab, climb off\])

### md:append(\[grab\], \[climb off\], ?H23)

- md:append(\[grab\], \[climb off\], \[grab, climb off\])

### md:join(\[`all([['walk', 3], 'climb on', 'climb off', 'climb on'])`, `one('climb off')`\], ?V22)

- md:join(\[`all([['walk', 3], 'climb on', 'climb off', 'climb on'])`, `one('climb off')`\], \[\[walk, 3\], climb on, climb off, climb on, climb off\])

### md:list(\[\[walk, 3\], climb on, climb off, climb on\])

Yes.

### md:append(\[\[walk, 3\], climb on, climb off, climb on\], \[climb off\], ?I23)

- md:append(\[\[walk, 3\], climb on, climb off, climb on\], \[climb off\], \[\[walk, 3\], climb on, climb off, climb on, climb off\])

### md:append(\[climb on, climb off, climb on\], \[climb off\], ?J23)

- md:append(\[climb on, climb off, climb on\], \[climb off\], \[climb on, climb off, climb on, climb off\])

### md:append(\[climb off, climb on\], \[climb off\], ?K23)

- md:append(\[climb off, climb on\], \[climb off\], \[climb off, climb on, climb off\])

### md:join(\[`all([['walk', 1], ['walk', 3], 'climb on'])`, `one('climb off')`\], ?V22)

- md:join(\[`all([['walk', 1], ['walk', 3], 'climb on'])`, `one('climb off')`\], \[\[walk, 1\], \[walk, 3\], climb on, climb off\])

### md:list(\[\[walk, 1\], \[walk, 3\], climb on\])

Yes.

### md:append(\[\[walk, 1\], \[walk, 3\], climb on\], \[climb off\], ?L23)

- md:append(\[\[walk, 1\], \[walk, 3\], climb on\], \[climb off\], \[\[walk, 1\], \[walk, 3\], climb on, climb off\])

### md:join(\[`all([['walk', 3], ['push', 1], ['push', 2], 'climb on'])`, `one('climb off')`\], ?V22)

- md:join(\[`all([['walk', 3], ['push', 1], ['push', 2], 'climb on'])`, `one('climb off')`\], \[\[walk, 3\], \[push, 1\], \[push, 2\], climb on, climb off\])

### md:list(\[\[walk, 3\], \[push, 1\], \[push, 2\], climb on\])

Yes.

### md:append(\[\[walk, 3\], \[push, 1\], \[push, 2\], climb on\], \[climb off\], ?M23)

- md:append(\[\[walk, 3\], \[push, 1\], \[push, 2\], climb on\], \[climb off\], \[\[walk, 3\], \[push, 1\], \[push, 2\], climb on, climb off\])

### md:append(\[\[push, 1\], \[push, 2\], climb on\], \[climb off\], ?N23)

- md:append(\[\[push, 1\], \[push, 2\], climb on\], \[climb off\], \[\[push, 1\], \[push, 2\], climb on, climb off\])

### md:join(\[`all([['walk', 3], ['push', 1], ['push', 3], 'climb on'])`, `one('climb off')`\], ?V22)

- md:join(\[`all([['walk', 3], ['push', 1], ['push', 3], 'climb on'])`, `one('climb off')`\], \[\[walk, 3\], \[push, 1\], \[push, 3\], climb on, climb off\])

### md:list(\[\[walk, 3\], \[push, 1\], \[push, 3\], climb on\])

Yes.

### md:append(\[\[walk, 3\], \[push, 1\], \[push, 3\], climb on\], \[climb off\], ?O23)

- md:append(\[\[walk, 3\], \[push, 1\], \[push, 3\], climb on\], \[climb off\], \[\[walk, 3\], \[push, 1\], \[push, 3\], climb on, climb off\])

### md:append(\[\[push, 1\], \[push, 3\], climb on\], \[climb off\], ?P23)

- md:append(\[\[push, 1\], \[push, 3\], climb on\], \[climb off\], \[\[push, 1\], \[push, 3\], climb on, climb off\])

### md:append(\[\[push, 3\], climb on\], \[climb off\], ?Q23)

- md:append(\[\[push, 3\], climb on\], \[climb off\], \[\[push, 3\], climb on, climb off\])

### md:join(\[`all([['walk', 3], ['push', 2], ['push', 1], 'climb on'])`, `one('climb off')`\], ?V22)

- md:join(\[`all([['walk', 3], ['push', 2], ['push', 1], 'climb on'])`, `one('climb off')`\], \[\[walk, 3\], \[push, 2\], \[push, 1\], climb on, climb off\])

### md:list(\[\[walk, 3\], \[push, 2\], \[push, 1\], climb on\])

Yes.

### md:append(\[\[walk, 3\], \[push, 2\], \[push, 1\], climb on\], \[climb off\], ?R23)

- md:append(\[\[walk, 3\], \[push, 2\], \[push, 1\], climb on\], \[climb off\], \[\[walk, 3\], \[push, 2\], \[push, 1\], climb on, climb off\])

### md:append(\[\[push, 2\], \[push, 1\], climb on\], \[climb off\], ?S23)

- md:append(\[\[push, 2\], \[push, 1\], climb on\], \[climb off\], \[\[push, 2\], \[push, 1\], climb on, climb off\])

### md:join(\[`all([['walk', 3], ['push', 2], ['push', 3], 'climb on'])`, `one('climb off')`\], ?V22)

- md:join(\[`all([['walk', 3], ['push', 2], ['push', 3], 'climb on'])`, `one('climb off')`\], \[\[walk, 3\], \[push, 2\], \[push, 3\], climb on, climb off\])

### md:list(\[\[walk, 3\], \[push, 2\], \[push, 3\], climb on\])

Yes.

### md:append(\[\[walk, 3\], \[push, 2\], \[push, 3\], climb on\], \[climb off\], ?T23)

- md:append(\[\[walk, 3\], \[push, 2\], \[push, 3\], climb on\], \[climb off\], \[\[walk, 3\], \[push, 2\], \[push, 3\], climb on, climb off\])

### md:append(\[\[push, 2\], \[push, 3\], climb on\], \[climb off\], ?U23)

- md:append(\[\[push, 2\], \[push, 3\], climb on\], \[climb off\], \[\[push, 2\], \[push, 3\], climb on, climb off\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['push', 1], 'climb on'])`, `one('climb off')`\], ?V22)

- md:join(\[`all([['walk', 1], ['walk', 3], ['push', 1], 'climb on'])`, `one('climb off')`\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on, climb off\])

### md:list(\[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on\])

Yes.

### md:append(\[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on\], \[climb off\], ?V23)

- md:append(\[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on\], \[climb off\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on, climb off\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['push', 2], 'climb on'])`, `one('climb off')`\], ?V22)

- md:join(\[`all([['walk', 1], ['walk', 3], ['push', 2], 'climb on'])`, `one('climb off')`\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], climb on, climb off\])

### md:list(\[\[walk, 1\], \[walk, 3\], \[push, 2\], climb on\])

Yes.

### md:append(\[\[walk, 1\], \[walk, 3\], \[push, 2\], climb on\], \[climb off\], ?W23)

- md:append(\[\[walk, 1\], \[walk, 3\], \[push, 2\], climb on\], \[climb off\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], climb on, climb off\])

### md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 3], 'climb on'])`, `one('climb off')`\], ?V22)

- md:join(\[`all([['walk', 1], ['walk', 2], ['walk', 3], 'climb on'])`, `one('climb off')`\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], climb on, climb off\])

### md:list(\[\[walk, 1\], \[walk, 2\], \[walk, 3\], climb on\])

Yes.

### md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 3\], climb on\], \[climb off\], ?X23)

- md:append(\[\[walk, 1\], \[walk, 2\], \[walk, 3\], climb on\], \[climb off\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], climb on, climb off\])

### md:append(\[\[walk, 2\], \[walk, 3\], climb on\], \[climb off\], ?Y23)

- md:append(\[\[walk, 2\], \[walk, 3\], climb on\], \[climb off\], \[\[walk, 2\], \[walk, 3\], climb on, climb off\])

### md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 3], 'climb on'])`, `one('climb off')`\], ?V22)

- md:join(\[`all([['walk', 3], ['walk', 1], ['walk', 3], 'climb on'])`, `one('climb off')`\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], climb on, climb off\])

### md:list(\[\[walk, 3\], \[walk, 1\], \[walk, 3\], climb on\])

Yes.

### md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 3\], climb on\], \[climb off\], ?Z23)

- md:append(\[\[walk, 3\], \[walk, 1\], \[walk, 3\], climb on\], \[climb off\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], climb on, climb off\])

### md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 3], 'climb on'])`, `one('climb off')`\], ?V22)

- md:join(\[`all([['walk', 3], ['walk', 2], ['walk', 3], 'climb on'])`, `one('climb off')`\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], climb on, climb off\])

### md:list(\[\[walk, 3\], \[walk, 2\], \[walk, 3\], climb on\])

Yes.

### md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 3\], climb on\], \[climb off\], ?A24)

- md:append(\[\[walk, 3\], \[walk, 2\], \[walk, 3\], climb on\], \[climb off\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], climb on, climb off\])

### plan(?B24, \[?C24, ?C24, box, nothing\], ?D24)

- plan(2, \[3, 3, box, nothing\], \[\[walk, 3\], climb on\])
- plan(3, \[1, 1, box, nothing\], \[\[walk, 3\], \[push, 1\], climb on\])
- plan(3, \[2, 2, box, nothing\], \[\[walk, 3\], \[push, 2\], climb on\])
- plan(4, \[3, 3, box, nothing\], \[\[walk, 3\], climb on, climb off, climb on\])
- plan(5, \[1, 1, box, nothing\], \[\[walk, 3\], \[push, 1\], climb on, climb off, climb on\])
- plan(5, \[2, 2, box, nothing\], \[\[walk, 3\], \[push, 2\], climb on, climb off, climb on\])
- plan(3, \[3, 3, box, nothing\], \[\[walk, 1\], \[walk, 3\], climb on\])
- plan(4, \[2, 2, box, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], climb on\])
- plan(4, \[3, 3, box, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], climb on\])
- plan(4, \[1, 1, box, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], climb on\])
- plan(4, \[3, 3, box, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], climb on\])
- plan(5, \[1, 1, box, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 1\], climb on\])
- plan(5, \[2, 2, box, nothing\], \[\[walk, 3\], climb on, climb off, \[push, 2\], climb on\])
- plan(4, \[1, 1, box, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on\])
- plan(4, \[2, 2, box, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], climb on\])
- plan(5, \[3, 3, box, nothing\], \[\[walk, 1\], \[walk, 3\], climb on, climb off, climb on\])
- plan(4, \[3, 3, box, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], climb on\])
- plan(4, \[3, 3, box, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], climb on\])
- plan(4, \[3, 3, box, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], climb on\])
- plan(5, \[1, 1, box, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 2\], \[walk, 1\], climb on\])
- plan(5, \[1, 1, box, nothing\], \[\[walk, 3\], \[push, 1\], \[walk, 3\], \[walk, 1\], climb on\])
- plan(5, \[2, 2, box, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 1\], \[walk, 2\], climb on\])
- plan(5, \[2, 2, box, nothing\], \[\[walk, 3\], \[push, 2\], \[walk, 3\], \[walk, 2\], climb on\])
- plan(5, \[1, 1, box, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 1\], climb on\])
- plan(5, \[3, 3, box, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 2\], \[push, 3\], climb on\])
- plan(5, \[1, 1, box, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 1\], climb on\])
- plan(5, \[2, 2, box, nothing\], \[\[walk, 3\], \[push, 1\], \[push, 3\], \[push, 2\], climb on\])
- plan(5, \[2, 2, box, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 2\], climb on\])
- plan(5, \[3, 3, box, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 1\], \[push, 3\], climb on\])
- plan(5, \[1, 1, box, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 1\], climb on\])
- plan(5, \[2, 2, box, nothing\], \[\[walk, 3\], \[push, 2\], \[push, 3\], \[push, 2\], climb on\])
- plan(5, \[2, 2, box, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 2\], climb on\])
- plan(5, \[3, 3, box, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], \[push, 3\], climb on\])
- plan(5, \[1, 1, box, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 1\], climb on\])
- plan(5, \[3, 3, box, nothing\], \[\[walk, 1\], \[walk, 3\], \[push, 2\], \[push, 3\], climb on\])
- plan(5, \[1, 1, box, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 1\], climb on\])
- plan(5, \[2, 2, box, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 3\], \[push, 2\], climb on\])
- plan(5, \[1, 1, box, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 1\], climb on\])
- plan(5, \[2, 2, box, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 3\], \[push, 2\], climb on\])
- plan(5, \[1, 1, box, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 1\], climb on\])
- plan(5, \[2, 2, box, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 3\], \[push, 2\], climb on\])
- plan(5, \[3, 3, box, nothing\], \[\[walk, 1\], \[walk, 2\], \[walk, 1\], \[walk, 3\], climb on\])
- plan(5, \[3, 3, box, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 1\], \[walk, 3\], climb on\])
- plan(5, \[3, 3, box, nothing\], \[\[walk, 1\], \[walk, 3\], \[walk, 2\], \[walk, 3\], climb on\])
- plan(5, \[3, 3, box, nothing\], \[\[walk, 3\], \[walk, 1\], \[walk, 2\], \[walk, 3\], climb on\])
- plan(5, \[3, 3, box, nothing\], \[\[walk, 3\], \[walk, 2\], \[walk, 1\], \[walk, 3\], climb on\])

### md:join(\[`all([['walk', 3], ['push', 1], 'climb on'])`, `one('grab')`\], ?E24)

- md:join(\[`all([['walk', 3], ['push', 1], 'climb on'])`, `one('grab')`\], \[\[walk, 3\], \[push, 1\], climb on, grab\])

### md:join(\[`one('grab')`\], ?F24)

- md:join(\[`one('grab')`\], \[grab\])

### md:append(\[\[walk, 3\], \[push, 1\], climb on\], \[grab\], ?G24)

- md:append(\[\[walk, 3\], \[push, 1\], climb on\], \[grab\], \[\[walk, 3\], \[push, 1\], climb on, grab\])

### md:append(\[\[push, 1\], climb on\], \[grab\], ?H24)

- md:append(\[\[push, 1\], climb on\], \[grab\], \[\[push, 1\], climb on, grab\])

### md:append(\[climb on\], \[grab\], ?I24)

- md:append(\[climb on\], \[grab\], \[climb on, grab\])

### md:append("\[\]", \[grab\], ?J24)

- md:append("\[\]", \[grab\], \[grab\])

### md:join(\[`all([['walk', 3], ['push', 2], ['push', 1], 'climb on'])`, `one('grab')`\], ?E24)

- md:join(\[`all([['walk', 3], ['push', 2], ['push', 1], 'climb on'])`, `one('grab')`\], \[\[walk, 3\], \[push, 2\], \[push, 1\], climb on, grab\])

### md:append(\[\[walk, 3\], \[push, 2\], \[push, 1\], climb on\], \[grab\], ?K24)

- md:append(\[\[walk, 3\], \[push, 2\], \[push, 1\], climb on\], \[grab\], \[\[walk, 3\], \[push, 2\], \[push, 1\], climb on, grab\])

### md:append(\[\[push, 2\], \[push, 1\], climb on\], \[grab\], ?L24)

- md:append(\[\[push, 2\], \[push, 1\], climb on\], \[grab\], \[\[push, 2\], \[push, 1\], climb on, grab\])

### md:join(\[`all([['walk', 1], ['walk', 3], ['push', 1], 'climb on'])`, `one('grab')`\], ?E24)

- md:join(\[`all([['walk', 1], ['walk', 3], ['push', 1], 'climb on'])`, `one('grab')`\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on, grab\])

### md:append(\[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on\], \[grab\], ?M24)

- md:append(\[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on\], \[grab\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on, grab\])

### check 1 holds(?N24)

- check 1 holds(\[\[walk, 3\], \[push, 1\], climb on, grab\])
- check 1 holds(\[\[walk, 3\], \[push, 1\], climb on, grab, climb off\])
- check 1 holds(\[\[walk, 3\], \[push, 2\], \[push, 1\], climb on, grab\])
- check 1 holds(\[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on, grab\])

### md:in(\[push, 1\], \[\[walk, 3\], \[push, 1\], climb on, grab\])

Yes.

### md:member(\[push, 1\], \[\[walk, 3\], \[push, 1\], climb on, grab\])

Yes.

### md:member(\[push, 1\], \[\[push, 1\], climb on, grab\])

Yes.

### md:member(\[push, 1\], \[climb on, grab\])

No.

### md:member(\[push, 1\], \[grab\])

No.

### md:member(\[push, 1\], "\[\]")

No.

### md:in(climb on, \[\[walk, 3\], \[push, 1\], climb on, grab\])

Yes.

### md:member(climb on, \[\[walk, 3\], \[push, 1\], climb on, grab\])

Yes.

### md:member(climb on, \[\[push, 1\], climb on, grab\])

Yes.

### md:member(climb on, \[climb on, grab\])

Yes.

### md:member(climb on, \[grab\])

No.

### md:member(climb on, "\[\]")

No.

### md:in(grab, \[\[walk, 3\], \[push, 1\], climb on, grab\])

Yes.

### md:member(grab, \[\[walk, 3\], \[push, 1\], climb on, grab\])

Yes.

### md:member(grab, \[\[push, 1\], climb on, grab\])

Yes.

### md:member(grab, \[climb on, grab\])

Yes.

### md:member(grab, \[grab\])

Yes.

### md:member(grab, "\[\]")

No.

### md:length(\[\[walk, 3\], \[push, 1\], climb on, grab\], ?O24)

- md:length(\[\[walk, 3\], \[push, 1\], climb on, grab\], 4)

### md:in(\[push, 1\], \[\[walk, 3\], \[push, 1\], climb on, grab, climb off\])

Yes.

### md:list(\[\[walk, 3\], \[push, 1\], climb on, grab, climb off\])

Yes.

### md:member(\[push, 1\], \[\[walk, 3\], \[push, 1\], climb on, grab, climb off\])

Yes.

### md:member(\[push, 1\], \[\[push, 1\], climb on, grab, climb off\])

Yes.

### md:member(\[push, 1\], \[climb on, grab, climb off\])

No.

### md:member(\[push, 1\], \[grab, climb off\])

No.

### md:member(\[push, 1\], \[climb off\])

No.

### md:in(climb on, \[\[walk, 3\], \[push, 1\], climb on, grab, climb off\])

Yes.

### md:member(climb on, \[\[walk, 3\], \[push, 1\], climb on, grab, climb off\])

Yes.

### md:member(climb on, \[\[push, 1\], climb on, grab, climb off\])

Yes.

### md:member(climb on, \[climb on, grab, climb off\])

Yes.

### md:member(climb on, \[grab, climb off\])

No.

### md:member(climb on, \[climb off\])

No.

### md:in(grab, \[\[walk, 3\], \[push, 1\], climb on, grab, climb off\])

Yes.

### md:member(grab, \[\[walk, 3\], \[push, 1\], climb on, grab, climb off\])

Yes.

### md:member(grab, \[\[push, 1\], climb on, grab, climb off\])

Yes.

### md:member(grab, \[climb on, grab, climb off\])

Yes.

### md:member(grab, \[grab, climb off\])

Yes.

### md:member(grab, \[climb off\])

No.

### md:length(\[\[walk, 3\], \[push, 1\], climb on, grab, climb off\], ?O24)

- md:length(\[\[walk, 3\], \[push, 1\], climb on, grab, climb off\], 5)

### md:in(\[push, 1\], \[\[walk, 3\], \[push, 2\], \[push, 1\], climb on, grab\])

Yes.

### md:list(\[\[walk, 3\], \[push, 2\], \[push, 1\], climb on, grab\])

Yes.

### md:member(\[push, 1\], \[\[walk, 3\], \[push, 2\], \[push, 1\], climb on, grab\])

Yes.

### md:member(\[push, 1\], \[\[push, 2\], \[push, 1\], climb on, grab\])

Yes.

### md:in(climb on, \[\[walk, 3\], \[push, 2\], \[push, 1\], climb on, grab\])

Yes.

### md:member(climb on, \[\[walk, 3\], \[push, 2\], \[push, 1\], climb on, grab\])

Yes.

### md:member(climb on, \[\[push, 2\], \[push, 1\], climb on, grab\])

Yes.

### md:in(grab, \[\[walk, 3\], \[push, 2\], \[push, 1\], climb on, grab\])

Yes.

### md:member(grab, \[\[walk, 3\], \[push, 2\], \[push, 1\], climb on, grab\])

Yes.

### md:member(grab, \[\[push, 2\], \[push, 1\], climb on, grab\])

Yes.

### md:length(\[\[walk, 3\], \[push, 2\], \[push, 1\], climb on, grab\], ?O24)

- md:length(\[\[walk, 3\], \[push, 2\], \[push, 1\], climb on, grab\], 5)

### md:in(\[push, 1\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on, grab\])

Yes.

### md:list(\[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on, grab\])

Yes.

### md:member(\[push, 1\], \[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on, grab\])

Yes.

### md:in(climb on, \[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on, grab\])

Yes.

### md:member(climb on, \[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on, grab\])

Yes.

### md:in(grab, \[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on, grab\])

Yes.

### md:member(grab, \[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on, grab\])

Yes.

### md:length(\[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on, grab\], ?O24)

- md:length(\[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on, grab\], 5)

### check 1 fails(?P24)

No answers.

### check 1 holds(\[\[walk, 3\], \[push, 1\], climb on, grab\])

Yes.

### check 1 holds(\[\[walk, 3\], \[push, 1\], climb on, grab, climb off\])

Yes.

### check 1 holds(\[\[walk, 3\], \[push, 2\], \[push, 1\], climb on, grab\])

Yes.

### check 1 holds(\[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on, grab\])

Yes.

### success(\[\[walk, 3\], \[push, 1\], climb on, grab\])

Yes.

### success(\[\[walk, 3\], \[push, 1\], climb on, grab, climb off\])

Yes.

### success(\[\[walk, 3\], \[push, 2\], \[push, 1\], climb on, grab\])

Yes.

### success(\[\[walk, 1\], \[walk, 3\], \[push, 1\], climb on, grab\])

Yes.

### success(\[\[walk, 1\], grab\])

No.

### success(\[\[walk, 2\], \[walk, 3\], \[push, 1\], climb on, grab\])

No.

### success(\[\[walk, 3\], \[push, 1\], \[push, 1\], climb on, grab\])

No.
