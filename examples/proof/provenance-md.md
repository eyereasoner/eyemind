# Proof in Logic Markdown

## Answers

### connected(?x, ?y)

- connected(a, b)
- connected(b, d)
- connected(a, d)

### reported(?source, ?link)

- reported(survey, \[a, link, b\])
- reported(rumor, \[b, link, c\])
- reported(survey, \[b, link, d\])

## Check results

### connected(?x, ?y)

- [x] connected(a, b)
- [x] connected(b, d)
- [x] connected(a, d)

### reported(?source, ?link)

- [x] reported(survey, \[a, link, b\])
- [x] reported(rumor, \[b, link, c\])
- [x] reported(survey, \[b, link, d\])

## Steps

### question 1(a, b)

Clause 14, line 49:

?x = a, ?y = b

- connected(a, b)

### connected(a, b)

Clause 11, line 28:

?note = 1, ?x = a, ?y = b, ?weight = 9, ?limit = 5

- note(1, \[a, link, b\])
- weight(1, 9)
- strong(5)
- ?weight must be a number or a date
- ?limit must be a number or a date
- 9 \> 5

### question 1(b, d)

Clause 14, line 49:

?x = b, ?y = d

- connected(b, d)

### connected(b, d)

Clause 11, line 28:

?note = 3, ?x = b, ?y = d, ?weight = 7, ?limit = 5

- note(3, \[b, link, d\])
- weight(3, 7)
- strong(5)
- ?weight must be a number or a date
- ?limit must be a number or a date
- 7 \> 5

### question 1(a, d)

Clause 14, line 49:

?x = a, ?y = d

- connected(a, d)

### connected(a, d)

Clause 12, line 35:

?x = a, ?y = b, ?z = d

- connected(a, b)
- connected(b, d)

### question 2(survey, \[a, link, b\])

Clause 16, line 50:

?source = survey, ?link = \[a, link, b\]

- reported(survey, \[a, link, b\])

### reported(survey, \[a, link, b\])

Clause 13, line 42:

?note = 1, ?link = \[a, link, b\], ?source = survey

- note(1, \[a, link, b\])
- source(1, survey)

### question 2(rumor, \[b, link, c\])

Clause 16, line 50:

?source = rumor, ?link = \[b, link, c\]

- reported(rumor, \[b, link, c\])

### reported(rumor, \[b, link, c\])

Clause 13, line 42:

?note = 2, ?link = \[b, link, c\], ?source = rumor

- note(2, \[b, link, c\])
- source(2, rumor)

### question 2(survey, \[b, link, d\])

Clause 16, line 50:

?source = survey, ?link = \[b, link, d\]

- reported(survey, \[b, link, d\])

### reported(survey, \[b, link, d\])

Clause 13, line 42:

?note = 3, ?link = \[b, link, d\], ?source = survey

- note(3, \[b, link, d\])
- source(3, survey)

### check 1 holds(a, b)

Clause 18, line 56:

?x = a, ?y = b, ?first = 1, ?any = b, ?last = 1, ?other = a, ?weight = 9

- connected(a, b)
- note(1, \[a, link, b\])
- note(1, \[a, link, b\])
- weight(1, 9)
- ?weight must be a number or a date
- 9 \>= 6
- a \!= b

### check 1 holds(b, d)

Clause 18, line 56:

?x = b, ?y = d, ?first = 2, ?any = c, ?last = 3, ?other = b, ?weight = 7

- connected(b, d)
- note(2, \[b, link, c\])
- note(3, \[b, link, d\])
- weight(3, 7)
- ?weight must be a number or a date
- 7 \>= 6
- b \!= d

### check 1 holds(a, d)

Clause 18, line 56:

?x = a, ?y = d, ?first = 1, ?any = b, ?last = 3, ?other = b, ?weight = 7

- connected(a, d)
- note(1, \[a, link, b\])
- note(3, \[b, link, d\])
- weight(3, 7)
- ?weight must be a number or a date
- 7 \>= 6
- a \!= d

### check 2 holds(survey, \[a, link, b\])

Clause 22, line 66:

?source = survey, ?link = \[a, link, b\], ?s = ?A, ?l = ?B, `List0` = \[\[rumor, \[b, link, c\]\], \[survey, \[a, link, b\]\], \[survey, \[b, link, d\]\]\], `Total0` = 3, ?n = ?C, ?q = ?D, `List1` = \[\[1, \[a, link, b\]\], \[2, \[b, link, c\]\], \[3, \[b, link, d\]\]\]

- reported(survey, \[a, link, b\])
- every \[?A, ?B\] for reported(?A, ?B): \[\[rumor, \[b, link, c\]\], \[survey, \[a, link, b\]\], \[survey, \[b, link, d\]\]\]
- 3 = count(\[\[rumor, \[b, link, c\]\], \[survey, \[a, link, b\]\], \[survey, \[b, link, d\]\]\])
- every \[?C, ?D\] for note(?C, ?D): \[\[1, \[a, link, b\]\], \[2, \[b, link, c\]\], \[3, \[b, link, d\]\]\]
- 3 = count(\[\[1, \[a, link, b\]\], \[2, \[b, link, c\]\], \[3, \[b, link, d\]\]\])

### check 2 holds(rumor, \[b, link, c\])

Clause 22, line 66:

?source = rumor, ?link = \[b, link, c\], ?s = ?A, ?l = ?B, `List0` = \[\[rumor, \[b, link, c\]\], \[survey, \[a, link, b\]\], \[survey, \[b, link, d\]\]\], `Total0` = 3, ?n = ?C, ?q = ?D, `List1` = \[\[1, \[a, link, b\]\], \[2, \[b, link, c\]\], \[3, \[b, link, d\]\]\]

- reported(rumor, \[b, link, c\])
- every \[?A, ?B\] for reported(?A, ?B): \[\[rumor, \[b, link, c\]\], \[survey, \[a, link, b\]\], \[survey, \[b, link, d\]\]\]
- 3 = count(\[\[rumor, \[b, link, c\]\], \[survey, \[a, link, b\]\], \[survey, \[b, link, d\]\]\])
- every \[?C, ?D\] for note(?C, ?D): \[\[1, \[a, link, b\]\], \[2, \[b, link, c\]\], \[3, \[b, link, d\]\]\]
- 3 = count(\[\[1, \[a, link, b\]\], \[2, \[b, link, c\]\], \[3, \[b, link, d\]\]\])

### check 2 holds(survey, \[b, link, d\])

Clause 22, line 66:

?source = survey, ?link = \[b, link, d\], ?s = ?A, ?l = ?B, `List0` = \[\[rumor, \[b, link, c\]\], \[survey, \[a, link, b\]\], \[survey, \[b, link, d\]\]\], `Total0` = 3, ?n = ?C, ?q = ?D, `List1` = \[\[1, \[a, link, b\]\], \[2, \[b, link, c\]\], \[3, \[b, link, d\]\]\]

- reported(survey, \[b, link, d\])
- every \[?A, ?B\] for reported(?A, ?B): \[\[rumor, \[b, link, c\]\], \[survey, \[a, link, b\]\], \[survey, \[b, link, d\]\]\]
- 3 = count(\[\[rumor, \[b, link, c\]\], \[survey, \[a, link, b\]\], \[survey, \[b, link, d\]\]\])
- every \[?C, ?D\] for note(?C, ?D): \[\[1, \[a, link, b\]\], \[2, \[b, link, c\]\], \[3, \[b, link, d\]\]\]
- 3 = count(\[\[1, \[a, link, b\]\], \[2, \[b, link, c\]\], \[3, \[b, link, d\]\]\])

## Derived facts

### question 1(?E, ?F)

- question 1(a, b)
- question 1(b, d)
- question 1(a, d)

### connected(?E, ?F)

- connected(a, b)
- connected(b, d)
- connected(a, d)

### question 2(?E, ?F)

- question 2(survey, \[a, link, b\])
- question 2(rumor, \[b, link, c\])
- question 2(survey, \[b, link, d\])

### reported(?E, ?F)

- reported(survey, \[a, link, b\])
- reported(rumor, \[b, link, c\])
- reported(survey, \[b, link, d\])

### check 1 holds(?E, ?F)

- check 1 holds(a, b)
- check 1 holds(b, d)
- check 1 holds(a, d)

### check 1 fails(?E, ?F)

No answers.

### check 2 holds(?E, ?F)

- check 2 holds(survey, \[a, link, b\])
- check 2 holds(rumor, \[b, link, c\])
- check 2 holds(survey, \[b, link, d\])

### check 2 fails(?E, ?F)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(a, b)
- question 1(b, d)
- question 1(a, d)

### connected(?C, ?D)

- connected(a, b)
- connected(b, d)
- connected(a, d)

### connected(b, ?E)

- connected(b, d)

### connected(d, ?E)

No answers.

### question 2(?F, ?G)

- question 2(survey, \[a, link, b\])
- question 2(rumor, \[b, link, c\])
- question 2(survey, \[b, link, d\])

### reported(?H, ?I)

- reported(survey, \[a, link, b\])
- reported(rumor, \[b, link, c\])
- reported(survey, \[b, link, d\])

### check 1 holds(?J, ?K)

- check 1 holds(a, b)
- check 1 holds(b, d)
- check 1 holds(a, d)

### check 1 fails(?L, ?M)

No answers.

### check 1 holds(a, b)

Yes.

### check 1 holds(b, d)

Yes.

### check 1 holds(a, d)

Yes.

### check 2 holds(?N, ?O)

- check 2 holds(survey, \[a, link, b\])
- check 2 holds(rumor, \[b, link, c\])
- check 2 holds(survey, \[b, link, d\])

### md:count(\[\[rumor, \[b, link, c\]\], \[survey, \[a, link, b\]\], \[survey, \[b, link, d\]\]\], ?P)

- md:count(\[\[rumor, \[b, link, c\]\], \[survey, \[a, link, b\]\], \[survey, \[b, link, d\]\]\], 3)

### md:count(\[\[1, \[a, link, b\]\], \[2, \[b, link, c\]\], \[3, \[b, link, d\]\]\], 3)

Yes.

### check 2 fails(?Q, ?R)

No answers.

### check 2 holds(survey, \[a, link, b\])

Yes.

### check 2 holds(rumor, \[b, link, c\])

Yes.

### check 2 holds(survey, \[b, link, d\])

Yes.

### connected(a, b)

Yes.

### connected(a, d)

Yes.

### connected(b, d)

Yes.

### connected(b, c)

No.

### reported(rumor, \[b, link, c\])

Yes.
