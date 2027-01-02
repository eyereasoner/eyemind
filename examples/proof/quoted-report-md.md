# Proof in Logic Markdown

## Answers

### claims(?report, Milan, "walking score", 4)

- claims(original, Milan, walking score, 4)

### measured(Milan, "walking score", ?score)

- measured(Milan, walking score, 6)

### wrong(?report, ?claimed, ?measured)

- wrong(original, 4, 6)

### right(?report)

- right(corrected)

## Check results

### wrong(?report, ?value, ?real)

- [x] wrong(original, 4, 6)

### claims(?report, ?who, ?what, ?value)

- [x] claims(original, Milan, walking score, 4)
- [x] claims(corrected, Milan, walking score, 6)

## Steps

### question 1(original)

Clause 7, line 38:

?report = original

- claims(original, Milan, walking score, 4)

### claims(original, Milan, walking score, 4)

Clause 4, line 21:

?report = original, ?who = Milan, ?what = walking score, ?value = 4

- quotes(original, \[Milan, walking score, 4\])

### claims(corrected, Milan, walking score, 6)

Clause 4, line 21:

?report = corrected, ?who = Milan, ?what = walking score, ?value = 6

- quotes(corrected, \[Milan, walking score, 6\])

### question 2(6)

Clause 9, line 39:

?score = 6

- measured(Milan, walking score, 6)

### question 3(original, 4, 6)

Clause 11, line 40:

?report = original, ?claimed = 4, ?measured = 6

- wrong(original, 4, 6)

### wrong(original, 4, 6)

Clause 5, line 25:

?report = original, ?who = Milan, ?what = walking score, ?value = 4, ?real = 6

- claims(original, Milan, walking score, 4)
- measured(Milan, walking score, 6)
- 4 \!= 6

### question 4(corrected)

Clause 13, line 41:

?report = corrected

- right(corrected)

### right(corrected)

Clause 6, line 31:

?report = corrected, ?who = Milan, ?what = walking score, ?value = 6

- claims(corrected, Milan, walking score, 6)
- measured(Milan, walking score, 6)

### check 1 holds(original, 4, 6)

Clause 15, line 45:

?report = original, ?value = 4, ?real = 6, `List0` = "\[\]", `Total0` = 0

- wrong(original, 4, 6)
- every "\[\]" for right(original): \[\]
- 0 = count(\[\])
- 0 = 0
- ?value must be a number
- ?real must be a number
- abs(4 - 6) \> 0

### check 2 holds(original, Milan, walking score, 4)

Clause 19, line 52:

?report = original, ?who = Milan, ?what = walking score, ?value = 4, ?statement = \[Milan, walking score, 4\], ?any = ?A, `List0` = \[6\], `Total0` = 1

- claims(original, Milan, walking score, 4)
- quotes(original, \[Milan, walking score, 4\])
- every ?A for measured(Milan, walking score, ?A): \[6\]
- 1 = count(\[6\])
- 1 = 1

### check 2 holds(corrected, Milan, walking score, 6)

Clause 19, line 52:

?report = corrected, ?who = Milan, ?what = walking score, ?value = 6, ?statement = \[Milan, walking score, 6\], ?any = ?A, `List0` = \[6\], `Total0` = 1

- claims(corrected, Milan, walking score, 6)
- quotes(corrected, \[Milan, walking score, 6\])
- every ?A for measured(Milan, walking score, ?A): \[6\]
- 1 = count(\[6\])
- 1 = 1

## Derived facts

### question 1(?B)

- question 1(original)

### claims(?B, ?C, ?D, ?E)

- claims(original, Milan, walking score, 4)
- claims(corrected, Milan, walking score, 6)

### question 2(?B)

- question 2(6)

### question 3(?B, ?C, ?D)

- question 3(original, 4, 6)

### wrong(?B, ?C, ?D)

- wrong(original, 4, 6)

### question 4(?B)

- question 4(corrected)

### right(?B)

- right(corrected)

### check 1 holds(?B, ?C, ?D)

- check 1 holds(original, 4, 6)

### check 1 fails(?B, ?C, ?D)

No answers.

### check 2 holds(?B, ?C, ?D, ?E)

- check 2 holds(original, Milan, walking score, 4)
- check 2 holds(corrected, Milan, walking score, 6)

### check 2 fails(?B, ?C, ?D, ?E)

No answers.

## Calls

### question 1(?A)

- question 1(original)

### claims(?B, Milan, walking score, 4)

- claims(original, Milan, walking score, 4)

### question 2(?C)

- question 2(6)

### question 3(?D, ?E, ?F)

- question 3(original, 4, 6)

### wrong(?G, ?H, ?I)

- wrong(original, 4, 6)

### claims(?J, ?K, ?L, ?M)

- claims(original, Milan, walking score, 4)
- claims(corrected, Milan, walking score, 6)

### question 4(?N)

- question 4(corrected)

### right(?O)

- right(corrected)

### check 1 holds(?P, ?Q, ?R)

- check 1 holds(original, 4, 6)

### right(original)

No.

### md:count("\[\]", ?S)

- md:count("\[\]", 0)

### md:compare(eq, 0, 0)

Yes.

### md:order(0, 0, ?T)

- md:order(0, 0, "=")

### md:srl\_compare(0, 0, ?U)

- md:srl\_compare(0, 0, "=")

### md:number(4)

Yes.

### md:number(6)

Yes.

### md:compare(gt, md:native(`abs(sub(4, 6))`, \[4, 6\]), 0)

Yes.

### md:eval(md:native(`abs(sub(4, 6))`, \[4, 6\]), ?V)

- md:eval(md:native(`abs(sub(4, 6))`, \[4, 6\]), 2)

### md:all\_native(\[4, 6\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:order(2, 0, ?W)

- md:order(2, 0, "\>")

### md:srl\_compare(2, 0, ?X)

- md:srl\_compare(2, 0, "\>")

### check 1 fails(?Y, ?Z, ?A1)

No answers.

### check 1 holds(original, 4, 6)

Yes.

### check 2 holds(?B1, ?C1, ?D1, ?E1)

- check 2 holds(original, Milan, walking score, 4)
- check 2 holds(corrected, Milan, walking score, 6)

### md:count(\[6\], ?F1)

- md:count(\[6\], 1)

### md:compare(eq, 1, 1)

Yes.

### md:order(1, 1, ?G1)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?H1)

- md:srl\_compare(1, 1, "=")

### check 2 fails(?I1, ?J1, ?K1, ?L1)

No answers.

### check 2 holds(original, Milan, walking score, 4)

Yes.

### check 2 holds(corrected, Milan, walking score, 6)

Yes.

### claims(original, Milan, walking score, 4)

Yes.

### wrong(original, 4, 6)

Yes.

### right(corrected)

Yes.
