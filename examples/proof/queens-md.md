# Proof in Logic Markdown

## Answers

### first(?columns)

- first(\[1, 5, 8, 6, 3, 7, 2, 4\])

### solutions(?number)

- solutions(4)

## Check results

### solution(?columns)

- [x] solution(\[1, 5, 8, 6, 3, 7, 2, 4\])
- [x] solution(\[1, 6, 8, 3, 7, 4, 2, 5\])
- [x] solution(\[1, 7, 4, 6, 8, 2, 5, 3\])
- [x] solution(\[1, 7, 5, 8, 2, 4, 6, 3\])

## Steps

### question 1(\[1, 5, 8, 6, 3, 7, 2, 4\])

Clause 21, line 99:

?columns = \[1, 5, 8, 6, 3, 7, 2, 4\]

- first(\[1, 5, 8, 6, 3, 7, 2, 4\])

### first(\[1, 5, 8, 6, 3, 7, 2, 4\])

Clause 13, line 51:

?b = 5, ?c = 8, ?d = 6, ?e = 3, ?f = 7, ?g = 2, ?h = 4

- solution(\[1, 5, 8, 6, 3, 7, 2, 4\])
- not later(5)

### solution(\[1, 5, 8, 6, 3, 7, 2, 4\])

Clause 11, line 41:

?columns = \[1, 5, 8, 6, 3, 7, 2, 4\], ?ups = \[12, 9, 13, 8, 10, 11, 7, 2\], ?downs = \[4, 5, -1, 2, -2, -5, -3, 0\]

- board(8, \[1, 5, 8, 6, 3, 7, 2, 4\], \[12, 9, 13, 8, 10, 11, 7, 2\], \[4, 5, -1, 2, -2, -5, -3, 0\])

### board(8, \[1, 5, 8, 6, 3, 7, 2, 4\], \[12, 9, 13, 8, 10, 11, 7, 2\], \[4, 5, -1, 2, -2, -5, -3, 0\])

Clause 10, line 29:

?n = 7, ?columns = \[1, 5, 8, 6, 3, 7, 2\], ?ups = \[9, 13, 8, 10, 11, 7, 2\], ?downs = \[5, -1, 2, -2, -5, -3, 0\], ?column = 4, ?row = 8, ?up = 12, ?down = 4, `Joined0` = \[1, 5, 8, 6, 3, 7, 2, 4\]

- board(7, \[1, 5, 8, 6, 3, 7, 2\], \[9, 13, 8, 10, 11, 7, 2\], \[5, -1, 2, -2, -5, -3, 0\])
- column(4)
- ?n must be a whole number, because it counts
- 4 not in \[1, 5, 8, 6, 3, 7, 2\]
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- ?column must be a number
- 12 = 8 + 4
- 12 not in \[9, 13, 8, 10, 11, 7, 2\]
- 4 = 8 - 4
- 4 not in \[5, -1, 2, -2, -5, -3, 0\]
- \[1, 5, 8, 6, 3, 7, 2, 4\] = (...\[1, 5, 8, 6, 3, 7, 2\], 4)

### board(7, \[1, 5, 8, 6, 3, 7, 2\], \[9, 13, 8, 10, 11, 7, 2\], \[5, -1, 2, -2, -5, -3, 0\])

Clause 10, line 29:

?n = 6, ?columns = \[1, 5, 8, 6, 3, 7\], ?ups = \[13, 8, 10, 11, 7, 2\], ?downs = \[-1, 2, -2, -5, -3, 0\], ?column = 2, ?row = 7, ?up = 9, ?down = 5, `Joined0` = \[1, 5, 8, 6, 3, 7, 2\]

- board(6, \[1, 5, 8, 6, 3, 7\], \[13, 8, 10, 11, 7, 2\], \[-1, 2, -2, -5, -3, 0\])
- column(2)
- ?n must be a whole number, because it counts
- 2 not in \[1, 5, 8, 6, 3, 7\]
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8
- ?column must be a number
- 9 = 7 + 2
- 9 not in \[13, 8, 10, 11, 7, 2\]
- 5 = 7 - 2
- 5 not in \[-1, 2, -2, -5, -3, 0\]
- \[1, 5, 8, 6, 3, 7, 2\] = (...\[1, 5, 8, 6, 3, 7\], 2)

### board(6, \[1, 5, 8, 6, 3, 7\], \[13, 8, 10, 11, 7, 2\], \[-1, 2, -2, -5, -3, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 5, 8, 6, 3\], ?ups = \[8, 10, 11, 7, 2\], ?downs = \[2, -2, -5, -3, 0\], ?column = 7, ?row = 6, ?up = 13, ?down = -1, `Joined0` = \[1, 5, 8, 6, 3, 7\]

- board(5, \[1, 5, 8, 6, 3\], \[8, 10, 11, 7, 2\], \[2, -2, -5, -3, 0\])
- column(7)
- ?n must be a whole number, because it counts
- 7 not in \[1, 5, 8, 6, 3\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 13 = 6 + 7
- 13 not in \[8, 10, 11, 7, 2\]
- -1 = 6 - 7
- -1 not in \[2, -2, -5, -3, 0\]
- \[1, 5, 8, 6, 3, 7\] = (...\[1, 5, 8, 6, 3\], 7)

### board(5, \[1, 5, 8, 6, 3\], \[8, 10, 11, 7, 2\], \[2, -2, -5, -3, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 5, 8, 6\], ?ups = \[10, 11, 7, 2\], ?downs = \[-2, -5, -3, 0\], ?column = 3, ?row = 5, ?up = 8, ?down = 2, `Joined0` = \[1, 5, 8, 6, 3\]

- board(4, \[1, 5, 8, 6\], \[10, 11, 7, 2\], \[-2, -5, -3, 0\])
- column(3)
- ?n must be a whole number, because it counts
- 3 not in \[1, 5, 8, 6\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 8 = 5 + 3
- 8 not in \[10, 11, 7, 2\]
- 2 = 5 - 3
- 2 not in \[-2, -5, -3, 0\]
- \[1, 5, 8, 6, 3\] = (...\[1, 5, 8, 6\], 3)

### board(4, \[1, 5, 8, 6\], \[10, 11, 7, 2\], \[-2, -5, -3, 0\])

Clause 10, line 29:

?n = 3, ?columns = \[1, 5, 8\], ?ups = \[11, 7, 2\], ?downs = \[-5, -3, 0\], ?column = 6, ?row = 4, ?up = 10, ?down = -2, `Joined0` = \[1, 5, 8, 6\]

- board(3, \[1, 5, 8\], \[11, 7, 2\], \[-5, -3, 0\])
- column(6)
- ?n must be a whole number, because it counts
- 6 not in \[1, 5, 8\]
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- ?column must be a number
- 10 = 4 + 6
- 10 not in \[11, 7, 2\]
- -2 = 4 - 6
- -2 not in \[-5, -3, 0\]
- \[1, 5, 8, 6\] = (...\[1, 5, 8\], 6)

### board(3, \[1, 5, 8\], \[11, 7, 2\], \[-5, -3, 0\])

Clause 10, line 29:

?n = 2, ?columns = \[1, 5\], ?ups = \[7, 2\], ?downs = \[-3, 0\], ?column = 8, ?row = 3, ?up = 11, ?down = -5, `Joined0` = \[1, 5, 8\]

- board(2, \[1, 5\], \[7, 2\], \[-3, 0\])
- column(8)
- ?n must be a whole number, because it counts
- 8 not in \[1, 5\]
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 8
- ?column must be a number
- 11 = 3 + 8
- 11 not in \[7, 2\]
- -5 = 3 - 8
- -5 not in \[-3, 0\]
- \[1, 5, 8\] = (...\[1, 5\], 8)

### board(2, \[1, 5\], \[7, 2\], \[-3, 0\])

Clause 10, line 29:

?n = 1, ?columns = \[1\], ?ups = \[2\], ?downs = \[0\], ?column = 5, ?row = 2, ?up = 7, ?down = -3, `Joined0` = \[1, 5\]

- board(1, \[1\], \[2\], \[0\])
- column(5)
- ?n must be a whole number, because it counts
- 5 not in \[1\]
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 8
- ?column must be a number
- 7 = 2 + 5
- 7 not in \[2\]
- -3 = 2 - 5
- -3 not in \[0\]
- \[1, 5\] = (...\[1\], 5)

### board(1, \[1\], \[2\], \[0\])

Clause 9, line 25:

- column(1)

### solution(\[1, 6, 8, 3, 7, 4, 2, 5\])

Clause 11, line 41:

?columns = \[1, 6, 8, 3, 7, 4, 2, 5\], ?ups = \[13, 9, 10, 12, 7, 11, 8, 2\], ?downs = \[3, 5, 2, -2, 1, -5, -4, 0\]

- board(8, \[1, 6, 8, 3, 7, 4, 2, 5\], \[13, 9, 10, 12, 7, 11, 8, 2\], \[3, 5, 2, -2, 1, -5, -4, 0\])

### board(8, \[1, 6, 8, 3, 7, 4, 2, 5\], \[13, 9, 10, 12, 7, 11, 8, 2\], \[3, 5, 2, -2, 1, -5, -4, 0\])

Clause 10, line 29:

?n = 7, ?columns = \[1, 6, 8, 3, 7, 4, 2\], ?ups = \[9, 10, 12, 7, 11, 8, 2\], ?downs = \[5, 2, -2, 1, -5, -4, 0\], ?column = 5, ?row = 8, ?up = 13, ?down = 3, `Joined0` = \[1, 6, 8, 3, 7, 4, 2, 5\]

- board(7, \[1, 6, 8, 3, 7, 4, 2\], \[9, 10, 12, 7, 11, 8, 2\], \[5, 2, -2, 1, -5, -4, 0\])
- column(5)
- ?n must be a whole number, because it counts
- 5 not in \[1, 6, 8, 3, 7, 4, 2\]
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- ?column must be a number
- 13 = 8 + 5
- 13 not in \[9, 10, 12, 7, 11, 8, 2\]
- 3 = 8 - 5
- 3 not in \[5, 2, -2, 1, -5, -4, 0\]
- \[1, 6, 8, 3, 7, 4, 2, 5\] = (...\[1, 6, 8, 3, 7, 4, 2\], 5)

### board(7, \[1, 6, 8, 3, 7, 4, 2\], \[9, 10, 12, 7, 11, 8, 2\], \[5, 2, -2, 1, -5, -4, 0\])

Clause 10, line 29:

?n = 6, ?columns = \[1, 6, 8, 3, 7, 4\], ?ups = \[10, 12, 7, 11, 8, 2\], ?downs = \[2, -2, 1, -5, -4, 0\], ?column = 2, ?row = 7, ?up = 9, ?down = 5, `Joined0` = \[1, 6, 8, 3, 7, 4, 2\]

- board(6, \[1, 6, 8, 3, 7, 4\], \[10, 12, 7, 11, 8, 2\], \[2, -2, 1, -5, -4, 0\])
- column(2)
- ?n must be a whole number, because it counts
- 2 not in \[1, 6, 8, 3, 7, 4\]
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8
- ?column must be a number
- 9 = 7 + 2
- 9 not in \[10, 12, 7, 11, 8, 2\]
- 5 = 7 - 2
- 5 not in \[2, -2, 1, -5, -4, 0\]
- \[1, 6, 8, 3, 7, 4, 2\] = (...\[1, 6, 8, 3, 7, 4\], 2)

### board(6, \[1, 6, 8, 3, 7, 4\], \[10, 12, 7, 11, 8, 2\], \[2, -2, 1, -5, -4, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 6, 8, 3, 7\], ?ups = \[12, 7, 11, 8, 2\], ?downs = \[-2, 1, -5, -4, 0\], ?column = 4, ?row = 6, ?up = 10, ?down = 2, `Joined0` = \[1, 6, 8, 3, 7, 4\]

- board(5, \[1, 6, 8, 3, 7\], \[12, 7, 11, 8, 2\], \[-2, 1, -5, -4, 0\])
- column(4)
- ?n must be a whole number, because it counts
- 4 not in \[1, 6, 8, 3, 7\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 10 = 6 + 4
- 10 not in \[12, 7, 11, 8, 2\]
- 2 = 6 - 4
- 2 not in \[-2, 1, -5, -4, 0\]
- \[1, 6, 8, 3, 7, 4\] = (...\[1, 6, 8, 3, 7\], 4)

### board(5, \[1, 6, 8, 3, 7\], \[12, 7, 11, 8, 2\], \[-2, 1, -5, -4, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 6, 8, 3\], ?ups = \[7, 11, 8, 2\], ?downs = \[1, -5, -4, 0\], ?column = 7, ?row = 5, ?up = 12, ?down = -2, `Joined0` = \[1, 6, 8, 3, 7\]

- board(4, \[1, 6, 8, 3\], \[7, 11, 8, 2\], \[1, -5, -4, 0\])
- column(7)
- ?n must be a whole number, because it counts
- 7 not in \[1, 6, 8, 3\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 12 = 5 + 7
- 12 not in \[7, 11, 8, 2\]
- -2 = 5 - 7
- -2 not in \[1, -5, -4, 0\]
- \[1, 6, 8, 3, 7\] = (...\[1, 6, 8, 3\], 7)

### board(4, \[1, 6, 8, 3\], \[7, 11, 8, 2\], \[1, -5, -4, 0\])

Clause 10, line 29:

?n = 3, ?columns = \[1, 6, 8\], ?ups = \[11, 8, 2\], ?downs = \[-5, -4, 0\], ?column = 3, ?row = 4, ?up = 7, ?down = 1, `Joined0` = \[1, 6, 8, 3\]

- board(3, \[1, 6, 8\], \[11, 8, 2\], \[-5, -4, 0\])
- column(3)
- ?n must be a whole number, because it counts
- 3 not in \[1, 6, 8\]
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- ?column must be a number
- 7 = 4 + 3
- 7 not in \[11, 8, 2\]
- 1 = 4 - 3
- 1 not in \[-5, -4, 0\]
- \[1, 6, 8, 3\] = (...\[1, 6, 8\], 3)

### board(3, \[1, 6, 8\], \[11, 8, 2\], \[-5, -4, 0\])

Clause 10, line 29:

?n = 2, ?columns = \[1, 6\], ?ups = \[8, 2\], ?downs = \[-4, 0\], ?column = 8, ?row = 3, ?up = 11, ?down = -5, `Joined0` = \[1, 6, 8\]

- board(2, \[1, 6\], \[8, 2\], \[-4, 0\])
- column(8)
- ?n must be a whole number, because it counts
- 8 not in \[1, 6\]
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 8
- ?column must be a number
- 11 = 3 + 8
- 11 not in \[8, 2\]
- -5 = 3 - 8
- -5 not in \[-4, 0\]
- \[1, 6, 8\] = (...\[1, 6\], 8)

### board(2, \[1, 6\], \[8, 2\], \[-4, 0\])

Clause 10, line 29:

?n = 1, ?columns = \[1\], ?ups = \[2\], ?downs = \[0\], ?column = 6, ?row = 2, ?up = 8, ?down = -4, `Joined0` = \[1, 6\]

- board(1, \[1\], \[2\], \[0\])
- column(6)
- ?n must be a whole number, because it counts
- 6 not in \[1\]
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 8
- ?column must be a number
- 8 = 2 + 6
- 8 not in \[2\]
- -4 = 2 - 6
- -4 not in \[0\]
- \[1, 6\] = (...\[1\], 6)

### solution(\[1, 7, 4, 6, 8, 2, 5, 3\])

Clause 11, line 41:

?columns = \[1, 7, 4, 6, 8, 2, 5, 3\], ?ups = \[11, 12, 8, 13, 10, 7, 9, 2\], ?downs = \[5, 2, 4, -3, -2, -1, -5, 0\]

- board(8, \[1, 7, 4, 6, 8, 2, 5, 3\], \[11, 12, 8, 13, 10, 7, 9, 2\], \[5, 2, 4, -3, -2, -1, -5, 0\])

### board(8, \[1, 7, 4, 6, 8, 2, 5, 3\], \[11, 12, 8, 13, 10, 7, 9, 2\], \[5, 2, 4, -3, -2, -1, -5, 0\])

Clause 10, line 29:

?n = 7, ?columns = \[1, 7, 4, 6, 8, 2, 5\], ?ups = \[12, 8, 13, 10, 7, 9, 2\], ?downs = \[2, 4, -3, -2, -1, -5, 0\], ?column = 3, ?row = 8, ?up = 11, ?down = 5, `Joined0` = \[1, 7, 4, 6, 8, 2, 5, 3\]

- board(7, \[1, 7, 4, 6, 8, 2, 5\], \[12, 8, 13, 10, 7, 9, 2\], \[2, 4, -3, -2, -1, -5, 0\])
- column(3)
- ?n must be a whole number, because it counts
- 3 not in \[1, 7, 4, 6, 8, 2, 5\]
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- ?column must be a number
- 11 = 8 + 3
- 11 not in \[12, 8, 13, 10, 7, 9, 2\]
- 5 = 8 - 3
- 5 not in \[2, 4, -3, -2, -1, -5, 0\]
- \[1, 7, 4, 6, 8, 2, 5, 3\] = (...\[1, 7, 4, 6, 8, 2, 5\], 3)

### board(7, \[1, 7, 4, 6, 8, 2, 5\], \[12, 8, 13, 10, 7, 9, 2\], \[2, 4, -3, -2, -1, -5, 0\])

Clause 10, line 29:

?n = 6, ?columns = \[1, 7, 4, 6, 8, 2\], ?ups = \[8, 13, 10, 7, 9, 2\], ?downs = \[4, -3, -2, -1, -5, 0\], ?column = 5, ?row = 7, ?up = 12, ?down = 2, `Joined0` = \[1, 7, 4, 6, 8, 2, 5\]

- board(6, \[1, 7, 4, 6, 8, 2\], \[8, 13, 10, 7, 9, 2\], \[4, -3, -2, -1, -5, 0\])
- column(5)
- ?n must be a whole number, because it counts
- 5 not in \[1, 7, 4, 6, 8, 2\]
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8
- ?column must be a number
- 12 = 7 + 5
- 12 not in \[8, 13, 10, 7, 9, 2\]
- 2 = 7 - 5
- 2 not in \[4, -3, -2, -1, -5, 0\]
- \[1, 7, 4, 6, 8, 2, 5\] = (...\[1, 7, 4, 6, 8, 2\], 5)

### board(6, \[1, 7, 4, 6, 8, 2\], \[8, 13, 10, 7, 9, 2\], \[4, -3, -2, -1, -5, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 7, 4, 6, 8\], ?ups = \[13, 10, 7, 9, 2\], ?downs = \[-3, -2, -1, -5, 0\], ?column = 2, ?row = 6, ?up = 8, ?down = 4, `Joined0` = \[1, 7, 4, 6, 8, 2\]

- board(5, \[1, 7, 4, 6, 8\], \[13, 10, 7, 9, 2\], \[-3, -2, -1, -5, 0\])
- column(2)
- ?n must be a whole number, because it counts
- 2 not in \[1, 7, 4, 6, 8\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 8 = 6 + 2
- 8 not in \[13, 10, 7, 9, 2\]
- 4 = 6 - 2
- 4 not in \[-3, -2, -1, -5, 0\]
- \[1, 7, 4, 6, 8, 2\] = (...\[1, 7, 4, 6, 8\], 2)

### board(5, \[1, 7, 4, 6, 8\], \[13, 10, 7, 9, 2\], \[-3, -2, -1, -5, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 7, 4, 6\], ?ups = \[10, 7, 9, 2\], ?downs = \[-2, -1, -5, 0\], ?column = 8, ?row = 5, ?up = 13, ?down = -3, `Joined0` = \[1, 7, 4, 6, 8\]

- board(4, \[1, 7, 4, 6\], \[10, 7, 9, 2\], \[-2, -1, -5, 0\])
- column(8)
- ?n must be a whole number, because it counts
- 8 not in \[1, 7, 4, 6\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 13 = 5 + 8
- 13 not in \[10, 7, 9, 2\]
- -3 = 5 - 8
- -3 not in \[-2, -1, -5, 0\]
- \[1, 7, 4, 6, 8\] = (...\[1, 7, 4, 6\], 8)

### board(4, \[1, 7, 4, 6\], \[10, 7, 9, 2\], \[-2, -1, -5, 0\])

Clause 10, line 29:

?n = 3, ?columns = \[1, 7, 4\], ?ups = \[7, 9, 2\], ?downs = \[-1, -5, 0\], ?column = 6, ?row = 4, ?up = 10, ?down = -2, `Joined0` = \[1, 7, 4, 6\]

- board(3, \[1, 7, 4\], \[7, 9, 2\], \[-1, -5, 0\])
- column(6)
- ?n must be a whole number, because it counts
- 6 not in \[1, 7, 4\]
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- ?column must be a number
- 10 = 4 + 6
- 10 not in \[7, 9, 2\]
- -2 = 4 - 6
- -2 not in \[-1, -5, 0\]
- \[1, 7, 4, 6\] = (...\[1, 7, 4\], 6)

### board(3, \[1, 7, 4\], \[7, 9, 2\], \[-1, -5, 0\])

Clause 10, line 29:

?n = 2, ?columns = \[1, 7\], ?ups = \[9, 2\], ?downs = \[-5, 0\], ?column = 4, ?row = 3, ?up = 7, ?down = -1, `Joined0` = \[1, 7, 4\]

- board(2, \[1, 7\], \[9, 2\], \[-5, 0\])
- column(4)
- ?n must be a whole number, because it counts
- 4 not in \[1, 7\]
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 8
- ?column must be a number
- 7 = 3 + 4
- 7 not in \[9, 2\]
- -1 = 3 - 4
- -1 not in \[-5, 0\]
- \[1, 7, 4\] = (...\[1, 7\], 4)

### board(2, \[1, 7\], \[9, 2\], \[-5, 0\])

Clause 10, line 29:

?n = 1, ?columns = \[1\], ?ups = \[2\], ?downs = \[0\], ?column = 7, ?row = 2, ?up = 9, ?down = -5, `Joined0` = \[1, 7\]

- board(1, \[1\], \[2\], \[0\])
- column(7)
- ?n must be a whole number, because it counts
- 7 not in \[1\]
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 8
- ?column must be a number
- 9 = 2 + 7
- 9 not in \[2\]
- -5 = 2 - 7
- -5 not in \[0\]
- \[1, 7\] = (...\[1\], 7)

### solution(\[1, 7, 5, 8, 2, 4, 6, 3\])

Clause 11, line 41:

?columns = \[1, 7, 5, 8, 2, 4, 6, 3\], ?ups = \[11, 13, 10, 7, 12, 8, 9, 2\], ?downs = \[5, 1, 2, 3, -4, -2, -5, 0\]

- board(8, \[1, 7, 5, 8, 2, 4, 6, 3\], \[11, 13, 10, 7, 12, 8, 9, 2\], \[5, 1, 2, 3, -4, -2, -5, 0\])

### board(8, \[1, 7, 5, 8, 2, 4, 6, 3\], \[11, 13, 10, 7, 12, 8, 9, 2\], \[5, 1, 2, 3, -4, -2, -5, 0\])

Clause 10, line 29:

?n = 7, ?columns = \[1, 7, 5, 8, 2, 4, 6\], ?ups = \[13, 10, 7, 12, 8, 9, 2\], ?downs = \[1, 2, 3, -4, -2, -5, 0\], ?column = 3, ?row = 8, ?up = 11, ?down = 5, `Joined0` = \[1, 7, 5, 8, 2, 4, 6, 3\]

- board(7, \[1, 7, 5, 8, 2, 4, 6\], \[13, 10, 7, 12, 8, 9, 2\], \[1, 2, 3, -4, -2, -5, 0\])
- column(3)
- ?n must be a whole number, because it counts
- 3 not in \[1, 7, 5, 8, 2, 4, 6\]
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- ?column must be a number
- 11 = 8 + 3
- 11 not in \[13, 10, 7, 12, 8, 9, 2\]
- 5 = 8 - 3
- 5 not in \[1, 2, 3, -4, -2, -5, 0\]
- \[1, 7, 5, 8, 2, 4, 6, 3\] = (...\[1, 7, 5, 8, 2, 4, 6\], 3)

### board(7, \[1, 7, 5, 8, 2, 4, 6\], \[13, 10, 7, 12, 8, 9, 2\], \[1, 2, 3, -4, -2, -5, 0\])

Clause 10, line 29:

?n = 6, ?columns = \[1, 7, 5, 8, 2, 4\], ?ups = \[10, 7, 12, 8, 9, 2\], ?downs = \[2, 3, -4, -2, -5, 0\], ?column = 6, ?row = 7, ?up = 13, ?down = 1, `Joined0` = \[1, 7, 5, 8, 2, 4, 6\]

- board(6, \[1, 7, 5, 8, 2, 4\], \[10, 7, 12, 8, 9, 2\], \[2, 3, -4, -2, -5, 0\])
- column(6)
- ?n must be a whole number, because it counts
- 6 not in \[1, 7, 5, 8, 2, 4\]
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8
- ?column must be a number
- 13 = 7 + 6
- 13 not in \[10, 7, 12, 8, 9, 2\]
- 1 = 7 - 6
- 1 not in \[2, 3, -4, -2, -5, 0\]
- \[1, 7, 5, 8, 2, 4, 6\] = (...\[1, 7, 5, 8, 2, 4\], 6)

### board(6, \[1, 7, 5, 8, 2, 4\], \[10, 7, 12, 8, 9, 2\], \[2, 3, -4, -2, -5, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 7, 5, 8, 2\], ?ups = \[7, 12, 8, 9, 2\], ?downs = \[3, -4, -2, -5, 0\], ?column = 4, ?row = 6, ?up = 10, ?down = 2, `Joined0` = \[1, 7, 5, 8, 2, 4\]

- board(5, \[1, 7, 5, 8, 2\], \[7, 12, 8, 9, 2\], \[3, -4, -2, -5, 0\])
- column(4)
- ?n must be a whole number, because it counts
- 4 not in \[1, 7, 5, 8, 2\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 10 = 6 + 4
- 10 not in \[7, 12, 8, 9, 2\]
- 2 = 6 - 4
- 2 not in \[3, -4, -2, -5, 0\]
- \[1, 7, 5, 8, 2, 4\] = (...\[1, 7, 5, 8, 2\], 4)

### board(5, \[1, 7, 5, 8, 2\], \[7, 12, 8, 9, 2\], \[3, -4, -2, -5, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 7, 5, 8\], ?ups = \[12, 8, 9, 2\], ?downs = \[-4, -2, -5, 0\], ?column = 2, ?row = 5, ?up = 7, ?down = 3, `Joined0` = \[1, 7, 5, 8, 2\]

- board(4, \[1, 7, 5, 8\], \[12, 8, 9, 2\], \[-4, -2, -5, 0\])
- column(2)
- ?n must be a whole number, because it counts
- 2 not in \[1, 7, 5, 8\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 7 = 5 + 2
- 7 not in \[12, 8, 9, 2\]
- 3 = 5 - 2
- 3 not in \[-4, -2, -5, 0\]
- \[1, 7, 5, 8, 2\] = (...\[1, 7, 5, 8\], 2)

### board(4, \[1, 7, 5, 8\], \[12, 8, 9, 2\], \[-4, -2, -5, 0\])

Clause 10, line 29:

?n = 3, ?columns = \[1, 7, 5\], ?ups = \[8, 9, 2\], ?downs = \[-2, -5, 0\], ?column = 8, ?row = 4, ?up = 12, ?down = -4, `Joined0` = \[1, 7, 5, 8\]

- board(3, \[1, 7, 5\], \[8, 9, 2\], \[-2, -5, 0\])
- column(8)
- ?n must be a whole number, because it counts
- 8 not in \[1, 7, 5\]
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- ?column must be a number
- 12 = 4 + 8
- 12 not in \[8, 9, 2\]
- -4 = 4 - 8
- -4 not in \[-2, -5, 0\]
- \[1, 7, 5, 8\] = (...\[1, 7, 5\], 8)

### board(3, \[1, 7, 5\], \[8, 9, 2\], \[-2, -5, 0\])

Clause 10, line 29:

?n = 2, ?columns = \[1, 7\], ?ups = \[9, 2\], ?downs = \[-5, 0\], ?column = 5, ?row = 3, ?up = 8, ?down = -2, `Joined0` = \[1, 7, 5\]

- board(2, \[1, 7\], \[9, 2\], \[-5, 0\])
- column(5)
- ?n must be a whole number, because it counts
- 5 not in \[1, 7\]
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 8
- ?column must be a number
- 8 = 3 + 5
- 8 not in \[9, 2\]
- -2 = 3 - 5
- -2 not in \[-5, 0\]
- \[1, 7, 5\] = (...\[1, 7\], 5)

### later(6)

Clause 14, line 56:

?b = 6, ?rest = \[8, 3, 7, 4, 2, 5\], ?x = 5, ?others = \[8, 6, 3, 7, 2, 4\]

- solution(\[1, 6, 8, 3, 7, 4, 2, 5\])
- solution(\[1, 5, 8, 6, 3, 7, 2, 4\])
- ?x must be a number or a date
- ?b must be a number or a date
- 5 \< 6

### later(7)

Clause 14, line 56:

?b = 7, ?rest = \[4, 6, 8, 2, 5, 3\], ?x = 5, ?others = \[8, 6, 3, 7, 2, 4\]

- solution(\[1, 7, 4, 6, 8, 2, 5, 3\])
- solution(\[1, 5, 8, 6, 3, 7, 2, 4\])
- ?x must be a number or a date
- ?b must be a number or a date
- 5 \< 7

### board(2, \[1, 3\], \[5, 2\], \[-1, 0\])

Clause 10, line 29:

?n = 1, ?columns = \[1\], ?ups = \[2\], ?downs = \[0\], ?column = 3, ?row = 2, ?up = 5, ?down = -1, `Joined0` = \[1, 3\]

- board(1, \[1\], \[2\], \[0\])
- column(3)
- ?n must be a whole number, because it counts
- 3 not in \[1\]
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 8
- ?column must be a number
- 5 = 2 + 3
- 5 not in \[2\]
- -1 = 2 - 3
- -1 not in \[0\]
- \[1, 3\] = (...\[1\], 3)

### board(2, \[1, 4\], \[6, 2\], \[-2, 0\])

Clause 10, line 29:

?n = 1, ?columns = \[1\], ?ups = \[2\], ?downs = \[0\], ?column = 4, ?row = 2, ?up = 6, ?down = -2, `Joined0` = \[1, 4\]

- board(1, \[1\], \[2\], \[0\])
- column(4)
- ?n must be a whole number, because it counts
- 4 not in \[1\]
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 8
- ?column must be a number
- 6 = 2 + 4
- 6 not in \[2\]
- -2 = 2 - 4
- -2 not in \[0\]
- \[1, 4\] = (...\[1\], 4)

### board(2, \[1, 8\], \[10, 2\], \[-6, 0\])

Clause 10, line 29:

?n = 1, ?columns = \[1\], ?ups = \[2\], ?downs = \[0\], ?column = 8, ?row = 2, ?up = 10, ?down = -6, `Joined0` = \[1, 8\]

- board(1, \[1\], \[2\], \[0\])
- column(8)
- ?n must be a whole number, because it counts
- 8 not in \[1\]
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 8
- ?column must be a number
- 10 = 2 + 8
- 10 not in \[2\]
- -6 = 2 - 8
- -6 not in \[0\]
- \[1, 8\] = (...\[1\], 8)

### board(3, \[1, 3, 5\], \[8, 5, 2\], \[-2, -1, 0\])

Clause 10, line 29:

?n = 2, ?columns = \[1, 3\], ?ups = \[5, 2\], ?downs = \[-1, 0\], ?column = 5, ?row = 3, ?up = 8, ?down = -2, `Joined0` = \[1, 3, 5\]

- board(2, \[1, 3\], \[5, 2\], \[-1, 0\])
- column(5)
- ?n must be a whole number, because it counts
- 5 not in \[1, 3\]
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 8
- ?column must be a number
- 8 = 3 + 5
- 8 not in \[5, 2\]
- -2 = 3 - 5
- -2 not in \[-1, 0\]
- \[1, 3, 5\] = (...\[1, 3\], 5)

### board(3, \[1, 3, 6\], \[9, 5, 2\], \[-3, -1, 0\])

Clause 10, line 29:

?n = 2, ?columns = \[1, 3\], ?ups = \[5, 2\], ?downs = \[-1, 0\], ?column = 6, ?row = 3, ?up = 9, ?down = -3, `Joined0` = \[1, 3, 6\]

- board(2, \[1, 3\], \[5, 2\], \[-1, 0\])
- column(6)
- ?n must be a whole number, because it counts
- 6 not in \[1, 3\]
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 8
- ?column must be a number
- 9 = 3 + 6
- 9 not in \[5, 2\]
- -3 = 3 - 6
- -3 not in \[-1, 0\]
- \[1, 3, 6\] = (...\[1, 3\], 6)

### board(3, \[1, 3, 7\], \[10, 5, 2\], \[-4, -1, 0\])

Clause 10, line 29:

?n = 2, ?columns = \[1, 3\], ?ups = \[5, 2\], ?downs = \[-1, 0\], ?column = 7, ?row = 3, ?up = 10, ?down = -4, `Joined0` = \[1, 3, 7\]

- board(2, \[1, 3\], \[5, 2\], \[-1, 0\])
- column(7)
- ?n must be a whole number, because it counts
- 7 not in \[1, 3\]
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 8
- ?column must be a number
- 10 = 3 + 7
- 10 not in \[5, 2\]
- -4 = 3 - 7
- -4 not in \[-1, 0\]
- \[1, 3, 7\] = (...\[1, 3\], 7)

### board(3, \[1, 3, 8\], \[11, 5, 2\], \[-5, -1, 0\])

Clause 10, line 29:

?n = 2, ?columns = \[1, 3\], ?ups = \[5, 2\], ?downs = \[-1, 0\], ?column = 8, ?row = 3, ?up = 11, ?down = -5, `Joined0` = \[1, 3, 8\]

- board(2, \[1, 3\], \[5, 2\], \[-1, 0\])
- column(8)
- ?n must be a whole number, because it counts
- 8 not in \[1, 3\]
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 8
- ?column must be a number
- 11 = 3 + 8
- 11 not in \[5, 2\]
- -5 = 3 - 8
- -5 not in \[-1, 0\]
- \[1, 3, 8\] = (...\[1, 3\], 8)

### board(3, \[1, 4, 2\], \[5, 6, 2\], \[1, -2, 0\])

Clause 10, line 29:

?n = 2, ?columns = \[1, 4\], ?ups = \[6, 2\], ?downs = \[-2, 0\], ?column = 2, ?row = 3, ?up = 5, ?down = 1, `Joined0` = \[1, 4, 2\]

- board(2, \[1, 4\], \[6, 2\], \[-2, 0\])
- column(2)
- ?n must be a whole number, because it counts
- 2 not in \[1, 4\]
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 8
- ?column must be a number
- 5 = 3 + 2
- 5 not in \[6, 2\]
- 1 = 3 - 2
- 1 not in \[-2, 0\]
- \[1, 4, 2\] = (...\[1, 4\], 2)

### board(3, \[1, 4, 6\], \[9, 6, 2\], \[-3, -2, 0\])

Clause 10, line 29:

?n = 2, ?columns = \[1, 4\], ?ups = \[6, 2\], ?downs = \[-2, 0\], ?column = 6, ?row = 3, ?up = 9, ?down = -3, `Joined0` = \[1, 4, 6\]

- board(2, \[1, 4\], \[6, 2\], \[-2, 0\])
- column(6)
- ?n must be a whole number, because it counts
- 6 not in \[1, 4\]
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 8
- ?column must be a number
- 9 = 3 + 6
- 9 not in \[6, 2\]
- -3 = 3 - 6
- -3 not in \[-2, 0\]
- \[1, 4, 6\] = (...\[1, 4\], 6)

### board(3, \[1, 4, 7\], \[10, 6, 2\], \[-4, -2, 0\])

Clause 10, line 29:

?n = 2, ?columns = \[1, 4\], ?ups = \[6, 2\], ?downs = \[-2, 0\], ?column = 7, ?row = 3, ?up = 10, ?down = -4, `Joined0` = \[1, 4, 7\]

- board(2, \[1, 4\], \[6, 2\], \[-2, 0\])
- column(7)
- ?n must be a whole number, because it counts
- 7 not in \[1, 4\]
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 8
- ?column must be a number
- 10 = 3 + 7
- 10 not in \[6, 2\]
- -4 = 3 - 7
- -4 not in \[-2, 0\]
- \[1, 4, 7\] = (...\[1, 4\], 7)

### board(3, \[1, 4, 8\], \[11, 6, 2\], \[-5, -2, 0\])

Clause 10, line 29:

?n = 2, ?columns = \[1, 4\], ?ups = \[6, 2\], ?downs = \[-2, 0\], ?column = 8, ?row = 3, ?up = 11, ?down = -5, `Joined0` = \[1, 4, 8\]

- board(2, \[1, 4\], \[6, 2\], \[-2, 0\])
- column(8)
- ?n must be a whole number, because it counts
- 8 not in \[1, 4\]
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 8
- ?column must be a number
- 11 = 3 + 8
- 11 not in \[6, 2\]
- -5 = 3 - 8
- -5 not in \[-2, 0\]
- \[1, 4, 8\] = (...\[1, 4\], 8)

### board(3, \[1, 5, 2\], \[5, 7, 2\], \[1, -3, 0\])

Clause 10, line 29:

?n = 2, ?columns = \[1, 5\], ?ups = \[7, 2\], ?downs = \[-3, 0\], ?column = 2, ?row = 3, ?up = 5, ?down = 1, `Joined0` = \[1, 5, 2\]

- board(2, \[1, 5\], \[7, 2\], \[-3, 0\])
- column(2)
- ?n must be a whole number, because it counts
- 2 not in \[1, 5\]
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 8
- ?column must be a number
- 5 = 3 + 2
- 5 not in \[7, 2\]
- 1 = 3 - 2
- 1 not in \[-3, 0\]
- \[1, 5, 2\] = (...\[1, 5\], 2)

### board(3, \[1, 5, 7\], \[10, 7, 2\], \[-4, -3, 0\])

Clause 10, line 29:

?n = 2, ?columns = \[1, 5\], ?ups = \[7, 2\], ?downs = \[-3, 0\], ?column = 7, ?row = 3, ?up = 10, ?down = -4, `Joined0` = \[1, 5, 7\]

- board(2, \[1, 5\], \[7, 2\], \[-3, 0\])
- column(7)
- ?n must be a whole number, because it counts
- 7 not in \[1, 5\]
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 8
- ?column must be a number
- 10 = 3 + 7
- 10 not in \[7, 2\]
- -4 = 3 - 7
- -4 not in \[-3, 0\]
- \[1, 5, 7\] = (...\[1, 5\], 7)

### board(3, \[1, 6, 2\], \[5, 8, 2\], \[1, -4, 0\])

Clause 10, line 29:

?n = 2, ?columns = \[1, 6\], ?ups = \[8, 2\], ?downs = \[-4, 0\], ?column = 2, ?row = 3, ?up = 5, ?down = 1, `Joined0` = \[1, 6, 2\]

- board(2, \[1, 6\], \[8, 2\], \[-4, 0\])
- column(2)
- ?n must be a whole number, because it counts
- 2 not in \[1, 6\]
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 8
- ?column must be a number
- 5 = 3 + 2
- 5 not in \[8, 2\]
- 1 = 3 - 2
- 1 not in \[-4, 0\]
- \[1, 6, 2\] = (...\[1, 6\], 2)

### board(3, \[1, 6, 4\], \[7, 8, 2\], \[-1, -4, 0\])

Clause 10, line 29:

?n = 2, ?columns = \[1, 6\], ?ups = \[8, 2\], ?downs = \[-4, 0\], ?column = 4, ?row = 3, ?up = 7, ?down = -1, `Joined0` = \[1, 6, 4\]

- board(2, \[1, 6\], \[8, 2\], \[-4, 0\])
- column(4)
- ?n must be a whole number, because it counts
- 4 not in \[1, 6\]
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 8
- ?column must be a number
- 7 = 3 + 4
- 7 not in \[8, 2\]
- -1 = 3 - 4
- -1 not in \[-4, 0\]
- \[1, 6, 4\] = (...\[1, 6\], 4)

### board(3, \[1, 7, 2\], \[5, 9, 2\], \[1, -5, 0\])

Clause 10, line 29:

?n = 2, ?columns = \[1, 7\], ?ups = \[9, 2\], ?downs = \[-5, 0\], ?column = 2, ?row = 3, ?up = 5, ?down = 1, `Joined0` = \[1, 7, 2\]

- board(2, \[1, 7\], \[9, 2\], \[-5, 0\])
- column(2)
- ?n must be a whole number, because it counts
- 2 not in \[1, 7\]
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 8
- ?column must be a number
- 5 = 3 + 2
- 5 not in \[9, 2\]
- 1 = 3 - 2
- 1 not in \[-5, 0\]
- \[1, 7, 2\] = (...\[1, 7\], 2)

### board(3, \[1, 8, 2\], \[5, 10, 2\], \[1, -6, 0\])

Clause 10, line 29:

?n = 2, ?columns = \[1, 8\], ?ups = \[10, 2\], ?downs = \[-6, 0\], ?column = 2, ?row = 3, ?up = 5, ?down = 1, `Joined0` = \[1, 8, 2\]

- board(2, \[1, 8\], \[10, 2\], \[-6, 0\])
- column(2)
- ?n must be a whole number, because it counts
- 2 not in \[1, 8\]
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 8
- ?column must be a number
- 5 = 3 + 2
- 5 not in \[10, 2\]
- 1 = 3 - 2
- 1 not in \[-6, 0\]
- \[1, 8, 2\] = (...\[1, 8\], 2)

### board(3, \[1, 8, 4\], \[7, 10, 2\], \[-1, -6, 0\])

Clause 10, line 29:

?n = 2, ?columns = \[1, 8\], ?ups = \[10, 2\], ?downs = \[-6, 0\], ?column = 4, ?row = 3, ?up = 7, ?down = -1, `Joined0` = \[1, 8, 4\]

- board(2, \[1, 8\], \[10, 2\], \[-6, 0\])
- column(4)
- ?n must be a whole number, because it counts
- 4 not in \[1, 8\]
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 8
- ?column must be a number
- 7 = 3 + 4
- 7 not in \[10, 2\]
- -1 = 3 - 4
- -1 not in \[-6, 0\]
- \[1, 8, 4\] = (...\[1, 8\], 4)

### board(3, \[1, 8, 5\], \[8, 10, 2\], \[-2, -6, 0\])

Clause 10, line 29:

?n = 2, ?columns = \[1, 8\], ?ups = \[10, 2\], ?downs = \[-6, 0\], ?column = 5, ?row = 3, ?up = 8, ?down = -2, `Joined0` = \[1, 8, 5\]

- board(2, \[1, 8\], \[10, 2\], \[-6, 0\])
- column(5)
- ?n must be a whole number, because it counts
- 5 not in \[1, 8\]
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 8
- ?column must be a number
- 8 = 3 + 5
- 8 not in \[10, 2\]
- -2 = 3 - 5
- -2 not in \[-6, 0\]
- \[1, 8, 5\] = (...\[1, 8\], 5)

### board(3, \[1, 8, 6\], \[9, 10, 2\], \[-3, -6, 0\])

Clause 10, line 29:

?n = 2, ?columns = \[1, 8\], ?ups = \[10, 2\], ?downs = \[-6, 0\], ?column = 6, ?row = 3, ?up = 9, ?down = -3, `Joined0` = \[1, 8, 6\]

- board(2, \[1, 8\], \[10, 2\], \[-6, 0\])
- column(6)
- ?n must be a whole number, because it counts
- 6 not in \[1, 8\]
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 8
- ?column must be a number
- 9 = 3 + 6
- 9 not in \[10, 2\]
- -3 = 3 - 6
- -3 not in \[-6, 0\]
- \[1, 8, 6\] = (...\[1, 8\], 6)

### board(4, \[1, 3, 5, 2\], \[6, 8, 5, 2\], \[2, -2, -1, 0\])

Clause 10, line 29:

?n = 3, ?columns = \[1, 3, 5\], ?ups = \[8, 5, 2\], ?downs = \[-2, -1, 0\], ?column = 2, ?row = 4, ?up = 6, ?down = 2, `Joined0` = \[1, 3, 5, 2\]

- board(3, \[1, 3, 5\], \[8, 5, 2\], \[-2, -1, 0\])
- column(2)
- ?n must be a whole number, because it counts
- 2 not in \[1, 3, 5\]
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- ?column must be a number
- 6 = 4 + 2
- 6 not in \[8, 5, 2\]
- 2 = 4 - 2
- 2 not in \[-2, -1, 0\]
- \[1, 3, 5, 2\] = (...\[1, 3, 5\], 2)

### board(4, \[1, 3, 5, 7\], \[11, 8, 5, 2\], \[-3, -2, -1, 0\])

Clause 10, line 29:

?n = 3, ?columns = \[1, 3, 5\], ?ups = \[8, 5, 2\], ?downs = \[-2, -1, 0\], ?column = 7, ?row = 4, ?up = 11, ?down = -3, `Joined0` = \[1, 3, 5, 7\]

- board(3, \[1, 3, 5\], \[8, 5, 2\], \[-2, -1, 0\])
- column(7)
- ?n must be a whole number, because it counts
- 7 not in \[1, 3, 5\]
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- ?column must be a number
- 11 = 4 + 7
- 11 not in \[8, 5, 2\]
- -3 = 4 - 7
- -3 not in \[-2, -1, 0\]
- \[1, 3, 5, 7\] = (...\[1, 3, 5\], 7)

### board(4, \[1, 3, 5, 8\], \[12, 8, 5, 2\], \[-4, -2, -1, 0\])

Clause 10, line 29:

?n = 3, ?columns = \[1, 3, 5\], ?ups = \[8, 5, 2\], ?downs = \[-2, -1, 0\], ?column = 8, ?row = 4, ?up = 12, ?down = -4, `Joined0` = \[1, 3, 5, 8\]

- board(3, \[1, 3, 5\], \[8, 5, 2\], \[-2, -1, 0\])
- column(8)
- ?n must be a whole number, because it counts
- 8 not in \[1, 3, 5\]
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- ?column must be a number
- 12 = 4 + 8
- 12 not in \[8, 5, 2\]
- -4 = 4 - 8
- -4 not in \[-2, -1, 0\]
- \[1, 3, 5, 8\] = (...\[1, 3, 5\], 8)

### board(4, \[1, 3, 6, 2\], \[6, 9, 5, 2\], \[2, -3, -1, 0\])

Clause 10, line 29:

?n = 3, ?columns = \[1, 3, 6\], ?ups = \[9, 5, 2\], ?downs = \[-3, -1, 0\], ?column = 2, ?row = 4, ?up = 6, ?down = 2, `Joined0` = \[1, 3, 6, 2\]

- board(3, \[1, 3, 6\], \[9, 5, 2\], \[-3, -1, 0\])
- column(2)
- ?n must be a whole number, because it counts
- 2 not in \[1, 3, 6\]
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- ?column must be a number
- 6 = 4 + 2
- 6 not in \[9, 5, 2\]
- 2 = 4 - 2
- 2 not in \[-3, -1, 0\]
- \[1, 3, 6, 2\] = (...\[1, 3, 6\], 2)

### board(4, \[1, 3, 6, 8\], \[12, 9, 5, 2\], \[-4, -3, -1, 0\])

Clause 10, line 29:

?n = 3, ?columns = \[1, 3, 6\], ?ups = \[9, 5, 2\], ?downs = \[-3, -1, 0\], ?column = 8, ?row = 4, ?up = 12, ?down = -4, `Joined0` = \[1, 3, 6, 8\]

- board(3, \[1, 3, 6\], \[9, 5, 2\], \[-3, -1, 0\])
- column(8)
- ?n must be a whole number, because it counts
- 8 not in \[1, 3, 6\]
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- ?column must be a number
- 12 = 4 + 8
- 12 not in \[9, 5, 2\]
- -4 = 4 - 8
- -4 not in \[-3, -1, 0\]
- \[1, 3, 6, 8\] = (...\[1, 3, 6\], 8)

### board(4, \[1, 3, 7, 2\], \[6, 10, 5, 2\], \[2, -4, -1, 0\])

Clause 10, line 29:

?n = 3, ?columns = \[1, 3, 7\], ?ups = \[10, 5, 2\], ?downs = \[-4, -1, 0\], ?column = 2, ?row = 4, ?up = 6, ?down = 2, `Joined0` = \[1, 3, 7, 2\]

- board(3, \[1, 3, 7\], \[10, 5, 2\], \[-4, -1, 0\])
- column(2)
- ?n must be a whole number, because it counts
- 2 not in \[1, 3, 7\]
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- ?column must be a number
- 6 = 4 + 2
- 6 not in \[10, 5, 2\]
- 2 = 4 - 2
- 2 not in \[-4, -1, 0\]
- \[1, 3, 7, 2\] = (...\[1, 3, 7\], 2)

### board(4, \[1, 3, 8, 2\], \[6, 11, 5, 2\], \[2, -5, -1, 0\])

Clause 10, line 29:

?n = 3, ?columns = \[1, 3, 8\], ?ups = \[11, 5, 2\], ?downs = \[-5, -1, 0\], ?column = 2, ?row = 4, ?up = 6, ?down = 2, `Joined0` = \[1, 3, 8, 2\]

- board(3, \[1, 3, 8\], \[11, 5, 2\], \[-5, -1, 0\])
- column(2)
- ?n must be a whole number, because it counts
- 2 not in \[1, 3, 8\]
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- ?column must be a number
- 6 = 4 + 2
- 6 not in \[11, 5, 2\]
- 2 = 4 - 2
- 2 not in \[-5, -1, 0\]
- \[1, 3, 8, 2\] = (...\[1, 3, 8\], 2)

### board(4, \[1, 3, 8, 6\], \[10, 11, 5, 2\], \[-2, -5, -1, 0\])

Clause 10, line 29:

?n = 3, ?columns = \[1, 3, 8\], ?ups = \[11, 5, 2\], ?downs = \[-5, -1, 0\], ?column = 6, ?row = 4, ?up = 10, ?down = -2, `Joined0` = \[1, 3, 8, 6\]

- board(3, \[1, 3, 8\], \[11, 5, 2\], \[-5, -1, 0\])
- column(6)
- ?n must be a whole number, because it counts
- 6 not in \[1, 3, 8\]
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- ?column must be a number
- 10 = 4 + 6
- 10 not in \[11, 5, 2\]
- -2 = 4 - 6
- -2 not in \[-5, -1, 0\]
- \[1, 3, 8, 6\] = (...\[1, 3, 8\], 6)

### board(4, \[1, 4, 2, 5\], \[9, 5, 6, 2\], \[-1, 1, -2, 0\])

Clause 10, line 29:

?n = 3, ?columns = \[1, 4, 2\], ?ups = \[5, 6, 2\], ?downs = \[1, -2, 0\], ?column = 5, ?row = 4, ?up = 9, ?down = -1, `Joined0` = \[1, 4, 2, 5\]

- board(3, \[1, 4, 2\], \[5, 6, 2\], \[1, -2, 0\])
- column(5)
- ?n must be a whole number, because it counts
- 5 not in \[1, 4, 2\]
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- ?column must be a number
- 9 = 4 + 5
- 9 not in \[5, 6, 2\]
- -1 = 4 - 5
- -1 not in \[1, -2, 0\]
- \[1, 4, 2, 5\] = (...\[1, 4, 2\], 5)

### board(4, \[1, 4, 2, 7\], \[11, 5, 6, 2\], \[-3, 1, -2, 0\])

Clause 10, line 29:

?n = 3, ?columns = \[1, 4, 2\], ?ups = \[5, 6, 2\], ?downs = \[1, -2, 0\], ?column = 7, ?row = 4, ?up = 11, ?down = -3, `Joined0` = \[1, 4, 2, 7\]

- board(3, \[1, 4, 2\], \[5, 6, 2\], \[1, -2, 0\])
- column(7)
- ?n must be a whole number, because it counts
- 7 not in \[1, 4, 2\]
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- ?column must be a number
- 11 = 4 + 7
- 11 not in \[5, 6, 2\]
- -3 = 4 - 7
- -3 not in \[1, -2, 0\]
- \[1, 4, 2, 7\] = (...\[1, 4, 2\], 7)

### board(4, \[1, 4, 2, 8\], \[12, 5, 6, 2\], \[-4, 1, -2, 0\])

Clause 10, line 29:

?n = 3, ?columns = \[1, 4, 2\], ?ups = \[5, 6, 2\], ?downs = \[1, -2, 0\], ?column = 8, ?row = 4, ?up = 12, ?down = -4, `Joined0` = \[1, 4, 2, 8\]

- board(3, \[1, 4, 2\], \[5, 6, 2\], \[1, -2, 0\])
- column(8)
- ?n must be a whole number, because it counts
- 8 not in \[1, 4, 2\]
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- ?column must be a number
- 12 = 4 + 8
- 12 not in \[5, 6, 2\]
- -4 = 4 - 8
- -4 not in \[1, -2, 0\]
- \[1, 4, 2, 8\] = (...\[1, 4, 2\], 8)

### board(4, \[1, 4, 6, 3\], \[7, 9, 6, 2\], \[1, -3, -2, 0\])

Clause 10, line 29:

?n = 3, ?columns = \[1, 4, 6\], ?ups = \[9, 6, 2\], ?downs = \[-3, -2, 0\], ?column = 3, ?row = 4, ?up = 7, ?down = 1, `Joined0` = \[1, 4, 6, 3\]

- board(3, \[1, 4, 6\], \[9, 6, 2\], \[-3, -2, 0\])
- column(3)
- ?n must be a whole number, because it counts
- 3 not in \[1, 4, 6\]
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- ?column must be a number
- 7 = 4 + 3
- 7 not in \[9, 6, 2\]
- 1 = 4 - 3
- 1 not in \[-3, -2, 0\]
- \[1, 4, 6, 3\] = (...\[1, 4, 6\], 3)

### board(4, \[1, 4, 6, 8\], \[12, 9, 6, 2\], \[-4, -3, -2, 0\])

Clause 10, line 29:

?n = 3, ?columns = \[1, 4, 6\], ?ups = \[9, 6, 2\], ?downs = \[-3, -2, 0\], ?column = 8, ?row = 4, ?up = 12, ?down = -4, `Joined0` = \[1, 4, 6, 8\]

- board(3, \[1, 4, 6\], \[9, 6, 2\], \[-3, -2, 0\])
- column(8)
- ?n must be a whole number, because it counts
- 8 not in \[1, 4, 6\]
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- ?column must be a number
- 12 = 4 + 8
- 12 not in \[9, 6, 2\]
- -4 = 4 - 8
- -4 not in \[-3, -2, 0\]
- \[1, 4, 6, 8\] = (...\[1, 4, 6\], 8)

### board(4, \[1, 4, 7, 3\], \[7, 10, 6, 2\], \[1, -4, -2, 0\])

Clause 10, line 29:

?n = 3, ?columns = \[1, 4, 7\], ?ups = \[10, 6, 2\], ?downs = \[-4, -2, 0\], ?column = 3, ?row = 4, ?up = 7, ?down = 1, `Joined0` = \[1, 4, 7, 3\]

- board(3, \[1, 4, 7\], \[10, 6, 2\], \[-4, -2, 0\])
- column(3)
- ?n must be a whole number, because it counts
- 3 not in \[1, 4, 7\]
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- ?column must be a number
- 7 = 4 + 3
- 7 not in \[10, 6, 2\]
- 1 = 4 - 3
- 1 not in \[-4, -2, 0\]
- \[1, 4, 7, 3\] = (...\[1, 4, 7\], 3)

### board(4, \[1, 4, 7, 5\], \[9, 10, 6, 2\], \[-1, -4, -2, 0\])

Clause 10, line 29:

?n = 3, ?columns = \[1, 4, 7\], ?ups = \[10, 6, 2\], ?downs = \[-4, -2, 0\], ?column = 5, ?row = 4, ?up = 9, ?down = -1, `Joined0` = \[1, 4, 7, 5\]

- board(3, \[1, 4, 7\], \[10, 6, 2\], \[-4, -2, 0\])
- column(5)
- ?n must be a whole number, because it counts
- 5 not in \[1, 4, 7\]
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- ?column must be a number
- 9 = 4 + 5
- 9 not in \[10, 6, 2\]
- -1 = 4 - 5
- -1 not in \[-4, -2, 0\]
- \[1, 4, 7, 5\] = (...\[1, 4, 7\], 5)

### board(4, \[1, 4, 8, 3\], \[7, 11, 6, 2\], \[1, -5, -2, 0\])

Clause 10, line 29:

?n = 3, ?columns = \[1, 4, 8\], ?ups = \[11, 6, 2\], ?downs = \[-5, -2, 0\], ?column = 3, ?row = 4, ?up = 7, ?down = 1, `Joined0` = \[1, 4, 8, 3\]

- board(3, \[1, 4, 8\], \[11, 6, 2\], \[-5, -2, 0\])
- column(3)
- ?n must be a whole number, because it counts
- 3 not in \[1, 4, 8\]
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- ?column must be a number
- 7 = 4 + 3
- 7 not in \[11, 6, 2\]
- 1 = 4 - 3
- 1 not in \[-5, -2, 0\]
- \[1, 4, 8, 3\] = (...\[1, 4, 8\], 3)

### board(4, \[1, 4, 8, 5\], \[9, 11, 6, 2\], \[-1, -5, -2, 0\])

Clause 10, line 29:

?n = 3, ?columns = \[1, 4, 8\], ?ups = \[11, 6, 2\], ?downs = \[-5, -2, 0\], ?column = 5, ?row = 4, ?up = 9, ?down = -1, `Joined0` = \[1, 4, 8, 5\]

- board(3, \[1, 4, 8\], \[11, 6, 2\], \[-5, -2, 0\])
- column(5)
- ?n must be a whole number, because it counts
- 5 not in \[1, 4, 8\]
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- ?column must be a number
- 9 = 4 + 5
- 9 not in \[11, 6, 2\]
- -1 = 4 - 5
- -1 not in \[-5, -2, 0\]
- \[1, 4, 8, 5\] = (...\[1, 4, 8\], 5)

### board(4, \[1, 5, 2, 6\], \[10, 5, 7, 2\], \[-2, 1, -3, 0\])

Clause 10, line 29:

?n = 3, ?columns = \[1, 5, 2\], ?ups = \[5, 7, 2\], ?downs = \[1, -3, 0\], ?column = 6, ?row = 4, ?up = 10, ?down = -2, `Joined0` = \[1, 5, 2, 6\]

- board(3, \[1, 5, 2\], \[5, 7, 2\], \[1, -3, 0\])
- column(6)
- ?n must be a whole number, because it counts
- 6 not in \[1, 5, 2\]
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- ?column must be a number
- 10 = 4 + 6
- 10 not in \[5, 7, 2\]
- -2 = 4 - 6
- -2 not in \[1, -3, 0\]
- \[1, 5, 2, 6\] = (...\[1, 5, 2\], 6)

### board(4, \[1, 5, 2, 8\], \[12, 5, 7, 2\], \[-4, 1, -3, 0\])

Clause 10, line 29:

?n = 3, ?columns = \[1, 5, 2\], ?ups = \[5, 7, 2\], ?downs = \[1, -3, 0\], ?column = 8, ?row = 4, ?up = 12, ?down = -4, `Joined0` = \[1, 5, 2, 8\]

- board(3, \[1, 5, 2\], \[5, 7, 2\], \[1, -3, 0\])
- column(8)
- ?n must be a whole number, because it counts
- 8 not in \[1, 5, 2\]
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- ?column must be a number
- 12 = 4 + 8
- 12 not in \[5, 7, 2\]
- -4 = 4 - 8
- -4 not in \[1, -3, 0\]
- \[1, 5, 2, 8\] = (...\[1, 5, 2\], 8)

### board(4, \[1, 5, 7, 2\], \[6, 10, 7, 2\], \[2, -4, -3, 0\])

Clause 10, line 29:

?n = 3, ?columns = \[1, 5, 7\], ?ups = \[10, 7, 2\], ?downs = \[-4, -3, 0\], ?column = 2, ?row = 4, ?up = 6, ?down = 2, `Joined0` = \[1, 5, 7, 2\]

- board(3, \[1, 5, 7\], \[10, 7, 2\], \[-4, -3, 0\])
- column(2)
- ?n must be a whole number, because it counts
- 2 not in \[1, 5, 7\]
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- ?column must be a number
- 6 = 4 + 2
- 6 not in \[10, 7, 2\]
- 2 = 4 - 2
- 2 not in \[-4, -3, 0\]
- \[1, 5, 7, 2\] = (...\[1, 5, 7\], 2)

### board(4, \[1, 5, 8, 2\], \[6, 11, 7, 2\], \[2, -5, -3, 0\])

Clause 10, line 29:

?n = 3, ?columns = \[1, 5, 8\], ?ups = \[11, 7, 2\], ?downs = \[-5, -3, 0\], ?column = 2, ?row = 4, ?up = 6, ?down = 2, `Joined0` = \[1, 5, 8, 2\]

- board(3, \[1, 5, 8\], \[11, 7, 2\], \[-5, -3, 0\])
- column(2)
- ?n must be a whole number, because it counts
- 2 not in \[1, 5, 8\]
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- ?column must be a number
- 6 = 4 + 2
- 6 not in \[11, 7, 2\]
- 2 = 4 - 2
- 2 not in \[-5, -3, 0\]
- \[1, 5, 8, 2\] = (...\[1, 5, 8\], 2)

### board(4, \[1, 6, 2, 5\], \[9, 5, 8, 2\], \[-1, 1, -4, 0\])

Clause 10, line 29:

?n = 3, ?columns = \[1, 6, 2\], ?ups = \[5, 8, 2\], ?downs = \[1, -4, 0\], ?column = 5, ?row = 4, ?up = 9, ?down = -1, `Joined0` = \[1, 6, 2, 5\]

- board(3, \[1, 6, 2\], \[5, 8, 2\], \[1, -4, 0\])
- column(5)
- ?n must be a whole number, because it counts
- 5 not in \[1, 6, 2\]
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- ?column must be a number
- 9 = 4 + 5
- 9 not in \[5, 8, 2\]
- -1 = 4 - 5
- -1 not in \[1, -4, 0\]
- \[1, 6, 2, 5\] = (...\[1, 6, 2\], 5)

### board(4, \[1, 6, 2, 7\], \[11, 5, 8, 2\], \[-3, 1, -4, 0\])

Clause 10, line 29:

?n = 3, ?columns = \[1, 6, 2\], ?ups = \[5, 8, 2\], ?downs = \[1, -4, 0\], ?column = 7, ?row = 4, ?up = 11, ?down = -3, `Joined0` = \[1, 6, 2, 7\]

- board(3, \[1, 6, 2\], \[5, 8, 2\], \[1, -4, 0\])
- column(7)
- ?n must be a whole number, because it counts
- 7 not in \[1, 6, 2\]
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- ?column must be a number
- 11 = 4 + 7
- 11 not in \[5, 8, 2\]
- -3 = 4 - 7
- -3 not in \[1, -4, 0\]
- \[1, 6, 2, 7\] = (...\[1, 6, 2\], 7)

### board(4, \[1, 6, 4, 2\], \[6, 7, 8, 2\], \[2, -1, -4, 0\])

Clause 10, line 29:

?n = 3, ?columns = \[1, 6, 4\], ?ups = \[7, 8, 2\], ?downs = \[-1, -4, 0\], ?column = 2, ?row = 4, ?up = 6, ?down = 2, `Joined0` = \[1, 6, 4, 2\]

- board(3, \[1, 6, 4\], \[7, 8, 2\], \[-1, -4, 0\])
- column(2)
- ?n must be a whole number, because it counts
- 2 not in \[1, 6, 4\]
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- ?column must be a number
- 6 = 4 + 2
- 6 not in \[7, 8, 2\]
- 2 = 4 - 2
- 2 not in \[-1, -4, 0\]
- \[1, 6, 4, 2\] = (...\[1, 6, 4\], 2)

### board(4, \[1, 6, 4, 7\], \[11, 7, 8, 2\], \[-3, -1, -4, 0\])

Clause 10, line 29:

?n = 3, ?columns = \[1, 6, 4\], ?ups = \[7, 8, 2\], ?downs = \[-1, -4, 0\], ?column = 7, ?row = 4, ?up = 11, ?down = -3, `Joined0` = \[1, 6, 4, 7\]

- board(3, \[1, 6, 4\], \[7, 8, 2\], \[-1, -4, 0\])
- column(7)
- ?n must be a whole number, because it counts
- 7 not in \[1, 6, 4\]
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- ?column must be a number
- 11 = 4 + 7
- 11 not in \[7, 8, 2\]
- -3 = 4 - 7
- -3 not in \[-1, -4, 0\]
- \[1, 6, 4, 7\] = (...\[1, 6, 4\], 7)

### board(4, \[1, 6, 8, 2\], \[6, 11, 8, 2\], \[2, -5, -4, 0\])

Clause 10, line 29:

?n = 3, ?columns = \[1, 6, 8\], ?ups = \[11, 8, 2\], ?downs = \[-5, -4, 0\], ?column = 2, ?row = 4, ?up = 6, ?down = 2, `Joined0` = \[1, 6, 8, 2\]

- board(3, \[1, 6, 8\], \[11, 8, 2\], \[-5, -4, 0\])
- column(2)
- ?n must be a whole number, because it counts
- 2 not in \[1, 6, 8\]
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- ?column must be a number
- 6 = 4 + 2
- 6 not in \[11, 8, 2\]
- 2 = 4 - 2
- 2 not in \[-5, -4, 0\]
- \[1, 6, 8, 2\] = (...\[1, 6, 8\], 2)

### board(4, \[1, 6, 8, 5\], \[9, 11, 8, 2\], \[-1, -5, -4, 0\])

Clause 10, line 29:

?n = 3, ?columns = \[1, 6, 8\], ?ups = \[11, 8, 2\], ?downs = \[-5, -4, 0\], ?column = 5, ?row = 4, ?up = 9, ?down = -1, `Joined0` = \[1, 6, 8, 5\]

- board(3, \[1, 6, 8\], \[11, 8, 2\], \[-5, -4, 0\])
- column(5)
- ?n must be a whole number, because it counts
- 5 not in \[1, 6, 8\]
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- ?column must be a number
- 9 = 4 + 5
- 9 not in \[11, 8, 2\]
- -1 = 4 - 5
- -1 not in \[-5, -4, 0\]
- \[1, 6, 8, 5\] = (...\[1, 6, 8\], 5)

### board(4, \[1, 7, 2, 6\], \[10, 5, 9, 2\], \[-2, 1, -5, 0\])

Clause 10, line 29:

?n = 3, ?columns = \[1, 7, 2\], ?ups = \[5, 9, 2\], ?downs = \[1, -5, 0\], ?column = 6, ?row = 4, ?up = 10, ?down = -2, `Joined0` = \[1, 7, 2, 6\]

- board(3, \[1, 7, 2\], \[5, 9, 2\], \[1, -5, 0\])
- column(6)
- ?n must be a whole number, because it counts
- 6 not in \[1, 7, 2\]
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- ?column must be a number
- 10 = 4 + 6
- 10 not in \[5, 9, 2\]
- -2 = 4 - 6
- -2 not in \[1, -5, 0\]
- \[1, 7, 2, 6\] = (...\[1, 7, 2\], 6)

### board(4, \[1, 7, 2, 8\], \[12, 5, 9, 2\], \[-4, 1, -5, 0\])

Clause 10, line 29:

?n = 3, ?columns = \[1, 7, 2\], ?ups = \[5, 9, 2\], ?downs = \[1, -5, 0\], ?column = 8, ?row = 4, ?up = 12, ?down = -4, `Joined0` = \[1, 7, 2, 8\]

- board(3, \[1, 7, 2\], \[5, 9, 2\], \[1, -5, 0\])
- column(8)
- ?n must be a whole number, because it counts
- 8 not in \[1, 7, 2\]
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- ?column must be a number
- 12 = 4 + 8
- 12 not in \[5, 9, 2\]
- -4 = 4 - 8
- -4 not in \[1, -5, 0\]
- \[1, 7, 2, 8\] = (...\[1, 7, 2\], 8)

### board(4, \[1, 7, 4, 2\], \[6, 7, 9, 2\], \[2, -1, -5, 0\])

Clause 10, line 29:

?n = 3, ?columns = \[1, 7, 4\], ?ups = \[7, 9, 2\], ?downs = \[-1, -5, 0\], ?column = 2, ?row = 4, ?up = 6, ?down = 2, `Joined0` = \[1, 7, 4, 2\]

- board(3, \[1, 7, 4\], \[7, 9, 2\], \[-1, -5, 0\])
- column(2)
- ?n must be a whole number, because it counts
- 2 not in \[1, 7, 4\]
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- ?column must be a number
- 6 = 4 + 2
- 6 not in \[7, 9, 2\]
- 2 = 4 - 2
- 2 not in \[-1, -5, 0\]
- \[1, 7, 4, 2\] = (...\[1, 7, 4\], 2)

### board(4, \[1, 7, 4, 8\], \[12, 7, 9, 2\], \[-4, -1, -5, 0\])

Clause 10, line 29:

?n = 3, ?columns = \[1, 7, 4\], ?ups = \[7, 9, 2\], ?downs = \[-1, -5, 0\], ?column = 8, ?row = 4, ?up = 12, ?down = -4, `Joined0` = \[1, 7, 4, 8\]

- board(3, \[1, 7, 4\], \[7, 9, 2\], \[-1, -5, 0\])
- column(8)
- ?n must be a whole number, because it counts
- 8 not in \[1, 7, 4\]
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- ?column must be a number
- 12 = 4 + 8
- 12 not in \[7, 9, 2\]
- -4 = 4 - 8
- -4 not in \[-1, -5, 0\]
- \[1, 7, 4, 8\] = (...\[1, 7, 4\], 8)

### board(4, \[1, 7, 5, 2\], \[6, 8, 9, 2\], \[2, -2, -5, 0\])

Clause 10, line 29:

?n = 3, ?columns = \[1, 7, 5\], ?ups = \[8, 9, 2\], ?downs = \[-2, -5, 0\], ?column = 2, ?row = 4, ?up = 6, ?down = 2, `Joined0` = \[1, 7, 5, 2\]

- board(3, \[1, 7, 5\], \[8, 9, 2\], \[-2, -5, 0\])
- column(2)
- ?n must be a whole number, because it counts
- 2 not in \[1, 7, 5\]
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- ?column must be a number
- 6 = 4 + 2
- 6 not in \[8, 9, 2\]
- 2 = 4 - 2
- 2 not in \[-2, -5, 0\]
- \[1, 7, 5, 2\] = (...\[1, 7, 5\], 2)

### board(4, \[1, 7, 5, 3\], \[7, 8, 9, 2\], \[1, -2, -5, 0\])

Clause 10, line 29:

?n = 3, ?columns = \[1, 7, 5\], ?ups = \[8, 9, 2\], ?downs = \[-2, -5, 0\], ?column = 3, ?row = 4, ?up = 7, ?down = 1, `Joined0` = \[1, 7, 5, 3\]

- board(3, \[1, 7, 5\], \[8, 9, 2\], \[-2, -5, 0\])
- column(3)
- ?n must be a whole number, because it counts
- 3 not in \[1, 7, 5\]
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- ?column must be a number
- 7 = 4 + 3
- 7 not in \[8, 9, 2\]
- 1 = 4 - 3
- 1 not in \[-2, -5, 0\]
- \[1, 7, 5, 3\] = (...\[1, 7, 5\], 3)

### board(4, \[1, 8, 2, 5\], \[9, 5, 10, 2\], \[-1, 1, -6, 0\])

Clause 10, line 29:

?n = 3, ?columns = \[1, 8, 2\], ?ups = \[5, 10, 2\], ?downs = \[1, -6, 0\], ?column = 5, ?row = 4, ?up = 9, ?down = -1, `Joined0` = \[1, 8, 2, 5\]

- board(3, \[1, 8, 2\], \[5, 10, 2\], \[1, -6, 0\])
- column(5)
- ?n must be a whole number, because it counts
- 5 not in \[1, 8, 2\]
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- ?column must be a number
- 9 = 4 + 5
- 9 not in \[5, 10, 2\]
- -1 = 4 - 5
- -1 not in \[1, -6, 0\]
- \[1, 8, 2, 5\] = (...\[1, 8, 2\], 5)

### board(4, \[1, 8, 2, 7\], \[11, 5, 10, 2\], \[-3, 1, -6, 0\])

Clause 10, line 29:

?n = 3, ?columns = \[1, 8, 2\], ?ups = \[5, 10, 2\], ?downs = \[1, -6, 0\], ?column = 7, ?row = 4, ?up = 11, ?down = -3, `Joined0` = \[1, 8, 2, 7\]

- board(3, \[1, 8, 2\], \[5, 10, 2\], \[1, -6, 0\])
- column(7)
- ?n must be a whole number, because it counts
- 7 not in \[1, 8, 2\]
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- ?column must be a number
- 11 = 4 + 7
- 11 not in \[5, 10, 2\]
- -3 = 4 - 7
- -3 not in \[1, -6, 0\]
- \[1, 8, 2, 7\] = (...\[1, 8, 2\], 7)

### board(4, \[1, 8, 4, 2\], \[6, 7, 10, 2\], \[2, -1, -6, 0\])

Clause 10, line 29:

?n = 3, ?columns = \[1, 8, 4\], ?ups = \[7, 10, 2\], ?downs = \[-1, -6, 0\], ?column = 2, ?row = 4, ?up = 6, ?down = 2, `Joined0` = \[1, 8, 4, 2\]

- board(3, \[1, 8, 4\], \[7, 10, 2\], \[-1, -6, 0\])
- column(2)
- ?n must be a whole number, because it counts
- 2 not in \[1, 8, 4\]
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- ?column must be a number
- 6 = 4 + 2
- 6 not in \[7, 10, 2\]
- 2 = 4 - 2
- 2 not in \[-1, -6, 0\]
- \[1, 8, 4, 2\] = (...\[1, 8, 4\], 2)

### board(4, \[1, 8, 4, 7\], \[11, 7, 10, 2\], \[-3, -1, -6, 0\])

Clause 10, line 29:

?n = 3, ?columns = \[1, 8, 4\], ?ups = \[7, 10, 2\], ?downs = \[-1, -6, 0\], ?column = 7, ?row = 4, ?up = 11, ?down = -3, `Joined0` = \[1, 8, 4, 7\]

- board(3, \[1, 8, 4\], \[7, 10, 2\], \[-1, -6, 0\])
- column(7)
- ?n must be a whole number, because it counts
- 7 not in \[1, 8, 4\]
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- ?column must be a number
- 11 = 4 + 7
- 11 not in \[7, 10, 2\]
- -3 = 4 - 7
- -3 not in \[-1, -6, 0\]
- \[1, 8, 4, 7\] = (...\[1, 8, 4\], 7)

### board(4, \[1, 8, 5, 2\], \[6, 8, 10, 2\], \[2, -2, -6, 0\])

Clause 10, line 29:

?n = 3, ?columns = \[1, 8, 5\], ?ups = \[8, 10, 2\], ?downs = \[-2, -6, 0\], ?column = 2, ?row = 4, ?up = 6, ?down = 2, `Joined0` = \[1, 8, 5, 2\]

- board(3, \[1, 8, 5\], \[8, 10, 2\], \[-2, -6, 0\])
- column(2)
- ?n must be a whole number, because it counts
- 2 not in \[1, 8, 5\]
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- ?column must be a number
- 6 = 4 + 2
- 6 not in \[8, 10, 2\]
- 2 = 4 - 2
- 2 not in \[-2, -6, 0\]
- \[1, 8, 5, 2\] = (...\[1, 8, 5\], 2)

### board(4, \[1, 8, 5, 3\], \[7, 8, 10, 2\], \[1, -2, -6, 0\])

Clause 10, line 29:

?n = 3, ?columns = \[1, 8, 5\], ?ups = \[8, 10, 2\], ?downs = \[-2, -6, 0\], ?column = 3, ?row = 4, ?up = 7, ?down = 1, `Joined0` = \[1, 8, 5, 3\]

- board(3, \[1, 8, 5\], \[8, 10, 2\], \[-2, -6, 0\])
- column(3)
- ?n must be a whole number, because it counts
- 3 not in \[1, 8, 5\]
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- ?column must be a number
- 7 = 4 + 3
- 7 not in \[8, 10, 2\]
- 1 = 4 - 3
- 1 not in \[-2, -6, 0\]
- \[1, 8, 5, 3\] = (...\[1, 8, 5\], 3)

### board(4, \[1, 8, 5, 7\], \[11, 8, 10, 2\], \[-3, -2, -6, 0\])

Clause 10, line 29:

?n = 3, ?columns = \[1, 8, 5\], ?ups = \[8, 10, 2\], ?downs = \[-2, -6, 0\], ?column = 7, ?row = 4, ?up = 11, ?down = -3, `Joined0` = \[1, 8, 5, 7\]

- board(3, \[1, 8, 5\], \[8, 10, 2\], \[-2, -6, 0\])
- column(7)
- ?n must be a whole number, because it counts
- 7 not in \[1, 8, 5\]
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- ?column must be a number
- 11 = 4 + 7
- 11 not in \[8, 10, 2\]
- -3 = 4 - 7
- -3 not in \[-2, -6, 0\]
- \[1, 8, 5, 7\] = (...\[1, 8, 5\], 7)

### board(4, \[1, 8, 6, 2\], \[6, 9, 10, 2\], \[2, -3, -6, 0\])

Clause 10, line 29:

?n = 3, ?columns = \[1, 8, 6\], ?ups = \[9, 10, 2\], ?downs = \[-3, -6, 0\], ?column = 2, ?row = 4, ?up = 6, ?down = 2, `Joined0` = \[1, 8, 6, 2\]

- board(3, \[1, 8, 6\], \[9, 10, 2\], \[-3, -6, 0\])
- column(2)
- ?n must be a whole number, because it counts
- 2 not in \[1, 8, 6\]
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- ?column must be a number
- 6 = 4 + 2
- 6 not in \[9, 10, 2\]
- 2 = 4 - 2
- 2 not in \[-3, -6, 0\]
- \[1, 8, 6, 2\] = (...\[1, 8, 6\], 2)

### board(4, \[1, 8, 6, 3\], \[7, 9, 10, 2\], \[1, -3, -6, 0\])

Clause 10, line 29:

?n = 3, ?columns = \[1, 8, 6\], ?ups = \[9, 10, 2\], ?downs = \[-3, -6, 0\], ?column = 3, ?row = 4, ?up = 7, ?down = 1, `Joined0` = \[1, 8, 6, 3\]

- board(3, \[1, 8, 6\], \[9, 10, 2\], \[-3, -6, 0\])
- column(3)
- ?n must be a whole number, because it counts
- 3 not in \[1, 8, 6\]
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- ?column must be a number
- 7 = 4 + 3
- 7 not in \[9, 10, 2\]
- 1 = 4 - 3
- 1 not in \[-3, -6, 0\]
- \[1, 8, 6, 3\] = (...\[1, 8, 6\], 3)

### board(5, \[1, 3, 5, 2, 4\], \[9, 6, 8, 5, 2\], \[1, 2, -2, -1, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 3, 5, 2\], ?ups = \[6, 8, 5, 2\], ?downs = \[2, -2, -1, 0\], ?column = 4, ?row = 5, ?up = 9, ?down = 1, `Joined0` = \[1, 3, 5, 2, 4\]

- board(4, \[1, 3, 5, 2\], \[6, 8, 5, 2\], \[2, -2, -1, 0\])
- column(4)
- ?n must be a whole number, because it counts
- 4 not in \[1, 3, 5, 2\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 9 = 5 + 4
- 9 not in \[6, 8, 5, 2\]
- 1 = 5 - 4
- 1 not in \[2, -2, -1, 0\]
- \[1, 3, 5, 2, 4\] = (...\[1, 3, 5, 2\], 4)

### board(5, \[1, 3, 5, 2, 8\], \[13, 6, 8, 5, 2\], \[-3, 2, -2, -1, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 3, 5, 2\], ?ups = \[6, 8, 5, 2\], ?downs = \[2, -2, -1, 0\], ?column = 8, ?row = 5, ?up = 13, ?down = -3, `Joined0` = \[1, 3, 5, 2, 8\]

- board(4, \[1, 3, 5, 2\], \[6, 8, 5, 2\], \[2, -2, -1, 0\])
- column(8)
- ?n must be a whole number, because it counts
- 8 not in \[1, 3, 5, 2\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 13 = 5 + 8
- 13 not in \[6, 8, 5, 2\]
- -3 = 5 - 8
- -3 not in \[2, -2, -1, 0\]
- \[1, 3, 5, 2, 8\] = (...\[1, 3, 5, 2\], 8)

### board(5, \[1, 3, 5, 7, 2\], \[7, 11, 8, 5, 2\], \[3, -3, -2, -1, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 3, 5, 7\], ?ups = \[11, 8, 5, 2\], ?downs = \[-3, -2, -1, 0\], ?column = 2, ?row = 5, ?up = 7, ?down = 3, `Joined0` = \[1, 3, 5, 7, 2\]

- board(4, \[1, 3, 5, 7\], \[11, 8, 5, 2\], \[-3, -2, -1, 0\])
- column(2)
- ?n must be a whole number, because it counts
- 2 not in \[1, 3, 5, 7\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 7 = 5 + 2
- 7 not in \[11, 8, 5, 2\]
- 3 = 5 - 2
- 3 not in \[-3, -2, -1, 0\]
- \[1, 3, 5, 7, 2\] = (...\[1, 3, 5, 7\], 2)

### board(5, \[1, 3, 5, 7, 4\], \[9, 11, 8, 5, 2\], \[1, -3, -2, -1, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 3, 5, 7\], ?ups = \[11, 8, 5, 2\], ?downs = \[-3, -2, -1, 0\], ?column = 4, ?row = 5, ?up = 9, ?down = 1, `Joined0` = \[1, 3, 5, 7, 4\]

- board(4, \[1, 3, 5, 7\], \[11, 8, 5, 2\], \[-3, -2, -1, 0\])
- column(4)
- ?n must be a whole number, because it counts
- 4 not in \[1, 3, 5, 7\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 9 = 5 + 4
- 9 not in \[11, 8, 5, 2\]
- 1 = 5 - 4
- 1 not in \[-3, -2, -1, 0\]
- \[1, 3, 5, 7, 4\] = (...\[1, 3, 5, 7\], 4)

### board(5, \[1, 3, 5, 8, 2\], \[7, 12, 8, 5, 2\], \[3, -4, -2, -1, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 3, 5, 8\], ?ups = \[12, 8, 5, 2\], ?downs = \[-4, -2, -1, 0\], ?column = 2, ?row = 5, ?up = 7, ?down = 3, `Joined0` = \[1, 3, 5, 8, 2\]

- board(4, \[1, 3, 5, 8\], \[12, 8, 5, 2\], \[-4, -2, -1, 0\])
- column(2)
- ?n must be a whole number, because it counts
- 2 not in \[1, 3, 5, 8\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 7 = 5 + 2
- 7 not in \[12, 8, 5, 2\]
- 3 = 5 - 2
- 3 not in \[-4, -2, -1, 0\]
- \[1, 3, 5, 8, 2\] = (...\[1, 3, 5, 8\], 2)

### board(5, \[1, 3, 5, 8, 4\], \[9, 12, 8, 5, 2\], \[1, -4, -2, -1, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 3, 5, 8\], ?ups = \[12, 8, 5, 2\], ?downs = \[-4, -2, -1, 0\], ?column = 4, ?row = 5, ?up = 9, ?down = 1, `Joined0` = \[1, 3, 5, 8, 4\]

- board(4, \[1, 3, 5, 8\], \[12, 8, 5, 2\], \[-4, -2, -1, 0\])
- column(4)
- ?n must be a whole number, because it counts
- 4 not in \[1, 3, 5, 8\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 9 = 5 + 4
- 9 not in \[12, 8, 5, 2\]
- 1 = 5 - 4
- 1 not in \[-4, -2, -1, 0\]
- \[1, 3, 5, 8, 4\] = (...\[1, 3, 5, 8\], 4)

### board(5, \[1, 3, 6, 2, 7\], \[12, 6, 9, 5, 2\], \[-2, 2, -3, -1, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 3, 6, 2\], ?ups = \[6, 9, 5, 2\], ?downs = \[2, -3, -1, 0\], ?column = 7, ?row = 5, ?up = 12, ?down = -2, `Joined0` = \[1, 3, 6, 2, 7\]

- board(4, \[1, 3, 6, 2\], \[6, 9, 5, 2\], \[2, -3, -1, 0\])
- column(7)
- ?n must be a whole number, because it counts
- 7 not in \[1, 3, 6, 2\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 12 = 5 + 7
- 12 not in \[6, 9, 5, 2\]
- -2 = 5 - 7
- -2 not in \[2, -3, -1, 0\]
- \[1, 3, 6, 2, 7\] = (...\[1, 3, 6, 2\], 7)

### board(5, \[1, 3, 6, 8, 2\], \[7, 12, 9, 5, 2\], \[3, -4, -3, -1, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 3, 6, 8\], ?ups = \[12, 9, 5, 2\], ?downs = \[-4, -3, -1, 0\], ?column = 2, ?row = 5, ?up = 7, ?down = 3, `Joined0` = \[1, 3, 6, 8, 2\]

- board(4, \[1, 3, 6, 8\], \[12, 9, 5, 2\], \[-4, -3, -1, 0\])
- column(2)
- ?n must be a whole number, because it counts
- 2 not in \[1, 3, 6, 8\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 7 = 5 + 2
- 7 not in \[12, 9, 5, 2\]
- 3 = 5 - 2
- 3 not in \[-4, -3, -1, 0\]
- \[1, 3, 6, 8, 2\] = (...\[1, 3, 6, 8\], 2)

### board(5, \[1, 3, 7, 2, 4\], \[9, 6, 10, 5, 2\], \[1, 2, -4, -1, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 3, 7, 2\], ?ups = \[6, 10, 5, 2\], ?downs = \[2, -4, -1, 0\], ?column = 4, ?row = 5, ?up = 9, ?down = 1, `Joined0` = \[1, 3, 7, 2, 4\]

- board(4, \[1, 3, 7, 2\], \[6, 10, 5, 2\], \[2, -4, -1, 0\])
- column(4)
- ?n must be a whole number, because it counts
- 4 not in \[1, 3, 7, 2\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 9 = 5 + 4
- 9 not in \[6, 10, 5, 2\]
- 1 = 5 - 4
- 1 not in \[2, -4, -1, 0\]
- \[1, 3, 7, 2, 4\] = (...\[1, 3, 7, 2\], 4)

### board(5, \[1, 3, 7, 2, 8\], \[13, 6, 10, 5, 2\], \[-3, 2, -4, -1, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 3, 7, 2\], ?ups = \[6, 10, 5, 2\], ?downs = \[2, -4, -1, 0\], ?column = 8, ?row = 5, ?up = 13, ?down = -3, `Joined0` = \[1, 3, 7, 2, 8\]

- board(4, \[1, 3, 7, 2\], \[6, 10, 5, 2\], \[2, -4, -1, 0\])
- column(8)
- ?n must be a whole number, because it counts
- 8 not in \[1, 3, 7, 2\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 13 = 5 + 8
- 13 not in \[6, 10, 5, 2\]
- -3 = 5 - 8
- -3 not in \[2, -4, -1, 0\]
- \[1, 3, 7, 2, 8\] = (...\[1, 3, 7, 2\], 8)

### board(5, \[1, 3, 8, 2, 4\], \[9, 6, 11, 5, 2\], \[1, 2, -5, -1, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 3, 8, 2\], ?ups = \[6, 11, 5, 2\], ?downs = \[2, -5, -1, 0\], ?column = 4, ?row = 5, ?up = 9, ?down = 1, `Joined0` = \[1, 3, 8, 2, 4\]

- board(4, \[1, 3, 8, 2\], \[6, 11, 5, 2\], \[2, -5, -1, 0\])
- column(4)
- ?n must be a whole number, because it counts
- 4 not in \[1, 3, 8, 2\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 9 = 5 + 4
- 9 not in \[6, 11, 5, 2\]
- 1 = 5 - 4
- 1 not in \[2, -5, -1, 0\]
- \[1, 3, 8, 2, 4\] = (...\[1, 3, 8, 2\], 4)

### board(5, \[1, 3, 8, 2, 7\], \[12, 6, 11, 5, 2\], \[-2, 2, -5, -1, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 3, 8, 2\], ?ups = \[6, 11, 5, 2\], ?downs = \[2, -5, -1, 0\], ?column = 7, ?row = 5, ?up = 12, ?down = -2, `Joined0` = \[1, 3, 8, 2, 7\]

- board(4, \[1, 3, 8, 2\], \[6, 11, 5, 2\], \[2, -5, -1, 0\])
- column(7)
- ?n must be a whole number, because it counts
- 7 not in \[1, 3, 8, 2\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 12 = 5 + 7
- 12 not in \[6, 11, 5, 2\]
- -2 = 5 - 7
- -2 not in \[2, -5, -1, 0\]
- \[1, 3, 8, 2, 7\] = (...\[1, 3, 8, 2\], 7)

### board(5, \[1, 3, 8, 6, 2\], \[7, 10, 11, 5, 2\], \[3, -2, -5, -1, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 3, 8, 6\], ?ups = \[10, 11, 5, 2\], ?downs = \[-2, -5, -1, 0\], ?column = 2, ?row = 5, ?up = 7, ?down = 3, `Joined0` = \[1, 3, 8, 6, 2\]

- board(4, \[1, 3, 8, 6\], \[10, 11, 5, 2\], \[-2, -5, -1, 0\])
- column(2)
- ?n must be a whole number, because it counts
- 2 not in \[1, 3, 8, 6\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 7 = 5 + 2
- 7 not in \[10, 11, 5, 2\]
- 3 = 5 - 2
- 3 not in \[-2, -5, -1, 0\]
- \[1, 3, 8, 6, 2\] = (...\[1, 3, 8, 6\], 2)

### board(5, \[1, 3, 8, 6, 4\], \[9, 10, 11, 5, 2\], \[1, -2, -5, -1, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 3, 8, 6\], ?ups = \[10, 11, 5, 2\], ?downs = \[-2, -5, -1, 0\], ?column = 4, ?row = 5, ?up = 9, ?down = 1, `Joined0` = \[1, 3, 8, 6, 4\]

- board(4, \[1, 3, 8, 6\], \[10, 11, 5, 2\], \[-2, -5, -1, 0\])
- column(4)
- ?n must be a whole number, because it counts
- 4 not in \[1, 3, 8, 6\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 9 = 5 + 4
- 9 not in \[10, 11, 5, 2\]
- 1 = 5 - 4
- 1 not in \[-2, -5, -1, 0\]
- \[1, 3, 8, 6, 4\] = (...\[1, 3, 8, 6\], 4)

### board(5, \[1, 4, 2, 5, 3\], \[8, 9, 5, 6, 2\], \[2, -1, 1, -2, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 4, 2, 5\], ?ups = \[9, 5, 6, 2\], ?downs = \[-1, 1, -2, 0\], ?column = 3, ?row = 5, ?up = 8, ?down = 2, `Joined0` = \[1, 4, 2, 5, 3\]

- board(4, \[1, 4, 2, 5\], \[9, 5, 6, 2\], \[-1, 1, -2, 0\])
- column(3)
- ?n must be a whole number, because it counts
- 3 not in \[1, 4, 2, 5\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 8 = 5 + 3
- 8 not in \[9, 5, 6, 2\]
- 2 = 5 - 3
- 2 not in \[-1, 1, -2, 0\]
- \[1, 4, 2, 5, 3\] = (...\[1, 4, 2, 5\], 3)

### board(5, \[1, 4, 2, 5, 8\], \[13, 9, 5, 6, 2\], \[-3, -1, 1, -2, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 4, 2, 5\], ?ups = \[9, 5, 6, 2\], ?downs = \[-1, 1, -2, 0\], ?column = 8, ?row = 5, ?up = 13, ?down = -3, `Joined0` = \[1, 4, 2, 5, 8\]

- board(4, \[1, 4, 2, 5\], \[9, 5, 6, 2\], \[-1, 1, -2, 0\])
- column(8)
- ?n must be a whole number, because it counts
- 8 not in \[1, 4, 2, 5\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 13 = 5 + 8
- 13 not in \[9, 5, 6, 2\]
- -3 = 5 - 8
- -3 not in \[-1, 1, -2, 0\]
- \[1, 4, 2, 5, 8\] = (...\[1, 4, 2, 5\], 8)

### board(5, \[1, 4, 2, 7, 3\], \[8, 11, 5, 6, 2\], \[2, -3, 1, -2, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 4, 2, 7\], ?ups = \[11, 5, 6, 2\], ?downs = \[-3, 1, -2, 0\], ?column = 3, ?row = 5, ?up = 8, ?down = 2, `Joined0` = \[1, 4, 2, 7, 3\]

- board(4, \[1, 4, 2, 7\], \[11, 5, 6, 2\], \[-3, 1, -2, 0\])
- column(3)
- ?n must be a whole number, because it counts
- 3 not in \[1, 4, 2, 7\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 8 = 5 + 3
- 8 not in \[11, 5, 6, 2\]
- 2 = 5 - 3
- 2 not in \[-3, 1, -2, 0\]
- \[1, 4, 2, 7, 3\] = (...\[1, 4, 2, 7\], 3)

### board(5, \[1, 4, 2, 8, 3\], \[8, 12, 5, 6, 2\], \[2, -4, 1, -2, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 4, 2, 8\], ?ups = \[12, 5, 6, 2\], ?downs = \[-4, 1, -2, 0\], ?column = 3, ?row = 5, ?up = 8, ?down = 2, `Joined0` = \[1, 4, 2, 8, 3\]

- board(4, \[1, 4, 2, 8\], \[12, 5, 6, 2\], \[-4, 1, -2, 0\])
- column(3)
- ?n must be a whole number, because it counts
- 3 not in \[1, 4, 2, 8\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 8 = 5 + 3
- 8 not in \[12, 5, 6, 2\]
- 2 = 5 - 3
- 2 not in \[-4, 1, -2, 0\]
- \[1, 4, 2, 8, 3\] = (...\[1, 4, 2, 8\], 3)

### board(5, \[1, 4, 2, 8, 6\], \[11, 12, 5, 6, 2\], \[-1, -4, 1, -2, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 4, 2, 8\], ?ups = \[12, 5, 6, 2\], ?downs = \[-4, 1, -2, 0\], ?column = 6, ?row = 5, ?up = 11, ?down = -1, `Joined0` = \[1, 4, 2, 8, 6\]

- board(4, \[1, 4, 2, 8\], \[12, 5, 6, 2\], \[-4, 1, -2, 0\])
- column(6)
- ?n must be a whole number, because it counts
- 6 not in \[1, 4, 2, 8\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 11 = 5 + 6
- 11 not in \[12, 5, 6, 2\]
- -1 = 5 - 6
- -1 not in \[-4, 1, -2, 0\]
- \[1, 4, 2, 8, 6\] = (...\[1, 4, 2, 8\], 6)

### board(5, \[1, 4, 6, 8, 2\], \[7, 12, 9, 6, 2\], \[3, -4, -3, -2, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 4, 6, 8\], ?ups = \[12, 9, 6, 2\], ?downs = \[-4, -3, -2, 0\], ?column = 2, ?row = 5, ?up = 7, ?down = 3, `Joined0` = \[1, 4, 6, 8, 2\]

- board(4, \[1, 4, 6, 8\], \[12, 9, 6, 2\], \[-4, -3, -2, 0\])
- column(2)
- ?n must be a whole number, because it counts
- 2 not in \[1, 4, 6, 8\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 7 = 5 + 2
- 7 not in \[12, 9, 6, 2\]
- 3 = 5 - 2
- 3 not in \[-4, -3, -2, 0\]
- \[1, 4, 6, 8, 2\] = (...\[1, 4, 6, 8\], 2)

### board(5, \[1, 4, 6, 8, 3\], \[8, 12, 9, 6, 2\], \[2, -4, -3, -2, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 4, 6, 8\], ?ups = \[12, 9, 6, 2\], ?downs = \[-4, -3, -2, 0\], ?column = 3, ?row = 5, ?up = 8, ?down = 2, `Joined0` = \[1, 4, 6, 8, 3\]

- board(4, \[1, 4, 6, 8\], \[12, 9, 6, 2\], \[-4, -3, -2, 0\])
- column(3)
- ?n must be a whole number, because it counts
- 3 not in \[1, 4, 6, 8\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 8 = 5 + 3
- 8 not in \[12, 9, 6, 2\]
- 2 = 5 - 3
- 2 not in \[-4, -3, -2, 0\]
- \[1, 4, 6, 8, 3\] = (...\[1, 4, 6, 8\], 3)

### board(5, \[1, 4, 7, 3, 6\], \[11, 7, 10, 6, 2\], \[-1, 1, -4, -2, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 4, 7, 3\], ?ups = \[7, 10, 6, 2\], ?downs = \[1, -4, -2, 0\], ?column = 6, ?row = 5, ?up = 11, ?down = -1, `Joined0` = \[1, 4, 7, 3, 6\]

- board(4, \[1, 4, 7, 3\], \[7, 10, 6, 2\], \[1, -4, -2, 0\])
- column(6)
- ?n must be a whole number, because it counts
- 6 not in \[1, 4, 7, 3\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 11 = 5 + 6
- 11 not in \[7, 10, 6, 2\]
- -1 = 5 - 6
- -1 not in \[1, -4, -2, 0\]
- \[1, 4, 7, 3, 6\] = (...\[1, 4, 7, 3\], 6)

### board(5, \[1, 4, 7, 3, 8\], \[13, 7, 10, 6, 2\], \[-3, 1, -4, -2, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 4, 7, 3\], ?ups = \[7, 10, 6, 2\], ?downs = \[1, -4, -2, 0\], ?column = 8, ?row = 5, ?up = 13, ?down = -3, `Joined0` = \[1, 4, 7, 3, 8\]

- board(4, \[1, 4, 7, 3\], \[7, 10, 6, 2\], \[1, -4, -2, 0\])
- column(8)
- ?n must be a whole number, because it counts
- 8 not in \[1, 4, 7, 3\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 13 = 5 + 8
- 13 not in \[7, 10, 6, 2\]
- -3 = 5 - 8
- -3 not in \[1, -4, -2, 0\]
- \[1, 4, 7, 3, 8\] = (...\[1, 4, 7, 3\], 8)

### board(5, \[1, 4, 7, 5, 2\], \[7, 9, 10, 6, 2\], \[3, -1, -4, -2, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 4, 7, 5\], ?ups = \[9, 10, 6, 2\], ?downs = \[-1, -4, -2, 0\], ?column = 2, ?row = 5, ?up = 7, ?down = 3, `Joined0` = \[1, 4, 7, 5, 2\]

- board(4, \[1, 4, 7, 5\], \[9, 10, 6, 2\], \[-1, -4, -2, 0\])
- column(2)
- ?n must be a whole number, because it counts
- 2 not in \[1, 4, 7, 5\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 7 = 5 + 2
- 7 not in \[9, 10, 6, 2\]
- 3 = 5 - 2
- 3 not in \[-1, -4, -2, 0\]
- \[1, 4, 7, 5, 2\] = (...\[1, 4, 7, 5\], 2)

### board(5, \[1, 4, 7, 5, 3\], \[8, 9, 10, 6, 2\], \[2, -1, -4, -2, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 4, 7, 5\], ?ups = \[9, 10, 6, 2\], ?downs = \[-1, -4, -2, 0\], ?column = 3, ?row = 5, ?up = 8, ?down = 2, `Joined0` = \[1, 4, 7, 5, 3\]

- board(4, \[1, 4, 7, 5\], \[9, 10, 6, 2\], \[-1, -4, -2, 0\])
- column(3)
- ?n must be a whole number, because it counts
- 3 not in \[1, 4, 7, 5\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 8 = 5 + 3
- 8 not in \[9, 10, 6, 2\]
- 2 = 5 - 3
- 2 not in \[-1, -4, -2, 0\]
- \[1, 4, 7, 5, 3\] = (...\[1, 4, 7, 5\], 3)

### board(5, \[1, 4, 7, 5, 8\], \[13, 9, 10, 6, 2\], \[-3, -1, -4, -2, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 4, 7, 5\], ?ups = \[9, 10, 6, 2\], ?downs = \[-1, -4, -2, 0\], ?column = 8, ?row = 5, ?up = 13, ?down = -3, `Joined0` = \[1, 4, 7, 5, 8\]

- board(4, \[1, 4, 7, 5\], \[9, 10, 6, 2\], \[-1, -4, -2, 0\])
- column(8)
- ?n must be a whole number, because it counts
- 8 not in \[1, 4, 7, 5\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 13 = 5 + 8
- 13 not in \[9, 10, 6, 2\]
- -3 = 5 - 8
- -3 not in \[-1, -4, -2, 0\]
- \[1, 4, 7, 5, 8\] = (...\[1, 4, 7, 5\], 8)

### board(5, \[1, 4, 8, 5, 2\], \[7, 9, 11, 6, 2\], \[3, -1, -5, -2, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 4, 8, 5\], ?ups = \[9, 11, 6, 2\], ?downs = \[-1, -5, -2, 0\], ?column = 2, ?row = 5, ?up = 7, ?down = 3, `Joined0` = \[1, 4, 8, 5, 2\]

- board(4, \[1, 4, 8, 5\], \[9, 11, 6, 2\], \[-1, -5, -2, 0\])
- column(2)
- ?n must be a whole number, because it counts
- 2 not in \[1, 4, 8, 5\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 7 = 5 + 2
- 7 not in \[9, 11, 6, 2\]
- 3 = 5 - 2
- 3 not in \[-1, -5, -2, 0\]
- \[1, 4, 8, 5, 2\] = (...\[1, 4, 8, 5\], 2)

### board(5, \[1, 4, 8, 5, 3\], \[8, 9, 11, 6, 2\], \[2, -1, -5, -2, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 4, 8, 5\], ?ups = \[9, 11, 6, 2\], ?downs = \[-1, -5, -2, 0\], ?column = 3, ?row = 5, ?up = 8, ?down = 2, `Joined0` = \[1, 4, 8, 5, 3\]

- board(4, \[1, 4, 8, 5\], \[9, 11, 6, 2\], \[-1, -5, -2, 0\])
- column(3)
- ?n must be a whole number, because it counts
- 3 not in \[1, 4, 8, 5\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 8 = 5 + 3
- 8 not in \[9, 11, 6, 2\]
- 2 = 5 - 3
- 2 not in \[-1, -5, -2, 0\]
- \[1, 4, 8, 5, 3\] = (...\[1, 4, 8, 5\], 3)

### board(5, \[1, 5, 2, 6, 3\], \[8, 10, 5, 7, 2\], \[2, -2, 1, -3, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 5, 2, 6\], ?ups = \[10, 5, 7, 2\], ?downs = \[-2, 1, -3, 0\], ?column = 3, ?row = 5, ?up = 8, ?down = 2, `Joined0` = \[1, 5, 2, 6, 3\]

- board(4, \[1, 5, 2, 6\], \[10, 5, 7, 2\], \[-2, 1, -3, 0\])
- column(3)
- ?n must be a whole number, because it counts
- 3 not in \[1, 5, 2, 6\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 8 = 5 + 3
- 8 not in \[10, 5, 7, 2\]
- 2 = 5 - 3
- 2 not in \[-2, 1, -3, 0\]
- \[1, 5, 2, 6, 3\] = (...\[1, 5, 2, 6\], 3)

### board(5, \[1, 5, 2, 8, 3\], \[8, 12, 5, 7, 2\], \[2, -4, 1, -3, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 5, 2, 8\], ?ups = \[12, 5, 7, 2\], ?downs = \[-4, 1, -3, 0\], ?column = 3, ?row = 5, ?up = 8, ?down = 2, `Joined0` = \[1, 5, 2, 8, 3\]

- board(4, \[1, 5, 2, 8\], \[12, 5, 7, 2\], \[-4, 1, -3, 0\])
- column(3)
- ?n must be a whole number, because it counts
- 3 not in \[1, 5, 2, 8\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 8 = 5 + 3
- 8 not in \[12, 5, 7, 2\]
- 2 = 5 - 3
- 2 not in \[-4, 1, -3, 0\]
- \[1, 5, 2, 8, 3\] = (...\[1, 5, 2, 8\], 3)

### board(5, \[1, 5, 2, 8, 6\], \[11, 12, 5, 7, 2\], \[-1, -4, 1, -3, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 5, 2, 8\], ?ups = \[12, 5, 7, 2\], ?downs = \[-4, 1, -3, 0\], ?column = 6, ?row = 5, ?up = 11, ?down = -1, `Joined0` = \[1, 5, 2, 8, 6\]

- board(4, \[1, 5, 2, 8\], \[12, 5, 7, 2\], \[-4, 1, -3, 0\])
- column(6)
- ?n must be a whole number, because it counts
- 6 not in \[1, 5, 2, 8\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 11 = 5 + 6
- 11 not in \[12, 5, 7, 2\]
- -1 = 5 - 6
- -1 not in \[-4, 1, -3, 0\]
- \[1, 5, 2, 8, 6\] = (...\[1, 5, 2, 8\], 6)

### board(5, \[1, 5, 7, 2, 4\], \[9, 6, 10, 7, 2\], \[1, 2, -4, -3, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 5, 7, 2\], ?ups = \[6, 10, 7, 2\], ?downs = \[2, -4, -3, 0\], ?column = 4, ?row = 5, ?up = 9, ?down = 1, `Joined0` = \[1, 5, 7, 2, 4\]

- board(4, \[1, 5, 7, 2\], \[6, 10, 7, 2\], \[2, -4, -3, 0\])
- column(4)
- ?n must be a whole number, because it counts
- 4 not in \[1, 5, 7, 2\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 9 = 5 + 4
- 9 not in \[6, 10, 7, 2\]
- 1 = 5 - 4
- 1 not in \[2, -4, -3, 0\]
- \[1, 5, 7, 2, 4\] = (...\[1, 5, 7, 2\], 4)

### board(5, \[1, 5, 7, 2, 6\], \[11, 6, 10, 7, 2\], \[-1, 2, -4, -3, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 5, 7, 2\], ?ups = \[6, 10, 7, 2\], ?downs = \[2, -4, -3, 0\], ?column = 6, ?row = 5, ?up = 11, ?down = -1, `Joined0` = \[1, 5, 7, 2, 6\]

- board(4, \[1, 5, 7, 2\], \[6, 10, 7, 2\], \[2, -4, -3, 0\])
- column(6)
- ?n must be a whole number, because it counts
- 6 not in \[1, 5, 7, 2\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 11 = 5 + 6
- 11 not in \[6, 10, 7, 2\]
- -1 = 5 - 6
- -1 not in \[2, -4, -3, 0\]
- \[1, 5, 7, 2, 6\] = (...\[1, 5, 7, 2\], 6)

### board(5, \[1, 5, 8, 2, 4\], \[9, 6, 11, 7, 2\], \[1, 2, -5, -3, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 5, 8, 2\], ?ups = \[6, 11, 7, 2\], ?downs = \[2, -5, -3, 0\], ?column = 4, ?row = 5, ?up = 9, ?down = 1, `Joined0` = \[1, 5, 8, 2, 4\]

- board(4, \[1, 5, 8, 2\], \[6, 11, 7, 2\], \[2, -5, -3, 0\])
- column(4)
- ?n must be a whole number, because it counts
- 4 not in \[1, 5, 8, 2\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 9 = 5 + 4
- 9 not in \[6, 11, 7, 2\]
- 1 = 5 - 4
- 1 not in \[2, -5, -3, 0\]
- \[1, 5, 8, 2, 4\] = (...\[1, 5, 8, 2\], 4)

### board(5, \[1, 5, 8, 2, 7\], \[12, 6, 11, 7, 2\], \[-2, 2, -5, -3, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 5, 8, 2\], ?ups = \[6, 11, 7, 2\], ?downs = \[2, -5, -3, 0\], ?column = 7, ?row = 5, ?up = 12, ?down = -2, `Joined0` = \[1, 5, 8, 2, 7\]

- board(4, \[1, 5, 8, 2\], \[6, 11, 7, 2\], \[2, -5, -3, 0\])
- column(7)
- ?n must be a whole number, because it counts
- 7 not in \[1, 5, 8, 2\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 12 = 5 + 7
- 12 not in \[6, 11, 7, 2\]
- -2 = 5 - 7
- -2 not in \[2, -5, -3, 0\]
- \[1, 5, 8, 2, 7\] = (...\[1, 5, 8, 2\], 7)

### board(5, \[1, 5, 8, 6, 4\], \[9, 10, 11, 7, 2\], \[1, -2, -5, -3, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 5, 8, 6\], ?ups = \[10, 11, 7, 2\], ?downs = \[-2, -5, -3, 0\], ?column = 4, ?row = 5, ?up = 9, ?down = 1, `Joined0` = \[1, 5, 8, 6, 4\]

- board(4, \[1, 5, 8, 6\], \[10, 11, 7, 2\], \[-2, -5, -3, 0\])
- column(4)
- ?n must be a whole number, because it counts
- 4 not in \[1, 5, 8, 6\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 9 = 5 + 4
- 9 not in \[10, 11, 7, 2\]
- 1 = 5 - 4
- 1 not in \[-2, -5, -3, 0\]
- \[1, 5, 8, 6, 4\] = (...\[1, 5, 8, 6\], 4)

### board(5, \[1, 6, 2, 5, 7\], \[12, 9, 5, 8, 2\], \[-2, -1, 1, -4, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 6, 2, 5\], ?ups = \[9, 5, 8, 2\], ?downs = \[-1, 1, -4, 0\], ?column = 7, ?row = 5, ?up = 12, ?down = -2, `Joined0` = \[1, 6, 2, 5, 7\]

- board(4, \[1, 6, 2, 5\], \[9, 5, 8, 2\], \[-1, 1, -4, 0\])
- column(7)
- ?n must be a whole number, because it counts
- 7 not in \[1, 6, 2, 5\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 12 = 5 + 7
- 12 not in \[9, 5, 8, 2\]
- -2 = 5 - 7
- -2 not in \[-1, 1, -4, 0\]
- \[1, 6, 2, 5, 7\] = (...\[1, 6, 2, 5\], 7)

### board(5, \[1, 6, 2, 5, 8\], \[13, 9, 5, 8, 2\], \[-3, -1, 1, -4, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 6, 2, 5\], ?ups = \[9, 5, 8, 2\], ?downs = \[-1, 1, -4, 0\], ?column = 8, ?row = 5, ?up = 13, ?down = -3, `Joined0` = \[1, 6, 2, 5, 8\]

- board(4, \[1, 6, 2, 5\], \[9, 5, 8, 2\], \[-1, 1, -4, 0\])
- column(8)
- ?n must be a whole number, because it counts
- 8 not in \[1, 6, 2, 5\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 13 = 5 + 8
- 13 not in \[9, 5, 8, 2\]
- -3 = 5 - 8
- -3 not in \[-1, 1, -4, 0\]
- \[1, 6, 2, 5, 8\] = (...\[1, 6, 2, 5\], 8)

### board(5, \[1, 6, 4, 2, 7\], \[12, 6, 7, 8, 2\], \[-2, 2, -1, -4, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 6, 4, 2\], ?ups = \[6, 7, 8, 2\], ?downs = \[2, -1, -4, 0\], ?column = 7, ?row = 5, ?up = 12, ?down = -2, `Joined0` = \[1, 6, 4, 2, 7\]

- board(4, \[1, 6, 4, 2\], \[6, 7, 8, 2\], \[2, -1, -4, 0\])
- column(7)
- ?n must be a whole number, because it counts
- 7 not in \[1, 6, 4, 2\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 12 = 5 + 7
- 12 not in \[6, 7, 8, 2\]
- -2 = 5 - 7
- -2 not in \[2, -1, -4, 0\]
- \[1, 6, 4, 2, 7\] = (...\[1, 6, 4, 2\], 7)

### board(5, \[1, 6, 4, 2, 8\], \[13, 6, 7, 8, 2\], \[-3, 2, -1, -4, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 6, 4, 2\], ?ups = \[6, 7, 8, 2\], ?downs = \[2, -1, -4, 0\], ?column = 8, ?row = 5, ?up = 13, ?down = -3, `Joined0` = \[1, 6, 4, 2, 8\]

- board(4, \[1, 6, 4, 2\], \[6, 7, 8, 2\], \[2, -1, -4, 0\])
- column(8)
- ?n must be a whole number, because it counts
- 8 not in \[1, 6, 4, 2\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 13 = 5 + 8
- 13 not in \[6, 7, 8, 2\]
- -3 = 5 - 8
- -3 not in \[2, -1, -4, 0\]
- \[1, 6, 4, 2, 8\] = (...\[1, 6, 4, 2\], 8)

### board(5, \[1, 6, 8, 2, 4\], \[9, 6, 11, 8, 2\], \[1, 2, -5, -4, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 6, 8, 2\], ?ups = \[6, 11, 8, 2\], ?downs = \[2, -5, -4, 0\], ?column = 4, ?row = 5, ?up = 9, ?down = 1, `Joined0` = \[1, 6, 8, 2, 4\]

- board(4, \[1, 6, 8, 2\], \[6, 11, 8, 2\], \[2, -5, -4, 0\])
- column(4)
- ?n must be a whole number, because it counts
- 4 not in \[1, 6, 8, 2\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 9 = 5 + 4
- 9 not in \[6, 11, 8, 2\]
- 1 = 5 - 4
- 1 not in \[2, -5, -4, 0\]
- \[1, 6, 8, 2, 4\] = (...\[1, 6, 8, 2\], 4)

### board(5, \[1, 6, 8, 2, 7\], \[12, 6, 11, 8, 2\], \[-2, 2, -5, -4, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 6, 8, 2\], ?ups = \[6, 11, 8, 2\], ?downs = \[2, -5, -4, 0\], ?column = 7, ?row = 5, ?up = 12, ?down = -2, `Joined0` = \[1, 6, 8, 2, 7\]

- board(4, \[1, 6, 8, 2\], \[6, 11, 8, 2\], \[2, -5, -4, 0\])
- column(7)
- ?n must be a whole number, because it counts
- 7 not in \[1, 6, 8, 2\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 12 = 5 + 7
- 12 not in \[6, 11, 8, 2\]
- -2 = 5 - 7
- -2 not in \[2, -5, -4, 0\]
- \[1, 6, 8, 2, 7\] = (...\[1, 6, 8, 2\], 7)

### board(5, \[1, 6, 8, 5, 2\], \[7, 9, 11, 8, 2\], \[3, -1, -5, -4, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 6, 8, 5\], ?ups = \[9, 11, 8, 2\], ?downs = \[-1, -5, -4, 0\], ?column = 2, ?row = 5, ?up = 7, ?down = 3, `Joined0` = \[1, 6, 8, 5, 2\]

- board(4, \[1, 6, 8, 5\], \[9, 11, 8, 2\], \[-1, -5, -4, 0\])
- column(2)
- ?n must be a whole number, because it counts
- 2 not in \[1, 6, 8, 5\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 7 = 5 + 2
- 7 not in \[9, 11, 8, 2\]
- 3 = 5 - 2
- 3 not in \[-1, -5, -4, 0\]
- \[1, 6, 8, 5, 2\] = (...\[1, 6, 8, 5\], 2)

### board(5, \[1, 6, 8, 5, 7\], \[12, 9, 11, 8, 2\], \[-2, -1, -5, -4, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 6, 8, 5\], ?ups = \[9, 11, 8, 2\], ?downs = \[-1, -5, -4, 0\], ?column = 7, ?row = 5, ?up = 12, ?down = -2, `Joined0` = \[1, 6, 8, 5, 7\]

- board(4, \[1, 6, 8, 5\], \[9, 11, 8, 2\], \[-1, -5, -4, 0\])
- column(7)
- ?n must be a whole number, because it counts
- 7 not in \[1, 6, 8, 5\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 12 = 5 + 7
- 12 not in \[9, 11, 8, 2\]
- -2 = 5 - 7
- -2 not in \[-1, -5, -4, 0\]
- \[1, 6, 8, 5, 7\] = (...\[1, 6, 8, 5\], 7)

### board(5, \[1, 7, 2, 6, 3\], \[8, 10, 5, 9, 2\], \[2, -2, 1, -5, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 7, 2, 6\], ?ups = \[10, 5, 9, 2\], ?downs = \[-2, 1, -5, 0\], ?column = 3, ?row = 5, ?up = 8, ?down = 2, `Joined0` = \[1, 7, 2, 6, 3\]

- board(4, \[1, 7, 2, 6\], \[10, 5, 9, 2\], \[-2, 1, -5, 0\])
- column(3)
- ?n must be a whole number, because it counts
- 3 not in \[1, 7, 2, 6\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 8 = 5 + 3
- 8 not in \[10, 5, 9, 2\]
- 2 = 5 - 3
- 2 not in \[-2, 1, -5, 0\]
- \[1, 7, 2, 6, 3\] = (...\[1, 7, 2, 6\], 3)

### board(5, \[1, 7, 2, 6, 8\], \[13, 10, 5, 9, 2\], \[-3, -2, 1, -5, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 7, 2, 6\], ?ups = \[10, 5, 9, 2\], ?downs = \[-2, 1, -5, 0\], ?column = 8, ?row = 5, ?up = 13, ?down = -3, `Joined0` = \[1, 7, 2, 6, 8\]

- board(4, \[1, 7, 2, 6\], \[10, 5, 9, 2\], \[-2, 1, -5, 0\])
- column(8)
- ?n must be a whole number, because it counts
- 8 not in \[1, 7, 2, 6\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 13 = 5 + 8
- 13 not in \[10, 5, 9, 2\]
- -3 = 5 - 8
- -3 not in \[-2, 1, -5, 0\]
- \[1, 7, 2, 6, 8\] = (...\[1, 7, 2, 6\], 8)

### board(5, \[1, 7, 2, 8, 3\], \[8, 12, 5, 9, 2\], \[2, -4, 1, -5, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 7, 2, 8\], ?ups = \[12, 5, 9, 2\], ?downs = \[-4, 1, -5, 0\], ?column = 3, ?row = 5, ?up = 8, ?down = 2, `Joined0` = \[1, 7, 2, 8, 3\]

- board(4, \[1, 7, 2, 8\], \[12, 5, 9, 2\], \[-4, 1, -5, 0\])
- column(3)
- ?n must be a whole number, because it counts
- 3 not in \[1, 7, 2, 8\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 8 = 5 + 3
- 8 not in \[12, 5, 9, 2\]
- 2 = 5 - 3
- 2 not in \[-4, 1, -5, 0\]
- \[1, 7, 2, 8, 3\] = (...\[1, 7, 2, 8\], 3)

### board(5, \[1, 7, 2, 8, 6\], \[11, 12, 5, 9, 2\], \[-1, -4, 1, -5, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 7, 2, 8\], ?ups = \[12, 5, 9, 2\], ?downs = \[-4, 1, -5, 0\], ?column = 6, ?row = 5, ?up = 11, ?down = -1, `Joined0` = \[1, 7, 2, 8, 6\]

- board(4, \[1, 7, 2, 8\], \[12, 5, 9, 2\], \[-4, 1, -5, 0\])
- column(6)
- ?n must be a whole number, because it counts
- 6 not in \[1, 7, 2, 8\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 11 = 5 + 6
- 11 not in \[12, 5, 9, 2\]
- -1 = 5 - 6
- -1 not in \[-4, 1, -5, 0\]
- \[1, 7, 2, 8, 6\] = (...\[1, 7, 2, 8\], 6)

### board(5, \[1, 7, 4, 2, 8\], \[13, 6, 7, 9, 2\], \[-3, 2, -1, -5, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 7, 4, 2\], ?ups = \[6, 7, 9, 2\], ?downs = \[2, -1, -5, 0\], ?column = 8, ?row = 5, ?up = 13, ?down = -3, `Joined0` = \[1, 7, 4, 2, 8\]

- board(4, \[1, 7, 4, 2\], \[6, 7, 9, 2\], \[2, -1, -5, 0\])
- column(8)
- ?n must be a whole number, because it counts
- 8 not in \[1, 7, 4, 2\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 13 = 5 + 8
- 13 not in \[6, 7, 9, 2\]
- -3 = 5 - 8
- -3 not in \[2, -1, -5, 0\]
- \[1, 7, 4, 2, 8\] = (...\[1, 7, 4, 2\], 8)

### board(5, \[1, 7, 4, 6, 3\], \[8, 10, 7, 9, 2\], \[2, -2, -1, -5, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 7, 4, 6\], ?ups = \[10, 7, 9, 2\], ?downs = \[-2, -1, -5, 0\], ?column = 3, ?row = 5, ?up = 8, ?down = 2, `Joined0` = \[1, 7, 4, 6, 3\]

- board(4, \[1, 7, 4, 6\], \[10, 7, 9, 2\], \[-2, -1, -5, 0\])
- column(3)
- ?n must be a whole number, because it counts
- 3 not in \[1, 7, 4, 6\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 8 = 5 + 3
- 8 not in \[10, 7, 9, 2\]
- 2 = 5 - 3
- 2 not in \[-2, -1, -5, 0\]
- \[1, 7, 4, 6, 3\] = (...\[1, 7, 4, 6\], 3)

### board(5, \[1, 7, 4, 8, 3\], \[8, 12, 7, 9, 2\], \[2, -4, -1, -5, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 7, 4, 8\], ?ups = \[12, 7, 9, 2\], ?downs = \[-4, -1, -5, 0\], ?column = 3, ?row = 5, ?up = 8, ?down = 2, `Joined0` = \[1, 7, 4, 8, 3\]

- board(4, \[1, 7, 4, 8\], \[12, 7, 9, 2\], \[-4, -1, -5, 0\])
- column(3)
- ?n must be a whole number, because it counts
- 3 not in \[1, 7, 4, 8\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 8 = 5 + 3
- 8 not in \[12, 7, 9, 2\]
- 2 = 5 - 3
- 2 not in \[-4, -1, -5, 0\]
- \[1, 7, 4, 8, 3\] = (...\[1, 7, 4, 8\], 3)

### board(5, \[1, 7, 5, 2, 6\], \[11, 6, 8, 9, 2\], \[-1, 2, -2, -5, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 7, 5, 2\], ?ups = \[6, 8, 9, 2\], ?downs = \[2, -2, -5, 0\], ?column = 6, ?row = 5, ?up = 11, ?down = -1, `Joined0` = \[1, 7, 5, 2, 6\]

- board(4, \[1, 7, 5, 2\], \[6, 8, 9, 2\], \[2, -2, -5, 0\])
- column(6)
- ?n must be a whole number, because it counts
- 6 not in \[1, 7, 5, 2\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 11 = 5 + 6
- 11 not in \[6, 8, 9, 2\]
- -1 = 5 - 6
- -1 not in \[2, -2, -5, 0\]
- \[1, 7, 5, 2, 6\] = (...\[1, 7, 5, 2\], 6)

### board(5, \[1, 7, 5, 2, 8\], \[13, 6, 8, 9, 2\], \[-3, 2, -2, -5, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 7, 5, 2\], ?ups = \[6, 8, 9, 2\], ?downs = \[2, -2, -5, 0\], ?column = 8, ?row = 5, ?up = 13, ?down = -3, `Joined0` = \[1, 7, 5, 2, 8\]

- board(4, \[1, 7, 5, 2\], \[6, 8, 9, 2\], \[2, -2, -5, 0\])
- column(8)
- ?n must be a whole number, because it counts
- 8 not in \[1, 7, 5, 2\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 13 = 5 + 8
- 13 not in \[6, 8, 9, 2\]
- -3 = 5 - 8
- -3 not in \[2, -2, -5, 0\]
- \[1, 7, 5, 2, 8\] = (...\[1, 7, 5, 2\], 8)

### board(5, \[1, 7, 5, 3, 6\], \[11, 7, 8, 9, 2\], \[-1, 1, -2, -5, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 7, 5, 3\], ?ups = \[7, 8, 9, 2\], ?downs = \[1, -2, -5, 0\], ?column = 6, ?row = 5, ?up = 11, ?down = -1, `Joined0` = \[1, 7, 5, 3, 6\]

- board(4, \[1, 7, 5, 3\], \[7, 8, 9, 2\], \[1, -2, -5, 0\])
- column(6)
- ?n must be a whole number, because it counts
- 6 not in \[1, 7, 5, 3\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 11 = 5 + 6
- 11 not in \[7, 8, 9, 2\]
- -1 = 5 - 6
- -1 not in \[1, -2, -5, 0\]
- \[1, 7, 5, 3, 6\] = (...\[1, 7, 5, 3\], 6)

### board(5, \[1, 7, 5, 3, 8\], \[13, 7, 8, 9, 2\], \[-3, 1, -2, -5, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 7, 5, 3\], ?ups = \[7, 8, 9, 2\], ?downs = \[1, -2, -5, 0\], ?column = 8, ?row = 5, ?up = 13, ?down = -3, `Joined0` = \[1, 7, 5, 3, 8\]

- board(4, \[1, 7, 5, 3\], \[7, 8, 9, 2\], \[1, -2, -5, 0\])
- column(8)
- ?n must be a whole number, because it counts
- 8 not in \[1, 7, 5, 3\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 13 = 5 + 8
- 13 not in \[7, 8, 9, 2\]
- -3 = 5 - 8
- -3 not in \[1, -2, -5, 0\]
- \[1, 7, 5, 3, 8\] = (...\[1, 7, 5, 3\], 8)

### board(5, \[1, 7, 5, 8, 6\], \[11, 12, 8, 9, 2\], \[-1, -4, -2, -5, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 7, 5, 8\], ?ups = \[12, 8, 9, 2\], ?downs = \[-4, -2, -5, 0\], ?column = 6, ?row = 5, ?up = 11, ?down = -1, `Joined0` = \[1, 7, 5, 8, 6\]

- board(4, \[1, 7, 5, 8\], \[12, 8, 9, 2\], \[-4, -2, -5, 0\])
- column(6)
- ?n must be a whole number, because it counts
- 6 not in \[1, 7, 5, 8\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 11 = 5 + 6
- 11 not in \[12, 8, 9, 2\]
- -1 = 5 - 6
- -1 not in \[-4, -2, -5, 0\]
- \[1, 7, 5, 8, 6\] = (...\[1, 7, 5, 8\], 6)

### board(5, \[1, 8, 2, 5, 3\], \[8, 9, 5, 10, 2\], \[2, -1, 1, -6, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 8, 2, 5\], ?ups = \[9, 5, 10, 2\], ?downs = \[-1, 1, -6, 0\], ?column = 3, ?row = 5, ?up = 8, ?down = 2, `Joined0` = \[1, 8, 2, 5, 3\]

- board(4, \[1, 8, 2, 5\], \[9, 5, 10, 2\], \[-1, 1, -6, 0\])
- column(3)
- ?n must be a whole number, because it counts
- 3 not in \[1, 8, 2, 5\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 8 = 5 + 3
- 8 not in \[9, 5, 10, 2\]
- 2 = 5 - 3
- 2 not in \[-1, 1, -6, 0\]
- \[1, 8, 2, 5, 3\] = (...\[1, 8, 2, 5\], 3)

### board(5, \[1, 8, 2, 5, 7\], \[12, 9, 5, 10, 2\], \[-2, -1, 1, -6, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 8, 2, 5\], ?ups = \[9, 5, 10, 2\], ?downs = \[-1, 1, -6, 0\], ?column = 7, ?row = 5, ?up = 12, ?down = -2, `Joined0` = \[1, 8, 2, 5, 7\]

- board(4, \[1, 8, 2, 5\], \[9, 5, 10, 2\], \[-1, 1, -6, 0\])
- column(7)
- ?n must be a whole number, because it counts
- 7 not in \[1, 8, 2, 5\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 12 = 5 + 7
- 12 not in \[9, 5, 10, 2\]
- -2 = 5 - 7
- -2 not in \[-1, 1, -6, 0\]
- \[1, 8, 2, 5, 7\] = (...\[1, 8, 2, 5\], 7)

### board(5, \[1, 8, 2, 7, 3\], \[8, 11, 5, 10, 2\], \[2, -3, 1, -6, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 8, 2, 7\], ?ups = \[11, 5, 10, 2\], ?downs = \[-3, 1, -6, 0\], ?column = 3, ?row = 5, ?up = 8, ?down = 2, `Joined0` = \[1, 8, 2, 7, 3\]

- board(4, \[1, 8, 2, 7\], \[11, 5, 10, 2\], \[-3, 1, -6, 0\])
- column(3)
- ?n must be a whole number, because it counts
- 3 not in \[1, 8, 2, 7\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 8 = 5 + 3
- 8 not in \[11, 5, 10, 2\]
- 2 = 5 - 3
- 2 not in \[-3, 1, -6, 0\]
- \[1, 8, 2, 7, 3\] = (...\[1, 8, 2, 7\], 3)

### board(5, \[1, 8, 4, 2, 7\], \[12, 6, 7, 10, 2\], \[-2, 2, -1, -6, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 8, 4, 2\], ?ups = \[6, 7, 10, 2\], ?downs = \[2, -1, -6, 0\], ?column = 7, ?row = 5, ?up = 12, ?down = -2, `Joined0` = \[1, 8, 4, 2, 7\]

- board(4, \[1, 8, 4, 2\], \[6, 7, 10, 2\], \[2, -1, -6, 0\])
- column(7)
- ?n must be a whole number, because it counts
- 7 not in \[1, 8, 4, 2\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 12 = 5 + 7
- 12 not in \[6, 7, 10, 2\]
- -2 = 5 - 7
- -2 not in \[2, -1, -6, 0\]
- \[1, 8, 4, 2, 7\] = (...\[1, 8, 4, 2\], 7)

### board(5, \[1, 8, 4, 7, 3\], \[8, 11, 7, 10, 2\], \[2, -3, -1, -6, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 8, 4, 7\], ?ups = \[11, 7, 10, 2\], ?downs = \[-3, -1, -6, 0\], ?column = 3, ?row = 5, ?up = 8, ?down = 2, `Joined0` = \[1, 8, 4, 7, 3\]

- board(4, \[1, 8, 4, 7\], \[11, 7, 10, 2\], \[-3, -1, -6, 0\])
- column(3)
- ?n must be a whole number, because it counts
- 3 not in \[1, 8, 4, 7\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 8 = 5 + 3
- 8 not in \[11, 7, 10, 2\]
- 2 = 5 - 3
- 2 not in \[-3, -1, -6, 0\]
- \[1, 8, 4, 7, 3\] = (...\[1, 8, 4, 7\], 3)

### board(5, \[1, 8, 5, 2, 4\], \[9, 6, 8, 10, 2\], \[1, 2, -2, -6, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 8, 5, 2\], ?ups = \[6, 8, 10, 2\], ?downs = \[2, -2, -6, 0\], ?column = 4, ?row = 5, ?up = 9, ?down = 1, `Joined0` = \[1, 8, 5, 2, 4\]

- board(4, \[1, 8, 5, 2\], \[6, 8, 10, 2\], \[2, -2, -6, 0\])
- column(4)
- ?n must be a whole number, because it counts
- 4 not in \[1, 8, 5, 2\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 9 = 5 + 4
- 9 not in \[6, 8, 10, 2\]
- 1 = 5 - 4
- 1 not in \[2, -2, -6, 0\]
- \[1, 8, 5, 2, 4\] = (...\[1, 8, 5, 2\], 4)

### board(5, \[1, 8, 5, 2, 6\], \[11, 6, 8, 10, 2\], \[-1, 2, -2, -6, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 8, 5, 2\], ?ups = \[6, 8, 10, 2\], ?downs = \[2, -2, -6, 0\], ?column = 6, ?row = 5, ?up = 11, ?down = -1, `Joined0` = \[1, 8, 5, 2, 6\]

- board(4, \[1, 8, 5, 2\], \[6, 8, 10, 2\], \[2, -2, -6, 0\])
- column(6)
- ?n must be a whole number, because it counts
- 6 not in \[1, 8, 5, 2\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 11 = 5 + 6
- 11 not in \[6, 8, 10, 2\]
- -1 = 5 - 6
- -1 not in \[2, -2, -6, 0\]
- \[1, 8, 5, 2, 6\] = (...\[1, 8, 5, 2\], 6)

### board(5, \[1, 8, 5, 3, 6\], \[11, 7, 8, 10, 2\], \[-1, 1, -2, -6, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 8, 5, 3\], ?ups = \[7, 8, 10, 2\], ?downs = \[1, -2, -6, 0\], ?column = 6, ?row = 5, ?up = 11, ?down = -1, `Joined0` = \[1, 8, 5, 3, 6\]

- board(4, \[1, 8, 5, 3\], \[7, 8, 10, 2\], \[1, -2, -6, 0\])
- column(6)
- ?n must be a whole number, because it counts
- 6 not in \[1, 8, 5, 3\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 11 = 5 + 6
- 11 not in \[7, 8, 10, 2\]
- -1 = 5 - 6
- -1 not in \[1, -2, -6, 0\]
- \[1, 8, 5, 3, 6\] = (...\[1, 8, 5, 3\], 6)

### board(5, \[1, 8, 5, 7, 2\], \[7, 11, 8, 10, 2\], \[3, -3, -2, -6, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 8, 5, 7\], ?ups = \[11, 8, 10, 2\], ?downs = \[-3, -2, -6, 0\], ?column = 2, ?row = 5, ?up = 7, ?down = 3, `Joined0` = \[1, 8, 5, 7, 2\]

- board(4, \[1, 8, 5, 7\], \[11, 8, 10, 2\], \[-3, -2, -6, 0\])
- column(2)
- ?n must be a whole number, because it counts
- 2 not in \[1, 8, 5, 7\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 7 = 5 + 2
- 7 not in \[11, 8, 10, 2\]
- 3 = 5 - 2
- 3 not in \[-3, -2, -6, 0\]
- \[1, 8, 5, 7, 2\] = (...\[1, 8, 5, 7\], 2)

### board(5, \[1, 8, 5, 7, 4\], \[9, 11, 8, 10, 2\], \[1, -3, -2, -6, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 8, 5, 7\], ?ups = \[11, 8, 10, 2\], ?downs = \[-3, -2, -6, 0\], ?column = 4, ?row = 5, ?up = 9, ?down = 1, `Joined0` = \[1, 8, 5, 7, 4\]

- board(4, \[1, 8, 5, 7\], \[11, 8, 10, 2\], \[-3, -2, -6, 0\])
- column(4)
- ?n must be a whole number, because it counts
- 4 not in \[1, 8, 5, 7\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 9 = 5 + 4
- 9 not in \[11, 8, 10, 2\]
- 1 = 5 - 4
- 1 not in \[-3, -2, -6, 0\]
- \[1, 8, 5, 7, 4\] = (...\[1, 8, 5, 7\], 4)

### board(5, \[1, 8, 6, 2, 7\], \[12, 6, 9, 10, 2\], \[-2, 2, -3, -6, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 8, 6, 2\], ?ups = \[6, 9, 10, 2\], ?downs = \[2, -3, -6, 0\], ?column = 7, ?row = 5, ?up = 12, ?down = -2, `Joined0` = \[1, 8, 6, 2, 7\]

- board(4, \[1, 8, 6, 2\], \[6, 9, 10, 2\], \[2, -3, -6, 0\])
- column(7)
- ?n must be a whole number, because it counts
- 7 not in \[1, 8, 6, 2\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 12 = 5 + 7
- 12 not in \[6, 9, 10, 2\]
- -2 = 5 - 7
- -2 not in \[2, -3, -6, 0\]
- \[1, 8, 6, 2, 7\] = (...\[1, 8, 6, 2\], 7)

### board(5, \[1, 8, 6, 3, 7\], \[12, 7, 9, 10, 2\], \[-2, 1, -3, -6, 0\])

Clause 10, line 29:

?n = 4, ?columns = \[1, 8, 6, 3\], ?ups = \[7, 9, 10, 2\], ?downs = \[1, -3, -6, 0\], ?column = 7, ?row = 5, ?up = 12, ?down = -2, `Joined0` = \[1, 8, 6, 3, 7\]

- board(4, \[1, 8, 6, 3\], \[7, 9, 10, 2\], \[1, -3, -6, 0\])
- column(7)
- ?n must be a whole number, because it counts
- 7 not in \[1, 8, 6, 3\]
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- ?column must be a number
- 12 = 5 + 7
- 12 not in \[7, 9, 10, 2\]
- -2 = 5 - 7
- -2 not in \[1, -3, -6, 0\]
- \[1, 8, 6, 3, 7\] = (...\[1, 8, 6, 3\], 7)

### board(6, \[1, 3, 5, 7, 2, 4\], \[10, 7, 11, 8, 5, 2\], \[2, 3, -3, -2, -1, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 3, 5, 7, 2\], ?ups = \[7, 11, 8, 5, 2\], ?downs = \[3, -3, -2, -1, 0\], ?column = 4, ?row = 6, ?up = 10, ?down = 2, `Joined0` = \[1, 3, 5, 7, 2, 4\]

- board(5, \[1, 3, 5, 7, 2\], \[7, 11, 8, 5, 2\], \[3, -3, -2, -1, 0\])
- column(4)
- ?n must be a whole number, because it counts
- 4 not in \[1, 3, 5, 7, 2\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 10 = 6 + 4
- 10 not in \[7, 11, 8, 5, 2\]
- 2 = 6 - 4
- 2 not in \[3, -3, -2, -1, 0\]
- \[1, 3, 5, 7, 2, 4\] = (...\[1, 3, 5, 7, 2\], 4)

### board(6, \[1, 3, 5, 8, 2, 4\], \[10, 7, 12, 8, 5, 2\], \[2, 3, -4, -2, -1, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 3, 5, 8, 2\], ?ups = \[7, 12, 8, 5, 2\], ?downs = \[3, -4, -2, -1, 0\], ?column = 4, ?row = 6, ?up = 10, ?down = 2, `Joined0` = \[1, 3, 5, 8, 2, 4\]

- board(5, \[1, 3, 5, 8, 2\], \[7, 12, 8, 5, 2\], \[3, -4, -2, -1, 0\])
- column(4)
- ?n must be a whole number, because it counts
- 4 not in \[1, 3, 5, 8, 2\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 10 = 6 + 4
- 10 not in \[7, 12, 8, 5, 2\]
- 2 = 6 - 4
- 2 not in \[3, -4, -2, -1, 0\]
- \[1, 3, 5, 8, 2, 4\] = (...\[1, 3, 5, 8, 2\], 4)

### board(6, \[1, 3, 6, 2, 7, 5\], \[11, 12, 6, 9, 5, 2\], \[1, -2, 2, -3, -1, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 3, 6, 2, 7\], ?ups = \[12, 6, 9, 5, 2\], ?downs = \[-2, 2, -3, -1, 0\], ?column = 5, ?row = 6, ?up = 11, ?down = 1, `Joined0` = \[1, 3, 6, 2, 7, 5\]

- board(5, \[1, 3, 6, 2, 7\], \[12, 6, 9, 5, 2\], \[-2, 2, -3, -1, 0\])
- column(5)
- ?n must be a whole number, because it counts
- 5 not in \[1, 3, 6, 2, 7\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 11 = 6 + 5
- 11 not in \[12, 6, 9, 5, 2\]
- 1 = 6 - 5
- 1 not in \[-2, 2, -3, -1, 0\]
- \[1, 3, 6, 2, 7, 5\] = (...\[1, 3, 6, 2, 7\], 5)

### board(6, \[1, 3, 6, 8, 2, 4\], \[10, 7, 12, 9, 5, 2\], \[2, 3, -4, -3, -1, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 3, 6, 8, 2\], ?ups = \[7, 12, 9, 5, 2\], ?downs = \[3, -4, -3, -1, 0\], ?column = 4, ?row = 6, ?up = 10, ?down = 2, `Joined0` = \[1, 3, 6, 8, 2, 4\]

- board(5, \[1, 3, 6, 8, 2\], \[7, 12, 9, 5, 2\], \[3, -4, -3, -1, 0\])
- column(4)
- ?n must be a whole number, because it counts
- 4 not in \[1, 3, 6, 8, 2\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 10 = 6 + 4
- 10 not in \[7, 12, 9, 5, 2\]
- 2 = 6 - 4
- 2 not in \[3, -4, -3, -1, 0\]
- \[1, 3, 6, 8, 2, 4\] = (...\[1, 3, 6, 8, 2\], 4)

### board(6, \[1, 3, 6, 8, 2, 5\], \[11, 7, 12, 9, 5, 2\], \[1, 3, -4, -3, -1, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 3, 6, 8, 2\], ?ups = \[7, 12, 9, 5, 2\], ?downs = \[3, -4, -3, -1, 0\], ?column = 5, ?row = 6, ?up = 11, ?down = 1, `Joined0` = \[1, 3, 6, 8, 2, 5\]

- board(5, \[1, 3, 6, 8, 2\], \[7, 12, 9, 5, 2\], \[3, -4, -3, -1, 0\])
- column(5)
- ?n must be a whole number, because it counts
- 5 not in \[1, 3, 6, 8, 2\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 11 = 6 + 5
- 11 not in \[7, 12, 9, 5, 2\]
- 1 = 6 - 5
- 1 not in \[3, -4, -3, -1, 0\]
- \[1, 3, 6, 8, 2, 5\] = (...\[1, 3, 6, 8, 2\], 5)

### board(6, \[1, 3, 7, 2, 4, 8\], \[14, 9, 6, 10, 5, 2\], \[-2, 1, 2, -4, -1, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 3, 7, 2, 4\], ?ups = \[9, 6, 10, 5, 2\], ?downs = \[1, 2, -4, -1, 0\], ?column = 8, ?row = 6, ?up = 14, ?down = -2, `Joined0` = \[1, 3, 7, 2, 4, 8\]

- board(5, \[1, 3, 7, 2, 4\], \[9, 6, 10, 5, 2\], \[1, 2, -4, -1, 0\])
- column(8)
- ?n must be a whole number, because it counts
- 8 not in \[1, 3, 7, 2, 4\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 14 = 6 + 8
- 14 not in \[9, 6, 10, 5, 2\]
- -2 = 6 - 8
- -2 not in \[1, 2, -4, -1, 0\]
- \[1, 3, 7, 2, 4, 8\] = (...\[1, 3, 7, 2, 4\], 8)

### board(6, \[1, 3, 7, 2, 8, 5\], \[11, 13, 6, 10, 5, 2\], \[1, -3, 2, -4, -1, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 3, 7, 2, 8\], ?ups = \[13, 6, 10, 5, 2\], ?downs = \[-3, 2, -4, -1, 0\], ?column = 5, ?row = 6, ?up = 11, ?down = 1, `Joined0` = \[1, 3, 7, 2, 8, 5\]

- board(5, \[1, 3, 7, 2, 8\], \[13, 6, 10, 5, 2\], \[-3, 2, -4, -1, 0\])
- column(5)
- ?n must be a whole number, because it counts
- 5 not in \[1, 3, 7, 2, 8\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 11 = 6 + 5
- 11 not in \[13, 6, 10, 5, 2\]
- 1 = 6 - 5
- 1 not in \[-3, 2, -4, -1, 0\]
- \[1, 3, 7, 2, 8, 5\] = (...\[1, 3, 7, 2, 8\], 5)

### board(6, \[1, 3, 8, 6, 4, 2\], \[8, 9, 10, 11, 5, 2\], \[4, 1, -2, -5, -1, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 3, 8, 6, 4\], ?ups = \[9, 10, 11, 5, 2\], ?downs = \[1, -2, -5, -1, 0\], ?column = 2, ?row = 6, ?up = 8, ?down = 4, `Joined0` = \[1, 3, 8, 6, 4, 2\]

- board(5, \[1, 3, 8, 6, 4\], \[9, 10, 11, 5, 2\], \[1, -2, -5, -1, 0\])
- column(2)
- ?n must be a whole number, because it counts
- 2 not in \[1, 3, 8, 6, 4\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 8 = 6 + 2
- 8 not in \[9, 10, 11, 5, 2\]
- 4 = 6 - 2
- 4 not in \[1, -2, -5, -1, 0\]
- \[1, 3, 8, 6, 4, 2\] = (...\[1, 3, 8, 6, 4\], 2)

### board(6, \[1, 4, 2, 8, 3, 7\], \[13, 8, 12, 5, 6, 2\], \[-1, 2, -4, 1, -2, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 4, 2, 8, 3\], ?ups = \[8, 12, 5, 6, 2\], ?downs = \[2, -4, 1, -2, 0\], ?column = 7, ?row = 6, ?up = 13, ?down = -1, `Joined0` = \[1, 4, 2, 8, 3, 7\]

- board(5, \[1, 4, 2, 8, 3\], \[8, 12, 5, 6, 2\], \[2, -4, 1, -2, 0\])
- column(7)
- ?n must be a whole number, because it counts
- 7 not in \[1, 4, 2, 8, 3\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 13 = 6 + 7
- 13 not in \[8, 12, 5, 6, 2\]
- -1 = 6 - 7
- -1 not in \[2, -4, 1, -2, 0\]
- \[1, 4, 2, 8, 3, 7\] = (...\[1, 4, 2, 8, 3\], 7)

### board(6, \[1, 4, 2, 8, 6, 3\], \[9, 11, 12, 5, 6, 2\], \[3, -1, -4, 1, -2, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 4, 2, 8, 6\], ?ups = \[11, 12, 5, 6, 2\], ?downs = \[-1, -4, 1, -2, 0\], ?column = 3, ?row = 6, ?up = 9, ?down = 3, `Joined0` = \[1, 4, 2, 8, 6, 3\]

- board(5, \[1, 4, 2, 8, 6\], \[11, 12, 5, 6, 2\], \[-1, -4, 1, -2, 0\])
- column(3)
- ?n must be a whole number, because it counts
- 3 not in \[1, 4, 2, 8, 6\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 9 = 6 + 3
- 9 not in \[11, 12, 5, 6, 2\]
- 3 = 6 - 3
- 3 not in \[-1, -4, 1, -2, 0\]
- \[1, 4, 2, 8, 6, 3\] = (...\[1, 4, 2, 8, 6\], 3)

### board(6, \[1, 4, 6, 8, 2, 5\], \[11, 7, 12, 9, 6, 2\], \[1, 3, -4, -3, -2, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 4, 6, 8, 2\], ?ups = \[7, 12, 9, 6, 2\], ?downs = \[3, -4, -3, -2, 0\], ?column = 5, ?row = 6, ?up = 11, ?down = 1, `Joined0` = \[1, 4, 6, 8, 2, 5\]

- board(5, \[1, 4, 6, 8, 2\], \[7, 12, 9, 6, 2\], \[3, -4, -3, -2, 0\])
- column(5)
- ?n must be a whole number, because it counts
- 5 not in \[1, 4, 6, 8, 2\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 11 = 6 + 5
- 11 not in \[7, 12, 9, 6, 2\]
- 1 = 6 - 5
- 1 not in \[3, -4, -3, -2, 0\]
- \[1, 4, 6, 8, 2, 5\] = (...\[1, 4, 6, 8, 2\], 5)

### board(6, \[1, 4, 6, 8, 2, 7\], \[13, 7, 12, 9, 6, 2\], \[-1, 3, -4, -3, -2, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 4, 6, 8, 2\], ?ups = \[7, 12, 9, 6, 2\], ?downs = \[3, -4, -3, -2, 0\], ?column = 7, ?row = 6, ?up = 13, ?down = -1, `Joined0` = \[1, 4, 6, 8, 2, 7\]

- board(5, \[1, 4, 6, 8, 2\], \[7, 12, 9, 6, 2\], \[3, -4, -3, -2, 0\])
- column(7)
- ?n must be a whole number, because it counts
- 7 not in \[1, 4, 6, 8, 2\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 13 = 6 + 7
- 13 not in \[7, 12, 9, 6, 2\]
- -1 = 6 - 7
- -1 not in \[3, -4, -3, -2, 0\]
- \[1, 4, 6, 8, 2, 7\] = (...\[1, 4, 6, 8, 2\], 7)

### board(6, \[1, 4, 6, 8, 3, 5\], \[11, 8, 12, 9, 6, 2\], \[1, 2, -4, -3, -2, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 4, 6, 8, 3\], ?ups = \[8, 12, 9, 6, 2\], ?downs = \[2, -4, -3, -2, 0\], ?column = 5, ?row = 6, ?up = 11, ?down = 1, `Joined0` = \[1, 4, 6, 8, 3, 5\]

- board(5, \[1, 4, 6, 8, 3\], \[8, 12, 9, 6, 2\], \[2, -4, -3, -2, 0\])
- column(5)
- ?n must be a whole number, because it counts
- 5 not in \[1, 4, 6, 8, 3\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 11 = 6 + 5
- 11 not in \[8, 12, 9, 6, 2\]
- 1 = 6 - 5
- 1 not in \[2, -4, -3, -2, 0\]
- \[1, 4, 6, 8, 3, 5\] = (...\[1, 4, 6, 8, 3\], 5)

### board(6, \[1, 4, 6, 8, 3, 7\], \[13, 8, 12, 9, 6, 2\], \[-1, 2, -4, -3, -2, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 4, 6, 8, 3\], ?ups = \[8, 12, 9, 6, 2\], ?downs = \[2, -4, -3, -2, 0\], ?column = 7, ?row = 6, ?up = 13, ?down = -1, `Joined0` = \[1, 4, 6, 8, 3, 7\]

- board(5, \[1, 4, 6, 8, 3\], \[8, 12, 9, 6, 2\], \[2, -4, -3, -2, 0\])
- column(7)
- ?n must be a whole number, because it counts
- 7 not in \[1, 4, 6, 8, 3\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 13 = 6 + 7
- 13 not in \[8, 12, 9, 6, 2\]
- -1 = 6 - 7
- -1 not in \[2, -4, -3, -2, 0\]
- \[1, 4, 6, 8, 3, 7\] = (...\[1, 4, 6, 8, 3\], 7)

### board(6, \[1, 4, 7, 3, 6, 2\], \[8, 11, 7, 10, 6, 2\], \[4, -1, 1, -4, -2, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 4, 7, 3, 6\], ?ups = \[11, 7, 10, 6, 2\], ?downs = \[-1, 1, -4, -2, 0\], ?column = 2, ?row = 6, ?up = 8, ?down = 4, `Joined0` = \[1, 4, 7, 3, 6, 2\]

- board(5, \[1, 4, 7, 3, 6\], \[11, 7, 10, 6, 2\], \[-1, 1, -4, -2, 0\])
- column(2)
- ?n must be a whole number, because it counts
- 2 not in \[1, 4, 7, 3, 6\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 8 = 6 + 2
- 8 not in \[11, 7, 10, 6, 2\]
- 4 = 6 - 2
- 4 not in \[-1, 1, -4, -2, 0\]
- \[1, 4, 7, 3, 6, 2\] = (...\[1, 4, 7, 3, 6\], 2)

### board(6, \[1, 4, 7, 3, 8, 2\], \[8, 13, 7, 10, 6, 2\], \[4, -3, 1, -4, -2, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 4, 7, 3, 8\], ?ups = \[13, 7, 10, 6, 2\], ?downs = \[-3, 1, -4, -2, 0\], ?column = 2, ?row = 6, ?up = 8, ?down = 4, `Joined0` = \[1, 4, 7, 3, 8, 2\]

- board(5, \[1, 4, 7, 3, 8\], \[13, 7, 10, 6, 2\], \[-3, 1, -4, -2, 0\])
- column(2)
- ?n must be a whole number, because it counts
- 2 not in \[1, 4, 7, 3, 8\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 8 = 6 + 2
- 8 not in \[13, 7, 10, 6, 2\]
- 4 = 6 - 2
- 4 not in \[-3, 1, -4, -2, 0\]
- \[1, 4, 7, 3, 8, 2\] = (...\[1, 4, 7, 3, 8\], 2)

### board(6, \[1, 4, 7, 5, 8, 2\], \[8, 13, 9, 10, 6, 2\], \[4, -3, -1, -4, -2, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 4, 7, 5, 8\], ?ups = \[13, 9, 10, 6, 2\], ?downs = \[-3, -1, -4, -2, 0\], ?column = 2, ?row = 6, ?up = 8, ?down = 4, `Joined0` = \[1, 4, 7, 5, 8, 2\]

- board(5, \[1, 4, 7, 5, 8\], \[13, 9, 10, 6, 2\], \[-3, -1, -4, -2, 0\])
- column(2)
- ?n must be a whole number, because it counts
- 2 not in \[1, 4, 7, 5, 8\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 8 = 6 + 2
- 8 not in \[13, 9, 10, 6, 2\]
- 4 = 6 - 2
- 4 not in \[-3, -1, -4, -2, 0\]
- \[1, 4, 7, 5, 8, 2\] = (...\[1, 4, 7, 5, 8\], 2)

### board(6, \[1, 5, 2, 6, 3, 7\], \[13, 8, 10, 5, 7, 2\], \[-1, 2, -2, 1, -3, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 5, 2, 6, 3\], ?ups = \[8, 10, 5, 7, 2\], ?downs = \[2, -2, 1, -3, 0\], ?column = 7, ?row = 6, ?up = 13, ?down = -1, `Joined0` = \[1, 5, 2, 6, 3, 7\]

- board(5, \[1, 5, 2, 6, 3\], \[8, 10, 5, 7, 2\], \[2, -2, 1, -3, 0\])
- column(7)
- ?n must be a whole number, because it counts
- 7 not in \[1, 5, 2, 6, 3\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 13 = 6 + 7
- 13 not in \[8, 10, 5, 7, 2\]
- -1 = 6 - 7
- -1 not in \[2, -2, 1, -3, 0\]
- \[1, 5, 2, 6, 3, 7\] = (...\[1, 5, 2, 6, 3\], 7)

### board(6, \[1, 5, 2, 8, 3, 7\], \[13, 8, 12, 5, 7, 2\], \[-1, 2, -4, 1, -3, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 5, 2, 8, 3\], ?ups = \[8, 12, 5, 7, 2\], ?downs = \[2, -4, 1, -3, 0\], ?column = 7, ?row = 6, ?up = 13, ?down = -1, `Joined0` = \[1, 5, 2, 8, 3, 7\]

- board(5, \[1, 5, 2, 8, 3\], \[8, 12, 5, 7, 2\], \[2, -4, 1, -3, 0\])
- column(7)
- ?n must be a whole number, because it counts
- 7 not in \[1, 5, 2, 8, 3\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 13 = 6 + 7
- 13 not in \[8, 12, 5, 7, 2\]
- -1 = 6 - 7
- -1 not in \[2, -4, 1, -3, 0\]
- \[1, 5, 2, 8, 3, 7\] = (...\[1, 5, 2, 8, 3\], 7)

### board(6, \[1, 5, 2, 8, 6, 3\], \[9, 11, 12, 5, 7, 2\], \[3, -1, -4, 1, -3, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 5, 2, 8, 6\], ?ups = \[11, 12, 5, 7, 2\], ?downs = \[-1, -4, 1, -3, 0\], ?column = 3, ?row = 6, ?up = 9, ?down = 3, `Joined0` = \[1, 5, 2, 8, 6, 3\]

- board(5, \[1, 5, 2, 8, 6\], \[11, 12, 5, 7, 2\], \[-1, -4, 1, -3, 0\])
- column(3)
- ?n must be a whole number, because it counts
- 3 not in \[1, 5, 2, 8, 6\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 9 = 6 + 3
- 9 not in \[11, 12, 5, 7, 2\]
- 3 = 6 - 3
- 3 not in \[-1, -4, 1, -3, 0\]
- \[1, 5, 2, 8, 6, 3\] = (...\[1, 5, 2, 8, 6\], 3)

### board(6, \[1, 5, 2, 8, 6, 4\], \[10, 11, 12, 5, 7, 2\], \[2, -1, -4, 1, -3, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 5, 2, 8, 6\], ?ups = \[11, 12, 5, 7, 2\], ?downs = \[-1, -4, 1, -3, 0\], ?column = 4, ?row = 6, ?up = 10, ?down = 2, `Joined0` = \[1, 5, 2, 8, 6, 4\]

- board(5, \[1, 5, 2, 8, 6\], \[11, 12, 5, 7, 2\], \[-1, -4, 1, -3, 0\])
- column(4)
- ?n must be a whole number, because it counts
- 4 not in \[1, 5, 2, 8, 6\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 10 = 6 + 4
- 10 not in \[11, 12, 5, 7, 2\]
- 2 = 6 - 4
- 2 not in \[-1, -4, 1, -3, 0\]
- \[1, 5, 2, 8, 6, 4\] = (...\[1, 5, 2, 8, 6\], 4)

### board(6, \[1, 5, 7, 2, 4, 8\], \[14, 9, 6, 10, 7, 2\], \[-2, 1, 2, -4, -3, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 5, 7, 2, 4\], ?ups = \[9, 6, 10, 7, 2\], ?downs = \[1, 2, -4, -3, 0\], ?column = 8, ?row = 6, ?up = 14, ?down = -2, `Joined0` = \[1, 5, 7, 2, 4, 8\]

- board(5, \[1, 5, 7, 2, 4\], \[9, 6, 10, 7, 2\], \[1, 2, -4, -3, 0\])
- column(8)
- ?n must be a whole number, because it counts
- 8 not in \[1, 5, 7, 2, 4\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 14 = 6 + 8
- 14 not in \[9, 6, 10, 7, 2\]
- -2 = 6 - 8
- -2 not in \[1, 2, -4, -3, 0\]
- \[1, 5, 7, 2, 4, 8\] = (...\[1, 5, 7, 2, 4\], 8)

### board(6, \[1, 5, 7, 2, 6, 3\], \[9, 11, 6, 10, 7, 2\], \[3, -1, 2, -4, -3, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 5, 7, 2, 6\], ?ups = \[11, 6, 10, 7, 2\], ?downs = \[-1, 2, -4, -3, 0\], ?column = 3, ?row = 6, ?up = 9, ?down = 3, `Joined0` = \[1, 5, 7, 2, 6, 3\]

- board(5, \[1, 5, 7, 2, 6\], \[11, 6, 10, 7, 2\], \[-1, 2, -4, -3, 0\])
- column(3)
- ?n must be a whole number, because it counts
- 3 not in \[1, 5, 7, 2, 6\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 9 = 6 + 3
- 9 not in \[11, 6, 10, 7, 2\]
- 3 = 6 - 3
- 3 not in \[-1, 2, -4, -3, 0\]
- \[1, 5, 7, 2, 6, 3\] = (...\[1, 5, 7, 2, 6\], 3)

### board(6, \[1, 5, 7, 2, 6, 8\], \[14, 11, 6, 10, 7, 2\], \[-2, -1, 2, -4, -3, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 5, 7, 2, 6\], ?ups = \[11, 6, 10, 7, 2\], ?downs = \[-1, 2, -4, -3, 0\], ?column = 8, ?row = 6, ?up = 14, ?down = -2, `Joined0` = \[1, 5, 7, 2, 6, 8\]

- board(5, \[1, 5, 7, 2, 6\], \[11, 6, 10, 7, 2\], \[-1, 2, -4, -3, 0\])
- column(8)
- ?n must be a whole number, because it counts
- 8 not in \[1, 5, 7, 2, 6\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 14 = 6 + 8
- 14 not in \[11, 6, 10, 7, 2\]
- -2 = 6 - 8
- -2 not in \[-1, 2, -4, -3, 0\]
- \[1, 5, 7, 2, 6, 8\] = (...\[1, 5, 7, 2, 6\], 8)

### board(6, \[1, 5, 8, 2, 4, 7\], \[13, 9, 6, 11, 7, 2\], \[-1, 1, 2, -5, -3, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 5, 8, 2, 4\], ?ups = \[9, 6, 11, 7, 2\], ?downs = \[1, 2, -5, -3, 0\], ?column = 7, ?row = 6, ?up = 13, ?down = -1, `Joined0` = \[1, 5, 8, 2, 4, 7\]

- board(5, \[1, 5, 8, 2, 4\], \[9, 6, 11, 7, 2\], \[1, 2, -5, -3, 0\])
- column(7)
- ?n must be a whole number, because it counts
- 7 not in \[1, 5, 8, 2, 4\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 13 = 6 + 7
- 13 not in \[9, 6, 11, 7, 2\]
- -1 = 6 - 7
- -1 not in \[1, 2, -5, -3, 0\]
- \[1, 5, 8, 2, 4, 7\] = (...\[1, 5, 8, 2, 4\], 7)

### board(6, \[1, 5, 8, 2, 7, 3\], \[9, 12, 6, 11, 7, 2\], \[3, -2, 2, -5, -3, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 5, 8, 2, 7\], ?ups = \[12, 6, 11, 7, 2\], ?downs = \[-2, 2, -5, -3, 0\], ?column = 3, ?row = 6, ?up = 9, ?down = 3, `Joined0` = \[1, 5, 8, 2, 7, 3\]

- board(5, \[1, 5, 8, 2, 7\], \[12, 6, 11, 7, 2\], \[-2, 2, -5, -3, 0\])
- column(3)
- ?n must be a whole number, because it counts
- 3 not in \[1, 5, 8, 2, 7\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 9 = 6 + 3
- 9 not in \[12, 6, 11, 7, 2\]
- 3 = 6 - 3
- 3 not in \[-2, 2, -5, -3, 0\]
- \[1, 5, 8, 2, 7, 3\] = (...\[1, 5, 8, 2, 7\], 3)

### board(6, \[1, 5, 8, 6, 4, 2\], \[8, 9, 10, 11, 7, 2\], \[4, 1, -2, -5, -3, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 5, 8, 6, 4\], ?ups = \[9, 10, 11, 7, 2\], ?downs = \[1, -2, -5, -3, 0\], ?column = 2, ?row = 6, ?up = 8, ?down = 4, `Joined0` = \[1, 5, 8, 6, 4, 2\]

- board(5, \[1, 5, 8, 6, 4\], \[9, 10, 11, 7, 2\], \[1, -2, -5, -3, 0\])
- column(2)
- ?n must be a whole number, because it counts
- 2 not in \[1, 5, 8, 6, 4\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 8 = 6 + 2
- 8 not in \[9, 10, 11, 7, 2\]
- 4 = 6 - 2
- 4 not in \[1, -2, -5, -3, 0\]
- \[1, 5, 8, 6, 4, 2\] = (...\[1, 5, 8, 6, 4\], 2)

### board(6, \[1, 5, 8, 6, 4, 7\], \[13, 9, 10, 11, 7, 2\], \[-1, 1, -2, -5, -3, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 5, 8, 6, 4\], ?ups = \[9, 10, 11, 7, 2\], ?downs = \[1, -2, -5, -3, 0\], ?column = 7, ?row = 6, ?up = 13, ?down = -1, `Joined0` = \[1, 5, 8, 6, 4, 7\]

- board(5, \[1, 5, 8, 6, 4\], \[9, 10, 11, 7, 2\], \[1, -2, -5, -3, 0\])
- column(7)
- ?n must be a whole number, because it counts
- 7 not in \[1, 5, 8, 6, 4\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 13 = 6 + 7
- 13 not in \[9, 10, 11, 7, 2\]
- -1 = 6 - 7
- -1 not in \[1, -2, -5, -3, 0\]
- \[1, 5, 8, 6, 4, 7\] = (...\[1, 5, 8, 6, 4\], 7)

### board(6, \[1, 6, 2, 5, 7, 4\], \[10, 12, 9, 5, 8, 2\], \[2, -2, -1, 1, -4, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 6, 2, 5, 7\], ?ups = \[12, 9, 5, 8, 2\], ?downs = \[-2, -1, 1, -4, 0\], ?column = 4, ?row = 6, ?up = 10, ?down = 2, `Joined0` = \[1, 6, 2, 5, 7, 4\]

- board(5, \[1, 6, 2, 5, 7\], \[12, 9, 5, 8, 2\], \[-2, -1, 1, -4, 0\])
- column(4)
- ?n must be a whole number, because it counts
- 4 not in \[1, 6, 2, 5, 7\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 10 = 6 + 4
- 10 not in \[12, 9, 5, 8, 2\]
- 2 = 6 - 4
- 2 not in \[-2, -1, 1, -4, 0\]
- \[1, 6, 2, 5, 7, 4\] = (...\[1, 6, 2, 5, 7\], 4)

### board(6, \[1, 6, 2, 5, 8, 4\], \[10, 13, 9, 5, 8, 2\], \[2, -3, -1, 1, -4, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 6, 2, 5, 8\], ?ups = \[13, 9, 5, 8, 2\], ?downs = \[-3, -1, 1, -4, 0\], ?column = 4, ?row = 6, ?up = 10, ?down = 2, `Joined0` = \[1, 6, 2, 5, 8, 4\]

- board(5, \[1, 6, 2, 5, 8\], \[13, 9, 5, 8, 2\], \[-3, -1, 1, -4, 0\])
- column(4)
- ?n must be a whole number, because it counts
- 4 not in \[1, 6, 2, 5, 8\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 10 = 6 + 4
- 10 not in \[13, 9, 5, 8, 2\]
- 2 = 6 - 4
- 2 not in \[-3, -1, 1, -4, 0\]
- \[1, 6, 2, 5, 8, 4\] = (...\[1, 6, 2, 5, 8\], 4)

### board(6, \[1, 6, 4, 2, 7, 3\], \[9, 12, 6, 7, 8, 2\], \[3, -2, 2, -1, -4, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 6, 4, 2, 7\], ?ups = \[12, 6, 7, 8, 2\], ?downs = \[-2, 2, -1, -4, 0\], ?column = 3, ?row = 6, ?up = 9, ?down = 3, `Joined0` = \[1, 6, 4, 2, 7, 3\]

- board(5, \[1, 6, 4, 2, 7\], \[12, 6, 7, 8, 2\], \[-2, 2, -1, -4, 0\])
- column(3)
- ?n must be a whole number, because it counts
- 3 not in \[1, 6, 4, 2, 7\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 9 = 6 + 3
- 9 not in \[12, 6, 7, 8, 2\]
- 3 = 6 - 3
- 3 not in \[-2, 2, -1, -4, 0\]
- \[1, 6, 4, 2, 7, 3\] = (...\[1, 6, 4, 2, 7\], 3)

### board(6, \[1, 6, 4, 2, 7, 5\], \[11, 12, 6, 7, 8, 2\], \[1, -2, 2, -1, -4, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 6, 4, 2, 7\], ?ups = \[12, 6, 7, 8, 2\], ?downs = \[-2, 2, -1, -4, 0\], ?column = 5, ?row = 6, ?up = 11, ?down = 1, `Joined0` = \[1, 6, 4, 2, 7, 5\]

- board(5, \[1, 6, 4, 2, 7\], \[12, 6, 7, 8, 2\], \[-2, 2, -1, -4, 0\])
- column(5)
- ?n must be a whole number, because it counts
- 5 not in \[1, 6, 4, 2, 7\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 11 = 6 + 5
- 11 not in \[12, 6, 7, 8, 2\]
- 1 = 6 - 5
- 1 not in \[-2, 2, -1, -4, 0\]
- \[1, 6, 4, 2, 7, 5\] = (...\[1, 6, 4, 2, 7\], 5)

### board(6, \[1, 6, 4, 2, 8, 3\], \[9, 13, 6, 7, 8, 2\], \[3, -3, 2, -1, -4, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 6, 4, 2, 8\], ?ups = \[13, 6, 7, 8, 2\], ?downs = \[-3, 2, -1, -4, 0\], ?column = 3, ?row = 6, ?up = 9, ?down = 3, `Joined0` = \[1, 6, 4, 2, 8, 3\]

- board(5, \[1, 6, 4, 2, 8\], \[13, 6, 7, 8, 2\], \[-3, 2, -1, -4, 0\])
- column(3)
- ?n must be a whole number, because it counts
- 3 not in \[1, 6, 4, 2, 8\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 9 = 6 + 3
- 9 not in \[13, 6, 7, 8, 2\]
- 3 = 6 - 3
- 3 not in \[-3, 2, -1, -4, 0\]
- \[1, 6, 4, 2, 8, 3\] = (...\[1, 6, 4, 2, 8\], 3)

### board(6, \[1, 6, 4, 2, 8, 5\], \[11, 13, 6, 7, 8, 2\], \[1, -3, 2, -1, -4, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 6, 4, 2, 8\], ?ups = \[13, 6, 7, 8, 2\], ?downs = \[-3, 2, -1, -4, 0\], ?column = 5, ?row = 6, ?up = 11, ?down = 1, `Joined0` = \[1, 6, 4, 2, 8, 5\]

- board(5, \[1, 6, 4, 2, 8\], \[13, 6, 7, 8, 2\], \[-3, 2, -1, -4, 0\])
- column(5)
- ?n must be a whole number, because it counts
- 5 not in \[1, 6, 4, 2, 8\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 11 = 6 + 5
- 11 not in \[13, 6, 7, 8, 2\]
- 1 = 6 - 5
- 1 not in \[-3, 2, -1, -4, 0\]
- \[1, 6, 4, 2, 8, 5\] = (...\[1, 6, 4, 2, 8\], 5)

### board(6, \[1, 6, 8, 2, 4, 7\], \[13, 9, 6, 11, 8, 2\], \[-1, 1, 2, -5, -4, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 6, 8, 2, 4\], ?ups = \[9, 6, 11, 8, 2\], ?downs = \[1, 2, -5, -4, 0\], ?column = 7, ?row = 6, ?up = 13, ?down = -1, `Joined0` = \[1, 6, 8, 2, 4, 7\]

- board(5, \[1, 6, 8, 2, 4\], \[9, 6, 11, 8, 2\], \[1, 2, -5, -4, 0\])
- column(7)
- ?n must be a whole number, because it counts
- 7 not in \[1, 6, 8, 2, 4\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 13 = 6 + 7
- 13 not in \[9, 6, 11, 8, 2\]
- -1 = 6 - 7
- -1 not in \[1, 2, -5, -4, 0\]
- \[1, 6, 8, 2, 4, 7\] = (...\[1, 6, 8, 2, 4\], 7)

### board(6, \[1, 6, 8, 2, 7, 3\], \[9, 12, 6, 11, 8, 2\], \[3, -2, 2, -5, -4, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 6, 8, 2, 7\], ?ups = \[12, 6, 11, 8, 2\], ?downs = \[-2, 2, -5, -4, 0\], ?column = 3, ?row = 6, ?up = 9, ?down = 3, `Joined0` = \[1, 6, 8, 2, 7, 3\]

- board(5, \[1, 6, 8, 2, 7\], \[12, 6, 11, 8, 2\], \[-2, 2, -5, -4, 0\])
- column(3)
- ?n must be a whole number, because it counts
- 3 not in \[1, 6, 8, 2, 7\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 9 = 6 + 3
- 9 not in \[12, 6, 11, 8, 2\]
- 3 = 6 - 3
- 3 not in \[-2, 2, -5, -4, 0\]
- \[1, 6, 8, 2, 7, 3\] = (...\[1, 6, 8, 2, 7\], 3)

### board(6, \[1, 6, 8, 5, 2, 4\], \[10, 7, 9, 11, 8, 2\], \[2, 3, -1, -5, -4, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 6, 8, 5, 2\], ?ups = \[7, 9, 11, 8, 2\], ?downs = \[3, -1, -5, -4, 0\], ?column = 4, ?row = 6, ?up = 10, ?down = 2, `Joined0` = \[1, 6, 8, 5, 2, 4\]

- board(5, \[1, 6, 8, 5, 2\], \[7, 9, 11, 8, 2\], \[3, -1, -5, -4, 0\])
- column(4)
- ?n must be a whole number, because it counts
- 4 not in \[1, 6, 8, 5, 2\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 10 = 6 + 4
- 10 not in \[7, 9, 11, 8, 2\]
- 2 = 6 - 4
- 2 not in \[3, -1, -5, -4, 0\]
- \[1, 6, 8, 5, 2, 4\] = (...\[1, 6, 8, 5, 2\], 4)

### board(6, \[1, 6, 8, 5, 7, 4\], \[10, 12, 9, 11, 8, 2\], \[2, -2, -1, -5, -4, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 6, 8, 5, 7\], ?ups = \[12, 9, 11, 8, 2\], ?downs = \[-2, -1, -5, -4, 0\], ?column = 4, ?row = 6, ?up = 10, ?down = 2, `Joined0` = \[1, 6, 8, 5, 7, 4\]

- board(5, \[1, 6, 8, 5, 7\], \[12, 9, 11, 8, 2\], \[-2, -1, -5, -4, 0\])
- column(4)
- ?n must be a whole number, because it counts
- 4 not in \[1, 6, 8, 5, 7\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 10 = 6 + 4
- 10 not in \[12, 9, 11, 8, 2\]
- 2 = 6 - 4
- 2 not in \[-2, -1, -5, -4, 0\]
- \[1, 6, 8, 5, 7, 4\] = (...\[1, 6, 8, 5, 7\], 4)

### board(6, \[1, 7, 2, 8, 6, 4\], \[10, 11, 12, 5, 9, 2\], \[2, -1, -4, 1, -5, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 7, 2, 8, 6\], ?ups = \[11, 12, 5, 9, 2\], ?downs = \[-1, -4, 1, -5, 0\], ?column = 4, ?row = 6, ?up = 10, ?down = 2, `Joined0` = \[1, 7, 2, 8, 6, 4\]

- board(5, \[1, 7, 2, 8, 6\], \[11, 12, 5, 9, 2\], \[-1, -4, 1, -5, 0\])
- column(4)
- ?n must be a whole number, because it counts
- 4 not in \[1, 7, 2, 8, 6\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 10 = 6 + 4
- 10 not in \[11, 12, 5, 9, 2\]
- 2 = 6 - 4
- 2 not in \[-1, -4, 1, -5, 0\]
- \[1, 7, 2, 8, 6, 4\] = (...\[1, 7, 2, 8, 6\], 4)

### board(6, \[1, 7, 4, 2, 8, 5\], \[11, 13, 6, 7, 9, 2\], \[1, -3, 2, -1, -5, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 7, 4, 2, 8\], ?ups = \[13, 6, 7, 9, 2\], ?downs = \[-3, 2, -1, -5, 0\], ?column = 5, ?row = 6, ?up = 11, ?down = 1, `Joined0` = \[1, 7, 4, 2, 8, 5\]

- board(5, \[1, 7, 4, 2, 8\], \[13, 6, 7, 9, 2\], \[-3, 2, -1, -5, 0\])
- column(5)
- ?n must be a whole number, because it counts
- 5 not in \[1, 7, 4, 2, 8\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 11 = 6 + 5
- 11 not in \[13, 6, 7, 9, 2\]
- 1 = 6 - 5
- 1 not in \[-3, 2, -1, -5, 0\]
- \[1, 7, 4, 2, 8, 5\] = (...\[1, 7, 4, 2, 8\], 5)

### board(6, \[1, 7, 4, 6, 3, 5\], \[11, 8, 10, 7, 9, 2\], \[1, 2, -2, -1, -5, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 7, 4, 6, 3\], ?ups = \[8, 10, 7, 9, 2\], ?downs = \[2, -2, -1, -5, 0\], ?column = 5, ?row = 6, ?up = 11, ?down = 1, `Joined0` = \[1, 7, 4, 6, 3, 5\]

- board(5, \[1, 7, 4, 6, 3\], \[8, 10, 7, 9, 2\], \[2, -2, -1, -5, 0\])
- column(5)
- ?n must be a whole number, because it counts
- 5 not in \[1, 7, 4, 6, 3\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 11 = 6 + 5
- 11 not in \[8, 10, 7, 9, 2\]
- 1 = 6 - 5
- 1 not in \[2, -2, -1, -5, 0\]
- \[1, 7, 4, 6, 3, 5\] = (...\[1, 7, 4, 6, 3\], 5)

### board(6, \[1, 7, 4, 6, 8, 5\], \[11, 13, 10, 7, 9, 2\], \[1, -3, -2, -1, -5, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 7, 4, 6, 8\], ?ups = \[13, 10, 7, 9, 2\], ?downs = \[-3, -2, -1, -5, 0\], ?column = 5, ?row = 6, ?up = 11, ?down = 1, `Joined0` = \[1, 7, 4, 6, 8, 5\]

- board(5, \[1, 7, 4, 6, 8\], \[13, 10, 7, 9, 2\], \[-3, -2, -1, -5, 0\])
- column(5)
- ?n must be a whole number, because it counts
- 5 not in \[1, 7, 4, 6, 8\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 11 = 6 + 5
- 11 not in \[13, 10, 7, 9, 2\]
- 1 = 6 - 5
- 1 not in \[-3, -2, -1, -5, 0\]
- \[1, 7, 4, 6, 8, 5\] = (...\[1, 7, 4, 6, 8\], 5)

### board(6, \[1, 7, 4, 8, 3, 5\], \[11, 8, 12, 7, 9, 2\], \[1, 2, -4, -1, -5, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 7, 4, 8, 3\], ?ups = \[8, 12, 7, 9, 2\], ?downs = \[2, -4, -1, -5, 0\], ?column = 5, ?row = 6, ?up = 11, ?down = 1, `Joined0` = \[1, 7, 4, 8, 3, 5\]

- board(5, \[1, 7, 4, 8, 3\], \[8, 12, 7, 9, 2\], \[2, -4, -1, -5, 0\])
- column(5)
- ?n must be a whole number, because it counts
- 5 not in \[1, 7, 4, 8, 3\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 11 = 6 + 5
- 11 not in \[8, 12, 7, 9, 2\]
- 1 = 6 - 5
- 1 not in \[2, -4, -1, -5, 0\]
- \[1, 7, 4, 8, 3, 5\] = (...\[1, 7, 4, 8, 3\], 5)

### board(6, \[1, 7, 5, 3, 6, 4\], \[10, 11, 7, 8, 9, 2\], \[2, -1, 1, -2, -5, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 7, 5, 3, 6\], ?ups = \[11, 7, 8, 9, 2\], ?downs = \[-1, 1, -2, -5, 0\], ?column = 4, ?row = 6, ?up = 10, ?down = 2, `Joined0` = \[1, 7, 5, 3, 6, 4\]

- board(5, \[1, 7, 5, 3, 6\], \[11, 7, 8, 9, 2\], \[-1, 1, -2, -5, 0\])
- column(4)
- ?n must be a whole number, because it counts
- 4 not in \[1, 7, 5, 3, 6\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 10 = 6 + 4
- 10 not in \[11, 7, 8, 9, 2\]
- 2 = 6 - 4
- 2 not in \[-1, 1, -2, -5, 0\]
- \[1, 7, 5, 3, 6, 4\] = (...\[1, 7, 5, 3, 6\], 4)

### board(6, \[1, 7, 5, 3, 8, 4\], \[10, 13, 7, 8, 9, 2\], \[2, -3, 1, -2, -5, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 7, 5, 3, 8\], ?ups = \[13, 7, 8, 9, 2\], ?downs = \[-3, 1, -2, -5, 0\], ?column = 4, ?row = 6, ?up = 10, ?down = 2, `Joined0` = \[1, 7, 5, 3, 8, 4\]

- board(5, \[1, 7, 5, 3, 8\], \[13, 7, 8, 9, 2\], \[-3, 1, -2, -5, 0\])
- column(4)
- ?n must be a whole number, because it counts
- 4 not in \[1, 7, 5, 3, 8\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 10 = 6 + 4
- 10 not in \[13, 7, 8, 9, 2\]
- 2 = 6 - 4
- 2 not in \[-3, 1, -2, -5, 0\]
- \[1, 7, 5, 3, 8, 4\] = (...\[1, 7, 5, 3, 8\], 4)

### board(6, \[1, 7, 5, 8, 6, 4\], \[10, 11, 12, 8, 9, 2\], \[2, -1, -4, -2, -5, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 7, 5, 8, 6\], ?ups = \[11, 12, 8, 9, 2\], ?downs = \[-1, -4, -2, -5, 0\], ?column = 4, ?row = 6, ?up = 10, ?down = 2, `Joined0` = \[1, 7, 5, 8, 6, 4\]

- board(5, \[1, 7, 5, 8, 6\], \[11, 12, 8, 9, 2\], \[-1, -4, -2, -5, 0\])
- column(4)
- ?n must be a whole number, because it counts
- 4 not in \[1, 7, 5, 8, 6\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 10 = 6 + 4
- 10 not in \[11, 12, 8, 9, 2\]
- 2 = 6 - 4
- 2 not in \[-1, -4, -2, -5, 0\]
- \[1, 7, 5, 8, 6, 4\] = (...\[1, 7, 5, 8, 6\], 4)

### board(6, \[1, 8, 4, 2, 7, 3\], \[9, 12, 6, 7, 10, 2\], \[3, -2, 2, -1, -6, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 8, 4, 2, 7\], ?ups = \[12, 6, 7, 10, 2\], ?downs = \[-2, 2, -1, -6, 0\], ?column = 3, ?row = 6, ?up = 9, ?down = 3, `Joined0` = \[1, 8, 4, 2, 7, 3\]

- board(5, \[1, 8, 4, 2, 7\], \[12, 6, 7, 10, 2\], \[-2, 2, -1, -6, 0\])
- column(3)
- ?n must be a whole number, because it counts
- 3 not in \[1, 8, 4, 2, 7\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 9 = 6 + 3
- 9 not in \[12, 6, 7, 10, 2\]
- 3 = 6 - 3
- 3 not in \[-2, 2, -1, -6, 0\]
- \[1, 8, 4, 2, 7, 3\] = (...\[1, 8, 4, 2, 7\], 3)

### board(6, \[1, 8, 4, 2, 7, 5\], \[11, 12, 6, 7, 10, 2\], \[1, -2, 2, -1, -6, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 8, 4, 2, 7\], ?ups = \[12, 6, 7, 10, 2\], ?downs = \[-2, 2, -1, -6, 0\], ?column = 5, ?row = 6, ?up = 11, ?down = 1, `Joined0` = \[1, 8, 4, 2, 7, 5\]

- board(5, \[1, 8, 4, 2, 7\], \[12, 6, 7, 10, 2\], \[-2, 2, -1, -6, 0\])
- column(5)
- ?n must be a whole number, because it counts
- 5 not in \[1, 8, 4, 2, 7\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 11 = 6 + 5
- 11 not in \[12, 6, 7, 10, 2\]
- 1 = 6 - 5
- 1 not in \[-2, 2, -1, -6, 0\]
- \[1, 8, 4, 2, 7, 5\] = (...\[1, 8, 4, 2, 7\], 5)

### board(6, \[1, 8, 5, 2, 4, 7\], \[13, 9, 6, 8, 10, 2\], \[-1, 1, 2, -2, -6, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 8, 5, 2, 4\], ?ups = \[9, 6, 8, 10, 2\], ?downs = \[1, 2, -2, -6, 0\], ?column = 7, ?row = 6, ?up = 13, ?down = -1, `Joined0` = \[1, 8, 5, 2, 4, 7\]

- board(5, \[1, 8, 5, 2, 4\], \[9, 6, 8, 10, 2\], \[1, 2, -2, -6, 0\])
- column(7)
- ?n must be a whole number, because it counts
- 7 not in \[1, 8, 5, 2, 4\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 13 = 6 + 7
- 13 not in \[9, 6, 8, 10, 2\]
- -1 = 6 - 7
- -1 not in \[1, 2, -2, -6, 0\]
- \[1, 8, 5, 2, 4, 7\] = (...\[1, 8, 5, 2, 4\], 7)

### board(6, \[1, 8, 5, 2, 6, 3\], \[9, 11, 6, 8, 10, 2\], \[3, -1, 2, -2, -6, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 8, 5, 2, 6\], ?ups = \[11, 6, 8, 10, 2\], ?downs = \[-1, 2, -2, -6, 0\], ?column = 3, ?row = 6, ?up = 9, ?down = 3, `Joined0` = \[1, 8, 5, 2, 6, 3\]

- board(5, \[1, 8, 5, 2, 6\], \[11, 6, 8, 10, 2\], \[-1, 2, -2, -6, 0\])
- column(3)
- ?n must be a whole number, because it counts
- 3 not in \[1, 8, 5, 2, 6\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 9 = 6 + 3
- 9 not in \[11, 6, 8, 10, 2\]
- 3 = 6 - 3
- 3 not in \[-1, 2, -2, -6, 0\]
- \[1, 8, 5, 2, 6, 3\] = (...\[1, 8, 5, 2, 6\], 3)

### board(6, \[1, 8, 6, 2, 7, 5\], \[11, 12, 6, 9, 10, 2\], \[1, -2, 2, -3, -6, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 8, 6, 2, 7\], ?ups = \[12, 6, 9, 10, 2\], ?downs = \[-2, 2, -3, -6, 0\], ?column = 5, ?row = 6, ?up = 11, ?down = 1, `Joined0` = \[1, 8, 6, 2, 7, 5\]

- board(5, \[1, 8, 6, 2, 7\], \[12, 6, 9, 10, 2\], \[-2, 2, -3, -6, 0\])
- column(5)
- ?n must be a whole number, because it counts
- 5 not in \[1, 8, 6, 2, 7\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 11 = 6 + 5
- 11 not in \[12, 6, 9, 10, 2\]
- 1 = 6 - 5
- 1 not in \[-2, 2, -3, -6, 0\]
- \[1, 8, 6, 2, 7, 5\] = (...\[1, 8, 6, 2, 7\], 5)

### board(6, \[1, 8, 6, 3, 7, 2\], \[8, 12, 7, 9, 10, 2\], \[4, -2, 1, -3, -6, 0\])

Clause 10, line 29:

?n = 5, ?columns = \[1, 8, 6, 3, 7\], ?ups = \[12, 7, 9, 10, 2\], ?downs = \[-2, 1, -3, -6, 0\], ?column = 2, ?row = 6, ?up = 8, ?down = 4, `Joined0` = \[1, 8, 6, 3, 7, 2\]

- board(5, \[1, 8, 6, 3, 7\], \[12, 7, 9, 10, 2\], \[-2, 1, -3, -6, 0\])
- column(2)
- ?n must be a whole number, because it counts
- 2 not in \[1, 8, 6, 3, 7\]
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- ?column must be a number
- 8 = 6 + 2
- 8 not in \[12, 7, 9, 10, 2\]
- 4 = 6 - 2
- 4 not in \[-2, 1, -3, -6, 0\]
- \[1, 8, 6, 3, 7, 2\] = (...\[1, 8, 6, 3, 7\], 2)

### board(7, \[1, 3, 5, 7, 2, 4, 6\], \[13, 10, 7, 11, 8, 5, 2\], \[1, 2, 3, -3, -2, -1, 0\])

Clause 10, line 29:

?n = 6, ?columns = \[1, 3, 5, 7, 2, 4\], ?ups = \[10, 7, 11, 8, 5, 2\], ?downs = \[2, 3, -3, -2, -1, 0\], ?column = 6, ?row = 7, ?up = 13, ?down = 1, `Joined0` = \[1, 3, 5, 7, 2, 4, 6\]

- board(6, \[1, 3, 5, 7, 2, 4\], \[10, 7, 11, 8, 5, 2\], \[2, 3, -3, -2, -1, 0\])
- column(6)
- ?n must be a whole number, because it counts
- 6 not in \[1, 3, 5, 7, 2, 4\]
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8
- ?column must be a number
- 13 = 7 + 6
- 13 not in \[10, 7, 11, 8, 5, 2\]
- 1 = 7 - 6
- 1 not in \[2, 3, -3, -2, -1, 0\]
- \[1, 3, 5, 7, 2, 4, 6\] = (...\[1, 3, 5, 7, 2, 4\], 6)

### board(7, \[1, 3, 5, 8, 2, 4, 6\], \[13, 10, 7, 12, 8, 5, 2\], \[1, 2, 3, -4, -2, -1, 0\])

Clause 10, line 29:

?n = 6, ?columns = \[1, 3, 5, 8, 2, 4\], ?ups = \[10, 7, 12, 8, 5, 2\], ?downs = \[2, 3, -4, -2, -1, 0\], ?column = 6, ?row = 7, ?up = 13, ?down = 1, `Joined0` = \[1, 3, 5, 8, 2, 4, 6\]

- board(6, \[1, 3, 5, 8, 2, 4\], \[10, 7, 12, 8, 5, 2\], \[2, 3, -4, -2, -1, 0\])
- column(6)
- ?n must be a whole number, because it counts
- 6 not in \[1, 3, 5, 8, 2, 4\]
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8
- ?column must be a number
- 13 = 7 + 6
- 13 not in \[10, 7, 12, 8, 5, 2\]
- 1 = 7 - 6
- 1 not in \[2, 3, -4, -2, -1, 0\]
- \[1, 3, 5, 8, 2, 4, 6\] = (...\[1, 3, 5, 8, 2, 4\], 6)

### board(7, \[1, 3, 8, 6, 4, 2, 5\], \[12, 8, 9, 10, 11, 5, 2\], \[2, 4, 1, -2, -5, -1, 0\])

Clause 10, line 29:

?n = 6, ?columns = \[1, 3, 8, 6, 4, 2\], ?ups = \[8, 9, 10, 11, 5, 2\], ?downs = \[4, 1, -2, -5, -1, 0\], ?column = 5, ?row = 7, ?up = 12, ?down = 2, `Joined0` = \[1, 3, 8, 6, 4, 2, 5\]

- board(6, \[1, 3, 8, 6, 4, 2\], \[8, 9, 10, 11, 5, 2\], \[4, 1, -2, -5, -1, 0\])
- column(5)
- ?n must be a whole number, because it counts
- 5 not in \[1, 3, 8, 6, 4, 2\]
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8
- ?column must be a number
- 12 = 7 + 5
- 12 not in \[8, 9, 10, 11, 5, 2\]
- 2 = 7 - 5
- 2 not in \[4, 1, -2, -5, -1, 0\]
- \[1, 3, 8, 6, 4, 2, 5\] = (...\[1, 3, 8, 6, 4, 2\], 5)

### board(7, \[1, 4, 6, 8, 2, 5, 3\], \[10, 11, 7, 12, 9, 6, 2\], \[4, 1, 3, -4, -3, -2, 0\])

Clause 10, line 29:

?n = 6, ?columns = \[1, 4, 6, 8, 2, 5\], ?ups = \[11, 7, 12, 9, 6, 2\], ?downs = \[1, 3, -4, -3, -2, 0\], ?column = 3, ?row = 7, ?up = 10, ?down = 4, `Joined0` = \[1, 4, 6, 8, 2, 5, 3\]

- board(6, \[1, 4, 6, 8, 2, 5\], \[11, 7, 12, 9, 6, 2\], \[1, 3, -4, -3, -2, 0\])
- column(3)
- ?n must be a whole number, because it counts
- 3 not in \[1, 4, 6, 8, 2, 5\]
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8
- ?column must be a number
- 10 = 7 + 3
- 10 not in \[11, 7, 12, 9, 6, 2\]
- 4 = 7 - 3
- 4 not in \[1, 3, -4, -3, -2, 0\]
- \[1, 4, 6, 8, 2, 5, 3\] = (...\[1, 4, 6, 8, 2, 5\], 3)

### board(7, \[1, 4, 6, 8, 2, 7, 3\], \[10, 13, 7, 12, 9, 6, 2\], \[4, -1, 3, -4, -3, -2, 0\])

Clause 10, line 29:

?n = 6, ?columns = \[1, 4, 6, 8, 2, 7\], ?ups = \[13, 7, 12, 9, 6, 2\], ?downs = \[-1, 3, -4, -3, -2, 0\], ?column = 3, ?row = 7, ?up = 10, ?down = 4, `Joined0` = \[1, 4, 6, 8, 2, 7, 3\]

- board(6, \[1, 4, 6, 8, 2, 7\], \[13, 7, 12, 9, 6, 2\], \[-1, 3, -4, -3, -2, 0\])
- column(3)
- ?n must be a whole number, because it counts
- 3 not in \[1, 4, 6, 8, 2, 7\]
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8
- ?column must be a number
- 10 = 7 + 3
- 10 not in \[13, 7, 12, 9, 6, 2\]
- 4 = 7 - 3
- 4 not in \[-1, 3, -4, -3, -2, 0\]
- \[1, 4, 6, 8, 2, 7, 3\] = (...\[1, 4, 6, 8, 2, 7\], 3)

### board(7, \[1, 4, 7, 3, 6, 2, 5\], \[12, 8, 11, 7, 10, 6, 2\], \[2, 4, -1, 1, -4, -2, 0\])

Clause 10, line 29:

?n = 6, ?columns = \[1, 4, 7, 3, 6, 2\], ?ups = \[8, 11, 7, 10, 6, 2\], ?downs = \[4, -1, 1, -4, -2, 0\], ?column = 5, ?row = 7, ?up = 12, ?down = 2, `Joined0` = \[1, 4, 7, 3, 6, 2, 5\]

- board(6, \[1, 4, 7, 3, 6, 2\], \[8, 11, 7, 10, 6, 2\], \[4, -1, 1, -4, -2, 0\])
- column(5)
- ?n must be a whole number, because it counts
- 5 not in \[1, 4, 7, 3, 6, 2\]
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8
- ?column must be a number
- 12 = 7 + 5
- 12 not in \[8, 11, 7, 10, 6, 2\]
- 2 = 7 - 5
- 2 not in \[4, -1, 1, -4, -2, 0\]
- \[1, 4, 7, 3, 6, 2, 5\] = (...\[1, 4, 7, 3, 6, 2\], 5)

### board(7, \[1, 4, 7, 3, 8, 2, 5\], \[12, 8, 13, 7, 10, 6, 2\], \[2, 4, -3, 1, -4, -2, 0\])

Clause 10, line 29:

?n = 6, ?columns = \[1, 4, 7, 3, 8, 2\], ?ups = \[8, 13, 7, 10, 6, 2\], ?downs = \[4, -3, 1, -4, -2, 0\], ?column = 5, ?row = 7, ?up = 12, ?down = 2, `Joined0` = \[1, 4, 7, 3, 8, 2, 5\]

- board(6, \[1, 4, 7, 3, 8, 2\], \[8, 13, 7, 10, 6, 2\], \[4, -3, 1, -4, -2, 0\])
- column(5)
- ?n must be a whole number, because it counts
- 5 not in \[1, 4, 7, 3, 8, 2\]
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8
- ?column must be a number
- 12 = 7 + 5
- 12 not in \[8, 13, 7, 10, 6, 2\]
- 2 = 7 - 5
- 2 not in \[4, -3, 1, -4, -2, 0\]
- \[1, 4, 7, 3, 8, 2, 5\] = (...\[1, 4, 7, 3, 8, 2\], 5)

### board(7, \[1, 5, 2, 6, 3, 7, 4\], \[11, 13, 8, 10, 5, 7, 2\], \[3, -1, 2, -2, 1, -3, 0\])

Clause 10, line 29:

?n = 6, ?columns = \[1, 5, 2, 6, 3, 7\], ?ups = \[13, 8, 10, 5, 7, 2\], ?downs = \[-1, 2, -2, 1, -3, 0\], ?column = 4, ?row = 7, ?up = 11, ?down = 3, `Joined0` = \[1, 5, 2, 6, 3, 7, 4\]

- board(6, \[1, 5, 2, 6, 3, 7\], \[13, 8, 10, 5, 7, 2\], \[-1, 2, -2, 1, -3, 0\])
- column(4)
- ?n must be a whole number, because it counts
- 4 not in \[1, 5, 2, 6, 3, 7\]
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8
- ?column must be a number
- 11 = 7 + 4
- 11 not in \[13, 8, 10, 5, 7, 2\]
- 3 = 7 - 4
- 3 not in \[-1, 2, -2, 1, -3, 0\]
- \[1, 5, 2, 6, 3, 7, 4\] = (...\[1, 5, 2, 6, 3, 7\], 4)

### board(7, \[1, 5, 2, 8, 3, 7, 4\], \[11, 13, 8, 12, 5, 7, 2\], \[3, -1, 2, -4, 1, -3, 0\])

Clause 10, line 29:

?n = 6, ?columns = \[1, 5, 2, 8, 3, 7\], ?ups = \[13, 8, 12, 5, 7, 2\], ?downs = \[-1, 2, -4, 1, -3, 0\], ?column = 4, ?row = 7, ?up = 11, ?down = 3, `Joined0` = \[1, 5, 2, 8, 3, 7, 4\]

- board(6, \[1, 5, 2, 8, 3, 7\], \[13, 8, 12, 5, 7, 2\], \[-1, 2, -4, 1, -3, 0\])
- column(4)
- ?n must be a whole number, because it counts
- 4 not in \[1, 5, 2, 8, 3, 7\]
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8
- ?column must be a number
- 11 = 7 + 4
- 11 not in \[13, 8, 12, 5, 7, 2\]
- 3 = 7 - 4
- 3 not in \[-1, 2, -4, 1, -3, 0\]
- \[1, 5, 2, 8, 3, 7, 4\] = (...\[1, 5, 2, 8, 3, 7\], 4)

### board(7, \[1, 5, 8, 2, 4, 7, 3\], \[10, 13, 9, 6, 11, 7, 2\], \[4, -1, 1, 2, -5, -3, 0\])

Clause 10, line 29:

?n = 6, ?columns = \[1, 5, 8, 2, 4, 7\], ?ups = \[13, 9, 6, 11, 7, 2\], ?downs = \[-1, 1, 2, -5, -3, 0\], ?column = 3, ?row = 7, ?up = 10, ?down = 4, `Joined0` = \[1, 5, 8, 2, 4, 7, 3\]

- board(6, \[1, 5, 8, 2, 4, 7\], \[13, 9, 6, 11, 7, 2\], \[-1, 1, 2, -5, -3, 0\])
- column(3)
- ?n must be a whole number, because it counts
- 3 not in \[1, 5, 8, 2, 4, 7\]
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8
- ?column must be a number
- 10 = 7 + 3
- 10 not in \[13, 9, 6, 11, 7, 2\]
- 4 = 7 - 3
- 4 not in \[-1, 1, 2, -5, -3, 0\]
- \[1, 5, 8, 2, 4, 7, 3\] = (...\[1, 5, 8, 2, 4, 7\], 3)

### board(7, \[1, 5, 8, 2, 7, 3, 6\], \[13, 9, 12, 6, 11, 7, 2\], \[1, 3, -2, 2, -5, -3, 0\])

Clause 10, line 29:

?n = 6, ?columns = \[1, 5, 8, 2, 7, 3\], ?ups = \[9, 12, 6, 11, 7, 2\], ?downs = \[3, -2, 2, -5, -3, 0\], ?column = 6, ?row = 7, ?up = 13, ?down = 1, `Joined0` = \[1, 5, 8, 2, 7, 3, 6\]

- board(6, \[1, 5, 8, 2, 7, 3\], \[9, 12, 6, 11, 7, 2\], \[3, -2, 2, -5, -3, 0\])
- column(6)
- ?n must be a whole number, because it counts
- 6 not in \[1, 5, 8, 2, 7, 3\]
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8
- ?column must be a number
- 13 = 7 + 6
- 13 not in \[9, 12, 6, 11, 7, 2\]
- 1 = 7 - 6
- 1 not in \[3, -2, 2, -5, -3, 0\]
- \[1, 5, 8, 2, 7, 3, 6\] = (...\[1, 5, 8, 2, 7, 3\], 6)

### board(7, \[1, 6, 4, 2, 7, 5, 3\], \[10, 11, 12, 6, 7, 8, 2\], \[4, 1, -2, 2, -1, -4, 0\])

Clause 10, line 29:

?n = 6, ?columns = \[1, 6, 4, 2, 7, 5\], ?ups = \[11, 12, 6, 7, 8, 2\], ?downs = \[1, -2, 2, -1, -4, 0\], ?column = 3, ?row = 7, ?up = 10, ?down = 4, `Joined0` = \[1, 6, 4, 2, 7, 5, 3\]

- board(6, \[1, 6, 4, 2, 7, 5\], \[11, 12, 6, 7, 8, 2\], \[1, -2, 2, -1, -4, 0\])
- column(3)
- ?n must be a whole number, because it counts
- 3 not in \[1, 6, 4, 2, 7, 5\]
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8
- ?column must be a number
- 10 = 7 + 3
- 10 not in \[11, 12, 6, 7, 8, 2\]
- 4 = 7 - 3
- 4 not in \[1, -2, 2, -1, -4, 0\]
- \[1, 6, 4, 2, 7, 5, 3\] = (...\[1, 6, 4, 2, 7, 5\], 3)

### board(7, \[1, 6, 4, 2, 8, 5, 3\], \[10, 11, 13, 6, 7, 8, 2\], \[4, 1, -3, 2, -1, -4, 0\])

Clause 10, line 29:

?n = 6, ?columns = \[1, 6, 4, 2, 8, 5\], ?ups = \[11, 13, 6, 7, 8, 2\], ?downs = \[1, -3, 2, -1, -4, 0\], ?column = 3, ?row = 7, ?up = 10, ?down = 4, `Joined0` = \[1, 6, 4, 2, 8, 5, 3\]

- board(6, \[1, 6, 4, 2, 8, 5\], \[11, 13, 6, 7, 8, 2\], \[1, -3, 2, -1, -4, 0\])
- column(3)
- ?n must be a whole number, because it counts
- 3 not in \[1, 6, 4, 2, 8, 5\]
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8
- ?column must be a number
- 10 = 7 + 3
- 10 not in \[11, 13, 6, 7, 8, 2\]
- 4 = 7 - 3
- 4 not in \[1, -3, 2, -1, -4, 0\]
- \[1, 6, 4, 2, 8, 5, 3\] = (...\[1, 6, 4, 2, 8, 5\], 3)

### board(7, \[1, 6, 8, 2, 4, 7, 3\], \[10, 13, 9, 6, 11, 8, 2\], \[4, -1, 1, 2, -5, -4, 0\])

Clause 10, line 29:

?n = 6, ?columns = \[1, 6, 8, 2, 4, 7\], ?ups = \[13, 9, 6, 11, 8, 2\], ?downs = \[-1, 1, 2, -5, -4, 0\], ?column = 3, ?row = 7, ?up = 10, ?down = 4, `Joined0` = \[1, 6, 8, 2, 4, 7, 3\]

- board(6, \[1, 6, 8, 2, 4, 7\], \[13, 9, 6, 11, 8, 2\], \[-1, 1, 2, -5, -4, 0\])
- column(3)
- ?n must be a whole number, because it counts
- 3 not in \[1, 6, 8, 2, 4, 7\]
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8
- ?column must be a number
- 10 = 7 + 3
- 10 not in \[13, 9, 6, 11, 8, 2\]
- 4 = 7 - 3
- 4 not in \[-1, 1, 2, -5, -4, 0\]
- \[1, 6, 8, 2, 4, 7, 3\] = (...\[1, 6, 8, 2, 4, 7\], 3)

### board(7, \[1, 7, 4, 2, 8, 5, 3\], \[10, 11, 13, 6, 7, 9, 2\], \[4, 1, -3, 2, -1, -5, 0\])

Clause 10, line 29:

?n = 6, ?columns = \[1, 7, 4, 2, 8, 5\], ?ups = \[11, 13, 6, 7, 9, 2\], ?downs = \[1, -3, 2, -1, -5, 0\], ?column = 3, ?row = 7, ?up = 10, ?down = 4, `Joined0` = \[1, 7, 4, 2, 8, 5, 3\]

- board(6, \[1, 7, 4, 2, 8, 5\], \[11, 13, 6, 7, 9, 2\], \[1, -3, 2, -1, -5, 0\])
- column(3)
- ?n must be a whole number, because it counts
- 3 not in \[1, 7, 4, 2, 8, 5\]
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8
- ?column must be a number
- 10 = 7 + 3
- 10 not in \[11, 13, 6, 7, 9, 2\]
- 4 = 7 - 3
- 4 not in \[1, -3, 2, -1, -5, 0\]
- \[1, 7, 4, 2, 8, 5, 3\] = (...\[1, 7, 4, 2, 8, 5\], 3)

### board(7, \[1, 8, 4, 2, 7, 3, 6\], \[13, 9, 12, 6, 7, 10, 2\], \[1, 3, -2, 2, -1, -6, 0\])

Clause 10, line 29:

?n = 6, ?columns = \[1, 8, 4, 2, 7, 3\], ?ups = \[9, 12, 6, 7, 10, 2\], ?downs = \[3, -2, 2, -1, -6, 0\], ?column = 6, ?row = 7, ?up = 13, ?down = 1, `Joined0` = \[1, 8, 4, 2, 7, 3, 6\]

- board(6, \[1, 8, 4, 2, 7, 3\], \[9, 12, 6, 7, 10, 2\], \[3, -2, 2, -1, -6, 0\])
- column(6)
- ?n must be a whole number, because it counts
- 6 not in \[1, 8, 4, 2, 7, 3\]
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8
- ?column must be a number
- 13 = 7 + 6
- 13 not in \[9, 12, 6, 7, 10, 2\]
- 1 = 7 - 6
- 1 not in \[3, -2, 2, -1, -6, 0\]
- \[1, 8, 4, 2, 7, 3, 6\] = (...\[1, 8, 4, 2, 7, 3\], 6)

### board(7, \[1, 8, 6, 3, 7, 2, 4\], \[11, 8, 12, 7, 9, 10, 2\], \[3, 4, -2, 1, -3, -6, 0\])

Clause 10, line 29:

?n = 6, ?columns = \[1, 8, 6, 3, 7, 2\], ?ups = \[8, 12, 7, 9, 10, 2\], ?downs = \[4, -2, 1, -3, -6, 0\], ?column = 4, ?row = 7, ?up = 11, ?down = 3, `Joined0` = \[1, 8, 6, 3, 7, 2, 4\]

- board(6, \[1, 8, 6, 3, 7, 2\], \[8, 12, 7, 9, 10, 2\], \[4, -2, 1, -3, -6, 0\])
- column(4)
- ?n must be a whole number, because it counts
- 4 not in \[1, 8, 6, 3, 7, 2\]
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8
- ?column must be a number
- 11 = 7 + 4
- 11 not in \[8, 12, 7, 9, 10, 2\]
- 3 = 7 - 4
- 3 not in \[4, -2, 1, -3, -6, 0\]
- \[1, 8, 6, 3, 7, 2, 4\] = (...\[1, 8, 6, 3, 7, 2\], 4)

### question 2(4)

Clause 23, line 100:

?number = 4

- solutions(4)

### solutions(4)

Clause 12, line 45:

?columns = ?A, `List0` = \[\[1, 5, 8, 6, 3, 7, 2, 4\], \[1, 6, 8, 3, 7, 4, 2, 5\], \[1, 7, 4, 6, 8, 2, 5, 3\], \[1, 7, 5, 8, 2, 4, 6, 3\]\], ?number = 4

- every ?A for solution(?A): \[\[1, 5, 8, 6, 3, 7, 2, 4\], \[1, 6, 8, 3, 7, 4, 2, 5\], \[1, 7, 4, 6, 8, 2, 5, 3\], \[1, 7, 5, 8, 2, 4, 6, 3\]\]
- 4 = count(\[\[1, 5, 8, 6, 3, 7, 2, 4\], \[1, 6, 8, 3, 7, 4, 2, 5\], \[1, 7, 4, 6, 8, 2, 5, 3\], \[1, 7, 5, 8, 2, 4, 6, 3\]\])

### check 1 holds(\[1, 5, 8, 6, 3, 7, 2, 4\])

Clause 25, line 106:

?columns = \[1, 5, 8, 6, 3, 7, 2, 4\], `List0` = "\[\]", `Total0` = 0, `Length0` = 8, `List1` = "\[\]", `Total1` = 0

- solution(\[1, 5, 8, 6, 3, 7, 2, 4\])
- every "\[\]" for attack(\[1, 5, 8, 6, 3, 7, 2, 4\]): \[\]
- 0 = count(\[\])
- 0 = 0
- 8 = length(\[1, 5, 8, 6, 3, 7, 2, 4\])
- 8 = 8
- every "\[\]" for missing(\[1, 5, 8, 6, 3, 7, 2, 4\]): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(\[1, 6, 8, 3, 7, 4, 2, 5\])

Clause 25, line 106:

?columns = \[1, 6, 8, 3, 7, 4, 2, 5\], `List0` = "\[\]", `Total0` = 0, `Length0` = 8, `List1` = "\[\]", `Total1` = 0

- solution(\[1, 6, 8, 3, 7, 4, 2, 5\])
- every "\[\]" for attack(\[1, 6, 8, 3, 7, 4, 2, 5\]): \[\]
- 0 = count(\[\])
- 0 = 0
- 8 = length(\[1, 6, 8, 3, 7, 4, 2, 5\])
- 8 = 8
- every "\[\]" for missing(\[1, 6, 8, 3, 7, 4, 2, 5\]): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(\[1, 7, 4, 6, 8, 2, 5, 3\])

Clause 25, line 106:

?columns = \[1, 7, 4, 6, 8, 2, 5, 3\], `List0` = "\[\]", `Total0` = 0, `Length0` = 8, `List1` = "\[\]", `Total1` = 0

- solution(\[1, 7, 4, 6, 8, 2, 5, 3\])
- every "\[\]" for attack(\[1, 7, 4, 6, 8, 2, 5, 3\]): \[\]
- 0 = count(\[\])
- 0 = 0
- 8 = length(\[1, 7, 4, 6, 8, 2, 5, 3\])
- 8 = 8
- every "\[\]" for missing(\[1, 7, 4, 6, 8, 2, 5, 3\]): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(\[1, 7, 5, 8, 2, 4, 6, 3\])

Clause 25, line 106:

?columns = \[1, 7, 5, 8, 2, 4, 6, 3\], `List0` = "\[\]", `Total0` = 0, `Length0` = 8, `List1` = "\[\]", `Total1` = 0

- solution(\[1, 7, 5, 8, 2, 4, 6, 3\])
- every "\[\]" for attack(\[1, 7, 5, 8, 2, 4, 6, 3\]): \[\]
- 0 = count(\[\])
- 0 = 0
- 8 = length(\[1, 7, 5, 8, 2, 4, 6, 3\])
- 8 = 8
- every "\[\]" for missing(\[1, 7, 5, 8, 2, 4, 6, 3\]): \[\]
- 0 = count(\[\])
- 0 = 0

### queen(\[1, 5, 8, 6, 3, 7, 2, 4\], 1, 1)

Clause 17, line 72:

?columns = \[1, 5, 8, 6, 3, 7, 2, 4\], ?column = 1, ?others = \[5, 8, 6, 3, 7, 2, 4\], `Length0` = 7, ?row = 1

- rest(\[1, 5, 8, 6, 3, 7, 2, 4\], \[1, 5, 8, 6, 3, 7, 2, 4\])
- 7 = length(\[5, 8, 6, 3, 7, 2, 4\])
- 1 = 8 - 7

### rest(\[1, 5, 8, 6, 3, 7, 2, 4\], \[1, 5, 8, 6, 3, 7, 2, 4\])

Clause 15, line 64:

?columns = \[1, 5, 8, 6, 3, 7, 2, 4\]

- solution(\[1, 5, 8, 6, 3, 7, 2, 4\])

### queen(\[1, 6, 8, 3, 7, 4, 2, 5\], 1, 1)

Clause 17, line 72:

?columns = \[1, 6, 8, 3, 7, 4, 2, 5\], ?column = 1, ?others = \[6, 8, 3, 7, 4, 2, 5\], `Length0` = 7, ?row = 1

- rest(\[1, 6, 8, 3, 7, 4, 2, 5\], \[1, 6, 8, 3, 7, 4, 2, 5\])
- 7 = length(\[6, 8, 3, 7, 4, 2, 5\])
- 1 = 8 - 7

### rest(\[1, 6, 8, 3, 7, 4, 2, 5\], \[1, 6, 8, 3, 7, 4, 2, 5\])

Clause 15, line 64:

?columns = \[1, 6, 8, 3, 7, 4, 2, 5\]

- solution(\[1, 6, 8, 3, 7, 4, 2, 5\])

### queen(\[1, 7, 4, 6, 8, 2, 5, 3\], 1, 1)

Clause 17, line 72:

?columns = \[1, 7, 4, 6, 8, 2, 5, 3\], ?column = 1, ?others = \[7, 4, 6, 8, 2, 5, 3\], `Length0` = 7, ?row = 1

- rest(\[1, 7, 4, 6, 8, 2, 5, 3\], \[1, 7, 4, 6, 8, 2, 5, 3\])
- 7 = length(\[7, 4, 6, 8, 2, 5, 3\])
- 1 = 8 - 7

### rest(\[1, 7, 4, 6, 8, 2, 5, 3\], \[1, 7, 4, 6, 8, 2, 5, 3\])

Clause 15, line 64:

?columns = \[1, 7, 4, 6, 8, 2, 5, 3\]

- solution(\[1, 7, 4, 6, 8, 2, 5, 3\])

### queen(\[1, 7, 5, 8, 2, 4, 6, 3\], 1, 1)

Clause 17, line 72:

?columns = \[1, 7, 5, 8, 2, 4, 6, 3\], ?column = 1, ?others = \[7, 5, 8, 2, 4, 6, 3\], `Length0` = 7, ?row = 1

- rest(\[1, 7, 5, 8, 2, 4, 6, 3\], \[1, 7, 5, 8, 2, 4, 6, 3\])
- 7 = length(\[7, 5, 8, 2, 4, 6, 3\])
- 1 = 8 - 7

### rest(\[1, 7, 5, 8, 2, 4, 6, 3\], \[1, 7, 5, 8, 2, 4, 6, 3\])

Clause 15, line 64:

?columns = \[1, 7, 5, 8, 2, 4, 6, 3\]

- solution(\[1, 7, 5, 8, 2, 4, 6, 3\])

### queen(\[1, 5, 8, 6, 3, 7, 2, 4\], 2, 5)

Clause 17, line 72:

?columns = \[1, 5, 8, 6, 3, 7, 2, 4\], ?column = 5, ?others = \[8, 6, 3, 7, 2, 4\], `Length0` = 6, ?row = 2

- rest(\[1, 5, 8, 6, 3, 7, 2, 4\], \[5, 8, 6, 3, 7, 2, 4\])
- 6 = length(\[8, 6, 3, 7, 2, 4\])
- 2 = 8 - 6

### rest(\[1, 5, 8, 6, 3, 7, 2, 4\], \[5, 8, 6, 3, 7, 2, 4\])

Clause 16, line 68:

?columns = \[1, 5, 8, 6, 3, 7, 2, 4\], ?first = 1, ?others = \[5, 8, 6, 3, 7, 2, 4\]

- rest(\[1, 5, 8, 6, 3, 7, 2, 4\], \[1, 5, 8, 6, 3, 7, 2, 4\])

### queen(\[1, 6, 8, 3, 7, 4, 2, 5\], 2, 6)

Clause 17, line 72:

?columns = \[1, 6, 8, 3, 7, 4, 2, 5\], ?column = 6, ?others = \[8, 3, 7, 4, 2, 5\], `Length0` = 6, ?row = 2

- rest(\[1, 6, 8, 3, 7, 4, 2, 5\], \[6, 8, 3, 7, 4, 2, 5\])
- 6 = length(\[8, 3, 7, 4, 2, 5\])
- 2 = 8 - 6

### rest(\[1, 6, 8, 3, 7, 4, 2, 5\], \[6, 8, 3, 7, 4, 2, 5\])

Clause 16, line 68:

?columns = \[1, 6, 8, 3, 7, 4, 2, 5\], ?first = 1, ?others = \[6, 8, 3, 7, 4, 2, 5\]

- rest(\[1, 6, 8, 3, 7, 4, 2, 5\], \[1, 6, 8, 3, 7, 4, 2, 5\])

### queen(\[1, 7, 4, 6, 8, 2, 5, 3\], 2, 7)

Clause 17, line 72:

?columns = \[1, 7, 4, 6, 8, 2, 5, 3\], ?column = 7, ?others = \[4, 6, 8, 2, 5, 3\], `Length0` = 6, ?row = 2

- rest(\[1, 7, 4, 6, 8, 2, 5, 3\], \[7, 4, 6, 8, 2, 5, 3\])
- 6 = length(\[4, 6, 8, 2, 5, 3\])
- 2 = 8 - 6

### rest(\[1, 7, 4, 6, 8, 2, 5, 3\], \[7, 4, 6, 8, 2, 5, 3\])

Clause 16, line 68:

?columns = \[1, 7, 4, 6, 8, 2, 5, 3\], ?first = 1, ?others = \[7, 4, 6, 8, 2, 5, 3\]

- rest(\[1, 7, 4, 6, 8, 2, 5, 3\], \[1, 7, 4, 6, 8, 2, 5, 3\])

### queen(\[1, 7, 5, 8, 2, 4, 6, 3\], 2, 7)

Clause 17, line 72:

?columns = \[1, 7, 5, 8, 2, 4, 6, 3\], ?column = 7, ?others = \[5, 8, 2, 4, 6, 3\], `Length0` = 6, ?row = 2

- rest(\[1, 7, 5, 8, 2, 4, 6, 3\], \[7, 5, 8, 2, 4, 6, 3\])
- 6 = length(\[5, 8, 2, 4, 6, 3\])
- 2 = 8 - 6

### rest(\[1, 7, 5, 8, 2, 4, 6, 3\], \[7, 5, 8, 2, 4, 6, 3\])

Clause 16, line 68:

?columns = \[1, 7, 5, 8, 2, 4, 6, 3\], ?first = 1, ?others = \[7, 5, 8, 2, 4, 6, 3\]

- rest(\[1, 7, 5, 8, 2, 4, 6, 3\], \[1, 7, 5, 8, 2, 4, 6, 3\])

### queen(\[1, 5, 8, 6, 3, 7, 2, 4\], 3, 8)

Clause 17, line 72:

?columns = \[1, 5, 8, 6, 3, 7, 2, 4\], ?column = 8, ?others = \[6, 3, 7, 2, 4\], `Length0` = 5, ?row = 3

- rest(\[1, 5, 8, 6, 3, 7, 2, 4\], \[8, 6, 3, 7, 2, 4\])
- 5 = length(\[6, 3, 7, 2, 4\])
- 3 = 8 - 5

### rest(\[1, 5, 8, 6, 3, 7, 2, 4\], \[8, 6, 3, 7, 2, 4\])

Clause 16, line 68:

?columns = \[1, 5, 8, 6, 3, 7, 2, 4\], ?first = 5, ?others = \[8, 6, 3, 7, 2, 4\]

- rest(\[1, 5, 8, 6, 3, 7, 2, 4\], \[5, 8, 6, 3, 7, 2, 4\])

### queen(\[1, 6, 8, 3, 7, 4, 2, 5\], 3, 8)

Clause 17, line 72:

?columns = \[1, 6, 8, 3, 7, 4, 2, 5\], ?column = 8, ?others = \[3, 7, 4, 2, 5\], `Length0` = 5, ?row = 3

- rest(\[1, 6, 8, 3, 7, 4, 2, 5\], \[8, 3, 7, 4, 2, 5\])
- 5 = length(\[3, 7, 4, 2, 5\])
- 3 = 8 - 5

### rest(\[1, 6, 8, 3, 7, 4, 2, 5\], \[8, 3, 7, 4, 2, 5\])

Clause 16, line 68:

?columns = \[1, 6, 8, 3, 7, 4, 2, 5\], ?first = 6, ?others = \[8, 3, 7, 4, 2, 5\]

- rest(\[1, 6, 8, 3, 7, 4, 2, 5\], \[6, 8, 3, 7, 4, 2, 5\])

### queen(\[1, 7, 4, 6, 8, 2, 5, 3\], 3, 4)

Clause 17, line 72:

?columns = \[1, 7, 4, 6, 8, 2, 5, 3\], ?column = 4, ?others = \[6, 8, 2, 5, 3\], `Length0` = 5, ?row = 3

- rest(\[1, 7, 4, 6, 8, 2, 5, 3\], \[4, 6, 8, 2, 5, 3\])
- 5 = length(\[6, 8, 2, 5, 3\])
- 3 = 8 - 5

### rest(\[1, 7, 4, 6, 8, 2, 5, 3\], \[4, 6, 8, 2, 5, 3\])

Clause 16, line 68:

?columns = \[1, 7, 4, 6, 8, 2, 5, 3\], ?first = 7, ?others = \[4, 6, 8, 2, 5, 3\]

- rest(\[1, 7, 4, 6, 8, 2, 5, 3\], \[7, 4, 6, 8, 2, 5, 3\])

### queen(\[1, 7, 5, 8, 2, 4, 6, 3\], 3, 5)

Clause 17, line 72:

?columns = \[1, 7, 5, 8, 2, 4, 6, 3\], ?column = 5, ?others = \[8, 2, 4, 6, 3\], `Length0` = 5, ?row = 3

- rest(\[1, 7, 5, 8, 2, 4, 6, 3\], \[5, 8, 2, 4, 6, 3\])
- 5 = length(\[8, 2, 4, 6, 3\])
- 3 = 8 - 5

### rest(\[1, 7, 5, 8, 2, 4, 6, 3\], \[5, 8, 2, 4, 6, 3\])

Clause 16, line 68:

?columns = \[1, 7, 5, 8, 2, 4, 6, 3\], ?first = 7, ?others = \[5, 8, 2, 4, 6, 3\]

- rest(\[1, 7, 5, 8, 2, 4, 6, 3\], \[7, 5, 8, 2, 4, 6, 3\])

### queen(\[1, 5, 8, 6, 3, 7, 2, 4\], 4, 6)

Clause 17, line 72:

?columns = \[1, 5, 8, 6, 3, 7, 2, 4\], ?column = 6, ?others = \[3, 7, 2, 4\], `Length0` = 4, ?row = 4

- rest(\[1, 5, 8, 6, 3, 7, 2, 4\], \[6, 3, 7, 2, 4\])
- 4 = length(\[3, 7, 2, 4\])
- 4 = 8 - 4

### rest(\[1, 5, 8, 6, 3, 7, 2, 4\], \[6, 3, 7, 2, 4\])

Clause 16, line 68:

?columns = \[1, 5, 8, 6, 3, 7, 2, 4\], ?first = 8, ?others = \[6, 3, 7, 2, 4\]

- rest(\[1, 5, 8, 6, 3, 7, 2, 4\], \[8, 6, 3, 7, 2, 4\])

### queen(\[1, 6, 8, 3, 7, 4, 2, 5\], 4, 3)

Clause 17, line 72:

?columns = \[1, 6, 8, 3, 7, 4, 2, 5\], ?column = 3, ?others = \[7, 4, 2, 5\], `Length0` = 4, ?row = 4

- rest(\[1, 6, 8, 3, 7, 4, 2, 5\], \[3, 7, 4, 2, 5\])
- 4 = length(\[7, 4, 2, 5\])
- 4 = 8 - 4

### rest(\[1, 6, 8, 3, 7, 4, 2, 5\], \[3, 7, 4, 2, 5\])

Clause 16, line 68:

?columns = \[1, 6, 8, 3, 7, 4, 2, 5\], ?first = 8, ?others = \[3, 7, 4, 2, 5\]

- rest(\[1, 6, 8, 3, 7, 4, 2, 5\], \[8, 3, 7, 4, 2, 5\])

### queen(\[1, 7, 4, 6, 8, 2, 5, 3\], 4, 6)

Clause 17, line 72:

?columns = \[1, 7, 4, 6, 8, 2, 5, 3\], ?column = 6, ?others = \[8, 2, 5, 3\], `Length0` = 4, ?row = 4

- rest(\[1, 7, 4, 6, 8, 2, 5, 3\], \[6, 8, 2, 5, 3\])
- 4 = length(\[8, 2, 5, 3\])
- 4 = 8 - 4

### rest(\[1, 7, 4, 6, 8, 2, 5, 3\], \[6, 8, 2, 5, 3\])

Clause 16, line 68:

?columns = \[1, 7, 4, 6, 8, 2, 5, 3\], ?first = 4, ?others = \[6, 8, 2, 5, 3\]

- rest(\[1, 7, 4, 6, 8, 2, 5, 3\], \[4, 6, 8, 2, 5, 3\])

### queen(\[1, 7, 5, 8, 2, 4, 6, 3\], 4, 8)

Clause 17, line 72:

?columns = \[1, 7, 5, 8, 2, 4, 6, 3\], ?column = 8, ?others = \[2, 4, 6, 3\], `Length0` = 4, ?row = 4

- rest(\[1, 7, 5, 8, 2, 4, 6, 3\], \[8, 2, 4, 6, 3\])
- 4 = length(\[2, 4, 6, 3\])
- 4 = 8 - 4

### rest(\[1, 7, 5, 8, 2, 4, 6, 3\], \[8, 2, 4, 6, 3\])

Clause 16, line 68:

?columns = \[1, 7, 5, 8, 2, 4, 6, 3\], ?first = 5, ?others = \[8, 2, 4, 6, 3\]

- rest(\[1, 7, 5, 8, 2, 4, 6, 3\], \[5, 8, 2, 4, 6, 3\])

### queen(\[1, 5, 8, 6, 3, 7, 2, 4\], 5, 3)

Clause 17, line 72:

?columns = \[1, 5, 8, 6, 3, 7, 2, 4\], ?column = 3, ?others = \[7, 2, 4\], `Length0` = 3, ?row = 5

- rest(\[1, 5, 8, 6, 3, 7, 2, 4\], \[3, 7, 2, 4\])
- 3 = length(\[7, 2, 4\])
- 5 = 8 - 3

### rest(\[1, 5, 8, 6, 3, 7, 2, 4\], \[3, 7, 2, 4\])

Clause 16, line 68:

?columns = \[1, 5, 8, 6, 3, 7, 2, 4\], ?first = 6, ?others = \[3, 7, 2, 4\]

- rest(\[1, 5, 8, 6, 3, 7, 2, 4\], \[6, 3, 7, 2, 4\])

### queen(\[1, 6, 8, 3, 7, 4, 2, 5\], 5, 7)

Clause 17, line 72:

?columns = \[1, 6, 8, 3, 7, 4, 2, 5\], ?column = 7, ?others = \[4, 2, 5\], `Length0` = 3, ?row = 5

- rest(\[1, 6, 8, 3, 7, 4, 2, 5\], \[7, 4, 2, 5\])
- 3 = length(\[4, 2, 5\])
- 5 = 8 - 3

### rest(\[1, 6, 8, 3, 7, 4, 2, 5\], \[7, 4, 2, 5\])

Clause 16, line 68:

?columns = \[1, 6, 8, 3, 7, 4, 2, 5\], ?first = 3, ?others = \[7, 4, 2, 5\]

- rest(\[1, 6, 8, 3, 7, 4, 2, 5\], \[3, 7, 4, 2, 5\])

### queen(\[1, 7, 4, 6, 8, 2, 5, 3\], 5, 8)

Clause 17, line 72:

?columns = \[1, 7, 4, 6, 8, 2, 5, 3\], ?column = 8, ?others = \[2, 5, 3\], `Length0` = 3, ?row = 5

- rest(\[1, 7, 4, 6, 8, 2, 5, 3\], \[8, 2, 5, 3\])
- 3 = length(\[2, 5, 3\])
- 5 = 8 - 3

### rest(\[1, 7, 4, 6, 8, 2, 5, 3\], \[8, 2, 5, 3\])

Clause 16, line 68:

?columns = \[1, 7, 4, 6, 8, 2, 5, 3\], ?first = 6, ?others = \[8, 2, 5, 3\]

- rest(\[1, 7, 4, 6, 8, 2, 5, 3\], \[6, 8, 2, 5, 3\])

### queen(\[1, 7, 5, 8, 2, 4, 6, 3\], 5, 2)

Clause 17, line 72:

?columns = \[1, 7, 5, 8, 2, 4, 6, 3\], ?column = 2, ?others = \[4, 6, 3\], `Length0` = 3, ?row = 5

- rest(\[1, 7, 5, 8, 2, 4, 6, 3\], \[2, 4, 6, 3\])
- 3 = length(\[4, 6, 3\])
- 5 = 8 - 3

### rest(\[1, 7, 5, 8, 2, 4, 6, 3\], \[2, 4, 6, 3\])

Clause 16, line 68:

?columns = \[1, 7, 5, 8, 2, 4, 6, 3\], ?first = 8, ?others = \[2, 4, 6, 3\]

- rest(\[1, 7, 5, 8, 2, 4, 6, 3\], \[8, 2, 4, 6, 3\])

### queen(\[1, 5, 8, 6, 3, 7, 2, 4\], 6, 7)

Clause 17, line 72:

?columns = \[1, 5, 8, 6, 3, 7, 2, 4\], ?column = 7, ?others = \[2, 4\], `Length0` = 2, ?row = 6

- rest(\[1, 5, 8, 6, 3, 7, 2, 4\], \[7, 2, 4\])
- 2 = length(\[2, 4\])
- 6 = 8 - 2

### rest(\[1, 5, 8, 6, 3, 7, 2, 4\], \[7, 2, 4\])

Clause 16, line 68:

?columns = \[1, 5, 8, 6, 3, 7, 2, 4\], ?first = 3, ?others = \[7, 2, 4\]

- rest(\[1, 5, 8, 6, 3, 7, 2, 4\], \[3, 7, 2, 4\])

### queen(\[1, 6, 8, 3, 7, 4, 2, 5\], 6, 4)

Clause 17, line 72:

?columns = \[1, 6, 8, 3, 7, 4, 2, 5\], ?column = 4, ?others = \[2, 5\], `Length0` = 2, ?row = 6

- rest(\[1, 6, 8, 3, 7, 4, 2, 5\], \[4, 2, 5\])
- 2 = length(\[2, 5\])
- 6 = 8 - 2

### rest(\[1, 6, 8, 3, 7, 4, 2, 5\], \[4, 2, 5\])

Clause 16, line 68:

?columns = \[1, 6, 8, 3, 7, 4, 2, 5\], ?first = 7, ?others = \[4, 2, 5\]

- rest(\[1, 6, 8, 3, 7, 4, 2, 5\], \[7, 4, 2, 5\])

### queen(\[1, 7, 4, 6, 8, 2, 5, 3\], 6, 2)

Clause 17, line 72:

?columns = \[1, 7, 4, 6, 8, 2, 5, 3\], ?column = 2, ?others = \[5, 3\], `Length0` = 2, ?row = 6

- rest(\[1, 7, 4, 6, 8, 2, 5, 3\], \[2, 5, 3\])
- 2 = length(\[5, 3\])
- 6 = 8 - 2

### rest(\[1, 7, 4, 6, 8, 2, 5, 3\], \[2, 5, 3\])

Clause 16, line 68:

?columns = \[1, 7, 4, 6, 8, 2, 5, 3\], ?first = 8, ?others = \[2, 5, 3\]

- rest(\[1, 7, 4, 6, 8, 2, 5, 3\], \[8, 2, 5, 3\])

### queen(\[1, 7, 5, 8, 2, 4, 6, 3\], 6, 4)

Clause 17, line 72:

?columns = \[1, 7, 5, 8, 2, 4, 6, 3\], ?column = 4, ?others = \[6, 3\], `Length0` = 2, ?row = 6

- rest(\[1, 7, 5, 8, 2, 4, 6, 3\], \[4, 6, 3\])
- 2 = length(\[6, 3\])
- 6 = 8 - 2

### rest(\[1, 7, 5, 8, 2, 4, 6, 3\], \[4, 6, 3\])

Clause 16, line 68:

?columns = \[1, 7, 5, 8, 2, 4, 6, 3\], ?first = 2, ?others = \[4, 6, 3\]

- rest(\[1, 7, 5, 8, 2, 4, 6, 3\], \[2, 4, 6, 3\])

### queen(\[1, 5, 8, 6, 3, 7, 2, 4\], 7, 2)

Clause 17, line 72:

?columns = \[1, 5, 8, 6, 3, 7, 2, 4\], ?column = 2, ?others = \[4\], `Length0` = 1, ?row = 7

- rest(\[1, 5, 8, 6, 3, 7, 2, 4\], \[2, 4\])
- 1 = length(\[4\])
- 7 = 8 - 1

### rest(\[1, 5, 8, 6, 3, 7, 2, 4\], \[2, 4\])

Clause 16, line 68:

?columns = \[1, 5, 8, 6, 3, 7, 2, 4\], ?first = 7, ?others = \[2, 4\]

- rest(\[1, 5, 8, 6, 3, 7, 2, 4\], \[7, 2, 4\])

### queen(\[1, 6, 8, 3, 7, 4, 2, 5\], 7, 2)

Clause 17, line 72:

?columns = \[1, 6, 8, 3, 7, 4, 2, 5\], ?column = 2, ?others = \[5\], `Length0` = 1, ?row = 7

- rest(\[1, 6, 8, 3, 7, 4, 2, 5\], \[2, 5\])
- 1 = length(\[5\])
- 7 = 8 - 1

### rest(\[1, 6, 8, 3, 7, 4, 2, 5\], \[2, 5\])

Clause 16, line 68:

?columns = \[1, 6, 8, 3, 7, 4, 2, 5\], ?first = 4, ?others = \[2, 5\]

- rest(\[1, 6, 8, 3, 7, 4, 2, 5\], \[4, 2, 5\])

### queen(\[1, 7, 4, 6, 8, 2, 5, 3\], 7, 5)

Clause 17, line 72:

?columns = \[1, 7, 4, 6, 8, 2, 5, 3\], ?column = 5, ?others = \[3\], `Length0` = 1, ?row = 7

- rest(\[1, 7, 4, 6, 8, 2, 5, 3\], \[5, 3\])
- 1 = length(\[3\])
- 7 = 8 - 1

### rest(\[1, 7, 4, 6, 8, 2, 5, 3\], \[5, 3\])

Clause 16, line 68:

?columns = \[1, 7, 4, 6, 8, 2, 5, 3\], ?first = 2, ?others = \[5, 3\]

- rest(\[1, 7, 4, 6, 8, 2, 5, 3\], \[2, 5, 3\])

### queen(\[1, 7, 5, 8, 2, 4, 6, 3\], 7, 6)

Clause 17, line 72:

?columns = \[1, 7, 5, 8, 2, 4, 6, 3\], ?column = 6, ?others = \[3\], `Length0` = 1, ?row = 7

- rest(\[1, 7, 5, 8, 2, 4, 6, 3\], \[6, 3\])
- 1 = length(\[3\])
- 7 = 8 - 1

### rest(\[1, 7, 5, 8, 2, 4, 6, 3\], \[6, 3\])

Clause 16, line 68:

?columns = \[1, 7, 5, 8, 2, 4, 6, 3\], ?first = 4, ?others = \[6, 3\]

- rest(\[1, 7, 5, 8, 2, 4, 6, 3\], \[4, 6, 3\])

### queen(\[1, 5, 8, 6, 3, 7, 2, 4\], 8, 4)

Clause 17, line 72:

?columns = \[1, 5, 8, 6, 3, 7, 2, 4\], ?column = 4, ?others = "\[\]", `Length0` = 0, ?row = 8

- rest(\[1, 5, 8, 6, 3, 7, 2, 4\], \[4\])
- 0 = length("\[\]")
- 8 = 8 - 0

### rest(\[1, 5, 8, 6, 3, 7, 2, 4\], \[4\])

Clause 16, line 68:

?columns = \[1, 5, 8, 6, 3, 7, 2, 4\], ?first = 2, ?others = \[4\]

- rest(\[1, 5, 8, 6, 3, 7, 2, 4\], \[2, 4\])

### queen(\[1, 6, 8, 3, 7, 4, 2, 5\], 8, 5)

Clause 17, line 72:

?columns = \[1, 6, 8, 3, 7, 4, 2, 5\], ?column = 5, ?others = "\[\]", `Length0` = 0, ?row = 8

- rest(\[1, 6, 8, 3, 7, 4, 2, 5\], \[5\])
- 0 = length("\[\]")
- 8 = 8 - 0

### rest(\[1, 6, 8, 3, 7, 4, 2, 5\], \[5\])

Clause 16, line 68:

?columns = \[1, 6, 8, 3, 7, 4, 2, 5\], ?first = 2, ?others = \[5\]

- rest(\[1, 6, 8, 3, 7, 4, 2, 5\], \[2, 5\])

### queen(\[1, 7, 4, 6, 8, 2, 5, 3\], 8, 3)

Clause 17, line 72:

?columns = \[1, 7, 4, 6, 8, 2, 5, 3\], ?column = 3, ?others = "\[\]", `Length0` = 0, ?row = 8

- rest(\[1, 7, 4, 6, 8, 2, 5, 3\], \[3\])
- 0 = length("\[\]")
- 8 = 8 - 0

### rest(\[1, 7, 4, 6, 8, 2, 5, 3\], \[3\])

Clause 16, line 68:

?columns = \[1, 7, 4, 6, 8, 2, 5, 3\], ?first = 5, ?others = \[3\]

- rest(\[1, 7, 4, 6, 8, 2, 5, 3\], \[5, 3\])

### queen(\[1, 7, 5, 8, 2, 4, 6, 3\], 8, 3)

Clause 17, line 72:

?columns = \[1, 7, 5, 8, 2, 4, 6, 3\], ?column = 3, ?others = "\[\]", `Length0` = 0, ?row = 8

- rest(\[1, 7, 5, 8, 2, 4, 6, 3\], \[3\])
- 0 = length("\[\]")
- 8 = 8 - 0

### rest(\[1, 7, 5, 8, 2, 4, 6, 3\], \[3\])

Clause 16, line 68:

?columns = \[1, 7, 5, 8, 2, 4, 6, 3\], ?first = 6, ?others = \[3\]

- rest(\[1, 7, 5, 8, 2, 4, 6, 3\], \[6, 3\])

### rest(\[1, 5, 8, 6, 3, 7, 2, 4\], "\[\]")

Clause 16, line 68:

?columns = \[1, 5, 8, 6, 3, 7, 2, 4\], ?first = 4, ?others = "\[\]"

- rest(\[1, 5, 8, 6, 3, 7, 2, 4\], \[4\])

### rest(\[1, 6, 8, 3, 7, 4, 2, 5\], "\[\]")

Clause 16, line 68:

?columns = \[1, 6, 8, 3, 7, 4, 2, 5\], ?first = 5, ?others = "\[\]"

- rest(\[1, 6, 8, 3, 7, 4, 2, 5\], \[5\])

### rest(\[1, 7, 4, 6, 8, 2, 5, 3\], "\[\]")

Clause 16, line 68:

?columns = \[1, 7, 4, 6, 8, 2, 5, 3\], ?first = 3, ?others = "\[\]"

- rest(\[1, 7, 4, 6, 8, 2, 5, 3\], \[3\])

### rest(\[1, 7, 5, 8, 2, 4, 6, 3\], "\[\]")

Clause 16, line 68:

?columns = \[1, 7, 5, 8, 2, 4, 6, 3\], ?first = 3, ?others = "\[\]"

- rest(\[1, 7, 5, 8, 2, 4, 6, 3\], \[3\])

## Derived facts

### question 1(?B)

- question 1(\[1, 5, 8, 6, 3, 7, 2, 4\])

### first(?B)

- first(\[1, 5, 8, 6, 3, 7, 2, 4\])

### solution(?B)

- solution(\[1, 5, 8, 6, 3, 7, 2, 4\])
- solution(\[1, 6, 8, 3, 7, 4, 2, 5\])
- solution(\[1, 7, 4, 6, 8, 2, 5, 3\])
- solution(\[1, 7, 5, 8, 2, 4, 6, 3\])

### later(?B)

- later(6)
- later(7)

### board(?B, ?C, ?D, ?E)

- board(1, \[1\], \[2\], \[0\])
- board(2, \[1, 3\], \[5, 2\], \[-1, 0\])
- board(2, \[1, 4\], \[6, 2\], \[-2, 0\])
- board(2, \[1, 5\], \[7, 2\], \[-3, 0\])
- board(2, \[1, 6\], \[8, 2\], \[-4, 0\])
- board(2, \[1, 7\], \[9, 2\], \[-5, 0\])
- board(2, \[1, 8\], \[10, 2\], \[-6, 0\])
- board(3, \[1, 3, 5\], \[8, 5, 2\], \[-2, -1, 0\])
- board(3, \[1, 3, 6\], \[9, 5, 2\], \[-3, -1, 0\])
- board(3, \[1, 3, 7\], \[10, 5, 2\], \[-4, -1, 0\])
- board(3, \[1, 3, 8\], \[11, 5, 2\], \[-5, -1, 0\])
- board(3, \[1, 4, 2\], \[5, 6, 2\], \[1, -2, 0\])
- board(3, \[1, 4, 6\], \[9, 6, 2\], \[-3, -2, 0\])
- board(3, \[1, 4, 7\], \[10, 6, 2\], \[-4, -2, 0\])
- board(3, \[1, 4, 8\], \[11, 6, 2\], \[-5, -2, 0\])
- board(3, \[1, 5, 2\], \[5, 7, 2\], \[1, -3, 0\])
- board(3, \[1, 5, 7\], \[10, 7, 2\], \[-4, -3, 0\])
- board(3, \[1, 5, 8\], \[11, 7, 2\], \[-5, -3, 0\])
- board(3, \[1, 6, 2\], \[5, 8, 2\], \[1, -4, 0\])
- board(3, \[1, 6, 4\], \[7, 8, 2\], \[-1, -4, 0\])
- board(3, \[1, 6, 8\], \[11, 8, 2\], \[-5, -4, 0\])
- board(3, \[1, 7, 2\], \[5, 9, 2\], \[1, -5, 0\])
- board(3, \[1, 7, 4\], \[7, 9, 2\], \[-1, -5, 0\])
- board(3, \[1, 7, 5\], \[8, 9, 2\], \[-2, -5, 0\])
- board(3, \[1, 8, 2\], \[5, 10, 2\], \[1, -6, 0\])
- board(3, \[1, 8, 4\], \[7, 10, 2\], \[-1, -6, 0\])
- board(3, \[1, 8, 5\], \[8, 10, 2\], \[-2, -6, 0\])
- board(3, \[1, 8, 6\], \[9, 10, 2\], \[-3, -6, 0\])
- board(4, \[1, 3, 5, 2\], \[6, 8, 5, 2\], \[2, -2, -1, 0\])
- board(4, \[1, 3, 5, 7\], \[11, 8, 5, 2\], \[-3, -2, -1, 0\])
- board(4, \[1, 3, 5, 8\], \[12, 8, 5, 2\], \[-4, -2, -1, 0\])
- board(4, \[1, 3, 6, 2\], \[6, 9, 5, 2\], \[2, -3, -1, 0\])
- board(4, \[1, 3, 6, 8\], \[12, 9, 5, 2\], \[-4, -3, -1, 0\])
- board(4, \[1, 3, 7, 2\], \[6, 10, 5, 2\], \[2, -4, -1, 0\])
- board(4, \[1, 3, 8, 2\], \[6, 11, 5, 2\], \[2, -5, -1, 0\])
- board(4, \[1, 3, 8, 6\], \[10, 11, 5, 2\], \[-2, -5, -1, 0\])
- board(4, \[1, 4, 2, 5\], \[9, 5, 6, 2\], \[-1, 1, -2, 0\])
- board(4, \[1, 4, 2, 7\], \[11, 5, 6, 2\], \[-3, 1, -2, 0\])
- board(4, \[1, 4, 2, 8\], \[12, 5, 6, 2\], \[-4, 1, -2, 0\])
- board(4, \[1, 4, 6, 3\], \[7, 9, 6, 2\], \[1, -3, -2, 0\])
- board(4, \[1, 4, 6, 8\], \[12, 9, 6, 2\], \[-4, -3, -2, 0\])
- board(4, \[1, 4, 7, 3\], \[7, 10, 6, 2\], \[1, -4, -2, 0\])
- board(4, \[1, 4, 7, 5\], \[9, 10, 6, 2\], \[-1, -4, -2, 0\])
- board(4, \[1, 4, 8, 3\], \[7, 11, 6, 2\], \[1, -5, -2, 0\])
- board(4, \[1, 4, 8, 5\], \[9, 11, 6, 2\], \[-1, -5, -2, 0\])
- board(4, \[1, 5, 2, 6\], \[10, 5, 7, 2\], \[-2, 1, -3, 0\])
- board(4, \[1, 5, 2, 8\], \[12, 5, 7, 2\], \[-4, 1, -3, 0\])
- board(4, \[1, 5, 7, 2\], \[6, 10, 7, 2\], \[2, -4, -3, 0\])
- board(4, \[1, 5, 8, 2\], \[6, 11, 7, 2\], \[2, -5, -3, 0\])
- board(4, \[1, 5, 8, 6\], \[10, 11, 7, 2\], \[-2, -5, -3, 0\])
- board(4, \[1, 6, 2, 5\], \[9, 5, 8, 2\], \[-1, 1, -4, 0\])
- board(4, \[1, 6, 2, 7\], \[11, 5, 8, 2\], \[-3, 1, -4, 0\])
- board(4, \[1, 6, 4, 2\], \[6, 7, 8, 2\], \[2, -1, -4, 0\])
- board(4, \[1, 6, 4, 7\], \[11, 7, 8, 2\], \[-3, -1, -4, 0\])
- board(4, \[1, 6, 8, 2\], \[6, 11, 8, 2\], \[2, -5, -4, 0\])
- board(4, \[1, 6, 8, 3\], \[7, 11, 8, 2\], \[1, -5, -4, 0\])
- board(4, \[1, 6, 8, 5\], \[9, 11, 8, 2\], \[-1, -5, -4, 0\])
- board(4, \[1, 7, 2, 6\], \[10, 5, 9, 2\], \[-2, 1, -5, 0\])
- board(4, \[1, 7, 2, 8\], \[12, 5, 9, 2\], \[-4, 1, -5, 0\])
- board(4, \[1, 7, 4, 2\], \[6, 7, 9, 2\], \[2, -1, -5, 0\])
- board(4, \[1, 7, 4, 6\], \[10, 7, 9, 2\], \[-2, -1, -5, 0\])
- board(4, \[1, 7, 4, 8\], \[12, 7, 9, 2\], \[-4, -1, -5, 0\])
- board(4, \[1, 7, 5, 2\], \[6, 8, 9, 2\], \[2, -2, -5, 0\])
- board(4, \[1, 7, 5, 3\], \[7, 8, 9, 2\], \[1, -2, -5, 0\])
- board(4, \[1, 7, 5, 8\], \[12, 8, 9, 2\], \[-4, -2, -5, 0\])
- board(4, \[1, 8, 2, 5\], \[9, 5, 10, 2\], \[-1, 1, -6, 0\])
- board(4, \[1, 8, 2, 7\], \[11, 5, 10, 2\], \[-3, 1, -6, 0\])
- board(4, \[1, 8, 4, 2\], \[6, 7, 10, 2\], \[2, -1, -6, 0\])
- board(4, \[1, 8, 4, 7\], \[11, 7, 10, 2\], \[-3, -1, -6, 0\])
- board(4, \[1, 8, 5, 2\], \[6, 8, 10, 2\], \[2, -2, -6, 0\])
- board(4, \[1, 8, 5, 3\], \[7, 8, 10, 2\], \[1, -2, -6, 0\])
- board(4, \[1, 8, 5, 7\], \[11, 8, 10, 2\], \[-3, -2, -6, 0\])
- board(4, \[1, 8, 6, 2\], \[6, 9, 10, 2\], \[2, -3, -6, 0\])
- board(4, \[1, 8, 6, 3\], \[7, 9, 10, 2\], \[1, -3, -6, 0\])
- board(5, \[1, 3, 5, 2, 4\], \[9, 6, 8, 5, 2\], \[1, 2, -2, -1, 0\])
- board(5, \[1, 3, 5, 2, 8\], \[13, 6, 8, 5, 2\], \[-3, 2, -2, -1, 0\])
- board(5, \[1, 3, 5, 7, 2\], \[7, 11, 8, 5, 2\], \[3, -3, -2, -1, 0\])
- board(5, \[1, 3, 5, 7, 4\], \[9, 11, 8, 5, 2\], \[1, -3, -2, -1, 0\])
- board(5, \[1, 3, 5, 8, 2\], \[7, 12, 8, 5, 2\], \[3, -4, -2, -1, 0\])
- board(5, \[1, 3, 5, 8, 4\], \[9, 12, 8, 5, 2\], \[1, -4, -2, -1, 0\])
- board(5, \[1, 3, 6, 2, 7\], \[12, 6, 9, 5, 2\], \[-2, 2, -3, -1, 0\])
- board(5, \[1, 3, 6, 8, 2\], \[7, 12, 9, 5, 2\], \[3, -4, -3, -1, 0\])
- board(5, \[1, 3, 7, 2, 4\], \[9, 6, 10, 5, 2\], \[1, 2, -4, -1, 0\])
- board(5, \[1, 3, 7, 2, 8\], \[13, 6, 10, 5, 2\], \[-3, 2, -4, -1, 0\])
- board(5, \[1, 3, 8, 2, 4\], \[9, 6, 11, 5, 2\], \[1, 2, -5, -1, 0\])
- board(5, \[1, 3, 8, 2, 7\], \[12, 6, 11, 5, 2\], \[-2, 2, -5, -1, 0\])
- board(5, \[1, 3, 8, 6, 2\], \[7, 10, 11, 5, 2\], \[3, -2, -5, -1, 0\])
- board(5, \[1, 3, 8, 6, 4\], \[9, 10, 11, 5, 2\], \[1, -2, -5, -1, 0\])
- board(5, \[1, 4, 2, 5, 3\], \[8, 9, 5, 6, 2\], \[2, -1, 1, -2, 0\])
- board(5, \[1, 4, 2, 5, 8\], \[13, 9, 5, 6, 2\], \[-3, -1, 1, -2, 0\])
- board(5, \[1, 4, 2, 7, 3\], \[8, 11, 5, 6, 2\], \[2, -3, 1, -2, 0\])
- board(5, \[1, 4, 2, 8, 3\], \[8, 12, 5, 6, 2\], \[2, -4, 1, -2, 0\])
- board(5, \[1, 4, 2, 8, 6\], \[11, 12, 5, 6, 2\], \[-1, -4, 1, -2, 0\])
- board(5, \[1, 4, 6, 8, 2\], \[7, 12, 9, 6, 2\], \[3, -4, -3, -2, 0\])
- board(5, \[1, 4, 6, 8, 3\], \[8, 12, 9, 6, 2\], \[2, -4, -3, -2, 0\])
- board(5, \[1, 4, 7, 3, 6\], \[11, 7, 10, 6, 2\], \[-1, 1, -4, -2, 0\])
- board(5, \[1, 4, 7, 3, 8\], \[13, 7, 10, 6, 2\], \[-3, 1, -4, -2, 0\])
- board(5, \[1, 4, 7, 5, 2\], \[7, 9, 10, 6, 2\], \[3, -1, -4, -2, 0\])
- board(5, \[1, 4, 7, 5, 3\], \[8, 9, 10, 6, 2\], \[2, -1, -4, -2, 0\])
- board(5, \[1, 4, 7, 5, 8\], \[13, 9, 10, 6, 2\], \[-3, -1, -4, -2, 0\])
- board(5, \[1, 4, 8, 5, 2\], \[7, 9, 11, 6, 2\], \[3, -1, -5, -2, 0\])
- board(5, \[1, 4, 8, 5, 3\], \[8, 9, 11, 6, 2\], \[2, -1, -5, -2, 0\])
- board(5, \[1, 5, 2, 6, 3\], \[8, 10, 5, 7, 2\], \[2, -2, 1, -3, 0\])
- board(5, \[1, 5, 2, 8, 3\], \[8, 12, 5, 7, 2\], \[2, -4, 1, -3, 0\])
- board(5, \[1, 5, 2, 8, 6\], \[11, 12, 5, 7, 2\], \[-1, -4, 1, -3, 0\])
- board(5, \[1, 5, 7, 2, 4\], \[9, 6, 10, 7, 2\], \[1, 2, -4, -3, 0\])
- board(5, \[1, 5, 7, 2, 6\], \[11, 6, 10, 7, 2\], \[-1, 2, -4, -3, 0\])
- board(5, \[1, 5, 8, 2, 4\], \[9, 6, 11, 7, 2\], \[1, 2, -5, -3, 0\])
- board(5, \[1, 5, 8, 2, 7\], \[12, 6, 11, 7, 2\], \[-2, 2, -5, -3, 0\])
- board(5, \[1, 5, 8, 6, 3\], \[8, 10, 11, 7, 2\], \[2, -2, -5, -3, 0\])
- board(5, \[1, 5, 8, 6, 4\], \[9, 10, 11, 7, 2\], \[1, -2, -5, -3, 0\])
- board(5, \[1, 6, 2, 5, 7\], \[12, 9, 5, 8, 2\], \[-2, -1, 1, -4, 0\])
- board(5, \[1, 6, 2, 5, 8\], \[13, 9, 5, 8, 2\], \[-3, -1, 1, -4, 0\])
- board(5, \[1, 6, 4, 2, 7\], \[12, 6, 7, 8, 2\], \[-2, 2, -1, -4, 0\])
- board(5, \[1, 6, 4, 2, 8\], \[13, 6, 7, 8, 2\], \[-3, 2, -1, -4, 0\])
- board(5, \[1, 6, 8, 2, 4\], \[9, 6, 11, 8, 2\], \[1, 2, -5, -4, 0\])
- board(5, \[1, 6, 8, 2, 7\], \[12, 6, 11, 8, 2\], \[-2, 2, -5, -4, 0\])
- board(5, \[1, 6, 8, 3, 7\], \[12, 7, 11, 8, 2\], \[-2, 1, -5, -4, 0\])
- board(5, \[1, 6, 8, 5, 2\], \[7, 9, 11, 8, 2\], \[3, -1, -5, -4, 0\])
- board(5, \[1, 6, 8, 5, 7\], \[12, 9, 11, 8, 2\], \[-2, -1, -5, -4, 0\])
- board(5, \[1, 7, 2, 6, 3\], \[8, 10, 5, 9, 2\], \[2, -2, 1, -5, 0\])
- board(5, \[1, 7, 2, 6, 8\], \[13, 10, 5, 9, 2\], \[-3, -2, 1, -5, 0\])
- board(5, \[1, 7, 2, 8, 3\], \[8, 12, 5, 9, 2\], \[2, -4, 1, -5, 0\])
- board(5, \[1, 7, 2, 8, 6\], \[11, 12, 5, 9, 2\], \[-1, -4, 1, -5, 0\])
- board(5, \[1, 7, 4, 2, 8\], \[13, 6, 7, 9, 2\], \[-3, 2, -1, -5, 0\])
- board(5, \[1, 7, 4, 6, 3\], \[8, 10, 7, 9, 2\], \[2, -2, -1, -5, 0\])
- board(5, \[1, 7, 4, 6, 8\], \[13, 10, 7, 9, 2\], \[-3, -2, -1, -5, 0\])
- board(5, \[1, 7, 4, 8, 3\], \[8, 12, 7, 9, 2\], \[2, -4, -1, -5, 0\])
- board(5, \[1, 7, 5, 2, 6\], \[11, 6, 8, 9, 2\], \[-1, 2, -2, -5, 0\])
- board(5, \[1, 7, 5, 2, 8\], \[13, 6, 8, 9, 2\], \[-3, 2, -2, -5, 0\])
- board(5, \[1, 7, 5, 3, 6\], \[11, 7, 8, 9, 2\], \[-1, 1, -2, -5, 0\])
- board(5, \[1, 7, 5, 3, 8\], \[13, 7, 8, 9, 2\], \[-3, 1, -2, -5, 0\])
- board(5, \[1, 7, 5, 8, 2\], \[7, 12, 8, 9, 2\], \[3, -4, -2, -5, 0\])
- board(5, \[1, 7, 5, 8, 6\], \[11, 12, 8, 9, 2\], \[-1, -4, -2, -5, 0\])
- board(5, \[1, 8, 2, 5, 3\], \[8, 9, 5, 10, 2\], \[2, -1, 1, -6, 0\])
- board(5, \[1, 8, 2, 5, 7\], \[12, 9, 5, 10, 2\], \[-2, -1, 1, -6, 0\])
- board(5, \[1, 8, 2, 7, 3\], \[8, 11, 5, 10, 2\], \[2, -3, 1, -6, 0\])
- board(5, \[1, 8, 4, 2, 7\], \[12, 6, 7, 10, 2\], \[-2, 2, -1, -6, 0\])
- board(5, \[1, 8, 4, 7, 3\], \[8, 11, 7, 10, 2\], \[2, -3, -1, -6, 0\])
- board(5, \[1, 8, 5, 2, 4\], \[9, 6, 8, 10, 2\], \[1, 2, -2, -6, 0\])
- board(5, \[1, 8, 5, 2, 6\], \[11, 6, 8, 10, 2\], \[-1, 2, -2, -6, 0\])
- board(5, \[1, 8, 5, 3, 6\], \[11, 7, 8, 10, 2\], \[-1, 1, -2, -6, 0\])
- board(5, \[1, 8, 5, 7, 2\], \[7, 11, 8, 10, 2\], \[3, -3, -2, -6, 0\])
- board(5, \[1, 8, 5, 7, 4\], \[9, 11, 8, 10, 2\], \[1, -3, -2, -6, 0\])
- board(5, \[1, 8, 6, 2, 7\], \[12, 6, 9, 10, 2\], \[-2, 2, -3, -6, 0\])
- board(5, \[1, 8, 6, 3, 7\], \[12, 7, 9, 10, 2\], \[-2, 1, -3, -6, 0\])
- board(6, \[1, 3, 5, 7, 2, 4\], \[10, 7, 11, 8, 5, 2\], \[2, 3, -3, -2, -1, 0\])
- board(6, \[1, 3, 5, 8, 2, 4\], \[10, 7, 12, 8, 5, 2\], \[2, 3, -4, -2, -1, 0\])
- board(6, \[1, 3, 6, 2, 7, 5\], \[11, 12, 6, 9, 5, 2\], \[1, -2, 2, -3, -1, 0\])
- board(6, \[1, 3, 6, 8, 2, 4\], \[10, 7, 12, 9, 5, 2\], \[2, 3, -4, -3, -1, 0\])
- board(6, \[1, 3, 6, 8, 2, 5\], \[11, 7, 12, 9, 5, 2\], \[1, 3, -4, -3, -1, 0\])
- board(6, \[1, 3, 7, 2, 4, 8\], \[14, 9, 6, 10, 5, 2\], \[-2, 1, 2, -4, -1, 0\])
- board(6, \[1, 3, 7, 2, 8, 5\], \[11, 13, 6, 10, 5, 2\], \[1, -3, 2, -4, -1, 0\])
- board(6, \[1, 3, 8, 6, 4, 2\], \[8, 9, 10, 11, 5, 2\], \[4, 1, -2, -5, -1, 0\])
- board(6, \[1, 4, 2, 8, 3, 7\], \[13, 8, 12, 5, 6, 2\], \[-1, 2, -4, 1, -2, 0\])
- board(6, \[1, 4, 2, 8, 6, 3\], \[9, 11, 12, 5, 6, 2\], \[3, -1, -4, 1, -2, 0\])
- board(6, \[1, 4, 6, 8, 2, 5\], \[11, 7, 12, 9, 6, 2\], \[1, 3, -4, -3, -2, 0\])
- board(6, \[1, 4, 6, 8, 2, 7\], \[13, 7, 12, 9, 6, 2\], \[-1, 3, -4, -3, -2, 0\])
- board(6, \[1, 4, 6, 8, 3, 5\], \[11, 8, 12, 9, 6, 2\], \[1, 2, -4, -3, -2, 0\])
- board(6, \[1, 4, 6, 8, 3, 7\], \[13, 8, 12, 9, 6, 2\], \[-1, 2, -4, -3, -2, 0\])
- board(6, \[1, 4, 7, 3, 6, 2\], \[8, 11, 7, 10, 6, 2\], \[4, -1, 1, -4, -2, 0\])
- board(6, \[1, 4, 7, 3, 8, 2\], \[8, 13, 7, 10, 6, 2\], \[4, -3, 1, -4, -2, 0\])
- board(6, \[1, 4, 7, 5, 8, 2\], \[8, 13, 9, 10, 6, 2\], \[4, -3, -1, -4, -2, 0\])
- board(6, \[1, 5, 2, 6, 3, 7\], \[13, 8, 10, 5, 7, 2\], \[-1, 2, -2, 1, -3, 0\])
- board(6, \[1, 5, 2, 8, 3, 7\], \[13, 8, 12, 5, 7, 2\], \[-1, 2, -4, 1, -3, 0\])
- board(6, \[1, 5, 2, 8, 6, 3\], \[9, 11, 12, 5, 7, 2\], \[3, -1, -4, 1, -3, 0\])
- board(6, \[1, 5, 2, 8, 6, 4\], \[10, 11, 12, 5, 7, 2\], \[2, -1, -4, 1, -3, 0\])
- board(6, \[1, 5, 7, 2, 4, 8\], \[14, 9, 6, 10, 7, 2\], \[-2, 1, 2, -4, -3, 0\])
- board(6, \[1, 5, 7, 2, 6, 3\], \[9, 11, 6, 10, 7, 2\], \[3, -1, 2, -4, -3, 0\])
- board(6, \[1, 5, 7, 2, 6, 8\], \[14, 11, 6, 10, 7, 2\], \[-2, -1, 2, -4, -3, 0\])
- board(6, \[1, 5, 8, 2, 4, 7\], \[13, 9, 6, 11, 7, 2\], \[-1, 1, 2, -5, -3, 0\])
- board(6, \[1, 5, 8, 2, 7, 3\], \[9, 12, 6, 11, 7, 2\], \[3, -2, 2, -5, -3, 0\])
- board(6, \[1, 5, 8, 6, 3, 7\], \[13, 8, 10, 11, 7, 2\], \[-1, 2, -2, -5, -3, 0\])
- board(6, \[1, 5, 8, 6, 4, 2\], \[8, 9, 10, 11, 7, 2\], \[4, 1, -2, -5, -3, 0\])
- board(6, \[1, 5, 8, 6, 4, 7\], \[13, 9, 10, 11, 7, 2\], \[-1, 1, -2, -5, -3, 0\])
- board(6, \[1, 6, 2, 5, 7, 4\], \[10, 12, 9, 5, 8, 2\], \[2, -2, -1, 1, -4, 0\])
- board(6, \[1, 6, 2, 5, 8, 4\], \[10, 13, 9, 5, 8, 2\], \[2, -3, -1, 1, -4, 0\])
- board(6, \[1, 6, 4, 2, 7, 3\], \[9, 12, 6, 7, 8, 2\], \[3, -2, 2, -1, -4, 0\])
- board(6, \[1, 6, 4, 2, 7, 5\], \[11, 12, 6, 7, 8, 2\], \[1, -2, 2, -1, -4, 0\])
- board(6, \[1, 6, 4, 2, 8, 3\], \[9, 13, 6, 7, 8, 2\], \[3, -3, 2, -1, -4, 0\])
- board(6, \[1, 6, 4, 2, 8, 5\], \[11, 13, 6, 7, 8, 2\], \[1, -3, 2, -1, -4, 0\])
- board(6, \[1, 6, 8, 2, 4, 7\], \[13, 9, 6, 11, 8, 2\], \[-1, 1, 2, -5, -4, 0\])
- board(6, \[1, 6, 8, 2, 7, 3\], \[9, 12, 6, 11, 8, 2\], \[3, -2, 2, -5, -4, 0\])
- board(6, \[1, 6, 8, 3, 7, 4\], \[10, 12, 7, 11, 8, 2\], \[2, -2, 1, -5, -4, 0\])
- board(6, \[1, 6, 8, 5, 2, 4\], \[10, 7, 9, 11, 8, 2\], \[2, 3, -1, -5, -4, 0\])
- board(6, \[1, 6, 8, 5, 7, 4\], \[10, 12, 9, 11, 8, 2\], \[2, -2, -1, -5, -4, 0\])
- board(6, \[1, 7, 2, 8, 6, 4\], \[10, 11, 12, 5, 9, 2\], \[2, -1, -4, 1, -5, 0\])
- board(6, \[1, 7, 4, 2, 8, 5\], \[11, 13, 6, 7, 9, 2\], \[1, -3, 2, -1, -5, 0\])
- board(6, \[1, 7, 4, 6, 3, 5\], \[11, 8, 10, 7, 9, 2\], \[1, 2, -2, -1, -5, 0\])
- board(6, \[1, 7, 4, 6, 8, 2\], \[8, 13, 10, 7, 9, 2\], \[4, -3, -2, -1, -5, 0\])
- board(6, \[1, 7, 4, 6, 8, 5\], \[11, 13, 10, 7, 9, 2\], \[1, -3, -2, -1, -5, 0\])
- board(6, \[1, 7, 4, 8, 3, 5\], \[11, 8, 12, 7, 9, 2\], \[1, 2, -4, -1, -5, 0\])
- board(6, \[1, 7, 5, 3, 6, 4\], \[10, 11, 7, 8, 9, 2\], \[2, -1, 1, -2, -5, 0\])
- board(6, \[1, 7, 5, 3, 8, 4\], \[10, 13, 7, 8, 9, 2\], \[2, -3, 1, -2, -5, 0\])
- board(6, \[1, 7, 5, 8, 2, 4\], \[10, 7, 12, 8, 9, 2\], \[2, 3, -4, -2, -5, 0\])
- board(6, \[1, 7, 5, 8, 6, 4\], \[10, 11, 12, 8, 9, 2\], \[2, -1, -4, -2, -5, 0\])
- board(6, \[1, 8, 4, 2, 7, 3\], \[9, 12, 6, 7, 10, 2\], \[3, -2, 2, -1, -6, 0\])
- board(6, \[1, 8, 4, 2, 7, 5\], \[11, 12, 6, 7, 10, 2\], \[1, -2, 2, -1, -6, 0\])
- board(6, \[1, 8, 5, 2, 4, 7\], \[13, 9, 6, 8, 10, 2\], \[-1, 1, 2, -2, -6, 0\])
- board(6, \[1, 8, 5, 2, 6, 3\], \[9, 11, 6, 8, 10, 2\], \[3, -1, 2, -2, -6, 0\])
- board(6, \[1, 8, 6, 2, 7, 5\], \[11, 12, 6, 9, 10, 2\], \[1, -2, 2, -3, -6, 0\])
- board(6, \[1, 8, 6, 3, 7, 2\], \[8, 12, 7, 9, 10, 2\], \[4, -2, 1, -3, -6, 0\])
- board(7, \[1, 3, 5, 7, 2, 4, 6\], \[13, 10, 7, 11, 8, 5, 2\], \[1, 2, 3, -3, -2, -1, 0\])
- board(7, \[1, 3, 5, 8, 2, 4, 6\], \[13, 10, 7, 12, 8, 5, 2\], \[1, 2, 3, -4, -2, -1, 0\])
- board(7, \[1, 3, 8, 6, 4, 2, 5\], \[12, 8, 9, 10, 11, 5, 2\], \[2, 4, 1, -2, -5, -1, 0\])
- board(7, \[1, 4, 6, 8, 2, 5, 3\], \[10, 11, 7, 12, 9, 6, 2\], \[4, 1, 3, -4, -3, -2, 0\])
- board(7, \[1, 4, 6, 8, 2, 7, 3\], \[10, 13, 7, 12, 9, 6, 2\], \[4, -1, 3, -4, -3, -2, 0\])
- board(7, \[1, 4, 7, 3, 6, 2, 5\], \[12, 8, 11, 7, 10, 6, 2\], \[2, 4, -1, 1, -4, -2, 0\])
- board(7, \[1, 4, 7, 3, 8, 2, 5\], \[12, 8, 13, 7, 10, 6, 2\], \[2, 4, -3, 1, -4, -2, 0\])
- board(7, \[1, 5, 2, 6, 3, 7, 4\], \[11, 13, 8, 10, 5, 7, 2\], \[3, -1, 2, -2, 1, -3, 0\])
- board(7, \[1, 5, 2, 8, 3, 7, 4\], \[11, 13, 8, 12, 5, 7, 2\], \[3, -1, 2, -4, 1, -3, 0\])
- board(7, \[1, 5, 8, 2, 4, 7, 3\], \[10, 13, 9, 6, 11, 7, 2\], \[4, -1, 1, 2, -5, -3, 0\])
- board(7, \[1, 5, 8, 2, 7, 3, 6\], \[13, 9, 12, 6, 11, 7, 2\], \[1, 3, -2, 2, -5, -3, 0\])
- board(7, \[1, 5, 8, 6, 3, 7, 2\], \[9, 13, 8, 10, 11, 7, 2\], \[5, -1, 2, -2, -5, -3, 0\])
- board(7, \[1, 6, 4, 2, 7, 5, 3\], \[10, 11, 12, 6, 7, 8, 2\], \[4, 1, -2, 2, -1, -4, 0\])
- board(7, \[1, 6, 4, 2, 8, 5, 3\], \[10, 11, 13, 6, 7, 8, 2\], \[4, 1, -3, 2, -1, -4, 0\])
- board(7, \[1, 6, 8, 2, 4, 7, 3\], \[10, 13, 9, 6, 11, 8, 2\], \[4, -1, 1, 2, -5, -4, 0\])
- board(7, \[1, 6, 8, 3, 7, 4, 2\], \[9, 10, 12, 7, 11, 8, 2\], \[5, 2, -2, 1, -5, -4, 0\])
- board(7, \[1, 7, 4, 2, 8, 5, 3\], \[10, 11, 13, 6, 7, 9, 2\], \[4, 1, -3, 2, -1, -5, 0\])
- board(7, \[1, 7, 4, 6, 8, 2, 5\], \[12, 8, 13, 10, 7, 9, 2\], \[2, 4, -3, -2, -1, -5, 0\])
- board(7, \[1, 7, 5, 8, 2, 4, 6\], \[13, 10, 7, 12, 8, 9, 2\], \[1, 2, 3, -4, -2, -5, 0\])
- board(7, \[1, 8, 4, 2, 7, 3, 6\], \[13, 9, 12, 6, 7, 10, 2\], \[1, 3, -2, 2, -1, -6, 0\])
- board(7, \[1, 8, 6, 3, 7, 2, 4\], \[11, 8, 12, 7, 9, 10, 2\], \[3, 4, -2, 1, -3, -6, 0\])
- board(8, \[1, 5, 8, 6, 3, 7, 2, 4\], \[12, 9, 13, 8, 10, 11, 7, 2\], \[4, 5, -1, 2, -2, -5, -3, 0\])
- board(8, \[1, 6, 8, 3, 7, 4, 2, 5\], \[13, 9, 10, 12, 7, 11, 8, 2\], \[3, 5, 2, -2, 1, -5, -4, 0\])
- board(8, \[1, 7, 4, 6, 8, 2, 5, 3\], \[11, 12, 8, 13, 10, 7, 9, 2\], \[5, 2, 4, -3, -2, -1, -5, 0\])
- board(8, \[1, 7, 5, 8, 2, 4, 6, 3\], \[11, 13, 10, 7, 12, 8, 9, 2\], \[5, 1, 2, 3, -4, -2, -5, 0\])

### question 2(?B)

- question 2(4)

### solutions(?B)

- solutions(4)

### check 1 holds(?B)

- check 1 holds(\[1, 5, 8, 6, 3, 7, 2, 4\])
- check 1 holds(\[1, 6, 8, 3, 7, 4, 2, 5\])
- check 1 holds(\[1, 7, 4, 6, 8, 2, 5, 3\])
- check 1 holds(\[1, 7, 5, 8, 2, 4, 6, 3\])

### attack(?B)

No answers.

### missing(?B)

No answers.

### queen(?B, ?C, ?D)

- queen(\[1, 5, 8, 6, 3, 7, 2, 4\], 1, 1)
- queen(\[1, 6, 8, 3, 7, 4, 2, 5\], 1, 1)
- queen(\[1, 7, 4, 6, 8, 2, 5, 3\], 1, 1)
- queen(\[1, 7, 5, 8, 2, 4, 6, 3\], 1, 1)
- queen(\[1, 5, 8, 6, 3, 7, 2, 4\], 2, 5)
- queen(\[1, 6, 8, 3, 7, 4, 2, 5\], 2, 6)
- queen(\[1, 7, 4, 6, 8, 2, 5, 3\], 2, 7)
- queen(\[1, 7, 5, 8, 2, 4, 6, 3\], 2, 7)
- queen(\[1, 5, 8, 6, 3, 7, 2, 4\], 3, 8)
- queen(\[1, 6, 8, 3, 7, 4, 2, 5\], 3, 8)
- queen(\[1, 7, 4, 6, 8, 2, 5, 3\], 3, 4)
- queen(\[1, 7, 5, 8, 2, 4, 6, 3\], 3, 5)
- queen(\[1, 5, 8, 6, 3, 7, 2, 4\], 4, 6)
- queen(\[1, 6, 8, 3, 7, 4, 2, 5\], 4, 3)
- queen(\[1, 7, 4, 6, 8, 2, 5, 3\], 4, 6)
- queen(\[1, 7, 5, 8, 2, 4, 6, 3\], 4, 8)
- queen(\[1, 5, 8, 6, 3, 7, 2, 4\], 5, 3)
- queen(\[1, 6, 8, 3, 7, 4, 2, 5\], 5, 7)
- queen(\[1, 7, 4, 6, 8, 2, 5, 3\], 5, 8)
- queen(\[1, 7, 5, 8, 2, 4, 6, 3\], 5, 2)
- queen(\[1, 5, 8, 6, 3, 7, 2, 4\], 6, 7)
- queen(\[1, 6, 8, 3, 7, 4, 2, 5\], 6, 4)
- queen(\[1, 7, 4, 6, 8, 2, 5, 3\], 6, 2)
- queen(\[1, 7, 5, 8, 2, 4, 6, 3\], 6, 4)
- queen(\[1, 5, 8, 6, 3, 7, 2, 4\], 7, 2)
- queen(\[1, 6, 8, 3, 7, 4, 2, 5\], 7, 2)
- queen(\[1, 7, 4, 6, 8, 2, 5, 3\], 7, 5)
- queen(\[1, 7, 5, 8, 2, 4, 6, 3\], 7, 6)
- queen(\[1, 5, 8, 6, 3, 7, 2, 4\], 8, 4)
- queen(\[1, 6, 8, 3, 7, 4, 2, 5\], 8, 5)
- queen(\[1, 7, 4, 6, 8, 2, 5, 3\], 8, 3)
- queen(\[1, 7, 5, 8, 2, 4, 6, 3\], 8, 3)

### rest(?B, ?C)

- rest(\[1, 5, 8, 6, 3, 7, 2, 4\], \[1, 5, 8, 6, 3, 7, 2, 4\])
- rest(\[1, 6, 8, 3, 7, 4, 2, 5\], \[1, 6, 8, 3, 7, 4, 2, 5\])
- rest(\[1, 7, 4, 6, 8, 2, 5, 3\], \[1, 7, 4, 6, 8, 2, 5, 3\])
- rest(\[1, 7, 5, 8, 2, 4, 6, 3\], \[1, 7, 5, 8, 2, 4, 6, 3\])
- rest(\[1, 5, 8, 6, 3, 7, 2, 4\], \[5, 8, 6, 3, 7, 2, 4\])
- rest(\[1, 6, 8, 3, 7, 4, 2, 5\], \[6, 8, 3, 7, 4, 2, 5\])
- rest(\[1, 7, 4, 6, 8, 2, 5, 3\], \[7, 4, 6, 8, 2, 5, 3\])
- rest(\[1, 7, 5, 8, 2, 4, 6, 3\], \[7, 5, 8, 2, 4, 6, 3\])
- rest(\[1, 5, 8, 6, 3, 7, 2, 4\], \[8, 6, 3, 7, 2, 4\])
- rest(\[1, 6, 8, 3, 7, 4, 2, 5\], \[8, 3, 7, 4, 2, 5\])
- rest(\[1, 7, 4, 6, 8, 2, 5, 3\], \[4, 6, 8, 2, 5, 3\])
- rest(\[1, 7, 5, 8, 2, 4, 6, 3\], \[5, 8, 2, 4, 6, 3\])
- rest(\[1, 5, 8, 6, 3, 7, 2, 4\], \[6, 3, 7, 2, 4\])
- rest(\[1, 6, 8, 3, 7, 4, 2, 5\], \[3, 7, 4, 2, 5\])
- rest(\[1, 7, 4, 6, 8, 2, 5, 3\], \[6, 8, 2, 5, 3\])
- rest(\[1, 7, 5, 8, 2, 4, 6, 3\], \[8, 2, 4, 6, 3\])
- rest(\[1, 5, 8, 6, 3, 7, 2, 4\], \[3, 7, 2, 4\])
- rest(\[1, 6, 8, 3, 7, 4, 2, 5\], \[7, 4, 2, 5\])
- rest(\[1, 7, 4, 6, 8, 2, 5, 3\], \[8, 2, 5, 3\])
- rest(\[1, 7, 5, 8, 2, 4, 6, 3\], \[2, 4, 6, 3\])
- rest(\[1, 5, 8, 6, 3, 7, 2, 4\], \[7, 2, 4\])
- rest(\[1, 6, 8, 3, 7, 4, 2, 5\], \[4, 2, 5\])
- rest(\[1, 7, 4, 6, 8, 2, 5, 3\], \[2, 5, 3\])
- rest(\[1, 7, 5, 8, 2, 4, 6, 3\], \[4, 6, 3\])
- rest(\[1, 5, 8, 6, 3, 7, 2, 4\], \[2, 4\])
- rest(\[1, 6, 8, 3, 7, 4, 2, 5\], \[2, 5\])
- rest(\[1, 7, 4, 6, 8, 2, 5, 3\], \[5, 3\])
- rest(\[1, 7, 5, 8, 2, 4, 6, 3\], \[6, 3\])
- rest(\[1, 5, 8, 6, 3, 7, 2, 4\], \[4\])
- rest(\[1, 6, 8, 3, 7, 4, 2, 5\], \[5\])
- rest(\[1, 7, 4, 6, 8, 2, 5, 3\], \[3\])
- rest(\[1, 7, 5, 8, 2, 4, 6, 3\], \[3\])
- rest(\[1, 5, 8, 6, 3, 7, 2, 4\], "\[\]")
- rest(\[1, 6, 8, 3, 7, 4, 2, 5\], "\[\]")
- rest(\[1, 7, 4, 6, 8, 2, 5, 3\], "\[\]")
- rest(\[1, 7, 5, 8, 2, 4, 6, 3\], "\[\]")

### check 1 fails(?B)

No answers.

## Calls

### question 1(?A)

- question 1(\[1, 5, 8, 6, 3, 7, 2, 4\])

### first(?B)

- first(\[1, 5, 8, 6, 3, 7, 2, 4\])

### solution(\[1, ?C, ?D, ?E, ?F, ?G, ?H, ?I\])

- solution(\[1, 5, 8, 6, 3, 7, 2, 4\])
- solution(\[1, 6, 8, 3, 7, 4, 2, 5\])
- solution(\[1, 7, 4, 6, 8, 2, 5, 3\])
- solution(\[1, 7, 5, 8, 2, 4, 6, 3\])

### later(5)

No.

### later(6)

Yes.

### later(7)

Yes.

### board(8, ?J, ?K, ?L)

- board(8, \[1, 5, 8, 6, 3, 7, 2, 4\], \[12, 9, 13, 8, 10, 11, 7, 2\], \[4, 5, -1, 2, -2, -5, -3, 0\])
- board(8, \[1, 6, 8, 3, 7, 4, 2, 5\], \[13, 9, 10, 12, 7, 11, 8, 2\], \[3, 5, 2, -2, 1, -5, -4, 0\])
- board(8, \[1, 7, 4, 6, 8, 2, 5, 3\], \[11, 12, 8, 13, 10, 7, 9, 2\], \[5, 2, 4, -3, -2, -1, -5, 0\])
- board(8, \[1, 7, 5, 8, 2, 4, 6, 3\], \[11, 13, 10, 7, 12, 8, 9, 2\], \[5, 1, 2, 3, -4, -2, -5, 0\])

### board(?M, ?N, ?O, ?P)

- board(1, \[1\], \[2\], \[0\])
- board(2, \[1, 3\], \[5, 2\], \[-1, 0\])
- board(2, \[1, 4\], \[6, 2\], \[-2, 0\])
- board(2, \[1, 5\], \[7, 2\], \[-3, 0\])
- board(2, \[1, 6\], \[8, 2\], \[-4, 0\])
- board(2, \[1, 7\], \[9, 2\], \[-5, 0\])
- board(2, \[1, 8\], \[10, 2\], \[-6, 0\])
- board(3, \[1, 3, 5\], \[8, 5, 2\], \[-2, -1, 0\])
- board(3, \[1, 3, 6\], \[9, 5, 2\], \[-3, -1, 0\])
- board(3, \[1, 3, 7\], \[10, 5, 2\], \[-4, -1, 0\])
- board(3, \[1, 3, 8\], \[11, 5, 2\], \[-5, -1, 0\])
- board(3, \[1, 4, 2\], \[5, 6, 2\], \[1, -2, 0\])
- board(3, \[1, 4, 6\], \[9, 6, 2\], \[-3, -2, 0\])
- board(3, \[1, 4, 7\], \[10, 6, 2\], \[-4, -2, 0\])
- board(3, \[1, 4, 8\], \[11, 6, 2\], \[-5, -2, 0\])
- board(3, \[1, 5, 2\], \[5, 7, 2\], \[1, -3, 0\])
- board(3, \[1, 5, 7\], \[10, 7, 2\], \[-4, -3, 0\])
- board(3, \[1, 5, 8\], \[11, 7, 2\], \[-5, -3, 0\])
- board(3, \[1, 6, 2\], \[5, 8, 2\], \[1, -4, 0\])
- board(3, \[1, 6, 4\], \[7, 8, 2\], \[-1, -4, 0\])
- board(3, \[1, 6, 8\], \[11, 8, 2\], \[-5, -4, 0\])
- board(3, \[1, 7, 2\], \[5, 9, 2\], \[1, -5, 0\])
- board(3, \[1, 7, 4\], \[7, 9, 2\], \[-1, -5, 0\])
- board(3, \[1, 7, 5\], \[8, 9, 2\], \[-2, -5, 0\])
- board(3, \[1, 8, 2\], \[5, 10, 2\], \[1, -6, 0\])
- board(3, \[1, 8, 4\], \[7, 10, 2\], \[-1, -6, 0\])
- board(3, \[1, 8, 5\], \[8, 10, 2\], \[-2, -6, 0\])
- board(3, \[1, 8, 6\], \[9, 10, 2\], \[-3, -6, 0\])
- board(4, \[1, 3, 5, 2\], \[6, 8, 5, 2\], \[2, -2, -1, 0\])
- board(4, \[1, 3, 5, 7\], \[11, 8, 5, 2\], \[-3, -2, -1, 0\])
- board(4, \[1, 3, 5, 8\], \[12, 8, 5, 2\], \[-4, -2, -1, 0\])
- board(4, \[1, 3, 6, 2\], \[6, 9, 5, 2\], \[2, -3, -1, 0\])
- board(4, \[1, 3, 6, 8\], \[12, 9, 5, 2\], \[-4, -3, -1, 0\])
- board(4, \[1, 3, 7, 2\], \[6, 10, 5, 2\], \[2, -4, -1, 0\])
- board(4, \[1, 3, 8, 2\], \[6, 11, 5, 2\], \[2, -5, -1, 0\])
- board(4, \[1, 3, 8, 6\], \[10, 11, 5, 2\], \[-2, -5, -1, 0\])
- board(4, \[1, 4, 2, 5\], \[9, 5, 6, 2\], \[-1, 1, -2, 0\])
- board(4, \[1, 4, 2, 7\], \[11, 5, 6, 2\], \[-3, 1, -2, 0\])
- board(4, \[1, 4, 2, 8\], \[12, 5, 6, 2\], \[-4, 1, -2, 0\])
- board(4, \[1, 4, 6, 3\], \[7, 9, 6, 2\], \[1, -3, -2, 0\])
- board(4, \[1, 4, 6, 8\], \[12, 9, 6, 2\], \[-4, -3, -2, 0\])
- board(4, \[1, 4, 7, 3\], \[7, 10, 6, 2\], \[1, -4, -2, 0\])
- board(4, \[1, 4, 7, 5\], \[9, 10, 6, 2\], \[-1, -4, -2, 0\])
- board(4, \[1, 4, 8, 3\], \[7, 11, 6, 2\], \[1, -5, -2, 0\])
- board(4, \[1, 4, 8, 5\], \[9, 11, 6, 2\], \[-1, -5, -2, 0\])
- board(4, \[1, 5, 2, 6\], \[10, 5, 7, 2\], \[-2, 1, -3, 0\])
- board(4, \[1, 5, 2, 8\], \[12, 5, 7, 2\], \[-4, 1, -3, 0\])
- board(4, \[1, 5, 7, 2\], \[6, 10, 7, 2\], \[2, -4, -3, 0\])
- board(4, \[1, 5, 8, 2\], \[6, 11, 7, 2\], \[2, -5, -3, 0\])
- board(4, \[1, 5, 8, 6\], \[10, 11, 7, 2\], \[-2, -5, -3, 0\])
- board(4, \[1, 6, 2, 5\], \[9, 5, 8, 2\], \[-1, 1, -4, 0\])
- board(4, \[1, 6, 2, 7\], \[11, 5, 8, 2\], \[-3, 1, -4, 0\])
- board(4, \[1, 6, 4, 2\], \[6, 7, 8, 2\], \[2, -1, -4, 0\])
- board(4, \[1, 6, 4, 7\], \[11, 7, 8, 2\], \[-3, -1, -4, 0\])
- board(4, \[1, 6, 8, 2\], \[6, 11, 8, 2\], \[2, -5, -4, 0\])
- board(4, \[1, 6, 8, 3\], \[7, 11, 8, 2\], \[1, -5, -4, 0\])
- board(4, \[1, 6, 8, 5\], \[9, 11, 8, 2\], \[-1, -5, -4, 0\])
- board(4, \[1, 7, 2, 6\], \[10, 5, 9, 2\], \[-2, 1, -5, 0\])
- board(4, \[1, 7, 2, 8\], \[12, 5, 9, 2\], \[-4, 1, -5, 0\])
- board(4, \[1, 7, 4, 2\], \[6, 7, 9, 2\], \[2, -1, -5, 0\])
- board(4, \[1, 7, 4, 6\], \[10, 7, 9, 2\], \[-2, -1, -5, 0\])
- board(4, \[1, 7, 4, 8\], \[12, 7, 9, 2\], \[-4, -1, -5, 0\])
- board(4, \[1, 7, 5, 2\], \[6, 8, 9, 2\], \[2, -2, -5, 0\])
- board(4, \[1, 7, 5, 3\], \[7, 8, 9, 2\], \[1, -2, -5, 0\])
- board(4, \[1, 7, 5, 8\], \[12, 8, 9, 2\], \[-4, -2, -5, 0\])
- board(4, \[1, 8, 2, 5\], \[9, 5, 10, 2\], \[-1, 1, -6, 0\])
- board(4, \[1, 8, 2, 7\], \[11, 5, 10, 2\], \[-3, 1, -6, 0\])
- board(4, \[1, 8, 4, 2\], \[6, 7, 10, 2\], \[2, -1, -6, 0\])
- board(4, \[1, 8, 4, 7\], \[11, 7, 10, 2\], \[-3, -1, -6, 0\])
- board(4, \[1, 8, 5, 2\], \[6, 8, 10, 2\], \[2, -2, -6, 0\])
- board(4, \[1, 8, 5, 3\], \[7, 8, 10, 2\], \[1, -2, -6, 0\])
- board(4, \[1, 8, 5, 7\], \[11, 8, 10, 2\], \[-3, -2, -6, 0\])
- board(4, \[1, 8, 6, 2\], \[6, 9, 10, 2\], \[2, -3, -6, 0\])
- board(4, \[1, 8, 6, 3\], \[7, 9, 10, 2\], \[1, -3, -6, 0\])
- board(5, \[1, 3, 5, 2, 4\], \[9, 6, 8, 5, 2\], \[1, 2, -2, -1, 0\])
- board(5, \[1, 3, 5, 2, 8\], \[13, 6, 8, 5, 2\], \[-3, 2, -2, -1, 0\])
- board(5, \[1, 3, 5, 7, 2\], \[7, 11, 8, 5, 2\], \[3, -3, -2, -1, 0\])
- board(5, \[1, 3, 5, 7, 4\], \[9, 11, 8, 5, 2\], \[1, -3, -2, -1, 0\])
- board(5, \[1, 3, 5, 8, 2\], \[7, 12, 8, 5, 2\], \[3, -4, -2, -1, 0\])
- board(5, \[1, 3, 5, 8, 4\], \[9, 12, 8, 5, 2\], \[1, -4, -2, -1, 0\])
- board(5, \[1, 3, 6, 2, 7\], \[12, 6, 9, 5, 2\], \[-2, 2, -3, -1, 0\])
- board(5, \[1, 3, 6, 8, 2\], \[7, 12, 9, 5, 2\], \[3, -4, -3, -1, 0\])
- board(5, \[1, 3, 7, 2, 4\], \[9, 6, 10, 5, 2\], \[1, 2, -4, -1, 0\])
- board(5, \[1, 3, 7, 2, 8\], \[13, 6, 10, 5, 2\], \[-3, 2, -4, -1, 0\])
- board(5, \[1, 3, 8, 2, 4\], \[9, 6, 11, 5, 2\], \[1, 2, -5, -1, 0\])
- board(5, \[1, 3, 8, 2, 7\], \[12, 6, 11, 5, 2\], \[-2, 2, -5, -1, 0\])
- board(5, \[1, 3, 8, 6, 2\], \[7, 10, 11, 5, 2\], \[3, -2, -5, -1, 0\])
- board(5, \[1, 3, 8, 6, 4\], \[9, 10, 11, 5, 2\], \[1, -2, -5, -1, 0\])
- board(5, \[1, 4, 2, 5, 3\], \[8, 9, 5, 6, 2\], \[2, -1, 1, -2, 0\])
- board(5, \[1, 4, 2, 5, 8\], \[13, 9, 5, 6, 2\], \[-3, -1, 1, -2, 0\])
- board(5, \[1, 4, 2, 7, 3\], \[8, 11, 5, 6, 2\], \[2, -3, 1, -2, 0\])
- board(5, \[1, 4, 2, 8, 3\], \[8, 12, 5, 6, 2\], \[2, -4, 1, -2, 0\])
- board(5, \[1, 4, 2, 8, 6\], \[11, 12, 5, 6, 2\], \[-1, -4, 1, -2, 0\])
- board(5, \[1, 4, 6, 8, 2\], \[7, 12, 9, 6, 2\], \[3, -4, -3, -2, 0\])
- board(5, \[1, 4, 6, 8, 3\], \[8, 12, 9, 6, 2\], \[2, -4, -3, -2, 0\])
- board(5, \[1, 4, 7, 3, 6\], \[11, 7, 10, 6, 2\], \[-1, 1, -4, -2, 0\])
- board(5, \[1, 4, 7, 3, 8\], \[13, 7, 10, 6, 2\], \[-3, 1, -4, -2, 0\])
- board(5, \[1, 4, 7, 5, 2\], \[7, 9, 10, 6, 2\], \[3, -1, -4, -2, 0\])
- board(5, \[1, 4, 7, 5, 3\], \[8, 9, 10, 6, 2\], \[2, -1, -4, -2, 0\])
- board(5, \[1, 4, 7, 5, 8\], \[13, 9, 10, 6, 2\], \[-3, -1, -4, -2, 0\])
- board(5, \[1, 4, 8, 5, 2\], \[7, 9, 11, 6, 2\], \[3, -1, -5, -2, 0\])
- board(5, \[1, 4, 8, 5, 3\], \[8, 9, 11, 6, 2\], \[2, -1, -5, -2, 0\])
- board(5, \[1, 5, 2, 6, 3\], \[8, 10, 5, 7, 2\], \[2, -2, 1, -3, 0\])
- board(5, \[1, 5, 2, 8, 3\], \[8, 12, 5, 7, 2\], \[2, -4, 1, -3, 0\])
- board(5, \[1, 5, 2, 8, 6\], \[11, 12, 5, 7, 2\], \[-1, -4, 1, -3, 0\])
- board(5, \[1, 5, 7, 2, 4\], \[9, 6, 10, 7, 2\], \[1, 2, -4, -3, 0\])
- board(5, \[1, 5, 7, 2, 6\], \[11, 6, 10, 7, 2\], \[-1, 2, -4, -3, 0\])
- board(5, \[1, 5, 8, 2, 4\], \[9, 6, 11, 7, 2\], \[1, 2, -5, -3, 0\])
- board(5, \[1, 5, 8, 2, 7\], \[12, 6, 11, 7, 2\], \[-2, 2, -5, -3, 0\])
- board(5, \[1, 5, 8, 6, 3\], \[8, 10, 11, 7, 2\], \[2, -2, -5, -3, 0\])
- board(5, \[1, 5, 8, 6, 4\], \[9, 10, 11, 7, 2\], \[1, -2, -5, -3, 0\])
- board(5, \[1, 6, 2, 5, 7\], \[12, 9, 5, 8, 2\], \[-2, -1, 1, -4, 0\])
- board(5, \[1, 6, 2, 5, 8\], \[13, 9, 5, 8, 2\], \[-3, -1, 1, -4, 0\])
- board(5, \[1, 6, 4, 2, 7\], \[12, 6, 7, 8, 2\], \[-2, 2, -1, -4, 0\])
- board(5, \[1, 6, 4, 2, 8\], \[13, 6, 7, 8, 2\], \[-3, 2, -1, -4, 0\])
- board(5, \[1, 6, 8, 2, 4\], \[9, 6, 11, 8, 2\], \[1, 2, -5, -4, 0\])
- board(5, \[1, 6, 8, 2, 7\], \[12, 6, 11, 8, 2\], \[-2, 2, -5, -4, 0\])
- board(5, \[1, 6, 8, 3, 7\], \[12, 7, 11, 8, 2\], \[-2, 1, -5, -4, 0\])
- board(5, \[1, 6, 8, 5, 2\], \[7, 9, 11, 8, 2\], \[3, -1, -5, -4, 0\])
- board(5, \[1, 6, 8, 5, 7\], \[12, 9, 11, 8, 2\], \[-2, -1, -5, -4, 0\])
- board(5, \[1, 7, 2, 6, 3\], \[8, 10, 5, 9, 2\], \[2, -2, 1, -5, 0\])
- board(5, \[1, 7, 2, 6, 8\], \[13, 10, 5, 9, 2\], \[-3, -2, 1, -5, 0\])
- board(5, \[1, 7, 2, 8, 3\], \[8, 12, 5, 9, 2\], \[2, -4, 1, -5, 0\])
- board(5, \[1, 7, 2, 8, 6\], \[11, 12, 5, 9, 2\], \[-1, -4, 1, -5, 0\])
- board(5, \[1, 7, 4, 2, 8\], \[13, 6, 7, 9, 2\], \[-3, 2, -1, -5, 0\])
- board(5, \[1, 7, 4, 6, 3\], \[8, 10, 7, 9, 2\], \[2, -2, -1, -5, 0\])
- board(5, \[1, 7, 4, 6, 8\], \[13, 10, 7, 9, 2\], \[-3, -2, -1, -5, 0\])
- board(5, \[1, 7, 4, 8, 3\], \[8, 12, 7, 9, 2\], \[2, -4, -1, -5, 0\])
- board(5, \[1, 7, 5, 2, 6\], \[11, 6, 8, 9, 2\], \[-1, 2, -2, -5, 0\])
- board(5, \[1, 7, 5, 2, 8\], \[13, 6, 8, 9, 2\], \[-3, 2, -2, -5, 0\])
- board(5, \[1, 7, 5, 3, 6\], \[11, 7, 8, 9, 2\], \[-1, 1, -2, -5, 0\])
- board(5, \[1, 7, 5, 3, 8\], \[13, 7, 8, 9, 2\], \[-3, 1, -2, -5, 0\])
- board(5, \[1, 7, 5, 8, 2\], \[7, 12, 8, 9, 2\], \[3, -4, -2, -5, 0\])
- board(5, \[1, 7, 5, 8, 6\], \[11, 12, 8, 9, 2\], \[-1, -4, -2, -5, 0\])
- board(5, \[1, 8, 2, 5, 3\], \[8, 9, 5, 10, 2\], \[2, -1, 1, -6, 0\])
- board(5, \[1, 8, 2, 5, 7\], \[12, 9, 5, 10, 2\], \[-2, -1, 1, -6, 0\])
- board(5, \[1, 8, 2, 7, 3\], \[8, 11, 5, 10, 2\], \[2, -3, 1, -6, 0\])
- board(5, \[1, 8, 4, 2, 7\], \[12, 6, 7, 10, 2\], \[-2, 2, -1, -6, 0\])
- board(5, \[1, 8, 4, 7, 3\], \[8, 11, 7, 10, 2\], \[2, -3, -1, -6, 0\])
- board(5, \[1, 8, 5, 2, 4\], \[9, 6, 8, 10, 2\], \[1, 2, -2, -6, 0\])
- board(5, \[1, 8, 5, 2, 6\], \[11, 6, 8, 10, 2\], \[-1, 2, -2, -6, 0\])
- board(5, \[1, 8, 5, 3, 6\], \[11, 7, 8, 10, 2\], \[-1, 1, -2, -6, 0\])
- board(5, \[1, 8, 5, 7, 2\], \[7, 11, 8, 10, 2\], \[3, -3, -2, -6, 0\])
- board(5, \[1, 8, 5, 7, 4\], \[9, 11, 8, 10, 2\], \[1, -3, -2, -6, 0\])
- board(5, \[1, 8, 6, 2, 7\], \[12, 6, 9, 10, 2\], \[-2, 2, -3, -6, 0\])
- board(5, \[1, 8, 6, 3, 7\], \[12, 7, 9, 10, 2\], \[-2, 1, -3, -6, 0\])
- board(6, \[1, 3, 5, 7, 2, 4\], \[10, 7, 11, 8, 5, 2\], \[2, 3, -3, -2, -1, 0\])
- board(6, \[1, 3, 5, 8, 2, 4\], \[10, 7, 12, 8, 5, 2\], \[2, 3, -4, -2, -1, 0\])
- board(6, \[1, 3, 6, 2, 7, 5\], \[11, 12, 6, 9, 5, 2\], \[1, -2, 2, -3, -1, 0\])
- board(6, \[1, 3, 6, 8, 2, 4\], \[10, 7, 12, 9, 5, 2\], \[2, 3, -4, -3, -1, 0\])
- board(6, \[1, 3, 6, 8, 2, 5\], \[11, 7, 12, 9, 5, 2\], \[1, 3, -4, -3, -1, 0\])
- board(6, \[1, 3, 7, 2, 4, 8\], \[14, 9, 6, 10, 5, 2\], \[-2, 1, 2, -4, -1, 0\])
- board(6, \[1, 3, 7, 2, 8, 5\], \[11, 13, 6, 10, 5, 2\], \[1, -3, 2, -4, -1, 0\])
- board(6, \[1, 3, 8, 6, 4, 2\], \[8, 9, 10, 11, 5, 2\], \[4, 1, -2, -5, -1, 0\])
- board(6, \[1, 4, 2, 8, 3, 7\], \[13, 8, 12, 5, 6, 2\], \[-1, 2, -4, 1, -2, 0\])
- board(6, \[1, 4, 2, 8, 6, 3\], \[9, 11, 12, 5, 6, 2\], \[3, -1, -4, 1, -2, 0\])
- board(6, \[1, 4, 6, 8, 2, 5\], \[11, 7, 12, 9, 6, 2\], \[1, 3, -4, -3, -2, 0\])
- board(6, \[1, 4, 6, 8, 2, 7\], \[13, 7, 12, 9, 6, 2\], \[-1, 3, -4, -3, -2, 0\])
- board(6, \[1, 4, 6, 8, 3, 5\], \[11, 8, 12, 9, 6, 2\], \[1, 2, -4, -3, -2, 0\])
- board(6, \[1, 4, 6, 8, 3, 7\], \[13, 8, 12, 9, 6, 2\], \[-1, 2, -4, -3, -2, 0\])
- board(6, \[1, 4, 7, 3, 6, 2\], \[8, 11, 7, 10, 6, 2\], \[4, -1, 1, -4, -2, 0\])
- board(6, \[1, 4, 7, 3, 8, 2\], \[8, 13, 7, 10, 6, 2\], \[4, -3, 1, -4, -2, 0\])
- board(6, \[1, 4, 7, 5, 8, 2\], \[8, 13, 9, 10, 6, 2\], \[4, -3, -1, -4, -2, 0\])
- board(6, \[1, 5, 2, 6, 3, 7\], \[13, 8, 10, 5, 7, 2\], \[-1, 2, -2, 1, -3, 0\])
- board(6, \[1, 5, 2, 8, 3, 7\], \[13, 8, 12, 5, 7, 2\], \[-1, 2, -4, 1, -3, 0\])
- board(6, \[1, 5, 2, 8, 6, 3\], \[9, 11, 12, 5, 7, 2\], \[3, -1, -4, 1, -3, 0\])
- board(6, \[1, 5, 2, 8, 6, 4\], \[10, 11, 12, 5, 7, 2\], \[2, -1, -4, 1, -3, 0\])
- board(6, \[1, 5, 7, 2, 4, 8\], \[14, 9, 6, 10, 7, 2\], \[-2, 1, 2, -4, -3, 0\])
- board(6, \[1, 5, 7, 2, 6, 3\], \[9, 11, 6, 10, 7, 2\], \[3, -1, 2, -4, -3, 0\])
- board(6, \[1, 5, 7, 2, 6, 8\], \[14, 11, 6, 10, 7, 2\], \[-2, -1, 2, -4, -3, 0\])
- board(6, \[1, 5, 8, 2, 4, 7\], \[13, 9, 6, 11, 7, 2\], \[-1, 1, 2, -5, -3, 0\])
- board(6, \[1, 5, 8, 2, 7, 3\], \[9, 12, 6, 11, 7, 2\], \[3, -2, 2, -5, -3, 0\])
- board(6, \[1, 5, 8, 6, 3, 7\], \[13, 8, 10, 11, 7, 2\], \[-1, 2, -2, -5, -3, 0\])
- board(6, \[1, 5, 8, 6, 4, 2\], \[8, 9, 10, 11, 7, 2\], \[4, 1, -2, -5, -3, 0\])
- board(6, \[1, 5, 8, 6, 4, 7\], \[13, 9, 10, 11, 7, 2\], \[-1, 1, -2, -5, -3, 0\])
- board(6, \[1, 6, 2, 5, 7, 4\], \[10, 12, 9, 5, 8, 2\], \[2, -2, -1, 1, -4, 0\])
- board(6, \[1, 6, 2, 5, 8, 4\], \[10, 13, 9, 5, 8, 2\], \[2, -3, -1, 1, -4, 0\])
- board(6, \[1, 6, 4, 2, 7, 3\], \[9, 12, 6, 7, 8, 2\], \[3, -2, 2, -1, -4, 0\])
- board(6, \[1, 6, 4, 2, 7, 5\], \[11, 12, 6, 7, 8, 2\], \[1, -2, 2, -1, -4, 0\])
- board(6, \[1, 6, 4, 2, 8, 3\], \[9, 13, 6, 7, 8, 2\], \[3, -3, 2, -1, -4, 0\])
- board(6, \[1, 6, 4, 2, 8, 5\], \[11, 13, 6, 7, 8, 2\], \[1, -3, 2, -1, -4, 0\])
- board(6, \[1, 6, 8, 2, 4, 7\], \[13, 9, 6, 11, 8, 2\], \[-1, 1, 2, -5, -4, 0\])
- board(6, \[1, 6, 8, 2, 7, 3\], \[9, 12, 6, 11, 8, 2\], \[3, -2, 2, -5, -4, 0\])
- board(6, \[1, 6, 8, 3, 7, 4\], \[10, 12, 7, 11, 8, 2\], \[2, -2, 1, -5, -4, 0\])
- board(6, \[1, 6, 8, 5, 2, 4\], \[10, 7, 9, 11, 8, 2\], \[2, 3, -1, -5, -4, 0\])
- board(6, \[1, 6, 8, 5, 7, 4\], \[10, 12, 9, 11, 8, 2\], \[2, -2, -1, -5, -4, 0\])
- board(6, \[1, 7, 2, 8, 6, 4\], \[10, 11, 12, 5, 9, 2\], \[2, -1, -4, 1, -5, 0\])
- board(6, \[1, 7, 4, 2, 8, 5\], \[11, 13, 6, 7, 9, 2\], \[1, -3, 2, -1, -5, 0\])
- board(6, \[1, 7, 4, 6, 3, 5\], \[11, 8, 10, 7, 9, 2\], \[1, 2, -2, -1, -5, 0\])
- board(6, \[1, 7, 4, 6, 8, 2\], \[8, 13, 10, 7, 9, 2\], \[4, -3, -2, -1, -5, 0\])
- board(6, \[1, 7, 4, 6, 8, 5\], \[11, 13, 10, 7, 9, 2\], \[1, -3, -2, -1, -5, 0\])
- board(6, \[1, 7, 4, 8, 3, 5\], \[11, 8, 12, 7, 9, 2\], \[1, 2, -4, -1, -5, 0\])
- board(6, \[1, 7, 5, 3, 6, 4\], \[10, 11, 7, 8, 9, 2\], \[2, -1, 1, -2, -5, 0\])
- board(6, \[1, 7, 5, 3, 8, 4\], \[10, 13, 7, 8, 9, 2\], \[2, -3, 1, -2, -5, 0\])
- board(6, \[1, 7, 5, 8, 2, 4\], \[10, 7, 12, 8, 9, 2\], \[2, 3, -4, -2, -5, 0\])
- board(6, \[1, 7, 5, 8, 6, 4\], \[10, 11, 12, 8, 9, 2\], \[2, -1, -4, -2, -5, 0\])
- board(6, \[1, 8, 4, 2, 7, 3\], \[9, 12, 6, 7, 10, 2\], \[3, -2, 2, -1, -6, 0\])
- board(6, \[1, 8, 4, 2, 7, 5\], \[11, 12, 6, 7, 10, 2\], \[1, -2, 2, -1, -6, 0\])
- board(6, \[1, 8, 5, 2, 4, 7\], \[13, 9, 6, 8, 10, 2\], \[-1, 1, 2, -2, -6, 0\])
- board(6, \[1, 8, 5, 2, 6, 3\], \[9, 11, 6, 8, 10, 2\], \[3, -1, 2, -2, -6, 0\])
- board(6, \[1, 8, 6, 2, 7, 5\], \[11, 12, 6, 9, 10, 2\], \[1, -2, 2, -3, -6, 0\])
- board(6, \[1, 8, 6, 3, 7, 2\], \[8, 12, 7, 9, 10, 2\], \[4, -2, 1, -3, -6, 0\])
- board(7, \[1, 3, 5, 7, 2, 4, 6\], \[13, 10, 7, 11, 8, 5, 2\], \[1, 2, 3, -3, -2, -1, 0\])
- board(7, \[1, 3, 5, 8, 2, 4, 6\], \[13, 10, 7, 12, 8, 5, 2\], \[1, 2, 3, -4, -2, -1, 0\])
- board(7, \[1, 3, 8, 6, 4, 2, 5\], \[12, 8, 9, 10, 11, 5, 2\], \[2, 4, 1, -2, -5, -1, 0\])
- board(7, \[1, 4, 6, 8, 2, 5, 3\], \[10, 11, 7, 12, 9, 6, 2\], \[4, 1, 3, -4, -3, -2, 0\])
- board(7, \[1, 4, 6, 8, 2, 7, 3\], \[10, 13, 7, 12, 9, 6, 2\], \[4, -1, 3, -4, -3, -2, 0\])
- board(7, \[1, 4, 7, 3, 6, 2, 5\], \[12, 8, 11, 7, 10, 6, 2\], \[2, 4, -1, 1, -4, -2, 0\])
- board(7, \[1, 4, 7, 3, 8, 2, 5\], \[12, 8, 13, 7, 10, 6, 2\], \[2, 4, -3, 1, -4, -2, 0\])
- board(7, \[1, 5, 2, 6, 3, 7, 4\], \[11, 13, 8, 10, 5, 7, 2\], \[3, -1, 2, -2, 1, -3, 0\])
- board(7, \[1, 5, 2, 8, 3, 7, 4\], \[11, 13, 8, 12, 5, 7, 2\], \[3, -1, 2, -4, 1, -3, 0\])
- board(7, \[1, 5, 8, 2, 4, 7, 3\], \[10, 13, 9, 6, 11, 7, 2\], \[4, -1, 1, 2, -5, -3, 0\])
- board(7, \[1, 5, 8, 2, 7, 3, 6\], \[13, 9, 12, 6, 11, 7, 2\], \[1, 3, -2, 2, -5, -3, 0\])
- board(7, \[1, 5, 8, 6, 3, 7, 2\], \[9, 13, 8, 10, 11, 7, 2\], \[5, -1, 2, -2, -5, -3, 0\])
- board(7, \[1, 6, 4, 2, 7, 5, 3\], \[10, 11, 12, 6, 7, 8, 2\], \[4, 1, -2, 2, -1, -4, 0\])
- board(7, \[1, 6, 4, 2, 8, 5, 3\], \[10, 11, 13, 6, 7, 8, 2\], \[4, 1, -3, 2, -1, -4, 0\])
- board(7, \[1, 6, 8, 2, 4, 7, 3\], \[10, 13, 9, 6, 11, 8, 2\], \[4, -1, 1, 2, -5, -4, 0\])
- board(7, \[1, 6, 8, 3, 7, 4, 2\], \[9, 10, 12, 7, 11, 8, 2\], \[5, 2, -2, 1, -5, -4, 0\])
- board(7, \[1, 7, 4, 2, 8, 5, 3\], \[10, 11, 13, 6, 7, 9, 2\], \[4, 1, -3, 2, -1, -5, 0\])
- board(7, \[1, 7, 4, 6, 8, 2, 5\], \[12, 8, 13, 10, 7, 9, 2\], \[2, 4, -3, -2, -1, -5, 0\])
- board(7, \[1, 7, 5, 8, 2, 4, 6\], \[13, 10, 7, 12, 8, 9, 2\], \[1, 2, 3, -4, -2, -5, 0\])
- board(7, \[1, 8, 4, 2, 7, 3, 6\], \[13, 9, 12, 6, 7, 10, 2\], \[1, 3, -2, 2, -1, -6, 0\])
- board(7, \[1, 8, 6, 3, 7, 2, 4\], \[11, 8, 12, 7, 9, 10, 2\], \[3, 4, -2, 1, -3, -6, 0\])
- board(8, \[1, 5, 8, 6, 3, 7, 2, 4\], \[12, 9, 13, 8, 10, 11, 7, 2\], \[4, 5, -1, 2, -2, -5, -3, 0\])
- board(8, \[1, 6, 8, 3, 7, 4, 2, 5\], \[13, 9, 10, 12, 7, 11, 8, 2\], \[3, 5, 2, -2, 1, -5, -4, 0\])
- board(8, \[1, 7, 4, 6, 8, 2, 5, 3\], \[11, 12, 8, 13, 10, 7, 9, 2\], \[5, 2, 4, -3, -2, -1, -5, 0\])
- board(8, \[1, 7, 5, 8, 2, 4, 6, 3\], \[11, 13, 10, 7, 12, 8, 9, 2\], \[5, 1, 2, 3, -4, -2, -5, 0\])

### md:in(1, \[1\])

Yes.

### md:list(\[1\])

Yes.

### md:member(1, \[1\])

Yes.

### md:member(1, "\[\]")

No.

### md:in(2, \[1\])

No.

### md:member(2, \[1\])

No.

### md:member(2, "\[\]")

No.

### md:in(4, \[2\])

No.

### md:list(\[2\])

Yes.

### md:member(4, \[2\])

No.

### md:member(4, "\[\]")

No.

### md:in(0, \[0\])

Yes.

### md:list(\[0\])

Yes.

### md:member(0, \[0\])

Yes.

### md:member(0, "\[\]")

No.

### md:in(3, \[1\])

No.

### md:member(3, \[1\])

No.

### md:member(3, "\[\]")

No.

### md:in(5, \[2\])

No.

### md:member(5, \[2\])

No.

### md:member(5, "\[\]")

No.

### md:in(-1, \[0\])

No.

### md:member(-1, \[0\])

No.

### md:member(-1, "\[\]")

No.

### md:join(\[`all([1])`, `one(3)`\], ?Q)

- md:join(\[`all([1])`, `one(3)`\], \[1, 3\])

### md:join(\[`one(3)`\], ?R)

- md:join(\[`one(3)`\], \[3\])

### md:join("\[\]", ?S)

- md:join("\[\]", "\[\]")

### md:append(\[1\], \[3\], ?T)

- md:append(\[1\], \[3\], \[1, 3\])

### md:append("\[\]", \[3\], ?U)

- md:append("\[\]", \[3\], \[3\])

### md:in(4, \[1\])

No.

### md:member(4, \[1\])

No.

### md:in(6, \[2\])

No.

### md:member(6, \[2\])

No.

### md:member(6, "\[\]")

No.

### md:in(-2, \[0\])

No.

### md:member(-2, \[0\])

No.

### md:member(-2, "\[\]")

No.

### md:join(\[`all([1])`, `one(4)`\], ?Q)

- md:join(\[`all([1])`, `one(4)`\], \[1, 4\])

### md:join(\[`one(4)`\], ?V)

- md:join(\[`one(4)`\], \[4\])

### md:append(\[1\], \[4\], ?W)

- md:append(\[1\], \[4\], \[1, 4\])

### md:append("\[\]", \[4\], ?X)

- md:append("\[\]", \[4\], \[4\])

### md:in(5, \[1\])

No.

### md:member(5, \[1\])

No.

### md:in(7, \[2\])

No.

### md:member(7, \[2\])

No.

### md:member(7, "\[\]")

No.

### md:in(-3, \[0\])

No.

### md:member(-3, \[0\])

No.

### md:member(-3, "\[\]")

No.

### md:join(\[`all([1])`, `one(5)`\], ?Q)

- md:join(\[`all([1])`, `one(5)`\], \[1, 5\])

### md:join(\[`one(5)`\], ?Y)

- md:join(\[`one(5)`\], \[5\])

### md:append(\[1\], \[5\], ?Z)

- md:append(\[1\], \[5\], \[1, 5\])

### md:append("\[\]", \[5\], ?A1)

- md:append("\[\]", \[5\], \[5\])

### md:in(6, \[1\])

No.

### md:member(6, \[1\])

No.

### md:in(8, \[2\])

No.

### md:member(8, \[2\])

No.

### md:member(8, "\[\]")

No.

### md:in(-4, \[0\])

No.

### md:member(-4, \[0\])

No.

### md:member(-4, "\[\]")

No.

### md:join(\[`all([1])`, `one(6)`\], ?Q)

- md:join(\[`all([1])`, `one(6)`\], \[1, 6\])

### md:join(\[`one(6)`\], ?B1)

- md:join(\[`one(6)`\], \[6\])

### md:append(\[1\], \[6\], ?C1)

- md:append(\[1\], \[6\], \[1, 6\])

### md:append("\[\]", \[6\], ?D1)

- md:append("\[\]", \[6\], \[6\])

### md:in(7, \[1\])

No.

### md:member(7, \[1\])

No.

### md:in(9, \[2\])

No.

### md:member(9, \[2\])

No.

### md:member(9, "\[\]")

No.

### md:in(-5, \[0\])

No.

### md:member(-5, \[0\])

No.

### md:member(-5, "\[\]")

No.

### md:join(\[`all([1])`, `one(7)`\], ?Q)

- md:join(\[`all([1])`, `one(7)`\], \[1, 7\])

### md:join(\[`one(7)`\], ?E1)

- md:join(\[`one(7)`\], \[7\])

### md:append(\[1\], \[7\], ?F1)

- md:append(\[1\], \[7\], \[1, 7\])

### md:append("\[\]", \[7\], ?G1)

- md:append("\[\]", \[7\], \[7\])

### md:in(8, \[1\])

No.

### md:member(8, \[1\])

No.

### md:in(10, \[2\])

No.

### md:member(10, \[2\])

No.

### md:member(10, "\[\]")

No.

### md:in(-6, \[0\])

No.

### md:member(-6, \[0\])

No.

### md:member(-6, "\[\]")

No.

### md:join(\[`all([1])`, `one(8)`\], ?Q)

- md:join(\[`all([1])`, `one(8)`\], \[1, 8\])

### md:join(\[`one(8)`\], ?H1)

- md:join(\[`one(8)`\], \[8\])

### md:append(\[1\], \[8\], ?I1)

- md:append(\[1\], \[8\], \[1, 8\])

### md:append("\[\]", \[8\], ?J1)

- md:append("\[\]", \[8\], \[8\])

### md:in(1, \[1, 3\])

Yes.

### md:list(\[1, 3\])

Yes.

### md:member(1, \[1, 3\])

Yes.

### md:member(1, \[3\])

No.

### md:in(2, \[1, 3\])

No.

### md:member(2, \[1, 3\])

No.

### md:member(2, \[3\])

No.

### md:in(5, \[5, 2\])

Yes.

### md:list(\[5, 2\])

Yes.

### md:member(5, \[5, 2\])

Yes.

### md:in(3, \[1, 3\])

Yes.

### md:member(3, \[1, 3\])

Yes.

### md:member(3, \[3\])

Yes.

### md:in(4, \[1, 3\])

No.

### md:member(4, \[1, 3\])

No.

### md:member(4, \[3\])

No.

### md:in(7, \[5, 2\])

No.

### md:member(7, \[5, 2\])

No.

### md:in(-1, \[-1, 0\])

Yes.

### md:list(\[-1, 0\])

Yes.

### md:member(-1, \[-1, 0\])

Yes.

### md:in(5, \[1, 3\])

No.

### md:member(5, \[1, 3\])

No.

### md:member(5, \[3\])

No.

### md:in(8, \[5, 2\])

No.

### md:member(8, \[5, 2\])

No.

### md:in(-2, \[-1, 0\])

No.

### md:member(-2, \[-1, 0\])

No.

### md:join(\[`all([1, 3])`, `one(5)`\], ?Q)

- md:join(\[`all([1, 3])`, `one(5)`\], \[1, 3, 5\])

### md:append(\[1, 3\], \[5\], ?K1)

- md:append(\[1, 3\], \[5\], \[1, 3, 5\])

### md:append(\[3\], \[5\], ?L1)

- md:append(\[3\], \[5\], \[3, 5\])

### md:in(6, \[1, 3\])

No.

### md:member(6, \[1, 3\])

No.

### md:member(6, \[3\])

No.

### md:in(9, \[5, 2\])

No.

### md:member(9, \[5, 2\])

No.

### md:in(-3, \[-1, 0\])

No.

### md:member(-3, \[-1, 0\])

No.

### md:join(\[`all([1, 3])`, `one(6)`\], ?Q)

- md:join(\[`all([1, 3])`, `one(6)`\], \[1, 3, 6\])

### md:append(\[1, 3\], \[6\], ?M1)

- md:append(\[1, 3\], \[6\], \[1, 3, 6\])

### md:append(\[3\], \[6\], ?N1)

- md:append(\[3\], \[6\], \[3, 6\])

### md:in(7, \[1, 3\])

No.

### md:member(7, \[1, 3\])

No.

### md:member(7, \[3\])

No.

### md:in(10, \[5, 2\])

No.

### md:member(10, \[5, 2\])

No.

### md:in(-4, \[-1, 0\])

No.

### md:member(-4, \[-1, 0\])

No.

### md:join(\[`all([1, 3])`, `one(7)`\], ?Q)

- md:join(\[`all([1, 3])`, `one(7)`\], \[1, 3, 7\])

### md:append(\[1, 3\], \[7\], ?O1)

- md:append(\[1, 3\], \[7\], \[1, 3, 7\])

### md:append(\[3\], \[7\], ?P1)

- md:append(\[3\], \[7\], \[3, 7\])

### md:in(8, \[1, 3\])

No.

### md:member(8, \[1, 3\])

No.

### md:member(8, \[3\])

No.

### md:in(11, \[5, 2\])

No.

### md:member(11, \[5, 2\])

No.

### md:member(11, \[2\])

No.

### md:member(11, "\[\]")

No.

### md:in(-5, \[-1, 0\])

No.

### md:member(-5, \[-1, 0\])

No.

### md:join(\[`all([1, 3])`, `one(8)`\], ?Q)

- md:join(\[`all([1, 3])`, `one(8)`\], \[1, 3, 8\])

### md:append(\[1, 3\], \[8\], ?Q1)

- md:append(\[1, 3\], \[8\], \[1, 3, 8\])

### md:append(\[3\], \[8\], ?R1)

- md:append(\[3\], \[8\], \[3, 8\])

### md:in(1, \[1, 4\])

Yes.

### md:list(\[1, 4\])

Yes.

### md:member(1, \[1, 4\])

Yes.

### md:member(1, \[4\])

No.

### md:in(2, \[1, 4\])

No.

### md:member(2, \[1, 4\])

No.

### md:member(2, \[4\])

No.

### md:in(5, \[6, 2\])

No.

### md:list(\[6, 2\])

Yes.

### md:member(5, \[6, 2\])

No.

### md:in(1, \[-2, 0\])

No.

### md:list(\[-2, 0\])

Yes.

### md:member(1, \[-2, 0\])

No.

### md:member(1, \[0\])

No.

### md:join(\[`all([1, 4])`, `one(2)`\], ?Q)

- md:join(\[`all([1, 4])`, `one(2)`\], \[1, 4, 2\])

### md:join(\[`one(2)`\], ?S1)

- md:join(\[`one(2)`\], \[2\])

### md:append(\[1, 4\], \[2\], ?T1)

- md:append(\[1, 4\], \[2\], \[1, 4, 2\])

### md:append(\[4\], \[2\], ?U1)

- md:append(\[4\], \[2\], \[4, 2\])

### md:append("\[\]", \[2\], ?V1)

- md:append("\[\]", \[2\], \[2\])

### md:in(3, \[1, 4\])

No.

### md:member(3, \[1, 4\])

No.

### md:member(3, \[4\])

No.

### md:in(6, \[6, 2\])

Yes.

### md:member(6, \[6, 2\])

Yes.

### md:in(4, \[1, 4\])

Yes.

### md:member(4, \[1, 4\])

Yes.

### md:member(4, \[4\])

Yes.

### md:in(5, \[1, 4\])

No.

### md:member(5, \[1, 4\])

No.

### md:member(5, \[4\])

No.

### md:in(8, \[6, 2\])

No.

### md:member(8, \[6, 2\])

No.

### md:in(-2, \[-2, 0\])

Yes.

### md:member(-2, \[-2, 0\])

Yes.

### md:in(6, \[1, 4\])

No.

### md:member(6, \[1, 4\])

No.

### md:member(6, \[4\])

No.

### md:in(9, \[6, 2\])

No.

### md:member(9, \[6, 2\])

No.

### md:in(-3, \[-2, 0\])

No.

### md:member(-3, \[-2, 0\])

No.

### md:join(\[`all([1, 4])`, `one(6)`\], ?Q)

- md:join(\[`all([1, 4])`, `one(6)`\], \[1, 4, 6\])

### md:append(\[1, 4\], \[6\], ?W1)

- md:append(\[1, 4\], \[6\], \[1, 4, 6\])

### md:append(\[4\], \[6\], ?X1)

- md:append(\[4\], \[6\], \[4, 6\])

### md:in(7, \[1, 4\])

No.

### md:member(7, \[1, 4\])

No.

### md:member(7, \[4\])

No.

### md:in(10, \[6, 2\])

No.

### md:member(10, \[6, 2\])

No.

### md:in(-4, \[-2, 0\])

No.

### md:member(-4, \[-2, 0\])

No.

### md:join(\[`all([1, 4])`, `one(7)`\], ?Q)

- md:join(\[`all([1, 4])`, `one(7)`\], \[1, 4, 7\])

### md:append(\[1, 4\], \[7\], ?Y1)

- md:append(\[1, 4\], \[7\], \[1, 4, 7\])

### md:append(\[4\], \[7\], ?Z1)

- md:append(\[4\], \[7\], \[4, 7\])

### md:in(8, \[1, 4\])

No.

### md:member(8, \[1, 4\])

No.

### md:member(8, \[4\])

No.

### md:in(11, \[6, 2\])

No.

### md:member(11, \[6, 2\])

No.

### md:in(-5, \[-2, 0\])

No.

### md:member(-5, \[-2, 0\])

No.

### md:join(\[`all([1, 4])`, `one(8)`\], ?Q)

- md:join(\[`all([1, 4])`, `one(8)`\], \[1, 4, 8\])

### md:append(\[1, 4\], \[8\], ?A2)

- md:append(\[1, 4\], \[8\], \[1, 4, 8\])

### md:append(\[4\], \[8\], ?B2)

- md:append(\[4\], \[8\], \[4, 8\])

### md:in(1, \[1, 5\])

Yes.

### md:list(\[1, 5\])

Yes.

### md:member(1, \[1, 5\])

Yes.

### md:member(1, \[5\])

No.

### md:in(2, \[1, 5\])

No.

### md:member(2, \[1, 5\])

No.

### md:member(2, \[5\])

No.

### md:in(5, \[7, 2\])

No.

### md:list(\[7, 2\])

Yes.

### md:member(5, \[7, 2\])

No.

### md:in(1, \[-3, 0\])

No.

### md:list(\[-3, 0\])

Yes.

### md:member(1, \[-3, 0\])

No.

### md:join(\[`all([1, 5])`, `one(2)`\], ?Q)

- md:join(\[`all([1, 5])`, `one(2)`\], \[1, 5, 2\])

### md:append(\[1, 5\], \[2\], ?C2)

- md:append(\[1, 5\], \[2\], \[1, 5, 2\])

### md:append(\[5\], \[2\], ?D2)

- md:append(\[5\], \[2\], \[5, 2\])

### md:in(3, \[1, 5\])

No.

### md:member(3, \[1, 5\])

No.

### md:member(3, \[5\])

No.

### md:in(6, \[7, 2\])

No.

### md:member(6, \[7, 2\])

No.

### md:in(0, \[-3, 0\])

Yes.

### md:member(0, \[-3, 0\])

Yes.

### md:in(4, \[1, 5\])

No.

### md:member(4, \[1, 5\])

No.

### md:member(4, \[5\])

No.

### md:in(7, \[7, 2\])

Yes.

### md:member(7, \[7, 2\])

Yes.

### md:in(5, \[1, 5\])

Yes.

### md:member(5, \[1, 5\])

Yes.

### md:member(5, \[5\])

Yes.

### md:in(6, \[1, 5\])

No.

### md:member(6, \[1, 5\])

No.

### md:member(6, \[5\])

No.

### md:in(9, \[7, 2\])

No.

### md:member(9, \[7, 2\])

No.

### md:in(-3, \[-3, 0\])

Yes.

### md:member(-3, \[-3, 0\])

Yes.

### md:in(7, \[1, 5\])

No.

### md:member(7, \[1, 5\])

No.

### md:member(7, \[5\])

No.

### md:in(10, \[7, 2\])

No.

### md:member(10, \[7, 2\])

No.

### md:in(-4, \[-3, 0\])

No.

### md:member(-4, \[-3, 0\])

No.

### md:join(\[`all([1, 5])`, `one(7)`\], ?Q)

- md:join(\[`all([1, 5])`, `one(7)`\], \[1, 5, 7\])

### md:append(\[1, 5\], \[7\], ?E2)

- md:append(\[1, 5\], \[7\], \[1, 5, 7\])

### md:append(\[5\], \[7\], ?F2)

- md:append(\[5\], \[7\], \[5, 7\])

### md:in(8, \[1, 5\])

No.

### md:member(8, \[1, 5\])

No.

### md:member(8, \[5\])

No.

### md:in(11, \[7, 2\])

No.

### md:member(11, \[7, 2\])

No.

### md:in(-5, \[-3, 0\])

No.

### md:member(-5, \[-3, 0\])

No.

### md:join(\[`all([1, 5])`, `one(8)`\], ?Q)

- md:join(\[`all([1, 5])`, `one(8)`\], \[1, 5, 8\])

### md:append(\[1, 5\], \[8\], ?G2)

- md:append(\[1, 5\], \[8\], \[1, 5, 8\])

### md:append(\[5\], \[8\], ?H2)

- md:append(\[5\], \[8\], \[5, 8\])

### md:in(1, \[1, 6\])

Yes.

### md:list(\[1, 6\])

Yes.

### md:member(1, \[1, 6\])

Yes.

### md:member(1, \[6\])

No.

### md:in(2, \[1, 6\])

No.

### md:member(2, \[1, 6\])

No.

### md:member(2, \[6\])

No.

### md:in(5, \[8, 2\])

No.

### md:list(\[8, 2\])

Yes.

### md:member(5, \[8, 2\])

No.

### md:in(1, \[-4, 0\])

No.

### md:list(\[-4, 0\])

Yes.

### md:member(1, \[-4, 0\])

No.

### md:join(\[`all([1, 6])`, `one(2)`\], ?Q)

- md:join(\[`all([1, 6])`, `one(2)`\], \[1, 6, 2\])

### md:append(\[1, 6\], \[2\], ?I2)

- md:append(\[1, 6\], \[2\], \[1, 6, 2\])

### md:append(\[6\], \[2\], ?J2)

- md:append(\[6\], \[2\], \[6, 2\])

### md:in(3, \[1, 6\])

No.

### md:member(3, \[1, 6\])

No.

### md:member(3, \[6\])

No.

### md:in(6, \[8, 2\])

No.

### md:member(6, \[8, 2\])

No.

### md:in(0, \[-4, 0\])

Yes.

### md:member(0, \[-4, 0\])

Yes.

### md:in(4, \[1, 6\])

No.

### md:member(4, \[1, 6\])

No.

### md:member(4, \[6\])

No.

### md:in(7, \[8, 2\])

No.

### md:member(7, \[8, 2\])

No.

### md:in(-1, \[-4, 0\])

No.

### md:member(-1, \[-4, 0\])

No.

### md:join(\[`all([1, 6])`, `one(4)`\], ?Q)

- md:join(\[`all([1, 6])`, `one(4)`\], \[1, 6, 4\])

### md:append(\[1, 6\], \[4\], ?K2)

- md:append(\[1, 6\], \[4\], \[1, 6, 4\])

### md:append(\[6\], \[4\], ?L2)

- md:append(\[6\], \[4\], \[6, 4\])

### md:in(5, \[1, 6\])

No.

### md:member(5, \[1, 6\])

No.

### md:member(5, \[6\])

No.

### md:in(8, \[8, 2\])

Yes.

### md:member(8, \[8, 2\])

Yes.

### md:in(6, \[1, 6\])

Yes.

### md:member(6, \[1, 6\])

Yes.

### md:member(6, \[6\])

Yes.

### md:in(7, \[1, 6\])

No.

### md:member(7, \[1, 6\])

No.

### md:member(7, \[6\])

No.

### md:in(10, \[8, 2\])

No.

### md:member(10, \[8, 2\])

No.

### md:in(-4, \[-4, 0\])

Yes.

### md:member(-4, \[-4, 0\])

Yes.

### md:in(8, \[1, 6\])

No.

### md:member(8, \[1, 6\])

No.

### md:member(8, \[6\])

No.

### md:in(11, \[8, 2\])

No.

### md:member(11, \[8, 2\])

No.

### md:in(-5, \[-4, 0\])

No.

### md:member(-5, \[-4, 0\])

No.

### md:join(\[`all([1, 6])`, `one(8)`\], ?Q)

- md:join(\[`all([1, 6])`, `one(8)`\], \[1, 6, 8\])

### md:append(\[1, 6\], \[8\], ?M2)

- md:append(\[1, 6\], \[8\], \[1, 6, 8\])

### md:append(\[6\], \[8\], ?N2)

- md:append(\[6\], \[8\], \[6, 8\])

### md:in(1, \[1, 7\])

Yes.

### md:list(\[1, 7\])

Yes.

### md:member(1, \[1, 7\])

Yes.

### md:member(1, \[7\])

No.

### md:in(2, \[1, 7\])

No.

### md:member(2, \[1, 7\])

No.

### md:member(2, \[7\])

No.

### md:in(5, \[9, 2\])

No.

### md:list(\[9, 2\])

Yes.

### md:member(5, \[9, 2\])

No.

### md:in(1, \[-5, 0\])

No.

### md:list(\[-5, 0\])

Yes.

### md:member(1, \[-5, 0\])

No.

### md:join(\[`all([1, 7])`, `one(2)`\], ?Q)

- md:join(\[`all([1, 7])`, `one(2)`\], \[1, 7, 2\])

### md:append(\[1, 7\], \[2\], ?O2)

- md:append(\[1, 7\], \[2\], \[1, 7, 2\])

### md:append(\[7\], \[2\], ?P2)

- md:append(\[7\], \[2\], \[7, 2\])

### md:in(3, \[1, 7\])

No.

### md:member(3, \[1, 7\])

No.

### md:member(3, \[7\])

No.

### md:in(6, \[9, 2\])

No.

### md:member(6, \[9, 2\])

No.

### md:in(0, \[-5, 0\])

Yes.

### md:member(0, \[-5, 0\])

Yes.

### md:in(4, \[1, 7\])

No.

### md:member(4, \[1, 7\])

No.

### md:member(4, \[7\])

No.

### md:in(7, \[9, 2\])

No.

### md:member(7, \[9, 2\])

No.

### md:in(-1, \[-5, 0\])

No.

### md:member(-1, \[-5, 0\])

No.

### md:join(\[`all([1, 7])`, `one(4)`\], ?Q)

- md:join(\[`all([1, 7])`, `one(4)`\], \[1, 7, 4\])

### md:append(\[1, 7\], \[4\], ?Q2)

- md:append(\[1, 7\], \[4\], \[1, 7, 4\])

### md:append(\[7\], \[4\], ?R2)

- md:append(\[7\], \[4\], \[7, 4\])

### md:in(5, \[1, 7\])

No.

### md:member(5, \[1, 7\])

No.

### md:member(5, \[7\])

No.

### md:in(8, \[9, 2\])

No.

### md:member(8, \[9, 2\])

No.

### md:in(-2, \[-5, 0\])

No.

### md:member(-2, \[-5, 0\])

No.

### md:join(\[`all([1, 7])`, `one(5)`\], ?Q)

- md:join(\[`all([1, 7])`, `one(5)`\], \[1, 7, 5\])

### md:append(\[1, 7\], \[5\], ?S2)

- md:append(\[1, 7\], \[5\], \[1, 7, 5\])

### md:append(\[7\], \[5\], ?T2)

- md:append(\[7\], \[5\], \[7, 5\])

### md:in(6, \[1, 7\])

No.

### md:member(6, \[1, 7\])

No.

### md:member(6, \[7\])

No.

### md:in(9, \[9, 2\])

Yes.

### md:member(9, \[9, 2\])

Yes.

### md:in(7, \[1, 7\])

Yes.

### md:member(7, \[1, 7\])

Yes.

### md:member(7, \[7\])

Yes.

### md:in(8, \[1, 7\])

No.

### md:member(8, \[1, 7\])

No.

### md:member(8, \[7\])

No.

### md:in(11, \[9, 2\])

No.

### md:member(11, \[9, 2\])

No.

### md:in(-5, \[-5, 0\])

Yes.

### md:member(-5, \[-5, 0\])

Yes.

### md:in(1, \[1, 8\])

Yes.

### md:list(\[1, 8\])

Yes.

### md:member(1, \[1, 8\])

Yes.

### md:member(1, \[8\])

No.

### md:in(2, \[1, 8\])

No.

### md:member(2, \[1, 8\])

No.

### md:member(2, \[8\])

No.

### md:in(5, \[10, 2\])

No.

### md:list(\[10, 2\])

Yes.

### md:member(5, \[10, 2\])

No.

### md:in(1, \[-6, 0\])

No.

### md:list(\[-6, 0\])

Yes.

### md:member(1, \[-6, 0\])

No.

### md:join(\[`all([1, 8])`, `one(2)`\], ?Q)

- md:join(\[`all([1, 8])`, `one(2)`\], \[1, 8, 2\])

### md:append(\[1, 8\], \[2\], ?U2)

- md:append(\[1, 8\], \[2\], \[1, 8, 2\])

### md:append(\[8\], \[2\], ?V2)

- md:append(\[8\], \[2\], \[8, 2\])

### md:in(3, \[1, 8\])

No.

### md:member(3, \[1, 8\])

No.

### md:member(3, \[8\])

No.

### md:in(6, \[10, 2\])

No.

### md:member(6, \[10, 2\])

No.

### md:in(0, \[-6, 0\])

Yes.

### md:member(0, \[-6, 0\])

Yes.

### md:in(4, \[1, 8\])

No.

### md:member(4, \[1, 8\])

No.

### md:member(4, \[8\])

No.

### md:in(7, \[10, 2\])

No.

### md:member(7, \[10, 2\])

No.

### md:in(-1, \[-6, 0\])

No.

### md:member(-1, \[-6, 0\])

No.

### md:join(\[`all([1, 8])`, `one(4)`\], ?Q)

- md:join(\[`all([1, 8])`, `one(4)`\], \[1, 8, 4\])

### md:append(\[1, 8\], \[4\], ?W2)

- md:append(\[1, 8\], \[4\], \[1, 8, 4\])

### md:append(\[8\], \[4\], ?X2)

- md:append(\[8\], \[4\], \[8, 4\])

### md:in(5, \[1, 8\])

No.

### md:member(5, \[1, 8\])

No.

### md:member(5, \[8\])

No.

### md:in(8, \[10, 2\])

No.

### md:member(8, \[10, 2\])

No.

### md:in(-2, \[-6, 0\])

No.

### md:member(-2, \[-6, 0\])

No.

### md:join(\[`all([1, 8])`, `one(5)`\], ?Q)

- md:join(\[`all([1, 8])`, `one(5)`\], \[1, 8, 5\])

### md:append(\[1, 8\], \[5\], ?Y2)

- md:append(\[1, 8\], \[5\], \[1, 8, 5\])

### md:append(\[8\], \[5\], ?Z2)

- md:append(\[8\], \[5\], \[8, 5\])

### md:in(6, \[1, 8\])

No.

### md:member(6, \[1, 8\])

No.

### md:member(6, \[8\])

No.

### md:in(9, \[10, 2\])

No.

### md:member(9, \[10, 2\])

No.

### md:in(-3, \[-6, 0\])

No.

### md:member(-3, \[-6, 0\])

No.

### md:join(\[`all([1, 8])`, `one(6)`\], ?Q)

- md:join(\[`all([1, 8])`, `one(6)`\], \[1, 8, 6\])

### md:append(\[1, 8\], \[6\], ?A3)

- md:append(\[1, 8\], \[6\], \[1, 8, 6\])

### md:append(\[8\], \[6\], ?B3)

- md:append(\[8\], \[6\], \[8, 6\])

### md:in(7, \[1, 8\])

No.

### md:member(7, \[1, 8\])

No.

### md:member(7, \[8\])

No.

### md:in(10, \[10, 2\])

Yes.

### md:member(10, \[10, 2\])

Yes.

### md:in(8, \[1, 8\])

Yes.

### md:member(8, \[1, 8\])

Yes.

### md:member(8, \[8\])

Yes.

### md:in(1, \[1, 3, 5\])

Yes.

### md:list(\[1, 3, 5\])

Yes.

### md:member(1, \[1, 3, 5\])

Yes.

### md:member(1, \[3, 5\])

No.

### md:in(2, \[1, 3, 5\])

No.

### md:member(2, \[1, 3, 5\])

No.

### md:member(2, \[3, 5\])

No.

### md:in(6, \[8, 5, 2\])

No.

### md:list(\[8, 5, 2\])

Yes.

### md:member(6, \[8, 5, 2\])

No.

### md:member(6, \[5, 2\])

No.

### md:in(2, \[-2, -1, 0\])

No.

### md:list(\[-2, -1, 0\])

Yes.

### md:member(2, \[-2, -1, 0\])

No.

### md:member(2, \[-1, 0\])

No.

### md:member(2, \[0\])

No.

### md:join(\[`all([1, 3, 5])`, `one(2)`\], ?Q)

- md:join(\[`all([1, 3, 5])`, `one(2)`\], \[1, 3, 5, 2\])

### md:append(\[1, 3, 5\], \[2\], ?C3)

- md:append(\[1, 3, 5\], \[2\], \[1, 3, 5, 2\])

### md:append(\[3, 5\], \[2\], ?D3)

- md:append(\[3, 5\], \[2\], \[3, 5, 2\])

### md:in(3, \[1, 3, 5\])

Yes.

### md:member(3, \[1, 3, 5\])

Yes.

### md:member(3, \[3, 5\])

Yes.

### md:in(4, \[1, 3, 5\])

No.

### md:member(4, \[1, 3, 5\])

No.

### md:member(4, \[3, 5\])

No.

### md:in(8, \[8, 5, 2\])

Yes.

### md:member(8, \[8, 5, 2\])

Yes.

### md:in(5, \[1, 3, 5\])

Yes.

### md:member(5, \[1, 3, 5\])

Yes.

### md:member(5, \[3, 5\])

Yes.

### md:in(6, \[1, 3, 5\])

No.

### md:member(6, \[1, 3, 5\])

No.

### md:member(6, \[3, 5\])

No.

### md:in(10, \[8, 5, 2\])

No.

### md:member(10, \[8, 5, 2\])

No.

### md:in(-2, \[-2, -1, 0\])

Yes.

### md:member(-2, \[-2, -1, 0\])

Yes.

### md:in(7, \[1, 3, 5\])

No.

### md:member(7, \[1, 3, 5\])

No.

### md:member(7, \[3, 5\])

No.

### md:in(11, \[8, 5, 2\])

No.

### md:member(11, \[8, 5, 2\])

No.

### md:in(-3, \[-2, -1, 0\])

No.

### md:member(-3, \[-2, -1, 0\])

No.

### md:join(\[`all([1, 3, 5])`, `one(7)`\], ?Q)

- md:join(\[`all([1, 3, 5])`, `one(7)`\], \[1, 3, 5, 7\])

### md:append(\[1, 3, 5\], \[7\], ?E3)

- md:append(\[1, 3, 5\], \[7\], \[1, 3, 5, 7\])

### md:append(\[3, 5\], \[7\], ?F3)

- md:append(\[3, 5\], \[7\], \[3, 5, 7\])

### md:in(8, \[1, 3, 5\])

No.

### md:member(8, \[1, 3, 5\])

No.

### md:member(8, \[3, 5\])

No.

### md:in(12, \[8, 5, 2\])

No.

### md:member(12, \[8, 5, 2\])

No.

### md:member(12, \[5, 2\])

No.

### md:member(12, \[2\])

No.

### md:member(12, "\[\]")

No.

### md:in(-4, \[-2, -1, 0\])

No.

### md:member(-4, \[-2, -1, 0\])

No.

### md:join(\[`all([1, 3, 5])`, `one(8)`\], ?Q)

- md:join(\[`all([1, 3, 5])`, `one(8)`\], \[1, 3, 5, 8\])

### md:append(\[1, 3, 5\], \[8\], ?G3)

- md:append(\[1, 3, 5\], \[8\], \[1, 3, 5, 8\])

### md:append(\[3, 5\], \[8\], ?H3)

- md:append(\[3, 5\], \[8\], \[3, 5, 8\])

### md:in(1, \[1, 3, 6\])

Yes.

### md:list(\[1, 3, 6\])

Yes.

### md:member(1, \[1, 3, 6\])

Yes.

### md:member(1, \[3, 6\])

No.

### md:in(2, \[1, 3, 6\])

No.

### md:member(2, \[1, 3, 6\])

No.

### md:member(2, \[3, 6\])

No.

### md:in(6, \[9, 5, 2\])

No.

### md:list(\[9, 5, 2\])

Yes.

### md:member(6, \[9, 5, 2\])

No.

### md:in(2, \[-3, -1, 0\])

No.

### md:list(\[-3, -1, 0\])

Yes.

### md:member(2, \[-3, -1, 0\])

No.

### md:join(\[`all([1, 3, 6])`, `one(2)`\], ?Q)

- md:join(\[`all([1, 3, 6])`, `one(2)`\], \[1, 3, 6, 2\])

### md:append(\[1, 3, 6\], \[2\], ?I3)

- md:append(\[1, 3, 6\], \[2\], \[1, 3, 6, 2\])

### md:append(\[3, 6\], \[2\], ?J3)

- md:append(\[3, 6\], \[2\], \[3, 6, 2\])

### md:in(3, \[1, 3, 6\])

Yes.

### md:member(3, \[1, 3, 6\])

Yes.

### md:member(3, \[3, 6\])

Yes.

### md:in(4, \[1, 3, 6\])

No.

### md:member(4, \[1, 3, 6\])

No.

### md:member(4, \[3, 6\])

No.

### md:in(8, \[9, 5, 2\])

No.

### md:member(8, \[9, 5, 2\])

No.

### md:in(0, \[-3, -1, 0\])

Yes.

### md:member(0, \[-3, -1, 0\])

Yes.

### md:member(0, \[-1, 0\])

Yes.

### md:in(5, \[1, 3, 6\])

No.

### md:member(5, \[1, 3, 6\])

No.

### md:member(5, \[3, 6\])

No.

### md:in(9, \[9, 5, 2\])

Yes.

### md:member(9, \[9, 5, 2\])

Yes.

### md:in(6, \[1, 3, 6\])

Yes.

### md:member(6, \[1, 3, 6\])

Yes.

### md:member(6, \[3, 6\])

Yes.

### md:in(7, \[1, 3, 6\])

No.

### md:member(7, \[1, 3, 6\])

No.

### md:member(7, \[3, 6\])

No.

### md:in(11, \[9, 5, 2\])

No.

### md:member(11, \[9, 5, 2\])

No.

### md:in(-3, \[-3, -1, 0\])

Yes.

### md:member(-3, \[-3, -1, 0\])

Yes.

### md:in(8, \[1, 3, 6\])

No.

### md:member(8, \[1, 3, 6\])

No.

### md:member(8, \[3, 6\])

No.

### md:in(12, \[9, 5, 2\])

No.

### md:member(12, \[9, 5, 2\])

No.

### md:in(-4, \[-3, -1, 0\])

No.

### md:member(-4, \[-3, -1, 0\])

No.

### md:join(\[`all([1, 3, 6])`, `one(8)`\], ?Q)

- md:join(\[`all([1, 3, 6])`, `one(8)`\], \[1, 3, 6, 8\])

### md:append(\[1, 3, 6\], \[8\], ?K3)

- md:append(\[1, 3, 6\], \[8\], \[1, 3, 6, 8\])

### md:append(\[3, 6\], \[8\], ?L3)

- md:append(\[3, 6\], \[8\], \[3, 6, 8\])

### md:in(1, \[1, 3, 7\])

Yes.

### md:list(\[1, 3, 7\])

Yes.

### md:member(1, \[1, 3, 7\])

Yes.

### md:member(1, \[3, 7\])

No.

### md:in(2, \[1, 3, 7\])

No.

### md:member(2, \[1, 3, 7\])

No.

### md:member(2, \[3, 7\])

No.

### md:in(6, \[10, 5, 2\])

No.

### md:list(\[10, 5, 2\])

Yes.

### md:member(6, \[10, 5, 2\])

No.

### md:in(2, \[-4, -1, 0\])

No.

### md:list(\[-4, -1, 0\])

Yes.

### md:member(2, \[-4, -1, 0\])

No.

### md:join(\[`all([1, 3, 7])`, `one(2)`\], ?Q)

- md:join(\[`all([1, 3, 7])`, `one(2)`\], \[1, 3, 7, 2\])

### md:append(\[1, 3, 7\], \[2\], ?M3)

- md:append(\[1, 3, 7\], \[2\], \[1, 3, 7, 2\])

### md:append(\[3, 7\], \[2\], ?N3)

- md:append(\[3, 7\], \[2\], \[3, 7, 2\])

### md:in(3, \[1, 3, 7\])

Yes.

### md:member(3, \[1, 3, 7\])

Yes.

### md:member(3, \[3, 7\])

Yes.

### md:in(4, \[1, 3, 7\])

No.

### md:member(4, \[1, 3, 7\])

No.

### md:member(4, \[3, 7\])

No.

### md:in(8, \[10, 5, 2\])

No.

### md:member(8, \[10, 5, 2\])

No.

### md:in(0, \[-4, -1, 0\])

Yes.

### md:member(0, \[-4, -1, 0\])

Yes.

### md:in(5, \[1, 3, 7\])

No.

### md:member(5, \[1, 3, 7\])

No.

### md:member(5, \[3, 7\])

No.

### md:in(9, \[10, 5, 2\])

No.

### md:member(9, \[10, 5, 2\])

No.

### md:in(-1, \[-4, -1, 0\])

Yes.

### md:member(-1, \[-4, -1, 0\])

Yes.

### md:in(6, \[1, 3, 7\])

No.

### md:member(6, \[1, 3, 7\])

No.

### md:member(6, \[3, 7\])

No.

### md:in(10, \[10, 5, 2\])

Yes.

### md:member(10, \[10, 5, 2\])

Yes.

### md:in(7, \[1, 3, 7\])

Yes.

### md:member(7, \[1, 3, 7\])

Yes.

### md:member(7, \[3, 7\])

Yes.

### md:in(8, \[1, 3, 7\])

No.

### md:member(8, \[1, 3, 7\])

No.

### md:member(8, \[3, 7\])

No.

### md:in(12, \[10, 5, 2\])

No.

### md:member(12, \[10, 5, 2\])

No.

### md:in(-4, \[-4, -1, 0\])

Yes.

### md:member(-4, \[-4, -1, 0\])

Yes.

### md:in(1, \[1, 3, 8\])

Yes.

### md:list(\[1, 3, 8\])

Yes.

### md:member(1, \[1, 3, 8\])

Yes.

### md:member(1, \[3, 8\])

No.

### md:in(2, \[1, 3, 8\])

No.

### md:member(2, \[1, 3, 8\])

No.

### md:member(2, \[3, 8\])

No.

### md:in(6, \[11, 5, 2\])

No.

### md:list(\[11, 5, 2\])

Yes.

### md:member(6, \[11, 5, 2\])

No.

### md:in(2, \[-5, -1, 0\])

No.

### md:list(\[-5, -1, 0\])

Yes.

### md:member(2, \[-5, -1, 0\])

No.

### md:join(\[`all([1, 3, 8])`, `one(2)`\], ?Q)

- md:join(\[`all([1, 3, 8])`, `one(2)`\], \[1, 3, 8, 2\])

### md:append(\[1, 3, 8\], \[2\], ?O3)

- md:append(\[1, 3, 8\], \[2\], \[1, 3, 8, 2\])

### md:append(\[3, 8\], \[2\], ?P3)

- md:append(\[3, 8\], \[2\], \[3, 8, 2\])

### md:in(3, \[1, 3, 8\])

Yes.

### md:member(3, \[1, 3, 8\])

Yes.

### md:member(3, \[3, 8\])

Yes.

### md:in(4, \[1, 3, 8\])

No.

### md:member(4, \[1, 3, 8\])

No.

### md:member(4, \[3, 8\])

No.

### md:in(8, \[11, 5, 2\])

No.

### md:member(8, \[11, 5, 2\])

No.

### md:in(0, \[-5, -1, 0\])

Yes.

### md:member(0, \[-5, -1, 0\])

Yes.

### md:in(5, \[1, 3, 8\])

No.

### md:member(5, \[1, 3, 8\])

No.

### md:member(5, \[3, 8\])

No.

### md:in(9, \[11, 5, 2\])

No.

### md:member(9, \[11, 5, 2\])

No.

### md:in(-1, \[-5, -1, 0\])

Yes.

### md:member(-1, \[-5, -1, 0\])

Yes.

### md:in(6, \[1, 3, 8\])

No.

### md:member(6, \[1, 3, 8\])

No.

### md:member(6, \[3, 8\])

No.

### md:in(10, \[11, 5, 2\])

No.

### md:member(10, \[11, 5, 2\])

No.

### md:in(-2, \[-5, -1, 0\])

No.

### md:member(-2, \[-5, -1, 0\])

No.

### md:join(\[`all([1, 3, 8])`, `one(6)`\], ?Q)

- md:join(\[`all([1, 3, 8])`, `one(6)`\], \[1, 3, 8, 6\])

### md:append(\[1, 3, 8\], \[6\], ?Q3)

- md:append(\[1, 3, 8\], \[6\], \[1, 3, 8, 6\])

### md:append(\[3, 8\], \[6\], ?R3)

- md:append(\[3, 8\], \[6\], \[3, 8, 6\])

### md:in(7, \[1, 3, 8\])

No.

### md:member(7, \[1, 3, 8\])

No.

### md:member(7, \[3, 8\])

No.

### md:in(11, \[11, 5, 2\])

Yes.

### md:member(11, \[11, 5, 2\])

Yes.

### md:in(8, \[1, 3, 8\])

Yes.

### md:member(8, \[1, 3, 8\])

Yes.

### md:member(8, \[3, 8\])

Yes.

### md:in(1, \[1, 4, 2\])

Yes.

### md:list(\[1, 4, 2\])

Yes.

### md:member(1, \[1, 4, 2\])

Yes.

### md:member(1, \[4, 2\])

No.

### md:member(1, \[2\])

No.

### md:in(2, \[1, 4, 2\])

Yes.

### md:member(2, \[1, 4, 2\])

Yes.

### md:member(2, \[4, 2\])

Yes.

### md:member(2, \[2\])

Yes.

### md:in(3, \[1, 4, 2\])

No.

### md:member(3, \[1, 4, 2\])

No.

### md:member(3, \[4, 2\])

No.

### md:member(3, \[2\])

No.

### md:in(7, \[5, 6, 2\])

No.

### md:list(\[5, 6, 2\])

Yes.

### md:member(7, \[5, 6, 2\])

No.

### md:member(7, \[6, 2\])

No.

### md:in(1, \[1, -2, 0\])

Yes.

### md:list(\[1, -2, 0\])

Yes.

### md:member(1, \[1, -2, 0\])

Yes.

### md:in(4, \[1, 4, 2\])

Yes.

### md:member(4, \[1, 4, 2\])

Yes.

### md:member(4, \[4, 2\])

Yes.

### md:in(5, \[1, 4, 2\])

No.

### md:member(5, \[1, 4, 2\])

No.

### md:member(5, \[4, 2\])

No.

### md:in(9, \[5, 6, 2\])

No.

### md:member(9, \[5, 6, 2\])

No.

### md:in(-1, \[1, -2, 0\])

No.

### md:member(-1, \[1, -2, 0\])

No.

### md:member(-1, \[-2, 0\])

No.

### md:join(\[`all([1, 4, 2])`, `one(5)`\], ?Q)

- md:join(\[`all([1, 4, 2])`, `one(5)`\], \[1, 4, 2, 5\])

### md:append(\[1, 4, 2\], \[5\], ?S3)

- md:append(\[1, 4, 2\], \[5\], \[1, 4, 2, 5\])

### md:append(\[4, 2\], \[5\], ?T3)

- md:append(\[4, 2\], \[5\], \[4, 2, 5\])

### md:append(\[2\], \[5\], ?U3)

- md:append(\[2\], \[5\], \[2, 5\])

### md:in(6, \[1, 4, 2\])

No.

### md:member(6, \[1, 4, 2\])

No.

### md:member(6, \[4, 2\])

No.

### md:in(10, \[5, 6, 2\])

No.

### md:member(10, \[5, 6, 2\])

No.

### md:in(-2, \[1, -2, 0\])

Yes.

### md:member(-2, \[1, -2, 0\])

Yes.

### md:in(7, \[1, 4, 2\])

No.

### md:member(7, \[1, 4, 2\])

No.

### md:member(7, \[4, 2\])

No.

### md:in(11, \[5, 6, 2\])

No.

### md:member(11, \[5, 6, 2\])

No.

### md:in(-3, \[1, -2, 0\])

No.

### md:member(-3, \[1, -2, 0\])

No.

### md:join(\[`all([1, 4, 2])`, `one(7)`\], ?Q)

- md:join(\[`all([1, 4, 2])`, `one(7)`\], \[1, 4, 2, 7\])

### md:append(\[1, 4, 2\], \[7\], ?V3)

- md:append(\[1, 4, 2\], \[7\], \[1, 4, 2, 7\])

### md:append(\[4, 2\], \[7\], ?W3)

- md:append(\[4, 2\], \[7\], \[4, 2, 7\])

### md:append(\[2\], \[7\], ?X3)

- md:append(\[2\], \[7\], \[2, 7\])

### md:in(8, \[1, 4, 2\])

No.

### md:member(8, \[1, 4, 2\])

No.

### md:member(8, \[4, 2\])

No.

### md:in(12, \[5, 6, 2\])

No.

### md:member(12, \[5, 6, 2\])

No.

### md:member(12, \[6, 2\])

No.

### md:in(-4, \[1, -2, 0\])

No.

### md:member(-4, \[1, -2, 0\])

No.

### md:join(\[`all([1, 4, 2])`, `one(8)`\], ?Q)

- md:join(\[`all([1, 4, 2])`, `one(8)`\], \[1, 4, 2, 8\])

### md:append(\[1, 4, 2\], \[8\], ?Y3)

- md:append(\[1, 4, 2\], \[8\], \[1, 4, 2, 8\])

### md:append(\[4, 2\], \[8\], ?Z3)

- md:append(\[4, 2\], \[8\], \[4, 2, 8\])

### md:append(\[2\], \[8\], ?A4)

- md:append(\[2\], \[8\], \[2, 8\])

### md:in(1, \[1, 4, 6\])

Yes.

### md:list(\[1, 4, 6\])

Yes.

### md:member(1, \[1, 4, 6\])

Yes.

### md:member(1, \[4, 6\])

No.

### md:in(2, \[1, 4, 6\])

No.

### md:member(2, \[1, 4, 6\])

No.

### md:member(2, \[4, 6\])

No.

### md:in(6, \[9, 6, 2\])

Yes.

### md:list(\[9, 6, 2\])

Yes.

### md:member(6, \[9, 6, 2\])

Yes.

### md:in(3, \[1, 4, 6\])

No.

### md:member(3, \[1, 4, 6\])

No.

### md:member(3, \[4, 6\])

No.

### md:in(7, \[9, 6, 2\])

No.

### md:member(7, \[9, 6, 2\])

No.

### md:in(1, \[-3, -2, 0\])

No.

### md:list(\[-3, -2, 0\])

Yes.

### md:member(1, \[-3, -2, 0\])

No.

### md:join(\[`all([1, 4, 6])`, `one(3)`\], ?Q)

- md:join(\[`all([1, 4, 6])`, `one(3)`\], \[1, 4, 6, 3\])

### md:append(\[1, 4, 6\], \[3\], ?B4)

- md:append(\[1, 4, 6\], \[3\], \[1, 4, 6, 3\])

### md:append(\[4, 6\], \[3\], ?C4)

- md:append(\[4, 6\], \[3\], \[4, 6, 3\])

### md:append(\[6\], \[3\], ?D4)

- md:append(\[6\], \[3\], \[6, 3\])

### md:in(4, \[1, 4, 6\])

Yes.

### md:member(4, \[1, 4, 6\])

Yes.

### md:member(4, \[4, 6\])

Yes.

### md:in(5, \[1, 4, 6\])

No.

### md:member(5, \[1, 4, 6\])

No.

### md:member(5, \[4, 6\])

No.

### md:in(9, \[9, 6, 2\])

Yes.

### md:member(9, \[9, 6, 2\])

Yes.

### md:in(6, \[1, 4, 6\])

Yes.

### md:member(6, \[1, 4, 6\])

Yes.

### md:member(6, \[4, 6\])

Yes.

### md:in(7, \[1, 4, 6\])

No.

### md:member(7, \[1, 4, 6\])

No.

### md:member(7, \[4, 6\])

No.

### md:in(11, \[9, 6, 2\])

No.

### md:member(11, \[9, 6, 2\])

No.

### md:in(-3, \[-3, -2, 0\])

Yes.

### md:member(-3, \[-3, -2, 0\])

Yes.

### md:in(8, \[1, 4, 6\])

No.

### md:member(8, \[1, 4, 6\])

No.

### md:member(8, \[4, 6\])

No.

### md:in(12, \[9, 6, 2\])

No.

### md:member(12, \[9, 6, 2\])

No.

### md:in(-4, \[-3, -2, 0\])

No.

### md:member(-4, \[-3, -2, 0\])

No.

### md:join(\[`all([1, 4, 6])`, `one(8)`\], ?Q)

- md:join(\[`all([1, 4, 6])`, `one(8)`\], \[1, 4, 6, 8\])

### md:append(\[1, 4, 6\], \[8\], ?E4)

- md:append(\[1, 4, 6\], \[8\], \[1, 4, 6, 8\])

### md:append(\[4, 6\], \[8\], ?F4)

- md:append(\[4, 6\], \[8\], \[4, 6, 8\])

### md:in(1, \[1, 4, 7\])

Yes.

### md:list(\[1, 4, 7\])

Yes.

### md:member(1, \[1, 4, 7\])

Yes.

### md:member(1, \[4, 7\])

No.

### md:in(2, \[1, 4, 7\])

No.

### md:member(2, \[1, 4, 7\])

No.

### md:member(2, \[4, 7\])

No.

### md:in(6, \[10, 6, 2\])

Yes.

### md:list(\[10, 6, 2\])

Yes.

### md:member(6, \[10, 6, 2\])

Yes.

### md:in(3, \[1, 4, 7\])

No.

### md:member(3, \[1, 4, 7\])

No.

### md:member(3, \[4, 7\])

No.

### md:in(7, \[10, 6, 2\])

No.

### md:member(7, \[10, 6, 2\])

No.

### md:in(1, \[-4, -2, 0\])

No.

### md:list(\[-4, -2, 0\])

Yes.

### md:member(1, \[-4, -2, 0\])

No.

### md:join(\[`all([1, 4, 7])`, `one(3)`\], ?Q)

- md:join(\[`all([1, 4, 7])`, `one(3)`\], \[1, 4, 7, 3\])

### md:append(\[1, 4, 7\], \[3\], ?G4)

- md:append(\[1, 4, 7\], \[3\], \[1, 4, 7, 3\])

### md:append(\[4, 7\], \[3\], ?H4)

- md:append(\[4, 7\], \[3\], \[4, 7, 3\])

### md:append(\[7\], \[3\], ?I4)

- md:append(\[7\], \[3\], \[7, 3\])

### md:in(4, \[1, 4, 7\])

Yes.

### md:member(4, \[1, 4, 7\])

Yes.

### md:member(4, \[4, 7\])

Yes.

### md:in(5, \[1, 4, 7\])

No.

### md:member(5, \[1, 4, 7\])

No.

### md:member(5, \[4, 7\])

No.

### md:in(9, \[10, 6, 2\])

No.

### md:member(9, \[10, 6, 2\])

No.

### md:in(-1, \[-4, -2, 0\])

No.

### md:member(-1, \[-4, -2, 0\])

No.

### md:join(\[`all([1, 4, 7])`, `one(5)`\], ?Q)

- md:join(\[`all([1, 4, 7])`, `one(5)`\], \[1, 4, 7, 5\])

### md:append(\[1, 4, 7\], \[5\], ?J4)

- md:append(\[1, 4, 7\], \[5\], \[1, 4, 7, 5\])

### md:append(\[4, 7\], \[5\], ?K4)

- md:append(\[4, 7\], \[5\], \[4, 7, 5\])

### md:in(6, \[1, 4, 7\])

No.

### md:member(6, \[1, 4, 7\])

No.

### md:member(6, \[4, 7\])

No.

### md:in(10, \[10, 6, 2\])

Yes.

### md:member(10, \[10, 6, 2\])

Yes.

### md:in(7, \[1, 4, 7\])

Yes.

### md:member(7, \[1, 4, 7\])

Yes.

### md:member(7, \[4, 7\])

Yes.

### md:in(8, \[1, 4, 7\])

No.

### md:member(8, \[1, 4, 7\])

No.

### md:member(8, \[4, 7\])

No.

### md:in(12, \[10, 6, 2\])

No.

### md:member(12, \[10, 6, 2\])

No.

### md:in(-4, \[-4, -2, 0\])

Yes.

### md:member(-4, \[-4, -2, 0\])

Yes.

### md:in(1, \[1, 4, 8\])

Yes.

### md:list(\[1, 4, 8\])

Yes.

### md:member(1, \[1, 4, 8\])

Yes.

### md:member(1, \[4, 8\])

No.

### md:in(2, \[1, 4, 8\])

No.

### md:member(2, \[1, 4, 8\])

No.

### md:member(2, \[4, 8\])

No.

### md:in(6, \[11, 6, 2\])

Yes.

### md:list(\[11, 6, 2\])

Yes.

### md:member(6, \[11, 6, 2\])

Yes.

### md:in(3, \[1, 4, 8\])

No.

### md:member(3, \[1, 4, 8\])

No.

### md:member(3, \[4, 8\])

No.

### md:in(7, \[11, 6, 2\])

No.

### md:member(7, \[11, 6, 2\])

No.

### md:in(1, \[-5, -2, 0\])

No.

### md:list(\[-5, -2, 0\])

Yes.

### md:member(1, \[-5, -2, 0\])

No.

### md:join(\[`all([1, 4, 8])`, `one(3)`\], ?Q)

- md:join(\[`all([1, 4, 8])`, `one(3)`\], \[1, 4, 8, 3\])

### md:append(\[1, 4, 8\], \[3\], ?L4)

- md:append(\[1, 4, 8\], \[3\], \[1, 4, 8, 3\])

### md:append(\[4, 8\], \[3\], ?M4)

- md:append(\[4, 8\], \[3\], \[4, 8, 3\])

### md:append(\[8\], \[3\], ?N4)

- md:append(\[8\], \[3\], \[8, 3\])

### md:in(4, \[1, 4, 8\])

Yes.

### md:member(4, \[1, 4, 8\])

Yes.

### md:member(4, \[4, 8\])

Yes.

### md:in(5, \[1, 4, 8\])

No.

### md:member(5, \[1, 4, 8\])

No.

### md:member(5, \[4, 8\])

No.

### md:in(9, \[11, 6, 2\])

No.

### md:member(9, \[11, 6, 2\])

No.

### md:in(-1, \[-5, -2, 0\])

No.

### md:member(-1, \[-5, -2, 0\])

No.

### md:join(\[`all([1, 4, 8])`, `one(5)`\], ?Q)

- md:join(\[`all([1, 4, 8])`, `one(5)`\], \[1, 4, 8, 5\])

### md:append(\[1, 4, 8\], \[5\], ?O4)

- md:append(\[1, 4, 8\], \[5\], \[1, 4, 8, 5\])

### md:append(\[4, 8\], \[5\], ?P4)

- md:append(\[4, 8\], \[5\], \[4, 8, 5\])

### md:in(6, \[1, 4, 8\])

No.

### md:member(6, \[1, 4, 8\])

No.

### md:member(6, \[4, 8\])

No.

### md:in(10, \[11, 6, 2\])

No.

### md:member(10, \[11, 6, 2\])

No.

### md:in(-2, \[-5, -2, 0\])

Yes.

### md:member(-2, \[-5, -2, 0\])

Yes.

### md:in(7, \[1, 4, 8\])

No.

### md:member(7, \[1, 4, 8\])

No.

### md:member(7, \[4, 8\])

No.

### md:in(11, \[11, 6, 2\])

Yes.

### md:member(11, \[11, 6, 2\])

Yes.

### md:in(8, \[1, 4, 8\])

Yes.

### md:member(8, \[1, 4, 8\])

Yes.

### md:member(8, \[4, 8\])

Yes.

### md:in(1, \[1, 5, 2\])

Yes.

### md:list(\[1, 5, 2\])

Yes.

### md:member(1, \[1, 5, 2\])

Yes.

### md:member(1, \[5, 2\])

No.

### md:in(2, \[1, 5, 2\])

Yes.

### md:member(2, \[1, 5, 2\])

Yes.

### md:member(2, \[5, 2\])

Yes.

### md:in(3, \[1, 5, 2\])

No.

### md:member(3, \[1, 5, 2\])

No.

### md:member(3, \[5, 2\])

No.

### md:in(7, \[5, 7, 2\])

Yes.

### md:list(\[5, 7, 2\])

Yes.

### md:member(7, \[5, 7, 2\])

Yes.

### md:in(4, \[1, 5, 2\])

No.

### md:member(4, \[1, 5, 2\])

No.

### md:member(4, \[5, 2\])

No.

### md:in(8, \[5, 7, 2\])

No.

### md:member(8, \[5, 7, 2\])

No.

### md:member(8, \[7, 2\])

No.

### md:in(0, \[1, -3, 0\])

Yes.

### md:list(\[1, -3, 0\])

Yes.

### md:member(0, \[1, -3, 0\])

Yes.

### md:in(5, \[1, 5, 2\])

Yes.

### md:member(5, \[1, 5, 2\])

Yes.

### md:in(6, \[1, 5, 2\])

No.

### md:member(6, \[1, 5, 2\])

No.

### md:in(10, \[5, 7, 2\])

No.

### md:member(10, \[5, 7, 2\])

No.

### md:in(-2, \[1, -3, 0\])

No.

### md:member(-2, \[1, -3, 0\])

No.

### md:member(-2, \[-3, 0\])

No.

### md:join(\[`all([1, 5, 2])`, `one(6)`\], ?Q)

- md:join(\[`all([1, 5, 2])`, `one(6)`\], \[1, 5, 2, 6\])

### md:append(\[1, 5, 2\], \[6\], ?Q4)

- md:append(\[1, 5, 2\], \[6\], \[1, 5, 2, 6\])

### md:append(\[5, 2\], \[6\], ?R4)

- md:append(\[5, 2\], \[6\], \[5, 2, 6\])

### md:append(\[2\], \[6\], ?S4)

- md:append(\[2\], \[6\], \[2, 6\])

### md:in(7, \[1, 5, 2\])

No.

### md:member(7, \[1, 5, 2\])

No.

### md:in(11, \[5, 7, 2\])

No.

### md:member(11, \[5, 7, 2\])

No.

### md:in(-3, \[1, -3, 0\])

Yes.

### md:member(-3, \[1, -3, 0\])

Yes.

### md:in(8, \[1, 5, 2\])

No.

### md:member(8, \[1, 5, 2\])

No.

### md:in(12, \[5, 7, 2\])

No.

### md:member(12, \[5, 7, 2\])

No.

### md:member(12, \[7, 2\])

No.

### md:in(-4, \[1, -3, 0\])

No.

### md:member(-4, \[1, -3, 0\])

No.

### md:join(\[`all([1, 5, 2])`, `one(8)`\], ?Q)

- md:join(\[`all([1, 5, 2])`, `one(8)`\], \[1, 5, 2, 8\])

### md:append(\[1, 5, 2\], \[8\], ?T4)

- md:append(\[1, 5, 2\], \[8\], \[1, 5, 2, 8\])

### md:append(\[5, 2\], \[8\], ?U4)

- md:append(\[5, 2\], \[8\], \[5, 2, 8\])

### md:in(1, \[1, 5, 7\])

Yes.

### md:list(\[1, 5, 7\])

Yes.

### md:member(1, \[1, 5, 7\])

Yes.

### md:member(1, \[5, 7\])

No.

### md:in(2, \[1, 5, 7\])

No.

### md:member(2, \[1, 5, 7\])

No.

### md:member(2, \[5, 7\])

No.

### md:in(6, \[10, 7, 2\])

No.

### md:list(\[10, 7, 2\])

Yes.

### md:member(6, \[10, 7, 2\])

No.

### md:in(2, \[-4, -3, 0\])

No.

### md:list(\[-4, -3, 0\])

Yes.

### md:member(2, \[-4, -3, 0\])

No.

### md:member(2, \[-3, 0\])

No.

### md:join(\[`all([1, 5, 7])`, `one(2)`\], ?Q)

- md:join(\[`all([1, 5, 7])`, `one(2)`\], \[1, 5, 7, 2\])

### md:append(\[1, 5, 7\], \[2\], ?V4)

- md:append(\[1, 5, 7\], \[2\], \[1, 5, 7, 2\])

### md:append(\[5, 7\], \[2\], ?W4)

- md:append(\[5, 7\], \[2\], \[5, 7, 2\])

### md:in(3, \[1, 5, 7\])

No.

### md:member(3, \[1, 5, 7\])

No.

### md:member(3, \[5, 7\])

No.

### md:in(7, \[10, 7, 2\])

Yes.

### md:member(7, \[10, 7, 2\])

Yes.

### md:in(4, \[1, 5, 7\])

No.

### md:member(4, \[1, 5, 7\])

No.

### md:member(4, \[5, 7\])

No.

### md:in(8, \[10, 7, 2\])

No.

### md:member(8, \[10, 7, 2\])

No.

### md:in(0, \[-4, -3, 0\])

Yes.

### md:member(0, \[-4, -3, 0\])

Yes.

### md:in(5, \[1, 5, 7\])

Yes.

### md:member(5, \[1, 5, 7\])

Yes.

### md:member(5, \[5, 7\])

Yes.

### md:in(6, \[1, 5, 7\])

No.

### md:member(6, \[1, 5, 7\])

No.

### md:member(6, \[5, 7\])

No.

### md:in(10, \[10, 7, 2\])

Yes.

### md:member(10, \[10, 7, 2\])

Yes.

### md:in(7, \[1, 5, 7\])

Yes.

### md:member(7, \[1, 5, 7\])

Yes.

### md:member(7, \[5, 7\])

Yes.

### md:in(8, \[1, 5, 7\])

No.

### md:member(8, \[1, 5, 7\])

No.

### md:member(8, \[5, 7\])

No.

### md:in(12, \[10, 7, 2\])

No.

### md:member(12, \[10, 7, 2\])

No.

### md:in(-4, \[-4, -3, 0\])

Yes.

### md:member(-4, \[-4, -3, 0\])

Yes.

### md:in(1, \[1, 5, 8\])

Yes.

### md:list(\[1, 5, 8\])

Yes.

### md:member(1, \[1, 5, 8\])

Yes.

### md:member(1, \[5, 8\])

No.

### md:in(2, \[1, 5, 8\])

No.

### md:member(2, \[1, 5, 8\])

No.

### md:member(2, \[5, 8\])

No.

### md:in(6, \[11, 7, 2\])

No.

### md:list(\[11, 7, 2\])

Yes.

### md:member(6, \[11, 7, 2\])

No.

### md:in(2, \[-5, -3, 0\])

No.

### md:list(\[-5, -3, 0\])

Yes.

### md:member(2, \[-5, -3, 0\])

No.

### md:join(\[`all([1, 5, 8])`, `one(2)`\], ?Q)

- md:join(\[`all([1, 5, 8])`, `one(2)`\], \[1, 5, 8, 2\])

### md:append(\[1, 5, 8\], \[2\], ?X4)

- md:append(\[1, 5, 8\], \[2\], \[1, 5, 8, 2\])

### md:append(\[5, 8\], \[2\], ?Y4)

- md:append(\[5, 8\], \[2\], \[5, 8, 2\])

### md:in(3, \[1, 5, 8\])

No.

### md:member(3, \[1, 5, 8\])

No.

### md:member(3, \[5, 8\])

No.

### md:in(7, \[11, 7, 2\])

Yes.

### md:member(7, \[11, 7, 2\])

Yes.

### md:in(4, \[1, 5, 8\])

No.

### md:member(4, \[1, 5, 8\])

No.

### md:member(4, \[5, 8\])

No.

### md:in(8, \[11, 7, 2\])

No.

### md:member(8, \[11, 7, 2\])

No.

### md:in(0, \[-5, -3, 0\])

Yes.

### md:member(0, \[-5, -3, 0\])

Yes.

### md:in(5, \[1, 5, 8\])

Yes.

### md:member(5, \[1, 5, 8\])

Yes.

### md:member(5, \[5, 8\])

Yes.

### md:in(6, \[1, 5, 8\])

No.

### md:member(6, \[1, 5, 8\])

No.

### md:member(6, \[5, 8\])

No.

### md:in(10, \[11, 7, 2\])

No.

### md:member(10, \[11, 7, 2\])

No.

### md:in(-2, \[-5, -3, 0\])

No.

### md:member(-2, \[-5, -3, 0\])

No.

### md:join(\[`all([1, 5, 8])`, `one(6)`\], ?Q)

- md:join(\[`all([1, 5, 8])`, `one(6)`\], \[1, 5, 8, 6\])

### md:append(\[1, 5, 8\], \[6\], ?Z4)

- md:append(\[1, 5, 8\], \[6\], \[1, 5, 8, 6\])

### md:append(\[5, 8\], \[6\], ?A5)

- md:append(\[5, 8\], \[6\], \[5, 8, 6\])

### md:in(7, \[1, 5, 8\])

No.

### md:member(7, \[1, 5, 8\])

No.

### md:member(7, \[5, 8\])

No.

### md:in(11, \[11, 7, 2\])

Yes.

### md:member(11, \[11, 7, 2\])

Yes.

### md:in(8, \[1, 5, 8\])

Yes.

### md:member(8, \[1, 5, 8\])

Yes.

### md:member(8, \[5, 8\])

Yes.

### md:in(1, \[1, 6, 2\])

Yes.

### md:list(\[1, 6, 2\])

Yes.

### md:member(1, \[1, 6, 2\])

Yes.

### md:member(1, \[6, 2\])

No.

### md:in(2, \[1, 6, 2\])

Yes.

### md:member(2, \[1, 6, 2\])

Yes.

### md:member(2, \[6, 2\])

Yes.

### md:in(3, \[1, 6, 2\])

No.

### md:member(3, \[1, 6, 2\])

No.

### md:member(3, \[6, 2\])

No.

### md:in(7, \[5, 8, 2\])

No.

### md:list(\[5, 8, 2\])

Yes.

### md:member(7, \[5, 8, 2\])

No.

### md:in(1, \[1, -4, 0\])

Yes.

### md:list(\[1, -4, 0\])

Yes.

### md:member(1, \[1, -4, 0\])

Yes.

### md:in(4, \[1, 6, 2\])

No.

### md:member(4, \[1, 6, 2\])

No.

### md:member(4, \[6, 2\])

No.

### md:in(8, \[5, 8, 2\])

Yes.

### md:member(8, \[5, 8, 2\])

Yes.

### md:in(5, \[1, 6, 2\])

No.

### md:member(5, \[1, 6, 2\])

No.

### md:in(9, \[5, 8, 2\])

No.

### md:member(9, \[5, 8, 2\])

No.

### md:member(9, \[8, 2\])

No.

### md:in(-1, \[1, -4, 0\])

No.

### md:member(-1, \[1, -4, 0\])

No.

### md:join(\[`all([1, 6, 2])`, `one(5)`\], ?Q)

- md:join(\[`all([1, 6, 2])`, `one(5)`\], \[1, 6, 2, 5\])

### md:append(\[1, 6, 2\], \[5\], ?B5)

- md:append(\[1, 6, 2\], \[5\], \[1, 6, 2, 5\])

### md:append(\[6, 2\], \[5\], ?C5)

- md:append(\[6, 2\], \[5\], \[6, 2, 5\])

### md:in(6, \[1, 6, 2\])

Yes.

### md:member(6, \[1, 6, 2\])

Yes.

### md:in(7, \[1, 6, 2\])

No.

### md:member(7, \[1, 6, 2\])

No.

### md:in(11, \[5, 8, 2\])

No.

### md:member(11, \[5, 8, 2\])

No.

### md:in(-3, \[1, -4, 0\])

No.

### md:member(-3, \[1, -4, 0\])

No.

### md:member(-3, \[-4, 0\])

No.

### md:join(\[`all([1, 6, 2])`, `one(7)`\], ?Q)

- md:join(\[`all([1, 6, 2])`, `one(7)`\], \[1, 6, 2, 7\])

### md:append(\[1, 6, 2\], \[7\], ?D5)

- md:append(\[1, 6, 2\], \[7\], \[1, 6, 2, 7\])

### md:append(\[6, 2\], \[7\], ?E5)

- md:append(\[6, 2\], \[7\], \[6, 2, 7\])

### md:in(8, \[1, 6, 2\])

No.

### md:member(8, \[1, 6, 2\])

No.

### md:in(12, \[5, 8, 2\])

No.

### md:member(12, \[5, 8, 2\])

No.

### md:member(12, \[8, 2\])

No.

### md:in(-4, \[1, -4, 0\])

Yes.

### md:member(-4, \[1, -4, 0\])

Yes.

### md:in(1, \[1, 6, 4\])

Yes.

### md:list(\[1, 6, 4\])

Yes.

### md:member(1, \[1, 6, 4\])

Yes.

### md:member(1, \[6, 4\])

No.

### md:in(2, \[1, 6, 4\])

No.

### md:member(2, \[1, 6, 4\])

No.

### md:member(2, \[6, 4\])

No.

### md:in(6, \[7, 8, 2\])

No.

### md:list(\[7, 8, 2\])

Yes.

### md:member(6, \[7, 8, 2\])

No.

### md:in(2, \[-1, -4, 0\])

No.

### md:list(\[-1, -4, 0\])

Yes.

### md:member(2, \[-1, -4, 0\])

No.

### md:member(2, \[-4, 0\])

No.

### md:join(\[`all([1, 6, 4])`, `one(2)`\], ?Q)

- md:join(\[`all([1, 6, 4])`, `one(2)`\], \[1, 6, 4, 2\])

### md:append(\[1, 6, 4\], \[2\], ?F5)

- md:append(\[1, 6, 4\], \[2\], \[1, 6, 4, 2\])

### md:append(\[6, 4\], \[2\], ?G5)

- md:append(\[6, 4\], \[2\], \[6, 4, 2\])

### md:in(3, \[1, 6, 4\])

No.

### md:member(3, \[1, 6, 4\])

No.

### md:member(3, \[6, 4\])

No.

### md:in(7, \[7, 8, 2\])

Yes.

### md:member(7, \[7, 8, 2\])

Yes.

### md:in(4, \[1, 6, 4\])

Yes.

### md:member(4, \[1, 6, 4\])

Yes.

### md:member(4, \[6, 4\])

Yes.

### md:in(5, \[1, 6, 4\])

No.

### md:member(5, \[1, 6, 4\])

No.

### md:member(5, \[6, 4\])

No.

### md:in(9, \[7, 8, 2\])

No.

### md:member(9, \[7, 8, 2\])

No.

### md:in(-1, \[-1, -4, 0\])

Yes.

### md:member(-1, \[-1, -4, 0\])

Yes.

### md:in(6, \[1, 6, 4\])

Yes.

### md:member(6, \[1, 6, 4\])

Yes.

### md:member(6, \[6, 4\])

Yes.

### md:in(7, \[1, 6, 4\])

No.

### md:member(7, \[1, 6, 4\])

No.

### md:member(7, \[6, 4\])

No.

### md:in(11, \[7, 8, 2\])

No.

### md:member(11, \[7, 8, 2\])

No.

### md:in(-3, \[-1, -4, 0\])

No.

### md:member(-3, \[-1, -4, 0\])

No.

### md:join(\[`all([1, 6, 4])`, `one(7)`\], ?Q)

- md:join(\[`all([1, 6, 4])`, `one(7)`\], \[1, 6, 4, 7\])

### md:append(\[1, 6, 4\], \[7\], ?H5)

- md:append(\[1, 6, 4\], \[7\], \[1, 6, 4, 7\])

### md:append(\[6, 4\], \[7\], ?I5)

- md:append(\[6, 4\], \[7\], \[6, 4, 7\])

### md:in(8, \[1, 6, 4\])

No.

### md:member(8, \[1, 6, 4\])

No.

### md:member(8, \[6, 4\])

No.

### md:in(12, \[7, 8, 2\])

No.

### md:member(12, \[7, 8, 2\])

No.

### md:in(-4, \[-1, -4, 0\])

Yes.

### md:member(-4, \[-1, -4, 0\])

Yes.

### md:in(1, \[1, 6, 8\])

Yes.

### md:list(\[1, 6, 8\])

Yes.

### md:member(1, \[1, 6, 8\])

Yes.

### md:member(1, \[6, 8\])

No.

### md:in(2, \[1, 6, 8\])

No.

### md:member(2, \[1, 6, 8\])

No.

### md:member(2, \[6, 8\])

No.

### md:in(6, \[11, 8, 2\])

No.

### md:list(\[11, 8, 2\])

Yes.

### md:member(6, \[11, 8, 2\])

No.

### md:in(2, \[-5, -4, 0\])

No.

### md:list(\[-5, -4, 0\])

Yes.

### md:member(2, \[-5, -4, 0\])

No.

### md:join(\[`all([1, 6, 8])`, `one(2)`\], ?Q)

- md:join(\[`all([1, 6, 8])`, `one(2)`\], \[1, 6, 8, 2\])

### md:append(\[1, 6, 8\], \[2\], ?J5)

- md:append(\[1, 6, 8\], \[2\], \[1, 6, 8, 2\])

### md:append(\[6, 8\], \[2\], ?K5)

- md:append(\[6, 8\], \[2\], \[6, 8, 2\])

### md:in(3, \[1, 6, 8\])

No.

### md:member(3, \[1, 6, 8\])

No.

### md:member(3, \[6, 8\])

No.

### md:in(7, \[11, 8, 2\])

No.

### md:member(7, \[11, 8, 2\])

No.

### md:in(1, \[-5, -4, 0\])

No.

### md:member(1, \[-5, -4, 0\])

No.

### md:join(\[`all([1, 6, 8])`, `one(3)`\], ?Q)

- md:join(\[`all([1, 6, 8])`, `one(3)`\], \[1, 6, 8, 3\])

### md:append(\[1, 6, 8\], \[3\], ?L5)

- md:append(\[1, 6, 8\], \[3\], \[1, 6, 8, 3\])

### md:append(\[6, 8\], \[3\], ?M5)

- md:append(\[6, 8\], \[3\], \[6, 8, 3\])

### md:in(4, \[1, 6, 8\])

No.

### md:member(4, \[1, 6, 8\])

No.

### md:member(4, \[6, 8\])

No.

### md:in(8, \[11, 8, 2\])

Yes.

### md:member(8, \[11, 8, 2\])

Yes.

### md:in(5, \[1, 6, 8\])

No.

### md:member(5, \[1, 6, 8\])

No.

### md:member(5, \[6, 8\])

No.

### md:in(9, \[11, 8, 2\])

No.

### md:member(9, \[11, 8, 2\])

No.

### md:in(-1, \[-5, -4, 0\])

No.

### md:member(-1, \[-5, -4, 0\])

No.

### md:join(\[`all([1, 6, 8])`, `one(5)`\], ?Q)

- md:join(\[`all([1, 6, 8])`, `one(5)`\], \[1, 6, 8, 5\])

### md:append(\[1, 6, 8\], \[5\], ?N5)

- md:append(\[1, 6, 8\], \[5\], \[1, 6, 8, 5\])

### md:append(\[6, 8\], \[5\], ?O5)

- md:append(\[6, 8\], \[5\], \[6, 8, 5\])

### md:in(6, \[1, 6, 8\])

Yes.

### md:member(6, \[1, 6, 8\])

Yes.

### md:member(6, \[6, 8\])

Yes.

### md:in(7, \[1, 6, 8\])

No.

### md:member(7, \[1, 6, 8\])

No.

### md:member(7, \[6, 8\])

No.

### md:in(11, \[11, 8, 2\])

Yes.

### md:member(11, \[11, 8, 2\])

Yes.

### md:in(8, \[1, 6, 8\])

Yes.

### md:member(8, \[1, 6, 8\])

Yes.

### md:member(8, \[6, 8\])

Yes.

### md:in(1, \[1, 7, 2\])

Yes.

### md:list(\[1, 7, 2\])

Yes.

### md:member(1, \[1, 7, 2\])

Yes.

### md:member(1, \[7, 2\])

No.

### md:in(2, \[1, 7, 2\])

Yes.

### md:member(2, \[1, 7, 2\])

Yes.

### md:member(2, \[7, 2\])

Yes.

### md:in(3, \[1, 7, 2\])

No.

### md:member(3, \[1, 7, 2\])

No.

### md:member(3, \[7, 2\])

No.

### md:in(7, \[5, 9, 2\])

No.

### md:list(\[5, 9, 2\])

Yes.

### md:member(7, \[5, 9, 2\])

No.

### md:in(1, \[1, -5, 0\])

Yes.

### md:list(\[1, -5, 0\])

Yes.

### md:member(1, \[1, -5, 0\])

Yes.

### md:in(4, \[1, 7, 2\])

No.

### md:member(4, \[1, 7, 2\])

No.

### md:member(4, \[7, 2\])

No.

### md:in(8, \[5, 9, 2\])

No.

### md:member(8, \[5, 9, 2\])

No.

### md:in(0, \[1, -5, 0\])

Yes.

### md:member(0, \[1, -5, 0\])

Yes.

### md:in(5, \[1, 7, 2\])

No.

### md:member(5, \[1, 7, 2\])

No.

### md:in(9, \[5, 9, 2\])

Yes.

### md:member(9, \[5, 9, 2\])

Yes.

### md:in(6, \[1, 7, 2\])

No.

### md:member(6, \[1, 7, 2\])

No.

### md:in(10, \[5, 9, 2\])

No.

### md:member(10, \[5, 9, 2\])

No.

### md:member(10, \[9, 2\])

No.

### md:in(-2, \[1, -5, 0\])

No.

### md:member(-2, \[1, -5, 0\])

No.

### md:join(\[`all([1, 7, 2])`, `one(6)`\], ?Q)

- md:join(\[`all([1, 7, 2])`, `one(6)`\], \[1, 7, 2, 6\])

### md:append(\[1, 7, 2\], \[6\], ?P5)

- md:append(\[1, 7, 2\], \[6\], \[1, 7, 2, 6\])

### md:append(\[7, 2\], \[6\], ?Q5)

- md:append(\[7, 2\], \[6\], \[7, 2, 6\])

### md:in(7, \[1, 7, 2\])

Yes.

### md:member(7, \[1, 7, 2\])

Yes.

### md:in(8, \[1, 7, 2\])

No.

### md:member(8, \[1, 7, 2\])

No.

### md:in(12, \[5, 9, 2\])

No.

### md:member(12, \[5, 9, 2\])

No.

### md:member(12, \[9, 2\])

No.

### md:in(-4, \[1, -5, 0\])

No.

### md:member(-4, \[1, -5, 0\])

No.

### md:member(-4, \[-5, 0\])

No.

### md:join(\[`all([1, 7, 2])`, `one(8)`\], ?Q)

- md:join(\[`all([1, 7, 2])`, `one(8)`\], \[1, 7, 2, 8\])

### md:append(\[1, 7, 2\], \[8\], ?R5)

- md:append(\[1, 7, 2\], \[8\], \[1, 7, 2, 8\])

### md:append(\[7, 2\], \[8\], ?S5)

- md:append(\[7, 2\], \[8\], \[7, 2, 8\])

### md:in(1, \[1, 7, 4\])

Yes.

### md:list(\[1, 7, 4\])

Yes.

### md:member(1, \[1, 7, 4\])

Yes.

### md:member(1, \[7, 4\])

No.

### md:in(2, \[1, 7, 4\])

No.

### md:member(2, \[1, 7, 4\])

No.

### md:member(2, \[7, 4\])

No.

### md:in(6, \[7, 9, 2\])

No.

### md:list(\[7, 9, 2\])

Yes.

### md:member(6, \[7, 9, 2\])

No.

### md:in(2, \[-1, -5, 0\])

No.

### md:list(\[-1, -5, 0\])

Yes.

### md:member(2, \[-1, -5, 0\])

No.

### md:member(2, \[-5, 0\])

No.

### md:join(\[`all([1, 7, 4])`, `one(2)`\], ?Q)

- md:join(\[`all([1, 7, 4])`, `one(2)`\], \[1, 7, 4, 2\])

### md:append(\[1, 7, 4\], \[2\], ?T5)

- md:append(\[1, 7, 4\], \[2\], \[1, 7, 4, 2\])

### md:append(\[7, 4\], \[2\], ?U5)

- md:append(\[7, 4\], \[2\], \[7, 4, 2\])

### md:in(3, \[1, 7, 4\])

No.

### md:member(3, \[1, 7, 4\])

No.

### md:member(3, \[7, 4\])

No.

### md:in(7, \[7, 9, 2\])

Yes.

### md:member(7, \[7, 9, 2\])

Yes.

### md:in(4, \[1, 7, 4\])

Yes.

### md:member(4, \[1, 7, 4\])

Yes.

### md:member(4, \[7, 4\])

Yes.

### md:in(5, \[1, 7, 4\])

No.

### md:member(5, \[1, 7, 4\])

No.

### md:member(5, \[7, 4\])

No.

### md:in(9, \[7, 9, 2\])

Yes.

### md:member(9, \[7, 9, 2\])

Yes.

### md:in(6, \[1, 7, 4\])

No.

### md:member(6, \[1, 7, 4\])

No.

### md:member(6, \[7, 4\])

No.

### md:in(10, \[7, 9, 2\])

No.

### md:member(10, \[7, 9, 2\])

No.

### md:in(-2, \[-1, -5, 0\])

No.

### md:member(-2, \[-1, -5, 0\])

No.

### md:join(\[`all([1, 7, 4])`, `one(6)`\], ?Q)

- md:join(\[`all([1, 7, 4])`, `one(6)`\], \[1, 7, 4, 6\])

### md:append(\[1, 7, 4\], \[6\], ?V5)

- md:append(\[1, 7, 4\], \[6\], \[1, 7, 4, 6\])

### md:append(\[7, 4\], \[6\], ?W5)

- md:append(\[7, 4\], \[6\], \[7, 4, 6\])

### md:in(7, \[1, 7, 4\])

Yes.

### md:member(7, \[1, 7, 4\])

Yes.

### md:member(7, \[7, 4\])

Yes.

### md:in(8, \[1, 7, 4\])

No.

### md:member(8, \[1, 7, 4\])

No.

### md:member(8, \[7, 4\])

No.

### md:in(12, \[7, 9, 2\])

No.

### md:member(12, \[7, 9, 2\])

No.

### md:in(-4, \[-1, -5, 0\])

No.

### md:member(-4, \[-1, -5, 0\])

No.

### md:join(\[`all([1, 7, 4])`, `one(8)`\], ?Q)

- md:join(\[`all([1, 7, 4])`, `one(8)`\], \[1, 7, 4, 8\])

### md:append(\[1, 7, 4\], \[8\], ?X5)

- md:append(\[1, 7, 4\], \[8\], \[1, 7, 4, 8\])

### md:append(\[7, 4\], \[8\], ?Y5)

- md:append(\[7, 4\], \[8\], \[7, 4, 8\])

### md:in(1, \[1, 7, 5\])

Yes.

### md:list(\[1, 7, 5\])

Yes.

### md:member(1, \[1, 7, 5\])

Yes.

### md:member(1, \[7, 5\])

No.

### md:in(2, \[1, 7, 5\])

No.

### md:member(2, \[1, 7, 5\])

No.

### md:member(2, \[7, 5\])

No.

### md:in(6, \[8, 9, 2\])

No.

### md:list(\[8, 9, 2\])

Yes.

### md:member(6, \[8, 9, 2\])

No.

### md:in(2, \[-2, -5, 0\])

No.

### md:list(\[-2, -5, 0\])

Yes.

### md:member(2, \[-2, -5, 0\])

No.

### md:join(\[`all([1, 7, 5])`, `one(2)`\], ?Q)

- md:join(\[`all([1, 7, 5])`, `one(2)`\], \[1, 7, 5, 2\])

### md:append(\[1, 7, 5\], \[2\], ?Z5)

- md:append(\[1, 7, 5\], \[2\], \[1, 7, 5, 2\])

### md:append(\[7, 5\], \[2\], ?A6)

- md:append(\[7, 5\], \[2\], \[7, 5, 2\])

### md:in(3, \[1, 7, 5\])

No.

### md:member(3, \[1, 7, 5\])

No.

### md:member(3, \[7, 5\])

No.

### md:in(7, \[8, 9, 2\])

No.

### md:member(7, \[8, 9, 2\])

No.

### md:in(1, \[-2, -5, 0\])

No.

### md:member(1, \[-2, -5, 0\])

No.

### md:join(\[`all([1, 7, 5])`, `one(3)`\], ?Q)

- md:join(\[`all([1, 7, 5])`, `one(3)`\], \[1, 7, 5, 3\])

### md:append(\[1, 7, 5\], \[3\], ?B6)

- md:append(\[1, 7, 5\], \[3\], \[1, 7, 5, 3\])

### md:append(\[7, 5\], \[3\], ?C6)

- md:append(\[7, 5\], \[3\], \[7, 5, 3\])

### md:append(\[5\], \[3\], ?D6)

- md:append(\[5\], \[3\], \[5, 3\])

### md:in(4, \[1, 7, 5\])

No.

### md:member(4, \[1, 7, 5\])

No.

### md:member(4, \[7, 5\])

No.

### md:in(8, \[8, 9, 2\])

Yes.

### md:member(8, \[8, 9, 2\])

Yes.

### md:in(5, \[1, 7, 5\])

Yes.

### md:member(5, \[1, 7, 5\])

Yes.

### md:member(5, \[7, 5\])

Yes.

### md:in(6, \[1, 7, 5\])

No.

### md:member(6, \[1, 7, 5\])

No.

### md:member(6, \[7, 5\])

No.

### md:in(10, \[8, 9, 2\])

No.

### md:member(10, \[8, 9, 2\])

No.

### md:in(-2, \[-2, -5, 0\])

Yes.

### md:member(-2, \[-2, -5, 0\])

Yes.

### md:in(7, \[1, 7, 5\])

Yes.

### md:member(7, \[1, 7, 5\])

Yes.

### md:member(7, \[7, 5\])

Yes.

### md:in(8, \[1, 7, 5\])

No.

### md:member(8, \[1, 7, 5\])

No.

### md:member(8, \[7, 5\])

No.

### md:in(12, \[8, 9, 2\])

No.

### md:member(12, \[8, 9, 2\])

No.

### md:in(-4, \[-2, -5, 0\])

No.

### md:member(-4, \[-2, -5, 0\])

No.

### md:join(\[`all([1, 7, 5])`, `one(8)`\], ?Q)

- md:join(\[`all([1, 7, 5])`, `one(8)`\], \[1, 7, 5, 8\])

### md:append(\[1, 7, 5\], \[8\], ?E6)

- md:append(\[1, 7, 5\], \[8\], \[1, 7, 5, 8\])

### md:append(\[7, 5\], \[8\], ?F6)

- md:append(\[7, 5\], \[8\], \[7, 5, 8\])

### md:in(1, \[1, 8, 2\])

Yes.

### md:list(\[1, 8, 2\])

Yes.

### md:member(1, \[1, 8, 2\])

Yes.

### md:member(1, \[8, 2\])

No.

### md:in(2, \[1, 8, 2\])

Yes.

### md:member(2, \[1, 8, 2\])

Yes.

### md:member(2, \[8, 2\])

Yes.

### md:in(3, \[1, 8, 2\])

No.

### md:member(3, \[1, 8, 2\])

No.

### md:member(3, \[8, 2\])

No.

### md:in(7, \[5, 10, 2\])

No.

### md:list(\[5, 10, 2\])

Yes.

### md:member(7, \[5, 10, 2\])

No.

### md:in(1, \[1, -6, 0\])

Yes.

### md:list(\[1, -6, 0\])

Yes.

### md:member(1, \[1, -6, 0\])

Yes.

### md:in(4, \[1, 8, 2\])

No.

### md:member(4, \[1, 8, 2\])

No.

### md:member(4, \[8, 2\])

No.

### md:in(8, \[5, 10, 2\])

No.

### md:member(8, \[5, 10, 2\])

No.

### md:in(0, \[1, -6, 0\])

Yes.

### md:member(0, \[1, -6, 0\])

Yes.

### md:in(5, \[1, 8, 2\])

No.

### md:member(5, \[1, 8, 2\])

No.

### md:in(9, \[5, 10, 2\])

No.

### md:member(9, \[5, 10, 2\])

No.

### md:in(-1, \[1, -6, 0\])

No.

### md:member(-1, \[1, -6, 0\])

No.

### md:join(\[`all([1, 8, 2])`, `one(5)`\], ?Q)

- md:join(\[`all([1, 8, 2])`, `one(5)`\], \[1, 8, 2, 5\])

### md:append(\[1, 8, 2\], \[5\], ?G6)

- md:append(\[1, 8, 2\], \[5\], \[1, 8, 2, 5\])

### md:append(\[8, 2\], \[5\], ?H6)

- md:append(\[8, 2\], \[5\], \[8, 2, 5\])

### md:in(6, \[1, 8, 2\])

No.

### md:member(6, \[1, 8, 2\])

No.

### md:in(10, \[5, 10, 2\])

Yes.

### md:member(10, \[5, 10, 2\])

Yes.

### md:in(7, \[1, 8, 2\])

No.

### md:member(7, \[1, 8, 2\])

No.

### md:in(11, \[5, 10, 2\])

No.

### md:member(11, \[5, 10, 2\])

No.

### md:member(11, \[10, 2\])

No.

### md:in(-3, \[1, -6, 0\])

No.

### md:member(-3, \[1, -6, 0\])

No.

### md:join(\[`all([1, 8, 2])`, `one(7)`\], ?Q)

- md:join(\[`all([1, 8, 2])`, `one(7)`\], \[1, 8, 2, 7\])

### md:append(\[1, 8, 2\], \[7\], ?I6)

- md:append(\[1, 8, 2\], \[7\], \[1, 8, 2, 7\])

### md:append(\[8, 2\], \[7\], ?J6)

- md:append(\[8, 2\], \[7\], \[8, 2, 7\])

### md:in(8, \[1, 8, 2\])

Yes.

### md:member(8, \[1, 8, 2\])

Yes.

### md:in(1, \[1, 8, 4\])

Yes.

### md:list(\[1, 8, 4\])

Yes.

### md:member(1, \[1, 8, 4\])

Yes.

### md:member(1, \[8, 4\])

No.

### md:in(2, \[1, 8, 4\])

No.

### md:member(2, \[1, 8, 4\])

No.

### md:member(2, \[8, 4\])

No.

### md:in(6, \[7, 10, 2\])

No.

### md:list(\[7, 10, 2\])

Yes.

### md:member(6, \[7, 10, 2\])

No.

### md:in(2, \[-1, -6, 0\])

No.

### md:list(\[-1, -6, 0\])

Yes.

### md:member(2, \[-1, -6, 0\])

No.

### md:member(2, \[-6, 0\])

No.

### md:join(\[`all([1, 8, 4])`, `one(2)`\], ?Q)

- md:join(\[`all([1, 8, 4])`, `one(2)`\], \[1, 8, 4, 2\])

### md:append(\[1, 8, 4\], \[2\], ?K6)

- md:append(\[1, 8, 4\], \[2\], \[1, 8, 4, 2\])

### md:append(\[8, 4\], \[2\], ?L6)

- md:append(\[8, 4\], \[2\], \[8, 4, 2\])

### md:in(3, \[1, 8, 4\])

No.

### md:member(3, \[1, 8, 4\])

No.

### md:member(3, \[8, 4\])

No.

### md:in(7, \[7, 10, 2\])

Yes.

### md:member(7, \[7, 10, 2\])

Yes.

### md:in(4, \[1, 8, 4\])

Yes.

### md:member(4, \[1, 8, 4\])

Yes.

### md:member(4, \[8, 4\])

Yes.

### md:in(5, \[1, 8, 4\])

No.

### md:member(5, \[1, 8, 4\])

No.

### md:member(5, \[8, 4\])

No.

### md:in(9, \[7, 10, 2\])

No.

### md:member(9, \[7, 10, 2\])

No.

### md:in(-1, \[-1, -6, 0\])

Yes.

### md:member(-1, \[-1, -6, 0\])

Yes.

### md:in(6, \[1, 8, 4\])

No.

### md:member(6, \[1, 8, 4\])

No.

### md:member(6, \[8, 4\])

No.

### md:in(10, \[7, 10, 2\])

Yes.

### md:member(10, \[7, 10, 2\])

Yes.

### md:in(7, \[1, 8, 4\])

No.

### md:member(7, \[1, 8, 4\])

No.

### md:member(7, \[8, 4\])

No.

### md:in(11, \[7, 10, 2\])

No.

### md:member(11, \[7, 10, 2\])

No.

### md:in(-3, \[-1, -6, 0\])

No.

### md:member(-3, \[-1, -6, 0\])

No.

### md:join(\[`all([1, 8, 4])`, `one(7)`\], ?Q)

- md:join(\[`all([1, 8, 4])`, `one(7)`\], \[1, 8, 4, 7\])

### md:append(\[1, 8, 4\], \[7\], ?M6)

- md:append(\[1, 8, 4\], \[7\], \[1, 8, 4, 7\])

### md:append(\[8, 4\], \[7\], ?N6)

- md:append(\[8, 4\], \[7\], \[8, 4, 7\])

### md:in(8, \[1, 8, 4\])

Yes.

### md:member(8, \[1, 8, 4\])

Yes.

### md:member(8, \[8, 4\])

Yes.

### md:in(1, \[1, 8, 5\])

Yes.

### md:list(\[1, 8, 5\])

Yes.

### md:member(1, \[1, 8, 5\])

Yes.

### md:member(1, \[8, 5\])

No.

### md:in(2, \[1, 8, 5\])

No.

### md:member(2, \[1, 8, 5\])

No.

### md:member(2, \[8, 5\])

No.

### md:in(6, \[8, 10, 2\])

No.

### md:list(\[8, 10, 2\])

Yes.

### md:member(6, \[8, 10, 2\])

No.

### md:in(2, \[-2, -6, 0\])

No.

### md:list(\[-2, -6, 0\])

Yes.

### md:member(2, \[-2, -6, 0\])

No.

### md:join(\[`all([1, 8, 5])`, `one(2)`\], ?Q)

- md:join(\[`all([1, 8, 5])`, `one(2)`\], \[1, 8, 5, 2\])

### md:append(\[1, 8, 5\], \[2\], ?O6)

- md:append(\[1, 8, 5\], \[2\], \[1, 8, 5, 2\])

### md:append(\[8, 5\], \[2\], ?P6)

- md:append(\[8, 5\], \[2\], \[8, 5, 2\])

### md:in(3, \[1, 8, 5\])

No.

### md:member(3, \[1, 8, 5\])

No.

### md:member(3, \[8, 5\])

No.

### md:in(7, \[8, 10, 2\])

No.

### md:member(7, \[8, 10, 2\])

No.

### md:in(1, \[-2, -6, 0\])

No.

### md:member(1, \[-2, -6, 0\])

No.

### md:join(\[`all([1, 8, 5])`, `one(3)`\], ?Q)

- md:join(\[`all([1, 8, 5])`, `one(3)`\], \[1, 8, 5, 3\])

### md:append(\[1, 8, 5\], \[3\], ?Q6)

- md:append(\[1, 8, 5\], \[3\], \[1, 8, 5, 3\])

### md:append(\[8, 5\], \[3\], ?R6)

- md:append(\[8, 5\], \[3\], \[8, 5, 3\])

### md:in(4, \[1, 8, 5\])

No.

### md:member(4, \[1, 8, 5\])

No.

### md:member(4, \[8, 5\])

No.

### md:in(8, \[8, 10, 2\])

Yes.

### md:member(8, \[8, 10, 2\])

Yes.

### md:in(5, \[1, 8, 5\])

Yes.

### md:member(5, \[1, 8, 5\])

Yes.

### md:member(5, \[8, 5\])

Yes.

### md:in(6, \[1, 8, 5\])

No.

### md:member(6, \[1, 8, 5\])

No.

### md:member(6, \[8, 5\])

No.

### md:in(10, \[8, 10, 2\])

Yes.

### md:member(10, \[8, 10, 2\])

Yes.

### md:in(7, \[1, 8, 5\])

No.

### md:member(7, \[1, 8, 5\])

No.

### md:member(7, \[8, 5\])

No.

### md:in(11, \[8, 10, 2\])

No.

### md:member(11, \[8, 10, 2\])

No.

### md:in(-3, \[-2, -6, 0\])

No.

### md:member(-3, \[-2, -6, 0\])

No.

### md:join(\[`all([1, 8, 5])`, `one(7)`\], ?Q)

- md:join(\[`all([1, 8, 5])`, `one(7)`\], \[1, 8, 5, 7\])

### md:append(\[1, 8, 5\], \[7\], ?S6)

- md:append(\[1, 8, 5\], \[7\], \[1, 8, 5, 7\])

### md:append(\[8, 5\], \[7\], ?T6)

- md:append(\[8, 5\], \[7\], \[8, 5, 7\])

### md:in(8, \[1, 8, 5\])

Yes.

### md:member(8, \[1, 8, 5\])

Yes.

### md:member(8, \[8, 5\])

Yes.

### md:in(1, \[1, 8, 6\])

Yes.

### md:list(\[1, 8, 6\])

Yes.

### md:member(1, \[1, 8, 6\])

Yes.

### md:member(1, \[8, 6\])

No.

### md:in(2, \[1, 8, 6\])

No.

### md:member(2, \[1, 8, 6\])

No.

### md:member(2, \[8, 6\])

No.

### md:in(6, \[9, 10, 2\])

No.

### md:list(\[9, 10, 2\])

Yes.

### md:member(6, \[9, 10, 2\])

No.

### md:in(2, \[-3, -6, 0\])

No.

### md:list(\[-3, -6, 0\])

Yes.

### md:member(2, \[-3, -6, 0\])

No.

### md:join(\[`all([1, 8, 6])`, `one(2)`\], ?Q)

- md:join(\[`all([1, 8, 6])`, `one(2)`\], \[1, 8, 6, 2\])

### md:append(\[1, 8, 6\], \[2\], ?U6)

- md:append(\[1, 8, 6\], \[2\], \[1, 8, 6, 2\])

### md:append(\[8, 6\], \[2\], ?V6)

- md:append(\[8, 6\], \[2\], \[8, 6, 2\])

### md:in(3, \[1, 8, 6\])

No.

### md:member(3, \[1, 8, 6\])

No.

### md:member(3, \[8, 6\])

No.

### md:in(7, \[9, 10, 2\])

No.

### md:member(7, \[9, 10, 2\])

No.

### md:in(1, \[-3, -6, 0\])

No.

### md:member(1, \[-3, -6, 0\])

No.

### md:join(\[`all([1, 8, 6])`, `one(3)`\], ?Q)

- md:join(\[`all([1, 8, 6])`, `one(3)`\], \[1, 8, 6, 3\])

### md:append(\[1, 8, 6\], \[3\], ?W6)

- md:append(\[1, 8, 6\], \[3\], \[1, 8, 6, 3\])

### md:append(\[8, 6\], \[3\], ?X6)

- md:append(\[8, 6\], \[3\], \[8, 6, 3\])

### md:in(4, \[1, 8, 6\])

No.

### md:member(4, \[1, 8, 6\])

No.

### md:member(4, \[8, 6\])

No.

### md:in(8, \[9, 10, 2\])

No.

### md:member(8, \[9, 10, 2\])

No.

### md:in(0, \[-3, -6, 0\])

Yes.

### md:member(0, \[-3, -6, 0\])

Yes.

### md:in(5, \[1, 8, 6\])

No.

### md:member(5, \[1, 8, 6\])

No.

### md:member(5, \[8, 6\])

No.

### md:in(9, \[9, 10, 2\])

Yes.

### md:member(9, \[9, 10, 2\])

Yes.

### md:in(6, \[1, 8, 6\])

Yes.

### md:member(6, \[1, 8, 6\])

Yes.

### md:member(6, \[8, 6\])

Yes.

### md:in(7, \[1, 8, 6\])

No.

### md:member(7, \[1, 8, 6\])

No.

### md:member(7, \[8, 6\])

No.

### md:in(11, \[9, 10, 2\])

No.

### md:member(11, \[9, 10, 2\])

No.

### md:in(-3, \[-3, -6, 0\])

Yes.

### md:member(-3, \[-3, -6, 0\])

Yes.

### md:in(8, \[1, 8, 6\])

Yes.

### md:member(8, \[1, 8, 6\])

Yes.

### md:member(8, \[8, 6\])

Yes.

### md:in(1, \[1, 3, 5, 2\])

Yes.

### md:list(\[1, 3, 5, 2\])

Yes.

### md:member(1, \[1, 3, 5, 2\])

Yes.

### md:member(1, \[3, 5, 2\])

No.

### md:in(2, \[1, 3, 5, 2\])

Yes.

### md:member(2, \[1, 3, 5, 2\])

Yes.

### md:member(2, \[3, 5, 2\])

Yes.

### md:in(3, \[1, 3, 5, 2\])

Yes.

### md:member(3, \[1, 3, 5, 2\])

Yes.

### md:member(3, \[3, 5, 2\])

Yes.

### md:in(4, \[1, 3, 5, 2\])

No.

### md:member(4, \[1, 3, 5, 2\])

No.

### md:member(4, \[3, 5, 2\])

No.

### md:in(9, \[6, 8, 5, 2\])

No.

### md:list(\[6, 8, 5, 2\])

Yes.

### md:member(9, \[6, 8, 5, 2\])

No.

### md:member(9, \[8, 5, 2\])

No.

### md:in(1, \[2, -2, -1, 0\])

No.

### md:list(\[2, -2, -1, 0\])

Yes.

### md:member(1, \[2, -2, -1, 0\])

No.

### md:member(1, \[-2, -1, 0\])

No.

### md:member(1, \[-1, 0\])

No.

### md:join(\[`all([1, 3, 5, 2])`, `one(4)`\], ?Q)

- md:join(\[`all([1, 3, 5, 2])`, `one(4)`\], \[1, 3, 5, 2, 4\])

### md:append(\[1, 3, 5, 2\], \[4\], ?Y6)

- md:append(\[1, 3, 5, 2\], \[4\], \[1, 3, 5, 2, 4\])

### md:append(\[3, 5, 2\], \[4\], ?Z6)

- md:append(\[3, 5, 2\], \[4\], \[3, 5, 2, 4\])

### md:append(\[5, 2\], \[4\], ?A7)

- md:append(\[5, 2\], \[4\], \[5, 2, 4\])

### md:append(\[2\], \[4\], ?B7)

- md:append(\[2\], \[4\], \[2, 4\])

### md:in(5, \[1, 3, 5, 2\])

Yes.

### md:member(5, \[1, 3, 5, 2\])

Yes.

### md:member(5, \[3, 5, 2\])

Yes.

### md:in(6, \[1, 3, 5, 2\])

No.

### md:member(6, \[1, 3, 5, 2\])

No.

### md:member(6, \[3, 5, 2\])

No.

### md:in(11, \[6, 8, 5, 2\])

No.

### md:member(11, \[6, 8, 5, 2\])

No.

### md:in(-1, \[2, -2, -1, 0\])

Yes.

### md:member(-1, \[2, -2, -1, 0\])

Yes.

### md:member(-1, \[-2, -1, 0\])

Yes.

### md:in(7, \[1, 3, 5, 2\])

No.

### md:member(7, \[1, 3, 5, 2\])

No.

### md:member(7, \[3, 5, 2\])

No.

### md:in(12, \[6, 8, 5, 2\])

No.

### md:member(12, \[6, 8, 5, 2\])

No.

### md:in(-2, \[2, -2, -1, 0\])

Yes.

### md:member(-2, \[2, -2, -1, 0\])

Yes.

### md:in(8, \[1, 3, 5, 2\])

No.

### md:member(8, \[1, 3, 5, 2\])

No.

### md:member(8, \[3, 5, 2\])

No.

### md:in(13, \[6, 8, 5, 2\])

No.

### md:member(13, \[6, 8, 5, 2\])

No.

### md:member(13, \[8, 5, 2\])

No.

### md:member(13, \[5, 2\])

No.

### md:member(13, \[2\])

No.

### md:member(13, "\[\]")

No.

### md:in(-3, \[2, -2, -1, 0\])

No.

### md:member(-3, \[2, -2, -1, 0\])

No.

### md:join(\[`all([1, 3, 5, 2])`, `one(8)`\], ?Q)

- md:join(\[`all([1, 3, 5, 2])`, `one(8)`\], \[1, 3, 5, 2, 8\])

### md:append(\[1, 3, 5, 2\], \[8\], ?C7)

- md:append(\[1, 3, 5, 2\], \[8\], \[1, 3, 5, 2, 8\])

### md:append(\[3, 5, 2\], \[8\], ?D7)

- md:append(\[3, 5, 2\], \[8\], \[3, 5, 2, 8\])

### md:in(1, \[1, 3, 5, 7\])

Yes.

### md:list(\[1, 3, 5, 7\])

Yes.

### md:member(1, \[1, 3, 5, 7\])

Yes.

### md:member(1, \[3, 5, 7\])

No.

### md:in(2, \[1, 3, 5, 7\])

No.

### md:member(2, \[1, 3, 5, 7\])

No.

### md:member(2, \[3, 5, 7\])

No.

### md:in(7, \[11, 8, 5, 2\])

No.

### md:list(\[11, 8, 5, 2\])

Yes.

### md:member(7, \[11, 8, 5, 2\])

No.

### md:member(7, \[8, 5, 2\])

No.

### md:in(3, \[-3, -2, -1, 0\])

No.

### md:list(\[-3, -2, -1, 0\])

Yes.

### md:member(3, \[-3, -2, -1, 0\])

No.

### md:member(3, \[-2, -1, 0\])

No.

### md:member(3, \[-1, 0\])

No.

### md:member(3, \[0\])

No.

### md:join(\[`all([1, 3, 5, 7])`, `one(2)`\], ?Q)

- md:join(\[`all([1, 3, 5, 7])`, `one(2)`\], \[1, 3, 5, 7, 2\])

### md:append(\[1, 3, 5, 7\], \[2\], ?E7)

- md:append(\[1, 3, 5, 7\], \[2\], \[1, 3, 5, 7, 2\])

### md:append(\[3, 5, 7\], \[2\], ?F7)

- md:append(\[3, 5, 7\], \[2\], \[3, 5, 7, 2\])

### md:in(3, \[1, 3, 5, 7\])

Yes.

### md:member(3, \[1, 3, 5, 7\])

Yes.

### md:member(3, \[3, 5, 7\])

Yes.

### md:in(4, \[1, 3, 5, 7\])

No.

### md:member(4, \[1, 3, 5, 7\])

No.

### md:member(4, \[3, 5, 7\])

No.

### md:in(9, \[11, 8, 5, 2\])

No.

### md:member(9, \[11, 8, 5, 2\])

No.

### md:in(1, \[-3, -2, -1, 0\])

No.

### md:member(1, \[-3, -2, -1, 0\])

No.

### md:join(\[`all([1, 3, 5, 7])`, `one(4)`\], ?Q)

- md:join(\[`all([1, 3, 5, 7])`, `one(4)`\], \[1, 3, 5, 7, 4\])

### md:append(\[1, 3, 5, 7\], \[4\], ?G7)

- md:append(\[1, 3, 5, 7\], \[4\], \[1, 3, 5, 7, 4\])

### md:append(\[3, 5, 7\], \[4\], ?H7)

- md:append(\[3, 5, 7\], \[4\], \[3, 5, 7, 4\])

### md:append(\[5, 7\], \[4\], ?I7)

- md:append(\[5, 7\], \[4\], \[5, 7, 4\])

### md:in(5, \[1, 3, 5, 7\])

Yes.

### md:member(5, \[1, 3, 5, 7\])

Yes.

### md:member(5, \[3, 5, 7\])

Yes.

### md:in(6, \[1, 3, 5, 7\])

No.

### md:member(6, \[1, 3, 5, 7\])

No.

### md:member(6, \[3, 5, 7\])

No.

### md:in(11, \[11, 8, 5, 2\])

Yes.

### md:member(11, \[11, 8, 5, 2\])

Yes.

### md:in(7, \[1, 3, 5, 7\])

Yes.

### md:member(7, \[1, 3, 5, 7\])

Yes.

### md:member(7, \[3, 5, 7\])

Yes.

### md:in(8, \[1, 3, 5, 7\])

No.

### md:member(8, \[1, 3, 5, 7\])

No.

### md:member(8, \[3, 5, 7\])

No.

### md:in(13, \[11, 8, 5, 2\])

No.

### md:member(13, \[11, 8, 5, 2\])

No.

### md:in(-3, \[-3, -2, -1, 0\])

Yes.

### md:member(-3, \[-3, -2, -1, 0\])

Yes.

### md:in(1, \[1, 3, 5, 8\])

Yes.

### md:list(\[1, 3, 5, 8\])

Yes.

### md:member(1, \[1, 3, 5, 8\])

Yes.

### md:member(1, \[3, 5, 8\])

No.

### md:in(2, \[1, 3, 5, 8\])

No.

### md:member(2, \[1, 3, 5, 8\])

No.

### md:member(2, \[3, 5, 8\])

No.

### md:in(7, \[12, 8, 5, 2\])

No.

### md:list(\[12, 8, 5, 2\])

Yes.

### md:member(7, \[12, 8, 5, 2\])

No.

### md:in(3, \[-4, -2, -1, 0\])

No.

### md:list(\[-4, -2, -1, 0\])

Yes.

### md:member(3, \[-4, -2, -1, 0\])

No.

### md:join(\[`all([1, 3, 5, 8])`, `one(2)`\], ?Q)

- md:join(\[`all([1, 3, 5, 8])`, `one(2)`\], \[1, 3, 5, 8, 2\])

### md:append(\[1, 3, 5, 8\], \[2\], ?J7)

- md:append(\[1, 3, 5, 8\], \[2\], \[1, 3, 5, 8, 2\])

### md:append(\[3, 5, 8\], \[2\], ?K7)

- md:append(\[3, 5, 8\], \[2\], \[3, 5, 8, 2\])

### md:in(3, \[1, 3, 5, 8\])

Yes.

### md:member(3, \[1, 3, 5, 8\])

Yes.

### md:member(3, \[3, 5, 8\])

Yes.

### md:in(4, \[1, 3, 5, 8\])

No.

### md:member(4, \[1, 3, 5, 8\])

No.

### md:member(4, \[3, 5, 8\])

No.

### md:in(9, \[12, 8, 5, 2\])

No.

### md:member(9, \[12, 8, 5, 2\])

No.

### md:in(1, \[-4, -2, -1, 0\])

No.

### md:member(1, \[-4, -2, -1, 0\])

No.

### md:join(\[`all([1, 3, 5, 8])`, `one(4)`\], ?Q)

- md:join(\[`all([1, 3, 5, 8])`, `one(4)`\], \[1, 3, 5, 8, 4\])

### md:append(\[1, 3, 5, 8\], \[4\], ?L7)

- md:append(\[1, 3, 5, 8\], \[4\], \[1, 3, 5, 8, 4\])

### md:append(\[3, 5, 8\], \[4\], ?M7)

- md:append(\[3, 5, 8\], \[4\], \[3, 5, 8, 4\])

### md:append(\[5, 8\], \[4\], ?N7)

- md:append(\[5, 8\], \[4\], \[5, 8, 4\])

### md:in(5, \[1, 3, 5, 8\])

Yes.

### md:member(5, \[1, 3, 5, 8\])

Yes.

### md:member(5, \[3, 5, 8\])

Yes.

### md:in(6, \[1, 3, 5, 8\])

No.

### md:member(6, \[1, 3, 5, 8\])

No.

### md:member(6, \[3, 5, 8\])

No.

### md:in(11, \[12, 8, 5, 2\])

No.

### md:member(11, \[12, 8, 5, 2\])

No.

### md:in(-1, \[-4, -2, -1, 0\])

Yes.

### md:member(-1, \[-4, -2, -1, 0\])

Yes.

### md:in(7, \[1, 3, 5, 8\])

No.

### md:member(7, \[1, 3, 5, 8\])

No.

### md:member(7, \[3, 5, 8\])

No.

### md:in(12, \[12, 8, 5, 2\])

Yes.

### md:member(12, \[12, 8, 5, 2\])

Yes.

### md:in(8, \[1, 3, 5, 8\])

Yes.

### md:member(8, \[1, 3, 5, 8\])

Yes.

### md:member(8, \[3, 5, 8\])

Yes.

### md:in(1, \[1, 3, 6, 2\])

Yes.

### md:list(\[1, 3, 6, 2\])

Yes.

### md:member(1, \[1, 3, 6, 2\])

Yes.

### md:member(1, \[3, 6, 2\])

No.

### md:in(2, \[1, 3, 6, 2\])

Yes.

### md:member(2, \[1, 3, 6, 2\])

Yes.

### md:member(2, \[3, 6, 2\])

Yes.

### md:in(3, \[1, 3, 6, 2\])

Yes.

### md:member(3, \[1, 3, 6, 2\])

Yes.

### md:member(3, \[3, 6, 2\])

Yes.

### md:in(4, \[1, 3, 6, 2\])

No.

### md:member(4, \[1, 3, 6, 2\])

No.

### md:member(4, \[3, 6, 2\])

No.

### md:in(9, \[6, 9, 5, 2\])

Yes.

### md:list(\[6, 9, 5, 2\])

Yes.

### md:member(9, \[6, 9, 5, 2\])

Yes.

### md:in(5, \[1, 3, 6, 2\])

No.

### md:member(5, \[1, 3, 6, 2\])

No.

### md:member(5, \[3, 6, 2\])

No.

### md:in(10, \[6, 9, 5, 2\])

No.

### md:member(10, \[6, 9, 5, 2\])

No.

### md:member(10, \[9, 5, 2\])

No.

### md:in(0, \[2, -3, -1, 0\])

Yes.

### md:list(\[2, -3, -1, 0\])

Yes.

### md:member(0, \[2, -3, -1, 0\])

Yes.

### md:in(6, \[1, 3, 6, 2\])

Yes.

### md:member(6, \[1, 3, 6, 2\])

Yes.

### md:member(6, \[3, 6, 2\])

Yes.

### md:in(7, \[1, 3, 6, 2\])

No.

### md:member(7, \[1, 3, 6, 2\])

No.

### md:member(7, \[3, 6, 2\])

No.

### md:in(12, \[6, 9, 5, 2\])

No.

### md:member(12, \[6, 9, 5, 2\])

No.

### md:in(-2, \[2, -3, -1, 0\])

No.

### md:member(-2, \[2, -3, -1, 0\])

No.

### md:member(-2, \[-3, -1, 0\])

No.

### md:join(\[`all([1, 3, 6, 2])`, `one(7)`\], ?Q)

- md:join(\[`all([1, 3, 6, 2])`, `one(7)`\], \[1, 3, 6, 2, 7\])

### md:append(\[1, 3, 6, 2\], \[7\], ?O7)

- md:append(\[1, 3, 6, 2\], \[7\], \[1, 3, 6, 2, 7\])

### md:append(\[3, 6, 2\], \[7\], ?P7)

- md:append(\[3, 6, 2\], \[7\], \[3, 6, 2, 7\])

### md:in(8, \[1, 3, 6, 2\])

No.

### md:member(8, \[1, 3, 6, 2\])

No.

### md:member(8, \[3, 6, 2\])

No.

### md:in(13, \[6, 9, 5, 2\])

No.

### md:member(13, \[6, 9, 5, 2\])

No.

### md:member(13, \[9, 5, 2\])

No.

### md:in(-3, \[2, -3, -1, 0\])

Yes.

### md:member(-3, \[2, -3, -1, 0\])

Yes.

### md:in(1, \[1, 3, 6, 8\])

Yes.

### md:list(\[1, 3, 6, 8\])

Yes.

### md:member(1, \[1, 3, 6, 8\])

Yes.

### md:member(1, \[3, 6, 8\])

No.

### md:in(2, \[1, 3, 6, 8\])

No.

### md:member(2, \[1, 3, 6, 8\])

No.

### md:member(2, \[3, 6, 8\])

No.

### md:in(7, \[12, 9, 5, 2\])

No.

### md:list(\[12, 9, 5, 2\])

Yes.

### md:member(7, \[12, 9, 5, 2\])

No.

### md:member(7, \[9, 5, 2\])

No.

### md:in(3, \[-4, -3, -1, 0\])

No.

### md:list(\[-4, -3, -1, 0\])

Yes.

### md:member(3, \[-4, -3, -1, 0\])

No.

### md:member(3, \[-3, -1, 0\])

No.

### md:join(\[`all([1, 3, 6, 8])`, `one(2)`\], ?Q)

- md:join(\[`all([1, 3, 6, 8])`, `one(2)`\], \[1, 3, 6, 8, 2\])

### md:append(\[1, 3, 6, 8\], \[2\], ?Q7)

- md:append(\[1, 3, 6, 8\], \[2\], \[1, 3, 6, 8, 2\])

### md:append(\[3, 6, 8\], \[2\], ?R7)

- md:append(\[3, 6, 8\], \[2\], \[3, 6, 8, 2\])

### md:in(3, \[1, 3, 6, 8\])

Yes.

### md:member(3, \[1, 3, 6, 8\])

Yes.

### md:member(3, \[3, 6, 8\])

Yes.

### md:in(4, \[1, 3, 6, 8\])

No.

### md:member(4, \[1, 3, 6, 8\])

No.

### md:member(4, \[3, 6, 8\])

No.

### md:in(9, \[12, 9, 5, 2\])

Yes.

### md:member(9, \[12, 9, 5, 2\])

Yes.

### md:in(5, \[1, 3, 6, 8\])

No.

### md:member(5, \[1, 3, 6, 8\])

No.

### md:member(5, \[3, 6, 8\])

No.

### md:in(10, \[12, 9, 5, 2\])

No.

### md:member(10, \[12, 9, 5, 2\])

No.

### md:in(0, \[-4, -3, -1, 0\])

Yes.

### md:member(0, \[-4, -3, -1, 0\])

Yes.

### md:in(6, \[1, 3, 6, 8\])

Yes.

### md:member(6, \[1, 3, 6, 8\])

Yes.

### md:member(6, \[3, 6, 8\])

Yes.

### md:in(7, \[1, 3, 6, 8\])

No.

### md:member(7, \[1, 3, 6, 8\])

No.

### md:member(7, \[3, 6, 8\])

No.

### md:in(12, \[12, 9, 5, 2\])

Yes.

### md:member(12, \[12, 9, 5, 2\])

Yes.

### md:in(8, \[1, 3, 6, 8\])

Yes.

### md:member(8, \[1, 3, 6, 8\])

Yes.

### md:member(8, \[3, 6, 8\])

Yes.

### md:in(1, \[1, 3, 7, 2\])

Yes.

### md:list(\[1, 3, 7, 2\])

Yes.

### md:member(1, \[1, 3, 7, 2\])

Yes.

### md:member(1, \[3, 7, 2\])

No.

### md:in(2, \[1, 3, 7, 2\])

Yes.

### md:member(2, \[1, 3, 7, 2\])

Yes.

### md:member(2, \[3, 7, 2\])

Yes.

### md:in(3, \[1, 3, 7, 2\])

Yes.

### md:member(3, \[1, 3, 7, 2\])

Yes.

### md:member(3, \[3, 7, 2\])

Yes.

### md:in(4, \[1, 3, 7, 2\])

No.

### md:member(4, \[1, 3, 7, 2\])

No.

### md:member(4, \[3, 7, 2\])

No.

### md:in(9, \[6, 10, 5, 2\])

No.

### md:list(\[6, 10, 5, 2\])

Yes.

### md:member(9, \[6, 10, 5, 2\])

No.

### md:in(1, \[2, -4, -1, 0\])

No.

### md:list(\[2, -4, -1, 0\])

Yes.

### md:member(1, \[2, -4, -1, 0\])

No.

### md:member(1, \[-4, -1, 0\])

No.

### md:join(\[`all([1, 3, 7, 2])`, `one(4)`\], ?Q)

- md:join(\[`all([1, 3, 7, 2])`, `one(4)`\], \[1, 3, 7, 2, 4\])

### md:append(\[1, 3, 7, 2\], \[4\], ?S7)

- md:append(\[1, 3, 7, 2\], \[4\], \[1, 3, 7, 2, 4\])

### md:append(\[3, 7, 2\], \[4\], ?T7)

- md:append(\[3, 7, 2\], \[4\], \[3, 7, 2, 4\])

### md:append(\[7, 2\], \[4\], ?U7)

- md:append(\[7, 2\], \[4\], \[7, 2, 4\])

### md:in(5, \[1, 3, 7, 2\])

No.

### md:member(5, \[1, 3, 7, 2\])

No.

### md:member(5, \[3, 7, 2\])

No.

### md:in(10, \[6, 10, 5, 2\])

Yes.

### md:member(10, \[6, 10, 5, 2\])

Yes.

### md:in(6, \[1, 3, 7, 2\])

No.

### md:member(6, \[1, 3, 7, 2\])

No.

### md:member(6, \[3, 7, 2\])

No.

### md:in(11, \[6, 10, 5, 2\])

No.

### md:member(11, \[6, 10, 5, 2\])

No.

### md:member(11, \[10, 5, 2\])

No.

### md:in(-1, \[2, -4, -1, 0\])

Yes.

### md:member(-1, \[2, -4, -1, 0\])

Yes.

### md:in(7, \[1, 3, 7, 2\])

Yes.

### md:member(7, \[1, 3, 7, 2\])

Yes.

### md:member(7, \[3, 7, 2\])

Yes.

### md:in(8, \[1, 3, 7, 2\])

No.

### md:member(8, \[1, 3, 7, 2\])

No.

### md:member(8, \[3, 7, 2\])

No.

### md:in(13, \[6, 10, 5, 2\])

No.

### md:member(13, \[6, 10, 5, 2\])

No.

### md:member(13, \[10, 5, 2\])

No.

### md:in(-3, \[2, -4, -1, 0\])

No.

### md:member(-3, \[2, -4, -1, 0\])

No.

### md:member(-3, \[-4, -1, 0\])

No.

### md:join(\[`all([1, 3, 7, 2])`, `one(8)`\], ?Q)

- md:join(\[`all([1, 3, 7, 2])`, `one(8)`\], \[1, 3, 7, 2, 8\])

### md:append(\[1, 3, 7, 2\], \[8\], ?V7)

- md:append(\[1, 3, 7, 2\], \[8\], \[1, 3, 7, 2, 8\])

### md:append(\[3, 7, 2\], \[8\], ?W7)

- md:append(\[3, 7, 2\], \[8\], \[3, 7, 2, 8\])

### md:in(1, \[1, 3, 8, 2\])

Yes.

### md:list(\[1, 3, 8, 2\])

Yes.

### md:member(1, \[1, 3, 8, 2\])

Yes.

### md:member(1, \[3, 8, 2\])

No.

### md:in(2, \[1, 3, 8, 2\])

Yes.

### md:member(2, \[1, 3, 8, 2\])

Yes.

### md:member(2, \[3, 8, 2\])

Yes.

### md:in(3, \[1, 3, 8, 2\])

Yes.

### md:member(3, \[1, 3, 8, 2\])

Yes.

### md:member(3, \[3, 8, 2\])

Yes.

### md:in(4, \[1, 3, 8, 2\])

No.

### md:member(4, \[1, 3, 8, 2\])

No.

### md:member(4, \[3, 8, 2\])

No.

### md:in(9, \[6, 11, 5, 2\])

No.

### md:list(\[6, 11, 5, 2\])

Yes.

### md:member(9, \[6, 11, 5, 2\])

No.

### md:in(1, \[2, -5, -1, 0\])

No.

### md:list(\[2, -5, -1, 0\])

Yes.

### md:member(1, \[2, -5, -1, 0\])

No.

### md:member(1, \[-5, -1, 0\])

No.

### md:join(\[`all([1, 3, 8, 2])`, `one(4)`\], ?Q)

- md:join(\[`all([1, 3, 8, 2])`, `one(4)`\], \[1, 3, 8, 2, 4\])

### md:append(\[1, 3, 8, 2\], \[4\], ?X7)

- md:append(\[1, 3, 8, 2\], \[4\], \[1, 3, 8, 2, 4\])

### md:append(\[3, 8, 2\], \[4\], ?Y7)

- md:append(\[3, 8, 2\], \[4\], \[3, 8, 2, 4\])

### md:append(\[8, 2\], \[4\], ?Z7)

- md:append(\[8, 2\], \[4\], \[8, 2, 4\])

### md:in(5, \[1, 3, 8, 2\])

No.

### md:member(5, \[1, 3, 8, 2\])

No.

### md:member(5, \[3, 8, 2\])

No.

### md:in(10, \[6, 11, 5, 2\])

No.

### md:member(10, \[6, 11, 5, 2\])

No.

### md:in(0, \[2, -5, -1, 0\])

Yes.

### md:member(0, \[2, -5, -1, 0\])

Yes.

### md:in(6, \[1, 3, 8, 2\])

No.

### md:member(6, \[1, 3, 8, 2\])

No.

### md:member(6, \[3, 8, 2\])

No.

### md:in(11, \[6, 11, 5, 2\])

Yes.

### md:member(11, \[6, 11, 5, 2\])

Yes.

### md:in(7, \[1, 3, 8, 2\])

No.

### md:member(7, \[1, 3, 8, 2\])

No.

### md:member(7, \[3, 8, 2\])

No.

### md:in(12, \[6, 11, 5, 2\])

No.

### md:member(12, \[6, 11, 5, 2\])

No.

### md:member(12, \[11, 5, 2\])

No.

### md:in(-2, \[2, -5, -1, 0\])

No.

### md:member(-2, \[2, -5, -1, 0\])

No.

### md:join(\[`all([1, 3, 8, 2])`, `one(7)`\], ?Q)

- md:join(\[`all([1, 3, 8, 2])`, `one(7)`\], \[1, 3, 8, 2, 7\])

### md:append(\[1, 3, 8, 2\], \[7\], ?A8)

- md:append(\[1, 3, 8, 2\], \[7\], \[1, 3, 8, 2, 7\])

### md:append(\[3, 8, 2\], \[7\], ?B8)

- md:append(\[3, 8, 2\], \[7\], \[3, 8, 2, 7\])

### md:in(8, \[1, 3, 8, 2\])

Yes.

### md:member(8, \[1, 3, 8, 2\])

Yes.

### md:member(8, \[3, 8, 2\])

Yes.

### md:in(1, \[1, 3, 8, 6\])

Yes.

### md:list(\[1, 3, 8, 6\])

Yes.

### md:member(1, \[1, 3, 8, 6\])

Yes.

### md:member(1, \[3, 8, 6\])

No.

### md:in(2, \[1, 3, 8, 6\])

No.

### md:member(2, \[1, 3, 8, 6\])

No.

### md:member(2, \[3, 8, 6\])

No.

### md:in(7, \[10, 11, 5, 2\])

No.

### md:list(\[10, 11, 5, 2\])

Yes.

### md:member(7, \[10, 11, 5, 2\])

No.

### md:member(7, \[11, 5, 2\])

No.

### md:in(3, \[-2, -5, -1, 0\])

No.

### md:list(\[-2, -5, -1, 0\])

Yes.

### md:member(3, \[-2, -5, -1, 0\])

No.

### md:member(3, \[-5, -1, 0\])

No.

### md:join(\[`all([1, 3, 8, 6])`, `one(2)`\], ?Q)

- md:join(\[`all([1, 3, 8, 6])`, `one(2)`\], \[1, 3, 8, 6, 2\])

### md:append(\[1, 3, 8, 6\], \[2\], ?C8)

- md:append(\[1, 3, 8, 6\], \[2\], \[1, 3, 8, 6, 2\])

### md:append(\[3, 8, 6\], \[2\], ?D8)

- md:append(\[3, 8, 6\], \[2\], \[3, 8, 6, 2\])

### md:in(3, \[1, 3, 8, 6\])

Yes.

### md:member(3, \[1, 3, 8, 6\])

Yes.

### md:member(3, \[3, 8, 6\])

Yes.

### md:in(4, \[1, 3, 8, 6\])

No.

### md:member(4, \[1, 3, 8, 6\])

No.

### md:member(4, \[3, 8, 6\])

No.

### md:in(9, \[10, 11, 5, 2\])

No.

### md:member(9, \[10, 11, 5, 2\])

No.

### md:in(1, \[-2, -5, -1, 0\])

No.

### md:member(1, \[-2, -5, -1, 0\])

No.

### md:join(\[`all([1, 3, 8, 6])`, `one(4)`\], ?Q)

- md:join(\[`all([1, 3, 8, 6])`, `one(4)`\], \[1, 3, 8, 6, 4\])

### md:append(\[1, 3, 8, 6\], \[4\], ?E8)

- md:append(\[1, 3, 8, 6\], \[4\], \[1, 3, 8, 6, 4\])

### md:append(\[3, 8, 6\], \[4\], ?F8)

- md:append(\[3, 8, 6\], \[4\], \[3, 8, 6, 4\])

### md:append(\[8, 6\], \[4\], ?G8)

- md:append(\[8, 6\], \[4\], \[8, 6, 4\])

### md:in(5, \[1, 3, 8, 6\])

No.

### md:member(5, \[1, 3, 8, 6\])

No.

### md:member(5, \[3, 8, 6\])

No.

### md:in(10, \[10, 11, 5, 2\])

Yes.

### md:member(10, \[10, 11, 5, 2\])

Yes.

### md:in(6, \[1, 3, 8, 6\])

Yes.

### md:member(6, \[1, 3, 8, 6\])

Yes.

### md:member(6, \[3, 8, 6\])

Yes.

### md:in(7, \[1, 3, 8, 6\])

No.

### md:member(7, \[1, 3, 8, 6\])

No.

### md:member(7, \[3, 8, 6\])

No.

### md:in(12, \[10, 11, 5, 2\])

No.

### md:member(12, \[10, 11, 5, 2\])

No.

### md:in(-2, \[-2, -5, -1, 0\])

Yes.

### md:member(-2, \[-2, -5, -1, 0\])

Yes.

### md:in(8, \[1, 3, 8, 6\])

Yes.

### md:member(8, \[1, 3, 8, 6\])

Yes.

### md:member(8, \[3, 8, 6\])

Yes.

### md:in(1, \[1, 4, 2, 5\])

Yes.

### md:list(\[1, 4, 2, 5\])

Yes.

### md:member(1, \[1, 4, 2, 5\])

Yes.

### md:member(1, \[4, 2, 5\])

No.

### md:member(1, \[2, 5\])

No.

### md:in(2, \[1, 4, 2, 5\])

Yes.

### md:member(2, \[1, 4, 2, 5\])

Yes.

### md:member(2, \[4, 2, 5\])

Yes.

### md:member(2, \[2, 5\])

Yes.

### md:in(3, \[1, 4, 2, 5\])

No.

### md:member(3, \[1, 4, 2, 5\])

No.

### md:member(3, \[4, 2, 5\])

No.

### md:member(3, \[2, 5\])

No.

### md:in(8, \[9, 5, 6, 2\])

No.

### md:list(\[9, 5, 6, 2\])

Yes.

### md:member(8, \[9, 5, 6, 2\])

No.

### md:member(8, \[5, 6, 2\])

No.

### md:in(2, \[-1, 1, -2, 0\])

No.

### md:list(\[-1, 1, -2, 0\])

Yes.

### md:member(2, \[-1, 1, -2, 0\])

No.

### md:member(2, \[1, -2, 0\])

No.

### md:member(2, \[-2, 0\])

No.

### md:join(\[`all([1, 4, 2, 5])`, `one(3)`\], ?Q)

- md:join(\[`all([1, 4, 2, 5])`, `one(3)`\], \[1, 4, 2, 5, 3\])

### md:append(\[1, 4, 2, 5\], \[3\], ?H8)

- md:append(\[1, 4, 2, 5\], \[3\], \[1, 4, 2, 5, 3\])

### md:append(\[4, 2, 5\], \[3\], ?I8)

- md:append(\[4, 2, 5\], \[3\], \[4, 2, 5, 3\])

### md:append(\[2, 5\], \[3\], ?J8)

- md:append(\[2, 5\], \[3\], \[2, 5, 3\])

### md:in(4, \[1, 4, 2, 5\])

Yes.

### md:member(4, \[1, 4, 2, 5\])

Yes.

### md:member(4, \[4, 2, 5\])

Yes.

### md:member(4, \[2, 5\])

No.

### md:in(5, \[1, 4, 2, 5\])

Yes.

### md:member(5, \[1, 4, 2, 5\])

Yes.

### md:member(5, \[4, 2, 5\])

Yes.

### md:member(5, \[2, 5\])

Yes.

### md:in(6, \[1, 4, 2, 5\])

No.

### md:member(6, \[1, 4, 2, 5\])

No.

### md:member(6, \[4, 2, 5\])

No.

### md:member(6, \[2, 5\])

No.

### md:in(11, \[9, 5, 6, 2\])

No.

### md:member(11, \[9, 5, 6, 2\])

No.

### md:in(-1, \[-1, 1, -2, 0\])

Yes.

### md:member(-1, \[-1, 1, -2, 0\])

Yes.

### md:in(7, \[1, 4, 2, 5\])

No.

### md:member(7, \[1, 4, 2, 5\])

No.

### md:member(7, \[4, 2, 5\])

No.

### md:member(7, \[2, 5\])

No.

### md:in(12, \[9, 5, 6, 2\])

No.

### md:member(12, \[9, 5, 6, 2\])

No.

### md:in(-2, \[-1, 1, -2, 0\])

Yes.

### md:member(-2, \[-1, 1, -2, 0\])

Yes.

### md:in(8, \[1, 4, 2, 5\])

No.

### md:member(8, \[1, 4, 2, 5\])

No.

### md:member(8, \[4, 2, 5\])

No.

### md:member(8, \[2, 5\])

No.

### md:in(13, \[9, 5, 6, 2\])

No.

### md:member(13, \[9, 5, 6, 2\])

No.

### md:member(13, \[5, 6, 2\])

No.

### md:member(13, \[6, 2\])

No.

### md:in(-3, \[-1, 1, -2, 0\])

No.

### md:member(-3, \[-1, 1, -2, 0\])

No.

### md:join(\[`all([1, 4, 2, 5])`, `one(8)`\], ?Q)

- md:join(\[`all([1, 4, 2, 5])`, `one(8)`\], \[1, 4, 2, 5, 8\])

### md:append(\[1, 4, 2, 5\], \[8\], ?K8)

- md:append(\[1, 4, 2, 5\], \[8\], \[1, 4, 2, 5, 8\])

### md:append(\[4, 2, 5\], \[8\], ?L8)

- md:append(\[4, 2, 5\], \[8\], \[4, 2, 5, 8\])

### md:append(\[2, 5\], \[8\], ?M8)

- md:append(\[2, 5\], \[8\], \[2, 5, 8\])

### md:in(1, \[1, 4, 2, 7\])

Yes.

### md:list(\[1, 4, 2, 7\])

Yes.

### md:member(1, \[1, 4, 2, 7\])

Yes.

### md:member(1, \[4, 2, 7\])

No.

### md:member(1, \[2, 7\])

No.

### md:in(2, \[1, 4, 2, 7\])

Yes.

### md:member(2, \[1, 4, 2, 7\])

Yes.

### md:member(2, \[4, 2, 7\])

Yes.

### md:member(2, \[2, 7\])

Yes.

### md:in(3, \[1, 4, 2, 7\])

No.

### md:member(3, \[1, 4, 2, 7\])

No.

### md:member(3, \[4, 2, 7\])

No.

### md:member(3, \[2, 7\])

No.

### md:in(8, \[11, 5, 6, 2\])

No.

### md:list(\[11, 5, 6, 2\])

Yes.

### md:member(8, \[11, 5, 6, 2\])

No.

### md:in(2, \[-3, 1, -2, 0\])

No.

### md:list(\[-3, 1, -2, 0\])

Yes.

### md:member(2, \[-3, 1, -2, 0\])

No.

### md:join(\[`all([1, 4, 2, 7])`, `one(3)`\], ?Q)

- md:join(\[`all([1, 4, 2, 7])`, `one(3)`\], \[1, 4, 2, 7, 3\])

### md:append(\[1, 4, 2, 7\], \[3\], ?N8)

- md:append(\[1, 4, 2, 7\], \[3\], \[1, 4, 2, 7, 3\])

### md:append(\[4, 2, 7\], \[3\], ?O8)

- md:append(\[4, 2, 7\], \[3\], \[4, 2, 7, 3\])

### md:append(\[2, 7\], \[3\], ?P8)

- md:append(\[2, 7\], \[3\], \[2, 7, 3\])

### md:in(4, \[1, 4, 2, 7\])

Yes.

### md:member(4, \[1, 4, 2, 7\])

Yes.

### md:member(4, \[4, 2, 7\])

Yes.

### md:member(4, \[2, 7\])

No.

### md:in(5, \[1, 4, 2, 7\])

No.

### md:member(5, \[1, 4, 2, 7\])

No.

### md:member(5, \[4, 2, 7\])

No.

### md:member(5, \[2, 7\])

No.

### md:in(10, \[11, 5, 6, 2\])

No.

### md:member(10, \[11, 5, 6, 2\])

No.

### md:in(0, \[-3, 1, -2, 0\])

Yes.

### md:member(0, \[-3, 1, -2, 0\])

Yes.

### md:member(0, \[1, -2, 0\])

Yes.

### md:member(0, \[-2, 0\])

Yes.

### md:in(6, \[1, 4, 2, 7\])

No.

### md:member(6, \[1, 4, 2, 7\])

No.

### md:member(6, \[4, 2, 7\])

No.

### md:member(6, \[2, 7\])

No.

### md:in(11, \[11, 5, 6, 2\])

Yes.

### md:member(11, \[11, 5, 6, 2\])

Yes.

### md:in(7, \[1, 4, 2, 7\])

Yes.

### md:member(7, \[1, 4, 2, 7\])

Yes.

### md:member(7, \[4, 2, 7\])

Yes.

### md:member(7, \[2, 7\])

Yes.

### md:in(8, \[1, 4, 2, 7\])

No.

### md:member(8, \[1, 4, 2, 7\])

No.

### md:member(8, \[4, 2, 7\])

No.

### md:member(8, \[2, 7\])

No.

### md:in(13, \[11, 5, 6, 2\])

No.

### md:member(13, \[11, 5, 6, 2\])

No.

### md:in(-3, \[-3, 1, -2, 0\])

Yes.

### md:member(-3, \[-3, 1, -2, 0\])

Yes.

### md:in(1, \[1, 4, 2, 8\])

Yes.

### md:list(\[1, 4, 2, 8\])

Yes.

### md:member(1, \[1, 4, 2, 8\])

Yes.

### md:member(1, \[4, 2, 8\])

No.

### md:member(1, \[2, 8\])

No.

### md:in(2, \[1, 4, 2, 8\])

Yes.

### md:member(2, \[1, 4, 2, 8\])

Yes.

### md:member(2, \[4, 2, 8\])

Yes.

### md:member(2, \[2, 8\])

Yes.

### md:in(3, \[1, 4, 2, 8\])

No.

### md:member(3, \[1, 4, 2, 8\])

No.

### md:member(3, \[4, 2, 8\])

No.

### md:member(3, \[2, 8\])

No.

### md:in(8, \[12, 5, 6, 2\])

No.

### md:list(\[12, 5, 6, 2\])

Yes.

### md:member(8, \[12, 5, 6, 2\])

No.

### md:in(2, \[-4, 1, -2, 0\])

No.

### md:list(\[-4, 1, -2, 0\])

Yes.

### md:member(2, \[-4, 1, -2, 0\])

No.

### md:join(\[`all([1, 4, 2, 8])`, `one(3)`\], ?Q)

- md:join(\[`all([1, 4, 2, 8])`, `one(3)`\], \[1, 4, 2, 8, 3\])

### md:append(\[1, 4, 2, 8\], \[3\], ?Q8)

- md:append(\[1, 4, 2, 8\], \[3\], \[1, 4, 2, 8, 3\])

### md:append(\[4, 2, 8\], \[3\], ?R8)

- md:append(\[4, 2, 8\], \[3\], \[4, 2, 8, 3\])

### md:append(\[2, 8\], \[3\], ?S8)

- md:append(\[2, 8\], \[3\], \[2, 8, 3\])

### md:in(4, \[1, 4, 2, 8\])

Yes.

### md:member(4, \[1, 4, 2, 8\])

Yes.

### md:member(4, \[4, 2, 8\])

Yes.

### md:member(4, \[2, 8\])

No.

### md:in(5, \[1, 4, 2, 8\])

No.

### md:member(5, \[1, 4, 2, 8\])

No.

### md:member(5, \[4, 2, 8\])

No.

### md:member(5, \[2, 8\])

No.

### md:in(10, \[12, 5, 6, 2\])

No.

### md:member(10, \[12, 5, 6, 2\])

No.

### md:in(0, \[-4, 1, -2, 0\])

Yes.

### md:member(0, \[-4, 1, -2, 0\])

Yes.

### md:in(6, \[1, 4, 2, 8\])

No.

### md:member(6, \[1, 4, 2, 8\])

No.

### md:member(6, \[4, 2, 8\])

No.

### md:member(6, \[2, 8\])

No.

### md:in(11, \[12, 5, 6, 2\])

No.

### md:member(11, \[12, 5, 6, 2\])

No.

### md:in(-1, \[-4, 1, -2, 0\])

No.

### md:member(-1, \[-4, 1, -2, 0\])

No.

### md:join(\[`all([1, 4, 2, 8])`, `one(6)`\], ?Q)

- md:join(\[`all([1, 4, 2, 8])`, `one(6)`\], \[1, 4, 2, 8, 6\])

### md:append(\[1, 4, 2, 8\], \[6\], ?T8)

- md:append(\[1, 4, 2, 8\], \[6\], \[1, 4, 2, 8, 6\])

### md:append(\[4, 2, 8\], \[6\], ?U8)

- md:append(\[4, 2, 8\], \[6\], \[4, 2, 8, 6\])

### md:append(\[2, 8\], \[6\], ?V8)

- md:append(\[2, 8\], \[6\], \[2, 8, 6\])

### md:in(7, \[1, 4, 2, 8\])

No.

### md:member(7, \[1, 4, 2, 8\])

No.

### md:member(7, \[4, 2, 8\])

No.

### md:member(7, \[2, 8\])

No.

### md:in(12, \[12, 5, 6, 2\])

Yes.

### md:member(12, \[12, 5, 6, 2\])

Yes.

### md:in(8, \[1, 4, 2, 8\])

Yes.

### md:member(8, \[1, 4, 2, 8\])

Yes.

### md:member(8, \[4, 2, 8\])

Yes.

### md:member(8, \[2, 8\])

Yes.

### md:in(1, \[1, 4, 6, 3\])

Yes.

### md:list(\[1, 4, 6, 3\])

Yes.

### md:member(1, \[1, 4, 6, 3\])

Yes.

### md:member(1, \[4, 6, 3\])

No.

### md:member(1, \[6, 3\])

No.

### md:in(2, \[1, 4, 6, 3\])

No.

### md:member(2, \[1, 4, 6, 3\])

No.

### md:member(2, \[4, 6, 3\])

No.

### md:member(2, \[6, 3\])

No.

### md:in(7, \[7, 9, 6, 2\])

Yes.

### md:list(\[7, 9, 6, 2\])

Yes.

### md:member(7, \[7, 9, 6, 2\])

Yes.

### md:in(3, \[1, 4, 6, 3\])

Yes.

### md:member(3, \[1, 4, 6, 3\])

Yes.

### md:member(3, \[4, 6, 3\])

Yes.

### md:member(3, \[6, 3\])

Yes.

### md:in(4, \[1, 4, 6, 3\])

Yes.

### md:member(4, \[1, 4, 6, 3\])

Yes.

### md:member(4, \[4, 6, 3\])

Yes.

### md:member(4, \[6, 3\])

No.

### md:in(5, \[1, 4, 6, 3\])

No.

### md:member(5, \[1, 4, 6, 3\])

No.

### md:member(5, \[4, 6, 3\])

No.

### md:member(5, \[6, 3\])

No.

### md:in(10, \[7, 9, 6, 2\])

No.

### md:member(10, \[7, 9, 6, 2\])

No.

### md:member(10, \[9, 6, 2\])

No.

### md:in(0, \[1, -3, -2, 0\])

Yes.

### md:list(\[1, -3, -2, 0\])

Yes.

### md:member(0, \[1, -3, -2, 0\])

Yes.

### md:member(0, \[-3, -2, 0\])

Yes.

### md:in(6, \[1, 4, 6, 3\])

Yes.

### md:member(6, \[1, 4, 6, 3\])

Yes.

### md:member(6, \[4, 6, 3\])

Yes.

### md:member(6, \[6, 3\])

Yes.

### md:in(7, \[1, 4, 6, 3\])

No.

### md:member(7, \[1, 4, 6, 3\])

No.

### md:member(7, \[4, 6, 3\])

No.

### md:member(7, \[6, 3\])

No.

### md:in(12, \[7, 9, 6, 2\])

No.

### md:member(12, \[7, 9, 6, 2\])

No.

### md:in(-2, \[1, -3, -2, 0\])

Yes.

### md:member(-2, \[1, -3, -2, 0\])

Yes.

### md:member(-2, \[-3, -2, 0\])

Yes.

### md:in(8, \[1, 4, 6, 3\])

No.

### md:member(8, \[1, 4, 6, 3\])

No.

### md:member(8, \[4, 6, 3\])

No.

### md:member(8, \[6, 3\])

No.

### md:in(13, \[7, 9, 6, 2\])

No.

### md:member(13, \[7, 9, 6, 2\])

No.

### md:member(13, \[9, 6, 2\])

No.

### md:in(-3, \[1, -3, -2, 0\])

Yes.

### md:member(-3, \[1, -3, -2, 0\])

Yes.

### md:in(1, \[1, 4, 6, 8\])

Yes.

### md:list(\[1, 4, 6, 8\])

Yes.

### md:member(1, \[1, 4, 6, 8\])

Yes.

### md:member(1, \[4, 6, 8\])

No.

### md:in(2, \[1, 4, 6, 8\])

No.

### md:member(2, \[1, 4, 6, 8\])

No.

### md:member(2, \[4, 6, 8\])

No.

### md:in(7, \[12, 9, 6, 2\])

No.

### md:list(\[12, 9, 6, 2\])

Yes.

### md:member(7, \[12, 9, 6, 2\])

No.

### md:in(3, \[-4, -3, -2, 0\])

No.

### md:list(\[-4, -3, -2, 0\])

Yes.

### md:member(3, \[-4, -3, -2, 0\])

No.

### md:member(3, \[-3, -2, 0\])

No.

### md:member(3, \[-2, 0\])

No.

### md:join(\[`all([1, 4, 6, 8])`, `one(2)`\], ?Q)

- md:join(\[`all([1, 4, 6, 8])`, `one(2)`\], \[1, 4, 6, 8, 2\])

### md:append(\[1, 4, 6, 8\], \[2\], ?W8)

- md:append(\[1, 4, 6, 8\], \[2\], \[1, 4, 6, 8, 2\])

### md:append(\[4, 6, 8\], \[2\], ?X8)

- md:append(\[4, 6, 8\], \[2\], \[4, 6, 8, 2\])

### md:in(3, \[1, 4, 6, 8\])

No.

### md:member(3, \[1, 4, 6, 8\])

No.

### md:member(3, \[4, 6, 8\])

No.

### md:in(8, \[12, 9, 6, 2\])

No.

### md:member(8, \[12, 9, 6, 2\])

No.

### md:member(8, \[9, 6, 2\])

No.

### md:in(2, \[-4, -3, -2, 0\])

No.

### md:member(2, \[-4, -3, -2, 0\])

No.

### md:member(2, \[-3, -2, 0\])

No.

### md:join(\[`all([1, 4, 6, 8])`, `one(3)`\], ?Q)

- md:join(\[`all([1, 4, 6, 8])`, `one(3)`\], \[1, 4, 6, 8, 3\])

### md:append(\[1, 4, 6, 8\], \[3\], ?Y8)

- md:append(\[1, 4, 6, 8\], \[3\], \[1, 4, 6, 8, 3\])

### md:append(\[4, 6, 8\], \[3\], ?Z8)

- md:append(\[4, 6, 8\], \[3\], \[4, 6, 8, 3\])

### md:in(4, \[1, 4, 6, 8\])

Yes.

### md:member(4, \[1, 4, 6, 8\])

Yes.

### md:member(4, \[4, 6, 8\])

Yes.

### md:in(5, \[1, 4, 6, 8\])

No.

### md:member(5, \[1, 4, 6, 8\])

No.

### md:member(5, \[4, 6, 8\])

No.

### md:in(10, \[12, 9, 6, 2\])

No.

### md:member(10, \[12, 9, 6, 2\])

No.

### md:in(0, \[-4, -3, -2, 0\])

Yes.

### md:member(0, \[-4, -3, -2, 0\])

Yes.

### md:in(6, \[1, 4, 6, 8\])

Yes.

### md:member(6, \[1, 4, 6, 8\])

Yes.

### md:member(6, \[4, 6, 8\])

Yes.

### md:in(7, \[1, 4, 6, 8\])

No.

### md:member(7, \[1, 4, 6, 8\])

No.

### md:member(7, \[4, 6, 8\])

No.

### md:in(12, \[12, 9, 6, 2\])

Yes.

### md:member(12, \[12, 9, 6, 2\])

Yes.

### md:in(8, \[1, 4, 6, 8\])

Yes.

### md:member(8, \[1, 4, 6, 8\])

Yes.

### md:member(8, \[4, 6, 8\])

Yes.

### md:in(1, \[1, 4, 7, 3\])

Yes.

### md:list(\[1, 4, 7, 3\])

Yes.

### md:member(1, \[1, 4, 7, 3\])

Yes.

### md:member(1, \[4, 7, 3\])

No.

### md:member(1, \[7, 3\])

No.

### md:in(2, \[1, 4, 7, 3\])

No.

### md:member(2, \[1, 4, 7, 3\])

No.

### md:member(2, \[4, 7, 3\])

No.

### md:member(2, \[7, 3\])

No.

### md:in(7, \[7, 10, 6, 2\])

Yes.

### md:list(\[7, 10, 6, 2\])

Yes.

### md:member(7, \[7, 10, 6, 2\])

Yes.

### md:in(3, \[1, 4, 7, 3\])

Yes.

### md:member(3, \[1, 4, 7, 3\])

Yes.

### md:member(3, \[4, 7, 3\])

Yes.

### md:member(3, \[7, 3\])

Yes.

### md:in(4, \[1, 4, 7, 3\])

Yes.

### md:member(4, \[1, 4, 7, 3\])

Yes.

### md:member(4, \[4, 7, 3\])

Yes.

### md:member(4, \[7, 3\])

No.

### md:in(5, \[1, 4, 7, 3\])

No.

### md:member(5, \[1, 4, 7, 3\])

No.

### md:member(5, \[4, 7, 3\])

No.

### md:member(5, \[7, 3\])

No.

### md:in(10, \[7, 10, 6, 2\])

Yes.

### md:member(10, \[7, 10, 6, 2\])

Yes.

### md:in(6, \[1, 4, 7, 3\])

No.

### md:member(6, \[1, 4, 7, 3\])

No.

### md:member(6, \[4, 7, 3\])

No.

### md:member(6, \[7, 3\])

No.

### md:in(11, \[7, 10, 6, 2\])

No.

### md:member(11, \[7, 10, 6, 2\])

No.

### md:member(11, \[10, 6, 2\])

No.

### md:in(-1, \[1, -4, -2, 0\])

No.

### md:list(\[1, -4, -2, 0\])

Yes.

### md:member(-1, \[1, -4, -2, 0\])

No.

### md:join(\[`all([1, 4, 7, 3])`, `one(6)`\], ?Q)

- md:join(\[`all([1, 4, 7, 3])`, `one(6)`\], \[1, 4, 7, 3, 6\])

### md:append(\[1, 4, 7, 3\], \[6\], ?A9)

- md:append(\[1, 4, 7, 3\], \[6\], \[1, 4, 7, 3, 6\])

### md:append(\[4, 7, 3\], \[6\], ?B9)

- md:append(\[4, 7, 3\], \[6\], \[4, 7, 3, 6\])

### md:append(\[7, 3\], \[6\], ?C9)

- md:append(\[7, 3\], \[6\], \[7, 3, 6\])

### md:in(7, \[1, 4, 7, 3\])

Yes.

### md:member(7, \[1, 4, 7, 3\])

Yes.

### md:member(7, \[4, 7, 3\])

Yes.

### md:member(7, \[7, 3\])

Yes.

### md:in(8, \[1, 4, 7, 3\])

No.

### md:member(8, \[1, 4, 7, 3\])

No.

### md:member(8, \[4, 7, 3\])

No.

### md:member(8, \[7, 3\])

No.

### md:in(13, \[7, 10, 6, 2\])

No.

### md:member(13, \[7, 10, 6, 2\])

No.

### md:member(13, \[10, 6, 2\])

No.

### md:in(-3, \[1, -4, -2, 0\])

No.

### md:member(-3, \[1, -4, -2, 0\])

No.

### md:member(-3, \[-4, -2, 0\])

No.

### md:join(\[`all([1, 4, 7, 3])`, `one(8)`\], ?Q)

- md:join(\[`all([1, 4, 7, 3])`, `one(8)`\], \[1, 4, 7, 3, 8\])

### md:append(\[1, 4, 7, 3\], \[8\], ?D9)

- md:append(\[1, 4, 7, 3\], \[8\], \[1, 4, 7, 3, 8\])

### md:append(\[4, 7, 3\], \[8\], ?E9)

- md:append(\[4, 7, 3\], \[8\], \[4, 7, 3, 8\])

### md:append(\[7, 3\], \[8\], ?F9)

- md:append(\[7, 3\], \[8\], \[7, 3, 8\])

### md:in(1, \[1, 4, 7, 5\])

Yes.

### md:list(\[1, 4, 7, 5\])

Yes.

### md:member(1, \[1, 4, 7, 5\])

Yes.

### md:member(1, \[4, 7, 5\])

No.

### md:in(2, \[1, 4, 7, 5\])

No.

### md:member(2, \[1, 4, 7, 5\])

No.

### md:member(2, \[4, 7, 5\])

No.

### md:in(7, \[9, 10, 6, 2\])

No.

### md:list(\[9, 10, 6, 2\])

Yes.

### md:member(7, \[9, 10, 6, 2\])

No.

### md:in(3, \[-1, -4, -2, 0\])

No.

### md:list(\[-1, -4, -2, 0\])

Yes.

### md:member(3, \[-1, -4, -2, 0\])

No.

### md:member(3, \[-4, -2, 0\])

No.

### md:join(\[`all([1, 4, 7, 5])`, `one(2)`\], ?Q)

- md:join(\[`all([1, 4, 7, 5])`, `one(2)`\], \[1, 4, 7, 5, 2\])

### md:append(\[1, 4, 7, 5\], \[2\], ?G9)

- md:append(\[1, 4, 7, 5\], \[2\], \[1, 4, 7, 5, 2\])

### md:append(\[4, 7, 5\], \[2\], ?H9)

- md:append(\[4, 7, 5\], \[2\], \[4, 7, 5, 2\])

### md:in(3, \[1, 4, 7, 5\])

No.

### md:member(3, \[1, 4, 7, 5\])

No.

### md:member(3, \[4, 7, 5\])

No.

### md:in(8, \[9, 10, 6, 2\])

No.

### md:member(8, \[9, 10, 6, 2\])

No.

### md:member(8, \[10, 6, 2\])

No.

### md:in(2, \[-1, -4, -2, 0\])

No.

### md:member(2, \[-1, -4, -2, 0\])

No.

### md:member(2, \[-4, -2, 0\])

No.

### md:join(\[`all([1, 4, 7, 5])`, `one(3)`\], ?Q)

- md:join(\[`all([1, 4, 7, 5])`, `one(3)`\], \[1, 4, 7, 5, 3\])

### md:append(\[1, 4, 7, 5\], \[3\], ?I9)

- md:append(\[1, 4, 7, 5\], \[3\], \[1, 4, 7, 5, 3\])

### md:append(\[4, 7, 5\], \[3\], ?J9)

- md:append(\[4, 7, 5\], \[3\], \[4, 7, 5, 3\])

### md:in(4, \[1, 4, 7, 5\])

Yes.

### md:member(4, \[1, 4, 7, 5\])

Yes.

### md:member(4, \[4, 7, 5\])

Yes.

### md:in(5, \[1, 4, 7, 5\])

Yes.

### md:member(5, \[1, 4, 7, 5\])

Yes.

### md:member(5, \[4, 7, 5\])

Yes.

### md:in(6, \[1, 4, 7, 5\])

No.

### md:member(6, \[1, 4, 7, 5\])

No.

### md:member(6, \[4, 7, 5\])

No.

### md:in(11, \[9, 10, 6, 2\])

No.

### md:member(11, \[9, 10, 6, 2\])

No.

### md:in(-1, \[-1, -4, -2, 0\])

Yes.

### md:member(-1, \[-1, -4, -2, 0\])

Yes.

### md:in(7, \[1, 4, 7, 5\])

Yes.

### md:member(7, \[1, 4, 7, 5\])

Yes.

### md:member(7, \[4, 7, 5\])

Yes.

### md:in(8, \[1, 4, 7, 5\])

No.

### md:member(8, \[1, 4, 7, 5\])

No.

### md:member(8, \[4, 7, 5\])

No.

### md:in(13, \[9, 10, 6, 2\])

No.

### md:member(13, \[9, 10, 6, 2\])

No.

### md:in(-3, \[-1, -4, -2, 0\])

No.

### md:member(-3, \[-1, -4, -2, 0\])

No.

### md:join(\[`all([1, 4, 7, 5])`, `one(8)`\], ?Q)

- md:join(\[`all([1, 4, 7, 5])`, `one(8)`\], \[1, 4, 7, 5, 8\])

### md:append(\[1, 4, 7, 5\], \[8\], ?K9)

- md:append(\[1, 4, 7, 5\], \[8\], \[1, 4, 7, 5, 8\])

### md:append(\[4, 7, 5\], \[8\], ?L9)

- md:append(\[4, 7, 5\], \[8\], \[4, 7, 5, 8\])

### md:in(1, \[1, 4, 8, 3\])

Yes.

### md:list(\[1, 4, 8, 3\])

Yes.

### md:member(1, \[1, 4, 8, 3\])

Yes.

### md:member(1, \[4, 8, 3\])

No.

### md:member(1, \[8, 3\])

No.

### md:in(2, \[1, 4, 8, 3\])

No.

### md:member(2, \[1, 4, 8, 3\])

No.

### md:member(2, \[4, 8, 3\])

No.

### md:member(2, \[8, 3\])

No.

### md:in(7, \[7, 11, 6, 2\])

Yes.

### md:list(\[7, 11, 6, 2\])

Yes.

### md:member(7, \[7, 11, 6, 2\])

Yes.

### md:in(3, \[1, 4, 8, 3\])

Yes.

### md:member(3, \[1, 4, 8, 3\])

Yes.

### md:member(3, \[4, 8, 3\])

Yes.

### md:member(3, \[8, 3\])

Yes.

### md:in(4, \[1, 4, 8, 3\])

Yes.

### md:member(4, \[1, 4, 8, 3\])

Yes.

### md:member(4, \[4, 8, 3\])

Yes.

### md:member(4, \[8, 3\])

No.

### md:in(5, \[1, 4, 8, 3\])

No.

### md:member(5, \[1, 4, 8, 3\])

No.

### md:member(5, \[4, 8, 3\])

No.

### md:member(5, \[8, 3\])

No.

### md:in(10, \[7, 11, 6, 2\])

No.

### md:member(10, \[7, 11, 6, 2\])

No.

### md:in(0, \[1, -5, -2, 0\])

Yes.

### md:list(\[1, -5, -2, 0\])

Yes.

### md:member(0, \[1, -5, -2, 0\])

Yes.

### md:member(0, \[-5, -2, 0\])

Yes.

### md:in(6, \[1, 4, 8, 3\])

No.

### md:member(6, \[1, 4, 8, 3\])

No.

### md:member(6, \[4, 8, 3\])

No.

### md:member(6, \[8, 3\])

No.

### md:in(11, \[7, 11, 6, 2\])

Yes.

### md:member(11, \[7, 11, 6, 2\])

Yes.

### md:in(7, \[1, 4, 8, 3\])

No.

### md:member(7, \[1, 4, 8, 3\])

No.

### md:member(7, \[4, 8, 3\])

No.

### md:member(7, \[8, 3\])

No.

### md:in(12, \[7, 11, 6, 2\])

No.

### md:member(12, \[7, 11, 6, 2\])

No.

### md:member(12, \[11, 6, 2\])

No.

### md:in(-2, \[1, -5, -2, 0\])

Yes.

### md:member(-2, \[1, -5, -2, 0\])

Yes.

### md:in(8, \[1, 4, 8, 3\])

Yes.

### md:member(8, \[1, 4, 8, 3\])

Yes.

### md:member(8, \[4, 8, 3\])

Yes.

### md:member(8, \[8, 3\])

Yes.

### md:in(1, \[1, 4, 8, 5\])

Yes.

### md:list(\[1, 4, 8, 5\])

Yes.

### md:member(1, \[1, 4, 8, 5\])

Yes.

### md:member(1, \[4, 8, 5\])

No.

### md:in(2, \[1, 4, 8, 5\])

No.

### md:member(2, \[1, 4, 8, 5\])

No.

### md:member(2, \[4, 8, 5\])

No.

### md:in(7, \[9, 11, 6, 2\])

No.

### md:list(\[9, 11, 6, 2\])

Yes.

### md:member(7, \[9, 11, 6, 2\])

No.

### md:in(3, \[-1, -5, -2, 0\])

No.

### md:list(\[-1, -5, -2, 0\])

Yes.

### md:member(3, \[-1, -5, -2, 0\])

No.

### md:member(3, \[-5, -2, 0\])

No.

### md:join(\[`all([1, 4, 8, 5])`, `one(2)`\], ?Q)

- md:join(\[`all([1, 4, 8, 5])`, `one(2)`\], \[1, 4, 8, 5, 2\])

### md:append(\[1, 4, 8, 5\], \[2\], ?M9)

- md:append(\[1, 4, 8, 5\], \[2\], \[1, 4, 8, 5, 2\])

### md:append(\[4, 8, 5\], \[2\], ?N9)

- md:append(\[4, 8, 5\], \[2\], \[4, 8, 5, 2\])

### md:in(3, \[1, 4, 8, 5\])

No.

### md:member(3, \[1, 4, 8, 5\])

No.

### md:member(3, \[4, 8, 5\])

No.

### md:in(8, \[9, 11, 6, 2\])

No.

### md:member(8, \[9, 11, 6, 2\])

No.

### md:member(8, \[11, 6, 2\])

No.

### md:in(2, \[-1, -5, -2, 0\])

No.

### md:member(2, \[-1, -5, -2, 0\])

No.

### md:member(2, \[-5, -2, 0\])

No.

### md:join(\[`all([1, 4, 8, 5])`, `one(3)`\], ?Q)

- md:join(\[`all([1, 4, 8, 5])`, `one(3)`\], \[1, 4, 8, 5, 3\])

### md:append(\[1, 4, 8, 5\], \[3\], ?O9)

- md:append(\[1, 4, 8, 5\], \[3\], \[1, 4, 8, 5, 3\])

### md:append(\[4, 8, 5\], \[3\], ?P9)

- md:append(\[4, 8, 5\], \[3\], \[4, 8, 5, 3\])

### md:in(4, \[1, 4, 8, 5\])

Yes.

### md:member(4, \[1, 4, 8, 5\])

Yes.

### md:member(4, \[4, 8, 5\])

Yes.

### md:in(5, \[1, 4, 8, 5\])

Yes.

### md:member(5, \[1, 4, 8, 5\])

Yes.

### md:member(5, \[4, 8, 5\])

Yes.

### md:in(6, \[1, 4, 8, 5\])

No.

### md:member(6, \[1, 4, 8, 5\])

No.

### md:member(6, \[4, 8, 5\])

No.

### md:in(11, \[9, 11, 6, 2\])

Yes.

### md:member(11, \[9, 11, 6, 2\])

Yes.

### md:in(7, \[1, 4, 8, 5\])

No.

### md:member(7, \[1, 4, 8, 5\])

No.

### md:member(7, \[4, 8, 5\])

No.

### md:in(12, \[9, 11, 6, 2\])

No.

### md:member(12, \[9, 11, 6, 2\])

No.

### md:in(-2, \[-1, -5, -2, 0\])

Yes.

### md:member(-2, \[-1, -5, -2, 0\])

Yes.

### md:in(8, \[1, 4, 8, 5\])

Yes.

### md:member(8, \[1, 4, 8, 5\])

Yes.

### md:member(8, \[4, 8, 5\])

Yes.

### md:in(1, \[1, 5, 2, 6\])

Yes.

### md:list(\[1, 5, 2, 6\])

Yes.

### md:member(1, \[1, 5, 2, 6\])

Yes.

### md:member(1, \[5, 2, 6\])

No.

### md:member(1, \[2, 6\])

No.

### md:in(2, \[1, 5, 2, 6\])

Yes.

### md:member(2, \[1, 5, 2, 6\])

Yes.

### md:member(2, \[5, 2, 6\])

Yes.

### md:member(2, \[2, 6\])

Yes.

### md:in(3, \[1, 5, 2, 6\])

No.

### md:member(3, \[1, 5, 2, 6\])

No.

### md:member(3, \[5, 2, 6\])

No.

### md:member(3, \[2, 6\])

No.

### md:in(8, \[10, 5, 7, 2\])

No.

### md:list(\[10, 5, 7, 2\])

Yes.

### md:member(8, \[10, 5, 7, 2\])

No.

### md:in(2, \[-2, 1, -3, 0\])

No.

### md:list(\[-2, 1, -3, 0\])

Yes.

### md:member(2, \[-2, 1, -3, 0\])

No.

### md:member(2, \[1, -3, 0\])

No.

### md:join(\[`all([1, 5, 2, 6])`, `one(3)`\], ?Q)

- md:join(\[`all([1, 5, 2, 6])`, `one(3)`\], \[1, 5, 2, 6, 3\])

### md:append(\[1, 5, 2, 6\], \[3\], ?Q9)

- md:append(\[1, 5, 2, 6\], \[3\], \[1, 5, 2, 6, 3\])

### md:append(\[5, 2, 6\], \[3\], ?R9)

- md:append(\[5, 2, 6\], \[3\], \[5, 2, 6, 3\])

### md:append(\[2, 6\], \[3\], ?S9)

- md:append(\[2, 6\], \[3\], \[2, 6, 3\])

### md:in(4, \[1, 5, 2, 6\])

No.

### md:member(4, \[1, 5, 2, 6\])

No.

### md:member(4, \[5, 2, 6\])

No.

### md:member(4, \[2, 6\])

No.

### md:in(9, \[10, 5, 7, 2\])

No.

### md:member(9, \[10, 5, 7, 2\])

No.

### md:member(9, \[5, 7, 2\])

No.

### md:in(1, \[-2, 1, -3, 0\])

Yes.

### md:member(1, \[-2, 1, -3, 0\])

Yes.

### md:member(1, \[1, -3, 0\])

Yes.

### md:in(5, \[1, 5, 2, 6\])

Yes.

### md:member(5, \[1, 5, 2, 6\])

Yes.

### md:member(5, \[5, 2, 6\])

Yes.

### md:member(5, \[2, 6\])

No.

### md:in(6, \[1, 5, 2, 6\])

Yes.

### md:member(6, \[1, 5, 2, 6\])

Yes.

### md:member(6, \[5, 2, 6\])

Yes.

### md:member(6, \[2, 6\])

Yes.

### md:in(7, \[1, 5, 2, 6\])

No.

### md:member(7, \[1, 5, 2, 6\])

No.

### md:member(7, \[5, 2, 6\])

No.

### md:member(7, \[2, 6\])

No.

### md:in(12, \[10, 5, 7, 2\])

No.

### md:member(12, \[10, 5, 7, 2\])

No.

### md:in(-2, \[-2, 1, -3, 0\])

Yes.

### md:member(-2, \[-2, 1, -3, 0\])

Yes.

### md:in(8, \[1, 5, 2, 6\])

No.

### md:member(8, \[1, 5, 2, 6\])

No.

### md:member(8, \[5, 2, 6\])

No.

### md:member(8, \[2, 6\])

No.

### md:in(13, \[10, 5, 7, 2\])

No.

### md:member(13, \[10, 5, 7, 2\])

No.

### md:member(13, \[5, 7, 2\])

No.

### md:member(13, \[7, 2\])

No.

### md:in(-3, \[-2, 1, -3, 0\])

Yes.

### md:member(-3, \[-2, 1, -3, 0\])

Yes.

### md:in(1, \[1, 5, 2, 8\])

Yes.

### md:list(\[1, 5, 2, 8\])

Yes.

### md:member(1, \[1, 5, 2, 8\])

Yes.

### md:member(1, \[5, 2, 8\])

No.

### md:in(2, \[1, 5, 2, 8\])

Yes.

### md:member(2, \[1, 5, 2, 8\])

Yes.

### md:member(2, \[5, 2, 8\])

Yes.

### md:in(3, \[1, 5, 2, 8\])

No.

### md:member(3, \[1, 5, 2, 8\])

No.

### md:member(3, \[5, 2, 8\])

No.

### md:in(8, \[12, 5, 7, 2\])

No.

### md:list(\[12, 5, 7, 2\])

Yes.

### md:member(8, \[12, 5, 7, 2\])

No.

### md:in(2, \[-4, 1, -3, 0\])

No.

### md:list(\[-4, 1, -3, 0\])

Yes.

### md:member(2, \[-4, 1, -3, 0\])

No.

### md:join(\[`all([1, 5, 2, 8])`, `one(3)`\], ?Q)

- md:join(\[`all([1, 5, 2, 8])`, `one(3)`\], \[1, 5, 2, 8, 3\])

### md:append(\[1, 5, 2, 8\], \[3\], ?T9)

- md:append(\[1, 5, 2, 8\], \[3\], \[1, 5, 2, 8, 3\])

### md:append(\[5, 2, 8\], \[3\], ?U9)

- md:append(\[5, 2, 8\], \[3\], \[5, 2, 8, 3\])

### md:in(4, \[1, 5, 2, 8\])

No.

### md:member(4, \[1, 5, 2, 8\])

No.

### md:member(4, \[5, 2, 8\])

No.

### md:in(9, \[12, 5, 7, 2\])

No.

### md:member(9, \[12, 5, 7, 2\])

No.

### md:in(1, \[-4, 1, -3, 0\])

Yes.

### md:member(1, \[-4, 1, -3, 0\])

Yes.

### md:in(5, \[1, 5, 2, 8\])

Yes.

### md:member(5, \[1, 5, 2, 8\])

Yes.

### md:member(5, \[5, 2, 8\])

Yes.

### md:in(6, \[1, 5, 2, 8\])

No.

### md:member(6, \[1, 5, 2, 8\])

No.

### md:member(6, \[5, 2, 8\])

No.

### md:in(11, \[12, 5, 7, 2\])

No.

### md:member(11, \[12, 5, 7, 2\])

No.

### md:in(-1, \[-4, 1, -3, 0\])

No.

### md:member(-1, \[-4, 1, -3, 0\])

No.

### md:member(-1, \[1, -3, 0\])

No.

### md:member(-1, \[-3, 0\])

No.

### md:join(\[`all([1, 5, 2, 8])`, `one(6)`\], ?Q)

- md:join(\[`all([1, 5, 2, 8])`, `one(6)`\], \[1, 5, 2, 8, 6\])

### md:append(\[1, 5, 2, 8\], \[6\], ?V9)

- md:append(\[1, 5, 2, 8\], \[6\], \[1, 5, 2, 8, 6\])

### md:append(\[5, 2, 8\], \[6\], ?W9)

- md:append(\[5, 2, 8\], \[6\], \[5, 2, 8, 6\])

### md:in(7, \[1, 5, 2, 8\])

No.

### md:member(7, \[1, 5, 2, 8\])

No.

### md:member(7, \[5, 2, 8\])

No.

### md:in(12, \[12, 5, 7, 2\])

Yes.

### md:member(12, \[12, 5, 7, 2\])

Yes.

### md:in(8, \[1, 5, 2, 8\])

Yes.

### md:member(8, \[1, 5, 2, 8\])

Yes.

### md:member(8, \[5, 2, 8\])

Yes.

### md:in(1, \[1, 5, 7, 2\])

Yes.

### md:list(\[1, 5, 7, 2\])

Yes.

### md:member(1, \[1, 5, 7, 2\])

Yes.

### md:member(1, \[5, 7, 2\])

No.

### md:in(2, \[1, 5, 7, 2\])

Yes.

### md:member(2, \[1, 5, 7, 2\])

Yes.

### md:member(2, \[5, 7, 2\])

Yes.

### md:in(3, \[1, 5, 7, 2\])

No.

### md:member(3, \[1, 5, 7, 2\])

No.

### md:member(3, \[5, 7, 2\])

No.

### md:in(8, \[6, 10, 7, 2\])

No.

### md:list(\[6, 10, 7, 2\])

Yes.

### md:member(8, \[6, 10, 7, 2\])

No.

### md:in(2, \[2, -4, -3, 0\])

Yes.

### md:list(\[2, -4, -3, 0\])

Yes.

### md:member(2, \[2, -4, -3, 0\])

Yes.

### md:in(4, \[1, 5, 7, 2\])

No.

### md:member(4, \[1, 5, 7, 2\])

No.

### md:member(4, \[5, 7, 2\])

No.

### md:in(9, \[6, 10, 7, 2\])

No.

### md:member(9, \[6, 10, 7, 2\])

No.

### md:member(9, \[10, 7, 2\])

No.

### md:in(1, \[2, -4, -3, 0\])

No.

### md:member(1, \[2, -4, -3, 0\])

No.

### md:member(1, \[-4, -3, 0\])

No.

### md:join(\[`all([1, 5, 7, 2])`, `one(4)`\], ?Q)

- md:join(\[`all([1, 5, 7, 2])`, `one(4)`\], \[1, 5, 7, 2, 4\])

### md:append(\[1, 5, 7, 2\], \[4\], ?X9)

- md:append(\[1, 5, 7, 2\], \[4\], \[1, 5, 7, 2, 4\])

### md:append(\[5, 7, 2\], \[4\], ?Y9)

- md:append(\[5, 7, 2\], \[4\], \[5, 7, 2, 4\])

### md:in(5, \[1, 5, 7, 2\])

Yes.

### md:member(5, \[1, 5, 7, 2\])

Yes.

### md:member(5, \[5, 7, 2\])

Yes.

### md:in(6, \[1, 5, 7, 2\])

No.

### md:member(6, \[1, 5, 7, 2\])

No.

### md:member(6, \[5, 7, 2\])

No.

### md:in(11, \[6, 10, 7, 2\])

No.

### md:member(11, \[6, 10, 7, 2\])

No.

### md:member(11, \[10, 7, 2\])

No.

### md:in(-1, \[2, -4, -3, 0\])

No.

### md:member(-1, \[2, -4, -3, 0\])

No.

### md:member(-1, \[-4, -3, 0\])

No.

### md:join(\[`all([1, 5, 7, 2])`, `one(6)`\], ?Q)

- md:join(\[`all([1, 5, 7, 2])`, `one(6)`\], \[1, 5, 7, 2, 6\])

### md:append(\[1, 5, 7, 2\], \[6\], ?Z9)

- md:append(\[1, 5, 7, 2\], \[6\], \[1, 5, 7, 2, 6\])

### md:append(\[5, 7, 2\], \[6\], ?A10)

- md:append(\[5, 7, 2\], \[6\], \[5, 7, 2, 6\])

### md:in(7, \[1, 5, 7, 2\])

Yes.

### md:member(7, \[1, 5, 7, 2\])

Yes.

### md:in(8, \[1, 5, 7, 2\])

No.

### md:member(8, \[1, 5, 7, 2\])

No.

### md:in(13, \[6, 10, 7, 2\])

No.

### md:member(13, \[6, 10, 7, 2\])

No.

### md:member(13, \[10, 7, 2\])

No.

### md:in(-3, \[2, -4, -3, 0\])

Yes.

### md:member(-3, \[2, -4, -3, 0\])

Yes.

### md:member(-3, \[-4, -3, 0\])

Yes.

### md:in(1, \[1, 5, 8, 2\])

Yes.

### md:list(\[1, 5, 8, 2\])

Yes.

### md:member(1, \[1, 5, 8, 2\])

Yes.

### md:member(1, \[5, 8, 2\])

No.

### md:in(2, \[1, 5, 8, 2\])

Yes.

### md:member(2, \[1, 5, 8, 2\])

Yes.

### md:member(2, \[5, 8, 2\])

Yes.

### md:in(3, \[1, 5, 8, 2\])

No.

### md:member(3, \[1, 5, 8, 2\])

No.

### md:member(3, \[5, 8, 2\])

No.

### md:in(8, \[6, 11, 7, 2\])

No.

### md:list(\[6, 11, 7, 2\])

Yes.

### md:member(8, \[6, 11, 7, 2\])

No.

### md:in(2, \[2, -5, -3, 0\])

Yes.

### md:list(\[2, -5, -3, 0\])

Yes.

### md:member(2, \[2, -5, -3, 0\])

Yes.

### md:in(4, \[1, 5, 8, 2\])

No.

### md:member(4, \[1, 5, 8, 2\])

No.

### md:member(4, \[5, 8, 2\])

No.

### md:in(9, \[6, 11, 7, 2\])

No.

### md:member(9, \[6, 11, 7, 2\])

No.

### md:member(9, \[11, 7, 2\])

No.

### md:in(1, \[2, -5, -3, 0\])

No.

### md:member(1, \[2, -5, -3, 0\])

No.

### md:member(1, \[-5, -3, 0\])

No.

### md:join(\[`all([1, 5, 8, 2])`, `one(4)`\], ?Q)

- md:join(\[`all([1, 5, 8, 2])`, `one(4)`\], \[1, 5, 8, 2, 4\])

### md:append(\[1, 5, 8, 2\], \[4\], ?B10)

- md:append(\[1, 5, 8, 2\], \[4\], \[1, 5, 8, 2, 4\])

### md:append(\[5, 8, 2\], \[4\], ?C10)

- md:append(\[5, 8, 2\], \[4\], \[5, 8, 2, 4\])

### md:in(5, \[1, 5, 8, 2\])

Yes.

### md:member(5, \[1, 5, 8, 2\])

Yes.

### md:member(5, \[5, 8, 2\])

Yes.

### md:in(6, \[1, 5, 8, 2\])

No.

### md:member(6, \[1, 5, 8, 2\])

No.

### md:member(6, \[5, 8, 2\])

No.

### md:in(11, \[6, 11, 7, 2\])

Yes.

### md:member(11, \[6, 11, 7, 2\])

Yes.

### md:in(7, \[1, 5, 8, 2\])

No.

### md:member(7, \[1, 5, 8, 2\])

No.

### md:in(12, \[6, 11, 7, 2\])

No.

### md:member(12, \[6, 11, 7, 2\])

No.

### md:member(12, \[11, 7, 2\])

No.

### md:in(-2, \[2, -5, -3, 0\])

No.

### md:member(-2, \[2, -5, -3, 0\])

No.

### md:join(\[`all([1, 5, 8, 2])`, `one(7)`\], ?Q)

- md:join(\[`all([1, 5, 8, 2])`, `one(7)`\], \[1, 5, 8, 2, 7\])

### md:append(\[1, 5, 8, 2\], \[7\], ?D10)

- md:append(\[1, 5, 8, 2\], \[7\], \[1, 5, 8, 2, 7\])

### md:append(\[5, 8, 2\], \[7\], ?E10)

- md:append(\[5, 8, 2\], \[7\], \[5, 8, 2, 7\])

### md:in(8, \[1, 5, 8, 2\])

Yes.

### md:member(8, \[1, 5, 8, 2\])

Yes.

### md:in(1, \[1, 5, 8, 6\])

Yes.

### md:list(\[1, 5, 8, 6\])

Yes.

### md:member(1, \[1, 5, 8, 6\])

Yes.

### md:member(1, \[5, 8, 6\])

No.

### md:in(2, \[1, 5, 8, 6\])

No.

### md:member(2, \[1, 5, 8, 6\])

No.

### md:member(2, \[5, 8, 6\])

No.

### md:in(7, \[10, 11, 7, 2\])

Yes.

### md:list(\[10, 11, 7, 2\])

Yes.

### md:member(7, \[10, 11, 7, 2\])

Yes.

### md:in(3, \[1, 5, 8, 6\])

No.

### md:member(3, \[1, 5, 8, 6\])

No.

### md:member(3, \[5, 8, 6\])

No.

### md:in(8, \[10, 11, 7, 2\])

No.

### md:member(8, \[10, 11, 7, 2\])

No.

### md:in(2, \[-2, -5, -3, 0\])

No.

### md:list(\[-2, -5, -3, 0\])

Yes.

### md:member(2, \[-2, -5, -3, 0\])

No.

### md:join(\[`all([1, 5, 8, 6])`, `one(3)`\], ?Q)

- md:join(\[`all([1, 5, 8, 6])`, `one(3)`\], \[1, 5, 8, 6, 3\])

### md:append(\[1, 5, 8, 6\], \[3\], ?F10)

- md:append(\[1, 5, 8, 6\], \[3\], \[1, 5, 8, 6, 3\])

### md:append(\[5, 8, 6\], \[3\], ?G10)

- md:append(\[5, 8, 6\], \[3\], \[5, 8, 6, 3\])

### md:in(4, \[1, 5, 8, 6\])

No.

### md:member(4, \[1, 5, 8, 6\])

No.

### md:member(4, \[5, 8, 6\])

No.

### md:in(9, \[10, 11, 7, 2\])

No.

### md:member(9, \[10, 11, 7, 2\])

No.

### md:in(1, \[-2, -5, -3, 0\])

No.

### md:member(1, \[-2, -5, -3, 0\])

No.

### md:join(\[`all([1, 5, 8, 6])`, `one(4)`\], ?Q)

- md:join(\[`all([1, 5, 8, 6])`, `one(4)`\], \[1, 5, 8, 6, 4\])

### md:append(\[1, 5, 8, 6\], \[4\], ?H10)

- md:append(\[1, 5, 8, 6\], \[4\], \[1, 5, 8, 6, 4\])

### md:append(\[5, 8, 6\], \[4\], ?I10)

- md:append(\[5, 8, 6\], \[4\], \[5, 8, 6, 4\])

### md:in(5, \[1, 5, 8, 6\])

Yes.

### md:member(5, \[1, 5, 8, 6\])

Yes.

### md:member(5, \[5, 8, 6\])

Yes.

### md:in(6, \[1, 5, 8, 6\])

Yes.

### md:member(6, \[1, 5, 8, 6\])

Yes.

### md:member(6, \[5, 8, 6\])

Yes.

### md:in(7, \[1, 5, 8, 6\])

No.

### md:member(7, \[1, 5, 8, 6\])

No.

### md:member(7, \[5, 8, 6\])

No.

### md:in(12, \[10, 11, 7, 2\])

No.

### md:member(12, \[10, 11, 7, 2\])

No.

### md:in(-2, \[-2, -5, -3, 0\])

Yes.

### md:member(-2, \[-2, -5, -3, 0\])

Yes.

### md:in(8, \[1, 5, 8, 6\])

Yes.

### md:member(8, \[1, 5, 8, 6\])

Yes.

### md:member(8, \[5, 8, 6\])

Yes.

### md:in(1, \[1, 6, 2, 5\])

Yes.

### md:list(\[1, 6, 2, 5\])

Yes.

### md:member(1, \[1, 6, 2, 5\])

Yes.

### md:member(1, \[6, 2, 5\])

No.

### md:in(2, \[1, 6, 2, 5\])

Yes.

### md:member(2, \[1, 6, 2, 5\])

Yes.

### md:member(2, \[6, 2, 5\])

Yes.

### md:in(3, \[1, 6, 2, 5\])

No.

### md:member(3, \[1, 6, 2, 5\])

No.

### md:member(3, \[6, 2, 5\])

No.

### md:in(8, \[9, 5, 8, 2\])

Yes.

### md:list(\[9, 5, 8, 2\])

Yes.

### md:member(8, \[9, 5, 8, 2\])

Yes.

### md:in(4, \[1, 6, 2, 5\])

No.

### md:member(4, \[1, 6, 2, 5\])

No.

### md:member(4, \[6, 2, 5\])

No.

### md:in(9, \[9, 5, 8, 2\])

Yes.

### md:member(9, \[9, 5, 8, 2\])

Yes.

### md:in(5, \[1, 6, 2, 5\])

Yes.

### md:member(5, \[1, 6, 2, 5\])

Yes.

### md:member(5, \[6, 2, 5\])

Yes.

### md:in(6, \[1, 6, 2, 5\])

Yes.

### md:member(6, \[1, 6, 2, 5\])

Yes.

### md:member(6, \[6, 2, 5\])

Yes.

### md:in(7, \[1, 6, 2, 5\])

No.

### md:member(7, \[1, 6, 2, 5\])

No.

### md:member(7, \[6, 2, 5\])

No.

### md:in(12, \[9, 5, 8, 2\])

No.

### md:member(12, \[9, 5, 8, 2\])

No.

### md:in(-2, \[-1, 1, -4, 0\])

No.

### md:list(\[-1, 1, -4, 0\])

Yes.

### md:member(-2, \[-1, 1, -4, 0\])

No.

### md:member(-2, \[1, -4, 0\])

No.

### md:member(-2, \[-4, 0\])

No.

### md:join(\[`all([1, 6, 2, 5])`, `one(7)`\], ?Q)

- md:join(\[`all([1, 6, 2, 5])`, `one(7)`\], \[1, 6, 2, 5, 7\])

### md:append(\[1, 6, 2, 5\], \[7\], ?J10)

- md:append(\[1, 6, 2, 5\], \[7\], \[1, 6, 2, 5, 7\])

### md:append(\[6, 2, 5\], \[7\], ?K10)

- md:append(\[6, 2, 5\], \[7\], \[6, 2, 5, 7\])

### md:append(\[2, 5\], \[7\], ?L10)

- md:append(\[2, 5\], \[7\], \[2, 5, 7\])

### md:in(8, \[1, 6, 2, 5\])

No.

### md:member(8, \[1, 6, 2, 5\])

No.

### md:member(8, \[6, 2, 5\])

No.

### md:in(13, \[9, 5, 8, 2\])

No.

### md:member(13, \[9, 5, 8, 2\])

No.

### md:member(13, \[5, 8, 2\])

No.

### md:member(13, \[8, 2\])

No.

### md:in(-3, \[-1, 1, -4, 0\])

No.

### md:member(-3, \[-1, 1, -4, 0\])

No.

### md:join(\[`all([1, 6, 2, 5])`, `one(8)`\], ?Q)

- md:join(\[`all([1, 6, 2, 5])`, `one(8)`\], \[1, 6, 2, 5, 8\])

### md:append(\[1, 6, 2, 5\], \[8\], ?M10)

- md:append(\[1, 6, 2, 5\], \[8\], \[1, 6, 2, 5, 8\])

### md:append(\[6, 2, 5\], \[8\], ?N10)

- md:append(\[6, 2, 5\], \[8\], \[6, 2, 5, 8\])

### md:in(1, \[1, 6, 2, 7\])

Yes.

### md:list(\[1, 6, 2, 7\])

Yes.

### md:member(1, \[1, 6, 2, 7\])

Yes.

### md:member(1, \[6, 2, 7\])

No.

### md:in(2, \[1, 6, 2, 7\])

Yes.

### md:member(2, \[1, 6, 2, 7\])

Yes.

### md:member(2, \[6, 2, 7\])

Yes.

### md:in(3, \[1, 6, 2, 7\])

No.

### md:member(3, \[1, 6, 2, 7\])

No.

### md:member(3, \[6, 2, 7\])

No.

### md:in(8, \[11, 5, 8, 2\])

Yes.

### md:list(\[11, 5, 8, 2\])

Yes.

### md:member(8, \[11, 5, 8, 2\])

Yes.

### md:in(4, \[1, 6, 2, 7\])

No.

### md:member(4, \[1, 6, 2, 7\])

No.

### md:member(4, \[6, 2, 7\])

No.

### md:in(9, \[11, 5, 8, 2\])

No.

### md:member(9, \[11, 5, 8, 2\])

No.

### md:in(1, \[-3, 1, -4, 0\])

Yes.

### md:list(\[-3, 1, -4, 0\])

Yes.

### md:member(1, \[-3, 1, -4, 0\])

Yes.

### md:in(5, \[1, 6, 2, 7\])

No.

### md:member(5, \[1, 6, 2, 7\])

No.

### md:member(5, \[6, 2, 7\])

No.

### md:in(10, \[11, 5, 8, 2\])

No.

### md:member(10, \[11, 5, 8, 2\])

No.

### md:member(10, \[5, 8, 2\])

No.

### md:in(0, \[-3, 1, -4, 0\])

Yes.

### md:member(0, \[-3, 1, -4, 0\])

Yes.

### md:member(0, \[1, -4, 0\])

Yes.

### md:in(6, \[1, 6, 2, 7\])

Yes.

### md:member(6, \[1, 6, 2, 7\])

Yes.

### md:member(6, \[6, 2, 7\])

Yes.

### md:in(7, \[1, 6, 2, 7\])

Yes.

### md:member(7, \[1, 6, 2, 7\])

Yes.

### md:member(7, \[6, 2, 7\])

Yes.

### md:in(8, \[1, 6, 2, 7\])

No.

### md:member(8, \[1, 6, 2, 7\])

No.

### md:member(8, \[6, 2, 7\])

No.

### md:in(13, \[11, 5, 8, 2\])

No.

### md:member(13, \[11, 5, 8, 2\])

No.

### md:in(-3, \[-3, 1, -4, 0\])

Yes.

### md:member(-3, \[-3, 1, -4, 0\])

Yes.

### md:in(1, \[1, 6, 4, 2\])

Yes.

### md:list(\[1, 6, 4, 2\])

Yes.

### md:member(1, \[1, 6, 4, 2\])

Yes.

### md:member(1, \[6, 4, 2\])

No.

### md:in(2, \[1, 6, 4, 2\])

Yes.

### md:member(2, \[1, 6, 4, 2\])

Yes.

### md:member(2, \[6, 4, 2\])

Yes.

### md:in(3, \[1, 6, 4, 2\])

No.

### md:member(3, \[1, 6, 4, 2\])

No.

### md:member(3, \[6, 4, 2\])

No.

### md:in(8, \[6, 7, 8, 2\])

Yes.

### md:list(\[6, 7, 8, 2\])

Yes.

### md:member(8, \[6, 7, 8, 2\])

Yes.

### md:member(8, \[7, 8, 2\])

Yes.

### md:in(4, \[1, 6, 4, 2\])

Yes.

### md:member(4, \[1, 6, 4, 2\])

Yes.

### md:member(4, \[6, 4, 2\])

Yes.

### md:in(5, \[1, 6, 4, 2\])

No.

### md:member(5, \[1, 6, 4, 2\])

No.

### md:member(5, \[6, 4, 2\])

No.

### md:in(10, \[6, 7, 8, 2\])

No.

### md:member(10, \[6, 7, 8, 2\])

No.

### md:member(10, \[7, 8, 2\])

No.

### md:in(0, \[2, -1, -4, 0\])

Yes.

### md:list(\[2, -1, -4, 0\])

Yes.

### md:member(0, \[2, -1, -4, 0\])

Yes.

### md:member(0, \[-1, -4, 0\])

Yes.

### md:in(6, \[1, 6, 4, 2\])

Yes.

### md:member(6, \[1, 6, 4, 2\])

Yes.

### md:member(6, \[6, 4, 2\])

Yes.

### md:in(7, \[1, 6, 4, 2\])

No.

### md:member(7, \[1, 6, 4, 2\])

No.

### md:member(7, \[6, 4, 2\])

No.

### md:in(12, \[6, 7, 8, 2\])

No.

### md:member(12, \[6, 7, 8, 2\])

No.

### md:in(-2, \[2, -1, -4, 0\])

No.

### md:member(-2, \[2, -1, -4, 0\])

No.

### md:member(-2, \[-1, -4, 0\])

No.

### md:join(\[`all([1, 6, 4, 2])`, `one(7)`\], ?Q)

- md:join(\[`all([1, 6, 4, 2])`, `one(7)`\], \[1, 6, 4, 2, 7\])

### md:append(\[1, 6, 4, 2\], \[7\], ?O10)

- md:append(\[1, 6, 4, 2\], \[7\], \[1, 6, 4, 2, 7\])

### md:append(\[6, 4, 2\], \[7\], ?P10)

- md:append(\[6, 4, 2\], \[7\], \[6, 4, 2, 7\])

### md:in(8, \[1, 6, 4, 2\])

No.

### md:member(8, \[1, 6, 4, 2\])

No.

### md:member(8, \[6, 4, 2\])

No.

### md:in(13, \[6, 7, 8, 2\])

No.

### md:member(13, \[6, 7, 8, 2\])

No.

### md:member(13, \[7, 8, 2\])

No.

### md:in(-3, \[2, -1, -4, 0\])

No.

### md:member(-3, \[2, -1, -4, 0\])

No.

### md:join(\[`all([1, 6, 4, 2])`, `one(8)`\], ?Q)

- md:join(\[`all([1, 6, 4, 2])`, `one(8)`\], \[1, 6, 4, 2, 8\])

### md:append(\[1, 6, 4, 2\], \[8\], ?Q10)

- md:append(\[1, 6, 4, 2\], \[8\], \[1, 6, 4, 2, 8\])

### md:append(\[6, 4, 2\], \[8\], ?R10)

- md:append(\[6, 4, 2\], \[8\], \[6, 4, 2, 8\])

### md:in(1, \[1, 6, 4, 7\])

Yes.

### md:list(\[1, 6, 4, 7\])

Yes.

### md:member(1, \[1, 6, 4, 7\])

Yes.

### md:member(1, \[6, 4, 7\])

No.

### md:in(2, \[1, 6, 4, 7\])

No.

### md:member(2, \[1, 6, 4, 7\])

No.

### md:member(2, \[6, 4, 7\])

No.

### md:in(7, \[11, 7, 8, 2\])

Yes.

### md:list(\[11, 7, 8, 2\])

Yes.

### md:member(7, \[11, 7, 8, 2\])

Yes.

### md:in(3, \[1, 6, 4, 7\])

No.

### md:member(3, \[1, 6, 4, 7\])

No.

### md:member(3, \[6, 4, 7\])

No.

### md:in(8, \[11, 7, 8, 2\])

Yes.

### md:member(8, \[11, 7, 8, 2\])

Yes.

### md:in(4, \[1, 6, 4, 7\])

Yes.

### md:member(4, \[1, 6, 4, 7\])

Yes.

### md:member(4, \[6, 4, 7\])

Yes.

### md:in(5, \[1, 6, 4, 7\])

No.

### md:member(5, \[1, 6, 4, 7\])

No.

### md:member(5, \[6, 4, 7\])

No.

### md:in(10, \[11, 7, 8, 2\])

No.

### md:member(10, \[11, 7, 8, 2\])

No.

### md:in(0, \[-3, -1, -4, 0\])

Yes.

### md:list(\[-3, -1, -4, 0\])

Yes.

### md:member(0, \[-3, -1, -4, 0\])

Yes.

### md:in(6, \[1, 6, 4, 7\])

Yes.

### md:member(6, \[1, 6, 4, 7\])

Yes.

### md:member(6, \[6, 4, 7\])

Yes.

### md:in(7, \[1, 6, 4, 7\])

Yes.

### md:member(7, \[1, 6, 4, 7\])

Yes.

### md:member(7, \[6, 4, 7\])

Yes.

### md:in(8, \[1, 6, 4, 7\])

No.

### md:member(8, \[1, 6, 4, 7\])

No.

### md:member(8, \[6, 4, 7\])

No.

### md:in(13, \[11, 7, 8, 2\])

No.

### md:member(13, \[11, 7, 8, 2\])

No.

### md:in(-3, \[-3, -1, -4, 0\])

Yes.

### md:member(-3, \[-3, -1, -4, 0\])

Yes.

### md:in(1, \[1, 6, 8, 2\])

Yes.

### md:list(\[1, 6, 8, 2\])

Yes.

### md:member(1, \[1, 6, 8, 2\])

Yes.

### md:member(1, \[6, 8, 2\])

No.

### md:in(2, \[1, 6, 8, 2\])

Yes.

### md:member(2, \[1, 6, 8, 2\])

Yes.

### md:member(2, \[6, 8, 2\])

Yes.

### md:in(3, \[1, 6, 8, 2\])

No.

### md:member(3, \[1, 6, 8, 2\])

No.

### md:member(3, \[6, 8, 2\])

No.

### md:in(8, \[6, 11, 8, 2\])

Yes.

### md:list(\[6, 11, 8, 2\])

Yes.

### md:member(8, \[6, 11, 8, 2\])

Yes.

### md:in(4, \[1, 6, 8, 2\])

No.

### md:member(4, \[1, 6, 8, 2\])

No.

### md:member(4, \[6, 8, 2\])

No.

### md:in(9, \[6, 11, 8, 2\])

No.

### md:member(9, \[6, 11, 8, 2\])

No.

### md:in(1, \[2, -5, -4, 0\])

No.

### md:list(\[2, -5, -4, 0\])

Yes.

### md:member(1, \[2, -5, -4, 0\])

No.

### md:join(\[`all([1, 6, 8, 2])`, `one(4)`\], ?Q)

- md:join(\[`all([1, 6, 8, 2])`, `one(4)`\], \[1, 6, 8, 2, 4\])

### md:append(\[1, 6, 8, 2\], \[4\], ?S10)

- md:append(\[1, 6, 8, 2\], \[4\], \[1, 6, 8, 2, 4\])

### md:append(\[6, 8, 2\], \[4\], ?T10)

- md:append(\[6, 8, 2\], \[4\], \[6, 8, 2, 4\])

### md:in(5, \[1, 6, 8, 2\])

No.

### md:member(5, \[1, 6, 8, 2\])

No.

### md:member(5, \[6, 8, 2\])

No.

### md:in(10, \[6, 11, 8, 2\])

No.

### md:member(10, \[6, 11, 8, 2\])

No.

### md:member(10, \[11, 8, 2\])

No.

### md:in(0, \[2, -5, -4, 0\])

Yes.

### md:member(0, \[2, -5, -4, 0\])

Yes.

### md:member(0, \[-5, -4, 0\])

Yes.

### md:in(6, \[1, 6, 8, 2\])

Yes.

### md:member(6, \[1, 6, 8, 2\])

Yes.

### md:member(6, \[6, 8, 2\])

Yes.

### md:in(7, \[1, 6, 8, 2\])

No.

### md:member(7, \[1, 6, 8, 2\])

No.

### md:member(7, \[6, 8, 2\])

No.

### md:in(12, \[6, 11, 8, 2\])

No.

### md:member(12, \[6, 11, 8, 2\])

No.

### md:member(12, \[11, 8, 2\])

No.

### md:in(-2, \[2, -5, -4, 0\])

No.

### md:member(-2, \[2, -5, -4, 0\])

No.

### md:member(-2, \[-5, -4, 0\])

No.

### md:join(\[`all([1, 6, 8, 2])`, `one(7)`\], ?Q)

- md:join(\[`all([1, 6, 8, 2])`, `one(7)`\], \[1, 6, 8, 2, 7\])

### md:append(\[1, 6, 8, 2\], \[7\], ?U10)

- md:append(\[1, 6, 8, 2\], \[7\], \[1, 6, 8, 2, 7\])

### md:append(\[6, 8, 2\], \[7\], ?V10)

- md:append(\[6, 8, 2\], \[7\], \[6, 8, 2, 7\])

### md:in(8, \[1, 6, 8, 2\])

Yes.

### md:member(8, \[1, 6, 8, 2\])

Yes.

### md:member(8, \[6, 8, 2\])

Yes.

### md:in(1, \[1, 6, 8, 3\])

Yes.

### md:list(\[1, 6, 8, 3\])

Yes.

### md:member(1, \[1, 6, 8, 3\])

Yes.

### md:member(1, \[6, 8, 3\])

No.

### md:in(2, \[1, 6, 8, 3\])

No.

### md:member(2, \[1, 6, 8, 3\])

No.

### md:member(2, \[6, 8, 3\])

No.

### md:in(7, \[7, 11, 8, 2\])

Yes.

### md:list(\[7, 11, 8, 2\])

Yes.

### md:member(7, \[7, 11, 8, 2\])

Yes.

### md:in(3, \[1, 6, 8, 3\])

Yes.

### md:member(3, \[1, 6, 8, 3\])

Yes.

### md:member(3, \[6, 8, 3\])

Yes.

### md:in(4, \[1, 6, 8, 3\])

No.

### md:member(4, \[1, 6, 8, 3\])

No.

### md:member(4, \[6, 8, 3\])

No.

### md:in(9, \[7, 11, 8, 2\])

No.

### md:member(9, \[7, 11, 8, 2\])

No.

### md:in(1, \[1, -5, -4, 0\])

Yes.

### md:list(\[1, -5, -4, 0\])

Yes.

### md:member(1, \[1, -5, -4, 0\])

Yes.

### md:in(5, \[1, 6, 8, 3\])

No.

### md:member(5, \[1, 6, 8, 3\])

No.

### md:member(5, \[6, 8, 3\])

No.

### md:in(10, \[7, 11, 8, 2\])

No.

### md:member(10, \[7, 11, 8, 2\])

No.

### md:in(0, \[1, -5, -4, 0\])

Yes.

### md:member(0, \[1, -5, -4, 0\])

Yes.

### md:in(6, \[1, 6, 8, 3\])

Yes.

### md:member(6, \[1, 6, 8, 3\])

Yes.

### md:member(6, \[6, 8, 3\])

Yes.

### md:in(7, \[1, 6, 8, 3\])

No.

### md:member(7, \[1, 6, 8, 3\])

No.

### md:member(7, \[6, 8, 3\])

No.

### md:in(12, \[7, 11, 8, 2\])

No.

### md:member(12, \[7, 11, 8, 2\])

No.

### md:in(-2, \[1, -5, -4, 0\])

No.

### md:member(-2, \[1, -5, -4, 0\])

No.

### md:join(\[`all([1, 6, 8, 3])`, `one(7)`\], ?Q)

- md:join(\[`all([1, 6, 8, 3])`, `one(7)`\], \[1, 6, 8, 3, 7\])

### md:append(\[1, 6, 8, 3\], \[7\], ?W10)

- md:append(\[1, 6, 8, 3\], \[7\], \[1, 6, 8, 3, 7\])

### md:append(\[6, 8, 3\], \[7\], ?X10)

- md:append(\[6, 8, 3\], \[7\], \[6, 8, 3, 7\])

### md:append(\[8, 3\], \[7\], ?Y10)

- md:append(\[8, 3\], \[7\], \[8, 3, 7\])

### md:in(8, \[1, 6, 8, 3\])

Yes.

### md:member(8, \[1, 6, 8, 3\])

Yes.

### md:member(8, \[6, 8, 3\])

Yes.

### md:in(1, \[1, 6, 8, 5\])

Yes.

### md:list(\[1, 6, 8, 5\])

Yes.

### md:member(1, \[1, 6, 8, 5\])

Yes.

### md:member(1, \[6, 8, 5\])

No.

### md:in(2, \[1, 6, 8, 5\])

No.

### md:member(2, \[1, 6, 8, 5\])

No.

### md:member(2, \[6, 8, 5\])

No.

### md:in(7, \[9, 11, 8, 2\])

No.

### md:list(\[9, 11, 8, 2\])

Yes.

### md:member(7, \[9, 11, 8, 2\])

No.

### md:in(3, \[-1, -5, -4, 0\])

No.

### md:list(\[-1, -5, -4, 0\])

Yes.

### md:member(3, \[-1, -5, -4, 0\])

No.

### md:member(3, \[-5, -4, 0\])

No.

### md:member(3, \[-4, 0\])

No.

### md:join(\[`all([1, 6, 8, 5])`, `one(2)`\], ?Q)

- md:join(\[`all([1, 6, 8, 5])`, `one(2)`\], \[1, 6, 8, 5, 2\])

### md:append(\[1, 6, 8, 5\], \[2\], ?Z10)

- md:append(\[1, 6, 8, 5\], \[2\], \[1, 6, 8, 5, 2\])

### md:append(\[6, 8, 5\], \[2\], ?A11)

- md:append(\[6, 8, 5\], \[2\], \[6, 8, 5, 2\])

### md:in(3, \[1, 6, 8, 5\])

No.

### md:member(3, \[1, 6, 8, 5\])

No.

### md:member(3, \[6, 8, 5\])

No.

### md:in(8, \[9, 11, 8, 2\])

Yes.

### md:member(8, \[9, 11, 8, 2\])

Yes.

### md:in(4, \[1, 6, 8, 5\])

No.

### md:member(4, \[1, 6, 8, 5\])

No.

### md:member(4, \[6, 8, 5\])

No.

### md:in(9, \[9, 11, 8, 2\])

Yes.

### md:member(9, \[9, 11, 8, 2\])

Yes.

### md:in(5, \[1, 6, 8, 5\])

Yes.

### md:member(5, \[1, 6, 8, 5\])

Yes.

### md:member(5, \[6, 8, 5\])

Yes.

### md:in(6, \[1, 6, 8, 5\])

Yes.

### md:member(6, \[1, 6, 8, 5\])

Yes.

### md:member(6, \[6, 8, 5\])

Yes.

### md:in(7, \[1, 6, 8, 5\])

No.

### md:member(7, \[1, 6, 8, 5\])

No.

### md:member(7, \[6, 8, 5\])

No.

### md:in(12, \[9, 11, 8, 2\])

No.

### md:member(12, \[9, 11, 8, 2\])

No.

### md:in(-2, \[-1, -5, -4, 0\])

No.

### md:member(-2, \[-1, -5, -4, 0\])

No.

### md:join(\[`all([1, 6, 8, 5])`, `one(7)`\], ?Q)

- md:join(\[`all([1, 6, 8, 5])`, `one(7)`\], \[1, 6, 8, 5, 7\])

### md:append(\[1, 6, 8, 5\], \[7\], ?B11)

- md:append(\[1, 6, 8, 5\], \[7\], \[1, 6, 8, 5, 7\])

### md:append(\[6, 8, 5\], \[7\], ?C11)

- md:append(\[6, 8, 5\], \[7\], \[6, 8, 5, 7\])

### md:in(8, \[1, 6, 8, 5\])

Yes.

### md:member(8, \[1, 6, 8, 5\])

Yes.

### md:member(8, \[6, 8, 5\])

Yes.

### md:in(1, \[1, 7, 2, 6\])

Yes.

### md:list(\[1, 7, 2, 6\])

Yes.

### md:member(1, \[1, 7, 2, 6\])

Yes.

### md:member(1, \[7, 2, 6\])

No.

### md:in(2, \[1, 7, 2, 6\])

Yes.

### md:member(2, \[1, 7, 2, 6\])

Yes.

### md:member(2, \[7, 2, 6\])

Yes.

### md:in(3, \[1, 7, 2, 6\])

No.

### md:member(3, \[1, 7, 2, 6\])

No.

### md:member(3, \[7, 2, 6\])

No.

### md:in(8, \[10, 5, 9, 2\])

No.

### md:list(\[10, 5, 9, 2\])

Yes.

### md:member(8, \[10, 5, 9, 2\])

No.

### md:in(2, \[-2, 1, -5, 0\])

No.

### md:list(\[-2, 1, -5, 0\])

Yes.

### md:member(2, \[-2, 1, -5, 0\])

No.

### md:member(2, \[1, -5, 0\])

No.

### md:join(\[`all([1, 7, 2, 6])`, `one(3)`\], ?Q)

- md:join(\[`all([1, 7, 2, 6])`, `one(3)`\], \[1, 7, 2, 6, 3\])

### md:append(\[1, 7, 2, 6\], \[3\], ?D11)

- md:append(\[1, 7, 2, 6\], \[3\], \[1, 7, 2, 6, 3\])

### md:append(\[7, 2, 6\], \[3\], ?E11)

- md:append(\[7, 2, 6\], \[3\], \[7, 2, 6, 3\])

### md:in(4, \[1, 7, 2, 6\])

No.

### md:member(4, \[1, 7, 2, 6\])

No.

### md:member(4, \[7, 2, 6\])

No.

### md:in(9, \[10, 5, 9, 2\])

Yes.

### md:member(9, \[10, 5, 9, 2\])

Yes.

### md:in(5, \[1, 7, 2, 6\])

No.

### md:member(5, \[1, 7, 2, 6\])

No.

### md:member(5, \[7, 2, 6\])

No.

### md:in(10, \[10, 5, 9, 2\])

Yes.

### md:member(10, \[10, 5, 9, 2\])

Yes.

### md:in(6, \[1, 7, 2, 6\])

Yes.

### md:member(6, \[1, 7, 2, 6\])

Yes.

### md:member(6, \[7, 2, 6\])

Yes.

### md:in(7, \[1, 7, 2, 6\])

Yes.

### md:member(7, \[1, 7, 2, 6\])

Yes.

### md:member(7, \[7, 2, 6\])

Yes.

### md:in(8, \[1, 7, 2, 6\])

No.

### md:member(8, \[1, 7, 2, 6\])

No.

### md:member(8, \[7, 2, 6\])

No.

### md:in(13, \[10, 5, 9, 2\])

No.

### md:member(13, \[10, 5, 9, 2\])

No.

### md:member(13, \[5, 9, 2\])

No.

### md:member(13, \[9, 2\])

No.

### md:in(-3, \[-2, 1, -5, 0\])

No.

### md:member(-3, \[-2, 1, -5, 0\])

No.

### md:member(-3, \[1, -5, 0\])

No.

### md:member(-3, \[-5, 0\])

No.

### md:join(\[`all([1, 7, 2, 6])`, `one(8)`\], ?Q)

- md:join(\[`all([1, 7, 2, 6])`, `one(8)`\], \[1, 7, 2, 6, 8\])

### md:append(\[1, 7, 2, 6\], \[8\], ?F11)

- md:append(\[1, 7, 2, 6\], \[8\], \[1, 7, 2, 6, 8\])

### md:append(\[7, 2, 6\], \[8\], ?G11)

- md:append(\[7, 2, 6\], \[8\], \[7, 2, 6, 8\])

### md:append(\[2, 6\], \[8\], ?H11)

- md:append(\[2, 6\], \[8\], \[2, 6, 8\])

### md:in(1, \[1, 7, 2, 8\])

Yes.

### md:list(\[1, 7, 2, 8\])

Yes.

### md:member(1, \[1, 7, 2, 8\])

Yes.

### md:member(1, \[7, 2, 8\])

No.

### md:in(2, \[1, 7, 2, 8\])

Yes.

### md:member(2, \[1, 7, 2, 8\])

Yes.

### md:member(2, \[7, 2, 8\])

Yes.

### md:in(3, \[1, 7, 2, 8\])

No.

### md:member(3, \[1, 7, 2, 8\])

No.

### md:member(3, \[7, 2, 8\])

No.

### md:in(8, \[12, 5, 9, 2\])

No.

### md:list(\[12, 5, 9, 2\])

Yes.

### md:member(8, \[12, 5, 9, 2\])

No.

### md:in(2, \[-4, 1, -5, 0\])

No.

### md:list(\[-4, 1, -5, 0\])

Yes.

### md:member(2, \[-4, 1, -5, 0\])

No.

### md:join(\[`all([1, 7, 2, 8])`, `one(3)`\], ?Q)

- md:join(\[`all([1, 7, 2, 8])`, `one(3)`\], \[1, 7, 2, 8, 3\])

### md:append(\[1, 7, 2, 8\], \[3\], ?I11)

- md:append(\[1, 7, 2, 8\], \[3\], \[1, 7, 2, 8, 3\])

### md:append(\[7, 2, 8\], \[3\], ?J11)

- md:append(\[7, 2, 8\], \[3\], \[7, 2, 8, 3\])

### md:in(4, \[1, 7, 2, 8\])

No.

### md:member(4, \[1, 7, 2, 8\])

No.

### md:member(4, \[7, 2, 8\])

No.

### md:in(9, \[12, 5, 9, 2\])

Yes.

### md:member(9, \[12, 5, 9, 2\])

Yes.

### md:in(5, \[1, 7, 2, 8\])

No.

### md:member(5, \[1, 7, 2, 8\])

No.

### md:member(5, \[7, 2, 8\])

No.

### md:in(10, \[12, 5, 9, 2\])

No.

### md:member(10, \[12, 5, 9, 2\])

No.

### md:in(0, \[-4, 1, -5, 0\])

Yes.

### md:member(0, \[-4, 1, -5, 0\])

Yes.

### md:in(6, \[1, 7, 2, 8\])

No.

### md:member(6, \[1, 7, 2, 8\])

No.

### md:member(6, \[7, 2, 8\])

No.

### md:in(11, \[12, 5, 9, 2\])

No.

### md:member(11, \[12, 5, 9, 2\])

No.

### md:member(11, \[5, 9, 2\])

No.

### md:in(-1, \[-4, 1, -5, 0\])

No.

### md:member(-1, \[-4, 1, -5, 0\])

No.

### md:member(-1, \[1, -5, 0\])

No.

### md:join(\[`all([1, 7, 2, 8])`, `one(6)`\], ?Q)

- md:join(\[`all([1, 7, 2, 8])`, `one(6)`\], \[1, 7, 2, 8, 6\])

### md:append(\[1, 7, 2, 8\], \[6\], ?K11)

- md:append(\[1, 7, 2, 8\], \[6\], \[1, 7, 2, 8, 6\])

### md:append(\[7, 2, 8\], \[6\], ?L11)

- md:append(\[7, 2, 8\], \[6\], \[7, 2, 8, 6\])

### md:in(7, \[1, 7, 2, 8\])

Yes.

### md:member(7, \[1, 7, 2, 8\])

Yes.

### md:member(7, \[7, 2, 8\])

Yes.

### md:in(8, \[1, 7, 2, 8\])

Yes.

### md:member(8, \[1, 7, 2, 8\])

Yes.

### md:member(8, \[7, 2, 8\])

Yes.

### md:in(1, \[1, 7, 4, 2\])

Yes.

### md:list(\[1, 7, 4, 2\])

Yes.

### md:member(1, \[1, 7, 4, 2\])

Yes.

### md:member(1, \[7, 4, 2\])

No.

### md:in(2, \[1, 7, 4, 2\])

Yes.

### md:member(2, \[1, 7, 4, 2\])

Yes.

### md:member(2, \[7, 4, 2\])

Yes.

### md:in(3, \[1, 7, 4, 2\])

No.

### md:member(3, \[1, 7, 4, 2\])

No.

### md:member(3, \[7, 4, 2\])

No.

### md:in(8, \[6, 7, 9, 2\])

No.

### md:list(\[6, 7, 9, 2\])

Yes.

### md:member(8, \[6, 7, 9, 2\])

No.

### md:member(8, \[7, 9, 2\])

No.

### md:in(2, \[2, -1, -5, 0\])

Yes.

### md:list(\[2, -1, -5, 0\])

Yes.

### md:member(2, \[2, -1, -5, 0\])

Yes.

### md:in(4, \[1, 7, 4, 2\])

Yes.

### md:member(4, \[1, 7, 4, 2\])

Yes.

### md:member(4, \[7, 4, 2\])

Yes.

### md:in(5, \[1, 7, 4, 2\])

No.

### md:member(5, \[1, 7, 4, 2\])

No.

### md:member(5, \[7, 4, 2\])

No.

### md:in(10, \[6, 7, 9, 2\])

No.

### md:member(10, \[6, 7, 9, 2\])

No.

### md:in(0, \[2, -1, -5, 0\])

Yes.

### md:member(0, \[2, -1, -5, 0\])

Yes.

### md:member(0, \[-1, -5, 0\])

Yes.

### md:in(6, \[1, 7, 4, 2\])

No.

### md:member(6, \[1, 7, 4, 2\])

No.

### md:member(6, \[7, 4, 2\])

No.

### md:in(11, \[6, 7, 9, 2\])

No.

### md:member(11, \[6, 7, 9, 2\])

No.

### md:member(11, \[7, 9, 2\])

No.

### md:in(-1, \[2, -1, -5, 0\])

Yes.

### md:member(-1, \[2, -1, -5, 0\])

Yes.

### md:member(-1, \[-1, -5, 0\])

Yes.

### md:in(7, \[1, 7, 4, 2\])

Yes.

### md:member(7, \[1, 7, 4, 2\])

Yes.

### md:member(7, \[7, 4, 2\])

Yes.

### md:in(8, \[1, 7, 4, 2\])

No.

### md:member(8, \[1, 7, 4, 2\])

No.

### md:member(8, \[7, 4, 2\])

No.

### md:in(13, \[6, 7, 9, 2\])

No.

### md:member(13, \[6, 7, 9, 2\])

No.

### md:member(13, \[7, 9, 2\])

No.

### md:in(-3, \[2, -1, -5, 0\])

No.

### md:member(-3, \[2, -1, -5, 0\])

No.

### md:member(-3, \[-1, -5, 0\])

No.

### md:join(\[`all([1, 7, 4, 2])`, `one(8)`\], ?Q)

- md:join(\[`all([1, 7, 4, 2])`, `one(8)`\], \[1, 7, 4, 2, 8\])

### md:append(\[1, 7, 4, 2\], \[8\], ?M11)

- md:append(\[1, 7, 4, 2\], \[8\], \[1, 7, 4, 2, 8\])

### md:append(\[7, 4, 2\], \[8\], ?N11)

- md:append(\[7, 4, 2\], \[8\], \[7, 4, 2, 8\])

### md:in(1, \[1, 7, 4, 6\])

Yes.

### md:list(\[1, 7, 4, 6\])

Yes.

### md:member(1, \[1, 7, 4, 6\])

Yes.

### md:member(1, \[7, 4, 6\])

No.

### md:in(2, \[1, 7, 4, 6\])

No.

### md:member(2, \[1, 7, 4, 6\])

No.

### md:member(2, \[7, 4, 6\])

No.

### md:in(7, \[10, 7, 9, 2\])

Yes.

### md:list(\[10, 7, 9, 2\])

Yes.

### md:member(7, \[10, 7, 9, 2\])

Yes.

### md:in(3, \[1, 7, 4, 6\])

No.

### md:member(3, \[1, 7, 4, 6\])

No.

### md:member(3, \[7, 4, 6\])

No.

### md:in(8, \[10, 7, 9, 2\])

No.

### md:member(8, \[10, 7, 9, 2\])

No.

### md:in(2, \[-2, -1, -5, 0\])

No.

### md:list(\[-2, -1, -5, 0\])

Yes.

### md:member(2, \[-2, -1, -5, 0\])

No.

### md:join(\[`all([1, 7, 4, 6])`, `one(3)`\], ?Q)

- md:join(\[`all([1, 7, 4, 6])`, `one(3)`\], \[1, 7, 4, 6, 3\])

### md:append(\[1, 7, 4, 6\], \[3\], ?O11)

- md:append(\[1, 7, 4, 6\], \[3\], \[1, 7, 4, 6, 3\])

### md:append(\[7, 4, 6\], \[3\], ?P11)

- md:append(\[7, 4, 6\], \[3\], \[7, 4, 6, 3\])

### md:in(4, \[1, 7, 4, 6\])

Yes.

### md:member(4, \[1, 7, 4, 6\])

Yes.

### md:member(4, \[7, 4, 6\])

Yes.

### md:in(5, \[1, 7, 4, 6\])

No.

### md:member(5, \[1, 7, 4, 6\])

No.

### md:member(5, \[7, 4, 6\])

No.

### md:in(10, \[10, 7, 9, 2\])

Yes.

### md:member(10, \[10, 7, 9, 2\])

Yes.

### md:in(6, \[1, 7, 4, 6\])

Yes.

### md:member(6, \[1, 7, 4, 6\])

Yes.

### md:member(6, \[7, 4, 6\])

Yes.

### md:in(7, \[1, 7, 4, 6\])

Yes.

### md:member(7, \[1, 7, 4, 6\])

Yes.

### md:member(7, \[7, 4, 6\])

Yes.

### md:in(8, \[1, 7, 4, 6\])

No.

### md:member(8, \[1, 7, 4, 6\])

No.

### md:member(8, \[7, 4, 6\])

No.

### md:in(13, \[10, 7, 9, 2\])

No.

### md:member(13, \[10, 7, 9, 2\])

No.

### md:in(-3, \[-2, -1, -5, 0\])

No.

### md:member(-3, \[-2, -1, -5, 0\])

No.

### md:join(\[`all([1, 7, 4, 6])`, `one(8)`\], ?Q)

- md:join(\[`all([1, 7, 4, 6])`, `one(8)`\], \[1, 7, 4, 6, 8\])

### md:append(\[1, 7, 4, 6\], \[8\], ?Q11)

- md:append(\[1, 7, 4, 6\], \[8\], \[1, 7, 4, 6, 8\])

### md:append(\[7, 4, 6\], \[8\], ?R11)

- md:append(\[7, 4, 6\], \[8\], \[7, 4, 6, 8\])

### md:in(1, \[1, 7, 4, 8\])

Yes.

### md:list(\[1, 7, 4, 8\])

Yes.

### md:member(1, \[1, 7, 4, 8\])

Yes.

### md:member(1, \[7, 4, 8\])

No.

### md:in(2, \[1, 7, 4, 8\])

No.

### md:member(2, \[1, 7, 4, 8\])

No.

### md:member(2, \[7, 4, 8\])

No.

### md:in(7, \[12, 7, 9, 2\])

Yes.

### md:list(\[12, 7, 9, 2\])

Yes.

### md:member(7, \[12, 7, 9, 2\])

Yes.

### md:in(3, \[1, 7, 4, 8\])

No.

### md:member(3, \[1, 7, 4, 8\])

No.

### md:member(3, \[7, 4, 8\])

No.

### md:in(8, \[12, 7, 9, 2\])

No.

### md:member(8, \[12, 7, 9, 2\])

No.

### md:in(2, \[-4, -1, -5, 0\])

No.

### md:list(\[-4, -1, -5, 0\])

Yes.

### md:member(2, \[-4, -1, -5, 0\])

No.

### md:join(\[`all([1, 7, 4, 8])`, `one(3)`\], ?Q)

- md:join(\[`all([1, 7, 4, 8])`, `one(3)`\], \[1, 7, 4, 8, 3\])

### md:append(\[1, 7, 4, 8\], \[3\], ?S11)

- md:append(\[1, 7, 4, 8\], \[3\], \[1, 7, 4, 8, 3\])

### md:append(\[7, 4, 8\], \[3\], ?T11)

- md:append(\[7, 4, 8\], \[3\], \[7, 4, 8, 3\])

### md:in(4, \[1, 7, 4, 8\])

Yes.

### md:member(4, \[1, 7, 4, 8\])

Yes.

### md:member(4, \[7, 4, 8\])

Yes.

### md:in(5, \[1, 7, 4, 8\])

No.

### md:member(5, \[1, 7, 4, 8\])

No.

### md:member(5, \[7, 4, 8\])

No.

### md:in(10, \[12, 7, 9, 2\])

No.

### md:member(10, \[12, 7, 9, 2\])

No.

### md:in(0, \[-4, -1, -5, 0\])

Yes.

### md:member(0, \[-4, -1, -5, 0\])

Yes.

### md:in(6, \[1, 7, 4, 8\])

No.

### md:member(6, \[1, 7, 4, 8\])

No.

### md:member(6, \[7, 4, 8\])

No.

### md:in(11, \[12, 7, 9, 2\])

No.

### md:member(11, \[12, 7, 9, 2\])

No.

### md:in(-1, \[-4, -1, -5, 0\])

Yes.

### md:member(-1, \[-4, -1, -5, 0\])

Yes.

### md:in(7, \[1, 7, 4, 8\])

Yes.

### md:member(7, \[1, 7, 4, 8\])

Yes.

### md:member(7, \[7, 4, 8\])

Yes.

### md:in(8, \[1, 7, 4, 8\])

Yes.

### md:member(8, \[1, 7, 4, 8\])

Yes.

### md:member(8, \[7, 4, 8\])

Yes.

### md:in(1, \[1, 7, 5, 2\])

Yes.

### md:list(\[1, 7, 5, 2\])

Yes.

### md:member(1, \[1, 7, 5, 2\])

Yes.

### md:member(1, \[7, 5, 2\])

No.

### md:in(2, \[1, 7, 5, 2\])

Yes.

### md:member(2, \[1, 7, 5, 2\])

Yes.

### md:member(2, \[7, 5, 2\])

Yes.

### md:in(3, \[1, 7, 5, 2\])

No.

### md:member(3, \[1, 7, 5, 2\])

No.

### md:member(3, \[7, 5, 2\])

No.

### md:in(8, \[6, 8, 9, 2\])

Yes.

### md:list(\[6, 8, 9, 2\])

Yes.

### md:member(8, \[6, 8, 9, 2\])

Yes.

### md:in(4, \[1, 7, 5, 2\])

No.

### md:member(4, \[1, 7, 5, 2\])

No.

### md:member(4, \[7, 5, 2\])

No.

### md:in(9, \[6, 8, 9, 2\])

Yes.

### md:member(9, \[6, 8, 9, 2\])

Yes.

### md:member(9, \[8, 9, 2\])

Yes.

### md:in(5, \[1, 7, 5, 2\])

Yes.

### md:member(5, \[1, 7, 5, 2\])

Yes.

### md:member(5, \[7, 5, 2\])

Yes.

### md:in(6, \[1, 7, 5, 2\])

No.

### md:member(6, \[1, 7, 5, 2\])

No.

### md:member(6, \[7, 5, 2\])

No.

### md:in(11, \[6, 8, 9, 2\])

No.

### md:member(11, \[6, 8, 9, 2\])

No.

### md:member(11, \[8, 9, 2\])

No.

### md:in(-1, \[2, -2, -5, 0\])

No.

### md:list(\[2, -2, -5, 0\])

Yes.

### md:member(-1, \[2, -2, -5, 0\])

No.

### md:member(-1, \[-2, -5, 0\])

No.

### md:join(\[`all([1, 7, 5, 2])`, `one(6)`\], ?Q)

- md:join(\[`all([1, 7, 5, 2])`, `one(6)`\], \[1, 7, 5, 2, 6\])

### md:append(\[1, 7, 5, 2\], \[6\], ?U11)

- md:append(\[1, 7, 5, 2\], \[6\], \[1, 7, 5, 2, 6\])

### md:append(\[7, 5, 2\], \[6\], ?V11)

- md:append(\[7, 5, 2\], \[6\], \[7, 5, 2, 6\])

### md:in(7, \[1, 7, 5, 2\])

Yes.

### md:member(7, \[1, 7, 5, 2\])

Yes.

### md:member(7, \[7, 5, 2\])

Yes.

### md:in(8, \[1, 7, 5, 2\])

No.

### md:member(8, \[1, 7, 5, 2\])

No.

### md:member(8, \[7, 5, 2\])

No.

### md:in(13, \[6, 8, 9, 2\])

No.

### md:member(13, \[6, 8, 9, 2\])

No.

### md:member(13, \[8, 9, 2\])

No.

### md:in(-3, \[2, -2, -5, 0\])

No.

### md:member(-3, \[2, -2, -5, 0\])

No.

### md:member(-3, \[-2, -5, 0\])

No.

### md:join(\[`all([1, 7, 5, 2])`, `one(8)`\], ?Q)

- md:join(\[`all([1, 7, 5, 2])`, `one(8)`\], \[1, 7, 5, 2, 8\])

### md:append(\[1, 7, 5, 2\], \[8\], ?W11)

- md:append(\[1, 7, 5, 2\], \[8\], \[1, 7, 5, 2, 8\])

### md:append(\[7, 5, 2\], \[8\], ?X11)

- md:append(\[7, 5, 2\], \[8\], \[7, 5, 2, 8\])

### md:in(1, \[1, 7, 5, 3\])

Yes.

### md:list(\[1, 7, 5, 3\])

Yes.

### md:member(1, \[1, 7, 5, 3\])

Yes.

### md:member(1, \[7, 5, 3\])

No.

### md:member(1, \[5, 3\])

No.

### md:in(2, \[1, 7, 5, 3\])

No.

### md:member(2, \[1, 7, 5, 3\])

No.

### md:member(2, \[7, 5, 3\])

No.

### md:member(2, \[5, 3\])

No.

### md:in(7, \[7, 8, 9, 2\])

Yes.

### md:list(\[7, 8, 9, 2\])

Yes.

### md:member(7, \[7, 8, 9, 2\])

Yes.

### md:in(3, \[1, 7, 5, 3\])

Yes.

### md:member(3, \[1, 7, 5, 3\])

Yes.

### md:member(3, \[7, 5, 3\])

Yes.

### md:member(3, \[5, 3\])

Yes.

### md:in(4, \[1, 7, 5, 3\])

No.

### md:member(4, \[1, 7, 5, 3\])

No.

### md:member(4, \[7, 5, 3\])

No.

### md:member(4, \[5, 3\])

No.

### md:in(9, \[7, 8, 9, 2\])

Yes.

### md:member(9, \[7, 8, 9, 2\])

Yes.

### md:in(5, \[1, 7, 5, 3\])

Yes.

### md:member(5, \[1, 7, 5, 3\])

Yes.

### md:member(5, \[7, 5, 3\])

Yes.

### md:member(5, \[5, 3\])

Yes.

### md:in(6, \[1, 7, 5, 3\])

No.

### md:member(6, \[1, 7, 5, 3\])

No.

### md:member(6, \[7, 5, 3\])

No.

### md:member(6, \[5, 3\])

No.

### md:in(11, \[7, 8, 9, 2\])

No.

### md:member(11, \[7, 8, 9, 2\])

No.

### md:in(-1, \[1, -2, -5, 0\])

No.

### md:list(\[1, -2, -5, 0\])

Yes.

### md:member(-1, \[1, -2, -5, 0\])

No.

### md:join(\[`all([1, 7, 5, 3])`, `one(6)`\], ?Q)

- md:join(\[`all([1, 7, 5, 3])`, `one(6)`\], \[1, 7, 5, 3, 6\])

### md:append(\[1, 7, 5, 3\], \[6\], ?Y11)

- md:append(\[1, 7, 5, 3\], \[6\], \[1, 7, 5, 3, 6\])

### md:append(\[7, 5, 3\], \[6\], ?Z11)

- md:append(\[7, 5, 3\], \[6\], \[7, 5, 3, 6\])

### md:append(\[5, 3\], \[6\], ?A12)

- md:append(\[5, 3\], \[6\], \[5, 3, 6\])

### md:in(7, \[1, 7, 5, 3\])

Yes.

### md:member(7, \[1, 7, 5, 3\])

Yes.

### md:member(7, \[7, 5, 3\])

Yes.

### md:member(7, \[5, 3\])

No.

### md:in(8, \[1, 7, 5, 3\])

No.

### md:member(8, \[1, 7, 5, 3\])

No.

### md:member(8, \[7, 5, 3\])

No.

### md:member(8, \[5, 3\])

No.

### md:in(13, \[7, 8, 9, 2\])

No.

### md:member(13, \[7, 8, 9, 2\])

No.

### md:in(-3, \[1, -2, -5, 0\])

No.

### md:member(-3, \[1, -2, -5, 0\])

No.

### md:join(\[`all([1, 7, 5, 3])`, `one(8)`\], ?Q)

- md:join(\[`all([1, 7, 5, 3])`, `one(8)`\], \[1, 7, 5, 3, 8\])

### md:append(\[1, 7, 5, 3\], \[8\], ?B12)

- md:append(\[1, 7, 5, 3\], \[8\], \[1, 7, 5, 3, 8\])

### md:append(\[7, 5, 3\], \[8\], ?C12)

- md:append(\[7, 5, 3\], \[8\], \[7, 5, 3, 8\])

### md:append(\[5, 3\], \[8\], ?D12)

- md:append(\[5, 3\], \[8\], \[5, 3, 8\])

### md:in(1, \[1, 7, 5, 8\])

Yes.

### md:list(\[1, 7, 5, 8\])

Yes.

### md:member(1, \[1, 7, 5, 8\])

Yes.

### md:member(1, \[7, 5, 8\])

No.

### md:in(2, \[1, 7, 5, 8\])

No.

### md:member(2, \[1, 7, 5, 8\])

No.

### md:member(2, \[7, 5, 8\])

No.

### md:in(7, \[12, 8, 9, 2\])

No.

### md:list(\[12, 8, 9, 2\])

Yes.

### md:member(7, \[12, 8, 9, 2\])

No.

### md:in(3, \[-4, -2, -5, 0\])

No.

### md:list(\[-4, -2, -5, 0\])

Yes.

### md:member(3, \[-4, -2, -5, 0\])

No.

### md:member(3, \[-2, -5, 0\])

No.

### md:member(3, \[-5, 0\])

No.

### md:join(\[`all([1, 7, 5, 8])`, `one(2)`\], ?Q)

- md:join(\[`all([1, 7, 5, 8])`, `one(2)`\], \[1, 7, 5, 8, 2\])

### md:append(\[1, 7, 5, 8\], \[2\], ?E12)

- md:append(\[1, 7, 5, 8\], \[2\], \[1, 7, 5, 8, 2\])

### md:append(\[7, 5, 8\], \[2\], ?F12)

- md:append(\[7, 5, 8\], \[2\], \[7, 5, 8, 2\])

### md:in(3, \[1, 7, 5, 8\])

No.

### md:member(3, \[1, 7, 5, 8\])

No.

### md:member(3, \[7, 5, 8\])

No.

### md:in(8, \[12, 8, 9, 2\])

Yes.

### md:member(8, \[12, 8, 9, 2\])

Yes.

### md:in(4, \[1, 7, 5, 8\])

No.

### md:member(4, \[1, 7, 5, 8\])

No.

### md:member(4, \[7, 5, 8\])

No.

### md:in(9, \[12, 8, 9, 2\])

Yes.

### md:member(9, \[12, 8, 9, 2\])

Yes.

### md:in(5, \[1, 7, 5, 8\])

Yes.

### md:member(5, \[1, 7, 5, 8\])

Yes.

### md:member(5, \[7, 5, 8\])

Yes.

### md:in(6, \[1, 7, 5, 8\])

No.

### md:member(6, \[1, 7, 5, 8\])

No.

### md:member(6, \[7, 5, 8\])

No.

### md:in(11, \[12, 8, 9, 2\])

No.

### md:member(11, \[12, 8, 9, 2\])

No.

### md:in(-1, \[-4, -2, -5, 0\])

No.

### md:member(-1, \[-4, -2, -5, 0\])

No.

### md:join(\[`all([1, 7, 5, 8])`, `one(6)`\], ?Q)

- md:join(\[`all([1, 7, 5, 8])`, `one(6)`\], \[1, 7, 5, 8, 6\])

### md:append(\[1, 7, 5, 8\], \[6\], ?G12)

- md:append(\[1, 7, 5, 8\], \[6\], \[1, 7, 5, 8, 6\])

### md:append(\[7, 5, 8\], \[6\], ?H12)

- md:append(\[7, 5, 8\], \[6\], \[7, 5, 8, 6\])

### md:in(7, \[1, 7, 5, 8\])

Yes.

### md:member(7, \[1, 7, 5, 8\])

Yes.

### md:member(7, \[7, 5, 8\])

Yes.

### md:in(8, \[1, 7, 5, 8\])

Yes.

### md:member(8, \[1, 7, 5, 8\])

Yes.

### md:member(8, \[7, 5, 8\])

Yes.

### md:in(1, \[1, 8, 2, 5\])

Yes.

### md:list(\[1, 8, 2, 5\])

Yes.

### md:member(1, \[1, 8, 2, 5\])

Yes.

### md:member(1, \[8, 2, 5\])

No.

### md:in(2, \[1, 8, 2, 5\])

Yes.

### md:member(2, \[1, 8, 2, 5\])

Yes.

### md:member(2, \[8, 2, 5\])

Yes.

### md:in(3, \[1, 8, 2, 5\])

No.

### md:member(3, \[1, 8, 2, 5\])

No.

### md:member(3, \[8, 2, 5\])

No.

### md:in(8, \[9, 5, 10, 2\])

No.

### md:list(\[9, 5, 10, 2\])

Yes.

### md:member(8, \[9, 5, 10, 2\])

No.

### md:in(2, \[-1, 1, -6, 0\])

No.

### md:list(\[-1, 1, -6, 0\])

Yes.

### md:member(2, \[-1, 1, -6, 0\])

No.

### md:member(2, \[1, -6, 0\])

No.

### md:join(\[`all([1, 8, 2, 5])`, `one(3)`\], ?Q)

- md:join(\[`all([1, 8, 2, 5])`, `one(3)`\], \[1, 8, 2, 5, 3\])

### md:append(\[1, 8, 2, 5\], \[3\], ?I12)

- md:append(\[1, 8, 2, 5\], \[3\], \[1, 8, 2, 5, 3\])

### md:append(\[8, 2, 5\], \[3\], ?J12)

- md:append(\[8, 2, 5\], \[3\], \[8, 2, 5, 3\])

### md:in(4, \[1, 8, 2, 5\])

No.

### md:member(4, \[1, 8, 2, 5\])

No.

### md:member(4, \[8, 2, 5\])

No.

### md:in(9, \[9, 5, 10, 2\])

Yes.

### md:member(9, \[9, 5, 10, 2\])

Yes.

### md:in(5, \[1, 8, 2, 5\])

Yes.

### md:member(5, \[1, 8, 2, 5\])

Yes.

### md:member(5, \[8, 2, 5\])

Yes.

### md:in(6, \[1, 8, 2, 5\])

No.

### md:member(6, \[1, 8, 2, 5\])

No.

### md:member(6, \[8, 2, 5\])

No.

### md:in(11, \[9, 5, 10, 2\])

No.

### md:member(11, \[9, 5, 10, 2\])

No.

### md:in(-1, \[-1, 1, -6, 0\])

Yes.

### md:member(-1, \[-1, 1, -6, 0\])

Yes.

### md:in(7, \[1, 8, 2, 5\])

No.

### md:member(7, \[1, 8, 2, 5\])

No.

### md:member(7, \[8, 2, 5\])

No.

### md:in(12, \[9, 5, 10, 2\])

No.

### md:member(12, \[9, 5, 10, 2\])

No.

### md:member(12, \[5, 10, 2\])

No.

### md:member(12, \[10, 2\])

No.

### md:in(-2, \[-1, 1, -6, 0\])

No.

### md:member(-2, \[-1, 1, -6, 0\])

No.

### md:member(-2, \[1, -6, 0\])

No.

### md:join(\[`all([1, 8, 2, 5])`, `one(7)`\], ?Q)

- md:join(\[`all([1, 8, 2, 5])`, `one(7)`\], \[1, 8, 2, 5, 7\])

### md:append(\[1, 8, 2, 5\], \[7\], ?K12)

- md:append(\[1, 8, 2, 5\], \[7\], \[1, 8, 2, 5, 7\])

### md:append(\[8, 2, 5\], \[7\], ?L12)

- md:append(\[8, 2, 5\], \[7\], \[8, 2, 5, 7\])

### md:in(8, \[1, 8, 2, 5\])

Yes.

### md:member(8, \[1, 8, 2, 5\])

Yes.

### md:member(8, \[8, 2, 5\])

Yes.

### md:in(1, \[1, 8, 2, 7\])

Yes.

### md:list(\[1, 8, 2, 7\])

Yes.

### md:member(1, \[1, 8, 2, 7\])

Yes.

### md:member(1, \[8, 2, 7\])

No.

### md:in(2, \[1, 8, 2, 7\])

Yes.

### md:member(2, \[1, 8, 2, 7\])

Yes.

### md:member(2, \[8, 2, 7\])

Yes.

### md:in(3, \[1, 8, 2, 7\])

No.

### md:member(3, \[1, 8, 2, 7\])

No.

### md:member(3, \[8, 2, 7\])

No.

### md:in(8, \[11, 5, 10, 2\])

No.

### md:list(\[11, 5, 10, 2\])

Yes.

### md:member(8, \[11, 5, 10, 2\])

No.

### md:in(2, \[-3, 1, -6, 0\])

No.

### md:list(\[-3, 1, -6, 0\])

Yes.

### md:member(2, \[-3, 1, -6, 0\])

No.

### md:join(\[`all([1, 8, 2, 7])`, `one(3)`\], ?Q)

- md:join(\[`all([1, 8, 2, 7])`, `one(3)`\], \[1, 8, 2, 7, 3\])

### md:append(\[1, 8, 2, 7\], \[3\], ?M12)

- md:append(\[1, 8, 2, 7\], \[3\], \[1, 8, 2, 7, 3\])

### md:append(\[8, 2, 7\], \[3\], ?N12)

- md:append(\[8, 2, 7\], \[3\], \[8, 2, 7, 3\])

### md:in(4, \[1, 8, 2, 7\])

No.

### md:member(4, \[1, 8, 2, 7\])

No.

### md:member(4, \[8, 2, 7\])

No.

### md:in(9, \[11, 5, 10, 2\])

No.

### md:member(9, \[11, 5, 10, 2\])

No.

### md:in(1, \[-3, 1, -6, 0\])

Yes.

### md:member(1, \[-3, 1, -6, 0\])

Yes.

### md:in(5, \[1, 8, 2, 7\])

No.

### md:member(5, \[1, 8, 2, 7\])

No.

### md:member(5, \[8, 2, 7\])

No.

### md:in(10, \[11, 5, 10, 2\])

Yes.

### md:member(10, \[11, 5, 10, 2\])

Yes.

### md:in(6, \[1, 8, 2, 7\])

No.

### md:member(6, \[1, 8, 2, 7\])

No.

### md:member(6, \[8, 2, 7\])

No.

### md:in(11, \[11, 5, 10, 2\])

Yes.

### md:member(11, \[11, 5, 10, 2\])

Yes.

### md:in(7, \[1, 8, 2, 7\])

Yes.

### md:member(7, \[1, 8, 2, 7\])

Yes.

### md:member(7, \[8, 2, 7\])

Yes.

### md:in(8, \[1, 8, 2, 7\])

Yes.

### md:member(8, \[1, 8, 2, 7\])

Yes.

### md:member(8, \[8, 2, 7\])

Yes.

### md:in(1, \[1, 8, 4, 2\])

Yes.

### md:list(\[1, 8, 4, 2\])

Yes.

### md:member(1, \[1, 8, 4, 2\])

Yes.

### md:member(1, \[8, 4, 2\])

No.

### md:in(2, \[1, 8, 4, 2\])

Yes.

### md:member(2, \[1, 8, 4, 2\])

Yes.

### md:member(2, \[8, 4, 2\])

Yes.

### md:in(3, \[1, 8, 4, 2\])

No.

### md:member(3, \[1, 8, 4, 2\])

No.

### md:member(3, \[8, 4, 2\])

No.

### md:in(8, \[6, 7, 10, 2\])

No.

### md:list(\[6, 7, 10, 2\])

Yes.

### md:member(8, \[6, 7, 10, 2\])

No.

### md:member(8, \[7, 10, 2\])

No.

### md:in(2, \[2, -1, -6, 0\])

Yes.

### md:list(\[2, -1, -6, 0\])

Yes.

### md:member(2, \[2, -1, -6, 0\])

Yes.

### md:in(4, \[1, 8, 4, 2\])

Yes.

### md:member(4, \[1, 8, 4, 2\])

Yes.

### md:member(4, \[8, 4, 2\])

Yes.

### md:in(5, \[1, 8, 4, 2\])

No.

### md:member(5, \[1, 8, 4, 2\])

No.

### md:member(5, \[8, 4, 2\])

No.

### md:in(10, \[6, 7, 10, 2\])

Yes.

### md:member(10, \[6, 7, 10, 2\])

Yes.

### md:in(6, \[1, 8, 4, 2\])

No.

### md:member(6, \[1, 8, 4, 2\])

No.

### md:member(6, \[8, 4, 2\])

No.

### md:in(11, \[6, 7, 10, 2\])

No.

### md:member(11, \[6, 7, 10, 2\])

No.

### md:in(-1, \[2, -1, -6, 0\])

Yes.

### md:member(-1, \[2, -1, -6, 0\])

Yes.

### md:in(7, \[1, 8, 4, 2\])

No.

### md:member(7, \[1, 8, 4, 2\])

No.

### md:member(7, \[8, 4, 2\])

No.

### md:in(12, \[6, 7, 10, 2\])

No.

### md:member(12, \[6, 7, 10, 2\])

No.

### md:member(12, \[7, 10, 2\])

No.

### md:in(-2, \[2, -1, -6, 0\])

No.

### md:member(-2, \[2, -1, -6, 0\])

No.

### md:member(-2, \[-1, -6, 0\])

No.

### md:join(\[`all([1, 8, 4, 2])`, `one(7)`\], ?Q)

- md:join(\[`all([1, 8, 4, 2])`, `one(7)`\], \[1, 8, 4, 2, 7\])

### md:append(\[1, 8, 4, 2\], \[7\], ?O12)

- md:append(\[1, 8, 4, 2\], \[7\], \[1, 8, 4, 2, 7\])

### md:append(\[8, 4, 2\], \[7\], ?P12)

- md:append(\[8, 4, 2\], \[7\], \[8, 4, 2, 7\])

### md:in(8, \[1, 8, 4, 2\])

Yes.

### md:member(8, \[1, 8, 4, 2\])

Yes.

### md:member(8, \[8, 4, 2\])

Yes.

### md:in(1, \[1, 8, 4, 7\])

Yes.

### md:list(\[1, 8, 4, 7\])

Yes.

### md:member(1, \[1, 8, 4, 7\])

Yes.

### md:member(1, \[8, 4, 7\])

No.

### md:in(2, \[1, 8, 4, 7\])

No.

### md:member(2, \[1, 8, 4, 7\])

No.

### md:member(2, \[8, 4, 7\])

No.

### md:in(7, \[11, 7, 10, 2\])

Yes.

### md:list(\[11, 7, 10, 2\])

Yes.

### md:member(7, \[11, 7, 10, 2\])

Yes.

### md:in(3, \[1, 8, 4, 7\])

No.

### md:member(3, \[1, 8, 4, 7\])

No.

### md:member(3, \[8, 4, 7\])

No.

### md:in(8, \[11, 7, 10, 2\])

No.

### md:member(8, \[11, 7, 10, 2\])

No.

### md:in(2, \[-3, -1, -6, 0\])

No.

### md:list(\[-3, -1, -6, 0\])

Yes.

### md:member(2, \[-3, -1, -6, 0\])

No.

### md:join(\[`all([1, 8, 4, 7])`, `one(3)`\], ?Q)

- md:join(\[`all([1, 8, 4, 7])`, `one(3)`\], \[1, 8, 4, 7, 3\])

### md:append(\[1, 8, 4, 7\], \[3\], ?Q12)

- md:append(\[1, 8, 4, 7\], \[3\], \[1, 8, 4, 7, 3\])

### md:append(\[8, 4, 7\], \[3\], ?R12)

- md:append(\[8, 4, 7\], \[3\], \[8, 4, 7, 3\])

### md:in(4, \[1, 8, 4, 7\])

Yes.

### md:member(4, \[1, 8, 4, 7\])

Yes.

### md:member(4, \[8, 4, 7\])

Yes.

### md:in(5, \[1, 8, 4, 7\])

No.

### md:member(5, \[1, 8, 4, 7\])

No.

### md:member(5, \[8, 4, 7\])

No.

### md:in(10, \[11, 7, 10, 2\])

Yes.

### md:member(10, \[11, 7, 10, 2\])

Yes.

### md:in(6, \[1, 8, 4, 7\])

No.

### md:member(6, \[1, 8, 4, 7\])

No.

### md:member(6, \[8, 4, 7\])

No.

### md:in(11, \[11, 7, 10, 2\])

Yes.

### md:member(11, \[11, 7, 10, 2\])

Yes.

### md:in(7, \[1, 8, 4, 7\])

Yes.

### md:member(7, \[1, 8, 4, 7\])

Yes.

### md:member(7, \[8, 4, 7\])

Yes.

### md:in(8, \[1, 8, 4, 7\])

Yes.

### md:member(8, \[1, 8, 4, 7\])

Yes.

### md:member(8, \[8, 4, 7\])

Yes.

### md:in(1, \[1, 8, 5, 2\])

Yes.

### md:list(\[1, 8, 5, 2\])

Yes.

### md:member(1, \[1, 8, 5, 2\])

Yes.

### md:member(1, \[8, 5, 2\])

No.

### md:in(2, \[1, 8, 5, 2\])

Yes.

### md:member(2, \[1, 8, 5, 2\])

Yes.

### md:member(2, \[8, 5, 2\])

Yes.

### md:in(3, \[1, 8, 5, 2\])

No.

### md:member(3, \[1, 8, 5, 2\])

No.

### md:member(3, \[8, 5, 2\])

No.

### md:in(8, \[6, 8, 10, 2\])

Yes.

### md:list(\[6, 8, 10, 2\])

Yes.

### md:member(8, \[6, 8, 10, 2\])

Yes.

### md:in(4, \[1, 8, 5, 2\])

No.

### md:member(4, \[1, 8, 5, 2\])

No.

### md:member(4, \[8, 5, 2\])

No.

### md:in(9, \[6, 8, 10, 2\])

No.

### md:member(9, \[6, 8, 10, 2\])

No.

### md:member(9, \[8, 10, 2\])

No.

### md:in(1, \[2, -2, -6, 0\])

No.

### md:list(\[2, -2, -6, 0\])

Yes.

### md:member(1, \[2, -2, -6, 0\])

No.

### md:join(\[`all([1, 8, 5, 2])`, `one(4)`\], ?Q)

- md:join(\[`all([1, 8, 5, 2])`, `one(4)`\], \[1, 8, 5, 2, 4\])

### md:append(\[1, 8, 5, 2\], \[4\], ?S12)

- md:append(\[1, 8, 5, 2\], \[4\], \[1, 8, 5, 2, 4\])

### md:append(\[8, 5, 2\], \[4\], ?T12)

- md:append(\[8, 5, 2\], \[4\], \[8, 5, 2, 4\])

### md:in(5, \[1, 8, 5, 2\])

Yes.

### md:member(5, \[1, 8, 5, 2\])

Yes.

### md:member(5, \[8, 5, 2\])

Yes.

### md:in(6, \[1, 8, 5, 2\])

No.

### md:member(6, \[1, 8, 5, 2\])

No.

### md:in(11, \[6, 8, 10, 2\])

No.

### md:member(11, \[6, 8, 10, 2\])

No.

### md:in(-1, \[2, -2, -6, 0\])

No.

### md:member(-1, \[2, -2, -6, 0\])

No.

### md:member(-1, \[-2, -6, 0\])

No.

### md:join(\[`all([1, 8, 5, 2])`, `one(6)`\], ?Q)

- md:join(\[`all([1, 8, 5, 2])`, `one(6)`\], \[1, 8, 5, 2, 6\])

### md:append(\[1, 8, 5, 2\], \[6\], ?U12)

- md:append(\[1, 8, 5, 2\], \[6\], \[1, 8, 5, 2, 6\])

### md:append(\[8, 5, 2\], \[6\], ?V12)

- md:append(\[8, 5, 2\], \[6\], \[8, 5, 2, 6\])

### md:in(7, \[1, 8, 5, 2\])

No.

### md:member(7, \[1, 8, 5, 2\])

No.

### md:in(12, \[6, 8, 10, 2\])

No.

### md:member(12, \[6, 8, 10, 2\])

No.

### md:member(12, \[8, 10, 2\])

No.

### md:in(-2, \[2, -2, -6, 0\])

Yes.

### md:member(-2, \[2, -2, -6, 0\])

Yes.

### md:member(-2, \[-2, -6, 0\])

Yes.

### md:in(8, \[1, 8, 5, 2\])

Yes.

### md:member(8, \[1, 8, 5, 2\])

Yes.

### md:in(1, \[1, 8, 5, 3\])

Yes.

### md:list(\[1, 8, 5, 3\])

Yes.

### md:member(1, \[1, 8, 5, 3\])

Yes.

### md:member(1, \[8, 5, 3\])

No.

### md:in(2, \[1, 8, 5, 3\])

No.

### md:member(2, \[1, 8, 5, 3\])

No.

### md:member(2, \[8, 5, 3\])

No.

### md:in(7, \[7, 8, 10, 2\])

Yes.

### md:list(\[7, 8, 10, 2\])

Yes.

### md:member(7, \[7, 8, 10, 2\])

Yes.

### md:in(3, \[1, 8, 5, 3\])

Yes.

### md:member(3, \[1, 8, 5, 3\])

Yes.

### md:member(3, \[8, 5, 3\])

Yes.

### md:in(4, \[1, 8, 5, 3\])

No.

### md:member(4, \[1, 8, 5, 3\])

No.

### md:member(4, \[8, 5, 3\])

No.

### md:in(9, \[7, 8, 10, 2\])

No.

### md:member(9, \[7, 8, 10, 2\])

No.

### md:in(1, \[1, -2, -6, 0\])

Yes.

### md:list(\[1, -2, -6, 0\])

Yes.

### md:member(1, \[1, -2, -6, 0\])

Yes.

### md:in(5, \[1, 8, 5, 3\])

Yes.

### md:member(5, \[1, 8, 5, 3\])

Yes.

### md:member(5, \[8, 5, 3\])

Yes.

### md:in(6, \[1, 8, 5, 3\])

No.

### md:member(6, \[1, 8, 5, 3\])

No.

### md:member(6, \[8, 5, 3\])

No.

### md:in(11, \[7, 8, 10, 2\])

No.

### md:member(11, \[7, 8, 10, 2\])

No.

### md:in(-1, \[1, -2, -6, 0\])

No.

### md:member(-1, \[1, -2, -6, 0\])

No.

### md:join(\[`all([1, 8, 5, 3])`, `one(6)`\], ?Q)

- md:join(\[`all([1, 8, 5, 3])`, `one(6)`\], \[1, 8, 5, 3, 6\])

### md:append(\[1, 8, 5, 3\], \[6\], ?W12)

- md:append(\[1, 8, 5, 3\], \[6\], \[1, 8, 5, 3, 6\])

### md:append(\[8, 5, 3\], \[6\], ?X12)

- md:append(\[8, 5, 3\], \[6\], \[8, 5, 3, 6\])

### md:in(7, \[1, 8, 5, 3\])

No.

### md:member(7, \[1, 8, 5, 3\])

No.

### md:member(7, \[8, 5, 3\])

No.

### md:in(12, \[7, 8, 10, 2\])

No.

### md:member(12, \[7, 8, 10, 2\])

No.

### md:in(-2, \[1, -2, -6, 0\])

Yes.

### md:member(-2, \[1, -2, -6, 0\])

Yes.

### md:in(8, \[1, 8, 5, 3\])

Yes.

### md:member(8, \[1, 8, 5, 3\])

Yes.

### md:member(8, \[8, 5, 3\])

Yes.

### md:in(1, \[1, 8, 5, 7\])

Yes.

### md:list(\[1, 8, 5, 7\])

Yes.

### md:member(1, \[1, 8, 5, 7\])

Yes.

### md:member(1, \[8, 5, 7\])

No.

### md:in(2, \[1, 8, 5, 7\])

No.

### md:member(2, \[1, 8, 5, 7\])

No.

### md:member(2, \[8, 5, 7\])

No.

### md:in(7, \[11, 8, 10, 2\])

No.

### md:list(\[11, 8, 10, 2\])

Yes.

### md:member(7, \[11, 8, 10, 2\])

No.

### md:in(3, \[-3, -2, -6, 0\])

No.

### md:list(\[-3, -2, -6, 0\])

Yes.

### md:member(3, \[-3, -2, -6, 0\])

No.

### md:member(3, \[-2, -6, 0\])

No.

### md:member(3, \[-6, 0\])

No.

### md:join(\[`all([1, 8, 5, 7])`, `one(2)`\], ?Q)

- md:join(\[`all([1, 8, 5, 7])`, `one(2)`\], \[1, 8, 5, 7, 2\])

### md:append(\[1, 8, 5, 7\], \[2\], ?Y12)

- md:append(\[1, 8, 5, 7\], \[2\], \[1, 8, 5, 7, 2\])

### md:append(\[8, 5, 7\], \[2\], ?Z12)

- md:append(\[8, 5, 7\], \[2\], \[8, 5, 7, 2\])

### md:in(3, \[1, 8, 5, 7\])

No.

### md:member(3, \[1, 8, 5, 7\])

No.

### md:member(3, \[8, 5, 7\])

No.

### md:in(8, \[11, 8, 10, 2\])

Yes.

### md:member(8, \[11, 8, 10, 2\])

Yes.

### md:in(4, \[1, 8, 5, 7\])

No.

### md:member(4, \[1, 8, 5, 7\])

No.

### md:member(4, \[8, 5, 7\])

No.

### md:in(9, \[11, 8, 10, 2\])

No.

### md:member(9, \[11, 8, 10, 2\])

No.

### md:in(1, \[-3, -2, -6, 0\])

No.

### md:member(1, \[-3, -2, -6, 0\])

No.

### md:join(\[`all([1, 8, 5, 7])`, `one(4)`\], ?Q)

- md:join(\[`all([1, 8, 5, 7])`, `one(4)`\], \[1, 8, 5, 7, 4\])

### md:append(\[1, 8, 5, 7\], \[4\], ?A13)

- md:append(\[1, 8, 5, 7\], \[4\], \[1, 8, 5, 7, 4\])

### md:append(\[8, 5, 7\], \[4\], ?B13)

- md:append(\[8, 5, 7\], \[4\], \[8, 5, 7, 4\])

### md:in(5, \[1, 8, 5, 7\])

Yes.

### md:member(5, \[1, 8, 5, 7\])

Yes.

### md:member(5, \[8, 5, 7\])

Yes.

### md:in(6, \[1, 8, 5, 7\])

No.

### md:member(6, \[1, 8, 5, 7\])

No.

### md:member(6, \[8, 5, 7\])

No.

### md:in(11, \[11, 8, 10, 2\])

Yes.

### md:member(11, \[11, 8, 10, 2\])

Yes.

### md:in(7, \[1, 8, 5, 7\])

Yes.

### md:member(7, \[1, 8, 5, 7\])

Yes.

### md:member(7, \[8, 5, 7\])

Yes.

### md:in(8, \[1, 8, 5, 7\])

Yes.

### md:member(8, \[1, 8, 5, 7\])

Yes.

### md:member(8, \[8, 5, 7\])

Yes.

### md:in(1, \[1, 8, 6, 2\])

Yes.

### md:list(\[1, 8, 6, 2\])

Yes.

### md:member(1, \[1, 8, 6, 2\])

Yes.

### md:member(1, \[8, 6, 2\])

No.

### md:in(2, \[1, 8, 6, 2\])

Yes.

### md:member(2, \[1, 8, 6, 2\])

Yes.

### md:member(2, \[8, 6, 2\])

Yes.

### md:in(3, \[1, 8, 6, 2\])

No.

### md:member(3, \[1, 8, 6, 2\])

No.

### md:member(3, \[8, 6, 2\])

No.

### md:in(8, \[6, 9, 10, 2\])

No.

### md:list(\[6, 9, 10, 2\])

Yes.

### md:member(8, \[6, 9, 10, 2\])

No.

### md:in(2, \[2, -3, -6, 0\])

Yes.

### md:list(\[2, -3, -6, 0\])

Yes.

### md:member(2, \[2, -3, -6, 0\])

Yes.

### md:in(4, \[1, 8, 6, 2\])

No.

### md:member(4, \[1, 8, 6, 2\])

No.

### md:member(4, \[8, 6, 2\])

No.

### md:in(9, \[6, 9, 10, 2\])

Yes.

### md:member(9, \[6, 9, 10, 2\])

Yes.

### md:in(5, \[1, 8, 6, 2\])

No.

### md:member(5, \[1, 8, 6, 2\])

No.

### md:member(5, \[8, 6, 2\])

No.

### md:in(10, \[6, 9, 10, 2\])

Yes.

### md:member(10, \[6, 9, 10, 2\])

Yes.

### md:member(10, \[9, 10, 2\])

Yes.

### md:in(6, \[1, 8, 6, 2\])

Yes.

### md:member(6, \[1, 8, 6, 2\])

Yes.

### md:member(6, \[8, 6, 2\])

Yes.

### md:in(7, \[1, 8, 6, 2\])

No.

### md:member(7, \[1, 8, 6, 2\])

No.

### md:member(7, \[8, 6, 2\])

No.

### md:in(12, \[6, 9, 10, 2\])

No.

### md:member(12, \[6, 9, 10, 2\])

No.

### md:member(12, \[9, 10, 2\])

No.

### md:in(-2, \[2, -3, -6, 0\])

No.

### md:member(-2, \[2, -3, -6, 0\])

No.

### md:member(-2, \[-3, -6, 0\])

No.

### md:join(\[`all([1, 8, 6, 2])`, `one(7)`\], ?Q)

- md:join(\[`all([1, 8, 6, 2])`, `one(7)`\], \[1, 8, 6, 2, 7\])

### md:append(\[1, 8, 6, 2\], \[7\], ?C13)

- md:append(\[1, 8, 6, 2\], \[7\], \[1, 8, 6, 2, 7\])

### md:append(\[8, 6, 2\], \[7\], ?D13)

- md:append(\[8, 6, 2\], \[7\], \[8, 6, 2, 7\])

### md:in(8, \[1, 8, 6, 2\])

Yes.

### md:member(8, \[1, 8, 6, 2\])

Yes.

### md:member(8, \[8, 6, 2\])

Yes.

### md:in(1, \[1, 8, 6, 3\])

Yes.

### md:list(\[1, 8, 6, 3\])

Yes.

### md:member(1, \[1, 8, 6, 3\])

Yes.

### md:member(1, \[8, 6, 3\])

No.

### md:in(2, \[1, 8, 6, 3\])

No.

### md:member(2, \[1, 8, 6, 3\])

No.

### md:member(2, \[8, 6, 3\])

No.

### md:in(7, \[7, 9, 10, 2\])

Yes.

### md:list(\[7, 9, 10, 2\])

Yes.

### md:member(7, \[7, 9, 10, 2\])

Yes.

### md:in(3, \[1, 8, 6, 3\])

Yes.

### md:member(3, \[1, 8, 6, 3\])

Yes.

### md:member(3, \[8, 6, 3\])

Yes.

### md:in(4, \[1, 8, 6, 3\])

No.

### md:member(4, \[1, 8, 6, 3\])

No.

### md:member(4, \[8, 6, 3\])

No.

### md:in(9, \[7, 9, 10, 2\])

Yes.

### md:member(9, \[7, 9, 10, 2\])

Yes.

### md:in(5, \[1, 8, 6, 3\])

No.

### md:member(5, \[1, 8, 6, 3\])

No.

### md:member(5, \[8, 6, 3\])

No.

### md:in(10, \[7, 9, 10, 2\])

Yes.

### md:member(10, \[7, 9, 10, 2\])

Yes.

### md:in(6, \[1, 8, 6, 3\])

Yes.

### md:member(6, \[1, 8, 6, 3\])

Yes.

### md:member(6, \[8, 6, 3\])

Yes.

### md:in(7, \[1, 8, 6, 3\])

No.

### md:member(7, \[1, 8, 6, 3\])

No.

### md:member(7, \[8, 6, 3\])

No.

### md:in(12, \[7, 9, 10, 2\])

No.

### md:member(12, \[7, 9, 10, 2\])

No.

### md:in(-2, \[1, -3, -6, 0\])

No.

### md:list(\[1, -3, -6, 0\])

Yes.

### md:member(-2, \[1, -3, -6, 0\])

No.

### md:join(\[`all([1, 8, 6, 3])`, `one(7)`\], ?Q)

- md:join(\[`all([1, 8, 6, 3])`, `one(7)`\], \[1, 8, 6, 3, 7\])

### md:append(\[1, 8, 6, 3\], \[7\], ?E13)

- md:append(\[1, 8, 6, 3\], \[7\], \[1, 8, 6, 3, 7\])

### md:append(\[8, 6, 3\], \[7\], ?F13)

- md:append(\[8, 6, 3\], \[7\], \[8, 6, 3, 7\])

### md:append(\[6, 3\], \[7\], ?G13)

- md:append(\[6, 3\], \[7\], \[6, 3, 7\])

### md:in(8, \[1, 8, 6, 3\])

Yes.

### md:member(8, \[1, 8, 6, 3\])

Yes.

### md:member(8, \[8, 6, 3\])

Yes.

### md:in(1, \[1, 3, 5, 2, 4\])

Yes.

### md:list(\[1, 3, 5, 2, 4\])

Yes.

### md:member(1, \[1, 3, 5, 2, 4\])

Yes.

### md:member(1, \[3, 5, 2, 4\])

No.

### md:member(1, \[5, 2, 4\])

No.

### md:member(1, \[2, 4\])

No.

### md:in(2, \[1, 3, 5, 2, 4\])

Yes.

### md:member(2, \[1, 3, 5, 2, 4\])

Yes.

### md:member(2, \[3, 5, 2, 4\])

Yes.

### md:member(2, \[5, 2, 4\])

Yes.

### md:member(2, \[2, 4\])

Yes.

### md:in(3, \[1, 3, 5, 2, 4\])

Yes.

### md:member(3, \[1, 3, 5, 2, 4\])

Yes.

### md:member(3, \[3, 5, 2, 4\])

Yes.

### md:member(3, \[5, 2, 4\])

No.

### md:member(3, \[2, 4\])

No.

### md:in(4, \[1, 3, 5, 2, 4\])

Yes.

### md:member(4, \[1, 3, 5, 2, 4\])

Yes.

### md:member(4, \[3, 5, 2, 4\])

Yes.

### md:member(4, \[5, 2, 4\])

Yes.

### md:member(4, \[2, 4\])

Yes.

### md:in(5, \[1, 3, 5, 2, 4\])

Yes.

### md:member(5, \[1, 3, 5, 2, 4\])

Yes.

### md:member(5, \[3, 5, 2, 4\])

Yes.

### md:member(5, \[5, 2, 4\])

Yes.

### md:member(5, \[2, 4\])

No.

### md:in(6, \[1, 3, 5, 2, 4\])

No.

### md:member(6, \[1, 3, 5, 2, 4\])

No.

### md:member(6, \[3, 5, 2, 4\])

No.

### md:member(6, \[5, 2, 4\])

No.

### md:member(6, \[2, 4\])

No.

### md:in(12, \[9, 6, 8, 5, 2\])

No.

### md:list(\[9, 6, 8, 5, 2\])

Yes.

### md:member(12, \[9, 6, 8, 5, 2\])

No.

### md:in(0, \[1, 2, -2, -1, 0\])

Yes.

### md:list(\[1, 2, -2, -1, 0\])

Yes.

### md:member(0, \[1, 2, -2, -1, 0\])

Yes.

### md:member(0, \[2, -2, -1, 0\])

Yes.

### md:member(0, \[-2, -1, 0\])

Yes.

### md:in(7, \[1, 3, 5, 2, 4\])

No.

### md:member(7, \[1, 3, 5, 2, 4\])

No.

### md:member(7, \[3, 5, 2, 4\])

No.

### md:member(7, \[5, 2, 4\])

No.

### md:member(7, \[2, 4\])

No.

### md:in(13, \[9, 6, 8, 5, 2\])

No.

### md:member(13, \[9, 6, 8, 5, 2\])

No.

### md:in(-1, \[1, 2, -2, -1, 0\])

Yes.

### md:member(-1, \[1, 2, -2, -1, 0\])

Yes.

### md:in(8, \[1, 3, 5, 2, 4\])

No.

### md:member(8, \[1, 3, 5, 2, 4\])

No.

### md:member(8, \[3, 5, 2, 4\])

No.

### md:member(8, \[5, 2, 4\])

No.

### md:member(8, \[2, 4\])

No.

### md:in(14, \[9, 6, 8, 5, 2\])

No.

### md:member(14, \[9, 6, 8, 5, 2\])

No.

### md:member(14, \[6, 8, 5, 2\])

No.

### md:member(14, \[8, 5, 2\])

No.

### md:member(14, \[5, 2\])

No.

### md:member(14, \[2\])

No.

### md:member(14, "\[\]")

No.

### md:in(-2, \[1, 2, -2, -1, 0\])

Yes.

### md:member(-2, \[1, 2, -2, -1, 0\])

Yes.

### md:in(1, \[1, 3, 5, 2, 8\])

Yes.

### md:list(\[1, 3, 5, 2, 8\])

Yes.

### md:member(1, \[1, 3, 5, 2, 8\])

Yes.

### md:member(1, \[3, 5, 2, 8\])

No.

### md:in(2, \[1, 3, 5, 2, 8\])

Yes.

### md:member(2, \[1, 3, 5, 2, 8\])

Yes.

### md:member(2, \[3, 5, 2, 8\])

Yes.

### md:in(3, \[1, 3, 5, 2, 8\])

Yes.

### md:member(3, \[1, 3, 5, 2, 8\])

Yes.

### md:member(3, \[3, 5, 2, 8\])

Yes.

### md:in(4, \[1, 3, 5, 2, 8\])

No.

### md:member(4, \[1, 3, 5, 2, 8\])

No.

### md:member(4, \[3, 5, 2, 8\])

No.

### md:in(10, \[13, 6, 8, 5, 2\])

No.

### md:list(\[13, 6, 8, 5, 2\])

Yes.

### md:member(10, \[13, 6, 8, 5, 2\])

No.

### md:member(10, \[6, 8, 5, 2\])

No.

### md:in(2, \[-3, 2, -2, -1, 0\])

Yes.

### md:list(\[-3, 2, -2, -1, 0\])

Yes.

### md:member(2, \[-3, 2, -2, -1, 0\])

Yes.

### md:member(2, \[2, -2, -1, 0\])

Yes.

### md:in(5, \[1, 3, 5, 2, 8\])

Yes.

### md:member(5, \[1, 3, 5, 2, 8\])

Yes.

### md:member(5, \[3, 5, 2, 8\])

Yes.

### md:in(6, \[1, 3, 5, 2, 8\])

No.

### md:member(6, \[1, 3, 5, 2, 8\])

No.

### md:member(6, \[3, 5, 2, 8\])

No.

### md:in(12, \[13, 6, 8, 5, 2\])

No.

### md:member(12, \[13, 6, 8, 5, 2\])

No.

### md:in(0, \[-3, 2, -2, -1, 0\])

Yes.

### md:member(0, \[-3, 2, -2, -1, 0\])

Yes.

### md:in(7, \[1, 3, 5, 2, 8\])

No.

### md:member(7, \[1, 3, 5, 2, 8\])

No.

### md:member(7, \[3, 5, 2, 8\])

No.

### md:in(13, \[13, 6, 8, 5, 2\])

Yes.

### md:member(13, \[13, 6, 8, 5, 2\])

Yes.

### md:in(8, \[1, 3, 5, 2, 8\])

Yes.

### md:member(8, \[1, 3, 5, 2, 8\])

Yes.

### md:member(8, \[3, 5, 2, 8\])

Yes.

### md:in(1, \[1, 3, 5, 7, 2\])

Yes.

### md:list(\[1, 3, 5, 7, 2\])

Yes.

### md:member(1, \[1, 3, 5, 7, 2\])

Yes.

### md:member(1, \[3, 5, 7, 2\])

No.

### md:in(2, \[1, 3, 5, 7, 2\])

Yes.

### md:member(2, \[1, 3, 5, 7, 2\])

Yes.

### md:member(2, \[3, 5, 7, 2\])

Yes.

### md:in(3, \[1, 3, 5, 7, 2\])

Yes.

### md:member(3, \[1, 3, 5, 7, 2\])

Yes.

### md:member(3, \[3, 5, 7, 2\])

Yes.

### md:in(4, \[1, 3, 5, 7, 2\])

No.

### md:member(4, \[1, 3, 5, 7, 2\])

No.

### md:member(4, \[3, 5, 7, 2\])

No.

### md:in(10, \[7, 11, 8, 5, 2\])

No.

### md:list(\[7, 11, 8, 5, 2\])

Yes.

### md:member(10, \[7, 11, 8, 5, 2\])

No.

### md:member(10, \[11, 8, 5, 2\])

No.

### md:in(2, \[3, -3, -2, -1, 0\])

No.

### md:list(\[3, -3, -2, -1, 0\])

Yes.

### md:member(2, \[3, -3, -2, -1, 0\])

No.

### md:member(2, \[-3, -2, -1, 0\])

No.

### md:join(\[`all([1, 3, 5, 7, 2])`, `one(4)`\], ?Q)

- md:join(\[`all([1, 3, 5, 7, 2])`, `one(4)`\], \[1, 3, 5, 7, 2, 4\])

### md:append(\[1, 3, 5, 7, 2\], \[4\], ?H13)

- md:append(\[1, 3, 5, 7, 2\], \[4\], \[1, 3, 5, 7, 2, 4\])

### md:append(\[3, 5, 7, 2\], \[4\], ?I13)

- md:append(\[3, 5, 7, 2\], \[4\], \[3, 5, 7, 2, 4\])

### md:in(5, \[1, 3, 5, 7, 2\])

Yes.

### md:member(5, \[1, 3, 5, 7, 2\])

Yes.

### md:member(5, \[3, 5, 7, 2\])

Yes.

### md:in(6, \[1, 3, 5, 7, 2\])

No.

### md:member(6, \[1, 3, 5, 7, 2\])

No.

### md:member(6, \[3, 5, 7, 2\])

No.

### md:in(12, \[7, 11, 8, 5, 2\])

No.

### md:member(12, \[7, 11, 8, 5, 2\])

No.

### md:member(12, \[11, 8, 5, 2\])

No.

### md:in(0, \[3, -3, -2, -1, 0\])

Yes.

### md:member(0, \[3, -3, -2, -1, 0\])

Yes.

### md:member(0, \[-3, -2, -1, 0\])

Yes.

### md:in(7, \[1, 3, 5, 7, 2\])

Yes.

### md:member(7, \[1, 3, 5, 7, 2\])

Yes.

### md:member(7, \[3, 5, 7, 2\])

Yes.

### md:in(8, \[1, 3, 5, 7, 2\])

No.

### md:member(8, \[1, 3, 5, 7, 2\])

No.

### md:member(8, \[3, 5, 7, 2\])

No.

### md:in(14, \[7, 11, 8, 5, 2\])

No.

### md:member(14, \[7, 11, 8, 5, 2\])

No.

### md:member(14, \[11, 8, 5, 2\])

No.

### md:in(-2, \[3, -3, -2, -1, 0\])

Yes.

### md:member(-2, \[3, -3, -2, -1, 0\])

Yes.

### md:member(-2, \[-3, -2, -1, 0\])

Yes.

### md:in(1, \[1, 3, 5, 7, 4\])

Yes.

### md:list(\[1, 3, 5, 7, 4\])

Yes.

### md:member(1, \[1, 3, 5, 7, 4\])

Yes.

### md:member(1, \[3, 5, 7, 4\])

No.

### md:member(1, \[5, 7, 4\])

No.

### md:in(2, \[1, 3, 5, 7, 4\])

No.

### md:member(2, \[1, 3, 5, 7, 4\])

No.

### md:member(2, \[3, 5, 7, 4\])

No.

### md:member(2, \[5, 7, 4\])

No.

### md:in(8, \[9, 11, 8, 5, 2\])

Yes.

### md:list(\[9, 11, 8, 5, 2\])

Yes.

### md:member(8, \[9, 11, 8, 5, 2\])

Yes.

### md:member(8, \[11, 8, 5, 2\])

Yes.

### md:in(3, \[1, 3, 5, 7, 4\])

Yes.

### md:member(3, \[1, 3, 5, 7, 4\])

Yes.

### md:member(3, \[3, 5, 7, 4\])

Yes.

### md:member(3, \[5, 7, 4\])

No.

### md:in(4, \[1, 3, 5, 7, 4\])

Yes.

### md:member(4, \[1, 3, 5, 7, 4\])

Yes.

### md:member(4, \[3, 5, 7, 4\])

Yes.

### md:member(4, \[5, 7, 4\])

Yes.

### md:in(5, \[1, 3, 5, 7, 4\])

Yes.

### md:member(5, \[1, 3, 5, 7, 4\])

Yes.

### md:member(5, \[3, 5, 7, 4\])

Yes.

### md:member(5, \[5, 7, 4\])

Yes.

### md:in(6, \[1, 3, 5, 7, 4\])

No.

### md:member(6, \[1, 3, 5, 7, 4\])

No.

### md:member(6, \[3, 5, 7, 4\])

No.

### md:member(6, \[5, 7, 4\])

No.

### md:in(12, \[9, 11, 8, 5, 2\])

No.

### md:member(12, \[9, 11, 8, 5, 2\])

No.

### md:in(0, \[1, -3, -2, -1, 0\])

Yes.

### md:list(\[1, -3, -2, -1, 0\])

Yes.

### md:member(0, \[1, -3, -2, -1, 0\])

Yes.

### md:in(7, \[1, 3, 5, 7, 4\])

Yes.

### md:member(7, \[1, 3, 5, 7, 4\])

Yes.

### md:member(7, \[3, 5, 7, 4\])

Yes.

### md:member(7, \[5, 7, 4\])

Yes.

### md:in(8, \[1, 3, 5, 7, 4\])

No.

### md:member(8, \[1, 3, 5, 7, 4\])

No.

### md:member(8, \[3, 5, 7, 4\])

No.

### md:member(8, \[5, 7, 4\])

No.

### md:in(14, \[9, 11, 8, 5, 2\])

No.

### md:member(14, \[9, 11, 8, 5, 2\])

No.

### md:in(-2, \[1, -3, -2, -1, 0\])

Yes.

### md:member(-2, \[1, -3, -2, -1, 0\])

Yes.

### md:in(1, \[1, 3, 5, 8, 2\])

Yes.

### md:list(\[1, 3, 5, 8, 2\])

Yes.

### md:member(1, \[1, 3, 5, 8, 2\])

Yes.

### md:member(1, \[3, 5, 8, 2\])

No.

### md:in(2, \[1, 3, 5, 8, 2\])

Yes.

### md:member(2, \[1, 3, 5, 8, 2\])

Yes.

### md:member(2, \[3, 5, 8, 2\])

Yes.

### md:in(3, \[1, 3, 5, 8, 2\])

Yes.

### md:member(3, \[1, 3, 5, 8, 2\])

Yes.

### md:member(3, \[3, 5, 8, 2\])

Yes.

### md:in(4, \[1, 3, 5, 8, 2\])

No.

### md:member(4, \[1, 3, 5, 8, 2\])

No.

### md:member(4, \[3, 5, 8, 2\])

No.

### md:in(10, \[7, 12, 8, 5, 2\])

No.

### md:list(\[7, 12, 8, 5, 2\])

Yes.

### md:member(10, \[7, 12, 8, 5, 2\])

No.

### md:member(10, \[12, 8, 5, 2\])

No.

### md:in(2, \[3, -4, -2, -1, 0\])

No.

### md:list(\[3, -4, -2, -1, 0\])

Yes.

### md:member(2, \[3, -4, -2, -1, 0\])

No.

### md:member(2, \[-4, -2, -1, 0\])

No.

### md:join(\[`all([1, 3, 5, 8, 2])`, `one(4)`\], ?Q)

- md:join(\[`all([1, 3, 5, 8, 2])`, `one(4)`\], \[1, 3, 5, 8, 2, 4\])

### md:append(\[1, 3, 5, 8, 2\], \[4\], ?J13)

- md:append(\[1, 3, 5, 8, 2\], \[4\], \[1, 3, 5, 8, 2, 4\])

### md:append(\[3, 5, 8, 2\], \[4\], ?K13)

- md:append(\[3, 5, 8, 2\], \[4\], \[3, 5, 8, 2, 4\])

### md:in(5, \[1, 3, 5, 8, 2\])

Yes.

### md:member(5, \[1, 3, 5, 8, 2\])

Yes.

### md:member(5, \[3, 5, 8, 2\])

Yes.

### md:in(6, \[1, 3, 5, 8, 2\])

No.

### md:member(6, \[1, 3, 5, 8, 2\])

No.

### md:member(6, \[3, 5, 8, 2\])

No.

### md:in(12, \[7, 12, 8, 5, 2\])

Yes.

### md:member(12, \[7, 12, 8, 5, 2\])

Yes.

### md:in(7, \[1, 3, 5, 8, 2\])

No.

### md:member(7, \[1, 3, 5, 8, 2\])

No.

### md:member(7, \[3, 5, 8, 2\])

No.

### md:in(13, \[7, 12, 8, 5, 2\])

No.

### md:member(13, \[7, 12, 8, 5, 2\])

No.

### md:member(13, \[12, 8, 5, 2\])

No.

### md:in(-1, \[3, -4, -2, -1, 0\])

Yes.

### md:member(-1, \[3, -4, -2, -1, 0\])

Yes.

### md:in(8, \[1, 3, 5, 8, 2\])

Yes.

### md:member(8, \[1, 3, 5, 8, 2\])

Yes.

### md:member(8, \[3, 5, 8, 2\])

Yes.

### md:in(1, \[1, 3, 5, 8, 4\])

Yes.

### md:list(\[1, 3, 5, 8, 4\])

Yes.

### md:member(1, \[1, 3, 5, 8, 4\])

Yes.

### md:member(1, \[3, 5, 8, 4\])

No.

### md:member(1, \[5, 8, 4\])

No.

### md:in(2, \[1, 3, 5, 8, 4\])

No.

### md:member(2, \[1, 3, 5, 8, 4\])

No.

### md:member(2, \[3, 5, 8, 4\])

No.

### md:member(2, \[5, 8, 4\])

No.

### md:in(8, \[9, 12, 8, 5, 2\])

Yes.

### md:list(\[9, 12, 8, 5, 2\])

Yes.

### md:member(8, \[9, 12, 8, 5, 2\])

Yes.

### md:member(8, \[12, 8, 5, 2\])

Yes.

### md:in(3, \[1, 3, 5, 8, 4\])

Yes.

### md:member(3, \[1, 3, 5, 8, 4\])

Yes.

### md:member(3, \[3, 5, 8, 4\])

Yes.

### md:member(3, \[5, 8, 4\])

No.

### md:in(4, \[1, 3, 5, 8, 4\])

Yes.

### md:member(4, \[1, 3, 5, 8, 4\])

Yes.

### md:member(4, \[3, 5, 8, 4\])

Yes.

### md:member(4, \[5, 8, 4\])

Yes.

### md:in(5, \[1, 3, 5, 8, 4\])

Yes.

### md:member(5, \[1, 3, 5, 8, 4\])

Yes.

### md:member(5, \[3, 5, 8, 4\])

Yes.

### md:member(5, \[5, 8, 4\])

Yes.

### md:in(6, \[1, 3, 5, 8, 4\])

No.

### md:member(6, \[1, 3, 5, 8, 4\])

No.

### md:member(6, \[3, 5, 8, 4\])

No.

### md:member(6, \[5, 8, 4\])

No.

### md:in(12, \[9, 12, 8, 5, 2\])

Yes.

### md:member(12, \[9, 12, 8, 5, 2\])

Yes.

### md:in(7, \[1, 3, 5, 8, 4\])

No.

### md:member(7, \[1, 3, 5, 8, 4\])

No.

### md:member(7, \[3, 5, 8, 4\])

No.

### md:member(7, \[5, 8, 4\])

No.

### md:in(13, \[9, 12, 8, 5, 2\])

No.

### md:member(13, \[9, 12, 8, 5, 2\])

No.

### md:in(-1, \[1, -4, -2, -1, 0\])

Yes.

### md:list(\[1, -4, -2, -1, 0\])

Yes.

### md:member(-1, \[1, -4, -2, -1, 0\])

Yes.

### md:in(8, \[1, 3, 5, 8, 4\])

Yes.

### md:member(8, \[1, 3, 5, 8, 4\])

Yes.

### md:member(8, \[3, 5, 8, 4\])

Yes.

### md:member(8, \[5, 8, 4\])

Yes.

### md:in(1, \[1, 3, 6, 2, 7\])

Yes.

### md:list(\[1, 3, 6, 2, 7\])

Yes.

### md:member(1, \[1, 3, 6, 2, 7\])

Yes.

### md:member(1, \[3, 6, 2, 7\])

No.

### md:in(2, \[1, 3, 6, 2, 7\])

Yes.

### md:member(2, \[1, 3, 6, 2, 7\])

Yes.

### md:member(2, \[3, 6, 2, 7\])

Yes.

### md:in(3, \[1, 3, 6, 2, 7\])

Yes.

### md:member(3, \[1, 3, 6, 2, 7\])

Yes.

### md:member(3, \[3, 6, 2, 7\])

Yes.

### md:in(4, \[1, 3, 6, 2, 7\])

No.

### md:member(4, \[1, 3, 6, 2, 7\])

No.

### md:member(4, \[3, 6, 2, 7\])

No.

### md:in(10, \[12, 6, 9, 5, 2\])

No.

### md:list(\[12, 6, 9, 5, 2\])

Yes.

### md:member(10, \[12, 6, 9, 5, 2\])

No.

### md:in(2, \[-2, 2, -3, -1, 0\])

Yes.

### md:list(\[-2, 2, -3, -1, 0\])

Yes.

### md:member(2, \[-2, 2, -3, -1, 0\])

Yes.

### md:member(2, \[2, -3, -1, 0\])

Yes.

### md:in(5, \[1, 3, 6, 2, 7\])

No.

### md:member(5, \[1, 3, 6, 2, 7\])

No.

### md:member(5, \[3, 6, 2, 7\])

No.

### md:in(11, \[12, 6, 9, 5, 2\])

No.

### md:member(11, \[12, 6, 9, 5, 2\])

No.

### md:member(11, \[6, 9, 5, 2\])

No.

### md:in(1, \[-2, 2, -3, -1, 0\])

No.

### md:member(1, \[-2, 2, -3, -1, 0\])

No.

### md:member(1, \[2, -3, -1, 0\])

No.

### md:member(1, \[-3, -1, 0\])

No.

### md:join(\[`all([1, 3, 6, 2, 7])`, `one(5)`\], ?Q)

- md:join(\[`all([1, 3, 6, 2, 7])`, `one(5)`\], \[1, 3, 6, 2, 7, 5\])

### md:append(\[1, 3, 6, 2, 7\], \[5\], ?L13)

- md:append(\[1, 3, 6, 2, 7\], \[5\], \[1, 3, 6, 2, 7, 5\])

### md:append(\[3, 6, 2, 7\], \[5\], ?M13)

- md:append(\[3, 6, 2, 7\], \[5\], \[3, 6, 2, 7, 5\])

### md:append(\[6, 2, 7\], \[5\], ?N13)

- md:append(\[6, 2, 7\], \[5\], \[6, 2, 7, 5\])

### md:append(\[2, 7\], \[5\], ?O13)

- md:append(\[2, 7\], \[5\], \[2, 7, 5\])

### md:in(6, \[1, 3, 6, 2, 7\])

Yes.

### md:member(6, \[1, 3, 6, 2, 7\])

Yes.

### md:member(6, \[3, 6, 2, 7\])

Yes.

### md:in(7, \[1, 3, 6, 2, 7\])

Yes.

### md:member(7, \[1, 3, 6, 2, 7\])

Yes.

### md:member(7, \[3, 6, 2, 7\])

Yes.

### md:in(8, \[1, 3, 6, 2, 7\])

No.

### md:member(8, \[1, 3, 6, 2, 7\])

No.

### md:member(8, \[3, 6, 2, 7\])

No.

### md:in(14, \[12, 6, 9, 5, 2\])

No.

### md:member(14, \[12, 6, 9, 5, 2\])

No.

### md:member(14, \[6, 9, 5, 2\])

No.

### md:member(14, \[9, 5, 2\])

No.

### md:in(-2, \[-2, 2, -3, -1, 0\])

Yes.

### md:member(-2, \[-2, 2, -3, -1, 0\])

Yes.

### md:in(1, \[1, 3, 6, 8, 2\])

Yes.

### md:list(\[1, 3, 6, 8, 2\])

Yes.

### md:member(1, \[1, 3, 6, 8, 2\])

Yes.

### md:member(1, \[3, 6, 8, 2\])

No.

### md:in(2, \[1, 3, 6, 8, 2\])

Yes.

### md:member(2, \[1, 3, 6, 8, 2\])

Yes.

### md:member(2, \[3, 6, 8, 2\])

Yes.

### md:in(3, \[1, 3, 6, 8, 2\])

Yes.

### md:member(3, \[1, 3, 6, 8, 2\])

Yes.

### md:member(3, \[3, 6, 8, 2\])

Yes.

### md:in(4, \[1, 3, 6, 8, 2\])

No.

### md:member(4, \[1, 3, 6, 8, 2\])

No.

### md:member(4, \[3, 6, 8, 2\])

No.

### md:in(10, \[7, 12, 9, 5, 2\])

No.

### md:list(\[7, 12, 9, 5, 2\])

Yes.

### md:member(10, \[7, 12, 9, 5, 2\])

No.

### md:in(2, \[3, -4, -3, -1, 0\])

No.

### md:list(\[3, -4, -3, -1, 0\])

Yes.

### md:member(2, \[3, -4, -3, -1, 0\])

No.

### md:member(2, \[-4, -3, -1, 0\])

No.

### md:join(\[`all([1, 3, 6, 8, 2])`, `one(4)`\], ?Q)

- md:join(\[`all([1, 3, 6, 8, 2])`, `one(4)`\], \[1, 3, 6, 8, 2, 4\])

### md:append(\[1, 3, 6, 8, 2\], \[4\], ?P13)

- md:append(\[1, 3, 6, 8, 2\], \[4\], \[1, 3, 6, 8, 2, 4\])

### md:append(\[3, 6, 8, 2\], \[4\], ?Q13)

- md:append(\[3, 6, 8, 2\], \[4\], \[3, 6, 8, 2, 4\])

### md:in(5, \[1, 3, 6, 8, 2\])

No.

### md:member(5, \[1, 3, 6, 8, 2\])

No.

### md:member(5, \[3, 6, 8, 2\])

No.

### md:in(11, \[7, 12, 9, 5, 2\])

No.

### md:member(11, \[7, 12, 9, 5, 2\])

No.

### md:member(11, \[12, 9, 5, 2\])

No.

### md:in(1, \[3, -4, -3, -1, 0\])

No.

### md:member(1, \[3, -4, -3, -1, 0\])

No.

### md:member(1, \[-4, -3, -1, 0\])

No.

### md:join(\[`all([1, 3, 6, 8, 2])`, `one(5)`\], ?Q)

- md:join(\[`all([1, 3, 6, 8, 2])`, `one(5)`\], \[1, 3, 6, 8, 2, 5\])

### md:append(\[1, 3, 6, 8, 2\], \[5\], ?R13)

- md:append(\[1, 3, 6, 8, 2\], \[5\], \[1, 3, 6, 8, 2, 5\])

### md:append(\[3, 6, 8, 2\], \[5\], ?S13)

- md:append(\[3, 6, 8, 2\], \[5\], \[3, 6, 8, 2, 5\])

### md:append(\[6, 8, 2\], \[5\], ?T13)

- md:append(\[6, 8, 2\], \[5\], \[6, 8, 2, 5\])

### md:in(6, \[1, 3, 6, 8, 2\])

Yes.

### md:member(6, \[1, 3, 6, 8, 2\])

Yes.

### md:member(6, \[3, 6, 8, 2\])

Yes.

### md:in(7, \[1, 3, 6, 8, 2\])

No.

### md:member(7, \[1, 3, 6, 8, 2\])

No.

### md:member(7, \[3, 6, 8, 2\])

No.

### md:in(13, \[7, 12, 9, 5, 2\])

No.

### md:member(13, \[7, 12, 9, 5, 2\])

No.

### md:member(13, \[12, 9, 5, 2\])

No.

### md:in(-1, \[3, -4, -3, -1, 0\])

Yes.

### md:member(-1, \[3, -4, -3, -1, 0\])

Yes.

### md:member(-1, \[-4, -3, -1, 0\])

Yes.

### md:member(-1, \[-3, -1, 0\])

Yes.

### md:in(8, \[1, 3, 6, 8, 2\])

Yes.

### md:member(8, \[1, 3, 6, 8, 2\])

Yes.

### md:member(8, \[3, 6, 8, 2\])

Yes.

### md:in(1, \[1, 3, 7, 2, 4\])

Yes.

### md:list(\[1, 3, 7, 2, 4\])

Yes.

### md:member(1, \[1, 3, 7, 2, 4\])

Yes.

### md:member(1, \[3, 7, 2, 4\])

No.

### md:member(1, \[7, 2, 4\])

No.

### md:in(2, \[1, 3, 7, 2, 4\])

Yes.

### md:member(2, \[1, 3, 7, 2, 4\])

Yes.

### md:member(2, \[3, 7, 2, 4\])

Yes.

### md:member(2, \[7, 2, 4\])

Yes.

### md:in(3, \[1, 3, 7, 2, 4\])

Yes.

### md:member(3, \[1, 3, 7, 2, 4\])

Yes.

### md:member(3, \[3, 7, 2, 4\])

Yes.

### md:member(3, \[7, 2, 4\])

No.

### md:in(4, \[1, 3, 7, 2, 4\])

Yes.

### md:member(4, \[1, 3, 7, 2, 4\])

Yes.

### md:member(4, \[3, 7, 2, 4\])

Yes.

### md:member(4, \[7, 2, 4\])

Yes.

### md:in(5, \[1, 3, 7, 2, 4\])

No.

### md:member(5, \[1, 3, 7, 2, 4\])

No.

### md:member(5, \[3, 7, 2, 4\])

No.

### md:member(5, \[7, 2, 4\])

No.

### md:in(11, \[9, 6, 10, 5, 2\])

No.

### md:list(\[9, 6, 10, 5, 2\])

Yes.

### md:member(11, \[9, 6, 10, 5, 2\])

No.

### md:in(1, \[1, 2, -4, -1, 0\])

Yes.

### md:list(\[1, 2, -4, -1, 0\])

Yes.

### md:member(1, \[1, 2, -4, -1, 0\])

Yes.

### md:in(6, \[1, 3, 7, 2, 4\])

No.

### md:member(6, \[1, 3, 7, 2, 4\])

No.

### md:member(6, \[3, 7, 2, 4\])

No.

### md:member(6, \[7, 2, 4\])

No.

### md:in(12, \[9, 6, 10, 5, 2\])

No.

### md:member(12, \[9, 6, 10, 5, 2\])

No.

### md:member(12, \[6, 10, 5, 2\])

No.

### md:in(0, \[1, 2, -4, -1, 0\])

Yes.

### md:member(0, \[1, 2, -4, -1, 0\])

Yes.

### md:member(0, \[2, -4, -1, 0\])

Yes.

### md:in(7, \[1, 3, 7, 2, 4\])

Yes.

### md:member(7, \[1, 3, 7, 2, 4\])

Yes.

### md:member(7, \[3, 7, 2, 4\])

Yes.

### md:member(7, \[7, 2, 4\])

Yes.

### md:in(8, \[1, 3, 7, 2, 4\])

No.

### md:member(8, \[1, 3, 7, 2, 4\])

No.

### md:member(8, \[3, 7, 2, 4\])

No.

### md:member(8, \[7, 2, 4\])

No.

### md:in(14, \[9, 6, 10, 5, 2\])

No.

### md:member(14, \[9, 6, 10, 5, 2\])

No.

### md:member(14, \[6, 10, 5, 2\])

No.

### md:member(14, \[10, 5, 2\])

No.

### md:in(-2, \[1, 2, -4, -1, 0\])

No.

### md:member(-2, \[1, 2, -4, -1, 0\])

No.

### md:member(-2, \[2, -4, -1, 0\])

No.

### md:member(-2, \[-4, -1, 0\])

No.

### md:join(\[`all([1, 3, 7, 2, 4])`, `one(8)`\], ?Q)

- md:join(\[`all([1, 3, 7, 2, 4])`, `one(8)`\], \[1, 3, 7, 2, 4, 8\])

### md:append(\[1, 3, 7, 2, 4\], \[8\], ?U13)

- md:append(\[1, 3, 7, 2, 4\], \[8\], \[1, 3, 7, 2, 4, 8\])

### md:append(\[3, 7, 2, 4\], \[8\], ?V13)

- md:append(\[3, 7, 2, 4\], \[8\], \[3, 7, 2, 4, 8\])

### md:append(\[7, 2, 4\], \[8\], ?W13)

- md:append(\[7, 2, 4\], \[8\], \[7, 2, 4, 8\])

### md:append(\[2, 4\], \[8\], ?X13)

- md:append(\[2, 4\], \[8\], \[2, 4, 8\])

### md:in(1, \[1, 3, 7, 2, 8\])

Yes.

### md:list(\[1, 3, 7, 2, 8\])

Yes.

### md:member(1, \[1, 3, 7, 2, 8\])

Yes.

### md:member(1, \[3, 7, 2, 8\])

No.

### md:in(2, \[1, 3, 7, 2, 8\])

Yes.

### md:member(2, \[1, 3, 7, 2, 8\])

Yes.

### md:member(2, \[3, 7, 2, 8\])

Yes.

### md:in(3, \[1, 3, 7, 2, 8\])

Yes.

### md:member(3, \[1, 3, 7, 2, 8\])

Yes.

### md:member(3, \[3, 7, 2, 8\])

Yes.

### md:in(4, \[1, 3, 7, 2, 8\])

No.

### md:member(4, \[1, 3, 7, 2, 8\])

No.

### md:member(4, \[3, 7, 2, 8\])

No.

### md:in(10, \[13, 6, 10, 5, 2\])

Yes.

### md:list(\[13, 6, 10, 5, 2\])

Yes.

### md:member(10, \[13, 6, 10, 5, 2\])

Yes.

### md:in(5, \[1, 3, 7, 2, 8\])

No.

### md:member(5, \[1, 3, 7, 2, 8\])

No.

### md:member(5, \[3, 7, 2, 8\])

No.

### md:in(11, \[13, 6, 10, 5, 2\])

No.

### md:member(11, \[13, 6, 10, 5, 2\])

No.

### md:in(1, \[-3, 2, -4, -1, 0\])

No.

### md:list(\[-3, 2, -4, -1, 0\])

Yes.

### md:member(1, \[-3, 2, -4, -1, 0\])

No.

### md:join(\[`all([1, 3, 7, 2, 8])`, `one(5)`\], ?Q)

- md:join(\[`all([1, 3, 7, 2, 8])`, `one(5)`\], \[1, 3, 7, 2, 8, 5\])

### md:append(\[1, 3, 7, 2, 8\], \[5\], ?Y13)

- md:append(\[1, 3, 7, 2, 8\], \[5\], \[1, 3, 7, 2, 8, 5\])

### md:append(\[3, 7, 2, 8\], \[5\], ?Z13)

- md:append(\[3, 7, 2, 8\], \[5\], \[3, 7, 2, 8, 5\])

### md:append(\[7, 2, 8\], \[5\], ?A14)

- md:append(\[7, 2, 8\], \[5\], \[7, 2, 8, 5\])

### md:append(\[2, 8\], \[5\], ?B14)

- md:append(\[2, 8\], \[5\], \[2, 8, 5\])

### md:in(6, \[1, 3, 7, 2, 8\])

No.

### md:member(6, \[1, 3, 7, 2, 8\])

No.

### md:member(6, \[3, 7, 2, 8\])

No.

### md:in(12, \[13, 6, 10, 5, 2\])

No.

### md:member(12, \[13, 6, 10, 5, 2\])

No.

### md:in(0, \[-3, 2, -4, -1, 0\])

Yes.

### md:member(0, \[-3, 2, -4, -1, 0\])

Yes.

### md:in(7, \[1, 3, 7, 2, 8\])

Yes.

### md:member(7, \[1, 3, 7, 2, 8\])

Yes.

### md:member(7, \[3, 7, 2, 8\])

Yes.

### md:in(8, \[1, 3, 7, 2, 8\])

Yes.

### md:member(8, \[1, 3, 7, 2, 8\])

Yes.

### md:member(8, \[3, 7, 2, 8\])

Yes.

### md:in(1, \[1, 3, 8, 2, 4\])

Yes.

### md:list(\[1, 3, 8, 2, 4\])

Yes.

### md:member(1, \[1, 3, 8, 2, 4\])

Yes.

### md:member(1, \[3, 8, 2, 4\])

No.

### md:member(1, \[8, 2, 4\])

No.

### md:in(2, \[1, 3, 8, 2, 4\])

Yes.

### md:member(2, \[1, 3, 8, 2, 4\])

Yes.

### md:member(2, \[3, 8, 2, 4\])

Yes.

### md:member(2, \[8, 2, 4\])

Yes.

### md:in(3, \[1, 3, 8, 2, 4\])

Yes.

### md:member(3, \[1, 3, 8, 2, 4\])

Yes.

### md:member(3, \[3, 8, 2, 4\])

Yes.

### md:member(3, \[8, 2, 4\])

No.

### md:in(4, \[1, 3, 8, 2, 4\])

Yes.

### md:member(4, \[1, 3, 8, 2, 4\])

Yes.

### md:member(4, \[3, 8, 2, 4\])

Yes.

### md:member(4, \[8, 2, 4\])

Yes.

### md:in(5, \[1, 3, 8, 2, 4\])

No.

### md:member(5, \[1, 3, 8, 2, 4\])

No.

### md:member(5, \[3, 8, 2, 4\])

No.

### md:member(5, \[8, 2, 4\])

No.

### md:in(11, \[9, 6, 11, 5, 2\])

Yes.

### md:list(\[9, 6, 11, 5, 2\])

Yes.

### md:member(11, \[9, 6, 11, 5, 2\])

Yes.

### md:in(6, \[1, 3, 8, 2, 4\])

No.

### md:member(6, \[1, 3, 8, 2, 4\])

No.

### md:member(6, \[3, 8, 2, 4\])

No.

### md:member(6, \[8, 2, 4\])

No.

### md:in(12, \[9, 6, 11, 5, 2\])

No.

### md:member(12, \[9, 6, 11, 5, 2\])

No.

### md:in(0, \[1, 2, -5, -1, 0\])

Yes.

### md:list(\[1, 2, -5, -1, 0\])

Yes.

### md:member(0, \[1, 2, -5, -1, 0\])

Yes.

### md:in(7, \[1, 3, 8, 2, 4\])

No.

### md:member(7, \[1, 3, 8, 2, 4\])

No.

### md:member(7, \[3, 8, 2, 4\])

No.

### md:member(7, \[8, 2, 4\])

No.

### md:in(13, \[9, 6, 11, 5, 2\])

No.

### md:member(13, \[9, 6, 11, 5, 2\])

No.

### md:member(13, \[6, 11, 5, 2\])

No.

### md:member(13, \[11, 5, 2\])

No.

### md:in(-1, \[1, 2, -5, -1, 0\])

Yes.

### md:member(-1, \[1, 2, -5, -1, 0\])

Yes.

### md:member(-1, \[2, -5, -1, 0\])

Yes.

### md:in(8, \[1, 3, 8, 2, 4\])

Yes.

### md:member(8, \[1, 3, 8, 2, 4\])

Yes.

### md:member(8, \[3, 8, 2, 4\])

Yes.

### md:member(8, \[8, 2, 4\])

Yes.

### md:in(1, \[1, 3, 8, 2, 7\])

Yes.

### md:list(\[1, 3, 8, 2, 7\])

Yes.

### md:member(1, \[1, 3, 8, 2, 7\])

Yes.

### md:member(1, \[3, 8, 2, 7\])

No.

### md:in(2, \[1, 3, 8, 2, 7\])

Yes.

### md:member(2, \[1, 3, 8, 2, 7\])

Yes.

### md:member(2, \[3, 8, 2, 7\])

Yes.

### md:in(3, \[1, 3, 8, 2, 7\])

Yes.

### md:member(3, \[1, 3, 8, 2, 7\])

Yes.

### md:member(3, \[3, 8, 2, 7\])

Yes.

### md:in(4, \[1, 3, 8, 2, 7\])

No.

### md:member(4, \[1, 3, 8, 2, 7\])

No.

### md:member(4, \[3, 8, 2, 7\])

No.

### md:in(10, \[12, 6, 11, 5, 2\])

No.

### md:list(\[12, 6, 11, 5, 2\])

Yes.

### md:member(10, \[12, 6, 11, 5, 2\])

No.

### md:in(2, \[-2, 2, -5, -1, 0\])

Yes.

### md:list(\[-2, 2, -5, -1, 0\])

Yes.

### md:member(2, \[-2, 2, -5, -1, 0\])

Yes.

### md:member(2, \[2, -5, -1, 0\])

Yes.

### md:in(5, \[1, 3, 8, 2, 7\])

No.

### md:member(5, \[1, 3, 8, 2, 7\])

No.

### md:member(5, \[3, 8, 2, 7\])

No.

### md:in(11, \[12, 6, 11, 5, 2\])

Yes.

### md:member(11, \[12, 6, 11, 5, 2\])

Yes.

### md:in(6, \[1, 3, 8, 2, 7\])

No.

### md:member(6, \[1, 3, 8, 2, 7\])

No.

### md:member(6, \[3, 8, 2, 7\])

No.

### md:in(12, \[12, 6, 11, 5, 2\])

Yes.

### md:member(12, \[12, 6, 11, 5, 2\])

Yes.

### md:in(7, \[1, 3, 8, 2, 7\])

Yes.

### md:member(7, \[1, 3, 8, 2, 7\])

Yes.

### md:member(7, \[3, 8, 2, 7\])

Yes.

### md:in(8, \[1, 3, 8, 2, 7\])

Yes.

### md:member(8, \[1, 3, 8, 2, 7\])

Yes.

### md:member(8, \[3, 8, 2, 7\])

Yes.

### md:in(1, \[1, 3, 8, 6, 2\])

Yes.

### md:list(\[1, 3, 8, 6, 2\])

Yes.

### md:member(1, \[1, 3, 8, 6, 2\])

Yes.

### md:member(1, \[3, 8, 6, 2\])

No.

### md:in(2, \[1, 3, 8, 6, 2\])

Yes.

### md:member(2, \[1, 3, 8, 6, 2\])

Yes.

### md:member(2, \[3, 8, 6, 2\])

Yes.

### md:in(3, \[1, 3, 8, 6, 2\])

Yes.

### md:member(3, \[1, 3, 8, 6, 2\])

Yes.

### md:member(3, \[3, 8, 6, 2\])

Yes.

### md:in(4, \[1, 3, 8, 6, 2\])

No.

### md:member(4, \[1, 3, 8, 6, 2\])

No.

### md:member(4, \[3, 8, 6, 2\])

No.

### md:in(10, \[7, 10, 11, 5, 2\])

Yes.

### md:list(\[7, 10, 11, 5, 2\])

Yes.

### md:member(10, \[7, 10, 11, 5, 2\])

Yes.

### md:in(5, \[1, 3, 8, 6, 2\])

No.

### md:member(5, \[1, 3, 8, 6, 2\])

No.

### md:member(5, \[3, 8, 6, 2\])

No.

### md:in(11, \[7, 10, 11, 5, 2\])

Yes.

### md:member(11, \[7, 10, 11, 5, 2\])

Yes.

### md:member(11, \[10, 11, 5, 2\])

Yes.

### md:in(6, \[1, 3, 8, 6, 2\])

Yes.

### md:member(6, \[1, 3, 8, 6, 2\])

Yes.

### md:member(6, \[3, 8, 6, 2\])

Yes.

### md:in(7, \[1, 3, 8, 6, 2\])

No.

### md:member(7, \[1, 3, 8, 6, 2\])

No.

### md:member(7, \[3, 8, 6, 2\])

No.

### md:in(13, \[7, 10, 11, 5, 2\])

No.

### md:member(13, \[7, 10, 11, 5, 2\])

No.

### md:member(13, \[10, 11, 5, 2\])

No.

### md:in(-1, \[3, -2, -5, -1, 0\])

Yes.

### md:list(\[3, -2, -5, -1, 0\])

Yes.

### md:member(-1, \[3, -2, -5, -1, 0\])

Yes.

### md:member(-1, \[-2, -5, -1, 0\])

Yes.

### md:in(8, \[1, 3, 8, 6, 2\])

Yes.

### md:member(8, \[1, 3, 8, 6, 2\])

Yes.

### md:member(8, \[3, 8, 6, 2\])

Yes.

### md:in(1, \[1, 3, 8, 6, 4\])

Yes.

### md:list(\[1, 3, 8, 6, 4\])

Yes.

### md:member(1, \[1, 3, 8, 6, 4\])

Yes.

### md:member(1, \[3, 8, 6, 4\])

No.

### md:member(1, \[8, 6, 4\])

No.

### md:in(2, \[1, 3, 8, 6, 4\])

No.

### md:member(2, \[1, 3, 8, 6, 4\])

No.

### md:member(2, \[3, 8, 6, 4\])

No.

### md:member(2, \[8, 6, 4\])

No.

### md:in(8, \[9, 10, 11, 5, 2\])

No.

### md:list(\[9, 10, 11, 5, 2\])

Yes.

### md:member(8, \[9, 10, 11, 5, 2\])

No.

### md:member(8, \[10, 11, 5, 2\])

No.

### md:in(4, \[1, -2, -5, -1, 0\])

No.

### md:list(\[1, -2, -5, -1, 0\])

Yes.

### md:member(4, \[1, -2, -5, -1, 0\])

No.

### md:member(4, \[-2, -5, -1, 0\])

No.

### md:member(4, \[-5, -1, 0\])

No.

### md:member(4, \[-1, 0\])

No.

### md:member(4, \[0\])

No.

### md:join(\[`all([1, 3, 8, 6, 4])`, `one(2)`\], ?Q)

- md:join(\[`all([1, 3, 8, 6, 4])`, `one(2)`\], \[1, 3, 8, 6, 4, 2\])

### md:append(\[1, 3, 8, 6, 4\], \[2\], ?C14)

- md:append(\[1, 3, 8, 6, 4\], \[2\], \[1, 3, 8, 6, 4, 2\])

### md:append(\[3, 8, 6, 4\], \[2\], ?D14)

- md:append(\[3, 8, 6, 4\], \[2\], \[3, 8, 6, 4, 2\])

### md:append(\[8, 6, 4\], \[2\], ?E14)

- md:append(\[8, 6, 4\], \[2\], \[8, 6, 4, 2\])

### md:in(3, \[1, 3, 8, 6, 4\])

Yes.

### md:member(3, \[1, 3, 8, 6, 4\])

Yes.

### md:member(3, \[3, 8, 6, 4\])

Yes.

### md:member(3, \[8, 6, 4\])

No.

### md:in(4, \[1, 3, 8, 6, 4\])

Yes.

### md:member(4, \[1, 3, 8, 6, 4\])

Yes.

### md:member(4, \[3, 8, 6, 4\])

Yes.

### md:member(4, \[8, 6, 4\])

Yes.

### md:in(5, \[1, 3, 8, 6, 4\])

No.

### md:member(5, \[1, 3, 8, 6, 4\])

No.

### md:member(5, \[3, 8, 6, 4\])

No.

### md:member(5, \[8, 6, 4\])

No.

### md:in(11, \[9, 10, 11, 5, 2\])

Yes.

### md:member(11, \[9, 10, 11, 5, 2\])

Yes.

### md:in(6, \[1, 3, 8, 6, 4\])

Yes.

### md:member(6, \[1, 3, 8, 6, 4\])

Yes.

### md:member(6, \[3, 8, 6, 4\])

Yes.

### md:member(6, \[8, 6, 4\])

Yes.

### md:in(7, \[1, 3, 8, 6, 4\])

No.

### md:member(7, \[1, 3, 8, 6, 4\])

No.

### md:member(7, \[3, 8, 6, 4\])

No.

### md:member(7, \[8, 6, 4\])

No.

### md:in(13, \[9, 10, 11, 5, 2\])

No.

### md:member(13, \[9, 10, 11, 5, 2\])

No.

### md:in(-1, \[1, -2, -5, -1, 0\])

Yes.

### md:member(-1, \[1, -2, -5, -1, 0\])

Yes.

### md:in(8, \[1, 3, 8, 6, 4\])

Yes.

### md:member(8, \[1, 3, 8, 6, 4\])

Yes.

### md:member(8, \[3, 8, 6, 4\])

Yes.

### md:member(8, \[8, 6, 4\])

Yes.

### md:in(1, \[1, 4, 2, 5, 3\])

Yes.

### md:list(\[1, 4, 2, 5, 3\])

Yes.

### md:member(1, \[1, 4, 2, 5, 3\])

Yes.

### md:member(1, \[4, 2, 5, 3\])

No.

### md:member(1, \[2, 5, 3\])

No.

### md:in(2, \[1, 4, 2, 5, 3\])

Yes.

### md:member(2, \[1, 4, 2, 5, 3\])

Yes.

### md:member(2, \[4, 2, 5, 3\])

Yes.

### md:member(2, \[2, 5, 3\])

Yes.

### md:in(3, \[1, 4, 2, 5, 3\])

Yes.

### md:member(3, \[1, 4, 2, 5, 3\])

Yes.

### md:member(3, \[4, 2, 5, 3\])

Yes.

### md:member(3, \[2, 5, 3\])

Yes.

### md:in(4, \[1, 4, 2, 5, 3\])

Yes.

### md:member(4, \[1, 4, 2, 5, 3\])

Yes.

### md:member(4, \[4, 2, 5, 3\])

Yes.

### md:member(4, \[2, 5, 3\])

No.

### md:in(5, \[1, 4, 2, 5, 3\])

Yes.

### md:member(5, \[1, 4, 2, 5, 3\])

Yes.

### md:member(5, \[4, 2, 5, 3\])

Yes.

### md:member(5, \[2, 5, 3\])

Yes.

### md:in(6, \[1, 4, 2, 5, 3\])

No.

### md:member(6, \[1, 4, 2, 5, 3\])

No.

### md:member(6, \[4, 2, 5, 3\])

No.

### md:member(6, \[2, 5, 3\])

No.

### md:in(12, \[8, 9, 5, 6, 2\])

No.

### md:list(\[8, 9, 5, 6, 2\])

Yes.

### md:member(12, \[8, 9, 5, 6, 2\])

No.

### md:in(0, \[2, -1, 1, -2, 0\])

Yes.

### md:list(\[2, -1, 1, -2, 0\])

Yes.

### md:member(0, \[2, -1, 1, -2, 0\])

Yes.

### md:member(0, \[-1, 1, -2, 0\])

Yes.

### md:in(7, \[1, 4, 2, 5, 3\])

No.

### md:member(7, \[1, 4, 2, 5, 3\])

No.

### md:member(7, \[4, 2, 5, 3\])

No.

### md:member(7, \[2, 5, 3\])

No.

### md:in(13, \[8, 9, 5, 6, 2\])

No.

### md:member(13, \[8, 9, 5, 6, 2\])

No.

### md:in(-1, \[2, -1, 1, -2, 0\])

Yes.

### md:member(-1, \[2, -1, 1, -2, 0\])

Yes.

### md:in(8, \[1, 4, 2, 5, 3\])

No.

### md:member(8, \[1, 4, 2, 5, 3\])

No.

### md:member(8, \[4, 2, 5, 3\])

No.

### md:member(8, \[2, 5, 3\])

No.

### md:in(14, \[8, 9, 5, 6, 2\])

No.

### md:member(14, \[8, 9, 5, 6, 2\])

No.

### md:member(14, \[9, 5, 6, 2\])

No.

### md:member(14, \[5, 6, 2\])

No.

### md:member(14, \[6, 2\])

No.

### md:in(-2, \[2, -1, 1, -2, 0\])

Yes.

### md:member(-2, \[2, -1, 1, -2, 0\])

Yes.

### md:in(1, \[1, 4, 2, 5, 8\])

Yes.

### md:list(\[1, 4, 2, 5, 8\])

Yes.

### md:member(1, \[1, 4, 2, 5, 8\])

Yes.

### md:member(1, \[4, 2, 5, 8\])

No.

### md:member(1, \[2, 5, 8\])

No.

### md:in(2, \[1, 4, 2, 5, 8\])

Yes.

### md:member(2, \[1, 4, 2, 5, 8\])

Yes.

### md:member(2, \[4, 2, 5, 8\])

Yes.

### md:member(2, \[2, 5, 8\])

Yes.

### md:in(3, \[1, 4, 2, 5, 8\])

No.

### md:member(3, \[1, 4, 2, 5, 8\])

No.

### md:member(3, \[4, 2, 5, 8\])

No.

### md:member(3, \[2, 5, 8\])

No.

### md:in(9, \[13, 9, 5, 6, 2\])

Yes.

### md:list(\[13, 9, 5, 6, 2\])

Yes.

### md:member(9, \[13, 9, 5, 6, 2\])

Yes.

### md:member(9, \[9, 5, 6, 2\])

Yes.

### md:in(4, \[1, 4, 2, 5, 8\])

Yes.

### md:member(4, \[1, 4, 2, 5, 8\])

Yes.

### md:member(4, \[4, 2, 5, 8\])

Yes.

### md:member(4, \[2, 5, 8\])

No.

### md:in(5, \[1, 4, 2, 5, 8\])

Yes.

### md:member(5, \[1, 4, 2, 5, 8\])

Yes.

### md:member(5, \[4, 2, 5, 8\])

Yes.

### md:member(5, \[2, 5, 8\])

Yes.

### md:in(6, \[1, 4, 2, 5, 8\])

No.

### md:member(6, \[1, 4, 2, 5, 8\])

No.

### md:member(6, \[4, 2, 5, 8\])

No.

### md:member(6, \[2, 5, 8\])

No.

### md:in(12, \[13, 9, 5, 6, 2\])

No.

### md:member(12, \[13, 9, 5, 6, 2\])

No.

### md:in(0, \[-3, -1, 1, -2, 0\])

Yes.

### md:list(\[-3, -1, 1, -2, 0\])

Yes.

### md:member(0, \[-3, -1, 1, -2, 0\])

Yes.

### md:in(7, \[1, 4, 2, 5, 8\])

No.

### md:member(7, \[1, 4, 2, 5, 8\])

No.

### md:member(7, \[4, 2, 5, 8\])

No.

### md:member(7, \[2, 5, 8\])

No.

### md:in(13, \[13, 9, 5, 6, 2\])

Yes.

### md:member(13, \[13, 9, 5, 6, 2\])

Yes.

### md:in(8, \[1, 4, 2, 5, 8\])

Yes.

### md:member(8, \[1, 4, 2, 5, 8\])

Yes.

### md:member(8, \[4, 2, 5, 8\])

Yes.

### md:member(8, \[2, 5, 8\])

Yes.

### md:in(1, \[1, 4, 2, 7, 3\])

Yes.

### md:list(\[1, 4, 2, 7, 3\])

Yes.

### md:member(1, \[1, 4, 2, 7, 3\])

Yes.

### md:member(1, \[4, 2, 7, 3\])

No.

### md:member(1, \[2, 7, 3\])

No.

### md:in(2, \[1, 4, 2, 7, 3\])

Yes.

### md:member(2, \[1, 4, 2, 7, 3\])

Yes.

### md:member(2, \[4, 2, 7, 3\])

Yes.

### md:member(2, \[2, 7, 3\])

Yes.

### md:in(3, \[1, 4, 2, 7, 3\])

Yes.

### md:member(3, \[1, 4, 2, 7, 3\])

Yes.

### md:member(3, \[4, 2, 7, 3\])

Yes.

### md:member(3, \[2, 7, 3\])

Yes.

### md:in(4, \[1, 4, 2, 7, 3\])

Yes.

### md:member(4, \[1, 4, 2, 7, 3\])

Yes.

### md:member(4, \[4, 2, 7, 3\])

Yes.

### md:member(4, \[2, 7, 3\])

No.

### md:in(5, \[1, 4, 2, 7, 3\])

No.

### md:member(5, \[1, 4, 2, 7, 3\])

No.

### md:member(5, \[4, 2, 7, 3\])

No.

### md:member(5, \[2, 7, 3\])

No.

### md:in(11, \[8, 11, 5, 6, 2\])

Yes.

### md:list(\[8, 11, 5, 6, 2\])

Yes.

### md:member(11, \[8, 11, 5, 6, 2\])

Yes.

### md:in(6, \[1, 4, 2, 7, 3\])

No.

### md:member(6, \[1, 4, 2, 7, 3\])

No.

### md:member(6, \[4, 2, 7, 3\])

No.

### md:member(6, \[2, 7, 3\])

No.

### md:in(12, \[8, 11, 5, 6, 2\])

No.

### md:member(12, \[8, 11, 5, 6, 2\])

No.

### md:member(12, \[11, 5, 6, 2\])

No.

### md:in(0, \[2, -3, 1, -2, 0\])

Yes.

### md:list(\[2, -3, 1, -2, 0\])

Yes.

### md:member(0, \[2, -3, 1, -2, 0\])

Yes.

### md:in(7, \[1, 4, 2, 7, 3\])

Yes.

### md:member(7, \[1, 4, 2, 7, 3\])

Yes.

### md:member(7, \[4, 2, 7, 3\])

Yes.

### md:member(7, \[2, 7, 3\])

Yes.

### md:in(8, \[1, 4, 2, 7, 3\])

No.

### md:member(8, \[1, 4, 2, 7, 3\])

No.

### md:member(8, \[4, 2, 7, 3\])

No.

### md:member(8, \[2, 7, 3\])

No.

### md:in(14, \[8, 11, 5, 6, 2\])

No.

### md:member(14, \[8, 11, 5, 6, 2\])

No.

### md:member(14, \[11, 5, 6, 2\])

No.

### md:in(-2, \[2, -3, 1, -2, 0\])

Yes.

### md:member(-2, \[2, -3, 1, -2, 0\])

Yes.

### md:member(-2, \[-3, 1, -2, 0\])

Yes.

### md:in(1, \[1, 4, 2, 8, 3\])

Yes.

### md:list(\[1, 4, 2, 8, 3\])

Yes.

### md:member(1, \[1, 4, 2, 8, 3\])

Yes.

### md:member(1, \[4, 2, 8, 3\])

No.

### md:member(1, \[2, 8, 3\])

No.

### md:in(2, \[1, 4, 2, 8, 3\])

Yes.

### md:member(2, \[1, 4, 2, 8, 3\])

Yes.

### md:member(2, \[4, 2, 8, 3\])

Yes.

### md:member(2, \[2, 8, 3\])

Yes.

### md:in(3, \[1, 4, 2, 8, 3\])

Yes.

### md:member(3, \[1, 4, 2, 8, 3\])

Yes.

### md:member(3, \[4, 2, 8, 3\])

Yes.

### md:member(3, \[2, 8, 3\])

Yes.

### md:in(4, \[1, 4, 2, 8, 3\])

Yes.

### md:member(4, \[1, 4, 2, 8, 3\])

Yes.

### md:member(4, \[4, 2, 8, 3\])

Yes.

### md:member(4, \[2, 8, 3\])

No.

### md:in(5, \[1, 4, 2, 8, 3\])

No.

### md:member(5, \[1, 4, 2, 8, 3\])

No.

### md:member(5, \[4, 2, 8, 3\])

No.

### md:member(5, \[2, 8, 3\])

No.

### md:in(11, \[8, 12, 5, 6, 2\])

No.

### md:list(\[8, 12, 5, 6, 2\])

Yes.

### md:member(11, \[8, 12, 5, 6, 2\])

No.

### md:in(1, \[2, -4, 1, -2, 0\])

Yes.

### md:list(\[2, -4, 1, -2, 0\])

Yes.

### md:member(1, \[2, -4, 1, -2, 0\])

Yes.

### md:member(1, \[-4, 1, -2, 0\])

Yes.

### md:in(6, \[1, 4, 2, 8, 3\])

No.

### md:member(6, \[1, 4, 2, 8, 3\])

No.

### md:member(6, \[4, 2, 8, 3\])

No.

### md:member(6, \[2, 8, 3\])

No.

### md:in(12, \[8, 12, 5, 6, 2\])

Yes.

### md:member(12, \[8, 12, 5, 6, 2\])

Yes.

### md:in(7, \[1, 4, 2, 8, 3\])

No.

### md:member(7, \[1, 4, 2, 8, 3\])

No.

### md:member(7, \[4, 2, 8, 3\])

No.

### md:member(7, \[2, 8, 3\])

No.

### md:in(13, \[8, 12, 5, 6, 2\])

No.

### md:member(13, \[8, 12, 5, 6, 2\])

No.

### md:member(13, \[12, 5, 6, 2\])

No.

### md:in(-1, \[2, -4, 1, -2, 0\])

No.

### md:member(-1, \[2, -4, 1, -2, 0\])

No.

### md:join(\[`all([1, 4, 2, 8, 3])`, `one(7)`\], ?Q)

- md:join(\[`all([1, 4, 2, 8, 3])`, `one(7)`\], \[1, 4, 2, 8, 3, 7\])

### md:append(\[1, 4, 2, 8, 3\], \[7\], ?F14)

- md:append(\[1, 4, 2, 8, 3\], \[7\], \[1, 4, 2, 8, 3, 7\])

### md:append(\[4, 2, 8, 3\], \[7\], ?G14)

- md:append(\[4, 2, 8, 3\], \[7\], \[4, 2, 8, 3, 7\])

### md:append(\[2, 8, 3\], \[7\], ?H14)

- md:append(\[2, 8, 3\], \[7\], \[2, 8, 3, 7\])

### md:in(8, \[1, 4, 2, 8, 3\])

Yes.

### md:member(8, \[1, 4, 2, 8, 3\])

Yes.

### md:member(8, \[4, 2, 8, 3\])

Yes.

### md:member(8, \[2, 8, 3\])

Yes.

### md:in(1, \[1, 4, 2, 8, 6\])

Yes.

### md:list(\[1, 4, 2, 8, 6\])

Yes.

### md:member(1, \[1, 4, 2, 8, 6\])

Yes.

### md:member(1, \[4, 2, 8, 6\])

No.

### md:member(1, \[2, 8, 6\])

No.

### md:in(2, \[1, 4, 2, 8, 6\])

Yes.

### md:member(2, \[1, 4, 2, 8, 6\])

Yes.

### md:member(2, \[4, 2, 8, 6\])

Yes.

### md:member(2, \[2, 8, 6\])

Yes.

### md:in(3, \[1, 4, 2, 8, 6\])

No.

### md:member(3, \[1, 4, 2, 8, 6\])

No.

### md:member(3, \[4, 2, 8, 6\])

No.

### md:member(3, \[2, 8, 6\])

No.

### md:in(9, \[11, 12, 5, 6, 2\])

No.

### md:list(\[11, 12, 5, 6, 2\])

Yes.

### md:member(9, \[11, 12, 5, 6, 2\])

No.

### md:member(9, \[12, 5, 6, 2\])

No.

### md:in(3, \[-1, -4, 1, -2, 0\])

No.

### md:list(\[-1, -4, 1, -2, 0\])

Yes.

### md:member(3, \[-1, -4, 1, -2, 0\])

No.

### md:member(3, \[-4, 1, -2, 0\])

No.

### md:member(3, \[1, -2, 0\])

No.

### md:join(\[`all([1, 4, 2, 8, 6])`, `one(3)`\], ?Q)

- md:join(\[`all([1, 4, 2, 8, 6])`, `one(3)`\], \[1, 4, 2, 8, 6, 3\])

### md:append(\[1, 4, 2, 8, 6\], \[3\], ?I14)

- md:append(\[1, 4, 2, 8, 6\], \[3\], \[1, 4, 2, 8, 6, 3\])

### md:append(\[4, 2, 8, 6\], \[3\], ?J14)

- md:append(\[4, 2, 8, 6\], \[3\], \[4, 2, 8, 6, 3\])

### md:append(\[2, 8, 6\], \[3\], ?K14)

- md:append(\[2, 8, 6\], \[3\], \[2, 8, 6, 3\])

### md:in(4, \[1, 4, 2, 8, 6\])

Yes.

### md:member(4, \[1, 4, 2, 8, 6\])

Yes.

### md:member(4, \[4, 2, 8, 6\])

Yes.

### md:member(4, \[2, 8, 6\])

No.

### md:in(5, \[1, 4, 2, 8, 6\])

No.

### md:member(5, \[1, 4, 2, 8, 6\])

No.

### md:member(5, \[4, 2, 8, 6\])

No.

### md:member(5, \[2, 8, 6\])

No.

### md:in(11, \[11, 12, 5, 6, 2\])

Yes.

### md:member(11, \[11, 12, 5, 6, 2\])

Yes.

### md:in(6, \[1, 4, 2, 8, 6\])

Yes.

### md:member(6, \[1, 4, 2, 8, 6\])

Yes.

### md:member(6, \[4, 2, 8, 6\])

Yes.

### md:member(6, \[2, 8, 6\])

Yes.

### md:in(7, \[1, 4, 2, 8, 6\])

No.

### md:member(7, \[1, 4, 2, 8, 6\])

No.

### md:member(7, \[4, 2, 8, 6\])

No.

### md:member(7, \[2, 8, 6\])

No.

### md:in(13, \[11, 12, 5, 6, 2\])

No.

### md:member(13, \[11, 12, 5, 6, 2\])

No.

### md:in(-1, \[-1, -4, 1, -2, 0\])

Yes.

### md:member(-1, \[-1, -4, 1, -2, 0\])

Yes.

### md:in(8, \[1, 4, 2, 8, 6\])

Yes.

### md:member(8, \[1, 4, 2, 8, 6\])

Yes.

### md:member(8, \[4, 2, 8, 6\])

Yes.

### md:member(8, \[2, 8, 6\])

Yes.

### md:in(1, \[1, 4, 6, 8, 2\])

Yes.

### md:list(\[1, 4, 6, 8, 2\])

Yes.

### md:member(1, \[1, 4, 6, 8, 2\])

Yes.

### md:member(1, \[4, 6, 8, 2\])

No.

### md:in(2, \[1, 4, 6, 8, 2\])

Yes.

### md:member(2, \[1, 4, 6, 8, 2\])

Yes.

### md:member(2, \[4, 6, 8, 2\])

Yes.

### md:in(3, \[1, 4, 6, 8, 2\])

No.

### md:member(3, \[1, 4, 6, 8, 2\])

No.

### md:member(3, \[4, 6, 8, 2\])

No.

### md:in(9, \[7, 12, 9, 6, 2\])

Yes.

### md:list(\[7, 12, 9, 6, 2\])

Yes.

### md:member(9, \[7, 12, 9, 6, 2\])

Yes.

### md:member(9, \[12, 9, 6, 2\])

Yes.

### md:in(4, \[1, 4, 6, 8, 2\])

Yes.

### md:member(4, \[1, 4, 6, 8, 2\])

Yes.

### md:member(4, \[4, 6, 8, 2\])

Yes.

### md:in(5, \[1, 4, 6, 8, 2\])

No.

### md:member(5, \[1, 4, 6, 8, 2\])

No.

### md:member(5, \[4, 6, 8, 2\])

No.

### md:in(11, \[7, 12, 9, 6, 2\])

No.

### md:member(11, \[7, 12, 9, 6, 2\])

No.

### md:member(11, \[12, 9, 6, 2\])

No.

### md:in(1, \[3, -4, -3, -2, 0\])

No.

### md:list(\[3, -4, -3, -2, 0\])

Yes.

### md:member(1, \[3, -4, -3, -2, 0\])

No.

### md:member(1, \[-4, -3, -2, 0\])

No.

### md:join(\[`all([1, 4, 6, 8, 2])`, `one(5)`\], ?Q)

- md:join(\[`all([1, 4, 6, 8, 2])`, `one(5)`\], \[1, 4, 6, 8, 2, 5\])

### md:append(\[1, 4, 6, 8, 2\], \[5\], ?L14)

- md:append(\[1, 4, 6, 8, 2\], \[5\], \[1, 4, 6, 8, 2, 5\])

### md:append(\[4, 6, 8, 2\], \[5\], ?M14)

- md:append(\[4, 6, 8, 2\], \[5\], \[4, 6, 8, 2, 5\])

### md:in(6, \[1, 4, 6, 8, 2\])

Yes.

### md:member(6, \[1, 4, 6, 8, 2\])

Yes.

### md:member(6, \[4, 6, 8, 2\])

Yes.

### md:in(7, \[1, 4, 6, 8, 2\])

No.

### md:member(7, \[1, 4, 6, 8, 2\])

No.

### md:member(7, \[4, 6, 8, 2\])

No.

### md:in(13, \[7, 12, 9, 6, 2\])

No.

### md:member(13, \[7, 12, 9, 6, 2\])

No.

### md:member(13, \[12, 9, 6, 2\])

No.

### md:in(-1, \[3, -4, -3, -2, 0\])

No.

### md:member(-1, \[3, -4, -3, -2, 0\])

No.

### md:member(-1, \[-4, -3, -2, 0\])

No.

### md:member(-1, \[-3, -2, 0\])

No.

### md:join(\[`all([1, 4, 6, 8, 2])`, `one(7)`\], ?Q)

- md:join(\[`all([1, 4, 6, 8, 2])`, `one(7)`\], \[1, 4, 6, 8, 2, 7\])

### md:append(\[1, 4, 6, 8, 2\], \[7\], ?N14)

- md:append(\[1, 4, 6, 8, 2\], \[7\], \[1, 4, 6, 8, 2, 7\])

### md:append(\[4, 6, 8, 2\], \[7\], ?O14)

- md:append(\[4, 6, 8, 2\], \[7\], \[4, 6, 8, 2, 7\])

### md:in(8, \[1, 4, 6, 8, 2\])

Yes.

### md:member(8, \[1, 4, 6, 8, 2\])

Yes.

### md:member(8, \[4, 6, 8, 2\])

Yes.

### md:in(1, \[1, 4, 6, 8, 3\])

Yes.

### md:list(\[1, 4, 6, 8, 3\])

Yes.

### md:member(1, \[1, 4, 6, 8, 3\])

Yes.

### md:member(1, \[4, 6, 8, 3\])

No.

### md:in(2, \[1, 4, 6, 8, 3\])

No.

### md:member(2, \[1, 4, 6, 8, 3\])

No.

### md:member(2, \[4, 6, 8, 3\])

No.

### md:in(8, \[8, 12, 9, 6, 2\])

Yes.

### md:list(\[8, 12, 9, 6, 2\])

Yes.

### md:member(8, \[8, 12, 9, 6, 2\])

Yes.

### md:in(3, \[1, 4, 6, 8, 3\])

Yes.

### md:member(3, \[1, 4, 6, 8, 3\])

Yes.

### md:member(3, \[4, 6, 8, 3\])

Yes.

### md:in(4, \[1, 4, 6, 8, 3\])

Yes.

### md:member(4, \[1, 4, 6, 8, 3\])

Yes.

### md:member(4, \[4, 6, 8, 3\])

Yes.

### md:in(5, \[1, 4, 6, 8, 3\])

No.

### md:member(5, \[1, 4, 6, 8, 3\])

No.

### md:member(5, \[4, 6, 8, 3\])

No.

### md:in(11, \[8, 12, 9, 6, 2\])

No.

### md:member(11, \[8, 12, 9, 6, 2\])

No.

### md:in(1, \[2, -4, -3, -2, 0\])

No.

### md:list(\[2, -4, -3, -2, 0\])

Yes.

### md:member(1, \[2, -4, -3, -2, 0\])

No.

### md:join(\[`all([1, 4, 6, 8, 3])`, `one(5)`\], ?Q)

- md:join(\[`all([1, 4, 6, 8, 3])`, `one(5)`\], \[1, 4, 6, 8, 3, 5\])

### md:append(\[1, 4, 6, 8, 3\], \[5\], ?P14)

- md:append(\[1, 4, 6, 8, 3\], \[5\], \[1, 4, 6, 8, 3, 5\])

### md:append(\[4, 6, 8, 3\], \[5\], ?Q14)

- md:append(\[4, 6, 8, 3\], \[5\], \[4, 6, 8, 3, 5\])

### md:append(\[6, 8, 3\], \[5\], ?R14)

- md:append(\[6, 8, 3\], \[5\], \[6, 8, 3, 5\])

### md:append(\[8, 3\], \[5\], ?S14)

- md:append(\[8, 3\], \[5\], \[8, 3, 5\])

### md:in(6, \[1, 4, 6, 8, 3\])

Yes.

### md:member(6, \[1, 4, 6, 8, 3\])

Yes.

### md:member(6, \[4, 6, 8, 3\])

Yes.

### md:in(7, \[1, 4, 6, 8, 3\])

No.

### md:member(7, \[1, 4, 6, 8, 3\])

No.

### md:member(7, \[4, 6, 8, 3\])

No.

### md:in(13, \[8, 12, 9, 6, 2\])

No.

### md:member(13, \[8, 12, 9, 6, 2\])

No.

### md:in(-1, \[2, -4, -3, -2, 0\])

No.

### md:member(-1, \[2, -4, -3, -2, 0\])

No.

### md:join(\[`all([1, 4, 6, 8, 3])`, `one(7)`\], ?Q)

- md:join(\[`all([1, 4, 6, 8, 3])`, `one(7)`\], \[1, 4, 6, 8, 3, 7\])

### md:append(\[1, 4, 6, 8, 3\], \[7\], ?T14)

- md:append(\[1, 4, 6, 8, 3\], \[7\], \[1, 4, 6, 8, 3, 7\])

### md:append(\[4, 6, 8, 3\], \[7\], ?U14)

- md:append(\[4, 6, 8, 3\], \[7\], \[4, 6, 8, 3, 7\])

### md:in(8, \[1, 4, 6, 8, 3\])

Yes.

### md:member(8, \[1, 4, 6, 8, 3\])

Yes.

### md:member(8, \[4, 6, 8, 3\])

Yes.

### md:in(1, \[1, 4, 7, 3, 6\])

Yes.

### md:list(\[1, 4, 7, 3, 6\])

Yes.

### md:member(1, \[1, 4, 7, 3, 6\])

Yes.

### md:member(1, \[4, 7, 3, 6\])

No.

### md:member(1, \[7, 3, 6\])

No.

### md:in(2, \[1, 4, 7, 3, 6\])

No.

### md:member(2, \[1, 4, 7, 3, 6\])

No.

### md:member(2, \[4, 7, 3, 6\])

No.

### md:member(2, \[7, 3, 6\])

No.

### md:in(8, \[11, 7, 10, 6, 2\])

No.

### md:list(\[11, 7, 10, 6, 2\])

Yes.

### md:member(8, \[11, 7, 10, 6, 2\])

No.

### md:member(8, \[7, 10, 6, 2\])

No.

### md:in(4, \[-1, 1, -4, -2, 0\])

No.

### md:list(\[-1, 1, -4, -2, 0\])

Yes.

### md:member(4, \[-1, 1, -4, -2, 0\])

No.

### md:member(4, \[1, -4, -2, 0\])

No.

### md:member(4, \[-4, -2, 0\])

No.

### md:member(4, \[-2, 0\])

No.

### md:join(\[`all([1, 4, 7, 3, 6])`, `one(2)`\], ?Q)

- md:join(\[`all([1, 4, 7, 3, 6])`, `one(2)`\], \[1, 4, 7, 3, 6, 2\])

### md:append(\[1, 4, 7, 3, 6\], \[2\], ?V14)

- md:append(\[1, 4, 7, 3, 6\], \[2\], \[1, 4, 7, 3, 6, 2\])

### md:append(\[4, 7, 3, 6\], \[2\], ?W14)

- md:append(\[4, 7, 3, 6\], \[2\], \[4, 7, 3, 6, 2\])

### md:append(\[7, 3, 6\], \[2\], ?X14)

- md:append(\[7, 3, 6\], \[2\], \[7, 3, 6, 2\])

### md:in(3, \[1, 4, 7, 3, 6\])

Yes.

### md:member(3, \[1, 4, 7, 3, 6\])

Yes.

### md:member(3, \[4, 7, 3, 6\])

Yes.

### md:member(3, \[7, 3, 6\])

Yes.

### md:in(4, \[1, 4, 7, 3, 6\])

Yes.

### md:member(4, \[1, 4, 7, 3, 6\])

Yes.

### md:member(4, \[4, 7, 3, 6\])

Yes.

### md:member(4, \[7, 3, 6\])

No.

### md:in(5, \[1, 4, 7, 3, 6\])

No.

### md:member(5, \[1, 4, 7, 3, 6\])

No.

### md:member(5, \[4, 7, 3, 6\])

No.

### md:member(5, \[7, 3, 6\])

No.

### md:in(11, \[11, 7, 10, 6, 2\])

Yes.

### md:member(11, \[11, 7, 10, 6, 2\])

Yes.

### md:in(6, \[1, 4, 7, 3, 6\])

Yes.

### md:member(6, \[1, 4, 7, 3, 6\])

Yes.

### md:member(6, \[4, 7, 3, 6\])

Yes.

### md:member(6, \[7, 3, 6\])

Yes.

### md:in(7, \[1, 4, 7, 3, 6\])

Yes.

### md:member(7, \[1, 4, 7, 3, 6\])

Yes.

### md:member(7, \[4, 7, 3, 6\])

Yes.

### md:member(7, \[7, 3, 6\])

Yes.

### md:in(8, \[1, 4, 7, 3, 6\])

No.

### md:member(8, \[1, 4, 7, 3, 6\])

No.

### md:member(8, \[4, 7, 3, 6\])

No.

### md:member(8, \[7, 3, 6\])

No.

### md:in(14, \[11, 7, 10, 6, 2\])

No.

### md:member(14, \[11, 7, 10, 6, 2\])

No.

### md:member(14, \[7, 10, 6, 2\])

No.

### md:member(14, \[10, 6, 2\])

No.

### md:in(-2, \[-1, 1, -4, -2, 0\])

Yes.

### md:member(-2, \[-1, 1, -4, -2, 0\])

Yes.

### md:member(-2, \[1, -4, -2, 0\])

Yes.

### md:member(-2, \[-4, -2, 0\])

Yes.

### md:in(1, \[1, 4, 7, 3, 8\])

Yes.

### md:list(\[1, 4, 7, 3, 8\])

Yes.

### md:member(1, \[1, 4, 7, 3, 8\])

Yes.

### md:member(1, \[4, 7, 3, 8\])

No.

### md:member(1, \[7, 3, 8\])

No.

### md:in(2, \[1, 4, 7, 3, 8\])

No.

### md:member(2, \[1, 4, 7, 3, 8\])

No.

### md:member(2, \[4, 7, 3, 8\])

No.

### md:member(2, \[7, 3, 8\])

No.

### md:in(8, \[13, 7, 10, 6, 2\])

No.

### md:list(\[13, 7, 10, 6, 2\])

Yes.

### md:member(8, \[13, 7, 10, 6, 2\])

No.

### md:in(4, \[-3, 1, -4, -2, 0\])

No.

### md:list(\[-3, 1, -4, -2, 0\])

Yes.

### md:member(4, \[-3, 1, -4, -2, 0\])

No.

### md:join(\[`all([1, 4, 7, 3, 8])`, `one(2)`\], ?Q)

- md:join(\[`all([1, 4, 7, 3, 8])`, `one(2)`\], \[1, 4, 7, 3, 8, 2\])

### md:append(\[1, 4, 7, 3, 8\], \[2\], ?Y14)

- md:append(\[1, 4, 7, 3, 8\], \[2\], \[1, 4, 7, 3, 8, 2\])

### md:append(\[4, 7, 3, 8\], \[2\], ?Z14)

- md:append(\[4, 7, 3, 8\], \[2\], \[4, 7, 3, 8, 2\])

### md:append(\[7, 3, 8\], \[2\], ?A15)

- md:append(\[7, 3, 8\], \[2\], \[7, 3, 8, 2\])

### md:in(3, \[1, 4, 7, 3, 8\])

Yes.

### md:member(3, \[1, 4, 7, 3, 8\])

Yes.

### md:member(3, \[4, 7, 3, 8\])

Yes.

### md:member(3, \[7, 3, 8\])

Yes.

### md:in(4, \[1, 4, 7, 3, 8\])

Yes.

### md:member(4, \[1, 4, 7, 3, 8\])

Yes.

### md:member(4, \[4, 7, 3, 8\])

Yes.

### md:member(4, \[7, 3, 8\])

No.

### md:in(5, \[1, 4, 7, 3, 8\])

No.

### md:member(5, \[1, 4, 7, 3, 8\])

No.

### md:member(5, \[4, 7, 3, 8\])

No.

### md:member(5, \[7, 3, 8\])

No.

### md:in(11, \[13, 7, 10, 6, 2\])

No.

### md:member(11, \[13, 7, 10, 6, 2\])

No.

### md:in(1, \[-3, 1, -4, -2, 0\])

Yes.

### md:member(1, \[-3, 1, -4, -2, 0\])

Yes.

### md:member(1, \[1, -4, -2, 0\])

Yes.

### md:in(6, \[1, 4, 7, 3, 8\])

No.

### md:member(6, \[1, 4, 7, 3, 8\])

No.

### md:member(6, \[4, 7, 3, 8\])

No.

### md:member(6, \[7, 3, 8\])

No.

### md:in(12, \[13, 7, 10, 6, 2\])

No.

### md:member(12, \[13, 7, 10, 6, 2\])

No.

### md:member(12, \[7, 10, 6, 2\])

No.

### md:in(0, \[-3, 1, -4, -2, 0\])

Yes.

### md:member(0, \[-3, 1, -4, -2, 0\])

Yes.

### md:member(0, \[1, -4, -2, 0\])

Yes.

### md:member(0, \[-4, -2, 0\])

Yes.

### md:in(7, \[1, 4, 7, 3, 8\])

Yes.

### md:member(7, \[1, 4, 7, 3, 8\])

Yes.

### md:member(7, \[4, 7, 3, 8\])

Yes.

### md:member(7, \[7, 3, 8\])

Yes.

### md:in(8, \[1, 4, 7, 3, 8\])

Yes.

### md:member(8, \[1, 4, 7, 3, 8\])

Yes.

### md:member(8, \[4, 7, 3, 8\])

Yes.

### md:member(8, \[7, 3, 8\])

Yes.

### md:in(1, \[1, 4, 7, 5, 2\])

Yes.

### md:list(\[1, 4, 7, 5, 2\])

Yes.

### md:member(1, \[1, 4, 7, 5, 2\])

Yes.

### md:member(1, \[4, 7, 5, 2\])

No.

### md:in(2, \[1, 4, 7, 5, 2\])

Yes.

### md:member(2, \[1, 4, 7, 5, 2\])

Yes.

### md:member(2, \[4, 7, 5, 2\])

Yes.

### md:in(3, \[1, 4, 7, 5, 2\])

No.

### md:member(3, \[1, 4, 7, 5, 2\])

No.

### md:member(3, \[4, 7, 5, 2\])

No.

### md:in(9, \[7, 9, 10, 6, 2\])

Yes.

### md:list(\[7, 9, 10, 6, 2\])

Yes.

### md:member(9, \[7, 9, 10, 6, 2\])

Yes.

### md:member(9, \[9, 10, 6, 2\])

Yes.

### md:in(4, \[1, 4, 7, 5, 2\])

Yes.

### md:member(4, \[1, 4, 7, 5, 2\])

Yes.

### md:member(4, \[4, 7, 5, 2\])

Yes.

### md:in(5, \[1, 4, 7, 5, 2\])

Yes.

### md:member(5, \[1, 4, 7, 5, 2\])

Yes.

### md:member(5, \[4, 7, 5, 2\])

Yes.

### md:in(6, \[1, 4, 7, 5, 2\])

No.

### md:member(6, \[1, 4, 7, 5, 2\])

No.

### md:member(6, \[4, 7, 5, 2\])

No.

### md:in(12, \[7, 9, 10, 6, 2\])

No.

### md:member(12, \[7, 9, 10, 6, 2\])

No.

### md:member(12, \[9, 10, 6, 2\])

No.

### md:in(0, \[3, -1, -4, -2, 0\])

Yes.

### md:list(\[3, -1, -4, -2, 0\])

Yes.

### md:member(0, \[3, -1, -4, -2, 0\])

Yes.

### md:member(0, \[-1, -4, -2, 0\])

Yes.

### md:in(7, \[1, 4, 7, 5, 2\])

Yes.

### md:member(7, \[1, 4, 7, 5, 2\])

Yes.

### md:member(7, \[4, 7, 5, 2\])

Yes.

### md:in(8, \[1, 4, 7, 5, 2\])

No.

### md:member(8, \[1, 4, 7, 5, 2\])

No.

### md:member(8, \[4, 7, 5, 2\])

No.

### md:in(14, \[7, 9, 10, 6, 2\])

No.

### md:member(14, \[7, 9, 10, 6, 2\])

No.

### md:member(14, \[9, 10, 6, 2\])

No.

### md:in(-2, \[3, -1, -4, -2, 0\])

Yes.

### md:member(-2, \[3, -1, -4, -2, 0\])

Yes.

### md:member(-2, \[-1, -4, -2, 0\])

Yes.

### md:in(1, \[1, 4, 7, 5, 3\])

Yes.

### md:list(\[1, 4, 7, 5, 3\])

Yes.

### md:member(1, \[1, 4, 7, 5, 3\])

Yes.

### md:member(1, \[4, 7, 5, 3\])

No.

### md:in(2, \[1, 4, 7, 5, 3\])

No.

### md:member(2, \[1, 4, 7, 5, 3\])

No.

### md:member(2, \[4, 7, 5, 3\])

No.

### md:in(8, \[8, 9, 10, 6, 2\])

Yes.

### md:list(\[8, 9, 10, 6, 2\])

Yes.

### md:member(8, \[8, 9, 10, 6, 2\])

Yes.

### md:in(3, \[1, 4, 7, 5, 3\])

Yes.

### md:member(3, \[1, 4, 7, 5, 3\])

Yes.

### md:member(3, \[4, 7, 5, 3\])

Yes.

### md:in(4, \[1, 4, 7, 5, 3\])

Yes.

### md:member(4, \[1, 4, 7, 5, 3\])

Yes.

### md:member(4, \[4, 7, 5, 3\])

Yes.

### md:in(5, \[1, 4, 7, 5, 3\])

Yes.

### md:member(5, \[1, 4, 7, 5, 3\])

Yes.

### md:member(5, \[4, 7, 5, 3\])

Yes.

### md:in(6, \[1, 4, 7, 5, 3\])

No.

### md:member(6, \[1, 4, 7, 5, 3\])

No.

### md:member(6, \[4, 7, 5, 3\])

No.

### md:in(12, \[8, 9, 10, 6, 2\])

No.

### md:member(12, \[8, 9, 10, 6, 2\])

No.

### md:in(0, \[2, -1, -4, -2, 0\])

Yes.

### md:list(\[2, -1, -4, -2, 0\])

Yes.

### md:member(0, \[2, -1, -4, -2, 0\])

Yes.

### md:in(7, \[1, 4, 7, 5, 3\])

Yes.

### md:member(7, \[1, 4, 7, 5, 3\])

Yes.

### md:member(7, \[4, 7, 5, 3\])

Yes.

### md:in(8, \[1, 4, 7, 5, 3\])

No.

### md:member(8, \[1, 4, 7, 5, 3\])

No.

### md:member(8, \[4, 7, 5, 3\])

No.

### md:in(14, \[8, 9, 10, 6, 2\])

No.

### md:member(14, \[8, 9, 10, 6, 2\])

No.

### md:in(-2, \[2, -1, -4, -2, 0\])

Yes.

### md:member(-2, \[2, -1, -4, -2, 0\])

Yes.

### md:in(1, \[1, 4, 7, 5, 8\])

Yes.

### md:list(\[1, 4, 7, 5, 8\])

Yes.

### md:member(1, \[1, 4, 7, 5, 8\])

Yes.

### md:member(1, \[4, 7, 5, 8\])

No.

### md:in(2, \[1, 4, 7, 5, 8\])

No.

### md:member(2, \[1, 4, 7, 5, 8\])

No.

### md:member(2, \[4, 7, 5, 8\])

No.

### md:in(8, \[13, 9, 10, 6, 2\])

No.

### md:list(\[13, 9, 10, 6, 2\])

Yes.

### md:member(8, \[13, 9, 10, 6, 2\])

No.

### md:in(4, \[-3, -1, -4, -2, 0\])

No.

### md:list(\[-3, -1, -4, -2, 0\])

Yes.

### md:member(4, \[-3, -1, -4, -2, 0\])

No.

### md:member(4, \[-1, -4, -2, 0\])

No.

### md:join(\[`all([1, 4, 7, 5, 8])`, `one(2)`\], ?Q)

- md:join(\[`all([1, 4, 7, 5, 8])`, `one(2)`\], \[1, 4, 7, 5, 8, 2\])

### md:append(\[1, 4, 7, 5, 8\], \[2\], ?B15)

- md:append(\[1, 4, 7, 5, 8\], \[2\], \[1, 4, 7, 5, 8, 2\])

### md:append(\[4, 7, 5, 8\], \[2\], ?C15)

- md:append(\[4, 7, 5, 8\], \[2\], \[4, 7, 5, 8, 2\])

### md:in(3, \[1, 4, 7, 5, 8\])

No.

### md:member(3, \[1, 4, 7, 5, 8\])

No.

### md:member(3, \[4, 7, 5, 8\])

No.

### md:in(9, \[13, 9, 10, 6, 2\])

Yes.

### md:member(9, \[13, 9, 10, 6, 2\])

Yes.

### md:in(4, \[1, 4, 7, 5, 8\])

Yes.

### md:member(4, \[1, 4, 7, 5, 8\])

Yes.

### md:member(4, \[4, 7, 5, 8\])

Yes.

### md:in(5, \[1, 4, 7, 5, 8\])

Yes.

### md:member(5, \[1, 4, 7, 5, 8\])

Yes.

### md:member(5, \[4, 7, 5, 8\])

Yes.

### md:in(6, \[1, 4, 7, 5, 8\])

No.

### md:member(6, \[1, 4, 7, 5, 8\])

No.

### md:member(6, \[4, 7, 5, 8\])

No.

### md:in(12, \[13, 9, 10, 6, 2\])

No.

### md:member(12, \[13, 9, 10, 6, 2\])

No.

### md:in(0, \[-3, -1, -4, -2, 0\])

Yes.

### md:member(0, \[-3, -1, -4, -2, 0\])

Yes.

### md:in(7, \[1, 4, 7, 5, 8\])

Yes.

### md:member(7, \[1, 4, 7, 5, 8\])

Yes.

### md:member(7, \[4, 7, 5, 8\])

Yes.

### md:in(8, \[1, 4, 7, 5, 8\])

Yes.

### md:member(8, \[1, 4, 7, 5, 8\])

Yes.

### md:member(8, \[4, 7, 5, 8\])

Yes.

### md:in(1, \[1, 4, 8, 5, 2\])

Yes.

### md:list(\[1, 4, 8, 5, 2\])

Yes.

### md:member(1, \[1, 4, 8, 5, 2\])

Yes.

### md:member(1, \[4, 8, 5, 2\])

No.

### md:in(2, \[1, 4, 8, 5, 2\])

Yes.

### md:member(2, \[1, 4, 8, 5, 2\])

Yes.

### md:member(2, \[4, 8, 5, 2\])

Yes.

### md:in(3, \[1, 4, 8, 5, 2\])

No.

### md:member(3, \[1, 4, 8, 5, 2\])

No.

### md:member(3, \[4, 8, 5, 2\])

No.

### md:in(9, \[7, 9, 11, 6, 2\])

Yes.

### md:list(\[7, 9, 11, 6, 2\])

Yes.

### md:member(9, \[7, 9, 11, 6, 2\])

Yes.

### md:member(9, \[9, 11, 6, 2\])

Yes.

### md:in(4, \[1, 4, 8, 5, 2\])

Yes.

### md:member(4, \[1, 4, 8, 5, 2\])

Yes.

### md:member(4, \[4, 8, 5, 2\])

Yes.

### md:in(5, \[1, 4, 8, 5, 2\])

Yes.

### md:member(5, \[1, 4, 8, 5, 2\])

Yes.

### md:member(5, \[4, 8, 5, 2\])

Yes.

### md:in(6, \[1, 4, 8, 5, 2\])

No.

### md:member(6, \[1, 4, 8, 5, 2\])

No.

### md:member(6, \[4, 8, 5, 2\])

No.

### md:in(12, \[7, 9, 11, 6, 2\])

No.

### md:member(12, \[7, 9, 11, 6, 2\])

No.

### md:in(0, \[3, -1, -5, -2, 0\])

Yes.

### md:list(\[3, -1, -5, -2, 0\])

Yes.

### md:member(0, \[3, -1, -5, -2, 0\])

Yes.

### md:member(0, \[-1, -5, -2, 0\])

Yes.

### md:in(7, \[1, 4, 8, 5, 2\])

No.

### md:member(7, \[1, 4, 8, 5, 2\])

No.

### md:member(7, \[4, 8, 5, 2\])

No.

### md:in(13, \[7, 9, 11, 6, 2\])

No.

### md:member(13, \[7, 9, 11, 6, 2\])

No.

### md:member(13, \[9, 11, 6, 2\])

No.

### md:member(13, \[11, 6, 2\])

No.

### md:in(-1, \[3, -1, -5, -2, 0\])

Yes.

### md:member(-1, \[3, -1, -5, -2, 0\])

Yes.

### md:member(-1, \[-1, -5, -2, 0\])

Yes.

### md:in(8, \[1, 4, 8, 5, 2\])

Yes.

### md:member(8, \[1, 4, 8, 5, 2\])

Yes.

### md:member(8, \[4, 8, 5, 2\])

Yes.

### md:in(1, \[1, 4, 8, 5, 3\])

Yes.

### md:list(\[1, 4, 8, 5, 3\])

Yes.

### md:member(1, \[1, 4, 8, 5, 3\])

Yes.

### md:member(1, \[4, 8, 5, 3\])

No.

### md:in(2, \[1, 4, 8, 5, 3\])

No.

### md:member(2, \[1, 4, 8, 5, 3\])

No.

### md:member(2, \[4, 8, 5, 3\])

No.

### md:in(8, \[8, 9, 11, 6, 2\])

Yes.

### md:list(\[8, 9, 11, 6, 2\])

Yes.

### md:member(8, \[8, 9, 11, 6, 2\])

Yes.

### md:in(3, \[1, 4, 8, 5, 3\])

Yes.

### md:member(3, \[1, 4, 8, 5, 3\])

Yes.

### md:member(3, \[4, 8, 5, 3\])

Yes.

### md:in(4, \[1, 4, 8, 5, 3\])

Yes.

### md:member(4, \[1, 4, 8, 5, 3\])

Yes.

### md:member(4, \[4, 8, 5, 3\])

Yes.

### md:in(5, \[1, 4, 8, 5, 3\])

Yes.

### md:member(5, \[1, 4, 8, 5, 3\])

Yes.

### md:member(5, \[4, 8, 5, 3\])

Yes.

### md:in(6, \[1, 4, 8, 5, 3\])

No.

### md:member(6, \[1, 4, 8, 5, 3\])

No.

### md:member(6, \[4, 8, 5, 3\])

No.

### md:in(12, \[8, 9, 11, 6, 2\])

No.

### md:member(12, \[8, 9, 11, 6, 2\])

No.

### md:in(0, \[2, -1, -5, -2, 0\])

Yes.

### md:list(\[2, -1, -5, -2, 0\])

Yes.

### md:member(0, \[2, -1, -5, -2, 0\])

Yes.

### md:in(7, \[1, 4, 8, 5, 3\])

No.

### md:member(7, \[1, 4, 8, 5, 3\])

No.

### md:member(7, \[4, 8, 5, 3\])

No.

### md:in(13, \[8, 9, 11, 6, 2\])

No.

### md:member(13, \[8, 9, 11, 6, 2\])

No.

### md:in(-1, \[2, -1, -5, -2, 0\])

Yes.

### md:member(-1, \[2, -1, -5, -2, 0\])

Yes.

### md:in(8, \[1, 4, 8, 5, 3\])

Yes.

### md:member(8, \[1, 4, 8, 5, 3\])

Yes.

### md:member(8, \[4, 8, 5, 3\])

Yes.

### md:in(1, \[1, 5, 2, 6, 3\])

Yes.

### md:list(\[1, 5, 2, 6, 3\])

Yes.

### md:member(1, \[1, 5, 2, 6, 3\])

Yes.

### md:member(1, \[5, 2, 6, 3\])

No.

### md:member(1, \[2, 6, 3\])

No.

### md:in(2, \[1, 5, 2, 6, 3\])

Yes.

### md:member(2, \[1, 5, 2, 6, 3\])

Yes.

### md:member(2, \[5, 2, 6, 3\])

Yes.

### md:member(2, \[2, 6, 3\])

Yes.

### md:in(3, \[1, 5, 2, 6, 3\])

Yes.

### md:member(3, \[1, 5, 2, 6, 3\])

Yes.

### md:member(3, \[5, 2, 6, 3\])

Yes.

### md:member(3, \[2, 6, 3\])

Yes.

### md:in(4, \[1, 5, 2, 6, 3\])

No.

### md:member(4, \[1, 5, 2, 6, 3\])

No.

### md:member(4, \[5, 2, 6, 3\])

No.

### md:member(4, \[2, 6, 3\])

No.

### md:in(10, \[8, 10, 5, 7, 2\])

Yes.

### md:list(\[8, 10, 5, 7, 2\])

Yes.

### md:member(10, \[8, 10, 5, 7, 2\])

Yes.

### md:member(10, \[10, 5, 7, 2\])

Yes.

### md:in(5, \[1, 5, 2, 6, 3\])

Yes.

### md:member(5, \[1, 5, 2, 6, 3\])

Yes.

### md:member(5, \[5, 2, 6, 3\])

Yes.

### md:member(5, \[2, 6, 3\])

No.

### md:in(6, \[1, 5, 2, 6, 3\])

Yes.

### md:member(6, \[1, 5, 2, 6, 3\])

Yes.

### md:member(6, \[5, 2, 6, 3\])

Yes.

### md:member(6, \[2, 6, 3\])

Yes.

### md:in(7, \[1, 5, 2, 6, 3\])

No.

### md:member(7, \[1, 5, 2, 6, 3\])

No.

### md:member(7, \[5, 2, 6, 3\])

No.

### md:member(7, \[2, 6, 3\])

No.

### md:in(13, \[8, 10, 5, 7, 2\])

No.

### md:member(13, \[8, 10, 5, 7, 2\])

No.

### md:in(-1, \[2, -2, 1, -3, 0\])

No.

### md:list(\[2, -2, 1, -3, 0\])

Yes.

### md:member(-1, \[2, -2, 1, -3, 0\])

No.

### md:member(-1, \[-2, 1, -3, 0\])

No.

### md:join(\[`all([1, 5, 2, 6, 3])`, `one(7)`\], ?Q)

- md:join(\[`all([1, 5, 2, 6, 3])`, `one(7)`\], \[1, 5, 2, 6, 3, 7\])

### md:append(\[1, 5, 2, 6, 3\], \[7\], ?D15)

- md:append(\[1, 5, 2, 6, 3\], \[7\], \[1, 5, 2, 6, 3, 7\])

### md:append(\[5, 2, 6, 3\], \[7\], ?E15)

- md:append(\[5, 2, 6, 3\], \[7\], \[5, 2, 6, 3, 7\])

### md:append(\[2, 6, 3\], \[7\], ?F15)

- md:append(\[2, 6, 3\], \[7\], \[2, 6, 3, 7\])

### md:in(8, \[1, 5, 2, 6, 3\])

No.

### md:member(8, \[1, 5, 2, 6, 3\])

No.

### md:member(8, \[5, 2, 6, 3\])

No.

### md:member(8, \[2, 6, 3\])

No.

### md:in(14, \[8, 10, 5, 7, 2\])

No.

### md:member(14, \[8, 10, 5, 7, 2\])

No.

### md:member(14, \[10, 5, 7, 2\])

No.

### md:member(14, \[5, 7, 2\])

No.

### md:member(14, \[7, 2\])

No.

### md:in(-2, \[2, -2, 1, -3, 0\])

Yes.

### md:member(-2, \[2, -2, 1, -3, 0\])

Yes.

### md:in(1, \[1, 5, 2, 8, 3\])

Yes.

### md:list(\[1, 5, 2, 8, 3\])

Yes.

### md:member(1, \[1, 5, 2, 8, 3\])

Yes.

### md:member(1, \[5, 2, 8, 3\])

No.

### md:in(2, \[1, 5, 2, 8, 3\])

Yes.

### md:member(2, \[1, 5, 2, 8, 3\])

Yes.

### md:member(2, \[5, 2, 8, 3\])

Yes.

### md:in(3, \[1, 5, 2, 8, 3\])

Yes.

### md:member(3, \[1, 5, 2, 8, 3\])

Yes.

### md:member(3, \[5, 2, 8, 3\])

Yes.

### md:in(4, \[1, 5, 2, 8, 3\])

No.

### md:member(4, \[1, 5, 2, 8, 3\])

No.

### md:member(4, \[5, 2, 8, 3\])

No.

### md:in(10, \[8, 12, 5, 7, 2\])

No.

### md:list(\[8, 12, 5, 7, 2\])

Yes.

### md:member(10, \[8, 12, 5, 7, 2\])

No.

### md:member(10, \[12, 5, 7, 2\])

No.

### md:in(2, \[2, -4, 1, -3, 0\])

Yes.

### md:list(\[2, -4, 1, -3, 0\])

Yes.

### md:member(2, \[2, -4, 1, -3, 0\])

Yes.

### md:in(5, \[1, 5, 2, 8, 3\])

Yes.

### md:member(5, \[1, 5, 2, 8, 3\])

Yes.

### md:member(5, \[5, 2, 8, 3\])

Yes.

### md:in(6, \[1, 5, 2, 8, 3\])

No.

### md:member(6, \[1, 5, 2, 8, 3\])

No.

### md:member(6, \[5, 2, 8, 3\])

No.

### md:in(12, \[8, 12, 5, 7, 2\])

Yes.

### md:member(12, \[8, 12, 5, 7, 2\])

Yes.

### md:in(7, \[1, 5, 2, 8, 3\])

No.

### md:member(7, \[1, 5, 2, 8, 3\])

No.

### md:member(7, \[5, 2, 8, 3\])

No.

### md:in(13, \[8, 12, 5, 7, 2\])

No.

### md:member(13, \[8, 12, 5, 7, 2\])

No.

### md:member(13, \[12, 5, 7, 2\])

No.

### md:in(-1, \[2, -4, 1, -3, 0\])

No.

### md:member(-1, \[2, -4, 1, -3, 0\])

No.

### md:join(\[`all([1, 5, 2, 8, 3])`, `one(7)`\], ?Q)

- md:join(\[`all([1, 5, 2, 8, 3])`, `one(7)`\], \[1, 5, 2, 8, 3, 7\])

### md:append(\[1, 5, 2, 8, 3\], \[7\], ?G15)

- md:append(\[1, 5, 2, 8, 3\], \[7\], \[1, 5, 2, 8, 3, 7\])

### md:append(\[5, 2, 8, 3\], \[7\], ?H15)

- md:append(\[5, 2, 8, 3\], \[7\], \[5, 2, 8, 3, 7\])

### md:in(8, \[1, 5, 2, 8, 3\])

Yes.

### md:member(8, \[1, 5, 2, 8, 3\])

Yes.

### md:member(8, \[5, 2, 8, 3\])

Yes.

### md:in(1, \[1, 5, 2, 8, 6\])

Yes.

### md:list(\[1, 5, 2, 8, 6\])

Yes.

### md:member(1, \[1, 5, 2, 8, 6\])

Yes.

### md:member(1, \[5, 2, 8, 6\])

No.

### md:in(2, \[1, 5, 2, 8, 6\])

Yes.

### md:member(2, \[1, 5, 2, 8, 6\])

Yes.

### md:member(2, \[5, 2, 8, 6\])

Yes.

### md:in(3, \[1, 5, 2, 8, 6\])

No.

### md:member(3, \[1, 5, 2, 8, 6\])

No.

### md:member(3, \[5, 2, 8, 6\])

No.

### md:in(9, \[11, 12, 5, 7, 2\])

No.

### md:list(\[11, 12, 5, 7, 2\])

Yes.

### md:member(9, \[11, 12, 5, 7, 2\])

No.

### md:in(3, \[-1, -4, 1, -3, 0\])

No.

### md:list(\[-1, -4, 1, -3, 0\])

Yes.

### md:member(3, \[-1, -4, 1, -3, 0\])

No.

### md:member(3, \[-4, 1, -3, 0\])

No.

### md:member(3, \[1, -3, 0\])

No.

### md:member(3, \[-3, 0\])

No.

### md:join(\[`all([1, 5, 2, 8, 6])`, `one(3)`\], ?Q)

- md:join(\[`all([1, 5, 2, 8, 6])`, `one(3)`\], \[1, 5, 2, 8, 6, 3\])

### md:append(\[1, 5, 2, 8, 6\], \[3\], ?I15)

- md:append(\[1, 5, 2, 8, 6\], \[3\], \[1, 5, 2, 8, 6, 3\])

### md:append(\[5, 2, 8, 6\], \[3\], ?J15)

- md:append(\[5, 2, 8, 6\], \[3\], \[5, 2, 8, 6, 3\])

### md:in(4, \[1, 5, 2, 8, 6\])

No.

### md:member(4, \[1, 5, 2, 8, 6\])

No.

### md:member(4, \[5, 2, 8, 6\])

No.

### md:in(10, \[11, 12, 5, 7, 2\])

No.

### md:member(10, \[11, 12, 5, 7, 2\])

No.

### md:in(2, \[-1, -4, 1, -3, 0\])

No.

### md:member(2, \[-1, -4, 1, -3, 0\])

No.

### md:join(\[`all([1, 5, 2, 8, 6])`, `one(4)`\], ?Q)

- md:join(\[`all([1, 5, 2, 8, 6])`, `one(4)`\], \[1, 5, 2, 8, 6, 4\])

### md:append(\[1, 5, 2, 8, 6\], \[4\], ?K15)

- md:append(\[1, 5, 2, 8, 6\], \[4\], \[1, 5, 2, 8, 6, 4\])

### md:append(\[5, 2, 8, 6\], \[4\], ?L15)

- md:append(\[5, 2, 8, 6\], \[4\], \[5, 2, 8, 6, 4\])

### md:append(\[2, 8, 6\], \[4\], ?M15)

- md:append(\[2, 8, 6\], \[4\], \[2, 8, 6, 4\])

### md:in(5, \[1, 5, 2, 8, 6\])

Yes.

### md:member(5, \[1, 5, 2, 8, 6\])

Yes.

### md:member(5, \[5, 2, 8, 6\])

Yes.

### md:in(6, \[1, 5, 2, 8, 6\])

Yes.

### md:member(6, \[1, 5, 2, 8, 6\])

Yes.

### md:member(6, \[5, 2, 8, 6\])

Yes.

### md:in(7, \[1, 5, 2, 8, 6\])

No.

### md:member(7, \[1, 5, 2, 8, 6\])

No.

### md:member(7, \[5, 2, 8, 6\])

No.

### md:in(13, \[11, 12, 5, 7, 2\])

No.

### md:member(13, \[11, 12, 5, 7, 2\])

No.

### md:in(-1, \[-1, -4, 1, -3, 0\])

Yes.

### md:member(-1, \[-1, -4, 1, -3, 0\])

Yes.

### md:in(8, \[1, 5, 2, 8, 6\])

Yes.

### md:member(8, \[1, 5, 2, 8, 6\])

Yes.

### md:member(8, \[5, 2, 8, 6\])

Yes.

### md:in(1, \[1, 5, 7, 2, 4\])

Yes.

### md:list(\[1, 5, 7, 2, 4\])

Yes.

### md:member(1, \[1, 5, 7, 2, 4\])

Yes.

### md:member(1, \[5, 7, 2, 4\])

No.

### md:in(2, \[1, 5, 7, 2, 4\])

Yes.

### md:member(2, \[1, 5, 7, 2, 4\])

Yes.

### md:member(2, \[5, 7, 2, 4\])

Yes.

### md:in(3, \[1, 5, 7, 2, 4\])

No.

### md:member(3, \[1, 5, 7, 2, 4\])

No.

### md:member(3, \[5, 7, 2, 4\])

No.

### md:in(9, \[9, 6, 10, 7, 2\])

Yes.

### md:list(\[9, 6, 10, 7, 2\])

Yes.

### md:member(9, \[9, 6, 10, 7, 2\])

Yes.

### md:in(4, \[1, 5, 7, 2, 4\])

Yes.

### md:member(4, \[1, 5, 7, 2, 4\])

Yes.

### md:member(4, \[5, 7, 2, 4\])

Yes.

### md:in(5, \[1, 5, 7, 2, 4\])

Yes.

### md:member(5, \[1, 5, 7, 2, 4\])

Yes.

### md:member(5, \[5, 7, 2, 4\])

Yes.

### md:in(6, \[1, 5, 7, 2, 4\])

No.

### md:member(6, \[1, 5, 7, 2, 4\])

No.

### md:member(6, \[5, 7, 2, 4\])

No.

### md:in(12, \[9, 6, 10, 7, 2\])

No.

### md:member(12, \[9, 6, 10, 7, 2\])

No.

### md:member(12, \[6, 10, 7, 2\])

No.

### md:in(0, \[1, 2, -4, -3, 0\])

Yes.

### md:list(\[1, 2, -4, -3, 0\])

Yes.

### md:member(0, \[1, 2, -4, -3, 0\])

Yes.

### md:member(0, \[2, -4, -3, 0\])

Yes.

### md:in(7, \[1, 5, 7, 2, 4\])

Yes.

### md:member(7, \[1, 5, 7, 2, 4\])

Yes.

### md:member(7, \[5, 7, 2, 4\])

Yes.

### md:in(8, \[1, 5, 7, 2, 4\])

No.

### md:member(8, \[1, 5, 7, 2, 4\])

No.

### md:member(8, \[5, 7, 2, 4\])

No.

### md:in(14, \[9, 6, 10, 7, 2\])

No.

### md:member(14, \[9, 6, 10, 7, 2\])

No.

### md:member(14, \[6, 10, 7, 2\])

No.

### md:member(14, \[10, 7, 2\])

No.

### md:in(-2, \[1, 2, -4, -3, 0\])

No.

### md:member(-2, \[1, 2, -4, -3, 0\])

No.

### md:member(-2, \[2, -4, -3, 0\])

No.

### md:member(-2, \[-4, -3, 0\])

No.

### md:join(\[`all([1, 5, 7, 2, 4])`, `one(8)`\], ?Q)

- md:join(\[`all([1, 5, 7, 2, 4])`, `one(8)`\], \[1, 5, 7, 2, 4, 8\])

### md:append(\[1, 5, 7, 2, 4\], \[8\], ?N15)

- md:append(\[1, 5, 7, 2, 4\], \[8\], \[1, 5, 7, 2, 4, 8\])

### md:append(\[5, 7, 2, 4\], \[8\], ?O15)

- md:append(\[5, 7, 2, 4\], \[8\], \[5, 7, 2, 4, 8\])

### md:in(1, \[1, 5, 7, 2, 6\])

Yes.

### md:list(\[1, 5, 7, 2, 6\])

Yes.

### md:member(1, \[1, 5, 7, 2, 6\])

Yes.

### md:member(1, \[5, 7, 2, 6\])

No.

### md:in(2, \[1, 5, 7, 2, 6\])

Yes.

### md:member(2, \[1, 5, 7, 2, 6\])

Yes.

### md:member(2, \[5, 7, 2, 6\])

Yes.

### md:in(3, \[1, 5, 7, 2, 6\])

No.

### md:member(3, \[1, 5, 7, 2, 6\])

No.

### md:member(3, \[5, 7, 2, 6\])

No.

### md:in(9, \[11, 6, 10, 7, 2\])

No.

### md:list(\[11, 6, 10, 7, 2\])

Yes.

### md:member(9, \[11, 6, 10, 7, 2\])

No.

### md:in(3, \[-1, 2, -4, -3, 0\])

No.

### md:list(\[-1, 2, -4, -3, 0\])

Yes.

### md:member(3, \[-1, 2, -4, -3, 0\])

No.

### md:member(3, \[2, -4, -3, 0\])

No.

### md:member(3, \[-4, -3, 0\])

No.

### md:join(\[`all([1, 5, 7, 2, 6])`, `one(3)`\], ?Q)

- md:join(\[`all([1, 5, 7, 2, 6])`, `one(3)`\], \[1, 5, 7, 2, 6, 3\])

### md:append(\[1, 5, 7, 2, 6\], \[3\], ?P15)

- md:append(\[1, 5, 7, 2, 6\], \[3\], \[1, 5, 7, 2, 6, 3\])

### md:append(\[5, 7, 2, 6\], \[3\], ?Q15)

- md:append(\[5, 7, 2, 6\], \[3\], \[5, 7, 2, 6, 3\])

### md:in(4, \[1, 5, 7, 2, 6\])

No.

### md:member(4, \[1, 5, 7, 2, 6\])

No.

### md:member(4, \[5, 7, 2, 6\])

No.

### md:in(10, \[11, 6, 10, 7, 2\])

Yes.

### md:member(10, \[11, 6, 10, 7, 2\])

Yes.

### md:member(10, \[6, 10, 7, 2\])

Yes.

### md:in(5, \[1, 5, 7, 2, 6\])

Yes.

### md:member(5, \[1, 5, 7, 2, 6\])

Yes.

### md:member(5, \[5, 7, 2, 6\])

Yes.

### md:in(6, \[1, 5, 7, 2, 6\])

Yes.

### md:member(6, \[1, 5, 7, 2, 6\])

Yes.

### md:member(6, \[5, 7, 2, 6\])

Yes.

### md:in(7, \[1, 5, 7, 2, 6\])

Yes.

### md:member(7, \[1, 5, 7, 2, 6\])

Yes.

### md:member(7, \[5, 7, 2, 6\])

Yes.

### md:in(8, \[1, 5, 7, 2, 6\])

No.

### md:member(8, \[1, 5, 7, 2, 6\])

No.

### md:member(8, \[5, 7, 2, 6\])

No.

### md:in(14, \[11, 6, 10, 7, 2\])

No.

### md:member(14, \[11, 6, 10, 7, 2\])

No.

### md:in(-2, \[-1, 2, -4, -3, 0\])

No.

### md:member(-2, \[-1, 2, -4, -3, 0\])

No.

### md:join(\[`all([1, 5, 7, 2, 6])`, `one(8)`\], ?Q)

- md:join(\[`all([1, 5, 7, 2, 6])`, `one(8)`\], \[1, 5, 7, 2, 6, 8\])

### md:append(\[1, 5, 7, 2, 6\], \[8\], ?R15)

- md:append(\[1, 5, 7, 2, 6\], \[8\], \[1, 5, 7, 2, 6, 8\])

### md:append(\[5, 7, 2, 6\], \[8\], ?S15)

- md:append(\[5, 7, 2, 6\], \[8\], \[5, 7, 2, 6, 8\])

### md:in(1, \[1, 5, 8, 2, 4\])

Yes.

### md:list(\[1, 5, 8, 2, 4\])

Yes.

### md:member(1, \[1, 5, 8, 2, 4\])

Yes.

### md:member(1, \[5, 8, 2, 4\])

No.

### md:in(2, \[1, 5, 8, 2, 4\])

Yes.

### md:member(2, \[1, 5, 8, 2, 4\])

Yes.

### md:member(2, \[5, 8, 2, 4\])

Yes.

### md:in(3, \[1, 5, 8, 2, 4\])

No.

### md:member(3, \[1, 5, 8, 2, 4\])

No.

### md:member(3, \[5, 8, 2, 4\])

No.

### md:in(9, \[9, 6, 11, 7, 2\])

Yes.

### md:list(\[9, 6, 11, 7, 2\])

Yes.

### md:member(9, \[9, 6, 11, 7, 2\])

Yes.

### md:in(4, \[1, 5, 8, 2, 4\])

Yes.

### md:member(4, \[1, 5, 8, 2, 4\])

Yes.

### md:member(4, \[5, 8, 2, 4\])

Yes.

### md:in(5, \[1, 5, 8, 2, 4\])

Yes.

### md:member(5, \[1, 5, 8, 2, 4\])

Yes.

### md:member(5, \[5, 8, 2, 4\])

Yes.

### md:in(6, \[1, 5, 8, 2, 4\])

No.

### md:member(6, \[1, 5, 8, 2, 4\])

No.

### md:member(6, \[5, 8, 2, 4\])

No.

### md:in(12, \[9, 6, 11, 7, 2\])

No.

### md:member(12, \[9, 6, 11, 7, 2\])

No.

### md:in(0, \[1, 2, -5, -3, 0\])

Yes.

### md:list(\[1, 2, -5, -3, 0\])

Yes.

### md:member(0, \[1, 2, -5, -3, 0\])

Yes.

### md:member(0, \[2, -5, -3, 0\])

Yes.

### md:in(7, \[1, 5, 8, 2, 4\])

No.

### md:member(7, \[1, 5, 8, 2, 4\])

No.

### md:member(7, \[5, 8, 2, 4\])

No.

### md:in(13, \[9, 6, 11, 7, 2\])

No.

### md:member(13, \[9, 6, 11, 7, 2\])

No.

### md:member(13, \[6, 11, 7, 2\])

No.

### md:member(13, \[11, 7, 2\])

No.

### md:in(-1, \[1, 2, -5, -3, 0\])

No.

### md:member(-1, \[1, 2, -5, -3, 0\])

No.

### md:member(-1, \[2, -5, -3, 0\])

No.

### md:member(-1, \[-5, -3, 0\])

No.

### md:join(\[`all([1, 5, 8, 2, 4])`, `one(7)`\], ?Q)

- md:join(\[`all([1, 5, 8, 2, 4])`, `one(7)`\], \[1, 5, 8, 2, 4, 7\])

### md:append(\[1, 5, 8, 2, 4\], \[7\], ?T15)

- md:append(\[1, 5, 8, 2, 4\], \[7\], \[1, 5, 8, 2, 4, 7\])

### md:append(\[5, 8, 2, 4\], \[7\], ?U15)

- md:append(\[5, 8, 2, 4\], \[7\], \[5, 8, 2, 4, 7\])

### md:append(\[8, 2, 4\], \[7\], ?V15)

- md:append(\[8, 2, 4\], \[7\], \[8, 2, 4, 7\])

### md:append(\[2, 4\], \[7\], ?W15)

- md:append(\[2, 4\], \[7\], \[2, 4, 7\])

### md:in(8, \[1, 5, 8, 2, 4\])

Yes.

### md:member(8, \[1, 5, 8, 2, 4\])

Yes.

### md:member(8, \[5, 8, 2, 4\])

Yes.

### md:in(1, \[1, 5, 8, 2, 7\])

Yes.

### md:list(\[1, 5, 8, 2, 7\])

Yes.

### md:member(1, \[1, 5, 8, 2, 7\])

Yes.

### md:member(1, \[5, 8, 2, 7\])

No.

### md:in(2, \[1, 5, 8, 2, 7\])

Yes.

### md:member(2, \[1, 5, 8, 2, 7\])

Yes.

### md:member(2, \[5, 8, 2, 7\])

Yes.

### md:in(3, \[1, 5, 8, 2, 7\])

No.

### md:member(3, \[1, 5, 8, 2, 7\])

No.

### md:member(3, \[5, 8, 2, 7\])

No.

### md:in(9, \[12, 6, 11, 7, 2\])

No.

### md:list(\[12, 6, 11, 7, 2\])

Yes.

### md:member(9, \[12, 6, 11, 7, 2\])

No.

### md:in(3, \[-2, 2, -5, -3, 0\])

No.

### md:list(\[-2, 2, -5, -3, 0\])

Yes.

### md:member(3, \[-2, 2, -5, -3, 0\])

No.

### md:member(3, \[2, -5, -3, 0\])

No.

### md:member(3, \[-5, -3, 0\])

No.

### md:join(\[`all([1, 5, 8, 2, 7])`, `one(3)`\], ?Q)

- md:join(\[`all([1, 5, 8, 2, 7])`, `one(3)`\], \[1, 5, 8, 2, 7, 3\])

### md:append(\[1, 5, 8, 2, 7\], \[3\], ?X15)

- md:append(\[1, 5, 8, 2, 7\], \[3\], \[1, 5, 8, 2, 7, 3\])

### md:append(\[5, 8, 2, 7\], \[3\], ?Y15)

- md:append(\[5, 8, 2, 7\], \[3\], \[5, 8, 2, 7, 3\])

### md:in(4, \[1, 5, 8, 2, 7\])

No.

### md:member(4, \[1, 5, 8, 2, 7\])

No.

### md:member(4, \[5, 8, 2, 7\])

No.

### md:in(10, \[12, 6, 11, 7, 2\])

No.

### md:member(10, \[12, 6, 11, 7, 2\])

No.

### md:member(10, \[6, 11, 7, 2\])

No.

### md:in(2, \[-2, 2, -5, -3, 0\])

Yes.

### md:member(2, \[-2, 2, -5, -3, 0\])

Yes.

### md:in(5, \[1, 5, 8, 2, 7\])

Yes.

### md:member(5, \[1, 5, 8, 2, 7\])

Yes.

### md:member(5, \[5, 8, 2, 7\])

Yes.

### md:in(6, \[1, 5, 8, 2, 7\])

No.

### md:member(6, \[1, 5, 8, 2, 7\])

No.

### md:member(6, \[5, 8, 2, 7\])

No.

### md:in(12, \[12, 6, 11, 7, 2\])

Yes.

### md:member(12, \[12, 6, 11, 7, 2\])

Yes.

### md:in(7, \[1, 5, 8, 2, 7\])

Yes.

### md:member(7, \[1, 5, 8, 2, 7\])

Yes.

### md:member(7, \[5, 8, 2, 7\])

Yes.

### md:in(8, \[1, 5, 8, 2, 7\])

Yes.

### md:member(8, \[1, 5, 8, 2, 7\])

Yes.

### md:member(8, \[5, 8, 2, 7\])

Yes.

### md:in(1, \[1, 5, 8, 6, 3\])

Yes.

### md:list(\[1, 5, 8, 6, 3\])

Yes.

### md:member(1, \[1, 5, 8, 6, 3\])

Yes.

### md:member(1, \[5, 8, 6, 3\])

No.

### md:in(2, \[1, 5, 8, 6, 3\])

No.

### md:member(2, \[1, 5, 8, 6, 3\])

No.

### md:member(2, \[5, 8, 6, 3\])

No.

### md:in(8, \[8, 10, 11, 7, 2\])

Yes.

### md:list(\[8, 10, 11, 7, 2\])

Yes.

### md:member(8, \[8, 10, 11, 7, 2\])

Yes.

### md:in(3, \[1, 5, 8, 6, 3\])

Yes.

### md:member(3, \[1, 5, 8, 6, 3\])

Yes.

### md:member(3, \[5, 8, 6, 3\])

Yes.

### md:in(4, \[1, 5, 8, 6, 3\])

No.

### md:member(4, \[1, 5, 8, 6, 3\])

No.

### md:member(4, \[5, 8, 6, 3\])

No.

### md:in(10, \[8, 10, 11, 7, 2\])

Yes.

### md:member(10, \[8, 10, 11, 7, 2\])

Yes.

### md:member(10, \[10, 11, 7, 2\])

Yes.

### md:in(5, \[1, 5, 8, 6, 3\])

Yes.

### md:member(5, \[1, 5, 8, 6, 3\])

Yes.

### md:member(5, \[5, 8, 6, 3\])

Yes.

### md:in(6, \[1, 5, 8, 6, 3\])

Yes.

### md:member(6, \[1, 5, 8, 6, 3\])

Yes.

### md:member(6, \[5, 8, 6, 3\])

Yes.

### md:in(7, \[1, 5, 8, 6, 3\])

No.

### md:member(7, \[1, 5, 8, 6, 3\])

No.

### md:member(7, \[5, 8, 6, 3\])

No.

### md:in(13, \[8, 10, 11, 7, 2\])

No.

### md:member(13, \[8, 10, 11, 7, 2\])

No.

### md:member(13, \[10, 11, 7, 2\])

No.

### md:in(-1, \[2, -2, -5, -3, 0\])

No.

### md:list(\[2, -2, -5, -3, 0\])

Yes.

### md:member(-1, \[2, -2, -5, -3, 0\])

No.

### md:member(-1, \[-2, -5, -3, 0\])

No.

### md:join(\[`all([1, 5, 8, 6, 3])`, `one(7)`\], ?Q)

- md:join(\[`all([1, 5, 8, 6, 3])`, `one(7)`\], \[1, 5, 8, 6, 3, 7\])

### md:append(\[1, 5, 8, 6, 3\], \[7\], ?Z15)

- md:append(\[1, 5, 8, 6, 3\], \[7\], \[1, 5, 8, 6, 3, 7\])

### md:append(\[5, 8, 6, 3\], \[7\], ?A16)

- md:append(\[5, 8, 6, 3\], \[7\], \[5, 8, 6, 3, 7\])

### md:in(8, \[1, 5, 8, 6, 3\])

Yes.

### md:member(8, \[1, 5, 8, 6, 3\])

Yes.

### md:member(8, \[5, 8, 6, 3\])

Yes.

### md:in(1, \[1, 5, 8, 6, 4\])

Yes.

### md:list(\[1, 5, 8, 6, 4\])

Yes.

### md:member(1, \[1, 5, 8, 6, 4\])

Yes.

### md:member(1, \[5, 8, 6, 4\])

No.

### md:in(2, \[1, 5, 8, 6, 4\])

No.

### md:member(2, \[1, 5, 8, 6, 4\])

No.

### md:member(2, \[5, 8, 6, 4\])

No.

### md:in(8, \[9, 10, 11, 7, 2\])

No.

### md:list(\[9, 10, 11, 7, 2\])

Yes.

### md:member(8, \[9, 10, 11, 7, 2\])

No.

### md:in(4, \[1, -2, -5, -3, 0\])

No.

### md:list(\[1, -2, -5, -3, 0\])

Yes.

### md:member(4, \[1, -2, -5, -3, 0\])

No.

### md:member(4, \[-2, -5, -3, 0\])

No.

### md:member(4, \[-5, -3, 0\])

No.

### md:member(4, \[-3, 0\])

No.

### md:join(\[`all([1, 5, 8, 6, 4])`, `one(2)`\], ?Q)

- md:join(\[`all([1, 5, 8, 6, 4])`, `one(2)`\], \[1, 5, 8, 6, 4, 2\])

### md:append(\[1, 5, 8, 6, 4\], \[2\], ?B16)

- md:append(\[1, 5, 8, 6, 4\], \[2\], \[1, 5, 8, 6, 4, 2\])

### md:append(\[5, 8, 6, 4\], \[2\], ?C16)

- md:append(\[5, 8, 6, 4\], \[2\], \[5, 8, 6, 4, 2\])

### md:in(3, \[1, 5, 8, 6, 4\])

No.

### md:member(3, \[1, 5, 8, 6, 4\])

No.

### md:member(3, \[5, 8, 6, 4\])

No.

### md:in(9, \[9, 10, 11, 7, 2\])

Yes.

### md:member(9, \[9, 10, 11, 7, 2\])

Yes.

### md:in(4, \[1, 5, 8, 6, 4\])

Yes.

### md:member(4, \[1, 5, 8, 6, 4\])

Yes.

### md:member(4, \[5, 8, 6, 4\])

Yes.

### md:in(5, \[1, 5, 8, 6, 4\])

Yes.

### md:member(5, \[1, 5, 8, 6, 4\])

Yes.

### md:member(5, \[5, 8, 6, 4\])

Yes.

### md:in(6, \[1, 5, 8, 6, 4\])

Yes.

### md:member(6, \[1, 5, 8, 6, 4\])

Yes.

### md:member(6, \[5, 8, 6, 4\])

Yes.

### md:in(7, \[1, 5, 8, 6, 4\])

No.

### md:member(7, \[1, 5, 8, 6, 4\])

No.

### md:member(7, \[5, 8, 6, 4\])

No.

### md:in(13, \[9, 10, 11, 7, 2\])

No.

### md:member(13, \[9, 10, 11, 7, 2\])

No.

### md:in(-1, \[1, -2, -5, -3, 0\])

No.

### md:member(-1, \[1, -2, -5, -3, 0\])

No.

### md:join(\[`all([1, 5, 8, 6, 4])`, `one(7)`\], ?Q)

- md:join(\[`all([1, 5, 8, 6, 4])`, `one(7)`\], \[1, 5, 8, 6, 4, 7\])

### md:append(\[1, 5, 8, 6, 4\], \[7\], ?D16)

- md:append(\[1, 5, 8, 6, 4\], \[7\], \[1, 5, 8, 6, 4, 7\])

### md:append(\[5, 8, 6, 4\], \[7\], ?E16)

- md:append(\[5, 8, 6, 4\], \[7\], \[5, 8, 6, 4, 7\])

### md:append(\[8, 6, 4\], \[7\], ?F16)

- md:append(\[8, 6, 4\], \[7\], \[8, 6, 4, 7\])

### md:in(8, \[1, 5, 8, 6, 4\])

Yes.

### md:member(8, \[1, 5, 8, 6, 4\])

Yes.

### md:member(8, \[5, 8, 6, 4\])

Yes.

### md:in(1, \[1, 6, 2, 5, 7\])

Yes.

### md:list(\[1, 6, 2, 5, 7\])

Yes.

### md:member(1, \[1, 6, 2, 5, 7\])

Yes.

### md:member(1, \[6, 2, 5, 7\])

No.

### md:member(1, \[2, 5, 7\])

No.

### md:in(2, \[1, 6, 2, 5, 7\])

Yes.

### md:member(2, \[1, 6, 2, 5, 7\])

Yes.

### md:member(2, \[6, 2, 5, 7\])

Yes.

### md:member(2, \[2, 5, 7\])

Yes.

### md:in(3, \[1, 6, 2, 5, 7\])

No.

### md:member(3, \[1, 6, 2, 5, 7\])

No.

### md:member(3, \[6, 2, 5, 7\])

No.

### md:member(3, \[2, 5, 7\])

No.

### md:in(9, \[12, 9, 5, 8, 2\])

Yes.

### md:list(\[12, 9, 5, 8, 2\])

Yes.

### md:member(9, \[12, 9, 5, 8, 2\])

Yes.

### md:in(4, \[1, 6, 2, 5, 7\])

No.

### md:member(4, \[1, 6, 2, 5, 7\])

No.

### md:member(4, \[6, 2, 5, 7\])

No.

### md:member(4, \[2, 5, 7\])

No.

### md:in(10, \[12, 9, 5, 8, 2\])

No.

### md:member(10, \[12, 9, 5, 8, 2\])

No.

### md:member(10, \[9, 5, 8, 2\])

No.

### md:in(2, \[-2, -1, 1, -4, 0\])

No.

### md:list(\[-2, -1, 1, -4, 0\])

Yes.

### md:member(2, \[-2, -1, 1, -4, 0\])

No.

### md:member(2, \[-1, 1, -4, 0\])

No.

### md:member(2, \[1, -4, 0\])

No.

### md:join(\[`all([1, 6, 2, 5, 7])`, `one(4)`\], ?Q)

- md:join(\[`all([1, 6, 2, 5, 7])`, `one(4)`\], \[1, 6, 2, 5, 7, 4\])

### md:append(\[1, 6, 2, 5, 7\], \[4\], ?G16)

- md:append(\[1, 6, 2, 5, 7\], \[4\], \[1, 6, 2, 5, 7, 4\])

### md:append(\[6, 2, 5, 7\], \[4\], ?H16)

- md:append(\[6, 2, 5, 7\], \[4\], \[6, 2, 5, 7, 4\])

### md:append(\[2, 5, 7\], \[4\], ?I16)

- md:append(\[2, 5, 7\], \[4\], \[2, 5, 7, 4\])

### md:in(5, \[1, 6, 2, 5, 7\])

Yes.

### md:member(5, \[1, 6, 2, 5, 7\])

Yes.

### md:member(5, \[6, 2, 5, 7\])

Yes.

### md:member(5, \[2, 5, 7\])

Yes.

### md:in(6, \[1, 6, 2, 5, 7\])

Yes.

### md:member(6, \[1, 6, 2, 5, 7\])

Yes.

### md:member(6, \[6, 2, 5, 7\])

Yes.

### md:member(6, \[2, 5, 7\])

No.

### md:in(7, \[1, 6, 2, 5, 7\])

Yes.

### md:member(7, \[1, 6, 2, 5, 7\])

Yes.

### md:member(7, \[6, 2, 5, 7\])

Yes.

### md:member(7, \[2, 5, 7\])

Yes.

### md:in(8, \[1, 6, 2, 5, 7\])

No.

### md:member(8, \[1, 6, 2, 5, 7\])

No.

### md:member(8, \[6, 2, 5, 7\])

No.

### md:member(8, \[2, 5, 7\])

No.

### md:in(14, \[12, 9, 5, 8, 2\])

No.

### md:member(14, \[12, 9, 5, 8, 2\])

No.

### md:member(14, \[9, 5, 8, 2\])

No.

### md:member(14, \[5, 8, 2\])

No.

### md:member(14, \[8, 2\])

No.

### md:in(-2, \[-2, -1, 1, -4, 0\])

Yes.

### md:member(-2, \[-2, -1, 1, -4, 0\])

Yes.

### md:in(1, \[1, 6, 2, 5, 8\])

Yes.

### md:list(\[1, 6, 2, 5, 8\])

Yes.

### md:member(1, \[1, 6, 2, 5, 8\])

Yes.

### md:member(1, \[6, 2, 5, 8\])

No.

### md:in(2, \[1, 6, 2, 5, 8\])

Yes.

### md:member(2, \[1, 6, 2, 5, 8\])

Yes.

### md:member(2, \[6, 2, 5, 8\])

Yes.

### md:in(3, \[1, 6, 2, 5, 8\])

No.

### md:member(3, \[1, 6, 2, 5, 8\])

No.

### md:member(3, \[6, 2, 5, 8\])

No.

### md:in(9, \[13, 9, 5, 8, 2\])

Yes.

### md:list(\[13, 9, 5, 8, 2\])

Yes.

### md:member(9, \[13, 9, 5, 8, 2\])

Yes.

### md:in(4, \[1, 6, 2, 5, 8\])

No.

### md:member(4, \[1, 6, 2, 5, 8\])

No.

### md:member(4, \[6, 2, 5, 8\])

No.

### md:in(10, \[13, 9, 5, 8, 2\])

No.

### md:member(10, \[13, 9, 5, 8, 2\])

No.

### md:in(2, \[-3, -1, 1, -4, 0\])

No.

### md:list(\[-3, -1, 1, -4, 0\])

Yes.

### md:member(2, \[-3, -1, 1, -4, 0\])

No.

### md:join(\[`all([1, 6, 2, 5, 8])`, `one(4)`\], ?Q)

- md:join(\[`all([1, 6, 2, 5, 8])`, `one(4)`\], \[1, 6, 2, 5, 8, 4\])

### md:append(\[1, 6, 2, 5, 8\], \[4\], ?J16)

- md:append(\[1, 6, 2, 5, 8\], \[4\], \[1, 6, 2, 5, 8, 4\])

### md:append(\[6, 2, 5, 8\], \[4\], ?K16)

- md:append(\[6, 2, 5, 8\], \[4\], \[6, 2, 5, 8, 4\])

### md:append(\[2, 5, 8\], \[4\], ?L16)

- md:append(\[2, 5, 8\], \[4\], \[2, 5, 8, 4\])

### md:in(5, \[1, 6, 2, 5, 8\])

Yes.

### md:member(5, \[1, 6, 2, 5, 8\])

Yes.

### md:member(5, \[6, 2, 5, 8\])

Yes.

### md:in(6, \[1, 6, 2, 5, 8\])

Yes.

### md:member(6, \[1, 6, 2, 5, 8\])

Yes.

### md:member(6, \[6, 2, 5, 8\])

Yes.

### md:in(7, \[1, 6, 2, 5, 8\])

No.

### md:member(7, \[1, 6, 2, 5, 8\])

No.

### md:member(7, \[6, 2, 5, 8\])

No.

### md:in(13, \[13, 9, 5, 8, 2\])

Yes.

### md:member(13, \[13, 9, 5, 8, 2\])

Yes.

### md:in(8, \[1, 6, 2, 5, 8\])

Yes.

### md:member(8, \[1, 6, 2, 5, 8\])

Yes.

### md:member(8, \[6, 2, 5, 8\])

Yes.

### md:in(1, \[1, 6, 4, 2, 7\])

Yes.

### md:list(\[1, 6, 4, 2, 7\])

Yes.

### md:member(1, \[1, 6, 4, 2, 7\])

Yes.

### md:member(1, \[6, 4, 2, 7\])

No.

### md:in(2, \[1, 6, 4, 2, 7\])

Yes.

### md:member(2, \[1, 6, 4, 2, 7\])

Yes.

### md:member(2, \[6, 4, 2, 7\])

Yes.

### md:in(3, \[1, 6, 4, 2, 7\])

No.

### md:member(3, \[1, 6, 4, 2, 7\])

No.

### md:member(3, \[6, 4, 2, 7\])

No.

### md:in(9, \[12, 6, 7, 8, 2\])

No.

### md:list(\[12, 6, 7, 8, 2\])

Yes.

### md:member(9, \[12, 6, 7, 8, 2\])

No.

### md:member(9, \[6, 7, 8, 2\])

No.

### md:in(3, \[-2, 2, -1, -4, 0\])

No.

### md:list(\[-2, 2, -1, -4, 0\])

Yes.

### md:member(3, \[-2, 2, -1, -4, 0\])

No.

### md:member(3, \[2, -1, -4, 0\])

No.

### md:member(3, \[-1, -4, 0\])

No.

### md:join(\[`all([1, 6, 4, 2, 7])`, `one(3)`\], ?Q)

- md:join(\[`all([1, 6, 4, 2, 7])`, `one(3)`\], \[1, 6, 4, 2, 7, 3\])

### md:append(\[1, 6, 4, 2, 7\], \[3\], ?M16)

- md:append(\[1, 6, 4, 2, 7\], \[3\], \[1, 6, 4, 2, 7, 3\])

### md:append(\[6, 4, 2, 7\], \[3\], ?N16)

- md:append(\[6, 4, 2, 7\], \[3\], \[6, 4, 2, 7, 3\])

### md:in(4, \[1, 6, 4, 2, 7\])

Yes.

### md:member(4, \[1, 6, 4, 2, 7\])

Yes.

### md:member(4, \[6, 4, 2, 7\])

Yes.

### md:in(5, \[1, 6, 4, 2, 7\])

No.

### md:member(5, \[1, 6, 4, 2, 7\])

No.

### md:member(5, \[6, 4, 2, 7\])

No.

### md:in(11, \[12, 6, 7, 8, 2\])

No.

### md:member(11, \[12, 6, 7, 8, 2\])

No.

### md:member(11, \[6, 7, 8, 2\])

No.

### md:in(1, \[-2, 2, -1, -4, 0\])

No.

### md:member(1, \[-2, 2, -1, -4, 0\])

No.

### md:member(1, \[2, -1, -4, 0\])

No.

### md:member(1, \[-1, -4, 0\])

No.

### md:join(\[`all([1, 6, 4, 2, 7])`, `one(5)`\], ?Q)

- md:join(\[`all([1, 6, 4, 2, 7])`, `one(5)`\], \[1, 6, 4, 2, 7, 5\])

### md:append(\[1, 6, 4, 2, 7\], \[5\], ?O16)

- md:append(\[1, 6, 4, 2, 7\], \[5\], \[1, 6, 4, 2, 7, 5\])

### md:append(\[6, 4, 2, 7\], \[5\], ?P16)

- md:append(\[6, 4, 2, 7\], \[5\], \[6, 4, 2, 7, 5\])

### md:append(\[4, 2, 7\], \[5\], ?Q16)

- md:append(\[4, 2, 7\], \[5\], \[4, 2, 7, 5\])

### md:in(6, \[1, 6, 4, 2, 7\])

Yes.

### md:member(6, \[1, 6, 4, 2, 7\])

Yes.

### md:member(6, \[6, 4, 2, 7\])

Yes.

### md:in(7, \[1, 6, 4, 2, 7\])

Yes.

### md:member(7, \[1, 6, 4, 2, 7\])

Yes.

### md:member(7, \[6, 4, 2, 7\])

Yes.

### md:in(8, \[1, 6, 4, 2, 7\])

No.

### md:member(8, \[1, 6, 4, 2, 7\])

No.

### md:member(8, \[6, 4, 2, 7\])

No.

### md:in(14, \[12, 6, 7, 8, 2\])

No.

### md:member(14, \[12, 6, 7, 8, 2\])

No.

### md:member(14, \[6, 7, 8, 2\])

No.

### md:member(14, \[7, 8, 2\])

No.

### md:in(-2, \[-2, 2, -1, -4, 0\])

Yes.

### md:member(-2, \[-2, 2, -1, -4, 0\])

Yes.

### md:in(1, \[1, 6, 4, 2, 8\])

Yes.

### md:list(\[1, 6, 4, 2, 8\])

Yes.

### md:member(1, \[1, 6, 4, 2, 8\])

Yes.

### md:member(1, \[6, 4, 2, 8\])

No.

### md:in(2, \[1, 6, 4, 2, 8\])

Yes.

### md:member(2, \[1, 6, 4, 2, 8\])

Yes.

### md:member(2, \[6, 4, 2, 8\])

Yes.

### md:in(3, \[1, 6, 4, 2, 8\])

No.

### md:member(3, \[1, 6, 4, 2, 8\])

No.

### md:member(3, \[6, 4, 2, 8\])

No.

### md:in(9, \[13, 6, 7, 8, 2\])

No.

### md:list(\[13, 6, 7, 8, 2\])

Yes.

### md:member(9, \[13, 6, 7, 8, 2\])

No.

### md:in(3, \[-3, 2, -1, -4, 0\])

No.

### md:list(\[-3, 2, -1, -4, 0\])

Yes.

### md:member(3, \[-3, 2, -1, -4, 0\])

No.

### md:join(\[`all([1, 6, 4, 2, 8])`, `one(3)`\], ?Q)

- md:join(\[`all([1, 6, 4, 2, 8])`, `one(3)`\], \[1, 6, 4, 2, 8, 3\])

### md:append(\[1, 6, 4, 2, 8\], \[3\], ?R16)

- md:append(\[1, 6, 4, 2, 8\], \[3\], \[1, 6, 4, 2, 8, 3\])

### md:append(\[6, 4, 2, 8\], \[3\], ?S16)

- md:append(\[6, 4, 2, 8\], \[3\], \[6, 4, 2, 8, 3\])

### md:in(4, \[1, 6, 4, 2, 8\])

Yes.

### md:member(4, \[1, 6, 4, 2, 8\])

Yes.

### md:member(4, \[6, 4, 2, 8\])

Yes.

### md:in(5, \[1, 6, 4, 2, 8\])

No.

### md:member(5, \[1, 6, 4, 2, 8\])

No.

### md:member(5, \[6, 4, 2, 8\])

No.

### md:in(11, \[13, 6, 7, 8, 2\])

No.

### md:member(11, \[13, 6, 7, 8, 2\])

No.

### md:in(1, \[-3, 2, -1, -4, 0\])

No.

### md:member(1, \[-3, 2, -1, -4, 0\])

No.

### md:join(\[`all([1, 6, 4, 2, 8])`, `one(5)`\], ?Q)

- md:join(\[`all([1, 6, 4, 2, 8])`, `one(5)`\], \[1, 6, 4, 2, 8, 5\])

### md:append(\[1, 6, 4, 2, 8\], \[5\], ?T16)

- md:append(\[1, 6, 4, 2, 8\], \[5\], \[1, 6, 4, 2, 8, 5\])

### md:append(\[6, 4, 2, 8\], \[5\], ?U16)

- md:append(\[6, 4, 2, 8\], \[5\], \[6, 4, 2, 8, 5\])

### md:append(\[4, 2, 8\], \[5\], ?V16)

- md:append(\[4, 2, 8\], \[5\], \[4, 2, 8, 5\])

### md:in(6, \[1, 6, 4, 2, 8\])

Yes.

### md:member(6, \[1, 6, 4, 2, 8\])

Yes.

### md:member(6, \[6, 4, 2, 8\])

Yes.

### md:in(7, \[1, 6, 4, 2, 8\])

No.

### md:member(7, \[1, 6, 4, 2, 8\])

No.

### md:member(7, \[6, 4, 2, 8\])

No.

### md:in(13, \[13, 6, 7, 8, 2\])

Yes.

### md:member(13, \[13, 6, 7, 8, 2\])

Yes.

### md:in(8, \[1, 6, 4, 2, 8\])

Yes.

### md:member(8, \[1, 6, 4, 2, 8\])

Yes.

### md:member(8, \[6, 4, 2, 8\])

Yes.

### md:in(1, \[1, 6, 8, 2, 4\])

Yes.

### md:list(\[1, 6, 8, 2, 4\])

Yes.

### md:member(1, \[1, 6, 8, 2, 4\])

Yes.

### md:member(1, \[6, 8, 2, 4\])

No.

### md:in(2, \[1, 6, 8, 2, 4\])

Yes.

### md:member(2, \[1, 6, 8, 2, 4\])

Yes.

### md:member(2, \[6, 8, 2, 4\])

Yes.

### md:in(3, \[1, 6, 8, 2, 4\])

No.

### md:member(3, \[1, 6, 8, 2, 4\])

No.

### md:member(3, \[6, 8, 2, 4\])

No.

### md:in(9, \[9, 6, 11, 8, 2\])

Yes.

### md:list(\[9, 6, 11, 8, 2\])

Yes.

### md:member(9, \[9, 6, 11, 8, 2\])

Yes.

### md:in(4, \[1, 6, 8, 2, 4\])

Yes.

### md:member(4, \[1, 6, 8, 2, 4\])

Yes.

### md:member(4, \[6, 8, 2, 4\])

Yes.

### md:in(5, \[1, 6, 8, 2, 4\])

No.

### md:member(5, \[1, 6, 8, 2, 4\])

No.

### md:member(5, \[6, 8, 2, 4\])

No.

### md:in(11, \[9, 6, 11, 8, 2\])

Yes.

### md:member(11, \[9, 6, 11, 8, 2\])

Yes.

### md:member(11, \[6, 11, 8, 2\])

Yes.

### md:in(6, \[1, 6, 8, 2, 4\])

Yes.

### md:member(6, \[1, 6, 8, 2, 4\])

Yes.

### md:member(6, \[6, 8, 2, 4\])

Yes.

### md:in(7, \[1, 6, 8, 2, 4\])

No.

### md:member(7, \[1, 6, 8, 2, 4\])

No.

### md:member(7, \[6, 8, 2, 4\])

No.

### md:in(13, \[9, 6, 11, 8, 2\])

No.

### md:member(13, \[9, 6, 11, 8, 2\])

No.

### md:member(13, \[6, 11, 8, 2\])

No.

### md:member(13, \[11, 8, 2\])

No.

### md:in(-1, \[1, 2, -5, -4, 0\])

No.

### md:list(\[1, 2, -5, -4, 0\])

Yes.

### md:member(-1, \[1, 2, -5, -4, 0\])

No.

### md:member(-1, \[2, -5, -4, 0\])

No.

### md:join(\[`all([1, 6, 8, 2, 4])`, `one(7)`\], ?Q)

- md:join(\[`all([1, 6, 8, 2, 4])`, `one(7)`\], \[1, 6, 8, 2, 4, 7\])

### md:append(\[1, 6, 8, 2, 4\], \[7\], ?W16)

- md:append(\[1, 6, 8, 2, 4\], \[7\], \[1, 6, 8, 2, 4, 7\])

### md:append(\[6, 8, 2, 4\], \[7\], ?X16)

- md:append(\[6, 8, 2, 4\], \[7\], \[6, 8, 2, 4, 7\])

### md:in(8, \[1, 6, 8, 2, 4\])

Yes.

### md:member(8, \[1, 6, 8, 2, 4\])

Yes.

### md:member(8, \[6, 8, 2, 4\])

Yes.

### md:in(1, \[1, 6, 8, 2, 7\])

Yes.

### md:list(\[1, 6, 8, 2, 7\])

Yes.

### md:member(1, \[1, 6, 8, 2, 7\])

Yes.

### md:member(1, \[6, 8, 2, 7\])

No.

### md:in(2, \[1, 6, 8, 2, 7\])

Yes.

### md:member(2, \[1, 6, 8, 2, 7\])

Yes.

### md:member(2, \[6, 8, 2, 7\])

Yes.

### md:in(3, \[1, 6, 8, 2, 7\])

No.

### md:member(3, \[1, 6, 8, 2, 7\])

No.

### md:member(3, \[6, 8, 2, 7\])

No.

### md:in(9, \[12, 6, 11, 8, 2\])

No.

### md:list(\[12, 6, 11, 8, 2\])

Yes.

### md:member(9, \[12, 6, 11, 8, 2\])

No.

### md:in(3, \[-2, 2, -5, -4, 0\])

No.

### md:list(\[-2, 2, -5, -4, 0\])

Yes.

### md:member(3, \[-2, 2, -5, -4, 0\])

No.

### md:member(3, \[2, -5, -4, 0\])

No.

### md:join(\[`all([1, 6, 8, 2, 7])`, `one(3)`\], ?Q)

- md:join(\[`all([1, 6, 8, 2, 7])`, `one(3)`\], \[1, 6, 8, 2, 7, 3\])

### md:append(\[1, 6, 8, 2, 7\], \[3\], ?Y16)

- md:append(\[1, 6, 8, 2, 7\], \[3\], \[1, 6, 8, 2, 7, 3\])

### md:append(\[6, 8, 2, 7\], \[3\], ?Z16)

- md:append(\[6, 8, 2, 7\], \[3\], \[6, 8, 2, 7, 3\])

### md:in(4, \[1, 6, 8, 2, 7\])

No.

### md:member(4, \[1, 6, 8, 2, 7\])

No.

### md:member(4, \[6, 8, 2, 7\])

No.

### md:in(10, \[12, 6, 11, 8, 2\])

No.

### md:member(10, \[12, 6, 11, 8, 2\])

No.

### md:in(2, \[-2, 2, -5, -4, 0\])

Yes.

### md:member(2, \[-2, 2, -5, -4, 0\])

Yes.

### md:member(2, \[2, -5, -4, 0\])

Yes.

### md:in(5, \[1, 6, 8, 2, 7\])

No.

### md:member(5, \[1, 6, 8, 2, 7\])

No.

### md:member(5, \[6, 8, 2, 7\])

No.

### md:in(11, \[12, 6, 11, 8, 2\])

Yes.

### md:member(11, \[12, 6, 11, 8, 2\])

Yes.

### md:in(6, \[1, 6, 8, 2, 7\])

Yes.

### md:member(6, \[1, 6, 8, 2, 7\])

Yes.

### md:member(6, \[6, 8, 2, 7\])

Yes.

### md:in(7, \[1, 6, 8, 2, 7\])

Yes.

### md:member(7, \[1, 6, 8, 2, 7\])

Yes.

### md:member(7, \[6, 8, 2, 7\])

Yes.

### md:in(8, \[1, 6, 8, 2, 7\])

Yes.

### md:member(8, \[1, 6, 8, 2, 7\])

Yes.

### md:member(8, \[6, 8, 2, 7\])

Yes.

### md:in(1, \[1, 6, 8, 3, 7\])

Yes.

### md:list(\[1, 6, 8, 3, 7\])

Yes.

### md:member(1, \[1, 6, 8, 3, 7\])

Yes.

### md:member(1, \[6, 8, 3, 7\])

No.

### md:member(1, \[8, 3, 7\])

No.

### md:in(2, \[1, 6, 8, 3, 7\])

No.

### md:member(2, \[1, 6, 8, 3, 7\])

No.

### md:member(2, \[6, 8, 3, 7\])

No.

### md:member(2, \[8, 3, 7\])

No.

### md:in(8, \[12, 7, 11, 8, 2\])

Yes.

### md:list(\[12, 7, 11, 8, 2\])

Yes.

### md:member(8, \[12, 7, 11, 8, 2\])

Yes.

### md:member(8, \[7, 11, 8, 2\])

Yes.

### md:in(3, \[1, 6, 8, 3, 7\])

Yes.

### md:member(3, \[1, 6, 8, 3, 7\])

Yes.

### md:member(3, \[6, 8, 3, 7\])

Yes.

### md:member(3, \[8, 3, 7\])

Yes.

### md:in(4, \[1, 6, 8, 3, 7\])

No.

### md:member(4, \[1, 6, 8, 3, 7\])

No.

### md:member(4, \[6, 8, 3, 7\])

No.

### md:member(4, \[8, 3, 7\])

No.

### md:in(10, \[12, 7, 11, 8, 2\])

No.

### md:member(10, \[12, 7, 11, 8, 2\])

No.

### md:in(2, \[-2, 1, -5, -4, 0\])

No.

### md:list(\[-2, 1, -5, -4, 0\])

Yes.

### md:member(2, \[-2, 1, -5, -4, 0\])

No.

### md:member(2, \[1, -5, -4, 0\])

No.

### md:join(\[`all([1, 6, 8, 3, 7])`, `one(4)`\], ?Q)

- md:join(\[`all([1, 6, 8, 3, 7])`, `one(4)`\], \[1, 6, 8, 3, 7, 4\])

### md:append(\[1, 6, 8, 3, 7\], \[4\], ?A17)

- md:append(\[1, 6, 8, 3, 7\], \[4\], \[1, 6, 8, 3, 7, 4\])

### md:append(\[6, 8, 3, 7\], \[4\], ?B17)

- md:append(\[6, 8, 3, 7\], \[4\], \[6, 8, 3, 7, 4\])

### md:append(\[8, 3, 7\], \[4\], ?C17)

- md:append(\[8, 3, 7\], \[4\], \[8, 3, 7, 4\])

### md:append(\[3, 7\], \[4\], ?D17)

- md:append(\[3, 7\], \[4\], \[3, 7, 4\])

### md:in(5, \[1, 6, 8, 3, 7\])

No.

### md:member(5, \[1, 6, 8, 3, 7\])

No.

### md:member(5, \[6, 8, 3, 7\])

No.

### md:member(5, \[8, 3, 7\])

No.

### md:in(11, \[12, 7, 11, 8, 2\])

Yes.

### md:member(11, \[12, 7, 11, 8, 2\])

Yes.

### md:member(11, \[7, 11, 8, 2\])

Yes.

### md:in(6, \[1, 6, 8, 3, 7\])

Yes.

### md:member(6, \[1, 6, 8, 3, 7\])

Yes.

### md:member(6, \[6, 8, 3, 7\])

Yes.

### md:member(6, \[8, 3, 7\])

No.

### md:in(7, \[1, 6, 8, 3, 7\])

Yes.

### md:member(7, \[1, 6, 8, 3, 7\])

Yes.

### md:member(7, \[6, 8, 3, 7\])

Yes.

### md:member(7, \[8, 3, 7\])

Yes.

### md:in(8, \[1, 6, 8, 3, 7\])

Yes.

### md:member(8, \[1, 6, 8, 3, 7\])

Yes.

### md:member(8, \[6, 8, 3, 7\])

Yes.

### md:member(8, \[8, 3, 7\])

Yes.

### md:in(1, \[1, 6, 8, 5, 2\])

Yes.

### md:list(\[1, 6, 8, 5, 2\])

Yes.

### md:member(1, \[1, 6, 8, 5, 2\])

Yes.

### md:member(1, \[6, 8, 5, 2\])

No.

### md:in(2, \[1, 6, 8, 5, 2\])

Yes.

### md:member(2, \[1, 6, 8, 5, 2\])

Yes.

### md:member(2, \[6, 8, 5, 2\])

Yes.

### md:in(3, \[1, 6, 8, 5, 2\])

No.

### md:member(3, \[1, 6, 8, 5, 2\])

No.

### md:member(3, \[6, 8, 5, 2\])

No.

### md:in(9, \[7, 9, 11, 8, 2\])

Yes.

### md:list(\[7, 9, 11, 8, 2\])

Yes.

### md:member(9, \[7, 9, 11, 8, 2\])

Yes.

### md:in(4, \[1, 6, 8, 5, 2\])

No.

### md:member(4, \[1, 6, 8, 5, 2\])

No.

### md:member(4, \[6, 8, 5, 2\])

No.

### md:in(10, \[7, 9, 11, 8, 2\])

No.

### md:member(10, \[7, 9, 11, 8, 2\])

No.

### md:member(10, \[9, 11, 8, 2\])

No.

### md:in(2, \[3, -1, -5, -4, 0\])

No.

### md:list(\[3, -1, -5, -4, 0\])

Yes.

### md:member(2, \[3, -1, -5, -4, 0\])

No.

### md:member(2, \[-1, -5, -4, 0\])

No.

### md:join(\[`all([1, 6, 8, 5, 2])`, `one(4)`\], ?Q)

- md:join(\[`all([1, 6, 8, 5, 2])`, `one(4)`\], \[1, 6, 8, 5, 2, 4\])

### md:append(\[1, 6, 8, 5, 2\], \[4\], ?E17)

- md:append(\[1, 6, 8, 5, 2\], \[4\], \[1, 6, 8, 5, 2, 4\])

### md:append(\[6, 8, 5, 2\], \[4\], ?F17)

- md:append(\[6, 8, 5, 2\], \[4\], \[6, 8, 5, 2, 4\])

### md:in(5, \[1, 6, 8, 5, 2\])

Yes.

### md:member(5, \[1, 6, 8, 5, 2\])

Yes.

### md:member(5, \[6, 8, 5, 2\])

Yes.

### md:in(6, \[1, 6, 8, 5, 2\])

Yes.

### md:member(6, \[1, 6, 8, 5, 2\])

Yes.

### md:member(6, \[6, 8, 5, 2\])

Yes.

### md:in(7, \[1, 6, 8, 5, 2\])

No.

### md:member(7, \[1, 6, 8, 5, 2\])

No.

### md:member(7, \[6, 8, 5, 2\])

No.

### md:in(13, \[7, 9, 11, 8, 2\])

No.

### md:member(13, \[7, 9, 11, 8, 2\])

No.

### md:member(13, \[9, 11, 8, 2\])

No.

### md:in(-1, \[3, -1, -5, -4, 0\])

Yes.

### md:member(-1, \[3, -1, -5, -4, 0\])

Yes.

### md:member(-1, \[-1, -5, -4, 0\])

Yes.

### md:in(8, \[1, 6, 8, 5, 2\])

Yes.

### md:member(8, \[1, 6, 8, 5, 2\])

Yes.

### md:member(8, \[6, 8, 5, 2\])

Yes.

### md:in(1, \[1, 6, 8, 5, 7\])

Yes.

### md:list(\[1, 6, 8, 5, 7\])

Yes.

### md:member(1, \[1, 6, 8, 5, 7\])

Yes.

### md:member(1, \[6, 8, 5, 7\])

No.

### md:in(2, \[1, 6, 8, 5, 7\])

No.

### md:member(2, \[1, 6, 8, 5, 7\])

No.

### md:member(2, \[6, 8, 5, 7\])

No.

### md:in(8, \[12, 9, 11, 8, 2\])

Yes.

### md:list(\[12, 9, 11, 8, 2\])

Yes.

### md:member(8, \[12, 9, 11, 8, 2\])

Yes.

### md:in(3, \[1, 6, 8, 5, 7\])

No.

### md:member(3, \[1, 6, 8, 5, 7\])

No.

### md:member(3, \[6, 8, 5, 7\])

No.

### md:in(9, \[12, 9, 11, 8, 2\])

Yes.

### md:member(9, \[12, 9, 11, 8, 2\])

Yes.

### md:in(4, \[1, 6, 8, 5, 7\])

No.

### md:member(4, \[1, 6, 8, 5, 7\])

No.

### md:member(4, \[6, 8, 5, 7\])

No.

### md:in(10, \[12, 9, 11, 8, 2\])

No.

### md:member(10, \[12, 9, 11, 8, 2\])

No.

### md:in(2, \[-2, -1, -5, -4, 0\])

No.

### md:list(\[-2, -1, -5, -4, 0\])

Yes.

### md:member(2, \[-2, -1, -5, -4, 0\])

No.

### md:join(\[`all([1, 6, 8, 5, 7])`, `one(4)`\], ?Q)

- md:join(\[`all([1, 6, 8, 5, 7])`, `one(4)`\], \[1, 6, 8, 5, 7, 4\])

### md:append(\[1, 6, 8, 5, 7\], \[4\], ?G17)

- md:append(\[1, 6, 8, 5, 7\], \[4\], \[1, 6, 8, 5, 7, 4\])

### md:append(\[6, 8, 5, 7\], \[4\], ?H17)

- md:append(\[6, 8, 5, 7\], \[4\], \[6, 8, 5, 7, 4\])

### md:in(5, \[1, 6, 8, 5, 7\])

Yes.

### md:member(5, \[1, 6, 8, 5, 7\])

Yes.

### md:member(5, \[6, 8, 5, 7\])

Yes.

### md:in(6, \[1, 6, 8, 5, 7\])

Yes.

### md:member(6, \[1, 6, 8, 5, 7\])

Yes.

### md:member(6, \[6, 8, 5, 7\])

Yes.

### md:in(7, \[1, 6, 8, 5, 7\])

Yes.

### md:member(7, \[1, 6, 8, 5, 7\])

Yes.

### md:member(7, \[6, 8, 5, 7\])

Yes.

### md:in(8, \[1, 6, 8, 5, 7\])

Yes.

### md:member(8, \[1, 6, 8, 5, 7\])

Yes.

### md:member(8, \[6, 8, 5, 7\])

Yes.

### md:in(1, \[1, 7, 2, 6, 3\])

Yes.

### md:list(\[1, 7, 2, 6, 3\])

Yes.

### md:member(1, \[1, 7, 2, 6, 3\])

Yes.

### md:member(1, \[7, 2, 6, 3\])

No.

### md:in(2, \[1, 7, 2, 6, 3\])

Yes.

### md:member(2, \[1, 7, 2, 6, 3\])

Yes.

### md:member(2, \[7, 2, 6, 3\])

Yes.

### md:in(3, \[1, 7, 2, 6, 3\])

Yes.

### md:member(3, \[1, 7, 2, 6, 3\])

Yes.

### md:member(3, \[7, 2, 6, 3\])

Yes.

### md:in(4, \[1, 7, 2, 6, 3\])

No.

### md:member(4, \[1, 7, 2, 6, 3\])

No.

### md:member(4, \[7, 2, 6, 3\])

No.

### md:in(10, \[8, 10, 5, 9, 2\])

Yes.

### md:list(\[8, 10, 5, 9, 2\])

Yes.

### md:member(10, \[8, 10, 5, 9, 2\])

Yes.

### md:in(5, \[1, 7, 2, 6, 3\])

No.

### md:member(5, \[1, 7, 2, 6, 3\])

No.

### md:member(5, \[7, 2, 6, 3\])

No.

### md:in(11, \[8, 10, 5, 9, 2\])

No.

### md:member(11, \[8, 10, 5, 9, 2\])

No.

### md:member(11, \[10, 5, 9, 2\])

No.

### md:in(1, \[2, -2, 1, -5, 0\])

Yes.

### md:list(\[2, -2, 1, -5, 0\])

Yes.

### md:member(1, \[2, -2, 1, -5, 0\])

Yes.

### md:member(1, \[-2, 1, -5, 0\])

Yes.

### md:in(6, \[1, 7, 2, 6, 3\])

Yes.

### md:member(6, \[1, 7, 2, 6, 3\])

Yes.

### md:member(6, \[7, 2, 6, 3\])

Yes.

### md:in(7, \[1, 7, 2, 6, 3\])

Yes.

### md:member(7, \[1, 7, 2, 6, 3\])

Yes.

### md:member(7, \[7, 2, 6, 3\])

Yes.

### md:in(8, \[1, 7, 2, 6, 3\])

No.

### md:member(8, \[1, 7, 2, 6, 3\])

No.

### md:member(8, \[7, 2, 6, 3\])

No.

### md:in(14, \[8, 10, 5, 9, 2\])

No.

### md:member(14, \[8, 10, 5, 9, 2\])

No.

### md:member(14, \[10, 5, 9, 2\])

No.

### md:member(14, \[5, 9, 2\])

No.

### md:member(14, \[9, 2\])

No.

### md:in(-2, \[2, -2, 1, -5, 0\])

Yes.

### md:member(-2, \[2, -2, 1, -5, 0\])

Yes.

### md:member(-2, \[-2, 1, -5, 0\])

Yes.

### md:in(1, \[1, 7, 2, 6, 8\])

Yes.

### md:list(\[1, 7, 2, 6, 8\])

Yes.

### md:member(1, \[1, 7, 2, 6, 8\])

Yes.

### md:member(1, \[7, 2, 6, 8\])

No.

### md:member(1, \[2, 6, 8\])

No.

### md:in(2, \[1, 7, 2, 6, 8\])

Yes.

### md:member(2, \[1, 7, 2, 6, 8\])

Yes.

### md:member(2, \[7, 2, 6, 8\])

Yes.

### md:member(2, \[2, 6, 8\])

Yes.

### md:in(3, \[1, 7, 2, 6, 8\])

No.

### md:member(3, \[1, 7, 2, 6, 8\])

No.

### md:member(3, \[7, 2, 6, 8\])

No.

### md:member(3, \[2, 6, 8\])

No.

### md:in(9, \[13, 10, 5, 9, 2\])

Yes.

### md:list(\[13, 10, 5, 9, 2\])

Yes.

### md:member(9, \[13, 10, 5, 9, 2\])

Yes.

### md:in(4, \[1, 7, 2, 6, 8\])

No.

### md:member(4, \[1, 7, 2, 6, 8\])

No.

### md:member(4, \[7, 2, 6, 8\])

No.

### md:member(4, \[2, 6, 8\])

No.

### md:in(10, \[13, 10, 5, 9, 2\])

Yes.

### md:member(10, \[13, 10, 5, 9, 2\])

Yes.

### md:in(5, \[1, 7, 2, 6, 8\])

No.

### md:member(5, \[1, 7, 2, 6, 8\])

No.

### md:member(5, \[7, 2, 6, 8\])

No.

### md:member(5, \[2, 6, 8\])

No.

### md:in(11, \[13, 10, 5, 9, 2\])

No.

### md:member(11, \[13, 10, 5, 9, 2\])

No.

### md:in(1, \[-3, -2, 1, -5, 0\])

Yes.

### md:list(\[-3, -2, 1, -5, 0\])

Yes.

### md:member(1, \[-3, -2, 1, -5, 0\])

Yes.

### md:in(6, \[1, 7, 2, 6, 8\])

Yes.

### md:member(6, \[1, 7, 2, 6, 8\])

Yes.

### md:member(6, \[7, 2, 6, 8\])

Yes.

### md:member(6, \[2, 6, 8\])

Yes.

### md:in(7, \[1, 7, 2, 6, 8\])

Yes.

### md:member(7, \[1, 7, 2, 6, 8\])

Yes.

### md:member(7, \[7, 2, 6, 8\])

Yes.

### md:member(7, \[2, 6, 8\])

No.

### md:in(8, \[1, 7, 2, 6, 8\])

Yes.

### md:member(8, \[1, 7, 2, 6, 8\])

Yes.

### md:member(8, \[7, 2, 6, 8\])

Yes.

### md:member(8, \[2, 6, 8\])

Yes.

### md:in(1, \[1, 7, 2, 8, 3\])

Yes.

### md:list(\[1, 7, 2, 8, 3\])

Yes.

### md:member(1, \[1, 7, 2, 8, 3\])

Yes.

### md:member(1, \[7, 2, 8, 3\])

No.

### md:in(2, \[1, 7, 2, 8, 3\])

Yes.

### md:member(2, \[1, 7, 2, 8, 3\])

Yes.

### md:member(2, \[7, 2, 8, 3\])

Yes.

### md:in(3, \[1, 7, 2, 8, 3\])

Yes.

### md:member(3, \[1, 7, 2, 8, 3\])

Yes.

### md:member(3, \[7, 2, 8, 3\])

Yes.

### md:in(4, \[1, 7, 2, 8, 3\])

No.

### md:member(4, \[1, 7, 2, 8, 3\])

No.

### md:member(4, \[7, 2, 8, 3\])

No.

### md:in(10, \[8, 12, 5, 9, 2\])

No.

### md:list(\[8, 12, 5, 9, 2\])

Yes.

### md:member(10, \[8, 12, 5, 9, 2\])

No.

### md:in(2, \[2, -4, 1, -5, 0\])

Yes.

### md:list(\[2, -4, 1, -5, 0\])

Yes.

### md:member(2, \[2, -4, 1, -5, 0\])

Yes.

### md:in(5, \[1, 7, 2, 8, 3\])

No.

### md:member(5, \[1, 7, 2, 8, 3\])

No.

### md:member(5, \[7, 2, 8, 3\])

No.

### md:in(11, \[8, 12, 5, 9, 2\])

No.

### md:member(11, \[8, 12, 5, 9, 2\])

No.

### md:in(1, \[2, -4, 1, -5, 0\])

Yes.

### md:member(1, \[2, -4, 1, -5, 0\])

Yes.

### md:member(1, \[-4, 1, -5, 0\])

Yes.

### md:in(6, \[1, 7, 2, 8, 3\])

No.

### md:member(6, \[1, 7, 2, 8, 3\])

No.

### md:member(6, \[7, 2, 8, 3\])

No.

### md:in(12, \[8, 12, 5, 9, 2\])

Yes.

### md:member(12, \[8, 12, 5, 9, 2\])

Yes.

### md:member(12, \[12, 5, 9, 2\])

Yes.

### md:in(7, \[1, 7, 2, 8, 3\])

Yes.

### md:member(7, \[1, 7, 2, 8, 3\])

Yes.

### md:member(7, \[7, 2, 8, 3\])

Yes.

### md:in(8, \[1, 7, 2, 8, 3\])

Yes.

### md:member(8, \[1, 7, 2, 8, 3\])

Yes.

### md:member(8, \[7, 2, 8, 3\])

Yes.

### md:in(1, \[1, 7, 2, 8, 6\])

Yes.

### md:list(\[1, 7, 2, 8, 6\])

Yes.

### md:member(1, \[1, 7, 2, 8, 6\])

Yes.

### md:member(1, \[7, 2, 8, 6\])

No.

### md:in(2, \[1, 7, 2, 8, 6\])

Yes.

### md:member(2, \[1, 7, 2, 8, 6\])

Yes.

### md:member(2, \[7, 2, 8, 6\])

Yes.

### md:in(3, \[1, 7, 2, 8, 6\])

No.

### md:member(3, \[1, 7, 2, 8, 6\])

No.

### md:member(3, \[7, 2, 8, 6\])

No.

### md:in(9, \[11, 12, 5, 9, 2\])

Yes.

### md:list(\[11, 12, 5, 9, 2\])

Yes.

### md:member(9, \[11, 12, 5, 9, 2\])

Yes.

### md:in(4, \[1, 7, 2, 8, 6\])

No.

### md:member(4, \[1, 7, 2, 8, 6\])

No.

### md:member(4, \[7, 2, 8, 6\])

No.

### md:in(10, \[11, 12, 5, 9, 2\])

No.

### md:member(10, \[11, 12, 5, 9, 2\])

No.

### md:in(2, \[-1, -4, 1, -5, 0\])

No.

### md:list(\[-1, -4, 1, -5, 0\])

Yes.

### md:member(2, \[-1, -4, 1, -5, 0\])

No.

### md:join(\[`all([1, 7, 2, 8, 6])`, `one(4)`\], ?Q)

- md:join(\[`all([1, 7, 2, 8, 6])`, `one(4)`\], \[1, 7, 2, 8, 6, 4\])

### md:append(\[1, 7, 2, 8, 6\], \[4\], ?I17)

- md:append(\[1, 7, 2, 8, 6\], \[4\], \[1, 7, 2, 8, 6, 4\])

### md:append(\[7, 2, 8, 6\], \[4\], ?J17)

- md:append(\[7, 2, 8, 6\], \[4\], \[7, 2, 8, 6, 4\])

### md:in(5, \[1, 7, 2, 8, 6\])

No.

### md:member(5, \[1, 7, 2, 8, 6\])

No.

### md:member(5, \[7, 2, 8, 6\])

No.

### md:in(11, \[11, 12, 5, 9, 2\])

Yes.

### md:member(11, \[11, 12, 5, 9, 2\])

Yes.

### md:in(6, \[1, 7, 2, 8, 6\])

Yes.

### md:member(6, \[1, 7, 2, 8, 6\])

Yes.

### md:member(6, \[7, 2, 8, 6\])

Yes.

### md:in(7, \[1, 7, 2, 8, 6\])

Yes.

### md:member(7, \[1, 7, 2, 8, 6\])

Yes.

### md:member(7, \[7, 2, 8, 6\])

Yes.

### md:in(8, \[1, 7, 2, 8, 6\])

Yes.

### md:member(8, \[1, 7, 2, 8, 6\])

Yes.

### md:member(8, \[7, 2, 8, 6\])

Yes.

### md:in(1, \[1, 7, 4, 2, 8\])

Yes.

### md:list(\[1, 7, 4, 2, 8\])

Yes.

### md:member(1, \[1, 7, 4, 2, 8\])

Yes.

### md:member(1, \[7, 4, 2, 8\])

No.

### md:in(2, \[1, 7, 4, 2, 8\])

Yes.

### md:member(2, \[1, 7, 4, 2, 8\])

Yes.

### md:member(2, \[7, 4, 2, 8\])

Yes.

### md:in(3, \[1, 7, 4, 2, 8\])

No.

### md:member(3, \[1, 7, 4, 2, 8\])

No.

### md:member(3, \[7, 4, 2, 8\])

No.

### md:in(9, \[13, 6, 7, 9, 2\])

Yes.

### md:list(\[13, 6, 7, 9, 2\])

Yes.

### md:member(9, \[13, 6, 7, 9, 2\])

Yes.

### md:member(9, \[6, 7, 9, 2\])

Yes.

### md:in(4, \[1, 7, 4, 2, 8\])

Yes.

### md:member(4, \[1, 7, 4, 2, 8\])

Yes.

### md:member(4, \[7, 4, 2, 8\])

Yes.

### md:in(5, \[1, 7, 4, 2, 8\])

No.

### md:member(5, \[1, 7, 4, 2, 8\])

No.

### md:member(5, \[7, 4, 2, 8\])

No.

### md:in(11, \[13, 6, 7, 9, 2\])

No.

### md:member(11, \[13, 6, 7, 9, 2\])

No.

### md:in(1, \[-3, 2, -1, -5, 0\])

No.

### md:list(\[-3, 2, -1, -5, 0\])

Yes.

### md:member(1, \[-3, 2, -1, -5, 0\])

No.

### md:member(1, \[2, -1, -5, 0\])

No.

### md:member(1, \[-1, -5, 0\])

No.

### md:join(\[`all([1, 7, 4, 2, 8])`, `one(5)`\], ?Q)

- md:join(\[`all([1, 7, 4, 2, 8])`, `one(5)`\], \[1, 7, 4, 2, 8, 5\])

### md:append(\[1, 7, 4, 2, 8\], \[5\], ?K17)

- md:append(\[1, 7, 4, 2, 8\], \[5\], \[1, 7, 4, 2, 8, 5\])

### md:append(\[7, 4, 2, 8\], \[5\], ?L17)

- md:append(\[7, 4, 2, 8\], \[5\], \[7, 4, 2, 8, 5\])

### md:in(6, \[1, 7, 4, 2, 8\])

No.

### md:member(6, \[1, 7, 4, 2, 8\])

No.

### md:member(6, \[7, 4, 2, 8\])

No.

### md:in(12, \[13, 6, 7, 9, 2\])

No.

### md:member(12, \[13, 6, 7, 9, 2\])

No.

### md:member(12, \[6, 7, 9, 2\])

No.

### md:in(0, \[-3, 2, -1, -5, 0\])

Yes.

### md:member(0, \[-3, 2, -1, -5, 0\])

Yes.

### md:in(7, \[1, 7, 4, 2, 8\])

Yes.

### md:member(7, \[1, 7, 4, 2, 8\])

Yes.

### md:member(7, \[7, 4, 2, 8\])

Yes.

### md:in(8, \[1, 7, 4, 2, 8\])

Yes.

### md:member(8, \[1, 7, 4, 2, 8\])

Yes.

### md:member(8, \[7, 4, 2, 8\])

Yes.

### md:in(1, \[1, 7, 4, 6, 3\])

Yes.

### md:list(\[1, 7, 4, 6, 3\])

Yes.

### md:member(1, \[1, 7, 4, 6, 3\])

Yes.

### md:member(1, \[7, 4, 6, 3\])

No.

### md:in(2, \[1, 7, 4, 6, 3\])

No.

### md:member(2, \[1, 7, 4, 6, 3\])

No.

### md:member(2, \[7, 4, 6, 3\])

No.

### md:in(8, \[8, 10, 7, 9, 2\])

Yes.

### md:list(\[8, 10, 7, 9, 2\])

Yes.

### md:member(8, \[8, 10, 7, 9, 2\])

Yes.

### md:in(3, \[1, 7, 4, 6, 3\])

Yes.

### md:member(3, \[1, 7, 4, 6, 3\])

Yes.

### md:member(3, \[7, 4, 6, 3\])

Yes.

### md:in(4, \[1, 7, 4, 6, 3\])

Yes.

### md:member(4, \[1, 7, 4, 6, 3\])

Yes.

### md:member(4, \[7, 4, 6, 3\])

Yes.

### md:in(5, \[1, 7, 4, 6, 3\])

No.

### md:member(5, \[1, 7, 4, 6, 3\])

No.

### md:member(5, \[7, 4, 6, 3\])

No.

### md:in(11, \[8, 10, 7, 9, 2\])

No.

### md:member(11, \[8, 10, 7, 9, 2\])

No.

### md:member(11, \[10, 7, 9, 2\])

No.

### md:in(1, \[2, -2, -1, -5, 0\])

No.

### md:list(\[2, -2, -1, -5, 0\])

Yes.

### md:member(1, \[2, -2, -1, -5, 0\])

No.

### md:member(1, \[-2, -1, -5, 0\])

No.

### md:join(\[`all([1, 7, 4, 6, 3])`, `one(5)`\], ?Q)

- md:join(\[`all([1, 7, 4, 6, 3])`, `one(5)`\], \[1, 7, 4, 6, 3, 5\])

### md:append(\[1, 7, 4, 6, 3\], \[5\], ?M17)

- md:append(\[1, 7, 4, 6, 3\], \[5\], \[1, 7, 4, 6, 3, 5\])

### md:append(\[7, 4, 6, 3\], \[5\], ?N17)

- md:append(\[7, 4, 6, 3\], \[5\], \[7, 4, 6, 3, 5\])

### md:append(\[4, 6, 3\], \[5\], ?O17)

- md:append(\[4, 6, 3\], \[5\], \[4, 6, 3, 5\])

### md:append(\[6, 3\], \[5\], ?P17)

- md:append(\[6, 3\], \[5\], \[6, 3, 5\])

### md:in(6, \[1, 7, 4, 6, 3\])

Yes.

### md:member(6, \[1, 7, 4, 6, 3\])

Yes.

### md:member(6, \[7, 4, 6, 3\])

Yes.

### md:in(7, \[1, 7, 4, 6, 3\])

Yes.

### md:member(7, \[1, 7, 4, 6, 3\])

Yes.

### md:member(7, \[7, 4, 6, 3\])

Yes.

### md:in(8, \[1, 7, 4, 6, 3\])

No.

### md:member(8, \[1, 7, 4, 6, 3\])

No.

### md:member(8, \[7, 4, 6, 3\])

No.

### md:in(14, \[8, 10, 7, 9, 2\])

No.

### md:member(14, \[8, 10, 7, 9, 2\])

No.

### md:member(14, \[10, 7, 9, 2\])

No.

### md:member(14, \[7, 9, 2\])

No.

### md:in(-2, \[2, -2, -1, -5, 0\])

Yes.

### md:member(-2, \[2, -2, -1, -5, 0\])

Yes.

### md:member(-2, \[-2, -1, -5, 0\])

Yes.

### md:in(1, \[1, 7, 4, 6, 8\])

Yes.

### md:list(\[1, 7, 4, 6, 8\])

Yes.

### md:member(1, \[1, 7, 4, 6, 8\])

Yes.

### md:member(1, \[7, 4, 6, 8\])

No.

### md:in(2, \[1, 7, 4, 6, 8\])

No.

### md:member(2, \[1, 7, 4, 6, 8\])

No.

### md:member(2, \[7, 4, 6, 8\])

No.

### md:in(8, \[13, 10, 7, 9, 2\])

No.

### md:list(\[13, 10, 7, 9, 2\])

Yes.

### md:member(8, \[13, 10, 7, 9, 2\])

No.

### md:in(4, \[-3, -2, -1, -5, 0\])

No.

### md:list(\[-3, -2, -1, -5, 0\])

Yes.

### md:member(4, \[-3, -2, -1, -5, 0\])

No.

### md:member(4, \[-2, -1, -5, 0\])

No.

### md:member(4, \[-1, -5, 0\])

No.

### md:member(4, \[-5, 0\])

No.

### md:join(\[`all([1, 7, 4, 6, 8])`, `one(2)`\], ?Q)

- md:join(\[`all([1, 7, 4, 6, 8])`, `one(2)`\], \[1, 7, 4, 6, 8, 2\])

### md:append(\[1, 7, 4, 6, 8\], \[2\], ?Q17)

- md:append(\[1, 7, 4, 6, 8\], \[2\], \[1, 7, 4, 6, 8, 2\])

### md:append(\[7, 4, 6, 8\], \[2\], ?R17)

- md:append(\[7, 4, 6, 8\], \[2\], \[7, 4, 6, 8, 2\])

### md:in(3, \[1, 7, 4, 6, 8\])

No.

### md:member(3, \[1, 7, 4, 6, 8\])

No.

### md:member(3, \[7, 4, 6, 8\])

No.

### md:in(9, \[13, 10, 7, 9, 2\])

Yes.

### md:member(9, \[13, 10, 7, 9, 2\])

Yes.

### md:member(9, \[10, 7, 9, 2\])

Yes.

### md:in(4, \[1, 7, 4, 6, 8\])

Yes.

### md:member(4, \[1, 7, 4, 6, 8\])

Yes.

### md:member(4, \[7, 4, 6, 8\])

Yes.

### md:in(5, \[1, 7, 4, 6, 8\])

No.

### md:member(5, \[1, 7, 4, 6, 8\])

No.

### md:member(5, \[7, 4, 6, 8\])

No.

### md:in(11, \[13, 10, 7, 9, 2\])

No.

### md:member(11, \[13, 10, 7, 9, 2\])

No.

### md:in(1, \[-3, -2, -1, -5, 0\])

No.

### md:member(1, \[-3, -2, -1, -5, 0\])

No.

### md:join(\[`all([1, 7, 4, 6, 8])`, `one(5)`\], ?Q)

- md:join(\[`all([1, 7, 4, 6, 8])`, `one(5)`\], \[1, 7, 4, 6, 8, 5\])

### md:append(\[1, 7, 4, 6, 8\], \[5\], ?S17)

- md:append(\[1, 7, 4, 6, 8\], \[5\], \[1, 7, 4, 6, 8, 5\])

### md:append(\[7, 4, 6, 8\], \[5\], ?T17)

- md:append(\[7, 4, 6, 8\], \[5\], \[7, 4, 6, 8, 5\])

### md:append(\[4, 6, 8\], \[5\], ?U17)

- md:append(\[4, 6, 8\], \[5\], \[4, 6, 8, 5\])

### md:in(6, \[1, 7, 4, 6, 8\])

Yes.

### md:member(6, \[1, 7, 4, 6, 8\])

Yes.

### md:member(6, \[7, 4, 6, 8\])

Yes.

### md:in(7, \[1, 7, 4, 6, 8\])

Yes.

### md:member(7, \[1, 7, 4, 6, 8\])

Yes.

### md:member(7, \[7, 4, 6, 8\])

Yes.

### md:in(8, \[1, 7, 4, 6, 8\])

Yes.

### md:member(8, \[1, 7, 4, 6, 8\])

Yes.

### md:member(8, \[7, 4, 6, 8\])

Yes.

### md:in(1, \[1, 7, 4, 8, 3\])

Yes.

### md:list(\[1, 7, 4, 8, 3\])

Yes.

### md:member(1, \[1, 7, 4, 8, 3\])

Yes.

### md:member(1, \[7, 4, 8, 3\])

No.

### md:in(2, \[1, 7, 4, 8, 3\])

No.

### md:member(2, \[1, 7, 4, 8, 3\])

No.

### md:member(2, \[7, 4, 8, 3\])

No.

### md:in(8, \[8, 12, 7, 9, 2\])

Yes.

### md:list(\[8, 12, 7, 9, 2\])

Yes.

### md:member(8, \[8, 12, 7, 9, 2\])

Yes.

### md:in(3, \[1, 7, 4, 8, 3\])

Yes.

### md:member(3, \[1, 7, 4, 8, 3\])

Yes.

### md:member(3, \[7, 4, 8, 3\])

Yes.

### md:in(4, \[1, 7, 4, 8, 3\])

Yes.

### md:member(4, \[1, 7, 4, 8, 3\])

Yes.

### md:member(4, \[7, 4, 8, 3\])

Yes.

### md:in(5, \[1, 7, 4, 8, 3\])

No.

### md:member(5, \[1, 7, 4, 8, 3\])

No.

### md:member(5, \[7, 4, 8, 3\])

No.

### md:in(11, \[8, 12, 7, 9, 2\])

No.

### md:member(11, \[8, 12, 7, 9, 2\])

No.

### md:in(1, \[2, -4, -1, -5, 0\])

No.

### md:list(\[2, -4, -1, -5, 0\])

Yes.

### md:member(1, \[2, -4, -1, -5, 0\])

No.

### md:member(1, \[-4, -1, -5, 0\])

No.

### md:join(\[`all([1, 7, 4, 8, 3])`, `one(5)`\], ?Q)

- md:join(\[`all([1, 7, 4, 8, 3])`, `one(5)`\], \[1, 7, 4, 8, 3, 5\])

### md:append(\[1, 7, 4, 8, 3\], \[5\], ?V17)

- md:append(\[1, 7, 4, 8, 3\], \[5\], \[1, 7, 4, 8, 3, 5\])

### md:append(\[7, 4, 8, 3\], \[5\], ?W17)

- md:append(\[7, 4, 8, 3\], \[5\], \[7, 4, 8, 3, 5\])

### md:append(\[4, 8, 3\], \[5\], ?X17)

- md:append(\[4, 8, 3\], \[5\], \[4, 8, 3, 5\])

### md:in(6, \[1, 7, 4, 8, 3\])

No.

### md:member(6, \[1, 7, 4, 8, 3\])

No.

### md:member(6, \[7, 4, 8, 3\])

No.

### md:in(12, \[8, 12, 7, 9, 2\])

Yes.

### md:member(12, \[8, 12, 7, 9, 2\])

Yes.

### md:member(12, \[12, 7, 9, 2\])

Yes.

### md:in(7, \[1, 7, 4, 8, 3\])

Yes.

### md:member(7, \[1, 7, 4, 8, 3\])

Yes.

### md:member(7, \[7, 4, 8, 3\])

Yes.

### md:in(8, \[1, 7, 4, 8, 3\])

Yes.

### md:member(8, \[1, 7, 4, 8, 3\])

Yes.

### md:member(8, \[7, 4, 8, 3\])

Yes.

### md:in(1, \[1, 7, 5, 2, 6\])

Yes.

### md:list(\[1, 7, 5, 2, 6\])

Yes.

### md:member(1, \[1, 7, 5, 2, 6\])

Yes.

### md:member(1, \[7, 5, 2, 6\])

No.

### md:in(2, \[1, 7, 5, 2, 6\])

Yes.

### md:member(2, \[1, 7, 5, 2, 6\])

Yes.

### md:member(2, \[7, 5, 2, 6\])

Yes.

### md:in(3, \[1, 7, 5, 2, 6\])

No.

### md:member(3, \[1, 7, 5, 2, 6\])

No.

### md:member(3, \[7, 5, 2, 6\])

No.

### md:in(9, \[11, 6, 8, 9, 2\])

Yes.

### md:list(\[11, 6, 8, 9, 2\])

Yes.

### md:member(9, \[11, 6, 8, 9, 2\])

Yes.

### md:in(4, \[1, 7, 5, 2, 6\])

No.

### md:member(4, \[1, 7, 5, 2, 6\])

No.

### md:member(4, \[7, 5, 2, 6\])

No.

### md:in(10, \[11, 6, 8, 9, 2\])

No.

### md:member(10, \[11, 6, 8, 9, 2\])

No.

### md:member(10, \[6, 8, 9, 2\])

No.

### md:in(2, \[-1, 2, -2, -5, 0\])

Yes.

### md:list(\[-1, 2, -2, -5, 0\])

Yes.

### md:member(2, \[-1, 2, -2, -5, 0\])

Yes.

### md:member(2, \[2, -2, -5, 0\])

Yes.

### md:in(5, \[1, 7, 5, 2, 6\])

Yes.

### md:member(5, \[1, 7, 5, 2, 6\])

Yes.

### md:member(5, \[7, 5, 2, 6\])

Yes.

### md:in(6, \[1, 7, 5, 2, 6\])

Yes.

### md:member(6, \[1, 7, 5, 2, 6\])

Yes.

### md:member(6, \[7, 5, 2, 6\])

Yes.

### md:in(7, \[1, 7, 5, 2, 6\])

Yes.

### md:member(7, \[1, 7, 5, 2, 6\])

Yes.

### md:member(7, \[7, 5, 2, 6\])

Yes.

### md:in(8, \[1, 7, 5, 2, 6\])

No.

### md:member(8, \[1, 7, 5, 2, 6\])

No.

### md:member(8, \[7, 5, 2, 6\])

No.

### md:in(14, \[11, 6, 8, 9, 2\])

No.

### md:member(14, \[11, 6, 8, 9, 2\])

No.

### md:member(14, \[6, 8, 9, 2\])

No.

### md:member(14, \[8, 9, 2\])

No.

### md:in(-2, \[-1, 2, -2, -5, 0\])

Yes.

### md:member(-2, \[-1, 2, -2, -5, 0\])

Yes.

### md:member(-2, \[2, -2, -5, 0\])

Yes.

### md:in(1, \[1, 7, 5, 2, 8\])

Yes.

### md:list(\[1, 7, 5, 2, 8\])

Yes.

### md:member(1, \[1, 7, 5, 2, 8\])

Yes.

### md:member(1, \[7, 5, 2, 8\])

No.

### md:in(2, \[1, 7, 5, 2, 8\])

Yes.

### md:member(2, \[1, 7, 5, 2, 8\])

Yes.

### md:member(2, \[7, 5, 2, 8\])

Yes.

### md:in(3, \[1, 7, 5, 2, 8\])

No.

### md:member(3, \[1, 7, 5, 2, 8\])

No.

### md:member(3, \[7, 5, 2, 8\])

No.

### md:in(9, \[13, 6, 8, 9, 2\])

Yes.

### md:list(\[13, 6, 8, 9, 2\])

Yes.

### md:member(9, \[13, 6, 8, 9, 2\])

Yes.

### md:in(4, \[1, 7, 5, 2, 8\])

No.

### md:member(4, \[1, 7, 5, 2, 8\])

No.

### md:member(4, \[7, 5, 2, 8\])

No.

### md:in(10, \[13, 6, 8, 9, 2\])

No.

### md:member(10, \[13, 6, 8, 9, 2\])

No.

### md:in(2, \[-3, 2, -2, -5, 0\])

Yes.

### md:list(\[-3, 2, -2, -5, 0\])

Yes.

### md:member(2, \[-3, 2, -2, -5, 0\])

Yes.

### md:in(5, \[1, 7, 5, 2, 8\])

Yes.

### md:member(5, \[1, 7, 5, 2, 8\])

Yes.

### md:member(5, \[7, 5, 2, 8\])

Yes.

### md:in(6, \[1, 7, 5, 2, 8\])

No.

### md:member(6, \[1, 7, 5, 2, 8\])

No.

### md:member(6, \[7, 5, 2, 8\])

No.

### md:in(12, \[13, 6, 8, 9, 2\])

No.

### md:member(12, \[13, 6, 8, 9, 2\])

No.

### md:member(12, \[6, 8, 9, 2\])

No.

### md:in(0, \[-3, 2, -2, -5, 0\])

Yes.

### md:member(0, \[-3, 2, -2, -5, 0\])

Yes.

### md:member(0, \[2, -2, -5, 0\])

Yes.

### md:member(0, \[-2, -5, 0\])

Yes.

### md:in(7, \[1, 7, 5, 2, 8\])

Yes.

### md:member(7, \[1, 7, 5, 2, 8\])

Yes.

### md:member(7, \[7, 5, 2, 8\])

Yes.

### md:in(8, \[1, 7, 5, 2, 8\])

Yes.

### md:member(8, \[1, 7, 5, 2, 8\])

Yes.

### md:member(8, \[7, 5, 2, 8\])

Yes.

### md:in(1, \[1, 7, 5, 3, 6\])

Yes.

### md:list(\[1, 7, 5, 3, 6\])

Yes.

### md:member(1, \[1, 7, 5, 3, 6\])

Yes.

### md:member(1, \[7, 5, 3, 6\])

No.

### md:member(1, \[5, 3, 6\])

No.

### md:in(2, \[1, 7, 5, 3, 6\])

No.

### md:member(2, \[1, 7, 5, 3, 6\])

No.

### md:member(2, \[7, 5, 3, 6\])

No.

### md:member(2, \[5, 3, 6\])

No.

### md:in(8, \[11, 7, 8, 9, 2\])

Yes.

### md:list(\[11, 7, 8, 9, 2\])

Yes.

### md:member(8, \[11, 7, 8, 9, 2\])

Yes.

### md:member(8, \[7, 8, 9, 2\])

Yes.

### md:in(3, \[1, 7, 5, 3, 6\])

Yes.

### md:member(3, \[1, 7, 5, 3, 6\])

Yes.

### md:member(3, \[7, 5, 3, 6\])

Yes.

### md:member(3, \[5, 3, 6\])

Yes.

### md:in(4, \[1, 7, 5, 3, 6\])

No.

### md:member(4, \[1, 7, 5, 3, 6\])

No.

### md:member(4, \[7, 5, 3, 6\])

No.

### md:member(4, \[5, 3, 6\])

No.

### md:in(10, \[11, 7, 8, 9, 2\])

No.

### md:member(10, \[11, 7, 8, 9, 2\])

No.

### md:member(10, \[7, 8, 9, 2\])

No.

### md:in(2, \[-1, 1, -2, -5, 0\])

No.

### md:list(\[-1, 1, -2, -5, 0\])

Yes.

### md:member(2, \[-1, 1, -2, -5, 0\])

No.

### md:member(2, \[1, -2, -5, 0\])

No.

### md:join(\[`all([1, 7, 5, 3, 6])`, `one(4)`\], ?Q)

- md:join(\[`all([1, 7, 5, 3, 6])`, `one(4)`\], \[1, 7, 5, 3, 6, 4\])

### md:append(\[1, 7, 5, 3, 6\], \[4\], ?Y17)

- md:append(\[1, 7, 5, 3, 6\], \[4\], \[1, 7, 5, 3, 6, 4\])

### md:append(\[7, 5, 3, 6\], \[4\], ?Z17)

- md:append(\[7, 5, 3, 6\], \[4\], \[7, 5, 3, 6, 4\])

### md:append(\[5, 3, 6\], \[4\], ?A18)

- md:append(\[5, 3, 6\], \[4\], \[5, 3, 6, 4\])

### md:append(\[3, 6\], \[4\], ?B18)

- md:append(\[3, 6\], \[4\], \[3, 6, 4\])

### md:in(5, \[1, 7, 5, 3, 6\])

Yes.

### md:member(5, \[1, 7, 5, 3, 6\])

Yes.

### md:member(5, \[7, 5, 3, 6\])

Yes.

### md:member(5, \[5, 3, 6\])

Yes.

### md:in(6, \[1, 7, 5, 3, 6\])

Yes.

### md:member(6, \[1, 7, 5, 3, 6\])

Yes.

### md:member(6, \[7, 5, 3, 6\])

Yes.

### md:member(6, \[5, 3, 6\])

Yes.

### md:in(7, \[1, 7, 5, 3, 6\])

Yes.

### md:member(7, \[1, 7, 5, 3, 6\])

Yes.

### md:member(7, \[7, 5, 3, 6\])

Yes.

### md:member(7, \[5, 3, 6\])

No.

### md:in(8, \[1, 7, 5, 3, 6\])

No.

### md:member(8, \[1, 7, 5, 3, 6\])

No.

### md:member(8, \[7, 5, 3, 6\])

No.

### md:member(8, \[5, 3, 6\])

No.

### md:in(14, \[11, 7, 8, 9, 2\])

No.

### md:member(14, \[11, 7, 8, 9, 2\])

No.

### md:member(14, \[7, 8, 9, 2\])

No.

### md:in(-2, \[-1, 1, -2, -5, 0\])

Yes.

### md:member(-2, \[-1, 1, -2, -5, 0\])

Yes.

### md:member(-2, \[1, -2, -5, 0\])

Yes.

### md:in(1, \[1, 7, 5, 3, 8\])

Yes.

### md:list(\[1, 7, 5, 3, 8\])

Yes.

### md:member(1, \[1, 7, 5, 3, 8\])

Yes.

### md:member(1, \[7, 5, 3, 8\])

No.

### md:member(1, \[5, 3, 8\])

No.

### md:in(2, \[1, 7, 5, 3, 8\])

No.

### md:member(2, \[1, 7, 5, 3, 8\])

No.

### md:member(2, \[7, 5, 3, 8\])

No.

### md:member(2, \[5, 3, 8\])

No.

### md:in(8, \[13, 7, 8, 9, 2\])

Yes.

### md:list(\[13, 7, 8, 9, 2\])

Yes.

### md:member(8, \[13, 7, 8, 9, 2\])

Yes.

### md:in(3, \[1, 7, 5, 3, 8\])

Yes.

### md:member(3, \[1, 7, 5, 3, 8\])

Yes.

### md:member(3, \[7, 5, 3, 8\])

Yes.

### md:member(3, \[5, 3, 8\])

Yes.

### md:in(4, \[1, 7, 5, 3, 8\])

No.

### md:member(4, \[1, 7, 5, 3, 8\])

No.

### md:member(4, \[7, 5, 3, 8\])

No.

### md:member(4, \[5, 3, 8\])

No.

### md:in(10, \[13, 7, 8, 9, 2\])

No.

### md:member(10, \[13, 7, 8, 9, 2\])

No.

### md:in(2, \[-3, 1, -2, -5, 0\])

No.

### md:list(\[-3, 1, -2, -5, 0\])

Yes.

### md:member(2, \[-3, 1, -2, -5, 0\])

No.

### md:join(\[`all([1, 7, 5, 3, 8])`, `one(4)`\], ?Q)

- md:join(\[`all([1, 7, 5, 3, 8])`, `one(4)`\], \[1, 7, 5, 3, 8, 4\])

### md:append(\[1, 7, 5, 3, 8\], \[4\], ?C18)

- md:append(\[1, 7, 5, 3, 8\], \[4\], \[1, 7, 5, 3, 8, 4\])

### md:append(\[7, 5, 3, 8\], \[4\], ?D18)

- md:append(\[7, 5, 3, 8\], \[4\], \[7, 5, 3, 8, 4\])

### md:append(\[5, 3, 8\], \[4\], ?E18)

- md:append(\[5, 3, 8\], \[4\], \[5, 3, 8, 4\])

### md:append(\[3, 8\], \[4\], ?F18)

- md:append(\[3, 8\], \[4\], \[3, 8, 4\])

### md:in(5, \[1, 7, 5, 3, 8\])

Yes.

### md:member(5, \[1, 7, 5, 3, 8\])

Yes.

### md:member(5, \[7, 5, 3, 8\])

Yes.

### md:member(5, \[5, 3, 8\])

Yes.

### md:in(6, \[1, 7, 5, 3, 8\])

No.

### md:member(6, \[1, 7, 5, 3, 8\])

No.

### md:member(6, \[7, 5, 3, 8\])

No.

### md:member(6, \[5, 3, 8\])

No.

### md:in(12, \[13, 7, 8, 9, 2\])

No.

### md:member(12, \[13, 7, 8, 9, 2\])

No.

### md:member(12, \[7, 8, 9, 2\])

No.

### md:in(0, \[-3, 1, -2, -5, 0\])

Yes.

### md:member(0, \[-3, 1, -2, -5, 0\])

Yes.

### md:member(0, \[1, -2, -5, 0\])

Yes.

### md:in(7, \[1, 7, 5, 3, 8\])

Yes.

### md:member(7, \[1, 7, 5, 3, 8\])

Yes.

### md:member(7, \[7, 5, 3, 8\])

Yes.

### md:member(7, \[5, 3, 8\])

No.

### md:in(8, \[1, 7, 5, 3, 8\])

Yes.

### md:member(8, \[1, 7, 5, 3, 8\])

Yes.

### md:member(8, \[7, 5, 3, 8\])

Yes.

### md:member(8, \[5, 3, 8\])

Yes.

### md:in(1, \[1, 7, 5, 8, 2\])

Yes.

### md:list(\[1, 7, 5, 8, 2\])

Yes.

### md:member(1, \[1, 7, 5, 8, 2\])

Yes.

### md:member(1, \[7, 5, 8, 2\])

No.

### md:in(2, \[1, 7, 5, 8, 2\])

Yes.

### md:member(2, \[1, 7, 5, 8, 2\])

Yes.

### md:member(2, \[7, 5, 8, 2\])

Yes.

### md:in(3, \[1, 7, 5, 8, 2\])

No.

### md:member(3, \[1, 7, 5, 8, 2\])

No.

### md:member(3, \[7, 5, 8, 2\])

No.

### md:in(9, \[7, 12, 8, 9, 2\])

Yes.

### md:list(\[7, 12, 8, 9, 2\])

Yes.

### md:member(9, \[7, 12, 8, 9, 2\])

Yes.

### md:in(4, \[1, 7, 5, 8, 2\])

No.

### md:member(4, \[1, 7, 5, 8, 2\])

No.

### md:member(4, \[7, 5, 8, 2\])

No.

### md:in(10, \[7, 12, 8, 9, 2\])

No.

### md:member(10, \[7, 12, 8, 9, 2\])

No.

### md:member(10, \[12, 8, 9, 2\])

No.

### md:in(2, \[3, -4, -2, -5, 0\])

No.

### md:list(\[3, -4, -2, -5, 0\])

Yes.

### md:member(2, \[3, -4, -2, -5, 0\])

No.

### md:member(2, \[-4, -2, -5, 0\])

No.

### md:join(\[`all([1, 7, 5, 8, 2])`, `one(4)`\], ?Q)

- md:join(\[`all([1, 7, 5, 8, 2])`, `one(4)`\], \[1, 7, 5, 8, 2, 4\])

### md:append(\[1, 7, 5, 8, 2\], \[4\], ?G18)

- md:append(\[1, 7, 5, 8, 2\], \[4\], \[1, 7, 5, 8, 2, 4\])

### md:append(\[7, 5, 8, 2\], \[4\], ?H18)

- md:append(\[7, 5, 8, 2\], \[4\], \[7, 5, 8, 2, 4\])

### md:in(5, \[1, 7, 5, 8, 2\])

Yes.

### md:member(5, \[1, 7, 5, 8, 2\])

Yes.

### md:member(5, \[7, 5, 8, 2\])

Yes.

### md:in(6, \[1, 7, 5, 8, 2\])

No.

### md:member(6, \[1, 7, 5, 8, 2\])

No.

### md:member(6, \[7, 5, 8, 2\])

No.

### md:in(12, \[7, 12, 8, 9, 2\])

Yes.

### md:member(12, \[7, 12, 8, 9, 2\])

Yes.

### md:member(12, \[12, 8, 9, 2\])

Yes.

### md:in(7, \[1, 7, 5, 8, 2\])

Yes.

### md:member(7, \[1, 7, 5, 8, 2\])

Yes.

### md:member(7, \[7, 5, 8, 2\])

Yes.

### md:in(8, \[1, 7, 5, 8, 2\])

Yes.

### md:member(8, \[1, 7, 5, 8, 2\])

Yes.

### md:member(8, \[7, 5, 8, 2\])

Yes.

### md:in(1, \[1, 7, 5, 8, 6\])

Yes.

### md:list(\[1, 7, 5, 8, 6\])

Yes.

### md:member(1, \[1, 7, 5, 8, 6\])

Yes.

### md:member(1, \[7, 5, 8, 6\])

No.

### md:in(2, \[1, 7, 5, 8, 6\])

No.

### md:member(2, \[1, 7, 5, 8, 6\])

No.

### md:member(2, \[7, 5, 8, 6\])

No.

### md:in(8, \[11, 12, 8, 9, 2\])

Yes.

### md:list(\[11, 12, 8, 9, 2\])

Yes.

### md:member(8, \[11, 12, 8, 9, 2\])

Yes.

### md:in(3, \[1, 7, 5, 8, 6\])

No.

### md:member(3, \[1, 7, 5, 8, 6\])

No.

### md:member(3, \[7, 5, 8, 6\])

No.

### md:in(9, \[11, 12, 8, 9, 2\])

Yes.

### md:member(9, \[11, 12, 8, 9, 2\])

Yes.

### md:in(4, \[1, 7, 5, 8, 6\])

No.

### md:member(4, \[1, 7, 5, 8, 6\])

No.

### md:member(4, \[7, 5, 8, 6\])

No.

### md:in(10, \[11, 12, 8, 9, 2\])

No.

### md:member(10, \[11, 12, 8, 9, 2\])

No.

### md:in(2, \[-1, -4, -2, -5, 0\])

No.

### md:list(\[-1, -4, -2, -5, 0\])

Yes.

### md:member(2, \[-1, -4, -2, -5, 0\])

No.

### md:join(\[`all([1, 7, 5, 8, 6])`, `one(4)`\], ?Q)

- md:join(\[`all([1, 7, 5, 8, 6])`, `one(4)`\], \[1, 7, 5, 8, 6, 4\])

### md:append(\[1, 7, 5, 8, 6\], \[4\], ?I18)

- md:append(\[1, 7, 5, 8, 6\], \[4\], \[1, 7, 5, 8, 6, 4\])

### md:append(\[7, 5, 8, 6\], \[4\], ?J18)

- md:append(\[7, 5, 8, 6\], \[4\], \[7, 5, 8, 6, 4\])

### md:in(5, \[1, 7, 5, 8, 6\])

Yes.

### md:member(5, \[1, 7, 5, 8, 6\])

Yes.

### md:member(5, \[7, 5, 8, 6\])

Yes.

### md:in(6, \[1, 7, 5, 8, 6\])

Yes.

### md:member(6, \[1, 7, 5, 8, 6\])

Yes.

### md:member(6, \[7, 5, 8, 6\])

Yes.

### md:in(7, \[1, 7, 5, 8, 6\])

Yes.

### md:member(7, \[1, 7, 5, 8, 6\])

Yes.

### md:member(7, \[7, 5, 8, 6\])

Yes.

### md:in(8, \[1, 7, 5, 8, 6\])

Yes.

### md:member(8, \[1, 7, 5, 8, 6\])

Yes.

### md:member(8, \[7, 5, 8, 6\])

Yes.

### md:in(1, \[1, 8, 2, 5, 3\])

Yes.

### md:list(\[1, 8, 2, 5, 3\])

Yes.

### md:member(1, \[1, 8, 2, 5, 3\])

Yes.

### md:member(1, \[8, 2, 5, 3\])

No.

### md:in(2, \[1, 8, 2, 5, 3\])

Yes.

### md:member(2, \[1, 8, 2, 5, 3\])

Yes.

### md:member(2, \[8, 2, 5, 3\])

Yes.

### md:in(3, \[1, 8, 2, 5, 3\])

Yes.

### md:member(3, \[1, 8, 2, 5, 3\])

Yes.

### md:member(3, \[8, 2, 5, 3\])

Yes.

### md:in(4, \[1, 8, 2, 5, 3\])

No.

### md:member(4, \[1, 8, 2, 5, 3\])

No.

### md:member(4, \[8, 2, 5, 3\])

No.

### md:in(10, \[8, 9, 5, 10, 2\])

Yes.

### md:list(\[8, 9, 5, 10, 2\])

Yes.

### md:member(10, \[8, 9, 5, 10, 2\])

Yes.

### md:member(10, \[9, 5, 10, 2\])

Yes.

### md:in(5, \[1, 8, 2, 5, 3\])

Yes.

### md:member(5, \[1, 8, 2, 5, 3\])

Yes.

### md:member(5, \[8, 2, 5, 3\])

Yes.

### md:in(6, \[1, 8, 2, 5, 3\])

No.

### md:member(6, \[1, 8, 2, 5, 3\])

No.

### md:member(6, \[8, 2, 5, 3\])

No.

### md:in(12, \[8, 9, 5, 10, 2\])

No.

### md:member(12, \[8, 9, 5, 10, 2\])

No.

### md:in(0, \[2, -1, 1, -6, 0\])

Yes.

### md:list(\[2, -1, 1, -6, 0\])

Yes.

### md:member(0, \[2, -1, 1, -6, 0\])

Yes.

### md:member(0, \[-1, 1, -6, 0\])

Yes.

### md:in(7, \[1, 8, 2, 5, 3\])

No.

### md:member(7, \[1, 8, 2, 5, 3\])

No.

### md:member(7, \[8, 2, 5, 3\])

No.

### md:in(13, \[8, 9, 5, 10, 2\])

No.

### md:member(13, \[8, 9, 5, 10, 2\])

No.

### md:member(13, \[9, 5, 10, 2\])

No.

### md:member(13, \[5, 10, 2\])

No.

### md:member(13, \[10, 2\])

No.

### md:in(-1, \[2, -1, 1, -6, 0\])

Yes.

### md:member(-1, \[2, -1, 1, -6, 0\])

Yes.

### md:in(8, \[1, 8, 2, 5, 3\])

Yes.

### md:member(8, \[1, 8, 2, 5, 3\])

Yes.

### md:member(8, \[8, 2, 5, 3\])

Yes.

### md:in(1, \[1, 8, 2, 5, 7\])

Yes.

### md:list(\[1, 8, 2, 5, 7\])

Yes.

### md:member(1, \[1, 8, 2, 5, 7\])

Yes.

### md:member(1, \[8, 2, 5, 7\])

No.

### md:in(2, \[1, 8, 2, 5, 7\])

Yes.

### md:member(2, \[1, 8, 2, 5, 7\])

Yes.

### md:member(2, \[8, 2, 5, 7\])

Yes.

### md:in(3, \[1, 8, 2, 5, 7\])

No.

### md:member(3, \[1, 8, 2, 5, 7\])

No.

### md:member(3, \[8, 2, 5, 7\])

No.

### md:in(9, \[12, 9, 5, 10, 2\])

Yes.

### md:list(\[12, 9, 5, 10, 2\])

Yes.

### md:member(9, \[12, 9, 5, 10, 2\])

Yes.

### md:in(4, \[1, 8, 2, 5, 7\])

No.

### md:member(4, \[1, 8, 2, 5, 7\])

No.

### md:member(4, \[8, 2, 5, 7\])

No.

### md:in(10, \[12, 9, 5, 10, 2\])

Yes.

### md:member(10, \[12, 9, 5, 10, 2\])

Yes.

### md:in(5, \[1, 8, 2, 5, 7\])

Yes.

### md:member(5, \[1, 8, 2, 5, 7\])

Yes.

### md:member(5, \[8, 2, 5, 7\])

Yes.

### md:in(6, \[1, 8, 2, 5, 7\])

No.

### md:member(6, \[1, 8, 2, 5, 7\])

No.

### md:member(6, \[8, 2, 5, 7\])

No.

### md:in(12, \[12, 9, 5, 10, 2\])

Yes.

### md:member(12, \[12, 9, 5, 10, 2\])

Yes.

### md:in(7, \[1, 8, 2, 5, 7\])

Yes.

### md:member(7, \[1, 8, 2, 5, 7\])

Yes.

### md:member(7, \[8, 2, 5, 7\])

Yes.

### md:in(8, \[1, 8, 2, 5, 7\])

Yes.

### md:member(8, \[1, 8, 2, 5, 7\])

Yes.

### md:member(8, \[8, 2, 5, 7\])

Yes.

### md:in(1, \[1, 8, 2, 7, 3\])

Yes.

### md:list(\[1, 8, 2, 7, 3\])

Yes.

### md:member(1, \[1, 8, 2, 7, 3\])

Yes.

### md:member(1, \[8, 2, 7, 3\])

No.

### md:in(2, \[1, 8, 2, 7, 3\])

Yes.

### md:member(2, \[1, 8, 2, 7, 3\])

Yes.

### md:member(2, \[8, 2, 7, 3\])

Yes.

### md:in(3, \[1, 8, 2, 7, 3\])

Yes.

### md:member(3, \[1, 8, 2, 7, 3\])

Yes.

### md:member(3, \[8, 2, 7, 3\])

Yes.

### md:in(4, \[1, 8, 2, 7, 3\])

No.

### md:member(4, \[1, 8, 2, 7, 3\])

No.

### md:member(4, \[8, 2, 7, 3\])

No.

### md:in(10, \[8, 11, 5, 10, 2\])

Yes.

### md:list(\[8, 11, 5, 10, 2\])

Yes.

### md:member(10, \[8, 11, 5, 10, 2\])

Yes.

### md:in(5, \[1, 8, 2, 7, 3\])

No.

### md:member(5, \[1, 8, 2, 7, 3\])

No.

### md:member(5, \[8, 2, 7, 3\])

No.

### md:in(11, \[8, 11, 5, 10, 2\])

Yes.

### md:member(11, \[8, 11, 5, 10, 2\])

Yes.

### md:in(6, \[1, 8, 2, 7, 3\])

No.

### md:member(6, \[1, 8, 2, 7, 3\])

No.

### md:member(6, \[8, 2, 7, 3\])

No.

### md:in(12, \[8, 11, 5, 10, 2\])

No.

### md:member(12, \[8, 11, 5, 10, 2\])

No.

### md:member(12, \[11, 5, 10, 2\])

No.

### md:in(0, \[2, -3, 1, -6, 0\])

Yes.

### md:list(\[2, -3, 1, -6, 0\])

Yes.

### md:member(0, \[2, -3, 1, -6, 0\])

Yes.

### md:member(0, \[-3, 1, -6, 0\])

Yes.

### md:in(7, \[1, 8, 2, 7, 3\])

Yes.

### md:member(7, \[1, 8, 2, 7, 3\])

Yes.

### md:member(7, \[8, 2, 7, 3\])

Yes.

### md:in(8, \[1, 8, 2, 7, 3\])

Yes.

### md:member(8, \[1, 8, 2, 7, 3\])

Yes.

### md:member(8, \[8, 2, 7, 3\])

Yes.

### md:in(1, \[1, 8, 4, 2, 7\])

Yes.

### md:list(\[1, 8, 4, 2, 7\])

Yes.

### md:member(1, \[1, 8, 4, 2, 7\])

Yes.

### md:member(1, \[8, 4, 2, 7\])

No.

### md:in(2, \[1, 8, 4, 2, 7\])

Yes.

### md:member(2, \[1, 8, 4, 2, 7\])

Yes.

### md:member(2, \[8, 4, 2, 7\])

Yes.

### md:in(3, \[1, 8, 4, 2, 7\])

No.

### md:member(3, \[1, 8, 4, 2, 7\])

No.

### md:member(3, \[8, 4, 2, 7\])

No.

### md:in(9, \[12, 6, 7, 10, 2\])

No.

### md:list(\[12, 6, 7, 10, 2\])

Yes.

### md:member(9, \[12, 6, 7, 10, 2\])

No.

### md:member(9, \[6, 7, 10, 2\])

No.

### md:in(3, \[-2, 2, -1, -6, 0\])

No.

### md:list(\[-2, 2, -1, -6, 0\])

Yes.

### md:member(3, \[-2, 2, -1, -6, 0\])

No.

### md:member(3, \[2, -1, -6, 0\])

No.

### md:member(3, \[-1, -6, 0\])

No.

### md:join(\[`all([1, 8, 4, 2, 7])`, `one(3)`\], ?Q)

- md:join(\[`all([1, 8, 4, 2, 7])`, `one(3)`\], \[1, 8, 4, 2, 7, 3\])

### md:append(\[1, 8, 4, 2, 7\], \[3\], ?K18)

- md:append(\[1, 8, 4, 2, 7\], \[3\], \[1, 8, 4, 2, 7, 3\])

### md:append(\[8, 4, 2, 7\], \[3\], ?L18)

- md:append(\[8, 4, 2, 7\], \[3\], \[8, 4, 2, 7, 3\])

### md:in(4, \[1, 8, 4, 2, 7\])

Yes.

### md:member(4, \[1, 8, 4, 2, 7\])

Yes.

### md:member(4, \[8, 4, 2, 7\])

Yes.

### md:in(5, \[1, 8, 4, 2, 7\])

No.

### md:member(5, \[1, 8, 4, 2, 7\])

No.

### md:member(5, \[8, 4, 2, 7\])

No.

### md:in(11, \[12, 6, 7, 10, 2\])

No.

### md:member(11, \[12, 6, 7, 10, 2\])

No.

### md:in(1, \[-2, 2, -1, -6, 0\])

No.

### md:member(1, \[-2, 2, -1, -6, 0\])

No.

### md:member(1, \[2, -1, -6, 0\])

No.

### md:member(1, \[-1, -6, 0\])

No.

### md:join(\[`all([1, 8, 4, 2, 7])`, `one(5)`\], ?Q)

- md:join(\[`all([1, 8, 4, 2, 7])`, `one(5)`\], \[1, 8, 4, 2, 7, 5\])

### md:append(\[1, 8, 4, 2, 7\], \[5\], ?M18)

- md:append(\[1, 8, 4, 2, 7\], \[5\], \[1, 8, 4, 2, 7, 5\])

### md:append(\[8, 4, 2, 7\], \[5\], ?N18)

- md:append(\[8, 4, 2, 7\], \[5\], \[8, 4, 2, 7, 5\])

### md:in(6, \[1, 8, 4, 2, 7\])

No.

### md:member(6, \[1, 8, 4, 2, 7\])

No.

### md:member(6, \[8, 4, 2, 7\])

No.

### md:in(12, \[12, 6, 7, 10, 2\])

Yes.

### md:member(12, \[12, 6, 7, 10, 2\])

Yes.

### md:in(7, \[1, 8, 4, 2, 7\])

Yes.

### md:member(7, \[1, 8, 4, 2, 7\])

Yes.

### md:member(7, \[8, 4, 2, 7\])

Yes.

### md:in(8, \[1, 8, 4, 2, 7\])

Yes.

### md:member(8, \[1, 8, 4, 2, 7\])

Yes.

### md:member(8, \[8, 4, 2, 7\])

Yes.

### md:in(1, \[1, 8, 4, 7, 3\])

Yes.

### md:list(\[1, 8, 4, 7, 3\])

Yes.

### md:member(1, \[1, 8, 4, 7, 3\])

Yes.

### md:member(1, \[8, 4, 7, 3\])

No.

### md:in(2, \[1, 8, 4, 7, 3\])

No.

### md:member(2, \[1, 8, 4, 7, 3\])

No.

### md:member(2, \[8, 4, 7, 3\])

No.

### md:in(8, \[8, 11, 7, 10, 2\])

Yes.

### md:list(\[8, 11, 7, 10, 2\])

Yes.

### md:member(8, \[8, 11, 7, 10, 2\])

Yes.

### md:in(3, \[1, 8, 4, 7, 3\])

Yes.

### md:member(3, \[1, 8, 4, 7, 3\])

Yes.

### md:member(3, \[8, 4, 7, 3\])

Yes.

### md:in(4, \[1, 8, 4, 7, 3\])

Yes.

### md:member(4, \[1, 8, 4, 7, 3\])

Yes.

### md:member(4, \[8, 4, 7, 3\])

Yes.

### md:in(5, \[1, 8, 4, 7, 3\])

No.

### md:member(5, \[1, 8, 4, 7, 3\])

No.

### md:member(5, \[8, 4, 7, 3\])

No.

### md:in(11, \[8, 11, 7, 10, 2\])

Yes.

### md:member(11, \[8, 11, 7, 10, 2\])

Yes.

### md:in(6, \[1, 8, 4, 7, 3\])

No.

### md:member(6, \[1, 8, 4, 7, 3\])

No.

### md:member(6, \[8, 4, 7, 3\])

No.

### md:in(12, \[8, 11, 7, 10, 2\])

No.

### md:member(12, \[8, 11, 7, 10, 2\])

No.

### md:member(12, \[11, 7, 10, 2\])

No.

### md:in(0, \[2, -3, -1, -6, 0\])

Yes.

### md:list(\[2, -3, -1, -6, 0\])

Yes.

### md:member(0, \[2, -3, -1, -6, 0\])

Yes.

### md:member(0, \[-3, -1, -6, 0\])

Yes.

### md:member(0, \[-1, -6, 0\])

Yes.

### md:in(7, \[1, 8, 4, 7, 3\])

Yes.

### md:member(7, \[1, 8, 4, 7, 3\])

Yes.

### md:member(7, \[8, 4, 7, 3\])

Yes.

### md:in(8, \[1, 8, 4, 7, 3\])

Yes.

### md:member(8, \[1, 8, 4, 7, 3\])

Yes.

### md:member(8, \[8, 4, 7, 3\])

Yes.

### md:in(1, \[1, 8, 5, 2, 4\])

Yes.

### md:list(\[1, 8, 5, 2, 4\])

Yes.

### md:member(1, \[1, 8, 5, 2, 4\])

Yes.

### md:member(1, \[8, 5, 2, 4\])

No.

### md:in(2, \[1, 8, 5, 2, 4\])

Yes.

### md:member(2, \[1, 8, 5, 2, 4\])

Yes.

### md:member(2, \[8, 5, 2, 4\])

Yes.

### md:in(3, \[1, 8, 5, 2, 4\])

No.

### md:member(3, \[1, 8, 5, 2, 4\])

No.

### md:member(3, \[8, 5, 2, 4\])

No.

### md:in(9, \[9, 6, 8, 10, 2\])

Yes.

### md:list(\[9, 6, 8, 10, 2\])

Yes.

### md:member(9, \[9, 6, 8, 10, 2\])

Yes.

### md:in(4, \[1, 8, 5, 2, 4\])

Yes.

### md:member(4, \[1, 8, 5, 2, 4\])

Yes.

### md:member(4, \[8, 5, 2, 4\])

Yes.

### md:in(5, \[1, 8, 5, 2, 4\])

Yes.

### md:member(5, \[1, 8, 5, 2, 4\])

Yes.

### md:member(5, \[8, 5, 2, 4\])

Yes.

### md:in(6, \[1, 8, 5, 2, 4\])

No.

### md:member(6, \[1, 8, 5, 2, 4\])

No.

### md:member(6, \[8, 5, 2, 4\])

No.

### md:in(12, \[9, 6, 8, 10, 2\])

No.

### md:member(12, \[9, 6, 8, 10, 2\])

No.

### md:in(0, \[1, 2, -2, -6, 0\])

Yes.

### md:list(\[1, 2, -2, -6, 0\])

Yes.

### md:member(0, \[1, 2, -2, -6, 0\])

Yes.

### md:member(0, \[2, -2, -6, 0\])

Yes.

### md:member(0, \[-2, -6, 0\])

Yes.

### md:in(7, \[1, 8, 5, 2, 4\])

No.

### md:member(7, \[1, 8, 5, 2, 4\])

No.

### md:member(7, \[8, 5, 2, 4\])

No.

### md:in(13, \[9, 6, 8, 10, 2\])

No.

### md:member(13, \[9, 6, 8, 10, 2\])

No.

### md:member(13, \[6, 8, 10, 2\])

No.

### md:member(13, \[8, 10, 2\])

No.

### md:in(-1, \[1, 2, -2, -6, 0\])

No.

### md:member(-1, \[1, 2, -2, -6, 0\])

No.

### md:join(\[`all([1, 8, 5, 2, 4])`, `one(7)`\], ?Q)

- md:join(\[`all([1, 8, 5, 2, 4])`, `one(7)`\], \[1, 8, 5, 2, 4, 7\])

### md:append(\[1, 8, 5, 2, 4\], \[7\], ?O18)

- md:append(\[1, 8, 5, 2, 4\], \[7\], \[1, 8, 5, 2, 4, 7\])

### md:append(\[8, 5, 2, 4\], \[7\], ?P18)

- md:append(\[8, 5, 2, 4\], \[7\], \[8, 5, 2, 4, 7\])

### md:append(\[5, 2, 4\], \[7\], ?Q18)

- md:append(\[5, 2, 4\], \[7\], \[5, 2, 4, 7\])

### md:in(8, \[1, 8, 5, 2, 4\])

Yes.

### md:member(8, \[1, 8, 5, 2, 4\])

Yes.

### md:member(8, \[8, 5, 2, 4\])

Yes.

### md:in(1, \[1, 8, 5, 2, 6\])

Yes.

### md:list(\[1, 8, 5, 2, 6\])

Yes.

### md:member(1, \[1, 8, 5, 2, 6\])

Yes.

### md:member(1, \[8, 5, 2, 6\])

No.

### md:in(2, \[1, 8, 5, 2, 6\])

Yes.

### md:member(2, \[1, 8, 5, 2, 6\])

Yes.

### md:member(2, \[8, 5, 2, 6\])

Yes.

### md:in(3, \[1, 8, 5, 2, 6\])

No.

### md:member(3, \[1, 8, 5, 2, 6\])

No.

### md:member(3, \[8, 5, 2, 6\])

No.

### md:in(9, \[11, 6, 8, 10, 2\])

No.

### md:list(\[11, 6, 8, 10, 2\])

Yes.

### md:member(9, \[11, 6, 8, 10, 2\])

No.

### md:in(3, \[-1, 2, -2, -6, 0\])

No.

### md:list(\[-1, 2, -2, -6, 0\])

Yes.

### md:member(3, \[-1, 2, -2, -6, 0\])

No.

### md:member(3, \[2, -2, -6, 0\])

No.

### md:join(\[`all([1, 8, 5, 2, 6])`, `one(3)`\], ?Q)

- md:join(\[`all([1, 8, 5, 2, 6])`, `one(3)`\], \[1, 8, 5, 2, 6, 3\])

### md:append(\[1, 8, 5, 2, 6\], \[3\], ?R18)

- md:append(\[1, 8, 5, 2, 6\], \[3\], \[1, 8, 5, 2, 6, 3\])

### md:append(\[8, 5, 2, 6\], \[3\], ?S18)

- md:append(\[8, 5, 2, 6\], \[3\], \[8, 5, 2, 6, 3\])

### md:in(4, \[1, 8, 5, 2, 6\])

No.

### md:member(4, \[1, 8, 5, 2, 6\])

No.

### md:member(4, \[8, 5, 2, 6\])

No.

### md:in(10, \[11, 6, 8, 10, 2\])

Yes.

### md:member(10, \[11, 6, 8, 10, 2\])

Yes.

### md:member(10, \[6, 8, 10, 2\])

Yes.

### md:in(5, \[1, 8, 5, 2, 6\])

Yes.

### md:member(5, \[1, 8, 5, 2, 6\])

Yes.

### md:member(5, \[8, 5, 2, 6\])

Yes.

### md:in(6, \[1, 8, 5, 2, 6\])

Yes.

### md:member(6, \[1, 8, 5, 2, 6\])

Yes.

### md:member(6, \[8, 5, 2, 6\])

Yes.

### md:in(7, \[1, 8, 5, 2, 6\])

No.

### md:member(7, \[1, 8, 5, 2, 6\])

No.

### md:member(7, \[8, 5, 2, 6\])

No.

### md:in(13, \[11, 6, 8, 10, 2\])

No.

### md:member(13, \[11, 6, 8, 10, 2\])

No.

### md:in(-1, \[-1, 2, -2, -6, 0\])

Yes.

### md:member(-1, \[-1, 2, -2, -6, 0\])

Yes.

### md:in(8, \[1, 8, 5, 2, 6\])

Yes.

### md:member(8, \[1, 8, 5, 2, 6\])

Yes.

### md:member(8, \[8, 5, 2, 6\])

Yes.

### md:in(1, \[1, 8, 5, 3, 6\])

Yes.

### md:list(\[1, 8, 5, 3, 6\])

Yes.

### md:member(1, \[1, 8, 5, 3, 6\])

Yes.

### md:member(1, \[8, 5, 3, 6\])

No.

### md:in(2, \[1, 8, 5, 3, 6\])

No.

### md:member(2, \[1, 8, 5, 3, 6\])

No.

### md:member(2, \[8, 5, 3, 6\])

No.

### md:in(8, \[11, 7, 8, 10, 2\])

Yes.

### md:list(\[11, 7, 8, 10, 2\])

Yes.

### md:member(8, \[11, 7, 8, 10, 2\])

Yes.

### md:member(8, \[7, 8, 10, 2\])

Yes.

### md:in(3, \[1, 8, 5, 3, 6\])

Yes.

### md:member(3, \[1, 8, 5, 3, 6\])

Yes.

### md:member(3, \[8, 5, 3, 6\])

Yes.

### md:in(4, \[1, 8, 5, 3, 6\])

No.

### md:member(4, \[1, 8, 5, 3, 6\])

No.

### md:member(4, \[8, 5, 3, 6\])

No.

### md:in(10, \[11, 7, 8, 10, 2\])

Yes.

### md:member(10, \[11, 7, 8, 10, 2\])

Yes.

### md:member(10, \[7, 8, 10, 2\])

Yes.

### md:in(5, \[1, 8, 5, 3, 6\])

Yes.

### md:member(5, \[1, 8, 5, 3, 6\])

Yes.

### md:member(5, \[8, 5, 3, 6\])

Yes.

### md:in(6, \[1, 8, 5, 3, 6\])

Yes.

### md:member(6, \[1, 8, 5, 3, 6\])

Yes.

### md:member(6, \[8, 5, 3, 6\])

Yes.

### md:in(7, \[1, 8, 5, 3, 6\])

No.

### md:member(7, \[1, 8, 5, 3, 6\])

No.

### md:member(7, \[8, 5, 3, 6\])

No.

### md:in(13, \[11, 7, 8, 10, 2\])

No.

### md:member(13, \[11, 7, 8, 10, 2\])

No.

### md:member(13, \[7, 8, 10, 2\])

No.

### md:in(-1, \[-1, 1, -2, -6, 0\])

Yes.

### md:list(\[-1, 1, -2, -6, 0\])

Yes.

### md:member(-1, \[-1, 1, -2, -6, 0\])

Yes.

### md:in(8, \[1, 8, 5, 3, 6\])

Yes.

### md:member(8, \[1, 8, 5, 3, 6\])

Yes.

### md:member(8, \[8, 5, 3, 6\])

Yes.

### md:in(1, \[1, 8, 5, 7, 2\])

Yes.

### md:list(\[1, 8, 5, 7, 2\])

Yes.

### md:member(1, \[1, 8, 5, 7, 2\])

Yes.

### md:member(1, \[8, 5, 7, 2\])

No.

### md:in(2, \[1, 8, 5, 7, 2\])

Yes.

### md:member(2, \[1, 8, 5, 7, 2\])

Yes.

### md:member(2, \[8, 5, 7, 2\])

Yes.

### md:in(3, \[1, 8, 5, 7, 2\])

No.

### md:member(3, \[1, 8, 5, 7, 2\])

No.

### md:member(3, \[8, 5, 7, 2\])

No.

### md:in(9, \[7, 11, 8, 10, 2\])

No.

### md:list(\[7, 11, 8, 10, 2\])

Yes.

### md:member(9, \[7, 11, 8, 10, 2\])

No.

### md:in(3, \[3, -3, -2, -6, 0\])

Yes.

### md:list(\[3, -3, -2, -6, 0\])

Yes.

### md:member(3, \[3, -3, -2, -6, 0\])

Yes.

### md:in(4, \[1, 8, 5, 7, 2\])

No.

### md:member(4, \[1, 8, 5, 7, 2\])

No.

### md:member(4, \[8, 5, 7, 2\])

No.

### md:in(10, \[7, 11, 8, 10, 2\])

Yes.

### md:member(10, \[7, 11, 8, 10, 2\])

Yes.

### md:member(10, \[11, 8, 10, 2\])

Yes.

### md:in(5, \[1, 8, 5, 7, 2\])

Yes.

### md:member(5, \[1, 8, 5, 7, 2\])

Yes.

### md:member(5, \[8, 5, 7, 2\])

Yes.

### md:in(6, \[1, 8, 5, 7, 2\])

No.

### md:member(6, \[1, 8, 5, 7, 2\])

No.

### md:member(6, \[8, 5, 7, 2\])

No.

### md:in(12, \[7, 11, 8, 10, 2\])

No.

### md:member(12, \[7, 11, 8, 10, 2\])

No.

### md:member(12, \[11, 8, 10, 2\])

No.

### md:in(0, \[3, -3, -2, -6, 0\])

Yes.

### md:member(0, \[3, -3, -2, -6, 0\])

Yes.

### md:member(0, \[-3, -2, -6, 0\])

Yes.

### md:in(7, \[1, 8, 5, 7, 2\])

Yes.

### md:member(7, \[1, 8, 5, 7, 2\])

Yes.

### md:member(7, \[8, 5, 7, 2\])

Yes.

### md:in(8, \[1, 8, 5, 7, 2\])

Yes.

### md:member(8, \[1, 8, 5, 7, 2\])

Yes.

### md:member(8, \[8, 5, 7, 2\])

Yes.

### md:in(1, \[1, 8, 5, 7, 4\])

Yes.

### md:list(\[1, 8, 5, 7, 4\])

Yes.

### md:member(1, \[1, 8, 5, 7, 4\])

Yes.

### md:member(1, \[8, 5, 7, 4\])

No.

### md:in(2, \[1, 8, 5, 7, 4\])

No.

### md:member(2, \[1, 8, 5, 7, 4\])

No.

### md:member(2, \[8, 5, 7, 4\])

No.

### md:in(8, \[9, 11, 8, 10, 2\])

Yes.

### md:list(\[9, 11, 8, 10, 2\])

Yes.

### md:member(8, \[9, 11, 8, 10, 2\])

Yes.

### md:in(3, \[1, 8, 5, 7, 4\])

No.

### md:member(3, \[1, 8, 5, 7, 4\])

No.

### md:member(3, \[8, 5, 7, 4\])

No.

### md:in(9, \[9, 11, 8, 10, 2\])

Yes.

### md:member(9, \[9, 11, 8, 10, 2\])

Yes.

### md:in(4, \[1, 8, 5, 7, 4\])

Yes.

### md:member(4, \[1, 8, 5, 7, 4\])

Yes.

### md:member(4, \[8, 5, 7, 4\])

Yes.

### md:in(5, \[1, 8, 5, 7, 4\])

Yes.

### md:member(5, \[1, 8, 5, 7, 4\])

Yes.

### md:member(5, \[8, 5, 7, 4\])

Yes.

### md:in(6, \[1, 8, 5, 7, 4\])

No.

### md:member(6, \[1, 8, 5, 7, 4\])

No.

### md:member(6, \[8, 5, 7, 4\])

No.

### md:in(12, \[9, 11, 8, 10, 2\])

No.

### md:member(12, \[9, 11, 8, 10, 2\])

No.

### md:in(0, \[1, -3, -2, -6, 0\])

Yes.

### md:list(\[1, -3, -2, -6, 0\])

Yes.

### md:member(0, \[1, -3, -2, -6, 0\])

Yes.

### md:in(7, \[1, 8, 5, 7, 4\])

Yes.

### md:member(7, \[1, 8, 5, 7, 4\])

Yes.

### md:member(7, \[8, 5, 7, 4\])

Yes.

### md:in(8, \[1, 8, 5, 7, 4\])

Yes.

### md:member(8, \[1, 8, 5, 7, 4\])

Yes.

### md:member(8, \[8, 5, 7, 4\])

Yes.

### md:in(1, \[1, 8, 6, 2, 7\])

Yes.

### md:list(\[1, 8, 6, 2, 7\])

Yes.

### md:member(1, \[1, 8, 6, 2, 7\])

Yes.

### md:member(1, \[8, 6, 2, 7\])

No.

### md:in(2, \[1, 8, 6, 2, 7\])

Yes.

### md:member(2, \[1, 8, 6, 2, 7\])

Yes.

### md:member(2, \[8, 6, 2, 7\])

Yes.

### md:in(3, \[1, 8, 6, 2, 7\])

No.

### md:member(3, \[1, 8, 6, 2, 7\])

No.

### md:member(3, \[8, 6, 2, 7\])

No.

### md:in(9, \[12, 6, 9, 10, 2\])

Yes.

### md:list(\[12, 6, 9, 10, 2\])

Yes.

### md:member(9, \[12, 6, 9, 10, 2\])

Yes.

### md:in(4, \[1, 8, 6, 2, 7\])

No.

### md:member(4, \[1, 8, 6, 2, 7\])

No.

### md:member(4, \[8, 6, 2, 7\])

No.

### md:in(10, \[12, 6, 9, 10, 2\])

Yes.

### md:member(10, \[12, 6, 9, 10, 2\])

Yes.

### md:in(5, \[1, 8, 6, 2, 7\])

No.

### md:member(5, \[1, 8, 6, 2, 7\])

No.

### md:member(5, \[8, 6, 2, 7\])

No.

### md:in(11, \[12, 6, 9, 10, 2\])

No.

### md:member(11, \[12, 6, 9, 10, 2\])

No.

### md:member(11, \[6, 9, 10, 2\])

No.

### md:in(1, \[-2, 2, -3, -6, 0\])

No.

### md:list(\[-2, 2, -3, -6, 0\])

Yes.

### md:member(1, \[-2, 2, -3, -6, 0\])

No.

### md:member(1, \[2, -3, -6, 0\])

No.

### md:join(\[`all([1, 8, 6, 2, 7])`, `one(5)`\], ?Q)

- md:join(\[`all([1, 8, 6, 2, 7])`, `one(5)`\], \[1, 8, 6, 2, 7, 5\])

### md:append(\[1, 8, 6, 2, 7\], \[5\], ?T18)

- md:append(\[1, 8, 6, 2, 7\], \[5\], \[1, 8, 6, 2, 7, 5\])

### md:append(\[8, 6, 2, 7\], \[5\], ?U18)

- md:append(\[8, 6, 2, 7\], \[5\], \[8, 6, 2, 7, 5\])

### md:in(6, \[1, 8, 6, 2, 7\])

Yes.

### md:member(6, \[1, 8, 6, 2, 7\])

Yes.

### md:member(6, \[8, 6, 2, 7\])

Yes.

### md:in(7, \[1, 8, 6, 2, 7\])

Yes.

### md:member(7, \[1, 8, 6, 2, 7\])

Yes.

### md:member(7, \[8, 6, 2, 7\])

Yes.

### md:in(8, \[1, 8, 6, 2, 7\])

Yes.

### md:member(8, \[1, 8, 6, 2, 7\])

Yes.

### md:member(8, \[8, 6, 2, 7\])

Yes.

### md:in(1, \[1, 8, 6, 3, 7\])

Yes.

### md:list(\[1, 8, 6, 3, 7\])

Yes.

### md:member(1, \[1, 8, 6, 3, 7\])

Yes.

### md:member(1, \[8, 6, 3, 7\])

No.

### md:member(1, \[6, 3, 7\])

No.

### md:in(2, \[1, 8, 6, 3, 7\])

No.

### md:member(2, \[1, 8, 6, 3, 7\])

No.

### md:member(2, \[8, 6, 3, 7\])

No.

### md:member(2, \[6, 3, 7\])

No.

### md:in(8, \[12, 7, 9, 10, 2\])

No.

### md:list(\[12, 7, 9, 10, 2\])

Yes.

### md:member(8, \[12, 7, 9, 10, 2\])

No.

### md:member(8, \[7, 9, 10, 2\])

No.

### md:in(4, \[-2, 1, -3, -6, 0\])

No.

### md:list(\[-2, 1, -3, -6, 0\])

Yes.

### md:member(4, \[-2, 1, -3, -6, 0\])

No.

### md:member(4, \[1, -3, -6, 0\])

No.

### md:member(4, \[-3, -6, 0\])

No.

### md:member(4, \[-6, 0\])

No.

### md:join(\[`all([1, 8, 6, 3, 7])`, `one(2)`\], ?Q)

- md:join(\[`all([1, 8, 6, 3, 7])`, `one(2)`\], \[1, 8, 6, 3, 7, 2\])

### md:append(\[1, 8, 6, 3, 7\], \[2\], ?V18)

- md:append(\[1, 8, 6, 3, 7\], \[2\], \[1, 8, 6, 3, 7, 2\])

### md:append(\[8, 6, 3, 7\], \[2\], ?W18)

- md:append(\[8, 6, 3, 7\], \[2\], \[8, 6, 3, 7, 2\])

### md:append(\[6, 3, 7\], \[2\], ?X18)

- md:append(\[6, 3, 7\], \[2\], \[6, 3, 7, 2\])

### md:in(3, \[1, 8, 6, 3, 7\])

Yes.

### md:member(3, \[1, 8, 6, 3, 7\])

Yes.

### md:member(3, \[8, 6, 3, 7\])

Yes.

### md:member(3, \[6, 3, 7\])

Yes.

### md:in(4, \[1, 8, 6, 3, 7\])

No.

### md:member(4, \[1, 8, 6, 3, 7\])

No.

### md:member(4, \[8, 6, 3, 7\])

No.

### md:member(4, \[6, 3, 7\])

No.

### md:in(10, \[12, 7, 9, 10, 2\])

Yes.

### md:member(10, \[12, 7, 9, 10, 2\])

Yes.

### md:in(5, \[1, 8, 6, 3, 7\])

No.

### md:member(5, \[1, 8, 6, 3, 7\])

No.

### md:member(5, \[8, 6, 3, 7\])

No.

### md:member(5, \[6, 3, 7\])

No.

### md:in(11, \[12, 7, 9, 10, 2\])

No.

### md:member(11, \[12, 7, 9, 10, 2\])

No.

### md:member(11, \[7, 9, 10, 2\])

No.

### md:in(1, \[-2, 1, -3, -6, 0\])

Yes.

### md:member(1, \[-2, 1, -3, -6, 0\])

Yes.

### md:member(1, \[1, -3, -6, 0\])

Yes.

### md:in(6, \[1, 8, 6, 3, 7\])

Yes.

### md:member(6, \[1, 8, 6, 3, 7\])

Yes.

### md:member(6, \[8, 6, 3, 7\])

Yes.

### md:member(6, \[6, 3, 7\])

Yes.

### md:in(7, \[1, 8, 6, 3, 7\])

Yes.

### md:member(7, \[1, 8, 6, 3, 7\])

Yes.

### md:member(7, \[8, 6, 3, 7\])

Yes.

### md:member(7, \[6, 3, 7\])

Yes.

### md:in(8, \[1, 8, 6, 3, 7\])

Yes.

### md:member(8, \[1, 8, 6, 3, 7\])

Yes.

### md:member(8, \[8, 6, 3, 7\])

Yes.

### md:member(8, \[6, 3, 7\])

No.

### md:in(1, \[1, 3, 5, 7, 2, 4\])

Yes.

### md:list(\[1, 3, 5, 7, 2, 4\])

Yes.

### md:member(1, \[1, 3, 5, 7, 2, 4\])

Yes.

### md:member(1, \[3, 5, 7, 2, 4\])

No.

### md:in(2, \[1, 3, 5, 7, 2, 4\])

Yes.

### md:member(2, \[1, 3, 5, 7, 2, 4\])

Yes.

### md:member(2, \[3, 5, 7, 2, 4\])

Yes.

### md:in(3, \[1, 3, 5, 7, 2, 4\])

Yes.

### md:member(3, \[1, 3, 5, 7, 2, 4\])

Yes.

### md:member(3, \[3, 5, 7, 2, 4\])

Yes.

### md:in(4, \[1, 3, 5, 7, 2, 4\])

Yes.

### md:member(4, \[1, 3, 5, 7, 2, 4\])

Yes.

### md:member(4, \[3, 5, 7, 2, 4\])

Yes.

### md:in(5, \[1, 3, 5, 7, 2, 4\])

Yes.

### md:member(5, \[1, 3, 5, 7, 2, 4\])

Yes.

### md:member(5, \[3, 5, 7, 2, 4\])

Yes.

### md:in(6, \[1, 3, 5, 7, 2, 4\])

No.

### md:member(6, \[1, 3, 5, 7, 2, 4\])

No.

### md:member(6, \[3, 5, 7, 2, 4\])

No.

### md:in(13, \[10, 7, 11, 8, 5, 2\])

No.

### md:list(\[10, 7, 11, 8, 5, 2\])

Yes.

### md:member(13, \[10, 7, 11, 8, 5, 2\])

No.

### md:member(13, \[7, 11, 8, 5, 2\])

No.

### md:in(1, \[2, 3, -3, -2, -1, 0\])

No.

### md:list(\[2, 3, -3, -2, -1, 0\])

Yes.

### md:member(1, \[2, 3, -3, -2, -1, 0\])

No.

### md:member(1, \[3, -3, -2, -1, 0\])

No.

### md:join(\[`all([1, 3, 5, 7, 2, 4])`, `one(6)`\], ?Q)

- md:join(\[`all([1, 3, 5, 7, 2, 4])`, `one(6)`\], \[1, 3, 5, 7, 2, 4, 6\])

### md:append(\[1, 3, 5, 7, 2, 4\], \[6\], ?Y18)

- md:append(\[1, 3, 5, 7, 2, 4\], \[6\], \[1, 3, 5, 7, 2, 4, 6\])

### md:append(\[3, 5, 7, 2, 4\], \[6\], ?Z18)

- md:append(\[3, 5, 7, 2, 4\], \[6\], \[3, 5, 7, 2, 4, 6\])

### md:append(\[5, 7, 2, 4\], \[6\], ?A19)

- md:append(\[5, 7, 2, 4\], \[6\], \[5, 7, 2, 4, 6\])

### md:append(\[7, 2, 4\], \[6\], ?B19)

- md:append(\[7, 2, 4\], \[6\], \[7, 2, 4, 6\])

### md:append(\[2, 4\], \[6\], ?C19)

- md:append(\[2, 4\], \[6\], \[2, 4, 6\])

### md:in(7, \[1, 3, 5, 7, 2, 4\])

Yes.

### md:member(7, \[1, 3, 5, 7, 2, 4\])

Yes.

### md:member(7, \[3, 5, 7, 2, 4\])

Yes.

### md:in(8, \[1, 3, 5, 7, 2, 4\])

No.

### md:member(8, \[1, 3, 5, 7, 2, 4\])

No.

### md:member(8, \[3, 5, 7, 2, 4\])

No.

### md:in(15, \[10, 7, 11, 8, 5, 2\])

No.

### md:member(15, \[10, 7, 11, 8, 5, 2\])

No.

### md:member(15, \[7, 11, 8, 5, 2\])

No.

### md:member(15, \[11, 8, 5, 2\])

No.

### md:member(15, \[8, 5, 2\])

No.

### md:member(15, \[5, 2\])

No.

### md:member(15, \[2\])

No.

### md:member(15, "\[\]")

No.

### md:in(-1, \[2, 3, -3, -2, -1, 0\])

Yes.

### md:member(-1, \[2, 3, -3, -2, -1, 0\])

Yes.

### md:member(-1, \[3, -3, -2, -1, 0\])

Yes.

### md:member(-1, \[-3, -2, -1, 0\])

Yes.

### md:in(1, \[1, 3, 5, 8, 2, 4\])

Yes.

### md:list(\[1, 3, 5, 8, 2, 4\])

Yes.

### md:member(1, \[1, 3, 5, 8, 2, 4\])

Yes.

### md:member(1, \[3, 5, 8, 2, 4\])

No.

### md:in(2, \[1, 3, 5, 8, 2, 4\])

Yes.

### md:member(2, \[1, 3, 5, 8, 2, 4\])

Yes.

### md:member(2, \[3, 5, 8, 2, 4\])

Yes.

### md:in(3, \[1, 3, 5, 8, 2, 4\])

Yes.

### md:member(3, \[1, 3, 5, 8, 2, 4\])

Yes.

### md:member(3, \[3, 5, 8, 2, 4\])

Yes.

### md:in(4, \[1, 3, 5, 8, 2, 4\])

Yes.

### md:member(4, \[1, 3, 5, 8, 2, 4\])

Yes.

### md:member(4, \[3, 5, 8, 2, 4\])

Yes.

### md:in(5, \[1, 3, 5, 8, 2, 4\])

Yes.

### md:member(5, \[1, 3, 5, 8, 2, 4\])

Yes.

### md:member(5, \[3, 5, 8, 2, 4\])

Yes.

### md:in(6, \[1, 3, 5, 8, 2, 4\])

No.

### md:member(6, \[1, 3, 5, 8, 2, 4\])

No.

### md:member(6, \[3, 5, 8, 2, 4\])

No.

### md:in(13, \[10, 7, 12, 8, 5, 2\])

No.

### md:list(\[10, 7, 12, 8, 5, 2\])

Yes.

### md:member(13, \[10, 7, 12, 8, 5, 2\])

No.

### md:in(1, \[2, 3, -4, -2, -1, 0\])

No.

### md:list(\[2, 3, -4, -2, -1, 0\])

Yes.

### md:member(1, \[2, 3, -4, -2, -1, 0\])

No.

### md:member(1, \[3, -4, -2, -1, 0\])

No.

### md:join(\[`all([1, 3, 5, 8, 2, 4])`, `one(6)`\], ?Q)

- md:join(\[`all([1, 3, 5, 8, 2, 4])`, `one(6)`\], \[1, 3, 5, 8, 2, 4, 6\])

### md:append(\[1, 3, 5, 8, 2, 4\], \[6\], ?D19)

- md:append(\[1, 3, 5, 8, 2, 4\], \[6\], \[1, 3, 5, 8, 2, 4, 6\])

### md:append(\[3, 5, 8, 2, 4\], \[6\], ?E19)

- md:append(\[3, 5, 8, 2, 4\], \[6\], \[3, 5, 8, 2, 4, 6\])

### md:append(\[5, 8, 2, 4\], \[6\], ?F19)

- md:append(\[5, 8, 2, 4\], \[6\], \[5, 8, 2, 4, 6\])

### md:append(\[8, 2, 4\], \[6\], ?G19)

- md:append(\[8, 2, 4\], \[6\], \[8, 2, 4, 6\])

### md:in(7, \[1, 3, 5, 8, 2, 4\])

No.

### md:member(7, \[1, 3, 5, 8, 2, 4\])

No.

### md:member(7, \[3, 5, 8, 2, 4\])

No.

### md:in(14, \[10, 7, 12, 8, 5, 2\])

No.

### md:member(14, \[10, 7, 12, 8, 5, 2\])

No.

### md:member(14, \[7, 12, 8, 5, 2\])

No.

### md:member(14, \[12, 8, 5, 2\])

No.

### md:in(0, \[2, 3, -4, -2, -1, 0\])

Yes.

### md:member(0, \[2, 3, -4, -2, -1, 0\])

Yes.

### md:member(0, \[3, -4, -2, -1, 0\])

Yes.

### md:member(0, \[-4, -2, -1, 0\])

Yes.

### md:in(8, \[1, 3, 5, 8, 2, 4\])

Yes.

### md:member(8, \[1, 3, 5, 8, 2, 4\])

Yes.

### md:member(8, \[3, 5, 8, 2, 4\])

Yes.

### md:in(1, \[1, 3, 6, 2, 7, 5\])

Yes.

### md:list(\[1, 3, 6, 2, 7, 5\])

Yes.

### md:member(1, \[1, 3, 6, 2, 7, 5\])

Yes.

### md:member(1, \[3, 6, 2, 7, 5\])

No.

### md:member(1, \[6, 2, 7, 5\])

No.

### md:member(1, \[2, 7, 5\])

No.

### md:in(2, \[1, 3, 6, 2, 7, 5\])

Yes.

### md:member(2, \[1, 3, 6, 2, 7, 5\])

Yes.

### md:member(2, \[3, 6, 2, 7, 5\])

Yes.

### md:member(2, \[6, 2, 7, 5\])

Yes.

### md:member(2, \[2, 7, 5\])

Yes.

### md:in(3, \[1, 3, 6, 2, 7, 5\])

Yes.

### md:member(3, \[1, 3, 6, 2, 7, 5\])

Yes.

### md:member(3, \[3, 6, 2, 7, 5\])

Yes.

### md:member(3, \[6, 2, 7, 5\])

No.

### md:member(3, \[2, 7, 5\])

No.

### md:in(4, \[1, 3, 6, 2, 7, 5\])

No.

### md:member(4, \[1, 3, 6, 2, 7, 5\])

No.

### md:member(4, \[3, 6, 2, 7, 5\])

No.

### md:member(4, \[6, 2, 7, 5\])

No.

### md:member(4, \[2, 7, 5\])

No.

### md:in(11, \[11, 12, 6, 9, 5, 2\])

Yes.

### md:list(\[11, 12, 6, 9, 5, 2\])

Yes.

### md:member(11, \[11, 12, 6, 9, 5, 2\])

Yes.

### md:in(5, \[1, 3, 6, 2, 7, 5\])

Yes.

### md:member(5, \[1, 3, 6, 2, 7, 5\])

Yes.

### md:member(5, \[3, 6, 2, 7, 5\])

Yes.

### md:member(5, \[6, 2, 7, 5\])

Yes.

### md:member(5, \[2, 7, 5\])

Yes.

### md:in(6, \[1, 3, 6, 2, 7, 5\])

Yes.

### md:member(6, \[1, 3, 6, 2, 7, 5\])

Yes.

### md:member(6, \[3, 6, 2, 7, 5\])

Yes.

### md:member(6, \[6, 2, 7, 5\])

Yes.

### md:member(6, \[2, 7, 5\])

No.

### md:in(7, \[1, 3, 6, 2, 7, 5\])

Yes.

### md:member(7, \[1, 3, 6, 2, 7, 5\])

Yes.

### md:member(7, \[3, 6, 2, 7, 5\])

Yes.

### md:member(7, \[6, 2, 7, 5\])

Yes.

### md:member(7, \[2, 7, 5\])

Yes.

### md:in(8, \[1, 3, 6, 2, 7, 5\])

No.

### md:member(8, \[1, 3, 6, 2, 7, 5\])

No.

### md:member(8, \[3, 6, 2, 7, 5\])

No.

### md:member(8, \[6, 2, 7, 5\])

No.

### md:member(8, \[2, 7, 5\])

No.

### md:in(15, \[11, 12, 6, 9, 5, 2\])

No.

### md:member(15, \[11, 12, 6, 9, 5, 2\])

No.

### md:member(15, \[12, 6, 9, 5, 2\])

No.

### md:member(15, \[6, 9, 5, 2\])

No.

### md:member(15, \[9, 5, 2\])

No.

### md:in(-1, \[1, -2, 2, -3, -1, 0\])

Yes.

### md:list(\[1, -2, 2, -3, -1, 0\])

Yes.

### md:member(-1, \[1, -2, 2, -3, -1, 0\])

Yes.

### md:member(-1, \[-2, 2, -3, -1, 0\])

Yes.

### md:member(-1, \[2, -3, -1, 0\])

Yes.

### md:in(1, \[1, 3, 6, 8, 2, 4\])

Yes.

### md:list(\[1, 3, 6, 8, 2, 4\])

Yes.

### md:member(1, \[1, 3, 6, 8, 2, 4\])

Yes.

### md:member(1, \[3, 6, 8, 2, 4\])

No.

### md:in(2, \[1, 3, 6, 8, 2, 4\])

Yes.

### md:member(2, \[1, 3, 6, 8, 2, 4\])

Yes.

### md:member(2, \[3, 6, 8, 2, 4\])

Yes.

### md:in(3, \[1, 3, 6, 8, 2, 4\])

Yes.

### md:member(3, \[1, 3, 6, 8, 2, 4\])

Yes.

### md:member(3, \[3, 6, 8, 2, 4\])

Yes.

### md:in(4, \[1, 3, 6, 8, 2, 4\])

Yes.

### md:member(4, \[1, 3, 6, 8, 2, 4\])

Yes.

### md:member(4, \[3, 6, 8, 2, 4\])

Yes.

### md:in(5, \[1, 3, 6, 8, 2, 4\])

No.

### md:member(5, \[1, 3, 6, 8, 2, 4\])

No.

### md:member(5, \[3, 6, 8, 2, 4\])

No.

### md:in(12, \[10, 7, 12, 9, 5, 2\])

Yes.

### md:list(\[10, 7, 12, 9, 5, 2\])

Yes.

### md:member(12, \[10, 7, 12, 9, 5, 2\])

Yes.

### md:member(12, \[7, 12, 9, 5, 2\])

Yes.

### md:in(6, \[1, 3, 6, 8, 2, 4\])

Yes.

### md:member(6, \[1, 3, 6, 8, 2, 4\])

Yes.

### md:member(6, \[3, 6, 8, 2, 4\])

Yes.

### md:in(7, \[1, 3, 6, 8, 2, 4\])

No.

### md:member(7, \[1, 3, 6, 8, 2, 4\])

No.

### md:member(7, \[3, 6, 8, 2, 4\])

No.

### md:in(14, \[10, 7, 12, 9, 5, 2\])

No.

### md:member(14, \[10, 7, 12, 9, 5, 2\])

No.

### md:member(14, \[7, 12, 9, 5, 2\])

No.

### md:member(14, \[12, 9, 5, 2\])

No.

### md:in(0, \[2, 3, -4, -3, -1, 0\])

Yes.

### md:list(\[2, 3, -4, -3, -1, 0\])

Yes.

### md:member(0, \[2, 3, -4, -3, -1, 0\])

Yes.

### md:member(0, \[3, -4, -3, -1, 0\])

Yes.

### md:in(8, \[1, 3, 6, 8, 2, 4\])

Yes.

### md:member(8, \[1, 3, 6, 8, 2, 4\])

Yes.

### md:member(8, \[3, 6, 8, 2, 4\])

Yes.

### md:in(1, \[1, 3, 6, 8, 2, 5\])

Yes.

### md:list(\[1, 3, 6, 8, 2, 5\])

Yes.

### md:member(1, \[1, 3, 6, 8, 2, 5\])

Yes.

### md:member(1, \[3, 6, 8, 2, 5\])

No.

### md:member(1, \[6, 8, 2, 5\])

No.

### md:in(2, \[1, 3, 6, 8, 2, 5\])

Yes.

### md:member(2, \[1, 3, 6, 8, 2, 5\])

Yes.

### md:member(2, \[3, 6, 8, 2, 5\])

Yes.

### md:member(2, \[6, 8, 2, 5\])

Yes.

### md:in(3, \[1, 3, 6, 8, 2, 5\])

Yes.

### md:member(3, \[1, 3, 6, 8, 2, 5\])

Yes.

### md:member(3, \[3, 6, 8, 2, 5\])

Yes.

### md:member(3, \[6, 8, 2, 5\])

No.

### md:in(4, \[1, 3, 6, 8, 2, 5\])

No.

### md:member(4, \[1, 3, 6, 8, 2, 5\])

No.

### md:member(4, \[3, 6, 8, 2, 5\])

No.

### md:member(4, \[6, 8, 2, 5\])

No.

### md:in(11, \[11, 7, 12, 9, 5, 2\])

Yes.

### md:list(\[11, 7, 12, 9, 5, 2\])

Yes.

### md:member(11, \[11, 7, 12, 9, 5, 2\])

Yes.

### md:in(5, \[1, 3, 6, 8, 2, 5\])

Yes.

### md:member(5, \[1, 3, 6, 8, 2, 5\])

Yes.

### md:member(5, \[3, 6, 8, 2, 5\])

Yes.

### md:member(5, \[6, 8, 2, 5\])

Yes.

### md:in(6, \[1, 3, 6, 8, 2, 5\])

Yes.

### md:member(6, \[1, 3, 6, 8, 2, 5\])

Yes.

### md:member(6, \[3, 6, 8, 2, 5\])

Yes.

### md:member(6, \[6, 8, 2, 5\])

Yes.

### md:in(7, \[1, 3, 6, 8, 2, 5\])

No.

### md:member(7, \[1, 3, 6, 8, 2, 5\])

No.

### md:member(7, \[3, 6, 8, 2, 5\])

No.

### md:member(7, \[6, 8, 2, 5\])

No.

### md:in(14, \[11, 7, 12, 9, 5, 2\])

No.

### md:member(14, \[11, 7, 12, 9, 5, 2\])

No.

### md:in(0, \[1, 3, -4, -3, -1, 0\])

Yes.

### md:list(\[1, 3, -4, -3, -1, 0\])

Yes.

### md:member(0, \[1, 3, -4, -3, -1, 0\])

Yes.

### md:in(8, \[1, 3, 6, 8, 2, 5\])

Yes.

### md:member(8, \[1, 3, 6, 8, 2, 5\])

Yes.

### md:member(8, \[3, 6, 8, 2, 5\])

Yes.

### md:member(8, \[6, 8, 2, 5\])

Yes.

### md:in(1, \[1, 3, 7, 2, 4, 8\])

Yes.

### md:list(\[1, 3, 7, 2, 4, 8\])

Yes.

### md:member(1, \[1, 3, 7, 2, 4, 8\])

Yes.

### md:member(1, \[3, 7, 2, 4, 8\])

No.

### md:member(1, \[7, 2, 4, 8\])

No.

### md:member(1, \[2, 4, 8\])

No.

### md:in(2, \[1, 3, 7, 2, 4, 8\])

Yes.

### md:member(2, \[1, 3, 7, 2, 4, 8\])

Yes.

### md:member(2, \[3, 7, 2, 4, 8\])

Yes.

### md:member(2, \[7, 2, 4, 8\])

Yes.

### md:member(2, \[2, 4, 8\])

Yes.

### md:in(3, \[1, 3, 7, 2, 4, 8\])

Yes.

### md:member(3, \[1, 3, 7, 2, 4, 8\])

Yes.

### md:member(3, \[3, 7, 2, 4, 8\])

Yes.

### md:member(3, \[7, 2, 4, 8\])

No.

### md:member(3, \[2, 4, 8\])

No.

### md:in(4, \[1, 3, 7, 2, 4, 8\])

Yes.

### md:member(4, \[1, 3, 7, 2, 4, 8\])

Yes.

### md:member(4, \[3, 7, 2, 4, 8\])

Yes.

### md:member(4, \[7, 2, 4, 8\])

Yes.

### md:member(4, \[2, 4, 8\])

Yes.

### md:in(5, \[1, 3, 7, 2, 4, 8\])

No.

### md:member(5, \[1, 3, 7, 2, 4, 8\])

No.

### md:member(5, \[3, 7, 2, 4, 8\])

No.

### md:member(5, \[7, 2, 4, 8\])

No.

### md:member(5, \[2, 4, 8\])

No.

### md:in(12, \[14, 9, 6, 10, 5, 2\])

No.

### md:list(\[14, 9, 6, 10, 5, 2\])

Yes.

### md:member(12, \[14, 9, 6, 10, 5, 2\])

No.

### md:in(2, \[-2, 1, 2, -4, -1, 0\])

Yes.

### md:list(\[-2, 1, 2, -4, -1, 0\])

Yes.

### md:member(2, \[-2, 1, 2, -4, -1, 0\])

Yes.

### md:member(2, \[1, 2, -4, -1, 0\])

Yes.

### md:member(2, \[2, -4, -1, 0\])

Yes.

### md:in(6, \[1, 3, 7, 2, 4, 8\])

No.

### md:member(6, \[1, 3, 7, 2, 4, 8\])

No.

### md:member(6, \[3, 7, 2, 4, 8\])

No.

### md:member(6, \[7, 2, 4, 8\])

No.

### md:member(6, \[2, 4, 8\])

No.

### md:in(13, \[14, 9, 6, 10, 5, 2\])

No.

### md:member(13, \[14, 9, 6, 10, 5, 2\])

No.

### md:member(13, \[9, 6, 10, 5, 2\])

No.

### md:in(1, \[-2, 1, 2, -4, -1, 0\])

Yes.

### md:member(1, \[-2, 1, 2, -4, -1, 0\])

Yes.

### md:in(7, \[1, 3, 7, 2, 4, 8\])

Yes.

### md:member(7, \[1, 3, 7, 2, 4, 8\])

Yes.

### md:member(7, \[3, 7, 2, 4, 8\])

Yes.

### md:member(7, \[7, 2, 4, 8\])

Yes.

### md:member(7, \[2, 4, 8\])

No.

### md:in(8, \[1, 3, 7, 2, 4, 8\])

Yes.

### md:member(8, \[1, 3, 7, 2, 4, 8\])

Yes.

### md:member(8, \[3, 7, 2, 4, 8\])

Yes.

### md:member(8, \[7, 2, 4, 8\])

Yes.

### md:member(8, \[2, 4, 8\])

Yes.

### md:in(1, \[1, 3, 7, 2, 8, 5\])

Yes.

### md:list(\[1, 3, 7, 2, 8, 5\])

Yes.

### md:member(1, \[1, 3, 7, 2, 8, 5\])

Yes.

### md:member(1, \[3, 7, 2, 8, 5\])

No.

### md:member(1, \[7, 2, 8, 5\])

No.

### md:member(1, \[2, 8, 5\])

No.

### md:in(2, \[1, 3, 7, 2, 8, 5\])

Yes.

### md:member(2, \[1, 3, 7, 2, 8, 5\])

Yes.

### md:member(2, \[3, 7, 2, 8, 5\])

Yes.

### md:member(2, \[7, 2, 8, 5\])

Yes.

### md:member(2, \[2, 8, 5\])

Yes.

### md:in(3, \[1, 3, 7, 2, 8, 5\])

Yes.

### md:member(3, \[1, 3, 7, 2, 8, 5\])

Yes.

### md:member(3, \[3, 7, 2, 8, 5\])

Yes.

### md:member(3, \[7, 2, 8, 5\])

No.

### md:member(3, \[2, 8, 5\])

No.

### md:in(4, \[1, 3, 7, 2, 8, 5\])

No.

### md:member(4, \[1, 3, 7, 2, 8, 5\])

No.

### md:member(4, \[3, 7, 2, 8, 5\])

No.

### md:member(4, \[7, 2, 8, 5\])

No.

### md:member(4, \[2, 8, 5\])

No.

### md:in(11, \[11, 13, 6, 10, 5, 2\])

Yes.

### md:list(\[11, 13, 6, 10, 5, 2\])

Yes.

### md:member(11, \[11, 13, 6, 10, 5, 2\])

Yes.

### md:in(5, \[1, 3, 7, 2, 8, 5\])

Yes.

### md:member(5, \[1, 3, 7, 2, 8, 5\])

Yes.

### md:member(5, \[3, 7, 2, 8, 5\])

Yes.

### md:member(5, \[7, 2, 8, 5\])

Yes.

### md:member(5, \[2, 8, 5\])

Yes.

### md:in(6, \[1, 3, 7, 2, 8, 5\])

No.

### md:member(6, \[1, 3, 7, 2, 8, 5\])

No.

### md:member(6, \[3, 7, 2, 8, 5\])

No.

### md:member(6, \[7, 2, 8, 5\])

No.

### md:member(6, \[2, 8, 5\])

No.

### md:in(13, \[11, 13, 6, 10, 5, 2\])

Yes.

### md:member(13, \[11, 13, 6, 10, 5, 2\])

Yes.

### md:member(13, \[13, 6, 10, 5, 2\])

Yes.

### md:in(7, \[1, 3, 7, 2, 8, 5\])

Yes.

### md:member(7, \[1, 3, 7, 2, 8, 5\])

Yes.

### md:member(7, \[3, 7, 2, 8, 5\])

Yes.

### md:member(7, \[7, 2, 8, 5\])

Yes.

### md:member(7, \[2, 8, 5\])

No.

### md:in(8, \[1, 3, 7, 2, 8, 5\])

Yes.

### md:member(8, \[1, 3, 7, 2, 8, 5\])

Yes.

### md:member(8, \[3, 7, 2, 8, 5\])

Yes.

### md:member(8, \[7, 2, 8, 5\])

Yes.

### md:member(8, \[2, 8, 5\])

Yes.

### md:in(1, \[1, 3, 8, 6, 4, 2\])

Yes.

### md:list(\[1, 3, 8, 6, 4, 2\])

Yes.

### md:member(1, \[1, 3, 8, 6, 4, 2\])

Yes.

### md:member(1, \[3, 8, 6, 4, 2\])

No.

### md:member(1, \[8, 6, 4, 2\])

No.

### md:in(2, \[1, 3, 8, 6, 4, 2\])

Yes.

### md:member(2, \[1, 3, 8, 6, 4, 2\])

Yes.

### md:member(2, \[3, 8, 6, 4, 2\])

Yes.

### md:member(2, \[8, 6, 4, 2\])

Yes.

### md:in(3, \[1, 3, 8, 6, 4, 2\])

Yes.

### md:member(3, \[1, 3, 8, 6, 4, 2\])

Yes.

### md:member(3, \[3, 8, 6, 4, 2\])

Yes.

### md:member(3, \[8, 6, 4, 2\])

No.

### md:in(4, \[1, 3, 8, 6, 4, 2\])

Yes.

### md:member(4, \[1, 3, 8, 6, 4, 2\])

Yes.

### md:member(4, \[3, 8, 6, 4, 2\])

Yes.

### md:member(4, \[8, 6, 4, 2\])

Yes.

### md:in(5, \[1, 3, 8, 6, 4, 2\])

No.

### md:member(5, \[1, 3, 8, 6, 4, 2\])

No.

### md:member(5, \[3, 8, 6, 4, 2\])

No.

### md:member(5, \[8, 6, 4, 2\])

No.

### md:in(12, \[8, 9, 10, 11, 5, 2\])

No.

### md:list(\[8, 9, 10, 11, 5, 2\])

Yes.

### md:member(12, \[8, 9, 10, 11, 5, 2\])

No.

### md:member(12, \[9, 10, 11, 5, 2\])

No.

### md:in(2, \[4, 1, -2, -5, -1, 0\])

No.

### md:list(\[4, 1, -2, -5, -1, 0\])

Yes.

### md:member(2, \[4, 1, -2, -5, -1, 0\])

No.

### md:member(2, \[1, -2, -5, -1, 0\])

No.

### md:member(2, \[-2, -5, -1, 0\])

No.

### md:join(\[`all([1, 3, 8, 6, 4, 2])`, `one(5)`\], ?Q)

- md:join(\[`all([1, 3, 8, 6, 4, 2])`, `one(5)`\], \[1, 3, 8, 6, 4, 2, 5\])

### md:append(\[1, 3, 8, 6, 4, 2\], \[5\], ?H19)

- md:append(\[1, 3, 8, 6, 4, 2\], \[5\], \[1, 3, 8, 6, 4, 2, 5\])

### md:append(\[3, 8, 6, 4, 2\], \[5\], ?I19)

- md:append(\[3, 8, 6, 4, 2\], \[5\], \[3, 8, 6, 4, 2, 5\])

### md:append(\[8, 6, 4, 2\], \[5\], ?J19)

- md:append(\[8, 6, 4, 2\], \[5\], \[8, 6, 4, 2, 5\])

### md:append(\[6, 4, 2\], \[5\], ?K19)

- md:append(\[6, 4, 2\], \[5\], \[6, 4, 2, 5\])

### md:in(6, \[1, 3, 8, 6, 4, 2\])

Yes.

### md:member(6, \[1, 3, 8, 6, 4, 2\])

Yes.

### md:member(6, \[3, 8, 6, 4, 2\])

Yes.

### md:member(6, \[8, 6, 4, 2\])

Yes.

### md:in(7, \[1, 3, 8, 6, 4, 2\])

No.

### md:member(7, \[1, 3, 8, 6, 4, 2\])

No.

### md:member(7, \[3, 8, 6, 4, 2\])

No.

### md:member(7, \[8, 6, 4, 2\])

No.

### md:in(14, \[8, 9, 10, 11, 5, 2\])

No.

### md:member(14, \[8, 9, 10, 11, 5, 2\])

No.

### md:member(14, \[9, 10, 11, 5, 2\])

No.

### md:member(14, \[10, 11, 5, 2\])

No.

### md:member(14, \[11, 5, 2\])

No.

### md:in(0, \[4, 1, -2, -5, -1, 0\])

Yes.

### md:member(0, \[4, 1, -2, -5, -1, 0\])

Yes.

### md:member(0, \[1, -2, -5, -1, 0\])

Yes.

### md:member(0, \[-2, -5, -1, 0\])

Yes.

### md:in(8, \[1, 3, 8, 6, 4, 2\])

Yes.

### md:member(8, \[1, 3, 8, 6, 4, 2\])

Yes.

### md:member(8, \[3, 8, 6, 4, 2\])

Yes.

### md:member(8, \[8, 6, 4, 2\])

Yes.

### md:in(1, \[1, 4, 2, 8, 3, 7\])

Yes.

### md:list(\[1, 4, 2, 8, 3, 7\])

Yes.

### md:member(1, \[1, 4, 2, 8, 3, 7\])

Yes.

### md:member(1, \[4, 2, 8, 3, 7\])

No.

### md:member(1, \[2, 8, 3, 7\])

No.

### md:in(2, \[1, 4, 2, 8, 3, 7\])

Yes.

### md:member(2, \[1, 4, 2, 8, 3, 7\])

Yes.

### md:member(2, \[4, 2, 8, 3, 7\])

Yes.

### md:member(2, \[2, 8, 3, 7\])

Yes.

### md:in(3, \[1, 4, 2, 8, 3, 7\])

Yes.

### md:member(3, \[1, 4, 2, 8, 3, 7\])

Yes.

### md:member(3, \[4, 2, 8, 3, 7\])

Yes.

### md:member(3, \[2, 8, 3, 7\])

Yes.

### md:in(4, \[1, 4, 2, 8, 3, 7\])

Yes.

### md:member(4, \[1, 4, 2, 8, 3, 7\])

Yes.

### md:member(4, \[4, 2, 8, 3, 7\])

Yes.

### md:member(4, \[2, 8, 3, 7\])

No.

### md:in(5, \[1, 4, 2, 8, 3, 7\])

No.

### md:member(5, \[1, 4, 2, 8, 3, 7\])

No.

### md:member(5, \[4, 2, 8, 3, 7\])

No.

### md:member(5, \[2, 8, 3, 7\])

No.

### md:in(12, \[13, 8, 12, 5, 6, 2\])

Yes.

### md:list(\[13, 8, 12, 5, 6, 2\])

Yes.

### md:member(12, \[13, 8, 12, 5, 6, 2\])

Yes.

### md:in(6, \[1, 4, 2, 8, 3, 7\])

No.

### md:member(6, \[1, 4, 2, 8, 3, 7\])

No.

### md:member(6, \[4, 2, 8, 3, 7\])

No.

### md:member(6, \[2, 8, 3, 7\])

No.

### md:in(13, \[13, 8, 12, 5, 6, 2\])

Yes.

### md:member(13, \[13, 8, 12, 5, 6, 2\])

Yes.

### md:in(7, \[1, 4, 2, 8, 3, 7\])

Yes.

### md:member(7, \[1, 4, 2, 8, 3, 7\])

Yes.

### md:member(7, \[4, 2, 8, 3, 7\])

Yes.

### md:member(7, \[2, 8, 3, 7\])

Yes.

### md:in(8, \[1, 4, 2, 8, 3, 7\])

Yes.

### md:member(8, \[1, 4, 2, 8, 3, 7\])

Yes.

### md:member(8, \[4, 2, 8, 3, 7\])

Yes.

### md:member(8, \[2, 8, 3, 7\])

Yes.

### md:in(1, \[1, 4, 2, 8, 6, 3\])

Yes.

### md:list(\[1, 4, 2, 8, 6, 3\])

Yes.

### md:member(1, \[1, 4, 2, 8, 6, 3\])

Yes.

### md:member(1, \[4, 2, 8, 6, 3\])

No.

### md:member(1, \[2, 8, 6, 3\])

No.

### md:in(2, \[1, 4, 2, 8, 6, 3\])

Yes.

### md:member(2, \[1, 4, 2, 8, 6, 3\])

Yes.

### md:member(2, \[4, 2, 8, 6, 3\])

Yes.

### md:member(2, \[2, 8, 6, 3\])

Yes.

### md:in(3, \[1, 4, 2, 8, 6, 3\])

Yes.

### md:member(3, \[1, 4, 2, 8, 6, 3\])

Yes.

### md:member(3, \[4, 2, 8, 6, 3\])

Yes.

### md:member(3, \[2, 8, 6, 3\])

Yes.

### md:in(4, \[1, 4, 2, 8, 6, 3\])

Yes.

### md:member(4, \[1, 4, 2, 8, 6, 3\])

Yes.

### md:member(4, \[4, 2, 8, 6, 3\])

Yes.

### md:member(4, \[2, 8, 6, 3\])

No.

### md:in(5, \[1, 4, 2, 8, 6, 3\])

No.

### md:member(5, \[1, 4, 2, 8, 6, 3\])

No.

### md:member(5, \[4, 2, 8, 6, 3\])

No.

### md:member(5, \[2, 8, 6, 3\])

No.

### md:in(12, \[9, 11, 12, 5, 6, 2\])

Yes.

### md:list(\[9, 11, 12, 5, 6, 2\])

Yes.

### md:member(12, \[9, 11, 12, 5, 6, 2\])

Yes.

### md:member(12, \[11, 12, 5, 6, 2\])

Yes.

### md:in(6, \[1, 4, 2, 8, 6, 3\])

Yes.

### md:member(6, \[1, 4, 2, 8, 6, 3\])

Yes.

### md:member(6, \[4, 2, 8, 6, 3\])

Yes.

### md:member(6, \[2, 8, 6, 3\])

Yes.

### md:in(7, \[1, 4, 2, 8, 6, 3\])

No.

### md:member(7, \[1, 4, 2, 8, 6, 3\])

No.

### md:member(7, \[4, 2, 8, 6, 3\])

No.

### md:member(7, \[2, 8, 6, 3\])

No.

### md:in(14, \[9, 11, 12, 5, 6, 2\])

No.

### md:member(14, \[9, 11, 12, 5, 6, 2\])

No.

### md:member(14, \[11, 12, 5, 6, 2\])

No.

### md:member(14, \[12, 5, 6, 2\])

No.

### md:in(0, \[3, -1, -4, 1, -2, 0\])

Yes.

### md:list(\[3, -1, -4, 1, -2, 0\])

Yes.

### md:member(0, \[3, -1, -4, 1, -2, 0\])

Yes.

### md:member(0, \[-1, -4, 1, -2, 0\])

Yes.

### md:in(8, \[1, 4, 2, 8, 6, 3\])

Yes.

### md:member(8, \[1, 4, 2, 8, 6, 3\])

Yes.

### md:member(8, \[4, 2, 8, 6, 3\])

Yes.

### md:member(8, \[2, 8, 6, 3\])

Yes.

### md:in(1, \[1, 4, 6, 8, 2, 5\])

Yes.

### md:list(\[1, 4, 6, 8, 2, 5\])

Yes.

### md:member(1, \[1, 4, 6, 8, 2, 5\])

Yes.

### md:member(1, \[4, 6, 8, 2, 5\])

No.

### md:in(2, \[1, 4, 6, 8, 2, 5\])

Yes.

### md:member(2, \[1, 4, 6, 8, 2, 5\])

Yes.

### md:member(2, \[4, 6, 8, 2, 5\])

Yes.

### md:in(3, \[1, 4, 6, 8, 2, 5\])

No.

### md:member(3, \[1, 4, 6, 8, 2, 5\])

No.

### md:member(3, \[4, 6, 8, 2, 5\])

No.

### md:in(10, \[11, 7, 12, 9, 6, 2\])

No.

### md:list(\[11, 7, 12, 9, 6, 2\])

Yes.

### md:member(10, \[11, 7, 12, 9, 6, 2\])

No.

### md:member(10, \[7, 12, 9, 6, 2\])

No.

### md:in(4, \[1, 3, -4, -3, -2, 0\])

No.

### md:list(\[1, 3, -4, -3, -2, 0\])

Yes.

### md:member(4, \[1, 3, -4, -3, -2, 0\])

No.

### md:member(4, \[3, -4, -3, -2, 0\])

No.

### md:member(4, \[-4, -3, -2, 0\])

No.

### md:member(4, \[-3, -2, 0\])

No.

### md:join(\[`all([1, 4, 6, 8, 2, 5])`, `one(3)`\], ?Q)

- md:join(\[`all([1, 4, 6, 8, 2, 5])`, `one(3)`\], \[1, 4, 6, 8, 2, 5, 3\])

### md:append(\[1, 4, 6, 8, 2, 5\], \[3\], ?L19)

- md:append(\[1, 4, 6, 8, 2, 5\], \[3\], \[1, 4, 6, 8, 2, 5, 3\])

### md:append(\[4, 6, 8, 2, 5\], \[3\], ?M19)

- md:append(\[4, 6, 8, 2, 5\], \[3\], \[4, 6, 8, 2, 5, 3\])

### md:append(\[6, 8, 2, 5\], \[3\], ?N19)

- md:append(\[6, 8, 2, 5\], \[3\], \[6, 8, 2, 5, 3\])

### md:in(4, \[1, 4, 6, 8, 2, 5\])

Yes.

### md:member(4, \[1, 4, 6, 8, 2, 5\])

Yes.

### md:member(4, \[4, 6, 8, 2, 5\])

Yes.

### md:in(5, \[1, 4, 6, 8, 2, 5\])

Yes.

### md:member(5, \[1, 4, 6, 8, 2, 5\])

Yes.

### md:member(5, \[4, 6, 8, 2, 5\])

Yes.

### md:in(6, \[1, 4, 6, 8, 2, 5\])

Yes.

### md:member(6, \[1, 4, 6, 8, 2, 5\])

Yes.

### md:member(6, \[4, 6, 8, 2, 5\])

Yes.

### md:in(7, \[1, 4, 6, 8, 2, 5\])

No.

### md:member(7, \[1, 4, 6, 8, 2, 5\])

No.

### md:member(7, \[4, 6, 8, 2, 5\])

No.

### md:in(14, \[11, 7, 12, 9, 6, 2\])

No.

### md:member(14, \[11, 7, 12, 9, 6, 2\])

No.

### md:member(14, \[7, 12, 9, 6, 2\])

No.

### md:member(14, \[12, 9, 6, 2\])

No.

### md:member(14, \[9, 6, 2\])

No.

### md:in(0, \[1, 3, -4, -3, -2, 0\])

Yes.

### md:member(0, \[1, 3, -4, -3, -2, 0\])

Yes.

### md:member(0, \[3, -4, -3, -2, 0\])

Yes.

### md:in(8, \[1, 4, 6, 8, 2, 5\])

Yes.

### md:member(8, \[1, 4, 6, 8, 2, 5\])

Yes.

### md:member(8, \[4, 6, 8, 2, 5\])

Yes.

### md:in(1, \[1, 4, 6, 8, 2, 7\])

Yes.

### md:list(\[1, 4, 6, 8, 2, 7\])

Yes.

### md:member(1, \[1, 4, 6, 8, 2, 7\])

Yes.

### md:member(1, \[4, 6, 8, 2, 7\])

No.

### md:in(2, \[1, 4, 6, 8, 2, 7\])

Yes.

### md:member(2, \[1, 4, 6, 8, 2, 7\])

Yes.

### md:member(2, \[4, 6, 8, 2, 7\])

Yes.

### md:in(3, \[1, 4, 6, 8, 2, 7\])

No.

### md:member(3, \[1, 4, 6, 8, 2, 7\])

No.

### md:member(3, \[4, 6, 8, 2, 7\])

No.

### md:in(10, \[13, 7, 12, 9, 6, 2\])

No.

### md:list(\[13, 7, 12, 9, 6, 2\])

Yes.

### md:member(10, \[13, 7, 12, 9, 6, 2\])

No.

### md:in(4, \[-1, 3, -4, -3, -2, 0\])

No.

### md:list(\[-1, 3, -4, -3, -2, 0\])

Yes.

### md:member(4, \[-1, 3, -4, -3, -2, 0\])

No.

### md:join(\[`all([1, 4, 6, 8, 2, 7])`, `one(3)`\], ?Q)

- md:join(\[`all([1, 4, 6, 8, 2, 7])`, `one(3)`\], \[1, 4, 6, 8, 2, 7, 3\])

### md:append(\[1, 4, 6, 8, 2, 7\], \[3\], ?O19)

- md:append(\[1, 4, 6, 8, 2, 7\], \[3\], \[1, 4, 6, 8, 2, 7, 3\])

### md:append(\[4, 6, 8, 2, 7\], \[3\], ?P19)

- md:append(\[4, 6, 8, 2, 7\], \[3\], \[4, 6, 8, 2, 7, 3\])

### md:in(4, \[1, 4, 6, 8, 2, 7\])

Yes.

### md:member(4, \[1, 4, 6, 8, 2, 7\])

Yes.

### md:member(4, \[4, 6, 8, 2, 7\])

Yes.

### md:in(5, \[1, 4, 6, 8, 2, 7\])

No.

### md:member(5, \[1, 4, 6, 8, 2, 7\])

No.

### md:member(5, \[4, 6, 8, 2, 7\])

No.

### md:in(12, \[13, 7, 12, 9, 6, 2\])

Yes.

### md:member(12, \[13, 7, 12, 9, 6, 2\])

Yes.

### md:member(12, \[7, 12, 9, 6, 2\])

Yes.

### md:in(6, \[1, 4, 6, 8, 2, 7\])

Yes.

### md:member(6, \[1, 4, 6, 8, 2, 7\])

Yes.

### md:member(6, \[4, 6, 8, 2, 7\])

Yes.

### md:in(7, \[1, 4, 6, 8, 2, 7\])

Yes.

### md:member(7, \[1, 4, 6, 8, 2, 7\])

Yes.

### md:member(7, \[4, 6, 8, 2, 7\])

Yes.

### md:in(8, \[1, 4, 6, 8, 2, 7\])

Yes.

### md:member(8, \[1, 4, 6, 8, 2, 7\])

Yes.

### md:member(8, \[4, 6, 8, 2, 7\])

Yes.

### md:in(1, \[1, 4, 6, 8, 3, 5\])

Yes.

### md:list(\[1, 4, 6, 8, 3, 5\])

Yes.

### md:member(1, \[1, 4, 6, 8, 3, 5\])

Yes.

### md:member(1, \[4, 6, 8, 3, 5\])

No.

### md:member(1, \[6, 8, 3, 5\])

No.

### md:member(1, \[8, 3, 5\])

No.

### md:in(2, \[1, 4, 6, 8, 3, 5\])

No.

### md:member(2, \[1, 4, 6, 8, 3, 5\])

No.

### md:member(2, \[4, 6, 8, 3, 5\])

No.

### md:member(2, \[6, 8, 3, 5\])

No.

### md:member(2, \[8, 3, 5\])

No.

### md:in(9, \[11, 8, 12, 9, 6, 2\])

Yes.

### md:list(\[11, 8, 12, 9, 6, 2\])

Yes.

### md:member(9, \[11, 8, 12, 9, 6, 2\])

Yes.

### md:member(9, \[8, 12, 9, 6, 2\])

Yes.

### md:in(3, \[1, 4, 6, 8, 3, 5\])

Yes.

### md:member(3, \[1, 4, 6, 8, 3, 5\])

Yes.

### md:member(3, \[4, 6, 8, 3, 5\])

Yes.

### md:member(3, \[6, 8, 3, 5\])

Yes.

### md:member(3, \[8, 3, 5\])

Yes.

### md:in(4, \[1, 4, 6, 8, 3, 5\])

Yes.

### md:member(4, \[1, 4, 6, 8, 3, 5\])

Yes.

### md:member(4, \[4, 6, 8, 3, 5\])

Yes.

### md:member(4, \[6, 8, 3, 5\])

No.

### md:member(4, \[8, 3, 5\])

No.

### md:in(5, \[1, 4, 6, 8, 3, 5\])

Yes.

### md:member(5, \[1, 4, 6, 8, 3, 5\])

Yes.

### md:member(5, \[4, 6, 8, 3, 5\])

Yes.

### md:member(5, \[6, 8, 3, 5\])

Yes.

### md:member(5, \[8, 3, 5\])

Yes.

### md:in(6, \[1, 4, 6, 8, 3, 5\])

Yes.

### md:member(6, \[1, 4, 6, 8, 3, 5\])

Yes.

### md:member(6, \[4, 6, 8, 3, 5\])

Yes.

### md:member(6, \[6, 8, 3, 5\])

Yes.

### md:member(6, \[8, 3, 5\])

No.

### md:in(7, \[1, 4, 6, 8, 3, 5\])

No.

### md:member(7, \[1, 4, 6, 8, 3, 5\])

No.

### md:member(7, \[4, 6, 8, 3, 5\])

No.

### md:member(7, \[6, 8, 3, 5\])

No.

### md:member(7, \[8, 3, 5\])

No.

### md:in(14, \[11, 8, 12, 9, 6, 2\])

No.

### md:member(14, \[11, 8, 12, 9, 6, 2\])

No.

### md:member(14, \[8, 12, 9, 6, 2\])

No.

### md:in(0, \[1, 2, -4, -3, -2, 0\])

Yes.

### md:list(\[1, 2, -4, -3, -2, 0\])

Yes.

### md:member(0, \[1, 2, -4, -3, -2, 0\])

Yes.

### md:member(0, \[2, -4, -3, -2, 0\])

Yes.

### md:in(8, \[1, 4, 6, 8, 3, 5\])

Yes.

### md:member(8, \[1, 4, 6, 8, 3, 5\])

Yes.

### md:member(8, \[4, 6, 8, 3, 5\])

Yes.

### md:member(8, \[6, 8, 3, 5\])

Yes.

### md:member(8, \[8, 3, 5\])

Yes.

### md:in(1, \[1, 4, 6, 8, 3, 7\])

Yes.

### md:list(\[1, 4, 6, 8, 3, 7\])

Yes.

### md:member(1, \[1, 4, 6, 8, 3, 7\])

Yes.

### md:member(1, \[4, 6, 8, 3, 7\])

No.

### md:in(2, \[1, 4, 6, 8, 3, 7\])

No.

### md:member(2, \[1, 4, 6, 8, 3, 7\])

No.

### md:member(2, \[4, 6, 8, 3, 7\])

No.

### md:in(9, \[13, 8, 12, 9, 6, 2\])

Yes.

### md:list(\[13, 8, 12, 9, 6, 2\])

Yes.

### md:member(9, \[13, 8, 12, 9, 6, 2\])

Yes.

### md:in(3, \[1, 4, 6, 8, 3, 7\])

Yes.

### md:member(3, \[1, 4, 6, 8, 3, 7\])

Yes.

### md:member(3, \[4, 6, 8, 3, 7\])

Yes.

### md:in(4, \[1, 4, 6, 8, 3, 7\])

Yes.

### md:member(4, \[1, 4, 6, 8, 3, 7\])

Yes.

### md:member(4, \[4, 6, 8, 3, 7\])

Yes.

### md:in(5, \[1, 4, 6, 8, 3, 7\])

No.

### md:member(5, \[1, 4, 6, 8, 3, 7\])

No.

### md:member(5, \[4, 6, 8, 3, 7\])

No.

### md:in(12, \[13, 8, 12, 9, 6, 2\])

Yes.

### md:member(12, \[13, 8, 12, 9, 6, 2\])

Yes.

### md:member(12, \[8, 12, 9, 6, 2\])

Yes.

### md:in(6, \[1, 4, 6, 8, 3, 7\])

Yes.

### md:member(6, \[1, 4, 6, 8, 3, 7\])

Yes.

### md:member(6, \[4, 6, 8, 3, 7\])

Yes.

### md:in(7, \[1, 4, 6, 8, 3, 7\])

Yes.

### md:member(7, \[1, 4, 6, 8, 3, 7\])

Yes.

### md:member(7, \[4, 6, 8, 3, 7\])

Yes.

### md:in(8, \[1, 4, 6, 8, 3, 7\])

Yes.

### md:member(8, \[1, 4, 6, 8, 3, 7\])

Yes.

### md:member(8, \[4, 6, 8, 3, 7\])

Yes.

### md:in(1, \[1, 4, 7, 3, 6, 2\])

Yes.

### md:list(\[1, 4, 7, 3, 6, 2\])

Yes.

### md:member(1, \[1, 4, 7, 3, 6, 2\])

Yes.

### md:member(1, \[4, 7, 3, 6, 2\])

No.

### md:member(1, \[7, 3, 6, 2\])

No.

### md:in(2, \[1, 4, 7, 3, 6, 2\])

Yes.

### md:member(2, \[1, 4, 7, 3, 6, 2\])

Yes.

### md:member(2, \[4, 7, 3, 6, 2\])

Yes.

### md:member(2, \[7, 3, 6, 2\])

Yes.

### md:in(3, \[1, 4, 7, 3, 6, 2\])

Yes.

### md:member(3, \[1, 4, 7, 3, 6, 2\])

Yes.

### md:member(3, \[4, 7, 3, 6, 2\])

Yes.

### md:member(3, \[7, 3, 6, 2\])

Yes.

### md:in(4, \[1, 4, 7, 3, 6, 2\])

Yes.

### md:member(4, \[1, 4, 7, 3, 6, 2\])

Yes.

### md:member(4, \[4, 7, 3, 6, 2\])

Yes.

### md:member(4, \[7, 3, 6, 2\])

No.

### md:in(5, \[1, 4, 7, 3, 6, 2\])

No.

### md:member(5, \[1, 4, 7, 3, 6, 2\])

No.

### md:member(5, \[4, 7, 3, 6, 2\])

No.

### md:member(5, \[7, 3, 6, 2\])

No.

### md:in(12, \[8, 11, 7, 10, 6, 2\])

No.

### md:list(\[8, 11, 7, 10, 6, 2\])

Yes.

### md:member(12, \[8, 11, 7, 10, 6, 2\])

No.

### md:member(12, \[11, 7, 10, 6, 2\])

No.

### md:in(2, \[4, -1, 1, -4, -2, 0\])

No.

### md:list(\[4, -1, 1, -4, -2, 0\])

Yes.

### md:member(2, \[4, -1, 1, -4, -2, 0\])

No.

### md:member(2, \[-1, 1, -4, -2, 0\])

No.

### md:member(2, \[1, -4, -2, 0\])

No.

### md:join(\[`all([1, 4, 7, 3, 6, 2])`, `one(5)`\], ?Q)

- md:join(\[`all([1, 4, 7, 3, 6, 2])`, `one(5)`\], \[1, 4, 7, 3, 6, 2, 5\])

### md:append(\[1, 4, 7, 3, 6, 2\], \[5\], ?Q19)

- md:append(\[1, 4, 7, 3, 6, 2\], \[5\], \[1, 4, 7, 3, 6, 2, 5\])

### md:append(\[4, 7, 3, 6, 2\], \[5\], ?R19)

- md:append(\[4, 7, 3, 6, 2\], \[5\], \[4, 7, 3, 6, 2, 5\])

### md:append(\[7, 3, 6, 2\], \[5\], ?S19)

- md:append(\[7, 3, 6, 2\], \[5\], \[7, 3, 6, 2, 5\])

### md:append(\[3, 6, 2\], \[5\], ?T19)

- md:append(\[3, 6, 2\], \[5\], \[3, 6, 2, 5\])

### md:in(6, \[1, 4, 7, 3, 6, 2\])

Yes.

### md:member(6, \[1, 4, 7, 3, 6, 2\])

Yes.

### md:member(6, \[4, 7, 3, 6, 2\])

Yes.

### md:member(6, \[7, 3, 6, 2\])

Yes.

### md:in(7, \[1, 4, 7, 3, 6, 2\])

Yes.

### md:member(7, \[1, 4, 7, 3, 6, 2\])

Yes.

### md:member(7, \[4, 7, 3, 6, 2\])

Yes.

### md:member(7, \[7, 3, 6, 2\])

Yes.

### md:in(8, \[1, 4, 7, 3, 6, 2\])

No.

### md:member(8, \[1, 4, 7, 3, 6, 2\])

No.

### md:member(8, \[4, 7, 3, 6, 2\])

No.

### md:member(8, \[7, 3, 6, 2\])

No.

### md:in(15, \[8, 11, 7, 10, 6, 2\])

No.

### md:member(15, \[8, 11, 7, 10, 6, 2\])

No.

### md:member(15, \[11, 7, 10, 6, 2\])

No.

### md:member(15, \[7, 10, 6, 2\])

No.

### md:member(15, \[10, 6, 2\])

No.

### md:member(15, \[6, 2\])

No.

### md:in(-1, \[4, -1, 1, -4, -2, 0\])

Yes.

### md:member(-1, \[4, -1, 1, -4, -2, 0\])

Yes.

### md:member(-1, \[-1, 1, -4, -2, 0\])

Yes.

### md:in(1, \[1, 4, 7, 3, 8, 2\])

Yes.

### md:list(\[1, 4, 7, 3, 8, 2\])

Yes.

### md:member(1, \[1, 4, 7, 3, 8, 2\])

Yes.

### md:member(1, \[4, 7, 3, 8, 2\])

No.

### md:member(1, \[7, 3, 8, 2\])

No.

### md:in(2, \[1, 4, 7, 3, 8, 2\])

Yes.

### md:member(2, \[1, 4, 7, 3, 8, 2\])

Yes.

### md:member(2, \[4, 7, 3, 8, 2\])

Yes.

### md:member(2, \[7, 3, 8, 2\])

Yes.

### md:in(3, \[1, 4, 7, 3, 8, 2\])

Yes.

### md:member(3, \[1, 4, 7, 3, 8, 2\])

Yes.

### md:member(3, \[4, 7, 3, 8, 2\])

Yes.

### md:member(3, \[7, 3, 8, 2\])

Yes.

### md:in(4, \[1, 4, 7, 3, 8, 2\])

Yes.

### md:member(4, \[1, 4, 7, 3, 8, 2\])

Yes.

### md:member(4, \[4, 7, 3, 8, 2\])

Yes.

### md:member(4, \[7, 3, 8, 2\])

No.

### md:in(5, \[1, 4, 7, 3, 8, 2\])

No.

### md:member(5, \[1, 4, 7, 3, 8, 2\])

No.

### md:member(5, \[4, 7, 3, 8, 2\])

No.

### md:member(5, \[7, 3, 8, 2\])

No.

### md:in(12, \[8, 13, 7, 10, 6, 2\])

No.

### md:list(\[8, 13, 7, 10, 6, 2\])

Yes.

### md:member(12, \[8, 13, 7, 10, 6, 2\])

No.

### md:in(2, \[4, -3, 1, -4, -2, 0\])

No.

### md:list(\[4, -3, 1, -4, -2, 0\])

Yes.

### md:member(2, \[4, -3, 1, -4, -2, 0\])

No.

### md:member(2, \[-3, 1, -4, -2, 0\])

No.

### md:join(\[`all([1, 4, 7, 3, 8, 2])`, `one(5)`\], ?Q)

- md:join(\[`all([1, 4, 7, 3, 8, 2])`, `one(5)`\], \[1, 4, 7, 3, 8, 2, 5\])

### md:append(\[1, 4, 7, 3, 8, 2\], \[5\], ?U19)

- md:append(\[1, 4, 7, 3, 8, 2\], \[5\], \[1, 4, 7, 3, 8, 2, 5\])

### md:append(\[4, 7, 3, 8, 2\], \[5\], ?V19)

- md:append(\[4, 7, 3, 8, 2\], \[5\], \[4, 7, 3, 8, 2, 5\])

### md:append(\[7, 3, 8, 2\], \[5\], ?W19)

- md:append(\[7, 3, 8, 2\], \[5\], \[7, 3, 8, 2, 5\])

### md:append(\[3, 8, 2\], \[5\], ?X19)

- md:append(\[3, 8, 2\], \[5\], \[3, 8, 2, 5\])

### md:in(6, \[1, 4, 7, 3, 8, 2\])

No.

### md:member(6, \[1, 4, 7, 3, 8, 2\])

No.

### md:member(6, \[4, 7, 3, 8, 2\])

No.

### md:member(6, \[7, 3, 8, 2\])

No.

### md:in(13, \[8, 13, 7, 10, 6, 2\])

Yes.

### md:member(13, \[8, 13, 7, 10, 6, 2\])

Yes.

### md:member(13, \[13, 7, 10, 6, 2\])

Yes.

### md:in(7, \[1, 4, 7, 3, 8, 2\])

Yes.

### md:member(7, \[1, 4, 7, 3, 8, 2\])

Yes.

### md:member(7, \[4, 7, 3, 8, 2\])

Yes.

### md:member(7, \[7, 3, 8, 2\])

Yes.

### md:in(8, \[1, 4, 7, 3, 8, 2\])

Yes.

### md:member(8, \[1, 4, 7, 3, 8, 2\])

Yes.

### md:member(8, \[4, 7, 3, 8, 2\])

Yes.

### md:member(8, \[7, 3, 8, 2\])

Yes.

### md:in(1, \[1, 4, 7, 5, 8, 2\])

Yes.

### md:list(\[1, 4, 7, 5, 8, 2\])

Yes.

### md:member(1, \[1, 4, 7, 5, 8, 2\])

Yes.

### md:member(1, \[4, 7, 5, 8, 2\])

No.

### md:in(2, \[1, 4, 7, 5, 8, 2\])

Yes.

### md:member(2, \[1, 4, 7, 5, 8, 2\])

Yes.

### md:member(2, \[4, 7, 5, 8, 2\])

Yes.

### md:in(3, \[1, 4, 7, 5, 8, 2\])

No.

### md:member(3, \[1, 4, 7, 5, 8, 2\])

No.

### md:member(3, \[4, 7, 5, 8, 2\])

No.

### md:in(10, \[8, 13, 9, 10, 6, 2\])

Yes.

### md:list(\[8, 13, 9, 10, 6, 2\])

Yes.

### md:member(10, \[8, 13, 9, 10, 6, 2\])

Yes.

### md:member(10, \[13, 9, 10, 6, 2\])

Yes.

### md:member(10, \[9, 10, 6, 2\])

Yes.

### md:in(4, \[1, 4, 7, 5, 8, 2\])

Yes.

### md:member(4, \[1, 4, 7, 5, 8, 2\])

Yes.

### md:member(4, \[4, 7, 5, 8, 2\])

Yes.

### md:in(5, \[1, 4, 7, 5, 8, 2\])

Yes.

### md:member(5, \[1, 4, 7, 5, 8, 2\])

Yes.

### md:member(5, \[4, 7, 5, 8, 2\])

Yes.

### md:in(6, \[1, 4, 7, 5, 8, 2\])

No.

### md:member(6, \[1, 4, 7, 5, 8, 2\])

No.

### md:member(6, \[4, 7, 5, 8, 2\])

No.

### md:in(13, \[8, 13, 9, 10, 6, 2\])

Yes.

### md:member(13, \[8, 13, 9, 10, 6, 2\])

Yes.

### md:member(13, \[13, 9, 10, 6, 2\])

Yes.

### md:in(7, \[1, 4, 7, 5, 8, 2\])

Yes.

### md:member(7, \[1, 4, 7, 5, 8, 2\])

Yes.

### md:member(7, \[4, 7, 5, 8, 2\])

Yes.

### md:in(8, \[1, 4, 7, 5, 8, 2\])

Yes.

### md:member(8, \[1, 4, 7, 5, 8, 2\])

Yes.

### md:member(8, \[4, 7, 5, 8, 2\])

Yes.

### md:in(1, \[1, 5, 2, 6, 3, 7\])

Yes.

### md:list(\[1, 5, 2, 6, 3, 7\])

Yes.

### md:member(1, \[1, 5, 2, 6, 3, 7\])

Yes.

### md:member(1, \[5, 2, 6, 3, 7\])

No.

### md:member(1, \[2, 6, 3, 7\])

No.

### md:in(2, \[1, 5, 2, 6, 3, 7\])

Yes.

### md:member(2, \[1, 5, 2, 6, 3, 7\])

Yes.

### md:member(2, \[5, 2, 6, 3, 7\])

Yes.

### md:member(2, \[2, 6, 3, 7\])

Yes.

### md:in(3, \[1, 5, 2, 6, 3, 7\])

Yes.

### md:member(3, \[1, 5, 2, 6, 3, 7\])

Yes.

### md:member(3, \[5, 2, 6, 3, 7\])

Yes.

### md:member(3, \[2, 6, 3, 7\])

Yes.

### md:in(4, \[1, 5, 2, 6, 3, 7\])

No.

### md:member(4, \[1, 5, 2, 6, 3, 7\])

No.

### md:member(4, \[5, 2, 6, 3, 7\])

No.

### md:member(4, \[2, 6, 3, 7\])

No.

### md:in(11, \[13, 8, 10, 5, 7, 2\])

No.

### md:list(\[13, 8, 10, 5, 7, 2\])

Yes.

### md:member(11, \[13, 8, 10, 5, 7, 2\])

No.

### md:member(11, \[8, 10, 5, 7, 2\])

No.

### md:member(11, \[10, 5, 7, 2\])

No.

### md:in(3, \[-1, 2, -2, 1, -3, 0\])

No.

### md:list(\[-1, 2, -2, 1, -3, 0\])

Yes.

### md:member(3, \[-1, 2, -2, 1, -3, 0\])

No.

### md:member(3, \[2, -2, 1, -3, 0\])

No.

### md:member(3, \[-2, 1, -3, 0\])

No.

### md:join(\[`all([1, 5, 2, 6, 3, 7])`, `one(4)`\], ?Q)

- md:join(\[`all([1, 5, 2, 6, 3, 7])`, `one(4)`\], \[1, 5, 2, 6, 3, 7, 4\])

### md:append(\[1, 5, 2, 6, 3, 7\], \[4\], ?Y19)

- md:append(\[1, 5, 2, 6, 3, 7\], \[4\], \[1, 5, 2, 6, 3, 7, 4\])

### md:append(\[5, 2, 6, 3, 7\], \[4\], ?Z19)

- md:append(\[5, 2, 6, 3, 7\], \[4\], \[5, 2, 6, 3, 7, 4\])

### md:append(\[2, 6, 3, 7\], \[4\], ?A20)

- md:append(\[2, 6, 3, 7\], \[4\], \[2, 6, 3, 7, 4\])

### md:append(\[6, 3, 7\], \[4\], ?B20)

- md:append(\[6, 3, 7\], \[4\], \[6, 3, 7, 4\])

### md:in(5, \[1, 5, 2, 6, 3, 7\])

Yes.

### md:member(5, \[1, 5, 2, 6, 3, 7\])

Yes.

### md:member(5, \[5, 2, 6, 3, 7\])

Yes.

### md:member(5, \[2, 6, 3, 7\])

No.

### md:in(6, \[1, 5, 2, 6, 3, 7\])

Yes.

### md:member(6, \[1, 5, 2, 6, 3, 7\])

Yes.

### md:member(6, \[5, 2, 6, 3, 7\])

Yes.

### md:member(6, \[2, 6, 3, 7\])

Yes.

### md:in(7, \[1, 5, 2, 6, 3, 7\])

Yes.

### md:member(7, \[1, 5, 2, 6, 3, 7\])

Yes.

### md:member(7, \[5, 2, 6, 3, 7\])

Yes.

### md:member(7, \[2, 6, 3, 7\])

Yes.

### md:in(8, \[1, 5, 2, 6, 3, 7\])

No.

### md:member(8, \[1, 5, 2, 6, 3, 7\])

No.

### md:member(8, \[5, 2, 6, 3, 7\])

No.

### md:member(8, \[2, 6, 3, 7\])

No.

### md:in(15, \[13, 8, 10, 5, 7, 2\])

No.

### md:member(15, \[13, 8, 10, 5, 7, 2\])

No.

### md:member(15, \[8, 10, 5, 7, 2\])

No.

### md:member(15, \[10, 5, 7, 2\])

No.

### md:member(15, \[5, 7, 2\])

No.

### md:member(15, \[7, 2\])

No.

### md:in(-1, \[-1, 2, -2, 1, -3, 0\])

Yes.

### md:member(-1, \[-1, 2, -2, 1, -3, 0\])

Yes.

### md:in(1, \[1, 5, 2, 8, 3, 7\])

Yes.

### md:list(\[1, 5, 2, 8, 3, 7\])

Yes.

### md:member(1, \[1, 5, 2, 8, 3, 7\])

Yes.

### md:member(1, \[5, 2, 8, 3, 7\])

No.

### md:in(2, \[1, 5, 2, 8, 3, 7\])

Yes.

### md:member(2, \[1, 5, 2, 8, 3, 7\])

Yes.

### md:member(2, \[5, 2, 8, 3, 7\])

Yes.

### md:in(3, \[1, 5, 2, 8, 3, 7\])

Yes.

### md:member(3, \[1, 5, 2, 8, 3, 7\])

Yes.

### md:member(3, \[5, 2, 8, 3, 7\])

Yes.

### md:in(4, \[1, 5, 2, 8, 3, 7\])

No.

### md:member(4, \[1, 5, 2, 8, 3, 7\])

No.

### md:member(4, \[5, 2, 8, 3, 7\])

No.

### md:in(11, \[13, 8, 12, 5, 7, 2\])

No.

### md:list(\[13, 8, 12, 5, 7, 2\])

Yes.

### md:member(11, \[13, 8, 12, 5, 7, 2\])

No.

### md:member(11, \[8, 12, 5, 7, 2\])

No.

### md:in(3, \[-1, 2, -4, 1, -3, 0\])

No.

### md:list(\[-1, 2, -4, 1, -3, 0\])

Yes.

### md:member(3, \[-1, 2, -4, 1, -3, 0\])

No.

### md:member(3, \[2, -4, 1, -3, 0\])

No.

### md:join(\[`all([1, 5, 2, 8, 3, 7])`, `one(4)`\], ?Q)

- md:join(\[`all([1, 5, 2, 8, 3, 7])`, `one(4)`\], \[1, 5, 2, 8, 3, 7, 4\])

### md:append(\[1, 5, 2, 8, 3, 7\], \[4\], ?C20)

- md:append(\[1, 5, 2, 8, 3, 7\], \[4\], \[1, 5, 2, 8, 3, 7, 4\])

### md:append(\[5, 2, 8, 3, 7\], \[4\], ?D20)

- md:append(\[5, 2, 8, 3, 7\], \[4\], \[5, 2, 8, 3, 7, 4\])

### md:append(\[2, 8, 3, 7\], \[4\], ?E20)

- md:append(\[2, 8, 3, 7\], \[4\], \[2, 8, 3, 7, 4\])

### md:in(5, \[1, 5, 2, 8, 3, 7\])

Yes.

### md:member(5, \[1, 5, 2, 8, 3, 7\])

Yes.

### md:member(5, \[5, 2, 8, 3, 7\])

Yes.

### md:in(6, \[1, 5, 2, 8, 3, 7\])

No.

### md:member(6, \[1, 5, 2, 8, 3, 7\])

No.

### md:member(6, \[5, 2, 8, 3, 7\])

No.

### md:in(13, \[13, 8, 12, 5, 7, 2\])

Yes.

### md:member(13, \[13, 8, 12, 5, 7, 2\])

Yes.

### md:in(7, \[1, 5, 2, 8, 3, 7\])

Yes.

### md:member(7, \[1, 5, 2, 8, 3, 7\])

Yes.

### md:member(7, \[5, 2, 8, 3, 7\])

Yes.

### md:in(8, \[1, 5, 2, 8, 3, 7\])

Yes.

### md:member(8, \[1, 5, 2, 8, 3, 7\])

Yes.

### md:member(8, \[5, 2, 8, 3, 7\])

Yes.

### md:in(1, \[1, 5, 2, 8, 6, 3\])

Yes.

### md:list(\[1, 5, 2, 8, 6, 3\])

Yes.

### md:member(1, \[1, 5, 2, 8, 6, 3\])

Yes.

### md:member(1, \[5, 2, 8, 6, 3\])

No.

### md:in(2, \[1, 5, 2, 8, 6, 3\])

Yes.

### md:member(2, \[1, 5, 2, 8, 6, 3\])

Yes.

### md:member(2, \[5, 2, 8, 6, 3\])

Yes.

### md:in(3, \[1, 5, 2, 8, 6, 3\])

Yes.

### md:member(3, \[1, 5, 2, 8, 6, 3\])

Yes.

### md:member(3, \[5, 2, 8, 6, 3\])

Yes.

### md:in(4, \[1, 5, 2, 8, 6, 3\])

No.

### md:member(4, \[1, 5, 2, 8, 6, 3\])

No.

### md:member(4, \[5, 2, 8, 6, 3\])

No.

### md:in(11, \[9, 11, 12, 5, 7, 2\])

Yes.

### md:list(\[9, 11, 12, 5, 7, 2\])

Yes.

### md:member(11, \[9, 11, 12, 5, 7, 2\])

Yes.

### md:member(11, \[11, 12, 5, 7, 2\])

Yes.

### md:in(5, \[1, 5, 2, 8, 6, 3\])

Yes.

### md:member(5, \[1, 5, 2, 8, 6, 3\])

Yes.

### md:member(5, \[5, 2, 8, 6, 3\])

Yes.

### md:in(6, \[1, 5, 2, 8, 6, 3\])

Yes.

### md:member(6, \[1, 5, 2, 8, 6, 3\])

Yes.

### md:member(6, \[5, 2, 8, 6, 3\])

Yes.

### md:in(7, \[1, 5, 2, 8, 6, 3\])

No.

### md:member(7, \[1, 5, 2, 8, 6, 3\])

No.

### md:member(7, \[5, 2, 8, 6, 3\])

No.

### md:in(14, \[9, 11, 12, 5, 7, 2\])

No.

### md:member(14, \[9, 11, 12, 5, 7, 2\])

No.

### md:member(14, \[11, 12, 5, 7, 2\])

No.

### md:member(14, \[12, 5, 7, 2\])

No.

### md:in(0, \[3, -1, -4, 1, -3, 0\])

Yes.

### md:list(\[3, -1, -4, 1, -3, 0\])

Yes.

### md:member(0, \[3, -1, -4, 1, -3, 0\])

Yes.

### md:member(0, \[-1, -4, 1, -3, 0\])

Yes.

### md:member(0, \[-4, 1, -3, 0\])

Yes.

### md:in(8, \[1, 5, 2, 8, 6, 3\])

Yes.

### md:member(8, \[1, 5, 2, 8, 6, 3\])

Yes.

### md:member(8, \[5, 2, 8, 6, 3\])

Yes.

### md:in(1, \[1, 5, 2, 8, 6, 4\])

Yes.

### md:list(\[1, 5, 2, 8, 6, 4\])

Yes.

### md:member(1, \[1, 5, 2, 8, 6, 4\])

Yes.

### md:member(1, \[5, 2, 8, 6, 4\])

No.

### md:member(1, \[2, 8, 6, 4\])

No.

### md:in(2, \[1, 5, 2, 8, 6, 4\])

Yes.

### md:member(2, \[1, 5, 2, 8, 6, 4\])

Yes.

### md:member(2, \[5, 2, 8, 6, 4\])

Yes.

### md:member(2, \[2, 8, 6, 4\])

Yes.

### md:in(3, \[1, 5, 2, 8, 6, 4\])

No.

### md:member(3, \[1, 5, 2, 8, 6, 4\])

No.

### md:member(3, \[5, 2, 8, 6, 4\])

No.

### md:member(3, \[2, 8, 6, 4\])

No.

### md:in(10, \[10, 11, 12, 5, 7, 2\])

Yes.

### md:list(\[10, 11, 12, 5, 7, 2\])

Yes.

### md:member(10, \[10, 11, 12, 5, 7, 2\])

Yes.

### md:in(4, \[1, 5, 2, 8, 6, 4\])

Yes.

### md:member(4, \[1, 5, 2, 8, 6, 4\])

Yes.

### md:member(4, \[5, 2, 8, 6, 4\])

Yes.

### md:member(4, \[2, 8, 6, 4\])

Yes.

### md:in(5, \[1, 5, 2, 8, 6, 4\])

Yes.

### md:member(5, \[1, 5, 2, 8, 6, 4\])

Yes.

### md:member(5, \[5, 2, 8, 6, 4\])

Yes.

### md:member(5, \[2, 8, 6, 4\])

No.

### md:in(6, \[1, 5, 2, 8, 6, 4\])

Yes.

### md:member(6, \[1, 5, 2, 8, 6, 4\])

Yes.

### md:member(6, \[5, 2, 8, 6, 4\])

Yes.

### md:member(6, \[2, 8, 6, 4\])

Yes.

### md:in(7, \[1, 5, 2, 8, 6, 4\])

No.

### md:member(7, \[1, 5, 2, 8, 6, 4\])

No.

### md:member(7, \[5, 2, 8, 6, 4\])

No.

### md:member(7, \[2, 8, 6, 4\])

No.

### md:in(14, \[10, 11, 12, 5, 7, 2\])

No.

### md:member(14, \[10, 11, 12, 5, 7, 2\])

No.

### md:in(0, \[2, -1, -4, 1, -3, 0\])

Yes.

### md:list(\[2, -1, -4, 1, -3, 0\])

Yes.

### md:member(0, \[2, -1, -4, 1, -3, 0\])

Yes.

### md:in(8, \[1, 5, 2, 8, 6, 4\])

Yes.

### md:member(8, \[1, 5, 2, 8, 6, 4\])

Yes.

### md:member(8, \[5, 2, 8, 6, 4\])

Yes.

### md:member(8, \[2, 8, 6, 4\])

Yes.

### md:in(1, \[1, 5, 7, 2, 4, 8\])

Yes.

### md:list(\[1, 5, 7, 2, 4, 8\])

Yes.

### md:member(1, \[1, 5, 7, 2, 4, 8\])

Yes.

### md:member(1, \[5, 7, 2, 4, 8\])

No.

### md:in(2, \[1, 5, 7, 2, 4, 8\])

Yes.

### md:member(2, \[1, 5, 7, 2, 4, 8\])

Yes.

### md:member(2, \[5, 7, 2, 4, 8\])

Yes.

### md:in(3, \[1, 5, 7, 2, 4, 8\])

No.

### md:member(3, \[1, 5, 7, 2, 4, 8\])

No.

### md:member(3, \[5, 7, 2, 4, 8\])

No.

### md:in(10, \[14, 9, 6, 10, 7, 2\])

Yes.

### md:list(\[14, 9, 6, 10, 7, 2\])

Yes.

### md:member(10, \[14, 9, 6, 10, 7, 2\])

Yes.

### md:member(10, \[9, 6, 10, 7, 2\])

Yes.

### md:in(4, \[1, 5, 7, 2, 4, 8\])

Yes.

### md:member(4, \[1, 5, 7, 2, 4, 8\])

Yes.

### md:member(4, \[5, 7, 2, 4, 8\])

Yes.

### md:in(5, \[1, 5, 7, 2, 4, 8\])

Yes.

### md:member(5, \[1, 5, 7, 2, 4, 8\])

Yes.

### md:member(5, \[5, 7, 2, 4, 8\])

Yes.

### md:in(6, \[1, 5, 7, 2, 4, 8\])

No.

### md:member(6, \[1, 5, 7, 2, 4, 8\])

No.

### md:member(6, \[5, 7, 2, 4, 8\])

No.

### md:in(13, \[14, 9, 6, 10, 7, 2\])

No.

### md:member(13, \[14, 9, 6, 10, 7, 2\])

No.

### md:member(13, \[9, 6, 10, 7, 2\])

No.

### md:in(1, \[-2, 1, 2, -4, -3, 0\])

Yes.

### md:list(\[-2, 1, 2, -4, -3, 0\])

Yes.

### md:member(1, \[-2, 1, 2, -4, -3, 0\])

Yes.

### md:member(1, \[1, 2, -4, -3, 0\])

Yes.

### md:in(7, \[1, 5, 7, 2, 4, 8\])

Yes.

### md:member(7, \[1, 5, 7, 2, 4, 8\])

Yes.

### md:member(7, \[5, 7, 2, 4, 8\])

Yes.

### md:in(8, \[1, 5, 7, 2, 4, 8\])

Yes.

### md:member(8, \[1, 5, 7, 2, 4, 8\])

Yes.

### md:member(8, \[5, 7, 2, 4, 8\])

Yes.

### md:in(1, \[1, 5, 7, 2, 6, 3\])

Yes.

### md:list(\[1, 5, 7, 2, 6, 3\])

Yes.

### md:member(1, \[1, 5, 7, 2, 6, 3\])

Yes.

### md:member(1, \[5, 7, 2, 6, 3\])

No.

### md:in(2, \[1, 5, 7, 2, 6, 3\])

Yes.

### md:member(2, \[1, 5, 7, 2, 6, 3\])

Yes.

### md:member(2, \[5, 7, 2, 6, 3\])

Yes.

### md:in(3, \[1, 5, 7, 2, 6, 3\])

Yes.

### md:member(3, \[1, 5, 7, 2, 6, 3\])

Yes.

### md:member(3, \[5, 7, 2, 6, 3\])

Yes.

### md:in(4, \[1, 5, 7, 2, 6, 3\])

No.

### md:member(4, \[1, 5, 7, 2, 6, 3\])

No.

### md:member(4, \[5, 7, 2, 6, 3\])

No.

### md:in(11, \[9, 11, 6, 10, 7, 2\])

Yes.

### md:list(\[9, 11, 6, 10, 7, 2\])

Yes.

### md:member(11, \[9, 11, 6, 10, 7, 2\])

Yes.

### md:member(11, \[11, 6, 10, 7, 2\])

Yes.

### md:in(5, \[1, 5, 7, 2, 6, 3\])

Yes.

### md:member(5, \[1, 5, 7, 2, 6, 3\])

Yes.

### md:member(5, \[5, 7, 2, 6, 3\])

Yes.

### md:in(6, \[1, 5, 7, 2, 6, 3\])

Yes.

### md:member(6, \[1, 5, 7, 2, 6, 3\])

Yes.

### md:member(6, \[5, 7, 2, 6, 3\])

Yes.

### md:in(7, \[1, 5, 7, 2, 6, 3\])

Yes.

### md:member(7, \[1, 5, 7, 2, 6, 3\])

Yes.

### md:member(7, \[5, 7, 2, 6, 3\])

Yes.

### md:in(8, \[1, 5, 7, 2, 6, 3\])

No.

### md:member(8, \[1, 5, 7, 2, 6, 3\])

No.

### md:member(8, \[5, 7, 2, 6, 3\])

No.

### md:in(15, \[9, 11, 6, 10, 7, 2\])

No.

### md:member(15, \[9, 11, 6, 10, 7, 2\])

No.

### md:member(15, \[11, 6, 10, 7, 2\])

No.

### md:member(15, \[6, 10, 7, 2\])

No.

### md:member(15, \[10, 7, 2\])

No.

### md:in(-1, \[3, -1, 2, -4, -3, 0\])

Yes.

### md:list(\[3, -1, 2, -4, -3, 0\])

Yes.

### md:member(-1, \[3, -1, 2, -4, -3, 0\])

Yes.

### md:member(-1, \[-1, 2, -4, -3, 0\])

Yes.

### md:in(1, \[1, 5, 7, 2, 6, 8\])

Yes.

### md:list(\[1, 5, 7, 2, 6, 8\])

Yes.

### md:member(1, \[1, 5, 7, 2, 6, 8\])

Yes.

### md:member(1, \[5, 7, 2, 6, 8\])

No.

### md:in(2, \[1, 5, 7, 2, 6, 8\])

Yes.

### md:member(2, \[1, 5, 7, 2, 6, 8\])

Yes.

### md:member(2, \[5, 7, 2, 6, 8\])

Yes.

### md:in(3, \[1, 5, 7, 2, 6, 8\])

No.

### md:member(3, \[1, 5, 7, 2, 6, 8\])

No.

### md:member(3, \[5, 7, 2, 6, 8\])

No.

### md:in(10, \[14, 11, 6, 10, 7, 2\])

Yes.

### md:list(\[14, 11, 6, 10, 7, 2\])

Yes.

### md:member(10, \[14, 11, 6, 10, 7, 2\])

Yes.

### md:in(4, \[1, 5, 7, 2, 6, 8\])

No.

### md:member(4, \[1, 5, 7, 2, 6, 8\])

No.

### md:member(4, \[5, 7, 2, 6, 8\])

No.

### md:in(11, \[14, 11, 6, 10, 7, 2\])

Yes.

### md:member(11, \[14, 11, 6, 10, 7, 2\])

Yes.

### md:in(5, \[1, 5, 7, 2, 6, 8\])

Yes.

### md:member(5, \[1, 5, 7, 2, 6, 8\])

Yes.

### md:member(5, \[5, 7, 2, 6, 8\])

Yes.

### md:in(6, \[1, 5, 7, 2, 6, 8\])

Yes.

### md:member(6, \[1, 5, 7, 2, 6, 8\])

Yes.

### md:member(6, \[5, 7, 2, 6, 8\])

Yes.

### md:in(7, \[1, 5, 7, 2, 6, 8\])

Yes.

### md:member(7, \[1, 5, 7, 2, 6, 8\])

Yes.

### md:member(7, \[5, 7, 2, 6, 8\])

Yes.

### md:in(8, \[1, 5, 7, 2, 6, 8\])

Yes.

### md:member(8, \[1, 5, 7, 2, 6, 8\])

Yes.

### md:member(8, \[5, 7, 2, 6, 8\])

Yes.

### md:in(1, \[1, 5, 8, 2, 4, 7\])

Yes.

### md:list(\[1, 5, 8, 2, 4, 7\])

Yes.

### md:member(1, \[1, 5, 8, 2, 4, 7\])

Yes.

### md:member(1, \[5, 8, 2, 4, 7\])

No.

### md:member(1, \[8, 2, 4, 7\])

No.

### md:member(1, \[2, 4, 7\])

No.

### md:in(2, \[1, 5, 8, 2, 4, 7\])

Yes.

### md:member(2, \[1, 5, 8, 2, 4, 7\])

Yes.

### md:member(2, \[5, 8, 2, 4, 7\])

Yes.

### md:member(2, \[8, 2, 4, 7\])

Yes.

### md:member(2, \[2, 4, 7\])

Yes.

### md:in(3, \[1, 5, 8, 2, 4, 7\])

No.

### md:member(3, \[1, 5, 8, 2, 4, 7\])

No.

### md:member(3, \[5, 8, 2, 4, 7\])

No.

### md:member(3, \[8, 2, 4, 7\])

No.

### md:member(3, \[2, 4, 7\])

No.

### md:in(10, \[13, 9, 6, 11, 7, 2\])

No.

### md:list(\[13, 9, 6, 11, 7, 2\])

Yes.

### md:member(10, \[13, 9, 6, 11, 7, 2\])

No.

### md:member(10, \[9, 6, 11, 7, 2\])

No.

### md:in(4, \[-1, 1, 2, -5, -3, 0\])

No.

### md:list(\[-1, 1, 2, -5, -3, 0\])

Yes.

### md:member(4, \[-1, 1, 2, -5, -3, 0\])

No.

### md:member(4, \[1, 2, -5, -3, 0\])

No.

### md:member(4, \[2, -5, -3, 0\])

No.

### md:join(\[`all([1, 5, 8, 2, 4, 7])`, `one(3)`\], ?Q)

- md:join(\[`all([1, 5, 8, 2, 4, 7])`, `one(3)`\], \[1, 5, 8, 2, 4, 7, 3\])

### md:append(\[1, 5, 8, 2, 4, 7\], \[3\], ?F20)

- md:append(\[1, 5, 8, 2, 4, 7\], \[3\], \[1, 5, 8, 2, 4, 7, 3\])

### md:append(\[5, 8, 2, 4, 7\], \[3\], ?G20)

- md:append(\[5, 8, 2, 4, 7\], \[3\], \[5, 8, 2, 4, 7, 3\])

### md:append(\[8, 2, 4, 7\], \[3\], ?H20)

- md:append(\[8, 2, 4, 7\], \[3\], \[8, 2, 4, 7, 3\])

### md:append(\[2, 4, 7\], \[3\], ?I20)

- md:append(\[2, 4, 7\], \[3\], \[2, 4, 7, 3\])

### md:in(4, \[1, 5, 8, 2, 4, 7\])

Yes.

### md:member(4, \[1, 5, 8, 2, 4, 7\])

Yes.

### md:member(4, \[5, 8, 2, 4, 7\])

Yes.

### md:member(4, \[8, 2, 4, 7\])

Yes.

### md:member(4, \[2, 4, 7\])

Yes.

### md:in(5, \[1, 5, 8, 2, 4, 7\])

Yes.

### md:member(5, \[1, 5, 8, 2, 4, 7\])

Yes.

### md:member(5, \[5, 8, 2, 4, 7\])

Yes.

### md:member(5, \[8, 2, 4, 7\])

No.

### md:member(5, \[2, 4, 7\])

No.

### md:in(6, \[1, 5, 8, 2, 4, 7\])

No.

### md:member(6, \[1, 5, 8, 2, 4, 7\])

No.

### md:member(6, \[5, 8, 2, 4, 7\])

No.

### md:member(6, \[8, 2, 4, 7\])

No.

### md:member(6, \[2, 4, 7\])

No.

### md:in(13, \[13, 9, 6, 11, 7, 2\])

Yes.

### md:member(13, \[13, 9, 6, 11, 7, 2\])

Yes.

### md:in(7, \[1, 5, 8, 2, 4, 7\])

Yes.

### md:member(7, \[1, 5, 8, 2, 4, 7\])

Yes.

### md:member(7, \[5, 8, 2, 4, 7\])

Yes.

### md:member(7, \[8, 2, 4, 7\])

Yes.

### md:member(7, \[2, 4, 7\])

Yes.

### md:in(8, \[1, 5, 8, 2, 4, 7\])

Yes.

### md:member(8, \[1, 5, 8, 2, 4, 7\])

Yes.

### md:member(8, \[5, 8, 2, 4, 7\])

Yes.

### md:member(8, \[8, 2, 4, 7\])

Yes.

### md:member(8, \[2, 4, 7\])

No.

### md:in(1, \[1, 5, 8, 2, 7, 3\])

Yes.

### md:list(\[1, 5, 8, 2, 7, 3\])

Yes.

### md:member(1, \[1, 5, 8, 2, 7, 3\])

Yes.

### md:member(1, \[5, 8, 2, 7, 3\])

No.

### md:in(2, \[1, 5, 8, 2, 7, 3\])

Yes.

### md:member(2, \[1, 5, 8, 2, 7, 3\])

Yes.

### md:member(2, \[5, 8, 2, 7, 3\])

Yes.

### md:in(3, \[1, 5, 8, 2, 7, 3\])

Yes.

### md:member(3, \[1, 5, 8, 2, 7, 3\])

Yes.

### md:member(3, \[5, 8, 2, 7, 3\])

Yes.

### md:in(4, \[1, 5, 8, 2, 7, 3\])

No.

### md:member(4, \[1, 5, 8, 2, 7, 3\])

No.

### md:member(4, \[5, 8, 2, 7, 3\])

No.

### md:in(11, \[9, 12, 6, 11, 7, 2\])

Yes.

### md:list(\[9, 12, 6, 11, 7, 2\])

Yes.

### md:member(11, \[9, 12, 6, 11, 7, 2\])

Yes.

### md:member(11, \[12, 6, 11, 7, 2\])

Yes.

### md:in(5, \[1, 5, 8, 2, 7, 3\])

Yes.

### md:member(5, \[1, 5, 8, 2, 7, 3\])

Yes.

### md:member(5, \[5, 8, 2, 7, 3\])

Yes.

### md:in(6, \[1, 5, 8, 2, 7, 3\])

No.

### md:member(6, \[1, 5, 8, 2, 7, 3\])

No.

### md:member(6, \[5, 8, 2, 7, 3\])

No.

### md:in(13, \[9, 12, 6, 11, 7, 2\])

No.

### md:member(13, \[9, 12, 6, 11, 7, 2\])

No.

### md:member(13, \[12, 6, 11, 7, 2\])

No.

### md:in(1, \[3, -2, 2, -5, -3, 0\])

No.

### md:list(\[3, -2, 2, -5, -3, 0\])

Yes.

### md:member(1, \[3, -2, 2, -5, -3, 0\])

No.

### md:member(1, \[-2, 2, -5, -3, 0\])

No.

### md:join(\[`all([1, 5, 8, 2, 7, 3])`, `one(6)`\], ?Q)

- md:join(\[`all([1, 5, 8, 2, 7, 3])`, `one(6)`\], \[1, 5, 8, 2, 7, 3, 6\])

### md:append(\[1, 5, 8, 2, 7, 3\], \[6\], ?J20)

- md:append(\[1, 5, 8, 2, 7, 3\], \[6\], \[1, 5, 8, 2, 7, 3, 6\])

### md:append(\[5, 8, 2, 7, 3\], \[6\], ?K20)

- md:append(\[5, 8, 2, 7, 3\], \[6\], \[5, 8, 2, 7, 3, 6\])

### md:append(\[8, 2, 7, 3\], \[6\], ?L20)

- md:append(\[8, 2, 7, 3\], \[6\], \[8, 2, 7, 3, 6\])

### md:append(\[2, 7, 3\], \[6\], ?M20)

- md:append(\[2, 7, 3\], \[6\], \[2, 7, 3, 6\])

### md:in(7, \[1, 5, 8, 2, 7, 3\])

Yes.

### md:member(7, \[1, 5, 8, 2, 7, 3\])

Yes.

### md:member(7, \[5, 8, 2, 7, 3\])

Yes.

### md:in(8, \[1, 5, 8, 2, 7, 3\])

Yes.

### md:member(8, \[1, 5, 8, 2, 7, 3\])

Yes.

### md:member(8, \[5, 8, 2, 7, 3\])

Yes.

### md:in(1, \[1, 5, 8, 6, 3, 7\])

Yes.

### md:list(\[1, 5, 8, 6, 3, 7\])

Yes.

### md:member(1, \[1, 5, 8, 6, 3, 7\])

Yes.

### md:member(1, \[5, 8, 6, 3, 7\])

No.

### md:in(2, \[1, 5, 8, 6, 3, 7\])

No.

### md:member(2, \[1, 5, 8, 6, 3, 7\])

No.

### md:member(2, \[5, 8, 6, 3, 7\])

No.

### md:in(9, \[13, 8, 10, 11, 7, 2\])

No.

### md:list(\[13, 8, 10, 11, 7, 2\])

Yes.

### md:member(9, \[13, 8, 10, 11, 7, 2\])

No.

### md:member(9, \[8, 10, 11, 7, 2\])

No.

### md:in(5, \[-1, 2, -2, -5, -3, 0\])

No.

### md:list(\[-1, 2, -2, -5, -3, 0\])

Yes.

### md:member(5, \[-1, 2, -2, -5, -3, 0\])

No.

### md:member(5, \[2, -2, -5, -3, 0\])

No.

### md:member(5, \[-2, -5, -3, 0\])

No.

### md:member(5, \[-5, -3, 0\])

No.

### md:member(5, \[-3, 0\])

No.

### md:member(5, \[0\])

No.

### md:join(\[`all([1, 5, 8, 6, 3, 7])`, `one(2)`\], ?Q)

- md:join(\[`all([1, 5, 8, 6, 3, 7])`, `one(2)`\], \[1, 5, 8, 6, 3, 7, 2\])

### md:append(\[1, 5, 8, 6, 3, 7\], \[2\], ?N20)

- md:append(\[1, 5, 8, 6, 3, 7\], \[2\], \[1, 5, 8, 6, 3, 7, 2\])

### md:append(\[5, 8, 6, 3, 7\], \[2\], ?O20)

- md:append(\[5, 8, 6, 3, 7\], \[2\], \[5, 8, 6, 3, 7, 2\])

### md:in(3, \[1, 5, 8, 6, 3, 7\])

Yes.

### md:member(3, \[1, 5, 8, 6, 3, 7\])

Yes.

### md:member(3, \[5, 8, 6, 3, 7\])

Yes.

### md:in(4, \[1, 5, 8, 6, 3, 7\])

No.

### md:member(4, \[1, 5, 8, 6, 3, 7\])

No.

### md:member(4, \[5, 8, 6, 3, 7\])

No.

### md:in(11, \[13, 8, 10, 11, 7, 2\])

Yes.

### md:member(11, \[13, 8, 10, 11, 7, 2\])

Yes.

### md:member(11, \[8, 10, 11, 7, 2\])

Yes.

### md:member(11, \[10, 11, 7, 2\])

Yes.

### md:in(5, \[1, 5, 8, 6, 3, 7\])

Yes.

### md:member(5, \[1, 5, 8, 6, 3, 7\])

Yes.

### md:member(5, \[5, 8, 6, 3, 7\])

Yes.

### md:in(6, \[1, 5, 8, 6, 3, 7\])

Yes.

### md:member(6, \[1, 5, 8, 6, 3, 7\])

Yes.

### md:member(6, \[5, 8, 6, 3, 7\])

Yes.

### md:in(7, \[1, 5, 8, 6, 3, 7\])

Yes.

### md:member(7, \[1, 5, 8, 6, 3, 7\])

Yes.

### md:member(7, \[5, 8, 6, 3, 7\])

Yes.

### md:in(8, \[1, 5, 8, 6, 3, 7\])

Yes.

### md:member(8, \[1, 5, 8, 6, 3, 7\])

Yes.

### md:member(8, \[5, 8, 6, 3, 7\])

Yes.

### md:in(1, \[1, 5, 8, 6, 4, 2\])

Yes.

### md:list(\[1, 5, 8, 6, 4, 2\])

Yes.

### md:member(1, \[1, 5, 8, 6, 4, 2\])

Yes.

### md:member(1, \[5, 8, 6, 4, 2\])

No.

### md:in(2, \[1, 5, 8, 6, 4, 2\])

Yes.

### md:member(2, \[1, 5, 8, 6, 4, 2\])

Yes.

### md:member(2, \[5, 8, 6, 4, 2\])

Yes.

### md:in(3, \[1, 5, 8, 6, 4, 2\])

No.

### md:member(3, \[1, 5, 8, 6, 4, 2\])

No.

### md:member(3, \[5, 8, 6, 4, 2\])

No.

### md:in(10, \[8, 9, 10, 11, 7, 2\])

Yes.

### md:list(\[8, 9, 10, 11, 7, 2\])

Yes.

### md:member(10, \[8, 9, 10, 11, 7, 2\])

Yes.

### md:member(10, \[9, 10, 11, 7, 2\])

Yes.

### md:in(4, \[1, 5, 8, 6, 4, 2\])

Yes.

### md:member(4, \[1, 5, 8, 6, 4, 2\])

Yes.

### md:member(4, \[5, 8, 6, 4, 2\])

Yes.

### md:in(5, \[1, 5, 8, 6, 4, 2\])

Yes.

### md:member(5, \[1, 5, 8, 6, 4, 2\])

Yes.

### md:member(5, \[5, 8, 6, 4, 2\])

Yes.

### md:in(6, \[1, 5, 8, 6, 4, 2\])

Yes.

### md:member(6, \[1, 5, 8, 6, 4, 2\])

Yes.

### md:member(6, \[5, 8, 6, 4, 2\])

Yes.

### md:in(7, \[1, 5, 8, 6, 4, 2\])

No.

### md:member(7, \[1, 5, 8, 6, 4, 2\])

No.

### md:member(7, \[5, 8, 6, 4, 2\])

No.

### md:in(14, \[8, 9, 10, 11, 7, 2\])

No.

### md:member(14, \[8, 9, 10, 11, 7, 2\])

No.

### md:member(14, \[9, 10, 11, 7, 2\])

No.

### md:member(14, \[10, 11, 7, 2\])

No.

### md:member(14, \[11, 7, 2\])

No.

### md:in(0, \[4, 1, -2, -5, -3, 0\])

Yes.

### md:list(\[4, 1, -2, -5, -3, 0\])

Yes.

### md:member(0, \[4, 1, -2, -5, -3, 0\])

Yes.

### md:member(0, \[1, -2, -5, -3, 0\])

Yes.

### md:member(0, \[-2, -5, -3, 0\])

Yes.

### md:in(8, \[1, 5, 8, 6, 4, 2\])

Yes.

### md:member(8, \[1, 5, 8, 6, 4, 2\])

Yes.

### md:member(8, \[5, 8, 6, 4, 2\])

Yes.

### md:in(1, \[1, 5, 8, 6, 4, 7\])

Yes.

### md:list(\[1, 5, 8, 6, 4, 7\])

Yes.

### md:member(1, \[1, 5, 8, 6, 4, 7\])

Yes.

### md:member(1, \[5, 8, 6, 4, 7\])

No.

### md:member(1, \[8, 6, 4, 7\])

No.

### md:in(2, \[1, 5, 8, 6, 4, 7\])

No.

### md:member(2, \[1, 5, 8, 6, 4, 7\])

No.

### md:member(2, \[5, 8, 6, 4, 7\])

No.

### md:member(2, \[8, 6, 4, 7\])

No.

### md:in(9, \[13, 9, 10, 11, 7, 2\])

Yes.

### md:list(\[13, 9, 10, 11, 7, 2\])

Yes.

### md:member(9, \[13, 9, 10, 11, 7, 2\])

Yes.

### md:in(3, \[1, 5, 8, 6, 4, 7\])

No.

### md:member(3, \[1, 5, 8, 6, 4, 7\])

No.

### md:member(3, \[5, 8, 6, 4, 7\])

No.

### md:member(3, \[8, 6, 4, 7\])

No.

### md:in(10, \[13, 9, 10, 11, 7, 2\])

Yes.

### md:member(10, \[13, 9, 10, 11, 7, 2\])

Yes.

### md:in(4, \[1, 5, 8, 6, 4, 7\])

Yes.

### md:member(4, \[1, 5, 8, 6, 4, 7\])

Yes.

### md:member(4, \[5, 8, 6, 4, 7\])

Yes.

### md:member(4, \[8, 6, 4, 7\])

Yes.

### md:in(5, \[1, 5, 8, 6, 4, 7\])

Yes.

### md:member(5, \[1, 5, 8, 6, 4, 7\])

Yes.

### md:member(5, \[5, 8, 6, 4, 7\])

Yes.

### md:member(5, \[8, 6, 4, 7\])

No.

### md:in(6, \[1, 5, 8, 6, 4, 7\])

Yes.

### md:member(6, \[1, 5, 8, 6, 4, 7\])

Yes.

### md:member(6, \[5, 8, 6, 4, 7\])

Yes.

### md:member(6, \[8, 6, 4, 7\])

Yes.

### md:in(7, \[1, 5, 8, 6, 4, 7\])

Yes.

### md:member(7, \[1, 5, 8, 6, 4, 7\])

Yes.

### md:member(7, \[5, 8, 6, 4, 7\])

Yes.

### md:member(7, \[8, 6, 4, 7\])

Yes.

### md:in(8, \[1, 5, 8, 6, 4, 7\])

Yes.

### md:member(8, \[1, 5, 8, 6, 4, 7\])

Yes.

### md:member(8, \[5, 8, 6, 4, 7\])

Yes.

### md:member(8, \[8, 6, 4, 7\])

Yes.

### md:in(1, \[1, 6, 2, 5, 7, 4\])

Yes.

### md:list(\[1, 6, 2, 5, 7, 4\])

Yes.

### md:member(1, \[1, 6, 2, 5, 7, 4\])

Yes.

### md:member(1, \[6, 2, 5, 7, 4\])

No.

### md:member(1, \[2, 5, 7, 4\])

No.

### md:in(2, \[1, 6, 2, 5, 7, 4\])

Yes.

### md:member(2, \[1, 6, 2, 5, 7, 4\])

Yes.

### md:member(2, \[6, 2, 5, 7, 4\])

Yes.

### md:member(2, \[2, 5, 7, 4\])

Yes.

### md:in(3, \[1, 6, 2, 5, 7, 4\])

No.

### md:member(3, \[1, 6, 2, 5, 7, 4\])

No.

### md:member(3, \[6, 2, 5, 7, 4\])

No.

### md:member(3, \[2, 5, 7, 4\])

No.

### md:in(10, \[10, 12, 9, 5, 8, 2\])

Yes.

### md:list(\[10, 12, 9, 5, 8, 2\])

Yes.

### md:member(10, \[10, 12, 9, 5, 8, 2\])

Yes.

### md:in(4, \[1, 6, 2, 5, 7, 4\])

Yes.

### md:member(4, \[1, 6, 2, 5, 7, 4\])

Yes.

### md:member(4, \[6, 2, 5, 7, 4\])

Yes.

### md:member(4, \[2, 5, 7, 4\])

Yes.

### md:in(5, \[1, 6, 2, 5, 7, 4\])

Yes.

### md:member(5, \[1, 6, 2, 5, 7, 4\])

Yes.

### md:member(5, \[6, 2, 5, 7, 4\])

Yes.

### md:member(5, \[2, 5, 7, 4\])

Yes.

### md:in(6, \[1, 6, 2, 5, 7, 4\])

Yes.

### md:member(6, \[1, 6, 2, 5, 7, 4\])

Yes.

### md:member(6, \[6, 2, 5, 7, 4\])

Yes.

### md:member(6, \[2, 5, 7, 4\])

No.

### md:in(7, \[1, 6, 2, 5, 7, 4\])

Yes.

### md:member(7, \[1, 6, 2, 5, 7, 4\])

Yes.

### md:member(7, \[6, 2, 5, 7, 4\])

Yes.

### md:member(7, \[2, 5, 7, 4\])

Yes.

### md:in(8, \[1, 6, 2, 5, 7, 4\])

No.

### md:member(8, \[1, 6, 2, 5, 7, 4\])

No.

### md:member(8, \[6, 2, 5, 7, 4\])

No.

### md:member(8, \[2, 5, 7, 4\])

No.

### md:in(15, \[10, 12, 9, 5, 8, 2\])

No.

### md:member(15, \[10, 12, 9, 5, 8, 2\])

No.

### md:member(15, \[12, 9, 5, 8, 2\])

No.

### md:member(15, \[9, 5, 8, 2\])

No.

### md:member(15, \[5, 8, 2\])

No.

### md:member(15, \[8, 2\])

No.

### md:in(-1, \[2, -2, -1, 1, -4, 0\])

Yes.

### md:list(\[2, -2, -1, 1, -4, 0\])

Yes.

### md:member(-1, \[2, -2, -1, 1, -4, 0\])

Yes.

### md:member(-1, \[-2, -1, 1, -4, 0\])

Yes.

### md:member(-1, \[-1, 1, -4, 0\])

Yes.

### md:in(1, \[1, 6, 2, 5, 8, 4\])

Yes.

### md:list(\[1, 6, 2, 5, 8, 4\])

Yes.

### md:member(1, \[1, 6, 2, 5, 8, 4\])

Yes.

### md:member(1, \[6, 2, 5, 8, 4\])

No.

### md:member(1, \[2, 5, 8, 4\])

No.

### md:in(2, \[1, 6, 2, 5, 8, 4\])

Yes.

### md:member(2, \[1, 6, 2, 5, 8, 4\])

Yes.

### md:member(2, \[6, 2, 5, 8, 4\])

Yes.

### md:member(2, \[2, 5, 8, 4\])

Yes.

### md:in(3, \[1, 6, 2, 5, 8, 4\])

No.

### md:member(3, \[1, 6, 2, 5, 8, 4\])

No.

### md:member(3, \[6, 2, 5, 8, 4\])

No.

### md:member(3, \[2, 5, 8, 4\])

No.

### md:in(10, \[10, 13, 9, 5, 8, 2\])

Yes.

### md:list(\[10, 13, 9, 5, 8, 2\])

Yes.

### md:member(10, \[10, 13, 9, 5, 8, 2\])

Yes.

### md:in(4, \[1, 6, 2, 5, 8, 4\])

Yes.

### md:member(4, \[1, 6, 2, 5, 8, 4\])

Yes.

### md:member(4, \[6, 2, 5, 8, 4\])

Yes.

### md:member(4, \[2, 5, 8, 4\])

Yes.

### md:in(5, \[1, 6, 2, 5, 8, 4\])

Yes.

### md:member(5, \[1, 6, 2, 5, 8, 4\])

Yes.

### md:member(5, \[6, 2, 5, 8, 4\])

Yes.

### md:member(5, \[2, 5, 8, 4\])

Yes.

### md:in(6, \[1, 6, 2, 5, 8, 4\])

Yes.

### md:member(6, \[1, 6, 2, 5, 8, 4\])

Yes.

### md:member(6, \[6, 2, 5, 8, 4\])

Yes.

### md:member(6, \[2, 5, 8, 4\])

No.

### md:in(7, \[1, 6, 2, 5, 8, 4\])

No.

### md:member(7, \[1, 6, 2, 5, 8, 4\])

No.

### md:member(7, \[6, 2, 5, 8, 4\])

No.

### md:member(7, \[2, 5, 8, 4\])

No.

### md:in(14, \[10, 13, 9, 5, 8, 2\])

No.

### md:member(14, \[10, 13, 9, 5, 8, 2\])

No.

### md:member(14, \[13, 9, 5, 8, 2\])

No.

### md:in(0, \[2, -3, -1, 1, -4, 0\])

Yes.

### md:list(\[2, -3, -1, 1, -4, 0\])

Yes.

### md:member(0, \[2, -3, -1, 1, -4, 0\])

Yes.

### md:member(0, \[-3, -1, 1, -4, 0\])

Yes.

### md:member(0, \[-1, 1, -4, 0\])

Yes.

### md:in(8, \[1, 6, 2, 5, 8, 4\])

Yes.

### md:member(8, \[1, 6, 2, 5, 8, 4\])

Yes.

### md:member(8, \[6, 2, 5, 8, 4\])

Yes.

### md:member(8, \[2, 5, 8, 4\])

Yes.

### md:in(1, \[1, 6, 4, 2, 7, 3\])

Yes.

### md:list(\[1, 6, 4, 2, 7, 3\])

Yes.

### md:member(1, \[1, 6, 4, 2, 7, 3\])

Yes.

### md:member(1, \[6, 4, 2, 7, 3\])

No.

### md:in(2, \[1, 6, 4, 2, 7, 3\])

Yes.

### md:member(2, \[1, 6, 4, 2, 7, 3\])

Yes.

### md:member(2, \[6, 4, 2, 7, 3\])

Yes.

### md:in(3, \[1, 6, 4, 2, 7, 3\])

Yes.

### md:member(3, \[1, 6, 4, 2, 7, 3\])

Yes.

### md:member(3, \[6, 4, 2, 7, 3\])

Yes.

### md:in(4, \[1, 6, 4, 2, 7, 3\])

Yes.

### md:member(4, \[1, 6, 4, 2, 7, 3\])

Yes.

### md:member(4, \[6, 4, 2, 7, 3\])

Yes.

### md:in(5, \[1, 6, 4, 2, 7, 3\])

No.

### md:member(5, \[1, 6, 4, 2, 7, 3\])

No.

### md:member(5, \[6, 4, 2, 7, 3\])

No.

### md:in(12, \[9, 12, 6, 7, 8, 2\])

Yes.

### md:list(\[9, 12, 6, 7, 8, 2\])

Yes.

### md:member(12, \[9, 12, 6, 7, 8, 2\])

Yes.

### md:member(12, \[12, 6, 7, 8, 2\])

Yes.

### md:in(6, \[1, 6, 4, 2, 7, 3\])

Yes.

### md:member(6, \[1, 6, 4, 2, 7, 3\])

Yes.

### md:member(6, \[6, 4, 2, 7, 3\])

Yes.

### md:in(7, \[1, 6, 4, 2, 7, 3\])

Yes.

### md:member(7, \[1, 6, 4, 2, 7, 3\])

Yes.

### md:member(7, \[6, 4, 2, 7, 3\])

Yes.

### md:in(8, \[1, 6, 4, 2, 7, 3\])

No.

### md:member(8, \[1, 6, 4, 2, 7, 3\])

No.

### md:member(8, \[6, 4, 2, 7, 3\])

No.

### md:in(15, \[9, 12, 6, 7, 8, 2\])

No.

### md:member(15, \[9, 12, 6, 7, 8, 2\])

No.

### md:member(15, \[12, 6, 7, 8, 2\])

No.

### md:member(15, \[6, 7, 8, 2\])

No.

### md:member(15, \[7, 8, 2\])

No.

### md:in(-1, \[3, -2, 2, -1, -4, 0\])

Yes.

### md:list(\[3, -2, 2, -1, -4, 0\])

Yes.

### md:member(-1, \[3, -2, 2, -1, -4, 0\])

Yes.

### md:member(-1, \[-2, 2, -1, -4, 0\])

Yes.

### md:member(-1, \[2, -1, -4, 0\])

Yes.

### md:in(1, \[1, 6, 4, 2, 7, 5\])

Yes.

### md:list(\[1, 6, 4, 2, 7, 5\])

Yes.

### md:member(1, \[1, 6, 4, 2, 7, 5\])

Yes.

### md:member(1, \[6, 4, 2, 7, 5\])

No.

### md:member(1, \[4, 2, 7, 5\])

No.

### md:in(2, \[1, 6, 4, 2, 7, 5\])

Yes.

### md:member(2, \[1, 6, 4, 2, 7, 5\])

Yes.

### md:member(2, \[6, 4, 2, 7, 5\])

Yes.

### md:member(2, \[4, 2, 7, 5\])

Yes.

### md:in(3, \[1, 6, 4, 2, 7, 5\])

No.

### md:member(3, \[1, 6, 4, 2, 7, 5\])

No.

### md:member(3, \[6, 4, 2, 7, 5\])

No.

### md:member(3, \[4, 2, 7, 5\])

No.

### md:in(10, \[11, 12, 6, 7, 8, 2\])

No.

### md:list(\[11, 12, 6, 7, 8, 2\])

Yes.

### md:member(10, \[11, 12, 6, 7, 8, 2\])

No.

### md:member(10, \[12, 6, 7, 8, 2\])

No.

### md:in(4, \[1, -2, 2, -1, -4, 0\])

No.

### md:list(\[1, -2, 2, -1, -4, 0\])

Yes.

### md:member(4, \[1, -2, 2, -1, -4, 0\])

No.

### md:member(4, \[-2, 2, -1, -4, 0\])

No.

### md:member(4, \[2, -1, -4, 0\])

No.

### md:member(4, \[-1, -4, 0\])

No.

### md:member(4, \[-4, 0\])

No.

### md:join(\[`all([1, 6, 4, 2, 7, 5])`, `one(3)`\], ?Q)

- md:join(\[`all([1, 6, 4, 2, 7, 5])`, `one(3)`\], \[1, 6, 4, 2, 7, 5, 3\])

### md:append(\[1, 6, 4, 2, 7, 5\], \[3\], ?P20)

- md:append(\[1, 6, 4, 2, 7, 5\], \[3\], \[1, 6, 4, 2, 7, 5, 3\])

### md:append(\[6, 4, 2, 7, 5\], \[3\], ?Q20)

- md:append(\[6, 4, 2, 7, 5\], \[3\], \[6, 4, 2, 7, 5, 3\])

### md:append(\[4, 2, 7, 5\], \[3\], ?R20)

- md:append(\[4, 2, 7, 5\], \[3\], \[4, 2, 7, 5, 3\])

### md:append(\[2, 7, 5\], \[3\], ?S20)

- md:append(\[2, 7, 5\], \[3\], \[2, 7, 5, 3\])

### md:in(4, \[1, 6, 4, 2, 7, 5\])

Yes.

### md:member(4, \[1, 6, 4, 2, 7, 5\])

Yes.

### md:member(4, \[6, 4, 2, 7, 5\])

Yes.

### md:member(4, \[4, 2, 7, 5\])

Yes.

### md:in(5, \[1, 6, 4, 2, 7, 5\])

Yes.

### md:member(5, \[1, 6, 4, 2, 7, 5\])

Yes.

### md:member(5, \[6, 4, 2, 7, 5\])

Yes.

### md:member(5, \[4, 2, 7, 5\])

Yes.

### md:in(6, \[1, 6, 4, 2, 7, 5\])

Yes.

### md:member(6, \[1, 6, 4, 2, 7, 5\])

Yes.

### md:member(6, \[6, 4, 2, 7, 5\])

Yes.

### md:member(6, \[4, 2, 7, 5\])

No.

### md:in(7, \[1, 6, 4, 2, 7, 5\])

Yes.

### md:member(7, \[1, 6, 4, 2, 7, 5\])

Yes.

### md:member(7, \[6, 4, 2, 7, 5\])

Yes.

### md:member(7, \[4, 2, 7, 5\])

Yes.

### md:in(8, \[1, 6, 4, 2, 7, 5\])

No.

### md:member(8, \[1, 6, 4, 2, 7, 5\])

No.

### md:member(8, \[6, 4, 2, 7, 5\])

No.

### md:member(8, \[4, 2, 7, 5\])

No.

### md:in(15, \[11, 12, 6, 7, 8, 2\])

No.

### md:member(15, \[11, 12, 6, 7, 8, 2\])

No.

### md:in(-1, \[1, -2, 2, -1, -4, 0\])

Yes.

### md:member(-1, \[1, -2, 2, -1, -4, 0\])

Yes.

### md:in(1, \[1, 6, 4, 2, 8, 3\])

Yes.

### md:list(\[1, 6, 4, 2, 8, 3\])

Yes.

### md:member(1, \[1, 6, 4, 2, 8, 3\])

Yes.

### md:member(1, \[6, 4, 2, 8, 3\])

No.

### md:in(2, \[1, 6, 4, 2, 8, 3\])

Yes.

### md:member(2, \[1, 6, 4, 2, 8, 3\])

Yes.

### md:member(2, \[6, 4, 2, 8, 3\])

Yes.

### md:in(3, \[1, 6, 4, 2, 8, 3\])

Yes.

### md:member(3, \[1, 6, 4, 2, 8, 3\])

Yes.

### md:member(3, \[6, 4, 2, 8, 3\])

Yes.

### md:in(4, \[1, 6, 4, 2, 8, 3\])

Yes.

### md:member(4, \[1, 6, 4, 2, 8, 3\])

Yes.

### md:member(4, \[6, 4, 2, 8, 3\])

Yes.

### md:in(5, \[1, 6, 4, 2, 8, 3\])

No.

### md:member(5, \[1, 6, 4, 2, 8, 3\])

No.

### md:member(5, \[6, 4, 2, 8, 3\])

No.

### md:in(12, \[9, 13, 6, 7, 8, 2\])

No.

### md:list(\[9, 13, 6, 7, 8, 2\])

Yes.

### md:member(12, \[9, 13, 6, 7, 8, 2\])

No.

### md:member(12, \[13, 6, 7, 8, 2\])

No.

### md:in(2, \[3, -3, 2, -1, -4, 0\])

Yes.

### md:list(\[3, -3, 2, -1, -4, 0\])

Yes.

### md:member(2, \[3, -3, 2, -1, -4, 0\])

Yes.

### md:member(2, \[-3, 2, -1, -4, 0\])

Yes.

### md:member(2, \[2, -1, -4, 0\])

Yes.

### md:in(6, \[1, 6, 4, 2, 8, 3\])

Yes.

### md:member(6, \[1, 6, 4, 2, 8, 3\])

Yes.

### md:member(6, \[6, 4, 2, 8, 3\])

Yes.

### md:in(7, \[1, 6, 4, 2, 8, 3\])

No.

### md:member(7, \[1, 6, 4, 2, 8, 3\])

No.

### md:member(7, \[6, 4, 2, 8, 3\])

No.

### md:in(14, \[9, 13, 6, 7, 8, 2\])

No.

### md:member(14, \[9, 13, 6, 7, 8, 2\])

No.

### md:member(14, \[13, 6, 7, 8, 2\])

No.

### md:in(0, \[3, -3, 2, -1, -4, 0\])

Yes.

### md:member(0, \[3, -3, 2, -1, -4, 0\])

Yes.

### md:member(0, \[-3, 2, -1, -4, 0\])

Yes.

### md:in(8, \[1, 6, 4, 2, 8, 3\])

Yes.

### md:member(8, \[1, 6, 4, 2, 8, 3\])

Yes.

### md:member(8, \[6, 4, 2, 8, 3\])

Yes.

### md:in(1, \[1, 6, 4, 2, 8, 5\])

Yes.

### md:list(\[1, 6, 4, 2, 8, 5\])

Yes.

### md:member(1, \[1, 6, 4, 2, 8, 5\])

Yes.

### md:member(1, \[6, 4, 2, 8, 5\])

No.

### md:member(1, \[4, 2, 8, 5\])

No.

### md:in(2, \[1, 6, 4, 2, 8, 5\])

Yes.

### md:member(2, \[1, 6, 4, 2, 8, 5\])

Yes.

### md:member(2, \[6, 4, 2, 8, 5\])

Yes.

### md:member(2, \[4, 2, 8, 5\])

Yes.

### md:in(3, \[1, 6, 4, 2, 8, 5\])

No.

### md:member(3, \[1, 6, 4, 2, 8, 5\])

No.

### md:member(3, \[6, 4, 2, 8, 5\])

No.

### md:member(3, \[4, 2, 8, 5\])

No.

### md:in(10, \[11, 13, 6, 7, 8, 2\])

No.

### md:list(\[11, 13, 6, 7, 8, 2\])

Yes.

### md:member(10, \[11, 13, 6, 7, 8, 2\])

No.

### md:member(10, \[13, 6, 7, 8, 2\])

No.

### md:in(4, \[1, -3, 2, -1, -4, 0\])

No.

### md:list(\[1, -3, 2, -1, -4, 0\])

Yes.

### md:member(4, \[1, -3, 2, -1, -4, 0\])

No.

### md:member(4, \[-3, 2, -1, -4, 0\])

No.

### md:join(\[`all([1, 6, 4, 2, 8, 5])`, `one(3)`\], ?Q)

- md:join(\[`all([1, 6, 4, 2, 8, 5])`, `one(3)`\], \[1, 6, 4, 2, 8, 5, 3\])

### md:append(\[1, 6, 4, 2, 8, 5\], \[3\], ?T20)

- md:append(\[1, 6, 4, 2, 8, 5\], \[3\], \[1, 6, 4, 2, 8, 5, 3\])

### md:append(\[6, 4, 2, 8, 5\], \[3\], ?U20)

- md:append(\[6, 4, 2, 8, 5\], \[3\], \[6, 4, 2, 8, 5, 3\])

### md:append(\[4, 2, 8, 5\], \[3\], ?V20)

- md:append(\[4, 2, 8, 5\], \[3\], \[4, 2, 8, 5, 3\])

### md:append(\[2, 8, 5\], \[3\], ?W20)

- md:append(\[2, 8, 5\], \[3\], \[2, 8, 5, 3\])

### md:in(4, \[1, 6, 4, 2, 8, 5\])

Yes.

### md:member(4, \[1, 6, 4, 2, 8, 5\])

Yes.

### md:member(4, \[6, 4, 2, 8, 5\])

Yes.

### md:member(4, \[4, 2, 8, 5\])

Yes.

### md:in(5, \[1, 6, 4, 2, 8, 5\])

Yes.

### md:member(5, \[1, 6, 4, 2, 8, 5\])

Yes.

### md:member(5, \[6, 4, 2, 8, 5\])

Yes.

### md:member(5, \[4, 2, 8, 5\])

Yes.

### md:in(6, \[1, 6, 4, 2, 8, 5\])

Yes.

### md:member(6, \[1, 6, 4, 2, 8, 5\])

Yes.

### md:member(6, \[6, 4, 2, 8, 5\])

Yes.

### md:member(6, \[4, 2, 8, 5\])

No.

### md:in(7, \[1, 6, 4, 2, 8, 5\])

No.

### md:member(7, \[1, 6, 4, 2, 8, 5\])

No.

### md:member(7, \[6, 4, 2, 8, 5\])

No.

### md:member(7, \[4, 2, 8, 5\])

No.

### md:in(14, \[11, 13, 6, 7, 8, 2\])

No.

### md:member(14, \[11, 13, 6, 7, 8, 2\])

No.

### md:in(0, \[1, -3, 2, -1, -4, 0\])

Yes.

### md:member(0, \[1, -3, 2, -1, -4, 0\])

Yes.

### md:in(8, \[1, 6, 4, 2, 8, 5\])

Yes.

### md:member(8, \[1, 6, 4, 2, 8, 5\])

Yes.

### md:member(8, \[6, 4, 2, 8, 5\])

Yes.

### md:member(8, \[4, 2, 8, 5\])

Yes.

### md:in(1, \[1, 6, 8, 2, 4, 7\])

Yes.

### md:list(\[1, 6, 8, 2, 4, 7\])

Yes.

### md:member(1, \[1, 6, 8, 2, 4, 7\])

Yes.

### md:member(1, \[6, 8, 2, 4, 7\])

No.

### md:in(2, \[1, 6, 8, 2, 4, 7\])

Yes.

### md:member(2, \[1, 6, 8, 2, 4, 7\])

Yes.

### md:member(2, \[6, 8, 2, 4, 7\])

Yes.

### md:in(3, \[1, 6, 8, 2, 4, 7\])

No.

### md:member(3, \[1, 6, 8, 2, 4, 7\])

No.

### md:member(3, \[6, 8, 2, 4, 7\])

No.

### md:in(10, \[13, 9, 6, 11, 8, 2\])

No.

### md:list(\[13, 9, 6, 11, 8, 2\])

Yes.

### md:member(10, \[13, 9, 6, 11, 8, 2\])

No.

### md:member(10, \[9, 6, 11, 8, 2\])

No.

### md:in(4, \[-1, 1, 2, -5, -4, 0\])

No.

### md:list(\[-1, 1, 2, -5, -4, 0\])

Yes.

### md:member(4, \[-1, 1, 2, -5, -4, 0\])

No.

### md:member(4, \[1, 2, -5, -4, 0\])

No.

### md:member(4, \[2, -5, -4, 0\])

No.

### md:member(4, \[-5, -4, 0\])

No.

### md:join(\[`all([1, 6, 8, 2, 4, 7])`, `one(3)`\], ?Q)

- md:join(\[`all([1, 6, 8, 2, 4, 7])`, `one(3)`\], \[1, 6, 8, 2, 4, 7, 3\])

### md:append(\[1, 6, 8, 2, 4, 7\], \[3\], ?X20)

- md:append(\[1, 6, 8, 2, 4, 7\], \[3\], \[1, 6, 8, 2, 4, 7, 3\])

### md:append(\[6, 8, 2, 4, 7\], \[3\], ?Y20)

- md:append(\[6, 8, 2, 4, 7\], \[3\], \[6, 8, 2, 4, 7, 3\])

### md:in(4, \[1, 6, 8, 2, 4, 7\])

Yes.

### md:member(4, \[1, 6, 8, 2, 4, 7\])

Yes.

### md:member(4, \[6, 8, 2, 4, 7\])

Yes.

### md:in(5, \[1, 6, 8, 2, 4, 7\])

No.

### md:member(5, \[1, 6, 8, 2, 4, 7\])

No.

### md:member(5, \[6, 8, 2, 4, 7\])

No.

### md:in(12, \[13, 9, 6, 11, 8, 2\])

No.

### md:member(12, \[13, 9, 6, 11, 8, 2\])

No.

### md:member(12, \[9, 6, 11, 8, 2\])

No.

### md:in(2, \[-1, 1, 2, -5, -4, 0\])

Yes.

### md:member(2, \[-1, 1, 2, -5, -4, 0\])

Yes.

### md:member(2, \[1, 2, -5, -4, 0\])

Yes.

### md:in(6, \[1, 6, 8, 2, 4, 7\])

Yes.

### md:member(6, \[1, 6, 8, 2, 4, 7\])

Yes.

### md:member(6, \[6, 8, 2, 4, 7\])

Yes.

### md:in(7, \[1, 6, 8, 2, 4, 7\])

Yes.

### md:member(7, \[1, 6, 8, 2, 4, 7\])

Yes.

### md:member(7, \[6, 8, 2, 4, 7\])

Yes.

### md:in(8, \[1, 6, 8, 2, 4, 7\])

Yes.

### md:member(8, \[1, 6, 8, 2, 4, 7\])

Yes.

### md:member(8, \[6, 8, 2, 4, 7\])

Yes.

### md:in(1, \[1, 6, 8, 2, 7, 3\])

Yes.

### md:list(\[1, 6, 8, 2, 7, 3\])

Yes.

### md:member(1, \[1, 6, 8, 2, 7, 3\])

Yes.

### md:member(1, \[6, 8, 2, 7, 3\])

No.

### md:in(2, \[1, 6, 8, 2, 7, 3\])

Yes.

### md:member(2, \[1, 6, 8, 2, 7, 3\])

Yes.

### md:member(2, \[6, 8, 2, 7, 3\])

Yes.

### md:in(3, \[1, 6, 8, 2, 7, 3\])

Yes.

### md:member(3, \[1, 6, 8, 2, 7, 3\])

Yes.

### md:member(3, \[6, 8, 2, 7, 3\])

Yes.

### md:in(4, \[1, 6, 8, 2, 7, 3\])

No.

### md:member(4, \[1, 6, 8, 2, 7, 3\])

No.

### md:member(4, \[6, 8, 2, 7, 3\])

No.

### md:in(11, \[9, 12, 6, 11, 8, 2\])

Yes.

### md:list(\[9, 12, 6, 11, 8, 2\])

Yes.

### md:member(11, \[9, 12, 6, 11, 8, 2\])

Yes.

### md:in(5, \[1, 6, 8, 2, 7, 3\])

No.

### md:member(5, \[1, 6, 8, 2, 7, 3\])

No.

### md:member(5, \[6, 8, 2, 7, 3\])

No.

### md:in(12, \[9, 12, 6, 11, 8, 2\])

Yes.

### md:member(12, \[9, 12, 6, 11, 8, 2\])

Yes.

### md:member(12, \[12, 6, 11, 8, 2\])

Yes.

### md:in(6, \[1, 6, 8, 2, 7, 3\])

Yes.

### md:member(6, \[1, 6, 8, 2, 7, 3\])

Yes.

### md:member(6, \[6, 8, 2, 7, 3\])

Yes.

### md:in(7, \[1, 6, 8, 2, 7, 3\])

Yes.

### md:member(7, \[1, 6, 8, 2, 7, 3\])

Yes.

### md:member(7, \[6, 8, 2, 7, 3\])

Yes.

### md:in(8, \[1, 6, 8, 2, 7, 3\])

Yes.

### md:member(8, \[1, 6, 8, 2, 7, 3\])

Yes.

### md:member(8, \[6, 8, 2, 7, 3\])

Yes.

### md:in(1, \[1, 6, 8, 3, 7, 4\])

Yes.

### md:list(\[1, 6, 8, 3, 7, 4\])

Yes.

### md:member(1, \[1, 6, 8, 3, 7, 4\])

Yes.

### md:member(1, \[6, 8, 3, 7, 4\])

No.

### md:member(1, \[8, 3, 7, 4\])

No.

### md:member(1, \[3, 7, 4\])

No.

### md:in(2, \[1, 6, 8, 3, 7, 4\])

No.

### md:member(2, \[1, 6, 8, 3, 7, 4\])

No.

### md:member(2, \[6, 8, 3, 7, 4\])

No.

### md:member(2, \[8, 3, 7, 4\])

No.

### md:member(2, \[3, 7, 4\])

No.

### md:in(9, \[10, 12, 7, 11, 8, 2\])

No.

### md:list(\[10, 12, 7, 11, 8, 2\])

Yes.

### md:member(9, \[10, 12, 7, 11, 8, 2\])

No.

### md:member(9, \[12, 7, 11, 8, 2\])

No.

### md:in(5, \[2, -2, 1, -5, -4, 0\])

No.

### md:list(\[2, -2, 1, -5, -4, 0\])

Yes.

### md:member(5, \[2, -2, 1, -5, -4, 0\])

No.

### md:member(5, \[-2, 1, -5, -4, 0\])

No.

### md:member(5, \[1, -5, -4, 0\])

No.

### md:member(5, \[-5, -4, 0\])

No.

### md:member(5, \[-4, 0\])

No.

### md:join(\[`all([1, 6, 8, 3, 7, 4])`, `one(2)`\], ?Q)

- md:join(\[`all([1, 6, 8, 3, 7, 4])`, `one(2)`\], \[1, 6, 8, 3, 7, 4, 2\])

### md:append(\[1, 6, 8, 3, 7, 4\], \[2\], ?Z20)

- md:append(\[1, 6, 8, 3, 7, 4\], \[2\], \[1, 6, 8, 3, 7, 4, 2\])

### md:append(\[6, 8, 3, 7, 4\], \[2\], ?A21)

- md:append(\[6, 8, 3, 7, 4\], \[2\], \[6, 8, 3, 7, 4, 2\])

### md:append(\[8, 3, 7, 4\], \[2\], ?B21)

- md:append(\[8, 3, 7, 4\], \[2\], \[8, 3, 7, 4, 2\])

### md:append(\[3, 7, 4\], \[2\], ?C21)

- md:append(\[3, 7, 4\], \[2\], \[3, 7, 4, 2\])

### md:in(3, \[1, 6, 8, 3, 7, 4\])

Yes.

### md:member(3, \[1, 6, 8, 3, 7, 4\])

Yes.

### md:member(3, \[6, 8, 3, 7, 4\])

Yes.

### md:member(3, \[8, 3, 7, 4\])

Yes.

### md:member(3, \[3, 7, 4\])

Yes.

### md:in(4, \[1, 6, 8, 3, 7, 4\])

Yes.

### md:member(4, \[1, 6, 8, 3, 7, 4\])

Yes.

### md:member(4, \[6, 8, 3, 7, 4\])

Yes.

### md:member(4, \[8, 3, 7, 4\])

Yes.

### md:member(4, \[3, 7, 4\])

Yes.

### md:in(5, \[1, 6, 8, 3, 7, 4\])

No.

### md:member(5, \[1, 6, 8, 3, 7, 4\])

No.

### md:member(5, \[6, 8, 3, 7, 4\])

No.

### md:member(5, \[8, 3, 7, 4\])

No.

### md:member(5, \[3, 7, 4\])

No.

### md:in(12, \[10, 12, 7, 11, 8, 2\])

Yes.

### md:member(12, \[10, 12, 7, 11, 8, 2\])

Yes.

### md:member(12, \[12, 7, 11, 8, 2\])

Yes.

### md:in(6, \[1, 6, 8, 3, 7, 4\])

Yes.

### md:member(6, \[1, 6, 8, 3, 7, 4\])

Yes.

### md:member(6, \[6, 8, 3, 7, 4\])

Yes.

### md:member(6, \[8, 3, 7, 4\])

No.

### md:member(6, \[3, 7, 4\])

No.

### md:in(7, \[1, 6, 8, 3, 7, 4\])

Yes.

### md:member(7, \[1, 6, 8, 3, 7, 4\])

Yes.

### md:member(7, \[6, 8, 3, 7, 4\])

Yes.

### md:member(7, \[8, 3, 7, 4\])

Yes.

### md:member(7, \[3, 7, 4\])

Yes.

### md:in(8, \[1, 6, 8, 3, 7, 4\])

Yes.

### md:member(8, \[1, 6, 8, 3, 7, 4\])

Yes.

### md:member(8, \[6, 8, 3, 7, 4\])

Yes.

### md:member(8, \[8, 3, 7, 4\])

Yes.

### md:member(8, \[3, 7, 4\])

No.

### md:in(1, \[1, 6, 8, 5, 2, 4\])

Yes.

### md:list(\[1, 6, 8, 5, 2, 4\])

Yes.

### md:member(1, \[1, 6, 8, 5, 2, 4\])

Yes.

### md:member(1, \[6, 8, 5, 2, 4\])

No.

### md:in(2, \[1, 6, 8, 5, 2, 4\])

Yes.

### md:member(2, \[1, 6, 8, 5, 2, 4\])

Yes.

### md:member(2, \[6, 8, 5, 2, 4\])

Yes.

### md:in(3, \[1, 6, 8, 5, 2, 4\])

No.

### md:member(3, \[1, 6, 8, 5, 2, 4\])

No.

### md:member(3, \[6, 8, 5, 2, 4\])

No.

### md:in(10, \[10, 7, 9, 11, 8, 2\])

Yes.

### md:list(\[10, 7, 9, 11, 8, 2\])

Yes.

### md:member(10, \[10, 7, 9, 11, 8, 2\])

Yes.

### md:in(4, \[1, 6, 8, 5, 2, 4\])

Yes.

### md:member(4, \[1, 6, 8, 5, 2, 4\])

Yes.

### md:member(4, \[6, 8, 5, 2, 4\])

Yes.

### md:in(5, \[1, 6, 8, 5, 2, 4\])

Yes.

### md:member(5, \[1, 6, 8, 5, 2, 4\])

Yes.

### md:member(5, \[6, 8, 5, 2, 4\])

Yes.

### md:in(6, \[1, 6, 8, 5, 2, 4\])

Yes.

### md:member(6, \[1, 6, 8, 5, 2, 4\])

Yes.

### md:member(6, \[6, 8, 5, 2, 4\])

Yes.

### md:in(7, \[1, 6, 8, 5, 2, 4\])

No.

### md:member(7, \[1, 6, 8, 5, 2, 4\])

No.

### md:member(7, \[6, 8, 5, 2, 4\])

No.

### md:in(14, \[10, 7, 9, 11, 8, 2\])

No.

### md:member(14, \[10, 7, 9, 11, 8, 2\])

No.

### md:member(14, \[7, 9, 11, 8, 2\])

No.

### md:member(14, \[9, 11, 8, 2\])

No.

### md:member(14, \[11, 8, 2\])

No.

### md:in(0, \[2, 3, -1, -5, -4, 0\])

Yes.

### md:list(\[2, 3, -1, -5, -4, 0\])

Yes.

### md:member(0, \[2, 3, -1, -5, -4, 0\])

Yes.

### md:member(0, \[3, -1, -5, -4, 0\])

Yes.

### md:member(0, \[-1, -5, -4, 0\])

Yes.

### md:in(8, \[1, 6, 8, 5, 2, 4\])

Yes.

### md:member(8, \[1, 6, 8, 5, 2, 4\])

Yes.

### md:member(8, \[6, 8, 5, 2, 4\])

Yes.

### md:in(1, \[1, 6, 8, 5, 7, 4\])

Yes.

### md:list(\[1, 6, 8, 5, 7, 4\])

Yes.

### md:member(1, \[1, 6, 8, 5, 7, 4\])

Yes.

### md:member(1, \[6, 8, 5, 7, 4\])

No.

### md:in(2, \[1, 6, 8, 5, 7, 4\])

No.

### md:member(2, \[1, 6, 8, 5, 7, 4\])

No.

### md:member(2, \[6, 8, 5, 7, 4\])

No.

### md:in(9, \[10, 12, 9, 11, 8, 2\])

Yes.

### md:list(\[10, 12, 9, 11, 8, 2\])

Yes.

### md:member(9, \[10, 12, 9, 11, 8, 2\])

Yes.

### md:in(3, \[1, 6, 8, 5, 7, 4\])

No.

### md:member(3, \[1, 6, 8, 5, 7, 4\])

No.

### md:member(3, \[6, 8, 5, 7, 4\])

No.

### md:in(10, \[10, 12, 9, 11, 8, 2\])

Yes.

### md:member(10, \[10, 12, 9, 11, 8, 2\])

Yes.

### md:in(4, \[1, 6, 8, 5, 7, 4\])

Yes.

### md:member(4, \[1, 6, 8, 5, 7, 4\])

Yes.

### md:member(4, \[6, 8, 5, 7, 4\])

Yes.

### md:in(5, \[1, 6, 8, 5, 7, 4\])

Yes.

### md:member(5, \[1, 6, 8, 5, 7, 4\])

Yes.

### md:member(5, \[6, 8, 5, 7, 4\])

Yes.

### md:in(6, \[1, 6, 8, 5, 7, 4\])

Yes.

### md:member(6, \[1, 6, 8, 5, 7, 4\])

Yes.

### md:member(6, \[6, 8, 5, 7, 4\])

Yes.

### md:in(7, \[1, 6, 8, 5, 7, 4\])

Yes.

### md:member(7, \[1, 6, 8, 5, 7, 4\])

Yes.

### md:member(7, \[6, 8, 5, 7, 4\])

Yes.

### md:in(8, \[1, 6, 8, 5, 7, 4\])

Yes.

### md:member(8, \[1, 6, 8, 5, 7, 4\])

Yes.

### md:member(8, \[6, 8, 5, 7, 4\])

Yes.

### md:in(1, \[1, 7, 2, 8, 6, 4\])

Yes.

### md:list(\[1, 7, 2, 8, 6, 4\])

Yes.

### md:member(1, \[1, 7, 2, 8, 6, 4\])

Yes.

### md:member(1, \[7, 2, 8, 6, 4\])

No.

### md:in(2, \[1, 7, 2, 8, 6, 4\])

Yes.

### md:member(2, \[1, 7, 2, 8, 6, 4\])

Yes.

### md:member(2, \[7, 2, 8, 6, 4\])

Yes.

### md:in(3, \[1, 7, 2, 8, 6, 4\])

No.

### md:member(3, \[1, 7, 2, 8, 6, 4\])

No.

### md:member(3, \[7, 2, 8, 6, 4\])

No.

### md:in(10, \[10, 11, 12, 5, 9, 2\])

Yes.

### md:list(\[10, 11, 12, 5, 9, 2\])

Yes.

### md:member(10, \[10, 11, 12, 5, 9, 2\])

Yes.

### md:in(4, \[1, 7, 2, 8, 6, 4\])

Yes.

### md:member(4, \[1, 7, 2, 8, 6, 4\])

Yes.

### md:member(4, \[7, 2, 8, 6, 4\])

Yes.

### md:in(5, \[1, 7, 2, 8, 6, 4\])

No.

### md:member(5, \[1, 7, 2, 8, 6, 4\])

No.

### md:member(5, \[7, 2, 8, 6, 4\])

No.

### md:in(12, \[10, 11, 12, 5, 9, 2\])

Yes.

### md:member(12, \[10, 11, 12, 5, 9, 2\])

Yes.

### md:member(12, \[11, 12, 5, 9, 2\])

Yes.

### md:in(6, \[1, 7, 2, 8, 6, 4\])

Yes.

### md:member(6, \[1, 7, 2, 8, 6, 4\])

Yes.

### md:member(6, \[7, 2, 8, 6, 4\])

Yes.

### md:in(7, \[1, 7, 2, 8, 6, 4\])

Yes.

### md:member(7, \[1, 7, 2, 8, 6, 4\])

Yes.

### md:member(7, \[7, 2, 8, 6, 4\])

Yes.

### md:in(8, \[1, 7, 2, 8, 6, 4\])

Yes.

### md:member(8, \[1, 7, 2, 8, 6, 4\])

Yes.

### md:member(8, \[7, 2, 8, 6, 4\])

Yes.

### md:in(1, \[1, 7, 4, 2, 8, 5\])

Yes.

### md:list(\[1, 7, 4, 2, 8, 5\])

Yes.

### md:member(1, \[1, 7, 4, 2, 8, 5\])

Yes.

### md:member(1, \[7, 4, 2, 8, 5\])

No.

### md:in(2, \[1, 7, 4, 2, 8, 5\])

Yes.

### md:member(2, \[1, 7, 4, 2, 8, 5\])

Yes.

### md:member(2, \[7, 4, 2, 8, 5\])

Yes.

### md:in(3, \[1, 7, 4, 2, 8, 5\])

No.

### md:member(3, \[1, 7, 4, 2, 8, 5\])

No.

### md:member(3, \[7, 4, 2, 8, 5\])

No.

### md:in(10, \[11, 13, 6, 7, 9, 2\])

No.

### md:list(\[11, 13, 6, 7, 9, 2\])

Yes.

### md:member(10, \[11, 13, 6, 7, 9, 2\])

No.

### md:member(10, \[13, 6, 7, 9, 2\])

No.

### md:in(4, \[1, -3, 2, -1, -5, 0\])

No.

### md:list(\[1, -3, 2, -1, -5, 0\])

Yes.

### md:member(4, \[1, -3, 2, -1, -5, 0\])

No.

### md:member(4, \[-3, 2, -1, -5, 0\])

No.

### md:member(4, \[2, -1, -5, 0\])

No.

### md:join(\[`all([1, 7, 4, 2, 8, 5])`, `one(3)`\], ?Q)

- md:join(\[`all([1, 7, 4, 2, 8, 5])`, `one(3)`\], \[1, 7, 4, 2, 8, 5, 3\])

### md:append(\[1, 7, 4, 2, 8, 5\], \[3\], ?D21)

- md:append(\[1, 7, 4, 2, 8, 5\], \[3\], \[1, 7, 4, 2, 8, 5, 3\])

### md:append(\[7, 4, 2, 8, 5\], \[3\], ?E21)

- md:append(\[7, 4, 2, 8, 5\], \[3\], \[7, 4, 2, 8, 5, 3\])

### md:in(4, \[1, 7, 4, 2, 8, 5\])

Yes.

### md:member(4, \[1, 7, 4, 2, 8, 5\])

Yes.

### md:member(4, \[7, 4, 2, 8, 5\])

Yes.

### md:in(5, \[1, 7, 4, 2, 8, 5\])

Yes.

### md:member(5, \[1, 7, 4, 2, 8, 5\])

Yes.

### md:member(5, \[7, 4, 2, 8, 5\])

Yes.

### md:in(6, \[1, 7, 4, 2, 8, 5\])

No.

### md:member(6, \[1, 7, 4, 2, 8, 5\])

No.

### md:member(6, \[7, 4, 2, 8, 5\])

No.

### md:in(13, \[11, 13, 6, 7, 9, 2\])

Yes.

### md:member(13, \[11, 13, 6, 7, 9, 2\])

Yes.

### md:member(13, \[13, 6, 7, 9, 2\])

Yes.

### md:in(7, \[1, 7, 4, 2, 8, 5\])

Yes.

### md:member(7, \[1, 7, 4, 2, 8, 5\])

Yes.

### md:member(7, \[7, 4, 2, 8, 5\])

Yes.

### md:in(8, \[1, 7, 4, 2, 8, 5\])

Yes.

### md:member(8, \[1, 7, 4, 2, 8, 5\])

Yes.

### md:member(8, \[7, 4, 2, 8, 5\])

Yes.

### md:in(1, \[1, 7, 4, 6, 3, 5\])

Yes.

### md:list(\[1, 7, 4, 6, 3, 5\])

Yes.

### md:member(1, \[1, 7, 4, 6, 3, 5\])

Yes.

### md:member(1, \[7, 4, 6, 3, 5\])

No.

### md:member(1, \[4, 6, 3, 5\])

No.

### md:member(1, \[6, 3, 5\])

No.

### md:in(2, \[1, 7, 4, 6, 3, 5\])

No.

### md:member(2, \[1, 7, 4, 6, 3, 5\])

No.

### md:member(2, \[7, 4, 6, 3, 5\])

No.

### md:member(2, \[4, 6, 3, 5\])

No.

### md:member(2, \[6, 3, 5\])

No.

### md:in(9, \[11, 8, 10, 7, 9, 2\])

Yes.

### md:list(\[11, 8, 10, 7, 9, 2\])

Yes.

### md:member(9, \[11, 8, 10, 7, 9, 2\])

Yes.

### md:member(9, \[8, 10, 7, 9, 2\])

Yes.

### md:in(3, \[1, 7, 4, 6, 3, 5\])

Yes.

### md:member(3, \[1, 7, 4, 6, 3, 5\])

Yes.

### md:member(3, \[7, 4, 6, 3, 5\])

Yes.

### md:member(3, \[4, 6, 3, 5\])

Yes.

### md:member(3, \[6, 3, 5\])

Yes.

### md:in(4, \[1, 7, 4, 6, 3, 5\])

Yes.

### md:member(4, \[1, 7, 4, 6, 3, 5\])

Yes.

### md:member(4, \[7, 4, 6, 3, 5\])

Yes.

### md:member(4, \[4, 6, 3, 5\])

Yes.

### md:member(4, \[6, 3, 5\])

No.

### md:in(5, \[1, 7, 4, 6, 3, 5\])

Yes.

### md:member(5, \[1, 7, 4, 6, 3, 5\])

Yes.

### md:member(5, \[7, 4, 6, 3, 5\])

Yes.

### md:member(5, \[4, 6, 3, 5\])

Yes.

### md:member(5, \[6, 3, 5\])

Yes.

### md:in(6, \[1, 7, 4, 6, 3, 5\])

Yes.

### md:member(6, \[1, 7, 4, 6, 3, 5\])

Yes.

### md:member(6, \[7, 4, 6, 3, 5\])

Yes.

### md:member(6, \[4, 6, 3, 5\])

Yes.

### md:member(6, \[6, 3, 5\])

Yes.

### md:in(7, \[1, 7, 4, 6, 3, 5\])

Yes.

### md:member(7, \[1, 7, 4, 6, 3, 5\])

Yes.

### md:member(7, \[7, 4, 6, 3, 5\])

Yes.

### md:member(7, \[4, 6, 3, 5\])

No.

### md:member(7, \[6, 3, 5\])

No.

### md:in(8, \[1, 7, 4, 6, 3, 5\])

No.

### md:member(8, \[1, 7, 4, 6, 3, 5\])

No.

### md:member(8, \[7, 4, 6, 3, 5\])

No.

### md:member(8, \[4, 6, 3, 5\])

No.

### md:member(8, \[6, 3, 5\])

No.

### md:in(15, \[11, 8, 10, 7, 9, 2\])

No.

### md:member(15, \[11, 8, 10, 7, 9, 2\])

No.

### md:member(15, \[8, 10, 7, 9, 2\])

No.

### md:member(15, \[10, 7, 9, 2\])

No.

### md:member(15, \[7, 9, 2\])

No.

### md:member(15, \[9, 2\])

No.

### md:in(-1, \[1, 2, -2, -1, -5, 0\])

Yes.

### md:list(\[1, 2, -2, -1, -5, 0\])

Yes.

### md:member(-1, \[1, 2, -2, -1, -5, 0\])

Yes.

### md:member(-1, \[2, -2, -1, -5, 0\])

Yes.

### md:member(-1, \[-2, -1, -5, 0\])

Yes.

### md:in(1, \[1, 7, 4, 6, 8, 2\])

Yes.

### md:list(\[1, 7, 4, 6, 8, 2\])

Yes.

### md:member(1, \[1, 7, 4, 6, 8, 2\])

Yes.

### md:member(1, \[7, 4, 6, 8, 2\])

No.

### md:in(2, \[1, 7, 4, 6, 8, 2\])

Yes.

### md:member(2, \[1, 7, 4, 6, 8, 2\])

Yes.

### md:member(2, \[7, 4, 6, 8, 2\])

Yes.

### md:in(3, \[1, 7, 4, 6, 8, 2\])

No.

### md:member(3, \[1, 7, 4, 6, 8, 2\])

No.

### md:member(3, \[7, 4, 6, 8, 2\])

No.

### md:in(10, \[8, 13, 10, 7, 9, 2\])

Yes.

### md:list(\[8, 13, 10, 7, 9, 2\])

Yes.

### md:member(10, \[8, 13, 10, 7, 9, 2\])

Yes.

### md:member(10, \[13, 10, 7, 9, 2\])

Yes.

### md:in(4, \[1, 7, 4, 6, 8, 2\])

Yes.

### md:member(4, \[1, 7, 4, 6, 8, 2\])

Yes.

### md:member(4, \[7, 4, 6, 8, 2\])

Yes.

### md:in(5, \[1, 7, 4, 6, 8, 2\])

No.

### md:member(5, \[1, 7, 4, 6, 8, 2\])

No.

### md:member(5, \[7, 4, 6, 8, 2\])

No.

### md:in(12, \[8, 13, 10, 7, 9, 2\])

No.

### md:member(12, \[8, 13, 10, 7, 9, 2\])

No.

### md:member(12, \[13, 10, 7, 9, 2\])

No.

### md:member(12, \[10, 7, 9, 2\])

No.

### md:in(2, \[4, -3, -2, -1, -5, 0\])

No.

### md:list(\[4, -3, -2, -1, -5, 0\])

Yes.

### md:member(2, \[4, -3, -2, -1, -5, 0\])

No.

### md:member(2, \[-3, -2, -1, -5, 0\])

No.

### md:join(\[`all([1, 7, 4, 6, 8, 2])`, `one(5)`\], ?Q)

- md:join(\[`all([1, 7, 4, 6, 8, 2])`, `one(5)`\], \[1, 7, 4, 6, 8, 2, 5\])

### md:append(\[1, 7, 4, 6, 8, 2\], \[5\], ?F21)

- md:append(\[1, 7, 4, 6, 8, 2\], \[5\], \[1, 7, 4, 6, 8, 2, 5\])

### md:append(\[7, 4, 6, 8, 2\], \[5\], ?G21)

- md:append(\[7, 4, 6, 8, 2\], \[5\], \[7, 4, 6, 8, 2, 5\])

### md:in(6, \[1, 7, 4, 6, 8, 2\])

Yes.

### md:member(6, \[1, 7, 4, 6, 8, 2\])

Yes.

### md:member(6, \[7, 4, 6, 8, 2\])

Yes.

### md:in(7, \[1, 7, 4, 6, 8, 2\])

Yes.

### md:member(7, \[1, 7, 4, 6, 8, 2\])

Yes.

### md:member(7, \[7, 4, 6, 8, 2\])

Yes.

### md:in(8, \[1, 7, 4, 6, 8, 2\])

Yes.

### md:member(8, \[1, 7, 4, 6, 8, 2\])

Yes.

### md:member(8, \[7, 4, 6, 8, 2\])

Yes.

### md:in(1, \[1, 7, 4, 6, 8, 5\])

Yes.

### md:list(\[1, 7, 4, 6, 8, 5\])

Yes.

### md:member(1, \[1, 7, 4, 6, 8, 5\])

Yes.

### md:member(1, \[7, 4, 6, 8, 5\])

No.

### md:member(1, \[4, 6, 8, 5\])

No.

### md:in(2, \[1, 7, 4, 6, 8, 5\])

No.

### md:member(2, \[1, 7, 4, 6, 8, 5\])

No.

### md:member(2, \[7, 4, 6, 8, 5\])

No.

### md:member(2, \[4, 6, 8, 5\])

No.

### md:in(9, \[11, 13, 10, 7, 9, 2\])

Yes.

### md:list(\[11, 13, 10, 7, 9, 2\])

Yes.

### md:member(9, \[11, 13, 10, 7, 9, 2\])

Yes.

### md:in(3, \[1, 7, 4, 6, 8, 5\])

No.

### md:member(3, \[1, 7, 4, 6, 8, 5\])

No.

### md:member(3, \[7, 4, 6, 8, 5\])

No.

### md:member(3, \[4, 6, 8, 5\])

No.

### md:in(10, \[11, 13, 10, 7, 9, 2\])

Yes.

### md:member(10, \[11, 13, 10, 7, 9, 2\])

Yes.

### md:in(4, \[1, 7, 4, 6, 8, 5\])

Yes.

### md:member(4, \[1, 7, 4, 6, 8, 5\])

Yes.

### md:member(4, \[7, 4, 6, 8, 5\])

Yes.

### md:member(4, \[4, 6, 8, 5\])

Yes.

### md:in(5, \[1, 7, 4, 6, 8, 5\])

Yes.

### md:member(5, \[1, 7, 4, 6, 8, 5\])

Yes.

### md:member(5, \[7, 4, 6, 8, 5\])

Yes.

### md:member(5, \[4, 6, 8, 5\])

Yes.

### md:in(6, \[1, 7, 4, 6, 8, 5\])

Yes.

### md:member(6, \[1, 7, 4, 6, 8, 5\])

Yes.

### md:member(6, \[7, 4, 6, 8, 5\])

Yes.

### md:member(6, \[4, 6, 8, 5\])

Yes.

### md:in(7, \[1, 7, 4, 6, 8, 5\])

Yes.

### md:member(7, \[1, 7, 4, 6, 8, 5\])

Yes.

### md:member(7, \[7, 4, 6, 8, 5\])

Yes.

### md:member(7, \[4, 6, 8, 5\])

No.

### md:in(8, \[1, 7, 4, 6, 8, 5\])

Yes.

### md:member(8, \[1, 7, 4, 6, 8, 5\])

Yes.

### md:member(8, \[7, 4, 6, 8, 5\])

Yes.

### md:member(8, \[4, 6, 8, 5\])

Yes.

### md:in(1, \[1, 7, 4, 8, 3, 5\])

Yes.

### md:list(\[1, 7, 4, 8, 3, 5\])

Yes.

### md:member(1, \[1, 7, 4, 8, 3, 5\])

Yes.

### md:member(1, \[7, 4, 8, 3, 5\])

No.

### md:member(1, \[4, 8, 3, 5\])

No.

### md:in(2, \[1, 7, 4, 8, 3, 5\])

No.

### md:member(2, \[1, 7, 4, 8, 3, 5\])

No.

### md:member(2, \[7, 4, 8, 3, 5\])

No.

### md:member(2, \[4, 8, 3, 5\])

No.

### md:in(9, \[11, 8, 12, 7, 9, 2\])

Yes.

### md:list(\[11, 8, 12, 7, 9, 2\])

Yes.

### md:member(9, \[11, 8, 12, 7, 9, 2\])

Yes.

### md:member(9, \[8, 12, 7, 9, 2\])

Yes.

### md:member(9, \[12, 7, 9, 2\])

Yes.

### md:in(3, \[1, 7, 4, 8, 3, 5\])

Yes.

### md:member(3, \[1, 7, 4, 8, 3, 5\])

Yes.

### md:member(3, \[7, 4, 8, 3, 5\])

Yes.

### md:member(3, \[4, 8, 3, 5\])

Yes.

### md:in(4, \[1, 7, 4, 8, 3, 5\])

Yes.

### md:member(4, \[1, 7, 4, 8, 3, 5\])

Yes.

### md:member(4, \[7, 4, 8, 3, 5\])

Yes.

### md:member(4, \[4, 8, 3, 5\])

Yes.

### md:in(5, \[1, 7, 4, 8, 3, 5\])

Yes.

### md:member(5, \[1, 7, 4, 8, 3, 5\])

Yes.

### md:member(5, \[7, 4, 8, 3, 5\])

Yes.

### md:member(5, \[4, 8, 3, 5\])

Yes.

### md:in(6, \[1, 7, 4, 8, 3, 5\])

No.

### md:member(6, \[1, 7, 4, 8, 3, 5\])

No.

### md:member(6, \[7, 4, 8, 3, 5\])

No.

### md:member(6, \[4, 8, 3, 5\])

No.

### md:in(13, \[11, 8, 12, 7, 9, 2\])

No.

### md:member(13, \[11, 8, 12, 7, 9, 2\])

No.

### md:member(13, \[8, 12, 7, 9, 2\])

No.

### md:member(13, \[12, 7, 9, 2\])

No.

### md:in(1, \[1, 2, -4, -1, -5, 0\])

Yes.

### md:list(\[1, 2, -4, -1, -5, 0\])

Yes.

### md:member(1, \[1, 2, -4, -1, -5, 0\])

Yes.

### md:in(7, \[1, 7, 4, 8, 3, 5\])

Yes.

### md:member(7, \[1, 7, 4, 8, 3, 5\])

Yes.

### md:member(7, \[7, 4, 8, 3, 5\])

Yes.

### md:member(7, \[4, 8, 3, 5\])

No.

### md:in(8, \[1, 7, 4, 8, 3, 5\])

Yes.

### md:member(8, \[1, 7, 4, 8, 3, 5\])

Yes.

### md:member(8, \[7, 4, 8, 3, 5\])

Yes.

### md:member(8, \[4, 8, 3, 5\])

Yes.

### md:in(1, \[1, 7, 5, 3, 6, 4\])

Yes.

### md:list(\[1, 7, 5, 3, 6, 4\])

Yes.

### md:member(1, \[1, 7, 5, 3, 6, 4\])

Yes.

### md:member(1, \[7, 5, 3, 6, 4\])

No.

### md:member(1, \[5, 3, 6, 4\])

No.

### md:member(1, \[3, 6, 4\])

No.

### md:in(2, \[1, 7, 5, 3, 6, 4\])

No.

### md:member(2, \[1, 7, 5, 3, 6, 4\])

No.

### md:member(2, \[7, 5, 3, 6, 4\])

No.

### md:member(2, \[5, 3, 6, 4\])

No.

### md:member(2, \[3, 6, 4\])

No.

### md:in(9, \[10, 11, 7, 8, 9, 2\])

Yes.

### md:list(\[10, 11, 7, 8, 9, 2\])

Yes.

### md:member(9, \[10, 11, 7, 8, 9, 2\])

Yes.

### md:member(9, \[11, 7, 8, 9, 2\])

Yes.

### md:in(3, \[1, 7, 5, 3, 6, 4\])

Yes.

### md:member(3, \[1, 7, 5, 3, 6, 4\])

Yes.

### md:member(3, \[7, 5, 3, 6, 4\])

Yes.

### md:member(3, \[5, 3, 6, 4\])

Yes.

### md:member(3, \[3, 6, 4\])

Yes.

### md:in(4, \[1, 7, 5, 3, 6, 4\])

Yes.

### md:member(4, \[1, 7, 5, 3, 6, 4\])

Yes.

### md:member(4, \[7, 5, 3, 6, 4\])

Yes.

### md:member(4, \[5, 3, 6, 4\])

Yes.

### md:member(4, \[3, 6, 4\])

Yes.

### md:in(5, \[1, 7, 5, 3, 6, 4\])

Yes.

### md:member(5, \[1, 7, 5, 3, 6, 4\])

Yes.

### md:member(5, \[7, 5, 3, 6, 4\])

Yes.

### md:member(5, \[5, 3, 6, 4\])

Yes.

### md:member(5, \[3, 6, 4\])

No.

### md:in(6, \[1, 7, 5, 3, 6, 4\])

Yes.

### md:member(6, \[1, 7, 5, 3, 6, 4\])

Yes.

### md:member(6, \[7, 5, 3, 6, 4\])

Yes.

### md:member(6, \[5, 3, 6, 4\])

Yes.

### md:member(6, \[3, 6, 4\])

Yes.

### md:in(7, \[1, 7, 5, 3, 6, 4\])

Yes.

### md:member(7, \[1, 7, 5, 3, 6, 4\])

Yes.

### md:member(7, \[7, 5, 3, 6, 4\])

Yes.

### md:member(7, \[5, 3, 6, 4\])

No.

### md:member(7, \[3, 6, 4\])

No.

### md:in(8, \[1, 7, 5, 3, 6, 4\])

No.

### md:member(8, \[1, 7, 5, 3, 6, 4\])

No.

### md:member(8, \[7, 5, 3, 6, 4\])

No.

### md:member(8, \[5, 3, 6, 4\])

No.

### md:member(8, \[3, 6, 4\])

No.

### md:in(15, \[10, 11, 7, 8, 9, 2\])

No.

### md:member(15, \[10, 11, 7, 8, 9, 2\])

No.

### md:member(15, \[11, 7, 8, 9, 2\])

No.

### md:member(15, \[7, 8, 9, 2\])

No.

### md:member(15, \[8, 9, 2\])

No.

### md:in(-1, \[2, -1, 1, -2, -5, 0\])

Yes.

### md:list(\[2, -1, 1, -2, -5, 0\])

Yes.

### md:member(-1, \[2, -1, 1, -2, -5, 0\])

Yes.

### md:member(-1, \[-1, 1, -2, -5, 0\])

Yes.

### md:in(1, \[1, 7, 5, 3, 8, 4\])

Yes.

### md:list(\[1, 7, 5, 3, 8, 4\])

Yes.

### md:member(1, \[1, 7, 5, 3, 8, 4\])

Yes.

### md:member(1, \[7, 5, 3, 8, 4\])

No.

### md:member(1, \[5, 3, 8, 4\])

No.

### md:member(1, \[3, 8, 4\])

No.

### md:in(2, \[1, 7, 5, 3, 8, 4\])

No.

### md:member(2, \[1, 7, 5, 3, 8, 4\])

No.

### md:member(2, \[7, 5, 3, 8, 4\])

No.

### md:member(2, \[5, 3, 8, 4\])

No.

### md:member(2, \[3, 8, 4\])

No.

### md:in(9, \[10, 13, 7, 8, 9, 2\])

Yes.

### md:list(\[10, 13, 7, 8, 9, 2\])

Yes.

### md:member(9, \[10, 13, 7, 8, 9, 2\])

Yes.

### md:member(9, \[13, 7, 8, 9, 2\])

Yes.

### md:in(3, \[1, 7, 5, 3, 8, 4\])

Yes.

### md:member(3, \[1, 7, 5, 3, 8, 4\])

Yes.

### md:member(3, \[7, 5, 3, 8, 4\])

Yes.

### md:member(3, \[5, 3, 8, 4\])

Yes.

### md:member(3, \[3, 8, 4\])

Yes.

### md:in(4, \[1, 7, 5, 3, 8, 4\])

Yes.

### md:member(4, \[1, 7, 5, 3, 8, 4\])

Yes.

### md:member(4, \[7, 5, 3, 8, 4\])

Yes.

### md:member(4, \[5, 3, 8, 4\])

Yes.

### md:member(4, \[3, 8, 4\])

Yes.

### md:in(5, \[1, 7, 5, 3, 8, 4\])

Yes.

### md:member(5, \[1, 7, 5, 3, 8, 4\])

Yes.

### md:member(5, \[7, 5, 3, 8, 4\])

Yes.

### md:member(5, \[5, 3, 8, 4\])

Yes.

### md:member(5, \[3, 8, 4\])

No.

### md:in(6, \[1, 7, 5, 3, 8, 4\])

No.

### md:member(6, \[1, 7, 5, 3, 8, 4\])

No.

### md:member(6, \[7, 5, 3, 8, 4\])

No.

### md:member(6, \[5, 3, 8, 4\])

No.

### md:member(6, \[3, 8, 4\])

No.

### md:in(13, \[10, 13, 7, 8, 9, 2\])

Yes.

### md:member(13, \[10, 13, 7, 8, 9, 2\])

Yes.

### md:member(13, \[13, 7, 8, 9, 2\])

Yes.

### md:in(7, \[1, 7, 5, 3, 8, 4\])

Yes.

### md:member(7, \[1, 7, 5, 3, 8, 4\])

Yes.

### md:member(7, \[7, 5, 3, 8, 4\])

Yes.

### md:member(7, \[5, 3, 8, 4\])

No.

### md:member(7, \[3, 8, 4\])

No.

### md:in(8, \[1, 7, 5, 3, 8, 4\])

Yes.

### md:member(8, \[1, 7, 5, 3, 8, 4\])

Yes.

### md:member(8, \[7, 5, 3, 8, 4\])

Yes.

### md:member(8, \[5, 3, 8, 4\])

Yes.

### md:member(8, \[3, 8, 4\])

Yes.

### md:in(1, \[1, 7, 5, 8, 2, 4\])

Yes.

### md:list(\[1, 7, 5, 8, 2, 4\])

Yes.

### md:member(1, \[1, 7, 5, 8, 2, 4\])

Yes.

### md:member(1, \[7, 5, 8, 2, 4\])

No.

### md:in(2, \[1, 7, 5, 8, 2, 4\])

Yes.

### md:member(2, \[1, 7, 5, 8, 2, 4\])

Yes.

### md:member(2, \[7, 5, 8, 2, 4\])

Yes.

### md:in(3, \[1, 7, 5, 8, 2, 4\])

No.

### md:member(3, \[1, 7, 5, 8, 2, 4\])

No.

### md:member(3, \[7, 5, 8, 2, 4\])

No.

### md:in(10, \[10, 7, 12, 8, 9, 2\])

Yes.

### md:list(\[10, 7, 12, 8, 9, 2\])

Yes.

### md:member(10, \[10, 7, 12, 8, 9, 2\])

Yes.

### md:in(4, \[1, 7, 5, 8, 2, 4\])

Yes.

### md:member(4, \[1, 7, 5, 8, 2, 4\])

Yes.

### md:member(4, \[7, 5, 8, 2, 4\])

Yes.

### md:in(5, \[1, 7, 5, 8, 2, 4\])

Yes.

### md:member(5, \[1, 7, 5, 8, 2, 4\])

Yes.

### md:member(5, \[7, 5, 8, 2, 4\])

Yes.

### md:in(6, \[1, 7, 5, 8, 2, 4\])

No.

### md:member(6, \[1, 7, 5, 8, 2, 4\])

No.

### md:member(6, \[7, 5, 8, 2, 4\])

No.

### md:in(13, \[10, 7, 12, 8, 9, 2\])

No.

### md:member(13, \[10, 7, 12, 8, 9, 2\])

No.

### md:member(13, \[7, 12, 8, 9, 2\])

No.

### md:member(13, \[12, 8, 9, 2\])

No.

### md:in(1, \[2, 3, -4, -2, -5, 0\])

No.

### md:list(\[2, 3, -4, -2, -5, 0\])

Yes.

### md:member(1, \[2, 3, -4, -2, -5, 0\])

No.

### md:member(1, \[3, -4, -2, -5, 0\])

No.

### md:member(1, \[-4, -2, -5, 0\])

No.

### md:join(\[`all([1, 7, 5, 8, 2, 4])`, `one(6)`\], ?Q)

- md:join(\[`all([1, 7, 5, 8, 2, 4])`, `one(6)`\], \[1, 7, 5, 8, 2, 4, 6\])

### md:append(\[1, 7, 5, 8, 2, 4\], \[6\], ?H21)

- md:append(\[1, 7, 5, 8, 2, 4\], \[6\], \[1, 7, 5, 8, 2, 4, 6\])

### md:append(\[7, 5, 8, 2, 4\], \[6\], ?I21)

- md:append(\[7, 5, 8, 2, 4\], \[6\], \[7, 5, 8, 2, 4, 6\])

### md:in(7, \[1, 7, 5, 8, 2, 4\])

Yes.

### md:member(7, \[1, 7, 5, 8, 2, 4\])

Yes.

### md:member(7, \[7, 5, 8, 2, 4\])

Yes.

### md:in(8, \[1, 7, 5, 8, 2, 4\])

Yes.

### md:member(8, \[1, 7, 5, 8, 2, 4\])

Yes.

### md:member(8, \[7, 5, 8, 2, 4\])

Yes.

### md:in(1, \[1, 7, 5, 8, 6, 4\])

Yes.

### md:list(\[1, 7, 5, 8, 6, 4\])

Yes.

### md:member(1, \[1, 7, 5, 8, 6, 4\])

Yes.

### md:member(1, \[7, 5, 8, 6, 4\])

No.

### md:in(2, \[1, 7, 5, 8, 6, 4\])

No.

### md:member(2, \[1, 7, 5, 8, 6, 4\])

No.

### md:member(2, \[7, 5, 8, 6, 4\])

No.

### md:in(9, \[10, 11, 12, 8, 9, 2\])

Yes.

### md:list(\[10, 11, 12, 8, 9, 2\])

Yes.

### md:member(9, \[10, 11, 12, 8, 9, 2\])

Yes.

### md:in(3, \[1, 7, 5, 8, 6, 4\])

No.

### md:member(3, \[1, 7, 5, 8, 6, 4\])

No.

### md:member(3, \[7, 5, 8, 6, 4\])

No.

### md:in(10, \[10, 11, 12, 8, 9, 2\])

Yes.

### md:member(10, \[10, 11, 12, 8, 9, 2\])

Yes.

### md:in(4, \[1, 7, 5, 8, 6, 4\])

Yes.

### md:member(4, \[1, 7, 5, 8, 6, 4\])

Yes.

### md:member(4, \[7, 5, 8, 6, 4\])

Yes.

### md:in(5, \[1, 7, 5, 8, 6, 4\])

Yes.

### md:member(5, \[1, 7, 5, 8, 6, 4\])

Yes.

### md:member(5, \[7, 5, 8, 6, 4\])

Yes.

### md:in(6, \[1, 7, 5, 8, 6, 4\])

Yes.

### md:member(6, \[1, 7, 5, 8, 6, 4\])

Yes.

### md:member(6, \[7, 5, 8, 6, 4\])

Yes.

### md:in(7, \[1, 7, 5, 8, 6, 4\])

Yes.

### md:member(7, \[1, 7, 5, 8, 6, 4\])

Yes.

### md:member(7, \[7, 5, 8, 6, 4\])

Yes.

### md:in(8, \[1, 7, 5, 8, 6, 4\])

Yes.

### md:member(8, \[1, 7, 5, 8, 6, 4\])

Yes.

### md:member(8, \[7, 5, 8, 6, 4\])

Yes.

### md:in(1, \[1, 8, 4, 2, 7, 3\])

Yes.

### md:list(\[1, 8, 4, 2, 7, 3\])

Yes.

### md:member(1, \[1, 8, 4, 2, 7, 3\])

Yes.

### md:member(1, \[8, 4, 2, 7, 3\])

No.

### md:in(2, \[1, 8, 4, 2, 7, 3\])

Yes.

### md:member(2, \[1, 8, 4, 2, 7, 3\])

Yes.

### md:member(2, \[8, 4, 2, 7, 3\])

Yes.

### md:in(3, \[1, 8, 4, 2, 7, 3\])

Yes.

### md:member(3, \[1, 8, 4, 2, 7, 3\])

Yes.

### md:member(3, \[8, 4, 2, 7, 3\])

Yes.

### md:in(4, \[1, 8, 4, 2, 7, 3\])

Yes.

### md:member(4, \[1, 8, 4, 2, 7, 3\])

Yes.

### md:member(4, \[8, 4, 2, 7, 3\])

Yes.

### md:in(5, \[1, 8, 4, 2, 7, 3\])

No.

### md:member(5, \[1, 8, 4, 2, 7, 3\])

No.

### md:member(5, \[8, 4, 2, 7, 3\])

No.

### md:in(12, \[9, 12, 6, 7, 10, 2\])

Yes.

### md:list(\[9, 12, 6, 7, 10, 2\])

Yes.

### md:member(12, \[9, 12, 6, 7, 10, 2\])

Yes.

### md:in(6, \[1, 8, 4, 2, 7, 3\])

No.

### md:member(6, \[1, 8, 4, 2, 7, 3\])

No.

### md:member(6, \[8, 4, 2, 7, 3\])

No.

### md:in(13, \[9, 12, 6, 7, 10, 2\])

No.

### md:member(13, \[9, 12, 6, 7, 10, 2\])

No.

### md:member(13, \[12, 6, 7, 10, 2\])

No.

### md:member(13, \[6, 7, 10, 2\])

No.

### md:member(13, \[7, 10, 2\])

No.

### md:in(1, \[3, -2, 2, -1, -6, 0\])

No.

### md:list(\[3, -2, 2, -1, -6, 0\])

Yes.

### md:member(1, \[3, -2, 2, -1, -6, 0\])

No.

### md:join(\[`all([1, 8, 4, 2, 7, 3])`, `one(6)`\], ?Q)

- md:join(\[`all([1, 8, 4, 2, 7, 3])`, `one(6)`\], \[1, 8, 4, 2, 7, 3, 6\])

### md:append(\[1, 8, 4, 2, 7, 3\], \[6\], ?J21)

- md:append(\[1, 8, 4, 2, 7, 3\], \[6\], \[1, 8, 4, 2, 7, 3, 6\])

### md:append(\[8, 4, 2, 7, 3\], \[6\], ?K21)

- md:append(\[8, 4, 2, 7, 3\], \[6\], \[8, 4, 2, 7, 3, 6\])

### md:append(\[4, 2, 7, 3\], \[6\], ?L21)

- md:append(\[4, 2, 7, 3\], \[6\], \[4, 2, 7, 3, 6\])

### md:in(7, \[1, 8, 4, 2, 7, 3\])

Yes.

### md:member(7, \[1, 8, 4, 2, 7, 3\])

Yes.

### md:member(7, \[8, 4, 2, 7, 3\])

Yes.

### md:in(8, \[1, 8, 4, 2, 7, 3\])

Yes.

### md:member(8, \[1, 8, 4, 2, 7, 3\])

Yes.

### md:member(8, \[8, 4, 2, 7, 3\])

Yes.

### md:in(1, \[1, 8, 4, 2, 7, 5\])

Yes.

### md:list(\[1, 8, 4, 2, 7, 5\])

Yes.

### md:member(1, \[1, 8, 4, 2, 7, 5\])

Yes.

### md:member(1, \[8, 4, 2, 7, 5\])

No.

### md:in(2, \[1, 8, 4, 2, 7, 5\])

Yes.

### md:member(2, \[1, 8, 4, 2, 7, 5\])

Yes.

### md:member(2, \[8, 4, 2, 7, 5\])

Yes.

### md:in(3, \[1, 8, 4, 2, 7, 5\])

No.

### md:member(3, \[1, 8, 4, 2, 7, 5\])

No.

### md:member(3, \[8, 4, 2, 7, 5\])

No.

### md:in(10, \[11, 12, 6, 7, 10, 2\])

Yes.

### md:list(\[11, 12, 6, 7, 10, 2\])

Yes.

### md:member(10, \[11, 12, 6, 7, 10, 2\])

Yes.

### md:member(10, \[12, 6, 7, 10, 2\])

Yes.

### md:in(4, \[1, 8, 4, 2, 7, 5\])

Yes.

### md:member(4, \[1, 8, 4, 2, 7, 5\])

Yes.

### md:member(4, \[8, 4, 2, 7, 5\])

Yes.

### md:in(5, \[1, 8, 4, 2, 7, 5\])

Yes.

### md:member(5, \[1, 8, 4, 2, 7, 5\])

Yes.

### md:member(5, \[8, 4, 2, 7, 5\])

Yes.

### md:in(6, \[1, 8, 4, 2, 7, 5\])

No.

### md:member(6, \[1, 8, 4, 2, 7, 5\])

No.

### md:member(6, \[8, 4, 2, 7, 5\])

No.

### md:in(13, \[11, 12, 6, 7, 10, 2\])

No.

### md:member(13, \[11, 12, 6, 7, 10, 2\])

No.

### md:in(1, \[1, -2, 2, -1, -6, 0\])

Yes.

### md:list(\[1, -2, 2, -1, -6, 0\])

Yes.

### md:member(1, \[1, -2, 2, -1, -6, 0\])

Yes.

### md:in(7, \[1, 8, 4, 2, 7, 5\])

Yes.

### md:member(7, \[1, 8, 4, 2, 7, 5\])

Yes.

### md:member(7, \[8, 4, 2, 7, 5\])

Yes.

### md:in(8, \[1, 8, 4, 2, 7, 5\])

Yes.

### md:member(8, \[1, 8, 4, 2, 7, 5\])

Yes.

### md:member(8, \[8, 4, 2, 7, 5\])

Yes.

### md:in(1, \[1, 8, 5, 2, 4, 7\])

Yes.

### md:list(\[1, 8, 5, 2, 4, 7\])

Yes.

### md:member(1, \[1, 8, 5, 2, 4, 7\])

Yes.

### md:member(1, \[8, 5, 2, 4, 7\])

No.

### md:member(1, \[5, 2, 4, 7\])

No.

### md:in(2, \[1, 8, 5, 2, 4, 7\])

Yes.

### md:member(2, \[1, 8, 5, 2, 4, 7\])

Yes.

### md:member(2, \[8, 5, 2, 4, 7\])

Yes.

### md:member(2, \[5, 2, 4, 7\])

Yes.

### md:in(3, \[1, 8, 5, 2, 4, 7\])

No.

### md:member(3, \[1, 8, 5, 2, 4, 7\])

No.

### md:member(3, \[8, 5, 2, 4, 7\])

No.

### md:member(3, \[5, 2, 4, 7\])

No.

### md:in(10, \[13, 9, 6, 8, 10, 2\])

Yes.

### md:list(\[13, 9, 6, 8, 10, 2\])

Yes.

### md:member(10, \[13, 9, 6, 8, 10, 2\])

Yes.

### md:member(10, \[9, 6, 8, 10, 2\])

Yes.

### md:in(4, \[1, 8, 5, 2, 4, 7\])

Yes.

### md:member(4, \[1, 8, 5, 2, 4, 7\])

Yes.

### md:member(4, \[8, 5, 2, 4, 7\])

Yes.

### md:member(4, \[5, 2, 4, 7\])

Yes.

### md:in(5, \[1, 8, 5, 2, 4, 7\])

Yes.

### md:member(5, \[1, 8, 5, 2, 4, 7\])

Yes.

### md:member(5, \[8, 5, 2, 4, 7\])

Yes.

### md:member(5, \[5, 2, 4, 7\])

Yes.

### md:in(6, \[1, 8, 5, 2, 4, 7\])

No.

### md:member(6, \[1, 8, 5, 2, 4, 7\])

No.

### md:member(6, \[8, 5, 2, 4, 7\])

No.

### md:member(6, \[5, 2, 4, 7\])

No.

### md:in(13, \[13, 9, 6, 8, 10, 2\])

Yes.

### md:member(13, \[13, 9, 6, 8, 10, 2\])

Yes.

### md:in(7, \[1, 8, 5, 2, 4, 7\])

Yes.

### md:member(7, \[1, 8, 5, 2, 4, 7\])

Yes.

### md:member(7, \[8, 5, 2, 4, 7\])

Yes.

### md:member(7, \[5, 2, 4, 7\])

Yes.

### md:in(8, \[1, 8, 5, 2, 4, 7\])

Yes.

### md:member(8, \[1, 8, 5, 2, 4, 7\])

Yes.

### md:member(8, \[8, 5, 2, 4, 7\])

Yes.

### md:member(8, \[5, 2, 4, 7\])

No.

### md:in(1, \[1, 8, 5, 2, 6, 3\])

Yes.

### md:list(\[1, 8, 5, 2, 6, 3\])

Yes.

### md:member(1, \[1, 8, 5, 2, 6, 3\])

Yes.

### md:member(1, \[8, 5, 2, 6, 3\])

No.

### md:in(2, \[1, 8, 5, 2, 6, 3\])

Yes.

### md:member(2, \[1, 8, 5, 2, 6, 3\])

Yes.

### md:member(2, \[8, 5, 2, 6, 3\])

Yes.

### md:in(3, \[1, 8, 5, 2, 6, 3\])

Yes.

### md:member(3, \[1, 8, 5, 2, 6, 3\])

Yes.

### md:member(3, \[8, 5, 2, 6, 3\])

Yes.

### md:in(4, \[1, 8, 5, 2, 6, 3\])

No.

### md:member(4, \[1, 8, 5, 2, 6, 3\])

No.

### md:member(4, \[8, 5, 2, 6, 3\])

No.

### md:in(11, \[9, 11, 6, 8, 10, 2\])

Yes.

### md:list(\[9, 11, 6, 8, 10, 2\])

Yes.

### md:member(11, \[9, 11, 6, 8, 10, 2\])

Yes.

### md:member(11, \[11, 6, 8, 10, 2\])

Yes.

### md:in(5, \[1, 8, 5, 2, 6, 3\])

Yes.

### md:member(5, \[1, 8, 5, 2, 6, 3\])

Yes.

### md:member(5, \[8, 5, 2, 6, 3\])

Yes.

### md:in(6, \[1, 8, 5, 2, 6, 3\])

Yes.

### md:member(6, \[1, 8, 5, 2, 6, 3\])

Yes.

### md:member(6, \[8, 5, 2, 6, 3\])

Yes.

### md:in(7, \[1, 8, 5, 2, 6, 3\])

No.

### md:member(7, \[1, 8, 5, 2, 6, 3\])

No.

### md:member(7, \[8, 5, 2, 6, 3\])

No.

### md:in(14, \[9, 11, 6, 8, 10, 2\])

No.

### md:member(14, \[9, 11, 6, 8, 10, 2\])

No.

### md:member(14, \[11, 6, 8, 10, 2\])

No.

### md:member(14, \[6, 8, 10, 2\])

No.

### md:member(14, \[8, 10, 2\])

No.

### md:member(14, \[10, 2\])

No.

### md:in(0, \[3, -1, 2, -2, -6, 0\])

Yes.

### md:list(\[3, -1, 2, -2, -6, 0\])

Yes.

### md:member(0, \[3, -1, 2, -2, -6, 0\])

Yes.

### md:member(0, \[-1, 2, -2, -6, 0\])

Yes.

### md:in(8, \[1, 8, 5, 2, 6, 3\])

Yes.

### md:member(8, \[1, 8, 5, 2, 6, 3\])

Yes.

### md:member(8, \[8, 5, 2, 6, 3\])

Yes.

### md:in(1, \[1, 8, 6, 2, 7, 5\])

Yes.

### md:list(\[1, 8, 6, 2, 7, 5\])

Yes.

### md:member(1, \[1, 8, 6, 2, 7, 5\])

Yes.

### md:member(1, \[8, 6, 2, 7, 5\])

No.

### md:in(2, \[1, 8, 6, 2, 7, 5\])

Yes.

### md:member(2, \[1, 8, 6, 2, 7, 5\])

Yes.

### md:member(2, \[8, 6, 2, 7, 5\])

Yes.

### md:in(3, \[1, 8, 6, 2, 7, 5\])

No.

### md:member(3, \[1, 8, 6, 2, 7, 5\])

No.

### md:member(3, \[8, 6, 2, 7, 5\])

No.

### md:in(10, \[11, 12, 6, 9, 10, 2\])

Yes.

### md:list(\[11, 12, 6, 9, 10, 2\])

Yes.

### md:member(10, \[11, 12, 6, 9, 10, 2\])

Yes.

### md:in(4, \[1, 8, 6, 2, 7, 5\])

No.

### md:member(4, \[1, 8, 6, 2, 7, 5\])

No.

### md:member(4, \[8, 6, 2, 7, 5\])

No.

### md:in(11, \[11, 12, 6, 9, 10, 2\])

Yes.

### md:member(11, \[11, 12, 6, 9, 10, 2\])

Yes.

### md:in(5, \[1, 8, 6, 2, 7, 5\])

Yes.

### md:member(5, \[1, 8, 6, 2, 7, 5\])

Yes.

### md:member(5, \[8, 6, 2, 7, 5\])

Yes.

### md:in(6, \[1, 8, 6, 2, 7, 5\])

Yes.

### md:member(6, \[1, 8, 6, 2, 7, 5\])

Yes.

### md:member(6, \[8, 6, 2, 7, 5\])

Yes.

### md:in(7, \[1, 8, 6, 2, 7, 5\])

Yes.

### md:member(7, \[1, 8, 6, 2, 7, 5\])

Yes.

### md:member(7, \[8, 6, 2, 7, 5\])

Yes.

### md:in(8, \[1, 8, 6, 2, 7, 5\])

Yes.

### md:member(8, \[1, 8, 6, 2, 7, 5\])

Yes.

### md:member(8, \[8, 6, 2, 7, 5\])

Yes.

### md:in(1, \[1, 8, 6, 3, 7, 2\])

Yes.

### md:list(\[1, 8, 6, 3, 7, 2\])

Yes.

### md:member(1, \[1, 8, 6, 3, 7, 2\])

Yes.

### md:member(1, \[8, 6, 3, 7, 2\])

No.

### md:member(1, \[6, 3, 7, 2\])

No.

### md:in(2, \[1, 8, 6, 3, 7, 2\])

Yes.

### md:member(2, \[1, 8, 6, 3, 7, 2\])

Yes.

### md:member(2, \[8, 6, 3, 7, 2\])

Yes.

### md:member(2, \[6, 3, 7, 2\])

Yes.

### md:in(3, \[1, 8, 6, 3, 7, 2\])

Yes.

### md:member(3, \[1, 8, 6, 3, 7, 2\])

Yes.

### md:member(3, \[8, 6, 3, 7, 2\])

Yes.

### md:member(3, \[6, 3, 7, 2\])

Yes.

### md:in(4, \[1, 8, 6, 3, 7, 2\])

No.

### md:member(4, \[1, 8, 6, 3, 7, 2\])

No.

### md:member(4, \[8, 6, 3, 7, 2\])

No.

### md:member(4, \[6, 3, 7, 2\])

No.

### md:in(11, \[8, 12, 7, 9, 10, 2\])

No.

### md:list(\[8, 12, 7, 9, 10, 2\])

Yes.

### md:member(11, \[8, 12, 7, 9, 10, 2\])

No.

### md:in(3, \[4, -2, 1, -3, -6, 0\])

No.

### md:list(\[4, -2, 1, -3, -6, 0\])

Yes.

### md:member(3, \[4, -2, 1, -3, -6, 0\])

No.

### md:member(3, \[-2, 1, -3, -6, 0\])

No.

### md:member(3, \[1, -3, -6, 0\])

No.

### md:member(3, \[-3, -6, 0\])

No.

### md:join(\[`all([1, 8, 6, 3, 7, 2])`, `one(4)`\], ?Q)

- md:join(\[`all([1, 8, 6, 3, 7, 2])`, `one(4)`\], \[1, 8, 6, 3, 7, 2, 4\])

### md:append(\[1, 8, 6, 3, 7, 2\], \[4\], ?M21)

- md:append(\[1, 8, 6, 3, 7, 2\], \[4\], \[1, 8, 6, 3, 7, 2, 4\])

### md:append(\[8, 6, 3, 7, 2\], \[4\], ?N21)

- md:append(\[8, 6, 3, 7, 2\], \[4\], \[8, 6, 3, 7, 2, 4\])

### md:append(\[6, 3, 7, 2\], \[4\], ?O21)

- md:append(\[6, 3, 7, 2\], \[4\], \[6, 3, 7, 2, 4\])

### md:in(5, \[1, 8, 6, 3, 7, 2\])

No.

### md:member(5, \[1, 8, 6, 3, 7, 2\])

No.

### md:member(5, \[8, 6, 3, 7, 2\])

No.

### md:member(5, \[6, 3, 7, 2\])

No.

### md:in(12, \[8, 12, 7, 9, 10, 2\])

Yes.

### md:member(12, \[8, 12, 7, 9, 10, 2\])

Yes.

### md:member(12, \[12, 7, 9, 10, 2\])

Yes.

### md:in(6, \[1, 8, 6, 3, 7, 2\])

Yes.

### md:member(6, \[1, 8, 6, 3, 7, 2\])

Yes.

### md:member(6, \[8, 6, 3, 7, 2\])

Yes.

### md:member(6, \[6, 3, 7, 2\])

Yes.

### md:in(7, \[1, 8, 6, 3, 7, 2\])

Yes.

### md:member(7, \[1, 8, 6, 3, 7, 2\])

Yes.

### md:member(7, \[8, 6, 3, 7, 2\])

Yes.

### md:member(7, \[6, 3, 7, 2\])

Yes.

### md:in(8, \[1, 8, 6, 3, 7, 2\])

Yes.

### md:member(8, \[1, 8, 6, 3, 7, 2\])

Yes.

### md:member(8, \[8, 6, 3, 7, 2\])

Yes.

### md:member(8, \[6, 3, 7, 2\])

No.

### md:in(1, \[1, 3, 5, 7, 2, 4, 6\])

Yes.

### md:list(\[1, 3, 5, 7, 2, 4, 6\])

Yes.

### md:member(1, \[1, 3, 5, 7, 2, 4, 6\])

Yes.

### md:member(1, \[3, 5, 7, 2, 4, 6\])

No.

### md:member(1, \[5, 7, 2, 4, 6\])

No.

### md:member(1, \[7, 2, 4, 6\])

No.

### md:member(1, \[2, 4, 6\])

No.

### md:in(2, \[1, 3, 5, 7, 2, 4, 6\])

Yes.

### md:member(2, \[1, 3, 5, 7, 2, 4, 6\])

Yes.

### md:member(2, \[3, 5, 7, 2, 4, 6\])

Yes.

### md:member(2, \[5, 7, 2, 4, 6\])

Yes.

### md:member(2, \[7, 2, 4, 6\])

Yes.

### md:member(2, \[2, 4, 6\])

Yes.

### md:in(3, \[1, 3, 5, 7, 2, 4, 6\])

Yes.

### md:member(3, \[1, 3, 5, 7, 2, 4, 6\])

Yes.

### md:member(3, \[3, 5, 7, 2, 4, 6\])

Yes.

### md:member(3, \[5, 7, 2, 4, 6\])

No.

### md:member(3, \[7, 2, 4, 6\])

No.

### md:member(3, \[2, 4, 6\])

No.

### md:in(4, \[1, 3, 5, 7, 2, 4, 6\])

Yes.

### md:member(4, \[1, 3, 5, 7, 2, 4, 6\])

Yes.

### md:member(4, \[3, 5, 7, 2, 4, 6\])

Yes.

### md:member(4, \[5, 7, 2, 4, 6\])

Yes.

### md:member(4, \[7, 2, 4, 6\])

Yes.

### md:member(4, \[2, 4, 6\])

Yes.

### md:in(5, \[1, 3, 5, 7, 2, 4, 6\])

Yes.

### md:member(5, \[1, 3, 5, 7, 2, 4, 6\])

Yes.

### md:member(5, \[3, 5, 7, 2, 4, 6\])

Yes.

### md:member(5, \[5, 7, 2, 4, 6\])

Yes.

### md:member(5, \[7, 2, 4, 6\])

No.

### md:member(5, \[2, 4, 6\])

No.

### md:in(6, \[1, 3, 5, 7, 2, 4, 6\])

Yes.

### md:member(6, \[1, 3, 5, 7, 2, 4, 6\])

Yes.

### md:member(6, \[3, 5, 7, 2, 4, 6\])

Yes.

### md:member(6, \[5, 7, 2, 4, 6\])

Yes.

### md:member(6, \[7, 2, 4, 6\])

Yes.

### md:member(6, \[2, 4, 6\])

Yes.

### md:in(7, \[1, 3, 5, 7, 2, 4, 6\])

Yes.

### md:member(7, \[1, 3, 5, 7, 2, 4, 6\])

Yes.

### md:member(7, \[3, 5, 7, 2, 4, 6\])

Yes.

### md:member(7, \[5, 7, 2, 4, 6\])

Yes.

### md:member(7, \[7, 2, 4, 6\])

Yes.

### md:member(7, \[2, 4, 6\])

No.

### md:in(8, \[1, 3, 5, 7, 2, 4, 6\])

No.

### md:member(8, \[1, 3, 5, 7, 2, 4, 6\])

No.

### md:member(8, \[3, 5, 7, 2, 4, 6\])

No.

### md:member(8, \[5, 7, 2, 4, 6\])

No.

### md:member(8, \[7, 2, 4, 6\])

No.

### md:member(8, \[2, 4, 6\])

No.

### md:in(16, \[13, 10, 7, 11, 8, 5, 2\])

No.

### md:list(\[13, 10, 7, 11, 8, 5, 2\])

Yes.

### md:member(16, \[13, 10, 7, 11, 8, 5, 2\])

No.

### md:member(16, \[10, 7, 11, 8, 5, 2\])

No.

### md:member(16, \[7, 11, 8, 5, 2\])

No.

### md:member(16, \[11, 8, 5, 2\])

No.

### md:member(16, \[8, 5, 2\])

No.

### md:member(16, \[5, 2\])

No.

### md:member(16, \[2\])

No.

### md:member(16, "\[\]")

No.

### md:in(0, \[1, 2, 3, -3, -2, -1, 0\])

Yes.

### md:list(\[1, 2, 3, -3, -2, -1, 0\])

Yes.

### md:member(0, \[1, 2, 3, -3, -2, -1, 0\])

Yes.

### md:member(0, \[2, 3, -3, -2, -1, 0\])

Yes.

### md:in(1, \[1, 3, 5, 8, 2, 4, 6\])

Yes.

### md:list(\[1, 3, 5, 8, 2, 4, 6\])

Yes.

### md:member(1, \[1, 3, 5, 8, 2, 4, 6\])

Yes.

### md:member(1, \[3, 5, 8, 2, 4, 6\])

No.

### md:member(1, \[5, 8, 2, 4, 6\])

No.

### md:member(1, \[8, 2, 4, 6\])

No.

### md:in(2, \[1, 3, 5, 8, 2, 4, 6\])

Yes.

### md:member(2, \[1, 3, 5, 8, 2, 4, 6\])

Yes.

### md:member(2, \[3, 5, 8, 2, 4, 6\])

Yes.

### md:member(2, \[5, 8, 2, 4, 6\])

Yes.

### md:member(2, \[8, 2, 4, 6\])

Yes.

### md:in(3, \[1, 3, 5, 8, 2, 4, 6\])

Yes.

### md:member(3, \[1, 3, 5, 8, 2, 4, 6\])

Yes.

### md:member(3, \[3, 5, 8, 2, 4, 6\])

Yes.

### md:member(3, \[5, 8, 2, 4, 6\])

No.

### md:member(3, \[8, 2, 4, 6\])

No.

### md:in(4, \[1, 3, 5, 8, 2, 4, 6\])

Yes.

### md:member(4, \[1, 3, 5, 8, 2, 4, 6\])

Yes.

### md:member(4, \[3, 5, 8, 2, 4, 6\])

Yes.

### md:member(4, \[5, 8, 2, 4, 6\])

Yes.

### md:member(4, \[8, 2, 4, 6\])

Yes.

### md:in(5, \[1, 3, 5, 8, 2, 4, 6\])

Yes.

### md:member(5, \[1, 3, 5, 8, 2, 4, 6\])

Yes.

### md:member(5, \[3, 5, 8, 2, 4, 6\])

Yes.

### md:member(5, \[5, 8, 2, 4, 6\])

Yes.

### md:member(5, \[8, 2, 4, 6\])

No.

### md:in(6, \[1, 3, 5, 8, 2, 4, 6\])

Yes.

### md:member(6, \[1, 3, 5, 8, 2, 4, 6\])

Yes.

### md:member(6, \[3, 5, 8, 2, 4, 6\])

Yes.

### md:member(6, \[5, 8, 2, 4, 6\])

Yes.

### md:member(6, \[8, 2, 4, 6\])

Yes.

### md:in(7, \[1, 3, 5, 8, 2, 4, 6\])

No.

### md:member(7, \[1, 3, 5, 8, 2, 4, 6\])

No.

### md:member(7, \[3, 5, 8, 2, 4, 6\])

No.

### md:member(7, \[5, 8, 2, 4, 6\])

No.

### md:member(7, \[8, 2, 4, 6\])

No.

### md:in(15, \[13, 10, 7, 12, 8, 5, 2\])

No.

### md:list(\[13, 10, 7, 12, 8, 5, 2\])

Yes.

### md:member(15, \[13, 10, 7, 12, 8, 5, 2\])

No.

### md:member(15, \[10, 7, 12, 8, 5, 2\])

No.

### md:member(15, \[7, 12, 8, 5, 2\])

No.

### md:member(15, \[12, 8, 5, 2\])

No.

### md:in(1, \[1, 2, 3, -4, -2, -1, 0\])

Yes.

### md:list(\[1, 2, 3, -4, -2, -1, 0\])

Yes.

### md:member(1, \[1, 2, 3, -4, -2, -1, 0\])

Yes.

### md:in(8, \[1, 3, 5, 8, 2, 4, 6\])

Yes.

### md:member(8, \[1, 3, 5, 8, 2, 4, 6\])

Yes.

### md:member(8, \[3, 5, 8, 2, 4, 6\])

Yes.

### md:member(8, \[5, 8, 2, 4, 6\])

Yes.

### md:member(8, \[8, 2, 4, 6\])

Yes.

### md:in(1, \[1, 3, 8, 6, 4, 2, 5\])

Yes.

### md:list(\[1, 3, 8, 6, 4, 2, 5\])

Yes.

### md:member(1, \[1, 3, 8, 6, 4, 2, 5\])

Yes.

### md:member(1, \[3, 8, 6, 4, 2, 5\])

No.

### md:member(1, \[8, 6, 4, 2, 5\])

No.

### md:member(1, \[6, 4, 2, 5\])

No.

### md:in(2, \[1, 3, 8, 6, 4, 2, 5\])

Yes.

### md:member(2, \[1, 3, 8, 6, 4, 2, 5\])

Yes.

### md:member(2, \[3, 8, 6, 4, 2, 5\])

Yes.

### md:member(2, \[8, 6, 4, 2, 5\])

Yes.

### md:member(2, \[6, 4, 2, 5\])

Yes.

### md:in(3, \[1, 3, 8, 6, 4, 2, 5\])

Yes.

### md:member(3, \[1, 3, 8, 6, 4, 2, 5\])

Yes.

### md:member(3, \[3, 8, 6, 4, 2, 5\])

Yes.

### md:member(3, \[8, 6, 4, 2, 5\])

No.

### md:member(3, \[6, 4, 2, 5\])

No.

### md:in(4, \[1, 3, 8, 6, 4, 2, 5\])

Yes.

### md:member(4, \[1, 3, 8, 6, 4, 2, 5\])

Yes.

### md:member(4, \[3, 8, 6, 4, 2, 5\])

Yes.

### md:member(4, \[8, 6, 4, 2, 5\])

Yes.

### md:member(4, \[6, 4, 2, 5\])

Yes.

### md:in(5, \[1, 3, 8, 6, 4, 2, 5\])

Yes.

### md:member(5, \[1, 3, 8, 6, 4, 2, 5\])

Yes.

### md:member(5, \[3, 8, 6, 4, 2, 5\])

Yes.

### md:member(5, \[8, 6, 4, 2, 5\])

Yes.

### md:member(5, \[6, 4, 2, 5\])

Yes.

### md:in(6, \[1, 3, 8, 6, 4, 2, 5\])

Yes.

### md:member(6, \[1, 3, 8, 6, 4, 2, 5\])

Yes.

### md:member(6, \[3, 8, 6, 4, 2, 5\])

Yes.

### md:member(6, \[8, 6, 4, 2, 5\])

Yes.

### md:member(6, \[6, 4, 2, 5\])

Yes.

### md:in(7, \[1, 3, 8, 6, 4, 2, 5\])

No.

### md:member(7, \[1, 3, 8, 6, 4, 2, 5\])

No.

### md:member(7, \[3, 8, 6, 4, 2, 5\])

No.

### md:member(7, \[8, 6, 4, 2, 5\])

No.

### md:member(7, \[6, 4, 2, 5\])

No.

### md:in(15, \[12, 8, 9, 10, 11, 5, 2\])

No.

### md:list(\[12, 8, 9, 10, 11, 5, 2\])

Yes.

### md:member(15, \[12, 8, 9, 10, 11, 5, 2\])

No.

### md:member(15, \[8, 9, 10, 11, 5, 2\])

No.

### md:member(15, \[9, 10, 11, 5, 2\])

No.

### md:member(15, \[10, 11, 5, 2\])

No.

### md:member(15, \[11, 5, 2\])

No.

### md:in(1, \[2, 4, 1, -2, -5, -1, 0\])

Yes.

### md:list(\[2, 4, 1, -2, -5, -1, 0\])

Yes.

### md:member(1, \[2, 4, 1, -2, -5, -1, 0\])

Yes.

### md:member(1, \[4, 1, -2, -5, -1, 0\])

Yes.

### md:member(1, \[1, -2, -5, -1, 0\])

Yes.

### md:in(8, \[1, 3, 8, 6, 4, 2, 5\])

Yes.

### md:member(8, \[1, 3, 8, 6, 4, 2, 5\])

Yes.

### md:member(8, \[3, 8, 6, 4, 2, 5\])

Yes.

### md:member(8, \[8, 6, 4, 2, 5\])

Yes.

### md:member(8, \[6, 4, 2, 5\])

No.

### md:in(1, \[1, 4, 6, 8, 2, 5, 3\])

Yes.

### md:list(\[1, 4, 6, 8, 2, 5, 3\])

Yes.

### md:member(1, \[1, 4, 6, 8, 2, 5, 3\])

Yes.

### md:member(1, \[4, 6, 8, 2, 5, 3\])

No.

### md:member(1, \[6, 8, 2, 5, 3\])

No.

### md:in(2, \[1, 4, 6, 8, 2, 5, 3\])

Yes.

### md:member(2, \[1, 4, 6, 8, 2, 5, 3\])

Yes.

### md:member(2, \[4, 6, 8, 2, 5, 3\])

Yes.

### md:member(2, \[6, 8, 2, 5, 3\])

Yes.

### md:in(3, \[1, 4, 6, 8, 2, 5, 3\])

Yes.

### md:member(3, \[1, 4, 6, 8, 2, 5, 3\])

Yes.

### md:member(3, \[4, 6, 8, 2, 5, 3\])

Yes.

### md:member(3, \[6, 8, 2, 5, 3\])

Yes.

### md:in(4, \[1, 4, 6, 8, 2, 5, 3\])

Yes.

### md:member(4, \[1, 4, 6, 8, 2, 5, 3\])

Yes.

### md:member(4, \[4, 6, 8, 2, 5, 3\])

Yes.

### md:member(4, \[6, 8, 2, 5, 3\])

No.

### md:in(5, \[1, 4, 6, 8, 2, 5, 3\])

Yes.

### md:member(5, \[1, 4, 6, 8, 2, 5, 3\])

Yes.

### md:member(5, \[4, 6, 8, 2, 5, 3\])

Yes.

### md:member(5, \[6, 8, 2, 5, 3\])

Yes.

### md:in(6, \[1, 4, 6, 8, 2, 5, 3\])

Yes.

### md:member(6, \[1, 4, 6, 8, 2, 5, 3\])

Yes.

### md:member(6, \[4, 6, 8, 2, 5, 3\])

Yes.

### md:member(6, \[6, 8, 2, 5, 3\])

Yes.

### md:in(7, \[1, 4, 6, 8, 2, 5, 3\])

No.

### md:member(7, \[1, 4, 6, 8, 2, 5, 3\])

No.

### md:member(7, \[4, 6, 8, 2, 5, 3\])

No.

### md:member(7, \[6, 8, 2, 5, 3\])

No.

### md:in(15, \[10, 11, 7, 12, 9, 6, 2\])

No.

### md:list(\[10, 11, 7, 12, 9, 6, 2\])

Yes.

### md:member(15, \[10, 11, 7, 12, 9, 6, 2\])

No.

### md:member(15, \[11, 7, 12, 9, 6, 2\])

No.

### md:member(15, \[7, 12, 9, 6, 2\])

No.

### md:member(15, \[12, 9, 6, 2\])

No.

### md:member(15, \[9, 6, 2\])

No.

### md:in(1, \[4, 1, 3, -4, -3, -2, 0\])

Yes.

### md:list(\[4, 1, 3, -4, -3, -2, 0\])

Yes.

### md:member(1, \[4, 1, 3, -4, -3, -2, 0\])

Yes.

### md:member(1, \[1, 3, -4, -3, -2, 0\])

Yes.

### md:in(8, \[1, 4, 6, 8, 2, 5, 3\])

Yes.

### md:member(8, \[1, 4, 6, 8, 2, 5, 3\])

Yes.

### md:member(8, \[4, 6, 8, 2, 5, 3\])

Yes.

### md:member(8, \[6, 8, 2, 5, 3\])

Yes.

### md:in(1, \[1, 4, 6, 8, 2, 7, 3\])

Yes.

### md:list(\[1, 4, 6, 8, 2, 7, 3\])

Yes.

### md:member(1, \[1, 4, 6, 8, 2, 7, 3\])

Yes.

### md:member(1, \[4, 6, 8, 2, 7, 3\])

No.

### md:in(2, \[1, 4, 6, 8, 2, 7, 3\])

Yes.

### md:member(2, \[1, 4, 6, 8, 2, 7, 3\])

Yes.

### md:member(2, \[4, 6, 8, 2, 7, 3\])

Yes.

### md:in(3, \[1, 4, 6, 8, 2, 7, 3\])

Yes.

### md:member(3, \[1, 4, 6, 8, 2, 7, 3\])

Yes.

### md:member(3, \[4, 6, 8, 2, 7, 3\])

Yes.

### md:in(4, \[1, 4, 6, 8, 2, 7, 3\])

Yes.

### md:member(4, \[1, 4, 6, 8, 2, 7, 3\])

Yes.

### md:member(4, \[4, 6, 8, 2, 7, 3\])

Yes.

### md:in(5, \[1, 4, 6, 8, 2, 7, 3\])

No.

### md:member(5, \[1, 4, 6, 8, 2, 7, 3\])

No.

### md:member(5, \[4, 6, 8, 2, 7, 3\])

No.

### md:in(13, \[10, 13, 7, 12, 9, 6, 2\])

Yes.

### md:list(\[10, 13, 7, 12, 9, 6, 2\])

Yes.

### md:member(13, \[10, 13, 7, 12, 9, 6, 2\])

Yes.

### md:member(13, \[13, 7, 12, 9, 6, 2\])

Yes.

### md:in(6, \[1, 4, 6, 8, 2, 7, 3\])

Yes.

### md:member(6, \[1, 4, 6, 8, 2, 7, 3\])

Yes.

### md:member(6, \[4, 6, 8, 2, 7, 3\])

Yes.

### md:in(7, \[1, 4, 6, 8, 2, 7, 3\])

Yes.

### md:member(7, \[1, 4, 6, 8, 2, 7, 3\])

Yes.

### md:member(7, \[4, 6, 8, 2, 7, 3\])

Yes.

### md:in(8, \[1, 4, 6, 8, 2, 7, 3\])

Yes.

### md:member(8, \[1, 4, 6, 8, 2, 7, 3\])

Yes.

### md:member(8, \[4, 6, 8, 2, 7, 3\])

Yes.

### md:in(1, \[1, 4, 7, 3, 6, 2, 5\])

Yes.

### md:list(\[1, 4, 7, 3, 6, 2, 5\])

Yes.

### md:member(1, \[1, 4, 7, 3, 6, 2, 5\])

Yes.

### md:member(1, \[4, 7, 3, 6, 2, 5\])

No.

### md:member(1, \[7, 3, 6, 2, 5\])

No.

### md:member(1, \[3, 6, 2, 5\])

No.

### md:in(2, \[1, 4, 7, 3, 6, 2, 5\])

Yes.

### md:member(2, \[1, 4, 7, 3, 6, 2, 5\])

Yes.

### md:member(2, \[4, 7, 3, 6, 2, 5\])

Yes.

### md:member(2, \[7, 3, 6, 2, 5\])

Yes.

### md:member(2, \[3, 6, 2, 5\])

Yes.

### md:in(3, \[1, 4, 7, 3, 6, 2, 5\])

Yes.

### md:member(3, \[1, 4, 7, 3, 6, 2, 5\])

Yes.

### md:member(3, \[4, 7, 3, 6, 2, 5\])

Yes.

### md:member(3, \[7, 3, 6, 2, 5\])

Yes.

### md:member(3, \[3, 6, 2, 5\])

Yes.

### md:in(4, \[1, 4, 7, 3, 6, 2, 5\])

Yes.

### md:member(4, \[1, 4, 7, 3, 6, 2, 5\])

Yes.

### md:member(4, \[4, 7, 3, 6, 2, 5\])

Yes.

### md:member(4, \[7, 3, 6, 2, 5\])

No.

### md:member(4, \[3, 6, 2, 5\])

No.

### md:in(5, \[1, 4, 7, 3, 6, 2, 5\])

Yes.

### md:member(5, \[1, 4, 7, 3, 6, 2, 5\])

Yes.

### md:member(5, \[4, 7, 3, 6, 2, 5\])

Yes.

### md:member(5, \[7, 3, 6, 2, 5\])

Yes.

### md:member(5, \[3, 6, 2, 5\])

Yes.

### md:in(6, \[1, 4, 7, 3, 6, 2, 5\])

Yes.

### md:member(6, \[1, 4, 7, 3, 6, 2, 5\])

Yes.

### md:member(6, \[4, 7, 3, 6, 2, 5\])

Yes.

### md:member(6, \[7, 3, 6, 2, 5\])

Yes.

### md:member(6, \[3, 6, 2, 5\])

Yes.

### md:in(7, \[1, 4, 7, 3, 6, 2, 5\])

Yes.

### md:member(7, \[1, 4, 7, 3, 6, 2, 5\])

Yes.

### md:member(7, \[4, 7, 3, 6, 2, 5\])

Yes.

### md:member(7, \[7, 3, 6, 2, 5\])

Yes.

### md:member(7, \[3, 6, 2, 5\])

No.

### md:in(8, \[1, 4, 7, 3, 6, 2, 5\])

No.

### md:member(8, \[1, 4, 7, 3, 6, 2, 5\])

No.

### md:member(8, \[4, 7, 3, 6, 2, 5\])

No.

### md:member(8, \[7, 3, 6, 2, 5\])

No.

### md:member(8, \[3, 6, 2, 5\])

No.

### md:in(16, \[12, 8, 11, 7, 10, 6, 2\])

No.

### md:list(\[12, 8, 11, 7, 10, 6, 2\])

Yes.

### md:member(16, \[12, 8, 11, 7, 10, 6, 2\])

No.

### md:member(16, \[8, 11, 7, 10, 6, 2\])

No.

### md:member(16, \[11, 7, 10, 6, 2\])

No.

### md:member(16, \[7, 10, 6, 2\])

No.

### md:member(16, \[10, 6, 2\])

No.

### md:member(16, \[6, 2\])

No.

### md:in(0, \[2, 4, -1, 1, -4, -2, 0\])

Yes.

### md:list(\[2, 4, -1, 1, -4, -2, 0\])

Yes.

### md:member(0, \[2, 4, -1, 1, -4, -2, 0\])

Yes.

### md:member(0, \[4, -1, 1, -4, -2, 0\])

Yes.

### md:member(0, \[-1, 1, -4, -2, 0\])

Yes.

### md:in(1, \[1, 4, 7, 3, 8, 2, 5\])

Yes.

### md:list(\[1, 4, 7, 3, 8, 2, 5\])

Yes.

### md:member(1, \[1, 4, 7, 3, 8, 2, 5\])

Yes.

### md:member(1, \[4, 7, 3, 8, 2, 5\])

No.

### md:member(1, \[7, 3, 8, 2, 5\])

No.

### md:member(1, \[3, 8, 2, 5\])

No.

### md:in(2, \[1, 4, 7, 3, 8, 2, 5\])

Yes.

### md:member(2, \[1, 4, 7, 3, 8, 2, 5\])

Yes.

### md:member(2, \[4, 7, 3, 8, 2, 5\])

Yes.

### md:member(2, \[7, 3, 8, 2, 5\])

Yes.

### md:member(2, \[3, 8, 2, 5\])

Yes.

### md:in(3, \[1, 4, 7, 3, 8, 2, 5\])

Yes.

### md:member(3, \[1, 4, 7, 3, 8, 2, 5\])

Yes.

### md:member(3, \[4, 7, 3, 8, 2, 5\])

Yes.

### md:member(3, \[7, 3, 8, 2, 5\])

Yes.

### md:member(3, \[3, 8, 2, 5\])

Yes.

### md:in(4, \[1, 4, 7, 3, 8, 2, 5\])

Yes.

### md:member(4, \[1, 4, 7, 3, 8, 2, 5\])

Yes.

### md:member(4, \[4, 7, 3, 8, 2, 5\])

Yes.

### md:member(4, \[7, 3, 8, 2, 5\])

No.

### md:member(4, \[3, 8, 2, 5\])

No.

### md:in(5, \[1, 4, 7, 3, 8, 2, 5\])

Yes.

### md:member(5, \[1, 4, 7, 3, 8, 2, 5\])

Yes.

### md:member(5, \[4, 7, 3, 8, 2, 5\])

Yes.

### md:member(5, \[7, 3, 8, 2, 5\])

Yes.

### md:member(5, \[3, 8, 2, 5\])

Yes.

### md:in(6, \[1, 4, 7, 3, 8, 2, 5\])

No.

### md:member(6, \[1, 4, 7, 3, 8, 2, 5\])

No.

### md:member(6, \[4, 7, 3, 8, 2, 5\])

No.

### md:member(6, \[7, 3, 8, 2, 5\])

No.

### md:member(6, \[3, 8, 2, 5\])

No.

### md:in(14, \[12, 8, 13, 7, 10, 6, 2\])

No.

### md:list(\[12, 8, 13, 7, 10, 6, 2\])

Yes.

### md:member(14, \[12, 8, 13, 7, 10, 6, 2\])

No.

### md:member(14, \[8, 13, 7, 10, 6, 2\])

No.

### md:member(14, \[13, 7, 10, 6, 2\])

No.

### md:in(2, \[2, 4, -3, 1, -4, -2, 0\])

Yes.

### md:list(\[2, 4, -3, 1, -4, -2, 0\])

Yes.

### md:member(2, \[2, 4, -3, 1, -4, -2, 0\])

Yes.

### md:in(7, \[1, 4, 7, 3, 8, 2, 5\])

Yes.

### md:member(7, \[1, 4, 7, 3, 8, 2, 5\])

Yes.

### md:member(7, \[4, 7, 3, 8, 2, 5\])

Yes.

### md:member(7, \[7, 3, 8, 2, 5\])

Yes.

### md:member(7, \[3, 8, 2, 5\])

No.

### md:in(8, \[1, 4, 7, 3, 8, 2, 5\])

Yes.

### md:member(8, \[1, 4, 7, 3, 8, 2, 5\])

Yes.

### md:member(8, \[4, 7, 3, 8, 2, 5\])

Yes.

### md:member(8, \[7, 3, 8, 2, 5\])

Yes.

### md:member(8, \[3, 8, 2, 5\])

Yes.

### md:in(1, \[1, 5, 2, 6, 3, 7, 4\])

Yes.

### md:list(\[1, 5, 2, 6, 3, 7, 4\])

Yes.

### md:member(1, \[1, 5, 2, 6, 3, 7, 4\])

Yes.

### md:member(1, \[5, 2, 6, 3, 7, 4\])

No.

### md:member(1, \[2, 6, 3, 7, 4\])

No.

### md:member(1, \[6, 3, 7, 4\])

No.

### md:in(2, \[1, 5, 2, 6, 3, 7, 4\])

Yes.

### md:member(2, \[1, 5, 2, 6, 3, 7, 4\])

Yes.

### md:member(2, \[5, 2, 6, 3, 7, 4\])

Yes.

### md:member(2, \[2, 6, 3, 7, 4\])

Yes.

### md:member(2, \[6, 3, 7, 4\])

No.

### md:in(3, \[1, 5, 2, 6, 3, 7, 4\])

Yes.

### md:member(3, \[1, 5, 2, 6, 3, 7, 4\])

Yes.

### md:member(3, \[5, 2, 6, 3, 7, 4\])

Yes.

### md:member(3, \[2, 6, 3, 7, 4\])

Yes.

### md:member(3, \[6, 3, 7, 4\])

Yes.

### md:in(4, \[1, 5, 2, 6, 3, 7, 4\])

Yes.

### md:member(4, \[1, 5, 2, 6, 3, 7, 4\])

Yes.

### md:member(4, \[5, 2, 6, 3, 7, 4\])

Yes.

### md:member(4, \[2, 6, 3, 7, 4\])

Yes.

### md:member(4, \[6, 3, 7, 4\])

Yes.

### md:in(5, \[1, 5, 2, 6, 3, 7, 4\])

Yes.

### md:member(5, \[1, 5, 2, 6, 3, 7, 4\])

Yes.

### md:member(5, \[5, 2, 6, 3, 7, 4\])

Yes.

### md:member(5, \[2, 6, 3, 7, 4\])

No.

### md:member(5, \[6, 3, 7, 4\])

No.

### md:in(6, \[1, 5, 2, 6, 3, 7, 4\])

Yes.

### md:member(6, \[1, 5, 2, 6, 3, 7, 4\])

Yes.

### md:member(6, \[5, 2, 6, 3, 7, 4\])

Yes.

### md:member(6, \[2, 6, 3, 7, 4\])

Yes.

### md:member(6, \[6, 3, 7, 4\])

Yes.

### md:in(7, \[1, 5, 2, 6, 3, 7, 4\])

Yes.

### md:member(7, \[1, 5, 2, 6, 3, 7, 4\])

Yes.

### md:member(7, \[5, 2, 6, 3, 7, 4\])

Yes.

### md:member(7, \[2, 6, 3, 7, 4\])

Yes.

### md:member(7, \[6, 3, 7, 4\])

Yes.

### md:in(8, \[1, 5, 2, 6, 3, 7, 4\])

No.

### md:member(8, \[1, 5, 2, 6, 3, 7, 4\])

No.

### md:member(8, \[5, 2, 6, 3, 7, 4\])

No.

### md:member(8, \[2, 6, 3, 7, 4\])

No.

### md:member(8, \[6, 3, 7, 4\])

No.

### md:in(16, \[11, 13, 8, 10, 5, 7, 2\])

No.

### md:list(\[11, 13, 8, 10, 5, 7, 2\])

Yes.

### md:member(16, \[11, 13, 8, 10, 5, 7, 2\])

No.

### md:member(16, \[13, 8, 10, 5, 7, 2\])

No.

### md:member(16, \[8, 10, 5, 7, 2\])

No.

### md:member(16, \[10, 5, 7, 2\])

No.

### md:member(16, \[5, 7, 2\])

No.

### md:member(16, \[7, 2\])

No.

### md:in(0, \[3, -1, 2, -2, 1, -3, 0\])

Yes.

### md:list(\[3, -1, 2, -2, 1, -3, 0\])

Yes.

### md:member(0, \[3, -1, 2, -2, 1, -3, 0\])

Yes.

### md:member(0, \[-1, 2, -2, 1, -3, 0\])

Yes.

### md:member(0, \[2, -2, 1, -3, 0\])

Yes.

### md:member(0, \[-2, 1, -3, 0\])

Yes.

### md:in(1, \[1, 5, 2, 8, 3, 7, 4\])

Yes.

### md:list(\[1, 5, 2, 8, 3, 7, 4\])

Yes.

### md:member(1, \[1, 5, 2, 8, 3, 7, 4\])

Yes.

### md:member(1, \[5, 2, 8, 3, 7, 4\])

No.

### md:member(1, \[2, 8, 3, 7, 4\])

No.

### md:in(2, \[1, 5, 2, 8, 3, 7, 4\])

Yes.

### md:member(2, \[1, 5, 2, 8, 3, 7, 4\])

Yes.

### md:member(2, \[5, 2, 8, 3, 7, 4\])

Yes.

### md:member(2, \[2, 8, 3, 7, 4\])

Yes.

### md:in(3, \[1, 5, 2, 8, 3, 7, 4\])

Yes.

### md:member(3, \[1, 5, 2, 8, 3, 7, 4\])

Yes.

### md:member(3, \[5, 2, 8, 3, 7, 4\])

Yes.

### md:member(3, \[2, 8, 3, 7, 4\])

Yes.

### md:in(4, \[1, 5, 2, 8, 3, 7, 4\])

Yes.

### md:member(4, \[1, 5, 2, 8, 3, 7, 4\])

Yes.

### md:member(4, \[5, 2, 8, 3, 7, 4\])

Yes.

### md:member(4, \[2, 8, 3, 7, 4\])

Yes.

### md:in(5, \[1, 5, 2, 8, 3, 7, 4\])

Yes.

### md:member(5, \[1, 5, 2, 8, 3, 7, 4\])

Yes.

### md:member(5, \[5, 2, 8, 3, 7, 4\])

Yes.

### md:member(5, \[2, 8, 3, 7, 4\])

No.

### md:in(6, \[1, 5, 2, 8, 3, 7, 4\])

No.

### md:member(6, \[1, 5, 2, 8, 3, 7, 4\])

No.

### md:member(6, \[5, 2, 8, 3, 7, 4\])

No.

### md:member(6, \[2, 8, 3, 7, 4\])

No.

### md:in(14, \[11, 13, 8, 12, 5, 7, 2\])

No.

### md:list(\[11, 13, 8, 12, 5, 7, 2\])

Yes.

### md:member(14, \[11, 13, 8, 12, 5, 7, 2\])

No.

### md:member(14, \[13, 8, 12, 5, 7, 2\])

No.

### md:member(14, \[8, 12, 5, 7, 2\])

No.

### md:in(2, \[3, -1, 2, -4, 1, -3, 0\])

Yes.

### md:list(\[3, -1, 2, -4, 1, -3, 0\])

Yes.

### md:member(2, \[3, -1, 2, -4, 1, -3, 0\])

Yes.

### md:member(2, \[-1, 2, -4, 1, -3, 0\])

Yes.

### md:in(7, \[1, 5, 2, 8, 3, 7, 4\])

Yes.

### md:member(7, \[1, 5, 2, 8, 3, 7, 4\])

Yes.

### md:member(7, \[5, 2, 8, 3, 7, 4\])

Yes.

### md:member(7, \[2, 8, 3, 7, 4\])

Yes.

### md:in(8, \[1, 5, 2, 8, 3, 7, 4\])

Yes.

### md:member(8, \[1, 5, 2, 8, 3, 7, 4\])

Yes.

### md:member(8, \[5, 2, 8, 3, 7, 4\])

Yes.

### md:member(8, \[2, 8, 3, 7, 4\])

Yes.

### md:in(1, \[1, 5, 8, 2, 4, 7, 3\])

Yes.

### md:list(\[1, 5, 8, 2, 4, 7, 3\])

Yes.

### md:member(1, \[1, 5, 8, 2, 4, 7, 3\])

Yes.

### md:member(1, \[5, 8, 2, 4, 7, 3\])

No.

### md:member(1, \[8, 2, 4, 7, 3\])

No.

### md:member(1, \[2, 4, 7, 3\])

No.

### md:in(2, \[1, 5, 8, 2, 4, 7, 3\])

Yes.

### md:member(2, \[1, 5, 8, 2, 4, 7, 3\])

Yes.

### md:member(2, \[5, 8, 2, 4, 7, 3\])

Yes.

### md:member(2, \[8, 2, 4, 7, 3\])

Yes.

### md:member(2, \[2, 4, 7, 3\])

Yes.

### md:in(3, \[1, 5, 8, 2, 4, 7, 3\])

Yes.

### md:member(3, \[1, 5, 8, 2, 4, 7, 3\])

Yes.

### md:member(3, \[5, 8, 2, 4, 7, 3\])

Yes.

### md:member(3, \[8, 2, 4, 7, 3\])

Yes.

### md:member(3, \[2, 4, 7, 3\])

Yes.

### md:in(4, \[1, 5, 8, 2, 4, 7, 3\])

Yes.

### md:member(4, \[1, 5, 8, 2, 4, 7, 3\])

Yes.

### md:member(4, \[5, 8, 2, 4, 7, 3\])

Yes.

### md:member(4, \[8, 2, 4, 7, 3\])

Yes.

### md:member(4, \[2, 4, 7, 3\])

Yes.

### md:in(5, \[1, 5, 8, 2, 4, 7, 3\])

Yes.

### md:member(5, \[1, 5, 8, 2, 4, 7, 3\])

Yes.

### md:member(5, \[5, 8, 2, 4, 7, 3\])

Yes.

### md:member(5, \[8, 2, 4, 7, 3\])

No.

### md:member(5, \[2, 4, 7, 3\])

No.

### md:in(6, \[1, 5, 8, 2, 4, 7, 3\])

No.

### md:member(6, \[1, 5, 8, 2, 4, 7, 3\])

No.

### md:member(6, \[5, 8, 2, 4, 7, 3\])

No.

### md:member(6, \[8, 2, 4, 7, 3\])

No.

### md:member(6, \[2, 4, 7, 3\])

No.

### md:in(14, \[10, 13, 9, 6, 11, 7, 2\])

No.

### md:list(\[10, 13, 9, 6, 11, 7, 2\])

Yes.

### md:member(14, \[10, 13, 9, 6, 11, 7, 2\])

No.

### md:member(14, \[13, 9, 6, 11, 7, 2\])

No.

### md:member(14, \[9, 6, 11, 7, 2\])

No.

### md:member(14, \[6, 11, 7, 2\])

No.

### md:in(2, \[4, -1, 1, 2, -5, -3, 0\])

Yes.

### md:list(\[4, -1, 1, 2, -5, -3, 0\])

Yes.

### md:member(2, \[4, -1, 1, 2, -5, -3, 0\])

Yes.

### md:member(2, \[-1, 1, 2, -5, -3, 0\])

Yes.

### md:member(2, \[1, 2, -5, -3, 0\])

Yes.

### md:in(7, \[1, 5, 8, 2, 4, 7, 3\])

Yes.

### md:member(7, \[1, 5, 8, 2, 4, 7, 3\])

Yes.

### md:member(7, \[5, 8, 2, 4, 7, 3\])

Yes.

### md:member(7, \[8, 2, 4, 7, 3\])

Yes.

### md:member(7, \[2, 4, 7, 3\])

Yes.

### md:in(8, \[1, 5, 8, 2, 4, 7, 3\])

Yes.

### md:member(8, \[1, 5, 8, 2, 4, 7, 3\])

Yes.

### md:member(8, \[5, 8, 2, 4, 7, 3\])

Yes.

### md:member(8, \[8, 2, 4, 7, 3\])

Yes.

### md:member(8, \[2, 4, 7, 3\])

No.

### md:in(1, \[1, 5, 8, 2, 7, 3, 6\])

Yes.

### md:list(\[1, 5, 8, 2, 7, 3, 6\])

Yes.

### md:member(1, \[1, 5, 8, 2, 7, 3, 6\])

Yes.

### md:member(1, \[5, 8, 2, 7, 3, 6\])

No.

### md:member(1, \[8, 2, 7, 3, 6\])

No.

### md:member(1, \[2, 7, 3, 6\])

No.

### md:in(2, \[1, 5, 8, 2, 7, 3, 6\])

Yes.

### md:member(2, \[1, 5, 8, 2, 7, 3, 6\])

Yes.

### md:member(2, \[5, 8, 2, 7, 3, 6\])

Yes.

### md:member(2, \[8, 2, 7, 3, 6\])

Yes.

### md:member(2, \[2, 7, 3, 6\])

Yes.

### md:in(3, \[1, 5, 8, 2, 7, 3, 6\])

Yes.

### md:member(3, \[1, 5, 8, 2, 7, 3, 6\])

Yes.

### md:member(3, \[5, 8, 2, 7, 3, 6\])

Yes.

### md:member(3, \[8, 2, 7, 3, 6\])

Yes.

### md:member(3, \[2, 7, 3, 6\])

Yes.

### md:in(4, \[1, 5, 8, 2, 7, 3, 6\])

No.

### md:member(4, \[1, 5, 8, 2, 7, 3, 6\])

No.

### md:member(4, \[5, 8, 2, 7, 3, 6\])

No.

### md:member(4, \[8, 2, 7, 3, 6\])

No.

### md:member(4, \[2, 7, 3, 6\])

No.

### md:in(12, \[13, 9, 12, 6, 11, 7, 2\])

Yes.

### md:list(\[13, 9, 12, 6, 11, 7, 2\])

Yes.

### md:member(12, \[13, 9, 12, 6, 11, 7, 2\])

Yes.

### md:member(12, \[9, 12, 6, 11, 7, 2\])

Yes.

### md:in(5, \[1, 5, 8, 2, 7, 3, 6\])

Yes.

### md:member(5, \[1, 5, 8, 2, 7, 3, 6\])

Yes.

### md:member(5, \[5, 8, 2, 7, 3, 6\])

Yes.

### md:member(5, \[8, 2, 7, 3, 6\])

No.

### md:member(5, \[2, 7, 3, 6\])

No.

### md:in(6, \[1, 5, 8, 2, 7, 3, 6\])

Yes.

### md:member(6, \[1, 5, 8, 2, 7, 3, 6\])

Yes.

### md:member(6, \[5, 8, 2, 7, 3, 6\])

Yes.

### md:member(6, \[8, 2, 7, 3, 6\])

Yes.

### md:member(6, \[2, 7, 3, 6\])

Yes.

### md:in(7, \[1, 5, 8, 2, 7, 3, 6\])

Yes.

### md:member(7, \[1, 5, 8, 2, 7, 3, 6\])

Yes.

### md:member(7, \[5, 8, 2, 7, 3, 6\])

Yes.

### md:member(7, \[8, 2, 7, 3, 6\])

Yes.

### md:member(7, \[2, 7, 3, 6\])

Yes.

### md:in(8, \[1, 5, 8, 2, 7, 3, 6\])

Yes.

### md:member(8, \[1, 5, 8, 2, 7, 3, 6\])

Yes.

### md:member(8, \[5, 8, 2, 7, 3, 6\])

Yes.

### md:member(8, \[8, 2, 7, 3, 6\])

Yes.

### md:member(8, \[2, 7, 3, 6\])

No.

### md:in(1, \[1, 5, 8, 6, 3, 7, 2\])

Yes.

### md:list(\[1, 5, 8, 6, 3, 7, 2\])

Yes.

### md:member(1, \[1, 5, 8, 6, 3, 7, 2\])

Yes.

### md:member(1, \[5, 8, 6, 3, 7, 2\])

No.

### md:in(2, \[1, 5, 8, 6, 3, 7, 2\])

Yes.

### md:member(2, \[1, 5, 8, 6, 3, 7, 2\])

Yes.

### md:member(2, \[5, 8, 6, 3, 7, 2\])

Yes.

### md:in(3, \[1, 5, 8, 6, 3, 7, 2\])

Yes.

### md:member(3, \[1, 5, 8, 6, 3, 7, 2\])

Yes.

### md:member(3, \[5, 8, 6, 3, 7, 2\])

Yes.

### md:in(4, \[1, 5, 8, 6, 3, 7, 2\])

No.

### md:member(4, \[1, 5, 8, 6, 3, 7, 2\])

No.

### md:member(4, \[5, 8, 6, 3, 7, 2\])

No.

### md:in(12, \[9, 13, 8, 10, 11, 7, 2\])

No.

### md:list(\[9, 13, 8, 10, 11, 7, 2\])

Yes.

### md:member(12, \[9, 13, 8, 10, 11, 7, 2\])

No.

### md:member(12, \[13, 8, 10, 11, 7, 2\])

No.

### md:member(12, \[8, 10, 11, 7, 2\])

No.

### md:in(4, \[5, -1, 2, -2, -5, -3, 0\])

No.

### md:list(\[5, -1, 2, -2, -5, -3, 0\])

Yes.

### md:member(4, \[5, -1, 2, -2, -5, -3, 0\])

No.

### md:member(4, \[-1, 2, -2, -5, -3, 0\])

No.

### md:member(4, \[2, -2, -5, -3, 0\])

No.

### md:join(\[`all([1, 5, 8, 6, 3, 7, 2])`, `one(4)`\], ?Q)

- md:join(\[`all([1, 5, 8, 6, 3, 7, 2])`, `one(4)`\], \[1, 5, 8, 6, 3, 7, 2, 4\])

### md:append(\[1, 5, 8, 6, 3, 7, 2\], \[4\], ?P21)

- md:append(\[1, 5, 8, 6, 3, 7, 2\], \[4\], \[1, 5, 8, 6, 3, 7, 2, 4\])

### md:append(\[5, 8, 6, 3, 7, 2\], \[4\], ?Q21)

- md:append(\[5, 8, 6, 3, 7, 2\], \[4\], \[5, 8, 6, 3, 7, 2, 4\])

### md:in(5, \[1, 5, 8, 6, 3, 7, 2\])

Yes.

### md:member(5, \[1, 5, 8, 6, 3, 7, 2\])

Yes.

### md:member(5, \[5, 8, 6, 3, 7, 2\])

Yes.

### md:in(6, \[1, 5, 8, 6, 3, 7, 2\])

Yes.

### md:member(6, \[1, 5, 8, 6, 3, 7, 2\])

Yes.

### md:member(6, \[5, 8, 6, 3, 7, 2\])

Yes.

### md:in(7, \[1, 5, 8, 6, 3, 7, 2\])

Yes.

### md:member(7, \[1, 5, 8, 6, 3, 7, 2\])

Yes.

### md:member(7, \[5, 8, 6, 3, 7, 2\])

Yes.

### md:in(8, \[1, 5, 8, 6, 3, 7, 2\])

Yes.

### md:member(8, \[1, 5, 8, 6, 3, 7, 2\])

Yes.

### md:member(8, \[5, 8, 6, 3, 7, 2\])

Yes.

### md:in(1, \[1, 6, 4, 2, 7, 5, 3\])

Yes.

### md:list(\[1, 6, 4, 2, 7, 5, 3\])

Yes.

### md:member(1, \[1, 6, 4, 2, 7, 5, 3\])

Yes.

### md:member(1, \[6, 4, 2, 7, 5, 3\])

No.

### md:member(1, \[4, 2, 7, 5, 3\])

No.

### md:member(1, \[2, 7, 5, 3\])

No.

### md:in(2, \[1, 6, 4, 2, 7, 5, 3\])

Yes.

### md:member(2, \[1, 6, 4, 2, 7, 5, 3\])

Yes.

### md:member(2, \[6, 4, 2, 7, 5, 3\])

Yes.

### md:member(2, \[4, 2, 7, 5, 3\])

Yes.

### md:member(2, \[2, 7, 5, 3\])

Yes.

### md:in(3, \[1, 6, 4, 2, 7, 5, 3\])

Yes.

### md:member(3, \[1, 6, 4, 2, 7, 5, 3\])

Yes.

### md:member(3, \[6, 4, 2, 7, 5, 3\])

Yes.

### md:member(3, \[4, 2, 7, 5, 3\])

Yes.

### md:member(3, \[2, 7, 5, 3\])

Yes.

### md:in(4, \[1, 6, 4, 2, 7, 5, 3\])

Yes.

### md:member(4, \[1, 6, 4, 2, 7, 5, 3\])

Yes.

### md:member(4, \[6, 4, 2, 7, 5, 3\])

Yes.

### md:member(4, \[4, 2, 7, 5, 3\])

Yes.

### md:member(4, \[2, 7, 5, 3\])

No.

### md:in(5, \[1, 6, 4, 2, 7, 5, 3\])

Yes.

### md:member(5, \[1, 6, 4, 2, 7, 5, 3\])

Yes.

### md:member(5, \[6, 4, 2, 7, 5, 3\])

Yes.

### md:member(5, \[4, 2, 7, 5, 3\])

Yes.

### md:member(5, \[2, 7, 5, 3\])

Yes.

### md:in(6, \[1, 6, 4, 2, 7, 5, 3\])

Yes.

### md:member(6, \[1, 6, 4, 2, 7, 5, 3\])

Yes.

### md:member(6, \[6, 4, 2, 7, 5, 3\])

Yes.

### md:member(6, \[4, 2, 7, 5, 3\])

No.

### md:member(6, \[2, 7, 5, 3\])

No.

### md:in(7, \[1, 6, 4, 2, 7, 5, 3\])

Yes.

### md:member(7, \[1, 6, 4, 2, 7, 5, 3\])

Yes.

### md:member(7, \[6, 4, 2, 7, 5, 3\])

Yes.

### md:member(7, \[4, 2, 7, 5, 3\])

Yes.

### md:member(7, \[2, 7, 5, 3\])

Yes.

### md:in(8, \[1, 6, 4, 2, 7, 5, 3\])

No.

### md:member(8, \[1, 6, 4, 2, 7, 5, 3\])

No.

### md:member(8, \[6, 4, 2, 7, 5, 3\])

No.

### md:member(8, \[4, 2, 7, 5, 3\])

No.

### md:member(8, \[2, 7, 5, 3\])

No.

### md:in(16, \[10, 11, 12, 6, 7, 8, 2\])

No.

### md:list(\[10, 11, 12, 6, 7, 8, 2\])

Yes.

### md:member(16, \[10, 11, 12, 6, 7, 8, 2\])

No.

### md:member(16, \[11, 12, 6, 7, 8, 2\])

No.

### md:member(16, \[12, 6, 7, 8, 2\])

No.

### md:member(16, \[6, 7, 8, 2\])

No.

### md:member(16, \[7, 8, 2\])

No.

### md:member(16, \[8, 2\])

No.

### md:in(0, \[4, 1, -2, 2, -1, -4, 0\])

Yes.

### md:list(\[4, 1, -2, 2, -1, -4, 0\])

Yes.

### md:member(0, \[4, 1, -2, 2, -1, -4, 0\])

Yes.

### md:member(0, \[1, -2, 2, -1, -4, 0\])

Yes.

### md:member(0, \[-2, 2, -1, -4, 0\])

Yes.

### md:in(1, \[1, 6, 4, 2, 8, 5, 3\])

Yes.

### md:list(\[1, 6, 4, 2, 8, 5, 3\])

Yes.

### md:member(1, \[1, 6, 4, 2, 8, 5, 3\])

Yes.

### md:member(1, \[6, 4, 2, 8, 5, 3\])

No.

### md:member(1, \[4, 2, 8, 5, 3\])

No.

### md:member(1, \[2, 8, 5, 3\])

No.

### md:in(2, \[1, 6, 4, 2, 8, 5, 3\])

Yes.

### md:member(2, \[1, 6, 4, 2, 8, 5, 3\])

Yes.

### md:member(2, \[6, 4, 2, 8, 5, 3\])

Yes.

### md:member(2, \[4, 2, 8, 5, 3\])

Yes.

### md:member(2, \[2, 8, 5, 3\])

Yes.

### md:in(3, \[1, 6, 4, 2, 8, 5, 3\])

Yes.

### md:member(3, \[1, 6, 4, 2, 8, 5, 3\])

Yes.

### md:member(3, \[6, 4, 2, 8, 5, 3\])

Yes.

### md:member(3, \[4, 2, 8, 5, 3\])

Yes.

### md:member(3, \[2, 8, 5, 3\])

Yes.

### md:in(4, \[1, 6, 4, 2, 8, 5, 3\])

Yes.

### md:member(4, \[1, 6, 4, 2, 8, 5, 3\])

Yes.

### md:member(4, \[6, 4, 2, 8, 5, 3\])

Yes.

### md:member(4, \[4, 2, 8, 5, 3\])

Yes.

### md:member(4, \[2, 8, 5, 3\])

No.

### md:in(5, \[1, 6, 4, 2, 8, 5, 3\])

Yes.

### md:member(5, \[1, 6, 4, 2, 8, 5, 3\])

Yes.

### md:member(5, \[6, 4, 2, 8, 5, 3\])

Yes.

### md:member(5, \[4, 2, 8, 5, 3\])

Yes.

### md:member(5, \[2, 8, 5, 3\])

Yes.

### md:in(6, \[1, 6, 4, 2, 8, 5, 3\])

Yes.

### md:member(6, \[1, 6, 4, 2, 8, 5, 3\])

Yes.

### md:member(6, \[6, 4, 2, 8, 5, 3\])

Yes.

### md:member(6, \[4, 2, 8, 5, 3\])

No.

### md:member(6, \[2, 8, 5, 3\])

No.

### md:in(7, \[1, 6, 4, 2, 8, 5, 3\])

No.

### md:member(7, \[1, 6, 4, 2, 8, 5, 3\])

No.

### md:member(7, \[6, 4, 2, 8, 5, 3\])

No.

### md:member(7, \[4, 2, 8, 5, 3\])

No.

### md:member(7, \[2, 8, 5, 3\])

No.

### md:in(15, \[10, 11, 13, 6, 7, 8, 2\])

No.

### md:list(\[10, 11, 13, 6, 7, 8, 2\])

Yes.

### md:member(15, \[10, 11, 13, 6, 7, 8, 2\])

No.

### md:member(15, \[11, 13, 6, 7, 8, 2\])

No.

### md:member(15, \[13, 6, 7, 8, 2\])

No.

### md:in(1, \[4, 1, -3, 2, -1, -4, 0\])

Yes.

### md:list(\[4, 1, -3, 2, -1, -4, 0\])

Yes.

### md:member(1, \[4, 1, -3, 2, -1, -4, 0\])

Yes.

### md:member(1, \[1, -3, 2, -1, -4, 0\])

Yes.

### md:in(8, \[1, 6, 4, 2, 8, 5, 3\])

Yes.

### md:member(8, \[1, 6, 4, 2, 8, 5, 3\])

Yes.

### md:member(8, \[6, 4, 2, 8, 5, 3\])

Yes.

### md:member(8, \[4, 2, 8, 5, 3\])

Yes.

### md:member(8, \[2, 8, 5, 3\])

Yes.

### md:in(1, \[1, 6, 8, 2, 4, 7, 3\])

Yes.

### md:list(\[1, 6, 8, 2, 4, 7, 3\])

Yes.

### md:member(1, \[1, 6, 8, 2, 4, 7, 3\])

Yes.

### md:member(1, \[6, 8, 2, 4, 7, 3\])

No.

### md:in(2, \[1, 6, 8, 2, 4, 7, 3\])

Yes.

### md:member(2, \[1, 6, 8, 2, 4, 7, 3\])

Yes.

### md:member(2, \[6, 8, 2, 4, 7, 3\])

Yes.

### md:in(3, \[1, 6, 8, 2, 4, 7, 3\])

Yes.

### md:member(3, \[1, 6, 8, 2, 4, 7, 3\])

Yes.

### md:member(3, \[6, 8, 2, 4, 7, 3\])

Yes.

### md:in(4, \[1, 6, 8, 2, 4, 7, 3\])

Yes.

### md:member(4, \[1, 6, 8, 2, 4, 7, 3\])

Yes.

### md:member(4, \[6, 8, 2, 4, 7, 3\])

Yes.

### md:in(5, \[1, 6, 8, 2, 4, 7, 3\])

No.

### md:member(5, \[1, 6, 8, 2, 4, 7, 3\])

No.

### md:member(5, \[6, 8, 2, 4, 7, 3\])

No.

### md:in(13, \[10, 13, 9, 6, 11, 8, 2\])

Yes.

### md:list(\[10, 13, 9, 6, 11, 8, 2\])

Yes.

### md:member(13, \[10, 13, 9, 6, 11, 8, 2\])

Yes.

### md:member(13, \[13, 9, 6, 11, 8, 2\])

Yes.

### md:in(6, \[1, 6, 8, 2, 4, 7, 3\])

Yes.

### md:member(6, \[1, 6, 8, 2, 4, 7, 3\])

Yes.

### md:member(6, \[6, 8, 2, 4, 7, 3\])

Yes.

### md:in(7, \[1, 6, 8, 2, 4, 7, 3\])

Yes.

### md:member(7, \[1, 6, 8, 2, 4, 7, 3\])

Yes.

### md:member(7, \[6, 8, 2, 4, 7, 3\])

Yes.

### md:in(8, \[1, 6, 8, 2, 4, 7, 3\])

Yes.

### md:member(8, \[1, 6, 8, 2, 4, 7, 3\])

Yes.

### md:member(8, \[6, 8, 2, 4, 7, 3\])

Yes.

### md:in(1, \[1, 6, 8, 3, 7, 4, 2\])

Yes.

### md:list(\[1, 6, 8, 3, 7, 4, 2\])

Yes.

### md:member(1, \[1, 6, 8, 3, 7, 4, 2\])

Yes.

### md:member(1, \[6, 8, 3, 7, 4, 2\])

No.

### md:member(1, \[8, 3, 7, 4, 2\])

No.

### md:member(1, \[3, 7, 4, 2\])

No.

### md:in(2, \[1, 6, 8, 3, 7, 4, 2\])

Yes.

### md:member(2, \[1, 6, 8, 3, 7, 4, 2\])

Yes.

### md:member(2, \[6, 8, 3, 7, 4, 2\])

Yes.

### md:member(2, \[8, 3, 7, 4, 2\])

Yes.

### md:member(2, \[3, 7, 4, 2\])

Yes.

### md:in(3, \[1, 6, 8, 3, 7, 4, 2\])

Yes.

### md:member(3, \[1, 6, 8, 3, 7, 4, 2\])

Yes.

### md:member(3, \[6, 8, 3, 7, 4, 2\])

Yes.

### md:member(3, \[8, 3, 7, 4, 2\])

Yes.

### md:member(3, \[3, 7, 4, 2\])

Yes.

### md:in(4, \[1, 6, 8, 3, 7, 4, 2\])

Yes.

### md:member(4, \[1, 6, 8, 3, 7, 4, 2\])

Yes.

### md:member(4, \[6, 8, 3, 7, 4, 2\])

Yes.

### md:member(4, \[8, 3, 7, 4, 2\])

Yes.

### md:member(4, \[3, 7, 4, 2\])

Yes.

### md:in(5, \[1, 6, 8, 3, 7, 4, 2\])

No.

### md:member(5, \[1, 6, 8, 3, 7, 4, 2\])

No.

### md:member(5, \[6, 8, 3, 7, 4, 2\])

No.

### md:member(5, \[8, 3, 7, 4, 2\])

No.

### md:member(5, \[3, 7, 4, 2\])

No.

### md:in(13, \[9, 10, 12, 7, 11, 8, 2\])

No.

### md:list(\[9, 10, 12, 7, 11, 8, 2\])

Yes.

### md:member(13, \[9, 10, 12, 7, 11, 8, 2\])

No.

### md:member(13, \[10, 12, 7, 11, 8, 2\])

No.

### md:member(13, \[12, 7, 11, 8, 2\])

No.

### md:member(13, \[7, 11, 8, 2\])

No.

### md:in(3, \[5, 2, -2, 1, -5, -4, 0\])

No.

### md:list(\[5, 2, -2, 1, -5, -4, 0\])

Yes.

### md:member(3, \[5, 2, -2, 1, -5, -4, 0\])

No.

### md:member(3, \[2, -2, 1, -5, -4, 0\])

No.

### md:member(3, \[-2, 1, -5, -4, 0\])

No.

### md:member(3, \[1, -5, -4, 0\])

No.

### md:join(\[`all([1, 6, 8, 3, 7, 4, 2])`, `one(5)`\], ?Q)

- md:join(\[`all([1, 6, 8, 3, 7, 4, 2])`, `one(5)`\], \[1, 6, 8, 3, 7, 4, 2, 5\])

### md:append(\[1, 6, 8, 3, 7, 4, 2\], \[5\], ?R21)

- md:append(\[1, 6, 8, 3, 7, 4, 2\], \[5\], \[1, 6, 8, 3, 7, 4, 2, 5\])

### md:append(\[6, 8, 3, 7, 4, 2\], \[5\], ?S21)

- md:append(\[6, 8, 3, 7, 4, 2\], \[5\], \[6, 8, 3, 7, 4, 2, 5\])

### md:append(\[8, 3, 7, 4, 2\], \[5\], ?T21)

- md:append(\[8, 3, 7, 4, 2\], \[5\], \[8, 3, 7, 4, 2, 5\])

### md:append(\[3, 7, 4, 2\], \[5\], ?U21)

- md:append(\[3, 7, 4, 2\], \[5\], \[3, 7, 4, 2, 5\])

### md:append(\[7, 4, 2\], \[5\], ?V21)

- md:append(\[7, 4, 2\], \[5\], \[7, 4, 2, 5\])

### md:in(6, \[1, 6, 8, 3, 7, 4, 2\])

Yes.

### md:member(6, \[1, 6, 8, 3, 7, 4, 2\])

Yes.

### md:member(6, \[6, 8, 3, 7, 4, 2\])

Yes.

### md:member(6, \[8, 3, 7, 4, 2\])

No.

### md:member(6, \[3, 7, 4, 2\])

No.

### md:in(7, \[1, 6, 8, 3, 7, 4, 2\])

Yes.

### md:member(7, \[1, 6, 8, 3, 7, 4, 2\])

Yes.

### md:member(7, \[6, 8, 3, 7, 4, 2\])

Yes.

### md:member(7, \[8, 3, 7, 4, 2\])

Yes.

### md:member(7, \[3, 7, 4, 2\])

Yes.

### md:in(8, \[1, 6, 8, 3, 7, 4, 2\])

Yes.

### md:member(8, \[1, 6, 8, 3, 7, 4, 2\])

Yes.

### md:member(8, \[6, 8, 3, 7, 4, 2\])

Yes.

### md:member(8, \[8, 3, 7, 4, 2\])

Yes.

### md:member(8, \[3, 7, 4, 2\])

No.

### md:in(1, \[1, 7, 4, 2, 8, 5, 3\])

Yes.

### md:list(\[1, 7, 4, 2, 8, 5, 3\])

Yes.

### md:member(1, \[1, 7, 4, 2, 8, 5, 3\])

Yes.

### md:member(1, \[7, 4, 2, 8, 5, 3\])

No.

### md:in(2, \[1, 7, 4, 2, 8, 5, 3\])

Yes.

### md:member(2, \[1, 7, 4, 2, 8, 5, 3\])

Yes.

### md:member(2, \[7, 4, 2, 8, 5, 3\])

Yes.

### md:in(3, \[1, 7, 4, 2, 8, 5, 3\])

Yes.

### md:member(3, \[1, 7, 4, 2, 8, 5, 3\])

Yes.

### md:member(3, \[7, 4, 2, 8, 5, 3\])

Yes.

### md:in(4, \[1, 7, 4, 2, 8, 5, 3\])

Yes.

### md:member(4, \[1, 7, 4, 2, 8, 5, 3\])

Yes.

### md:member(4, \[7, 4, 2, 8, 5, 3\])

Yes.

### md:in(5, \[1, 7, 4, 2, 8, 5, 3\])

Yes.

### md:member(5, \[1, 7, 4, 2, 8, 5, 3\])

Yes.

### md:member(5, \[7, 4, 2, 8, 5, 3\])

Yes.

### md:in(6, \[1, 7, 4, 2, 8, 5, 3\])

No.

### md:member(6, \[1, 7, 4, 2, 8, 5, 3\])

No.

### md:member(6, \[7, 4, 2, 8, 5, 3\])

No.

### md:in(14, \[10, 11, 13, 6, 7, 9, 2\])

No.

### md:list(\[10, 11, 13, 6, 7, 9, 2\])

Yes.

### md:member(14, \[10, 11, 13, 6, 7, 9, 2\])

No.

### md:member(14, \[11, 13, 6, 7, 9, 2\])

No.

### md:member(14, \[13, 6, 7, 9, 2\])

No.

### md:member(14, \[6, 7, 9, 2\])

No.

### md:in(2, \[4, 1, -3, 2, -1, -5, 0\])

Yes.

### md:list(\[4, 1, -3, 2, -1, -5, 0\])

Yes.

### md:member(2, \[4, 1, -3, 2, -1, -5, 0\])

Yes.

### md:member(2, \[1, -3, 2, -1, -5, 0\])

Yes.

### md:member(2, \[-3, 2, -1, -5, 0\])

Yes.

### md:in(7, \[1, 7, 4, 2, 8, 5, 3\])

Yes.

### md:member(7, \[1, 7, 4, 2, 8, 5, 3\])

Yes.

### md:member(7, \[7, 4, 2, 8, 5, 3\])

Yes.

### md:in(8, \[1, 7, 4, 2, 8, 5, 3\])

Yes.

### md:member(8, \[1, 7, 4, 2, 8, 5, 3\])

Yes.

### md:member(8, \[7, 4, 2, 8, 5, 3\])

Yes.

### md:in(1, \[1, 7, 4, 6, 8, 2, 5\])

Yes.

### md:list(\[1, 7, 4, 6, 8, 2, 5\])

Yes.

### md:member(1, \[1, 7, 4, 6, 8, 2, 5\])

Yes.

### md:member(1, \[7, 4, 6, 8, 2, 5\])

No.

### md:in(2, \[1, 7, 4, 6, 8, 2, 5\])

Yes.

### md:member(2, \[1, 7, 4, 6, 8, 2, 5\])

Yes.

### md:member(2, \[7, 4, 6, 8, 2, 5\])

Yes.

### md:in(3, \[1, 7, 4, 6, 8, 2, 5\])

No.

### md:member(3, \[1, 7, 4, 6, 8, 2, 5\])

No.

### md:member(3, \[7, 4, 6, 8, 2, 5\])

No.

### md:in(11, \[12, 8, 13, 10, 7, 9, 2\])

No.

### md:list(\[12, 8, 13, 10, 7, 9, 2\])

Yes.

### md:member(11, \[12, 8, 13, 10, 7, 9, 2\])

No.

### md:member(11, \[8, 13, 10, 7, 9, 2\])

No.

### md:in(5, \[2, 4, -3, -2, -1, -5, 0\])

No.

### md:list(\[2, 4, -3, -2, -1, -5, 0\])

Yes.

### md:member(5, \[2, 4, -3, -2, -1, -5, 0\])

No.

### md:member(5, \[4, -3, -2, -1, -5, 0\])

No.

### md:member(5, \[-3, -2, -1, -5, 0\])

No.

### md:member(5, \[-2, -1, -5, 0\])

No.

### md:member(5, \[-1, -5, 0\])

No.

### md:member(5, \[-5, 0\])

No.

### md:join(\[`all([1, 7, 4, 6, 8, 2, 5])`, `one(3)`\], ?Q)

- md:join(\[`all([1, 7, 4, 6, 8, 2, 5])`, `one(3)`\], \[1, 7, 4, 6, 8, 2, 5, 3\])

### md:append(\[1, 7, 4, 6, 8, 2, 5\], \[3\], ?W21)

- md:append(\[1, 7, 4, 6, 8, 2, 5\], \[3\], \[1, 7, 4, 6, 8, 2, 5, 3\])

### md:append(\[7, 4, 6, 8, 2, 5\], \[3\], ?X21)

- md:append(\[7, 4, 6, 8, 2, 5\], \[3\], \[7, 4, 6, 8, 2, 5, 3\])

### md:in(4, \[1, 7, 4, 6, 8, 2, 5\])

Yes.

### md:member(4, \[1, 7, 4, 6, 8, 2, 5\])

Yes.

### md:member(4, \[7, 4, 6, 8, 2, 5\])

Yes.

### md:in(5, \[1, 7, 4, 6, 8, 2, 5\])

Yes.

### md:member(5, \[1, 7, 4, 6, 8, 2, 5\])

Yes.

### md:member(5, \[7, 4, 6, 8, 2, 5\])

Yes.

### md:in(6, \[1, 7, 4, 6, 8, 2, 5\])

Yes.

### md:member(6, \[1, 7, 4, 6, 8, 2, 5\])

Yes.

### md:member(6, \[7, 4, 6, 8, 2, 5\])

Yes.

### md:in(7, \[1, 7, 4, 6, 8, 2, 5\])

Yes.

### md:member(7, \[1, 7, 4, 6, 8, 2, 5\])

Yes.

### md:member(7, \[7, 4, 6, 8, 2, 5\])

Yes.

### md:in(8, \[1, 7, 4, 6, 8, 2, 5\])

Yes.

### md:member(8, \[1, 7, 4, 6, 8, 2, 5\])

Yes.

### md:member(8, \[7, 4, 6, 8, 2, 5\])

Yes.

### md:in(1, \[1, 7, 5, 8, 2, 4, 6\])

Yes.

### md:list(\[1, 7, 5, 8, 2, 4, 6\])

Yes.

### md:member(1, \[1, 7, 5, 8, 2, 4, 6\])

Yes.

### md:member(1, \[7, 5, 8, 2, 4, 6\])

No.

### md:in(2, \[1, 7, 5, 8, 2, 4, 6\])

Yes.

### md:member(2, \[1, 7, 5, 8, 2, 4, 6\])

Yes.

### md:member(2, \[7, 5, 8, 2, 4, 6\])

Yes.

### md:in(3, \[1, 7, 5, 8, 2, 4, 6\])

No.

### md:member(3, \[1, 7, 5, 8, 2, 4, 6\])

No.

### md:member(3, \[7, 5, 8, 2, 4, 6\])

No.

### md:in(11, \[13, 10, 7, 12, 8, 9, 2\])

No.

### md:list(\[13, 10, 7, 12, 8, 9, 2\])

Yes.

### md:member(11, \[13, 10, 7, 12, 8, 9, 2\])

No.

### md:member(11, \[10, 7, 12, 8, 9, 2\])

No.

### md:member(11, \[7, 12, 8, 9, 2\])

No.

### md:in(5, \[1, 2, 3, -4, -2, -5, 0\])

No.

### md:list(\[1, 2, 3, -4, -2, -5, 0\])

Yes.

### md:member(5, \[1, 2, 3, -4, -2, -5, 0\])

No.

### md:member(5, \[2, 3, -4, -2, -5, 0\])

No.

### md:member(5, \[3, -4, -2, -5, 0\])

No.

### md:member(5, \[-4, -2, -5, 0\])

No.

### md:member(5, \[-2, -5, 0\])

No.

### md:join(\[`all([1, 7, 5, 8, 2, 4, 6])`, `one(3)`\], ?Q)

- md:join(\[`all([1, 7, 5, 8, 2, 4, 6])`, `one(3)`\], \[1, 7, 5, 8, 2, 4, 6, 3\])

### md:append(\[1, 7, 5, 8, 2, 4, 6\], \[3\], ?Y21)

- md:append(\[1, 7, 5, 8, 2, 4, 6\], \[3\], \[1, 7, 5, 8, 2, 4, 6, 3\])

### md:append(\[7, 5, 8, 2, 4, 6\], \[3\], ?Z21)

- md:append(\[7, 5, 8, 2, 4, 6\], \[3\], \[7, 5, 8, 2, 4, 6, 3\])

### md:append(\[5, 8, 2, 4, 6\], \[3\], ?A22)

- md:append(\[5, 8, 2, 4, 6\], \[3\], \[5, 8, 2, 4, 6, 3\])

### md:append(\[8, 2, 4, 6\], \[3\], ?B22)

- md:append(\[8, 2, 4, 6\], \[3\], \[8, 2, 4, 6, 3\])

### md:append(\[2, 4, 6\], \[3\], ?C22)

- md:append(\[2, 4, 6\], \[3\], \[2, 4, 6, 3\])

### md:in(4, \[1, 7, 5, 8, 2, 4, 6\])

Yes.

### md:member(4, \[1, 7, 5, 8, 2, 4, 6\])

Yes.

### md:member(4, \[7, 5, 8, 2, 4, 6\])

Yes.

### md:in(5, \[1, 7, 5, 8, 2, 4, 6\])

Yes.

### md:member(5, \[1, 7, 5, 8, 2, 4, 6\])

Yes.

### md:member(5, \[7, 5, 8, 2, 4, 6\])

Yes.

### md:in(6, \[1, 7, 5, 8, 2, 4, 6\])

Yes.

### md:member(6, \[1, 7, 5, 8, 2, 4, 6\])

Yes.

### md:member(6, \[7, 5, 8, 2, 4, 6\])

Yes.

### md:in(7, \[1, 7, 5, 8, 2, 4, 6\])

Yes.

### md:member(7, \[1, 7, 5, 8, 2, 4, 6\])

Yes.

### md:member(7, \[7, 5, 8, 2, 4, 6\])

Yes.

### md:in(8, \[1, 7, 5, 8, 2, 4, 6\])

Yes.

### md:member(8, \[1, 7, 5, 8, 2, 4, 6\])

Yes.

### md:member(8, \[7, 5, 8, 2, 4, 6\])

Yes.

### md:in(1, \[1, 8, 4, 2, 7, 3, 6\])

Yes.

### md:list(\[1, 8, 4, 2, 7, 3, 6\])

Yes.

### md:member(1, \[1, 8, 4, 2, 7, 3, 6\])

Yes.

### md:member(1, \[8, 4, 2, 7, 3, 6\])

No.

### md:member(1, \[4, 2, 7, 3, 6\])

No.

### md:in(2, \[1, 8, 4, 2, 7, 3, 6\])

Yes.

### md:member(2, \[1, 8, 4, 2, 7, 3, 6\])

Yes.

### md:member(2, \[8, 4, 2, 7, 3, 6\])

Yes.

### md:member(2, \[4, 2, 7, 3, 6\])

Yes.

### md:in(3, \[1, 8, 4, 2, 7, 3, 6\])

Yes.

### md:member(3, \[1, 8, 4, 2, 7, 3, 6\])

Yes.

### md:member(3, \[8, 4, 2, 7, 3, 6\])

Yes.

### md:member(3, \[4, 2, 7, 3, 6\])

Yes.

### md:in(4, \[1, 8, 4, 2, 7, 3, 6\])

Yes.

### md:member(4, \[1, 8, 4, 2, 7, 3, 6\])

Yes.

### md:member(4, \[8, 4, 2, 7, 3, 6\])

Yes.

### md:member(4, \[4, 2, 7, 3, 6\])

Yes.

### md:in(5, \[1, 8, 4, 2, 7, 3, 6\])

No.

### md:member(5, \[1, 8, 4, 2, 7, 3, 6\])

No.

### md:member(5, \[8, 4, 2, 7, 3, 6\])

No.

### md:member(5, \[4, 2, 7, 3, 6\])

No.

### md:in(13, \[13, 9, 12, 6, 7, 10, 2\])

Yes.

### md:list(\[13, 9, 12, 6, 7, 10, 2\])

Yes.

### md:member(13, \[13, 9, 12, 6, 7, 10, 2\])

Yes.

### md:in(6, \[1, 8, 4, 2, 7, 3, 6\])

Yes.

### md:member(6, \[1, 8, 4, 2, 7, 3, 6\])

Yes.

### md:member(6, \[8, 4, 2, 7, 3, 6\])

Yes.

### md:member(6, \[4, 2, 7, 3, 6\])

Yes.

### md:in(7, \[1, 8, 4, 2, 7, 3, 6\])

Yes.

### md:member(7, \[1, 8, 4, 2, 7, 3, 6\])

Yes.

### md:member(7, \[8, 4, 2, 7, 3, 6\])

Yes.

### md:member(7, \[4, 2, 7, 3, 6\])

Yes.

### md:in(8, \[1, 8, 4, 2, 7, 3, 6\])

Yes.

### md:member(8, \[1, 8, 4, 2, 7, 3, 6\])

Yes.

### md:member(8, \[8, 4, 2, 7, 3, 6\])

Yes.

### md:member(8, \[4, 2, 7, 3, 6\])

No.

### md:in(1, \[1, 8, 6, 3, 7, 2, 4\])

Yes.

### md:list(\[1, 8, 6, 3, 7, 2, 4\])

Yes.

### md:member(1, \[1, 8, 6, 3, 7, 2, 4\])

Yes.

### md:member(1, \[8, 6, 3, 7, 2, 4\])

No.

### md:member(1, \[6, 3, 7, 2, 4\])

No.

### md:in(2, \[1, 8, 6, 3, 7, 2, 4\])

Yes.

### md:member(2, \[1, 8, 6, 3, 7, 2, 4\])

Yes.

### md:member(2, \[8, 6, 3, 7, 2, 4\])

Yes.

### md:member(2, \[6, 3, 7, 2, 4\])

Yes.

### md:in(3, \[1, 8, 6, 3, 7, 2, 4\])

Yes.

### md:member(3, \[1, 8, 6, 3, 7, 2, 4\])

Yes.

### md:member(3, \[8, 6, 3, 7, 2, 4\])

Yes.

### md:member(3, \[6, 3, 7, 2, 4\])

Yes.

### md:in(4, \[1, 8, 6, 3, 7, 2, 4\])

Yes.

### md:member(4, \[1, 8, 6, 3, 7, 2, 4\])

Yes.

### md:member(4, \[8, 6, 3, 7, 2, 4\])

Yes.

### md:member(4, \[6, 3, 7, 2, 4\])

Yes.

### md:in(5, \[1, 8, 6, 3, 7, 2, 4\])

No.

### md:member(5, \[1, 8, 6, 3, 7, 2, 4\])

No.

### md:member(5, \[8, 6, 3, 7, 2, 4\])

No.

### md:member(5, \[6, 3, 7, 2, 4\])

No.

### md:in(13, \[11, 8, 12, 7, 9, 10, 2\])

No.

### md:list(\[11, 8, 12, 7, 9, 10, 2\])

Yes.

### md:member(13, \[11, 8, 12, 7, 9, 10, 2\])

No.

### md:member(13, \[8, 12, 7, 9, 10, 2\])

No.

### md:member(13, \[12, 7, 9, 10, 2\])

No.

### md:member(13, \[7, 9, 10, 2\])

No.

### md:member(13, \[9, 10, 2\])

No.

### md:in(3, \[3, 4, -2, 1, -3, -6, 0\])

Yes.

### md:list(\[3, 4, -2, 1, -3, -6, 0\])

Yes.

### md:member(3, \[3, 4, -2, 1, -3, -6, 0\])

Yes.

### md:in(6, \[1, 8, 6, 3, 7, 2, 4\])

Yes.

### md:member(6, \[1, 8, 6, 3, 7, 2, 4\])

Yes.

### md:member(6, \[8, 6, 3, 7, 2, 4\])

Yes.

### md:member(6, \[6, 3, 7, 2, 4\])

Yes.

### md:in(7, \[1, 8, 6, 3, 7, 2, 4\])

Yes.

### md:member(7, \[1, 8, 6, 3, 7, 2, 4\])

Yes.

### md:member(7, \[8, 6, 3, 7, 2, 4\])

Yes.

### md:member(7, \[6, 3, 7, 2, 4\])

Yes.

### md:in(8, \[1, 8, 6, 3, 7, 2, 4\])

Yes.

### md:member(8, \[1, 8, 6, 3, 7, 2, 4\])

Yes.

### md:member(8, \[8, 6, 3, 7, 2, 4\])

Yes.

### md:member(8, \[6, 3, 7, 2, 4\])

No.

### md:in(1, \[1, 5, 8, 6, 3, 7, 2, 4\])

Yes.

### md:list(\[1, 5, 8, 6, 3, 7, 2, 4\])

Yes.

### md:member(1, \[1, 5, 8, 6, 3, 7, 2, 4\])

Yes.

### md:member(1, \[5, 8, 6, 3, 7, 2, 4\])

No.

### md:in(2, \[1, 5, 8, 6, 3, 7, 2, 4\])

Yes.

### md:member(2, \[1, 5, 8, 6, 3, 7, 2, 4\])

Yes.

### md:member(2, \[5, 8, 6, 3, 7, 2, 4\])

Yes.

### md:in(3, \[1, 5, 8, 6, 3, 7, 2, 4\])

Yes.

### md:member(3, \[1, 5, 8, 6, 3, 7, 2, 4\])

Yes.

### md:member(3, \[5, 8, 6, 3, 7, 2, 4\])

Yes.

### md:in(4, \[1, 5, 8, 6, 3, 7, 2, 4\])

Yes.

### md:member(4, \[1, 5, 8, 6, 3, 7, 2, 4\])

Yes.

### md:member(4, \[5, 8, 6, 3, 7, 2, 4\])

Yes.

### md:in(5, \[1, 5, 8, 6, 3, 7, 2, 4\])

Yes.

### md:member(5, \[1, 5, 8, 6, 3, 7, 2, 4\])

Yes.

### md:member(5, \[5, 8, 6, 3, 7, 2, 4\])

Yes.

### md:in(6, \[1, 5, 8, 6, 3, 7, 2, 4\])

Yes.

### md:member(6, \[1, 5, 8, 6, 3, 7, 2, 4\])

Yes.

### md:member(6, \[5, 8, 6, 3, 7, 2, 4\])

Yes.

### md:in(7, \[1, 5, 8, 6, 3, 7, 2, 4\])

Yes.

### md:member(7, \[1, 5, 8, 6, 3, 7, 2, 4\])

Yes.

### md:member(7, \[5, 8, 6, 3, 7, 2, 4\])

Yes.

### md:in(8, \[1, 5, 8, 6, 3, 7, 2, 4\])

Yes.

### md:member(8, \[1, 5, 8, 6, 3, 7, 2, 4\])

Yes.

### md:member(8, \[5, 8, 6, 3, 7, 2, 4\])

Yes.

### md:in(1, \[1, 6, 8, 3, 7, 4, 2, 5\])

Yes.

### md:list(\[1, 6, 8, 3, 7, 4, 2, 5\])

Yes.

### md:member(1, \[1, 6, 8, 3, 7, 4, 2, 5\])

Yes.

### md:member(1, \[6, 8, 3, 7, 4, 2, 5\])

No.

### md:member(1, \[8, 3, 7, 4, 2, 5\])

No.

### md:member(1, \[3, 7, 4, 2, 5\])

No.

### md:member(1, \[7, 4, 2, 5\])

No.

### md:in(2, \[1, 6, 8, 3, 7, 4, 2, 5\])

Yes.

### md:member(2, \[1, 6, 8, 3, 7, 4, 2, 5\])

Yes.

### md:member(2, \[6, 8, 3, 7, 4, 2, 5\])

Yes.

### md:member(2, \[8, 3, 7, 4, 2, 5\])

Yes.

### md:member(2, \[3, 7, 4, 2, 5\])

Yes.

### md:member(2, \[7, 4, 2, 5\])

Yes.

### md:in(3, \[1, 6, 8, 3, 7, 4, 2, 5\])

Yes.

### md:member(3, \[1, 6, 8, 3, 7, 4, 2, 5\])

Yes.

### md:member(3, \[6, 8, 3, 7, 4, 2, 5\])

Yes.

### md:member(3, \[8, 3, 7, 4, 2, 5\])

Yes.

### md:member(3, \[3, 7, 4, 2, 5\])

Yes.

### md:member(3, \[7, 4, 2, 5\])

No.

### md:in(4, \[1, 6, 8, 3, 7, 4, 2, 5\])

Yes.

### md:member(4, \[1, 6, 8, 3, 7, 4, 2, 5\])

Yes.

### md:member(4, \[6, 8, 3, 7, 4, 2, 5\])

Yes.

### md:member(4, \[8, 3, 7, 4, 2, 5\])

Yes.

### md:member(4, \[3, 7, 4, 2, 5\])

Yes.

### md:member(4, \[7, 4, 2, 5\])

Yes.

### md:in(5, \[1, 6, 8, 3, 7, 4, 2, 5\])

Yes.

### md:member(5, \[1, 6, 8, 3, 7, 4, 2, 5\])

Yes.

### md:member(5, \[6, 8, 3, 7, 4, 2, 5\])

Yes.

### md:member(5, \[8, 3, 7, 4, 2, 5\])

Yes.

### md:member(5, \[3, 7, 4, 2, 5\])

Yes.

### md:member(5, \[7, 4, 2, 5\])

Yes.

### md:in(6, \[1, 6, 8, 3, 7, 4, 2, 5\])

Yes.

### md:member(6, \[1, 6, 8, 3, 7, 4, 2, 5\])

Yes.

### md:member(6, \[6, 8, 3, 7, 4, 2, 5\])

Yes.

### md:member(6, \[8, 3, 7, 4, 2, 5\])

No.

### md:member(6, \[3, 7, 4, 2, 5\])

No.

### md:member(6, \[7, 4, 2, 5\])

No.

### md:in(7, \[1, 6, 8, 3, 7, 4, 2, 5\])

Yes.

### md:member(7, \[1, 6, 8, 3, 7, 4, 2, 5\])

Yes.

### md:member(7, \[6, 8, 3, 7, 4, 2, 5\])

Yes.

### md:member(7, \[8, 3, 7, 4, 2, 5\])

Yes.

### md:member(7, \[3, 7, 4, 2, 5\])

Yes.

### md:member(7, \[7, 4, 2, 5\])

Yes.

### md:in(8, \[1, 6, 8, 3, 7, 4, 2, 5\])

Yes.

### md:member(8, \[1, 6, 8, 3, 7, 4, 2, 5\])

Yes.

### md:member(8, \[6, 8, 3, 7, 4, 2, 5\])

Yes.

### md:member(8, \[8, 3, 7, 4, 2, 5\])

Yes.

### md:member(8, \[3, 7, 4, 2, 5\])

No.

### md:member(8, \[7, 4, 2, 5\])

No.

### md:in(1, \[1, 7, 4, 6, 8, 2, 5, 3\])

Yes.

### md:list(\[1, 7, 4, 6, 8, 2, 5, 3\])

Yes.

### md:member(1, \[1, 7, 4, 6, 8, 2, 5, 3\])

Yes.

### md:member(1, \[7, 4, 6, 8, 2, 5, 3\])

No.

### md:in(2, \[1, 7, 4, 6, 8, 2, 5, 3\])

Yes.

### md:member(2, \[1, 7, 4, 6, 8, 2, 5, 3\])

Yes.

### md:member(2, \[7, 4, 6, 8, 2, 5, 3\])

Yes.

### md:in(3, \[1, 7, 4, 6, 8, 2, 5, 3\])

Yes.

### md:member(3, \[1, 7, 4, 6, 8, 2, 5, 3\])

Yes.

### md:member(3, \[7, 4, 6, 8, 2, 5, 3\])

Yes.

### md:in(4, \[1, 7, 4, 6, 8, 2, 5, 3\])

Yes.

### md:member(4, \[1, 7, 4, 6, 8, 2, 5, 3\])

Yes.

### md:member(4, \[7, 4, 6, 8, 2, 5, 3\])

Yes.

### md:in(5, \[1, 7, 4, 6, 8, 2, 5, 3\])

Yes.

### md:member(5, \[1, 7, 4, 6, 8, 2, 5, 3\])

Yes.

### md:member(5, \[7, 4, 6, 8, 2, 5, 3\])

Yes.

### md:in(6, \[1, 7, 4, 6, 8, 2, 5, 3\])

Yes.

### md:member(6, \[1, 7, 4, 6, 8, 2, 5, 3\])

Yes.

### md:member(6, \[7, 4, 6, 8, 2, 5, 3\])

Yes.

### md:in(7, \[1, 7, 4, 6, 8, 2, 5, 3\])

Yes.

### md:member(7, \[1, 7, 4, 6, 8, 2, 5, 3\])

Yes.

### md:member(7, \[7, 4, 6, 8, 2, 5, 3\])

Yes.

### md:in(8, \[1, 7, 4, 6, 8, 2, 5, 3\])

Yes.

### md:member(8, \[1, 7, 4, 6, 8, 2, 5, 3\])

Yes.

### md:member(8, \[7, 4, 6, 8, 2, 5, 3\])

Yes.

### md:in(1, \[1, 7, 5, 8, 2, 4, 6, 3\])

Yes.

### md:list(\[1, 7, 5, 8, 2, 4, 6, 3\])

Yes.

### md:member(1, \[1, 7, 5, 8, 2, 4, 6, 3\])

Yes.

### md:member(1, \[7, 5, 8, 2, 4, 6, 3\])

No.

### md:member(1, \[5, 8, 2, 4, 6, 3\])

No.

### md:member(1, \[8, 2, 4, 6, 3\])

No.

### md:member(1, \[2, 4, 6, 3\])

No.

### md:in(2, \[1, 7, 5, 8, 2, 4, 6, 3\])

Yes.

### md:member(2, \[1, 7, 5, 8, 2, 4, 6, 3\])

Yes.

### md:member(2, \[7, 5, 8, 2, 4, 6, 3\])

Yes.

### md:member(2, \[5, 8, 2, 4, 6, 3\])

Yes.

### md:member(2, \[8, 2, 4, 6, 3\])

Yes.

### md:member(2, \[2, 4, 6, 3\])

Yes.

### md:in(3, \[1, 7, 5, 8, 2, 4, 6, 3\])

Yes.

### md:member(3, \[1, 7, 5, 8, 2, 4, 6, 3\])

Yes.

### md:member(3, \[7, 5, 8, 2, 4, 6, 3\])

Yes.

### md:member(3, \[5, 8, 2, 4, 6, 3\])

Yes.

### md:member(3, \[8, 2, 4, 6, 3\])

Yes.

### md:member(3, \[2, 4, 6, 3\])

Yes.

### md:in(4, \[1, 7, 5, 8, 2, 4, 6, 3\])

Yes.

### md:member(4, \[1, 7, 5, 8, 2, 4, 6, 3\])

Yes.

### md:member(4, \[7, 5, 8, 2, 4, 6, 3\])

Yes.

### md:member(4, \[5, 8, 2, 4, 6, 3\])

Yes.

### md:member(4, \[8, 2, 4, 6, 3\])

Yes.

### md:member(4, \[2, 4, 6, 3\])

Yes.

### md:in(5, \[1, 7, 5, 8, 2, 4, 6, 3\])

Yes.

### md:member(5, \[1, 7, 5, 8, 2, 4, 6, 3\])

Yes.

### md:member(5, \[7, 5, 8, 2, 4, 6, 3\])

Yes.

### md:member(5, \[5, 8, 2, 4, 6, 3\])

Yes.

### md:member(5, \[8, 2, 4, 6, 3\])

No.

### md:member(5, \[2, 4, 6, 3\])

No.

### md:in(6, \[1, 7, 5, 8, 2, 4, 6, 3\])

Yes.

### md:member(6, \[1, 7, 5, 8, 2, 4, 6, 3\])

Yes.

### md:member(6, \[7, 5, 8, 2, 4, 6, 3\])

Yes.

### md:member(6, \[5, 8, 2, 4, 6, 3\])

Yes.

### md:member(6, \[8, 2, 4, 6, 3\])

Yes.

### md:member(6, \[2, 4, 6, 3\])

Yes.

### md:in(7, \[1, 7, 5, 8, 2, 4, 6, 3\])

Yes.

### md:member(7, \[1, 7, 5, 8, 2, 4, 6, 3\])

Yes.

### md:member(7, \[7, 5, 8, 2, 4, 6, 3\])

Yes.

### md:member(7, \[5, 8, 2, 4, 6, 3\])

No.

### md:member(7, \[8, 2, 4, 6, 3\])

No.

### md:member(7, \[2, 4, 6, 3\])

No.

### md:in(8, \[1, 7, 5, 8, 2, 4, 6, 3\])

Yes.

### md:member(8, \[1, 7, 5, 8, 2, 4, 6, 3\])

Yes.

### md:member(8, \[7, 5, 8, 2, 4, 6, 3\])

Yes.

### md:member(8, \[5, 8, 2, 4, 6, 3\])

Yes.

### md:member(8, \[8, 2, 4, 6, 3\])

Yes.

### md:member(8, \[2, 4, 6, 3\])

No.

### solution(`[1, D22, ...E22]`)

- solution(\[1, 5, 8, 6, 3, 7, 2, 4\])
- solution(\[1, 6, 8, 3, 7, 4, 2, 5\])
- solution(\[1, 7, 4, 6, 8, 2, 5, 3\])
- solution(\[1, 7, 5, 8, 2, 4, 6, 3\])

### question 2(?F22)

- question 2(4)

### solutions(?G22)

- solutions(4)

### solution(?H22)

- solution(\[1, 5, 8, 6, 3, 7, 2, 4\])
- solution(\[1, 6, 8, 3, 7, 4, 2, 5\])
- solution(\[1, 7, 4, 6, 8, 2, 5, 3\])
- solution(\[1, 7, 5, 8, 2, 4, 6, 3\])

### md:count(\[\[1, 5, 8, 6, 3, 7, 2, 4\], \[1, 6, 8, 3, 7, 4, 2, 5\], \[1, 7, 4, 6, 8, 2, 5, 3\], \[1, 7, 5, 8, 2, 4, 6, 3\]\], ?I22)

- md:count(\[\[1, 5, 8, 6, 3, 7, 2, 4\], \[1, 6, 8, 3, 7, 4, 2, 5\], \[1, 7, 4, 6, 8, 2, 5, 3\], \[1, 7, 5, 8, 2, 4, 6, 3\]\], 4)

### check 1 holds(?J22)

- check 1 holds(\[1, 5, 8, 6, 3, 7, 2, 4\])
- check 1 holds(\[1, 6, 8, 3, 7, 4, 2, 5\])
- check 1 holds(\[1, 7, 4, 6, 8, 2, 5, 3\])
- check 1 holds(\[1, 7, 5, 8, 2, 4, 6, 3\])

### attack(\[1, 5, 8, 6, 3, 7, 2, 4\])

No.

### md:count("\[\]", ?K22)

- md:count("\[\]", 0)

### md:length(\[1, 5, 8, 6, 3, 7, 2, 4\], ?L22)

- md:length(\[1, 5, 8, 6, 3, 7, 2, 4\], 8)

### missing(\[1, 5, 8, 6, 3, 7, 2, 4\])

No.

### attack(\[1, 6, 8, 3, 7, 4, 2, 5\])

No.

### md:length(\[1, 6, 8, 3, 7, 4, 2, 5\], ?L22)

- md:length(\[1, 6, 8, 3, 7, 4, 2, 5\], 8)

### missing(\[1, 6, 8, 3, 7, 4, 2, 5\])

No.

### attack(\[1, 7, 4, 6, 8, 2, 5, 3\])

No.

### md:length(\[1, 7, 4, 6, 8, 2, 5, 3\], ?L22)

- md:length(\[1, 7, 4, 6, 8, 2, 5, 3\], 8)

### missing(\[1, 7, 4, 6, 8, 2, 5, 3\])

No.

### attack(\[1, 7, 5, 8, 2, 4, 6, 3\])

No.

### md:length(\[1, 7, 5, 8, 2, 4, 6, 3\], ?L22)

- md:length(\[1, 7, 5, 8, 2, 4, 6, 3\], 8)

### missing(\[1, 7, 5, 8, 2, 4, 6, 3\])

No.

### queen(?M22, ?N22, ?O22)

- queen(\[1, 5, 8, 6, 3, 7, 2, 4\], 1, 1)
- queen(\[1, 6, 8, 3, 7, 4, 2, 5\], 1, 1)
- queen(\[1, 7, 4, 6, 8, 2, 5, 3\], 1, 1)
- queen(\[1, 7, 5, 8, 2, 4, 6, 3\], 1, 1)
- queen(\[1, 5, 8, 6, 3, 7, 2, 4\], 2, 5)
- queen(\[1, 6, 8, 3, 7, 4, 2, 5\], 2, 6)
- queen(\[1, 7, 4, 6, 8, 2, 5, 3\], 2, 7)
- queen(\[1, 7, 5, 8, 2, 4, 6, 3\], 2, 7)
- queen(\[1, 5, 8, 6, 3, 7, 2, 4\], 3, 8)
- queen(\[1, 6, 8, 3, 7, 4, 2, 5\], 3, 8)
- queen(\[1, 7, 4, 6, 8, 2, 5, 3\], 3, 4)
- queen(\[1, 7, 5, 8, 2, 4, 6, 3\], 3, 5)
- queen(\[1, 5, 8, 6, 3, 7, 2, 4\], 4, 6)
- queen(\[1, 6, 8, 3, 7, 4, 2, 5\], 4, 3)
- queen(\[1, 7, 4, 6, 8, 2, 5, 3\], 4, 6)
- queen(\[1, 7, 5, 8, 2, 4, 6, 3\], 4, 8)
- queen(\[1, 5, 8, 6, 3, 7, 2, 4\], 5, 3)
- queen(\[1, 6, 8, 3, 7, 4, 2, 5\], 5, 7)
- queen(\[1, 7, 4, 6, 8, 2, 5, 3\], 5, 8)
- queen(\[1, 7, 5, 8, 2, 4, 6, 3\], 5, 2)
- queen(\[1, 5, 8, 6, 3, 7, 2, 4\], 6, 7)
- queen(\[1, 6, 8, 3, 7, 4, 2, 5\], 6, 4)
- queen(\[1, 7, 4, 6, 8, 2, 5, 3\], 6, 2)
- queen(\[1, 7, 5, 8, 2, 4, 6, 3\], 6, 4)
- queen(\[1, 5, 8, 6, 3, 7, 2, 4\], 7, 2)
- queen(\[1, 6, 8, 3, 7, 4, 2, 5\], 7, 2)
- queen(\[1, 7, 4, 6, 8, 2, 5, 3\], 7, 5)
- queen(\[1, 7, 5, 8, 2, 4, 6, 3\], 7, 6)
- queen(\[1, 5, 8, 6, 3, 7, 2, 4\], 8, 4)
- queen(\[1, 6, 8, 3, 7, 4, 2, 5\], 8, 5)
- queen(\[1, 7, 4, 6, 8, 2, 5, 3\], 8, 3)
- queen(\[1, 7, 5, 8, 2, 4, 6, 3\], 8, 3)

### queen(\[1, 5, 8, 6, 3, 7, 2, 4\], ?P22, ?Q22)

- queen(\[1, 5, 8, 6, 3, 7, 2, 4\], 1, 1)
- queen(\[1, 5, 8, 6, 3, 7, 2, 4\], 2, 5)
- queen(\[1, 5, 8, 6, 3, 7, 2, 4\], 3, 8)
- queen(\[1, 5, 8, 6, 3, 7, 2, 4\], 4, 6)
- queen(\[1, 5, 8, 6, 3, 7, 2, 4\], 5, 3)
- queen(\[1, 5, 8, 6, 3, 7, 2, 4\], 6, 7)
- queen(\[1, 5, 8, 6, 3, 7, 2, 4\], 7, 2)
- queen(\[1, 5, 8, 6, 3, 7, 2, 4\], 8, 4)

### queen(\[1, 6, 8, 3, 7, 4, 2, 5\], ?P22, ?Q22)

- queen(\[1, 6, 8, 3, 7, 4, 2, 5\], 1, 1)
- queen(\[1, 6, 8, 3, 7, 4, 2, 5\], 2, 6)
- queen(\[1, 6, 8, 3, 7, 4, 2, 5\], 3, 8)
- queen(\[1, 6, 8, 3, 7, 4, 2, 5\], 4, 3)
- queen(\[1, 6, 8, 3, 7, 4, 2, 5\], 5, 7)
- queen(\[1, 6, 8, 3, 7, 4, 2, 5\], 6, 4)
- queen(\[1, 6, 8, 3, 7, 4, 2, 5\], 7, 2)
- queen(\[1, 6, 8, 3, 7, 4, 2, 5\], 8, 5)

### queen(\[1, 7, 4, 6, 8, 2, 5, 3\], ?P22, ?Q22)

- queen(\[1, 7, 4, 6, 8, 2, 5, 3\], 1, 1)
- queen(\[1, 7, 4, 6, 8, 2, 5, 3\], 2, 7)
- queen(\[1, 7, 4, 6, 8, 2, 5, 3\], 3, 4)
- queen(\[1, 7, 4, 6, 8, 2, 5, 3\], 4, 6)
- queen(\[1, 7, 4, 6, 8, 2, 5, 3\], 5, 8)
- queen(\[1, 7, 4, 6, 8, 2, 5, 3\], 6, 2)
- queen(\[1, 7, 4, 6, 8, 2, 5, 3\], 7, 5)
- queen(\[1, 7, 4, 6, 8, 2, 5, 3\], 8, 3)

### queen(\[1, 7, 5, 8, 2, 4, 6, 3\], ?P22, ?Q22)

- queen(\[1, 7, 5, 8, 2, 4, 6, 3\], 1, 1)
- queen(\[1, 7, 5, 8, 2, 4, 6, 3\], 2, 7)
- queen(\[1, 7, 5, 8, 2, 4, 6, 3\], 3, 5)
- queen(\[1, 7, 5, 8, 2, 4, 6, 3\], 4, 8)
- queen(\[1, 7, 5, 8, 2, 4, 6, 3\], 5, 2)
- queen(\[1, 7, 5, 8, 2, 4, 6, 3\], 6, 4)
- queen(\[1, 7, 5, 8, 2, 4, 6, 3\], 7, 6)
- queen(\[1, 7, 5, 8, 2, 4, 6, 3\], 8, 3)

### rest(?R22, `[S22, ...T22]`)

- rest(\[1, 5, 8, 6, 3, 7, 2, 4\], \[1, 5, 8, 6, 3, 7, 2, 4\])
- rest(\[1, 6, 8, 3, 7, 4, 2, 5\], \[1, 6, 8, 3, 7, 4, 2, 5\])
- rest(\[1, 7, 4, 6, 8, 2, 5, 3\], \[1, 7, 4, 6, 8, 2, 5, 3\])
- rest(\[1, 7, 5, 8, 2, 4, 6, 3\], \[1, 7, 5, 8, 2, 4, 6, 3\])
- rest(\[1, 5, 8, 6, 3, 7, 2, 4\], \[5, 8, 6, 3, 7, 2, 4\])
- rest(\[1, 6, 8, 3, 7, 4, 2, 5\], \[6, 8, 3, 7, 4, 2, 5\])
- rest(\[1, 7, 4, 6, 8, 2, 5, 3\], \[7, 4, 6, 8, 2, 5, 3\])
- rest(\[1, 7, 5, 8, 2, 4, 6, 3\], \[7, 5, 8, 2, 4, 6, 3\])
- rest(\[1, 5, 8, 6, 3, 7, 2, 4\], \[8, 6, 3, 7, 2, 4\])
- rest(\[1, 6, 8, 3, 7, 4, 2, 5\], \[8, 3, 7, 4, 2, 5\])
- rest(\[1, 7, 4, 6, 8, 2, 5, 3\], \[4, 6, 8, 2, 5, 3\])
- rest(\[1, 7, 5, 8, 2, 4, 6, 3\], \[5, 8, 2, 4, 6, 3\])
- rest(\[1, 5, 8, 6, 3, 7, 2, 4\], \[6, 3, 7, 2, 4\])
- rest(\[1, 6, 8, 3, 7, 4, 2, 5\], \[3, 7, 4, 2, 5\])
- rest(\[1, 7, 4, 6, 8, 2, 5, 3\], \[6, 8, 2, 5, 3\])
- rest(\[1, 7, 5, 8, 2, 4, 6, 3\], \[8, 2, 4, 6, 3\])
- rest(\[1, 5, 8, 6, 3, 7, 2, 4\], \[3, 7, 2, 4\])
- rest(\[1, 6, 8, 3, 7, 4, 2, 5\], \[7, 4, 2, 5\])
- rest(\[1, 7, 4, 6, 8, 2, 5, 3\], \[8, 2, 5, 3\])
- rest(\[1, 7, 5, 8, 2, 4, 6, 3\], \[2, 4, 6, 3\])
- rest(\[1, 5, 8, 6, 3, 7, 2, 4\], \[7, 2, 4\])
- rest(\[1, 6, 8, 3, 7, 4, 2, 5\], \[4, 2, 5\])
- rest(\[1, 7, 4, 6, 8, 2, 5, 3\], \[2, 5, 3\])
- rest(\[1, 7, 5, 8, 2, 4, 6, 3\], \[4, 6, 3\])
- rest(\[1, 5, 8, 6, 3, 7, 2, 4\], \[2, 4\])
- rest(\[1, 6, 8, 3, 7, 4, 2, 5\], \[2, 5\])
- rest(\[1, 7, 4, 6, 8, 2, 5, 3\], \[5, 3\])
- rest(\[1, 7, 5, 8, 2, 4, 6, 3\], \[6, 3\])
- rest(\[1, 5, 8, 6, 3, 7, 2, 4\], \[4\])
- rest(\[1, 6, 8, 3, 7, 4, 2, 5\], \[5\])
- rest(\[1, 7, 4, 6, 8, 2, 5, 3\], \[3\])
- rest(\[1, 7, 5, 8, 2, 4, 6, 3\], \[3\])

### md:length(\[5, 8, 6, 3, 7, 2, 4\], ?U22)

- md:length(\[5, 8, 6, 3, 7, 2, 4\], 7)

### md:list(\[5, 8, 6, 3, 7, 2, 4\])

Yes.

### md:length(\[6, 8, 3, 7, 4, 2, 5\], ?U22)

- md:length(\[6, 8, 3, 7, 4, 2, 5\], 7)

### md:list(\[6, 8, 3, 7, 4, 2, 5\])

Yes.

### md:length(\[7, 4, 6, 8, 2, 5, 3\], ?U22)

- md:length(\[7, 4, 6, 8, 2, 5, 3\], 7)

### md:list(\[7, 4, 6, 8, 2, 5, 3\])

Yes.

### md:length(\[7, 5, 8, 2, 4, 6, 3\], ?U22)

- md:length(\[7, 5, 8, 2, 4, 6, 3\], 7)

### md:list(\[7, 5, 8, 2, 4, 6, 3\])

Yes.

### md:length(\[8, 6, 3, 7, 2, 4\], ?U22)

- md:length(\[8, 6, 3, 7, 2, 4\], 6)

### md:list(\[8, 6, 3, 7, 2, 4\])

Yes.

### md:length(\[8, 3, 7, 4, 2, 5\], ?U22)

- md:length(\[8, 3, 7, 4, 2, 5\], 6)

### md:list(\[8, 3, 7, 4, 2, 5\])

Yes.

### md:length(\[4, 6, 8, 2, 5, 3\], ?U22)

- md:length(\[4, 6, 8, 2, 5, 3\], 6)

### md:list(\[4, 6, 8, 2, 5, 3\])

Yes.

### md:length(\[5, 8, 2, 4, 6, 3\], ?U22)

- md:length(\[5, 8, 2, 4, 6, 3\], 6)

### md:list(\[5, 8, 2, 4, 6, 3\])

Yes.

### md:length(\[6, 3, 7, 2, 4\], ?U22)

- md:length(\[6, 3, 7, 2, 4\], 5)

### md:list(\[6, 3, 7, 2, 4\])

Yes.

### md:length(\[3, 7, 4, 2, 5\], ?U22)

- md:length(\[3, 7, 4, 2, 5\], 5)

### md:list(\[3, 7, 4, 2, 5\])

Yes.

### md:length(\[6, 8, 2, 5, 3\], ?U22)

- md:length(\[6, 8, 2, 5, 3\], 5)

### md:list(\[6, 8, 2, 5, 3\])

Yes.

### md:length(\[8, 2, 4, 6, 3\], ?U22)

- md:length(\[8, 2, 4, 6, 3\], 5)

### md:list(\[8, 2, 4, 6, 3\])

Yes.

### md:length(\[3, 7, 2, 4\], ?U22)

- md:length(\[3, 7, 2, 4\], 4)

### md:list(\[3, 7, 2, 4\])

Yes.

### md:length(\[7, 4, 2, 5\], ?U22)

- md:length(\[7, 4, 2, 5\], 4)

### md:list(\[7, 4, 2, 5\])

Yes.

### md:length(\[8, 2, 5, 3\], ?U22)

- md:length(\[8, 2, 5, 3\], 4)

### md:list(\[8, 2, 5, 3\])

Yes.

### md:length(\[2, 4, 6, 3\], ?U22)

- md:length(\[2, 4, 6, 3\], 4)

### md:list(\[2, 4, 6, 3\])

Yes.

### md:length(\[7, 2, 4\], ?U22)

- md:length(\[7, 2, 4\], 3)

### md:list(\[7, 2, 4\])

Yes.

### md:length(\[4, 2, 5\], ?U22)

- md:length(\[4, 2, 5\], 3)

### md:list(\[4, 2, 5\])

Yes.

### md:length(\[2, 5, 3\], ?U22)

- md:length(\[2, 5, 3\], 3)

### md:list(\[2, 5, 3\])

Yes.

### md:length(\[4, 6, 3\], ?U22)

- md:length(\[4, 6, 3\], 3)

### md:list(\[4, 6, 3\])

Yes.

### md:length(\[2, 4\], ?U22)

- md:length(\[2, 4\], 2)

### md:list(\[2, 4\])

Yes.

### md:length(\[2, 5\], ?U22)

- md:length(\[2, 5\], 2)

### md:list(\[2, 5\])

Yes.

### md:length(\[5, 3\], ?U22)

- md:length(\[5, 3\], 2)

### md:list(\[5, 3\])

Yes.

### md:length(\[6, 3\], ?U22)

- md:length(\[6, 3\], 2)

### md:list(\[6, 3\])

Yes.

### md:length(\[4\], ?U22)

- md:length(\[4\], 1)

### md:list(\[4\])

Yes.

### md:length(\[5\], ?U22)

- md:length(\[5\], 1)

### md:list(\[5\])

Yes.

### md:length(\[3\], ?U22)

- md:length(\[3\], 1)

### md:list(\[3\])

Yes.

### md:length("\[\]", ?U22)

- md:length("\[\]", 0)

### md:list("\[\]")

Yes.

### check 1 fails(?V22)

No answers.

### check 1 holds(\[1, 5, 8, 6, 3, 7, 2, 4\])

Yes.

### check 1 holds(\[1, 6, 8, 3, 7, 4, 2, 5\])

Yes.

### check 1 holds(\[1, 7, 4, 6, 8, 2, 5, 3\])

Yes.

### check 1 holds(\[1, 7, 5, 8, 2, 4, 6, 3\])

Yes.

### first(\[1, 5, 8, 6, 3, 7, 2, 4\])

Yes.

### solutions(4)

Yes.

### first(\[1, 6, 8, 3, 7, 4, 2, 5\])

No.

### solution(\[1, 2, 3, 4, 5, 6, 7, 8\])

No.
