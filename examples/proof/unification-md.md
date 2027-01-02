# Proof in Logic Markdown

## Answers

### split(letters, ?front, ?back)

- split(letters, "\[\]", \[a, b\])
- split(letters, \[a\], \[b\])
- split(letters, \[a, b\], "\[\]")

### equal(?name)

- equal(first)

### parts(longer, ?first, ?rest)

- parts(longer, a, \[b, c\])

## Check results

### split(?name, ?front, ?back)

- [x] split(letters, "\[\]", \[a, b\])
- [x] split(longer, "\[\]", \[a, b, c\])
- [x] split(letters, \[a\], \[b\])
- [x] split(longer, \[a\], \[b, c\])
- [x] split(letters, \[a, b\], "\[\]")
- [x] split(longer, \[a, b\], \[c\])
- [x] split(longer, \[a, b, c\], "\[\]")

### equal(?name)

- [x] equal(first)

## Steps

### question 1("\[\]", \[a, b\])

Clause 11, line 47:

?front = "\[\]", ?back = \[a, b\]

- split(letters, "\[\]", \[a, b\])

### split(letters, "\[\]", \[a, b\])

Clause 8, line 33:

?name = letters, ?n = 0, ?front = "\[\]", ?back = \[a, b\]

- move(letters, 0, "\[\]", \[a, b\])

### move(letters, 0, "\[\]", \[a, b\])

Clause 6, line 22:

?name = letters, ?list = \[a, b\]

- list(letters, \[a, b\])

### question 1(\[a\], \[b\])

Clause 11, line 47:

?front = \[a\], ?back = \[b\]

- split(letters, \[a\], \[b\])

### split(letters, \[a\], \[b\])

Clause 8, line 33:

?name = letters, ?n = 1, ?front = \[a\], ?back = \[b\]

- move(letters, 1, \[a\], \[b\])

### move(letters, 1, \[a\], \[b\])

Clause 7, line 26:

?name = letters, ?n = 0, ?front = "\[\]", ?value = a, ?back = \[b\], ?most = 10, ?next = 1, `Joined0` = \[a\]

- move(letters, 0, "\[\]", \[a, b\])
- most(10)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 10
- \[a\] = (..."\[\]", a)

### question 1(\[a, b\], "\[\]")

Clause 11, line 47:

?front = \[a, b\], ?back = "\[\]"

- split(letters, \[a, b\], "\[\]")

### split(letters, \[a, b\], "\[\]")

Clause 8, line 33:

?name = letters, ?n = 2, ?front = \[a, b\], ?back = "\[\]"

- move(letters, 2, \[a, b\], "\[\]")

### move(letters, 2, \[a, b\], "\[\]")

Clause 7, line 26:

?name = letters, ?n = 1, ?front = \[a\], ?value = b, ?back = "\[\]", ?most = 10, ?next = 2, `Joined0` = \[a, b\]

- move(letters, 1, \[a\], \[b\])
- most(10)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 10
- \[a, b\] = (...\[a\], b)

### split(longer, "\[\]", \[a, b, c\])

Clause 8, line 33:

?name = longer, ?n = 0, ?front = "\[\]", ?back = \[a, b, c\]

- move(longer, 0, "\[\]", \[a, b, c\])

### move(longer, 0, "\[\]", \[a, b, c\])

Clause 6, line 22:

?name = longer, ?list = \[a, b, c\]

- list(longer, \[a, b, c\])

### split(longer, \[a\], \[b, c\])

Clause 8, line 33:

?name = longer, ?n = 1, ?front = \[a\], ?back = \[b, c\]

- move(longer, 1, \[a\], \[b, c\])

### move(longer, 1, \[a\], \[b, c\])

Clause 7, line 26:

?name = longer, ?n = 0, ?front = "\[\]", ?value = a, ?back = \[b, c\], ?most = 10, ?next = 1, `Joined0` = \[a\]

- move(longer, 0, "\[\]", \[a, b, c\])
- most(10)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 10
- \[a\] = (..."\[\]", a)

### split(longer, \[a, b\], \[c\])

Clause 8, line 33:

?name = longer, ?n = 2, ?front = \[a, b\], ?back = \[c\]

- move(longer, 2, \[a, b\], \[c\])

### move(longer, 2, \[a, b\], \[c\])

Clause 7, line 26:

?name = longer, ?n = 1, ?front = \[a\], ?value = b, ?back = \[c\], ?most = 10, ?next = 2, `Joined0` = \[a, b\]

- move(longer, 1, \[a\], \[b, c\])
- most(10)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 10
- \[a, b\] = (...\[a\], b)

### split(longer, \[a, b, c\], "\[\]")

Clause 8, line 33:

?name = longer, ?n = 3, ?front = \[a, b, c\], ?back = "\[\]"

- move(longer, 3, \[a, b, c\], "\[\]")

### move(longer, 3, \[a, b, c\], "\[\]")

Clause 7, line 26:

?name = longer, ?n = 2, ?front = \[a, b\], ?value = c, ?back = "\[\]", ?most = 10, ?next = 3, `Joined0` = \[a, b, c\]

- move(longer, 2, \[a, b\], \[c\])
- most(10)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 10
- \[a, b, c\] = (...\[a, b\], c)

### question 2(first)

Clause 13, line 48:

?name = first

- equal(first)

### equal(first)

Clause 9, line 37:

?name = first, ?value = same

- pair(first, same, same)

### question 3(a, \[b, c\])

Clause 15, line 49:

?first = a, ?rest = \[b, c\]

- parts(longer, a, \[b, c\])

### parts(longer, a, \[b, c\])

Clause 10, line 41:

?name = longer, ?first = a, ?rest = \[b, c\]

- list(longer, \[a, b, c\])

### parts(letters, a, \[b\])

Clause 10, line 41:

?name = letters, ?first = a, ?rest = \[b\]

- list(letters, \[a, b\])

### check 1 holds(letters, "\[\]", \[a, b\])

Clause 17, line 55:

?name = letters, ?front = "\[\]", ?back = \[a, b\], ?list = \[a, b\], `Length0` = 0, `Length1` = 2, `Length2` = 2

- split(letters, "\[\]", \[a, b\])
- list(letters, \[a, b\])
- 0 = length("\[\]")
- 2 = length(\[a, b\])
- 2 = length(\[a, b\])
- 0 + 2 = 2

### check 1 holds(longer, "\[\]", \[a, b, c\])

Clause 17, line 55:

?name = longer, ?front = "\[\]", ?back = \[a, b, c\], ?list = \[a, b, c\], `Length0` = 0, `Length1` = 3, `Length2` = 3

- split(longer, "\[\]", \[a, b, c\])
- list(longer, \[a, b, c\])
- 0 = length("\[\]")
- 3 = length(\[a, b, c\])
- 3 = length(\[a, b, c\])
- 0 + 3 = 3

### check 1 holds(letters, \[a\], \[b\])

Clause 17, line 55:

?name = letters, ?front = \[a\], ?back = \[b\], ?list = \[a, b\], `Length0` = 1, `Length1` = 1, `Length2` = 2

- split(letters, \[a\], \[b\])
- list(letters, \[a, b\])
- 1 = length(\[a\])
- 1 = length(\[b\])
- 2 = length(\[a, b\])
- 1 + 1 = 2

### check 1 holds(longer, \[a\], \[b, c\])

Clause 17, line 55:

?name = longer, ?front = \[a\], ?back = \[b, c\], ?list = \[a, b, c\], `Length0` = 1, `Length1` = 2, `Length2` = 3

- split(longer, \[a\], \[b, c\])
- list(longer, \[a, b, c\])
- 1 = length(\[a\])
- 2 = length(\[b, c\])
- 3 = length(\[a, b, c\])
- 1 + 2 = 3

### check 1 holds(letters, \[a, b\], "\[\]")

Clause 17, line 55:

?name = letters, ?front = \[a, b\], ?back = "\[\]", ?list = \[a, b\], `Length0` = 2, `Length1` = 0, `Length2` = 2

- split(letters, \[a, b\], "\[\]")
- list(letters, \[a, b\])
- 2 = length(\[a, b\])
- 0 = length("\[\]")
- 2 = length(\[a, b\])
- 2 + 0 = 2

### check 1 holds(longer, \[a, b\], \[c\])

Clause 17, line 55:

?name = longer, ?front = \[a, b\], ?back = \[c\], ?list = \[a, b, c\], `Length0` = 2, `Length1` = 1, `Length2` = 3

- split(longer, \[a, b\], \[c\])
- list(longer, \[a, b, c\])
- 2 = length(\[a, b\])
- 1 = length(\[c\])
- 3 = length(\[a, b, c\])
- 2 + 1 = 3

### check 1 holds(longer, \[a, b, c\], "\[\]")

Clause 17, line 55:

?name = longer, ?front = \[a, b, c\], ?back = "\[\]", ?list = \[a, b, c\], `Length0` = 3, `Length1` = 0, `Length2` = 3

- split(longer, \[a, b, c\], "\[\]")
- list(longer, \[a, b, c\])
- 3 = length(\[a, b, c\])
- 0 = length("\[\]")
- 3 = length(\[a, b, c\])
- 3 + 0 = 3

### check 2 holds(first)

Clause 21, line 60:

?name = first, ?one = same, ?other = same

- equal(first)
- pair(first, same, same)
- same = same

## Derived facts

### question 1(?A, ?B)

- question 1("\[\]", \[a, b\])
- question 1(\[a\], \[b\])
- question 1(\[a, b\], "\[\]")

### split(?A, ?B, ?C)

- split(letters, "\[\]", \[a, b\])
- split(longer, "\[\]", \[a, b, c\])
- split(letters, \[a\], \[b\])
- split(longer, \[a\], \[b, c\])
- split(letters, \[a, b\], "\[\]")
- split(longer, \[a, b\], \[c\])
- split(longer, \[a, b, c\], "\[\]")

### move(?A, ?B, ?C, ?D)

- move(letters, 0, "\[\]", \[a, b\])
- move(longer, 0, "\[\]", \[a, b, c\])
- move(letters, 1, \[a\], \[b\])
- move(longer, 1, \[a\], \[b, c\])
- move(letters, 2, \[a, b\], "\[\]")
- move(longer, 2, \[a, b\], \[c\])
- move(longer, 3, \[a, b, c\], "\[\]")

### question 2(?A)

- question 2(first)

### equal(?A)

- equal(first)

### question 3(?A, ?B)

- question 3(a, \[b, c\])

### parts(?A, ?B, ?C)

- parts(letters, a, \[b\])
- parts(longer, a, \[b, c\])

### check 1 holds(?A, ?B, ?C)

- check 1 holds(letters, "\[\]", \[a, b\])
- check 1 holds(longer, "\[\]", \[a, b, c\])
- check 1 holds(letters, \[a\], \[b\])
- check 1 holds(longer, \[a\], \[b, c\])
- check 1 holds(letters, \[a, b\], "\[\]")
- check 1 holds(longer, \[a, b\], \[c\])
- check 1 holds(longer, \[a, b, c\], "\[\]")

### check 1 fails(?A, ?B, ?C)

No answers.

### check 2 holds(?A)

- check 2 holds(first)

### check 2 fails(?A)

No answers.

## Calls

### question 1(?A, ?B)

- question 1("\[\]", \[a, b\])
- question 1(\[a\], \[b\])
- question 1(\[a, b\], "\[\]")

### split(letters, ?C, ?D)

- split(letters, "\[\]", \[a, b\])
- split(letters, \[a\], \[b\])
- split(letters, \[a, b\], "\[\]")

### move(?E, ?F, ?G, ?H)

- move(letters, 0, "\[\]", \[a, b\])
- move(longer, 0, "\[\]", \[a, b, c\])
- move(letters, 1, \[a\], \[b\])
- move(longer, 1, \[a\], \[b, c\])
- move(letters, 2, \[a, b\], "\[\]")
- move(longer, 2, \[a, b\], \[c\])
- move(longer, 3, \[a, b, c\], "\[\]")

### move(?I, ?J, ?K, `[L, ...M]`)

- move(letters, 0, "\[\]", \[a, b\])
- move(longer, 0, "\[\]", \[a, b, c\])
- move(letters, 1, \[a\], \[b\])
- move(longer, 1, \[a\], \[b, c\])
- move(longer, 2, \[a, b\], \[c\])

### md:join(\[`all([])`, `one('a')`\], ?N)

- md:join(\[`all([])`, `one('a')`\], \[a\])

### md:list("\[\]")

Yes.

### md:join(\[`one('a')`\], ?O)

- md:join(\[`one('a')`\], \[a\])

### md:join("\[\]", ?P)

- md:join("\[\]", "\[\]")

### md:append("\[\]", \[a\], ?Q)

- md:append("\[\]", \[a\], \[a\])

### md:join(\[`all(['a'])`, `one('b')`\], ?N)

- md:join(\[`all(['a'])`, `one('b')`\], \[a, b\])

### md:list(\[a\])

Yes.

### md:join(\[`one('b')`\], ?R)

- md:join(\[`one('b')`\], \[b\])

### md:append(\[a\], \[b\], ?S)

- md:append(\[a\], \[b\], \[a, b\])

### md:append("\[\]", \[b\], ?T)

- md:append("\[\]", \[b\], \[b\])

### md:join(\[`all(['a', 'b'])`, `one('c')`\], ?N)

- md:join(\[`all(['a', 'b'])`, `one('c')`\], \[a, b, c\])

### md:list(\[a, b\])

Yes.

### md:join(\[`one('c')`\], ?U)

- md:join(\[`one('c')`\], \[c\])

### md:append(\[a, b\], \[c\], ?V)

- md:append(\[a, b\], \[c\], \[a, b, c\])

### md:append(\[b\], \[c\], ?W)

- md:append(\[b\], \[c\], \[b, c\])

### md:append("\[\]", \[c\], ?X)

- md:append("\[\]", \[c\], \[c\])

### question 2(?Y)

- question 2(first)

### equal(?Z)

- equal(first)

### question 3(?A1, ?B1)

- question 3(a, \[b, c\])

### parts(longer, ?C1, ?D1)

- parts(longer, a, \[b, c\])

### check 1 holds(?E1, ?F1, ?G1)

- check 1 holds(letters, "\[\]", \[a, b\])
- check 1 holds(longer, "\[\]", \[a, b, c\])
- check 1 holds(letters, \[a\], \[b\])
- check 1 holds(longer, \[a\], \[b, c\])
- check 1 holds(letters, \[a, b\], "\[\]")
- check 1 holds(longer, \[a, b\], \[c\])
- check 1 holds(longer, \[a, b, c\], "\[\]")

### split(?H1, ?I1, ?J1)

- split(letters, "\[\]", \[a, b\])
- split(longer, "\[\]", \[a, b, c\])
- split(letters, \[a\], \[b\])
- split(longer, \[a\], \[b, c\])
- split(letters, \[a, b\], "\[\]")
- split(longer, \[a, b\], \[c\])
- split(longer, \[a, b, c\], "\[\]")

### md:length("\[\]", ?K1)

- md:length("\[\]", 0)

### md:length(\[a, b\], ?L1)

- md:length(\[a, b\], 2)

### md:length(\[a, b, c\], ?L1)

- md:length(\[a, b, c\], 3)

### md:list(\[a, b, c\])

Yes.

### md:length(\[a\], ?K1)

- md:length(\[a\], 1)

### md:length(\[b\], ?L1)

- md:length(\[b\], 1)

### md:list(\[b\])

Yes.

### md:length(\[b, c\], ?L1)

- md:length(\[b, c\], 2)

### md:list(\[b, c\])

Yes.

### md:length(\[c\], ?L1)

- md:length(\[c\], 1)

### md:list(\[c\])

Yes.

### check 1 fails(?M1, ?N1, ?O1)

No answers.

### check 1 holds(letters, "\[\]", \[a, b\])

Yes.

### check 1 holds(longer, "\[\]", \[a, b, c\])

Yes.

### check 1 holds(letters, \[a\], \[b\])

Yes.

### check 1 holds(longer, \[a\], \[b, c\])

Yes.

### check 1 holds(letters, \[a, b\], "\[\]")

Yes.

### check 1 holds(longer, \[a, b\], \[c\])

Yes.

### check 1 holds(longer, \[a, b, c\], "\[\]")

Yes.

### check 2 holds(?P1)

- check 2 holds(first)

### check 2 fails(?Q1)

No answers.

### check 2 holds(first)

Yes.

### split(letters, "\[\]", \[a, b\])

Yes.

### split(letters, \[a\], \[b\])

Yes.

### split(letters, \[a, b\], "\[\]")

Yes.

### split(letters, \[b\], \[a\])

No.

### equal(first)

Yes.

### equal(second)

No.

### parts(longer, a, \[b, c\])

Yes.
