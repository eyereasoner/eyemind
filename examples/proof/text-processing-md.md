# Proof in Logic Markdown

## Answers

### name(?sensor, ?name)

- name(second, \[sensor, 7\])
- name(first, \[sensor, 0, 0, 4, 2\])

### number(?sensor, ?number)

- number(second, 7)
- number(first, 42)

### refused(?sensor)

- refused(signed)
- refused(letters)
- refused(empty)

## Check results

### number(?sensor, ?number)

- [x] number(second, 7)
- [x] number(first, 42)

### name(?sensor, (sensor, ...?digits))

- [x] name(second, \[sensor, 7\])
- [x] name(first, \[sensor, 0, 0, 4, 2\])

## Steps

### question 1(second, \[sensor, 7\])

Clause 22, line 66:

?sensor = second, ?name = \[sensor, 7\]

- name(second, \[sensor, 7\])

### name(second, \[sensor, 7\])

Clause 19, line 50:

?sensor = second, ?number = 7, ?digits = \[7\]

- number(second, 7)
- reading(second, \[7\])

### number(second, 7)

Clause 18, line 44:

?sensor = second, ?n = 1, ?number = 7

- read(second, 1, "\[\]", 7)

### read(second, 1, "\[\]", 7)

Clause 16, line 31:

?sensor = second, ?digit = 7, ?rest = "\[\]"

- reading(second, \[7\])
- digit(7)

### question 1(first, \[sensor, 0, 0, 4, 2\])

Clause 22, line 66:

?sensor = first, ?name = \[sensor, 0, 0, 4, 2\]

- name(first, \[sensor, 0, 0, 4, 2\])

### name(first, \[sensor, 0, 0, 4, 2\])

Clause 19, line 50:

?sensor = first, ?number = 42, ?digits = \[0, 0, 4, 2\]

- number(first, 42)
- reading(first, \[0, 0, 4, 2\])

### number(first, 42)

Clause 18, line 44:

?sensor = first, ?n = 4, ?number = 42

- read(first, 4, "\[\]", 42)

### read(first, 4, "\[\]", 42)

Clause 17, line 36:

?sensor = first, ?n = 3, ?digit = 2, ?rest = "\[\]", ?before = 4, ?next = 4, ?number = 42

- read(first, 3, \[2\], 4)
- digit(2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 20
- ?before must be a number
- ?digit must be a number
- 42 = 10 \* 4 + 2

### read(first, 3, \[2\], 4)

Clause 17, line 36:

?sensor = first, ?n = 2, ?digit = 4, ?rest = \[2\], ?before = 0, ?next = 3, ?number = 4

- read(first, 2, \[4, 2\], 0)
- digit(4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 20
- ?before must be a number
- ?digit must be a number
- 4 = 10 \* 0 + 4

### read(first, 2, \[4, 2\], 0)

Clause 17, line 36:

?sensor = first, ?n = 1, ?digit = 0, ?rest = \[4, 2\], ?before = 0, ?next = 2, ?number = 0

- read(first, 1, \[0, 4, 2\], 0)
- digit(0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 20
- ?before must be a number
- ?digit must be a number
- 0 = 10 \* 0 + 0

### read(first, 1, \[0, 4, 2\], 0)

Clause 16, line 31:

?sensor = first, ?digit = 0, ?rest = \[0, 4, 2\]

- reading(first, \[0, 0, 4, 2\])
- digit(0)

### read(letters, 1, \[x\], 4)

Clause 16, line 31:

?sensor = letters, ?digit = 4, ?rest = \[x\]

- reading(letters, \[4, x\])
- digit(4)

### question 2(second, 7)

Clause 24, line 67:

?sensor = second, ?number = 7

- number(second, 7)

### question 2(first, 42)

Clause 24, line 67:

?sensor = first, ?number = 42

- number(first, 42)

### question 3(signed)

Clause 26, line 68:

?sensor = signed

- refused(signed)

### refused(signed)

Clause 21, line 59:

?sensor = signed, ?characters = \["-", 4, 2\]

- reading(signed, \["-", 4, 2\])
- not good(signed)

### question 3(letters)

Clause 26, line 68:

?sensor = letters

- refused(letters)

### refused(letters)

Clause 21, line 59:

?sensor = letters, ?characters = \[4, x\]

- reading(letters, \[4, x\])
- not good(letters)

### question 3(empty)

Clause 26, line 68:

?sensor = empty

- refused(empty)

### refused(empty)

Clause 21, line 59:

?sensor = empty, ?characters = "\[\]"

- reading(empty, "\[\]")
- not good(empty)

### good(second)

Clause 20, line 55:

?sensor = second, ?number = 7

- number(second, 7)

### good(first)

Clause 20, line 55:

?sensor = first, ?number = 42

- number(first, 42)

### check 1 holds(second, 7)

Clause 28, line 74:

?sensor = second, ?number = 7, ?digits = \[7\], `Length0` = 1

- number(second, 7)
- reading(second, \[7\])
- ?number must be a number or a date
- 7 \>= 0
- 1 = length(\[7\])
- ?number must be a number
- 7 \< 10 ^ 1

### check 1 holds(first, 42)

Clause 28, line 74:

?sensor = first, ?number = 42, ?digits = \[0, 0, 4, 2\], `Length0` = 4

- number(first, 42)
- reading(first, \[0, 0, 4, 2\])
- ?number must be a number or a date
- 42 \>= 0
- 4 = length(\[0, 0, 4, 2\])
- ?number must be a number
- 42 \< 10 ^ 4

### check 2 holds(second, \[7\])

Clause 32, line 80:

?sensor = second, ?digits = \[7\]

- name(second, \[sensor, 7\])
- reading(second, \[7\])

### check 2 holds(first, \[0, 0, 4, 2\])

Clause 32, line 80:

?sensor = first, ?digits = \[0, 0, 4, 2\]

- name(first, \[sensor, 0, 0, 4, 2\])
- reading(first, \[0, 0, 4, 2\])

## Derived facts

### question 1(?A, ?B)

- question 1(second, \[sensor, 7\])
- question 1(first, \[sensor, 0, 0, 4, 2\])

### name(?A, ?B)

- name(second, \[sensor, 7\])
- name(first, \[sensor, 0, 0, 4, 2\])

### number(?A, ?B)

- number(second, 7)
- number(first, 42)

### read(?A, ?B, ?C, ?D)

- read(first, 1, \[0, 4, 2\], 0)
- read(second, 1, "\[\]", 7)
- read(letters, 1, \[x\], 4)
- read(first, 2, \[4, 2\], 0)
- read(first, 3, \[2\], 4)
- read(first, 4, "\[\]", 42)

### question 2(?A, ?B)

- question 2(second, 7)
- question 2(first, 42)

### question 3(?A)

- question 3(signed)
- question 3(letters)
- question 3(empty)

### refused(?A)

- refused(signed)
- refused(letters)
- refused(empty)

### good(?A)

- good(second)
- good(first)

### check 1 holds(?A, ?B)

- check 1 holds(second, 7)
- check 1 holds(first, 42)

### check 1 fails(?A, ?B)

No answers.

### check 2 holds(?A, ?B)

- check 2 holds(second, \[7\])
- check 2 holds(first, \[0, 0, 4, 2\])

### check 2 fails(?A, ?B)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(second, \[sensor, 7\])
- question 1(first, \[sensor, 0, 0, 4, 2\])

### name(?C, ?D)

- name(second, \[sensor, 7\])
- name(first, \[sensor, 0, 0, 4, 2\])

### number(?E, ?F)

- number(second, 7)
- number(first, 42)

### read(?G, ?H, "\[\]", ?I)

- read(second, 1, "\[\]", 7)
- read(first, 4, "\[\]", 42)

### read(?J, ?K, `[L, ...M]`, ?N)

- read(first, 1, \[0, 4, 2\], 0)
- read(letters, 1, \[x\], 4)
- read(first, 2, \[4, 2\], 0)
- read(first, 3, \[2\], 4)

### md:number(1)

Yes.

### md:is(?O, md:native(`add(1, 1)`, \[1\]))

- md:is(2, md:native(`add(1, 1)`, \[1\]))

### md:eval(md:native(`add(1, 1)`, \[1\]), ?P)

- md:eval(md:native(`add(1, 1)`, \[1\]), 2)

### md:all\_native(\[1\])

Yes.

### md:compare(le, 2, 20)

Yes.

### md:order(2, 20, ?Q)

- md:order(2, 20, "\<")

### md:srl\_compare(2, 20, ?R)

- md:srl\_compare(2, 20, "\<")

### md:number(0)

Yes.

### md:is(?S, md:native(`add(mul(10, 0), 0)`, \[0, 0\]))

- md:is(0, md:native(`add(mul(10, 0), 0)`, \[0, 0\]))

### md:eval(md:native(`add(mul(10, 0), 0)`, \[0, 0\]), ?T)

- md:eval(md:native(`add(mul(10, 0), 0)`, \[0, 0\]), 0)

### md:all\_native(\[0, 0\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:number(2)

Yes.

### md:is(?O, md:native(`add(2, 1)`, \[2\]))

- md:is(3, md:native(`add(2, 1)`, \[2\]))

### md:eval(md:native(`add(2, 1)`, \[2\]), ?U)

- md:eval(md:native(`add(2, 1)`, \[2\]), 3)

### md:all\_native(\[2\])

Yes.

### md:compare(le, 3, 20)

Yes.

### md:order(3, 20, ?V)

- md:order(3, 20, "\<")

### md:srl\_compare(3, 20, ?W)

- md:srl\_compare(3, 20, "\<")

### md:number(4)

Yes.

### md:is(?S, md:native(`add(mul(10, 0), 4)`, \[0, 4\]))

- md:is(4, md:native(`add(mul(10, 0), 4)`, \[0, 4\]))

### md:eval(md:native(`add(mul(10, 0), 4)`, \[0, 4\]), ?X)

- md:eval(md:native(`add(mul(10, 0), 4)`, \[0, 4\]), 4)

### md:all\_native(\[0, 4\])

Yes.

### md:number(3)

Yes.

### md:is(?O, md:native(`add(3, 1)`, \[3\]))

- md:is(4, md:native(`add(3, 1)`, \[3\]))

### md:eval(md:native(`add(3, 1)`, \[3\]), ?Y)

- md:eval(md:native(`add(3, 1)`, \[3\]), 4)

### md:all\_native(\[3\])

Yes.

### md:compare(le, 4, 20)

Yes.

### md:order(4, 20, ?Z)

- md:order(4, 20, "\<")

### md:srl\_compare(4, 20, ?A1)

- md:srl\_compare(4, 20, "\<")

### md:is(?S, md:native(`add(mul(10, 4), 2)`, \[4, 2\]))

- md:is(42, md:native(`add(mul(10, 4), 2)`, \[4, 2\]))

### md:eval(md:native(`add(mul(10, 4), 2)`, \[4, 2\]), ?B1)

- md:eval(md:native(`add(mul(10, 4), 2)`, \[4, 2\]), 42)

### md:all\_native(\[4, 2\])

Yes.

### question 2(?C1, ?D1)

- question 2(second, 7)
- question 2(first, 42)

### question 3(?E1)

- question 3(signed)
- question 3(letters)
- question 3(empty)

### refused(?F1)

- refused(signed)
- refused(letters)
- refused(empty)

### good(first)

Yes.

### good(second)

Yes.

### good(signed)

No.

### good(letters)

No.

### good(empty)

No.

### check 1 holds(?G1, ?H1)

- check 1 holds(second, 7)
- check 1 holds(first, 42)

### md:ordered(7)

Yes.

### md:number(7)

Yes.

### md:compare(ge, 7, 0)

Yes.

### md:order(7, 0, ?I1)

- md:order(7, 0, "\>")

### md:srl\_compare(7, 0, ?J1)

- md:srl\_compare(7, 0, "\>")

### md:length(\[7\], ?K1)

- md:length(\[7\], 1)

### md:list(\[7\])

Yes.

### md:compare(lt, 7, `pow(10, 1)`)

Yes.

### md:eval(`pow(10, 1)`, ?L1)

- md:eval(`pow(10, 1)`, 10)

### md:eval\_args(\[10, 1\], ?M1)

- md:eval\_args(\[10, 1\], \[10, 1\])

### md:apply(pow, \[10, 1\], ?N1)

- md:apply(pow, \[10, 1\], 10)

### md:calculate(pow, \[10, 1\], ?O1)

- md:calculate(pow, \[10, 1\], 10)

### md:shortest(10, 0, ?P1)

- md:shortest(10, 0, 10)

### md:order(7, 10, ?Q1)

- md:order(7, 10, "\<")

### md:srl\_compare(7, 10, ?R1)

- md:srl\_compare(7, 10, "\<")

### md:ordered(42)

Yes.

### md:number(42)

Yes.

### md:compare(ge, 42, 0)

Yes.

### md:order(42, 0, ?S1)

- md:order(42, 0, "\>")

### md:srl\_compare(42, 0, ?T1)

- md:srl\_compare(42, 0, "\>")

### md:length(\[0, 0, 4, 2\], ?K1)

- md:length(\[0, 0, 4, 2\], 4)

### md:list(\[0, 0, 4, 2\])

Yes.

### md:compare(lt, 42, `pow(10, 4)`)

Yes.

### md:eval(`pow(10, 4)`, ?U1)

- md:eval(`pow(10, 4)`, 10000)

### md:eval\_args(\[10, 4\], ?V1)

- md:eval\_args(\[10, 4\], \[10, 4\])

### md:apply(pow, \[10, 4\], ?W1)

- md:apply(pow, \[10, 4\], 10000)

### md:calculate(pow, \[10, 4\], ?X1)

- md:calculate(pow, \[10, 4\], 10000)

### md:shortest(10000, 0, ?Y1)

- md:shortest(10000, 0, 10000)

### md:order(42, 10000, ?Z1)

- md:order(42, 10000, "\<")

### md:srl\_compare(42, 10000, ?A2)

- md:srl\_compare(42, 10000, "\<")

### check 1 fails(?B2, ?C2)

No answers.

### check 1 holds(second, 7)

Yes.

### check 1 holds(first, 42)

Yes.

### check 2 holds(?D2, ?E2)

- check 2 holds(second, \[7\])
- check 2 holds(first, \[0, 0, 4, 2\])

### name(?F2, `['sensor', ...G2]`)

- name(second, \[sensor, 7\])
- name(first, \[sensor, 0, 0, 4, 2\])

### check 2 fails(?H2, ?I2)

No answers.

### check 2 holds(second, \[7\])

Yes.

### check 2 holds(first, \[0, 0, 4, 2\])

Yes.

### name(first, \[sensor, 0, 0, 4, 2\])

Yes.

### number(first, 42)

Yes.

### number(second, 7)

Yes.

### refused(signed)

Yes.

### refused(letters)

Yes.

### refused(empty)

Yes.

### refused(first)

No.

### name(empty, \[sensor\])

No.
