# Proof in Logic Markdown

## Answers

### result(?text, ?total)

- result(second, 72)
- result(first, 9)

### refused(?text)

- refused(wrong)

## Check results

### value(?text, ?n, (), ?number, ?sum, ?factor, ())

- [x] value(second, 7, "\[\]", 2, 12, 30, "\[\]")
- [x] value(first, 9, "\[\]", 5, 14, -1, "\[\]")

### result(?text, ?total)

- [x] result(second, 72)
- [x] result(first, 9)

## Steps

### question 1(second, 72)

Clause 27, line 120:

?text = second, ?total = 72

- result(second, 72)

### result(second, 72)

Clause 24, line 104:

?text = second, ?n = 7, ?number = 2, ?sum = 12, ?factor = 30, ?total = 72

- value(second, 7, "\[\]", 2, 12, 30, "\[\]")
- ?sum must be a number
- ?factor must be a number
- ?number must be a number
- 72 = 12 + 30 \* 2

### value(second, 7, "\[\]", 2, 12, 30, "\[\]")

Clause 19, line 66:

?text = second, ?n = 7, ?rest = "\[\]", ?number = 2, ?sum = 12, ?factor = 30, ?outside = "\[\]"

- number(second, 7, "\[\]", 2, 12, 30, "\[\]")

### number(second, 7, "\[\]", 2, 12, 30, "\[\]")

Clause 16, line 36:

?text = second, ?n = 6, ?digit = 2, ?rest = "\[\]", ?sum = 12, ?factor = 30, ?outside = "\[\]", ?most = 40, ?next = 7

- waits(second, 6, \[2\], 12, 30, "\[\]")
- digit(2)
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- ?most must be a number or a date
- 7 \<= 40

### waits(second, 6, \[2\], 12, 30, "\[\]")

Clause 21, line 80:

?text = second, ?n = 5, ?rest = \[2\], ?number = 30, ?sum = 12, ?factor = 1, ?outside = "\[\]", ?most = 40, ?next = 6, ?product = 30

- value(second, 5, \["\*", 2\], 30, 12, 1, "\[\]")
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 40
- ?factor must be a number
- ?number must be a number
- 30 = 1 \* 30

### value(second, 5, \["\*", 2\], 30, 12, 1, "\[\]")

Clause 19, line 66:

?text = second, ?n = 5, ?rest = \["\*", 2\], ?number = 30, ?sum = 12, ?factor = 1, ?outside = "\[\]"

- number(second, 5, \["\*", 2\], 30, 12, 1, "\[\]")

### number(second, 5, \["\*", 2\], 30, 12, 1, "\[\]")

Clause 17, line 46:

?text = second, ?n = 4, ?digit = 0, ?rest = \["\*", 2\], ?number = 3, ?sum = 12, ?factor = 1, ?outside = "\[\]", ?most = 40, ?next = 5, ?longer = 30

- number(second, 4, \[0, "\*", 2\], 3, 12, 1, "\[\]")
- digit(0)
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 40
- ?number must be a number
- ?digit must be a number
- 30 = 10 \* 3 + 0

### number(second, 4, \[0, "\*", 2\], 3, 12, 1, "\[\]")

Clause 16, line 36:

?text = second, ?n = 3, ?digit = 3, ?rest = \[0, "\*", 2\], ?sum = 12, ?factor = 1, ?outside = "\[\]", ?most = 40, ?next = 4

- waits(second, 3, \[3, 0, "\*", 2\], 12, 1, "\[\]")
- digit(3)
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 40

### waits(second, 3, \[3, 0, "\*", 2\], 12, 1, "\[\]")

Clause 22, line 88:

?text = second, ?n = 2, ?rest = \[3, 0, "\*", 2\], ?number = 12, ?sum = 0, ?factor = 1, ?outside = "\[\]", ?most = 40, ?next = 3, ?total = 12

- value(second, 2, \["+", 3, 0, "\*", 2\], 12, 0, 1, "\[\]")
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 40
- ?sum must be a number
- ?factor must be a number
- ?number must be a number
- 12 = 0 + 1 \* 12

### value(second, 2, \["+", 3, 0, "\*", 2\], 12, 0, 1, "\[\]")

Clause 19, line 66:

?text = second, ?n = 2, ?rest = \["+", 3, 0, "\*", 2\], ?number = 12, ?sum = 0, ?factor = 1, ?outside = "\[\]"

- number(second, 2, \["+", 3, 0, "\*", 2\], 12, 0, 1, "\[\]")

### number(second, 2, \["+", 3, 0, "\*", 2\], 12, 0, 1, "\[\]")

Clause 17, line 46:

?text = second, ?n = 1, ?digit = 2, ?rest = \["+", 3, 0, "\*", 2\], ?number = 1, ?sum = 0, ?factor = 1, ?outside = "\[\]", ?most = 40, ?next = 2, ?longer = 12

- number(second, 1, \[2, "+", 3, 0, "\*", 2\], 1, 0, 1, "\[\]")
- digit(2)
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 40
- ?number must be a number
- ?digit must be a number
- 12 = 10 \* 1 + 2

### number(second, 1, \[2, "+", 3, 0, "\*", 2\], 1, 0, 1, "\[\]")

Clause 16, line 36:

?text = second, ?n = 0, ?digit = 1, ?rest = \[2, "+", 3, 0, "\*", 2\], ?sum = 0, ?factor = 1, ?outside = "\[\]", ?most = 40, ?next = 1

- waits(second, 0, \[1, 2, "+", 3, 0, "\*", 2\], 0, 1, "\[\]")
- digit(1)
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 40

### waits(second, 0, \[1, 2, "+", 3, 0, "\*", 2\], 0, 1, "\[\]")

Clause 15, line 32:

?text = second, ?characters = \[1, 2, "+", 3, 0, "\*", 2\]

- text(second, \[1, 2, "+", 3, 0, "\*", 2\])

### question 1(first, 9)

Clause 27, line 120:

?text = first, ?total = 9

- result(first, 9)

### result(first, 9)

Clause 24, line 104:

?text = first, ?n = 9, ?number = 5, ?sum = 14, ?factor = -1, ?total = 9

- value(first, 9, "\[\]", 5, 14, -1, "\[\]")
- ?sum must be a number
- ?factor must be a number
- ?number must be a number
- 9 = 14 + -1 \* 5

### value(first, 9, "\[\]", 5, 14, -1, "\[\]")

Clause 19, line 66:

?text = first, ?n = 9, ?rest = "\[\]", ?number = 5, ?sum = 14, ?factor = -1, ?outside = "\[\]"

- number(first, 9, "\[\]", 5, 14, -1, "\[\]")

### number(first, 9, "\[\]", 5, 14, -1, "\[\]")

Clause 16, line 36:

?text = first, ?n = 8, ?digit = 5, ?rest = "\[\]", ?sum = 14, ?factor = -1, ?outside = "\[\]", ?most = 40, ?next = 9

- waits(first, 8, \[5\], 14, -1, "\[\]")
- digit(5)
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 9 = 8 + 1
- ?most must be a number or a date
- 9 \<= 40

### waits(first, 8, \[5\], 14, -1, "\[\]")

Clause 23, line 96:

?text = first, ?n = 7, ?rest = \[5\], ?number = 7, ?sum = 0, ?factor = 2, ?outside = "\[\]", ?most = 40, ?next = 8, ?total = 14

- value(first, 7, \["-", 5\], 7, 0, 2, "\[\]")
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- ?most must be a number or a date
- 8 \<= 40
- ?sum must be a number
- ?factor must be a number
- ?number must be a number
- 14 = 0 + 2 \* 7

### value(first, 7, \["-", 5\], 7, 0, 2, "\[\]")

Clause 20, line 70:

?text = first, ?n = 6, ?rest = \["-", 5\], ?number = 4, ?part = 3, ?times = 1, ?sum = 0, ?factor = 2, ?outside = "\[\]", ?most = 40, ?next = 7, ?inside = 7

- value(first, 6, \[")", "-", 5\], 4, 3, 1, \[\[0, 2\]\])
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- ?most must be a number or a date
- 7 \<= 40
- ?part must be a number
- ?times must be a number
- ?number must be a number
- 7 = 3 + 1 \* 4

### value(first, 6, \[")", "-", 5\], 4, 3, 1, \[\[0, 2\]\])

Clause 19, line 66:

?text = first, ?n = 6, ?rest = \[")", "-", 5\], ?number = 4, ?sum = 3, ?factor = 1, ?outside = \[\[0, 2\]\]

- number(first, 6, \[")", "-", 5\], 4, 3, 1, \[\[0, 2\]\])

### number(first, 6, \[")", "-", 5\], 4, 3, 1, \[\[0, 2\]\])

Clause 16, line 36:

?text = first, ?n = 5, ?digit = 4, ?rest = \[")", "-", 5\], ?sum = 3, ?factor = 1, ?outside = \[\[0, 2\]\], ?most = 40, ?next = 6

- waits(first, 5, \[4, ")", "-", 5\], 3, 1, \[\[0, 2\]\])
- digit(4)
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 40

### waits(first, 5, \[4, ")", "-", 5\], 3, 1, \[\[0, 2\]\])

Clause 22, line 88:

?text = first, ?n = 4, ?rest = \[4, ")", "-", 5\], ?number = 3, ?sum = 0, ?factor = 1, ?outside = \[\[0, 2\]\], ?most = 40, ?next = 5, ?total = 3

- value(first, 4, \["+", 4, ")", "-", 5\], 3, 0, 1, \[\[0, 2\]\])
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 40
- ?sum must be a number
- ?factor must be a number
- ?number must be a number
- 3 = 0 + 1 \* 3

### value(first, 4, \["+", 4, ")", "-", 5\], 3, 0, 1, \[\[0, 2\]\])

Clause 19, line 66:

?text = first, ?n = 4, ?rest = \["+", 4, ")", "-", 5\], ?number = 3, ?sum = 0, ?factor = 1, ?outside = \[\[0, 2\]\]

- number(first, 4, \["+", 4, ")", "-", 5\], 3, 0, 1, \[\[0, 2\]\])

### number(first, 4, \["+", 4, ")", "-", 5\], 3, 0, 1, \[\[0, 2\]\])

Clause 16, line 36:

?text = first, ?n = 3, ?digit = 3, ?rest = \["+", 4, ")", "-", 5\], ?sum = 0, ?factor = 1, ?outside = \[\[0, 2\]\], ?most = 40, ?next = 4

- waits(first, 3, \[3, "+", 4, ")", "-", 5\], 0, 1, \[\[0, 2\]\])
- digit(3)
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 40

### waits(first, 3, \[3, "+", 4, ")", "-", 5\], 0, 1, \[\[0, 2\]\])

Clause 18, line 57:

?text = first, ?n = 2, ?rest = \[3, "+", 4, ")", "-", 5\], ?sum = 0, ?factor = 2, ?outside = "\[\]", ?most = 40, ?next = 3

- waits(first, 2, \["(", 3, "+", 4, ")", "-", 5\], 0, 2, "\[\]")
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 40

### waits(first, 2, \["(", 3, "+", 4, ")", "-", 5\], 0, 2, "\[\]")

Clause 21, line 80:

?text = first, ?n = 1, ?rest = \["(", 3, "+", 4, ")", "-", 5\], ?number = 2, ?sum = 0, ?factor = 1, ?outside = "\[\]", ?most = 40, ?next = 2, ?product = 2

- value(first, 1, \["\*", "(", 3, "+", 4, ")", "-", 5\], 2, 0, 1, "\[\]")
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 40
- ?factor must be a number
- ?number must be a number
- 2 = 1 \* 2

### value(first, 1, \["\*", "(", 3, "+", 4, ")", "-", 5\], 2, 0, 1, "\[\]")

Clause 19, line 66:

?text = first, ?n = 1, ?rest = \["\*", "(", 3, "+", 4, ")", "-", 5\], ?number = 2, ?sum = 0, ?factor = 1, ?outside = "\[\]"

- number(first, 1, \["\*", "(", 3, "+", 4, ")", "-", 5\], 2, 0, 1, "\[\]")

### number(first, 1, \["\*", "(", 3, "+", 4, ")", "-", 5\], 2, 0, 1, "\[\]")

Clause 16, line 36:

?text = first, ?n = 0, ?digit = 2, ?rest = \["\*", "(", 3, "+", 4, ")", "-", 5\], ?sum = 0, ?factor = 1, ?outside = "\[\]", ?most = 40, ?next = 1

- waits(first, 0, \[2, "\*", "(", 3, "+", 4, ")", "-", 5\], 0, 1, "\[\]")
- digit(2)
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 40

### waits(first, 0, \[2, "\*", "(", 3, "+", 4, ")", "-", 5\], 0, 1, "\[\]")

Clause 15, line 32:

?text = first, ?characters = \[2, "\*", "(", 3, "+", 4, ")", "-", 5\]

- text(first, \[2, "\*", "(", 3, "+", 4, ")", "-", 5\])

### value(second, 1, \[2, "+", 3, 0, "\*", 2\], 1, 0, 1, "\[\]")

Clause 19, line 66:

?text = second, ?n = 1, ?rest = \[2, "+", 3, 0, "\*", 2\], ?number = 1, ?sum = 0, ?factor = 1, ?outside = "\[\]"

- number(second, 1, \[2, "+", 3, 0, "\*", 2\], 1, 0, 1, "\[\]")

### value(wrong, 1, \["+", "\*", 3\], 2, 0, 1, "\[\]")

Clause 19, line 66:

?text = wrong, ?n = 1, ?rest = \["+", "\*", 3\], ?number = 2, ?sum = 0, ?factor = 1, ?outside = "\[\]"

- number(wrong, 1, \["+", "\*", 3\], 2, 0, 1, "\[\]")

### number(wrong, 1, \["+", "\*", 3\], 2, 0, 1, "\[\]")

Clause 16, line 36:

?text = wrong, ?n = 0, ?digit = 2, ?rest = \["+", "\*", 3\], ?sum = 0, ?factor = 1, ?outside = "\[\]", ?most = 40, ?next = 1

- waits(wrong, 0, \[2, "+", "\*", 3\], 0, 1, "\[\]")
- digit(2)
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 40

### waits(wrong, 0, \[2, "+", "\*", 3\], 0, 1, "\[\]")

Clause 15, line 32:

?text = wrong, ?characters = \[2, "+", "\*", 3\]

- text(wrong, \[2, "+", "\*", 3\])

### value(second, 4, \[0, "\*", 2\], 3, 12, 1, "\[\]")

Clause 19, line 66:

?text = second, ?n = 4, ?rest = \[0, "\*", 2\], ?number = 3, ?sum = 12, ?factor = 1, ?outside = "\[\]"

- number(second, 4, \[0, "\*", 2\], 3, 12, 1, "\[\]")

### waits(wrong, 2, \["\*", 3\], 2, 1, "\[\]")

Clause 22, line 88:

?text = wrong, ?n = 1, ?rest = \["\*", 3\], ?number = 2, ?sum = 0, ?factor = 1, ?outside = "\[\]", ?most = 40, ?next = 2, ?total = 2

- value(wrong, 1, \["+", "\*", 3\], 2, 0, 1, "\[\]")
- most(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 40
- ?sum must be a number
- ?factor must be a number
- ?number must be a number
- 2 = 0 + 1 \* 2

### question 2(wrong)

Clause 29, line 121:

?text = wrong

- refused(wrong)

### refused(wrong)

Clause 26, line 113:

?text = wrong, ?characters = \[2, "+", "\*", 3\]

- text(wrong, \[2, "+", "\*", 3\])
- not readable(wrong)

### readable(second)

Clause 25, line 109:

?text = second, ?total = 72

- result(second, 72)

### readable(first)

Clause 25, line 109:

?text = first, ?total = 9

- result(first, 9)

### check 1 holds(second, 7, 2, 12, 30)

Clause 31, line 127:

?text = second, ?n = 7, ?number = 2, ?sum = 12, ?factor = 30, ?characters = \[1, 2, "+", 3, 0, "\*", 2\], `Length0` = 7

- value(second, 7, "\[\]", 2, 12, 30, "\[\]")
- text(second, \[1, 2, "+", 3, 0, "\*", 2\])
- 7 = length(\[1, 2, "+", 3, 0, "\*", 2\])
- ?n must be a number
- 7 = 7

### check 1 holds(first, 9, 5, 14, -1)

Clause 31, line 127:

?text = first, ?n = 9, ?number = 5, ?sum = 14, ?factor = -1, ?characters = \[2, "\*", "(", 3, "+", 4, ")", "-", 5\], `Length0` = 9

- value(first, 9, "\[\]", 5, 14, -1, "\[\]")
- text(first, \[2, "\*", "(", 3, "+", 4, ")", "-", 5\])
- 9 = length(\[2, "\*", "(", 3, "+", 4, ")", "-", 5\])
- ?n must be a number
- 9 = 9

### check 2 holds(second, 72)

Clause 35, line 132:

?text = second, ?total = 72, ?first = 1, ?rest = \[2, "+", 3, 0, "\*", 2\]

- result(second, 72)
- text(second, \[1, 2, "+", 3, 0, "\*", 2\])
- 1 in \["(", 0, 1, 2, 3, 4, 5, 6, 7, 8, 9\]

### check 2 holds(first, 9)

Clause 35, line 132:

?text = first, ?total = 9, ?first = 2, ?rest = \["\*", "(", 3, "+", 4, ")", "-", 5\]

- result(first, 9)
- text(first, \[2, "\*", "(", 3, "+", 4, ")", "-", 5\])
- 2 in \["(", 0, 1, 2, 3, 4, 5, 6, 7, 8, 9\]

## Derived facts

### question 1(?A, ?B)

- question 1(second, 72)
- question 1(first, 9)

### result(?A, ?B)

- result(second, 72)
- result(first, 9)

### value(?A, ?B, ?C, ?D, ?E, ?F, ?G)

- value(first, 1, \["\*", "(", 3, "+", 4, ")", "-", 5\], 2, 0, 1, "\[\]")
- value(second, 1, \[2, "+", 3, 0, "\*", 2\], 1, 0, 1, "\[\]")
- value(wrong, 1, \["+", "\*", 3\], 2, 0, 1, "\[\]")
- value(second, 2, \["+", 3, 0, "\*", 2\], 12, 0, 1, "\[\]")
- value(second, 4, \[0, "\*", 2\], 3, 12, 1, "\[\]")
- value(second, 5, \["\*", 2\], 30, 12, 1, "\[\]")
- value(first, 4, \["+", 4, ")", "-", 5\], 3, 0, 1, \[\[0, 2\]\])
- value(second, 7, "\[\]", 2, 12, 30, "\[\]")
- value(first, 6, \[")", "-", 5\], 4, 3, 1, \[\[0, 2\]\])
- value(first, 7, \["-", 5\], 7, 0, 2, "\[\]")
- value(first, 9, "\[\]", 5, 14, -1, "\[\]")

### number(?A, ?B, ?C, ?D, ?E, ?F, ?G)

- number(first, 1, \["\*", "(", 3, "+", 4, ")", "-", 5\], 2, 0, 1, "\[\]")
- number(second, 1, \[2, "+", 3, 0, "\*", 2\], 1, 0, 1, "\[\]")
- number(wrong, 1, \["+", "\*", 3\], 2, 0, 1, "\[\]")
- number(second, 2, \["+", 3, 0, "\*", 2\], 12, 0, 1, "\[\]")
- number(second, 4, \[0, "\*", 2\], 3, 12, 1, "\[\]")
- number(second, 5, \["\*", 2\], 30, 12, 1, "\[\]")
- number(first, 4, \["+", 4, ")", "-", 5\], 3, 0, 1, \[\[0, 2\]\])
- number(second, 7, "\[\]", 2, 12, 30, "\[\]")
- number(first, 6, \[")", "-", 5\], 4, 3, 1, \[\[0, 2\]\])
- number(first, 9, "\[\]", 5, 14, -1, "\[\]")

### waits(?A, ?B, ?C, ?D, ?E, ?F)

- waits(first, 0, \[2, "\*", "(", 3, "+", 4, ")", "-", 5\], 0, 1, "\[\]")
- waits(second, 0, \[1, 2, "+", 3, 0, "\*", 2\], 0, 1, "\[\]")
- waits(wrong, 0, \[2, "+", "\*", 3\], 0, 1, "\[\]")
- waits(first, 2, \["(", 3, "+", 4, ")", "-", 5\], 0, 2, "\[\]")
- waits(wrong, 2, \["\*", 3\], 2, 1, "\[\]")
- waits(second, 3, \[3, 0, "\*", 2\], 12, 1, "\[\]")
- waits(first, 3, \[3, "+", 4, ")", "-", 5\], 0, 1, \[\[0, 2\]\])
- waits(second, 6, \[2\], 12, 30, "\[\]")
- waits(first, 5, \[4, ")", "-", 5\], 3, 1, \[\[0, 2\]\])
- waits(first, 8, \[5\], 14, -1, "\[\]")

### question 2(?A)

- question 2(wrong)

### refused(?A)

- refused(wrong)

### readable(?A)

- readable(second)
- readable(first)

### check 1 holds(?A, ?B, ?C, ?D, ?E)

- check 1 holds(second, 7, 2, 12, 30)
- check 1 holds(first, 9, 5, 14, -1)

### check 1 fails(?A, ?B, ?C, ?D, ?E)

No answers.

### check 2 holds(?A, ?B)

- check 2 holds(second, 72)
- check 2 holds(first, 9)

### check 2 fails(?A, ?B)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(second, 72)
- question 1(first, 9)

### result(?C, ?D)

- result(second, 72)
- result(first, 9)

### value(?E, ?F, "\[\]", ?G, ?H, ?I, "\[\]")

- value(second, 7, "\[\]", 2, 12, 30, "\[\]")
- value(first, 9, "\[\]", 5, 14, -1, "\[\]")

### number(?J, ?K, ?L, ?M, ?N, ?O, ?P)

- number(first, 1, \["\*", "(", 3, "+", 4, ")", "-", 5\], 2, 0, 1, "\[\]")
- number(second, 1, \[2, "+", 3, 0, "\*", 2\], 1, 0, 1, "\[\]")
- number(wrong, 1, \["+", "\*", 3\], 2, 0, 1, "\[\]")
- number(second, 2, \["+", 3, 0, "\*", 2\], 12, 0, 1, "\[\]")
- number(second, 4, \[0, "\*", 2\], 3, 12, 1, "\[\]")
- number(second, 5, \["\*", 2\], 30, 12, 1, "\[\]")
- number(first, 4, \["+", 4, ")", "-", 5\], 3, 0, 1, \[\[0, 2\]\])
- number(second, 7, "\[\]", 2, 12, 30, "\[\]")
- number(first, 6, \[")", "-", 5\], 4, 3, 1, \[\[0, 2\]\])
- number(first, 9, "\[\]", 5, 14, -1, "\[\]")

### value(?Q, ?R, `[')', ...S]`, ?T, ?U, ?V, `[[W, X], ...Y]`)

- value(first, 6, \[")", "-", 5\], 4, 3, 1, \[\[0, 2\]\])

### waits(?Z, ?A1, `[B1, ...C1]`, ?D1, ?E1, ?F1)

- waits(first, 0, \[2, "\*", "(", 3, "+", 4, ")", "-", 5\], 0, 1, "\[\]")
- waits(second, 0, \[1, 2, "+", 3, 0, "\*", 2\], 0, 1, "\[\]")
- waits(wrong, 0, \[2, "+", "\*", 3\], 0, 1, "\[\]")
- waits(first, 2, \["(", 3, "+", 4, ")", "-", 5\], 0, 2, "\[\]")
- waits(wrong, 2, \["\*", 3\], 2, 1, "\[\]")
- waits(second, 3, \[3, 0, "\*", 2\], 12, 1, "\[\]")
- waits(first, 3, \[3, "+", 4, ")", "-", 5\], 0, 1, \[\[0, 2\]\])
- waits(second, 6, \[2\], 12, 30, "\[\]")
- waits(first, 5, \[4, ")", "-", 5\], 3, 1, \[\[0, 2\]\])
- waits(first, 8, \[5\], 14, -1, "\[\]")

### number(?G1, ?H1, `[I1, ...J1]`, ?K1, ?L1, ?M1, ?N1)

- number(first, 1, \["\*", "(", 3, "+", 4, ")", "-", 5\], 2, 0, 1, "\[\]")
- number(second, 1, \[2, "+", 3, 0, "\*", 2\], 1, 0, 1, "\[\]")
- number(wrong, 1, \["+", "\*", 3\], 2, 0, 1, "\[\]")
- number(second, 2, \["+", 3, 0, "\*", 2\], 12, 0, 1, "\[\]")
- number(second, 4, \[0, "\*", 2\], 3, 12, 1, "\[\]")
- number(second, 5, \["\*", 2\], 30, 12, 1, "\[\]")
- number(first, 4, \["+", 4, ")", "-", 5\], 3, 0, 1, \[\[0, 2\]\])
- number(first, 6, \[")", "-", 5\], 4, 3, 1, \[\[0, 2\]\])

### waits(?O1, ?P1, `['(', ...Q1]`, ?R1, ?S1, ?T1)

- waits(first, 2, \["(", 3, "+", 4, ")", "-", 5\], 0, 2, "\[\]")

### value(?U1, ?V1, `['*', ...W1]`, ?X1, ?Y1, ?Z1, ?A2)

- value(first, 1, \["\*", "(", 3, "+", 4, ")", "-", 5\], 2, 0, 1, "\[\]")
- value(second, 5, \["\*", 2\], 30, 12, 1, "\[\]")

### value(?B2, ?C2, `['+', ...D2]`, ?E2, ?F2, ?G2, ?H2)

- value(wrong, 1, \["+", "\*", 3\], 2, 0, 1, "\[\]")
- value(second, 2, \["+", 3, 0, "\*", 2\], 12, 0, 1, "\[\]")
- value(first, 4, \["+", 4, ")", "-", 5\], 3, 0, 1, \[\[0, 2\]\])

### value(?I2, ?J2, `['-', ...K2]`, ?L2, ?M2, ?N2, ?O2)

- value(first, 7, \["-", 5\], 7, 0, 2, "\[\]")

### question 2(?P2)

- question 2(wrong)

### refused(?Q2)

- refused(wrong)

### readable(first)

Yes.

### readable(second)

Yes.

### readable(wrong)

No.

### check 1 holds(?R2, ?S2, ?T2, ?U2, ?V2)

- check 1 holds(second, 7, 2, 12, 30)
- check 1 holds(first, 9, 5, 14, -1)

### md:length(\[1, 2, "+", 3, 0, "\*", 2\], ?W2)

- md:length(\[1, 2, "+", 3, 0, "\*", 2\], 7)

### md:list(\[1, 2, "+", 3, 0, "\*", 2\])

Yes.

### md:length(\[2, "\*", "(", 3, "+", 4, ")", "-", 5\], ?W2)

- md:length(\[2, "\*", "(", 3, "+", 4, ")", "-", 5\], 9)

### md:list(\[2, "\*", "(", 3, "+", 4, ")", "-", 5\])

Yes.

### check 1 fails(?X2, ?Y2, ?Z2, ?A3, ?B3)

No answers.

### check 1 holds(second, 7, 2, 12, 30)

Yes.

### check 1 holds(first, 9, 5, 14, -1)

Yes.

### check 2 holds(?C3, ?D3)

- check 2 holds(second, 72)
- check 2 holds(first, 9)

### md:in(1, \["(", 0, 1, 2, 3, 4, 5, 6, 7, 8, 9\])

Yes.

### md:list(\["(", 0, 1, 2, 3, 4, 5, 6, 7, 8, 9\])

Yes.

### md:member(1, \["(", 0, 1, 2, 3, 4, 5, 6, 7, 8, 9\])

Yes.

### md:member(1, \[0, 1, 2, 3, 4, 5, 6, 7, 8, 9\])

Yes.

### md:member(1, \[1, 2, 3, 4, 5, 6, 7, 8, 9\])

Yes.

### md:member(1, \[2, 3, 4, 5, 6, 7, 8, 9\])

No.

### md:member(1, \[3, 4, 5, 6, 7, 8, 9\])

No.

### md:member(1, \[4, 5, 6, 7, 8, 9\])

No.

### md:member(1, \[5, 6, 7, 8, 9\])

No.

### md:member(1, \[6, 7, 8, 9\])

No.

### md:member(1, \[7, 8, 9\])

No.

### md:member(1, \[8, 9\])

No.

### md:member(1, \[9\])

No.

### md:member(1, "\[\]")

No.

### md:in(2, \["(", 0, 1, 2, 3, 4, 5, 6, 7, 8, 9\])

Yes.

### md:member(2, \["(", 0, 1, 2, 3, 4, 5, 6, 7, 8, 9\])

Yes.

### md:member(2, \[0, 1, 2, 3, 4, 5, 6, 7, 8, 9\])

Yes.

### md:member(2, \[1, 2, 3, 4, 5, 6, 7, 8, 9\])

Yes.

### md:member(2, \[2, 3, 4, 5, 6, 7, 8, 9\])

Yes.

### md:member(2, \[3, 4, 5, 6, 7, 8, 9\])

No.

### md:member(2, \[4, 5, 6, 7, 8, 9\])

No.

### md:member(2, \[5, 6, 7, 8, 9\])

No.

### md:member(2, \[6, 7, 8, 9\])

No.

### md:member(2, \[7, 8, 9\])

No.

### md:member(2, \[8, 9\])

No.

### md:member(2, \[9\])

No.

### md:member(2, "\[\]")

No.

### check 2 fails(?E3, ?F3)

No answers.

### check 2 holds(second, 72)

Yes.

### check 2 holds(first, 9)

Yes.

### result(first, 9)

Yes.

### result(second, 72)

Yes.

### refused(wrong)

Yes.

### refused(first)

No.
