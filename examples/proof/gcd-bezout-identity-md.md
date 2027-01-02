# Proof in Logic Markdown

## Answers

### identity(?name, ?divisor, ?s, ?t)

- identity(zero right, 5, 1, 0)
- identity(zero left, 5, 0, 1)
- identity(negative, 9, 1, 1)
- identity(common factor, 6, -1, 3)
- identity(larger, 6, 5, -7)
- identity(large, 6, -649, 10155)
- identity(coprime, 1, 215, -47)

## Check results

### identity(?name, ?divisor, ?s, ?t)

- [x] identity(zero right, 5, 1, 0)
- [x] identity(zero left, 5, 0, 1)
- [x] identity(negative, 9, 1, 1)
- [x] identity(common factor, 6, -1, 3)
- [x] identity(larger, 6, 5, -7)
- [x] identity(large, 6, -649, 10155)
- [x] identity(coprime, 1, 215, -47)

## Steps

### question 1(zero right, 5, 1, 0)

Clause 13, line 60:

?name = zero right, ?divisor = 5, ?s = 1, ?t = 0

- identity(zero right, 5, 1, 0)

### identity(zero right, 5, 1, 0)

Clause 11, line 45:

?name = zero right, ?round = 0, ?divisor = 5, ?s = 1, ?t = 0, ?newS = 0, ?newT = 1

- lines(zero right, 0, 5, 1, 0, 0, 0, 1)
- ?divisor must be a number or a date
- 5 \> 0

### lines(zero right, 0, 5, 1, 0, 0, 0, 1)

Clause 9, line 25:

?name = zero right, ?a = 5, ?b = 0

- pair(zero right, 5, 0)

### question 1(zero left, 5, 0, 1)

Clause 13, line 60:

?name = zero left, ?divisor = 5, ?s = 0, ?t = 1

- identity(zero left, 5, 0, 1)

### identity(zero left, 5, 0, 1)

Clause 11, line 45:

?name = zero left, ?round = 1, ?divisor = 5, ?s = 0, ?t = 1, ?newS = 1, ?newT = 0

- lines(zero left, 1, 5, 0, 1, 0, 1, 0)
- ?divisor must be a number or a date
- 5 \> 0

### lines(zero left, 1, 5, 0, 1, 0, 1, 0)

Clause 10, line 31:

?name = zero left, ?round = 0, ?before = 0, ?u = 1, ?v = 0, ?r = 5, ?s = 0, ?t = 1, ?most = 100, ?next = 1, ?rest = 0, ?times = 0, ?newS = 1, ?newT = 0

- lines(zero left, 0, 0, 1, 0, 5, 0, 1)
- rounds(100)
- ?round must be a whole number, because it counts
- 5 \!= 0
- ?round must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 100
- ?before must be a number
- ?r must be a number
- 0 = mod(0, abs(5))
- 0 = (0 - 0) / 5
- ?u must be a number
- ?s must be a number
- 1 = 1 - 0 \* 0
- ?v must be a number
- ?t must be a number
- 0 = 0 - 0 \* 1

### lines(zero left, 0, 0, 1, 0, 5, 0, 1)

Clause 9, line 25:

?name = zero left, ?a = 0, ?b = 5

- pair(zero left, 0, 5)

### question 1(negative, 9, 1, 1)

Clause 13, line 60:

?name = negative, ?divisor = 9, ?s = 1, ?t = 1

- identity(negative, 9, 1, 1)

### identity(negative, 9, 1, 1)

Clause 11, line 45:

?name = negative, ?round = 2, ?divisor = 9, ?s = 1, ?t = 1, ?newS = -4, ?newT = -3

- lines(negative, 2, 9, 1, 1, 0, -4, -3)
- ?divisor must be a number or a date
- 9 \> 0

### lines(negative, 2, 9, 1, 1, 0, -4, -3)

Clause 10, line 31:

?name = negative, ?round = 1, ?before = 36, ?u = 0, ?v = 1, ?r = 9, ?s = 1, ?t = 1, ?most = 100, ?next = 2, ?rest = 0, ?times = 4, ?newS = -4, ?newT = -3

- lines(negative, 1, 36, 0, 1, 9, 1, 1)
- rounds(100)
- ?round must be a whole number, because it counts
- 9 \!= 0
- ?round must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 100
- ?before must be a number
- ?r must be a number
- 0 = mod(36, abs(9))
- 4 = (36 - 0) / 9
- ?u must be a number
- ?s must be a number
- -4 = 0 - 4 \* 1
- ?v must be a number
- ?t must be a number
- -3 = 1 - 4 \* 1

### lines(negative, 1, 36, 0, 1, 9, 1, 1)

Clause 10, line 31:

?name = negative, ?round = 0, ?before = -27, ?u = 1, ?v = 0, ?r = 36, ?s = 0, ?t = 1, ?most = 100, ?next = 1, ?rest = 9, ?times = -1, ?newS = 1, ?newT = 1

- lines(negative, 0, -27, 1, 0, 36, 0, 1)
- rounds(100)
- ?round must be a whole number, because it counts
- 36 \!= 0
- ?round must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 100
- ?before must be a number
- ?r must be a number
- 9 = mod(-27, abs(36))
- -1 = (-27 - 9) / 36
- ?u must be a number
- ?s must be a number
- 1 = 1 - -1 \* 0
- ?v must be a number
- ?t must be a number
- 1 = 0 - -1 \* 1

### lines(negative, 0, -27, 1, 0, 36, 0, 1)

Clause 9, line 25:

?name = negative, ?a = -27, ?b = 36

- pair(negative, -27, 36)

### question 1(common factor, 6, -1, 3)

Clause 13, line 60:

?name = common factor, ?divisor = 6, ?s = -1, ?t = 3

- identity(common factor, 6, -1, 3)

### identity(common factor, 6, -1, 3)

Clause 11, line 45:

?name = common factor, ?round = 3, ?divisor = 6, ?s = -1, ?t = 3, ?newS = 3, ?newT = -8

- lines(common factor, 3, 6, -1, 3, 0, 3, -8)
- ?divisor must be a number or a date
- 6 \> 0

### lines(common factor, 3, 6, -1, 3, 0, 3, -8)

Clause 10, line 31:

?name = common factor, ?round = 2, ?before = 12, ?u = 1, ?v = -2, ?r = 6, ?s = -1, ?t = 3, ?most = 100, ?next = 3, ?rest = 0, ?times = 2, ?newS = 3, ?newT = -8

- lines(common factor, 2, 12, 1, -2, 6, -1, 3)
- rounds(100)
- ?round must be a whole number, because it counts
- 6 \!= 0
- ?round must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 100
- ?before must be a number
- ?r must be a number
- 0 = mod(12, abs(6))
- 2 = (12 - 0) / 6
- ?u must be a number
- ?s must be a number
- 3 = 1 - 2 \* -1
- ?v must be a number
- ?t must be a number
- -8 = -2 - 2 \* 3

### lines(common factor, 2, 12, 1, -2, 6, -1, 3)

Clause 10, line 31:

?name = common factor, ?round = 1, ?before = 18, ?u = 0, ?v = 1, ?r = 12, ?s = 1, ?t = -2, ?most = 100, ?next = 2, ?rest = 6, ?times = 1, ?newS = -1, ?newT = 3

- lines(common factor, 1, 18, 0, 1, 12, 1, -2)
- rounds(100)
- ?round must be a whole number, because it counts
- 12 \!= 0
- ?round must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 100
- ?before must be a number
- ?r must be a number
- 6 = mod(18, abs(12))
- 1 = (18 - 6) / 12
- ?u must be a number
- ?s must be a number
- -1 = 0 - 1 \* 1
- ?v must be a number
- ?t must be a number
- 3 = 1 - 1 \* -2

### lines(common factor, 1, 18, 0, 1, 12, 1, -2)

Clause 10, line 31:

?name = common factor, ?round = 0, ?before = 48, ?u = 1, ?v = 0, ?r = 18, ?s = 0, ?t = 1, ?most = 100, ?next = 1, ?rest = 12, ?times = 2, ?newS = 1, ?newT = -2

- lines(common factor, 0, 48, 1, 0, 18, 0, 1)
- rounds(100)
- ?round must be a whole number, because it counts
- 18 \!= 0
- ?round must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 100
- ?before must be a number
- ?r must be a number
- 12 = mod(48, abs(18))
- 2 = (48 - 12) / 18
- ?u must be a number
- ?s must be a number
- 1 = 1 - 2 \* 0
- ?v must be a number
- ?t must be a number
- -2 = 0 - 2 \* 1

### lines(common factor, 0, 48, 1, 0, 18, 0, 1)

Clause 9, line 25:

?name = common factor, ?a = 48, ?b = 18

- pair(common factor, 48, 18)

### question 1(larger, 6, 5, -7)

Clause 13, line 60:

?name = larger, ?divisor = 6, ?s = 5, ?t = -7

- identity(larger, 6, 5, -7)

### identity(larger, 6, 5, -7)

Clause 11, line 45:

?name = larger, ?round = 4, ?divisor = 6, ?s = 5, ?t = -7, ?newS = -32, ?newT = 45

- lines(larger, 4, 6, 5, -7, 0, -32, 45)
- ?divisor must be a number or a date
- 6 \> 0

### lines(larger, 4, 6, 5, -7, 0, -32, 45)

Clause 10, line 31:

?name = larger, ?round = 3, ?before = 36, ?u = -2, ?v = 3, ?r = 6, ?s = 5, ?t = -7, ?most = 100, ?next = 4, ?rest = 0, ?times = 6, ?newS = -32, ?newT = 45

- lines(larger, 3, 36, -2, 3, 6, 5, -7)
- rounds(100)
- ?round must be a whole number, because it counts
- 6 \!= 0
- ?round must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 100
- ?before must be a number
- ?r must be a number
- 0 = mod(36, abs(6))
- 6 = (36 - 0) / 6
- ?u must be a number
- ?s must be a number
- -32 = -2 - 6 \* 5
- ?v must be a number
- ?t must be a number
- 45 = 3 - 6 \* -7

### lines(larger, 3, 36, -2, 3, 6, 5, -7)

Clause 10, line 31:

?name = larger, ?round = 2, ?before = 78, ?u = 1, ?v = -1, ?r = 36, ?s = -2, ?t = 3, ?most = 100, ?next = 3, ?rest = 6, ?times = 2, ?newS = 5, ?newT = -7

- lines(larger, 2, 78, 1, -1, 36, -2, 3)
- rounds(100)
- ?round must be a whole number, because it counts
- 36 \!= 0
- ?round must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 100
- ?before must be a number
- ?r must be a number
- 6 = mod(78, abs(36))
- 2 = (78 - 6) / 36
- ?u must be a number
- ?s must be a number
- 5 = 1 - 2 \* -2
- ?v must be a number
- ?t must be a number
- -7 = -1 - 2 \* 3

### lines(larger, 2, 78, 1, -1, 36, -2, 3)

Clause 10, line 31:

?name = larger, ?round = 1, ?before = 192, ?u = 0, ?v = 1, ?r = 78, ?s = 1, ?t = -1, ?most = 100, ?next = 2, ?rest = 36, ?times = 2, ?newS = -2, ?newT = 3

- lines(larger, 1, 192, 0, 1, 78, 1, -1)
- rounds(100)
- ?round must be a whole number, because it counts
- 78 \!= 0
- ?round must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 100
- ?before must be a number
- ?r must be a number
- 36 = mod(192, abs(78))
- 2 = (192 - 36) / 78
- ?u must be a number
- ?s must be a number
- -2 = 0 - 2 \* 1
- ?v must be a number
- ?t must be a number
- 3 = 1 - 2 \* -1

### lines(larger, 1, 192, 0, 1, 78, 1, -1)

Clause 10, line 31:

?name = larger, ?round = 0, ?before = 270, ?u = 1, ?v = 0, ?r = 192, ?s = 0, ?t = 1, ?most = 100, ?next = 1, ?rest = 78, ?times = 1, ?newS = 1, ?newT = -1

- lines(larger, 0, 270, 1, 0, 192, 0, 1)
- rounds(100)
- ?round must be a whole number, because it counts
- 192 \!= 0
- ?round must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 100
- ?before must be a number
- ?r must be a number
- 78 = mod(270, abs(192))
- 1 = (270 - 78) / 192
- ?u must be a number
- ?s must be a number
- 1 = 1 - 1 \* 0
- ?v must be a number
- ?t must be a number
- -1 = 0 - 1 \* 1

### lines(larger, 0, 270, 1, 0, 192, 0, 1)

Clause 9, line 25:

?name = larger, ?a = 270, ?b = 192

- pair(larger, 270, 192)

### question 1(large, 6, -649, 10155)

Clause 13, line 60:

?name = large, ?divisor = 6, ?s = -649, ?t = 10155

- identity(large, 6, -649, 10155)

### identity(large, 6, -649, 10155)

Clause 11, line 45:

?name = large, ?round = 7, ?divisor = 6, ?s = -649, ?t = 10155, ?newS = 1315, ?newT = -20576

- lines(large, 7, 6, -649, 10155, 0, 1315, -20576)
- ?divisor must be a number or a date
- 6 \> 0

### lines(large, 7, 6, -649, 10155, 0, 1315, -20576)

Clause 10, line 31:

?name = large, ?round = 6, ?before = 12, ?u = 17, ?v = -266, ?r = 6, ?s = -649, ?t = 10155, ?most = 100, ?next = 7, ?rest = 0, ?times = 2, ?newS = 1315, ?newT = -20576

- lines(large, 6, 12, 17, -266, 6, -649, 10155)
- rounds(100)
- ?round must be a whole number, because it counts
- 6 \!= 0
- ?round must be a number
- 7 = 6 + 1
- ?most must be a number or a date
- 7 \<= 100
- ?before must be a number
- ?r must be a number
- 0 = mod(12, abs(6))
- 2 = (12 - 0) / 6
- ?u must be a number
- ?s must be a number
- 1315 = 17 - 2 \* -649
- ?v must be a number
- ?t must be a number
- -20576 = -266 - 2 \* 10155

### lines(large, 6, 12, 17, -266, 6, -649, 10155)

Clause 10, line 31:

?name = large, ?round = 5, ?before = 462, ?u = -3, ?v = 47, ?r = 12, ?s = 17, ?t = -266, ?most = 100, ?next = 6, ?rest = 6, ?times = 38, ?newS = -649, ?newT = 10155

- lines(large, 5, 462, -3, 47, 12, 17, -266)
- rounds(100)
- ?round must be a whole number, because it counts
- 12 \!= 0
- ?round must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 100
- ?before must be a number
- ?r must be a number
- 6 = mod(462, abs(12))
- 38 = (462 - 6) / 12
- ?u must be a number
- ?s must be a number
- -649 = -3 - 38 \* 17
- ?v must be a number
- ?t must be a number
- 10155 = 47 - 38 \* -266

### lines(large, 5, 462, -3, 47, 12, 17, -266)

Clause 10, line 31:

?name = large, ?round = 4, ?before = 2322, ?u = 2, ?v = -31, ?r = 462, ?s = -3, ?t = 47, ?most = 100, ?next = 5, ?rest = 12, ?times = 5, ?newS = 17, ?newT = -266

- lines(large, 4, 2322, 2, -31, 462, -3, 47)
- rounds(100)
- ?round must be a whole number, because it counts
- 462 \!= 0
- ?round must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 100
- ?before must be a number
- ?r must be a number
- 12 = mod(2322, abs(462))
- 5 = (2322 - 12) / 462
- ?u must be a number
- ?s must be a number
- 17 = 2 - 5 \* -3
- ?v must be a number
- ?t must be a number
- -266 = -31 - 5 \* 47

### lines(large, 4, 2322, 2, -31, 462, -3, 47)

Clause 10, line 31:

?name = large, ?round = 3, ?before = 2784, ?u = -1, ?v = 16, ?r = 2322, ?s = 2, ?t = -31, ?most = 100, ?next = 4, ?rest = 462, ?times = 1, ?newS = -3, ?newT = 47

- lines(large, 3, 2784, -1, 16, 2322, 2, -31)
- rounds(100)
- ?round must be a whole number, because it counts
- 2322 \!= 0
- ?round must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 100
- ?before must be a number
- ?r must be a number
- 462 = mod(2784, abs(2322))
- 1 = (2784 - 462) / 2322
- ?u must be a number
- ?s must be a number
- -3 = -1 - 1 \* 2
- ?v must be a number
- ?t must be a number
- 47 = 16 - 1 \* -31

### lines(large, 3, 2784, -1, 16, 2322, 2, -31)

Clause 10, line 31:

?name = large, ?round = 2, ?before = 5106, ?u = 1, ?v = -15, ?r = 2784, ?s = -1, ?t = 16, ?most = 100, ?next = 3, ?rest = 2322, ?times = 1, ?newS = 2, ?newT = -31

- lines(large, 2, 5106, 1, -15, 2784, -1, 16)
- rounds(100)
- ?round must be a whole number, because it counts
- 2784 \!= 0
- ?round must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 100
- ?before must be a number
- ?r must be a number
- 2322 = mod(5106, abs(2784))
- 1 = (5106 - 2322) / 2784
- ?u must be a number
- ?s must be a number
- 2 = 1 - 1 \* -1
- ?v must be a number
- ?t must be a number
- -31 = -15 - 1 \* 16

### lines(large, 2, 5106, 1, -15, 2784, -1, 16)

Clause 10, line 31:

?name = large, ?round = 1, ?before = 7890, ?u = 0, ?v = 1, ?r = 5106, ?s = 1, ?t = -15, ?most = 100, ?next = 2, ?rest = 2784, ?times = 1, ?newS = -1, ?newT = 16

- lines(large, 1, 7890, 0, 1, 5106, 1, -15)
- rounds(100)
- ?round must be a whole number, because it counts
- 5106 \!= 0
- ?round must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 100
- ?before must be a number
- ?r must be a number
- 2784 = mod(7890, abs(5106))
- 1 = (7890 - 2784) / 5106
- ?u must be a number
- ?s must be a number
- -1 = 0 - 1 \* 1
- ?v must be a number
- ?t must be a number
- 16 = 1 - 1 \* -15

### lines(large, 1, 7890, 0, 1, 5106, 1, -15)

Clause 10, line 31:

?name = large, ?round = 0, ?before = 123456, ?u = 1, ?v = 0, ?r = 7890, ?s = 0, ?t = 1, ?most = 100, ?next = 1, ?rest = 5106, ?times = 15, ?newS = 1, ?newT = -15

- lines(large, 0, 123456, 1, 0, 7890, 0, 1)
- rounds(100)
- ?round must be a whole number, because it counts
- 7890 \!= 0
- ?round must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 100
- ?before must be a number
- ?r must be a number
- 5106 = mod(123456, abs(7890))
- 15 = (123456 - 5106) / 7890
- ?u must be a number
- ?s must be a number
- 1 = 1 - 15 \* 0
- ?v must be a number
- ?t must be a number
- -15 = 0 - 15 \* 1

### lines(large, 0, 123456, 1, 0, 7890, 0, 1)

Clause 9, line 25:

?name = large, ?a = 123456, ?b = 7890

- pair(large, 123456, 7890)

### question 1(coprime, 1, 215, -47)

Clause 13, line 60:

?name = coprime, ?divisor = 1, ?s = 215, ?t = -47

- identity(coprime, 1, 215, -47)

### identity(coprime, 1, 215, -47)

Clause 11, line 45:

?name = coprime, ?round = 8, ?divisor = 1, ?s = 215, ?t = -47, ?newS = -462, ?newT = 101

- lines(coprime, 8, 1, 215, -47, 0, -462, 101)
- ?divisor must be a number or a date
- 1 \> 0

### lines(coprime, 8, 1, 215, -47, 0, -462, 101)

Clause 10, line 31:

?name = coprime, ?round = 7, ?before = 2, ?u = -32, ?v = 7, ?r = 1, ?s = 215, ?t = -47, ?most = 100, ?next = 8, ?rest = 0, ?times = 2, ?newS = -462, ?newT = 101

- lines(coprime, 7, 2, -32, 7, 1, 215, -47)
- rounds(100)
- ?round must be a whole number, because it counts
- 1 \!= 0
- ?round must be a number
- 8 = 7 + 1
- ?most must be a number or a date
- 8 \<= 100
- ?before must be a number
- ?r must be a number
- 0 = mod(2, abs(1))
- 2 = (2 - 0) / 1
- ?u must be a number
- ?s must be a number
- -462 = -32 - 2 \* 215
- ?v must be a number
- ?t must be a number
- 101 = 7 - 2 \* -47

### lines(coprime, 7, 2, -32, 7, 1, 215, -47)

Clause 10, line 31:

?name = coprime, ?round = 6, ?before = 13, ?u = 23, ?v = -5, ?r = 2, ?s = -32, ?t = 7, ?most = 100, ?next = 7, ?rest = 1, ?times = 6, ?newS = 215, ?newT = -47

- lines(coprime, 6, 13, 23, -5, 2, -32, 7)
- rounds(100)
- ?round must be a whole number, because it counts
- 2 \!= 0
- ?round must be a number
- 7 = 6 + 1
- ?most must be a number or a date
- 7 \<= 100
- ?before must be a number
- ?r must be a number
- 1 = mod(13, abs(2))
- 6 = (13 - 1) / 2
- ?u must be a number
- ?s must be a number
- 215 = 23 - 6 \* -32
- ?v must be a number
- ?t must be a number
- -47 = -5 - 6 \* 7

### lines(coprime, 6, 13, 23, -5, 2, -32, 7)

Clause 10, line 31:

?name = coprime, ?round = 5, ?before = 15, ?u = -9, ?v = 2, ?r = 13, ?s = 23, ?t = -5, ?most = 100, ?next = 6, ?rest = 2, ?times = 1, ?newS = -32, ?newT = 7

- lines(coprime, 5, 15, -9, 2, 13, 23, -5)
- rounds(100)
- ?round must be a whole number, because it counts
- 13 \!= 0
- ?round must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 100
- ?before must be a number
- ?r must be a number
- 2 = mod(15, abs(13))
- 1 = (15 - 2) / 13
- ?u must be a number
- ?s must be a number
- -32 = -9 - 1 \* 23
- ?v must be a number
- ?t must be a number
- 7 = 2 - 1 \* -5

### lines(coprime, 5, 15, -9, 2, 13, 23, -5)

Clause 10, line 31:

?name = coprime, ?round = 4, ?before = 43, ?u = 5, ?v = -1, ?r = 15, ?s = -9, ?t = 2, ?most = 100, ?next = 5, ?rest = 13, ?times = 2, ?newS = 23, ?newT = -5

- lines(coprime, 4, 43, 5, -1, 15, -9, 2)
- rounds(100)
- ?round must be a whole number, because it counts
- 15 \!= 0
- ?round must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 100
- ?before must be a number
- ?r must be a number
- 13 = mod(43, abs(15))
- 2 = (43 - 13) / 15
- ?u must be a number
- ?s must be a number
- 23 = 5 - 2 \* -9
- ?v must be a number
- ?t must be a number
- -5 = -1 - 2 \* 2

### lines(coprime, 4, 43, 5, -1, 15, -9, 2)

Clause 10, line 31:

?name = coprime, ?round = 3, ?before = 58, ?u = -4, ?v = 1, ?r = 43, ?s = 5, ?t = -1, ?most = 100, ?next = 4, ?rest = 15, ?times = 1, ?newS = -9, ?newT = 2

- lines(coprime, 3, 58, -4, 1, 43, 5, -1)
- rounds(100)
- ?round must be a whole number, because it counts
- 43 \!= 0
- ?round must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 100
- ?before must be a number
- ?r must be a number
- 15 = mod(58, abs(43))
- 1 = (58 - 15) / 43
- ?u must be a number
- ?s must be a number
- -9 = -4 - 1 \* 5
- ?v must be a number
- ?t must be a number
- 2 = 1 - 1 \* -1

### lines(coprime, 3, 58, -4, 1, 43, 5, -1)

Clause 10, line 31:

?name = coprime, ?round = 2, ?before = 101, ?u = 1, ?v = 0, ?r = 58, ?s = -4, ?t = 1, ?most = 100, ?next = 3, ?rest = 43, ?times = 1, ?newS = 5, ?newT = -1

- lines(coprime, 2, 101, 1, 0, 58, -4, 1)
- rounds(100)
- ?round must be a whole number, because it counts
- 58 \!= 0
- ?round must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 100
- ?before must be a number
- ?r must be a number
- 43 = mod(101, abs(58))
- 1 = (101 - 43) / 58
- ?u must be a number
- ?s must be a number
- 5 = 1 - 1 \* -4
- ?v must be a number
- ?t must be a number
- -1 = 0 - 1 \* 1

### lines(coprime, 2, 101, 1, 0, 58, -4, 1)

Clause 10, line 31:

?name = coprime, ?round = 1, ?before = 462, ?u = 0, ?v = 1, ?r = 101, ?s = 1, ?t = 0, ?most = 100, ?next = 2, ?rest = 58, ?times = 4, ?newS = -4, ?newT = 1

- lines(coprime, 1, 462, 0, 1, 101, 1, 0)
- rounds(100)
- ?round must be a whole number, because it counts
- 101 \!= 0
- ?round must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 100
- ?before must be a number
- ?r must be a number
- 58 = mod(462, abs(101))
- 4 = (462 - 58) / 101
- ?u must be a number
- ?s must be a number
- -4 = 0 - 4 \* 1
- ?v must be a number
- ?t must be a number
- 1 = 1 - 4 \* 0

### lines(coprime, 1, 462, 0, 1, 101, 1, 0)

Clause 10, line 31:

?name = coprime, ?round = 0, ?before = 101, ?u = 1, ?v = 0, ?r = 462, ?s = 0, ?t = 1, ?most = 100, ?next = 1, ?rest = 101, ?times = 0, ?newS = 1, ?newT = 0

- lines(coprime, 0, 101, 1, 0, 462, 0, 1)
- rounds(100)
- ?round must be a whole number, because it counts
- 462 \!= 0
- ?round must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 100
- ?before must be a number
- ?r must be a number
- 101 = mod(101, abs(462))
- 0 = (101 - 101) / 462
- ?u must be a number
- ?s must be a number
- 1 = 1 - 0 \* 0
- ?v must be a number
- ?t must be a number
- 0 = 0 - 0 \* 1

### lines(coprime, 0, 101, 1, 0, 462, 0, 1)

Clause 9, line 25:

?name = coprime, ?a = 101, ?b = 462

- pair(coprime, 101, 462)

### check 1 holds(zero right, 5, 1, 0)

Clause 15, line 67:

?name = zero right, ?divisor = 5, ?s = 1, ?t = 0, ?a = 5, ?b = 0

- identity(zero right, 5, 1, 0)
- pair(zero right, 5, 0)
- ?a must be a number
- ?s must be a number
- ?b must be a number
- ?t must be a number
- ?divisor must be a number
- 5 \* 1 + 0 \* 0 = 5
- 5 \> 0
- mod(5, 5) = 0
- mod(0, 5) = 0

### check 1 holds(zero left, 5, 0, 1)

Clause 15, line 67:

?name = zero left, ?divisor = 5, ?s = 0, ?t = 1, ?a = 0, ?b = 5

- identity(zero left, 5, 0, 1)
- pair(zero left, 0, 5)
- ?a must be a number
- ?s must be a number
- ?b must be a number
- ?t must be a number
- ?divisor must be a number
- 0 \* 0 + 5 \* 1 = 5
- 5 \> 0
- mod(0, 5) = 0
- mod(5, 5) = 0

### check 1 holds(negative, 9, 1, 1)

Clause 15, line 67:

?name = negative, ?divisor = 9, ?s = 1, ?t = 1, ?a = -27, ?b = 36

- identity(negative, 9, 1, 1)
- pair(negative, -27, 36)
- ?a must be a number
- ?s must be a number
- ?b must be a number
- ?t must be a number
- ?divisor must be a number
- -27 \* 1 + 36 \* 1 = 9
- 9 \> 0
- mod(-27, 9) = 0
- mod(36, 9) = 0

### check 1 holds(common factor, 6, -1, 3)

Clause 15, line 67:

?name = common factor, ?divisor = 6, ?s = -1, ?t = 3, ?a = 48, ?b = 18

- identity(common factor, 6, -1, 3)
- pair(common factor, 48, 18)
- ?a must be a number
- ?s must be a number
- ?b must be a number
- ?t must be a number
- ?divisor must be a number
- 48 \* -1 + 18 \* 3 = 6
- 6 \> 0
- mod(48, 6) = 0
- mod(18, 6) = 0

### check 1 holds(larger, 6, 5, -7)

Clause 15, line 67:

?name = larger, ?divisor = 6, ?s = 5, ?t = -7, ?a = 270, ?b = 192

- identity(larger, 6, 5, -7)
- pair(larger, 270, 192)
- ?a must be a number
- ?s must be a number
- ?b must be a number
- ?t must be a number
- ?divisor must be a number
- 270 \* 5 + 192 \* -7 = 6
- 6 \> 0
- mod(270, 6) = 0
- mod(192, 6) = 0

### check 1 holds(large, 6, -649, 10155)

Clause 15, line 67:

?name = large, ?divisor = 6, ?s = -649, ?t = 10155, ?a = 123456, ?b = 7890

- identity(large, 6, -649, 10155)
- pair(large, 123456, 7890)
- ?a must be a number
- ?s must be a number
- ?b must be a number
- ?t must be a number
- ?divisor must be a number
- 123456 \* -649 + 7890 \* 10155 = 6
- 6 \> 0
- mod(123456, 6) = 0
- mod(7890, 6) = 0

### check 1 holds(coprime, 1, 215, -47)

Clause 15, line 67:

?name = coprime, ?divisor = 1, ?s = 215, ?t = -47, ?a = 101, ?b = 462

- identity(coprime, 1, 215, -47)
- pair(coprime, 101, 462)
- ?a must be a number
- ?s must be a number
- ?b must be a number
- ?t must be a number
- ?divisor must be a number
- 101 \* 215 + 462 \* -47 = 1
- 1 \> 0
- mod(101, 1) = 0
- mod(462, 1) = 0

## Derived facts

### question 1(?A, ?B, ?C, ?D)

- question 1(zero right, 5, 1, 0)
- question 1(zero left, 5, 0, 1)
- question 1(negative, 9, 1, 1)
- question 1(common factor, 6, -1, 3)
- question 1(larger, 6, 5, -7)
- question 1(large, 6, -649, 10155)
- question 1(coprime, 1, 215, -47)

### identity(?A, ?B, ?C, ?D)

- identity(zero right, 5, 1, 0)
- identity(zero left, 5, 0, 1)
- identity(negative, 9, 1, 1)
- identity(common factor, 6, -1, 3)
- identity(larger, 6, 5, -7)
- identity(large, 6, -649, 10155)
- identity(coprime, 1, 215, -47)

### lines(?A, ?B, ?C, ?D, ?E, ?F, ?G, ?H)

- lines(common factor, 0, 48, 1, 0, 18, 0, 1)
- lines(coprime, 0, 101, 1, 0, 462, 0, 1)
- lines(zero left, 0, 0, 1, 0, 5, 0, 1)
- lines(zero right, 0, 5, 1, 0, 0, 0, 1)
- lines(larger, 0, 270, 1, 0, 192, 0, 1)
- lines(negative, 0, -27, 1, 0, 36, 0, 1)
- lines(large, 0, 123456, 1, 0, 7890, 0, 1)
- lines(common factor, 1, 18, 0, 1, 12, 1, -2)
- lines(coprime, 1, 462, 0, 1, 101, 1, 0)
- lines(zero left, 1, 5, 0, 1, 0, 1, 0)
- lines(larger, 1, 192, 0, 1, 78, 1, -1)
- lines(negative, 1, 36, 0, 1, 9, 1, 1)
- lines(large, 1, 7890, 0, 1, 5106, 1, -15)
- lines(common factor, 2, 12, 1, -2, 6, -1, 3)
- lines(coprime, 2, 101, 1, 0, 58, -4, 1)
- lines(larger, 2, 78, 1, -1, 36, -2, 3)
- lines(negative, 2, 9, 1, 1, 0, -4, -3)
- lines(large, 2, 5106, 1, -15, 2784, -1, 16)
- lines(common factor, 3, 6, -1, 3, 0, 3, -8)
- lines(coprime, 3, 58, -4, 1, 43, 5, -1)
- lines(larger, 3, 36, -2, 3, 6, 5, -7)
- lines(large, 3, 2784, -1, 16, 2322, 2, -31)
- lines(coprime, 4, 43, 5, -1, 15, -9, 2)
- lines(larger, 4, 6, 5, -7, 0, -32, 45)
- lines(large, 4, 2322, 2, -31, 462, -3, 47)
- lines(coprime, 5, 15, -9, 2, 13, 23, -5)
- lines(large, 5, 462, -3, 47, 12, 17, -266)
- lines(coprime, 6, 13, 23, -5, 2, -32, 7)
- lines(large, 6, 12, 17, -266, 6, -649, 10155)
- lines(coprime, 7, 2, -32, 7, 1, 215, -47)
- lines(large, 7, 6, -649, 10155, 0, 1315, -20576)
- lines(coprime, 8, 1, 215, -47, 0, -462, 101)

### check 1 holds(?A, ?B, ?C, ?D)

- check 1 holds(zero right, 5, 1, 0)
- check 1 holds(zero left, 5, 0, 1)
- check 1 holds(negative, 9, 1, 1)
- check 1 holds(common factor, 6, -1, 3)
- check 1 holds(larger, 6, 5, -7)
- check 1 holds(large, 6, -649, 10155)
- check 1 holds(coprime, 1, 215, -47)

### check 1 fails(?A, ?B, ?C, ?D)

No answers.

## Calls

### question 1(?A, ?B, ?C, ?D)

- question 1(zero right, 5, 1, 0)
- question 1(zero left, 5, 0, 1)
- question 1(negative, 9, 1, 1)
- question 1(common factor, 6, -1, 3)
- question 1(larger, 6, 5, -7)
- question 1(large, 6, -649, 10155)
- question 1(coprime, 1, 215, -47)

### identity(?E, ?F, ?G, ?H)

- identity(zero right, 5, 1, 0)
- identity(zero left, 5, 0, 1)
- identity(negative, 9, 1, 1)
- identity(common factor, 6, -1, 3)
- identity(larger, 6, 5, -7)
- identity(large, 6, -649, 10155)
- identity(coprime, 1, 215, -47)

### lines(?I, ?J, ?K, ?L, ?M, 0, ?N, ?O)

- lines(zero right, 0, 5, 1, 0, 0, 0, 1)
- lines(zero left, 1, 5, 0, 1, 0, 1, 0)
- lines(negative, 2, 9, 1, 1, 0, -4, -3)
- lines(common factor, 3, 6, -1, 3, 0, 3, -8)
- lines(larger, 4, 6, 5, -7, 0, -32, 45)
- lines(large, 7, 6, -649, 10155, 0, 1315, -20576)
- lines(coprime, 8, 1, 215, -47, 0, -462, 101)

### md:ordered(5)

Yes.

### md:number(5)

Yes.

### md:compare(gt, 5, 0)

Yes.

### md:order(5, 0, ?P)

- md:order(5, 0, "\>")

### md:srl\_compare(5, 0, ?Q)

- md:srl\_compare(5, 0, "\>")

### md:ordered(9)

Yes.

### md:number(9)

Yes.

### md:compare(gt, 9, 0)

Yes.

### md:order(9, 0, ?R)

- md:order(9, 0, "\>")

### md:srl\_compare(9, 0, ?S)

- md:srl\_compare(9, 0, "\>")

### md:ordered(6)

Yes.

### md:number(6)

Yes.

### md:compare(gt, 6, 0)

Yes.

### md:order(6, 0, ?T)

- md:order(6, 0, "\>")

### md:srl\_compare(6, 0, ?U)

- md:srl\_compare(6, 0, "\>")

### md:ordered(1)

Yes.

### md:number(1)

Yes.

### md:compare(gt, 1, 0)

Yes.

### md:order(1, 0, ?V)

- md:order(1, 0, "\>")

### md:srl\_compare(1, 0, ?W)

- md:srl\_compare(1, 0, "\>")

### md:compare(lt, 5, 0)

No.

### md:compare(lt, 9, 0)

No.

### md:compare(lt, 6, 0)

No.

### md:compare(lt, 1, 0)

No.

### lines(?X, ?Y, ?Z, ?A1, ?B1, ?C1, ?D1, ?E1)

- lines(common factor, 0, 48, 1, 0, 18, 0, 1)
- lines(coprime, 0, 101, 1, 0, 462, 0, 1)
- lines(zero left, 0, 0, 1, 0, 5, 0, 1)
- lines(zero right, 0, 5, 1, 0, 0, 0, 1)
- lines(larger, 0, 270, 1, 0, 192, 0, 1)
- lines(negative, 0, -27, 1, 0, 36, 0, 1)
- lines(large, 0, 123456, 1, 0, 7890, 0, 1)
- lines(common factor, 1, 18, 0, 1, 12, 1, -2)
- lines(coprime, 1, 462, 0, 1, 101, 1, 0)
- lines(zero left, 1, 5, 0, 1, 0, 1, 0)
- lines(larger, 1, 192, 0, 1, 78, 1, -1)
- lines(negative, 1, 36, 0, 1, 9, 1, 1)
- lines(large, 1, 7890, 0, 1, 5106, 1, -15)
- lines(common factor, 2, 12, 1, -2, 6, -1, 3)
- lines(coprime, 2, 101, 1, 0, 58, -4, 1)
- lines(larger, 2, 78, 1, -1, 36, -2, 3)
- lines(negative, 2, 9, 1, 1, 0, -4, -3)
- lines(large, 2, 5106, 1, -15, 2784, -1, 16)
- lines(common factor, 3, 6, -1, 3, 0, 3, -8)
- lines(coprime, 3, 58, -4, 1, 43, 5, -1)
- lines(larger, 3, 36, -2, 3, 6, 5, -7)
- lines(large, 3, 2784, -1, 16, 2322, 2, -31)
- lines(coprime, 4, 43, 5, -1, 15, -9, 2)
- lines(larger, 4, 6, 5, -7, 0, -32, 45)
- lines(large, 4, 2322, 2, -31, 462, -3, 47)
- lines(coprime, 5, 15, -9, 2, 13, 23, -5)
- lines(large, 5, 462, -3, 47, 12, 17, -266)
- lines(coprime, 6, 13, 23, -5, 2, -32, 7)
- lines(large, 6, 12, 17, -266, 6, -649, 10155)
- lines(coprime, 7, 2, -32, 7, 1, 215, -47)
- lines(large, 7, 6, -649, 10155, 0, 1315, -20576)
- lines(coprime, 8, 1, 215, -47, 0, -462, 101)

### md:number(0)

Yes.

### md:is(?F1, md:native(`add(0, 1)`, \[0\]))

- md:is(1, md:native(`add(0, 1)`, \[0\]))

### md:eval(md:native(`add(0, 1)`, \[0\]), ?G1)

- md:eval(md:native(`add(0, 1)`, \[0\]), 1)

### md:all\_native(\[0\])

Yes.

### md:ordered(100)

Yes.

### md:number(100)

Yes.

### md:compare(le, 1, 100)

Yes.

### md:order(1, 100, ?H1)

- md:order(1, 100, "\<")

### md:srl\_compare(1, 100, ?I1)

- md:srl\_compare(1, 100, "\<")

### md:number(48)

Yes.

### md:number(18)

Yes.

### md:is(?J1, md:native(`mod(48, abs(18))`, \[48, 18\]))

- md:is(12, md:native(`mod(48, abs(18))`, \[48, 18\]))

### md:eval(md:native(`mod(48, abs(18))`, \[48, 18\]), ?K1)

- md:eval(md:native(`mod(48, abs(18))`, \[48, 18\]), 12)

### md:all\_native(\[48, 18\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:is(?L1, `div(struct('md:native', sub(48, 12), [48, 12]), 18)`)

- md:is(2, `div(struct('md:native', sub(48, 12), [48, 12]), 18)`)

### md:eval(`div(struct('md:native', sub(48, 12), [48, 12]), 18)`, ?M1)

- md:eval(`div(struct('md:native', sub(48, 12), [48, 12]), 18)`, 2)

### md:eval\_args(\[md:native(`sub(48, 12)`, \[48, 12\]), 18\], ?N1)

- md:eval\_args(\[md:native(`sub(48, 12)`, \[48, 12\]), 18\], \[36, 18\])

### md:eval(md:native(`sub(48, 12)`, \[48, 12\]), ?O1)

- md:eval(md:native(`sub(48, 12)`, \[48, 12\]), 36)

### md:all\_native(\[48, 12\])

Yes.

### md:apply(div, \[36, 18\], ?P1)

- md:apply(div, \[36, 18\], 2)

### md:calculate(div, \[36, 18\], ?Q1)

- md:calculate(div, \[36, 18\], 2)

### md:srl\_calculate(div, `decimal(36, 0)`, `decimal(18, 0)`, `decimal(R1, S1)`)

- md:srl\_calculate(div, `decimal(36, 0)`, `decimal(18, 0)`, `decimal(2, 0)`)

### md:srl\_decimal\_places(1, 2, ?T1)

- md:srl\_decimal\_places(1, 2, 0)

### md:srl\_decimal\_factors(1, 2, 0, ?U1, ?V1)

- md:srl\_decimal\_factors(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 2, 0, ?W1, ?X1)

- md:srl\_decimal\_factors\_(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors(1, 5, 0, ?Y1, ?Z1)

- md:srl\_decimal\_factors(1, 5, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 5, 0, ?A2, ?B2)

- md:srl\_decimal\_factors\_(1, 5, 0, 1, 0)

### md:srl\_decimal\_precision(1, 2, 1, 0, 0, ?C2)

- md:srl\_decimal\_precision(1, 2, 1, 0, 0, 0)

### md:srl\_decimal\_round(2, 0, 1, ?D2)

- md:srl\_decimal\_round(2, 0, 1, 2)

### md:srl\_decimal\_round\_(-1, 2, ?E2)

- md:srl\_decimal\_round\_(-1, 2, 2)

### md:srl\_decimal\_quotient\_sign(36, 18, 2, ?F2)

- md:srl\_decimal\_quotient\_sign(36, 18, 2, 2)

### md:srl\_float\_operand(`decimal(36, 0)`)

No.

### md:shortest(2, 0, ?G2)

- md:shortest(2, 0, 2)

### md:is(?H2, md:native(`sub(1, mul(2, 0))`, \[1, 2, 0\]))

- md:is(1, md:native(`sub(1, mul(2, 0))`, \[1, 2, 0\]))

### md:eval(md:native(`sub(1, mul(2, 0))`, \[1, 2, 0\]), ?I2)

- md:eval(md:native(`sub(1, mul(2, 0))`, \[1, 2, 0\]), 1)

### md:all\_native(\[1, 2, 0\])

Yes.

### md:is(?J2, md:native(`sub(0, mul(2, 1))`, \[0, 2, 1\]))

- md:is(-2, md:native(`sub(0, mul(2, 1))`, \[0, 2, 1\]))

### md:eval(md:native(`sub(0, mul(2, 1))`, \[0, 2, 1\]), ?K2)

- md:eval(md:native(`sub(0, mul(2, 1))`, \[0, 2, 1\]), -2)

### md:all\_native(\[0, 2, 1\])

Yes.

### md:all\_native(\[1\])

Yes.

### md:number(101)

Yes.

### md:number(462)

Yes.

### md:is(?J1, md:native(`mod(101, abs(462))`, \[101, 462\]))

- md:is(101, md:native(`mod(101, abs(462))`, \[101, 462\]))

### md:eval(md:native(`mod(101, abs(462))`, \[101, 462\]), ?L2)

- md:eval(md:native(`mod(101, abs(462))`, \[101, 462\]), 101)

### md:all\_native(\[101, 462\])

Yes.

### md:is(?L1, `div(struct('md:native', sub(101, 101), [101, 101]), 462)`)

- md:is(0, `div(struct('md:native', sub(101, 101), [101, 101]), 462)`)

### md:eval(`div(struct('md:native', sub(101, 101), [101, 101]), 462)`, ?M2)

- md:eval(`div(struct('md:native', sub(101, 101), [101, 101]), 462)`, 0)

### md:eval\_args(\[md:native(`sub(101, 101)`, \[101, 101\]), 462\], ?N2)

- md:eval\_args(\[md:native(`sub(101, 101)`, \[101, 101\]), 462\], \[0, 462\])

### md:eval(md:native(`sub(101, 101)`, \[101, 101\]), ?O2)

- md:eval(md:native(`sub(101, 101)`, \[101, 101\]), 0)

### md:all\_native(\[101, 101\])

Yes.

### md:apply(div, \[0, 462\], ?P2)

- md:apply(div, \[0, 462\], 0)

### md:calculate(div, \[0, 462\], ?Q2)

- md:calculate(div, \[0, 462\], 0)

### md:srl\_calculate(div, `decimal(0, 0)`, `decimal(462, 0)`, `decimal(R2, S2)`)

- md:srl\_calculate(div, `decimal(0, 0)`, `decimal(462, 0)`, `decimal(0, 0)`)

### md:srl\_decimal\_places(1, 0, ?T2)

- md:srl\_decimal\_places(1, 0, 0)

### md:srl\_decimal\_precision(1, 0, 1, 0, 0, ?U2)

- md:srl\_decimal\_precision(1, 0, 1, 0, 0, 0)

### md:srl\_decimal\_round(0, 0, 1, ?V2)

- md:srl\_decimal\_round(0, 0, 1, 0)

### md:srl\_decimal\_round\_(-1, 0, ?W2)

- md:srl\_decimal\_round\_(-1, 0, 0)

### md:srl\_decimal\_quotient\_sign(0, 462, 0, ?X2)

- md:srl\_decimal\_quotient\_sign(0, 462, 0, 0)

### md:srl\_float\_operand(`decimal(0, 0)`)

No.

### md:shortest(0, 0, ?Y2)

- md:shortest(0, 0, 0)

### md:is(?H2, md:native(`sub(1, mul(0, 0))`, \[1, 0, 0\]))

- md:is(1, md:native(`sub(1, mul(0, 0))`, \[1, 0, 0\]))

### md:eval(md:native(`sub(1, mul(0, 0))`, \[1, 0, 0\]), ?Z2)

- md:eval(md:native(`sub(1, mul(0, 0))`, \[1, 0, 0\]), 1)

### md:all\_native(\[1, 0, 0\])

Yes.

### md:is(?J2, md:native(`sub(0, mul(0, 1))`, \[0, 0, 1\]))

- md:is(0, md:native(`sub(0, mul(0, 1))`, \[0, 0, 1\]))

### md:eval(md:native(`sub(0, mul(0, 1))`, \[0, 0, 1\]), ?A3)

- md:eval(md:native(`sub(0, mul(0, 1))`, \[0, 0, 1\]), 0)

### md:all\_native(\[0, 0, 1\])

Yes.

### md:is(?J1, md:native(`mod(0, abs(5))`, \[0, 5\]))

- md:is(0, md:native(`mod(0, abs(5))`, \[0, 5\]))

### md:eval(md:native(`mod(0, abs(5))`, \[0, 5\]), ?B3)

- md:eval(md:native(`mod(0, abs(5))`, \[0, 5\]), 0)

### md:all\_native(\[0, 5\])

Yes.

### md:is(?L1, `div(struct('md:native', sub(0, 0), [0, 0]), 5)`)

- md:is(0, `div(struct('md:native', sub(0, 0), [0, 0]), 5)`)

### md:eval(`div(struct('md:native', sub(0, 0), [0, 0]), 5)`, ?C3)

- md:eval(`div(struct('md:native', sub(0, 0), [0, 0]), 5)`, 0)

### md:eval\_args(\[md:native(`sub(0, 0)`, \[0, 0\]), 5\], ?D3)

- md:eval\_args(\[md:native(`sub(0, 0)`, \[0, 0\]), 5\], \[0, 5\])

### md:eval(md:native(`sub(0, 0)`, \[0, 0\]), ?E3)

- md:eval(md:native(`sub(0, 0)`, \[0, 0\]), 0)

### md:all\_native(\[0, 0\])

Yes.

### md:apply(div, \[0, 5\], ?F3)

- md:apply(div, \[0, 5\], 0)

### md:calculate(div, \[0, 5\], ?G3)

- md:calculate(div, \[0, 5\], 0)

### md:srl\_calculate(div, `decimal(0, 0)`, `decimal(5, 0)`, `decimal(H3, I3)`)

- md:srl\_calculate(div, `decimal(0, 0)`, `decimal(5, 0)`, `decimal(0, 0)`)

### md:srl\_decimal\_quotient\_sign(0, 5, 0, ?J3)

- md:srl\_decimal\_quotient\_sign(0, 5, 0, 0)

### md:number(270)

Yes.

### md:number(192)

Yes.

### md:is(?J1, md:native(`mod(270, abs(192))`, \[270, 192\]))

- md:is(78, md:native(`mod(270, abs(192))`, \[270, 192\]))

### md:eval(md:native(`mod(270, abs(192))`, \[270, 192\]), ?K3)

- md:eval(md:native(`mod(270, abs(192))`, \[270, 192\]), 78)

### md:all\_native(\[270, 192\])

Yes.

### md:is(?L1, `div(struct('md:native', sub(270, 78), [270, 78]), 192)`)

- md:is(1, `div(struct('md:native', sub(270, 78), [270, 78]), 192)`)

### md:eval(`div(struct('md:native', sub(270, 78), [270, 78]), 192)`, ?L3)

- md:eval(`div(struct('md:native', sub(270, 78), [270, 78]), 192)`, 1)

### md:eval\_args(\[md:native(`sub(270, 78)`, \[270, 78\]), 192\], ?M3)

- md:eval\_args(\[md:native(`sub(270, 78)`, \[270, 78\]), 192\], \[192, 192\])

### md:eval(md:native(`sub(270, 78)`, \[270, 78\]), ?N3)

- md:eval(md:native(`sub(270, 78)`, \[270, 78\]), 192)

### md:all\_native(\[270, 78\])

Yes.

### md:apply(div, \[192, 192\], ?O3)

- md:apply(div, \[192, 192\], 1)

### md:calculate(div, \[192, 192\], ?P3)

- md:calculate(div, \[192, 192\], 1)

### md:srl\_calculate(div, `decimal(192, 0)`, `decimal(192, 0)`, `decimal(Q3, R3)`)

- md:srl\_calculate(div, `decimal(192, 0)`, `decimal(192, 0)`, `decimal(1, 0)`)

### md:srl\_decimal\_places(1, 1, ?S3)

- md:srl\_decimal\_places(1, 1, 0)

### md:srl\_decimal\_precision(1, 1, 1, 0, 0, ?T3)

- md:srl\_decimal\_precision(1, 1, 1, 0, 0, 0)

### md:srl\_decimal\_round(1, 0, 1, ?U3)

- md:srl\_decimal\_round(1, 0, 1, 1)

### md:srl\_decimal\_round\_(-1, 1, ?V3)

- md:srl\_decimal\_round\_(-1, 1, 1)

### md:srl\_decimal\_quotient\_sign(192, 192, 1, ?W3)

- md:srl\_decimal\_quotient\_sign(192, 192, 1, 1)

### md:srl\_float\_operand(`decimal(192, 0)`)

No.

### md:shortest(1, 0, ?X3)

- md:shortest(1, 0, 1)

### md:is(?H2, md:native(`sub(1, mul(1, 0))`, \[1, 1, 0\]))

- md:is(1, md:native(`sub(1, mul(1, 0))`, \[1, 1, 0\]))

### md:eval(md:native(`sub(1, mul(1, 0))`, \[1, 1, 0\]), ?Y3)

- md:eval(md:native(`sub(1, mul(1, 0))`, \[1, 1, 0\]), 1)

### md:all\_native(\[1, 1, 0\])

Yes.

### md:is(?J2, md:native(`sub(0, mul(1, 1))`, \[0, 1, 1\]))

- md:is(-1, md:native(`sub(0, mul(1, 1))`, \[0, 1, 1\]))

### md:eval(md:native(`sub(0, mul(1, 1))`, \[0, 1, 1\]), ?Z3)

- md:eval(md:native(`sub(0, mul(1, 1))`, \[0, 1, 1\]), -1)

### md:all\_native(\[0, 1, 1\])

Yes.

### md:number(-27)

Yes.

### md:number(36)

Yes.

### md:is(?J1, md:native(`mod(-27, abs(36))`, \[-27, 36\]))

- md:is(9, md:native(`mod(-27, abs(36))`, \[-27, 36\]))

### md:eval(md:native(`mod(-27, abs(36))`, \[-27, 36\]), ?A4)

- md:eval(md:native(`mod(-27, abs(36))`, \[-27, 36\]), 9)

### md:all\_native(\[-27, 36\])

Yes.

### md:is(?L1, `div(struct('md:native', sub(-27, 9), [-27, 9]), 36)`)

- md:is(-1, `div(struct('md:native', sub(-27, 9), [-27, 9]), 36)`)

### md:eval(`div(struct('md:native', sub(-27, 9), [-27, 9]), 36)`, ?B4)

- md:eval(`div(struct('md:native', sub(-27, 9), [-27, 9]), 36)`, -1)

### md:eval\_args(\[md:native(`sub(-27, 9)`, \[-27, 9\]), 36\], ?C4)

- md:eval\_args(\[md:native(`sub(-27, 9)`, \[-27, 9\]), 36\], \[-36, 36\])

### md:eval(md:native(`sub(-27, 9)`, \[-27, 9\]), ?D4)

- md:eval(md:native(`sub(-27, 9)`, \[-27, 9\]), -36)

### md:all\_native(\[-27, 9\])

Yes.

### md:apply(div, \[-36, 36\], ?E4)

- md:apply(div, \[-36, 36\], -1)

### md:calculate(div, \[-36, 36\], ?F4)

- md:calculate(div, \[-36, 36\], -1)

### md:srl\_calculate(div, `decimal(-36, 0)`, `decimal(36, 0)`, `decimal(G4, H4)`)

- md:srl\_calculate(div, `decimal(-36, 0)`, `decimal(36, 0)`, `decimal(-1, 0)`)

### md:srl\_decimal\_quotient\_sign(-36, 36, 1, ?I4)

- md:srl\_decimal\_quotient\_sign(-36, 36, 1, -1)

### md:srl\_float\_operand(`decimal(-36, 0)`)

No.

### md:shortest(-1, 0, ?J4)

- md:shortest(-1, 0, -1)

### md:is(?H2, md:native(`sub(1, mul(-1, 0))`, \[1, -1, 0\]))

- md:is(1, md:native(`sub(1, mul(-1, 0))`, \[1, -1, 0\]))

### md:eval(md:native(`sub(1, mul(-1, 0))`, \[1, -1, 0\]), ?K4)

- md:eval(md:native(`sub(1, mul(-1, 0))`, \[1, -1, 0\]), 1)

### md:all\_native(\[1, -1, 0\])

Yes.

### md:is(?J2, md:native(`sub(0, mul(-1, 1))`, \[0, -1, 1\]))

- md:is(1, md:native(`sub(0, mul(-1, 1))`, \[0, -1, 1\]))

### md:eval(md:native(`sub(0, mul(-1, 1))`, \[0, -1, 1\]), ?L4)

- md:eval(md:native(`sub(0, mul(-1, 1))`, \[0, -1, 1\]), 1)

### md:all\_native(\[0, -1, 1\])

Yes.

### md:number(123456)

Yes.

### md:number(7890)

Yes.

### md:is(?J1, md:native(`mod(123456, abs(7890))`, \[123456, 7890\]))

- md:is(5106, md:native(`mod(123456, abs(7890))`, \[123456, 7890\]))

### md:eval(md:native(`mod(123456, abs(7890))`, \[123456, 7890\]), ?M4)

- md:eval(md:native(`mod(123456, abs(7890))`, \[123456, 7890\]), 5106)

### md:all\_native(\[123456, 7890\])

Yes.

### md:is(?L1, `div(struct('md:native', sub(123456, 5106), [123456, 5106]), 7890)`)

- md:is(15, `div(struct('md:native', sub(123456, 5106), [123456, 5106]), 7890)`)

### md:eval(`div(struct('md:native', sub(123456, 5106), [123456, 5106]), 7890)`, ?N4)

- md:eval(`div(struct('md:native', sub(123456, 5106), [123456, 5106]), 7890)`, 15)

### md:eval\_args(\[md:native(`sub(123456, 5106)`, \[123456, 5106\]), 7890\], ?O4)

- md:eval\_args(\[md:native(`sub(123456, 5106)`, \[123456, 5106\]), 7890\], \[118350, 7890\])

### md:eval(md:native(`sub(123456, 5106)`, \[123456, 5106\]), ?P4)

- md:eval(md:native(`sub(123456, 5106)`, \[123456, 5106\]), 118350)

### md:all\_native(\[123456, 5106\])

Yes.

### md:apply(div, \[118350, 7890\], ?Q4)

- md:apply(div, \[118350, 7890\], 15)

### md:calculate(div, \[118350, 7890\], ?R4)

- md:calculate(div, \[118350, 7890\], 15)

### md:srl\_calculate(div, `decimal(118350, 0)`, `decimal(7890, 0)`, `decimal(S4, T4)`)

- md:srl\_calculate(div, `decimal(118350, 0)`, `decimal(7890, 0)`, `decimal(15, 0)`)

### md:srl\_decimal\_places(1, 15, ?U4)

- md:srl\_decimal\_places(1, 15, 0)

### md:srl\_decimal\_precision(1, 15, 1, 0, 0, ?V4)

- md:srl\_decimal\_precision(1, 15, 1, 0, 0, 0)

### md:srl\_decimal\_round(15, 0, 1, ?W4)

- md:srl\_decimal\_round(15, 0, 1, 15)

### md:srl\_decimal\_round\_(-1, 15, ?X4)

- md:srl\_decimal\_round\_(-1, 15, 15)

### md:srl\_decimal\_quotient\_sign(118350, 7890, 15, ?Y4)

- md:srl\_decimal\_quotient\_sign(118350, 7890, 15, 15)

### md:srl\_float\_operand(`decimal(118350, 0)`)

No.

### md:shortest(15, 0, ?Z4)

- md:shortest(15, 0, 15)

### md:is(?H2, md:native(`sub(1, mul(15, 0))`, \[1, 15, 0\]))

- md:is(1, md:native(`sub(1, mul(15, 0))`, \[1, 15, 0\]))

### md:eval(md:native(`sub(1, mul(15, 0))`, \[1, 15, 0\]), ?A5)

- md:eval(md:native(`sub(1, mul(15, 0))`, \[1, 15, 0\]), 1)

### md:all\_native(\[1, 15, 0\])

Yes.

### md:is(?J2, md:native(`sub(0, mul(15, 1))`, \[0, 15, 1\]))

- md:is(-15, md:native(`sub(0, mul(15, 1))`, \[0, 15, 1\]))

### md:eval(md:native(`sub(0, mul(15, 1))`, \[0, 15, 1\]), ?B5)

- md:eval(md:native(`sub(0, mul(15, 1))`, \[0, 15, 1\]), -15)

### md:all\_native(\[0, 15, 1\])

Yes.

### md:is(?F1, md:native(`add(1, 1)`, \[1\]))

- md:is(2, md:native(`add(1, 1)`, \[1\]))

### md:eval(md:native(`add(1, 1)`, \[1\]), ?C5)

- md:eval(md:native(`add(1, 1)`, \[1\]), 2)

### md:compare(le, 2, 100)

Yes.

### md:order(2, 100, ?D5)

- md:order(2, 100, "\<")

### md:srl\_compare(2, 100, ?E5)

- md:srl\_compare(2, 100, "\<")

### md:number(12)

Yes.

### md:is(?J1, md:native(`mod(18, abs(12))`, \[18, 12\]))

- md:is(6, md:native(`mod(18, abs(12))`, \[18, 12\]))

### md:eval(md:native(`mod(18, abs(12))`, \[18, 12\]), ?F5)

- md:eval(md:native(`mod(18, abs(12))`, \[18, 12\]), 6)

### md:all\_native(\[18, 12\])

Yes.

### md:is(?L1, `div(struct('md:native', sub(18, 6), [18, 6]), 12)`)

- md:is(1, `div(struct('md:native', sub(18, 6), [18, 6]), 12)`)

### md:eval(`div(struct('md:native', sub(18, 6), [18, 6]), 12)`, ?G5)

- md:eval(`div(struct('md:native', sub(18, 6), [18, 6]), 12)`, 1)

### md:eval\_args(\[md:native(`sub(18, 6)`, \[18, 6\]), 12\], ?H5)

- md:eval\_args(\[md:native(`sub(18, 6)`, \[18, 6\]), 12\], \[12, 12\])

### md:eval(md:native(`sub(18, 6)`, \[18, 6\]), ?I5)

- md:eval(md:native(`sub(18, 6)`, \[18, 6\]), 12)

### md:all\_native(\[18, 6\])

Yes.

### md:apply(div, \[12, 12\], ?J5)

- md:apply(div, \[12, 12\], 1)

### md:calculate(div, \[12, 12\], ?K5)

- md:calculate(div, \[12, 12\], 1)

### md:srl\_calculate(div, `decimal(12, 0)`, `decimal(12, 0)`, `decimal(L5, M5)`)

- md:srl\_calculate(div, `decimal(12, 0)`, `decimal(12, 0)`, `decimal(1, 0)`)

### md:srl\_decimal\_quotient\_sign(12, 12, 1, ?N5)

- md:srl\_decimal\_quotient\_sign(12, 12, 1, 1)

### md:srl\_float\_operand(`decimal(12, 0)`)

No.

### md:number(-2)

Yes.

### md:is(?J2, md:native(`sub(1, mul(1, -2))`, \[1, 1, -2\]))

- md:is(3, md:native(`sub(1, mul(1, -2))`, \[1, 1, -2\]))

### md:eval(md:native(`sub(1, mul(1, -2))`, \[1, 1, -2\]), ?O5)

- md:eval(md:native(`sub(1, mul(1, -2))`, \[1, 1, -2\]), 3)

### md:all\_native(\[1, 1, -2\])

Yes.

### md:all\_native(\[-2\])

Yes.

### md:is(?J1, md:native(`mod(462, abs(101))`, \[462, 101\]))

- md:is(58, md:native(`mod(462, abs(101))`, \[462, 101\]))

### md:eval(md:native(`mod(462, abs(101))`, \[462, 101\]), ?P5)

- md:eval(md:native(`mod(462, abs(101))`, \[462, 101\]), 58)

### md:all\_native(\[462, 101\])

Yes.

### md:is(?L1, `div(struct('md:native', sub(462, 58), [462, 58]), 101)`)

- md:is(4, `div(struct('md:native', sub(462, 58), [462, 58]), 101)`)

### md:eval(`div(struct('md:native', sub(462, 58), [462, 58]), 101)`, ?Q5)

- md:eval(`div(struct('md:native', sub(462, 58), [462, 58]), 101)`, 4)

### md:eval\_args(\[md:native(`sub(462, 58)`, \[462, 58\]), 101\], ?R5)

- md:eval\_args(\[md:native(`sub(462, 58)`, \[462, 58\]), 101\], \[404, 101\])

### md:eval(md:native(`sub(462, 58)`, \[462, 58\]), ?S5)

- md:eval(md:native(`sub(462, 58)`, \[462, 58\]), 404)

### md:all\_native(\[462, 58\])

Yes.

### md:apply(div, \[404, 101\], ?T5)

- md:apply(div, \[404, 101\], 4)

### md:calculate(div, \[404, 101\], ?U5)

- md:calculate(div, \[404, 101\], 4)

### md:srl\_calculate(div, `decimal(404, 0)`, `decimal(101, 0)`, `decimal(V5, W5)`)

- md:srl\_calculate(div, `decimal(404, 0)`, `decimal(101, 0)`, `decimal(4, 0)`)

### md:srl\_decimal\_places(1, 4, ?X5)

- md:srl\_decimal\_places(1, 4, 0)

### md:srl\_decimal\_precision(1, 4, 1, 0, 0, ?Y5)

- md:srl\_decimal\_precision(1, 4, 1, 0, 0, 0)

### md:srl\_decimal\_round(4, 0, 1, ?Z5)

- md:srl\_decimal\_round(4, 0, 1, 4)

### md:srl\_decimal\_round\_(-1, 4, ?A6)

- md:srl\_decimal\_round\_(-1, 4, 4)

### md:srl\_decimal\_quotient\_sign(404, 101, 4, ?B6)

- md:srl\_decimal\_quotient\_sign(404, 101, 4, 4)

### md:srl\_float\_operand(`decimal(404, 0)`)

No.

### md:shortest(4, 0, ?C6)

- md:shortest(4, 0, 4)

### md:is(?H2, md:native(`sub(0, mul(4, 1))`, \[0, 4, 1\]))

- md:is(-4, md:native(`sub(0, mul(4, 1))`, \[0, 4, 1\]))

### md:eval(md:native(`sub(0, mul(4, 1))`, \[0, 4, 1\]), ?D6)

- md:eval(md:native(`sub(0, mul(4, 1))`, \[0, 4, 1\]), -4)

### md:all\_native(\[0, 4, 1\])

Yes.

### md:is(?J2, md:native(`sub(1, mul(4, 0))`, \[1, 4, 0\]))

- md:is(1, md:native(`sub(1, mul(4, 0))`, \[1, 4, 0\]))

### md:eval(md:native(`sub(1, mul(4, 0))`, \[1, 4, 0\]), ?E6)

- md:eval(md:native(`sub(1, mul(4, 0))`, \[1, 4, 0\]), 1)

### md:all\_native(\[1, 4, 0\])

Yes.

### md:number(78)

Yes.

### md:is(?J1, md:native(`mod(192, abs(78))`, \[192, 78\]))

- md:is(36, md:native(`mod(192, abs(78))`, \[192, 78\]))

### md:eval(md:native(`mod(192, abs(78))`, \[192, 78\]), ?F6)

- md:eval(md:native(`mod(192, abs(78))`, \[192, 78\]), 36)

### md:all\_native(\[192, 78\])

Yes.

### md:is(?L1, `div(struct('md:native', sub(192, 36), [192, 36]), 78)`)

- md:is(2, `div(struct('md:native', sub(192, 36), [192, 36]), 78)`)

### md:eval(`div(struct('md:native', sub(192, 36), [192, 36]), 78)`, ?G6)

- md:eval(`div(struct('md:native', sub(192, 36), [192, 36]), 78)`, 2)

### md:eval\_args(\[md:native(`sub(192, 36)`, \[192, 36\]), 78\], ?H6)

- md:eval\_args(\[md:native(`sub(192, 36)`, \[192, 36\]), 78\], \[156, 78\])

### md:eval(md:native(`sub(192, 36)`, \[192, 36\]), ?I6)

- md:eval(md:native(`sub(192, 36)`, \[192, 36\]), 156)

### md:all\_native(\[192, 36\])

Yes.

### md:apply(div, \[156, 78\], ?J6)

- md:apply(div, \[156, 78\], 2)

### md:calculate(div, \[156, 78\], ?K6)

- md:calculate(div, \[156, 78\], 2)

### md:srl\_calculate(div, `decimal(156, 0)`, `decimal(78, 0)`, `decimal(L6, M6)`)

- md:srl\_calculate(div, `decimal(156, 0)`, `decimal(78, 0)`, `decimal(2, 0)`)

### md:srl\_decimal\_quotient\_sign(156, 78, 2, ?N6)

- md:srl\_decimal\_quotient\_sign(156, 78, 2, 2)

### md:srl\_float\_operand(`decimal(156, 0)`)

No.

### md:number(-1)

Yes.

### md:is(?J2, md:native(`sub(1, mul(2, -1))`, \[1, 2, -1\]))

- md:is(3, md:native(`sub(1, mul(2, -1))`, \[1, 2, -1\]))

### md:eval(md:native(`sub(1, mul(2, -1))`, \[1, 2, -1\]), ?O6)

- md:eval(md:native(`sub(1, mul(2, -1))`, \[1, 2, -1\]), 3)

### md:all\_native(\[1, 2, -1\])

Yes.

### md:all\_native(\[-1\])

Yes.

### md:is(?J1, md:native(`mod(36, abs(9))`, \[36, 9\]))

- md:is(0, md:native(`mod(36, abs(9))`, \[36, 9\]))

### md:eval(md:native(`mod(36, abs(9))`, \[36, 9\]), ?P6)

- md:eval(md:native(`mod(36, abs(9))`, \[36, 9\]), 0)

### md:all\_native(\[36, 9\])

Yes.

### md:is(?L1, `div(struct('md:native', sub(36, 0), [36, 0]), 9)`)

- md:is(4, `div(struct('md:native', sub(36, 0), [36, 0]), 9)`)

### md:eval(`div(struct('md:native', sub(36, 0), [36, 0]), 9)`, ?Q6)

- md:eval(`div(struct('md:native', sub(36, 0), [36, 0]), 9)`, 4)

### md:eval\_args(\[md:native(`sub(36, 0)`, \[36, 0\]), 9\], ?R6)

- md:eval\_args(\[md:native(`sub(36, 0)`, \[36, 0\]), 9\], \[36, 9\])

### md:eval(md:native(`sub(36, 0)`, \[36, 0\]), ?S6)

- md:eval(md:native(`sub(36, 0)`, \[36, 0\]), 36)

### md:all\_native(\[36, 0\])

Yes.

### md:apply(div, \[36, 9\], ?T6)

- md:apply(div, \[36, 9\], 4)

### md:calculate(div, \[36, 9\], ?U6)

- md:calculate(div, \[36, 9\], 4)

### md:srl\_calculate(div, `decimal(36, 0)`, `decimal(9, 0)`, `decimal(V6, W6)`)

- md:srl\_calculate(div, `decimal(36, 0)`, `decimal(9, 0)`, `decimal(4, 0)`)

### md:srl\_decimal\_quotient\_sign(36, 9, 4, ?X6)

- md:srl\_decimal\_quotient\_sign(36, 9, 4, 4)

### md:is(?J2, md:native(`sub(1, mul(4, 1))`, \[1, 4, 1\]))

- md:is(-3, md:native(`sub(1, mul(4, 1))`, \[1, 4, 1\]))

### md:eval(md:native(`sub(1, mul(4, 1))`, \[1, 4, 1\]), ?Y6)

- md:eval(md:native(`sub(1, mul(4, 1))`, \[1, 4, 1\]), -3)

### md:all\_native(\[1, 4, 1\])

Yes.

### md:number(5106)

Yes.

### md:is(?J1, md:native(`mod(7890, abs(5106))`, \[7890, 5106\]))

- md:is(2784, md:native(`mod(7890, abs(5106))`, \[7890, 5106\]))

### md:eval(md:native(`mod(7890, abs(5106))`, \[7890, 5106\]), ?Z6)

- md:eval(md:native(`mod(7890, abs(5106))`, \[7890, 5106\]), 2784)

### md:all\_native(\[7890, 5106\])

Yes.

### md:is(?L1, `div(struct('md:native', sub(7890, 2784), [7890, 2784]), 5106)`)

- md:is(1, `div(struct('md:native', sub(7890, 2784), [7890, 2784]), 5106)`)

### md:eval(`div(struct('md:native', sub(7890, 2784), [7890, 2784]), 5106)`, ?A7)

- md:eval(`div(struct('md:native', sub(7890, 2784), [7890, 2784]), 5106)`, 1)

### md:eval\_args(\[md:native(`sub(7890, 2784)`, \[7890, 2784\]), 5106\], ?B7)

- md:eval\_args(\[md:native(`sub(7890, 2784)`, \[7890, 2784\]), 5106\], \[5106, 5106\])

### md:eval(md:native(`sub(7890, 2784)`, \[7890, 2784\]), ?C7)

- md:eval(md:native(`sub(7890, 2784)`, \[7890, 2784\]), 5106)

### md:all\_native(\[7890, 2784\])

Yes.

### md:apply(div, \[5106, 5106\], ?D7)

- md:apply(div, \[5106, 5106\], 1)

### md:calculate(div, \[5106, 5106\], ?E7)

- md:calculate(div, \[5106, 5106\], 1)

### md:srl\_calculate(div, `decimal(5106, 0)`, `decimal(5106, 0)`, `decimal(F7, G7)`)

- md:srl\_calculate(div, `decimal(5106, 0)`, `decimal(5106, 0)`, `decimal(1, 0)`)

### md:srl\_decimal\_quotient\_sign(5106, 5106, 1, ?H7)

- md:srl\_decimal\_quotient\_sign(5106, 5106, 1, 1)

### md:srl\_float\_operand(`decimal(5106, 0)`)

No.

### md:number(-15)

Yes.

### md:is(?J2, md:native(`sub(1, mul(1, -15))`, \[1, 1, -15\]))

- md:is(16, md:native(`sub(1, mul(1, -15))`, \[1, 1, -15\]))

### md:eval(md:native(`sub(1, mul(1, -15))`, \[1, 1, -15\]), ?I7)

- md:eval(md:native(`sub(1, mul(1, -15))`, \[1, 1, -15\]), 16)

### md:all\_native(\[1, 1, -15\])

Yes.

### md:all\_native(\[-15\])

Yes.

### md:number(2)

Yes.

### md:is(?F1, md:native(`add(2, 1)`, \[2\]))

- md:is(3, md:native(`add(2, 1)`, \[2\]))

### md:eval(md:native(`add(2, 1)`, \[2\]), ?J7)

- md:eval(md:native(`add(2, 1)`, \[2\]), 3)

### md:all\_native(\[2\])

Yes.

### md:compare(le, 3, 100)

Yes.

### md:order(3, 100, ?K7)

- md:order(3, 100, "\<")

### md:srl\_compare(3, 100, ?L7)

- md:srl\_compare(3, 100, "\<")

### md:is(?J1, md:native(`mod(12, abs(6))`, \[12, 6\]))

- md:is(0, md:native(`mod(12, abs(6))`, \[12, 6\]))

### md:eval(md:native(`mod(12, abs(6))`, \[12, 6\]), ?M7)

- md:eval(md:native(`mod(12, abs(6))`, \[12, 6\]), 0)

### md:all\_native(\[12, 6\])

Yes.

### md:is(?L1, `div(struct('md:native', sub(12, 0), [12, 0]), 6)`)

- md:is(2, `div(struct('md:native', sub(12, 0), [12, 0]), 6)`)

### md:eval(`div(struct('md:native', sub(12, 0), [12, 0]), 6)`, ?N7)

- md:eval(`div(struct('md:native', sub(12, 0), [12, 0]), 6)`, 2)

### md:eval\_args(\[md:native(`sub(12, 0)`, \[12, 0\]), 6\], ?O7)

- md:eval\_args(\[md:native(`sub(12, 0)`, \[12, 0\]), 6\], \[12, 6\])

### md:eval(md:native(`sub(12, 0)`, \[12, 0\]), ?P7)

- md:eval(md:native(`sub(12, 0)`, \[12, 0\]), 12)

### md:all\_native(\[12, 0\])

Yes.

### md:apply(div, \[12, 6\], ?Q7)

- md:apply(div, \[12, 6\], 2)

### md:calculate(div, \[12, 6\], ?R7)

- md:calculate(div, \[12, 6\], 2)

### md:srl\_calculate(div, `decimal(12, 0)`, `decimal(6, 0)`, `decimal(S7, T7)`)

- md:srl\_calculate(div, `decimal(12, 0)`, `decimal(6, 0)`, `decimal(2, 0)`)

### md:srl\_decimal\_quotient\_sign(12, 6, 2, ?U7)

- md:srl\_decimal\_quotient\_sign(12, 6, 2, 2)

### md:number(3)

Yes.

### md:is(?J2, md:native(`sub(-2, mul(2, 3))`, \[-2, 2, 3\]))

- md:is(-8, md:native(`sub(-2, mul(2, 3))`, \[-2, 2, 3\]))

### md:eval(md:native(`sub(-2, mul(2, 3))`, \[-2, 2, 3\]), ?V7)

- md:eval(md:native(`sub(-2, mul(2, 3))`, \[-2, 2, 3\]), -8)

### md:all\_native(\[-2, 2, 3\])

Yes.

### md:all\_native(\[3\])

Yes.

### md:number(58)

Yes.

### md:is(?J1, md:native(`mod(101, abs(58))`, \[101, 58\]))

- md:is(43, md:native(`mod(101, abs(58))`, \[101, 58\]))

### md:eval(md:native(`mod(101, abs(58))`, \[101, 58\]), ?W7)

- md:eval(md:native(`mod(101, abs(58))`, \[101, 58\]), 43)

### md:all\_native(\[101, 58\])

Yes.

### md:is(?L1, `div(struct('md:native', sub(101, 43), [101, 43]), 58)`)

- md:is(1, `div(struct('md:native', sub(101, 43), [101, 43]), 58)`)

### md:eval(`div(struct('md:native', sub(101, 43), [101, 43]), 58)`, ?X7)

- md:eval(`div(struct('md:native', sub(101, 43), [101, 43]), 58)`, 1)

### md:eval\_args(\[md:native(`sub(101, 43)`, \[101, 43\]), 58\], ?Y7)

- md:eval\_args(\[md:native(`sub(101, 43)`, \[101, 43\]), 58\], \[58, 58\])

### md:eval(md:native(`sub(101, 43)`, \[101, 43\]), ?Z7)

- md:eval(md:native(`sub(101, 43)`, \[101, 43\]), 58)

### md:all\_native(\[101, 43\])

Yes.

### md:apply(div, \[58, 58\], ?A8)

- md:apply(div, \[58, 58\], 1)

### md:calculate(div, \[58, 58\], ?B8)

- md:calculate(div, \[58, 58\], 1)

### md:srl\_calculate(div, `decimal(58, 0)`, `decimal(58, 0)`, `decimal(C8, D8)`)

- md:srl\_calculate(div, `decimal(58, 0)`, `decimal(58, 0)`, `decimal(1, 0)`)

### md:srl\_decimal\_quotient\_sign(58, 58, 1, ?E8)

- md:srl\_decimal\_quotient\_sign(58, 58, 1, 1)

### md:srl\_float\_operand(`decimal(58, 0)`)

No.

### md:number(-4)

Yes.

### md:is(?H2, md:native(`sub(1, mul(1, -4))`, \[1, 1, -4\]))

- md:is(5, md:native(`sub(1, mul(1, -4))`, \[1, 1, -4\]))

### md:eval(md:native(`sub(1, mul(1, -4))`, \[1, 1, -4\]), ?F8)

- md:eval(md:native(`sub(1, mul(1, -4))`, \[1, 1, -4\]), 5)

### md:all\_native(\[1, 1, -4\])

Yes.

### md:all\_native(\[-4\])

Yes.

### md:is(?J1, md:native(`mod(78, abs(36))`, \[78, 36\]))

- md:is(6, md:native(`mod(78, abs(36))`, \[78, 36\]))

### md:eval(md:native(`mod(78, abs(36))`, \[78, 36\]), ?G8)

- md:eval(md:native(`mod(78, abs(36))`, \[78, 36\]), 6)

### md:all\_native(\[78, 36\])

Yes.

### md:is(?L1, `div(struct('md:native', sub(78, 6), [78, 6]), 36)`)

- md:is(2, `div(struct('md:native', sub(78, 6), [78, 6]), 36)`)

### md:eval(`div(struct('md:native', sub(78, 6), [78, 6]), 36)`, ?H8)

- md:eval(`div(struct('md:native', sub(78, 6), [78, 6]), 36)`, 2)

### md:eval\_args(\[md:native(`sub(78, 6)`, \[78, 6\]), 36\], ?I8)

- md:eval\_args(\[md:native(`sub(78, 6)`, \[78, 6\]), 36\], \[72, 36\])

### md:eval(md:native(`sub(78, 6)`, \[78, 6\]), ?J8)

- md:eval(md:native(`sub(78, 6)`, \[78, 6\]), 72)

### md:all\_native(\[78, 6\])

Yes.

### md:apply(div, \[72, 36\], ?K8)

- md:apply(div, \[72, 36\], 2)

### md:calculate(div, \[72, 36\], ?L8)

- md:calculate(div, \[72, 36\], 2)

### md:srl\_calculate(div, `decimal(72, 0)`, `decimal(36, 0)`, `decimal(M8, N8)`)

- md:srl\_calculate(div, `decimal(72, 0)`, `decimal(36, 0)`, `decimal(2, 0)`)

### md:srl\_decimal\_quotient\_sign(72, 36, 2, ?O8)

- md:srl\_decimal\_quotient\_sign(72, 36, 2, 2)

### md:srl\_float\_operand(`decimal(72, 0)`)

No.

### md:is(?H2, md:native(`sub(1, mul(2, -2))`, \[1, 2, -2\]))

- md:is(5, md:native(`sub(1, mul(2, -2))`, \[1, 2, -2\]))

### md:eval(md:native(`sub(1, mul(2, -2))`, \[1, 2, -2\]), ?P8)

- md:eval(md:native(`sub(1, mul(2, -2))`, \[1, 2, -2\]), 5)

### md:all\_native(\[1, 2, -2\])

Yes.

### md:is(?J2, md:native(`sub(-1, mul(2, 3))`, \[-1, 2, 3\]))

- md:is(-7, md:native(`sub(-1, mul(2, 3))`, \[-1, 2, 3\]))

### md:eval(md:native(`sub(-1, mul(2, 3))`, \[-1, 2, 3\]), ?Q8)

- md:eval(md:native(`sub(-1, mul(2, 3))`, \[-1, 2, 3\]), -7)

### md:all\_native(\[-1, 2, 3\])

Yes.

### md:number(2784)

Yes.

### md:is(?J1, md:native(`mod(5106, abs(2784))`, \[5106, 2784\]))

- md:is(2322, md:native(`mod(5106, abs(2784))`, \[5106, 2784\]))

### md:eval(md:native(`mod(5106, abs(2784))`, \[5106, 2784\]), ?R8)

- md:eval(md:native(`mod(5106, abs(2784))`, \[5106, 2784\]), 2322)

### md:all\_native(\[5106, 2784\])

Yes.

### md:is(?L1, `div(struct('md:native', sub(5106, 2322), [5106, 2322]), 2784)`)

- md:is(1, `div(struct('md:native', sub(5106, 2322), [5106, 2322]), 2784)`)

### md:eval(`div(struct('md:native', sub(5106, 2322), [5106, 2322]), 2784)`, ?S8)

- md:eval(`div(struct('md:native', sub(5106, 2322), [5106, 2322]), 2784)`, 1)

### md:eval\_args(\[md:native(`sub(5106, 2322)`, \[5106, 2322\]), 2784\], ?T8)

- md:eval\_args(\[md:native(`sub(5106, 2322)`, \[5106, 2322\]), 2784\], \[2784, 2784\])

### md:eval(md:native(`sub(5106, 2322)`, \[5106, 2322\]), ?U8)

- md:eval(md:native(`sub(5106, 2322)`, \[5106, 2322\]), 2784)

### md:all\_native(\[5106, 2322\])

Yes.

### md:apply(div, \[2784, 2784\], ?V8)

- md:apply(div, \[2784, 2784\], 1)

### md:calculate(div, \[2784, 2784\], ?W8)

- md:calculate(div, \[2784, 2784\], 1)

### md:srl\_calculate(div, `decimal(2784, 0)`, `decimal(2784, 0)`, `decimal(X8, Y8)`)

- md:srl\_calculate(div, `decimal(2784, 0)`, `decimal(2784, 0)`, `decimal(1, 0)`)

### md:srl\_decimal\_quotient\_sign(2784, 2784, 1, ?Z8)

- md:srl\_decimal\_quotient\_sign(2784, 2784, 1, 1)

### md:srl\_float\_operand(`decimal(2784, 0)`)

No.

### md:is(?H2, md:native(`sub(1, mul(1, -1))`, \[1, 1, -1\]))

- md:is(2, md:native(`sub(1, mul(1, -1))`, \[1, 1, -1\]))

### md:eval(md:native(`sub(1, mul(1, -1))`, \[1, 1, -1\]), ?A9)

- md:eval(md:native(`sub(1, mul(1, -1))`, \[1, 1, -1\]), 2)

### md:all\_native(\[1, 1, -1\])

Yes.

### md:number(16)

Yes.

### md:is(?J2, md:native(`sub(-15, mul(1, 16))`, \[-15, 1, 16\]))

- md:is(-31, md:native(`sub(-15, mul(1, 16))`, \[-15, 1, 16\]))

### md:eval(md:native(`sub(-15, mul(1, 16))`, \[-15, 1, 16\]), ?B9)

- md:eval(md:native(`sub(-15, mul(1, 16))`, \[-15, 1, 16\]), -31)

### md:all\_native(\[-15, 1, 16\])

Yes.

### md:all\_native(\[16\])

Yes.

### md:is(?F1, md:native(`add(3, 1)`, \[3\]))

- md:is(4, md:native(`add(3, 1)`, \[3\]))

### md:eval(md:native(`add(3, 1)`, \[3\]), ?C9)

- md:eval(md:native(`add(3, 1)`, \[3\]), 4)

### md:compare(le, 4, 100)

Yes.

### md:order(4, 100, ?D9)

- md:order(4, 100, "\<")

### md:srl\_compare(4, 100, ?E9)

- md:srl\_compare(4, 100, "\<")

### md:number(43)

Yes.

### md:is(?J1, md:native(`mod(58, abs(43))`, \[58, 43\]))

- md:is(15, md:native(`mod(58, abs(43))`, \[58, 43\]))

### md:eval(md:native(`mod(58, abs(43))`, \[58, 43\]), ?F9)

- md:eval(md:native(`mod(58, abs(43))`, \[58, 43\]), 15)

### md:all\_native(\[58, 43\])

Yes.

### md:is(?L1, `div(struct('md:native', sub(58, 15), [58, 15]), 43)`)

- md:is(1, `div(struct('md:native', sub(58, 15), [58, 15]), 43)`)

### md:eval(`div(struct('md:native', sub(58, 15), [58, 15]), 43)`, ?G9)

- md:eval(`div(struct('md:native', sub(58, 15), [58, 15]), 43)`, 1)

### md:eval\_args(\[md:native(`sub(58, 15)`, \[58, 15\]), 43\], ?H9)

- md:eval\_args(\[md:native(`sub(58, 15)`, \[58, 15\]), 43\], \[43, 43\])

### md:eval(md:native(`sub(58, 15)`, \[58, 15\]), ?I9)

- md:eval(md:native(`sub(58, 15)`, \[58, 15\]), 43)

### md:all\_native(\[58, 15\])

Yes.

### md:apply(div, \[43, 43\], ?J9)

- md:apply(div, \[43, 43\], 1)

### md:calculate(div, \[43, 43\], ?K9)

- md:calculate(div, \[43, 43\], 1)

### md:srl\_calculate(div, `decimal(43, 0)`, `decimal(43, 0)`, `decimal(L9, M9)`)

- md:srl\_calculate(div, `decimal(43, 0)`, `decimal(43, 0)`, `decimal(1, 0)`)

### md:srl\_decimal\_quotient\_sign(43, 43, 1, ?N9)

- md:srl\_decimal\_quotient\_sign(43, 43, 1, 1)

### md:srl\_float\_operand(`decimal(43, 0)`)

No.

### md:is(?H2, md:native(`sub(-4, mul(1, 5))`, \[-4, 1, 5\]))

- md:is(-9, md:native(`sub(-4, mul(1, 5))`, \[-4, 1, 5\]))

### md:eval(md:native(`sub(-4, mul(1, 5))`, \[-4, 1, 5\]), ?O9)

- md:eval(md:native(`sub(-4, mul(1, 5))`, \[-4, 1, 5\]), -9)

### md:all\_native(\[-4, 1, 5\])

Yes.

### md:all\_native(\[5\])

Yes.

### md:is(?J1, md:native(`mod(36, abs(6))`, \[36, 6\]))

- md:is(0, md:native(`mod(36, abs(6))`, \[36, 6\]))

### md:eval(md:native(`mod(36, abs(6))`, \[36, 6\]), ?P9)

- md:eval(md:native(`mod(36, abs(6))`, \[36, 6\]), 0)

### md:all\_native(\[36, 6\])

Yes.

### md:is(?L1, `div(struct('md:native', sub(36, 0), [36, 0]), 6)`)

- md:is(6, `div(struct('md:native', sub(36, 0), [36, 0]), 6)`)

### md:eval(`div(struct('md:native', sub(36, 0), [36, 0]), 6)`, ?Q9)

- md:eval(`div(struct('md:native', sub(36, 0), [36, 0]), 6)`, 6)

### md:eval\_args(\[md:native(`sub(36, 0)`, \[36, 0\]), 6\], ?R9)

- md:eval\_args(\[md:native(`sub(36, 0)`, \[36, 0\]), 6\], \[36, 6\])

### md:apply(div, \[36, 6\], ?S9)

- md:apply(div, \[36, 6\], 6)

### md:calculate(div, \[36, 6\], ?T9)

- md:calculate(div, \[36, 6\], 6)

### md:srl\_calculate(div, `decimal(36, 0)`, `decimal(6, 0)`, `decimal(U9, V9)`)

- md:srl\_calculate(div, `decimal(36, 0)`, `decimal(6, 0)`, `decimal(6, 0)`)

### md:srl\_decimal\_places(1, 6, ?W9)

- md:srl\_decimal\_places(1, 6, 0)

### md:srl\_decimal\_precision(1, 6, 1, 0, 0, ?X9)

- md:srl\_decimal\_precision(1, 6, 1, 0, 0, 0)

### md:srl\_decimal\_round(6, 0, 1, ?Y9)

- md:srl\_decimal\_round(6, 0, 1, 6)

### md:srl\_decimal\_round\_(-1, 6, ?Z9)

- md:srl\_decimal\_round\_(-1, 6, 6)

### md:srl\_decimal\_quotient\_sign(36, 6, 6, ?A10)

- md:srl\_decimal\_quotient\_sign(36, 6, 6, 6)

### md:shortest(6, 0, ?B10)

- md:shortest(6, 0, 6)

### md:is(?H2, md:native(`sub(-2, mul(6, 5))`, \[-2, 6, 5\]))

- md:is(-32, md:native(`sub(-2, mul(6, 5))`, \[-2, 6, 5\]))

### md:eval(md:native(`sub(-2, mul(6, 5))`, \[-2, 6, 5\]), ?C10)

- md:eval(md:native(`sub(-2, mul(6, 5))`, \[-2, 6, 5\]), -32)

### md:all\_native(\[-2, 6, 5\])

Yes.

### md:number(-7)

Yes.

### md:is(?J2, md:native(`sub(3, mul(6, -7))`, \[3, 6, -7\]))

- md:is(45, md:native(`sub(3, mul(6, -7))`, \[3, 6, -7\]))

### md:eval(md:native(`sub(3, mul(6, -7))`, \[3, 6, -7\]), ?D10)

- md:eval(md:native(`sub(3, mul(6, -7))`, \[3, 6, -7\]), 45)

### md:all\_native(\[3, 6, -7\])

Yes.

### md:all\_native(\[-7\])

Yes.

### md:number(2322)

Yes.

### md:is(?J1, md:native(`mod(2784, abs(2322))`, \[2784, 2322\]))

- md:is(462, md:native(`mod(2784, abs(2322))`, \[2784, 2322\]))

### md:eval(md:native(`mod(2784, abs(2322))`, \[2784, 2322\]), ?E10)

- md:eval(md:native(`mod(2784, abs(2322))`, \[2784, 2322\]), 462)

### md:all\_native(\[2784, 2322\])

Yes.

### md:is(?L1, `div(struct('md:native', sub(2784, 462), [2784, 462]), 2322)`)

- md:is(1, `div(struct('md:native', sub(2784, 462), [2784, 462]), 2322)`)

### md:eval(`div(struct('md:native', sub(2784, 462), [2784, 462]), 2322)`, ?F10)

- md:eval(`div(struct('md:native', sub(2784, 462), [2784, 462]), 2322)`, 1)

### md:eval\_args(\[md:native(`sub(2784, 462)`, \[2784, 462\]), 2322\], ?G10)

- md:eval\_args(\[md:native(`sub(2784, 462)`, \[2784, 462\]), 2322\], \[2322, 2322\])

### md:eval(md:native(`sub(2784, 462)`, \[2784, 462\]), ?H10)

- md:eval(md:native(`sub(2784, 462)`, \[2784, 462\]), 2322)

### md:all\_native(\[2784, 462\])

Yes.

### md:apply(div, \[2322, 2322\], ?I10)

- md:apply(div, \[2322, 2322\], 1)

### md:calculate(div, \[2322, 2322\], ?J10)

- md:calculate(div, \[2322, 2322\], 1)

### md:srl\_calculate(div, `decimal(2322, 0)`, `decimal(2322, 0)`, `decimal(K10, L10)`)

- md:srl\_calculate(div, `decimal(2322, 0)`, `decimal(2322, 0)`, `decimal(1, 0)`)

### md:srl\_decimal\_quotient\_sign(2322, 2322, 1, ?M10)

- md:srl\_decimal\_quotient\_sign(2322, 2322, 1, 1)

### md:srl\_float\_operand(`decimal(2322, 0)`)

No.

### md:is(?H2, md:native(`sub(-1, mul(1, 2))`, \[-1, 1, 2\]))

- md:is(-3, md:native(`sub(-1, mul(1, 2))`, \[-1, 1, 2\]))

### md:eval(md:native(`sub(-1, mul(1, 2))`, \[-1, 1, 2\]), ?N10)

- md:eval(md:native(`sub(-1, mul(1, 2))`, \[-1, 1, 2\]), -3)

### md:all\_native(\[-1, 1, 2\])

Yes.

### md:number(-31)

Yes.

### md:is(?J2, md:native(`sub(16, mul(1, -31))`, \[16, 1, -31\]))

- md:is(47, md:native(`sub(16, mul(1, -31))`, \[16, 1, -31\]))

### md:eval(md:native(`sub(16, mul(1, -31))`, \[16, 1, -31\]), ?O10)

- md:eval(md:native(`sub(16, mul(1, -31))`, \[16, 1, -31\]), 47)

### md:all\_native(\[16, 1, -31\])

Yes.

### md:all\_native(\[-31\])

Yes.

### md:number(4)

Yes.

### md:is(?F1, md:native(`add(4, 1)`, \[4\]))

- md:is(5, md:native(`add(4, 1)`, \[4\]))

### md:eval(md:native(`add(4, 1)`, \[4\]), ?P10)

- md:eval(md:native(`add(4, 1)`, \[4\]), 5)

### md:all\_native(\[4\])

Yes.

### md:compare(le, 5, 100)

Yes.

### md:order(5, 100, ?Q10)

- md:order(5, 100, "\<")

### md:srl\_compare(5, 100, ?R10)

- md:srl\_compare(5, 100, "\<")

### md:number(15)

Yes.

### md:is(?J1, md:native(`mod(43, abs(15))`, \[43, 15\]))

- md:is(13, md:native(`mod(43, abs(15))`, \[43, 15\]))

### md:eval(md:native(`mod(43, abs(15))`, \[43, 15\]), ?S10)

- md:eval(md:native(`mod(43, abs(15))`, \[43, 15\]), 13)

### md:all\_native(\[43, 15\])

Yes.

### md:is(?L1, `div(struct('md:native', sub(43, 13), [43, 13]), 15)`)

- md:is(2, `div(struct('md:native', sub(43, 13), [43, 13]), 15)`)

### md:eval(`div(struct('md:native', sub(43, 13), [43, 13]), 15)`, ?T10)

- md:eval(`div(struct('md:native', sub(43, 13), [43, 13]), 15)`, 2)

### md:eval\_args(\[md:native(`sub(43, 13)`, \[43, 13\]), 15\], ?U10)

- md:eval\_args(\[md:native(`sub(43, 13)`, \[43, 13\]), 15\], \[30, 15\])

### md:eval(md:native(`sub(43, 13)`, \[43, 13\]), ?V10)

- md:eval(md:native(`sub(43, 13)`, \[43, 13\]), 30)

### md:all\_native(\[43, 13\])

Yes.

### md:apply(div, \[30, 15\], ?W10)

- md:apply(div, \[30, 15\], 2)

### md:calculate(div, \[30, 15\], ?X10)

- md:calculate(div, \[30, 15\], 2)

### md:srl\_calculate(div, `decimal(30, 0)`, `decimal(15, 0)`, `decimal(Y10, Z10)`)

- md:srl\_calculate(div, `decimal(30, 0)`, `decimal(15, 0)`, `decimal(2, 0)`)

### md:srl\_decimal\_quotient\_sign(30, 15, 2, ?A11)

- md:srl\_decimal\_quotient\_sign(30, 15, 2, 2)

### md:srl\_float\_operand(`decimal(30, 0)`)

No.

### md:number(-9)

Yes.

### md:is(?H2, md:native(`sub(5, mul(2, -9))`, \[5, 2, -9\]))

- md:is(23, md:native(`sub(5, mul(2, -9))`, \[5, 2, -9\]))

### md:eval(md:native(`sub(5, mul(2, -9))`, \[5, 2, -9\]), ?B11)

- md:eval(md:native(`sub(5, mul(2, -9))`, \[5, 2, -9\]), 23)

### md:all\_native(\[5, 2, -9\])

Yes.

### md:all\_native(\[-9\])

Yes.

### md:is(?J2, md:native(`sub(-1, mul(2, 2))`, \[-1, 2, 2\]))

- md:is(-5, md:native(`sub(-1, mul(2, 2))`, \[-1, 2, 2\]))

### md:eval(md:native(`sub(-1, mul(2, 2))`, \[-1, 2, 2\]), ?C11)

- md:eval(md:native(`sub(-1, mul(2, 2))`, \[-1, 2, 2\]), -5)

### md:all\_native(\[-1, 2, 2\])

Yes.

### md:is(?J1, md:native(`mod(2322, abs(462))`, \[2322, 462\]))

- md:is(12, md:native(`mod(2322, abs(462))`, \[2322, 462\]))

### md:eval(md:native(`mod(2322, abs(462))`, \[2322, 462\]), ?D11)

- md:eval(md:native(`mod(2322, abs(462))`, \[2322, 462\]), 12)

### md:all\_native(\[2322, 462\])

Yes.

### md:is(?L1, `div(struct('md:native', sub(2322, 12), [2322, 12]), 462)`)

- md:is(5, `div(struct('md:native', sub(2322, 12), [2322, 12]), 462)`)

### md:eval(`div(struct('md:native', sub(2322, 12), [2322, 12]), 462)`, ?E11)

- md:eval(`div(struct('md:native', sub(2322, 12), [2322, 12]), 462)`, 5)

### md:eval\_args(\[md:native(`sub(2322, 12)`, \[2322, 12\]), 462\], ?F11)

- md:eval\_args(\[md:native(`sub(2322, 12)`, \[2322, 12\]), 462\], \[2310, 462\])

### md:eval(md:native(`sub(2322, 12)`, \[2322, 12\]), ?G11)

- md:eval(md:native(`sub(2322, 12)`, \[2322, 12\]), 2310)

### md:all\_native(\[2322, 12\])

Yes.

### md:apply(div, \[2310, 462\], ?H11)

- md:apply(div, \[2310, 462\], 5)

### md:calculate(div, \[2310, 462\], ?I11)

- md:calculate(div, \[2310, 462\], 5)

### md:srl\_calculate(div, `decimal(2310, 0)`, `decimal(462, 0)`, `decimal(J11, K11)`)

- md:srl\_calculate(div, `decimal(2310, 0)`, `decimal(462, 0)`, `decimal(5, 0)`)

### md:srl\_decimal\_places(1, 5, ?L11)

- md:srl\_decimal\_places(1, 5, 0)

### md:srl\_decimal\_precision(1, 5, 1, 0, 0, ?M11)

- md:srl\_decimal\_precision(1, 5, 1, 0, 0, 0)

### md:srl\_decimal\_round(5, 0, 1, ?N11)

- md:srl\_decimal\_round(5, 0, 1, 5)

### md:srl\_decimal\_round\_(-1, 5, ?O11)

- md:srl\_decimal\_round\_(-1, 5, 5)

### md:srl\_decimal\_quotient\_sign(2310, 462, 5, ?P11)

- md:srl\_decimal\_quotient\_sign(2310, 462, 5, 5)

### md:srl\_float\_operand(`decimal(2310, 0)`)

No.

### md:shortest(5, 0, ?Q11)

- md:shortest(5, 0, 5)

### md:number(-3)

Yes.

### md:is(?H2, md:native(`sub(2, mul(5, -3))`, \[2, 5, -3\]))

- md:is(17, md:native(`sub(2, mul(5, -3))`, \[2, 5, -3\]))

### md:eval(md:native(`sub(2, mul(5, -3))`, \[2, 5, -3\]), ?R11)

- md:eval(md:native(`sub(2, mul(5, -3))`, \[2, 5, -3\]), 17)

### md:all\_native(\[2, 5, -3\])

Yes.

### md:all\_native(\[-3\])

Yes.

### md:number(47)

Yes.

### md:is(?J2, md:native(`sub(-31, mul(5, 47))`, \[-31, 5, 47\]))

- md:is(-266, md:native(`sub(-31, mul(5, 47))`, \[-31, 5, 47\]))

### md:eval(md:native(`sub(-31, mul(5, 47))`, \[-31, 5, 47\]), ?S11)

- md:eval(md:native(`sub(-31, mul(5, 47))`, \[-31, 5, 47\]), -266)

### md:all\_native(\[-31, 5, 47\])

Yes.

### md:all\_native(\[47\])

Yes.

### md:is(?F1, md:native(`add(5, 1)`, \[5\]))

- md:is(6, md:native(`add(5, 1)`, \[5\]))

### md:eval(md:native(`add(5, 1)`, \[5\]), ?T11)

- md:eval(md:native(`add(5, 1)`, \[5\]), 6)

### md:compare(le, 6, 100)

Yes.

### md:order(6, 100, ?U11)

- md:order(6, 100, "\<")

### md:srl\_compare(6, 100, ?V11)

- md:srl\_compare(6, 100, "\<")

### md:number(13)

Yes.

### md:is(?J1, md:native(`mod(15, abs(13))`, \[15, 13\]))

- md:is(2, md:native(`mod(15, abs(13))`, \[15, 13\]))

### md:eval(md:native(`mod(15, abs(13))`, \[15, 13\]), ?W11)

- md:eval(md:native(`mod(15, abs(13))`, \[15, 13\]), 2)

### md:all\_native(\[15, 13\])

Yes.

### md:is(?L1, `div(struct('md:native', sub(15, 2), [15, 2]), 13)`)

- md:is(1, `div(struct('md:native', sub(15, 2), [15, 2]), 13)`)

### md:eval(`div(struct('md:native', sub(15, 2), [15, 2]), 13)`, ?X11)

- md:eval(`div(struct('md:native', sub(15, 2), [15, 2]), 13)`, 1)

### md:eval\_args(\[md:native(`sub(15, 2)`, \[15, 2\]), 13\], ?Y11)

- md:eval\_args(\[md:native(`sub(15, 2)`, \[15, 2\]), 13\], \[13, 13\])

### md:eval(md:native(`sub(15, 2)`, \[15, 2\]), ?Z11)

- md:eval(md:native(`sub(15, 2)`, \[15, 2\]), 13)

### md:all\_native(\[15, 2\])

Yes.

### md:apply(div, \[13, 13\], ?A12)

- md:apply(div, \[13, 13\], 1)

### md:calculate(div, \[13, 13\], ?B12)

- md:calculate(div, \[13, 13\], 1)

### md:srl\_calculate(div, `decimal(13, 0)`, `decimal(13, 0)`, `decimal(C12, D12)`)

- md:srl\_calculate(div, `decimal(13, 0)`, `decimal(13, 0)`, `decimal(1, 0)`)

### md:srl\_decimal\_quotient\_sign(13, 13, 1, ?E12)

- md:srl\_decimal\_quotient\_sign(13, 13, 1, 1)

### md:srl\_float\_operand(`decimal(13, 0)`)

No.

### md:number(23)

Yes.

### md:is(?H2, md:native(`sub(-9, mul(1, 23))`, \[-9, 1, 23\]))

- md:is(-32, md:native(`sub(-9, mul(1, 23))`, \[-9, 1, 23\]))

### md:eval(md:native(`sub(-9, mul(1, 23))`, \[-9, 1, 23\]), ?F12)

- md:eval(md:native(`sub(-9, mul(1, 23))`, \[-9, 1, 23\]), -32)

### md:all\_native(\[-9, 1, 23\])

Yes.

### md:all\_native(\[23\])

Yes.

### md:number(-5)

Yes.

### md:is(?J2, md:native(`sub(2, mul(1, -5))`, \[2, 1, -5\]))

- md:is(7, md:native(`sub(2, mul(1, -5))`, \[2, 1, -5\]))

### md:eval(md:native(`sub(2, mul(1, -5))`, \[2, 1, -5\]), ?G12)

- md:eval(md:native(`sub(2, mul(1, -5))`, \[2, 1, -5\]), 7)

### md:all\_native(\[2, 1, -5\])

Yes.

### md:all\_native(\[-5\])

Yes.

### md:is(?J1, md:native(`mod(462, abs(12))`, \[462, 12\]))

- md:is(6, md:native(`mod(462, abs(12))`, \[462, 12\]))

### md:eval(md:native(`mod(462, abs(12))`, \[462, 12\]), ?H12)

- md:eval(md:native(`mod(462, abs(12))`, \[462, 12\]), 6)

### md:all\_native(\[462, 12\])

Yes.

### md:is(?L1, `div(struct('md:native', sub(462, 6), [462, 6]), 12)`)

- md:is(38, `div(struct('md:native', sub(462, 6), [462, 6]), 12)`)

### md:eval(`div(struct('md:native', sub(462, 6), [462, 6]), 12)`, ?I12)

- md:eval(`div(struct('md:native', sub(462, 6), [462, 6]), 12)`, 38)

### md:eval\_args(\[md:native(`sub(462, 6)`, \[462, 6\]), 12\], ?J12)

- md:eval\_args(\[md:native(`sub(462, 6)`, \[462, 6\]), 12\], \[456, 12\])

### md:eval(md:native(`sub(462, 6)`, \[462, 6\]), ?K12)

- md:eval(md:native(`sub(462, 6)`, \[462, 6\]), 456)

### md:all\_native(\[462, 6\])

Yes.

### md:apply(div, \[456, 12\], ?L12)

- md:apply(div, \[456, 12\], 38)

### md:calculate(div, \[456, 12\], ?M12)

- md:calculate(div, \[456, 12\], 38)

### md:srl\_calculate(div, `decimal(456, 0)`, `decimal(12, 0)`, `decimal(N12, O12)`)

- md:srl\_calculate(div, `decimal(456, 0)`, `decimal(12, 0)`, `decimal(38, 0)`)

### md:srl\_decimal\_places(1, 38, ?P12)

- md:srl\_decimal\_places(1, 38, 0)

### md:srl\_decimal\_precision(1, 38, 1, 0, 0, ?Q12)

- md:srl\_decimal\_precision(1, 38, 1, 0, 0, 0)

### md:srl\_decimal\_round(38, 0, 1, ?R12)

- md:srl\_decimal\_round(38, 0, 1, 38)

### md:srl\_decimal\_round\_(-1, 38, ?S12)

- md:srl\_decimal\_round\_(-1, 38, 38)

### md:srl\_decimal\_quotient\_sign(456, 12, 38, ?T12)

- md:srl\_decimal\_quotient\_sign(456, 12, 38, 38)

### md:srl\_float\_operand(`decimal(456, 0)`)

No.

### md:shortest(38, 0, ?U12)

- md:shortest(38, 0, 38)

### md:number(17)

Yes.

### md:is(?H2, md:native(`sub(-3, mul(38, 17))`, \[-3, 38, 17\]))

- md:is(-649, md:native(`sub(-3, mul(38, 17))`, \[-3, 38, 17\]))

### md:eval(md:native(`sub(-3, mul(38, 17))`, \[-3, 38, 17\]), ?V12)

- md:eval(md:native(`sub(-3, mul(38, 17))`, \[-3, 38, 17\]), -649)

### md:all\_native(\[-3, 38, 17\])

Yes.

### md:all\_native(\[17\])

Yes.

### md:number(-266)

Yes.

### md:is(?J2, md:native(`sub(47, mul(38, -266))`, \[47, 38, -266\]))

- md:is(10155, md:native(`sub(47, mul(38, -266))`, \[47, 38, -266\]))

### md:eval(md:native(`sub(47, mul(38, -266))`, \[47, 38, -266\]), ?W12)

- md:eval(md:native(`sub(47, mul(38, -266))`, \[47, 38, -266\]), 10155)

### md:all\_native(\[47, 38, -266\])

Yes.

### md:all\_native(\[-266\])

Yes.

### md:is(?F1, md:native(`add(6, 1)`, \[6\]))

- md:is(7, md:native(`add(6, 1)`, \[6\]))

### md:eval(md:native(`add(6, 1)`, \[6\]), ?X12)

- md:eval(md:native(`add(6, 1)`, \[6\]), 7)

### md:all\_native(\[6\])

Yes.

### md:compare(le, 7, 100)

Yes.

### md:order(7, 100, ?Y12)

- md:order(7, 100, "\<")

### md:srl\_compare(7, 100, ?Z12)

- md:srl\_compare(7, 100, "\<")

### md:is(?J1, md:native(`mod(13, abs(2))`, \[13, 2\]))

- md:is(1, md:native(`mod(13, abs(2))`, \[13, 2\]))

### md:eval(md:native(`mod(13, abs(2))`, \[13, 2\]), ?A13)

- md:eval(md:native(`mod(13, abs(2))`, \[13, 2\]), 1)

### md:all\_native(\[13, 2\])

Yes.

### md:is(?L1, `div(struct('md:native', sub(13, 1), [13, 1]), 2)`)

- md:is(6, `div(struct('md:native', sub(13, 1), [13, 1]), 2)`)

### md:eval(`div(struct('md:native', sub(13, 1), [13, 1]), 2)`, ?B13)

- md:eval(`div(struct('md:native', sub(13, 1), [13, 1]), 2)`, 6)

### md:eval\_args(\[md:native(`sub(13, 1)`, \[13, 1\]), 2\], ?C13)

- md:eval\_args(\[md:native(`sub(13, 1)`, \[13, 1\]), 2\], \[12, 2\])

### md:eval(md:native(`sub(13, 1)`, \[13, 1\]), ?D13)

- md:eval(md:native(`sub(13, 1)`, \[13, 1\]), 12)

### md:all\_native(\[13, 1\])

Yes.

### md:apply(div, \[12, 2\], ?E13)

- md:apply(div, \[12, 2\], 6)

### md:calculate(div, \[12, 2\], ?F13)

- md:calculate(div, \[12, 2\], 6)

### md:srl\_calculate(div, `decimal(12, 0)`, `decimal(2, 0)`, `decimal(G13, H13)`)

- md:srl\_calculate(div, `decimal(12, 0)`, `decimal(2, 0)`, `decimal(6, 0)`)

### md:srl\_decimal\_quotient\_sign(12, 2, 6, ?I13)

- md:srl\_decimal\_quotient\_sign(12, 2, 6, 6)

### md:number(-32)

Yes.

### md:is(?H2, md:native(`sub(23, mul(6, -32))`, \[23, 6, -32\]))

- md:is(215, md:native(`sub(23, mul(6, -32))`, \[23, 6, -32\]))

### md:eval(md:native(`sub(23, mul(6, -32))`, \[23, 6, -32\]), ?J13)

- md:eval(md:native(`sub(23, mul(6, -32))`, \[23, 6, -32\]), 215)

### md:all\_native(\[23, 6, -32\])

Yes.

### md:all\_native(\[-32\])

Yes.

### md:number(7)

Yes.

### md:is(?J2, md:native(`sub(-5, mul(6, 7))`, \[-5, 6, 7\]))

- md:is(-47, md:native(`sub(-5, mul(6, 7))`, \[-5, 6, 7\]))

### md:eval(md:native(`sub(-5, mul(6, 7))`, \[-5, 6, 7\]), ?K13)

- md:eval(md:native(`sub(-5, mul(6, 7))`, \[-5, 6, 7\]), -47)

### md:all\_native(\[-5, 6, 7\])

Yes.

### md:all\_native(\[7\])

Yes.

### md:number(-649)

Yes.

### md:is(?H2, md:native(`sub(17, mul(2, -649))`, \[17, 2, -649\]))

- md:is(1315, md:native(`sub(17, mul(2, -649))`, \[17, 2, -649\]))

### md:eval(md:native(`sub(17, mul(2, -649))`, \[17, 2, -649\]), ?L13)

- md:eval(md:native(`sub(17, mul(2, -649))`, \[17, 2, -649\]), 1315)

### md:all\_native(\[17, 2, -649\])

Yes.

### md:all\_native(\[-649\])

Yes.

### md:number(10155)

Yes.

### md:is(?J2, md:native(`sub(-266, mul(2, 10155))`, \[-266, 2, 10155\]))

- md:is(-20576, md:native(`sub(-266, mul(2, 10155))`, \[-266, 2, 10155\]))

### md:eval(md:native(`sub(-266, mul(2, 10155))`, \[-266, 2, 10155\]), ?M13)

- md:eval(md:native(`sub(-266, mul(2, 10155))`, \[-266, 2, 10155\]), -20576)

### md:all\_native(\[-266, 2, 10155\])

Yes.

### md:all\_native(\[10155\])

Yes.

### md:is(?F1, md:native(`add(7, 1)`, \[7\]))

- md:is(8, md:native(`add(7, 1)`, \[7\]))

### md:eval(md:native(`add(7, 1)`, \[7\]), ?N13)

- md:eval(md:native(`add(7, 1)`, \[7\]), 8)

### md:compare(le, 8, 100)

Yes.

### md:order(8, 100, ?O13)

- md:order(8, 100, "\<")

### md:srl\_compare(8, 100, ?P13)

- md:srl\_compare(8, 100, "\<")

### md:is(?J1, md:native(`mod(2, abs(1))`, \[2, 1\]))

- md:is(0, md:native(`mod(2, abs(1))`, \[2, 1\]))

### md:eval(md:native(`mod(2, abs(1))`, \[2, 1\]), ?Q13)

- md:eval(md:native(`mod(2, abs(1))`, \[2, 1\]), 0)

### md:all\_native(\[2, 1\])

Yes.

### md:is(?L1, `div(struct('md:native', sub(2, 0), [2, 0]), 1)`)

- md:is(2, `div(struct('md:native', sub(2, 0), [2, 0]), 1)`)

### md:eval(`div(struct('md:native', sub(2, 0), [2, 0]), 1)`, ?R13)

- md:eval(`div(struct('md:native', sub(2, 0), [2, 0]), 1)`, 2)

### md:eval\_args(\[md:native(`sub(2, 0)`, \[2, 0\]), 1\], ?S13)

- md:eval\_args(\[md:native(`sub(2, 0)`, \[2, 0\]), 1\], \[2, 1\])

### md:eval(md:native(`sub(2, 0)`, \[2, 0\]), ?T13)

- md:eval(md:native(`sub(2, 0)`, \[2, 0\]), 2)

### md:all\_native(\[2, 0\])

Yes.

### md:apply(div, \[2, 1\], ?U13)

- md:apply(div, \[2, 1\], 2)

### md:calculate(div, \[2, 1\], ?V13)

- md:calculate(div, \[2, 1\], 2)

### md:srl\_calculate(div, `decimal(2, 0)`, `decimal(1, 0)`, `decimal(W13, X13)`)

- md:srl\_calculate(div, `decimal(2, 0)`, `decimal(1, 0)`, `decimal(2, 0)`)

### md:srl\_decimal\_quotient\_sign(2, 1, 2, ?Y13)

- md:srl\_decimal\_quotient\_sign(2, 1, 2, 2)

### md:srl\_float\_operand(`decimal(2, 0)`)

No.

### md:number(215)

Yes.

### md:is(?H2, md:native(`sub(-32, mul(2, 215))`, \[-32, 2, 215\]))

- md:is(-462, md:native(`sub(-32, mul(2, 215))`, \[-32, 2, 215\]))

### md:eval(md:native(`sub(-32, mul(2, 215))`, \[-32, 2, 215\]), ?Z13)

- md:eval(md:native(`sub(-32, mul(2, 215))`, \[-32, 2, 215\]), -462)

### md:all\_native(\[-32, 2, 215\])

Yes.

### md:all\_native(\[215\])

Yes.

### md:number(-47)

Yes.

### md:is(?J2, md:native(`sub(7, mul(2, -47))`, \[7, 2, -47\]))

- md:is(101, md:native(`sub(7, mul(2, -47))`, \[7, 2, -47\]))

### md:eval(md:native(`sub(7, mul(2, -47))`, \[7, 2, -47\]), ?A14)

- md:eval(md:native(`sub(7, mul(2, -47))`, \[7, 2, -47\]), 101)

### md:all\_native(\[7, 2, -47\])

Yes.

### md:all\_native(\[-47\])

Yes.

### check 1 holds(?B14, ?C14, ?D14, ?E14)

- check 1 holds(zero right, 5, 1, 0)
- check 1 holds(zero left, 5, 0, 1)
- check 1 holds(negative, 9, 1, 1)
- check 1 holds(common factor, 6, -1, 3)
- check 1 holds(larger, 6, 5, -7)
- check 1 holds(large, 6, -649, 10155)
- check 1 holds(coprime, 1, 215, -47)

### md:compare(eq, md:native(`add(mul(5, 1), mul(0, 0))`, \[5, 1, 0, 0\]), 5)

Yes.

### md:eval(md:native(`add(mul(5, 1), mul(0, 0))`, \[5, 1, 0, 0\]), ?F14)

- md:eval(md:native(`add(mul(5, 1), mul(0, 0))`, \[5, 1, 0, 0\]), 5)

### md:all\_native(\[5, 1, 0, 0\])

Yes.

### md:order(5, 5, ?G14)

- md:order(5, 5, "=")

### md:srl\_compare(5, 5, ?H14)

- md:srl\_compare(5, 5, "=")

### md:compare(eq, md:native(`mod(5, 5)`, \[5, 5\]), 0)

Yes.

### md:eval(md:native(`mod(5, 5)`, \[5, 5\]), ?I14)

- md:eval(md:native(`mod(5, 5)`, \[5, 5\]), 0)

### md:all\_native(\[5, 5\])

Yes.

### md:order(0, 0, ?J14)

- md:order(0, 0, "=")

### md:srl\_compare(0, 0, ?K14)

- md:srl\_compare(0, 0, "=")

### md:compare(eq, md:native(`mod(0, 5)`, \[0, 5\]), 0)

Yes.

### md:eval(md:native(`mod(0, 5)`, \[0, 5\]), ?L14)

- md:eval(md:native(`mod(0, 5)`, \[0, 5\]), 0)

### md:compare(eq, md:native(`add(mul(0, 0), mul(5, 1))`, \[0, 0, 5, 1\]), 5)

Yes.

### md:eval(md:native(`add(mul(0, 0), mul(5, 1))`, \[0, 0, 5, 1\]), ?M14)

- md:eval(md:native(`add(mul(0, 0), mul(5, 1))`, \[0, 0, 5, 1\]), 5)

### md:all\_native(\[0, 0, 5, 1\])

Yes.

### md:all\_native(\[5, 1\])

Yes.

### md:compare(eq, md:native(`add(mul(-27, 1), mul(36, 1))`, \[-27, 1, 36, 1\]), 9)

Yes.

### md:eval(md:native(`add(mul(-27, 1), mul(36, 1))`, \[-27, 1, 36, 1\]), ?N14)

- md:eval(md:native(`add(mul(-27, 1), mul(36, 1))`, \[-27, 1, 36, 1\]), 9)

### md:all\_native(\[-27, 1, 36, 1\])

Yes.

### md:all\_native(\[36, 1\])

Yes.

### md:order(9, 9, ?O14)

- md:order(9, 9, "=")

### md:srl\_compare(9, 9, ?P14)

- md:srl\_compare(9, 9, "=")

### md:compare(eq, md:native(`mod(-27, 9)`, \[-27, 9\]), 0)

Yes.

### md:eval(md:native(`mod(-27, 9)`, \[-27, 9\]), ?Q14)

- md:eval(md:native(`mod(-27, 9)`, \[-27, 9\]), 0)

### md:compare(eq, md:native(`mod(36, 9)`, \[36, 9\]), 0)

Yes.

### md:eval(md:native(`mod(36, 9)`, \[36, 9\]), ?R14)

- md:eval(md:native(`mod(36, 9)`, \[36, 9\]), 0)

### md:compare(eq, md:native(`add(mul(48, -1), mul(18, 3))`, \[48, -1, 18, 3\]), 6)

Yes.

### md:eval(md:native(`add(mul(48, -1), mul(18, 3))`, \[48, -1, 18, 3\]), ?S14)

- md:eval(md:native(`add(mul(48, -1), mul(18, 3))`, \[48, -1, 18, 3\]), 6)

### md:all\_native(\[48, -1, 18, 3\])

Yes.

### md:all\_native(\[18, 3\])

Yes.

### md:order(6, 6, ?T14)

- md:order(6, 6, "=")

### md:srl\_compare(6, 6, ?U14)

- md:srl\_compare(6, 6, "=")

### md:compare(eq, md:native(`mod(48, 6)`, \[48, 6\]), 0)

Yes.

### md:eval(md:native(`mod(48, 6)`, \[48, 6\]), ?V14)

- md:eval(md:native(`mod(48, 6)`, \[48, 6\]), 0)

### md:all\_native(\[48, 6\])

Yes.

### md:compare(eq, md:native(`mod(18, 6)`, \[18, 6\]), 0)

Yes.

### md:eval(md:native(`mod(18, 6)`, \[18, 6\]), ?W14)

- md:eval(md:native(`mod(18, 6)`, \[18, 6\]), 0)

### md:compare(eq, md:native(`add(mul(270, 5), mul(192, -7))`, \[270, 5, 192, -7\]), 6)

Yes.

### md:eval(md:native(`add(mul(270, 5), mul(192, -7))`, \[270, 5, 192, -7\]), ?X14)

- md:eval(md:native(`add(mul(270, 5), mul(192, -7))`, \[270, 5, 192, -7\]), 6)

### md:all\_native(\[270, 5, 192, -7\])

Yes.

### md:all\_native(\[192, -7\])

Yes.

### md:compare(eq, md:native(`mod(270, 6)`, \[270, 6\]), 0)

Yes.

### md:eval(md:native(`mod(270, 6)`, \[270, 6\]), ?Y14)

- md:eval(md:native(`mod(270, 6)`, \[270, 6\]), 0)

### md:all\_native(\[270, 6\])

Yes.

### md:compare(eq, md:native(`mod(192, 6)`, \[192, 6\]), 0)

Yes.

### md:eval(md:native(`mod(192, 6)`, \[192, 6\]), ?Z14)

- md:eval(md:native(`mod(192, 6)`, \[192, 6\]), 0)

### md:all\_native(\[192, 6\])

Yes.

### md:compare(eq, md:native(`add(mul(123456, -649), mul(7890, 10155))`, \[123456, -649, 7890, 10155\]), 6)

Yes.

### md:eval(md:native(`add(mul(123456, -649), mul(7890, 10155))`, \[123456, -649, 7890, 10155\]), ?A15)

- md:eval(md:native(`add(mul(123456, -649), mul(7890, 10155))`, \[123456, -649, 7890, 10155\]), 6)

### md:all\_native(\[123456, -649, 7890, 10155\])

Yes.

### md:all\_native(\[7890, 10155\])

Yes.

### md:compare(eq, md:native(`mod(123456, 6)`, \[123456, 6\]), 0)

Yes.

### md:eval(md:native(`mod(123456, 6)`, \[123456, 6\]), ?B15)

- md:eval(md:native(`mod(123456, 6)`, \[123456, 6\]), 0)

### md:all\_native(\[123456, 6\])

Yes.

### md:compare(eq, md:native(`mod(7890, 6)`, \[7890, 6\]), 0)

Yes.

### md:eval(md:native(`mod(7890, 6)`, \[7890, 6\]), ?C15)

- md:eval(md:native(`mod(7890, 6)`, \[7890, 6\]), 0)

### md:all\_native(\[7890, 6\])

Yes.

### md:compare(eq, md:native(`add(mul(101, 215), mul(462, -47))`, \[101, 215, 462, -47\]), 1)

Yes.

### md:eval(md:native(`add(mul(101, 215), mul(462, -47))`, \[101, 215, 462, -47\]), ?D15)

- md:eval(md:native(`add(mul(101, 215), mul(462, -47))`, \[101, 215, 462, -47\]), 1)

### md:all\_native(\[101, 215, 462, -47\])

Yes.

### md:all\_native(\[462, -47\])

Yes.

### md:order(1, 1, ?E15)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?F15)

- md:srl\_compare(1, 1, "=")

### md:compare(eq, md:native(`mod(101, 1)`, \[101, 1\]), 0)

Yes.

### md:eval(md:native(`mod(101, 1)`, \[101, 1\]), ?G15)

- md:eval(md:native(`mod(101, 1)`, \[101, 1\]), 0)

### md:all\_native(\[101, 1\])

Yes.

### md:compare(eq, md:native(`mod(462, 1)`, \[462, 1\]), 0)

Yes.

### md:eval(md:native(`mod(462, 1)`, \[462, 1\]), ?H15)

- md:eval(md:native(`mod(462, 1)`, \[462, 1\]), 0)

### md:all\_native(\[462, 1\])

Yes.

### check 1 fails(?I15, ?J15, ?K15, ?L15)

No answers.

### check 1 holds(zero right, 5, 1, 0)

Yes.

### check 1 holds(zero left, 5, 0, 1)

Yes.

### check 1 holds(negative, 9, 1, 1)

Yes.

### check 1 holds(common factor, 6, -1, 3)

Yes.

### check 1 holds(larger, 6, 5, -7)

Yes.

### check 1 holds(large, 6, -649, 10155)

Yes.

### check 1 holds(coprime, 1, 215, -47)

Yes.

### identity(common factor, 6, -1, 3)

Yes.
