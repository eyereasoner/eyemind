# Proof in Logic Markdown

## Answers

### folded(?name, ?shorter)

- folded(mixed, \[plus, 6, \[times, reading, 4\]\])
- folded(constant, 20)

### result(?name, ?reading, ?value)

- result(mixed, 5, 26)
- result(mixed, 9, 42)
- result(constant, 0, 20)

## Check results

### result(mixed, ?reading, ?value)

- [x] result(mixed, 5, 26)
- [x] result(mixed, 9, 42)

### result(constant, ?reading, ?value)

- [x] result(constant, 0, 20)

## Steps

### question 1(mixed, \[plus, 6, \[times, reading, 4\]\])

Clause 25, line 138:

?name = mixed, ?shorter = \[plus, 6, \[times, reading, 4\]\]

- folded(mixed, \[plus, 6, \[times, reading, 4\]\])

### folded(mixed, \[plus, 6, \[times, reading, 4\]\])

Clause 23, line 123:

?name = mixed, ?formula = \[plus, \[times, 2, 3\], \[times, reading, 4\]\], ?most = 3, ?shorter = \[plus, 6, \[times, reading, 4\]\]

- formula(mixed, \[plus, \[times, 2, 3\], \[times, reading, 4\]\])
- levels(3)
- short(3, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], \[plus, 6, \[times, reading, 4\]\])

### short(3, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], \[plus, 6, \[times, reading, 4\]\])

Clause 21, line 106:

?n = 2, ?left = \[times, 2, 3\], ?a = 6, ?right = \[times, reading, 4\], ?b = \[times, reading, 4\], ?what = plus, ?most = 3, ?next = 3

- short(2, \[times, 2, 3\], 6)
- short(2, \[times, reading, 4\], \[times, reading, 4\])
- part(\[plus, \[times, 2, 3\], \[times, reading, 4\]\])
- waits(\[plus, \[times, 2, 3\], \[times, reading, 4\]\])
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3

### short(2, \[times, 2, 3\], 6)

Clause 22, line 116:

?n = 1, ?part = \[times, 2, 3\], ?shorter = 6, ?most = 3, ?next = 2

- short(1, \[times, 2, 3\], 6)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3

### short(1, \[times, 2, 3\], 6)

Clause 22, line 116:

?n = 0, ?part = \[times, 2, 3\], ?shorter = 6, ?most = 3, ?next = 1

- short(0, \[times, 2, 3\], 6)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 3

### short(0, \[times, 2, 3\], 6)

Clause 19, line 97:

?reading = 5, ?part = \[times, 2, 3\], ?value = 6

- value(3, 5, \[times, 2, 3\], 6)
- not waits(\[times, 2, 3\])

### value(3, 5, \[times, 2, 3\], 6)

Clause 16, line 68:

?n = 2, ?reading = 5, ?part = \[times, 2, 3\], ?value = 6, ?most = 3, ?next = 3

- value(2, 5, \[times, 2, 3\], 6)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3

### value(2, 5, \[times, 2, 3\], 6)

Clause 18, line 85:

?n = 1, ?reading = 5, ?left = 2, ?a = 2, ?right = 3, ?b = 3, ?most = 3, ?next = 2, ?value = 6

- value(1, 5, 2, 2)
- value(1, 5, 3, 3)
- part(\[times, 2, 3\])
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3
- ?a must be a number
- ?b must be a number
- 6 = 2 \* 3

### value(1, 5, 2, 2)

Clause 16, line 68:

?n = 0, ?reading = 5, ?part = 2, ?value = 2, ?most = 3, ?next = 1

- value(0, 5, 2, 2)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 3

### value(0, 5, 2, 2)

Clause 15, line 59:

?name = mixed, ?reading = 5, ?part = 2

- asked(mixed, 5)
- part(2)
- 2 \!= reading
- not fork(2)

### part(2)

Clause 8, line 27:

?what = times, ?left = 2, ?right = 3

- part(\[times, 2, 3\])

### part(\[times, 2, 3\])

Clause 8, line 27:

?what = plus, ?left = \[times, 2, 3\], ?right = \[times, reading, 4\]

- part(\[plus, \[times, 2, 3\], \[times, reading, 4\]\])

### part(\[plus, \[times, 2, 3\], \[times, reading, 4\]\])

Clause 7, line 23:

?name = mixed, ?formula = \[plus, \[times, 2, 3\], \[times, reading, 4\]\]

- formula(mixed, \[plus, \[times, 2, 3\], \[times, reading, 4\]\])

### value(1, 5, 3, 3)

Clause 16, line 68:

?n = 0, ?reading = 5, ?part = 3, ?value = 3, ?most = 3, ?next = 1

- value(0, 5, 3, 3)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 3

### value(0, 5, 3, 3)

Clause 15, line 59:

?name = mixed, ?reading = 5, ?part = 3

- asked(mixed, 5)
- part(3)
- 3 \!= reading
- not fork(3)

### part(3)

Clause 9, line 31:

?what = times, ?left = 2, ?right = 3

- part(\[times, 2, 3\])

### short(2, \[times, reading, 4\], \[times, reading, 4\])

Clause 22, line 116:

?n = 1, ?part = \[times, reading, 4\], ?shorter = \[times, reading, 4\], ?most = 3, ?next = 2

- short(1, \[times, reading, 4\], \[times, reading, 4\])
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3

### short(1, \[times, reading, 4\], \[times, reading, 4\])

Clause 21, line 106:

?n = 0, ?left = reading, ?a = reading, ?right = 4, ?b = 4, ?what = times, ?most = 3, ?next = 1

- short(0, reading, reading)
- short(0, 4, 4)
- part(\[times, reading, 4\])
- waits(\[times, reading, 4\])
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 3

### short(0, reading, reading)

Clause 20, line 102:

- part(reading)

### part(reading)

Clause 8, line 27:

?what = times, ?left = reading, ?right = 4

- part(\[times, reading, 4\])

### part(\[times, reading, 4\])

Clause 9, line 31:

?what = plus, ?left = \[times, 2, 3\], ?right = \[times, reading, 4\]

- part(\[plus, \[times, 2, 3\], \[times, reading, 4\]\])

### short(0, 4, 4)

Clause 19, line 97:

?reading = 5, ?part = 4, ?value = 4

- value(3, 5, 4, 4)
- not waits(4)

### value(3, 5, 4, 4)

Clause 16, line 68:

?n = 2, ?reading = 5, ?part = 4, ?value = 4, ?most = 3, ?next = 3

- value(2, 5, 4, 4)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3

### value(2, 5, 4, 4)

Clause 16, line 68:

?n = 1, ?reading = 5, ?part = 4, ?value = 4, ?most = 3, ?next = 2

- value(1, 5, 4, 4)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3

### value(1, 5, 4, 4)

Clause 16, line 68:

?n = 0, ?reading = 5, ?part = 4, ?value = 4, ?most = 3, ?next = 1

- value(0, 5, 4, 4)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 3

### value(0, 5, 4, 4)

Clause 15, line 59:

?name = mixed, ?reading = 5, ?part = 4

- asked(mixed, 5)
- part(4)
- 4 \!= reading
- not fork(4)

### part(4)

Clause 9, line 31:

?what = times, ?left = \[plus, 2, 3\], ?right = 4

- part(\[times, \[plus, 2, 3\], 4\])

### part(\[times, \[plus, 2, 3\], 4\])

Clause 7, line 23:

?name = constant, ?formula = \[times, \[plus, 2, 3\], 4\]

- formula(constant, \[times, \[plus, 2, 3\], 4\])

### waits(\[times, reading, 4\])

Clause 12, line 43:

?what = times, ?left = reading, ?right = 4

- part(\[times, reading, 4\])
- waits(reading)

### waits(reading)

Clause 11, line 39:

- part(reading)

### waits(\[plus, \[times, 2, 3\], \[times, reading, 4\]\])

Clause 13, line 48:

?what = plus, ?left = \[times, 2, 3\], ?right = \[times, reading, 4\]

- part(\[plus, \[times, 2, 3\], \[times, reading, 4\]\])
- waits(\[times, reading, 4\])

### question 1(constant, 20)

Clause 25, line 138:

?name = constant, ?shorter = 20

- folded(constant, 20)

### folded(constant, 20)

Clause 23, line 123:

?name = constant, ?formula = \[times, \[plus, 2, 3\], 4\], ?most = 3, ?shorter = 20

- formula(constant, \[times, \[plus, 2, 3\], 4\])
- levels(3)
- short(3, \[times, \[plus, 2, 3\], 4\], 20)

### short(3, \[times, \[plus, 2, 3\], 4\], 20)

Clause 22, line 116:

?n = 2, ?part = \[times, \[plus, 2, 3\], 4\], ?shorter = 20, ?most = 3, ?next = 3

- short(2, \[times, \[plus, 2, 3\], 4\], 20)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3

### short(2, \[times, \[plus, 2, 3\], 4\], 20)

Clause 22, line 116:

?n = 1, ?part = \[times, \[plus, 2, 3\], 4\], ?shorter = 20, ?most = 3, ?next = 2

- short(1, \[times, \[plus, 2, 3\], 4\], 20)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3

### short(1, \[times, \[plus, 2, 3\], 4\], 20)

Clause 22, line 116:

?n = 0, ?part = \[times, \[plus, 2, 3\], 4\], ?shorter = 20, ?most = 3, ?next = 1

- short(0, \[times, \[plus, 2, 3\], 4\], 20)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 3

### short(0, \[times, \[plus, 2, 3\], 4\], 20)

Clause 19, line 97:

?reading = 5, ?part = \[times, \[plus, 2, 3\], 4\], ?value = 20

- value(3, 5, \[times, \[plus, 2, 3\], 4\], 20)
- not waits(\[times, \[plus, 2, 3\], 4\])

### value(3, 5, \[times, \[plus, 2, 3\], 4\], 20)

Clause 16, line 68:

?n = 2, ?reading = 5, ?part = \[times, \[plus, 2, 3\], 4\], ?value = 20, ?most = 3, ?next = 3

- value(2, 5, \[times, \[plus, 2, 3\], 4\], 20)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3

### value(2, 5, \[times, \[plus, 2, 3\], 4\], 20)

Clause 18, line 85:

?n = 1, ?reading = 5, ?left = \[plus, 2, 3\], ?a = 5, ?right = 4, ?b = 4, ?most = 3, ?next = 2, ?value = 20

- value(1, 5, \[plus, 2, 3\], 5)
- value(1, 5, 4, 4)
- part(\[times, \[plus, 2, 3\], 4\])
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3
- ?a must be a number
- ?b must be a number
- 20 = 5 \* 4

### value(1, 5, \[plus, 2, 3\], 5)

Clause 17, line 75:

?n = 0, ?reading = 5, ?left = 2, ?a = 2, ?right = 3, ?b = 3, ?most = 3, ?next = 1, ?value = 5

- value(0, 5, 2, 2)
- value(0, 5, 3, 3)
- part(\[plus, 2, 3\])
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 3
- ?a must be a number
- ?b must be a number
- 5 = 2 + 3

### part(\[plus, 2, 3\])

Clause 8, line 27:

?what = times, ?left = \[plus, 2, 3\], ?right = 4

- part(\[times, \[plus, 2, 3\], 4\])

### short(1, reading, reading)

Clause 22, line 116:

?n = 0, ?part = reading, ?shorter = reading, ?most = 3, ?next = 1

- short(0, reading, reading)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 3

### short(0, \[plus, 2, 3\], 5)

Clause 19, line 97:

?reading = 5, ?part = \[plus, 2, 3\], ?value = 5

- value(3, 5, \[plus, 2, 3\], 5)
- not waits(\[plus, 2, 3\])

### value(3, 5, \[plus, 2, 3\], 5)

Clause 16, line 68:

?n = 2, ?reading = 5, ?part = \[plus, 2, 3\], ?value = 5, ?most = 3, ?next = 3

- value(2, 5, \[plus, 2, 3\], 5)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3

### value(2, 5, \[plus, 2, 3\], 5)

Clause 17, line 75:

?n = 1, ?reading = 5, ?left = 2, ?a = 2, ?right = 3, ?b = 3, ?most = 3, ?next = 2, ?value = 5

- value(1, 5, 2, 2)
- value(1, 5, 3, 3)
- part(\[plus, 2, 3\])
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3
- ?a must be a number
- ?b must be a number
- 5 = 2 + 3

### short(2, reading, reading)

Clause 22, line 116:

?n = 1, ?part = reading, ?shorter = reading, ?most = 3, ?next = 2

- short(1, reading, reading)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3

### short(1, \[plus, 2, 3\], 5)

Clause 22, line 116:

?n = 0, ?part = \[plus, 2, 3\], ?shorter = 5, ?most = 3, ?next = 1

- short(0, \[plus, 2, 3\], 5)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 3

### short(0, 3, 3)

Clause 19, line 97:

?reading = 5, ?part = 3, ?value = 3

- value(3, 5, 3, 3)
- not waits(3)

### value(3, 5, 3, 3)

Clause 16, line 68:

?n = 2, ?reading = 5, ?part = 3, ?value = 3, ?most = 3, ?next = 3

- value(2, 5, 3, 3)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3

### value(2, 5, 3, 3)

Clause 16, line 68:

?n = 1, ?reading = 5, ?part = 3, ?value = 3, ?most = 3, ?next = 2

- value(1, 5, 3, 3)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3

### short(0, 2, 2)

Clause 19, line 97:

?reading = 5, ?part = 2, ?value = 2

- value(3, 5, 2, 2)
- not waits(2)

### value(3, 5, 2, 2)

Clause 16, line 68:

?n = 2, ?reading = 5, ?part = 2, ?value = 2, ?most = 3, ?next = 3

- value(2, 5, 2, 2)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3

### value(2, 5, 2, 2)

Clause 16, line 68:

?n = 1, ?reading = 5, ?part = 2, ?value = 2, ?most = 3, ?next = 2

- value(1, 5, 2, 2)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3

### short(3, reading, reading)

Clause 22, line 116:

?n = 2, ?part = reading, ?shorter = reading, ?most = 3, ?next = 3

- short(2, reading, reading)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3

### short(2, \[plus, 2, 3\], 5)

Clause 22, line 116:

?n = 1, ?part = \[plus, 2, 3\], ?shorter = 5, ?most = 3, ?next = 2

- short(1, \[plus, 2, 3\], 5)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3

### short(1, 4, 4)

Clause 22, line 116:

?n = 0, ?part = 4, ?shorter = 4, ?most = 3, ?next = 1

- short(0, 4, 4)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 3

### short(1, 3, 3)

Clause 22, line 116:

?n = 0, ?part = 3, ?shorter = 3, ?most = 3, ?next = 1

- short(0, 3, 3)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 3

### short(1, 2, 2)

Clause 22, line 116:

?n = 0, ?part = 2, ?shorter = 2, ?most = 3, ?next = 1

- short(0, 2, 2)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 3

### short(2, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], \[plus, 6, \[times, reading, 4\]\])

Clause 21, line 106:

?n = 1, ?left = \[times, 2, 3\], ?a = 6, ?right = \[times, reading, 4\], ?b = \[times, reading, 4\], ?what = plus, ?most = 3, ?next = 2

- short(1, \[times, 2, 3\], 6)
- short(1, \[times, reading, 4\], \[times, reading, 4\])
- part(\[plus, \[times, 2, 3\], \[times, reading, 4\]\])
- waits(\[plus, \[times, 2, 3\], \[times, reading, 4\]\])
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3

### short(3, \[plus, 2, 3\], 5)

Clause 22, line 116:

?n = 2, ?part = \[plus, 2, 3\], ?shorter = 5, ?most = 3, ?next = 3

- short(2, \[plus, 2, 3\], 5)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3

### short(3, \[times, 2, 3\], 6)

Clause 22, line 116:

?n = 2, ?part = \[times, 2, 3\], ?shorter = 6, ?most = 3, ?next = 3

- short(2, \[times, 2, 3\], 6)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3

### short(2, 4, 4)

Clause 22, line 116:

?n = 1, ?part = 4, ?shorter = 4, ?most = 3, ?next = 2

- short(1, 4, 4)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3

### short(2, 3, 3)

Clause 22, line 116:

?n = 1, ?part = 3, ?shorter = 3, ?most = 3, ?next = 2

- short(1, 3, 3)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3

### short(2, 2, 2)

Clause 22, line 116:

?n = 1, ?part = 2, ?shorter = 2, ?most = 3, ?next = 2

- short(1, 2, 2)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3

### short(3, \[times, reading, 4\], \[times, reading, 4\])

Clause 22, line 116:

?n = 2, ?part = \[times, reading, 4\], ?shorter = \[times, reading, 4\], ?most = 3, ?next = 3

- short(2, \[times, reading, 4\], \[times, reading, 4\])
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3

### short(3, 4, 4)

Clause 22, line 116:

?n = 2, ?part = 4, ?shorter = 4, ?most = 3, ?next = 3

- short(2, 4, 4)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3

### short(3, 3, 3)

Clause 22, line 116:

?n = 2, ?part = 3, ?shorter = 3, ?most = 3, ?next = 3

- short(2, 3, 3)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3

### short(3, 2, 2)

Clause 22, line 116:

?n = 2, ?part = 2, ?shorter = 2, ?most = 3, ?next = 3

- short(2, 2, 2)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3

### value(0, 5, reading, 5)

Clause 14, line 55:

?name = mixed, ?reading = 5

- asked(mixed, 5)

### value(0, 9, reading, 9)

Clause 14, line 55:

?name = mixed, ?reading = 9

- asked(mixed, 9)

### value(0, 0, reading, 0)

Clause 14, line 55:

?name = constant, ?reading = 0

- asked(constant, 0)

### value(0, 9, 4, 4)

Clause 15, line 59:

?name = mixed, ?reading = 9, ?part = 4

- asked(mixed, 9)
- part(4)
- 4 \!= reading
- not fork(4)

### value(0, 9, 3, 3)

Clause 15, line 59:

?name = mixed, ?reading = 9, ?part = 3

- asked(mixed, 9)
- part(3)
- 3 \!= reading
- not fork(3)

### value(0, 9, 2, 2)

Clause 15, line 59:

?name = mixed, ?reading = 9, ?part = 2

- asked(mixed, 9)
- part(2)
- 2 \!= reading
- not fork(2)

### value(0, 0, 4, 4)

Clause 15, line 59:

?name = constant, ?reading = 0, ?part = 4

- asked(constant, 0)
- part(4)
- 4 \!= reading
- not fork(4)

### value(0, 0, 3, 3)

Clause 15, line 59:

?name = constant, ?reading = 0, ?part = 3

- asked(constant, 0)
- part(3)
- 3 \!= reading
- not fork(3)

### value(0, 0, 2, 2)

Clause 15, line 59:

?name = constant, ?reading = 0, ?part = 2

- asked(constant, 0)
- part(2)
- 2 \!= reading
- not fork(2)

### value(1, 5, reading, 5)

Clause 16, line 68:

?n = 0, ?reading = 5, ?part = reading, ?value = 5, ?most = 3, ?next = 1

- value(0, 5, reading, 5)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 3

### value(1, 9, reading, 9)

Clause 16, line 68:

?n = 0, ?reading = 9, ?part = reading, ?value = 9, ?most = 3, ?next = 1

- value(0, 9, reading, 9)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 3

### value(1, 0, reading, 0)

Clause 16, line 68:

?n = 0, ?reading = 0, ?part = reading, ?value = 0, ?most = 3, ?next = 1

- value(0, 0, reading, 0)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 3

### value(1, 9, 4, 4)

Clause 16, line 68:

?n = 0, ?reading = 9, ?part = 4, ?value = 4, ?most = 3, ?next = 1

- value(0, 9, 4, 4)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 3

### value(1, 9, 3, 3)

Clause 16, line 68:

?n = 0, ?reading = 9, ?part = 3, ?value = 3, ?most = 3, ?next = 1

- value(0, 9, 3, 3)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 3

### value(1, 9, 2, 2)

Clause 16, line 68:

?n = 0, ?reading = 9, ?part = 2, ?value = 2, ?most = 3, ?next = 1

- value(0, 9, 2, 2)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 3

### value(1, 0, 4, 4)

Clause 16, line 68:

?n = 0, ?reading = 0, ?part = 4, ?value = 4, ?most = 3, ?next = 1

- value(0, 0, 4, 4)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 3

### value(1, 0, 3, 3)

Clause 16, line 68:

?n = 0, ?reading = 0, ?part = 3, ?value = 3, ?most = 3, ?next = 1

- value(0, 0, 3, 3)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 3

### value(1, 0, 2, 2)

Clause 16, line 68:

?n = 0, ?reading = 0, ?part = 2, ?value = 2, ?most = 3, ?next = 1

- value(0, 0, 2, 2)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 3

### value(1, 9, \[plus, 2, 3\], 5)

Clause 17, line 75:

?n = 0, ?reading = 9, ?left = 2, ?a = 2, ?right = 3, ?b = 3, ?most = 3, ?next = 1, ?value = 5

- value(0, 9, 2, 2)
- value(0, 9, 3, 3)
- part(\[plus, 2, 3\])
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 3
- ?a must be a number
- ?b must be a number
- 5 = 2 + 3

### value(1, 0, \[plus, 2, 3\], 5)

Clause 17, line 75:

?n = 0, ?reading = 0, ?left = 2, ?a = 2, ?right = 3, ?b = 3, ?most = 3, ?next = 1, ?value = 5

- value(0, 0, 2, 2)
- value(0, 0, 3, 3)
- part(\[plus, 2, 3\])
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 3
- ?a must be a number
- ?b must be a number
- 5 = 2 + 3

### value(2, 9, \[plus, 2, 3\], 5)

Clause 17, line 75:

?n = 1, ?reading = 9, ?left = 2, ?a = 2, ?right = 3, ?b = 3, ?most = 3, ?next = 2, ?value = 5

- value(1, 9, 2, 2)
- value(1, 9, 3, 3)
- part(\[plus, 2, 3\])
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3
- ?a must be a number
- ?b must be a number
- 5 = 2 + 3

### value(2, 0, \[plus, 2, 3\], 5)

Clause 17, line 75:

?n = 1, ?reading = 0, ?left = 2, ?a = 2, ?right = 3, ?b = 3, ?most = 3, ?next = 2, ?value = 5

- value(1, 0, 2, 2)
- value(1, 0, 3, 3)
- part(\[plus, 2, 3\])
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3
- ?a must be a number
- ?b must be a number
- 5 = 2 + 3

### value(1, 5, \[times, reading, 4\], 20)

Clause 18, line 85:

?n = 0, ?reading = 5, ?left = reading, ?a = 5, ?right = 4, ?b = 4, ?most = 3, ?next = 1, ?value = 20

- value(0, 5, reading, 5)
- value(0, 5, 4, 4)
- part(\[times, reading, 4\])
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 3
- ?a must be a number
- ?b must be a number
- 20 = 5 \* 4

### value(1, 9, \[times, reading, 4\], 36)

Clause 18, line 85:

?n = 0, ?reading = 9, ?left = reading, ?a = 9, ?right = 4, ?b = 4, ?most = 3, ?next = 1, ?value = 36

- value(0, 9, reading, 9)
- value(0, 9, 4, 4)
- part(\[times, reading, 4\])
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 3
- ?a must be a number
- ?b must be a number
- 36 = 9 \* 4

### value(1, 0, \[times, reading, 4\], 0)

Clause 18, line 85:

?n = 0, ?reading = 0, ?left = reading, ?a = 0, ?right = 4, ?b = 4, ?most = 3, ?next = 1, ?value = 0

- value(0, 0, reading, 0)
- value(0, 0, 4, 4)
- part(\[times, reading, 4\])
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 3
- ?a must be a number
- ?b must be a number
- 0 = 0 \* 4

### value(1, 5, \[times, 2, 3\], 6)

Clause 18, line 85:

?n = 0, ?reading = 5, ?left = 2, ?a = 2, ?right = 3, ?b = 3, ?most = 3, ?next = 1, ?value = 6

- value(0, 5, 2, 2)
- value(0, 5, 3, 3)
- part(\[times, 2, 3\])
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 3
- ?a must be a number
- ?b must be a number
- 6 = 2 \* 3

### value(1, 9, \[times, 2, 3\], 6)

Clause 18, line 85:

?n = 0, ?reading = 9, ?left = 2, ?a = 2, ?right = 3, ?b = 3, ?most = 3, ?next = 1, ?value = 6

- value(0, 9, 2, 2)
- value(0, 9, 3, 3)
- part(\[times, 2, 3\])
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 3
- ?a must be a number
- ?b must be a number
- 6 = 2 \* 3

### value(1, 0, \[times, 2, 3\], 6)

Clause 18, line 85:

?n = 0, ?reading = 0, ?left = 2, ?a = 2, ?right = 3, ?b = 3, ?most = 3, ?next = 1, ?value = 6

- value(0, 0, 2, 2)
- value(0, 0, 3, 3)
- part(\[times, 2, 3\])
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 3
- ?a must be a number
- ?b must be a number
- 6 = 2 \* 3

### value(2, 5, \[times, reading, 4\], 20)

Clause 18, line 85:

?n = 1, ?reading = 5, ?left = reading, ?a = 5, ?right = 4, ?b = 4, ?most = 3, ?next = 2, ?value = 20

- value(1, 5, reading, 5)
- value(1, 5, 4, 4)
- part(\[times, reading, 4\])
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3
- ?a must be a number
- ?b must be a number
- 20 = 5 \* 4

### value(2, 9, \[times, reading, 4\], 36)

Clause 18, line 85:

?n = 1, ?reading = 9, ?left = reading, ?a = 9, ?right = 4, ?b = 4, ?most = 3, ?next = 2, ?value = 36

- value(1, 9, reading, 9)
- value(1, 9, 4, 4)
- part(\[times, reading, 4\])
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3
- ?a must be a number
- ?b must be a number
- 36 = 9 \* 4

### value(2, 0, \[times, reading, 4\], 0)

Clause 18, line 85:

?n = 1, ?reading = 0, ?left = reading, ?a = 0, ?right = 4, ?b = 4, ?most = 3, ?next = 2, ?value = 0

- value(1, 0, reading, 0)
- value(1, 0, 4, 4)
- part(\[times, reading, 4\])
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3
- ?a must be a number
- ?b must be a number
- 0 = 0 \* 4

### value(2, 9, \[times, 2, 3\], 6)

Clause 18, line 85:

?n = 1, ?reading = 9, ?left = 2, ?a = 2, ?right = 3, ?b = 3, ?most = 3, ?next = 2, ?value = 6

- value(1, 9, 2, 2)
- value(1, 9, 3, 3)
- part(\[times, 2, 3\])
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3
- ?a must be a number
- ?b must be a number
- 6 = 2 \* 3

### value(2, 0, \[times, 2, 3\], 6)

Clause 18, line 85:

?n = 1, ?reading = 0, ?left = 2, ?a = 2, ?right = 3, ?b = 3, ?most = 3, ?next = 2, ?value = 6

- value(1, 0, 2, 2)
- value(1, 0, 3, 3)
- part(\[times, 2, 3\])
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3
- ?a must be a number
- ?b must be a number
- 6 = 2 \* 3

### value(2, 9, \[times, \[plus, 2, 3\], 4\], 20)

Clause 18, line 85:

?n = 1, ?reading = 9, ?left = \[plus, 2, 3\], ?a = 5, ?right = 4, ?b = 4, ?most = 3, ?next = 2, ?value = 20

- value(1, 9, \[plus, 2, 3\], 5)
- value(1, 9, 4, 4)
- part(\[times, \[plus, 2, 3\], 4\])
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3
- ?a must be a number
- ?b must be a number
- 20 = 5 \* 4

### value(2, 0, \[times, \[plus, 2, 3\], 4\], 20)

Clause 18, line 85:

?n = 1, ?reading = 0, ?left = \[plus, 2, 3\], ?a = 5, ?right = 4, ?b = 4, ?most = 3, ?next = 2, ?value = 20

- value(1, 0, \[plus, 2, 3\], 5)
- value(1, 0, 4, 4)
- part(\[times, \[plus, 2, 3\], 4\])
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3
- ?a must be a number
- ?b must be a number
- 20 = 5 \* 4

### value(2, 5, reading, 5)

Clause 16, line 68:

?n = 1, ?reading = 5, ?part = reading, ?value = 5, ?most = 3, ?next = 2

- value(1, 5, reading, 5)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3

### value(2, 9, reading, 9)

Clause 16, line 68:

?n = 1, ?reading = 9, ?part = reading, ?value = 9, ?most = 3, ?next = 2

- value(1, 9, reading, 9)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3

### value(2, 0, reading, 0)

Clause 16, line 68:

?n = 1, ?reading = 0, ?part = reading, ?value = 0, ?most = 3, ?next = 2

- value(1, 0, reading, 0)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3

### value(2, 9, 4, 4)

Clause 16, line 68:

?n = 1, ?reading = 9, ?part = 4, ?value = 4, ?most = 3, ?next = 2

- value(1, 9, 4, 4)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3

### value(2, 9, 3, 3)

Clause 16, line 68:

?n = 1, ?reading = 9, ?part = 3, ?value = 3, ?most = 3, ?next = 2

- value(1, 9, 3, 3)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3

### value(2, 9, 2, 2)

Clause 16, line 68:

?n = 1, ?reading = 9, ?part = 2, ?value = 2, ?most = 3, ?next = 2

- value(1, 9, 2, 2)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3

### value(2, 0, 4, 4)

Clause 16, line 68:

?n = 1, ?reading = 0, ?part = 4, ?value = 4, ?most = 3, ?next = 2

- value(1, 0, 4, 4)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3

### value(2, 0, 3, 3)

Clause 16, line 68:

?n = 1, ?reading = 0, ?part = 3, ?value = 3, ?most = 3, ?next = 2

- value(1, 0, 3, 3)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3

### value(2, 0, 2, 2)

Clause 16, line 68:

?n = 1, ?reading = 0, ?part = 2, ?value = 2, ?most = 3, ?next = 2

- value(1, 0, 2, 2)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3

### value(3, 9, \[plus, 2, 3\], 5)

Clause 16, line 68:

?n = 2, ?reading = 9, ?part = \[plus, 2, 3\], ?value = 5, ?most = 3, ?next = 3

- value(2, 9, \[plus, 2, 3\], 5)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3

### value(3, 0, \[plus, 2, 3\], 5)

Clause 16, line 68:

?n = 2, ?reading = 0, ?part = \[plus, 2, 3\], ?value = 5, ?most = 3, ?next = 3

- value(2, 0, \[plus, 2, 3\], 5)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3

### value(3, 5, \[times, reading, 4\], 20)

Clause 16, line 68:

?n = 2, ?reading = 5, ?part = \[times, reading, 4\], ?value = 20, ?most = 3, ?next = 3

- value(2, 5, \[times, reading, 4\], 20)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3

### value(3, 9, \[times, reading, 4\], 36)

Clause 16, line 68:

?n = 2, ?reading = 9, ?part = \[times, reading, 4\], ?value = 36, ?most = 3, ?next = 3

- value(2, 9, \[times, reading, 4\], 36)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3

### value(3, 0, \[times, reading, 4\], 0)

Clause 16, line 68:

?n = 2, ?reading = 0, ?part = \[times, reading, 4\], ?value = 0, ?most = 3, ?next = 3

- value(2, 0, \[times, reading, 4\], 0)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3

### value(3, 9, \[times, 2, 3\], 6)

Clause 16, line 68:

?n = 2, ?reading = 9, ?part = \[times, 2, 3\], ?value = 6, ?most = 3, ?next = 3

- value(2, 9, \[times, 2, 3\], 6)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3

### value(3, 0, \[times, 2, 3\], 6)

Clause 16, line 68:

?n = 2, ?reading = 0, ?part = \[times, 2, 3\], ?value = 6, ?most = 3, ?next = 3

- value(2, 0, \[times, 2, 3\], 6)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3

### value(3, 9, \[times, \[plus, 2, 3\], 4\], 20)

Clause 16, line 68:

?n = 2, ?reading = 9, ?part = \[times, \[plus, 2, 3\], 4\], ?value = 20, ?most = 3, ?next = 3

- value(2, 9, \[times, \[plus, 2, 3\], 4\], 20)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3

### value(3, 0, \[times, \[plus, 2, 3\], 4\], 20)

Clause 16, line 68:

?n = 2, ?reading = 0, ?part = \[times, \[plus, 2, 3\], 4\], ?value = 20, ?most = 3, ?next = 3

- value(2, 0, \[times, \[plus, 2, 3\], 4\], 20)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3

### value(2, 5, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], 26)

Clause 17, line 75:

?n = 1, ?reading = 5, ?left = \[times, 2, 3\], ?a = 6, ?right = \[times, reading, 4\], ?b = 20, ?most = 3, ?next = 2, ?value = 26

- value(1, 5, \[times, 2, 3\], 6)
- value(1, 5, \[times, reading, 4\], 20)
- part(\[plus, \[times, 2, 3\], \[times, reading, 4\]\])
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3
- ?a must be a number
- ?b must be a number
- 26 = 6 + 20

### value(2, 9, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], 42)

Clause 17, line 75:

?n = 1, ?reading = 9, ?left = \[times, 2, 3\], ?a = 6, ?right = \[times, reading, 4\], ?b = 36, ?most = 3, ?next = 2, ?value = 42

- value(1, 9, \[times, 2, 3\], 6)
- value(1, 9, \[times, reading, 4\], 36)
- part(\[plus, \[times, 2, 3\], \[times, reading, 4\]\])
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3
- ?a must be a number
- ?b must be a number
- 42 = 6 + 36

### value(2, 0, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], 6)

Clause 17, line 75:

?n = 1, ?reading = 0, ?left = \[times, 2, 3\], ?a = 6, ?right = \[times, reading, 4\], ?b = 0, ?most = 3, ?next = 2, ?value = 6

- value(1, 0, \[times, 2, 3\], 6)
- value(1, 0, \[times, reading, 4\], 0)
- part(\[plus, \[times, 2, 3\], \[times, reading, 4\]\])
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3
- ?a must be a number
- ?b must be a number
- 6 = 6 + 0

### value(3, 5, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], 26)

Clause 17, line 75:

?n = 2, ?reading = 5, ?left = \[times, 2, 3\], ?a = 6, ?right = \[times, reading, 4\], ?b = 20, ?most = 3, ?next = 3, ?value = 26

- value(2, 5, \[times, 2, 3\], 6)
- value(2, 5, \[times, reading, 4\], 20)
- part(\[plus, \[times, 2, 3\], \[times, reading, 4\]\])
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3
- ?a must be a number
- ?b must be a number
- 26 = 6 + 20

### value(3, 9, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], 42)

Clause 17, line 75:

?n = 2, ?reading = 9, ?left = \[times, 2, 3\], ?a = 6, ?right = \[times, reading, 4\], ?b = 36, ?most = 3, ?next = 3, ?value = 42

- value(2, 9, \[times, 2, 3\], 6)
- value(2, 9, \[times, reading, 4\], 36)
- part(\[plus, \[times, 2, 3\], \[times, reading, 4\]\])
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3
- ?a must be a number
- ?b must be a number
- 42 = 6 + 36

### value(3, 0, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], 6)

Clause 17, line 75:

?n = 2, ?reading = 0, ?left = \[times, 2, 3\], ?a = 6, ?right = \[times, reading, 4\], ?b = 0, ?most = 3, ?next = 3, ?value = 6

- value(2, 0, \[times, 2, 3\], 6)
- value(2, 0, \[times, reading, 4\], 0)
- part(\[plus, \[times, 2, 3\], \[times, reading, 4\]\])
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3
- ?a must be a number
- ?b must be a number
- 6 = 6 + 0

### value(3, 5, reading, 5)

Clause 16, line 68:

?n = 2, ?reading = 5, ?part = reading, ?value = 5, ?most = 3, ?next = 3

- value(2, 5, reading, 5)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3

### value(3, 9, reading, 9)

Clause 16, line 68:

?n = 2, ?reading = 9, ?part = reading, ?value = 9, ?most = 3, ?next = 3

- value(2, 9, reading, 9)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3

### value(3, 0, reading, 0)

Clause 16, line 68:

?n = 2, ?reading = 0, ?part = reading, ?value = 0, ?most = 3, ?next = 3

- value(2, 0, reading, 0)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3

### value(3, 9, 4, 4)

Clause 16, line 68:

?n = 2, ?reading = 9, ?part = 4, ?value = 4, ?most = 3, ?next = 3

- value(2, 9, 4, 4)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3

### value(3, 9, 3, 3)

Clause 16, line 68:

?n = 2, ?reading = 9, ?part = 3, ?value = 3, ?most = 3, ?next = 3

- value(2, 9, 3, 3)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3

### value(3, 9, 2, 2)

Clause 16, line 68:

?n = 2, ?reading = 9, ?part = 2, ?value = 2, ?most = 3, ?next = 3

- value(2, 9, 2, 2)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3

### value(3, 0, 4, 4)

Clause 16, line 68:

?n = 2, ?reading = 0, ?part = 4, ?value = 4, ?most = 3, ?next = 3

- value(2, 0, 4, 4)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3

### value(3, 0, 3, 3)

Clause 16, line 68:

?n = 2, ?reading = 0, ?part = 3, ?value = 3, ?most = 3, ?next = 3

- value(2, 0, 3, 3)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3

### value(3, 0, 2, 2)

Clause 16, line 68:

?n = 2, ?reading = 0, ?part = 2, ?value = 2, ?most = 3, ?next = 3

- value(2, 0, 2, 2)
- levels(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3

### fork(\[plus, \[times, 2, 3\], \[times, reading, 4\]\])

Clause 10, line 35:

?what = plus, ?left = \[times, 2, 3\], ?right = \[times, reading, 4\]

- part(\[plus, \[times, 2, 3\], \[times, reading, 4\]\])

### fork(\[times, \[plus, 2, 3\], 4\])

Clause 10, line 35:

?what = times, ?left = \[plus, 2, 3\], ?right = 4

- part(\[times, \[plus, 2, 3\], 4\])

### fork(\[times, 2, 3\])

Clause 10, line 35:

?what = times, ?left = 2, ?right = 3

- part(\[times, 2, 3\])

### fork(\[plus, 2, 3\])

Clause 10, line 35:

?what = plus, ?left = 2, ?right = 3

- part(\[plus, 2, 3\])

### fork(\[times, reading, 4\])

Clause 10, line 35:

?what = times, ?left = reading, ?right = 4

- part(\[times, reading, 4\])

### question 2(mixed, 5, 26)

Clause 27, line 139:

?name = mixed, ?reading = 5, ?value = 26

- result(mixed, 5, 26)

### result(mixed, 5, 26)

Clause 24, line 129:

?name = mixed, ?reading = 5, ?formula = \[plus, \[times, 2, 3\], \[times, reading, 4\]\], ?most = 3, ?value = 26

- asked(mixed, 5)
- formula(mixed, \[plus, \[times, 2, 3\], \[times, reading, 4\]\])
- levels(3)
- value(3, 5, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], 26)

### question 2(mixed, 9, 42)

Clause 27, line 139:

?name = mixed, ?reading = 9, ?value = 42

- result(mixed, 9, 42)

### result(mixed, 9, 42)

Clause 24, line 129:

?name = mixed, ?reading = 9, ?formula = \[plus, \[times, 2, 3\], \[times, reading, 4\]\], ?most = 3, ?value = 42

- asked(mixed, 9)
- formula(mixed, \[plus, \[times, 2, 3\], \[times, reading, 4\]\])
- levels(3)
- value(3, 9, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], 42)

### question 2(constant, 0, 20)

Clause 27, line 139:

?name = constant, ?reading = 0, ?value = 20

- result(constant, 0, 20)

### result(constant, 0, 20)

Clause 24, line 129:

?name = constant, ?reading = 0, ?formula = \[times, \[plus, 2, 3\], 4\], ?most = 3, ?value = 20

- asked(constant, 0)
- formula(constant, \[times, \[plus, 2, 3\], 4\])
- levels(3)
- value(3, 0, \[times, \[plus, 2, 3\], 4\], 20)

### check 1 holds(5, 26)

Clause 29, line 145:

?reading = 5, ?value = 26, ?a = 6, ?b = 4

- result(mixed, 5, 26)
- asked(mixed, 5)
- folded(mixed, \[plus, 6, \[times, reading, 4\]\])
- ?value must be a number
- ?a must be a number
- ?reading must be a number
- ?b must be a number
- 26 = 6 + 5 \* 4

### check 1 holds(9, 42)

Clause 29, line 145:

?reading = 9, ?value = 42, ?a = 6, ?b = 4

- result(mixed, 9, 42)
- asked(mixed, 9)
- folded(mixed, \[plus, 6, \[times, reading, 4\]\])
- ?value must be a number
- ?a must be a number
- ?reading must be a number
- ?b must be a number
- 42 = 6 + 9 \* 4

### check 2 holds(0, 20)

Clause 33, line 151:

?reading = 0, ?value = 20

- result(constant, 0, 20)
- asked(constant, 0)
- folded(constant, 20)

## Derived facts

### question 1(?A, ?B)

- question 1(mixed, \[plus, 6, \[times, reading, 4\]\])
- question 1(constant, 20)

### folded(?A, ?B)

- folded(mixed, \[plus, 6, \[times, reading, 4\]\])
- folded(constant, 20)

### short(?A, ?B, ?C)

- short(0, reading, reading)
- short(1, reading, reading)
- short(0, \[plus, 2, 3\], 5)
- short(0, \[times, 2, 3\], 6)
- short(0, \[times, \[plus, 2, 3\], 4\], 20)
- short(2, reading, reading)
- short(1, \[plus, 2, 3\], 5)
- short(1, \[times, 2, 3\], 6)
- short(1, \[times, \[plus, 2, 3\], 4\], 20)
- short(0, 4, 4)
- short(0, 3, 3)
- short(0, 2, 2)
- short(1, \[times, reading, 4\], \[times, reading, 4\])
- short(3, reading, reading)
- short(2, \[plus, 2, 3\], 5)
- short(2, \[times, 2, 3\], 6)
- short(2, \[times, \[plus, 2, 3\], 4\], 20)
- short(1, 4, 4)
- short(1, 3, 3)
- short(1, 2, 2)
- short(2, \[times, reading, 4\], \[times, reading, 4\])
- short(2, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], \[plus, 6, \[times, reading, 4\]\])
- short(3, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], \[plus, 6, \[times, reading, 4\]\])
- short(3, \[plus, 2, 3\], 5)
- short(3, \[times, 2, 3\], 6)
- short(3, \[times, \[plus, 2, 3\], 4\], 20)
- short(2, 4, 4)
- short(2, 3, 3)
- short(2, 2, 2)
- short(3, \[times, reading, 4\], \[times, reading, 4\])
- short(3, 4, 4)
- short(3, 3, 3)
- short(3, 2, 2)

### value(?A, ?B, ?C, ?D)

- value(0, 5, reading, 5)
- value(0, 9, reading, 9)
- value(0, 0, reading, 0)
- value(0, 5, 4, 4)
- value(0, 5, 3, 3)
- value(0, 5, 2, 2)
- value(0, 9, 4, 4)
- value(0, 9, 3, 3)
- value(0, 9, 2, 2)
- value(0, 0, 4, 4)
- value(0, 0, 3, 3)
- value(0, 0, 2, 2)
- value(1, 5, reading, 5)
- value(1, 9, reading, 9)
- value(1, 0, reading, 0)
- value(1, 5, 4, 4)
- value(1, 5, 3, 3)
- value(1, 5, 2, 2)
- value(1, 9, 4, 4)
- value(1, 9, 3, 3)
- value(1, 9, 2, 2)
- value(1, 0, 4, 4)
- value(1, 0, 3, 3)
- value(1, 0, 2, 2)
- value(1, 5, \[plus, 2, 3\], 5)
- value(1, 9, \[plus, 2, 3\], 5)
- value(1, 0, \[plus, 2, 3\], 5)
- value(2, 5, \[plus, 2, 3\], 5)
- value(2, 9, \[plus, 2, 3\], 5)
- value(2, 0, \[plus, 2, 3\], 5)
- value(1, 5, \[times, reading, 4\], 20)
- value(1, 9, \[times, reading, 4\], 36)
- value(1, 0, \[times, reading, 4\], 0)
- value(1, 5, \[times, 2, 3\], 6)
- value(1, 9, \[times, 2, 3\], 6)
- value(1, 0, \[times, 2, 3\], 6)
- value(2, 5, \[times, reading, 4\], 20)
- value(2, 9, \[times, reading, 4\], 36)
- value(2, 0, \[times, reading, 4\], 0)
- value(2, 5, \[times, 2, 3\], 6)
- value(2, 9, \[times, 2, 3\], 6)
- value(2, 0, \[times, 2, 3\], 6)
- value(2, 5, \[times, \[plus, 2, 3\], 4\], 20)
- value(2, 9, \[times, \[plus, 2, 3\], 4\], 20)
- value(2, 0, \[times, \[plus, 2, 3\], 4\], 20)
- value(2, 5, reading, 5)
- value(2, 9, reading, 9)
- value(2, 0, reading, 0)
- value(2, 5, 4, 4)
- value(2, 5, 3, 3)
- value(2, 5, 2, 2)
- value(2, 9, 4, 4)
- value(2, 9, 3, 3)
- value(2, 9, 2, 2)
- value(2, 0, 4, 4)
- value(2, 0, 3, 3)
- value(2, 0, 2, 2)
- value(3, 5, \[plus, 2, 3\], 5)
- value(3, 9, \[plus, 2, 3\], 5)
- value(3, 0, \[plus, 2, 3\], 5)
- value(3, 5, \[times, reading, 4\], 20)
- value(3, 9, \[times, reading, 4\], 36)
- value(3, 0, \[times, reading, 4\], 0)
- value(3, 5, \[times, 2, 3\], 6)
- value(3, 9, \[times, 2, 3\], 6)
- value(3, 0, \[times, 2, 3\], 6)
- value(3, 5, \[times, \[plus, 2, 3\], 4\], 20)
- value(3, 9, \[times, \[plus, 2, 3\], 4\], 20)
- value(3, 0, \[times, \[plus, 2, 3\], 4\], 20)
- value(2, 5, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], 26)
- value(2, 9, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], 42)
- value(2, 0, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], 6)
- value(3, 5, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], 26)
- value(3, 9, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], 42)
- value(3, 0, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], 6)
- value(3, 5, reading, 5)
- value(3, 9, reading, 9)
- value(3, 0, reading, 0)
- value(3, 5, 4, 4)
- value(3, 5, 3, 3)
- value(3, 5, 2, 2)
- value(3, 9, 4, 4)
- value(3, 9, 3, 3)
- value(3, 9, 2, 2)
- value(3, 0, 4, 4)
- value(3, 0, 3, 3)
- value(3, 0, 2, 2)

### waits(?A)

- waits(reading)
- waits(\[times, reading, 4\])
- waits(\[plus, \[times, 2, 3\], \[times, reading, 4\]\])

### part(?A)

- part(\[plus, \[times, 2, 3\], \[times, reading, 4\]\])
- part(\[times, \[plus, 2, 3\], 4\])
- part(\[times, 2, 3\])
- part(\[plus, 2, 3\])
- part(\[times, reading, 4\])
- part(4)
- part(3)
- part(2)
- part(reading)

### fork(?A)

- fork(\[plus, \[times, 2, 3\], \[times, reading, 4\]\])
- fork(\[times, \[plus, 2, 3\], 4\])
- fork(\[times, 2, 3\])
- fork(\[plus, 2, 3\])
- fork(\[times, reading, 4\])

### question 2(?A, ?B, ?C)

- question 2(mixed, 5, 26)
- question 2(mixed, 9, 42)
- question 2(constant, 0, 20)

### result(?A, ?B, ?C)

- result(mixed, 5, 26)
- result(mixed, 9, 42)
- result(constant, 0, 20)

### check 1 holds(?A, ?B)

- check 1 holds(5, 26)
- check 1 holds(9, 42)

### check 1 fails(?A, ?B)

No answers.

### check 2 holds(?A, ?B)

- check 2 holds(0, 20)

### check 2 fails(?A, ?B)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(mixed, \[plus, 6, \[times, reading, 4\]\])
- question 1(constant, 20)

### folded(?C, ?D)

- folded(mixed, \[plus, 6, \[times, reading, 4\]\])
- folded(constant, 20)

### short(3, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], ?E)

- short(3, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], \[plus, 6, \[times, reading, 4\]\])

### short(3, \[times, \[plus, 2, 3\], 4\], ?E)

- short(3, \[times, \[plus, 2, 3\], 4\], 20)

### value(3, ?F, ?G, ?H)

- value(3, 5, \[plus, 2, 3\], 5)
- value(3, 9, \[plus, 2, 3\], 5)
- value(3, 0, \[plus, 2, 3\], 5)
- value(3, 5, \[times, reading, 4\], 20)
- value(3, 9, \[times, reading, 4\], 36)
- value(3, 0, \[times, reading, 4\], 0)
- value(3, 5, \[times, 2, 3\], 6)
- value(3, 9, \[times, 2, 3\], 6)
- value(3, 0, \[times, 2, 3\], 6)
- value(3, 5, \[times, \[plus, 2, 3\], 4\], 20)
- value(3, 9, \[times, \[plus, 2, 3\], 4\], 20)
- value(3, 0, \[times, \[plus, 2, 3\], 4\], 20)
- value(3, 5, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], 26)
- value(3, 9, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], 42)
- value(3, 0, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], 6)
- value(3, 5, reading, 5)
- value(3, 9, reading, 9)
- value(3, 0, reading, 0)
- value(3, 5, 4, 4)
- value(3, 5, 3, 3)
- value(3, 5, 2, 2)
- value(3, 9, 4, 4)
- value(3, 9, 3, 3)
- value(3, 9, 2, 2)
- value(3, 0, 4, 4)
- value(3, 0, 3, 3)
- value(3, 0, 2, 2)

### waits(\[plus, 2, 3\])

No.

### waits(\[times, reading, 4\])

Yes.

### waits(\[times, 2, 3\])

No.

### waits(\[times, \[plus, 2, 3\], 4\])

No.

### waits(\[plus, \[times, 2, 3\], \[times, reading, 4\]\])

Yes.

### waits(reading)

Yes.

### waits(4)

No.

### waits(3)

No.

### waits(2)

No.

### part(reading)

Yes.

### short(?I, ?J, ?K)

- short(0, reading, reading)
- short(1, reading, reading)
- short(0, \[plus, 2, 3\], 5)
- short(0, \[times, 2, 3\], 6)
- short(0, \[times, \[plus, 2, 3\], 4\], 20)
- short(2, reading, reading)
- short(1, \[plus, 2, 3\], 5)
- short(1, \[times, 2, 3\], 6)
- short(1, \[times, \[plus, 2, 3\], 4\], 20)
- short(0, 4, 4)
- short(0, 3, 3)
- short(0, 2, 2)
- short(1, \[times, reading, 4\], \[times, reading, 4\])
- short(3, reading, reading)
- short(2, \[plus, 2, 3\], 5)
- short(2, \[times, 2, 3\], 6)
- short(2, \[times, \[plus, 2, 3\], 4\], 20)
- short(1, 4, 4)
- short(1, 3, 3)
- short(1, 2, 2)
- short(2, \[times, reading, 4\], \[times, reading, 4\])
- short(2, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], \[plus, 6, \[times, reading, 4\]\])
- short(3, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], \[plus, 6, \[times, reading, 4\]\])
- short(3, \[plus, 2, 3\], 5)
- short(3, \[times, 2, 3\], 6)
- short(3, \[times, \[plus, 2, 3\], 4\], 20)
- short(2, 4, 4)
- short(2, 3, 3)
- short(2, 2, 2)
- short(3, \[times, reading, 4\], \[times, reading, 4\])
- short(3, 4, 4)
- short(3, 3, 3)
- short(3, 2, 2)

### short(0, ?L, ?M)

- short(0, reading, reading)
- short(0, \[plus, 2, 3\], 5)
- short(0, \[times, 2, 3\], 6)
- short(0, \[times, \[plus, 2, 3\], 4\], 20)
- short(0, 4, 4)
- short(0, 3, 3)
- short(0, 2, 2)

### part(\[?N, reading, reading\])

No answers.

### part(\[?N, reading, \[plus, 2, 3\]\])

No answers.

### part(\[?N, reading, \[times, 2, 3\]\])

No answers.

### part(\[?N, reading, \[times, \[plus, 2, 3\], 4\]\])

No answers.

### part(\[?N, reading, 4\])

- part(\[times, reading, 4\])

### part(\[?N, reading, 3\])

No answers.

### part(\[?N, reading, 2\])

No answers.

### short(1, ?L, ?M)

- short(1, reading, reading)
- short(1, \[plus, 2, 3\], 5)
- short(1, \[times, 2, 3\], 6)
- short(1, \[times, \[plus, 2, 3\], 4\], 20)
- short(1, \[times, reading, 4\], \[times, reading, 4\])
- short(1, 4, 4)
- short(1, 3, 3)
- short(1, 2, 2)

### part(\[?N, reading, \[times, reading, 4\]\])

No answers.

### part(\[?N, \[plus, 2, 3\], reading\])

No answers.

### part(\[?N, \[plus, 2, 3\], \[plus, 2, 3\]\])

No answers.

### part(\[?N, \[plus, 2, 3\], \[times, 2, 3\]\])

No answers.

### part(\[?N, \[plus, 2, 3\], \[times, \[plus, 2, 3\], 4\]\])

No answers.

### part(\[?N, \[plus, 2, 3\], 4\])

- part(\[times, \[plus, 2, 3\], 4\])

### part(\[?N, \[plus, 2, 3\], 3\])

No answers.

### part(\[?N, \[plus, 2, 3\], 2\])

No answers.

### part(\[?N, \[times, 2, 3\], reading\])

No answers.

### part(\[?N, \[times, 2, 3\], \[plus, 2, 3\]\])

No answers.

### part(\[?N, \[times, 2, 3\], \[times, 2, 3\]\])

No answers.

### part(\[?N, \[times, 2, 3\], \[times, \[plus, 2, 3\], 4\]\])

No answers.

### part(\[?N, \[times, 2, 3\], 4\])

No answers.

### part(\[?N, \[times, 2, 3\], 3\])

No answers.

### part(\[?N, \[times, 2, 3\], 2\])

No answers.

### part(\[?N, \[times, \[plus, 2, 3\], 4\], reading\])

No answers.

### part(\[?N, \[times, \[plus, 2, 3\], 4\], \[plus, 2, 3\]\])

No answers.

### part(\[?N, \[times, \[plus, 2, 3\], 4\], \[times, 2, 3\]\])

No answers.

### part(\[?N, \[times, \[plus, 2, 3\], 4\], \[times, \[plus, 2, 3\], 4\]\])

No answers.

### part(\[?N, \[times, \[plus, 2, 3\], 4\], 4\])

No answers.

### part(\[?N, \[times, \[plus, 2, 3\], 4\], 3\])

No answers.

### part(\[?N, \[times, \[plus, 2, 3\], 4\], 2\])

No answers.

### short(2, ?L, ?M)

- short(2, reading, reading)
- short(2, \[plus, 2, 3\], 5)
- short(2, \[times, 2, 3\], 6)
- short(2, \[times, \[plus, 2, 3\], 4\], 20)
- short(2, \[times, reading, 4\], \[times, reading, 4\])
- short(2, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], \[plus, 6, \[times, reading, 4\]\])
- short(2, 4, 4)
- short(2, 3, 3)
- short(2, 2, 2)

### part(\[?N, reading, \[plus, \[times, 2, 3\], \[times, reading, 4\]\]\])

No answers.

### part(\[?N, \[plus, 2, 3\], \[times, reading, 4\]\])

No answers.

### part(\[?N, \[times, 2, 3\], \[times, reading, 4\]\])

- part(\[plus, \[times, 2, 3\], \[times, reading, 4\]\])

### part(\[?N, \[times, \[plus, 2, 3\], 4\], \[times, reading, 4\]\])

No answers.

### part(\[?N, 4, reading\])

No answers.

### part(\[?N, 4, \[plus, 2, 3\]\])

No answers.

### part(\[?N, 4, \[times, 2, 3\]\])

No answers.

### part(\[?N, 4, \[times, \[plus, 2, 3\], 4\]\])

No answers.

### part(\[?N, 4, 4\])

No answers.

### part(\[?N, 4, 3\])

No answers.

### part(\[?N, 4, 2\])

No answers.

### part(\[?N, 3, reading\])

No answers.

### part(\[?N, 3, \[plus, 2, 3\]\])

No answers.

### part(\[?N, 3, \[times, 2, 3\]\])

No answers.

### part(\[?N, 3, \[times, \[plus, 2, 3\], 4\]\])

No answers.

### part(\[?N, 3, 4\])

No answers.

### part(\[?N, 3, 3\])

No answers.

### part(\[?N, 3, 2\])

No answers.

### part(\[?N, 2, reading\])

No answers.

### part(\[?N, 2, \[plus, 2, 3\]\])

No answers.

### part(\[?N, 2, \[times, 2, 3\]\])

No answers.

### part(\[?N, 2, \[times, \[plus, 2, 3\], 4\]\])

No answers.

### part(\[?N, 2, 4\])

No answers.

### part(\[?N, 2, 3\])

- part(\[times, 2, 3\])
- part(\[plus, 2, 3\])

### part(\[?N, 2, 2\])

No answers.

### part(\[?N, \[times, reading, 4\], reading\])

No answers.

### part(\[?N, \[times, reading, 4\], \[plus, 2, 3\]\])

No answers.

### part(\[?N, \[times, reading, 4\], \[times, 2, 3\]\])

No answers.

### part(\[?N, \[times, reading, 4\], \[times, \[plus, 2, 3\], 4\]\])

No answers.

### part(\[?N, \[times, reading, 4\], \[times, reading, 4\]\])

No answers.

### part(\[?N, \[times, reading, 4\], 4\])

No answers.

### part(\[?N, \[times, reading, 4\], 3\])

No answers.

### part(\[?N, \[times, reading, 4\], 2\])

No answers.

### short(3, ?L, ?M)

- short(3, reading, reading)
- short(3, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], \[plus, 6, \[times, reading, 4\]\])
- short(3, \[plus, 2, 3\], 5)
- short(3, \[times, 2, 3\], 6)
- short(3, \[times, \[plus, 2, 3\], 4\], 20)
- short(3, \[times, reading, 4\], \[times, reading, 4\])
- short(3, 4, 4)
- short(3, 3, 3)
- short(3, 2, 2)

### part(\[?N, \[plus, 2, 3\], \[plus, \[times, 2, 3\], \[times, reading, 4\]\]\])

No answers.

### part(\[?N, \[times, 2, 3\], \[plus, \[times, 2, 3\], \[times, reading, 4\]\]\])

No answers.

### part(\[?N, \[times, \[plus, 2, 3\], 4\], \[plus, \[times, 2, 3\], \[times, reading, 4\]\]\])

No answers.

### part(\[?N, 4, \[times, reading, 4\]\])

No answers.

### part(\[?N, 3, \[times, reading, 4\]\])

No answers.

### part(\[?N, 2, \[times, reading, 4\]\])

No answers.

### part(\[?N, \[times, reading, 4\], \[plus, \[times, 2, 3\], \[times, reading, 4\]\]\])

No answers.

### part(\[?N, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], reading\])

No answers.

### part(\[?N, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], \[plus, 2, 3\]\])

No answers.

### part(\[?N, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], \[times, 2, 3\]\])

No answers.

### part(\[?N, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], \[times, \[plus, 2, 3\], 4\]\])

No answers.

### part(\[?N, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], \[times, reading, 4\]\])

No answers.

### part(\[?N, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], \[plus, \[times, 2, 3\], \[times, reading, 4\]\]\])

No answers.

### part(\[?N, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], 4\])

No answers.

### part(\[?N, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], 3\])

No answers.

### part(\[?N, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], 2\])

No answers.

### part(\[?N, 4, \[plus, \[times, 2, 3\], \[times, reading, 4\]\]\])

No answers.

### part(\[?N, 3, \[plus, \[times, 2, 3\], \[times, reading, 4\]\]\])

No answers.

### part(\[?N, 2, \[plus, \[times, 2, 3\], \[times, reading, 4\]\]\])

No answers.

### part(?O)

- part(\[plus, \[times, 2, 3\], \[times, reading, 4\]\])
- part(\[times, \[plus, 2, 3\], 4\])
- part(\[times, 2, 3\])
- part(\[plus, 2, 3\])
- part(\[times, reading, 4\])
- part(4)
- part(3)
- part(2)
- part(reading)

### fork(\[plus, \[times, 2, 3\], \[times, reading, 4\]\])

Yes.

### fork(\[times, \[plus, 2, 3\], 4\])

Yes.

### fork(\[times, 2, 3\])

Yes.

### fork(\[plus, 2, 3\])

Yes.

### fork(\[times, reading, 4\])

Yes.

### fork(4)

No.

### fork(3)

No.

### fork(2)

No.

### value(?P, ?Q, ?R, ?S)

- value(0, 5, reading, 5)
- value(0, 9, reading, 9)
- value(0, 0, reading, 0)
- value(0, 5, 4, 4)
- value(0, 5, 3, 3)
- value(0, 5, 2, 2)
- value(0, 9, 4, 4)
- value(0, 9, 3, 3)
- value(0, 9, 2, 2)
- value(0, 0, 4, 4)
- value(0, 0, 3, 3)
- value(0, 0, 2, 2)
- value(1, 5, reading, 5)
- value(1, 9, reading, 9)
- value(1, 0, reading, 0)
- value(1, 5, 4, 4)
- value(1, 5, 3, 3)
- value(1, 5, 2, 2)
- value(1, 9, 4, 4)
- value(1, 9, 3, 3)
- value(1, 9, 2, 2)
- value(1, 0, 4, 4)
- value(1, 0, 3, 3)
- value(1, 0, 2, 2)
- value(1, 5, \[plus, 2, 3\], 5)
- value(1, 9, \[plus, 2, 3\], 5)
- value(1, 0, \[plus, 2, 3\], 5)
- value(2, 5, \[plus, 2, 3\], 5)
- value(2, 9, \[plus, 2, 3\], 5)
- value(2, 0, \[plus, 2, 3\], 5)
- value(1, 5, \[times, reading, 4\], 20)
- value(1, 9, \[times, reading, 4\], 36)
- value(1, 0, \[times, reading, 4\], 0)
- value(1, 5, \[times, 2, 3\], 6)
- value(1, 9, \[times, 2, 3\], 6)
- value(1, 0, \[times, 2, 3\], 6)
- value(2, 5, \[times, reading, 4\], 20)
- value(2, 9, \[times, reading, 4\], 36)
- value(2, 0, \[times, reading, 4\], 0)
- value(2, 5, \[times, 2, 3\], 6)
- value(2, 9, \[times, 2, 3\], 6)
- value(2, 0, \[times, 2, 3\], 6)
- value(2, 5, \[times, \[plus, 2, 3\], 4\], 20)
- value(2, 9, \[times, \[plus, 2, 3\], 4\], 20)
- value(2, 0, \[times, \[plus, 2, 3\], 4\], 20)
- value(2, 5, reading, 5)
- value(2, 9, reading, 9)
- value(2, 0, reading, 0)
- value(2, 5, 4, 4)
- value(2, 5, 3, 3)
- value(2, 5, 2, 2)
- value(2, 9, 4, 4)
- value(2, 9, 3, 3)
- value(2, 9, 2, 2)
- value(2, 0, 4, 4)
- value(2, 0, 3, 3)
- value(2, 0, 2, 2)
- value(3, 5, \[plus, 2, 3\], 5)
- value(3, 9, \[plus, 2, 3\], 5)
- value(3, 0, \[plus, 2, 3\], 5)
- value(3, 5, \[times, reading, 4\], 20)
- value(3, 9, \[times, reading, 4\], 36)
- value(3, 0, \[times, reading, 4\], 0)
- value(3, 5, \[times, 2, 3\], 6)
- value(3, 9, \[times, 2, 3\], 6)
- value(3, 0, \[times, 2, 3\], 6)
- value(3, 5, \[times, \[plus, 2, 3\], 4\], 20)
- value(3, 9, \[times, \[plus, 2, 3\], 4\], 20)
- value(3, 0, \[times, \[plus, 2, 3\], 4\], 20)
- value(2, 5, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], 26)
- value(2, 9, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], 42)
- value(2, 0, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], 6)
- value(3, 5, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], 26)
- value(3, 9, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], 42)
- value(3, 0, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], 6)
- value(3, 5, reading, 5)
- value(3, 9, reading, 9)
- value(3, 0, reading, 0)
- value(3, 5, 4, 4)
- value(3, 5, 3, 3)
- value(3, 5, 2, 2)
- value(3, 9, 4, 4)
- value(3, 9, 3, 3)
- value(3, 9, 2, 2)
- value(3, 0, 4, 4)
- value(3, 0, 3, 3)
- value(3, 0, 2, 2)

### value(0, 5, ?T, ?U)

- value(0, 5, reading, 5)
- value(0, 5, 4, 4)
- value(0, 5, 3, 3)
- value(0, 5, 2, 2)

### part(\[plus, reading, reading\])

No.

### part(\[plus, reading, 4\])

No.

### part(\[plus, reading, 3\])

No.

### part(\[plus, reading, 2\])

No.

### value(0, 9, ?T, ?U)

- value(0, 9, reading, 9)
- value(0, 9, 4, 4)
- value(0, 9, 3, 3)
- value(0, 9, 2, 2)

### value(0, 0, ?T, ?U)

- value(0, 0, reading, 0)
- value(0, 0, 4, 4)
- value(0, 0, 3, 3)
- value(0, 0, 2, 2)

### part(\[plus, 4, reading\])

No.

### part(\[plus, 4, 4\])

No.

### part(\[plus, 4, 3\])

No.

### part(\[plus, 4, 2\])

No.

### part(\[plus, 3, reading\])

No.

### part(\[plus, 3, 4\])

No.

### part(\[plus, 3, 3\])

No.

### part(\[plus, 3, 2\])

No.

### part(\[plus, 2, reading\])

No.

### part(\[plus, 2, 4\])

No.

### part(\[plus, 2, 3\])

Yes.

### part(\[plus, 2, 2\])

No.

### value(1, 5, ?T, ?U)

- value(1, 5, reading, 5)
- value(1, 5, 4, 4)
- value(1, 5, 3, 3)
- value(1, 5, 2, 2)
- value(1, 5, \[plus, 2, 3\], 5)
- value(1, 5, \[times, reading, 4\], 20)
- value(1, 5, \[times, 2, 3\], 6)

### part(\[plus, reading, \[plus, 2, 3\]\])

No.

### part(\[plus, reading, \[times, reading, 4\]\])

No.

### part(\[plus, reading, \[times, 2, 3\]\])

No.

### value(1, 9, ?T, ?U)

- value(1, 9, reading, 9)
- value(1, 9, 4, 4)
- value(1, 9, 3, 3)
- value(1, 9, 2, 2)
- value(1, 9, \[plus, 2, 3\], 5)
- value(1, 9, \[times, reading, 4\], 36)
- value(1, 9, \[times, 2, 3\], 6)

### value(1, 0, ?T, ?U)

- value(1, 0, reading, 0)
- value(1, 0, 4, 4)
- value(1, 0, 3, 3)
- value(1, 0, 2, 2)
- value(1, 0, \[plus, 2, 3\], 5)
- value(1, 0, \[times, reading, 4\], 0)
- value(1, 0, \[times, 2, 3\], 6)

### part(\[plus, 4, \[plus, 2, 3\]\])

No.

### part(\[plus, 4, \[times, reading, 4\]\])

No.

### part(\[plus, 4, \[times, 2, 3\]\])

No.

### part(\[plus, 3, \[plus, 2, 3\]\])

No.

### part(\[plus, 3, \[times, reading, 4\]\])

No.

### part(\[plus, 3, \[times, 2, 3\]\])

No.

### part(\[plus, 2, \[plus, 2, 3\]\])

No.

### part(\[plus, 2, \[times, reading, 4\]\])

No.

### part(\[plus, 2, \[times, 2, 3\]\])

No.

### part(\[plus, \[plus, 2, 3\], reading\])

No.

### part(\[plus, \[plus, 2, 3\], 4\])

No.

### part(\[plus, \[plus, 2, 3\], 3\])

No.

### part(\[plus, \[plus, 2, 3\], 2\])

No.

### part(\[plus, \[plus, 2, 3\], \[plus, 2, 3\]\])

No.

### part(\[plus, \[plus, 2, 3\], \[times, reading, 4\]\])

No.

### part(\[plus, \[plus, 2, 3\], \[times, 2, 3\]\])

No.

### value(2, 5, ?T, ?U)

- value(2, 5, \[plus, 2, 3\], 5)
- value(2, 5, \[times, reading, 4\], 20)
- value(2, 5, \[times, 2, 3\], 6)
- value(2, 5, \[times, \[plus, 2, 3\], 4\], 20)
- value(2, 5, reading, 5)
- value(2, 5, 4, 4)
- value(2, 5, 3, 3)
- value(2, 5, 2, 2)
- value(2, 5, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], 26)

### part(\[plus, \[plus, 2, 3\], \[times, \[plus, 2, 3\], 4\]\])

No.

### part(\[plus, \[plus, 2, 3\], \[plus, \[times, 2, 3\], \[times, reading, 4\]\]\])

No.

### value(2, 9, ?T, ?U)

- value(2, 9, \[plus, 2, 3\], 5)
- value(2, 9, \[times, reading, 4\], 36)
- value(2, 9, \[times, 2, 3\], 6)
- value(2, 9, \[times, \[plus, 2, 3\], 4\], 20)
- value(2, 9, reading, 9)
- value(2, 9, 4, 4)
- value(2, 9, 3, 3)
- value(2, 9, 2, 2)
- value(2, 9, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], 42)

### value(2, 0, ?T, ?U)

- value(2, 0, \[plus, 2, 3\], 5)
- value(2, 0, \[times, reading, 4\], 0)
- value(2, 0, \[times, 2, 3\], 6)
- value(2, 0, \[times, \[plus, 2, 3\], 4\], 20)
- value(2, 0, reading, 0)
- value(2, 0, 4, 4)
- value(2, 0, 3, 3)
- value(2, 0, 2, 2)
- value(2, 0, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], 6)

### part(\[plus, \[times, reading, 4\], reading\])

No.

### part(\[plus, \[times, reading, 4\], 4\])

No.

### part(\[plus, \[times, reading, 4\], 3\])

No.

### part(\[plus, \[times, reading, 4\], 2\])

No.

### part(\[plus, \[times, reading, 4\], \[plus, 2, 3\]\])

No.

### part(\[plus, \[times, reading, 4\], \[times, reading, 4\]\])

No.

### part(\[plus, \[times, reading, 4\], \[times, 2, 3\]\])

No.

### part(\[plus, \[times, 2, 3\], reading\])

No.

### part(\[plus, \[times, 2, 3\], 4\])

No.

### part(\[plus, \[times, 2, 3\], 3\])

No.

### part(\[plus, \[times, 2, 3\], 2\])

No.

### part(\[plus, \[times, 2, 3\], \[plus, 2, 3\]\])

No.

### part(\[plus, \[times, 2, 3\], \[times, reading, 4\]\])

Yes.

### part(\[plus, \[times, 2, 3\], \[times, 2, 3\]\])

No.

### part(\[plus, \[times, reading, 4\], \[times, \[plus, 2, 3\], 4\]\])

No.

### part(\[plus, \[times, reading, 4\], \[plus, \[times, 2, 3\], \[times, reading, 4\]\]\])

No.

### part(\[plus, \[times, 2, 3\], \[times, \[plus, 2, 3\], 4\]\])

No.

### part(\[plus, \[times, 2, 3\], \[plus, \[times, 2, 3\], \[times, reading, 4\]\]\])

No.

### part(\[plus, \[times, \[plus, 2, 3\], 4\], \[plus, 2, 3\]\])

No.

### part(\[plus, \[times, \[plus, 2, 3\], 4\], \[times, reading, 4\]\])

No.

### part(\[plus, \[times, \[plus, 2, 3\], 4\], \[times, 2, 3\]\])

No.

### part(\[plus, \[times, \[plus, 2, 3\], 4\], \[times, \[plus, 2, 3\], 4\]\])

No.

### part(\[plus, \[times, \[plus, 2, 3\], 4\], reading\])

No.

### part(\[plus, \[times, \[plus, 2, 3\], 4\], 4\])

No.

### part(\[plus, \[times, \[plus, 2, 3\], 4\], 3\])

No.

### part(\[plus, \[times, \[plus, 2, 3\], 4\], 2\])

No.

### part(\[plus, \[times, \[plus, 2, 3\], 4\], \[plus, \[times, 2, 3\], \[times, reading, 4\]\]\])

No.

### part(\[plus, reading, \[times, \[plus, 2, 3\], 4\]\])

No.

### part(\[plus, reading, \[plus, \[times, 2, 3\], \[times, reading, 4\]\]\])

No.

### part(\[plus, 4, \[times, \[plus, 2, 3\], 4\]\])

No.

### part(\[plus, 4, \[plus, \[times, 2, 3\], \[times, reading, 4\]\]\])

No.

### part(\[plus, 3, \[times, \[plus, 2, 3\], 4\]\])

No.

### part(\[plus, 3, \[plus, \[times, 2, 3\], \[times, reading, 4\]\]\])

No.

### part(\[plus, 2, \[times, \[plus, 2, 3\], 4\]\])

No.

### part(\[plus, 2, \[plus, \[times, 2, 3\], \[times, reading, 4\]\]\])

No.

### value(3, 5, ?T, ?U)

- value(3, 5, \[plus, 2, 3\], 5)
- value(3, 5, \[times, reading, 4\], 20)
- value(3, 5, \[times, 2, 3\], 6)
- value(3, 5, \[times, \[plus, 2, 3\], 4\], 20)
- value(3, 5, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], 26)
- value(3, 5, reading, 5)
- value(3, 5, 4, 4)
- value(3, 5, 3, 3)
- value(3, 5, 2, 2)

### value(3, 9, ?T, ?U)

- value(3, 9, \[plus, 2, 3\], 5)
- value(3, 9, \[times, reading, 4\], 36)
- value(3, 9, \[times, 2, 3\], 6)
- value(3, 9, \[times, \[plus, 2, 3\], 4\], 20)
- value(3, 9, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], 42)
- value(3, 9, reading, 9)
- value(3, 9, 4, 4)
- value(3, 9, 3, 3)
- value(3, 9, 2, 2)

### value(3, 0, ?T, ?U)

- value(3, 0, \[plus, 2, 3\], 5)
- value(3, 0, \[times, reading, 4\], 0)
- value(3, 0, \[times, 2, 3\], 6)
- value(3, 0, \[times, \[plus, 2, 3\], 4\], 20)
- value(3, 0, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], 6)
- value(3, 0, reading, 0)
- value(3, 0, 4, 4)
- value(3, 0, 3, 3)
- value(3, 0, 2, 2)

### part(\[plus, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], \[plus, 2, 3\]\])

No.

### part(\[plus, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], \[times, reading, 4\]\])

No.

### part(\[plus, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], \[times, 2, 3\]\])

No.

### part(\[plus, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], \[times, \[plus, 2, 3\], 4\]\])

No.

### part(\[plus, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], reading\])

No.

### part(\[plus, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], 4\])

No.

### part(\[plus, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], 3\])

No.

### part(\[plus, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], 2\])

No.

### part(\[plus, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], \[plus, \[times, 2, 3\], \[times, reading, 4\]\]\])

No.

### part(\[times, reading, reading\])

No.

### part(\[times, reading, 4\])

Yes.

### part(\[times, reading, 3\])

No.

### part(\[times, reading, 2\])

No.

### part(\[times, 4, reading\])

No.

### part(\[times, 4, 4\])

No.

### part(\[times, 4, 3\])

No.

### part(\[times, 4, 2\])

No.

### part(\[times, 3, reading\])

No.

### part(\[times, 3, 4\])

No.

### part(\[times, 3, 3\])

No.

### part(\[times, 3, 2\])

No.

### part(\[times, 2, reading\])

No.

### part(\[times, 2, 4\])

No.

### part(\[times, 2, 3\])

Yes.

### part(\[times, 2, 2\])

No.

### part(\[times, reading, \[plus, 2, 3\]\])

No.

### part(\[times, reading, \[times, reading, 4\]\])

No.

### part(\[times, reading, \[times, 2, 3\]\])

No.

### part(\[times, 4, \[plus, 2, 3\]\])

No.

### part(\[times, 4, \[times, reading, 4\]\])

No.

### part(\[times, 4, \[times, 2, 3\]\])

No.

### part(\[times, 3, \[plus, 2, 3\]\])

No.

### part(\[times, 3, \[times, reading, 4\]\])

No.

### part(\[times, 3, \[times, 2, 3\]\])

No.

### part(\[times, 2, \[plus, 2, 3\]\])

No.

### part(\[times, 2, \[times, reading, 4\]\])

No.

### part(\[times, 2, \[times, 2, 3\]\])

No.

### part(\[times, \[plus, 2, 3\], reading\])

No.

### part(\[times, \[plus, 2, 3\], 4\])

Yes.

### part(\[times, \[plus, 2, 3\], 3\])

No.

### part(\[times, \[plus, 2, 3\], 2\])

No.

### part(\[times, \[plus, 2, 3\], \[plus, 2, 3\]\])

No.

### part(\[times, \[plus, 2, 3\], \[times, reading, 4\]\])

No.

### part(\[times, \[plus, 2, 3\], \[times, 2, 3\]\])

No.

### part(\[times, \[plus, 2, 3\], \[times, \[plus, 2, 3\], 4\]\])

No.

### part(\[times, \[plus, 2, 3\], \[plus, \[times, 2, 3\], \[times, reading, 4\]\]\])

No.

### part(\[times, \[times, reading, 4\], reading\])

No.

### part(\[times, \[times, reading, 4\], 4\])

No.

### part(\[times, \[times, reading, 4\], 3\])

No.

### part(\[times, \[times, reading, 4\], 2\])

No.

### part(\[times, \[times, reading, 4\], \[plus, 2, 3\]\])

No.

### part(\[times, \[times, reading, 4\], \[times, reading, 4\]\])

No.

### part(\[times, \[times, reading, 4\], \[times, 2, 3\]\])

No.

### part(\[times, \[times, 2, 3\], reading\])

No.

### part(\[times, \[times, 2, 3\], 4\])

No.

### part(\[times, \[times, 2, 3\], 3\])

No.

### part(\[times, \[times, 2, 3\], 2\])

No.

### part(\[times, \[times, 2, 3\], \[plus, 2, 3\]\])

No.

### part(\[times, \[times, 2, 3\], \[times, reading, 4\]\])

No.

### part(\[times, \[times, 2, 3\], \[times, 2, 3\]\])

No.

### part(\[times, \[times, reading, 4\], \[times, \[plus, 2, 3\], 4\]\])

No.

### part(\[times, \[times, reading, 4\], \[plus, \[times, 2, 3\], \[times, reading, 4\]\]\])

No.

### part(\[times, \[times, 2, 3\], \[times, \[plus, 2, 3\], 4\]\])

No.

### part(\[times, \[times, 2, 3\], \[plus, \[times, 2, 3\], \[times, reading, 4\]\]\])

No.

### part(\[times, \[times, \[plus, 2, 3\], 4\], \[plus, 2, 3\]\])

No.

### part(\[times, \[times, \[plus, 2, 3\], 4\], \[times, reading, 4\]\])

No.

### part(\[times, \[times, \[plus, 2, 3\], 4\], \[times, 2, 3\]\])

No.

### part(\[times, \[times, \[plus, 2, 3\], 4\], \[times, \[plus, 2, 3\], 4\]\])

No.

### part(\[times, \[times, \[plus, 2, 3\], 4\], reading\])

No.

### part(\[times, \[times, \[plus, 2, 3\], 4\], 4\])

No.

### part(\[times, \[times, \[plus, 2, 3\], 4\], 3\])

No.

### part(\[times, \[times, \[plus, 2, 3\], 4\], 2\])

No.

### part(\[times, \[times, \[plus, 2, 3\], 4\], \[plus, \[times, 2, 3\], \[times, reading, 4\]\]\])

No.

### part(\[times, reading, \[times, \[plus, 2, 3\], 4\]\])

No.

### part(\[times, reading, \[plus, \[times, 2, 3\], \[times, reading, 4\]\]\])

No.

### part(\[times, 4, \[times, \[plus, 2, 3\], 4\]\])

No.

### part(\[times, 4, \[plus, \[times, 2, 3\], \[times, reading, 4\]\]\])

No.

### part(\[times, 3, \[times, \[plus, 2, 3\], 4\]\])

No.

### part(\[times, 3, \[plus, \[times, 2, 3\], \[times, reading, 4\]\]\])

No.

### part(\[times, 2, \[times, \[plus, 2, 3\], 4\]\])

No.

### part(\[times, 2, \[plus, \[times, 2, 3\], \[times, reading, 4\]\]\])

No.

### part(\[times, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], \[plus, 2, 3\]\])

No.

### part(\[times, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], \[times, reading, 4\]\])

No.

### part(\[times, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], \[times, 2, 3\]\])

No.

### part(\[times, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], \[times, \[plus, 2, 3\], 4\]\])

No.

### part(\[times, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], reading\])

No.

### part(\[times, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], 4\])

No.

### part(\[times, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], 3\])

No.

### part(\[times, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], 2\])

No.

### part(\[times, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], \[plus, \[times, 2, 3\], \[times, reading, 4\]\]\])

No.

### part(\[?V, ?W, ?X\])

- part(\[plus, \[times, 2, 3\], \[times, reading, 4\]\])
- part(\[times, \[plus, 2, 3\], 4\])
- part(\[times, 2, 3\])
- part(\[plus, 2, 3\])
- part(\[times, reading, 4\])

### question 2(?Y, ?Z, ?A1)

- question 2(mixed, 5, 26)
- question 2(mixed, 9, 42)
- question 2(constant, 0, 20)

### result(?B1, ?C1, ?D1)

- result(mixed, 5, 26)
- result(mixed, 9, 42)
- result(constant, 0, 20)

### value(3, 5, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], ?E1)

- value(3, 5, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], 26)

### value(3, 9, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], ?E1)

- value(3, 9, \[plus, \[times, 2, 3\], \[times, reading, 4\]\], 42)

### value(3, 0, \[times, \[plus, 2, 3\], 4\], ?E1)

- value(3, 0, \[times, \[plus, 2, 3\], 4\], 20)

### check 1 holds(?F1, ?G1)

- check 1 holds(5, 26)
- check 1 holds(9, 42)

### result(mixed, ?H1, ?I1)

- result(mixed, 5, 26)
- result(mixed, 9, 42)

### folded(mixed, \[plus, ?J1, \[times, reading, ?K1\]\])

- folded(mixed, \[plus, 6, \[times, reading, 4\]\])

### check 1 fails(?L1, ?M1)

No answers.

### check 1 holds(5, 26)

Yes.

### check 1 holds(9, 42)

Yes.

### check 2 holds(?N1, ?O1)

- check 2 holds(0, 20)

### result(constant, ?P1, ?Q1)

- result(constant, 0, 20)

### folded(constant, 20)

Yes.

### check 2 fails(?R1, ?S1)

No answers.

### check 2 holds(0, 20)

Yes.

### folded(mixed, \[plus, 6, \[times, reading, 4\]\])

Yes.

### folded(mixed, 6)

No.

### result(mixed, 5, 26)

Yes.

### result(mixed, 9, 42)

Yes.

### result(constant, 0, 20)

Yes.
