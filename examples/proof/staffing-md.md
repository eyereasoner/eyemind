# Proof in Logic Markdown

## Answers

### developer(?person, ?level)

- developer([Ada], 3)
- developer([Linus], 2)

### joins(?person, ?team)

- joins([Ada], platform)
- joins([Linus], tools)

### contact(?person, ?manager)

- contact([Ada], [Grace])
- contact([Linus], nobody)

## Check results

### developer(?person, ?level)

- [x] developer([Ada], 3)
- [x] developer([Linus], 2)

## Steps

### question 1([Ada], 3)

Clause 21, line 56:

?person = [Ada], ?level = 3

- developer([Ada], 3)

### developer([Ada], 3)

Clause 15, line 21:

?person = [Ada], ?level = 3

- skill([Ada], [rust])
- level([Ada], 3)
- ?level must be a number or a date
- 3 \>= 2
- not away([Ada])

### question 1([Linus], 2)

Clause 21, line 56:

?person = [Linus], ?level = 2

- developer([Linus], 2)

### developer([Linus], 2)

Clause 15, line 21:

?person = [Linus], ?level = 2

- skill([Linus], [rust])
- level([Linus], 2)
- ?level must be a number or a date
- 2 \>= 2
- not away([Linus])

### away([Alan])

Clause 14, line 17:

?person = [Alan], ?when = <https://example.org/staff#now>

- leave([Alan], <https://example.org/staff#now>)

### question 2([Ada], platform)

Clause 23, line 57:

?person = [Ada], ?team = platform

- joins([Ada], platform)

### joins([Ada], platform)

Clause 16, line 30:

?person = [Ada], ?level = 3

- developer([Ada], 3)
- ?level must be a number or a date
- 3 \>= 3

### question 2([Linus], tools)

Clause 23, line 57:

?person = [Linus], ?team = tools

- joins([Linus], tools)

### joins([Linus], tools)

Clause 17, line 35:

?person = [Linus], ?level = 2

- developer([Linus], 2)
- ?level must be a number or a date
- 2 \< 3

### question 3([Ada], [Grace])

Clause 25, line 58:

?person = [Ada], ?manager = [Grace]

- contact([Ada], [Grace])

### contact([Ada], [Grace])

Clause 19, line 44:

?person = [Ada], ?level = 3, ?manager = [Grace]

- developer([Ada], 3)
- manager([Ada], [Grace])

### question 3([Linus], nobody)

Clause 25, line 58:

?person = [Linus], ?manager = nobody

- contact([Linus], nobody)

### contact([Linus], nobody)

Clause 20, line 49:

?person = [Linus], ?level = 2

- developer([Linus], 2)
- not managed([Linus])

### managed([Ada])

Clause 18, line 40:

?person = [Ada], ?manager = [Grace]

- manager([Ada], [Grace])

### check 1 holds([Ada], 3)

Clause 27, line 64:

?person = [Ada], ?level = 3, ?team = ?A, `List0` = \[platform\], `Total0` = 1, ?manager = ?B, `List1` = \[[Grace]\], `Total1` = 1, ?when = ?C, `List2` = "\[\]", `Total2` = 0

- developer([Ada], 3)
- every ?A for joins([Ada], ?A): \[platform\]
- 1 = count(\[platform\])
- 1 = 1
- every ?B for contact([Ada], ?B): \[[Grace]\]
- 1 = count(\[[Grace]\])
- 1 = 1
- every ?C for leave([Ada], ?C): \[\]
- 0 = count(\[\])
- 0 = 0
- ?level must be a number or a date
- 3 \> 1

### check 1 holds([Linus], 2)

Clause 27, line 64:

?person = [Linus], ?level = 2, ?team = ?A, `List0` = \[tools\], `Total0` = 1, ?manager = ?B, `List1` = \[nobody\], `Total1` = 1, ?when = ?C, `List2` = "\[\]", `Total2` = 0

- developer([Linus], 2)
- every ?A for joins([Linus], ?A): \[tools\]
- 1 = count(\[tools\])
- 1 = 1
- every ?B for contact([Linus], ?B): \[nobody\]
- 1 = count(\[nobody\])
- 1 = 1
- every ?C for leave([Linus], ?C): \[\]
- 0 = count(\[\])
- 0 = 0
- ?level must be a number or a date
- 2 \> 1

## Derived facts

### question 1(?D, ?E)

- question 1([Ada], 3)
- question 1([Linus], 2)

### developer(?D, ?E)

- developer([Ada], 3)
- developer([Linus], 2)

### away(?D)

- away([Alan])

### question 2(?D, ?E)

- question 2([Ada], platform)
- question 2([Linus], tools)

### joins(?D, ?E)

- joins([Ada], platform)
- joins([Linus], tools)

### question 3(?D, ?E)

- question 3([Ada], [Grace])
- question 3([Linus], nobody)

### contact(?D, ?E)

- contact([Ada], [Grace])
- contact([Linus], nobody)

### managed(?D)

- managed([Ada])

### check 1 holds(?D, ?E)

- check 1 holds([Ada], 3)
- check 1 holds([Linus], 2)

### check 1 fails(?D, ?E)

No answers.

## Calls

### question 1(?A, ?B)

- question 1([Ada], 3)
- question 1([Linus], 2)

### developer(?C, ?D)

- developer([Ada], 3)
- developer([Linus], 2)

### away([Ada])

No.

### away([Linus])

No.

### away([Alan])

Yes.

### question 2(?E, ?F)

- question 2([Ada], platform)
- question 2([Linus], tools)

### joins(?G, ?H)

- joins([Ada], platform)
- joins([Linus], tools)

### question 3(?I, ?J)

- question 3([Ada], [Grace])
- question 3([Linus], nobody)

### contact(?K, ?L)

- contact([Ada], [Grace])
- contact([Linus], nobody)

### managed([Ada])

Yes.

### managed([Linus])

No.

### check 1 holds(?M, ?N)

- check 1 holds([Ada], 3)
- check 1 holds([Linus], 2)

### joins([Ada], ?O)

- joins([Ada], platform)

### md:count(\[platform\], ?P)

- md:count(\[platform\], 1)

### contact([Ada], ?Q)

- contact([Ada], [Grace])

### md:count(\[[Grace]\], ?R)

- md:count(\[[Grace]\], 1)

### md:count("\[\]", ?S)

- md:count("\[\]", 0)

### joins([Linus], ?O)

- joins([Linus], tools)

### md:count(\[tools\], ?P)

- md:count(\[tools\], 1)

### contact([Linus], ?Q)

- contact([Linus], nobody)

### md:count(\[nobody\], ?R)

- md:count(\[nobody\], 1)

### check 1 fails(?T, ?U)

No answers.

### check 1 holds([Ada], 3)

Yes.

### check 1 holds([Linus], 2)

Yes.

### joins([Ada], platform)

Yes.

### contact([Ada], [Grace])

Yes.

### joins([Linus], tools)

Yes.

### contact([Linus], nobody)

Yes.

### developer([Alan], 4)

No.

### developer([Barbara], 3)

No.

### joins([Ken], tools)

No.

[Ada]: https://example.org/staff#ada
[Linus]: https://example.org/staff#linus
[Grace]: https://example.org/staff#grace
[rust]: https://example.org/staff#rust
[Alan]: https://example.org/staff#alan
[Barbara]: https://example.org/staff#barbara
[Ken]: https://example.org/staff#ken
