# Proof in Logic Markdown

## Answers

### state(full, ?n, ?a, ?b, ?c)

- state(full, 0, 0, 0, 0)
- state(full, 1, 0, 0, 1)
- state(full, 2, 0, 1, 1)
- state(full, 3, 0, 1, 0)
- state(full, 4, 1, 1, 0)
- state(full, 5, 1, 1, 1)
- state(full, 6, 1, 0, 1)
- state(full, 7, 1, 0, 0)
- state(full, 8, 0, 0, 0)
- state(full, 9, 0, 0, 1)

### state(stutter, ?n, ?a, ?b, ?c)

- state(stutter, 0, 0, 0, 0)
- state(stutter, 1, 0, 0, 1)
- state(stutter, 2, 0, 0, 1)
- state(stutter, 3, 0, 1, 1)
- state(stutter, 4, 0, 1, 1)
- state(stutter, 5, 0, 1, 0)

### smooth(?run)

- smooth(full)

## Check results

### moved(?run, ?n, ?bits)

- [x] moved(full, 1, 1)
- [x] moved(stutter, 1, 1)
- [x] moved(stutter, 2, 0)
- [x] moved(full, 2, 1)
- [x] moved(stutter, 3, 1)
- [x] moved(stutter, 4, 0)
- [x] moved(full, 3, 1)
- [x] moved(stutter, 5, 1)
- [x] moved(full, 4, 1)
- [x] moved(full, 5, 1)
- [x] moved(full, 6, 1)
- [x] moved(full, 7, 1)
- [x] moved(full, 8, 1)
- [x] moved(full, 9, 1)

### smooth(?run)

- [x] smooth(full)

## Steps

### question 1(0, 0, 0, 0)

Clause 24, line 81:

?n = 0, ?a = 0, ?b = 0, ?c = 0

- state(full, 0, 0, 0, 0)

### state(full, 0, 0, 0, 0)

Clause 18, line 35:

?run = full, ?a = 0, ?b = 0, ?c = 0

- start(full, 0, 0, 0)

### question 1(1, 0, 0, 1)

Clause 24, line 81:

?n = 1, ?a = 0, ?b = 0, ?c = 1

- state(full, 1, 0, 0, 1)

### state(full, 1, 0, 0, 1)

Clause 19, line 41:

?run = full, ?n = 0, ?a = 0, ?b = 0, ?c = 0, ?last = 9, ?next = 1, ?x = 0, ?y = 0, ?z = 1

- state(full, 0, 0, 0, 0)
- clock(full, 0, 1)
- last(9)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?last must be a number or a date
- 1 \<= 9
- ?a must be a number
- ?c must be a number
- ?b must be a number
- 0 = max(0 \* 0, 0 \* (1 - 0))
- 0 = max(0 \* (1 - 0), (1 - 0) \* 0)
- 1 = max(0 \* 0, (1 - 0) \* (1 - 0))

### question 1(2, 0, 1, 1)

Clause 24, line 81:

?n = 2, ?a = 0, ?b = 1, ?c = 1

- state(full, 2, 0, 1, 1)

### state(full, 2, 0, 1, 1)

Clause 19, line 41:

?run = full, ?n = 1, ?a = 0, ?b = 0, ?c = 1, ?last = 9, ?next = 2, ?x = 0, ?y = 1, ?z = 1

- state(full, 1, 0, 0, 1)
- clock(full, 1, 1)
- last(9)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?last must be a number or a date
- 2 \<= 9
- ?a must be a number
- ?c must be a number
- ?b must be a number
- 0 = max(0 \* 1, 0 \* (1 - 1))
- 1 = max(0 \* (1 - 1), (1 - 0) \* 1)
- 1 = max(0 \* 0, (1 - 0) \* (1 - 0))

### question 1(3, 0, 1, 0)

Clause 24, line 81:

?n = 3, ?a = 0, ?b = 1, ?c = 0

- state(full, 3, 0, 1, 0)

### state(full, 3, 0, 1, 0)

Clause 19, line 41:

?run = full, ?n = 2, ?a = 0, ?b = 1, ?c = 1, ?last = 9, ?next = 3, ?x = 0, ?y = 1, ?z = 0

- state(full, 2, 0, 1, 1)
- clock(full, 2, 1)
- last(9)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?last must be a number or a date
- 3 \<= 9
- ?a must be a number
- ?c must be a number
- ?b must be a number
- 0 = max(0 \* 1, 1 \* (1 - 1))
- 1 = max(1 \* (1 - 1), (1 - 0) \* 1)
- 0 = max(0 \* 1, (1 - 0) \* (1 - 1))

### question 1(4, 1, 1, 0)

Clause 24, line 81:

?n = 4, ?a = 1, ?b = 1, ?c = 0

- state(full, 4, 1, 1, 0)

### state(full, 4, 1, 1, 0)

Clause 19, line 41:

?run = full, ?n = 3, ?a = 0, ?b = 1, ?c = 0, ?last = 9, ?next = 4, ?x = 1, ?y = 1, ?z = 0

- state(full, 3, 0, 1, 0)
- clock(full, 3, 1)
- last(9)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?last must be a number or a date
- 4 \<= 9
- ?a must be a number
- ?c must be a number
- ?b must be a number
- 1 = max(0 \* 0, 1 \* (1 - 0))
- 1 = max(1 \* (1 - 0), (1 - 0) \* 0)
- 0 = max(0 \* 1, (1 - 0) \* (1 - 1))

### question 1(5, 1, 1, 1)

Clause 24, line 81:

?n = 5, ?a = 1, ?b = 1, ?c = 1

- state(full, 5, 1, 1, 1)

### state(full, 5, 1, 1, 1)

Clause 19, line 41:

?run = full, ?n = 4, ?a = 1, ?b = 1, ?c = 0, ?last = 9, ?next = 5, ?x = 1, ?y = 1, ?z = 1

- state(full, 4, 1, 1, 0)
- clock(full, 4, 1)
- last(9)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?last must be a number or a date
- 5 \<= 9
- ?a must be a number
- ?c must be a number
- ?b must be a number
- 1 = max(1 \* 0, 1 \* (1 - 0))
- 1 = max(1 \* (1 - 0), (1 - 1) \* 0)
- 1 = max(1 \* 1, (1 - 1) \* (1 - 1))

### question 1(6, 1, 0, 1)

Clause 24, line 81:

?n = 6, ?a = 1, ?b = 0, ?c = 1

- state(full, 6, 1, 0, 1)

### state(full, 6, 1, 0, 1)

Clause 19, line 41:

?run = full, ?n = 5, ?a = 1, ?b = 1, ?c = 1, ?last = 9, ?next = 6, ?x = 1, ?y = 0, ?z = 1

- state(full, 5, 1, 1, 1)
- clock(full, 5, 1)
- last(9)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- ?last must be a number or a date
- 6 \<= 9
- ?a must be a number
- ?c must be a number
- ?b must be a number
- 1 = max(1 \* 1, 1 \* (1 - 1))
- 0 = max(1 \* (1 - 1), (1 - 1) \* 1)
- 1 = max(1 \* 1, (1 - 1) \* (1 - 1))

### question 1(7, 1, 0, 0)

Clause 24, line 81:

?n = 7, ?a = 1, ?b = 0, ?c = 0

- state(full, 7, 1, 0, 0)

### state(full, 7, 1, 0, 0)

Clause 19, line 41:

?run = full, ?n = 6, ?a = 1, ?b = 0, ?c = 1, ?last = 9, ?next = 7, ?x = 1, ?y = 0, ?z = 0

- state(full, 6, 1, 0, 1)
- clock(full, 6, 1)
- last(9)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- ?last must be a number or a date
- 7 \<= 9
- ?a must be a number
- ?c must be a number
- ?b must be a number
- 1 = max(1 \* 1, 0 \* (1 - 1))
- 0 = max(0 \* (1 - 1), (1 - 1) \* 1)
- 0 = max(1 \* 0, (1 - 1) \* (1 - 0))

### question 1(8, 0, 0, 0)

Clause 24, line 81:

?n = 8, ?a = 0, ?b = 0, ?c = 0

- state(full, 8, 0, 0, 0)

### state(full, 8, 0, 0, 0)

Clause 19, line 41:

?run = full, ?n = 7, ?a = 1, ?b = 0, ?c = 0, ?last = 9, ?next = 8, ?x = 0, ?y = 0, ?z = 0

- state(full, 7, 1, 0, 0)
- clock(full, 7, 1)
- last(9)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- ?last must be a number or a date
- 8 \<= 9
- ?a must be a number
- ?c must be a number
- ?b must be a number
- 0 = max(1 \* 0, 0 \* (1 - 0))
- 0 = max(0 \* (1 - 0), (1 - 1) \* 0)
- 0 = max(1 \* 0, (1 - 1) \* (1 - 0))

### question 1(9, 0, 0, 1)

Clause 24, line 81:

?n = 9, ?a = 0, ?b = 0, ?c = 1

- state(full, 9, 0, 0, 1)

### state(full, 9, 0, 0, 1)

Clause 19, line 41:

?run = full, ?n = 8, ?a = 0, ?b = 0, ?c = 0, ?last = 9, ?next = 9, ?x = 0, ?y = 0, ?z = 1

- state(full, 8, 0, 0, 0)
- clock(full, 8, 1)
- last(9)
- ?n must be a whole number, because it counts
- ?n must be a number
- 9 = 8 + 1
- ?last must be a number or a date
- 9 \<= 9
- ?a must be a number
- ?c must be a number
- ?b must be a number
- 0 = max(0 \* 0, 0 \* (1 - 0))
- 0 = max(0 \* (1 - 0), (1 - 0) \* 0)
- 1 = max(0 \* 0, (1 - 0) \* (1 - 0))

### state(stutter, 0, 0, 0, 0)

Clause 18, line 35:

?run = stutter, ?a = 0, ?b = 0, ?c = 0

- start(stutter, 0, 0, 0)

### state(stutter, 1, 0, 0, 1)

Clause 19, line 41:

?run = stutter, ?n = 0, ?a = 0, ?b = 0, ?c = 0, ?last = 9, ?next = 1, ?x = 0, ?y = 0, ?z = 1

- state(stutter, 0, 0, 0, 0)
- clock(stutter, 0, 1)
- last(9)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?last must be a number or a date
- 1 \<= 9
- ?a must be a number
- ?c must be a number
- ?b must be a number
- 0 = max(0 \* 0, 0 \* (1 - 0))
- 0 = max(0 \* (1 - 0), (1 - 0) \* 0)
- 1 = max(0 \* 0, (1 - 0) \* (1 - 0))

### state(stutter, 2, 0, 0, 1)

Clause 20, line 52:

?run = stutter, ?n = 1, ?a = 0, ?b = 0, ?c = 1, ?last = 9, ?next = 2

- state(stutter, 1, 0, 0, 1)
- clock(stutter, 1, 0)
- last(9)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?last must be a number or a date
- 2 \<= 9

### state(stutter, 3, 0, 1, 1)

Clause 19, line 41:

?run = stutter, ?n = 2, ?a = 0, ?b = 0, ?c = 1, ?last = 9, ?next = 3, ?x = 0, ?y = 1, ?z = 1

- state(stutter, 2, 0, 0, 1)
- clock(stutter, 2, 1)
- last(9)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?last must be a number or a date
- 3 \<= 9
- ?a must be a number
- ?c must be a number
- ?b must be a number
- 0 = max(0 \* 1, 0 \* (1 - 1))
- 1 = max(0 \* (1 - 1), (1 - 0) \* 1)
- 1 = max(0 \* 0, (1 - 0) \* (1 - 0))

### state(stutter, 4, 0, 1, 1)

Clause 20, line 52:

?run = stutter, ?n = 3, ?a = 0, ?b = 1, ?c = 1, ?last = 9, ?next = 4

- state(stutter, 3, 0, 1, 1)
- clock(stutter, 3, 0)
- last(9)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?last must be a number or a date
- 4 \<= 9

### state(stutter, 5, 0, 1, 0)

Clause 19, line 41:

?run = stutter, ?n = 4, ?a = 0, ?b = 1, ?c = 1, ?last = 9, ?next = 5, ?x = 0, ?y = 1, ?z = 0

- state(stutter, 4, 0, 1, 1)
- clock(stutter, 4, 1)
- last(9)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?last must be a number or a date
- 5 \<= 9
- ?a must be a number
- ?c must be a number
- ?b must be a number
- 0 = max(0 \* 1, 1 \* (1 - 1))
- 1 = max(1 \* (1 - 1), (1 - 0) \* 1)
- 0 = max(0 \* 1, (1 - 0) \* (1 - 1))

### question 2(0, 0, 0, 0)

Clause 26, line 82:

?n = 0, ?a = 0, ?b = 0, ?c = 0

- state(stutter, 0, 0, 0, 0)

### question 2(1, 0, 0, 1)

Clause 26, line 82:

?n = 1, ?a = 0, ?b = 0, ?c = 1

- state(stutter, 1, 0, 0, 1)

### question 2(2, 0, 0, 1)

Clause 26, line 82:

?n = 2, ?a = 0, ?b = 0, ?c = 1

- state(stutter, 2, 0, 0, 1)

### question 2(3, 0, 1, 1)

Clause 26, line 82:

?n = 3, ?a = 0, ?b = 1, ?c = 1

- state(stutter, 3, 0, 1, 1)

### question 2(4, 0, 1, 1)

Clause 26, line 82:

?n = 4, ?a = 0, ?b = 1, ?c = 1

- state(stutter, 4, 0, 1, 1)

### question 2(5, 0, 1, 0)

Clause 26, line 82:

?n = 5, ?a = 0, ?b = 1, ?c = 0

- state(stutter, 5, 0, 1, 0)

### question 3(full)

Clause 28, line 83:

?run = full

- smooth(full)

### smooth(full)

Clause 23, line 74:

?run = full, ?a = 0, ?b = 0, ?c = 0

- start(full, 0, 0, 0)
- not irregular(full)

### irregular(stutter)

Clause 22, line 69:

?run = stutter, ?n = 2, ?bits = 0

- moved(stutter, 2, 0)
- 0 \!= 1

### moved(stutter, 2, 0)

Clause 21, line 62:

?run = stutter, ?n = 1, ?a = 0, ?b = 0, ?c = 1, ?next = 2, ?x = 0, ?y = 0, ?z = 1, ?bits = 0

- state(stutter, 1, 0, 0, 1)
- state(stutter, 2, 0, 0, 1)
- ?next must be a number
- ?n must be a number
- 2 = 1 + 1
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?c must be a number
- ?z must be a number
- 0 = abs(0 - 0) + abs(0 - 0) + abs(1 - 1)

### moved(full, 1, 1)

Clause 21, line 62:

?run = full, ?n = 0, ?a = 0, ?b = 0, ?c = 0, ?next = 1, ?x = 0, ?y = 0, ?z = 1, ?bits = 1

- state(full, 0, 0, 0, 0)
- state(full, 1, 0, 0, 1)
- ?next must be a number
- ?n must be a number
- 1 = 0 + 1
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?c must be a number
- ?z must be a number
- 1 = abs(0 - 0) + abs(0 - 0) + abs(0 - 1)

### moved(stutter, 1, 1)

Clause 21, line 62:

?run = stutter, ?n = 0, ?a = 0, ?b = 0, ?c = 0, ?next = 1, ?x = 0, ?y = 0, ?z = 1, ?bits = 1

- state(stutter, 0, 0, 0, 0)
- state(stutter, 1, 0, 0, 1)
- ?next must be a number
- ?n must be a number
- 1 = 0 + 1
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?c must be a number
- ?z must be a number
- 1 = abs(0 - 0) + abs(0 - 0) + abs(0 - 1)

### moved(full, 2, 1)

Clause 21, line 62:

?run = full, ?n = 1, ?a = 0, ?b = 0, ?c = 1, ?next = 2, ?x = 0, ?y = 1, ?z = 1, ?bits = 1

- state(full, 1, 0, 0, 1)
- state(full, 2, 0, 1, 1)
- ?next must be a number
- ?n must be a number
- 2 = 1 + 1
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?c must be a number
- ?z must be a number
- 1 = abs(0 - 0) + abs(0 - 1) + abs(1 - 1)

### moved(stutter, 3, 1)

Clause 21, line 62:

?run = stutter, ?n = 2, ?a = 0, ?b = 0, ?c = 1, ?next = 3, ?x = 0, ?y = 1, ?z = 1, ?bits = 1

- state(stutter, 2, 0, 0, 1)
- state(stutter, 3, 0, 1, 1)
- ?next must be a number
- ?n must be a number
- 3 = 2 + 1
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?c must be a number
- ?z must be a number
- 1 = abs(0 - 0) + abs(0 - 1) + abs(1 - 1)

### moved(stutter, 4, 0)

Clause 21, line 62:

?run = stutter, ?n = 3, ?a = 0, ?b = 1, ?c = 1, ?next = 4, ?x = 0, ?y = 1, ?z = 1, ?bits = 0

- state(stutter, 3, 0, 1, 1)
- state(stutter, 4, 0, 1, 1)
- ?next must be a number
- ?n must be a number
- 4 = 3 + 1
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?c must be a number
- ?z must be a number
- 0 = abs(0 - 0) + abs(1 - 1) + abs(1 - 1)

### moved(full, 3, 1)

Clause 21, line 62:

?run = full, ?n = 2, ?a = 0, ?b = 1, ?c = 1, ?next = 3, ?x = 0, ?y = 1, ?z = 0, ?bits = 1

- state(full, 2, 0, 1, 1)
- state(full, 3, 0, 1, 0)
- ?next must be a number
- ?n must be a number
- 3 = 2 + 1
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?c must be a number
- ?z must be a number
- 1 = abs(0 - 0) + abs(1 - 1) + abs(1 - 0)

### moved(stutter, 5, 1)

Clause 21, line 62:

?run = stutter, ?n = 4, ?a = 0, ?b = 1, ?c = 1, ?next = 5, ?x = 0, ?y = 1, ?z = 0, ?bits = 1

- state(stutter, 4, 0, 1, 1)
- state(stutter, 5, 0, 1, 0)
- ?next must be a number
- ?n must be a number
- 5 = 4 + 1
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?c must be a number
- ?z must be a number
- 1 = abs(0 - 0) + abs(1 - 1) + abs(1 - 0)

### moved(full, 4, 1)

Clause 21, line 62:

?run = full, ?n = 3, ?a = 0, ?b = 1, ?c = 0, ?next = 4, ?x = 1, ?y = 1, ?z = 0, ?bits = 1

- state(full, 3, 0, 1, 0)
- state(full, 4, 1, 1, 0)
- ?next must be a number
- ?n must be a number
- 4 = 3 + 1
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?c must be a number
- ?z must be a number
- 1 = abs(0 - 1) + abs(1 - 1) + abs(0 - 0)

### moved(full, 5, 1)

Clause 21, line 62:

?run = full, ?n = 4, ?a = 1, ?b = 1, ?c = 0, ?next = 5, ?x = 1, ?y = 1, ?z = 1, ?bits = 1

- state(full, 4, 1, 1, 0)
- state(full, 5, 1, 1, 1)
- ?next must be a number
- ?n must be a number
- 5 = 4 + 1
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?c must be a number
- ?z must be a number
- 1 = abs(1 - 1) + abs(1 - 1) + abs(0 - 1)

### moved(full, 6, 1)

Clause 21, line 62:

?run = full, ?n = 5, ?a = 1, ?b = 1, ?c = 1, ?next = 6, ?x = 1, ?y = 0, ?z = 1, ?bits = 1

- state(full, 5, 1, 1, 1)
- state(full, 6, 1, 0, 1)
- ?next must be a number
- ?n must be a number
- 6 = 5 + 1
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?c must be a number
- ?z must be a number
- 1 = abs(1 - 1) + abs(1 - 0) + abs(1 - 1)

### moved(full, 7, 1)

Clause 21, line 62:

?run = full, ?n = 6, ?a = 1, ?b = 0, ?c = 1, ?next = 7, ?x = 1, ?y = 0, ?z = 0, ?bits = 1

- state(full, 6, 1, 0, 1)
- state(full, 7, 1, 0, 0)
- ?next must be a number
- ?n must be a number
- 7 = 6 + 1
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?c must be a number
- ?z must be a number
- 1 = abs(1 - 1) + abs(0 - 0) + abs(1 - 0)

### moved(full, 8, 1)

Clause 21, line 62:

?run = full, ?n = 7, ?a = 1, ?b = 0, ?c = 0, ?next = 8, ?x = 0, ?y = 0, ?z = 0, ?bits = 1

- state(full, 7, 1, 0, 0)
- state(full, 8, 0, 0, 0)
- ?next must be a number
- ?n must be a number
- 8 = 7 + 1
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?c must be a number
- ?z must be a number
- 1 = abs(1 - 0) + abs(0 - 0) + abs(0 - 0)

### moved(full, 9, 1)

Clause 21, line 62:

?run = full, ?n = 8, ?a = 0, ?b = 0, ?c = 0, ?next = 9, ?x = 0, ?y = 0, ?z = 1, ?bits = 1

- state(full, 8, 0, 0, 0)
- state(full, 9, 0, 0, 1)
- ?next must be a number
- ?n must be a number
- 9 = 8 + 1
- ?a must be a number
- ?x must be a number
- ?b must be a number
- ?y must be a number
- ?c must be a number
- ?z must be a number
- 1 = abs(0 - 0) + abs(0 - 0) + abs(0 - 1)

### check 1 holds(full, 1, 1)

Clause 30, line 89:

?run = full, ?n = 1, ?bits = 1, ?m = 0, ?signal = 1

- moved(full, 1, 1)
- clock(full, 0, 1)
- ?n must be a number
- ?m must be a number
- 1 = 0 + 1
- 1 = 1

### check 1 holds(stutter, 1, 1)

Clause 30, line 89:

?run = stutter, ?n = 1, ?bits = 1, ?m = 0, ?signal = 1

- moved(stutter, 1, 1)
- clock(stutter, 0, 1)
- ?n must be a number
- ?m must be a number
- 1 = 0 + 1
- 1 = 1

### check 1 holds(stutter, 2, 0)

Clause 30, line 89:

?run = stutter, ?n = 2, ?bits = 0, ?m = 1, ?signal = 0

- moved(stutter, 2, 0)
- clock(stutter, 1, 0)
- ?n must be a number
- ?m must be a number
- 2 = 1 + 1
- 0 = 0

### check 1 holds(full, 2, 1)

Clause 30, line 89:

?run = full, ?n = 2, ?bits = 1, ?m = 1, ?signal = 1

- moved(full, 2, 1)
- clock(full, 1, 1)
- ?n must be a number
- ?m must be a number
- 2 = 1 + 1
- 1 = 1

### check 1 holds(stutter, 3, 1)

Clause 30, line 89:

?run = stutter, ?n = 3, ?bits = 1, ?m = 2, ?signal = 1

- moved(stutter, 3, 1)
- clock(stutter, 2, 1)
- ?n must be a number
- ?m must be a number
- 3 = 2 + 1
- 1 = 1

### check 1 holds(stutter, 4, 0)

Clause 30, line 89:

?run = stutter, ?n = 4, ?bits = 0, ?m = 3, ?signal = 0

- moved(stutter, 4, 0)
- clock(stutter, 3, 0)
- ?n must be a number
- ?m must be a number
- 4 = 3 + 1
- 0 = 0

### check 1 holds(full, 3, 1)

Clause 30, line 89:

?run = full, ?n = 3, ?bits = 1, ?m = 2, ?signal = 1

- moved(full, 3, 1)
- clock(full, 2, 1)
- ?n must be a number
- ?m must be a number
- 3 = 2 + 1
- 1 = 1

### check 1 holds(stutter, 5, 1)

Clause 30, line 89:

?run = stutter, ?n = 5, ?bits = 1, ?m = 4, ?signal = 1

- moved(stutter, 5, 1)
- clock(stutter, 4, 1)
- ?n must be a number
- ?m must be a number
- 5 = 4 + 1
- 1 = 1

### check 1 holds(full, 4, 1)

Clause 30, line 89:

?run = full, ?n = 4, ?bits = 1, ?m = 3, ?signal = 1

- moved(full, 4, 1)
- clock(full, 3, 1)
- ?n must be a number
- ?m must be a number
- 4 = 3 + 1
- 1 = 1

### check 1 holds(full, 5, 1)

Clause 30, line 89:

?run = full, ?n = 5, ?bits = 1, ?m = 4, ?signal = 1

- moved(full, 5, 1)
- clock(full, 4, 1)
- ?n must be a number
- ?m must be a number
- 5 = 4 + 1
- 1 = 1

### check 1 holds(full, 6, 1)

Clause 30, line 89:

?run = full, ?n = 6, ?bits = 1, ?m = 5, ?signal = 1

- moved(full, 6, 1)
- clock(full, 5, 1)
- ?n must be a number
- ?m must be a number
- 6 = 5 + 1
- 1 = 1

### check 1 holds(full, 7, 1)

Clause 30, line 89:

?run = full, ?n = 7, ?bits = 1, ?m = 6, ?signal = 1

- moved(full, 7, 1)
- clock(full, 6, 1)
- ?n must be a number
- ?m must be a number
- 7 = 6 + 1
- 1 = 1

### check 1 holds(full, 8, 1)

Clause 30, line 89:

?run = full, ?n = 8, ?bits = 1, ?m = 7, ?signal = 1

- moved(full, 8, 1)
- clock(full, 7, 1)
- ?n must be a number
- ?m must be a number
- 8 = 7 + 1
- 1 = 1

### check 1 holds(full, 9, 1)

Clause 30, line 89:

?run = full, ?n = 9, ?bits = 1, ?m = 8, ?signal = 1

- moved(full, 9, 1)
- clock(full, 8, 1)
- ?n must be a number
- ?m must be a number
- 9 = 8 + 1
- 1 = 1

### check 2 holds(full)

Clause 34, line 95:

?run = full, ?n = ?A, `List0` = \[0, 8\], `Total0` = 2, ?n_1 = ?B, ?b = ?C, ?c = ?D, `List1` = \[\[4, 1, 0\], \[5, 1, 1\], \[6, 0, 1\], \[7, 0, 0\]\], `Total1` = 4

- smooth(full)
- every ?A for state(full, ?A, 0, 0, 0): \[0, 8\]
- 2 = count(\[0, 8\])
- 2 = 2
- every \[?B, ?C, ?D\] for state(full, ?B, 1, ?C, ?D): \[\[4, 1, 0\], \[5, 1, 1\], \[6, 0, 1\], \[7, 0, 0\]\]
- 4 = count(\[\[4, 1, 0\], \[5, 1, 1\], \[6, 0, 1\], \[7, 0, 0\]\])
- 4 = 4

## Derived facts

### question 1(?E, ?F, ?G, ?H)

- question 1(0, 0, 0, 0)
- question 1(1, 0, 0, 1)
- question 1(2, 0, 1, 1)
- question 1(3, 0, 1, 0)
- question 1(4, 1, 1, 0)
- question 1(5, 1, 1, 1)
- question 1(6, 1, 0, 1)
- question 1(7, 1, 0, 0)
- question 1(8, 0, 0, 0)
- question 1(9, 0, 0, 1)

### state(?E, ?F, ?G, ?H, ?I)

- state(full, 0, 0, 0, 0)
- state(stutter, 0, 0, 0, 0)
- state(full, 1, 0, 0, 1)
- state(stutter, 1, 0, 0, 1)
- state(stutter, 2, 0, 0, 1)
- state(full, 2, 0, 1, 1)
- state(stutter, 3, 0, 1, 1)
- state(stutter, 4, 0, 1, 1)
- state(full, 3, 0, 1, 0)
- state(stutter, 5, 0, 1, 0)
- state(full, 4, 1, 1, 0)
- state(full, 5, 1, 1, 1)
- state(full, 6, 1, 0, 1)
- state(full, 7, 1, 0, 0)
- state(full, 8, 0, 0, 0)
- state(full, 9, 0, 0, 1)

### question 2(?E, ?F, ?G, ?H)

- question 2(0, 0, 0, 0)
- question 2(1, 0, 0, 1)
- question 2(2, 0, 0, 1)
- question 2(3, 0, 1, 1)
- question 2(4, 0, 1, 1)
- question 2(5, 0, 1, 0)

### question 3(?E)

- question 3(full)

### smooth(?E)

- smooth(full)

### irregular(?E)

- irregular(stutter)

### moved(?E, ?F, ?G)

- moved(full, 1, 1)
- moved(stutter, 1, 1)
- moved(stutter, 2, 0)
- moved(full, 2, 1)
- moved(stutter, 3, 1)
- moved(stutter, 4, 0)
- moved(full, 3, 1)
- moved(stutter, 5, 1)
- moved(full, 4, 1)
- moved(full, 5, 1)
- moved(full, 6, 1)
- moved(full, 7, 1)
- moved(full, 8, 1)
- moved(full, 9, 1)

### check 1 holds(?E, ?F, ?G)

- check 1 holds(full, 1, 1)
- check 1 holds(stutter, 1, 1)
- check 1 holds(stutter, 2, 0)
- check 1 holds(full, 2, 1)
- check 1 holds(stutter, 3, 1)
- check 1 holds(stutter, 4, 0)
- check 1 holds(full, 3, 1)
- check 1 holds(stutter, 5, 1)
- check 1 holds(full, 4, 1)
- check 1 holds(full, 5, 1)
- check 1 holds(full, 6, 1)
- check 1 holds(full, 7, 1)
- check 1 holds(full, 8, 1)
- check 1 holds(full, 9, 1)

### check 1 fails(?E, ?F, ?G)

No answers.

### check 2 holds(?E)

- check 2 holds(full)

### check 2 fails(?E)

No answers.

## Calls

### question 1(?A, ?B, ?C, ?D)

- question 1(0, 0, 0, 0)
- question 1(1, 0, 0, 1)
- question 1(2, 0, 1, 1)
- question 1(3, 0, 1, 0)
- question 1(4, 1, 1, 0)
- question 1(5, 1, 1, 1)
- question 1(6, 1, 0, 1)
- question 1(7, 1, 0, 0)
- question 1(8, 0, 0, 0)
- question 1(9, 0, 0, 1)

### state(full, ?E, ?F, ?G, ?H)

- state(full, 0, 0, 0, 0)
- state(full, 1, 0, 0, 1)
- state(full, 2, 0, 1, 1)
- state(full, 3, 0, 1, 0)
- state(full, 4, 1, 1, 0)
- state(full, 5, 1, 1, 1)
- state(full, 6, 1, 0, 1)
- state(full, 7, 1, 0, 0)
- state(full, 8, 0, 0, 0)
- state(full, 9, 0, 0, 1)

### state(?I, ?J, ?K, ?L, ?M)

- state(full, 0, 0, 0, 0)
- state(stutter, 0, 0, 0, 0)
- state(full, 1, 0, 0, 1)
- state(stutter, 1, 0, 0, 1)
- state(stutter, 2, 0, 0, 1)
- state(full, 2, 0, 1, 1)
- state(stutter, 3, 0, 1, 1)
- state(stutter, 4, 0, 1, 1)
- state(full, 3, 0, 1, 0)
- state(stutter, 5, 0, 1, 0)
- state(full, 4, 1, 1, 0)
- state(full, 5, 1, 1, 1)
- state(full, 6, 1, 0, 1)
- state(full, 7, 1, 0, 0)
- state(full, 8, 0, 0, 0)
- state(full, 9, 0, 0, 1)

### md:number(0)

Yes.

### md:is(?N, md:native(`add(0, 1)`, \[0\]))

- md:is(1, md:native(`add(0, 1)`, \[0\]))

### md:eval(md:native(`add(0, 1)`, \[0\]), ?O)

- md:eval(md:native(`add(0, 1)`, \[0\]), 1)

### md:all\_native(\[0\])

Yes.

### md:ordered(9)

Yes.

### md:number(9)

Yes.

### md:compare(le, 1, 9)

Yes.

### md:order(1, 9, ?P)

- md:order(1, 9, "\<")

### md:srl\_compare(1, 9, ?Q)

- md:srl\_compare(1, 9, "\<")

### md:is(?R, `max(struct('md:native', mul(0, 0), [0, 0]), struct('md:native', mul(0, sub(1, 0)), [0, 0]))`)

- md:is(0, `max(struct('md:native', mul(0, 0), [0, 0]), struct('md:native', mul(0, sub(1, 0)), [0, 0]))`)

### md:eval(`max(struct('md:native', mul(0, 0), [0, 0]), struct('md:native', mul(0, sub(1, 0)), [0, 0]))`, ?S)

- md:eval(`max(struct('md:native', mul(0, 0), [0, 0]), struct('md:native', mul(0, sub(1, 0)), [0, 0]))`, 0)

### md:eval\_args(\[md:native(`mul(0, 0)`, \[0, 0\]), md:native(`mul(0, sub(1, 0))`, \[0, 0\])\], ?T)

- md:eval\_args(\[md:native(`mul(0, 0)`, \[0, 0\]), md:native(`mul(0, sub(1, 0))`, \[0, 0\])\], \[0, 0\])

### md:eval(md:native(`mul(0, 0)`, \[0, 0\]), ?U)

- md:eval(md:native(`mul(0, 0)`, \[0, 0\]), 0)

### md:all\_native(\[0, 0\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:eval(md:native(`mul(0, sub(1, 0))`, \[0, 0\]), ?V)

- md:eval(md:native(`mul(0, sub(1, 0))`, \[0, 0\]), 0)

### md:apply(max, \[0, 0\], ?W)

- md:apply(max, \[0, 0\], 0)

### md:calculate(max, \[0, 0\], ?X)

- md:calculate(max, \[0, 0\], 0)

### md:order(0, 0, ?Y)

- md:order(0, 0, "=")

### md:srl\_compare(0, 0, ?Z)

- md:srl\_compare(0, 0, "=")

### md:is(?A1, `max(struct('md:native', mul(0, sub(1, 0)), [0, 0]), struct('md:native', mul(sub(1, 0), 0), [0, 0]))`)

- md:is(0, `max(struct('md:native', mul(0, sub(1, 0)), [0, 0]), struct('md:native', mul(sub(1, 0), 0), [0, 0]))`)

### md:eval(`max(struct('md:native', mul(0, sub(1, 0)), [0, 0]), struct('md:native', mul(sub(1, 0), 0), [0, 0]))`, ?B1)

- md:eval(`max(struct('md:native', mul(0, sub(1, 0)), [0, 0]), struct('md:native', mul(sub(1, 0), 0), [0, 0]))`, 0)

### md:eval\_args(\[md:native(`mul(0, sub(1, 0))`, \[0, 0\]), md:native(`mul(sub(1, 0), 0)`, \[0, 0\])\], ?C1)

- md:eval\_args(\[md:native(`mul(0, sub(1, 0))`, \[0, 0\]), md:native(`mul(sub(1, 0), 0)`, \[0, 0\])\], \[0, 0\])

### md:eval(md:native(`mul(sub(1, 0), 0)`, \[0, 0\]), ?D1)

- md:eval(md:native(`mul(sub(1, 0), 0)`, \[0, 0\]), 0)

### md:is(?E1, `max(struct('md:native', mul(0, 0), [0, 0]), struct('md:native', mul(sub(1, 0), sub(1, 0)), [0, 0]))`)

- md:is(1, `max(struct('md:native', mul(0, 0), [0, 0]), struct('md:native', mul(sub(1, 0), sub(1, 0)), [0, 0]))`)

### md:eval(`max(struct('md:native', mul(0, 0), [0, 0]), struct('md:native', mul(sub(1, 0), sub(1, 0)), [0, 0]))`, ?F1)

- md:eval(`max(struct('md:native', mul(0, 0), [0, 0]), struct('md:native', mul(sub(1, 0), sub(1, 0)), [0, 0]))`, 1)

### md:eval\_args(\[md:native(`mul(0, 0)`, \[0, 0\]), md:native(`mul(sub(1, 0), sub(1, 0))`, \[0, 0\])\], ?G1)

- md:eval\_args(\[md:native(`mul(0, 0)`, \[0, 0\]), md:native(`mul(sub(1, 0), sub(1, 0))`, \[0, 0\])\], \[0, 1\])

### md:eval(md:native(`mul(sub(1, 0), sub(1, 0))`, \[0, 0\]), ?H1)

- md:eval(md:native(`mul(sub(1, 0), sub(1, 0))`, \[0, 0\]), 1)

### md:apply(max, \[0, 1\], ?I1)

- md:apply(max, \[0, 1\], 1)

### md:calculate(max, \[0, 1\], ?J1)

- md:calculate(max, \[0, 1\], 1)

### md:order(0, 1, ?K1)

- md:order(0, 1, "\<")

### md:srl\_compare(0, 1, ?L1)

- md:srl\_compare(0, 1, "\<")

### md:number(1)

Yes.

### md:is(?N, md:native(`add(1, 1)`, \[1\]))

- md:is(2, md:native(`add(1, 1)`, \[1\]))

### md:eval(md:native(`add(1, 1)`, \[1\]), ?M1)

- md:eval(md:native(`add(1, 1)`, \[1\]), 2)

### md:all\_native(\[1\])

Yes.

### md:compare(le, 2, 9)

Yes.

### md:order(2, 9, ?N1)

- md:order(2, 9, "\<")

### md:srl\_compare(2, 9, ?O1)

- md:srl\_compare(2, 9, "\<")

### md:is(?R, `max(struct('md:native', mul(0, 1), [0, 1]), struct('md:native', mul(0, sub(1, 1)), [0, 1]))`)

- md:is(0, `max(struct('md:native', mul(0, 1), [0, 1]), struct('md:native', mul(0, sub(1, 1)), [0, 1]))`)

### md:eval(`max(struct('md:native', mul(0, 1), [0, 1]), struct('md:native', mul(0, sub(1, 1)), [0, 1]))`, ?P1)

- md:eval(`max(struct('md:native', mul(0, 1), [0, 1]), struct('md:native', mul(0, sub(1, 1)), [0, 1]))`, 0)

### md:eval\_args(\[md:native(`mul(0, 1)`, \[0, 1\]), md:native(`mul(0, sub(1, 1))`, \[0, 1\])\], ?Q1)

- md:eval\_args(\[md:native(`mul(0, 1)`, \[0, 1\]), md:native(`mul(0, sub(1, 1))`, \[0, 1\])\], \[0, 0\])

### md:eval(md:native(`mul(0, 1)`, \[0, 1\]), ?R1)

- md:eval(md:native(`mul(0, 1)`, \[0, 1\]), 0)

### md:all\_native(\[0, 1\])

Yes.

### md:eval(md:native(`mul(0, sub(1, 1))`, \[0, 1\]), ?S1)

- md:eval(md:native(`mul(0, sub(1, 1))`, \[0, 1\]), 0)

### md:is(?A1, `max(struct('md:native', mul(0, sub(1, 1)), [0, 1]), struct('md:native', mul(sub(1, 0), 1), [0, 1]))`)

- md:is(1, `max(struct('md:native', mul(0, sub(1, 1)), [0, 1]), struct('md:native', mul(sub(1, 0), 1), [0, 1]))`)

### md:eval(`max(struct('md:native', mul(0, sub(1, 1)), [0, 1]), struct('md:native', mul(sub(1, 0), 1), [0, 1]))`, ?T1)

- md:eval(`max(struct('md:native', mul(0, sub(1, 1)), [0, 1]), struct('md:native', mul(sub(1, 0), 1), [0, 1]))`, 1)

### md:eval\_args(\[md:native(`mul(0, sub(1, 1))`, \[0, 1\]), md:native(`mul(sub(1, 0), 1)`, \[0, 1\])\], ?U1)

- md:eval\_args(\[md:native(`mul(0, sub(1, 1))`, \[0, 1\]), md:native(`mul(sub(1, 0), 1)`, \[0, 1\])\], \[0, 1\])

### md:eval(md:native(`mul(sub(1, 0), 1)`, \[0, 1\]), ?V1)

- md:eval(md:native(`mul(sub(1, 0), 1)`, \[0, 1\]), 1)

### md:number(2)

Yes.

### md:is(?N, md:native(`add(2, 1)`, \[2\]))

- md:is(3, md:native(`add(2, 1)`, \[2\]))

### md:eval(md:native(`add(2, 1)`, \[2\]), ?W1)

- md:eval(md:native(`add(2, 1)`, \[2\]), 3)

### md:all\_native(\[2\])

Yes.

### md:compare(le, 3, 9)

Yes.

### md:order(3, 9, ?X1)

- md:order(3, 9, "\<")

### md:srl\_compare(3, 9, ?Y1)

- md:srl\_compare(3, 9, "\<")

### md:is(?R, `max(struct('md:native', mul(0, 1), [0, 1]), struct('md:native', mul(1, sub(1, 1)), [1, 1]))`)

- md:is(0, `max(struct('md:native', mul(0, 1), [0, 1]), struct('md:native', mul(1, sub(1, 1)), [1, 1]))`)

### md:eval(`max(struct('md:native', mul(0, 1), [0, 1]), struct('md:native', mul(1, sub(1, 1)), [1, 1]))`, ?Z1)

- md:eval(`max(struct('md:native', mul(0, 1), [0, 1]), struct('md:native', mul(1, sub(1, 1)), [1, 1]))`, 0)

### md:eval\_args(\[md:native(`mul(0, 1)`, \[0, 1\]), md:native(`mul(1, sub(1, 1))`, \[1, 1\])\], ?A2)

- md:eval\_args(\[md:native(`mul(0, 1)`, \[0, 1\]), md:native(`mul(1, sub(1, 1))`, \[1, 1\])\], \[0, 0\])

### md:eval(md:native(`mul(1, sub(1, 1))`, \[1, 1\]), ?B2)

- md:eval(md:native(`mul(1, sub(1, 1))`, \[1, 1\]), 0)

### md:all\_native(\[1, 1\])

Yes.

### md:is(?A1, `max(struct('md:native', mul(1, sub(1, 1)), [1, 1]), struct('md:native', mul(sub(1, 0), 1), [0, 1]))`)

- md:is(1, `max(struct('md:native', mul(1, sub(1, 1)), [1, 1]), struct('md:native', mul(sub(1, 0), 1), [0, 1]))`)

### md:eval(`max(struct('md:native', mul(1, sub(1, 1)), [1, 1]), struct('md:native', mul(sub(1, 0), 1), [0, 1]))`, ?C2)

- md:eval(`max(struct('md:native', mul(1, sub(1, 1)), [1, 1]), struct('md:native', mul(sub(1, 0), 1), [0, 1]))`, 1)

### md:eval\_args(\[md:native(`mul(1, sub(1, 1))`, \[1, 1\]), md:native(`mul(sub(1, 0), 1)`, \[0, 1\])\], ?D2)

- md:eval\_args(\[md:native(`mul(1, sub(1, 1))`, \[1, 1\]), md:native(`mul(sub(1, 0), 1)`, \[0, 1\])\], \[0, 1\])

### md:is(?E1, `max(struct('md:native', mul(0, 1), [0, 1]), struct('md:native', mul(sub(1, 0), sub(1, 1)), [0, 1]))`)

- md:is(0, `max(struct('md:native', mul(0, 1), [0, 1]), struct('md:native', mul(sub(1, 0), sub(1, 1)), [0, 1]))`)

### md:eval(`max(struct('md:native', mul(0, 1), [0, 1]), struct('md:native', mul(sub(1, 0), sub(1, 1)), [0, 1]))`, ?E2)

- md:eval(`max(struct('md:native', mul(0, 1), [0, 1]), struct('md:native', mul(sub(1, 0), sub(1, 1)), [0, 1]))`, 0)

### md:eval\_args(\[md:native(`mul(0, 1)`, \[0, 1\]), md:native(`mul(sub(1, 0), sub(1, 1))`, \[0, 1\])\], ?F2)

- md:eval\_args(\[md:native(`mul(0, 1)`, \[0, 1\]), md:native(`mul(sub(1, 0), sub(1, 1))`, \[0, 1\])\], \[0, 0\])

### md:eval(md:native(`mul(sub(1, 0), sub(1, 1))`, \[0, 1\]), ?G2)

- md:eval(md:native(`mul(sub(1, 0), sub(1, 1))`, \[0, 1\]), 0)

### md:number(4)

Yes.

### md:is(?N, md:native(`add(4, 1)`, \[4\]))

- md:is(5, md:native(`add(4, 1)`, \[4\]))

### md:eval(md:native(`add(4, 1)`, \[4\]), ?H2)

- md:eval(md:native(`add(4, 1)`, \[4\]), 5)

### md:all\_native(\[4\])

Yes.

### md:compare(le, 5, 9)

Yes.

### md:order(5, 9, ?I2)

- md:order(5, 9, "\<")

### md:srl\_compare(5, 9, ?J2)

- md:srl\_compare(5, 9, "\<")

### md:number(3)

Yes.

### md:is(?N, md:native(`add(3, 1)`, \[3\]))

- md:is(4, md:native(`add(3, 1)`, \[3\]))

### md:eval(md:native(`add(3, 1)`, \[3\]), ?K2)

- md:eval(md:native(`add(3, 1)`, \[3\]), 4)

### md:all\_native(\[3\])

Yes.

### md:compare(le, 4, 9)

Yes.

### md:order(4, 9, ?L2)

- md:order(4, 9, "\<")

### md:srl\_compare(4, 9, ?M2)

- md:srl\_compare(4, 9, "\<")

### md:is(?R, `max(struct('md:native', mul(0, 0), [0, 0]), struct('md:native', mul(1, sub(1, 0)), [1, 0]))`)

- md:is(1, `max(struct('md:native', mul(0, 0), [0, 0]), struct('md:native', mul(1, sub(1, 0)), [1, 0]))`)

### md:eval(`max(struct('md:native', mul(0, 0), [0, 0]), struct('md:native', mul(1, sub(1, 0)), [1, 0]))`, ?N2)

- md:eval(`max(struct('md:native', mul(0, 0), [0, 0]), struct('md:native', mul(1, sub(1, 0)), [1, 0]))`, 1)

### md:eval\_args(\[md:native(`mul(0, 0)`, \[0, 0\]), md:native(`mul(1, sub(1, 0))`, \[1, 0\])\], ?O2)

- md:eval\_args(\[md:native(`mul(0, 0)`, \[0, 0\]), md:native(`mul(1, sub(1, 0))`, \[1, 0\])\], \[0, 1\])

### md:eval(md:native(`mul(1, sub(1, 0))`, \[1, 0\]), ?P2)

- md:eval(md:native(`mul(1, sub(1, 0))`, \[1, 0\]), 1)

### md:all\_native(\[1, 0\])

Yes.

### md:is(?A1, `max(struct('md:native', mul(1, sub(1, 0)), [1, 0]), struct('md:native', mul(sub(1, 0), 0), [0, 0]))`)

- md:is(1, `max(struct('md:native', mul(1, sub(1, 0)), [1, 0]), struct('md:native', mul(sub(1, 0), 0), [0, 0]))`)

### md:eval(`max(struct('md:native', mul(1, sub(1, 0)), [1, 0]), struct('md:native', mul(sub(1, 0), 0), [0, 0]))`, ?Q2)

- md:eval(`max(struct('md:native', mul(1, sub(1, 0)), [1, 0]), struct('md:native', mul(sub(1, 0), 0), [0, 0]))`, 1)

### md:eval\_args(\[md:native(`mul(1, sub(1, 0))`, \[1, 0\]), md:native(`mul(sub(1, 0), 0)`, \[0, 0\])\], ?R2)

- md:eval\_args(\[md:native(`mul(1, sub(1, 0))`, \[1, 0\]), md:native(`mul(sub(1, 0), 0)`, \[0, 0\])\], \[1, 0\])

### md:apply(max, \[1, 0\], ?S2)

- md:apply(max, \[1, 0\], 1)

### md:calculate(max, \[1, 0\], ?T2)

- md:calculate(max, \[1, 0\], 1)

### md:order(1, 0, ?U2)

- md:order(1, 0, "\>")

### md:srl\_compare(1, 0, ?V2)

- md:srl\_compare(1, 0, "\>")

### md:is(?R, `max(struct('md:native', mul(1, 0), [1, 0]), struct('md:native', mul(1, sub(1, 0)), [1, 0]))`)

- md:is(1, `max(struct('md:native', mul(1, 0), [1, 0]), struct('md:native', mul(1, sub(1, 0)), [1, 0]))`)

### md:eval(`max(struct('md:native', mul(1, 0), [1, 0]), struct('md:native', mul(1, sub(1, 0)), [1, 0]))`, ?W2)

- md:eval(`max(struct('md:native', mul(1, 0), [1, 0]), struct('md:native', mul(1, sub(1, 0)), [1, 0]))`, 1)

### md:eval\_args(\[md:native(`mul(1, 0)`, \[1, 0\]), md:native(`mul(1, sub(1, 0))`, \[1, 0\])\], ?X2)

- md:eval\_args(\[md:native(`mul(1, 0)`, \[1, 0\]), md:native(`mul(1, sub(1, 0))`, \[1, 0\])\], \[0, 1\])

### md:eval(md:native(`mul(1, 0)`, \[1, 0\]), ?Y2)

- md:eval(md:native(`mul(1, 0)`, \[1, 0\]), 0)

### md:is(?A1, `max(struct('md:native', mul(1, sub(1, 0)), [1, 0]), struct('md:native', mul(sub(1, 1), 0), [1, 0]))`)

- md:is(1, `max(struct('md:native', mul(1, sub(1, 0)), [1, 0]), struct('md:native', mul(sub(1, 1), 0), [1, 0]))`)

### md:eval(`max(struct('md:native', mul(1, sub(1, 0)), [1, 0]), struct('md:native', mul(sub(1, 1), 0), [1, 0]))`, ?Z2)

- md:eval(`max(struct('md:native', mul(1, sub(1, 0)), [1, 0]), struct('md:native', mul(sub(1, 1), 0), [1, 0]))`, 1)

### md:eval\_args(\[md:native(`mul(1, sub(1, 0))`, \[1, 0\]), md:native(`mul(sub(1, 1), 0)`, \[1, 0\])\], ?A3)

- md:eval\_args(\[md:native(`mul(1, sub(1, 0))`, \[1, 0\]), md:native(`mul(sub(1, 1), 0)`, \[1, 0\])\], \[1, 0\])

### md:eval(md:native(`mul(sub(1, 1), 0)`, \[1, 0\]), ?B3)

- md:eval(md:native(`mul(sub(1, 1), 0)`, \[1, 0\]), 0)

### md:is(?E1, `max(struct('md:native', mul(1, 1), [1, 1]), struct('md:native', mul(sub(1, 1), sub(1, 1)), [1, 1]))`)

- md:is(1, `max(struct('md:native', mul(1, 1), [1, 1]), struct('md:native', mul(sub(1, 1), sub(1, 1)), [1, 1]))`)

### md:eval(`max(struct('md:native', mul(1, 1), [1, 1]), struct('md:native', mul(sub(1, 1), sub(1, 1)), [1, 1]))`, ?C3)

- md:eval(`max(struct('md:native', mul(1, 1), [1, 1]), struct('md:native', mul(sub(1, 1), sub(1, 1)), [1, 1]))`, 1)

### md:eval\_args(\[md:native(`mul(1, 1)`, \[1, 1\]), md:native(`mul(sub(1, 1), sub(1, 1))`, \[1, 1\])\], ?D3)

- md:eval\_args(\[md:native(`mul(1, 1)`, \[1, 1\]), md:native(`mul(sub(1, 1), sub(1, 1))`, \[1, 1\])\], \[1, 0\])

### md:eval(md:native(`mul(1, 1)`, \[1, 1\]), ?E3)

- md:eval(md:native(`mul(1, 1)`, \[1, 1\]), 1)

### md:eval(md:native(`mul(sub(1, 1), sub(1, 1))`, \[1, 1\]), ?F3)

- md:eval(md:native(`mul(sub(1, 1), sub(1, 1))`, \[1, 1\]), 0)

### md:number(5)

Yes.

### md:is(?N, md:native(`add(5, 1)`, \[5\]))

- md:is(6, md:native(`add(5, 1)`, \[5\]))

### md:eval(md:native(`add(5, 1)`, \[5\]), ?G3)

- md:eval(md:native(`add(5, 1)`, \[5\]), 6)

### md:all\_native(\[5\])

Yes.

### md:compare(le, 6, 9)

Yes.

### md:order(6, 9, ?H3)

- md:order(6, 9, "\<")

### md:srl\_compare(6, 9, ?I3)

- md:srl\_compare(6, 9, "\<")

### md:is(?R, `max(struct('md:native', mul(1, 1), [1, 1]), struct('md:native', mul(1, sub(1, 1)), [1, 1]))`)

- md:is(1, `max(struct('md:native', mul(1, 1), [1, 1]), struct('md:native', mul(1, sub(1, 1)), [1, 1]))`)

### md:eval(`max(struct('md:native', mul(1, 1), [1, 1]), struct('md:native', mul(1, sub(1, 1)), [1, 1]))`, ?J3)

- md:eval(`max(struct('md:native', mul(1, 1), [1, 1]), struct('md:native', mul(1, sub(1, 1)), [1, 1]))`, 1)

### md:eval\_args(\[md:native(`mul(1, 1)`, \[1, 1\]), md:native(`mul(1, sub(1, 1))`, \[1, 1\])\], ?K3)

- md:eval\_args(\[md:native(`mul(1, 1)`, \[1, 1\]), md:native(`mul(1, sub(1, 1))`, \[1, 1\])\], \[1, 0\])

### md:is(?A1, `max(struct('md:native', mul(1, sub(1, 1)), [1, 1]), struct('md:native', mul(sub(1, 1), 1), [1, 1]))`)

- md:is(0, `max(struct('md:native', mul(1, sub(1, 1)), [1, 1]), struct('md:native', mul(sub(1, 1), 1), [1, 1]))`)

### md:eval(`max(struct('md:native', mul(1, sub(1, 1)), [1, 1]), struct('md:native', mul(sub(1, 1), 1), [1, 1]))`, ?L3)

- md:eval(`max(struct('md:native', mul(1, sub(1, 1)), [1, 1]), struct('md:native', mul(sub(1, 1), 1), [1, 1]))`, 0)

### md:eval\_args(\[md:native(`mul(1, sub(1, 1))`, \[1, 1\]), md:native(`mul(sub(1, 1), 1)`, \[1, 1\])\], ?M3)

- md:eval\_args(\[md:native(`mul(1, sub(1, 1))`, \[1, 1\]), md:native(`mul(sub(1, 1), 1)`, \[1, 1\])\], \[0, 0\])

### md:eval(md:native(`mul(sub(1, 1), 1)`, \[1, 1\]), ?N3)

- md:eval(md:native(`mul(sub(1, 1), 1)`, \[1, 1\]), 0)

### md:number(6)

Yes.

### md:is(?N, md:native(`add(6, 1)`, \[6\]))

- md:is(7, md:native(`add(6, 1)`, \[6\]))

### md:eval(md:native(`add(6, 1)`, \[6\]), ?O3)

- md:eval(md:native(`add(6, 1)`, \[6\]), 7)

### md:all\_native(\[6\])

Yes.

### md:compare(le, 7, 9)

Yes.

### md:order(7, 9, ?P3)

- md:order(7, 9, "\<")

### md:srl\_compare(7, 9, ?Q3)

- md:srl\_compare(7, 9, "\<")

### md:is(?R, `max(struct('md:native', mul(1, 1), [1, 1]), struct('md:native', mul(0, sub(1, 1)), [0, 1]))`)

- md:is(1, `max(struct('md:native', mul(1, 1), [1, 1]), struct('md:native', mul(0, sub(1, 1)), [0, 1]))`)

### md:eval(`max(struct('md:native', mul(1, 1), [1, 1]), struct('md:native', mul(0, sub(1, 1)), [0, 1]))`, ?R3)

- md:eval(`max(struct('md:native', mul(1, 1), [1, 1]), struct('md:native', mul(0, sub(1, 1)), [0, 1]))`, 1)

### md:eval\_args(\[md:native(`mul(1, 1)`, \[1, 1\]), md:native(`mul(0, sub(1, 1))`, \[0, 1\])\], ?S3)

- md:eval\_args(\[md:native(`mul(1, 1)`, \[1, 1\]), md:native(`mul(0, sub(1, 1))`, \[0, 1\])\], \[1, 0\])

### md:is(?A1, `max(struct('md:native', mul(0, sub(1, 1)), [0, 1]), struct('md:native', mul(sub(1, 1), 1), [1, 1]))`)

- md:is(0, `max(struct('md:native', mul(0, sub(1, 1)), [0, 1]), struct('md:native', mul(sub(1, 1), 1), [1, 1]))`)

### md:eval(`max(struct('md:native', mul(0, sub(1, 1)), [0, 1]), struct('md:native', mul(sub(1, 1), 1), [1, 1]))`, ?T3)

- md:eval(`max(struct('md:native', mul(0, sub(1, 1)), [0, 1]), struct('md:native', mul(sub(1, 1), 1), [1, 1]))`, 0)

### md:eval\_args(\[md:native(`mul(0, sub(1, 1))`, \[0, 1\]), md:native(`mul(sub(1, 1), 1)`, \[1, 1\])\], ?U3)

- md:eval\_args(\[md:native(`mul(0, sub(1, 1))`, \[0, 1\]), md:native(`mul(sub(1, 1), 1)`, \[1, 1\])\], \[0, 0\])

### md:is(?E1, `max(struct('md:native', mul(1, 0), [1, 0]), struct('md:native', mul(sub(1, 1), sub(1, 0)), [1, 0]))`)

- md:is(0, `max(struct('md:native', mul(1, 0), [1, 0]), struct('md:native', mul(sub(1, 1), sub(1, 0)), [1, 0]))`)

### md:eval(`max(struct('md:native', mul(1, 0), [1, 0]), struct('md:native', mul(sub(1, 1), sub(1, 0)), [1, 0]))`, ?V3)

- md:eval(`max(struct('md:native', mul(1, 0), [1, 0]), struct('md:native', mul(sub(1, 1), sub(1, 0)), [1, 0]))`, 0)

### md:eval\_args(\[md:native(`mul(1, 0)`, \[1, 0\]), md:native(`mul(sub(1, 1), sub(1, 0))`, \[1, 0\])\], ?W3)

- md:eval\_args(\[md:native(`mul(1, 0)`, \[1, 0\]), md:native(`mul(sub(1, 1), sub(1, 0))`, \[1, 0\])\], \[0, 0\])

### md:eval(md:native(`mul(sub(1, 1), sub(1, 0))`, \[1, 0\]), ?X3)

- md:eval(md:native(`mul(sub(1, 1), sub(1, 0))`, \[1, 0\]), 0)

### md:number(7)

Yes.

### md:is(?N, md:native(`add(7, 1)`, \[7\]))

- md:is(8, md:native(`add(7, 1)`, \[7\]))

### md:eval(md:native(`add(7, 1)`, \[7\]), ?Y3)

- md:eval(md:native(`add(7, 1)`, \[7\]), 8)

### md:all\_native(\[7\])

Yes.

### md:compare(le, 8, 9)

Yes.

### md:order(8, 9, ?Z3)

- md:order(8, 9, "\<")

### md:srl\_compare(8, 9, ?A4)

- md:srl\_compare(8, 9, "\<")

### md:is(?R, `max(struct('md:native', mul(1, 0), [1, 0]), struct('md:native', mul(0, sub(1, 0)), [0, 0]))`)

- md:is(0, `max(struct('md:native', mul(1, 0), [1, 0]), struct('md:native', mul(0, sub(1, 0)), [0, 0]))`)

### md:eval(`max(struct('md:native', mul(1, 0), [1, 0]), struct('md:native', mul(0, sub(1, 0)), [0, 0]))`, ?B4)

- md:eval(`max(struct('md:native', mul(1, 0), [1, 0]), struct('md:native', mul(0, sub(1, 0)), [0, 0]))`, 0)

### md:eval\_args(\[md:native(`mul(1, 0)`, \[1, 0\]), md:native(`mul(0, sub(1, 0))`, \[0, 0\])\], ?C4)

- md:eval\_args(\[md:native(`mul(1, 0)`, \[1, 0\]), md:native(`mul(0, sub(1, 0))`, \[0, 0\])\], \[0, 0\])

### md:is(?A1, `max(struct('md:native', mul(0, sub(1, 0)), [0, 0]), struct('md:native', mul(sub(1, 1), 0), [1, 0]))`)

- md:is(0, `max(struct('md:native', mul(0, sub(1, 0)), [0, 0]), struct('md:native', mul(sub(1, 1), 0), [1, 0]))`)

### md:eval(`max(struct('md:native', mul(0, sub(1, 0)), [0, 0]), struct('md:native', mul(sub(1, 1), 0), [1, 0]))`, ?D4)

- md:eval(`max(struct('md:native', mul(0, sub(1, 0)), [0, 0]), struct('md:native', mul(sub(1, 1), 0), [1, 0]))`, 0)

### md:eval\_args(\[md:native(`mul(0, sub(1, 0))`, \[0, 0\]), md:native(`mul(sub(1, 1), 0)`, \[1, 0\])\], ?E4)

- md:eval\_args(\[md:native(`mul(0, sub(1, 0))`, \[0, 0\]), md:native(`mul(sub(1, 1), 0)`, \[1, 0\])\], \[0, 0\])

### md:number(8)

Yes.

### md:is(?N, md:native(`add(8, 1)`, \[8\]))

- md:is(9, md:native(`add(8, 1)`, \[8\]))

### md:eval(md:native(`add(8, 1)`, \[8\]), ?F4)

- md:eval(md:native(`add(8, 1)`, \[8\]), 9)

### md:all\_native(\[8\])

Yes.

### md:compare(le, 9, 9)

Yes.

### md:order(9, 9, ?G4)

- md:order(9, 9, "=")

### md:srl\_compare(9, 9, ?H4)

- md:srl\_compare(9, 9, "=")

### question 2(?I4, ?J4, ?K4, ?L4)

- question 2(0, 0, 0, 0)
- question 2(1, 0, 0, 1)
- question 2(2, 0, 0, 1)
- question 2(3, 0, 1, 1)
- question 2(4, 0, 1, 1)
- question 2(5, 0, 1, 0)

### state(stutter, ?M4, ?N4, ?O4, ?P4)

- state(stutter, 0, 0, 0, 0)
- state(stutter, 1, 0, 0, 1)
- state(stutter, 2, 0, 0, 1)
- state(stutter, 3, 0, 1, 1)
- state(stutter, 4, 0, 1, 1)
- state(stutter, 5, 0, 1, 0)

### question 3(?Q4)

- question 3(full)

### smooth(?R4)

- smooth(full)

### irregular(full)

No.

### irregular(stutter)

Yes.

### moved(?S4, ?T4, ?U4)

- moved(full, 1, 1)
- moved(stutter, 1, 1)
- moved(stutter, 2, 0)
- moved(full, 2, 1)
- moved(stutter, 3, 1)
- moved(stutter, 4, 0)
- moved(full, 3, 1)
- moved(stutter, 5, 1)
- moved(full, 4, 1)
- moved(full, 5, 1)
- moved(full, 6, 1)
- moved(full, 7, 1)
- moved(full, 8, 1)
- moved(full, 9, 1)

### md:compare(eq, 0, md:native(`add(0, 1)`, \[0\]))

No.

### md:compare(eq, 1, md:native(`add(0, 1)`, \[0\]))

Yes.

### md:order(1, 1, ?V4)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?W4)

- md:srl\_compare(1, 1, "=")

### md:is(?X4, md:native(`add(add(abs(sub(0, 0)), abs(sub(0, 0))), abs(sub(0, 1)))`, \[0, 0, 0, 0, 0, 1\]))

- md:is(1, md:native(`add(add(abs(sub(0, 0)), abs(sub(0, 0))), abs(sub(0, 1)))`, \[0, 0, 0, 0, 0, 1\]))

### md:eval(md:native(`add(add(abs(sub(0, 0)), abs(sub(0, 0))), abs(sub(0, 1)))`, \[0, 0, 0, 0, 0, 1\]), ?Y4)

- md:eval(md:native(`add(add(abs(sub(0, 0)), abs(sub(0, 0))), abs(sub(0, 1)))`, \[0, 0, 0, 0, 0, 1\]), 1)

### md:all\_native(\[0, 0, 0, 0, 0, 1\])

Yes.

### md:all\_native(\[0, 0, 0, 1\])

Yes.

### md:compare(eq, 2, md:native(`add(0, 1)`, \[0\]))

No.

### md:order(2, 1, ?Z4)

- md:order(2, 1, "\>")

### md:srl\_compare(2, 1, ?A5)

- md:srl\_compare(2, 1, "\>")

### md:compare(eq, 3, md:native(`add(0, 1)`, \[0\]))

No.

### md:order(3, 1, ?B5)

- md:order(3, 1, "\>")

### md:srl\_compare(3, 1, ?C5)

- md:srl\_compare(3, 1, "\>")

### md:compare(eq, 4, md:native(`add(0, 1)`, \[0\]))

No.

### md:order(4, 1, ?D5)

- md:order(4, 1, "\>")

### md:srl\_compare(4, 1, ?E5)

- md:srl\_compare(4, 1, "\>")

### md:compare(eq, 5, md:native(`add(0, 1)`, \[0\]))

No.

### md:order(5, 1, ?F5)

- md:order(5, 1, "\>")

### md:srl\_compare(5, 1, ?G5)

- md:srl\_compare(5, 1, "\>")

### md:compare(eq, 6, md:native(`add(0, 1)`, \[0\]))

No.

### md:order(6, 1, ?H5)

- md:order(6, 1, "\>")

### md:srl\_compare(6, 1, ?I5)

- md:srl\_compare(6, 1, "\>")

### md:compare(eq, 7, md:native(`add(0, 1)`, \[0\]))

No.

### md:order(7, 1, ?J5)

- md:order(7, 1, "\>")

### md:srl\_compare(7, 1, ?K5)

- md:srl\_compare(7, 1, "\>")

### md:compare(eq, 8, md:native(`add(0, 1)`, \[0\]))

No.

### md:order(8, 1, ?L5)

- md:order(8, 1, "\>")

### md:srl\_compare(8, 1, ?M5)

- md:srl\_compare(8, 1, "\>")

### md:compare(eq, 9, md:native(`add(0, 1)`, \[0\]))

No.

### md:order(9, 1, ?N5)

- md:order(9, 1, "\>")

### md:srl\_compare(9, 1, ?O5)

- md:srl\_compare(9, 1, "\>")

### md:compare(eq, 0, md:native(`add(1, 1)`, \[1\]))

No.

### md:order(0, 2, ?P5)

- md:order(0, 2, "\<")

### md:srl\_compare(0, 2, ?Q5)

- md:srl\_compare(0, 2, "\<")

### md:compare(eq, 1, md:native(`add(1, 1)`, \[1\]))

No.

### md:order(1, 2, ?R5)

- md:order(1, 2, "\<")

### md:srl\_compare(1, 2, ?S5)

- md:srl\_compare(1, 2, "\<")

### md:compare(eq, 2, md:native(`add(1, 1)`, \[1\]))

Yes.

### md:order(2, 2, ?T5)

- md:order(2, 2, "=")

### md:srl\_compare(2, 2, ?U5)

- md:srl\_compare(2, 2, "=")

### md:is(?X4, md:native(`add(add(abs(sub(0, 0)), abs(sub(0, 1))), abs(sub(1, 1)))`, \[0, 0, 0, 1, 1, 1\]))

- md:is(1, md:native(`add(add(abs(sub(0, 0)), abs(sub(0, 1))), abs(sub(1, 1)))`, \[0, 0, 0, 1, 1, 1\]))

### md:eval(md:native(`add(add(abs(sub(0, 0)), abs(sub(0, 1))), abs(sub(1, 1)))`, \[0, 0, 0, 1, 1, 1\]), ?V5)

- md:eval(md:native(`add(add(abs(sub(0, 0)), abs(sub(0, 1))), abs(sub(1, 1)))`, \[0, 0, 0, 1, 1, 1\]), 1)

### md:all\_native(\[0, 0, 0, 1, 1, 1\])

Yes.

### md:all\_native(\[0, 1, 1, 1\])

Yes.

### md:compare(eq, 3, md:native(`add(1, 1)`, \[1\]))

No.

### md:order(3, 2, ?W5)

- md:order(3, 2, "\>")

### md:srl\_compare(3, 2, ?X5)

- md:srl\_compare(3, 2, "\>")

### md:compare(eq, 4, md:native(`add(1, 1)`, \[1\]))

No.

### md:order(4, 2, ?Y5)

- md:order(4, 2, "\>")

### md:srl\_compare(4, 2, ?Z5)

- md:srl\_compare(4, 2, "\>")

### md:compare(eq, 5, md:native(`add(1, 1)`, \[1\]))

No.

### md:order(5, 2, ?A6)

- md:order(5, 2, "\>")

### md:srl\_compare(5, 2, ?B6)

- md:srl\_compare(5, 2, "\>")

### md:compare(eq, 6, md:native(`add(1, 1)`, \[1\]))

No.

### md:order(6, 2, ?C6)

- md:order(6, 2, "\>")

### md:srl\_compare(6, 2, ?D6)

- md:srl\_compare(6, 2, "\>")

### md:compare(eq, 7, md:native(`add(1, 1)`, \[1\]))

No.

### md:order(7, 2, ?E6)

- md:order(7, 2, "\>")

### md:srl\_compare(7, 2, ?F6)

- md:srl\_compare(7, 2, "\>")

### md:compare(eq, 8, md:native(`add(1, 1)`, \[1\]))

No.

### md:order(8, 2, ?G6)

- md:order(8, 2, "\>")

### md:srl\_compare(8, 2, ?H6)

- md:srl\_compare(8, 2, "\>")

### md:compare(eq, 9, md:native(`add(1, 1)`, \[1\]))

No.

### md:order(9, 2, ?I6)

- md:order(9, 2, "\>")

### md:srl\_compare(9, 2, ?J6)

- md:srl\_compare(9, 2, "\>")

### md:is(?X4, md:native(`add(add(abs(sub(0, 0)), abs(sub(0, 0))), abs(sub(1, 1)))`, \[0, 0, 0, 0, 1, 1\]))

- md:is(0, md:native(`add(add(abs(sub(0, 0)), abs(sub(0, 0))), abs(sub(1, 1)))`, \[0, 0, 0, 0, 1, 1\]))

### md:eval(md:native(`add(add(abs(sub(0, 0)), abs(sub(0, 0))), abs(sub(1, 1)))`, \[0, 0, 0, 0, 1, 1\]), ?K6)

- md:eval(md:native(`add(add(abs(sub(0, 0)), abs(sub(0, 0))), abs(sub(1, 1)))`, \[0, 0, 0, 0, 1, 1\]), 0)

### md:all\_native(\[0, 0, 0, 0, 1, 1\])

Yes.

### md:all\_native(\[0, 0, 1, 1\])

Yes.

### md:compare(eq, 0, md:native(`add(2, 1)`, \[2\]))

No.

### md:order(0, 3, ?L6)

- md:order(0, 3, "\<")

### md:srl\_compare(0, 3, ?M6)

- md:srl\_compare(0, 3, "\<")

### md:compare(eq, 1, md:native(`add(2, 1)`, \[2\]))

No.

### md:order(1, 3, ?N6)

- md:order(1, 3, "\<")

### md:srl\_compare(1, 3, ?O6)

- md:srl\_compare(1, 3, "\<")

### md:compare(eq, 2, md:native(`add(2, 1)`, \[2\]))

No.

### md:order(2, 3, ?P6)

- md:order(2, 3, "\<")

### md:srl\_compare(2, 3, ?Q6)

- md:srl\_compare(2, 3, "\<")

### md:compare(eq, 3, md:native(`add(2, 1)`, \[2\]))

Yes.

### md:order(3, 3, ?R6)

- md:order(3, 3, "=")

### md:srl\_compare(3, 3, ?S6)

- md:srl\_compare(3, 3, "=")

### md:compare(eq, 4, md:native(`add(2, 1)`, \[2\]))

No.

### md:order(4, 3, ?T6)

- md:order(4, 3, "\>")

### md:srl\_compare(4, 3, ?U6)

- md:srl\_compare(4, 3, "\>")

### md:compare(eq, 5, md:native(`add(2, 1)`, \[2\]))

No.

### md:order(5, 3, ?V6)

- md:order(5, 3, "\>")

### md:srl\_compare(5, 3, ?W6)

- md:srl\_compare(5, 3, "\>")

### md:is(?X4, md:native(`add(add(abs(sub(0, 0)), abs(sub(1, 1))), abs(sub(1, 0)))`, \[0, 0, 1, 1, 1, 0\]))

- md:is(1, md:native(`add(add(abs(sub(0, 0)), abs(sub(1, 1))), abs(sub(1, 0)))`, \[0, 0, 1, 1, 1, 0\]))

### md:eval(md:native(`add(add(abs(sub(0, 0)), abs(sub(1, 1))), abs(sub(1, 0)))`, \[0, 0, 1, 1, 1, 0\]), ?X6)

- md:eval(md:native(`add(add(abs(sub(0, 0)), abs(sub(1, 1))), abs(sub(1, 0)))`, \[0, 0, 1, 1, 1, 0\]), 1)

### md:all\_native(\[0, 0, 1, 1, 1, 0\])

Yes.

### md:all\_native(\[1, 1, 1, 0\])

Yes.

### md:compare(eq, 6, md:native(`add(2, 1)`, \[2\]))

No.

### md:order(6, 3, ?Y6)

- md:order(6, 3, "\>")

### md:srl\_compare(6, 3, ?Z6)

- md:srl\_compare(6, 3, "\>")

### md:compare(eq, 7, md:native(`add(2, 1)`, \[2\]))

No.

### md:order(7, 3, ?A7)

- md:order(7, 3, "\>")

### md:srl\_compare(7, 3, ?B7)

- md:srl\_compare(7, 3, "\>")

### md:compare(eq, 8, md:native(`add(2, 1)`, \[2\]))

No.

### md:order(8, 3, ?C7)

- md:order(8, 3, "\>")

### md:srl\_compare(8, 3, ?D7)

- md:srl\_compare(8, 3, "\>")

### md:compare(eq, 9, md:native(`add(2, 1)`, \[2\]))

No.

### md:order(9, 3, ?E7)

- md:order(9, 3, "\>")

### md:srl\_compare(9, 3, ?F7)

- md:srl\_compare(9, 3, "\>")

### md:compare(eq, 0, md:native(`add(3, 1)`, \[3\]))

No.

### md:order(0, 4, ?G7)

- md:order(0, 4, "\<")

### md:srl\_compare(0, 4, ?H7)

- md:srl\_compare(0, 4, "\<")

### md:compare(eq, 1, md:native(`add(3, 1)`, \[3\]))

No.

### md:order(1, 4, ?I7)

- md:order(1, 4, "\<")

### md:srl\_compare(1, 4, ?J7)

- md:srl\_compare(1, 4, "\<")

### md:compare(eq, 2, md:native(`add(3, 1)`, \[3\]))

No.

### md:order(2, 4, ?K7)

- md:order(2, 4, "\<")

### md:srl\_compare(2, 4, ?L7)

- md:srl\_compare(2, 4, "\<")

### md:compare(eq, 3, md:native(`add(3, 1)`, \[3\]))

No.

### md:order(3, 4, ?M7)

- md:order(3, 4, "\<")

### md:srl\_compare(3, 4, ?N7)

- md:srl\_compare(3, 4, "\<")

### md:compare(eq, 4, md:native(`add(3, 1)`, \[3\]))

Yes.

### md:order(4, 4, ?O7)

- md:order(4, 4, "=")

### md:srl\_compare(4, 4, ?P7)

- md:srl\_compare(4, 4, "=")

### md:is(?X4, md:native(`add(add(abs(sub(0, 0)), abs(sub(1, 1))), abs(sub(1, 1)))`, \[0, 0, 1, 1, 1, 1\]))

- md:is(0, md:native(`add(add(abs(sub(0, 0)), abs(sub(1, 1))), abs(sub(1, 1)))`, \[0, 0, 1, 1, 1, 1\]))

### md:eval(md:native(`add(add(abs(sub(0, 0)), abs(sub(1, 1))), abs(sub(1, 1)))`, \[0, 0, 1, 1, 1, 1\]), ?Q7)

- md:eval(md:native(`add(add(abs(sub(0, 0)), abs(sub(1, 1))), abs(sub(1, 1)))`, \[0, 0, 1, 1, 1, 1\]), 0)

### md:all\_native(\[0, 0, 1, 1, 1, 1\])

Yes.

### md:all\_native(\[1, 1, 1, 1\])

Yes.

### md:compare(eq, 5, md:native(`add(3, 1)`, \[3\]))

No.

### md:order(5, 4, ?R7)

- md:order(5, 4, "\>")

### md:srl\_compare(5, 4, ?S7)

- md:srl\_compare(5, 4, "\>")

### md:compare(eq, 0, md:native(`add(4, 1)`, \[4\]))

No.

### md:order(0, 5, ?T7)

- md:order(0, 5, "\<")

### md:srl\_compare(0, 5, ?U7)

- md:srl\_compare(0, 5, "\<")

### md:compare(eq, 1, md:native(`add(4, 1)`, \[4\]))

No.

### md:order(1, 5, ?V7)

- md:order(1, 5, "\<")

### md:srl\_compare(1, 5, ?W7)

- md:srl\_compare(1, 5, "\<")

### md:compare(eq, 2, md:native(`add(4, 1)`, \[4\]))

No.

### md:order(2, 5, ?X7)

- md:order(2, 5, "\<")

### md:srl\_compare(2, 5, ?Y7)

- md:srl\_compare(2, 5, "\<")

### md:compare(eq, 3, md:native(`add(4, 1)`, \[4\]))

No.

### md:order(3, 5, ?Z7)

- md:order(3, 5, "\<")

### md:srl\_compare(3, 5, ?A8)

- md:srl\_compare(3, 5, "\<")

### md:compare(eq, 4, md:native(`add(4, 1)`, \[4\]))

No.

### md:order(4, 5, ?B8)

- md:order(4, 5, "\<")

### md:srl\_compare(4, 5, ?C8)

- md:srl\_compare(4, 5, "\<")

### md:compare(eq, 5, md:native(`add(4, 1)`, \[4\]))

Yes.

### md:order(5, 5, ?D8)

- md:order(5, 5, "=")

### md:srl\_compare(5, 5, ?E8)

- md:srl\_compare(5, 5, "=")

### md:is(?X4, md:native(`add(add(abs(sub(0, 1)), abs(sub(1, 1))), abs(sub(0, 0)))`, \[0, 1, 1, 1, 0, 0\]))

- md:is(1, md:native(`add(add(abs(sub(0, 1)), abs(sub(1, 1))), abs(sub(0, 0)))`, \[0, 1, 1, 1, 0, 0\]))

### md:eval(md:native(`add(add(abs(sub(0, 1)), abs(sub(1, 1))), abs(sub(0, 0)))`, \[0, 1, 1, 1, 0, 0\]), ?F8)

- md:eval(md:native(`add(add(abs(sub(0, 1)), abs(sub(1, 1))), abs(sub(0, 0)))`, \[0, 1, 1, 1, 0, 0\]), 1)

### md:all\_native(\[0, 1, 1, 1, 0, 0\])

Yes.

### md:all\_native(\[1, 1, 0, 0\])

Yes.

### md:compare(eq, 6, md:native(`add(3, 1)`, \[3\]))

No.

### md:order(6, 4, ?G8)

- md:order(6, 4, "\>")

### md:srl\_compare(6, 4, ?H8)

- md:srl\_compare(6, 4, "\>")

### md:compare(eq, 7, md:native(`add(3, 1)`, \[3\]))

No.

### md:order(7, 4, ?I8)

- md:order(7, 4, "\>")

### md:srl\_compare(7, 4, ?J8)

- md:srl\_compare(7, 4, "\>")

### md:compare(eq, 8, md:native(`add(3, 1)`, \[3\]))

No.

### md:order(8, 4, ?K8)

- md:order(8, 4, "\>")

### md:srl\_compare(8, 4, ?L8)

- md:srl\_compare(8, 4, "\>")

### md:compare(eq, 9, md:native(`add(3, 1)`, \[3\]))

No.

### md:order(9, 4, ?M8)

- md:order(9, 4, "\>")

### md:srl\_compare(9, 4, ?N8)

- md:srl\_compare(9, 4, "\>")

### md:compare(eq, 0, md:native(`add(5, 1)`, \[5\]))

No.

### md:order(0, 6, ?O8)

- md:order(0, 6, "\<")

### md:srl\_compare(0, 6, ?P8)

- md:srl\_compare(0, 6, "\<")

### md:compare(eq, 1, md:native(`add(5, 1)`, \[5\]))

No.

### md:order(1, 6, ?Q8)

- md:order(1, 6, "\<")

### md:srl\_compare(1, 6, ?R8)

- md:srl\_compare(1, 6, "\<")

### md:compare(eq, 2, md:native(`add(5, 1)`, \[5\]))

No.

### md:order(2, 6, ?S8)

- md:order(2, 6, "\<")

### md:srl\_compare(2, 6, ?T8)

- md:srl\_compare(2, 6, "\<")

### md:compare(eq, 3, md:native(`add(5, 1)`, \[5\]))

No.

### md:order(3, 6, ?U8)

- md:order(3, 6, "\<")

### md:srl\_compare(3, 6, ?V8)

- md:srl\_compare(3, 6, "\<")

### md:compare(eq, 4, md:native(`add(5, 1)`, \[5\]))

No.

### md:order(4, 6, ?W8)

- md:order(4, 6, "\<")

### md:srl\_compare(4, 6, ?X8)

- md:srl\_compare(4, 6, "\<")

### md:compare(eq, 5, md:native(`add(5, 1)`, \[5\]))

No.

### md:order(5, 6, ?Y8)

- md:order(5, 6, "\<")

### md:srl\_compare(5, 6, ?Z8)

- md:srl\_compare(5, 6, "\<")

### md:is(?X4, md:native(`add(add(abs(sub(1, 1)), abs(sub(1, 1))), abs(sub(0, 1)))`, \[1, 1, 1, 1, 0, 1\]))

- md:is(1, md:native(`add(add(abs(sub(1, 1)), abs(sub(1, 1))), abs(sub(0, 1)))`, \[1, 1, 1, 1, 0, 1\]))

### md:eval(md:native(`add(add(abs(sub(1, 1)), abs(sub(1, 1))), abs(sub(0, 1)))`, \[1, 1, 1, 1, 0, 1\]), ?A9)

- md:eval(md:native(`add(add(abs(sub(1, 1)), abs(sub(1, 1))), abs(sub(0, 1)))`, \[1, 1, 1, 1, 0, 1\]), 1)

### md:all\_native(\[1, 1, 1, 1, 0, 1\])

Yes.

### md:all\_native(\[1, 1, 0, 1\])

Yes.

### md:compare(eq, 6, md:native(`add(4, 1)`, \[4\]))

No.

### md:order(6, 5, ?B9)

- md:order(6, 5, "\>")

### md:srl\_compare(6, 5, ?C9)

- md:srl\_compare(6, 5, "\>")

### md:compare(eq, 7, md:native(`add(4, 1)`, \[4\]))

No.

### md:order(7, 5, ?D9)

- md:order(7, 5, "\>")

### md:srl\_compare(7, 5, ?E9)

- md:srl\_compare(7, 5, "\>")

### md:compare(eq, 8, md:native(`add(4, 1)`, \[4\]))

No.

### md:order(8, 5, ?F9)

- md:order(8, 5, "\>")

### md:srl\_compare(8, 5, ?G9)

- md:srl\_compare(8, 5, "\>")

### md:compare(eq, 9, md:native(`add(4, 1)`, \[4\]))

No.

### md:order(9, 5, ?H9)

- md:order(9, 5, "\>")

### md:srl\_compare(9, 5, ?I9)

- md:srl\_compare(9, 5, "\>")

### md:compare(eq, 6, md:native(`add(5, 1)`, \[5\]))

Yes.

### md:order(6, 6, ?J9)

- md:order(6, 6, "=")

### md:srl\_compare(6, 6, ?K9)

- md:srl\_compare(6, 6, "=")

### md:is(?X4, md:native(`add(add(abs(sub(1, 1)), abs(sub(1, 0))), abs(sub(1, 1)))`, \[1, 1, 1, 0, 1, 1\]))

- md:is(1, md:native(`add(add(abs(sub(1, 1)), abs(sub(1, 0))), abs(sub(1, 1)))`, \[1, 1, 1, 0, 1, 1\]))

### md:eval(md:native(`add(add(abs(sub(1, 1)), abs(sub(1, 0))), abs(sub(1, 1)))`, \[1, 1, 1, 0, 1, 1\]), ?L9)

- md:eval(md:native(`add(add(abs(sub(1, 1)), abs(sub(1, 0))), abs(sub(1, 1)))`, \[1, 1, 1, 0, 1, 1\]), 1)

### md:all\_native(\[1, 1, 1, 0, 1, 1\])

Yes.

### md:all\_native(\[1, 0, 1, 1\])

Yes.

### md:compare(eq, 7, md:native(`add(5, 1)`, \[5\]))

No.

### md:order(7, 6, ?M9)

- md:order(7, 6, "\>")

### md:srl\_compare(7, 6, ?N9)

- md:srl\_compare(7, 6, "\>")

### md:compare(eq, 8, md:native(`add(5, 1)`, \[5\]))

No.

### md:order(8, 6, ?O9)

- md:order(8, 6, "\>")

### md:srl\_compare(8, 6, ?P9)

- md:srl\_compare(8, 6, "\>")

### md:compare(eq, 9, md:native(`add(5, 1)`, \[5\]))

No.

### md:order(9, 6, ?Q9)

- md:order(9, 6, "\>")

### md:srl\_compare(9, 6, ?R9)

- md:srl\_compare(9, 6, "\>")

### md:compare(eq, 0, md:native(`add(6, 1)`, \[6\]))

No.

### md:order(0, 7, ?S9)

- md:order(0, 7, "\<")

### md:srl\_compare(0, 7, ?T9)

- md:srl\_compare(0, 7, "\<")

### md:compare(eq, 1, md:native(`add(6, 1)`, \[6\]))

No.

### md:order(1, 7, ?U9)

- md:order(1, 7, "\<")

### md:srl\_compare(1, 7, ?V9)

- md:srl\_compare(1, 7, "\<")

### md:compare(eq, 2, md:native(`add(6, 1)`, \[6\]))

No.

### md:order(2, 7, ?W9)

- md:order(2, 7, "\<")

### md:srl\_compare(2, 7, ?X9)

- md:srl\_compare(2, 7, "\<")

### md:compare(eq, 3, md:native(`add(6, 1)`, \[6\]))

No.

### md:order(3, 7, ?Y9)

- md:order(3, 7, "\<")

### md:srl\_compare(3, 7, ?Z9)

- md:srl\_compare(3, 7, "\<")

### md:compare(eq, 4, md:native(`add(6, 1)`, \[6\]))

No.

### md:order(4, 7, ?A10)

- md:order(4, 7, "\<")

### md:srl\_compare(4, 7, ?B10)

- md:srl\_compare(4, 7, "\<")

### md:compare(eq, 5, md:native(`add(6, 1)`, \[6\]))

No.

### md:order(5, 7, ?C10)

- md:order(5, 7, "\<")

### md:srl\_compare(5, 7, ?D10)

- md:srl\_compare(5, 7, "\<")

### md:compare(eq, 6, md:native(`add(6, 1)`, \[6\]))

No.

### md:order(6, 7, ?E10)

- md:order(6, 7, "\<")

### md:srl\_compare(6, 7, ?F10)

- md:srl\_compare(6, 7, "\<")

### md:compare(eq, 7, md:native(`add(6, 1)`, \[6\]))

Yes.

### md:order(7, 7, ?G10)

- md:order(7, 7, "=")

### md:srl\_compare(7, 7, ?H10)

- md:srl\_compare(7, 7, "=")

### md:is(?X4, md:native(`add(add(abs(sub(1, 1)), abs(sub(0, 0))), abs(sub(1, 0)))`, \[1, 1, 0, 0, 1, 0\]))

- md:is(1, md:native(`add(add(abs(sub(1, 1)), abs(sub(0, 0))), abs(sub(1, 0)))`, \[1, 1, 0, 0, 1, 0\]))

### md:eval(md:native(`add(add(abs(sub(1, 1)), abs(sub(0, 0))), abs(sub(1, 0)))`, \[1, 1, 0, 0, 1, 0\]), ?I10)

- md:eval(md:native(`add(add(abs(sub(1, 1)), abs(sub(0, 0))), abs(sub(1, 0)))`, \[1, 1, 0, 0, 1, 0\]), 1)

### md:all\_native(\[1, 1, 0, 0, 1, 0\])

Yes.

### md:all\_native(\[0, 0, 1, 0\])

Yes.

### md:compare(eq, 8, md:native(`add(6, 1)`, \[6\]))

No.

### md:order(8, 7, ?J10)

- md:order(8, 7, "\>")

### md:srl\_compare(8, 7, ?K10)

- md:srl\_compare(8, 7, "\>")

### md:compare(eq, 9, md:native(`add(6, 1)`, \[6\]))

No.

### md:order(9, 7, ?L10)

- md:order(9, 7, "\>")

### md:srl\_compare(9, 7, ?M10)

- md:srl\_compare(9, 7, "\>")

### md:compare(eq, 0, md:native(`add(7, 1)`, \[7\]))

No.

### md:order(0, 8, ?N10)

- md:order(0, 8, "\<")

### md:srl\_compare(0, 8, ?O10)

- md:srl\_compare(0, 8, "\<")

### md:compare(eq, 1, md:native(`add(7, 1)`, \[7\]))

No.

### md:order(1, 8, ?P10)

- md:order(1, 8, "\<")

### md:srl\_compare(1, 8, ?Q10)

- md:srl\_compare(1, 8, "\<")

### md:compare(eq, 2, md:native(`add(7, 1)`, \[7\]))

No.

### md:order(2, 8, ?R10)

- md:order(2, 8, "\<")

### md:srl\_compare(2, 8, ?S10)

- md:srl\_compare(2, 8, "\<")

### md:compare(eq, 3, md:native(`add(7, 1)`, \[7\]))

No.

### md:order(3, 8, ?T10)

- md:order(3, 8, "\<")

### md:srl\_compare(3, 8, ?U10)

- md:srl\_compare(3, 8, "\<")

### md:compare(eq, 4, md:native(`add(7, 1)`, \[7\]))

No.

### md:order(4, 8, ?V10)

- md:order(4, 8, "\<")

### md:srl\_compare(4, 8, ?W10)

- md:srl\_compare(4, 8, "\<")

### md:compare(eq, 5, md:native(`add(7, 1)`, \[7\]))

No.

### md:order(5, 8, ?X10)

- md:order(5, 8, "\<")

### md:srl\_compare(5, 8, ?Y10)

- md:srl\_compare(5, 8, "\<")

### md:compare(eq, 6, md:native(`add(7, 1)`, \[7\]))

No.

### md:order(6, 8, ?Z10)

- md:order(6, 8, "\<")

### md:srl\_compare(6, 8, ?A11)

- md:srl\_compare(6, 8, "\<")

### md:compare(eq, 7, md:native(`add(7, 1)`, \[7\]))

No.

### md:order(7, 8, ?B11)

- md:order(7, 8, "\<")

### md:srl\_compare(7, 8, ?C11)

- md:srl\_compare(7, 8, "\<")

### md:compare(eq, 8, md:native(`add(7, 1)`, \[7\]))

Yes.

### md:order(8, 8, ?D11)

- md:order(8, 8, "=")

### md:srl\_compare(8, 8, ?E11)

- md:srl\_compare(8, 8, "=")

### md:is(?X4, md:native(`add(add(abs(sub(1, 0)), abs(sub(0, 0))), abs(sub(0, 0)))`, \[1, 0, 0, 0, 0, 0\]))

- md:is(1, md:native(`add(add(abs(sub(1, 0)), abs(sub(0, 0))), abs(sub(0, 0)))`, \[1, 0, 0, 0, 0, 0\]))

### md:eval(md:native(`add(add(abs(sub(1, 0)), abs(sub(0, 0))), abs(sub(0, 0)))`, \[1, 0, 0, 0, 0, 0\]), ?F11)

- md:eval(md:native(`add(add(abs(sub(1, 0)), abs(sub(0, 0))), abs(sub(0, 0)))`, \[1, 0, 0, 0, 0, 0\]), 1)

### md:all\_native(\[1, 0, 0, 0, 0, 0\])

Yes.

### md:all\_native(\[0, 0, 0, 0\])

Yes.

### md:compare(eq, 9, md:native(`add(7, 1)`, \[7\]))

No.

### md:order(9, 8, ?G11)

- md:order(9, 8, "\>")

### md:srl\_compare(9, 8, ?H11)

- md:srl\_compare(9, 8, "\>")

### md:compare(eq, 0, md:native(`add(8, 1)`, \[8\]))

No.

### md:order(0, 9, ?I11)

- md:order(0, 9, "\<")

### md:srl\_compare(0, 9, ?J11)

- md:srl\_compare(0, 9, "\<")

### md:compare(eq, 1, md:native(`add(8, 1)`, \[8\]))

No.

### md:compare(eq, 2, md:native(`add(8, 1)`, \[8\]))

No.

### md:compare(eq, 3, md:native(`add(8, 1)`, \[8\]))

No.

### md:compare(eq, 4, md:native(`add(8, 1)`, \[8\]))

No.

### md:compare(eq, 5, md:native(`add(8, 1)`, \[8\]))

No.

### md:compare(eq, 6, md:native(`add(8, 1)`, \[8\]))

No.

### md:compare(eq, 7, md:native(`add(8, 1)`, \[8\]))

No.

### md:compare(eq, 8, md:native(`add(8, 1)`, \[8\]))

No.

### md:compare(eq, 9, md:native(`add(8, 1)`, \[8\]))

Yes.

### md:compare(eq, 0, md:native(`add(9, 1)`, \[9\]))

No.

### md:eval(md:native(`add(9, 1)`, \[9\]), ?K11)

- md:eval(md:native(`add(9, 1)`, \[9\]), 10)

### md:all\_native(\[9\])

Yes.

### md:order(0, 10, ?L11)

- md:order(0, 10, "\<")

### md:srl\_compare(0, 10, ?M11)

- md:srl\_compare(0, 10, "\<")

### md:compare(eq, 1, md:native(`add(9, 1)`, \[9\]))

No.

### md:order(1, 10, ?N11)

- md:order(1, 10, "\<")

### md:srl\_compare(1, 10, ?O11)

- md:srl\_compare(1, 10, "\<")

### md:compare(eq, 2, md:native(`add(9, 1)`, \[9\]))

No.

### md:order(2, 10, ?P11)

- md:order(2, 10, "\<")

### md:srl\_compare(2, 10, ?Q11)

- md:srl\_compare(2, 10, "\<")

### md:compare(eq, 3, md:native(`add(9, 1)`, \[9\]))

No.

### md:order(3, 10, ?R11)

- md:order(3, 10, "\<")

### md:srl\_compare(3, 10, ?S11)

- md:srl\_compare(3, 10, "\<")

### md:compare(eq, 4, md:native(`add(9, 1)`, \[9\]))

No.

### md:order(4, 10, ?T11)

- md:order(4, 10, "\<")

### md:srl\_compare(4, 10, ?U11)

- md:srl\_compare(4, 10, "\<")

### md:compare(eq, 5, md:native(`add(9, 1)`, \[9\]))

No.

### md:order(5, 10, ?V11)

- md:order(5, 10, "\<")

### md:srl\_compare(5, 10, ?W11)

- md:srl\_compare(5, 10, "\<")

### md:compare(eq, 6, md:native(`add(9, 1)`, \[9\]))

No.

### md:order(6, 10, ?X11)

- md:order(6, 10, "\<")

### md:srl\_compare(6, 10, ?Y11)

- md:srl\_compare(6, 10, "\<")

### md:compare(eq, 7, md:native(`add(9, 1)`, \[9\]))

No.

### md:order(7, 10, ?Z11)

- md:order(7, 10, "\<")

### md:srl\_compare(7, 10, ?A12)

- md:srl\_compare(7, 10, "\<")

### md:compare(eq, 8, md:native(`add(9, 1)`, \[9\]))

No.

### md:order(8, 10, ?B12)

- md:order(8, 10, "\<")

### md:srl\_compare(8, 10, ?C12)

- md:srl\_compare(8, 10, "\<")

### md:compare(eq, 9, md:native(`add(9, 1)`, \[9\]))

No.

### md:order(9, 10, ?D12)

- md:order(9, 10, "\<")

### md:srl\_compare(9, 10, ?E12)

- md:srl\_compare(9, 10, "\<")

### check 1 holds(?F12, ?G12, ?H12)

- check 1 holds(full, 1, 1)
- check 1 holds(stutter, 1, 1)
- check 1 holds(stutter, 2, 0)
- check 1 holds(full, 2, 1)
- check 1 holds(stutter, 3, 1)
- check 1 holds(stutter, 4, 0)
- check 1 holds(full, 3, 1)
- check 1 holds(stutter, 5, 1)
- check 1 holds(full, 4, 1)
- check 1 holds(full, 5, 1)
- check 1 holds(full, 6, 1)
- check 1 holds(full, 7, 1)
- check 1 holds(full, 8, 1)
- check 1 holds(full, 9, 1)

### check 1 fails(?I12, ?J12, ?K12)

No answers.

### check 1 holds(full, 1, 1)

Yes.

### check 1 holds(stutter, 1, 1)

Yes.

### check 1 holds(stutter, 2, 0)

Yes.

### check 1 holds(full, 2, 1)

Yes.

### check 1 holds(stutter, 3, 1)

Yes.

### check 1 holds(stutter, 4, 0)

Yes.

### check 1 holds(full, 3, 1)

Yes.

### check 1 holds(stutter, 5, 1)

Yes.

### check 1 holds(full, 4, 1)

Yes.

### check 1 holds(full, 5, 1)

Yes.

### check 1 holds(full, 6, 1)

Yes.

### check 1 holds(full, 7, 1)

Yes.

### check 1 holds(full, 8, 1)

Yes.

### check 1 holds(full, 9, 1)

Yes.

### check 2 holds(?L12)

- check 2 holds(full)

### state(full, ?M12, 0, 0, 0)

- state(full, 0, 0, 0, 0)
- state(full, 8, 0, 0, 0)

### md:count(\[0, 8\], ?N12)

- md:count(\[0, 8\], 2)

### md:compare(eq, 2, 2)

Yes.

### state(full, ?O12, 1, ?P12, ?Q12)

- state(full, 4, 1, 1, 0)
- state(full, 5, 1, 1, 1)
- state(full, 6, 1, 0, 1)
- state(full, 7, 1, 0, 0)

### md:count(\[\[4, 1, 0\], \[5, 1, 1\], \[6, 0, 1\], \[7, 0, 0\]\], ?R12)

- md:count(\[\[4, 1, 0\], \[5, 1, 1\], \[6, 0, 1\], \[7, 0, 0\]\], 4)

### md:compare(eq, 4, 4)

Yes.

### check 2 fails(?S12)

No answers.

### check 2 holds(full)

Yes.

### state(full, 4, 1, 1, 0)

Yes.

### state(full, 7, 1, 0, 0)

Yes.

### state(full, 8, 0, 0, 0)

Yes.

### state(full, 9, 0, 0, 1)

Yes.

### state(stutter, 5, 0, 1, 0)

Yes.

### smooth(full)

Yes.

### smooth(stutter)

No.
