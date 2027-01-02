# Proof in Logic Markdown

## Answers

### runs(?name, ?runs)

- runs(alone, \[\[busy, 1\]\])
- runs(nothing, "\[\]")
- runs(example, \[\[idle, 3\], \[busy, 2\], \[idle, 1\]\])

### restored(?name, ?samples)

- restored(nothing, "\[\]")
- restored(alone, \[busy\])
- restored(example, \[idle, idle, idle, busy, busy, idle\])

## Check results

### restored(?name, ?samples)

- [x] restored(nothing, "\[\]")
- [x] restored(alone, \[busy\])
- [x] restored(example, \[idle, idle, idle, busy, busy, idle\])

### runs(?name, ?runs)

- [x] runs(alone, \[\[busy, 1\]\])
- [x] runs(nothing, "\[\]")
- [x] runs(example, \[\[idle, 3\], \[busy, 2\], \[idle, 1\]\])

## Steps

### question 1(alone, \[\[busy, 1\]\])

Clause 14, line 81:

?name = alone, ?runs = \[\[busy, 1\]\]

- runs(alone, \[\[busy, 1\]\])

### runs(alone, \[\[busy, 1\]\])

Clause 8, line 45:

?name = alone, ?n = 1, ?runs = "\[\]", ?state = busy, ?count = 1, `Joined0` = \[\[busy, 1\]\]

- read(alone, 1, "\[\]", "\[\]", busy, 1)
- \[\[busy, 1\]\] = (..."\[\]", \[busy, 1\])

### read(alone, 1, "\[\]", "\[\]", busy, 1)

Clause 5, line 21:

?name = alone, ?state = busy, ?rest = "\[\]"

- log(alone, \[busy\])

### question 1(nothing, "\[\]")

Clause 14, line 81:

?name = nothing, ?runs = "\[\]"

- runs(nothing, "\[\]")

### runs(nothing, "\[\]")

Clause 9, line 49:

?name = nothing

- log(nothing, "\[\]")

### question 1(example, \[\[idle, 3\], \[busy, 2\], \[idle, 1\]\])

Clause 14, line 81:

?name = example, ?runs = \[\[idle, 3\], \[busy, 2\], \[idle, 1\]\]

- runs(example, \[\[idle, 3\], \[busy, 2\], \[idle, 1\]\])

### runs(example, \[\[idle, 3\], \[busy, 2\], \[idle, 1\]\])

Clause 8, line 45:

?name = example, ?n = 6, ?runs = \[\[idle, 3\], \[busy, 2\]\], ?state = idle, ?count = 1, `Joined0` = \[\[idle, 3\], \[busy, 2\], \[idle, 1\]\]

- read(example, 6, "\[\]", \[\[idle, 3\], \[busy, 2\]\], idle, 1)
- \[\[idle, 3\], \[busy, 2\], \[idle, 1\]\] = (...\[\[idle, 3\], \[busy, 2\]\], \[idle, 1\])

### read(example, 6, "\[\]", \[\[idle, 3\], \[busy, 2\]\], idle, 1)

Clause 7, line 37:

?name = example, ?n = 5, ?new = idle, ?rest = "\[\]", ?runs = \[\[idle, 3\]\], ?state = busy, ?count = 2, ?most = 100, ?next = 6, `Joined0` = \[\[idle, 3\], \[busy, 2\]\]

- read(example, 5, \[idle\], \[\[idle, 3\]\], busy, 2)
- most(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 100
- idle \!= busy
- \[\[idle, 3\], \[busy, 2\]\] = (...\[\[idle, 3\]\], \[busy, 2\])

### read(example, 5, \[idle\], \[\[idle, 3\]\], busy, 2)

Clause 6, line 27:

?name = example, ?n = 4, ?state = busy, ?rest = \[idle\], ?runs = \[\[idle, 3\]\], ?count = 1, ?most = 100, ?next = 5, ?more = 2

- read(example, 4, \[busy, idle\], \[\[idle, 3\]\], busy, 1)
- most(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 100
- ?count must be a number
- 2 = 1 + 1

### read(example, 4, \[busy, idle\], \[\[idle, 3\]\], busy, 1)

Clause 7, line 37:

?name = example, ?n = 3, ?new = busy, ?rest = \[busy, idle\], ?runs = "\[\]", ?state = idle, ?count = 3, ?most = 100, ?next = 4, `Joined0` = \[\[idle, 3\]\]

- read(example, 3, \[busy, busy, idle\], "\[\]", idle, 3)
- most(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 100
- busy \!= idle
- \[\[idle, 3\]\] = (..."\[\]", \[idle, 3\])

### read(example, 3, \[busy, busy, idle\], "\[\]", idle, 3)

Clause 6, line 27:

?name = example, ?n = 2, ?state = idle, ?rest = \[busy, busy, idle\], ?runs = "\[\]", ?count = 2, ?most = 100, ?next = 3, ?more = 3

- read(example, 2, \[idle, busy, busy, idle\], "\[\]", idle, 2)
- most(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 100
- ?count must be a number
- 3 = 2 + 1

### read(example, 2, \[idle, busy, busy, idle\], "\[\]", idle, 2)

Clause 6, line 27:

?name = example, ?n = 1, ?state = idle, ?rest = \[idle, busy, busy, idle\], ?runs = "\[\]", ?count = 1, ?most = 100, ?next = 2, ?more = 2

- read(example, 1, \[idle, idle, busy, busy, idle\], "\[\]", idle, 1)
- most(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 100
- ?count must be a number
- 2 = 1 + 1

### read(example, 1, \[idle, idle, busy, busy, idle\], "\[\]", idle, 1)

Clause 5, line 21:

?name = example, ?state = idle, ?rest = \[idle, idle, busy, busy, idle\]

- log(example, \[idle, idle, idle, busy, busy, idle\])

### question 2(nothing, "\[\]")

Clause 16, line 82:

?name = nothing, ?samples = "\[\]"

- restored(nothing, "\[\]")

### restored(nothing, "\[\]")

Clause 13, line 75:

?name = nothing, ?n = 0, ?samples = "\[\]"

- write(nothing, 0, "\[\]", "\[\]")

### write(nothing, 0, "\[\]", "\[\]")

Clause 10, line 55:

?name = nothing, ?runs = "\[\]"

- runs(nothing, "\[\]")

### question 2(alone, \[busy\])

Clause 16, line 82:

?name = alone, ?samples = \[busy\]

- restored(alone, \[busy\])

### restored(alone, \[busy\])

Clause 13, line 75:

?name = alone, ?n = 1, ?samples = \[busy\]

- write(alone, 1, "\[\]", \[busy\])

### write(alone, 1, "\[\]", \[busy\])

Clause 12, line 68:

?name = alone, ?n = 0, ?state = busy, ?rest = "\[\]", ?samples = "\[\]", ?most = 100, ?next = 1, `Joined0` = \[busy\]

- write(alone, 0, \[\[busy, 1\]\], "\[\]")
- most(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 100
- \[busy\] = (..."\[\]", busy)

### write(alone, 0, \[\[busy, 1\]\], "\[\]")

Clause 10, line 55:

?name = alone, ?runs = \[\[busy, 1\]\]

- runs(alone, \[\[busy, 1\]\])

### question 2(example, \[idle, idle, idle, busy, busy, idle\])

Clause 16, line 82:

?name = example, ?samples = \[idle, idle, idle, busy, busy, idle\]

- restored(example, \[idle, idle, idle, busy, busy, idle\])

### restored(example, \[idle, idle, idle, busy, busy, idle\])

Clause 13, line 75:

?name = example, ?n = 6, ?samples = \[idle, idle, idle, busy, busy, idle\]

- write(example, 6, "\[\]", \[idle, idle, idle, busy, busy, idle\])

### write(example, 6, "\[\]", \[idle, idle, idle, busy, busy, idle\])

Clause 12, line 68:

?name = example, ?n = 5, ?state = idle, ?rest = "\[\]", ?samples = \[idle, idle, idle, busy, busy\], ?most = 100, ?next = 6, `Joined0` = \[idle, idle, idle, busy, busy, idle\]

- write(example, 5, \[\[idle, 1\]\], \[idle, idle, idle, busy, busy\])
- most(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 100
- \[idle, idle, idle, busy, busy, idle\] = (...\[idle, idle, idle, busy, busy\], idle)

### write(example, 5, \[\[idle, 1\]\], \[idle, idle, idle, busy, busy\])

Clause 12, line 68:

?name = example, ?n = 4, ?state = busy, ?rest = \[\[idle, 1\]\], ?samples = \[idle, idle, idle, busy\], ?most = 100, ?next = 5, `Joined0` = \[idle, idle, idle, busy, busy\]

- write(example, 4, \[\[busy, 1\], \[idle, 1\]\], \[idle, idle, idle, busy\])
- most(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 100
- \[idle, idle, idle, busy, busy\] = (...\[idle, idle, idle, busy\], busy)

### write(example, 4, \[\[busy, 1\], \[idle, 1\]\], \[idle, idle, idle, busy\])

Clause 11, line 59:

?name = example, ?n = 3, ?state = busy, ?count = 2, ?rest = \[\[idle, 1\]\], ?samples = \[idle, idle, idle\], ?most = 100, ?next = 4, ?left = 1, `Joined0` = \[idle, idle, idle, busy\]

- write(example, 3, \[\[busy, 2\], \[idle, 1\]\], \[idle, idle, idle\])
- most(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 100
- ?count must be a number or a date
- 2 \> 1
- 1 = 2 - 1
- \[idle, idle, idle, busy\] = (...\[idle, idle, idle\], busy)

### write(example, 3, \[\[busy, 2\], \[idle, 1\]\], \[idle, idle, idle\])

Clause 12, line 68:

?name = example, ?n = 2, ?state = idle, ?rest = \[\[busy, 2\], \[idle, 1\]\], ?samples = \[idle, idle\], ?most = 100, ?next = 3, `Joined0` = \[idle, idle, idle\]

- write(example, 2, \[\[idle, 1\], \[busy, 2\], \[idle, 1\]\], \[idle, idle\])
- most(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 100
- \[idle, idle, idle\] = (...\[idle, idle\], idle)

### write(example, 2, \[\[idle, 1\], \[busy, 2\], \[idle, 1\]\], \[idle, idle\])

Clause 11, line 59:

?name = example, ?n = 1, ?state = idle, ?count = 2, ?rest = \[\[busy, 2\], \[idle, 1\]\], ?samples = \[idle\], ?most = 100, ?next = 2, ?left = 1, `Joined0` = \[idle, idle\]

- write(example, 1, \[\[idle, 2\], \[busy, 2\], \[idle, 1\]\], \[idle\])
- most(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 100
- ?count must be a number or a date
- 2 \> 1
- 1 = 2 - 1
- \[idle, idle\] = (...\[idle\], idle)

### write(example, 1, \[\[idle, 2\], \[busy, 2\], \[idle, 1\]\], \[idle\])

Clause 11, line 59:

?name = example, ?n = 0, ?state = idle, ?count = 3, ?rest = \[\[busy, 2\], \[idle, 1\]\], ?samples = "\[\]", ?most = 100, ?next = 1, ?left = 2, `Joined0` = \[idle\]

- write(example, 0, \[\[idle, 3\], \[busy, 2\], \[idle, 1\]\], "\[\]")
- most(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 100
- ?count must be a number or a date
- 3 \> 1
- 2 = 3 - 1
- \[idle\] = (..."\[\]", idle)

### write(example, 0, \[\[idle, 3\], \[busy, 2\], \[idle, 1\]\], "\[\]")

Clause 10, line 55:

?name = example, ?runs = \[\[idle, 3\], \[busy, 2\], \[idle, 1\]\]

- runs(example, \[\[idle, 3\], \[busy, 2\], \[idle, 1\]\])

### check 1 holds(nothing, "\[\]")

Clause 18, line 88:

?name = nothing, ?samples = "\[\]"

- restored(nothing, "\[\]")
- log(nothing, "\[\]")

### check 1 holds(alone, \[busy\])

Clause 18, line 88:

?name = alone, ?samples = \[busy\]

- restored(alone, \[busy\])
- log(alone, \[busy\])

### check 1 holds(example, \[idle, idle, idle, busy, busy, idle\])

Clause 18, line 88:

?name = example, ?samples = \[idle, idle, idle, busy, busy, idle\]

- restored(example, \[idle, idle, idle, busy, busy, idle\])
- log(example, \[idle, idle, idle, busy, busy, idle\])

### check 2 holds(alone, \[\[busy, 1\]\])

Clause 22, line 94:

?name = alone, ?runs = \[\[busy, 1\]\], ?samples = \[busy\], `Length0` = 1, `Length1` = 1

- runs(alone, \[\[busy, 1\]\])
- log(alone, \[busy\])
- 1 = length(\[\[busy, 1\]\])
- 1 = length(\[busy\])
- 1 \<= 1

### check 2 holds(nothing, "\[\]")

Clause 22, line 94:

?name = nothing, ?runs = "\[\]", ?samples = "\[\]", `Length0` = 0, `Length1` = 0

- runs(nothing, "\[\]")
- log(nothing, "\[\]")
- 0 = length("\[\]")
- 0 = length("\[\]")
- 0 \<= 0

### check 2 holds(example, \[\[idle, 3\], \[busy, 2\], \[idle, 1\]\])

Clause 22, line 94:

?name = example, ?runs = \[\[idle, 3\], \[busy, 2\], \[idle, 1\]\], ?samples = \[idle, idle, idle, busy, busy, idle\], `Length0` = 3, `Length1` = 6

- runs(example, \[\[idle, 3\], \[busy, 2\], \[idle, 1\]\])
- log(example, \[idle, idle, idle, busy, busy, idle\])
- 3 = length(\[\[idle, 3\], \[busy, 2\], \[idle, 1\]\])
- 6 = length(\[idle, idle, idle, busy, busy, idle\])
- 3 \<= 6

## Derived facts

### question 1(?A, ?B)

- question 1(alone, \[\[busy, 1\]\])
- question 1(nothing, "\[\]")
- question 1(example, \[\[idle, 3\], \[busy, 2\], \[idle, 1\]\])

### runs(?A, ?B)

- runs(alone, \[\[busy, 1\]\])
- runs(nothing, "\[\]")
- runs(example, \[\[idle, 3\], \[busy, 2\], \[idle, 1\]\])

### read(?A, ?B, ?C, ?D, ?E, ?F)

- read(example, 1, \[idle, idle, busy, busy, idle\], "\[\]", idle, 1)
- read(alone, 1, "\[\]", "\[\]", busy, 1)
- read(example, 2, \[idle, busy, busy, idle\], "\[\]", idle, 2)
- read(example, 3, \[busy, busy, idle\], "\[\]", idle, 3)
- read(example, 4, \[busy, idle\], \[\[idle, 3\]\], busy, 1)
- read(example, 5, \[idle\], \[\[idle, 3\]\], busy, 2)
- read(example, 6, "\[\]", \[\[idle, 3\], \[busy, 2\]\], idle, 1)

### question 2(?A, ?B)

- question 2(nothing, "\[\]")
- question 2(alone, \[busy\])
- question 2(example, \[idle, idle, idle, busy, busy, idle\])

### restored(?A, ?B)

- restored(nothing, "\[\]")
- restored(alone, \[busy\])
- restored(example, \[idle, idle, idle, busy, busy, idle\])

### write(?A, ?B, ?C, ?D)

- write(alone, 0, \[\[busy, 1\]\], "\[\]")
- write(nothing, 0, "\[\]", "\[\]")
- write(alone, 1, "\[\]", \[busy\])
- write(example, 0, \[\[idle, 3\], \[busy, 2\], \[idle, 1\]\], "\[\]")
- write(example, 1, \[\[idle, 2\], \[busy, 2\], \[idle, 1\]\], \[idle\])
- write(example, 2, \[\[idle, 1\], \[busy, 2\], \[idle, 1\]\], \[idle, idle\])
- write(example, 3, \[\[busy, 2\], \[idle, 1\]\], \[idle, idle, idle\])
- write(example, 4, \[\[busy, 1\], \[idle, 1\]\], \[idle, idle, idle, busy\])
- write(example, 5, \[\[idle, 1\]\], \[idle, idle, idle, busy, busy\])
- write(example, 6, "\[\]", \[idle, idle, idle, busy, busy, idle\])

### check 1 holds(?A, ?B)

- check 1 holds(nothing, "\[\]")
- check 1 holds(alone, \[busy\])
- check 1 holds(example, \[idle, idle, idle, busy, busy, idle\])

### check 1 fails(?A, ?B)

No answers.

### check 2 holds(?A, ?B)

- check 2 holds(alone, \[\[busy, 1\]\])
- check 2 holds(nothing, "\[\]")
- check 2 holds(example, \[\[idle, 3\], \[busy, 2\], \[idle, 1\]\])

### check 2 fails(?A, ?B)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(alone, \[\[busy, 1\]\])
- question 1(nothing, "\[\]")
- question 1(example, \[\[idle, 3\], \[busy, 2\], \[idle, 1\]\])

### runs(?C, ?D)

- runs(alone, \[\[busy, 1\]\])
- runs(nothing, "\[\]")
- runs(example, \[\[idle, 3\], \[busy, 2\], \[idle, 1\]\])

### read(?E, ?F, "\[\]", ?G, ?H, ?I)

- read(alone, 1, "\[\]", "\[\]", busy, 1)
- read(example, 6, "\[\]", \[\[idle, 3\], \[busy, 2\]\], idle, 1)

### md:join(\[`all([])`, `one(['busy', 1])`\], ?J)

- md:join(\[`all([])`, `one(['busy', 1])`\], \[\[busy, 1\]\])

### md:list("\[\]")

Yes.

### md:join(\[`one(['busy', 1])`\], ?K)

- md:join(\[`one(['busy', 1])`\], \[\[busy, 1\]\])

### md:join("\[\]", ?L)

- md:join("\[\]", "\[\]")

### md:append("\[\]", \[\[busy, 1\]\], ?M)

- md:append("\[\]", \[\[busy, 1\]\], \[\[busy, 1\]\])

### md:join(\[`all([['idle', 3], ['busy', 2]])`, `one(['idle', 1])`\], ?J)

- md:join(\[`all([['idle', 3], ['busy', 2]])`, `one(['idle', 1])`\], \[\[idle, 3\], \[busy, 2\], \[idle, 1\]\])

### md:list(\[\[idle, 3\], \[busy, 2\]\])

Yes.

### md:join(\[`one(['idle', 1])`\], ?N)

- md:join(\[`one(['idle', 1])`\], \[\[idle, 1\]\])

### md:append(\[\[idle, 3\], \[busy, 2\]\], \[\[idle, 1\]\], ?O)

- md:append(\[\[idle, 3\], \[busy, 2\]\], \[\[idle, 1\]\], \[\[idle, 3\], \[busy, 2\], \[idle, 1\]\])

### md:append(\[\[busy, 2\]\], \[\[idle, 1\]\], ?P)

- md:append(\[\[busy, 2\]\], \[\[idle, 1\]\], \[\[busy, 2\], \[idle, 1\]\])

### md:append("\[\]", \[\[idle, 1\]\], ?Q)

- md:append("\[\]", \[\[idle, 1\]\], \[\[idle, 1\]\])

### read(?R, ?S, `[T, ...U]`, ?V, ?T, ?W)

- read(example, 1, \[idle, idle, busy, busy, idle\], "\[\]", idle, 1)
- read(example, 2, \[idle, busy, busy, idle\], "\[\]", idle, 2)
- read(example, 4, \[busy, idle\], \[\[idle, 3\]\], busy, 1)

### read(?X, ?Y, `[Z, ...A1]`, ?B1, ?C1, ?D1)

- read(example, 1, \[idle, idle, busy, busy, idle\], "\[\]", idle, 1)
- read(example, 2, \[idle, busy, busy, idle\], "\[\]", idle, 2)
- read(example, 3, \[busy, busy, idle\], "\[\]", idle, 3)
- read(example, 4, \[busy, idle\], \[\[idle, 3\]\], busy, 1)
- read(example, 5, \[idle\], \[\[idle, 3\]\], busy, 2)

### md:join(\[`all([])`, `one(['idle', 3])`\], ?E1)

- md:join(\[`all([])`, `one(['idle', 3])`\], \[\[idle, 3\]\])

### md:join(\[`one(['idle', 3])`\], ?F1)

- md:join(\[`one(['idle', 3])`\], \[\[idle, 3\]\])

### md:append("\[\]", \[\[idle, 3\]\], ?G1)

- md:append("\[\]", \[\[idle, 3\]\], \[\[idle, 3\]\])

### md:join(\[`all([['idle', 3]])`, `one(['busy', 2])`\], ?E1)

- md:join(\[`all([['idle', 3]])`, `one(['busy', 2])`\], \[\[idle, 3\], \[busy, 2\]\])

### md:list(\[\[idle, 3\]\])

Yes.

### md:join(\[`one(['busy', 2])`\], ?H1)

- md:join(\[`one(['busy', 2])`\], \[\[busy, 2\]\])

### md:append(\[\[idle, 3\]\], \[\[busy, 2\]\], ?I1)

- md:append(\[\[idle, 3\]\], \[\[busy, 2\]\], \[\[idle, 3\], \[busy, 2\]\])

### md:append("\[\]", \[\[busy, 2\]\], ?J1)

- md:append("\[\]", \[\[busy, 2\]\], \[\[busy, 2\]\])

### question 2(?K1, ?L1)

- question 2(nothing, "\[\]")
- question 2(alone, \[busy\])
- question 2(example, \[idle, idle, idle, busy, busy, idle\])

### restored(?M1, ?N1)

- restored(nothing, "\[\]")
- restored(alone, \[busy\])
- restored(example, \[idle, idle, idle, busy, busy, idle\])

### write(?O1, ?P1, "\[\]", ?Q1)

- write(nothing, 0, "\[\]", "\[\]")
- write(alone, 1, "\[\]", \[busy\])
- write(example, 6, "\[\]", \[idle, idle, idle, busy, busy, idle\])

### write(?R1, ?S1, `[[T1, U1], ...V1]`, ?W1)

- write(alone, 0, \[\[busy, 1\]\], "\[\]")
- write(example, 0, \[\[idle, 3\], \[busy, 2\], \[idle, 1\]\], "\[\]")
- write(example, 1, \[\[idle, 2\], \[busy, 2\], \[idle, 1\]\], \[idle\])
- write(example, 2, \[\[idle, 1\], \[busy, 2\], \[idle, 1\]\], \[idle, idle\])
- write(example, 3, \[\[busy, 2\], \[idle, 1\]\], \[idle, idle, idle\])
- write(example, 4, \[\[busy, 1\], \[idle, 1\]\], \[idle, idle, idle, busy\])
- write(example, 5, \[\[idle, 1\]\], \[idle, idle, idle, busy, busy\])

### md:join(\[`all([])`, `one('idle')`\], ?X1)

- md:join(\[`all([])`, `one('idle')`\], \[idle\])

### md:join(\[`one('idle')`\], ?Y1)

- md:join(\[`one('idle')`\], \[idle\])

### md:append("\[\]", \[idle\], ?Z1)

- md:append("\[\]", \[idle\], \[idle\])

### md:join(\[`all(['idle'])`, `one('idle')`\], ?X1)

- md:join(\[`all(['idle'])`, `one('idle')`\], \[idle, idle\])

### md:list(\[idle\])

Yes.

### md:append(\[idle\], \[idle\], ?A2)

- md:append(\[idle\], \[idle\], \[idle, idle\])

### md:join(\[`all(['idle', 'idle', 'idle'])`, `one('busy')`\], ?X1)

- md:join(\[`all(['idle', 'idle', 'idle'])`, `one('busy')`\], \[idle, idle, idle, busy\])

### md:list(\[idle, idle, idle\])

Yes.

### md:join(\[`one('busy')`\], ?B2)

- md:join(\[`one('busy')`\], \[busy\])

### md:append(\[idle, idle, idle\], \[busy\], ?C2)

- md:append(\[idle, idle, idle\], \[busy\], \[idle, idle, idle, busy\])

### md:append(\[idle, idle\], \[busy\], ?D2)

- md:append(\[idle, idle\], \[busy\], \[idle, idle, busy\])

### md:append(\[idle\], \[busy\], ?E2)

- md:append(\[idle\], \[busy\], \[idle, busy\])

### md:append("\[\]", \[busy\], ?F2)

- md:append("\[\]", \[busy\], \[busy\])

### write(?G2, ?H2, `[[I2, 1], ...J2]`, ?K2)

- write(alone, 0, \[\[busy, 1\]\], "\[\]")
- write(example, 2, \[\[idle, 1\], \[busy, 2\], \[idle, 1\]\], \[idle, idle\])
- write(example, 4, \[\[busy, 1\], \[idle, 1\]\], \[idle, idle, idle, busy\])
- write(example, 5, \[\[idle, 1\]\], \[idle, idle, idle, busy, busy\])

### md:join(\[`all([])`, `one('busy')`\], ?L2)

- md:join(\[`all([])`, `one('busy')`\], \[busy\])

### md:join(\[`all(['idle', 'idle'])`, `one('idle')`\], ?L2)

- md:join(\[`all(['idle', 'idle'])`, `one('idle')`\], \[idle, idle, idle\])

### md:list(\[idle, idle\])

Yes.

### md:append(\[idle, idle\], \[idle\], ?M2)

- md:append(\[idle, idle\], \[idle\], \[idle, idle, idle\])

### md:join(\[`all(['idle', 'idle', 'idle', 'busy'])`, `one('busy')`\], ?L2)

- md:join(\[`all(['idle', 'idle', 'idle', 'busy'])`, `one('busy')`\], \[idle, idle, idle, busy, busy\])

### md:list(\[idle, idle, idle, busy\])

Yes.

### md:append(\[idle, idle, idle, busy\], \[busy\], ?N2)

- md:append(\[idle, idle, idle, busy\], \[busy\], \[idle, idle, idle, busy, busy\])

### md:append(\[idle, idle, busy\], \[busy\], ?O2)

- md:append(\[idle, idle, busy\], \[busy\], \[idle, idle, busy, busy\])

### md:append(\[idle, busy\], \[busy\], ?P2)

- md:append(\[idle, busy\], \[busy\], \[idle, busy, busy\])

### md:append(\[busy\], \[busy\], ?Q2)

- md:append(\[busy\], \[busy\], \[busy, busy\])

### md:join(\[`all(['idle', 'idle', 'idle', 'busy', 'busy'])`, `one('idle')`\], ?L2)

- md:join(\[`all(['idle', 'idle', 'idle', 'busy', 'busy'])`, `one('idle')`\], \[idle, idle, idle, busy, busy, idle\])

### md:list(\[idle, idle, idle, busy, busy\])

Yes.

### md:append(\[idle, idle, idle, busy, busy\], \[idle\], ?R2)

- md:append(\[idle, idle, idle, busy, busy\], \[idle\], \[idle, idle, idle, busy, busy, idle\])

### md:append(\[idle, idle, busy, busy\], \[idle\], ?S2)

- md:append(\[idle, idle, busy, busy\], \[idle\], \[idle, idle, busy, busy, idle\])

### md:append(\[idle, busy, busy\], \[idle\], ?T2)

- md:append(\[idle, busy, busy\], \[idle\], \[idle, busy, busy, idle\])

### md:append(\[busy, busy\], \[idle\], ?U2)

- md:append(\[busy, busy\], \[idle\], \[busy, busy, idle\])

### md:append(\[busy\], \[idle\], ?V2)

- md:append(\[busy\], \[idle\], \[busy, idle\])

### check 1 holds(?W2, ?X2)

- check 1 holds(nothing, "\[\]")
- check 1 holds(alone, \[busy\])
- check 1 holds(example, \[idle, idle, idle, busy, busy, idle\])

### check 1 fails(?Y2, ?Z2)

No answers.

### check 1 holds(nothing, "\[\]")

Yes.

### check 1 holds(alone, \[busy\])

Yes.

### check 1 holds(example, \[idle, idle, idle, busy, busy, idle\])

Yes.

### check 2 holds(?A3, ?B3)

- check 2 holds(alone, \[\[busy, 1\]\])
- check 2 holds(nothing, "\[\]")
- check 2 holds(example, \[\[idle, 3\], \[busy, 2\], \[idle, 1\]\])

### md:length(\[\[busy, 1\]\], ?C3)

- md:length(\[\[busy, 1\]\], 1)

### md:list(\[\[busy, 1\]\])

Yes.

### md:length(\[busy\], ?D3)

- md:length(\[busy\], 1)

### md:list(\[busy\])

Yes.

### md:length("\[\]", ?C3)

- md:length("\[\]", 0)

### md:length(\[\[idle, 3\], \[busy, 2\], \[idle, 1\]\], ?C3)

- md:length(\[\[idle, 3\], \[busy, 2\], \[idle, 1\]\], 3)

### md:list(\[\[idle, 3\], \[busy, 2\], \[idle, 1\]\])

Yes.

### md:length(\[idle, idle, idle, busy, busy, idle\], ?D3)

- md:length(\[idle, idle, idle, busy, busy, idle\], 6)

### md:list(\[idle, idle, idle, busy, busy, idle\])

Yes.

### check 2 fails(?E3, ?F3)

No answers.

### check 2 holds(alone, \[\[busy, 1\]\])

Yes.

### check 2 holds(nothing, "\[\]")

Yes.

### check 2 holds(example, \[\[idle, 3\], \[busy, 2\], \[idle, 1\]\])

Yes.

### runs(example, \[\[idle, 3\], \[busy, 2\], \[idle, 1\]\])

Yes.

### runs(example, \[\[idle, 1\], \[idle, 1\], \[idle, 1\], \[busy, 1\], \[busy, 1\], \[idle, 1\]\])

No.

### restored(example, \[idle, idle, idle, busy, busy, idle\])

Yes.

### restored(nothing, "\[\]")

Yes.

### restored(alone, \[busy\])

Yes.
